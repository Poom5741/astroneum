import { D as Datafeed, S as SymbolInfo, P as Period, C as CandleData, N as Nullable } from '../DataLoader-CaBdLrrI.js';
import 'react';

type BarReplayState = 'idle' | 'playing' | 'paused' | 'finished';
interface BarReplayOptions {
    /** The datafeed to load historical bars from. */
    datafeed: Datafeed;
    /** Symbol to replay. */
    symbol: SymbolInfo;
    /** Period to replay. */
    period: Period;
    /**
     * Timestamp (ms) to start the replay from.
     * If omitted, uses the earliest bar in the loaded history.
     */
    startTime?: number;
    /**
     * Timestamp (ms) to end the replay at.
     * If omitted, replays to the latest available bar.
     */
    endTime?: number;
    /**
     * Milliseconds between each bar step when playing automatically.
     * Default: 500ms
     */
    intervalMs?: number;
    /**
     * Number of initial bars to pre-load before replay begins.
     * Default: 300
     */
    initialBars?: number;
    /** Called whenever a new bar is emitted during replay. */
    onBar?: (bar: CandleData, index: number, total: number) => void;
    /** Called when replay state changes. */
    onStateChange?: (state: BarReplayState) => void;
    /** Called when replay finishes (reached endTime or last bar). */
    onFinish?: () => void;
}
/**
 * Historical bar replay engine for manual strategy testing.
 *
 * Important: for realistic backtesting, use `getRevealedBars()` to feed only
 * bars up to the cursor into the chart. This ensures indicators only see data
 * available at the replay point — not future bars.
 *
 * Usage:
 * ```ts
 * const replay = new BarReplay({
 *   datafeed,
 *   symbol: { ticker: 'AAPL' },
 *   period: { multiplier: 1, timespan: 'day', text: 'D' },
 *   onBar: (bar, idx, total) => {
 *     // Feed only revealed bars for realistic indicator calculations
 *     chart.setData(replay.getRevealedBars())
 *   },
 *   onStateChange: (s) => console.log('state:', s),
 * })
 *
 * await replay.load()
 * // Initialize chart with pre-replay context only
 * chart.setData(replay.getRevealedBars())
 * replay.play()
 * ```
 */
declare class BarReplay {
    private _opts;
    private _bars;
    private _cursor;
    private _state;
    private _timer;
    constructor(options: BarReplayOptions);
    private _setState;
    private _emitCurrent;
    private _advance;
    private _stop;
    /**
     * Load historical bars from the datafeed.
     * Must be called before play/step.
     */
    load(): Promise<void>;
    /**
     * Get the bars that have been "revealed" so far (up to and including cursor).
     * Use this to initialise the chart with the pre-replay context bars.
     */
    getRevealedBars(): CandleData[];
    /** Get all loaded bars (for reference). */
    getAllBars(): CandleData[];
    /** Current replay state. */
    get state(): BarReplayState;
    /** Index of the current bar (0-based from start of loaded bars). */
    get cursor(): number;
    /** Total number of loaded bars. */
    get total(): number;
    /** Current bar or null if no bars loaded. */
    get currentBar(): Nullable<CandleData>;
    /** Progress as a value between 0 and 1. */
    get progress(): number;
    /**
     * Start auto-playing the replay at the configured interval.
     */
    play(): void;
    /**
     * Pause auto-play. Use play() to resume.
     */
    pause(): void;
    /**
     * Toggle between play and pause.
     */
    togglePlayPause(): void;
    /**
     * Advance by one bar (manual step). Pauses auto-play if running.
     */
    stepForward(): void;
    /**
     * Go back one bar. Pauses auto-play if running.
     */
    stepBack(): void;
    /**
     * Jump to a specific bar index. Pauses auto-play.
     */
    seekTo(index: number): void;
    /**
     * Seek to a timestamp. Finds the nearest bar at or before the given time.
     */
    seekToTime(timestamp: number): void;
    /**
     * Change the playback speed.
     * @param intervalMs Milliseconds between bars (lower = faster)
     */
    setSpeed(intervalMs: number): void;
    /**
     * Reset replay to the beginning (before initial pre-load position).
     */
    reset(): void;
    /**
     * Stop and clean up. Call when done with this instance.
     */
    destroy(): void;
}

export { BarReplay, type BarReplayOptions, type BarReplayState };
