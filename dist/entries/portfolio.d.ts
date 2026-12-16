/**
 * PortfolioTracker — client-side position / P&L tracker.
 * Persists to localStorage under key 'astroneum-portfolio'.
 */
type PositionSide = 'long' | 'short';
interface Position {
    id: string;
    symbol: string;
    side: PositionSide;
    quantity: number;
    entryPrice: number;
    entryTime: string;
    exitPrice?: number;
    exitTime?: string;
    note?: string;
}
interface PnLResult {
    position: Position;
    /** Unrealised (open) or realised (closed) gross P&L in price units × quantity */
    pnl: number;
    /** P&L as a fraction of entry value, e.g. 0.05 = +5 % */
    pnlPercent: number;
}
type PortfolioChangedCallback = (positions: Position[]) => void;
declare class PortfolioTracker {
    private static _instance;
    private _positions;
    private _listeners;
    private constructor();
    static getInstance(): PortfolioTracker;
    onChange(cb: PortfolioChangedCallback): () => void;
    addPosition(params: Omit<Position, 'id' | 'entryTime'> & {
        entryTime?: string;
    }): Position;
    closePosition(id: string, exitPrice: number, exitTime?: string): void;
    deletePosition(id: string): void;
    getOpenPositions(symbol?: string): Position[];
    getClosedPositions(symbol?: string): Position[];
    getAllPositions(): Position[];
    /**
     * Calculate P&L for a single position.
     * @param id - Position id
     * @param currentPrice - Current market price (used for open positions)
     */
    getPnL(id: string, currentPrice?: number): PnLResult | null;
    /**
     * Calculate total P&L across all positions (open or closed).
     * @param currentPrices - Map of symbol → current price for open positions
     */
    getTotalPnL(currentPrices?: Record<string, number>): number;
    private _persist;
    private _load;
}

export { type PnLResult, PortfolioTracker, type Position, type PositionSide };
