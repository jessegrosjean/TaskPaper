// less's environment-free core. The package entry points add Node or browser
// file loading, neither of which exists in JavaScriptCore.
import createLess from 'less/lib/less/index.js';
import defaultOptions from 'less/lib/less/default-options.js';
import AbstractPluginLoader from 'less/lib/less/environment/abstract-plugin-loader.js';

const less = createLess(undefined, []);

// Every parse builds a plugin manager, which needs a loader. With no file
// managers there is nothing to load `@plugin` files from.
less.PluginLoader = class extends AbstractPluginLoader {
  loadPlugin(): Promise<never> {
    return Promise.reject(new Error('@plugin is not supported'));
  }
};

// `math: 'always'` keeps less 2 arithmetic: user stylesheets write
// `@a / @b` without parentheses, which less 4 would otherwise leave
// unevaluated.
less.options = { ...defaultOptions(), math: 'always' };

export default less;
