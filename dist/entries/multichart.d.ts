import { A as AstroneumOptions, S as SymbolInfo, P as Period, b as AstroneumHandle } from '../DataLoader-CaBdLrrI.js';
import 'react';

/** Number of charts in a multi-chart view. */
type MultiChartCount = 2 | 4 | 8 | 16;
/** A slot configuration within the layout. */
interface MultiChartSlot {
    symbol: SymbolInfo;
    period: Period;
}
/** Options for creating a MultiChartLayout. */
interface MultiChartLayoutOptions extends Omit<AstroneumOptions, 'symbol' | 'period'> {
    /** The DOM element (or id) to render the layout into. */
    container: string | HTMLElement;
    /**
     * Number of charts to display. Determines the grid.
     * 2  → 1×2 (two columns)
     * 4  → 2×2
     * 8  → 2×4
     * 16 → 4×4
     */
    count?: MultiChartCount;
    /** Initial slot configuration. Defaults to the first symbol/period for all slots. */
    slots?: MultiChartSlot[];
    /** Symbol / period used for slots with no explicit configuration. */
    symbol: SymbolInfo;
    period: Period;
    /** Whether to sync crosshair across all charts (default: true). */
    syncCrosshair?: boolean;
    /** Whether to sync symbol and period across all charts (default: false). */
    syncSymbolPeriod?: boolean;
    /** localStorage key for layout persistence. Pass null to disable. */
    storageKey?: string | null;
}
/**
 * Manages a grid of Astroneum chart instances inside a single container.
 *
 * @example
 * ```ts
 * const layout = new MultiChartLayout({
 *   container: 'chart-root',
 *   count: 4,
 *   symbol: { ticker: 'AAPL' },
 *   period: { multiplier: 1, timespan: 'day', text: 'D' },
 *   datafeed: myDatafeed,
 *   storageKey: 'my-layout'
 * })
 * ```
 */
declare class MultiChartLayout {
    private _container;
    private _count;
    private _charts;
    private _slots;
    private _options;
    private _storageKey;
    private _syncCrosshair;
    private _syncSymbolPeriod;
    private _activeIndex;
    private _wrapperEl;
    constructor(options: MultiChartLayoutOptions);
    private _render;
    private _setActive;
    private _destroy;
    private _persist;
    /** Change the layout grid (2 | 4 | 8 | 16). Re-renders all charts. */
    setCount(count: MultiChartCount): void;
    /** Get the count of charts. */
    getCount(): MultiChartCount;
    /** Get the chart instance at a given index. */
    getChart(index: number): AstroneumHandle | undefined;
    /** Get all chart instances. */
    getAllCharts(): AstroneumHandle[];
    /** Get the index of the currently active (focused) chart. */
    getActiveIndex(): number;
    /** Get the currently active chart instance. */
    getActiveChart(): AstroneumHandle | undefined;
    /**
     * Set the symbol for a specific chart slot (or all slots if syncSymbolPeriod is on).
     */
    setSymbol(symbol: SymbolInfo, index?: number): void;
    /**
     * Set the period for a specific chart slot (or all slots if syncSymbolPeriod is on).
     */
    setPeriod(period: Period, index?: number): void;
    /** Set theme for all charts. */
    setTheme(theme: string): void;
    /** Set locale for all charts. */
    setLocale(locale: string): void;
    /** Save current layout to localStorage immediately. */
    saveLayout(): void;
    /** Destroy all charts and clean up the DOM. */
    destroy(): void;
}

export { type MultiChartCount, MultiChartLayout, type MultiChartLayoutOptions, type MultiChartSlot };
