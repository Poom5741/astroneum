import { I as IndicatorTemplate } from '../DataLoader-CaBdLrrI.js';
import 'react';

/**
 * Client-side JavaScript indicator scripting engine.
 *
 * Lets users write Pine-Script–inspired indicator logic in plain JS
 * and compile it into an IndicatorTemplate that is registered
 * with the chart engine during compilation.
 *
 * Security: scripts run inside a Function scope with a curated API
 * surface (forbidden identifiers shadowed, Object/Array prototypes frozen).
 * This is a best-effort sandbox suitable for trusted user scripts only —
 * constructor-chain escapes (e.g. (0).constructor.constructor) are not
 * fully blocked. Do NOT run untrusted third-party scripts without a
 * real isolate (sandboxed iframe or Web Worker).
 *
 * Usage:
 *   const engine = ScriptEngine.getInstance()
 *   const template = engine.compile(`
 *     study('My MA', { overlay: true })
 *     const len = input('Length', 14)
 *     plot(ta.sma(close, len), { title: 'SMA', color: '#2962ff' })
 *   `)
 *   chart.createIndicator(template.name)
 */

interface StudyOptions {
    /** Display name shown in tooltip */
    shortName?: string;
    /** Whether to overlay on the price pane (default false) */
    overlay?: boolean;
    /** Precision of displayed values */
    precision?: number;
}
interface PlotOptions {
    title?: string;
    color?: string;
    lineWidth?: number;
    visible?: boolean;
}
interface InputOptions {
    type?: 'int' | 'float' | 'bool' | 'string';
    options?: (number | string)[];
}
interface CompiledIndicator extends IndicatorTemplate {
    /** Original source for editing */
    _source: string;
}
declare class ScriptEngine {
    private static _instance;
    private _registry;
    private constructor();
    static getInstance(): ScriptEngine;
    /**
     * Compile a script string into an IndicatorTemplate.
     * Throws a descriptive Error if compilation or type validation fails.
     */
    compile(source: string, name?: string): CompiledIndicator;
    /** Get a previously compiled template by name */
    get(name: string): CompiledIndicator | undefined;
    /** All registered script names */
    list(): string[];
    /** Remove a compiled indicator */
    remove(name: string): void;
}

export { type CompiledIndicator, type InputOptions, type PlotOptions, ScriptEngine, type StudyOptions };
