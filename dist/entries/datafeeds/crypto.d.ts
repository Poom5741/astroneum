import { S as SymbolInfo, P as Period, C as CandleData, D as Datafeed, a as DatafeedSubscribeCallback } from '../../DataLoader-CaBdLrrI.js';
import 'react';

interface CryptoSymbolInfo extends SymbolInfo {
    exchange: string;
    venueSymbol?: string;
    instId?: string;
    productType?: string;
}
declare const STANDARD_CRYPTO_SYMBOLS: readonly SymbolInfo[];
type DatafeedErrorType = 'history-empty' | 'history-request-failed' | 'unsupported-period' | 'unsupported-symbol' | 'subscription-failed';
interface DatafeedErrorDetail {
    exchange?: string;
    ticker: string;
    period: string;
    type: DatafeedErrorType;
    message: string;
}
declare const DATAFEED_ERROR_EVENT = "astroneum:datafeed-error";
interface ExchangeAdapter {
    readonly id: string;
    getHistoryBars(symbol: SymbolInfo, period: Period, from: number, to: number): Promise<CandleData[]>;
    getWebSocketUrl(symbol: SymbolInfo, period: Period): string;
    parseMessage(event: MessageEvent, symbol: SymbolInfo, period: Period): CandleData | null;
    onOpen?(ws: WebSocket, symbol: SymbolInfo, period: Period): void;
}
declare const BinanceAdapter: ExchangeAdapter;
declare const BitgetAdapter: ExchangeAdapter;
declare const OkxAdapter: ExchangeAdapter;
interface StandardCryptoDatafeedOptions {
    /**
     * Symbols available through searchSymbols.
     * Defaults to STANDARD_CRYPTO_SYMBOLS.
     */
    symbols?: readonly SymbolInfo[];
    /**
     * Exchange adapters keyed by adapter.id.
     * Defaults to built-in Binance, Bitget, and OKX adapters.
     */
    adapters?: readonly ExchangeAdapter[];
    /**
     * Tick interpolation duration (ms) for smoother live movement.
     * Set to 0 for raw, non-interpolated tick rendering.
     * Defaults to 220.
     */
    smoothingDuration?: number;
}
declare class StandardCryptoDatafeed implements Datafeed {
    private readonly symbols;
    private readonly liveFeeds;
    private readonly supportedExchanges;
    private readonly noDataFeed;
    private readonly activeFeedByKey;
    constructor(options?: StandardCryptoDatafeedOptions);
    searchSymbols(search?: string): Promise<SymbolInfo[]>;
    getHistoryData(symbol: SymbolInfo, period: Period, from: number, to: number): Promise<CandleData[]>;
    subscribe(symbol: SymbolInfo, period: Period, callback: DatafeedSubscribeCallback): void;
    unsubscribe(symbol: SymbolInfo, period: Period): void;
    private normalizeSymbol;
    private resolveFeed;
    private resolveExchange;
}
declare function createStandardCryptoDatafeed(options?: StandardCryptoDatafeedOptions): StandardCryptoDatafeed;

export { BinanceAdapter, BitgetAdapter, type CryptoSymbolInfo, DATAFEED_ERROR_EVENT, type DatafeedErrorDetail, type DatafeedErrorType, type ExchangeAdapter, OkxAdapter, STANDARD_CRYPTO_SYMBOLS, StandardCryptoDatafeed, type StandardCryptoDatafeedOptions, createStandardCryptoDatafeed };
