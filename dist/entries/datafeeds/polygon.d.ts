import { D as Datafeed, S as SymbolInfo, P as Period, C as CandleData, a as DatafeedSubscribeCallback } from '../../DataLoader-CaBdLrrI.js';
import 'react';

declare class DefaultDatafeed implements Datafeed {
    #private;
    constructor(apiKey: string);
    private _prevSymbolMarket?;
    private _ws?;
    private _reconnectDelay;
    private _reconnectTimer?;
    private _currentSymbol?;
    private _currentCallback?;
    private _prevTickTimestamp;
    private _prevTickOpen;
    private _prevTickHigh;
    private _prevTickLow;
    private _prevTickClose;
    /** Returns true when the incoming tick carries new information. */
    private _isDeltaTick;
    /** Update the rolling reference point for delta comparison. */
    private _updateDeltaRef;
    /**
     * OHLCV-aware coalescer: merges ticks arriving within the same rAF frame
     * into one financially accurate bar (high=max, low=min, close=last, volume=sum).
     * Feeds the merged result into the TickAnimator for smooth close interpolation.
     */
    private readonly _mergeTick;
    /**
     * Smooth price interpolation: animates the last bar's close/high/low values
     * over 120ms so rapid ticks produce fluid motion instead of jarring jumps.
     * The interpolated frame is what actually reaches the chart callback.
     */
    private readonly _animator;
    searchSymbols(search?: string): Promise<SymbolInfo[]>;
    getHistoryData(symbol: SymbolInfo, period: Period, from: number, to: number): Promise<CandleData[]>;
    /**
     * Subscribes to real-time trade ticks for the given symbol.
     * NOTE: Polygon's delayed WebSocket stream delivers raw trades (ev: 'T'),
     * not pre-aggregated OHLCV bars. Bar aggregation is handled by the engine.
     * The `_period` parameter is intentionally unused.
     */
    subscribe(symbol: SymbolInfo, _period: Period, callback: DatafeedSubscribeCallback): void;
    private _setupWS;
    private _scheduleReconnect;
    private _teardownWS;
    /**
     * Tears down the active WebSocket subscription for the given symbol.
     * The `_period` parameter is intentionally unused (matches interface contract).
     */
    unsubscribe(symbol: SymbolInfo, _period: Period): void;
}

interface WebSocketDatafeedOptions {
    /**
     * Duration in milliseconds for TickAnimator smooth interpolation.
     * Set to 0 to disable smoothing. Default: 140
     */
    smoothingDuration?: number;
    /**
     * Base reconnect delay in ms (doubles on each failure). Default: 1000
     */
    reconnectBaseMs?: number;
    /**
     * Maximum reconnect delay in ms. Default: 30000
     */
    reconnectMaxMs?: number;
}
declare abstract class WebSocketDatafeed implements Datafeed {
    protected readonly smoothingDuration: number;
    protected readonly reconnectBaseMs: number;
    protected readonly reconnectMaxMs: number;
    private readonly _sockets;
    private readonly _animators;
    private readonly _reconnectTimers;
    private readonly _reconnectDelays;
    private readonly _manualClose;
    constructor(options?: WebSocketDatafeedOptions);
    /** Fetch historical OHLCV bars from your REST API. */
    abstract getHistoryBars(symbol: SymbolInfo, period: Period, from: number, to: number): Promise<CandleData[]>;
    /**
     * Return the WebSocket URL for the given symbol/period.
     * Called on every (re)connect.
     */
    abstract getWebSocketUrl(symbol: SymbolInfo, period: Period): string;
    /**
     * Parse a raw WebSocket MessageEvent.
     * Return a CandleData object to emit a tick, or null to ignore the message.
     */
    abstract parseMessage(event: MessageEvent, symbol: SymbolInfo, period: Period): CandleData | null;
    /** Optionally override to search your symbol catalogue. Default returns []. */
    searchSymbols(_search?: string): Promise<SymbolInfo[]>;
    /**
     * Called immediately after a WebSocket connection opens.
     * Override to send a subscription frame (e.g., Binance topic subscribe JSON).
     */
    protected onOpen(_ws: WebSocket, _symbol: SymbolInfo, _period: Period): void;
    getHistoryData(symbol: SymbolInfo, period: Period, from: number, to: number): Promise<CandleData[]>;
    subscribe(symbol: SymbolInfo, period: Period, callback: DatafeedSubscribeCallback): void;
    unsubscribe(symbol: SymbolInfo, period: Period): void;
    /**
     * Convert a Period to a Binance-style interval string ('1m', '5m', '1h', etc.)
     * Returns null if the multiplier is not a standard Binance interval.
     */
    protected toInterval(period: Period): string | null;
    /** Period duration in milliseconds. */
    protected periodMs(period: Period): number;
    private _key;
    private _connect;
    private _scheduleReconnect;
    private _cleanup;
}

export { DefaultDatafeed, WebSocketDatafeed, type WebSocketDatafeedOptions };
