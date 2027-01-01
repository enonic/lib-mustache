/**
 * Mustache template library for Enonic XP.
 *
 * Renders a view resolved from the application's resources against a model, using the
 * [Mustache](http://mustache.github.io/) templating language. Targets XP 8+.
 *
 * ```js
 * var mustacheLib = require('/lib/mustache');
 *
 * var view = resolve('view/fruit.html');
 * var result = mustacheLib.render(view, {
 *     fruits: [
 *         { name: 'Apple', color: 'Red' },
 *         { name: 'Pear', color: 'Green' },
 *     ],
 * });
 * ```
 *
 * @module /lib/mustache
 */

import type { ResourceKey, ScriptValue } from '@enonic-types/core';

declare global {
    interface XpLibraries {
        '/lib/mustache': typeof import('./mustache');
    }
}

interface MustacheProcessor {
    setView(view: ResourceKey): void;

    setModel(model: ScriptValue | null): void;

    addPartial(name: string, resource: ResourceKey): void;

    process(): string;
}

interface MustacheService {
    newProcessor(): MustacheProcessor;
}

const service = __.newBean<MustacheService>('com.enonic.lib.mustache.MustacheService');

/**
 * Renders a view using Mustache.
 *
 * @param view - Location of the view. Use `resolve(...)` to resolve a view.
 * @param model - Model that is passed to the view. Omitted or `undefined` renders against an
 *   empty model rather than failing.
 * @param partials - Maps partial names such as `fruit` in `{{>fruit}}` to resources from `resolve(...)`.
 * @returns The rendered output.
 */
export function render(view: ResourceKey, model?: object, partials?: Record<string, ResourceKey>): string {
    const processor = service.newProcessor();
    processor.setView(view);
    processor.setModel(__.toScriptValue(model));
    if (partials) {
        Object.keys(partials).forEach((name) => {
            processor.addPartial(name, partials[name]);
        });
    }
    return processor.process();
}
