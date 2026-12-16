/**
 * Client-side price / indicator alerts engine.
 *
 * Alerts are persisted to localStorage and evaluated on every new bar
 * or price tick via `AlertManager.check()`.
 *
 * Usage:
 *   const alerts = AlertManager.getInstance()
 *   alerts.add({ symbol: 'AAPL', condition: 'above', price: 200, note: 'ATH break' })
 *   // In your datafeed tick handler:
 *   alerts.check({ symbol: 'AAPL', price: latestPrice, timestamp: Date.now() })
 */
type AlertCondition = 'above' | 'below' | 'crosses_above' | 'crosses_below';
type AlertStatus = 'active' | 'triggered' | 'dismissed';
type AlertFrequency = 'once' | 'every_bar';
interface Alert {
    /** Unique identifier (auto-generated) */
    id: string;
    /** Symbol ticker this alert watches */
    symbol: string;
    /** Trigger condition */
    condition: AlertCondition;
    /** Price level threshold */
    price: number;
    /** Optional user note / label */
    note?: string;
    /** How many times to fire: 'once' disables after first trigger */
    frequency: AlertFrequency;
    /** Current status */
    status: AlertStatus;
    /** ISO timestamp when the alert was created */
    createdAt: string;
    /** ISO timestamp when the alert was last triggered */
    triggeredAt?: string;
    /** Sound notification enabled */
    soundEnabled: boolean;
    /** Browser notification enabled */
    notificationEnabled: boolean;
    /** Optional webhook URL — a POST request is sent when this alert fires */
    webhookUrl?: string;
}
type AlertCreate = Omit<Alert, 'id' | 'status' | 'createdAt' | 'triggeredAt'> & Partial<Pick<Alert, 'frequency' | 'soundEnabled' | 'notificationEnabled'>>;
interface AlertCheckInput {
    symbol: string;
    price: number;
    timestamp: number;
}
type AlertTriggeredCallback = (alert: Alert, price: number) => void;
declare class AlertManager {
    private static _instance;
    private _alerts;
    /** Last known price per symbol — used for crosses_above/crosses_below */
    private _lastPrice;
    private _listeners;
    private _savePending;
    private constructor();
    static getInstance(): AlertManager;
    /** Add a new alert and return its id. */
    add(create: AlertCreate): string;
    /** Update an existing alert by id. Returns false if not found. */
    update(id: string, patch: Partial<Omit<Alert, 'id' | 'createdAt'>>): boolean;
    /** Delete an alert. Returns false if not found. */
    delete(id: string): boolean;
    /** Dismiss a triggered alert (keeps it in history with status='dismissed'). */
    dismiss(id: string): boolean;
    /** Re-activate a previously triggered/dismissed alert. */
    reactivate(id: string): boolean;
    /** Delete all alerts for a symbol (or all if no symbol given). */
    clear(symbol?: string): void;
    getAll(): readonly Alert[];
    getActive(): Alert[];
    getForSymbol(symbol: string): Alert[];
    getActiveForSymbol(symbol: string): Alert[];
    getHistory(): Alert[];
    /**
     * Call this on every price tick or bar close.
     * Fires registered callbacks for any triggered alerts.
     */
    check(input: AlertCheckInput): void;
    private _schedulePersist;
    private _fire;
    /** Register a callback invoked whenever an alert triggers. */
    onTriggered(cb: AlertTriggeredCallback): () => void;
    /** Request browser notification permission proactively. */
    requestNotificationPermission(): Promise<NotificationPermission>;
}

export { type Alert, type AlertCheckInput, type AlertCondition, type AlertCreate, type AlertFrequency, AlertManager, type AlertStatus, type AlertTriggeredCallback };
