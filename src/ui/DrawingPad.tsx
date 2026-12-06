/**
 * The drawing screen: where the engine, the renderer, the input layer and
 * persistence meet. All four stay replaceable because this is the only file
 * that knows about more than one of them.
 *
 * The hot path deliberately bypasses React. A pointermove calls into
 * `ArtworkSurface` and schedules one composite on the next animation frame; no
 * state is set and no component re-renders until the pointer lifts and the
 * finished stroke is committed to the session (PRD section 11).
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, RefObject } from 'react';
import { LanguageSwitch } from '../i18n/LanguageSwitch';
import { useI18n } from '../i18n/context';
import { say } from '../i18n/generated';
import { presentLesson } from '../i18n/present';
import type { MessageKey } from '../i18n/messages';
import type { LessonPackage } from '../lesson-data/schema';
import {
  activeClipRegionIds,
  activeLayerId,
  activeStep,
  canRedo,
  canUndo,
  drawingStepId,
  effectiveToolPreset,
  guideOverlayMode,
  reduceSession,
} from '../lesson-engine/session';
import type {
  SessionAction,
  SessionPreferences,
  SessionState,
  Stroke,
} from '../lesson-engine/types';
import type { SessionStore } from '../persistence/types';
import { ArtworkSurface } from '../renderer/artwork-surface';
import { backingSize, fitViewport } from '../renderer/coordinates';
import type { LiveStrokeSpec, Viewport } from '../renderer/types';
import {
  CENTERED_PLACEMENT,
  FIT_VIEW,
  pinchView,
  placementClearingLeft,
  placementForTop,
  sameView,
  viewTransformCss,
  type CanvasView,
  type PaperPlacement,
} from '../renderer/view';
import { acceptsPointerType, rejectionMessage } from '../input/pointer-mode';
import { useStrokeInput } from '../input/useStrokeInput';
import { exitDocumentFullscreen, isDocumentFullscreen, requestDocumentFullscreen } from './fullscreen';
import { RESUME_NOTICE, RESUME_TOAST_MS } from './resume-notice';
import { FinishScreen } from './FinishScreen';
import { GuideOverlay } from './GuideOverlay';
import { playCheer } from './cheer';
import { useMotionPreference } from './useMotionPreference';
import { lessonsForPicker } from '../categories/library';
import { completeDaily, dailyChallengeId, loadDaily, localDayNumber, saveDaily } from '../daily/challenge';
import { recordUsage } from '../usage/client';
import { ChildHelp, StepNavigation, StepPanel } from './StepPanel';
import { StepReference } from './StepReference';
import { BrushSlider } from './BrushSlider';
import { ColorWell } from './ColorWell';
import { Toolbar } from './Toolbar';
import { TABLET_REFERENCE_CARD_RIGHT, drawingChrome } from './drawing-chrome';
import { clipPathsFromLesson, toRenderStrokes } from './render-adapter';
import { useLayoutTier } from './useLayoutTier';
import { newId } from './ids';
import { useAutosave, type SaveStatus } from './useAutosave';
import { TRACE_LESSON } from '../trace/lesson';
import { movePhoto } from '../trace/placement';
import { TraceControls } from '../trace/TraceControls';
import { TraceLayer } from '../trace/TraceLayer';
import type { TraceSession } from '../trace/types';

interface DrawingPadProps {
  readonly lesson: LessonPackage;
  readonly store: SessionStore;
  readonly initialState: SessionState;
  readonly durable: boolean;
  readonly notice: string | null;
  readonly restorePending: boolean;
  readonly preferencesPending: boolean;
  readonly pendingSave: Promise<boolean> | null;
  readonly surfaceRef: RefObject<ArtworkSurface | null>;
  readonly onActivity: () => void;
  readonly onControlChange: (action: SessionAction, state: SessionState) => void;
  readonly onChoosePicture: (saved: Promise<boolean>, state: SessionState) => void;
  /** The phone "best on a tablet" note is covering the top of this screen. */
  readonly tabletNoticeOpen?: boolean;
  /** A photo under the paper. Absent for an ordinary lesson. */
  readonly trace?: TraceSession;
  readonly onTraceChange?: (patch: Partial<TraceSession>) => void;
}

const CHEER_MUTE_KEY = 'drawsprout.cheer-muted';

/** What the pointer began drawing, frozen at pointer-down (FR-03). */
interface PendingStroke {
  readonly spec: LiveStrokeSpec;
  readonly stepId: string;
  readonly tool: Stroke['tool'];
}

export function DrawingPad({ lesson, store, initialState, durable, notice, restorePending, preferencesPending, pendingSave, surfaceRef, onActivity, onControlChange, onChoosePicture, tabletNoticeOpen = false, trace, onTraceChange }: DrawingPadProps) {
  const layout = useLayoutTier();
  const motion = useMotionPreference();
  const { t, locale } = useI18n();
  const copy = useMemo(() => presentLesson(lesson, locale), [lesson, locale]);
  const traceUnderlay = useMemo(() => (
    trace?.includeInExport
      ? {
          image: trace.image,
          x: trace.placement.x,
          y: trace.placement.y,
          width: trace.placement.width,
          height: trace.placement.height,
          opacity: trace.visible ? trace.opacity : 0,
        }
      : undefined
  ), [trace]);
  const [state, setState] = useState(initialState);
  const stateRef = useRef(state);
  const preferencesDirtyRef = useRef(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [playId, setPlayId] = useState(0);
  const [cheerToken, setCheerToken] = useState(0);
  const [cheerMuted, setCheerMuted] = useState(() => {
    try {
      return localStorage.getItem(CHEER_MUTE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const dispatch = useCallback(
    (action: SessionAction) => {
      const previous = stateRef.current;
      const next = reduceSession(lesson, previous, action);
      if (next === previous) return;
      stateRef.current = next;
      if (isPreferenceAction(action)) {
        preferencesDirtyRef.current = true;
        onControlChange(action, next);
      } else {
        onActivity();
      }
      if (action.type === 'next-step') {
        setCheerToken((token) => token + 1);
        playCheer(motion, cheerMuted);
      }
      if (action.type === 'finish' && !previous.finished) {
        recordUsage('lesson_complete', lesson.id);
        if (lesson.id !== 'free-draw') {
          void store.awardStamp(lesson.id, Date.now()).then((earned) => {
            if (earned) recordUsage('stamp_earned', lesson.id);
          }).catch(() => undefined);
          const today = new Date();
          const challenge = dailyChallengeId(today, lessonsForPicker().map((item) => item.id));
          if (challenge === lesson.id) {
            const result = completeDaily(loadDaily(), localDayNumber(today));
            if (result.fresh) {
              saveDaily(result.progress);
              recordUsage('daily_challenge_complete', lesson.id);
            }
          }
        }
      }
      if (action.type === 'enter-free-creation' && !previous.freeCreation) recordUsage('free_draw_start', lesson.id);
      setState(next);
    },
    [cheerMuted, lesson, motion, onActivity, onControlChange, store],
  );

  const { status: saveStatus, flush, clearSession } = useAutosave(store, state, !restorePending, pendingSave);
  const [restartError, setRestartError] = useState<string | null>(null);
  const restartingRef = useRef(false);
  const remeasureRef = useRef<() => void>(() => {});
  const [resumeToastHidden, setResumeToastHidden] = useState(false);
  // Leaving never waits on storage: the child reaches the picker immediately
  // and the save result follows it there.
  const choosePicture = () => {
    if (restartingRef.current) return;
    onChoosePicture(restorePending ? Promise.resolve(true) : flush(), stateRef.current);
  };

  useEffect(() => {
    if (notice !== RESUME_NOTICE) return;
    const timer = window.setTimeout(() => setResumeToastHidden(true), RESUME_TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [notice]);
  const step = activeStep(copy, state);
  const shownStep = state.freeCreation
    ? {
        ...step,
        instruction: t('freeDrawInstruction'),
        hint: t('freeDrawHint'),
        guidePaths: [],
        colorRegionIds: [],
      }
    : step;
  const preset = effectiveToolPreset(lesson, state);
  const isColorStep = !state.freeCreation && step.phase === 'color';

  const { assistanceMode, hintDurationMs, inputMode, toolPreferences } = state;
  const preferences = useMemo<SessionPreferences>(
    () => ({ assistanceMode, hintDurationMs, inputMode, toolPreferences }),
    [assistanceMode, hintDurationMs, inputMode, toolPreferences],
  );
  useEffect(() => {
    if (preferencesPending || !preferencesDirtyRef.current) return;
    preferencesDirtyRef.current = false;
    // Preferences outlive the session, so they are stored on their own and on
    // their own cadence — not once per stroke (FR-04, FR-07, FR-22).
    void store.savePreferences(preferences);
  }, [store, preferences, preferencesPending]);

  // --- canvas plumbing -------------------------------------------------------

  // Held as state, not refs: the finish screen unmounts the whole stage, and
  // every effect below owns a DOM element, so each one has to re-run against
  // the element that is actually on screen.
  const [stage, setStage] = useState<HTMLDivElement | null>(null);
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [viewport, setViewport] = useState<Viewport | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const viewRef = useRef<CanvasView>(FIT_VIEW);
  const pinchOriginRef = useRef<CanvasView | null>(null);
  const stageSizeRef = useRef({ width: 0, height: 0 });
  const [stageBox, setStageBox] = useState({ width: 0, height: 0 });
  const [view, setView] = useState<CanvasView>(FIT_VIEW);
  const placementRef = useRef<PaperPlacement>(CENTERED_PLACEMENT);
  const placement = useMemo(() => {
    if (!viewport || stageBox.height <= 0) return CENTERED_PLACEMENT;
    const chrome = drawingChrome(layout, tabletNoticeOpen);
    const topAligned = placementForTop(stageBox.height, viewport.cssHeight, chrome.top);
    // The instruction bar is outside the stage, so a portrait phone centres
    // the paper in the space under that bar.
    if (layout === 'phone-portrait' || (layout === 'tablet' && stageBox.height > stageBox.width)) {
      return CENTERED_PLACEMENT;
    }
    // The landscape sample card occupies the left margin. Slide the sheet
    // right of it. The sheet stays the same 4:3 size; only its left edge moves.
    if (layout === 'tablet' && stageBox.width > stageBox.height) {
      return placementClearingLeft(
        stageBox.width,
        stageBox.height,
        viewport.cssWidth,
        viewport.cssHeight,
        chrome.top,
        TABLET_REFERENCE_CARD_RIGHT,
        stageBox.width - 80,
      );
    }
    return topAligned;
  }, [layout, viewport, stageBox.width, stageBox.height, tabletNoticeOpen]);

  const applyView = useCallback((next: CanvasView, commit: boolean) => {
    viewRef.current = next;
    const frame = frameRef.current;
    if (frame) frame.style.transform = viewTransformCss(next, placementRef.current);
    if (commit) setView((current) => (sameView(current, next) ? current : next));
  }, []);

  useLayoutEffect(() => {
    placementRef.current = placement;
  }, [placement]);

  useEffect(() => () => { surfaceRef.current = null; }, [surfaceRef]);

  const clipPaths = useMemo(() => clipPathsFromLesson(lesson), [lesson]);
  const renderStrokes = useMemo(() => toRenderStrokes(state.strokes), [state.strokes]);

  useEffect(() => {
    if (!stage) return;

    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const nextBox = { width: rect.width, height: rect.height };
      stageSizeRef.current = nextBox;
      setStageBox((current) => (
        current.width === nextBox.width && current.height === nextBox.height ? current : nextBox
      ));
      const chrome = drawingChrome(layout, tabletNoticeOpen);
      setViewport(
        fitViewport(
          lesson.coordinateSpace,
          Math.max(1, rect.width - chrome.side * 2),
          Math.max(1, rect.height - chrome.top - chrome.bottom),
          window.devicePixelRatio,
        ),
      );
    };
    remeasureRef.current = measure;
    measure();

    const blockTouch = (event: TouchEvent) => {
      if (event.cancelable) event.preventDefault();
    };
    stage.addEventListener('touchstart', blockTouch, { passive: false });
    stage.addEventListener('touchmove', blockTouch, { passive: false });

    const release = () => {
      remeasureRef.current = () => {};
      stage.removeEventListener('touchstart', blockTouch);
      stage.removeEventListener('touchmove', blockTouch);
    };
    if (typeof ResizeObserver === 'undefined') return release;
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => {
      observer.disconnect();
      release();
    };
  }, [stage, lesson.coordinateSpace, layout, tabletNoticeOpen]);

  const paint = useCallback(() => {
    const surface = surfaceRef.current;
    if (!canvas || !surface) return;
    const ctx = canvas.getContext('2d');
    if (ctx) surface.compositeTo(ctx);
  }, [canvas, surfaceRef]);

  const paintScheduledRef = useRef(false);
  const schedulePaint = useCallback(() => {
    // One composite per animation frame, however many samples arrived.
    if (paintScheduledRef.current) return;
    paintScheduledRef.current = true;
    requestAnimationFrame(() => {
      paintScheduledRef.current = false;
      paint();
    });
  }, [paint]);

  useEffect(() => {
    if (!canvas || !viewport) return;

    sizeCanvas(canvas, viewport);

    let surface = surfaceRef.current;
    if (!surface) {
      surface = new ArtworkSurface(lesson.coordinateSpace, viewport);
      surface.setClipPaths(clipPaths);
      surfaceRef.current = surface;
    } else {
      surface.resize(viewport);
    }
    // Replaying from the session after every committed stroke keeps the pixels
    // and the stroke log in step, including after an undo in the middle of the
    // log, and costs nothing on the pointermove path.
    surface.replay(renderStrokes);
    paint();
  }, [canvas, viewport, renderStrokes, clipPaths, lesson.coordinateSpace, paint, surfaceRef]);

  // --- pointer input ---------------------------------------------------------

  const pendingRef = useRef<PendingStroke | null>(null);
  const [rejection, setRejection] = useState<string | null>(null);
  const [controlTab, setControlTab] = useState<'drawing' | 'help'>('drawing');

  const discardLiveStroke = useCallback(() => {
    // A multi-finger gesture must not leave the dot the first finger started.
    // Replay the committed strokes only — no session update, so this stays off
    // the React path the same way a pointermove does.
    const surface = surfaceRef.current;
    pendingRef.current = null;
    if (!surface) return;
    surface.endStroke();
    surface.replay(toRenderStrokes(stateRef.current.strokes));
    paint();
  }, [paint, surfaceRef]);

  useEffect(() => {
    // A fullscreen or rotation change moves the canvas under the finger.
    // Samples taken before and after that change are not in the same mapping,
    // so the line in progress is thrown away instead of saved crooked.
    let frame = 0;
    const onViewportChange = () => {
      if (pendingRef.current || surfaceRef.current?.hasLiveStroke()) {
        discardLiveStroke();
      }
      remeasureRef.current();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        remeasureRef.current();
      });
    };
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('orientationchange', onViewportChange);
    document.addEventListener('fullscreenchange', onViewportChange);
    const visual = window.visualViewport;
    visual?.addEventListener('resize', onViewportChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('orientationchange', onViewportChange);
      document.removeEventListener('fullscreenchange', onViewportChange);
      visual?.removeEventListener('resize', onViewportChange);
    };
  }, [discardLiveStroke, surfaceRef]);

  useStrokeInput(canvas, lesson.coordinateSpace, {
    accepts: (pointerType) => acceptsPointerType(state.inputMode, pointerType),
    inputMode: state.inputMode,
    rejected: (pointerType) => setRejection(rejectionMessage(state.inputMode, pointerType)),
    clearRejection: () => setRejection(null),
    discard: discardLiveStroke,
    undo: () => dispatch({ type: 'undo' }),
    redo: () => dispatch({ type: 'redo' }),
    pinch: (gesture) => {
      if (trace?.locked) return;
      const fitted = viewport;
      if (!fitted || fitted.cssWidth <= 0 || fitted.cssHeight <= 0) return;
      if (pinchOriginRef.current === null) pinchOriginRef.current = viewRef.current;
      const { width, height } = stageSizeRef.current;
      applyView(
        pinchView({
          stageWidth: width,
          stageHeight: height,
          fittedWidth: fitted.cssWidth,
          fittedHeight: fitted.cssHeight,
          startView: pinchOriginRef.current,
          startMidX: gesture.startMidX,
          startMidY: gesture.startMidY,
          startDistance: gesture.startDistance,
          midX: gesture.midX,
          midY: gesture.midY,
          distance: gesture.distance,
          placement: placementRef.current,
        }),
        false,
      );
    },
    settle: () => {
      pinchOriginRef.current = null;
      applyView(viewRef.current, true);
    },

    begin: (point) => {
      const surface = surfaceRef.current;
      if (!surface) return;
      // Guarded: calling setState with the value it already holds still costs a
      // render before React bails out, and pointer-down is on the hot path.
      if (rejection !== null) setRejection(null);

      // FR-03: the tool is resolved once, here. Nothing can change colour or
      // width for the rest of this stroke.
      const resolved = effectiveToolPreset(lesson, state);
      const spec: LiveStrokeSpec = {
        color: resolved.color,
        width: resolved.widthViewbox,
        layer: activeLayerId(lesson, state),
        erase: resolved.tool === 'eraser',
        // An eraser is never confined to a colour region: the child has to be
        // able to take back anything they drew.
        clipPathIds: resolved.tool === 'eraser' ? [] : activeClipRegionIds(lesson, state),
        eraseAll: state.freeCreation && resolved.tool === 'eraser',
      };
      pendingRef.current = { spec, stepId: drawingStepId(lesson, state), tool: resolved.tool };
      surface.beginStroke(spec, point);
      schedulePaint();
    },

    extend: (point) => {
      surfaceRef.current?.extendStroke(point);
      schedulePaint();
    },

    end: () => {
      const points = surfaceRef.current?.endStroke();
      const pending = pendingRef.current;
      pendingRef.current = null;
      if (!points || points.length === 0 || !pending) return;

      // A cancelled pointer commits what it actually drew. Nothing is carried
      // over to the next pointerdown, so the connecting line AT-17 warns about
      // cannot form.
      dispatch({
        type: 'commit-stroke',
        stroke: {
          id: newId(),
          stepId: pending.stepId,
          layerId: pending.spec.layer,
          points: [...points],
          color: pending.spec.color,
          width: pending.spec.width,
          tool: pending.tool,
          clipRegionIds: pending.spec.clipPathIds,
        },
      });
    },
  });

  // --- guide visibility ------------------------------------------------------

  const overlayMode = guideOverlayMode(state.assistanceMode);

  /**
   * Guide visibility is derived rather than reset.
   *
   * `hintWindow` records which step and mode a deliberate show/hide applied to.
   * When the child moves to another step or changes the assistance mode the key
   * stops matching, so the default for the new situation applies on its own:
   * always on for `visible`, on until it times out for `temporary`, off until
   * asked for `independent` (FR-06, FR-07, FR-08).
   */
  const guideKey = `${state.currentStepIndex}:${overlayMode}`;
  const [hintWindow, setHintWindow] = useState({ key: '', open: false, nonce: 0 });

  const guidesVisible =
    overlayMode === 'persistent'
      ? true
      : hintWindow.key === guideKey
        ? hintWindow.open
        : overlayMode === 'timed';

  useEffect(() => {
    if (overlayMode === 'persistent' || !guidesVisible) return;
    const timer = setTimeout(
      () => setHintWindow({ key: guideKey, open: false, nonce: 0 }),
      state.hintDurationMs,
    );
    return () => clearTimeout(timer);
    // `nonce` restarts the countdown when the child asks again while the guide
    // is still on screen.
  }, [overlayMode, guidesVisible, guideKey, state.hintDurationMs, hintWindow.nonce]);

  const showHint = useCallback(() => {
    // AT-03: pure overlay state. No stroke is touched and the step does not
    // change.
    setHintWindow((previous) => ({ key: guideKey, open: true, nonce: previous.nonce + 1 }));
  }, [guideKey]);

  const startOver = () => {
    if (restartingRef.current) return;
    restartingRef.current = true;
    setRestartError(null);
    setResumeToastHidden(true);
    void clearSession(reduceSession(lesson, stateRef.current, { type: 'restart' }))
      .then(() => {
        setHintWindow({ key: '', open: false, nonce: 0 });
        dispatch({ type: 'restart' });
      })
      .catch(() => setRestartError('Belum bisa mulai gambar baru. Coba lagi.'))
      .finally(() => {
        restartingRef.current = false;
      });
  };

  if (state.finished) {
    return (
      <FinishScreen
        lesson={lesson}
        state={state}
        clipPaths={clipPaths}
        {...(traceUnderlay ? { underlay: traceUnderlay } : {})}
        {...(trace && onTraceChange ? {
          includePhoto: trace.includeInExport,
          onIncludePhoto: (include: boolean) => onTraceChange({ includeInExport: include }),
          ...(trace.source ? { traceSource: trace.source } : {}),
        } : {})}
        onKeepDrawing={() => {
          if (restartingRef.current) return;
          setRestartError(null);
          dispatch({ type: 'reopen' });
        }}
        onDrawFreely={() => {
          if (restartingRef.current) return;
          setRestartError(null);
          dispatch({ type: 'enter-free-creation' });
        }}
        onChoosePicture={choosePicture}
        onStartFresh={startOver}
        restartError={restartError}
      />
    );
  }

  const sheetBottom = viewport == null
    ? null
    : stageBox.height / 2 + placement.offsetY + viewport.cssHeight / 2;

  return (
    <div
      className="pad"
      style={
        sheetBottom == null
          ? undefined
          : ({ '--sheet-bottom': `${Math.round(sheetBottom)}px` } as CSSProperties)
      }
    >
      {/* The instruction bar and the next-step bar are in the flow, so the
          stage is only the space that is left. Nothing in the bar can cover
          the paper. */}
      <div className="pad__stage" ref={setStage}>
        <div
          className="stage__frame"
          ref={frameRef}
          style={
            viewport
              ? {
                  width: `${viewport.cssWidth}px`,
                  height: `${viewport.cssHeight}px`,
                  transform: viewTransformCss(view, placement),
                }
              : undefined
          }
        >
          {trace && viewport && (
            <TraceLayer
              image={trace.image}
              placement={trace.placement}
              opacity={trace.opacity}
              visible={trace.visible}
              locked={trace.locked}
              viewport={viewport}
              spaceWidth={lesson.coordinateSpace.width}
              onMove={(dx, dy) => onTraceChange?.({
                placement: movePhoto(trace.placement, dx, dy, lesson.coordinateSpace.width, lesson.coordinateSpace.height),
              })}
            />
          )}
          <canvas
            ref={setCanvas}
            className="stage__canvas"
            role="img"
            aria-label={t('canvasLabel', { instruction: shownStep.instruction })}
          />
          {viewport && (
            <GuideOverlay
              space={lesson.coordinateSpace}
              paths={shownStep.guidePaths}
              visible={guidesVisible && !state.freeCreation}
              widthCss={viewport.cssWidth}
              heightCss={viewport.cssHeight}
              playId={`${shownStep.id}:${playId}`}
              motion={motion}
            />
          )}
        </div>
      </div>

      <div className="pad__chrome">
        <header className="float-header">
          <button type="button" className="button float-header__back" onClick={choosePicture}>
            <span aria-hidden="true">← </span>
            <span className="button__text">{t('choosePicture')}</span>
          </button>
          <div className="float-header__titles">
            <h1 className="pad__title">{copy.title}</h1>
            <p className="pad__subtitle">{copy.subtitle}</p>
          </div>
          <p className="pad__status" role="status">
            {statusLabel(saveStatus, durable, t)}
          </p>
          <ColorWell state={state} preset={preset} dispatch={dispatch} />
        </header>

        <section className="instruction-bar" data-testid="instruction-bar">
        {notice === RESUME_NOTICE && !resumeToastHidden && (
          <div className="resume-toast" role="status">
            <p>{say(locale, notice)}</p>
            <button type="button" className="resume-toast__action" onClick={startOver}>
              {t('startOver')}
            </button>
          </div>
        )}

        {cheerToken > 0 && (
          <div className="step-cheer" data-motion={motion} role="status" aria-label={t('cheer')}>
            <span aria-hidden="true">★</span>
          </div>
        )}

        <div className="float-notices">
          {notice !== null && notice !== RESUME_NOTICE && <p className="banner">{say(locale, notice)}</p>}
          {!durable && (
            <p className="banner banner--warning">{t('notDurable')}</p>
          )}
          {saveStatus.kind === 'storage-full' && (
            <p className="banner banner--warning">{t('storageFull')}</p>
          )}
          {saveStatus.kind === 'failed' && (
            <p className="banner banner--warning">{t('saveMaybeFailed')}</p>
          )}
          {restartError !== null && (
            <p className="banner banner--warning" role="alert">{say(locale, restartError)}</p>
          )}
          {rejection !== null && <p className="banner">{say(locale, rejection)}</p>}
        </div>

        {moreOpen && (
          <BrushSlider
            stepWidth={lesson.steps[state.currentStepIndex]?.toolPreset.widthViewbox ?? preset.widthViewbox}
            tool={preset.tool}
            preset={preset}
            dispatch={dispatch}
          />
        )}

        {lesson.id !== TRACE_LESSON.id && <StepReference lesson={copy} step={shownStep} />}
        {trace && onTraceChange && (
          <TraceControls
            trace={trace}
            spaceWidth={lesson.coordinateSpace.width}
            spaceHeight={lesson.coordinateSpace.height}
            onChange={onTraceChange}
          />
        )}
        <div className="step-card">
          <StepPanel
            lesson={copy}
            state={state}
            step={shownStep}
            startCollapsed={layout !== 'tablet'}
            onReplay={() => setPlayId((id) => id + 1)}
          />
        </div>
        </section>
        <div className="step-nav">
          <StepNavigation
            lesson={lesson}
            state={state}
            onFinish={() => dispatch({ type: 'finish' })}
            dispatch={dispatch}
          />
        </div>

        <aside className="float-dock">
          <div className="pad__control-panel" data-active="true">
            <Toolbar
              state={state}
              canUndo={canUndo(lesson, state)}
              canRedo={canRedo(state)}
              dispatch={dispatch}
              stepTool={state.freeCreation ? 'brush' : (lesson.steps[state.currentStepIndex]?.toolPreset.tool ?? 'brush')}
              moreOpen={moreOpen}
              onToggleMore={() => setMoreOpen((open) => !open)}
              isColorStep={isColorStep}
              guidesVisible={guidesVisible}
              onShowHint={showHint}
            />
          </div>
          <button
            type="button"
            className="chip float-dock__help"
            aria-label={t('help')}
            aria-pressed={controlTab === 'help'}
            aria-expanded={controlTab === 'help'}
            onClick={() => setControlTab((tab) => (tab === 'help' ? 'drawing' : 'help'))}
          >
            <span aria-hidden="true">?</span>
          </button>
          <FullscreenToggle />
          {(view.zoom !== 1 || view.panX !== 0 || view.panY !== 0) && (
            <button
              type="button"
              className="chip float-dock__fit"
              aria-label={t('fitScreen')}
              title={t('fitScreen')}
              onClick={() => applyView(FIT_VIEW, true)}
            >
              <FitIcon />
            </button>
          )}
          <button
            type="button"
            className="chip float-dock__mute"
            aria-pressed={cheerMuted}
            aria-label={cheerMuted ? t('unmuteCheer') : t('muteCheer')}
            onClick={() => {
              setCheerMuted((muted) => {
                const next = !muted;
                try {
                  localStorage.setItem(CHEER_MUTE_KEY, next ? '1' : '0');
                } catch {
                  /* A private window can refuse the mute flag. The button still toggles. */
                }
                return next;
              });
            }}
          >
            <span aria-hidden="true">{cheerMuted ? '🔇' : '🔔'}</span>
          </button>
          <div className="pad__control-panel float-help" data-active={controlTab === 'help'}>
            <LanguageSwitch />
            <ChildHelp
              lesson={lesson}
              state={state}
              step={shownStep}
              dispatch={dispatch}
              onRestart={startOver}
              onReplay={() => setPlayId((id) => id + 1)}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

function FitIcon() {
  return (
    <svg className="chip-icon" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <circle cx="10" cy="10" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M14.2 14.2 L20 20" />
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M10 7.4 v5.2 M8.3 12.6 h3.4" />
    </svg>
  );
}

function FullscreenToggle() {
  const { t } = useI18n();
  const [active, setActive] = useState(isDocumentFullscreen);
  useEffect(() => {
    const sync = () => setActive(isDocumentFullscreen());
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);
  return (
    <button
      type="button"
      className="chip float-dock__fullscreen"
      aria-label={active ? t('exitFullscreen') : t('enterFullscreen')}
      aria-pressed={active}
      onClick={() => {
        if (isDocumentFullscreen()) exitDocumentFullscreen();
        else requestDocumentFullscreen();
      }}
    >
      <svg className="chip-icon" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"
        />
      </svg>
    </button>
  );
}

function isPreferenceAction(action: SessionAction): boolean {
  switch (action.type) {
    case 'set-assistance-mode':
    case 'set-hint-duration':
    case 'set-input-mode':
    case 'set-tool':
    case 'set-custom-color':
    case 'use-guide-color':
    case 'set-custom-width':
    case 'clear-custom-width':
    case 'set-boundary-assist':
      return true;
    default:
      return false;
  }
}

function sizeCanvas(canvas: HTMLCanvasElement, viewport: Viewport): void {
  const { width, height } = backingSize(viewport);
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = `${viewport.cssWidth}px`;
  canvas.style.height = `${viewport.cssHeight}px`;
}

function statusLabel(
  status: SaveStatus,
  durable: boolean,
  t: (key: MessageKey) => string,
): string {
  if (!durable) return t('notDurableShort');
  switch (status.kind) {
    case 'idle':
      return t('ready');
    case 'saving':
      return t('saving');
    case 'saved':
      return t('saved');
    case 'storage-full':
      return t('storageFullShort');
    case 'failed':
      return t('saveFailedShort');
  }
}
