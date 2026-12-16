import { d as Price } from '../DataLoader-CaBdLrrI.js';
import 'react';

/**
 * WatchlistManager — client-side multi-watchlist manager.
 * Persists to localStorage under key 'astroneum-watchlists'.
 */

interface WatchSymbol {
    ticker: string;
    name?: string;
    /** Injected externally — not stored. Branded Price ensures callers use asPrice() at ingress. */
    lastPrice?: Price;
    changePercent?: number;
}
interface Watchlist {
    id: string;
    name: string;
    symbols: WatchSymbol[];
}
type WatchlistsChangedCallback = (lists: Watchlist[]) => void;
declare class WatchlistManager {
    private static _instance;
    private _lists;
    private _listeners;
    private constructor();
    static getInstance(): WatchlistManager;
    onChange(cb: WatchlistsChangedCallback): () => void;
    getLists(): Watchlist[];
    createList(name: string): Watchlist;
    deleteList(id: string): void;
    renameList(id: string, name: string): void;
    reorderLists(from: number, to: number): void;
    getSymbols(listId: string): WatchSymbol[];
    addSymbol(listId: string, symbol: WatchSymbol): void;
    removeSymbol(listId: string, ticker: string): void;
    reorderSymbols(listId: string, from: number, to: number): void;
    private _find;
    private _persist;
    private _load;
}

export { type WatchSymbol, type Watchlist, WatchlistManager };
