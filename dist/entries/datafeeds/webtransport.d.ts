import { D as Datafeed, S as SymbolInfo, P as Period, C as CandleData, a as DatafeedSubscribeCallback } from '../../DataLoader-CaBdLrrI.js';
import 'react';

/**
 * WebTransportDatafeed (experimental) — a `Datafeed` over WebTransport
 * (HTTP/3), for servers that implement the protocol below. Live bars travel on
 * ordered, reliable QUIC streams, so a lossy network delays updates instead of
 * reordering or dropping them, and one connection carries every subscription.
 *
 * Protocol v1
 * ───────────
 * Requests: the client opens a bidirectional stream, writes one UTF-8 JSON
 * line terminated by "\n", and closes its side; the server writes the
 * response and closes.
 *   {"type":"history","ticker","exchange"?,"multiplier","timespan","from","to"}
 *       → one BarsCodec frame (an empty body means no bars)
 *   {"type":"search","query"}            → UTF-8 JSON array of SymbolInfo
 *   {"type":"subscribe","id","ticker","exchange"?,"multiplier","timespan"}
 *       → empty acknowledgement
 *   {"type":"unsubscribe","id"}          → empty acknowledgement
 *
 * Live bars: for each subscription the server opens a unidirectional stream
 * that starts with the subscription id (u32, little-endian) followed by
 * BarsCodec frames, each carrying one or more updated bars. Unsubscribing
 * ends the stream. After a reconnect the client re-sends every subscription
 * with the same id.
 *
 * Use `WebTransportDatafeed.isSupported()` and fall back to another datafeed
 * where WebTransport is unavailable.
 */

interface WebTransportDatafeedOptions {
    url: string;
    /** Passed to the WebTransport constructor, e.g. `serverCertificateHashes` for local development. */
    transportOptions?: Record<string, unknown>;
    /** Reconnect backoff after a dropped connection. Defaults: 500 ms doubling to 15 s. */
    reconnectDelayMs?: {
        initial?: number;
        max?: number;
    };
}
declare class WebTransportDatafeed implements Datafeed {
    private readonly _url;
    private readonly _transportOptions;
    private readonly _initialDelay;
    private readonly _maxDelay;
    private _transport;
    private _connecting;
    private _reconnectDelay;
    private _reconnectTimer;
    private _closed;
    private _nextId;
    private readonly _subscriptions;
    private readonly _byId;
    private _control;
    constructor(urlOrOptions: string | WebTransportDatafeedOptions);
    static isSupported(): boolean;
    /** Connect now instead of on the first request. */
    connect(): Promise<void>;
    searchSymbols(search?: string): Promise<SymbolInfo[]>;
    getHistoryData(symbol: SymbolInfo, period: Period, from: number, to: number): Promise<CandleData[]>;
    subscribe(symbol: SymbolInfo, period: Period, callback: DatafeedSubscribeCallback): void;
    unsubscribe(symbol: SymbolInfo, period: Period): void;
    /** Close the connection and drop every subscription. */
    close(): void;
    private _subscribeMessage;
    private _sendControl;
    private _connected;
    private _open;
    private _request;
    private _acceptStreams;
    private _readSubscriptionStream;
    private _receive;
    private _onDisconnect;
    private _scheduleReconnect;
}

/**
 * BarsCodec — compact binary encoding for a series of bars.
 *
 * Used by the OPFS history cache (`HistoryCache`) and the WebTransport
 * datafeed, where it is also the wire format.
 *
 * Frame layout (all little-endian)
 * ────────────────────────────────
 *    0  u32  magic "BARS" (0x42415253)
 *    4  u32  version = 2
 *    8  u32  bar count N
 *   12  u32  reserved (0) — keeps the bar records 8-byte aligned
 *   16  N × 56-byte records:
 *         +0   f64  timestamp (ms since epoch; f64 also covers pre-1970)
 *         +8   f64  open
 *         +16  f64  high
 *         +24  f64  low
 *         +32  f64  close
 *         +40  f64  volume    (NaN = absent)
 *         +48  f64  turnover  (NaN = absent)
 *
 * A frame is self-delimiting: `frameLength()` reads the header of a byte
 * stream and returns the total size of the frame that starts there.
 */

declare class BarsCodec {
    static readonly HEADER_SIZE = 16;
    static readonly BAR_SIZE = 56;
    static readonly MAX_BARS = 500000;
    /** Encode bars into a single frame. */
    static encode(bars: ReadonlyArray<CandleData>): Uint8Array<ArrayBuffer>;
    /**
     * Size in bytes of the frame starting at `data[0]`, or `null` when fewer
     * than `HEADER_SIZE` bytes are available or the header is not a valid
     * BarsCodec header.
     */
    static frameLength(data: Uint8Array): number | null;
    /**
     * Decode exactly one frame. Returns `[]` for anything that is not a complete,
     * well-formed frame (wrong magic/version, truncated or trailing bytes,
     * non-finite timestamp or price).
     */
    static decode(data: Uint8Array): CandleData[];
}

export { BarsCodec, WebTransportDatafeed, type WebTransportDatafeedOptions };
