/**
 * DrawSprout Worker.
 *
 * `/api/*`, `/.well-known/assetlinks.json`, `/privacy`, and `/flyer` are this
 * script. Every other path, including `/sw.js`, is the assets binding, so the
 * single-page fallback and `_headers` stay on the asset layer.
 * `/api/photo-lesson` is the generated-lesson spike. `/api/photo-match` picks
 * a hand-authored category lesson. `/api/doodle` turns a photo into a line
 * drawing. Logs store no photo: a finished cache entry is JSON, and a log
 * line is status and duration only.
 */

import { classifyMatch } from '../categories/classify';
import { handlePhotoMatch, PHOTO_MATCH_PATH } from '../categories/http';
import { handlePhotoLessonRequest, PHOTO_API_PATH, type JobCache } from '../photo/api';
import { openAiClients } from '../photo/openai';
import { imageProvider, replicateApiKey } from '../photo/provider';
import { replicateEditor } from '../photo/replicate';
import { handleDoodleRequest, DOODLE_API_PATH } from '../doodle/api';
import { DOODLE_RATE_LIMIT } from './shared/limit';
import { durableRateGate, PaidRateLimit } from './rate-limit';
import { json, SECURITY_HEADERS } from './shared/http';
import { handleUsageEvent, USAGE_PATH } from './usage';
import { assetLinks } from '../distribution/assetlinks';
import { flyerPageHtml, privacyPageHtml } from '../distribution/public-pages';

export { PaidRateLimit };

type WorkerEnv = Env & {
  readonly OPENAI_API_KEY?: string;
  readonly OPENAI_IMAGE_MODEL?: string;
  readonly OPENAI_TEXT_MODEL?: string;
  readonly IMAGE_PROVIDER?: string;
  readonly REPLICATE_API_KEY?: string;
  readonly REPLICATE_API_TOKEN?: string;
  readonly REPLICATE_IMAGE_MODEL?: string;
  readonly DOODLE_MODEL?: string;
  readonly MATCH_PROVIDER?: string;
  readonly MATCH_REPLICATE_MODEL?: string;
  readonly TWA_PACKAGE_NAME?: string;
  readonly TWA_SHA256_FINGERPRINT?: string;
  readonly PRIVACY_CONTACT?: string;
};

const photoCache: JobCache = { success: new Map(), inflight: new Map() };
const matchCache = new Map<string, string>();
const doodleCache = new Map<string, string>();

function textPage(body: string, method: string): Response {
  return new Response(method === 'HEAD' ? null : body, {
    status: 200,
    headers: {
      ...SECURITY_HEADERS,
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/.well-known/assetlinks.json') {
      if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'Tidak ada.', code: 'not_found' }, 405);
      const body = JSON.stringify(assetLinks(env.TWA_PACKAGE_NAME, env.TWA_SHA256_FINGERPRINT));
      return new Response(request.method === 'HEAD' ? null : body, {
        status: 200,
        headers: {
          ...SECURITY_HEADERS,
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'public, max-age=300',
        },
      });
    }
    if (url.pathname === '/privacy' || url.pathname === '/privacy/') {
      if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'Tidak ada.', code: 'not_found' }, 405);
      return textPage(privacyPageHtml(env.PRIVACY_CONTACT), request.method);
    }
    if (url.pathname === '/flyer' || url.pathname === '/flyer/') {
      if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'Tidak ada.', code: 'not_found' }, 405);
      return textPage(flyerPageHtml(), request.method);
    }
    if (url.pathname === PHOTO_MATCH_PATH) {
      const started = Date.now();
      const response = await handlePhotoMatch(request, {
        classify: (image, mediaType, idempotencyKey, signal) => {
          const replicateKey = replicateApiKey(env);
          return classifyMatch({
            ...(env.MATCH_PROVIDER ? { provider: env.MATCH_PROVIDER } : {}),
            ...(env.OPENAI_API_KEY ? { openaiKey: env.OPENAI_API_KEY } : {}),
            ...(replicateKey ? { replicateKey } : {}),
            ...(env.OPENAI_TEXT_MODEL ? { openaiModel: env.OPENAI_TEXT_MODEL } : {}),
            ...(env.MATCH_REPLICATE_MODEL ? { replicateModel: env.MATCH_REPLICATE_MODEL } : {}),
            image,
            mediaType,
            idempotencyKey,
            signal,
          });
        },
        rateGate: durableRateGate(env.PAID_RATE_LIMIT),
        cache: matchCache,
      });
      console.log(JSON.stringify({ route: 'photo-match', status: response.status, ms: Date.now() - started }));
      return response;
    }
    if (url.pathname === PHOTO_API_PATH) {
      const started = Date.now();
      const openai = env.OPENAI_API_KEY ? openAiClients(env.OPENAI_API_KEY) : null;
      const replicateKey = replicateApiKey(env);
      const images = imageProvider(env.IMAGE_PROVIDER) === 'replicate'
        ? (replicateKey ? replicateEditor(replicateKey) : null)
        : openai?.images;
      const response = await handlePhotoLessonRequest(request, env, {
        images: images ?? { edit() { return Promise.reject(new Error('missing key')); } },
        ...(openai ? { instructions: openai.instructions } : {}),
        cache: photoCache,
        rateGate: durableRateGate(env.PAID_RATE_LIMIT),
      });
      console.log(JSON.stringify({
        route: 'photo-lesson',
        status: response.status,
        ms: Date.now() - started,
      }));
      return response;
    }
    if (url.pathname === USAGE_PATH) {
      const response = await handleUsageEvent(request, env);
      console.log(JSON.stringify({ route: 'event', status: response.status }));
      return response;
    }
    if (url.pathname === DOODLE_API_PATH) {
      const started = Date.now();
      const apiKey = replicateApiKey(env);
      const response = await handleDoodleRequest(request, {
        rateGate: durableRateGate(env.PAID_RATE_LIMIT, { scope: 'doodle', limit: DOODLE_RATE_LIMIT }),
        cache: doodleCache,
        ...(apiKey ? { apiKey } : {}),
        ...(env.DOODLE_MODEL ? { model: env.DOODLE_MODEL } : {}),
      });
      console.log(JSON.stringify({ route: 'doodle', status: response.status, ms: Date.now() - started }));
      return response;
    }
    if (url.pathname.startsWith('/api/')) {
      return json({ error: 'Tidak ada.', code: 'not_found' }, 404);
    }
    return env.ASSETS.fetch(request);
  },
};
