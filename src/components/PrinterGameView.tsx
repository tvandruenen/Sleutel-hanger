import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Star, Volume2, VolumeX } from 'lucide-react';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

type KeychainShapeId = 'plaatje' | 'ster' | 'hart' | 'schild';

interface GameShape {
  id: KeychainShapeId;
  label: string;
}

interface GameFilament {
  id: string;
  label: string;
  fill: string;
  shade: string;
  stroke: string;
}

interface GameStats {
  bestScore: number;
  printedCount: number;
  soundEnabled: boolean;
}

const GAME_STORAGE_KEY = 'sketchup_sleutelhanger_printer_game_v1';

const GAME_SHAPES: GameShape[] = [
  { id: 'plaatje', label: 'Naamplaatje' },
  { id: 'ster', label: 'Ster' },
  { id: 'hart', label: 'Hart' },
  { id: 'schild', label: 'Schild' },
];

const GAME_FILAMENTS: GameFilament[] = [
  { id: 'blauw', label: 'Zeeblauw', fill: '#38BDF8', shade: '#0284C7', stroke: '#0369A1' },
  { id: 'rood', label: 'Koraalrood', fill: '#FB7185', shade: '#E11D48', stroke: '#BE123C' },
  { id: 'geel', label: 'Zonnegeel', fill: '#FACC15', shade: '#D97706', stroke: '#B45309' },
  { id: 'groen', label: 'Grasgroen', fill: '#34D399', shade: '#059669', stroke: '#047857' },
];

const TOTAL_LAYERS = 6;
const SEGMENTS_PER_LAYER = 8;

// Nozzle x moves between 10% and 90%.
// Hole zone: 21%..34%
// Print zone: 38%..78% (40% wide -> 8 segments of 5% each)
const HOLE_MIN = 21;
const HOLE_MAX = 34;
const PRINT_MIN = 38;
const PRINT_MAX = 78;

function loadGameStats(): GameStats {
  try {
    const raw = localStorage.getItem(GAME_STORAGE_KEY);
    if (!raw) return { bestScore: 0, printedCount: 0, soundEnabled: true };
    const parsed = JSON.parse(raw) as Partial<GameStats>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      printedCount: typeof parsed.printedCount === 'number' ? parsed.printedCount : 0,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
    };
  } catch {
    return { bestScore: 0, printedCount: 0, soundEnabled: true };
  }
}

function playTone(
  audioCtxRef: { current: AudioContext | null },
  enabled: boolean,
  freq: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  volume = 0.07
) {
  if (!enabled) return;
  try {
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      audioCtxRef.current = new Ctx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationSec);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

function KeychainPreviewSvg({
  shapeId,
  filament,
  layersPrinted,
  holeBlocked,
  finished,
}: {
  shapeId: KeychainShapeId;
  filament: GameFilament;
  layersPrinted: number;
  holeBlocked: boolean;
  finished: boolean;
}) {
  const heightRatio = Math.max(0.14, layersPrinted / TOTAL_LAYERS);

  const renderShapeBody = (offsetY: number, fill: string, stroke: string) => {
    switch (shapeId) {
      case 'plaatje':
        return (
          <rect
            x="40"
            y={30 + offsetY}
            width="140"
            height="66"
            rx="22"
            fill={fill}
            stroke={stroke}
            strokeWidth="2.5"
          />
        );
      case 'ster':
        return (
          <path
            d={`M48 ${44 + offsetY} Q40 ${63 + offsetY} 48 ${82 + offsetY} L92 ${82 + offsetY} L112 ${96 + offsetY} L134 ${80 + offsetY} L162 ${96 + offsetY} L156 ${68 + offsetY} L178 ${50 + offsetY} L148 ${46 + offsetY} L134 ${22 + offsetY} L120 ${46 + offsetY} L92 ${44 + offsetY} Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
      case 'hart':
        return (
          <path
            d={`M46 ${44 + offsetY} C36 ${54 + offsetY} 38 ${74 + offsetY} 54 ${82 + offsetY} L118 ${82 + offsetY} L150 ${98 + offsetY} C178 ${82 + offsetY} 186 ${58 + offsetY} 174 ${40 + offsetY} C164 ${26 + offsetY} 144 ${30 + offsetY} 134 ${42 + offsetY} C124 ${30 + offsetY} 106 ${26 + offsetY} 94 ${42 + offsetY} Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
      case 'schild':
        return (
          <path
            d={`M44 ${34 + offsetY} H166 V68 C166 ${86 + offsetY} 134 ${98 + offsetY} 120 ${100 + offsetY} C106 ${98 + offsetY} 76 ${86 + offsetY} 76 ${68 + offsetY} H44 Z`}
            fill={fill}
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        );
    }
  };

  return (
    <svg viewBox="0 0 220 130" className="w-44 h-auto mx-auto" aria-hidden="true">
      {finished && (
        <g>
          <circle cx="34" cy="63" r="18" fill="none" stroke="#64748B" strokeWidth="4" />
          <circle cx="34" cy="63" r="18" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
        </g>
      )}

      {layersPrinted > 0 &&
        renderShapeBody(Math.round(9 * heightRatio), filament.shade, filament.stroke)}

      {layersPrinted > 0
        ? renderShapeBody(0, filament.fill, filament.stroke)
        : renderShapeBody(0, '#F1F5F9', '#94A3B8')}

      <circle
        cx="60"
        cy="63"
        r="10"
        fill={holeBlocked ? filament.fill : '#FFFFFF'}
        stroke={holeBlocked ? '#DC2626' : layersPrinted > 0 ? filament.stroke : '#94A3B8'}
        strokeWidth="2.5"
        strokeDasharray={holeBlocked ? '3 2' : undefined}
      />

      {finished && (
        <text x="124" y="68" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0F172A">
          3D-KLAAR
        </text>
      )}
    </svg>
  );
}

export function PrinterGameView({ onBack }: { onBack: () => void }) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [shapeId, setShapeId] = useState<KeychainShapeId>('plaatje');
  const [filament, setFilament] = useState<GameFilament>(GAME_FILAMENTS[0]);
  const [stats, setStats] = useState<GameStats>(loadGameStats);

  const [layers, setLayers] = useState(0);
  const [segments, setSegments] = useState<boolean[]>(() =>
    Array(SEGMENTS_PER_LAYER).fill(false)
  );
  const [score, setScore] = useState(0);
  const [spills, setSpills] = useState(0);
  const [holeBlocked, setHoleBlocked] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [nozzleX, setNozzleX] = useState(14);
  const [feedback, setFeedback] = useState(
    'Houd Spatie (of de knop) ingedrukt zodra de printkop boven de groene Printzone is!'
  );

  // Refs for real-time 60fps loop without stale closures
  const nozzleRef = useRef(14);
  const dirRef = useRef(1);
  const isHoldingRef = useRef(false);
  const holeBlockedRef = useRef(false);
  const holeFillRef = useRef(0);
  const spillCooldownRef = useRef(0);
  const layersRef = useRef(0);
  const segmentsRef = useRef<boolean[]>(Array(SEGMENTS_PER_LAYER).fill(false));
  const scoreRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(GAME_STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage errors
    }
  }, [stats]);

  const toggleSound = () => {
    setStats((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const finishRound = useCallback(
    (finalScore: number) => {
      isHoldingRef.current = false;
      setIsHolding(false);
      playTone(audioCtxRef, stats.soundEnabled, 523.25, 0.14);
      setTimeout(() => playTone(audioCtxRef, stats.soundEnabled, 659.25, 0.14), 110);
      setTimeout(() => playTone(audioCtxRef, stats.soundEnabled, 783.99, 0.22), 220);

      setStats((prev) => ({
        ...prev,
        bestScore: Math.max(prev.bestScore, finalScore),
        printedCount: prev.printedCount + 1,
      }));
      setGameState('ROUND_SUMMARY');
    },
    [stats.soundEnabled]
  );

  // Main 3D printer animation & continuous extrusion loop
  useEffect(() => {
    if (gameState !== 'PLAYING') {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000);
      lastTimeRef.current = now;

      // Speed increases gently per layer
      const speed = 35 + layersRef.current * 3.5;
      let nextX = nozzleRef.current + dirRef.current * speed * dt;
      if (nextX >= 88) {
        nextX = 88;
        dirRef.current = -1;
      } else if (nextX <= 12) {
        nextX = 12;
        dirRef.current = 1;
      }
      nozzleRef.current = nextX;
      setNozzleX(nextX);

      if (spillCooldownRef.current > 0) {
        spillCooldownRef.current = Math.max(0, spillCooldownRef.current - dt);
      }

      // Continuous extrusion while holding Space or Print button
      if (isHoldingRef.current && !holeBlockedRef.current) {
        if (nextX >= PRINT_MIN && nextX <= PRINT_MAX) {
          const segWidth = (PRINT_MAX - PRINT_MIN) / SEGMENTS_PER_LAYER;
          const idx = Math.min(
            SEGMENTS_PER_LAYER - 1,
            Math.max(0, Math.floor((nextX - PRINT_MIN) / segWidth))
          );

          if (!segmentsRef.current[idx]) {
            const updated = [...segmentsRef.current];
            updated[idx] = true;
            segmentsRef.current = updated;
            setSegments(updated);

            scoreRef.current += 5;
            setScore(scoreRef.current);
            playTone(audioCtxRef, stats.soundEnabled, 420 + idx * 25, 0.05, 'sine', 0.04);

            // Check if whole layer is filled!
            if (updated.every(Boolean)) {
              const nextLayer = layersRef.current + 1;
              layersRef.current = nextLayer;
              setLayers(nextLayer);

              scoreRef.current += 20;
              setScore(scoreRef.current);

              if (nextLayer >= TOTAL_LAYERS) {
                finishRound(scoreRef.current);
                return;
              } else {
                const fresh = Array(SEGMENTS_PER_LAYER).fill(false);
                segmentsRef.current = fresh;
                setSegments(fresh);
                playTone(audioCtxRef, stats.soundEnabled, 660, 0.12, 'triangle', 0.06);
                setFeedback(
                  `Laag ${nextLayer}/${TOTAL_LAYERS} klaar! De printer gaat een stukje omhoog (+20 pt).`
                );
              }
            }
          }
        } else if (nextX >= HOLE_MIN && nextX <= HOLE_MAX) {
          // Extruding over the keyring hole fills it up!
          holeFillRef.current += dt;
          if (holeFillRef.current >= 0.14) {
            holeFillRef.current = 0;
            holeBlockedRef.current = true;
            setHoleBlocked(true);
            isHoldingRef.current = false;
            setIsHolding(false);
            setSpills((s) => s + 1);
            playTone(audioCtxRef, stats.soundEnabled, 210, 0.15, 'sawtooth', 0.06);
            setFeedback(
              'Oeps! Je hield hem ingedrukt boven het gat. Klik om het gaatje open te maken!'
            );
          }
        } else if (spillCooldownRef.current === 0) {
          // Extruding onto empty build plate
          spillCooldownRef.current = 0.5;
          setSpills((s) => s + 1);
          playTone(audioCtxRef, stats.soundEnabled, 260, 0.08, 'triangle', 0.04);
          setFeedback('Buiten de vorm! Laat los zodra de kop uit de groene zone gaat.');
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, [finishRound, gameState, stats.soundEnabled]);

  const startNewRound = useCallback((chosenShape?: KeychainShapeId) => {
    if (chosenShape) setShapeId(chosenShape);
    layersRef.current = 0;
    segmentsRef.current = Array(SEGMENTS_PER_LAYER).fill(false);
    scoreRef.current = 0;
    holeBlockedRef.current = false;
    holeFillRef.current = 0;
    isHoldingRef.current = false;
    nozzleRef.current = 14;
    dirRef.current = 1;

    setLayers(0);
    setSegments(Array(SEGMENTS_PER_LAYER).fill(false));
    setScore(0);
    setSpills(0);
    setHoleBlocked(false);
    setIsHolding(false);
    setNozzleX(14);
    setFeedback('Houd Spatie (of de blauwe knop) ingedrukt boven de groene Printzone!');
    setGameState('PLAYING');
  }, []);

  const startHold = useCallback(() => {
    if (gameState !== 'PLAYING' || holeBlockedRef.current) return;
    isHoldingRef.current = true;
    setIsHolding(true);
  }, [gameState]);

  const stopHold = useCallback(() => {
    isHoldingRef.current = false;
    setIsHolding(false);
  }, []);

  const handleClearHole = () => {
    if (!holeBlockedRef.current) return;
    holeBlockedRef.current = false;
    holeFillRef.current = 0;
    setHoleBlocked(false);
    playTone(audioCtxRef, stats.soundEnabled, 460, 0.1);
    setFeedback('Gaatje weer open! Houd Spatie weer ingedrukt boven de groene Printzone.');
  };

  // Spacebar hold controls (keydown / keyup + blur safety)
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) {
          startHold();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        stopHold();
      }
    };

    const onBlur = () => {
      stopHold();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [gameState, startHold, stopHold]);

  const earnedStars = spills <= 1 ? 3 : spills <= 4 ? 2 : 1;
  const filledSegmentsCount = segments.filter(Boolean).length;
  const isOverPrintZone = nozzleX >= PRINT_MIN && nozzleX <= PRINT_MAX;

  return (
    <div className="space-y-4">
      {/* Header row */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-slate-900">3D-Print Spel</h1>
          <p className="text-xs sm:text-sm text-slate-600 tabular-nums">
            Geprint: <strong className="text-slate-900">{stats.printedCount}</strong> · Beste score:{' '}
            <strong className="text-slate-900">{stats.bestScore} pt</strong>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={stats.soundEnabled ? 'Geluid uitzetten' : 'Geluid aanzetten'}
            className="min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5"
          >
            {stats.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-sky-600" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" aria-hidden="true" />
            )}
            <span className="hidden min-[440px]:inline">
              {stats.soundEnabled ? 'Geluid aan' : 'Geluid uit'}
            </span>
          </button>

          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Terug</span>
          </button>
        </div>
      </div>

      {/* TITLE MENU */}
      {gameState === 'TITLE_MENU' && (
        <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-slate-900">
              Bouw je sleutelhanger op net als een echte 3D-printer!
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Houd <strong>Spatie</strong> (of de printknop) ingedrukt terwijl de printkop over de
              groene <strong>Printzone</strong> schuift. Laat los bij het gaatje en buiten de
              vorm!
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700">1. Kies een sleutelhanger-vorm:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {GAME_SHAPES.map((s) => {
                const active = shapeId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setShapeId(s.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                      active
                        ? 'border-sky-600 bg-sky-50 text-sky-900'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300'
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-700">2. Kies een spel-kleur:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {GAME_FILAMENTS.map((f) => {
                const active = filament.id === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilament(f)}
                    className={`min-h-[42px] px-3 py-2 rounded-lg border text-xs font-semibold transition-colors flex items-center gap-2 ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: f.fill }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 py-3">
            <KeychainPreviewSvg
              shapeId={shapeId}
              filament={filament}
              layersPrinted={TOTAL_LAYERS}
              holeBlocked={false}
              finished={false}
            />
          </div>

          <button
            type="button"
            onClick={() => startNewRound()}
            className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-sky-600 text-sm font-bold text-white hover:bg-sky-700 inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            <Play className="w-4 h-4" aria-hidden="true" />
            <span>Start met printen</span>
          </button>
        </section>
      )}

      {/* ACTIVE PLAY */}
      {gameState === 'PLAYING' && (
        <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 select-none">
          {/* Unobtrusive HUD */}
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 tabular-nums border-b border-slate-100 pb-3">
            <span>
              Laag: <strong className="text-slate-900">{layers}/{TOTAL_LAYERS}</strong>
            </span>
            <span>
              Laag-vulling:{' '}
              <strong className="text-emerald-700">
                {filledSegmentsCount}/{SEGMENTS_PER_LAYER}
              </strong>
            </span>
            <span>
              Score: <strong className="text-sky-700">{score} pt</strong>
            </span>
          </div>

          {/* 3D Printer Visual Stage */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-3">
            {/* Printer gantry + moving nozzle + live filament stream + growing layer */}
            <div className="relative h-32 border-x-4 border-t-4 border-slate-400 rounded-t-xl bg-white overflow-hidden">
              {/* Gantry rail moves gently up per printed layer */}
              <div
                className="absolute inset-x-0 h-2 bg-slate-200 transition-all duration-150"
                style={{ top: `${24 - layers * 2.5}px` }}
              />

              {/* Moving printhead (nozzle) */}
              <div
                className="absolute -translate-x-1/2 flex flex-col items-center will-change-transform"
                style={{
                  left: `${nozzleX}%`,
                  top: `${12 - layers * 2.5}px`,
                }}
              >
                <div
                  className={`w-9 h-7 rounded-md border flex items-center justify-center transition-colors ${
                    isHolding
                      ? 'bg-slate-900 border-amber-500'
                      : 'bg-slate-700 border-slate-800'
                  }`}
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: filament.fill }}
                  />
                </div>
                <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[9px] border-l-transparent border-r-transparent border-t-amber-500" />

                {/* Live molten filament stream when holding! */}
                {isHolding && !holeBlocked && (
                  <div
                    className="w-1.5 rounded-full"
                    style={{
                      height: `${56 - layers * 4}px`,
                      backgroundColor: filament.fill,
                    }}
                  />
                )}
              </div>

              {/* Stacked completed layers rising from the build plate */}
              <div
                className="absolute bottom-7 bg-slate-100/90 border-t border-slate-200"
                style={{ left: `${HOLE_MIN}%`, width: `${PRINT_MAX - HOLE_MIN}%`, height: '42px' }}
              >
                {/* Build-up of completed layers inside Printzone */}
                <div
                  className="absolute bottom-0 flex flex-col-reverse"
                  style={{
                    left: `${((PRINT_MIN - HOLE_MIN) / (PRINT_MAX - HOLE_MIN)) * 100}%`,
                    width: `${((PRINT_MAX - PRINT_MIN) / (PRINT_MAX - HOLE_MIN)) * 100}%`,
                    height: '42px',
                  }}
                >
                  {Array.from({ length: layers }).map((_, lIdx) => (
                    <div
                      key={lIdx}
                      className="w-full h-[5px] border-b border-black/10"
                      style={{ backgroundColor: filament.fill }}
                    />
                  ))}

                  {/* Current layer segments filling in real-time under the nozzle */}
                  <div className="w-full h-[6px] grid grid-cols-8 gap-px bg-slate-200/70">
                    {segments.map((filled, idx) => (
                      <div
                        key={idx}
                        className="h-full transition-colors duration-75"
                        style={{
                          backgroundColor: filled ? filament.fill : 'transparent',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Build plate guide strip */}
              <div className="absolute bottom-0 inset-x-0 h-7 bg-slate-100 border-t border-slate-300">
                <div
                  className="absolute inset-y-0 bg-rose-100 border-x border-rose-300 flex items-center justify-center"
                  style={{ left: `${HOLE_MIN}%`, width: `${HOLE_MAX - HOLE_MIN}%` }}
                >
                  <span className="text-[10px] font-bold text-rose-800">Gat</span>
                </div>

                <div
                  className={`absolute inset-y-0 border-x flex items-center justify-center transition-colors ${
                    isOverPrintZone && isHolding
                      ? 'bg-emerald-200 border-emerald-500'
                      : 'bg-emerald-100 border-emerald-400'
                  }`}
                  style={{ left: `${PRINT_MIN}%`, width: `${PRINT_MAX - PRINT_MIN}%` }}
                >
                  <span className="text-[10px] font-bold text-emerald-900">
                    Printzone (houd vast!)
                  </span>
                </div>
              </div>
            </div>

            {/* Keychain 3D preview growing layer by layer */}
            <div className="py-1">
              <KeychainPreviewSvg
                shapeId={shapeId}
                filament={filament}
                layersPrinted={layers}
                holeBlocked={holeBlocked}
                finished={false}
              />
            </div>
          </div>

          <p
            role="status"
            className={`text-xs sm:text-sm font-semibold text-center min-h-[20px] ${
              holeBlocked ? 'text-rose-700' : 'text-slate-700'
            }`}
          >
            {feedback}
          </p>

          {holeBlocked ? (
            <button
              type="button"
              onClick={handleClearHole}
              className="w-full min-h-[52px] px-5 py-3 rounded-xl bg-rose-600 text-sm font-bold text-white hover:bg-rose-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-600"
            >
              Maak gaatje open! (Push/Pull)
            </button>
          ) : (
            <button
              type="button"
              onPointerDown={startHold}
              onPointerUp={stopHold}
              onPointerLeave={stopHold}
              onPointerCancel={stopHold}
              className={`w-full min-h-[52px] px-5 py-3 rounded-xl text-sm font-bold text-white transition-colors touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                isHolding
                  ? 'bg-emerald-600'
                  : 'bg-sky-600 hover:bg-sky-700'
              }`}
            >
              {isHolding ? 'Aan het printen... (laat los bij het gat!)' : 'Houd Spatie of deze knop ingedrukt'}
            </button>
          )}
        </section>
      )}

      {/* ROUND SUMMARY */}
      {gameState === 'ROUND_SUMMARY' && (
        <section className="rounded-xl border border-emerald-300 bg-white p-5 space-y-4 text-center">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-700">3D-Print voltooid!</p>
            <h2 className="text-xl font-bold text-slate-900">Jouw sleutelhanger is klaar!</h2>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 py-4">
            <KeychainPreviewSvg
              shapeId={shapeId}
              filament={filament}
              layersPrinted={TOTAL_LAYERS}
              holeBlocked={false}
              finished={true}
            />
          </div>

          <div
            className="flex items-center justify-center gap-1.5"
            aria-label={`${earnedStars} van 3 sterren`}
          >
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-6 h-6 ${
                  s <= earnedStars ? 'text-amber-500 fill-amber-400' : 'text-slate-300'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>

          <p className="text-sm text-slate-700 tabular-nums">
            Score: <strong className="text-slate-900">{score} punten</strong> ·{' '}
            {spills <= 1
              ? 'Superstrak geprint zonder knoeien!'
              : 'Mooi opgebouwd en stevig geprint!'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => startNewRound()}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-sky-600 text-sm font-bold text-white hover:bg-sky-700 inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Opnieuw spelen</span>
            </button>
            <button
              type="button"
              onClick={() => setGameState('TITLE_MENU')}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Andere vorm kiezen
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
