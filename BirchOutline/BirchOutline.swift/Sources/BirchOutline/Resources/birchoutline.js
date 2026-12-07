"use strict";
var birchoutline = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require2() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // esbuild.process-shim.mjs
  var process;
  var init_esbuild_process_shim = __esm({
    "esbuild.process-shim.mjs"() {
      "use strict";
      process = { env: {} };
    }
  });

  // src/birch.ts
  var Birch;
  var init_birch = __esm({
    "src/birch.ts"() {
      "use strict";
      init_esbuild_process_shim();
      Birch = {
        RootID: "Birch",
        Version: [0, 2, 1]
      };
    }
  });

  // node_modules/event-kit/dist/disposable.js
  var require_disposable = __commonJS({
    "node_modules/event-kit/dist/disposable.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      function _classCallCheck(instance, Constructor) {
        if (!(instance instanceof Constructor)) {
          throw new TypeError("Cannot call a class as a function");
        }
      }
      function _defineProperties(target, props) {
        for (var i = 0; i < props.length; i++) {
          var descriptor = props[i];
          descriptor.enumerable = descriptor.enumerable || false;
          descriptor.configurable = true;
          if ("value" in descriptor) descriptor.writable = true;
          Object.defineProperty(target, descriptor.key, descriptor);
        }
      }
      function _createClass(Constructor, protoProps, staticProps) {
        if (protoProps) _defineProperties(Constructor.prototype, protoProps);
        if (staticProps) _defineProperties(Constructor, staticProps);
        return Constructor;
      }
      module.exports = /* @__PURE__ */ (function() {
        _createClass(Disposable5, null, [{
          key: "isDisposable",
          // Public: Ensure that `object` correctly implements the `Disposable`
          // contract.
          //
          // * `object` An {Object} you want to perform the check against.
          //
          // Returns a {Boolean} indicating whether `object` is a valid `Disposable`.
          value: function isDisposable(object) {
            return typeof (object != null ? object.dispose : void 0) === "function";
          }
          /*
          Section: Construction and Destruction
          */
          // Public: Construct a Disposable
          //
          // * `disposalAction` A {Function} to call when {::dispose} is called for the
          //   first time.
        }]);
        function Disposable5(disposalAction) {
          _classCallCheck(this, Disposable5);
          this.disposed = false;
          this.disposalAction = disposalAction;
        }
        _createClass(Disposable5, [{
          key: "dispose",
          value: function dispose() {
            if (!this.disposed) {
              this.disposed = true;
              if (typeof this.disposalAction === "function") {
                this.disposalAction();
              }
              this.disposalAction = null;
            }
          }
        }]);
        return Disposable5;
      })();
    }
  });

  // node_modules/event-kit/dist/composite-disposable.js
  var require_composite_disposable = __commonJS({
    "node_modules/event-kit/dist/composite-disposable.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      function _classCallCheck(instance, Constructor) {
        if (!(instance instanceof Constructor)) {
          throw new TypeError("Cannot call a class as a function");
        }
      }
      function _defineProperties(target, props) {
        for (var i = 0; i < props.length; i++) {
          var descriptor = props[i];
          descriptor.enumerable = descriptor.enumerable || false;
          descriptor.configurable = true;
          if ("value" in descriptor) descriptor.writable = true;
          Object.defineProperty(target, descriptor.key, descriptor);
        }
      }
      function _createClass(Constructor, protoProps, staticProps) {
        if (protoProps) _defineProperties(Constructor.prototype, protoProps);
        if (staticProps) _defineProperties(Constructor, staticProps);
        return Constructor;
      }
      var Disposable5;
      module.exports = /* @__PURE__ */ (function() {
        function CompositeDisposable3() {
          _classCallCheck(this, CompositeDisposable3);
          this.disposed = false;
          this.disposables = /* @__PURE__ */ new Set();
          var _iteratorNormalCompletion = true;
          var _didIteratorError = false;
          var _iteratorError = void 0;
          try {
            for (var _iterator = arguments[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
              var disposable = _step.value;
              this.add(disposable);
            }
          } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
          } finally {
            try {
              if (!_iteratorNormalCompletion && _iterator.return != null) {
                _iterator.return();
              }
            } finally {
              if (_didIteratorError) {
                throw _iteratorError;
              }
            }
          }
        }
        _createClass(CompositeDisposable3, [{
          key: "dispose",
          value: function dispose() {
            if (!this.disposed) {
              this.disposed = true;
              this.disposables.forEach(function(disposable) {
                return disposable.dispose();
              });
              this.disposables = null;
            }
          }
          /*
          Section: Managing Disposables
          */
          // Public: Add disposables to be disposed when the composite is disposed.
          //
          // If this object has already been disposed, this method has no effect.
          //
          // * `...disposables` {Disposable} instances or any objects with `.dispose()`
          //   methods.
        }, {
          key: "add",
          value: function add() {
            if (!this.disposed) {
              var _iteratorNormalCompletion2 = true;
              var _didIteratorError2 = false;
              var _iteratorError2 = void 0;
              try {
                for (var _iterator2 = arguments[Symbol.iterator](), _step2; !(_iteratorNormalCompletion2 = (_step2 = _iterator2.next()).done); _iteratorNormalCompletion2 = true) {
                  var disposable = _step2.value;
                  assertDisposable(disposable);
                  this.disposables.add(disposable);
                }
              } catch (err) {
                _didIteratorError2 = true;
                _iteratorError2 = err;
              } finally {
                try {
                  if (!_iteratorNormalCompletion2 && _iterator2.return != null) {
                    _iterator2.return();
                  }
                } finally {
                  if (_didIteratorError2) {
                    throw _iteratorError2;
                  }
                }
              }
            }
          }
          // Public: Remove a previously added disposable.
          //
          // * `disposable` {Disposable} instance or any object with a `.dispose()`
          //   method.
        }, {
          key: "remove",
          value: function remove(disposable) {
            if (!this.disposed) {
              this.disposables.delete(disposable);
            }
          }
          // Public: Alias to {CompositeDisposable::remove}
        }, {
          key: "delete",
          value: function _delete(disposable) {
            this.remove(disposable);
          }
          // Public: Clear all disposables. They will not be disposed by the next call
          // to dispose.
        }, {
          key: "clear",
          value: function clear() {
            if (!this.disposed) {
              this.disposables.clear();
            }
          }
        }]);
        return CompositeDisposable3;
      })();
      function assertDisposable(disposable) {
        if (Disposable5 == null) {
          Disposable5 = require_disposable();
        }
        if (!Disposable5.isDisposable(disposable)) {
          throw new TypeError("Arguments to CompositeDisposable.add must have a .dispose() method");
        }
      }
    }
  });

  // node_modules/event-kit/dist/emitter.js
  var require_emitter = __commonJS({
    "node_modules/event-kit/dist/emitter.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      function _classCallCheck(instance, Constructor) {
        if (!(instance instanceof Constructor)) {
          throw new TypeError("Cannot call a class as a function");
        }
      }
      function _defineProperties(target, props) {
        for (var i = 0; i < props.length; i++) {
          var descriptor = props[i];
          descriptor.enumerable = descriptor.enumerable || false;
          descriptor.configurable = true;
          if ("value" in descriptor) descriptor.writable = true;
          Object.defineProperty(target, descriptor.key, descriptor);
        }
      }
      function _createClass(Constructor, protoProps, staticProps) {
        if (protoProps) _defineProperties(Constructor.prototype, protoProps);
        if (staticProps) _defineProperties(Constructor, staticProps);
        return Constructor;
      }
      var Disposable5 = require_disposable();
      var CompositeDisposable2 = require_composite_disposable();
      var Emitter5 = /* @__PURE__ */ (function() {
        _createClass(Emitter6, null, [{
          key: "onEventHandlerException",
          value: function onEventHandlerException(exceptionHandler) {
            var _this = this;
            if (this.exceptionHandlers.length === 0) {
              this.dispatch = this.exceptionHandlingDispatch;
            }
            this.exceptionHandlers.push(exceptionHandler);
            return new Disposable5(function() {
              _this.exceptionHandlers.splice(_this.exceptionHandlers.indexOf(exceptionHandler), 1);
              if (_this.exceptionHandlers.length === 0) {
                return _this.dispatch = _this.simpleDispatch;
              }
            });
          }
        }, {
          key: "simpleDispatch",
          value: function simpleDispatch(handler, value) {
            return handler(value);
          }
        }, {
          key: "exceptionHandlingDispatch",
          value: function exceptionHandlingDispatch(handler, value) {
            try {
              return handler(value);
            } catch (exception) {
              return this.exceptionHandlers.map(function(exceptionHandler) {
                return exceptionHandler(exception);
              });
            }
          }
          /*
          Section: Construction and Destruction
          */
          // Public: Construct an emitter.
          //
          // ```js
          // this.emitter = new Emitter()
          // ```
        }]);
        function Emitter6() {
          _classCallCheck(this, Emitter6);
          this.disposed = false;
          this.clear();
        }
        _createClass(Emitter6, [{
          key: "clear",
          value: function clear() {
            if (this.subscriptions != null) {
              this.subscriptions.dispose();
            }
            this.subscriptions = new CompositeDisposable2();
            this.handlersByEventName = {};
          }
          // Public: Unsubscribe all handlers.
        }, {
          key: "dispose",
          value: function dispose() {
            this.subscriptions.dispose();
            this.handlersByEventName = null;
            this.disposed = true;
          }
          /*
          Section: Event Subscription
          */
          // Public: Register the given handler function to be invoked whenever events by
          // the given name are emitted via {::emit}.
          //
          // * `eventName` {String} naming the event that you want to invoke the handler
          //   when emitted.
          // * `handler` {Function} to invoke when {::emit} is called with the given
          //   event name.
          //
          // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        }, {
          key: "on",
          value: function on(eventName, handler, unshift) {
            var _this2 = this;
            if (unshift == null) {
              unshift = false;
            }
            if (this.disposed) {
              throw new Error("Emitter has been disposed");
            }
            if (typeof handler !== "function") {
              throw new Error("Handler must be a function");
            }
            var currentHandlers = this.handlersByEventName[eventName];
            if (currentHandlers) {
              if (unshift) {
                this.handlersByEventName[eventName].unshift(handler);
              } else {
                this.handlersByEventName[eventName].push(handler);
              }
            } else {
              this.handlersByEventName[eventName] = [handler];
            }
            var cleanup = new Disposable5(function() {
              _this2.subscriptions.remove(cleanup);
              return _this2.off(eventName, handler);
            });
            this.subscriptions.add(cleanup);
            return cleanup;
          }
          // Public: Register the given handler function to be invoked the next time an
          // events with the given name is emitted via {::emit}.
          //
          // * `eventName` {String} naming the event that you want to invoke the handler
          //   when emitted.
          // * `handler` {Function} to invoke when {::emit} is called with the given
          //   event name.
          //
          // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        }, {
          key: "once",
          value: function once(eventName, handler, unshift) {
            if (unshift == null) {
              unshift = false;
            }
            var wrapped = function wrapped2(value) {
              disposable.dispose();
              return handler(value);
            };
            var disposable = this.on(eventName, wrapped, unshift);
            return disposable;
          }
          // Public: Register the given handler function to be invoked *before* all
          // other handlers existing at the time of subscription whenever events by the
          // given name are emitted via {::emit}.
          //
          // Use this method when you need to be the first to handle a given event. This
          // could be required when a data structure in a parent object needs to be
          // updated before third-party event handlers registered on a child object via a
          // public API are invoked. Your handler could itself be preempted via
          // subsequent calls to this method, but this can be controlled by keeping
          // methods based on `::preempt` private.
          //
          // * `eventName` {String} naming the event that you want to invoke the handler
          //   when emitted.
          // * `handler` {Function} to invoke when {::emit} is called with the given
          //   event name.
          //
          // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        }, {
          key: "preempt",
          value: function preempt(eventName, handler) {
            return this.on(eventName, handler, true);
          }
          // Private: Used by the disposable.
        }, {
          key: "off",
          value: function off(eventName, handlerToRemove) {
            if (this.disposed) {
              return;
            }
            var handlers = this.handlersByEventName[eventName];
            if (handlers) {
              var handlerIndex = handlers.indexOf(handlerToRemove);
              if (handlerIndex >= 0) {
                handlers.splice(handlerIndex, 1);
              }
              if (handlers.length === 0) {
                delete this.handlersByEventName[eventName];
              }
            }
          }
          /*
          Section: Event Emission
          */
          // Public: Invoke handlers registered via {::on} for the given event name.
          //
          // * `eventName` The name of the event to emit. Handlers registered with {::on}
          //   for the same name will be invoked.
          // * `value` Callbacks will be invoked with this value as an argument.
        }, {
          key: "emit",
          value: function emit(eventName, value) {
            var handlers = this.handlersByEventName && this.handlersByEventName[eventName];
            if (handlers) {
              var handlersCopy = handlers.slice();
              for (var i = 0; i < handlersCopy.length; i++) {
                this.constructor.dispatch(handlersCopy[i], value);
              }
            }
          }
        }, {
          key: "emitAsync",
          value: function emitAsync(eventName, value) {
            var _this3 = this;
            var handlers = this.handlersByEventName && this.handlersByEventName[eventName];
            if (handlers) {
              var promises = handlers.map(function(handler) {
                return _this3.constructor.dispatch(handler, value);
              });
              return Promise.all(promises).then(function() {
              });
            }
            return Promise.resolve();
          }
        }, {
          key: "getEventNames",
          value: function getEventNames() {
            return Object.keys(this.handlersByEventName);
          }
        }, {
          key: "listenerCountForEventName",
          value: function listenerCountForEventName(eventName) {
            var handlers = this.handlersByEventName[eventName];
            return handlers == null ? 0 : handlers.length;
          }
        }, {
          key: "getTotalListenerCount",
          value: function getTotalListenerCount() {
            var result = 0;
            var _arr = Object.keys(this.handlersByEventName);
            for (var _i = 0; _i < _arr.length; _i++) {
              var eventName = _arr[_i];
              result += this.handlersByEventName[eventName].length;
            }
            return result;
          }
        }]);
        return Emitter6;
      })();
      Emitter5.dispatch = Emitter5.simpleDispatch;
      Emitter5.exceptionHandlers = [];
      module.exports = Emitter5;
    }
  });

  // node_modules/event-kit/dist/event-kit.js
  var require_event_kit = __commonJS({
    "node_modules/event-kit/dist/event-kit.js"(exports) {
      "use strict";
      init_esbuild_process_shim();
      exports.Emitter = require_emitter();
      exports.Disposable = require_disposable();
      exports.CompositeDisposable = require_composite_disposable();
    }
  });

  // src/util.ts
  var util_exports = {};
  __export(util_exports, {
    assert: () => assert,
    debounce: () => debounce,
    deepEqual: () => deepEqual,
    escapeRegExp: () => escapeRegExp,
    isObject: () => isObject,
    repeat: () => repeat,
    shallowArrayEqual: () => shallowArrayEqual,
    shallowObjectEqual: () => shallowObjectEqual
  });
  function assert(condition, message) {
    if (message == null) {
      message = "Failed Assert";
    }
    if (!condition) {
      throw new Error(message);
    }
  }
  function repeat(pattern, count) {
    if (count <= 0) {
      return "";
    } else {
      let result = "";
      while (count > 1) {
        if (count & 1) {
          result += pattern;
        }
        count >>= 1;
        pattern += pattern;
      }
      return result + pattern;
    }
  }
  function shallowArrayEqual(a, b) {
    if (!a && !b) {
      return true;
    }
    if (!a && b || a && !b) {
      return false;
    }
    a = a;
    b = b;
    if (a.length !== b.length) {
      return false;
    }
    for (let index = 0; index < a.length; index++) {
      const value = a[index];
      if (b[index] !== value) {
        return false;
      }
    }
    return true;
  }
  function shallowObjectEqual(a, b) {
    if (!a && !b) {
      return true;
    }
    if (!a && b || a && !b) {
      return false;
    }
    a = a;
    b = b;
    let numKeysA = 0;
    let numKeysB = 0;
    for (const key of Object.keys(b)) {
      numKeysB++;
      if (!a[key] !== b[key]) {
        return false;
      }
    }
    for (const _key of Array.from(a)) {
      numKeysA++;
    }
    return numKeysA === numKeysB;
  }
  function escapeRegExp(string) {
    return string ? string.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&") : "";
  }
  function isObject(value) {
    return typeof value === "function" || typeof value === "object" && value !== null;
  }
  function deepEqual(a, b) {
    if (a === b) {
      return a !== 0 || 1 / a === 1 / b;
    }
    if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
      return a !== a && b !== b;
    }
    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
      return false;
    }
    if (a instanceof Date) {
      return a.getTime() === b.getTime();
    }
    if (Array.isArray(a)) {
      const bArray = b;
      return a.length === bArray.length && a.every((each, i) => deepEqual(each, bArray[i]));
    }
    const aKeys = Object.keys(a);
    const bRecord = b;
    return aKeys.length === Object.keys(bRecord).length && aKeys.every((key) => Object.prototype.hasOwnProperty.call(bRecord, key) && deepEqual(a[key], bRecord[key]));
  }
  function debounce(func, wait) {
    let timeout;
    return () => {
      if (timeout !== void 0) {
        clearTimeout(timeout);
      }
      timeout = setTimeout(() => {
        timeout = void 0;
        func();
      }, wait);
    };
  }
  var init_util = __esm({
    "src/util.ts"() {
      "use strict";
      init_esbuild_process_shim();
    }
  });

  // src/span-buffer/span-leaf.ts
  var SpanLeaf;
  var init_span_leaf = __esm({
    "src/span-buffer/span-leaf.ts"() {
      "use strict";
      init_esbuild_process_shim();
      SpanLeaf = class {
        constructor(children) {
          this.children = children;
          this.indexParent = null;
          let length = 0;
          let height = 0;
          for (const each of this.children) {
            each.indexParent = this;
            length += each.getLength();
            height += each.getHeight();
          }
          this.length = length;
          this.height = height;
        }
        clone() {
          const children = [];
          for (const each of this.children) {
            children.push(each.clone());
          }
          return new this.constructor(children);
        }
        /*
        Section: Characters
        */
        getLength() {
          return this.length;
        }
        getString() {
          const strings = [];
          for (const each of this.children) {
            strings.push(each.getString());
          }
          return strings.join("");
        }
        getLocation(child) {
          let length = (this.indexParent != null ? this.indexParent.getLocation(this) : void 0) || 0;
          if (child) {
            for (const each of this.children) {
              if (each === child) {
                break;
              }
              length += each.getLength();
            }
          }
          return length;
        }
        getSpanInfoAtLocation(location, spanIndex, spanLocation, spanYOffset) {
          if (spanIndex == null) {
            spanIndex = 0;
          }
          if (spanLocation == null) {
            spanLocation = 0;
          }
          if (spanYOffset == null) {
            spanYOffset = 0;
          }
          for (const each of this.children) {
            const childLength = each.getLength();
            if (location > childLength) {
              location -= childLength;
              spanIndex++;
              spanLocation += childLength;
              spanYOffset += each.getHeight();
            } else {
              return {
                span: each,
                location,
                spanIndex,
                spanLocation,
                spanYOffset
              };
            }
          }
          return void 0;
        }
        /*
        Section: Y-Offset
        */
        getHeight() {
          return this.height;
        }
        getYOffset(child) {
          let yOffset = (this.indexParent != null ? this.indexParent.getYOffset(this) : void 0) || 0;
          if (child) {
            for (const each of this.children) {
              if (each === child) {
                break;
              }
              yOffset += each.getHeight();
            }
          }
          return yOffset;
        }
        getSpanInfoAtYOffset(yOffset, spanIndex, spanLocation, spanYOffset) {
          if (spanIndex == null) {
            spanIndex = 0;
          }
          if (spanLocation == null) {
            spanLocation = 0;
          }
          if (spanYOffset == null) {
            spanYOffset = 0;
          }
          const overshoot = Math.max(0, yOffset - this.height);
          yOffset = Math.min(yOffset, this.height);
          for (const each of this.children) {
            const childHeight = each.getHeight();
            if (yOffset > childHeight) {
              yOffset -= childHeight;
              spanIndex++;
              spanLocation += each.getLength();
              spanYOffset += childHeight;
            } else {
              return {
                span: each,
                yOffset: yOffset + overshoot,
                spanIndex,
                spanLocation,
                spanYOffset
              };
            }
          }
          return void 0;
        }
        /*
        Section: Spans
        */
        getSpanCount() {
          return this.children.length;
        }
        getSpan(index) {
          return this.children[index];
        }
        getSpanIndex(child) {
          let index = (this.indexParent != null ? this.indexParent.getSpanIndex(this) : void 0) || 0;
          if (child) {
            index += this.children.indexOf(child);
          }
          return index;
        }
        iterateSpans(start, count, operation) {
          for (let i = start, end = start + count, asc = start <= end; asc ? i < end : i > end; asc ? i++ : i--) {
            if (operation(this.children[i]) === false) {
              return false;
            }
          }
          return void 0;
        }
        insertSpans(index, spans) {
          for (const each of spans) {
            each.indexParent = this;
            this.length += each.getLength();
            this.height += each.getHeight();
          }
          return this.children = this.children.slice(0, index).concat(spans).concat(this.children.slice(index));
        }
        removeSpans(start, removeCount) {
          const end = start + removeCount;
          for (let i = start, end1 = end, asc = start <= end1; asc ? i < end1 : i > end1; asc ? i++ : i--) {
            const each = this.children[i];
            each.indexParent = null;
            this.length -= each.getLength();
            this.height -= each.getHeight();
          }
          return this.children.splice(start, removeCount);
        }
        /*
        Section: Util
        */
        collapse(spans) {
          return this.children.map((each) => spans.push(each));
        }
      };
    }
  });

  // src/span-buffer/span-branch.ts
  var SpanBranch;
  var init_span_branch = __esm({
    "src/span-buffer/span-branch.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_span_leaf();
      SpanBranch = class _SpanBranch {
        constructor(children) {
          this.children = children;
          this.indexParent = null;
          let spanCount = 0;
          let length = 0;
          let height = 0;
          for (const each of this.children) {
            each.indexParent = this;
            spanCount += each.getSpanCount();
            length += each.getLength();
            height += each.getHeight();
          }
          this.spanCount = spanCount;
          this.length = length;
          this.height = height;
        }
        clone() {
          const children = [];
          for (const each of this.children) {
            children.push(each.clone());
          }
          return new this.constructor(children);
        }
        /*
        Section: Characters
        */
        getLength() {
          return this.length;
        }
        getString() {
          const strings = [];
          for (const each of this.children) {
            strings.push(each.getString());
          }
          return strings.join("");
        }
        getLocation(child) {
          let length = (this.indexParent != null ? this.indexParent.getLocation(this) : void 0) || 0;
          if (child) {
            for (const each of this.children) {
              if (each === child) {
                break;
              }
              length += each.getLength();
            }
          }
          return length;
        }
        getSpanInfoAtLocation(location, spanIndex, spanLocation, spanYOffset) {
          if (spanIndex == null) {
            spanIndex = 0;
          }
          if (spanLocation == null) {
            spanLocation = 0;
          }
          if (spanYOffset == null) {
            spanYOffset = 0;
          }
          for (const each of this.children) {
            const childLength = each.getLength();
            if (location > childLength) {
              location -= childLength;
              spanIndex += each.getSpanCount();
              spanLocation += childLength;
              spanYOffset += each.getHeight();
            } else {
              return each.getSpanInfoAtLocation(location, spanIndex, spanLocation, spanYOffset);
            }
          }
          return void 0;
        }
        /*
        Section: Y-Offset
        */
        getHeight() {
          return this.height;
        }
        getYOffset(child) {
          let yOffset = (this.indexParent != null ? this.indexParent.getYOffset(this) : void 0) || 0;
          if (child) {
            for (const each of this.children) {
              if (each === child) {
                break;
              }
              yOffset += each.getHeight();
            }
          }
          return yOffset;
        }
        getSpanInfoAtYOffset(yOffset, spanIndex, spanLocation, spanYOffset) {
          if (spanIndex == null) {
            spanIndex = 0;
          }
          if (spanLocation == null) {
            spanLocation = 0;
          }
          if (spanYOffset == null) {
            spanYOffset = 0;
          }
          const overshoot = Math.max(0, yOffset - this.height);
          yOffset = Math.min(yOffset, this.height);
          for (const each of this.children) {
            const childHeight = each.getHeight();
            if (yOffset > childHeight) {
              yOffset -= childHeight;
              spanIndex += each.getSpanCount();
              spanLocation += each.getLength();
              spanYOffset += childHeight;
            } else {
              return each.getSpanInfoAtYOffset(yOffset + overshoot, spanIndex, spanLocation, spanYOffset);
            }
          }
          return void 0;
        }
        /*
        Section: Spans
        */
        getSpanCount() {
          return this.spanCount;
        }
        getSpan(index) {
          for (const each of this.children) {
            const childSpanCount = each.getSpanCount();
            if (index >= childSpanCount) {
              index -= childSpanCount;
            } else {
              return each.getSpan(index);
            }
          }
          return void 0;
        }
        getSpanIndex(child) {
          let index = (this.indexParent != null ? this.indexParent.getSpanIndex(this) : void 0) || 0;
          if (child) {
            for (const each of this.children) {
              if (each === child) {
                break;
              }
              index += each.getSpanCount();
            }
          }
          return index;
        }
        getSpans(start, count) {
          if (start == null) {
            start = 0;
          }
          if (count == null) {
            count = this.getSpanCount() - start;
          }
          const spans = [];
          this.iterateSpans(start, count, (span) => {
            spans.push(span);
          });
          return spans;
        }
        iterateSpans(spanIndex, count, operation) {
          for (const child of this.children) {
            const childSpanCount = child.getSpanCount();
            if (spanIndex < childSpanCount) {
              const used = Math.min(count, childSpanCount - spanIndex);
              if (child.iterateSpans(spanIndex, used, operation) === false) {
                return false;
              }
              if ((count -= used) === 0) {
                break;
              }
              spanIndex = 0;
            } else {
              spanIndex -= childSpanCount;
            }
          }
          return void 0;
        }
        insertSpans(spanIndex, spans) {
          this.spanCount += spans.length;
          for (const each of spans) {
            this.length += each.getLength();
            this.height += each.getHeight();
          }
          for (let i = 0; i < this.children.length; i++) {
            const child = this.children[i];
            const childSpanCount = child.getSpanCount();
            if (spanIndex <= childSpanCount) {
              child.insertSpans(spanIndex, spans);
              if (child instanceof SpanLeaf && child.children.length > 50) {
                while (child.children.length > 50) {
                  const spilled = child.children.splice(child.children.length - 25, 25);
                  const newleaf = new SpanLeaf(spilled);
                  child.length -= newleaf.length;
                  child.height -= newleaf.height;
                  this.children.splice(i + 1, 0, newleaf);
                  newleaf.indexParent = this;
                }
                this.maybeSpill();
              }
              break;
            }
            spanIndex -= childSpanCount;
          }
        }
        removeSpans(spanIndex, removeCount) {
          let child;
          this.spanCount -= removeCount;
          let i = 0;
          while (child = this.children[i]) {
            const childSpanCount = child.getSpanCount();
            if (spanIndex < childSpanCount) {
              const childDeleteCount = Math.min(removeCount, childSpanCount - spanIndex);
              const childOldLength = child.getLength();
              const childOldHeight = child.getHeight();
              child.removeSpans(spanIndex, childDeleteCount);
              this.length -= childOldLength - child.getLength();
              this.height -= childOldHeight - child.getHeight();
              if (childSpanCount === childDeleteCount) {
                this.children.splice(i--, 1);
                child.indexParent = null;
              }
              if ((removeCount -= childDeleteCount) === 0) {
                break;
              }
              spanIndex = 0;
            } else {
              spanIndex -= childSpanCount;
            }
            i++;
          }
          this.maybeCollapse(removeCount);
        }
        mergeSpans(spanIndex, count) {
          const prev = null;
          let removeStart = spanIndex;
          const removeRanges = [];
          let removeRange = null;
          this.iterateSpans(spanIndex, count, function(each) {
            if (prev != null ? prev.mergeWithSpan(each) : void 0) {
              if (!removeRange) {
                removeRange = { spanIndex: removeStart, count: 0 };
                removeRanges.push(removeRange);
              }
              removeRange.count++;
            } else {
              removeRange = null;
              removeStart++;
            }
          });
          for (const each of removeRanges) {
            this.removeSpans(each.spanIndex, each.count);
          }
        }
        /*
        Section: Tree Balance
        */
        maybeSpill() {
          if (this.children.length <= 10) {
            return;
          }
          let current = this;
          while (current.children.length > 10) {
            const spilled = current.children.splice(current.children.length - 5, 5);
            const sibling = new _SpanBranch(spilled);
            if (current.indexParent) {
              current.spanCount -= sibling.spanCount;
              current.length -= sibling.length;
              current.height -= sibling.height;
              const parent = current.indexParent;
              const index = parent.children.indexOf(current);
              parent.children.splice(index + 1, 0, sibling);
            } else {
              const copy = new _SpanBranch(current.children);
              copy.indexParent = current;
              current.children = [copy, sibling];
              current = copy;
            }
            sibling.indexParent = current.indexParent;
          }
          current.indexParent.maybeSpill();
        }
        maybeCollapse(removeCount) {
          if (this.spanCount - removeCount > 25) {
            return;
          }
          if (this.children.length > 1 || !(this.children[0] instanceof SpanLeaf)) {
            const spans = [];
            this.collapse(spans);
            this.children = [new SpanLeaf(spans)];
            this.children[0].indexParent = this;
          }
        }
        collapse(spans) {
          for (const each of this.children) {
            each.collapse(spans);
          }
        }
      };
    }
  });

  // src/span-buffer/span.ts
  var Span;
  var init_span = __esm({
    "src/span-buffer/span.ts"() {
      "use strict";
      init_esbuild_process_shim();
      Span = class {
        constructor(string) {
          if (string == null) {
            string = "";
          }
          this.string = string;
          this.indexParent = null;
        }
        clone() {
          return new this.constructor(this.string);
        }
        split(location) {
          if (location === 0 || location === this.getLength()) {
            return null;
          }
          const clone = this.clone();
          clone.deleteRange(0, location);
          this.deleteRange(location, this.getLength() - location);
          return clone;
        }
        mergeWithSpan(_span) {
          return false;
        }
        /*
        Section: Characters
        */
        getLocation() {
          return this.indexParent.getLocation(this) || 0;
        }
        getLength() {
          return this.string.length;
        }
        getEnd() {
          return this.getLocation() + this.getLength();
        }
        getString() {
          return this.string;
        }
        setString(string) {
          if (string == null) {
            string = "";
          }
          return this.replaceRange(0, this.getLength(), string);
        }
        deleteRange(location, length) {
          return this.replaceRange(location, length, "");
        }
        insertString(location, string) {
          return this.replaceRange(location, 0, string);
        }
        appendString(string) {
          return this.insertString(this.getLength(), string);
        }
        replaceRange(location, length, string) {
          const delta = string.length - length;
          if (location === 0 && length === this.string.length) {
            this.string = string;
          } else {
            this.string = this.string.substr(0, location) + string + this.string.slice(location + length);
          }
          if (delta) {
            let each = this.indexParent;
            while (each) {
              each.length += delta;
              each = each.indexParent;
            }
          }
          return this;
        }
        /*
        Section: Y-Offset
        */
        getYOffset() {
          return this.indexParent.getYOffset(this) || 0;
        }
        getHeight() {
          return this.height != null ? this.height : 10;
        }
        setHeight(height) {
          if (height == null) {
            height = 0;
          }
          const delta = height - this.getHeight();
          this.height = height;
          if (delta) {
            let each = this.indexParent;
            while (each) {
              each.height += delta;
              each = each.indexParent;
            }
          }
          return this;
        }
        /*
        Section: Spans
        */
        getRoot() {
          let each = this.indexParent;
          while (each) {
            if (each.isRoot) {
              return each;
            }
            each = each.indexParent;
          }
          return null;
        }
        getSpanIndex() {
          return this.indexParent.getSpanIndex(this);
        }
        getSpanCount() {
          return 1;
        }
        /*
        Section: Debug
        */
        toString(extra) {
          if (extra) {
            return `(${this.getString()}/${extra})`;
          } else {
            return `(${this.getString()})`;
          }
        }
      };
    }
  });

  // src/span-buffer/index.ts
  var import_event_kit, SpanBuffer;
  var init_span_buffer = __esm({
    "src/span-buffer/index.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_span_branch();
      init_span_leaf();
      import_event_kit = __toESM(require_event_kit());
      init_util();
      init_span();
      SpanBuffer = class extends SpanBranch {
        constructor(children) {
          if (children == null) {
            children = [new SpanLeaf([])];
          }
          super(children);
          this.isRoot = true;
          this.emitter = null;
          this.changing = 0;
          this.scheduledChangeEvent = null;
          this.scheduledChangeEventFire = null;
        }
        clone() {
          return super.clone();
        }
        destroy() {
          if (!this.destroyed) {
            this.destroyed = true;
            this.emitter?.emit("did-destroy");
          }
        }
        /*
        Section: Events
        */
        _getEmitter() {
          let emitter = this.emitter;
          if (!emitter) {
            this.emitter = emitter = new import_event_kit.Emitter();
          }
          return emitter;
        }
        onDidBeginChanges(callback) {
          return this._getEmitter().on("did-begin-changes", callback);
        }
        onWillChange(callback) {
          return this._getEmitter().on("will-change", callback);
        }
        onDidChange(callback) {
          return this._getEmitter().on("did-change", callback);
        }
        onDidEndChanges(callback) {
          return this._getEmitter().on("did-end-changes", callback);
        }
        onDidDestroy(callback) {
          return this._getEmitter().on("did-destroy", callback);
        }
        /*
        Section: Changing
        */
        get isChanging() {
          return this.changing !== 0;
        }
        groupChanges(changeEvent, callback) {
          this.beginChanges(changeEvent);
          callback();
          this.endChanges();
        }
        beginChanges(changeEvent) {
          this.changing++;
          if (this.changing === 1) {
            this.emitter?.emit("did-begin-changes");
          }
          if (changeEvent) {
            assert(!this.scheduledChangeEvent, "Can not have two scheduled change events");
            this.emitter.emit("will-change", changeEvent);
            this.scheduledChangeEvent = changeEvent;
            this.scheduledChangeEventFire = this.changing;
          }
        }
        endChanges() {
          if (this.scheduledChangeEvent && this.scheduledChangeEventFire === this.changing) {
            this.emitter.emit("did-change", this.scheduledChangeEvent);
            this.scheduledChangeEvent = null;
            this.scheduledChangeEventFire = null;
          }
          this.changing--;
          if (this.changing === 0) {
            this.emitter?.emit("did-end-changes");
          }
        }
        /*
        Section: Characters
        */
        substr(location, length) {
          return this.getString().substr(location, length);
        }
        deleteRange(location, length) {
          if (!length) {
            return;
          }
          this.replaceRange(location, length, "");
        }
        insertString(location, string) {
          if (!string) {
            return;
          }
          this.replaceRange(location, 0, string);
        }
        replaceRange(location, length, string) {
          let changeEvent;
          if (location < 0 || location + length > this.getLength()) {
            throw new Error(`Invalide text range: ${location}-${location + length}`);
          }
          if (this.emitter && !this.scheduledChangeEvent) {
            changeEvent = {
              location,
              replacedLength: length,
              insertedString: string,
              insertedSpans: [],
              removedSpans: []
            };
          }
          this.beginChanges(changeEvent);
          if (this.getSpanCount() === 0) {
            this.insertSpans(0, [this.createSpan(string)]);
          } else {
            let start = this.getSpanInfoAtLocation(location);
            const spanLength = start.span.getLength();
            if (start.location + length <= spanLength && length !== spanLength) {
              start.span.replaceRange(start.location, length, string);
            } else {
              const slice = this.sliceSpansToRange(location, length);
              if (start.location === 0 && string.length) {
                start.span.replaceRange(0, start.span.getLength(), string);
                this.removeSpans(slice.spanIndex + 1, slice.count - 1);
              } else {
                this.removeSpans(slice.spanIndex, slice.count);
                if (string) {
                  start = this.getSpanInfoAtLocation(location);
                  start.span.appendString(string);
                }
              }
            }
          }
          this.endChanges();
        }
        getSpansInRange(location, length, chooseRight) {
          if (chooseRight == null) {
            chooseRight = false;
          }
          const range = this.getSpanRangeForCharacterRange(location, length, chooseRight);
          return this.getSpans(range.location, range.length);
        }
        getSpanRangeForCharacterRange(location, length, chooseRight) {
          if (chooseRight == null) {
            chooseRight = false;
          }
          if (this.getSpanCount() === 0) {
            return {
              location: 0,
              length: 0
            };
          }
          const start = this.getSpanInfoAtLocation(location, chooseRight);
          const end = this.getSpanInfoAtLocation(location + length, chooseRight);
          if (end.location === 0 && end.spanIndex !== start.spanIndex) {
            end.spanIndex--;
          }
          return {
            location: start.spanIndex,
            length: end.spanIndex - start.spanIndex + 1
          };
        }
        getSpanInfoAtCharacterIndex(characterIndex) {
          if (characterIndex < this.getLength()) {
            return this.getSpanInfoAtLocation(characterIndex, true);
          } else {
            throw new Error(`Invalide character index: ${characterIndex}`);
          }
        }
        // The root override repurposes the base method's second parameter as
        // chooseRight (the base's spanIndex accumulator is only used in internal
        // recursion via super). The wider type keeps the override assignable.
        getSpanInfoAtLocation(location, chooseRight) {
          let spanInfo;
          if (chooseRight == null) {
            chooseRight = false;
          }
          if (location > this.getLength()) {
            throw new Error(`Invalide cursor location: ${location}`);
          }
          if (chooseRight) {
            if (location === this.getLength()) {
              const lastSpanIndex = this.getSpanCount() - 1;
              const lastSpan = this.getSpan(lastSpanIndex);
              if (lastSpan) {
                spanInfo = {
                  span: lastSpan,
                  location: lastSpan.getLength(),
                  spanIndex: lastSpanIndex,
                  spanLocation: location - lastSpan.getLength(),
                  spanYOffset: lastSpan.getYOffset()
                };
              }
            } else {
              spanInfo = super.getSpanInfoAtLocation(location + 1);
              spanInfo.location--;
            }
          } else {
            spanInfo = super.getSpanInfoAtLocation(location);
          }
          return spanInfo;
        }
        sliceSpanAtLocation(location) {
          const start = this.getSpanInfoAtLocation(location);
          const startSplit = start.span.split(start.location);
          if (startSplit) {
            this.insertSpans(start.spanIndex + 1, [startSplit]);
          }
          return start;
        }
        sliceSpansToRange(location, length) {
          assert(length > 0);
          const start = this.sliceSpanAtLocation(location);
          if (start.location === start.span.getLength()) {
            start.spanIndex++;
          }
          const end = this.sliceSpanAtLocation(location + length);
          return {
            spanIndex: start.spanIndex,
            count: end.spanIndex - start.spanIndex + 1
          };
        }
        replaceSpansFromLocation(location, spans) {
          let totalLength = 0;
          for (const each of spans) {
            totalLength += each.getLength();
          }
          const slice = this.sliceSpansToRange(location, totalLength);
          this.removeSpans(slice.spanIndex, slice.count);
          this.insertSpans(slice.spanIndex, spans);
        }
        /*
        Section: Y-Offset
        */
        getSpansInYOffsetRange(topYOffset, bottomYOffset) {
          const range = this.getSpanRangeForYOffsetRange(topYOffset, bottomYOffset);
          return this.getSpans(range.location, range.length);
        }
        getSpanRangeForYOffsetRange(topYOffset, bottomYOffset) {
          if (this.getSpanCount() === 0) {
            return {
              location: 0,
              length: 0
            };
          }
          const start = this.getSpanInfoAtYOffset(topYOffset);
          const end = this.getSpanInfoAtYOffset(bottomYOffset);
          if (end.location === 0 && end.spanIndex !== start.spanIndex) {
            end.spanIndex--;
          }
          return {
            location: start.spanIndex,
            length: end.spanIndex - start.spanIndex + 1
          };
        }
        /*
        Section: Spans
        */
        createSpan(text) {
          return new Span(text);
        }
        insertSpans(spanIndex, spans) {
          let changeEvent;
          if (spanIndex < 0 || spanIndex > this.getSpanCount()) {
            throw new Error(`Invalide span index: ${spanIndex}`);
          }
          if (!spans.length) {
            return;
          }
          if (this.emitter) {
            if (this.scheduledChangeEvent) {
              this.scheduledChangeEvent.insertedSpans.concat(spans);
            } else {
              const insertedString = spans.map((each) => each.getString()).join("");
              changeEvent = {
                location: this.getSpan(spanIndex)?.getLocation() ?? this.getLength(),
                replacedLength: 0,
                insertedString,
                insertedSpans: spans.slice(0),
                removedSpans: []
              };
            }
          }
          this.beginChanges(changeEvent);
          super.insertSpans(spanIndex, spans);
          this.endChanges();
        }
        removeSpans(spanIndex, removeCount) {
          let changeEvent;
          if (spanIndex < 0 || spanIndex + removeCount > this.getSpanCount()) {
            throw new Error(`Invalide span range: ${spanIndex}-${spanIndex + removeCount}`);
          }
          if (!removeCount) {
            return;
          }
          if (this.emitter) {
            if (this.scheduledChangeEvent) {
              this.scheduledChangeEvent.removedSpans.concat(this.getSpans(spanIndex, removeCount));
            } else {
              let replacedLength = 0;
              const removedSpans = [];
              this.iterateSpans(spanIndex, removeCount, function(span) {
                replacedLength += span.getLength();
                removedSpans.push(span);
              });
              changeEvent = {
                location: this.getSpan(spanIndex).getLocation(),
                replacedLength,
                insertedString: "",
                insertedSpans: [],
                removedSpans: removedSpans.slice(0)
              };
            }
          }
          this.beginChanges(changeEvent);
          super.removeSpans(spanIndex, removeCount);
          this.endChanges();
        }
        /*
        Section: Debug
        */
        toString() {
          const spanStrings = [];
          this.iterateSpans(0, this.getSpanCount(), (span) => {
            spanStrings.push(span.toString());
          });
          return `${spanStrings.join("")}`;
        }
      };
    }
  });

  // src/run-buffer/run-span.ts
  var RunSpan;
  var init_run_span = __esm({
    "src/run-buffer/run-span.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_util();
      init_span();
      RunSpan = class extends Span {
        constructor(text, attributes) {
          if (attributes == null) {
            attributes = {};
          }
          super(text ?? void 0);
          this.attributes = attributes;
        }
        clone() {
          const clone = super.clone();
          clone.attributes = Object.assign({}, this.attributes);
          return clone;
        }
        /*
        tagName: null
        Object.defineProperty @::, 'tagName',
          get: -> 'run'
        */
        setAttributes(attributes) {
          if (attributes == null) {
            attributes = {};
          }
          return this.attributes = Object.assign({}, attributes);
        }
        addAttribute(attribute, value) {
          return this.attributes[attribute] = value;
        }
        addAttributes(attributes) {
          for (const k in attributes) {
            this.attributes[k] = attributes[k];
          }
        }
        removeAttribute(attribute) {
          return delete this.attributes[attribute];
        }
        mergeWithSpan(run) {
          if (shallowObjectEqual(this.attributes, run.attributes)) {
            this.insertString(this.getLength(), run.string);
            return true;
          } else {
            return false;
          }
        }
        toString() {
          const sortedNames = Object.keys(this.attributes);
          sortedNames.sort();
          const nameValues = sortedNames.map((name) => `${name}:${JSON.stringify(this.attributes[name])}`);
          return super.toString(nameValues.join("/"));
        }
      };
    }
  });

  // src/run-buffer/index.ts
  var RunBuffer;
  var init_run_buffer = __esm({
    "src/run-buffer/index.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_util();
      init_span_buffer();
      init_run_span();
      RunBuffer = class extends SpanBuffer {
        constructor(children) {
          super(children);
        }
        getRunCount() {
          return this.spanCount;
        }
        getRun(index) {
          return this.getSpan(index);
        }
        getRunIndex(child) {
          return this.getSpanIndex(child);
        }
        getRuns(start, count) {
          return this.getSpans(start, count);
        }
        iterateRuns(start, count, operation) {
          return this.iterateSpans(start, count, operation);
        }
        insertRuns(start, lines) {
          this.insertSpans(start, lines);
        }
        removeRuns(start, removeCount) {
          this.removeSpans(start, removeCount);
        }
        sliceRunsToRange(location, length) {
          return this.sliceSpansToRange(location, length);
        }
        createRun(text) {
          return this.createSpan(text);
        }
        createSpan(text) {
          return new RunSpan(text);
        }
        /*
        Reading attributes
        */
        getAttributesAtIndex(characterIndex, effectiveRange, longestEffectiveRange) {
          const start = this.getSpanInfoAtCharacterIndex(characterIndex);
          const startRun = start.span;
          const result = startRun.attributes;
          if (effectiveRange) {
            effectiveRange.location = start.spanLocation;
            effectiveRange.length = start.span.getLength();
          }
          if (longestEffectiveRange) {
            this._longestEffectiveRange(start.spanIndex, startRun, longestEffectiveRange, (run) => shallowObjectEqual(run.attributes, result));
          }
          return result;
        }
        getAttributeAtIndex(attribute, characterIndex, effectiveRange, longestEffectiveRange) {
          const start = this.getSpanInfoAtCharacterIndex(characterIndex);
          const startRun = start.span;
          const result = startRun.attributes[attribute];
          if (effectiveRange) {
            effectiveRange.location = start.spanLocation;
            effectiveRange.length = start.span.getLength();
          }
          if (longestEffectiveRange) {
            this._longestEffectiveRange(start.spanIndex, startRun, longestEffectiveRange, (run) => run.attributes[attribute] === result);
          }
          return result;
        }
        _longestEffectiveRange(runIndex, attributeRun, range, shouldExtendRunToInclude) {
          let nextRun;
          let nextIndex = runIndex - 1;
          let currentRun = attributeRun;
          while (nextIndex >= 0) {
            nextRun = this.getRun(nextIndex);
            if (shouldExtendRunToInclude(nextRun)) {
              currentRun = nextRun;
              nextIndex--;
            } else {
              break;
            }
          }
          range.location = currentRun.getLocation();
          nextIndex = runIndex + 1;
          currentRun = attributeRun;
          while (nextIndex < this.getRunCount()) {
            nextRun = this.getRun(nextIndex);
            if (shouldExtendRunToInclude(nextRun)) {
              currentRun = nextRun;
              nextIndex++;
            } else {
              break;
            }
          }
          range.length = currentRun.getLocation() + currentRun.getLength() - range.location;
          return range;
        }
        /*
        Changing attributes
        */
        sliceAndIterateRunsByRange(location, length, operation) {
          const slice = this.sliceRunsToRange(location, length);
          return this.iterateSpans(slice.spanIndex, slice.count, operation);
        }
        setAttributesInRange(attributes, location, length) {
          return this.sliceAndIterateRunsByRange(location, length, (run) => {
            run.setAttributes(attributes);
          });
        }
        addAttributeInRange(attribute, value, location, length) {
          return this.sliceAndIterateRunsByRange(location, length, (run) => {
            run.addAttribute(attribute, value);
          });
        }
        addAttributesInRange(attributes, location, length) {
          return this.sliceAndIterateRunsByRange(location, length, (run) => {
            run.addAttributes(attributes);
          });
        }
        removeAttributeInRange(attribute, location, length) {
          return this.sliceAndIterateRunsByRange(location, length, (run) => {
            run.removeAttribute(attribute);
          });
        }
        /*
        Changing characters and attributes
        */
        insertRunBuffer(_runIndex, _index) {
        }
      };
    }
  });

  // src/attributed-string-bml-tags.ts
  var bmlTags;
  var init_attributed_string_bml_tags = __esm({
    "src/attributed-string-bml-tags.ts"() {
      "use strict";
      init_esbuild_process_shim();
      bmlTags = {
        // Inline text semantics
        "a": true,
        "abbr": true,
        "b": true,
        "bdi": true,
        "bdo": true,
        "br": true,
        "cite": true,
        "code": true,
        "data": true,
        "dfn": true,
        "em": true,
        "i": true,
        "kbd": true,
        "mark": true,
        "q": true,
        "rp": true,
        "rt": true,
        "ruby": true,
        "s": true,
        "samp": true,
        "small": true,
        "span": true,
        "strong": true,
        "sub": true,
        "sup": true,
        "time": true,
        "u": true,
        "var": true,
        "wbr": true,
        // Image & multimedia
        "audio": true,
        "img": true,
        "video": true,
        // Edits
        "del": true,
        "ins": true
      };
    }
  });

  // node_modules/domelementtype/dist/index.js
  function isTag(element) {
    return element.type === ElementType.Tag || element.type === ElementType.Script || element.type === ElementType.Style;
  }
  var ElementType, Root, Text, Directive, Comment, Script, Style, Tag, CDATA, Doctype;
  var init_dist = __esm({
    "node_modules/domelementtype/dist/index.js"() {
      init_esbuild_process_shim();
      (function(ElementType2) {
        ElementType2["Root"] = "root";
        ElementType2["Text"] = "text";
        ElementType2["Directive"] = "directive";
        ElementType2["Comment"] = "comment";
        ElementType2["Script"] = "script";
        ElementType2["Style"] = "style";
        ElementType2["Tag"] = "tag";
        ElementType2["CDATA"] = "cdata";
        ElementType2["Doctype"] = "doctype";
      })(ElementType || (ElementType = {}));
      Root = ElementType.Root;
      Text = ElementType.Text;
      Directive = ElementType.Directive;
      Comment = ElementType.Comment;
      Script = ElementType.Script;
      Style = ElementType.Style;
      Tag = ElementType.Tag;
      CDATA = ElementType.CDATA;
      Doctype = ElementType.Doctype;
    }
  });

  // node_modules/htmlparser2/node_modules/entities/dist/decode-codepoint.js
  function isInvalidCodePoint(codePoint) {
    return codePoint === 0 || codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111;
  }
  function replaceCodePoint(codePoint) {
    if (isInvalidCodePoint(codePoint)) {
      return 65533;
    }
    if (codePoint >= 128 && codePoint <= 159) {
      return c1[codePoint - 128] || codePoint;
    }
    return codePoint;
  }
  function replaceCodePointXML(codePoint) {
    return isInvalidCodePoint(codePoint) ? 65533 : codePoint;
  }
  var c1;
  var init_decode_codepoint = __esm({
    "node_modules/htmlparser2/node_modules/entities/dist/decode-codepoint.js"() {
      init_esbuild_process_shim();
      c1 = [
        8364,
        0,
        8218,
        402,
        8222,
        8230,
        8224,
        8225,
        710,
        8240,
        352,
        8249,
        338,
        0,
        381,
        0,
        0,
        8216,
        8217,
        8220,
        8221,
        8226,
        8211,
        8212,
        732,
        8482,
        353,
        8250,
        339,
        0,
        382,
        376
      ];
    }
  });

  // node_modules/htmlparser2/node_modules/entities/dist/internal/decode-shared.js
  function decodeTrieDict(input, resultLength, atomCount, dict1AtomCount, ngramCount, dictSize) {
    const base = 91;
    const inputLength = input.length;
    const twoCharBias = dictSize * (base - 1);
    let pos = 0;
    const readSlotCode = () => {
      const c13 = BASE91_INVERSE[input.charCodeAt(pos++)];
      return c13 < dictSize ? c13 : c13 * base - twoCharBias + BASE91_INVERSE[input.charCodeAt(pos++)];
    };
    const dict2AtomCount = atomCount - dict1AtomCount;
    const slotCount = atomCount + ngramCount;
    const single = new Int32Array(slotCount);
    single.fill(-1, dict1AtomCount, dictSize);
    single.fill(-1, dictSize + dict2AtomCount, slotCount);
    const start = new Int32Array(slotCount);
    const length = new Int32Array(slotCount);
    function decodeDelta(count, off) {
      let previous = 0;
      let slot = off;
      const end = off + count;
      while (slot < end) {
        const code = BASE91_INVERSE[input.charCodeAt(pos++)];
        if (code < 89) {
          previous += code;
          single[slot++] = previous;
        } else if (code === 89) {
          let runLength = BASE91_INVERSE[input.charCodeAt(pos++)] + 2;
          while (runLength--)
            single[slot++] = ++previous;
        } else {
          const next = BASE91_INVERSE[input.charCodeAt(pos++)];
          previous += 89 + // eslint-disable-next-line unicorn/prefer-minimal-ternary -- branches read a different number of side-effecting input bytes
          (next < 90 ? next * base + BASE91_INVERSE[input.charCodeAt(pos++)] : BASE91_INVERSE[input.charCodeAt(pos++)] * 8281 + BASE91_INVERSE[input.charCodeAt(pos++)] * base + BASE91_INVERSE[input.charCodeAt(pos++)]);
          single[slot++] = previous;
        }
      }
    }
    decodeDelta(dict1AtomCount, 0);
    decodeDelta(dict2AtomCount, dictSize);
    const references = new Int32Array(ngramCount * 2);
    let poolSize = 0;
    let ngramIndex = 0;
    function readNgramReferences(count, startSlot) {
      for (let index = 0; index < count; index++) {
        const slot = startSlot + index;
        const a = readSlotCode();
        const b = readSlotCode();
        references[ngramIndex * 2] = a;
        references[ngramIndex * 2 + 1] = b;
        ngramIndex += 1;
        start[slot] = poolSize;
        const entryLength = (single[a] < 0 ? length[a] : 1) + (single[b] < 0 ? length[b] : 1);
        length[slot] = entryLength;
        poolSize += entryLength;
      }
    }
    readNgramReferences(ngramCount - dictSize + dict1AtomCount, dictSize + dict2AtomCount);
    readNgramReferences(dictSize - dict1AtomCount, dict1AtomCount);
    const pool = new Uint16Array(poolSize);
    let write = 0;
    for (let index = 0; index < ngramIndex; index++) {
      for (let half = 0; half < 2; half++) {
        const source = references[index * 2 + half];
        const value = single[source];
        if (value < 0) {
          let read = start[source];
          const readEnd = read + length[source];
          while (read < readEnd)
            pool[write++] = pool[read++];
        } else {
          pool[write++] = value;
        }
      }
    }
    const out = new Uint16Array(resultLength);
    let outIndex = 0;
    while (pos < inputLength) {
      let slot = BASE91_INVERSE[input.charCodeAt(pos++)];
      if (slot >= dictSize) {
        slot = slot * base - twoCharBias + BASE91_INVERSE[input.charCodeAt(pos++)];
      }
      const value = single[slot];
      if (value < 0) {
        let read = start[slot];
        const readEnd = read + length[slot];
        while (read < readEnd)
          out[outIndex++] = pool[read++];
      } else {
        out[outIndex++] = value;
      }
    }
    return out;
  }
  var BASE91_INVERSE;
  var init_decode_shared = __esm({
    "node_modules/htmlparser2/node_modules/entities/dist/internal/decode-shared.js"() {
      init_esbuild_process_shim();
      BASE91_INVERSE = /* @__PURE__ */ (() => {
        const table = new Uint8Array(127);
        let code = 0;
        for (let char = 33; char <= 126; char++) {
          if (char !== 34 && char !== 36 && char !== 92) {
            table[char] = code++;
          }
        }
        return table;
      })();
    }
  });

  // node_modules/htmlparser2/node_modules/entities/dist/generated/decode-data-html.js
  var htmlDecodeTree;
  var init_decode_data_html = __esm({
    "node_modules/htmlparser2/node_modules/entities/dist/generated/decode-data-html.js"() {
      init_esbuild_process_shim();
      init_decode_shared();
      htmlDecodeTree = /* @__PURE__ */ decodeTrieDict("!}.&u%}'&}*'~!6*)%&,~!J~!J~%L~y<~!R,~~%Lu~~#GD~~#|)1#%}^%}2%+#.##%##%}&%##%'#%##&%#%#'%#&#%#&#'#%%#&#%##%#)%''%&%#%#'%#%%#%%}%%%#%#&(23#%%#&-%0%('1#(##%#'##+%'*.:1}#%#6-+(%'%%#%%%}#L'2351&('%}&/N'(0(/*-%(%%}#'+&T%7.2}#&%&#%#36/5##%&%%#&#%%#))2%%##%&&'0~!#*+&'%1~!%).'3q?&%'1~!.##%6(~!+%%%(Gw'rT~!E#<nA%#jZ~!H%(~!42##~!*31&~!G%U~#)5~#`3~!J~!Z~%]~%Y~%C~!q~!u~#kz~%#~!6'~!D~!U~!?~#T~!c%~!G#'~%7|~!G~!J~!G&~#pb~(Df}#%}*&}#%##%##%##&#-}&'#'&%#.++}%mI,#,@&(}*%}*'%&##&#%##%}&0}#.},U},%}+%}&%}#%##&}B%(}(%}+%)})%##%#&}&%##%&}<%}>%#%&}*%}(%}9%}/%})%}*%}*%}?&}&%}3%}&*#%})%#%#)}#&#-#+*%E%%'%'#%}#*V##&##I}#&&##%&%#&&Qf%%))w/0+&%#(#.%-''''++++7}>%4'',##1,#%#&%##&#'##&#*#9)%&%}#*}%,#+P(%A&%#'&##wSD',9E00#y#@}(+}&%&>~!#~!X}#*}(&&}(&}(,%}%&#+&}#&}I%#%}%)#(},'%#*}4%%#%}(''}#/##(##),%-##%%)#&}(.}&%#&}%%}*&#%},&&}&%}#%*'#%})%}D&}&%}-&}6&#&}-,%}#%})-(~+`~,=?~I9'9%~!,#%})%})%}@%}?%}(~!?~#<~#pP~#BG~#=1#%K+~#?#~%;)~#A~#mF1~#A'~'X%'~#lR~#N~'N~#r~#m#-~#i'?%#'%~#B%##%,%#~#_%#0%~#]732~,w~2+#:&#%&'0%&>%}#>##F+)#%&&#(+_}4&}-%}(&}@&}O7Fdf0@+/v4}&WU##&/0#&'('B#%}.%}'+#%}#%%&#&%#%##+#&#)#6#'#.},%}c%},%#%##%&#&%#&~#>'*-.%##%##%}#%%}%'~#)D1}#%*&~#_%%'(~#S2%'.}#~#=##*'*-%}&'%'##&&~'E%.#&~#M4}%%##&'%#~#O1##%&#'+~#<B%##%%'%+~#;#@%}#&%#&&%#(~#H1}'%'##&&~#?A}&'~#D#%32}'&&&&~#[}'(#%}'~#;C})&}%%#%~#=&%,3}%'(#%%~#^'#&&)#%'~#Y%-~#d-%'~#^%%&#&&&}#~#b~2t*&'~&(~&@~0%~e~3}%*''0})&}+~!9##-}#%-hD*)1fC#%/&/fB#40~!+#)*4~!+~!K'&:~!/*7~!.#~!H~!L':~%x&~!H#~!*~%1~!I#~!+A~#p'~!F~~#-#~,,(~.Z~!V~%;'B'mq-W~!N~%I%#&&#&}#%},%%}'%}+X#%}#&}(%}'%}<%}#%}%%'}'%}:~![)9@~%>~#UA%-%##&~!C%~!-.9:~!1~!-^2/:a~!y,D*J#-5)/4~%23,~#G~!L1~!0X3`~!2+~!!0-~&E~!W~!o,>Y&]~%cZx_&~#O*9#A#'#+I'%#)~!0B*-5A+-((F&*M#)(-7-5+'-3a5Vi~!Y~!?+[)%3),ERHm~!+:D,VG.+)?fB%%*(%)'(#&80%1'8`K8?`+'Z#&O&'H5#*9)A%%5&3))0%39+.*7#()&&*=4@**L)<'_&*+..;(#*+)./&0#3)%')-8(4ixD(&.}%,('aI:,)%,k2231T)I'#/-W7,/'Q#.'Y24+h')37</31&83##&0#),H(?'&?/1##%#&&#%''-%&&&#(&''&#.-'%#%%(,')*'&#&#'##%(%(#%('#&##%%%%('%#%#%%#%#&%##h>w+v<ayvyvcg.uuhKr}g/v|g>u9i[~>g5uI~=RvdwEg;v/g;uk!!TTSx]@RT!U!#!@VBRUU!'UTe-d0c`e&gSdicedFcrdTaqb.kYcAohdYd@a3e+d}dMdtd.aJ#bqcK`dle/e.e'dwdPdodddjbEb}ogd^ofdpduc6j?l%d{drdqc)d7bacOdQ%T#Y)X.sR[yH>6Vyv3[xwLu>vo'!*.[yBacahoj>6Rew3[xqdZa#!a&#^(X-[yG>6Vyu3[xvg3sEr|g.u/Ri9db0T#^(Xa)!-[y;>6Vylg4wKs{JwNZt3@3r=c4Z([xlg;wKt!cpq's@v7A'*a(a+!-a#[y<3Dt?3Dt'>6Vym3[xmg9rxsNJwLZt4~?r?db1T#`-!(Xa,!0[yS>6Vz%NuQs.g4wKtnJwNZtS@3r>c4Z([y%g;wKtrdga8!a(!#&T*Y-Xa#!a0<or[yc3Dtq>6Vz43[y3JwNZtf@3s!Ju}!%Dti:pm3c_%X#tjB5pkd6q!r]u?voC'*-a.a2!0a&a+[yI3DtI3Ds~3DtH>6Vyw3[xx;:s#~<5pKJwNZtE@3r~d`a)!a2T#a.(!+U.X1[yT3Dt`3Dtv>6Vz&3[y&g9rxwzcxstPu.<rAJwLZtT~?r@dZa%!a.&^*Za(/Reu[ya>6Vz23[y1g3sEr}wkg{NuQRg{ci(U#5@b`~,cg#U(2WnH5wugcRh7dX#T(Y,a'Ta!!a,[yZ<]mj>6Vz,3[y+Pv#5ReZKu+=,%!H}7ABwkaS?Rh:BcW(X#<]mrj:ubv/ARekdg%!(!a.*Ta(Y.X1!#sP>Rl*Dt6[y>>6Vyo3Wf*jOvuumvuRgRJuq*!:9<B@bX~3jVv&v@s@5Re[d/rQt{uAvo&a&a*)a2!,0Wf!3Dt0=Bs'>6Re}3[xy~<5s%JwJZt1~Gs)c;&!#2sJkNuXvzq7rxu,Re8dka4!a8(aEZ+a@Y.X1Xa)[yd=Bs(3DtP>6Vz53[y4cX#X&Re:avRe9~<5s&JwJZtQ~Gs*i^rzvdRg+Jv{%!2sbB@bX}kdga,!Za?&^*T1/!a'Dt+[y6>6Vyf3Wf%g/u;s4hGu6?Rh-JvZ,!c%#&RoX54Rivj7uyvf8RgTKvZB%*!2sGh<vu5Rgq<=C::9bb~#dZ#T&Ta6Y.X*Dt>[y93Wf)coZ(T,6VyifluvRgC@95@B@bX~/hFu34cC#T,k/unq8w8Q5RkUklwQuzunq8w8Q5Rk8d/rJu?v8w9)-&!a0a;a&aIWejg3sEr/h1s<DtDJvyZqY5aws3Jvy!&Wei~Hr1:au5@Bag>23E~5c:Z&bX};kKv?w&unuVu5Rjc;>bs)#~@:Rh.=ay<a]C;b`}Vd6s/t{uAvoaxa()!a,a7%-a#a2Dt,[yF2Wo[>6Vyt3[xuNuPRi&NuPwpi#RoWh?vf8Ri%Jv]!%Ri:KvxD!.'2WeAjZu`q9rxu,Re7woeAg-unLq(qA_/*2Wg_g3u5q^9:4E}/jTrxrzv=Wkkd~0UX#^^Xa-a1a5T&a=U1a'*aEa]!a*aPaA-adok[y54Rn>;:p3~Dp5g9rpsFNvZqjg3uJp4~<5p0Pw;5qlJwNZt*@3p1Pw:5p/Ou!5p2JvG'!6Vye=<qnJvh_[xhg3v,Rh3kOwOw-sDuev/Re^dha[a%!%!a+#Ta7)-5TaCaO!aka!a)sf[yb2>Rl!9ARiq5E}Qg=ucRkBE|oJrJ_@Wk~@Wk{JrJ_@Wk|@WkyJrJ_@Wk}@WkzJvO_[y2g-vMRmiKuYC!)&>Ri;>Ri<@3RkNc](X#@9Rk=g5vuRmhKvDB!+'=]meg3u4Rmgd)#Y'Vz3CARmfd`a+!%T'!+#Ta1Ta6TaM-sTDt9[yA9sYd'%Y#s[[xpj:ueunaXRgEjRq,v-vuqdd2'`#6Rev<32@5>:2<E}5xIo9a*X#Y(;5RePJvD_g>vyRgNj8w)v8<wggs:RgXiZt|vjx,hSq3ah!-(~@:Ro/Ou!5RhWj^v(pyw8unRhUdx-UY#^Ua.a3a70!)%UX1TaDa)'omRiRRhE[y:3Dsz=Br,>6Vyj3[xkg6ruwjcqsrPw;5r*Ku]D'Zt-@3r(~?r.i[vwv]dU1a--U#`a4(g/vsRhPOu!5RhLj:rmu9Wo!~@:wdh@g/vsRiTjXuvvNr}:RhBj^v(pyw8unRn]dz1UYa'a+^Y(!aETZalaRY.Ta?a4[yDJw1!#qLsW>6Vyrfzq-pLflpwRe|Js>%!Dt@3Dt&Jvy_[xs~HrnjMuwpsw'RecKu+D#'!t<~Grl~?rjg5u-x,gwp{ah!-(~@:Rg~Ou!5Rh'jXuvvNr}:Rh#cW#X/c;&!#2sLi[v7u7RgpJv)(!iLrxu,Re6j7v@s@5Se[e7d`aW!Za(a`T.a#!a3!&aDa-!9)Dt_=6s+3[x~~DR|h~DS6avhGun5RkZj3w)v-]mkKunB!&*]kb97R|i<ARk<c:Z(6Vy}Juh'!wziMRoS:F|vkLuauJv5vtvQRh1d='T+Y#VyO~DR|jcF#T'7R|g97R|kJv3'!ay<Rj,Jvh&!:ReXcsa6*a+#a#_aIRf9aLRf?c,Z&Rf5Rf7c.Z&Rf;Rf>cQ#%T'p-Rf8Rf=ct#%'(*!,p,Rf4p+Rf6Rf:Rf<d~'Ua%U*^UYa(!a,-!#a4YaTalaEX0a8a<Weo3Dt/3Dsx=Br93Wen~Dr;~<5p<JwNZt2@3p=Pw:5p;Ou!5r3c7&!#:p>3Ds}KvGB)_6Vyk2sM=<r7x'eovA(!hFu1ARf}cV#X&@r5j6rvwQa^Rf3c=Za'wkghJv__g;unRggA53B9=b^}%j6uduo5Jq;!(hIv%2Re`Ou4ARe_e%a#^^^Xa&!a*a2!&a6YaP!*ad!#a:aE/5Rn?[y@>6Vyp;:pE~DrY~<5pBJwNZt8@3pCh=rt3rWPw:5pAJup_[xoNuPpF9c!#'45pD5ARn)d8#X'X*3@rU72s]h>v<<sSjJpqvewOJq/(!hNw'5ReBk0s2u3w/w'5ReE5@Jq.!a+JQ!&WeU23d(#Y&RjG5]jBk!u7w&u0udARjEe#+^^^Ub#!a2/a`Z(agT1!a-a;|@TaG!aS[yV=Re~fow'RguNuPRe?bz#'>RoUWeL>:Cbb|?JwPZtVg6ruRmzJvD'!6Vz(g/vmRh~Jvy_[y(g9voRgyx*cy(#2>Ri2B9b]~9kIw9u7rluJu3Rg]dI#a%UY'@=p%CAx.gQZ&RhwwygtRm{x5g_Z'+ABqR9Woa=Bp&dV#^*Xa'!&@o{g4v]Rk;Jv{!%Rk[wkkiA5RkiwwfUB=x,fUuqC&*!>RfTg8v0RfV~ARfSd;rJsAuAv9wR'ae+/aO!a@aza/a#[yQ@Wg!2Wemg3sEr0JvB_g>uvReWg2v+Re=KupB_+[y!2AbY~-~Hr2AJwD!(h<~El>h<~El?Kun@+_:9b`}Kg-v/Ri3g;vtwyk_9]k_d=&T#*U.6qh@Ab`|K9:H|CJv[!&3Dtex'fDwC%!Rf[9WlMd[(^X,!a%Z06Vz!@WgBg=v~Rgvg,QRe@awd,#Y+jTv|Q~EfWj]uNr|~FRfXdy#Y&^Ua%!aO.!(a)Ua;=!a@aKap!a-,a!Ta]a[rSa]p?[y82sK=Bq~;:p:~<5p8Pw:5p7d'#Y'Wf(;RnRi[u4w&RgJJvG'!6Vyh=<r#ijuuv/sIKuYD'ZtG@3p9~Gr&d2#`(g<vtRgFj`u5w&rqpxRf2CJuY!+:wfnTOu!5Rg}jNs1ucv&RfwJvA!&3@q|BDcC#T,k/unq8w8Q5RkTklwQuzunq8w8Q5Rk9dga#!a'!a=#a0!:+Tb*b@aO.a4!aba8aFJv^}?!VyR~Dr<g;u%Rn.~<5p[x'e`wNZtR@3p]Pw:5pZhNvjBp.woe_g5u-r4JwF!%DtO3:ooc7&!#:p^3DtpLuGw(!+%)Dtk6Vz#2sd=<r8d'#Y([y#<x3gJt`w@!)%}MRiowzikRij=]ilxAf3,U(#B2Rf#g0v-Rm[ck{`U#]giKv3>)!&6Ri154s,KuGB_%@r68r:dJ|t`#X(9<E|u2@H|rx3gJu?w'!+'1Nu7Reg4=H~+9<wxgY95Rm]xLggZ-`(X}U2:Ri4h<uOawRmsJv__5@bb{jbV~3dka#a'a]!,#a+U=a>b6a3b%!/aKa/)!arwve^VyJ;:pR~DpTg3uJpS~<5pOPw;5qmPw:5pNOu!5pQJvG'!6Vyx=<qoJvA!{~Jup!%@qk7Rn/KvyD!}''[xz;>wkh'?Rh,x8gyt`w5D!&),(SgyccRgztJ@3pPB5p#d'(Y#<]mmifubw&RgoJvE&!82s^JvF&!8Rf,ADb]~;x=h'rNu]vK!,%'*0RnORh)4Rh*AqQg-vaRnNg;wHwkh'ba~4cE#Ta*x3gctyw@'!+%RnFRnD<4Rn@hFvK5RnCxWg[#`&a0Ua()`1Rm75Rg[c]%X#qi8Rg^NvdRj>BwzgZauwji7Rm6A4wgg]d1#&(*,.0a#Rm;Rm<Rm=Rm>Rm?Rm@RmARmBe%#^^^Xaea?aC/b+(,!a+a#!a/!>a&Ta<aKbD!2wphBRnk[yPw}hE|.=Br-3Dtm>6Vy~g6urRf.x,hPrNav!%'RnqRo%Ro#Nu;q[Pw;5r+JwNZtM@3r)d'#Y'Weh;xChL#`&RnmRnoKu}>%(!Rne~Bs-;2wjcussJv+'!aYSO}6@B<5?ba~8LrNvj!.%*ROwungw~ng~:9;Ri^>wtnig;wHRnixDh@|(UZ.x1h@|)!#:2<H|*xHn]#-UX'3Ro)z=iT}6ARns=Bwsn_wpnaRncw]aR(#UXa&Ua*a/=]iPd'#Y&Ro'WnXf{QRm2hNvj]nZd`'T~&1`{|`#9b]{}c:'!#Wl{>@=be}]?cl{{U#:5Abb}Jds#^YaF!a*b4a#a3aPa>&Tb!bH!*a_!Eau?/a&RjY<]gj>6Vz*;:pe~DrZg,QRj1JwNZtX@wihspcJvZ&!VyX9WmOJu|!|N2WmHJvh&!]ht~Bpbcn&T(!#RmQ<s7Nu;padH#X'`+WmJ@>RmKCARhnKup=!)&Wf+:RhqNuPpf9c!#'45pd5AwghpARn(Ls@w!%,)!RmP@Wfe<E|IJva!&WmNg8vsRmLd`*.`#Y'Xa!axRn*]hrA8Rhug5s@rXg8u!RmMd8#X'X*3@rV72smdI*#UY&RmICARho~GsgxVgd)Ta'U-Y&Xa!T#RnEWnA@Wffg1uDRi0hFvK5RnBxGnG&#`%owp)@wsf+bX}Ze-*1!a*^^^Ua|!#a.aq&Ya2!a>.a6!a:aO`aJDtL[y`@Wg#>6Vz12@wzoYRoZNuPRi!NuPRhzg=ucRi,@=b`{Yg=ucRi-ACJvB!&Sh[ebSh]ebi`wUuFRm4Jw2_[y0JvB!.<Ju(!&SoG}6Shd}6<Ju(!&SoH}6She}6Kur@._g5vHRieJvx!{L2G{Kx6gd'T#?Rh82Wi5cZ#X(g1w)Rm5dW-Y(Ta#!a)!#aYa=wnfE=su2>>bU{0j9udv:<svj8uQv-7RgHdE%#^'sq9sp=>Bb_{TJv`!&g/r|snj6v(us5d,#Y(56H}[978H}]Jw5!&g1rushJvB!+j;v{u5?zDhd}6}bj;v{u5?zDhe}6}ce*#`(^^^a[aea!=!a6a*aoXb1a.!aAbL!b>,b'aL!aV@Wf|2Wlg3[y/JwNZt^@3piPw:5pgJunZou3@rsJva&!Vy_g<v~Rm#JvG'!6Vz0=<r{Ju{%!:pj@WfsiXuJu3Rm:JvZ&!WfA~Bph@c4Z&Dtwax5rubx(#:awRk1@d,#Y&RfjRfid1#,Y(@Wfp2Wlrg5s@ryKu[@!,'=]ig9wlk?Rk>g5u-rqJvy'!@9RkQcH(T#=>Ri~@<wkj(Wj(KuZB*!&<7rw@9RkRcH(T#=>Ri}@<wkj)Wj)dg(Ta2Xa9X#`-!a*CARhg@@=I}d9x;c~#X%so=<sj>2@@=aybb}XjWv0Q~EfEj3vLv;<d,#Y(56H}`978H}_dgaPaFa'a/!#a3Y0a_a;a|!1(a7-[yE3[xt;:pJNvZrrg3uJrvJwNZt=@3pIh=rt3rxPw:5pGOu!5rpJvG'!6Vys=<rz@c4Z&Dt(ax5rtJvZ!&~BpH@wsfNg-vaRlNci*U#=<wei<F}a5@Jq.!a*JQ!%@qZ23d(#Y&RjH5]jCk!u7w&u0udARjFd/prq=tyvpaEa(a:.!a1aZ(@@=I}:9wpd%=<sX55w_h}@@=I{t=ay<aU@@=I}T=ay<2@@=I})?C9:9au@9Cb]}DP~=x-fAZ(2Wl1=ay<aU@@=I}>5@d##Y+jTv|vV~EfFj]uNpn~FRfGdgaK!Z2&!a8a-Tb({E!acTbM*!a(DtY[yYd'%Y#sl[y*hHvh>Re5x2c{Z}.j4uCvcawRiMd+#X+_x&d!},<5RkX;2Hzw@x,gavfB-!{CcF&T#Roe;RodwWbBg5urRgaKvHC*_6Vz+<4opieuew&Rmq@d]&Y)X,T#X0Rh}<BqP=4qS9:ReMg/ujReNJw0!/<Jui%!bd{kawwnemRelAxUa?a3#*.&UX(Ya+a/RhvRnQ<o}9Wmtd-#Y&RgSRmw9;Rmxay=Rmyg-vaRmuxEhSrNu,v-voC!%(aR.a(a7+1Ro1>Ro5CE{A9b]{@;5x#eO{:g;urRi+KrNA!%(Ro3>Ro79;Ri_Ku@>{;&!x%gX|{KunA_+g5QRj/g3u5Rj#g>uERj%wio/xRhS&!,!#^1U}wba{8>>@=be}qC@:D5ba{7Ku+A&!}x?ba}t>>@=be}se(aA^^^Uat!b0#{pa+awUazbGa#aLb9bgaWac'a5TbS=Br!d1#`%scp_Jvl!#rT>Re0JvX&!VyN=H{Fcm#U&:pY=ReaJv2&!]h0=]nUJvG'!6Vy|=<r%JrM_=]h2@Wlud'#)U'Wf'b]{i=]h/Jvh!&~BpWg=v]RnMx+ny#'Nu;pVwjnu=]nwxJnx,T#`&Reqwjnt=]nvieu9vrRjLLuYwP(#+!th@wih5pX~Gr'g5v/Rh4KunA'!-CARnP@wwiN:Rm_9x'cvw>!|l=<saKvAA!0&3@q}>w^e1bp#&Re2Re3BDx7gH#T|f5H|eKuZ>!%(:qNAH{]Jv6!+3B2B9=b^{X<5<B92:E{ZLvhwA(a;a%!igQuyRmad+#Y}m@3Rh5d8#X'X*:AqUAHzmaxwbh<aXRnVcF}RT#Nw&cj#U(BWnug/vsRntdka)(a3+.Zb7aYYan1!bVa@Xa}[y^@b[{G=H{+hFu73Rj&Pv#5ReQcK%T#sig1v{Rj'Ku+D#'!t]~Grm~?rkKuMB!01d5#`'Vy.ta3Dtu~Hroc8#'{^45s85AwZbP&!#Rn!wghxWn#KvEA!)&2RlA2RlBx:h|#(T,=]j09Wobz>x]z/@awRoTd+#Y(az]hFhCrm4d,#Y+jTv|Q~EfMj]uNr|~FRfOdCa!Xa9_X#@<plJvf!%b`{(9;Rgwc;.!#2x7cw#T|UDb]|T5Ju={(!=@E{&Jv)&!Ab`{'awJvf!~*>>@=be{#KuY>!+&4Ezyi[ugv&RjIdea+T)#UXa&T-T&a!Rh9auRmW=]kLg5vuRn+g3u4Rn-Ow6ARn,hHus5xNk?#UX(U~)/g8v0RkD~AwkkF?Ri.OuNBwkkA?Ri/d|a2`a*^UYa.!aBTZaTa'Xa;!(!2!-a#b2[yC>6Vyq3[xr2Wi?g1rusVh%s?DtF~<5rbJs;%!DtBfswKtCj[uvuSsEu3RgVx3o:u+wN'*Zt;@3rd~Grh~?rfg8w)Lq)qE&-a%!>bI|`jWv0vV~EfCjTv|vV~Ef@j]uNpn~FRfBcK#T']gWNu7x,k7q4ai(0!hHv8<RhmkMu9vrsBuev/RhlCJvB!,g<v{wchh~@:Rhji[vrv{wchi~@:RhkdS&a5UY#Ta!RgPwwiI5BwciI~@:Rh`x'iJvj'!5]iJPu8Bwch]~@:Rhach)U#h3rp]gLh@t|Ax,hTq3ah!-(~@:Ro0Ou!5RhXj^v(pyw8unRhVd|)`,^UYas!a?/a2Z'a^Ta{Tb7Ta(a#!a,Wf&9sZ3DtAadamov=Bqt3[xig8vsRm~>waiL2b`{QJv*_Ouv2qgj<v]v2BqfdR'X*X#Y-@3qr~Gqv~?p6hHv-]glPup5Lq+q?_%*b_{qF{n9b^{rOu4ARhpKvCD!+&~Bqp:5Dbb}nwoiKl&unuTuBv]v+ueunaXRf0=Jvh!0nKufu8v1w&w7q%w&uHrz:Rgnj5w,uxDJq/(!hNw'5ReCk0s2u3w/w'5ReFd>Za&!*UaA=<wkgsRnSJv^!%Refifw3vyRgOKu_B'!,<]gkiiu:w&Rh<=C@a^<B57@2F{[<B5@aW:=3away9A5aW=<B=C@a^<B57@2F{Ie-#`(^^^bCara.b8aza6!/bZ,!adTbnTbOb+aFaS!aAT9@Wf~2Wli3Dtl2@d,#Y&RfnRfmJwJZtN~GqyJva&!VyMg<v~Rm%iXuJu3Rm9Jv[_=]ih9wlkDRkCd1#`(@Wg>2Wls3cH#T(@<Rj*=>Ri|b~'#23s9h<~El.d'#Y&Dtxi^rzvdRl#d*#U%(o|B2s`hJwSaxRmDKv4B&!1:Rmdd5#`'Vx}to~Hq{x'f1v3(!BA5ba|bJv_&!Wfug1v]ReIdO+U/Y#&G}-8wze=Rh{g1v]ReHg/uQRf/by#)ibQwERl/cH#T(@<Rj+=>Ri{cNu+vlax-!(#a0qa9<Rii2;;bU{H;x<i=&X#Rk`<4wwi=C9H~8xAI(Y#<azRi@45wXI<B9;5bb~7dL(X#Xa(+!aL6Vy{g5QqOau:5au2@ay547EzbxOcU(UX-T#Ta#:Cbb|A?wjh/b_|SOw6ARgtihr}u7Rhy<d1#T)X1@@=I|~=ay<2@@=aybb}Sj3vLv;<d,#Y(56H}A978H}@dGpvs@uAu`vcw9*!aFa+ai%(b!aXa8.a?a[ozWey=sU2@G}Nch&U#Rf_WexKu+D#'!t:~Gr`~?r^j]uNr|~FRg*j^psurwJt|RmcKv)@&!)7Rkv~Br[@wxfO:Rl3co#U'6Rezj_q#vIuavjRltwzeyh@vr5JqD0!>aY?C9:9au@9Cb]}9cl#U*5;5<H||jbuus1ucv&Rfvg1v~d/pppzqFr^a--a~!aMat1(hFv;Wiz@@=Izoj5uuv-7Rix~Cw`fk2WlVcZ#X,k)u3vWs@u2]ktg;wEx'fBq(_2Wg/jTv|vV~EfoJv]!15x'hzqG!(P~EfU~CRl_j6v(us5x4i-#T(2WmZ?C2F|d>Kq<aj1!*jTqIsBv=Wl`~Cw`fi2WlWj`v0u*~>RlR=c>Z,k#u3vWs@u2]kr<c1Z+jTqIsBv=Wla~Cw`fm2WlXdmb3!a{(arZa`bkTa%TbQTa-a9+c'!aM!/[yL=Bqug.w'RifhFvyDRj.g>vgwyk^9]k^Jv3_@WfbAARkhJw2_[x|JvB_wkoIRoKwkoJRoLd'(Y#<]gm=<9<H|yd'%_X#skDtb3awwqkgNulRkgdB#^',9:p'hJwSaxRmEBwVb8@4=H|qLu+w50&!)@3qs~?pU>Awwn;;Rn=c:Z'ARn<=<qwKvC@!/&~BqqJv6!&]eVb^z^xRge'/a%+^`#Sge}6<4Rn3=]n0Pw2>Rn8Jw0!&>Rn:>Rn6cY#a7+!a&=<wkaNw~h3z_c5Z{=wjh#=]nLKv^D!&)Vyz=bW|swYb<WetcG#T(2wxa@qVx@gD#Y&b^|V5JwG&!5bb|pg/w&RgD@x=kHs=uAvn!a%%/'+RmSRh694Ro`g-vaRmRhHv-]mlxCcS#`&ba~.5cD#Ta)P~=d,#Y(56H{>978H{Dd_#{2^Y%_+qbbb{6g3sERhsbU{?dfa.,`a(Xa<!aiX#(55RiG54RiHcI#T'WiU3RiVNvdwtfcRlKNvdd,#Y&RlHRlExQgf.1*^T'X#Sgf}6Wn4=]hfPrk>Rn7Jw0!&>Rn5>Rn9Lunw?&a2!,5<oq@@wqfdRlJj5Q~=d,#Y(~ARfcOuN]fdDKw;ay(}i!547E}j?cI#T(@5bV}iCbV}hdv(^^Tb?a40,b##Tbo!a*bR!a<b|a/!aKai!aU[yK=]o^g:v>ReGJwPZtK<7Rh+h<~El,Pv#5ReR@awwxjCg,ulRjDJv6&!]j!z?aQeeg>w=Sh<eeJw;!&axEzOg,Qosc!#*:wkeJ]eJ>x'h-u(!%Ro.w~h.zPdNZ(X,Ya![x{;9ReY;wkgxRiF:x?ap#Y&RmUg<s2Rkod]+UY0TZ'!a&A9sw<=bczLNvuw{gqzNhJwSaxRmCKuLay!#&s_Rf-55b^{uJvZa!!c%#(55Ri654wmiu5RiuawLu,vp!+}^%b_}Y9;wkgxba}o>A9:=b^}zKuh=a''!3awRk3c*'!#aHRk6c+Z&Rk5Rk4Jv)&!awRjSawd9*`#0?C2@EzMj8u<uJ5RmbjQrquJu3x,k>uq@_+=ayb^|W~ARkEOuN]k@7dhzV^X/X&a-#zRzSb`zXcJzTT#2WkVKvDBzW!%FzY9;5bbzWjQrquJu3Jw3%!b`zU=ayb^zQd:#X(T-a!6Vyywxh}=b]{Jg=u1RiAdGp~qHtzv!w(wA+a+a;<!aJaYai'anasb(=azRmV:Cbb{MLq2vb!%')RjuRjrRjtRjqx3jnqCw3!%')Rk(Rk+Rk&Rk)Lq2vb!%')Rj{RjxRjzRjwLq2vb!%')RjsRjpRjfRjex3jcqCw3!%')Rk'Rk*RjkRjl9<CbbzfOu4ARhxLq2vb!%')RjyRjvRjhRjgx=joq*uKvb!%')+-Rk.Rk%Rj~Rk-Rk#Rj}x=jdq*uKvb!%')+-Rk,Rk!Rj|RjmRjjRjidAq&qKs@uAv8Aa.'*-a@a&0!aM@a5[y73Dsy3Ds|3Dt):wxgI2sHJwJZt.~Gqxwsf0ikrzt}Rl0Jvy_[xj~HqzKv_A|D!&WfP8axRoVcf,U#k(v]v+ueunaXRf1Ju}'!g8u#Ri=jQw!sCunLprq>!,')~<5qeGzq9F{W=c##%s5au:5aU3CBE|;d4#X(D!a&6Vygx(b;#(=]ed?C2F{N<capoq2r[a&!aPa9,'Pw;5s:@@=I|,55w_h|@@=IzcP~=x'fCqB_2Wl2>aU@@=I|1OuNBc1Z+jTqIsBv=Wlc~Cw`fl2WlZ~AcTa%!Z+jTqIsBv=Wlb~Cw`fh2WlYk+uNqJsBv=WlSg,u3dca3#UXaMYa)TaB-=cM|7T#<bI}l5@B932:aV2G{BOuNBJq:|M!5Ezt=<B=C@a^<B57@2F{v>cB{/T#=ay<bI{3Jv6!a.6BKq0ah&+!5E}HP~Ef{978BaU@@=Iza<7d#.Y#978BaU@@=IzH~AJq0!(@@=IzG978BaU@@=IzFe,aU*Y&^^^bvJb,b:bFad!a,c2Ta>aL.bo6!a#CbTa'T#Re{2Wlh2@G{yg6t~Ro_NvdRfticuRQRllJv3&!x&c|zs@Jw3!%RflwpfkRlpKuL;%(!Re<@G|C2GzdhIvuBwgjAg-u0RjAKQB%!(GzZ@G|5NuuRl7d='T+Y#Vy[g<v~Rm!==G|>JvA!)@wma=]m1ifuaw&RmnLs@vT'!|/+[y,g:v>ReTJw1!#qX=x!eC{bLu+wT&)ZtZauq_~Graci&U#F|89:r_Lupvq!.)&2RlG8RfaC=x!eF{_h?rpWlmd&'!#X|&]k::xJey#`'T|+<E|&2@H|%dE#(^,g;u.RiEg6vjRiC9xCkA{O|zY#g=ucRmXKs0@!&*@G|m@awRknJuh!,3d(}gY}eJvj!%Rm):Jw3!%Rm+Rm-Ls0w(&!a(a#@b[|6cZ#X'7RkxWgAOu4ARn'dH'U#Y*Vz-Wm'CARm}d]*#a%^a*T'aK!a<9bV{PC=p*Jw4!&SgxcbB5r]idw(wBRmF7xFkt#&`(Rm/Rm8E|!JuY_9:Rl5=wrgr2:bbxd@xXfB(a*#T+!.X0X1Ta/a'T&RlDRfL>RlyARl9b[z[>RfZ:RlL:RfRwlg/ARl;9;RlxKv,A/!%7s69<74=BA5ba{-8Bde#`a<XaKYa1,a'P~=wxfB2bZ}}?C972@@=I}r8@55B9;5bb}G978B2@@=aybb}3j3vLv;<Jw3&!>Rfk=ayb^}4~Ad1#`*@@=aybb{w2@>==<bbz]dx+UY#^UaF!a9!bB'Ya1.!ajXa#%olRhD[y=3Dt#Ov5BrHKuMB%!(Rf^Wep~HrJwkiQjKr|~FRg)Ku+D#'!t5~GrF~?rDdV)UY,Z/_7RkuG{<~BrBg,rlsO:235B@bX}|d?a1!#`(6Vyn5@d##Y+jTv|vV~EfIj]uNpn~FRfH7Lq2vb1!a9-978BaU@@=Iz9978BbU}#~AJq0!(@@=Iz8978BaU@@=Iz7~AJQ|}!978BbU}!JvkaK!AdUa21-U#`a+(g/vsRn~Ou!5RPj:rmu9WhOjXuvvNr}:RhAj^v(pyw8unRn[kPr}p|u7vwv]RiSBd;pppzq@qHQa?(b.!a.a`@.|xa(hFv;Wiyj5uuv-7Riw~Cw`fg2WlU978BbU|wOuNBJqG!(P~EfD~CRlQcZ#X,k)u3vWs@u2]ksg;wEx'f@q1_2Wg.j]uNpn~FRfqJv]!15x'h{qG!(@@=IzK~CRl^j6v(us5x4i,#T(2WmY?C2F{1>Kq<aj1!*jTqIsBv=Wld~Cw`fj2Wl[j`v0u*~>RlT=c>Z,k#u3vWs@u2]kq<c1Z+jTqIsBv=Wle~Cw`fn2Wl]dn1#c(a(b^a2!b/bAT(bj!aDa7bu,a_a{c0!2T0g:v>ReD2@G{42@G{5~DpM~<5rc=Bx6i>{RT#RnI@zCx]y]z:2Jv[!zr5Awyk]9]k]dD(Y+X#6Vz.g=wKtgwhaCwgmTWj2Lu,w%_+/[y-B;b^xeg3u3Rj-2@bX{*KrJ<!+'@Wg(g?QRlC@Jv`!%b[zIwsfII}8JQ_@w|kW|=Jv(%!AqcOuNBJvEzh!bYzjLs@wP#(0!oy@>RkdJwMZtc3Dtd@BcG#T'9bWxg2@2Fznd*#Y+;2x'c}w<zizixNgwa#Z'U+!/!a'!a+w~g~z6wcn{Rn}wcnzRn|5Rh%=]nJg5vuRmvNvdRlvcprJu}w*az*a#!%.a.'Bot9qT]kj@Wg'ay2Gzv@Jv`!%b[zEwsfHI}1;ck#Ux`<Cbbx_Lu+w!a&0*!wko*wwo,So,}6Juqxf!E}PigQuyRm`d3(`#8>Rn%:A5B;bZ~%KvhCa!a2!x>k7#Uxb@b{#xaRk7Jw0!)>wwhlShl}6>wwhmShm}6CJvB!.x'hhvj{!!5Bwkhhbaz}x'hivjz~!5Bwkhibaz|xEhTrNu,v-vpD!a%&/)a3a.,%Ro2t[CE{)@3re9b]{%wjo09:rgc:Z&Ro6=<riifuaw&RmoKrNA!%(Ro4>Ro89;Ri`dSaL'UYzxZb)7Rka3xRhT&!,!#^1U}vbaz{>>@=be}yC@:D5bazzKu+A&!}{?ba}y>>@=be}wxBh[t`u~vJvr!%a!a()a,a0a4RoC=]o;Ju(!%RoGRhdwjh`=]oAg>w#Ro?g5vuRo=NvdRl|Ku]C.!&;RoEJvB!%RoORoMBx'h[v+_?w~h`}~5?w~hd~!xKh]oiptu-utv.vp!#%&a30a@a'a+(a/aOp(o~p!RoDJu(!%RoHRhewjha=]oBNvdRl}g>w#Ro@g5vuRo>c[#X']o<CauRoRAd-#Y':RkpauRoQKu]C.!&;RoFJvB!%RoNRoPBx'h]v+_?w~ha}t5?w~he}ue!/UbhYacXaW^Tc&a;b:a-c/#b&aja1(!cL+!bKbt!bmcRc9aIc?8[yW3Dtt94Rg`Jv}!&SiRMzBhEebShEMNuPRe>x7gL#TzuwjirRipc<Z&>on;>z=h-MSh.Mwqczx'a7vj&!>Re4@=ResJt__NuPRi*NuPRi)j]uNr|~FRfzKrJ>_+@Wfy@Wf]2WocKrJ<!+'@Wg%g/QRl@@Jv`!&awRl<wsfFIzgLu(w*!.*&ShBMwvhIRhI9;RhNx1hK'!#Sn]Mx1hK~0!#:2<H~7cNu+w7D*'1ZtW>Rn1~?rOc:Z&Rn2=<rQ<7wjh&=BSnLMc]#X(6Vz)w[b=a!U#9wzgMc3#&(RgMRitRis<x,gKt`ax!&+SioM=BSilMc3#&(RgKRinRimKurB,!&SiQMzBhDebShDM6BJQ!(P~Efx978B2@@=I}WLrJw!!,a*&@G}O@9wkibRid@@x'fKwC!&SlDMSfLMjUv~Q~EfKKv3@a+!(hFv-]mpx/hYZ(C5RiWz<o/MwkhY?So/M@x,gbvfB*&!SgEM:SoeeehFu3:Rgbda(,^TZa)X/7Sg[eb:2RgI~BrMC@wgkc:wwkcRerx3h(uUvK!&*,SnOM4Sh*MArRg;wHRh(x=h;rJvPwI!a4',a'0@Wg&=BSh/Mg>w=Rh=g3w*wwgGRgGcW(X#;Sg}M2Gzk@Jv`!&awRl=wsfGIz`dKZ*T'Y-:RhR7RhQg5u-p`j6v(us5d,#Y+~Awkia?RicOuNBwkibba}Ld6p~tyu_vbAa'a+!a/'a3aEa8a!>Sh,ebJv{!&Sh@ebSaReb9;SgwebNuPRi(NvdRl)NuPRi'hHu^<Rm^Jvv_@Wl(g;u1Si/ebKu'B&!*Sh?eb@Wl'z@aPeb95Si.ebcpputyvjB)!,&a+0a%ShAMWeK@G}C@WfJ9;RhMwvhH9w{ia}ix,hJvRA1(!zAn[MRhHx1hJ~*!#hFv(BSn[MBJQ!(@@=I~'978B2@@=I}2db.Ua<'X}+T#a0XaG2G}E;wkg|wuh!Rh!x,hZu,@)!&So0MVy)C5RiXACJvB!&5RiY5RiZg8w)cG}*T#2@bU}=KsA>(!a.3wkhZba~(x,h^u(A!&(SoCMRhb5Bz=h[eb?w~hb~6x,h_u(A!&(SoDMRhc5Bz=h]eb?w~hc~6e)aA1T#T,^^^c-bMb&blcPaP(a/!0!bA=b5c@a(!bfbrc#2afwmhARnjwchORnp2Wlf3DtsNvdRl-2@wpa<]m0bx(#:awRk2@Jw3!%RfhwpfgRlnKQB%!(G{V@G|'NuuRl6d='T+Y#VyUg<v~Rl~==G|<Jv+'!aYShC}6@B<5?ba~8@Jw3'!g2QRljhLrpWlOd+#Y'g.w'rIg>w*wgj@g-u0Rj@Lu+wT&)ZtUauq]~GrGci&U#F|39:rELrNvj!.%*RhCwunfw~nf~:9;Ri]>wtnhg;wHRnhx3hDs@v~!/+'@Wfr@9RkSNu&Rlo=@<5GzoKs0@_+@Wl+@awRkmJuh!-3d(}pY#qWJvj!%Rm(:Jw3!%Rm,Rm*de&!1U-U#`)Re;@G|.@9Ri82@wjfvRlq=@<5GzpLvOvr!).&2RlF8Rf`C=x!eE{.Jw3_g2QRlkhLrpWlPde(!#U{s,UXa*Ta'[y'g:v>ReS;x0PZ&RnlRnn~HrKJw1}f!=x!eB|2w]aP(#Xa&a*Ta.Ua2a7=]iOd'#Y&Ro&WnWg;u.RiDg6vjRiBNvdRlzhNvj]nYJuW_2Wm3x)kFze{9d])!a.!,Y01!#&aC!a3RndC=ox~BrC@2b^{pg,rlse7x'ksuq!%Rm.E{xidw(wBRmGx9o+)X#wwo-So-}69:Rl4@xSf@a#XZ'X)X,Ta(/ARl8b[xc>RfY:RlI:RfQwlg.ARl:9;Rlwdn'#^XafaQa1X1TaHTa)@b[{zcZ#X'7RkwWg@Ou4ARn&x)kG#{,g7u/RkGdH'U#Y*Vz'Wm&CARm|bx#(A]gUbUzJj9Q~=d,#Y(56H}l978H{U7d,0#U*2>ABb_xZ978BbU{e~AJQ{g!978BbU{hxMh?ad{oUYZ.x1h?{l!#:2<H{mx3n[t{vl!,&a%3Ro(z=iS}6ARnr=Bwsn^wvn`Rnbd`*T}B0!#^X'BG{c9b]{a>>@=be}F?JvS!&BG{d7BG}(Bde#`a1X,Ya@!a'P~=wxf@2bZ}I56B2@@=aybb}08@55B9;5bb}<j3vLv;<Jw3&!>Rfg=ayb^}&OuNBKuLA!)a!P~=x#fD{f2@>==<bbzl?C972@@=Ix^d6rSu,v7w*C(0a)a6#B+a%!sQ[y?3Dt%3[xn~<5rLOu!5p@Ku+D#'!t7~GrP~?rNKvlaya7'!h+v-5qMg=t|cd,U#5AAaa5Abb{S@52B5@a[@52B5Gx[iXueu;d<#`a(!/549C;ag>23ExY5@Dah89b^~689Jv)!~2b[~1Lv'w(%*!a#bX|aPrmawRe]keu7uhv-q6rxu,q`xTo]/a5aU!bNaDXbi!b-!ao!b<bwA!#5@B932:aV2G|:d-)Y#hJrL>RhG<7@C5<H|_=Cau:5aj5@B932:bJ|ng>vIbs)#?C2F|9jPv0w.vISh-MKvUaz(.!9ABbb|[5;5<H|Eg>unwfh;9:4E|YjQsBt|vjx'hYq3!(?C2F|J:2<BaY?C2F|GOu!5x,g|p{ah!-(?C2F|c9:4E|OjXuvvNr}:Rh&i[w*t|cd+U#jJvsu)vsSn~Mkfrmu9p}u7vwv]So!McW#Xa!ax5@A5aY:5;5<H|>kJv~vYrquJu3x4ib#T)2@SmZM?C2F|Bj:rmu9@xPhI(a*a#U#`a3-5Abb|L~@:RhK9:4E|0@52B5G|#C::aY?C2F|-:2<BaY?C2F|.5Jvk!a)javYrquJu3x4ia#T)2@SmYM?C2F|HAxPhH(!a#U#`a*-5Abb|4~@:RhJ9:4E|R@52B5G|F:2<BaY?C2F|Sc^#Xa2j=Qq5CJvB!-g<v{z;hhM?C2F|Zi[vrv{z;hiM?C2F|XKsA>!a)-g<v{z;h[eb?C2F|]i[vrv{z;h]eb?C2F|^iZu.vix,hZq3ah!.(?C2F|QOu!5ShXM:2<BaY?C2F|P", 13494, 2713, 49, 25, 61);
    }
  });

  // node_modules/htmlparser2/node_modules/entities/dist/generated/decode-data-xml.js
  var xmlDecodeTree;
  var init_decode_data_xml = __esm({
    "node_modules/htmlparser2/node_modules/entities/dist/generated/decode-data-xml.js"() {
      init_esbuild_process_shim();
      xmlDecodeTree = /* @__PURE__ */ new Uint16Array([
        512,
        26465,
        29036,
        7,
        0,
        2,
        4,
        116,
        24638,
        116,
        24636,
        8693,
        29807,
        24610,
        621,
        1,
        0,
        0,
        3,
        112,
        24614,
        111,
        115,
        24615
      ]);
    }
  });

  // node_modules/htmlparser2/node_modules/entities/dist/internal/bin-trie-flags.js
  var BinTrieFlags;
  var init_bin_trie_flags = __esm({
    "node_modules/htmlparser2/node_modules/entities/dist/internal/bin-trie-flags.js"() {
      init_esbuild_process_shim();
      (function(BinTrieFlags2) {
        BinTrieFlags2[BinTrieFlags2["VALUE_LENGTH"] = 49152] = "VALUE_LENGTH";
        BinTrieFlags2[BinTrieFlags2["FLAG13"] = 8192] = "FLAG13";
        BinTrieFlags2[BinTrieFlags2["BRANCH_LENGTH"] = 8064] = "BRANCH_LENGTH";
        BinTrieFlags2[BinTrieFlags2["JUMP_TABLE"] = 127] = "JUMP_TABLE";
        BinTrieFlags2[BinTrieFlags2["VALUE_MASK"] = 8191] = "VALUE_MASK";
      })(BinTrieFlags || (BinTrieFlags = {}));
    }
  });

  // node_modules/htmlparser2/node_modules/entities/dist/decode.js
  function isNumber(code) {
    return code - CharCodes.ZERO >>> 0 <= 9;
  }
  function isHexadecimalCharacter(code) {
    return (code | TO_LOWER_BIT) - CharCodes.LOWER_A >>> 0 <= 5;
  }
  function isAlpha(code) {
    return (code | TO_LOWER_BIT) - CharCodes.LOWER_A >>> 0 <= 25;
  }
  function isEntityInAttributeInvalidEnd(code) {
    return code === CharCodes.EQUALS || isAlpha(code) || isNumber(code);
  }
  function determineBranch(decodeTree, current, nodeIndex, char) {
    const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
    const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
    if (jumpOffset) {
      if (branchCount === 0) {
        return char === jumpOffset ? nodeIndex : -1;
      }
      const slot = char - jumpOffset;
      if (slot >>> 0 >= branchCount)
        return -1;
      const stored = decodeTree[nodeIndex + slot];
      return stored === 0 ? -1 : nodeIndex + branchCount + stored - 1 & 65535;
    }
    if (branchCount === 0)
      return -1;
    const packedKeySlots = branchCount + 1 >> 1;
    const branchEnd = nodeIndex + packedKeySlots + branchCount;
    for (let index = 0; index < branchCount; index++) {
      const packed = decodeTree[nodeIndex + (index >> 1)];
      const key = packed >> ((index & 1) << 3) & 255;
      if (key === char) {
        const pointerIndex = nodeIndex + packedKeySlots + index;
        return branchEnd + decodeTree[pointerIndex] & 65535;
      }
      if (key > char)
        return -1;
    }
    return -1;
  }
  var CharCodes, TO_LOWER_BIT, EntityDecoderState, DecodingMode, EntityDecoder;
  var init_decode = __esm({
    "node_modules/htmlparser2/node_modules/entities/dist/decode.js"() {
      init_esbuild_process_shim();
      init_decode_codepoint();
      init_decode_data_xml();
      init_bin_trie_flags();
      init_decode_data_html();
      init_decode_data_xml();
      (function(CharCodes3) {
        CharCodes3[CharCodes3["AMP"] = 38] = "AMP";
        CharCodes3[CharCodes3["NUM"] = 35] = "NUM";
        CharCodes3[CharCodes3["SEMI"] = 59] = "SEMI";
        CharCodes3[CharCodes3["EQUALS"] = 61] = "EQUALS";
        CharCodes3[CharCodes3["ZERO"] = 48] = "ZERO";
        CharCodes3[CharCodes3["NINE"] = 57] = "NINE";
        CharCodes3[CharCodes3["LOWER_A"] = 97] = "LOWER_A";
        CharCodes3[CharCodes3["LOWER_X"] = 120] = "LOWER_X";
      })(CharCodes || (CharCodes = {}));
      TO_LOWER_BIT = 32;
      (function(EntityDecoderState2) {
        EntityDecoderState2[EntityDecoderState2["EntityStart"] = 0] = "EntityStart";
        EntityDecoderState2[EntityDecoderState2["NumericStart"] = 1] = "NumericStart";
        EntityDecoderState2[EntityDecoderState2["NumericDecimal"] = 2] = "NumericDecimal";
        EntityDecoderState2[EntityDecoderState2["NumericHex"] = 3] = "NumericHex";
        EntityDecoderState2[EntityDecoderState2["NamedEntity"] = 4] = "NamedEntity";
      })(EntityDecoderState || (EntityDecoderState = {}));
      (function(DecodingMode3) {
        DecodingMode3[DecodingMode3["Legacy"] = 0] = "Legacy";
        DecodingMode3[DecodingMode3["Strict"] = 1] = "Strict";
        DecodingMode3[DecodingMode3["Attribute"] = 2] = "Attribute";
      })(DecodingMode || (DecodingMode = {}));
      EntityDecoder = class {
        constructor(decodeTree, emitCodePoint, errors) {
          __publicField(this, "decodeTree");
          __publicField(this, "emitCodePoint");
          __publicField(this, "errors");
          /** The current state of the decoder. */
          __publicField(this, "state", EntityDecoderState.EntityStart);
          /** Characters that were consumed while parsing an entity. */
          __publicField(this, "consumed", 1);
          /**
           * The result of the entity.
           *
           * For named entities: the trie index of the best legacy match so far
           * (0 = none). For numeric entities: the accumulated code point.
           */
          __publicField(this, "result", 0);
          /** The current index in the decode tree. */
          __publicField(this, "treeIndex", 0);
          /**
           * Characters consumed since the last recorded legacy match, plus one.
           * Invariant at the top of the `stateNamedEntity` loop: `excess` equals
           * the number of unrecorded consumed characters + 1.
           */
          // biome-ignore lint/correctness/noUnusedPrivateClassMembers: False positive (read via destructuring)
          __publicField(this, "excess", 1);
          /** The mode in which the decoder is operating. */
          __publicField(this, "decodeMode", DecodingMode.Strict);
          /** The number of characters that have been consumed in the current run. */
          // biome-ignore lint/correctness/noUnusedPrivateClassMembers: False positive
          __publicField(this, "runConsumed", 0);
          this.decodeTree = decodeTree;
          this.emitCodePoint = emitCodePoint;
          this.errors = errors;
        }
        /**
         * Resets the instance to make it reusable.
         * @param decodeMode Entity decoding mode to use.
         */
        startEntity(decodeMode) {
          this.decodeMode = decodeMode;
          this.state = EntityDecoderState.EntityStart;
          this.result = 0;
          this.treeIndex = 0;
          this.excess = 1;
          this.consumed = 1;
          this.runConsumed = 0;
        }
        /**
         * Write an entity to the decoder. This can be called multiple times with partial entities.
         * If the entity is incomplete, the decoder will return -1.
         *
         * Mirrors the non-streaming `decodeWithTrie`, but with the ability to stop decoding if the
         * entity is incomplete, and resume when the next string is written.
         * @param input The string containing the entity (or a continuation of the entity).
         * @param offset The offset at which the entity begins. Should be 0 if this is not the first call.
         * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
         */
        write(input, offset) {
          switch (this.state) {
            case EntityDecoderState.EntityStart: {
              if (input.charCodeAt(offset) === CharCodes.NUM) {
                this.state = EntityDecoderState.NumericStart;
                this.consumed += 1;
                return this.stateNumericStart(input, offset + 1);
              }
              this.state = EntityDecoderState.NamedEntity;
              return this.stateNamedEntity(input, offset);
            }
            case EntityDecoderState.NumericStart: {
              return this.stateNumericStart(input, offset);
            }
            case EntityDecoderState.NumericDecimal: {
              return this.stateNumericDecimal(input, offset);
            }
            case EntityDecoderState.NumericHex: {
              return this.stateNumericHex(input, offset);
            }
            default: {
              return this.stateNamedEntity(input, offset);
            }
          }
        }
        /**
         * Switches between the numeric decimal and hexadecimal states.
         *
         * Equivalent to the `Numeric character reference state` in the HTML spec.
         * @param input The string containing the entity (or a continuation of the entity).
         * @param offset The current offset.
         * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
         */
        // eslint-disable-next-line unicorn/consistent-class-member-order
        stateNumericStart(input, offset) {
          if (offset >= input.length) {
            return -1;
          }
          if ((input.charCodeAt(offset) | TO_LOWER_BIT) === CharCodes.LOWER_X) {
            this.state = EntityDecoderState.NumericHex;
            this.consumed += 1;
            return this.stateNumericHex(input, offset + 1);
          }
          this.state = EntityDecoderState.NumericDecimal;
          return this.stateNumericDecimal(input, offset);
        }
        /**
         * Parses a hexadecimal numeric entity.
         *
         * Equivalent to the `Hexademical character reference state` in the HTML
         * spec. Digit parsing matches the hex loop in `parseNumericEntity`.
         * The accumulated value is preserved for numeric validation callbacks.
         * @param input The string containing the entity (or a continuation of the entity).
         * @param offset The current offset.
         * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
         */
        stateNumericHex(input, offset) {
          const inputLength = input.length;
          let { result } = this;
          let { consumed } = this;
          while (offset < inputLength) {
            const char = input.charCodeAt(offset);
            if (isNumber(char) || isHexadecimalCharacter(char)) {
              const digit = char <= CharCodes.NINE ? char - CharCodes.ZERO : (char | TO_LOWER_BIT) - CharCodes.LOWER_A + 10;
              result = result * 16 + digit;
              consumed += 1;
              offset += 1;
            } else {
              this.result = result;
              this.consumed = consumed;
              return this.emitNumericEntity(char, 3);
            }
          }
          this.result = result;
          this.consumed = consumed;
          return -1;
        }
        /**
         * Parses a decimal numeric entity.
         *
         * Equivalent to the `Decimal character reference state` in the HTML
         * spec. Digit parsing matches the decimal loop in `parseNumericEntity`.
         * The accumulated value is preserved for numeric validation callbacks.
         * @param input The string containing the entity (or a continuation of the entity).
         * @param offset The current offset.
         * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
         */
        stateNumericDecimal(input, offset) {
          const inputLength = input.length;
          let { result } = this;
          let { consumed } = this;
          while (offset < inputLength) {
            const digit = input.charCodeAt(offset) - CharCodes.ZERO;
            if (digit >>> 0 > 9) {
              this.result = result;
              this.consumed = consumed;
              return this.emitNumericEntity(digit + CharCodes.ZERO, 2);
            }
            result = result * 10 + digit;
            consumed += 1;
            offset += 1;
          }
          this.result = result;
          this.consumed = consumed;
          return -1;
        }
        /**
         * Validate and emit a numeric entity.
         *
         * Implements the logic from the `Hexademical character reference start
         * state` and `Numeric character reference end state` in the HTML spec.
         * @param lastCp The last code point of the entity. Used to see if the
         *               entity was terminated with a semicolon.
         * @param expectedLength The minimum number of characters that should be
         *                       consumed. Used to validate that at least one digit
         *                       was consumed.
         * @returns The number of characters that were consumed.
         */
        emitNumericEntity(lastCp, expectedLength) {
          if (this.consumed <= expectedLength) {
            this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
            return 0;
          }
          if (lastCp === CharCodes.SEMI) {
            this.consumed += 1;
          } else if (this.decodeMode === DecodingMode.Strict) {
            return 0;
          }
          this.emitCodePoint((this.decodeTree === xmlDecodeTree ? replaceCodePointXML : replaceCodePoint)(this.result), this.consumed);
          if (this.errors) {
            if (lastCp !== CharCodes.SEMI) {
              this.errors.missingSemicolonAfterCharacterReference();
            }
            this.errors.validateNumericCharacterReference(this.result);
          }
          return this.consumed;
        }
        /**
         * Flush locally-tracked walk state back to the fields, then emit the
         * recorded legacy match or reject (cold path — at most once per
         * entity). Called after failed navigation (leaf node, branch miss, or
         * compact-run mismatch). In attribute mode, reject if no legacy was
         * recorded at the current node, if we descended past it, or if the
         * pending input character is an invalid attribute terminator.
         * @param consumed Locally-tracked consumed count.
         * @param excess Locally-tracked excess count.
         * @param char Pending input character (may be the mismatching char).
         * @param valueLength Value length at the current trie node.
         */
        flushAndEmitLegacyOrReject(consumed, excess, char, valueLength) {
          this.consumed = consumed;
          this.excess = excess;
          return this.result === 0 || this.decodeMode === DecodingMode.Attribute && (valueLength === 0 || excess > 1 || isEntityInAttributeInvalidEnd(char)) ? 0 : this.emitNotTerminatedNamedEntity();
        }
        /**
         * Parses a named entity.
         *
         * Equivalent to the `Named character reference state` in the HTML spec.
         * @param input The string containing the entity (or a continuation of the entity).
         * @param offset The current offset.
         * @returns The number of characters that were consumed, or -1 if the entity is incomplete.
         */
        stateNamedEntity(input, offset) {
          const { decodeTree } = this;
          const inputLength = input.length;
          const isStrict = this.decodeMode === DecodingMode.Strict;
          let { treeIndex } = this;
          let { excess } = this;
          let { consumed } = this;
          let current = decodeTree[treeIndex];
          while (offset < inputLength) {
            while ((current & (BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13)) === 0 && (current & BinTrieFlags.JUMP_TABLE) !== 0) {
              const char2 = input.charCodeAt(offset);
              const jumpOffset = current & BinTrieFlags.JUMP_TABLE;
              const branchCount = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
              if (branchCount === 0) {
                if (char2 !== jumpOffset) {
                  return this.flushAndEmitLegacyOrReject(consumed, excess, char2, 0);
                }
                treeIndex += 1;
              } else {
                const slot = char2 - jumpOffset;
                if (slot >>> 0 >= branchCount) {
                  return this.flushAndEmitLegacyOrReject(consumed, excess, char2, 0);
                }
                const stored = decodeTree[treeIndex + 1 + slot];
                if (stored === 0) {
                  return this.flushAndEmitLegacyOrReject(consumed, excess, char2, 0);
                }
                treeIndex = treeIndex + branchCount + stored & 65535;
              }
              current = decodeTree[treeIndex];
              offset += 1;
              excess += 1;
              if (offset >= inputLength)
                break;
            }
            if (offset >= inputLength)
              break;
            if ((current & (BinTrieFlags.VALUE_LENGTH | BinTrieFlags.FLAG13)) === BinTrieFlags.FLAG13) {
              const runLength = (current & BinTrieFlags.BRANCH_LENGTH) >> 7;
              let { runConsumed } = this;
              if (runConsumed === 0) {
                const char2 = input.charCodeAt(offset);
                if (char2 !== (current & BinTrieFlags.JUMP_TABLE)) {
                  return this.flushAndEmitLegacyOrReject(consumed, excess, char2, 0);
                }
                offset += 1;
                excess += 1;
                runConsumed = 1;
              }
              while (runConsumed < runLength) {
                if (offset >= inputLength) {
                  this.treeIndex = treeIndex;
                  this.excess = excess;
                  this.consumed = consumed;
                  this.runConsumed = runConsumed;
                  return -1;
                }
                const charIndexInPacked = runConsumed - 1;
                const packedWord = decodeTree[treeIndex + 1 + (charIndexInPacked >> 1)];
                const expectedChar = packedWord >> ((charIndexInPacked & 1) << 3) & 255;
                const char2 = input.charCodeAt(offset);
                if (char2 !== expectedChar) {
                  this.runConsumed = 0;
                  return this.flushAndEmitLegacyOrReject(consumed, excess, char2, 0);
                }
                offset += 1;
                excess += 1;
                runConsumed += 1;
              }
              this.runConsumed = 0;
              treeIndex += 1 + (runLength >> 1);
              current = decodeTree[treeIndex];
              continue;
            }
            const valueLength = current >>> 14;
            const char = input.charCodeAt(offset);
            if (valueLength !== 0) {
              if (!isStrict && (current & BinTrieFlags.FLAG13) === 0) {
                this.result = treeIndex;
                consumed += excess - 1;
                excess = 1;
              }
              if (char === CharCodes.SEMI) {
                return this.emitNamedEntityData(treeIndex, valueLength, consumed + excess);
              }
              if (valueLength === 1) {
                return this.flushAndEmitLegacyOrReject(consumed, excess, char, valueLength);
              }
            }
            const next = determineBranch(decodeTree, current, treeIndex + (valueLength || 1), char);
            if (next < 0) {
              return this.flushAndEmitLegacyOrReject(consumed, excess, char, valueLength);
            }
            treeIndex = next;
            current = decodeTree[treeIndex];
            offset += 1;
            excess += 1;
          }
          if (!isStrict && current >>> 14 !== 0 && (current & BinTrieFlags.FLAG13) === 0) {
            this.result = treeIndex;
            consumed += excess - 1;
            excess = 1;
          }
          this.treeIndex = treeIndex;
          this.excess = excess;
          this.consumed = consumed;
          return -1;
        }
        /**
         * Emit a named entity that was not terminated with a semicolon.
         * @returns The number of characters consumed.
         */
        emitNotTerminatedNamedEntity() {
          const { result, decodeTree } = this;
          const valueLength = decodeTree[result] >>> 14;
          this.emitNamedEntityData(result, valueLength, this.consumed);
          this.errors?.missingSemicolonAfterCharacterReference();
          return this.consumed;
        }
        /**
         * Emit a named entity.
         * @param result The index of the entity in the decode tree.
         * @param valueLength Encoded value length (header plus any value words).
         * @param consumed The number of characters consumed.
         * @returns The number of characters consumed.
         */
        emitNamedEntityData(result, valueLength, consumed) {
          const { decodeTree } = this;
          this.emitCodePoint(valueLength === 1 ? decodeTree[result] & BinTrieFlags.VALUE_MASK : decodeTree[result + 1], consumed);
          if (valueLength === 3) {
            this.emitCodePoint(decodeTree[result + 2], consumed);
          }
          return consumed;
        }
        /**
         * Signal to the parser that the end of the input was reached.
         *
         * Remaining data will be emitted and relevant errors will be produced.
         * @returns The number of characters consumed.
         */
        end() {
          switch (this.state) {
            case EntityDecoderState.NamedEntity: {
              return this.result !== 0 && (this.decodeMode !== DecodingMode.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            }
            // Otherwise, emit a numeric entity if we have one.
            case EntityDecoderState.NumericDecimal: {
              return this.emitNumericEntity(0, 2);
            }
            case EntityDecoderState.NumericHex: {
              return this.emitNumericEntity(0, 3);
            }
            case EntityDecoderState.NumericStart: {
              this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed);
              return 0;
            }
            default: {
              return 0;
            }
          }
        }
      };
    }
  });

  // node_modules/htmlparser2/dist/Tokenizer.js
  function isWhitespace(c) {
    return c === CharCodes2.Space || c === CharCodes2.NewLine || c === CharCodes2.Tab || c === CharCodes2.FormFeed || c === CharCodes2.CarriageReturn;
  }
  function isEndOfTagSection(c) {
    return c === CharCodes2.Slash || c === CharCodes2.Gt || isWhitespace(c);
  }
  function isASCIIAlpha(c) {
    return c >= CharCodes2.LowerA && c <= CharCodes2.LowerZ || c >= CharCodes2.UpperA && c <= CharCodes2.UpperZ;
  }
  var CharCodes2, State, QuoteType, Sequences, specialStartSequences, Tokenizer;
  var init_Tokenizer = __esm({
    "node_modules/htmlparser2/dist/Tokenizer.js"() {
      init_esbuild_process_shim();
      init_decode();
      (function(CharCodes3) {
        CharCodes3[CharCodes3["Tab"] = 9] = "Tab";
        CharCodes3[CharCodes3["NewLine"] = 10] = "NewLine";
        CharCodes3[CharCodes3["FormFeed"] = 12] = "FormFeed";
        CharCodes3[CharCodes3["CarriageReturn"] = 13] = "CarriageReturn";
        CharCodes3[CharCodes3["Space"] = 32] = "Space";
        CharCodes3[CharCodes3["ExclamationMark"] = 33] = "ExclamationMark";
        CharCodes3[CharCodes3["Number"] = 35] = "Number";
        CharCodes3[CharCodes3["Amp"] = 38] = "Amp";
        CharCodes3[CharCodes3["SingleQuote"] = 39] = "SingleQuote";
        CharCodes3[CharCodes3["DoubleQuote"] = 34] = "DoubleQuote";
        CharCodes3[CharCodes3["Dash"] = 45] = "Dash";
        CharCodes3[CharCodes3["Slash"] = 47] = "Slash";
        CharCodes3[CharCodes3["Zero"] = 48] = "Zero";
        CharCodes3[CharCodes3["Nine"] = 57] = "Nine";
        CharCodes3[CharCodes3["Semi"] = 59] = "Semi";
        CharCodes3[CharCodes3["Lt"] = 60] = "Lt";
        CharCodes3[CharCodes3["Eq"] = 61] = "Eq";
        CharCodes3[CharCodes3["Gt"] = 62] = "Gt";
        CharCodes3[CharCodes3["Questionmark"] = 63] = "Questionmark";
        CharCodes3[CharCodes3["UpperA"] = 65] = "UpperA";
        CharCodes3[CharCodes3["LowerA"] = 97] = "LowerA";
        CharCodes3[CharCodes3["UpperF"] = 70] = "UpperF";
        CharCodes3[CharCodes3["LowerF"] = 102] = "LowerF";
        CharCodes3[CharCodes3["UpperZ"] = 90] = "UpperZ";
        CharCodes3[CharCodes3["LowerZ"] = 122] = "LowerZ";
        CharCodes3[CharCodes3["LowerX"] = 120] = "LowerX";
        CharCodes3[CharCodes3["OpeningSquareBracket"] = 91] = "OpeningSquareBracket";
      })(CharCodes2 || (CharCodes2 = {}));
      (function(State2) {
        State2[State2["Text"] = 1] = "Text";
        State2[State2["BeforeTagName"] = 2] = "BeforeTagName";
        State2[State2["InTagName"] = 3] = "InTagName";
        State2[State2["InSelfClosingTag"] = 4] = "InSelfClosingTag";
        State2[State2["BeforeClosingTagName"] = 5] = "BeforeClosingTagName";
        State2[State2["InClosingTagName"] = 6] = "InClosingTagName";
        State2[State2["AfterClosingTagName"] = 7] = "AfterClosingTagName";
        State2[State2["BeforeAttributeName"] = 8] = "BeforeAttributeName";
        State2[State2["InAttributeName"] = 9] = "InAttributeName";
        State2[State2["AfterAttributeName"] = 10] = "AfterAttributeName";
        State2[State2["BeforeAttributeValue"] = 11] = "BeforeAttributeValue";
        State2[State2["InAttributeValueDq"] = 12] = "InAttributeValueDq";
        State2[State2["InAttributeValueSq"] = 13] = "InAttributeValueSq";
        State2[State2["InAttributeValueNq"] = 14] = "InAttributeValueNq";
        State2[State2["BeforeDeclaration"] = 15] = "BeforeDeclaration";
        State2[State2["InDeclaration"] = 16] = "InDeclaration";
        State2[State2["InProcessingInstruction"] = 17] = "InProcessingInstruction";
        State2[State2["BeforeComment"] = 18] = "BeforeComment";
        State2[State2["CDATASequence"] = 19] = "CDATASequence";
        State2[State2["DeclarationSequence"] = 20] = "DeclarationSequence";
        State2[State2["InSpecialComment"] = 21] = "InSpecialComment";
        State2[State2["InCommentLike"] = 22] = "InCommentLike";
        State2[State2["SpecialStartSequence"] = 23] = "SpecialStartSequence";
        State2[State2["InSpecialTag"] = 24] = "InSpecialTag";
        State2[State2["InPlainText"] = 25] = "InPlainText";
        State2[State2["InEntity"] = 26] = "InEntity";
      })(State || (State = {}));
      (function(QuoteType2) {
        QuoteType2[QuoteType2["NoValue"] = 0] = "NoValue";
        QuoteType2[QuoteType2["Unquoted"] = 1] = "Unquoted";
        QuoteType2[QuoteType2["Single"] = 2] = "Single";
        QuoteType2[QuoteType2["Double"] = 3] = "Double";
      })(QuoteType || (QuoteType = {}));
      Sequences = {
        Empty: new Uint8Array(0),
        Cdata: new Uint8Array([67, 68, 65, 84, 65, 91]),
        // CDATA[
        CdataEnd: new Uint8Array([93, 93, 62]),
        // ]]>
        CommentEnd: new Uint8Array([45, 45, 33, 62]),
        // `--!>`
        Doctype: new Uint8Array([100, 111, 99, 116, 121, 112, 101]),
        // `doctype`
        IframeEnd: new Uint8Array([60, 47, 105, 102, 114, 97, 109, 101]),
        // `</iframe`
        NoembedEnd: new Uint8Array([
          60,
          47,
          110,
          111,
          101,
          109,
          98,
          101,
          100
        ]),
        // `</noembed`
        NoframesEnd: new Uint8Array([
          60,
          47,
          110,
          111,
          102,
          114,
          97,
          109,
          101,
          115
        ]),
        // `</noframes`
        Plaintext: new Uint8Array([
          60,
          47,
          112,
          108,
          97,
          105,
          110,
          116,
          101,
          120,
          116
        ]),
        // `</plaintext`
        ScriptEnd: new Uint8Array([60, 47, 115, 99, 114, 105, 112, 116]),
        // `<\/script`
        StyleEnd: new Uint8Array([60, 47, 115, 116, 121, 108, 101]),
        // `</style`
        TitleEnd: new Uint8Array([60, 47, 116, 105, 116, 108, 101]),
        // `</title`
        TextareaEnd: new Uint8Array([
          60,
          47,
          116,
          101,
          120,
          116,
          97,
          114,
          101,
          97
        ]),
        // `</textarea`
        XmpEnd: new Uint8Array([60, 47, 120, 109, 112])
        // `</xmp`
      };
      specialStartSequences = /* @__PURE__ */ new Map([
        [Sequences.IframeEnd[2], Sequences.IframeEnd],
        [Sequences.NoembedEnd[2], Sequences.NoembedEnd],
        [Sequences.Plaintext[2], Sequences.Plaintext],
        [Sequences.ScriptEnd[2], Sequences.ScriptEnd],
        [Sequences.TitleEnd[2], Sequences.TitleEnd],
        [Sequences.XmpEnd[2], Sequences.XmpEnd]
      ]);
      Tokenizer = class {
        constructor({ xmlMode = false, decodeEntities = true, recognizeSelfClosing = xmlMode }, cbs) {
          __publicField(this, "cbs");
          /** The current state the tokenizer is in. */
          __publicField(this, "state", State.Text);
          /** The read buffer. */
          __publicField(this, "buffer", "");
          /** The beginning of the section that is currently being read. */
          __publicField(this, "sectionStart", 0);
          /** The index within the buffer that we are currently looking at. */
          __publicField(this, "index", 0);
          /** The start of the last entity. */
          __publicField(this, "entityStart", 0);
          /** Some behavior, eg. when decoding entities, is done while we are in another state. This keeps track of the other state type. */
          __publicField(this, "baseState", State.Text);
          /** For special parsing behavior inside of script and style tags. */
          __publicField(this, "isSpecial", false);
          /** Indicates whether the tokenizer has been paused. */
          __publicField(this, "running", true);
          /** The offset of the current buffer. */
          __publicField(this, "offset", 0);
          __publicField(this, "xmlMode");
          __publicField(this, "decodeEntities");
          __publicField(this, "recognizeSelfClosing");
          __publicField(this, "entityDecoder");
          __publicField(this, "currentSequence", Sequences.Empty);
          __publicField(this, "sequenceIndex", 0);
          this.cbs = cbs;
          this.xmlMode = xmlMode;
          this.decodeEntities = decodeEntities;
          this.recognizeSelfClosing = recognizeSelfClosing;
          this.entityDecoder = new EntityDecoder(xmlMode ? xmlDecodeTree : htmlDecodeTree, (cp, consumed) => this.emitCodePoint(cp, consumed));
        }
        reset() {
          this.state = State.Text;
          this.buffer = "";
          this.sectionStart = 0;
          this.index = 0;
          this.baseState = State.Text;
          this.isSpecial = false;
          this.currentSequence = Sequences.Empty;
          this.sequenceIndex = 0;
          this.running = true;
          this.offset = 0;
        }
        write(chunk) {
          this.offset += this.buffer.length;
          this.buffer = chunk;
          this.parse();
        }
        end() {
          if (this.running)
            this.finish();
        }
        pause() {
          this.running = false;
        }
        resume() {
          this.running = true;
          if (this.index < this.buffer.length + this.offset) {
            this.parse();
          }
        }
        stateText(c) {
          if (c === CharCodes2.Lt || !this.decodeEntities && this.fastForwardTo(CharCodes2.Lt)) {
            if (this.index > this.sectionStart) {
              this.cbs.ontext(this.sectionStart, this.index);
            }
            this.state = State.BeforeTagName;
            this.sectionStart = this.index;
          } else if (this.decodeEntities && c === CharCodes2.Amp) {
            this.startEntity();
          }
        }
        enterTagBody() {
          if (this.currentSequence === Sequences.Plaintext) {
            this.currentSequence = Sequences.Empty;
            this.state = State.InPlainText;
          } else if (this.isSpecial) {
            this.state = State.InSpecialTag;
            this.sequenceIndex = 0;
          } else {
            this.state = State.Text;
          }
        }
        /**
         * Match the opening tag name against an HTML text-only tag sequence.
         *
         * Some tags share an initial prefix (`script`/`style`, `title`/`textarea`,
         * `noembed`/`noframes`), so we may switch to an alternate sequence at the
         * first distinguishing byte.  On a successful full match we fall back to
         * the normal tag-name state; a later `>` will enter raw-text, RCDATA, or
         * plaintext mode based on `currentSequence` / `isSpecial`.
         * @param c Current character code point.
         */
        stateSpecialStartSequence(c) {
          const lower = c | 32;
          if (this.sequenceIndex < this.currentSequence.length) {
            if (lower === this.currentSequence[this.sequenceIndex]) {
              this.sequenceIndex++;
              return;
            }
            if (this.sequenceIndex === 3) {
              if (this.currentSequence === Sequences.ScriptEnd && lower === Sequences.StyleEnd[3]) {
                this.currentSequence = Sequences.StyleEnd;
                this.sequenceIndex = 4;
                return;
              }
              if (this.currentSequence === Sequences.TitleEnd && lower === Sequences.TextareaEnd[3]) {
                this.currentSequence = Sequences.TextareaEnd;
                this.sequenceIndex = 4;
                return;
              }
            } else if (this.sequenceIndex === 4 && this.currentSequence === Sequences.NoembedEnd && lower === Sequences.NoframesEnd[4]) {
              this.currentSequence = Sequences.NoframesEnd;
              this.sequenceIndex = 5;
              return;
            }
          } else if (isEndOfTagSection(c)) {
            this.sequenceIndex = 0;
            this.state = State.InTagName;
            this.stateInTagName(c);
            return;
          }
          this.isSpecial = false;
          this.currentSequence = Sequences.Empty;
          this.sequenceIndex = 0;
          this.state = State.InTagName;
          this.stateInTagName(c);
        }
        stateCDATASequence(c) {
          if (c === Sequences.Cdata[this.sequenceIndex]) {
            if (++this.sequenceIndex === Sequences.Cdata.length) {
              this.state = State.InCommentLike;
              this.currentSequence = Sequences.CdataEnd;
              this.sequenceIndex = 0;
              this.sectionStart = this.index + 1;
            }
          } else {
            this.sequenceIndex = 0;
            if (this.xmlMode) {
              this.state = State.InDeclaration;
              this.stateInDeclaration(c);
            } else {
              this.state = State.InSpecialComment;
              this.stateInSpecialComment(c);
            }
          }
        }
        /**
         * When we wait for one specific character, we can speed things up
         * by skipping through the buffer until we find it.
         * @param c Current character code point.
         * @returns Whether the character was found.
         */
        fastForwardTo(c) {
          while (++this.index < this.buffer.length + this.offset) {
            if (this.buffer.charCodeAt(this.index - this.offset) === c) {
              return true;
            }
          }
          this.index = this.buffer.length + this.offset - 1;
          return false;
        }
        /**
         * Emit a comment token and return to the text state.
         * @param offset Number of characters in the end sequence that have already been matched.
         */
        emitComment(offset) {
          this.cbs.oncomment(this.sectionStart, this.index, offset);
          this.sequenceIndex = 0;
          this.sectionStart = this.index + 1;
          this.state = State.Text;
        }
        /**
         * Comments and CDATA end with `-->` and `]]>`.
         *
         * Their common qualities are:
         * - Their end sequences have a distinct character they start with.
         * - That character is then repeated, so we have to check multiple repeats.
         * - All characters but the start character of the sequence can be skipped.
         * @param c Current character code point.
         */
        stateInCommentLike(c) {
          if (!this.xmlMode && this.currentSequence === Sequences.CommentEnd && this.sequenceIndex <= 1 && /*
           * We're still at the very start of the comment: the only
           * characters consumed since `<!--` are the dashes that
           * advanced sequenceIndex (0 for `<!-->`, 1 for `<!--->`).
           */
          this.index === this.sectionStart + this.sequenceIndex && c === CharCodes2.Gt) {
            this.emitComment(this.sequenceIndex);
          } else if (this.currentSequence === Sequences.CommentEnd && this.sequenceIndex === 2 && c === CharCodes2.Gt) {
            this.emitComment(2);
          } else if (this.currentSequence === Sequences.CommentEnd && this.sequenceIndex === this.currentSequence.length - 1 && c !== CharCodes2.Gt) {
            this.sequenceIndex = Number(c === CharCodes2.Dash);
          } else if (c === this.currentSequence[this.sequenceIndex]) {
            if (++this.sequenceIndex === this.currentSequence.length) {
              if (this.currentSequence === Sequences.CdataEnd) {
                this.cbs.oncdata(this.sectionStart, this.index, 2);
              } else {
                this.cbs.oncomment(this.sectionStart, this.index, 3);
              }
              this.sequenceIndex = 0;
              this.sectionStart = this.index + 1;
              this.state = State.Text;
            }
          } else if (this.sequenceIndex === 0) {
            if (this.fastForwardTo(this.currentSequence[0])) {
              this.sequenceIndex = 1;
            }
          } else if (c !== this.currentSequence[this.sequenceIndex - 1]) {
            this.sequenceIndex = 0;
          }
        }
        /**
         * HTML only allows ASCII alpha characters (a-z and A-Z) at the beginning of a tag name.
         *
         * XML allows a lot more characters here (@see https://www.w3.org/TR/REC-xml/#NT-NameStartChar).
         * We allow anything that wouldn't end the tag.
         * @param c Current character code point.
         */
        isTagStartChar(c) {
          return this.xmlMode ? !isEndOfTagSection(c) : isASCIIAlpha(c);
        }
        /**
         * Scan raw-text / RCDATA content for the matching end tag.
         *
         * For RCDATA tags (`<title>`, `<textarea>`) entities are decoded inline.
         * For raw-text tags (`<script>`, `<style>`, etc.) we fast-forward to `<`.
         * @param c Current character code point.
         */
        stateInSpecialTag(c) {
          if (this.sequenceIndex === this.currentSequence.length) {
            if (isEndOfTagSection(c)) {
              const endOfText = this.index - this.currentSequence.length;
              if (this.sectionStart < endOfText) {
                const actualIndex = this.index;
                this.index = endOfText;
                this.cbs.ontext(this.sectionStart, endOfText);
                this.index = actualIndex;
              }
              this.isSpecial = false;
              this.sectionStart = endOfText + 2;
              this.stateInClosingTagName(c);
              return;
            }
            this.sequenceIndex = 0;
          }
          if ((c | 32) === this.currentSequence[this.sequenceIndex]) {
            this.sequenceIndex += 1;
          } else if (this.sequenceIndex === 0) {
            if (this.currentSequence === Sequences.TitleEnd || this.currentSequence === Sequences.TextareaEnd) {
              if (this.decodeEntities && c === CharCodes2.Amp) {
                this.startEntity();
              }
            } else if (this.fastForwardTo(CharCodes2.Lt)) {
              this.sequenceIndex = 1;
            }
          } else {
            this.sequenceIndex = Number(c === CharCodes2.Lt);
          }
        }
        stateBeforeTagName(c) {
          if (c === CharCodes2.ExclamationMark) {
            this.state = State.BeforeDeclaration;
            this.sectionStart = this.index + 1;
          } else if (c === CharCodes2.Questionmark) {
            if (this.xmlMode) {
              this.state = State.InProcessingInstruction;
              this.sequenceIndex = 0;
              this.sectionStart = this.index + 1;
            } else {
              this.state = State.InSpecialComment;
              this.sectionStart = this.index;
            }
          } else if (this.isTagStartChar(c)) {
            this.sectionStart = this.index;
            const special = this.xmlMode || this.cbs.isInForeignContext?.() ? void 0 : specialStartSequences.get(c | 32);
            if (special === void 0) {
              this.state = State.InTagName;
            } else {
              this.isSpecial = true;
              this.currentSequence = special;
              this.sequenceIndex = 3;
              this.state = State.SpecialStartSequence;
            }
          } else if (c === CharCodes2.Slash) {
            this.state = State.BeforeClosingTagName;
          } else {
            this.state = State.Text;
            this.stateText(c);
          }
        }
        stateInTagName(c) {
          if (isEndOfTagSection(c)) {
            this.cbs.onopentagname(this.sectionStart, this.index);
            this.sectionStart = -1;
            this.state = State.BeforeAttributeName;
            this.stateBeforeAttributeName(c);
          }
        }
        stateBeforeClosingTagName(c) {
          if (isWhitespace(c)) {
            if (this.xmlMode) {
            } else {
              this.state = State.InSpecialComment;
              this.sectionStart = this.index;
            }
          } else if (c === CharCodes2.Gt) {
            this.state = State.Text;
            if (!this.xmlMode) {
              this.sectionStart = this.index + 1;
            }
          } else {
            this.state = this.isTagStartChar(c) ? State.InClosingTagName : State.InSpecialComment;
            this.sectionStart = this.index;
          }
        }
        stateInClosingTagName(c) {
          if (isEndOfTagSection(c)) {
            this.cbs.onclosetag(this.sectionStart, this.index);
            this.sectionStart = -1;
            this.state = State.AfterClosingTagName;
            this.stateAfterClosingTagName(c);
          }
        }
        stateAfterClosingTagName(c) {
          if (c === CharCodes2.Gt || this.fastForwardTo(CharCodes2.Gt)) {
            this.state = State.Text;
            this.sectionStart = this.index + 1;
          }
        }
        stateBeforeAttributeName(c) {
          if (c === CharCodes2.Gt) {
            this.cbs.onopentagend(this.index);
            this.enterTagBody();
            this.sectionStart = this.index + 1;
          } else if (c === CharCodes2.Slash) {
            this.state = State.InSelfClosingTag;
          } else if (!isWhitespace(c)) {
            this.state = State.InAttributeName;
            this.sectionStart = this.index;
          }
        }
        /**
         * Handle `/` before `>` in an opening tag.
         *
         * In HTML mode, text-only tags ignore the self-closing flag and still enter
         * their raw-text/RCDATA/plaintext state unless self-closing tags are being
         * recognized. In XML mode, or for ordinary tags, the tokenizer returns to
         * regular text parsing after emitting the self-closing callback.
         * @param c Current character code point.
         */
        stateInSelfClosingTag(c) {
          if (c === CharCodes2.Gt) {
            this.cbs.onselfclosingtag(this.index);
            this.sectionStart = this.index + 1;
            if (!this.recognizeSelfClosing) {
              this.enterTagBody();
              return;
            }
            this.state = State.Text;
            this.isSpecial = false;
            this.currentSequence = Sequences.Empty;
          } else if (!isWhitespace(c)) {
            this.state = State.BeforeAttributeName;
            this.stateBeforeAttributeName(c);
          }
        }
        stateInAttributeName(c) {
          if (c === CharCodes2.Eq || isEndOfTagSection(c)) {
            this.cbs.onattribname(this.sectionStart, this.index);
            this.sectionStart = this.index;
            this.state = State.AfterAttributeName;
            this.stateAfterAttributeName(c);
          }
        }
        stateAfterAttributeName(c) {
          if (c === CharCodes2.Eq) {
            this.state = State.BeforeAttributeValue;
          } else if (c === CharCodes2.Slash || c === CharCodes2.Gt) {
            this.cbs.onattribend(QuoteType.NoValue, this.sectionStart);
            this.sectionStart = -1;
            this.state = State.BeforeAttributeName;
            this.stateBeforeAttributeName(c);
          } else if (!isWhitespace(c)) {
            this.cbs.onattribend(QuoteType.NoValue, this.sectionStart);
            this.state = State.InAttributeName;
            this.sectionStart = this.index;
          }
        }
        stateBeforeAttributeValue(c) {
          if (c === CharCodes2.DoubleQuote) {
            this.state = State.InAttributeValueDq;
            this.sectionStart = this.index + 1;
          } else if (c === CharCodes2.SingleQuote) {
            this.state = State.InAttributeValueSq;
            this.sectionStart = this.index + 1;
          } else if (!isWhitespace(c)) {
            this.sectionStart = this.index;
            this.state = State.InAttributeValueNq;
            this.stateInAttributeValueNoQuotes(c);
          }
        }
        handleInAttributeValue(c, quote) {
          if (c === quote || !this.decodeEntities && this.fastForwardTo(quote)) {
            this.cbs.onattribdata(this.sectionStart, this.index);
            this.sectionStart = -1;
            this.cbs.onattribend(quote === CharCodes2.DoubleQuote ? QuoteType.Double : QuoteType.Single, this.index + 1);
            this.state = State.BeforeAttributeName;
          } else if (this.decodeEntities && c === CharCodes2.Amp) {
            this.startEntity();
          }
        }
        stateInAttributeValueDoubleQuotes(c) {
          this.handleInAttributeValue(c, CharCodes2.DoubleQuote);
        }
        stateInAttributeValueSingleQuotes(c) {
          this.handleInAttributeValue(c, CharCodes2.SingleQuote);
        }
        stateInAttributeValueNoQuotes(c) {
          if (isWhitespace(c) || c === CharCodes2.Gt) {
            this.cbs.onattribdata(this.sectionStart, this.index);
            this.sectionStart = -1;
            this.cbs.onattribend(QuoteType.Unquoted, this.index);
            this.state = State.BeforeAttributeName;
            this.stateBeforeAttributeName(c);
          } else if (this.decodeEntities && c === CharCodes2.Amp) {
            this.startEntity();
          }
        }
        /**
         * Distinguish between CDATA, declarations, HTML comments, and HTML bogus
         * comments after `<!`.
         *
         * In HTML mode, only real comments and doctypes stay on declaration paths;
         * everything else becomes a bogus comment terminated by the next `>`.
         * @param c Current character code point.
         */
        stateBeforeDeclaration(c) {
          if (c === CharCodes2.OpeningSquareBracket) {
            this.state = State.CDATASequence;
            this.sequenceIndex = 0;
          } else if (this.xmlMode) {
            this.state = c === CharCodes2.Dash ? State.BeforeComment : State.InDeclaration;
          } else if ((c | 32) === Sequences.Doctype[0]) {
            this.state = State.DeclarationSequence;
            this.currentSequence = Sequences.Doctype;
            this.sequenceIndex = 1;
          } else if (c === CharCodes2.Gt) {
            this.cbs.oncomment(this.sectionStart, this.index, 0);
            this.state = State.Text;
            this.sectionStart = this.index + 1;
          } else if (c === CharCodes2.Dash) {
            this.state = State.BeforeComment;
          } else {
            this.state = State.InSpecialComment;
          }
        }
        /**
         * Continue matching `doctype` after `<!d`.
         *
         * A full `doctype` match stays on the declaration path; any other name falls
         * back to an HTML bogus comment, which matches browser behavior for
         * non-doctype `<!...>` constructs.
         * @param c Current character code point.
         */
        stateDeclarationSequence(c) {
          if (this.sequenceIndex === this.currentSequence.length) {
            this.state = State.InDeclaration;
            this.stateInDeclaration(c);
          } else if ((c | 32) === this.currentSequence[this.sequenceIndex]) {
            this.sequenceIndex += 1;
          } else if (c === CharCodes2.Gt) {
            this.cbs.oncomment(this.sectionStart, this.index, 0);
            this.state = State.Text;
            this.sectionStart = this.index + 1;
          } else {
            this.state = State.InSpecialComment;
          }
        }
        stateInDeclaration(c) {
          if (c === CharCodes2.Gt || this.fastForwardTo(CharCodes2.Gt)) {
            this.cbs.ondeclaration(this.sectionStart, this.index);
            this.state = State.Text;
            this.sectionStart = this.index + 1;
          }
        }
        /**
         * XML processing instructions (`<?...?>`).
         *
         * In HTML mode `<?` is routed to `InSpecialComment` instead, so this
         * state is only reachable in XML mode.
         * @param c Current character code point.
         */
        stateInProcessingInstruction(c) {
          if (c === CharCodes2.Questionmark) {
            this.sequenceIndex = 1;
          } else if (c === CharCodes2.Gt && this.sequenceIndex === 1) {
            this.cbs.onprocessinginstruction(this.sectionStart, this.index - 1);
            this.sequenceIndex = 0;
            this.state = State.Text;
            this.sectionStart = this.index + 1;
          } else {
            this.sequenceIndex = Number(this.fastForwardTo(CharCodes2.Questionmark));
          }
        }
        stateBeforeComment(c) {
          if (c === CharCodes2.Dash) {
            this.state = State.InCommentLike;
            this.currentSequence = Sequences.CommentEnd;
            this.sequenceIndex = 0;
            this.sectionStart = this.index + 1;
          } else if (this.xmlMode) {
            this.state = State.InDeclaration;
          } else if (c === CharCodes2.Gt) {
            this.cbs.oncomment(this.sectionStart, this.index, 0);
            this.state = State.Text;
            this.sectionStart = this.index + 1;
          } else {
            this.state = State.InSpecialComment;
          }
        }
        stateInSpecialComment(c) {
          if (c === CharCodes2.Gt || this.fastForwardTo(CharCodes2.Gt)) {
            this.cbs.oncomment(this.sectionStart, this.index, 0);
            this.state = State.Text;
            this.sectionStart = this.index + 1;
          }
        }
        startEntity() {
          this.baseState = this.state;
          this.state = State.InEntity;
          this.entityStart = this.index;
          this.entityDecoder.startEntity(this.xmlMode ? DecodingMode.Strict : this.baseState === State.Text || this.baseState === State.InSpecialTag ? DecodingMode.Legacy : DecodingMode.Attribute);
        }
        stateInEntity() {
          const indexInBuffer = this.index - this.offset;
          const length = this.entityDecoder.write(this.buffer, indexInBuffer);
          if (length >= 0) {
            this.state = this.baseState;
            if (length === 0) {
              this.index -= 1;
            }
          } else {
            if (indexInBuffer < this.buffer.length && this.buffer.charCodeAt(indexInBuffer) === CharCodes2.Amp) {
              this.state = this.baseState;
              this.index -= 1;
              return;
            }
            this.index = this.offset + this.buffer.length - 1;
          }
        }
        /**
         * Remove data that has already been consumed from the buffer.
         */
        cleanup() {
          if (this.running && this.sectionStart !== this.index) {
            if (this.state === State.Text || this.state === State.InPlainText || this.state === State.InSpecialTag && this.sequenceIndex === 0) {
              this.cbs.ontext(this.sectionStart, this.index);
              this.sectionStart = this.index;
            } else if (this.state === State.InAttributeValueDq || this.state === State.InAttributeValueSq || this.state === State.InAttributeValueNq) {
              this.cbs.onattribdata(this.sectionStart, this.index);
              this.sectionStart = this.index;
            }
          }
        }
        shouldContinue() {
          return this.index < this.buffer.length + this.offset && this.running;
        }
        /**
         * Iterates through the buffer, calling the function corresponding to the current state.
         *
         * States that are more likely to be hit are higher up, as a performance improvement.
         */
        parse() {
          while (this.shouldContinue()) {
            const c = this.buffer.charCodeAt(this.index - this.offset);
            switch (this.state) {
              case State.Text: {
                this.stateText(c);
                break;
              }
              case State.InPlainText: {
                this.index = this.buffer.length + this.offset - 1;
                break;
              }
              case State.SpecialStartSequence: {
                this.stateSpecialStartSequence(c);
                break;
              }
              case State.InSpecialTag: {
                this.stateInSpecialTag(c);
                break;
              }
              case State.CDATASequence: {
                this.stateCDATASequence(c);
                break;
              }
              case State.DeclarationSequence: {
                this.stateDeclarationSequence(c);
                break;
              }
              case State.InAttributeValueDq: {
                this.stateInAttributeValueDoubleQuotes(c);
                break;
              }
              case State.InAttributeName: {
                this.stateInAttributeName(c);
                break;
              }
              case State.InCommentLike: {
                this.stateInCommentLike(c);
                break;
              }
              case State.InSpecialComment: {
                this.stateInSpecialComment(c);
                break;
              }
              case State.BeforeAttributeName: {
                this.stateBeforeAttributeName(c);
                break;
              }
              case State.InTagName: {
                this.stateInTagName(c);
                break;
              }
              case State.InClosingTagName: {
                this.stateInClosingTagName(c);
                break;
              }
              case State.BeforeTagName: {
                this.stateBeforeTagName(c);
                break;
              }
              case State.AfterAttributeName: {
                this.stateAfterAttributeName(c);
                break;
              }
              case State.InAttributeValueSq: {
                this.stateInAttributeValueSingleQuotes(c);
                break;
              }
              case State.BeforeAttributeValue: {
                this.stateBeforeAttributeValue(c);
                break;
              }
              case State.BeforeClosingTagName: {
                this.stateBeforeClosingTagName(c);
                break;
              }
              case State.AfterClosingTagName: {
                this.stateAfterClosingTagName(c);
                break;
              }
              case State.InAttributeValueNq: {
                this.stateInAttributeValueNoQuotes(c);
                break;
              }
              case State.InSelfClosingTag: {
                this.stateInSelfClosingTag(c);
                break;
              }
              case State.InDeclaration: {
                this.stateInDeclaration(c);
                break;
              }
              case State.BeforeDeclaration: {
                this.stateBeforeDeclaration(c);
                break;
              }
              case State.BeforeComment: {
                this.stateBeforeComment(c);
                break;
              }
              case State.InProcessingInstruction: {
                this.stateInProcessingInstruction(c);
                break;
              }
              case State.InEntity: {
                this.stateInEntity();
                break;
              }
            }
            this.index++;
          }
          this.cleanup();
        }
        finish() {
          if (this.state === State.InEntity) {
            this.entityDecoder.end();
            this.state = this.baseState;
          }
          this.handleTrailingData();
          this.cbs.onend();
        }
        handleTrailingCommentLikeData(endIndex) {
          if (this.state !== State.InCommentLike) {
            return false;
          }
          if (this.currentSequence === Sequences.CdataEnd) {
            if (this.xmlMode) {
              if (this.sectionStart < endIndex) {
                this.cbs.oncdata(this.sectionStart, endIndex, 0);
              }
            } else {
              const cdataStart = this.sectionStart - Sequences.Cdata.length - 1;
              this.cbs.oncomment(cdataStart, endIndex, 0);
            }
          } else {
            const offset = this.xmlMode ? 0 : Math.min(this.sequenceIndex, Sequences.CommentEnd.length - 1);
            this.cbs.oncomment(this.sectionStart, endIndex, offset);
          }
          return true;
        }
        handleTrailingMarkupDeclaration(endIndex) {
          if (this.xmlMode) {
            switch (this.state) {
              case State.InSpecialComment:
              case State.BeforeComment:
              case State.CDATASequence:
              case State.DeclarationSequence:
              case State.InDeclaration: {
                this.cbs.ontext(this.sectionStart, endIndex);
                return true;
              }
              default: {
                return false;
              }
            }
          }
          switch (this.state) {
            case State.BeforeDeclaration:
            case State.InSpecialComment:
            case State.BeforeComment:
            case State.CDATASequence: {
              this.cbs.oncomment(this.sectionStart, endIndex, 0);
              return true;
            }
            case State.DeclarationSequence: {
              if (this.sequenceIndex !== Sequences.Doctype.length) {
                this.cbs.oncomment(this.sectionStart, endIndex, 0);
              }
              return true;
            }
            case State.InDeclaration: {
              return true;
            }
            default: {
              return false;
            }
          }
        }
        /** Handle any trailing data. */
        handleTrailingData() {
          const endIndex = this.buffer.length + this.offset;
          if (this.handleTrailingCommentLikeData(endIndex) || this.handleTrailingMarkupDeclaration(endIndex)) {
            return;
          }
          if (this.sectionStart >= endIndex) {
            return;
          }
          switch (this.state) {
            case State.InTagName:
            case State.BeforeAttributeName:
            case State.BeforeAttributeValue:
            case State.AfterAttributeName:
            case State.InAttributeName:
            case State.InAttributeValueSq:
            case State.InAttributeValueDq:
            case State.InAttributeValueNq:
            case State.InClosingTagName: {
              break;
            }
            default: {
              this.cbs.ontext(this.sectionStart, endIndex);
            }
          }
        }
        emitCodePoint(cp, consumed) {
          if (this.baseState !== State.Text && this.baseState !== State.InSpecialTag) {
            if (this.sectionStart < this.entityStart) {
              this.cbs.onattribdata(this.sectionStart, this.entityStart);
            }
            this.sectionStart = this.entityStart + consumed;
            this.index = this.sectionStart - 1;
            this.cbs.onattribentity(cp);
          } else {
            if (this.sectionStart < this.entityStart) {
              this.cbs.ontext(this.sectionStart, this.entityStart);
            }
            this.sectionStart = this.entityStart + consumed;
            this.index = this.sectionStart - 1;
            this.cbs.ontextentity(cp, this.sectionStart);
          }
        }
      };
    }
  });

  // node_modules/htmlparser2/dist/Parser.js
  var fromCodePoint, formTags, pTag, headingTags, tableSectionTags, ddtTags, rtpTags, openImpliesClose, DOCUMENT_TYPE, voidElements, foreignContextElements, htmlIntegrationElements, svgTagNameAdjustments, ForeignContext, reNameEnd, Parser;
  var init_Parser = __esm({
    "node_modules/htmlparser2/dist/Parser.js"() {
      init_esbuild_process_shim();
      init_Tokenizer();
      ({ fromCodePoint } = String);
      formTags = /* @__PURE__ */ new Set([
        "input",
        "option",
        "optgroup",
        "select",
        "button",
        "datalist",
        "textarea"
      ]);
      pTag = /* @__PURE__ */ new Set(["p"]);
      headingTags = /* @__PURE__ */ new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p"]);
      tableSectionTags = /* @__PURE__ */ new Set(["thead", "tbody"]);
      ddtTags = /* @__PURE__ */ new Set(["dd", "dt"]);
      rtpTags = /* @__PURE__ */ new Set(["rt", "rp"]);
      openImpliesClose = /* @__PURE__ */ new Map([
        ["tr", /* @__PURE__ */ new Set(["tr", "th", "td"])],
        ["th", /* @__PURE__ */ new Set(["th"])],
        ["td", /* @__PURE__ */ new Set(["thead", "th", "td"])],
        ["body", /* @__PURE__ */ new Set(["head", "link", "script"])],
        ["a", /* @__PURE__ */ new Set(["a"])],
        ["li", /* @__PURE__ */ new Set(["li"])],
        ["p", pTag],
        ["h1", headingTags],
        ["h2", headingTags],
        ["h3", headingTags],
        ["h4", headingTags],
        ["h5", headingTags],
        ["h6", headingTags],
        ["select", formTags],
        ["input", formTags],
        ["output", formTags],
        ["button", formTags],
        ["datalist", formTags],
        ["textarea", formTags],
        ["option", /* @__PURE__ */ new Set(["option"])],
        ["optgroup", /* @__PURE__ */ new Set(["optgroup", "option"])],
        ["dd", ddtTags],
        ["dt", ddtTags],
        ["address", pTag],
        ["article", pTag],
        ["aside", pTag],
        ["blockquote", pTag],
        ["details", pTag],
        ["div", pTag],
        ["dl", pTag],
        ["fieldset", pTag],
        ["figcaption", pTag],
        ["figure", pTag],
        ["footer", pTag],
        ["form", pTag],
        ["header", pTag],
        ["hr", pTag],
        ["main", pTag],
        ["nav", pTag],
        ["ol", pTag],
        ["pre", pTag],
        ["section", pTag],
        ["table", pTag],
        ["ul", pTag],
        ["rt", rtpTags],
        ["rp", rtpTags],
        ["tbody", tableSectionTags],
        ["tfoot", tableSectionTags]
      ]);
      DOCUMENT_TYPE = "doctype";
      voidElements = /* @__PURE__ */ new Set([
        "area",
        "base",
        "basefont",
        "br",
        "col",
        "command",
        "embed",
        "frame",
        "hr",
        "img",
        "input",
        "isindex",
        "keygen",
        "link",
        "meta",
        "param",
        "source",
        "track",
        "wbr"
      ]);
      foreignContextElements = /* @__PURE__ */ new Set(["math", "svg"]);
      htmlIntegrationElements = /* @__PURE__ */ new Set([
        "mi",
        "mo",
        "mn",
        "ms",
        "mtext",
        "annotation-xml",
        "foreignObject",
        "desc",
        "title"
      ]);
      svgTagNameAdjustments = /* @__PURE__ */ new Map([
        ["altglyph", "altGlyph"],
        ["altglyphdef", "altGlyphDef"],
        ["altglyphitem", "altGlyphItem"],
        ["animatecolor", "animateColor"],
        ["animatemotion", "animateMotion"],
        ["animatetransform", "animateTransform"],
        ["clippath", "clipPath"],
        ["feblend", "feBlend"],
        ["fecolormatrix", "feColorMatrix"],
        ["fecomponenttransfer", "feComponentTransfer"],
        ["fecomposite", "feComposite"],
        ["feconvolvematrix", "feConvolveMatrix"],
        ["fediffuselighting", "feDiffuseLighting"],
        ["fedisplacementmap", "feDisplacementMap"],
        ["fedistantlight", "feDistantLight"],
        ["fedropshadow", "feDropShadow"],
        ["feflood", "feFlood"],
        ["fefunca", "feFuncA"],
        ["fefuncb", "feFuncB"],
        ["fefuncg", "feFuncG"],
        ["fefuncr", "feFuncR"],
        ["fegaussianblur", "feGaussianBlur"],
        ["feimage", "feImage"],
        ["femerge", "feMerge"],
        ["femergenode", "feMergeNode"],
        ["femorphology", "feMorphology"],
        ["feoffset", "feOffset"],
        ["fepointlight", "fePointLight"],
        ["fespecularlighting", "feSpecularLighting"],
        ["fespotlight", "feSpotLight"],
        ["fetile", "feTile"],
        ["feturbulence", "feTurbulence"],
        ["foreignobject", "foreignObject"],
        ["glyphref", "glyphRef"],
        ["lineargradient", "linearGradient"],
        ["radialgradient", "radialGradient"],
        ["textpath", "textPath"]
      ]);
      (function(ForeignContext2) {
        ForeignContext2[ForeignContext2["None"] = 0] = "None";
        ForeignContext2[ForeignContext2["Svg"] = 1] = "Svg";
        ForeignContext2[ForeignContext2["MathML"] = 2] = "MathML";
      })(ForeignContext || (ForeignContext = {}));
      reNameEnd = /\s|\//;
      Parser = class {
        constructor(cbs, options = {}) {
          __publicField(this, "options");
          /** The start index of the last event. */
          __publicField(this, "startIndex", 0);
          /** The end index of the last event. */
          __publicField(this, "endIndex", 0);
          /**
           * Store the start index of the current open tag,
           * so we can update the start index for attributes.
           */
          __publicField(this, "openTagStart", 0);
          __publicField(this, "tagname", "");
          __publicField(this, "attribname", "");
          __publicField(this, "attribvalue", "");
          __publicField(this, "attribs", null);
          __publicField(this, "stack", []);
          __publicField(this, "foreignContext");
          __publicField(this, "cbs");
          __publicField(this, "lowerCaseTagNames");
          __publicField(this, "lowerCaseAttributeNames");
          __publicField(this, "recognizeSelfClosing");
          /** We are parsing HTML. Inverse of the `xmlMode` option. */
          __publicField(this, "htmlMode");
          __publicField(this, "tokenizer");
          __publicField(this, "buffers", []);
          __publicField(this, "bufferOffset", 0);
          /** The index of the last written buffer. Used when resuming after a `pause()`. */
          __publicField(this, "writeIndex", 0);
          /** Indicates whether the parser has finished running / `.end` has been called. */
          __publicField(this, "ended", false);
          this.options = options;
          this.cbs = cbs ?? {};
          this.htmlMode = !this.options.xmlMode;
          this.lowerCaseTagNames = options.lowerCaseTags ?? this.htmlMode;
          this.lowerCaseAttributeNames = options.lowerCaseAttributeNames ?? this.htmlMode;
          this.recognizeSelfClosing = options.recognizeSelfClosing ?? !this.htmlMode;
          this.tokenizer = new (options.Tokenizer ?? Tokenizer)(this.options, this);
          this.foreignContext = [ForeignContext.None];
          this.cbs.onparserinit?.(this);
        }
        // Tokenizer event handlers
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        ontext(start, endIndex) {
          const data = this.getSlice(start, endIndex);
          this.endIndex = endIndex - 1;
          this.cbs.ontext?.(data);
          this.startIndex = endIndex;
        }
        /**
         * @param cp Current Unicode code point.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        ontextentity(cp, endIndex) {
          this.endIndex = endIndex - 1;
          this.cbs.ontext?.(fromCodePoint(cp));
          this.startIndex = endIndex;
        }
        /** @internal */
        isInForeignContext() {
          return this.foreignContext[0] !== ForeignContext.None;
        }
        /**
         * Checks if the current tag is a void element. Override this if you want
         * to specify your own additional void elements.
         * @param name Name of the pseudo selector.
         */
        isVoidElement(name) {
          return this.htmlMode && voidElements.has(name);
        }
        /**
         * Read a tag name from the buffer.
         *
         * When `lowerCaseTagNames` is enabled (the default in HTML mode), the name
         * is lowercased and may be adjusted for SVG casing or the `image` → `img`
         * alias.
         * @param start Start index of the tag name in the buffer.
         * @param endIndex End index of the tag name in the buffer.
         */
        readTagName(start, endIndex) {
          const name = this.lowerCaseTagNames ? this.getSlice(start, endIndex).toLowerCase() : this.getSlice(start, endIndex);
          if (!(this.lowerCaseTagNames && this.htmlMode)) {
            return name;
          }
          if (this.foreignContext[0] === ForeignContext.Svg) {
            return svgTagNameAdjustments.get(name) ?? name;
          }
          if (this.foreignContext.length > 1) {
            const adjusted = svgTagNameAdjustments.get(name);
            if (adjusted !== void 0 && this.stack.includes(adjusted)) {
              return adjusted;
            }
          }
          if (!this.isInForeignContext()) {
            return name === "image" ? "img" : name;
          }
          return name;
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onopentagname(start, endIndex) {
          this.endIndex = endIndex;
          this.emitOpenTag(this.readTagName(start, endIndex));
        }
        emitOpenTag(name) {
          this.openTagStart = this.startIndex;
          this.tagname = name;
          if (this.htmlMode && name === "form" && this.stack.includes("form")) {
            this.tagname = "";
            return;
          }
          const impliesClose = this.htmlMode && openImpliesClose.get(name);
          if (impliesClose) {
            while (this.stack.length > 0 && impliesClose.has(this.stack[0])) {
              this.popElement(true);
            }
          }
          if (!this.isVoidElement(name)) {
            this.stack.unshift(name);
            if (this.htmlMode) {
              if (name === "svg") {
                this.foreignContext.unshift(ForeignContext.Svg);
              } else if (name === "math") {
                this.foreignContext.unshift(ForeignContext.MathML);
              } else if (htmlIntegrationElements.has(name)) {
                this.foreignContext.unshift(ForeignContext.None);
              }
            }
          }
          this.cbs.onopentagname?.(name);
          if (this.cbs.onopentag)
            this.attribs = {};
        }
        endOpenTag(isImplied) {
          this.startIndex = this.openTagStart;
          if (this.attribs) {
            this.cbs.onopentag?.(this.tagname, this.attribs, isImplied);
            this.attribs = null;
          }
          if (this.cbs.onclosetag && this.isVoidElement(this.tagname)) {
            this.cbs.onclosetag(this.tagname, true);
          }
          this.tagname = "";
        }
        /**
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onopentagend(endIndex) {
          this.endIndex = endIndex;
          this.endOpenTag(false);
          this.startIndex = endIndex + 1;
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onclosetag(start, endIndex) {
          this.endIndex = endIndex;
          const name = this.readTagName(start, endIndex);
          if (!this.isVoidElement(name)) {
            const pos = this.stack.indexOf(name);
            if (pos !== -1) {
              for (let index = 0; index < pos; index++) {
                this.popElement(true);
              }
              this.popElement(false);
            } else if (this.htmlMode && name === "p") {
              this.emitOpenTag("p");
              this.closeCurrentTag(true);
            }
          } else if (this.htmlMode && name === "br") {
            this.cbs.onopentagname?.("br");
            this.cbs.onopentag?.("br", {}, true);
            this.cbs.onclosetag?.("br", false);
          }
          this.startIndex = endIndex + 1;
        }
        /**
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onselfclosingtag(endIndex) {
          this.endIndex = endIndex;
          if (this.recognizeSelfClosing || this.isInForeignContext()) {
            this.closeCurrentTag(false);
            this.startIndex = endIndex + 1;
          } else {
            this.onopentagend(endIndex);
          }
        }
        /**
         * Pop the top element off the stack, emit a close event, and maintain
         * the foreign context stack.
         * @param implied Whether this close is implied (not from an explicit end tag).
         */
        popElement(implied) {
          const element = this.stack.shift();
          if (this.htmlMode && (foreignContextElements.has(element) || htmlIntegrationElements.has(element))) {
            this.foreignContext.shift();
          }
          this.cbs.onclosetag?.(element, implied);
        }
        closeCurrentTag(isOpenImplied) {
          const name = this.tagname;
          this.endOpenTag(isOpenImplied);
          if (this.stack[0] === name) {
            this.popElement(!isOpenImplied);
          }
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onattribname(start, endIndex) {
          this.startIndex = start;
          const name = this.getSlice(start, endIndex);
          this.attribname = this.lowerCaseAttributeNames ? name.toLowerCase() : name;
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onattribdata(start, endIndex) {
          this.attribvalue += this.getSlice(start, endIndex);
        }
        /**
         * @param cp Current Unicode code point.
         * @internal
         */
        onattribentity(cp) {
          this.attribvalue += fromCodePoint(cp);
        }
        /**
         * @param quote Quote type used for the current attribute.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onattribend(quote, endIndex) {
          this.endIndex = endIndex;
          this.cbs.onattribute?.(this.attribname, this.attribvalue, quote === QuoteType.Double ? '"' : quote === QuoteType.Single ? "'" : quote === QuoteType.NoValue ? void 0 : null);
          if (this.attribs && !Object.hasOwn(this.attribs, this.attribname)) {
            this.attribs[this.attribname] = this.attribvalue;
          }
          this.attribvalue = "";
        }
        getInstructionName(value) {
          const index = value.search(reNameEnd);
          let name = index < 0 ? value : value.substr(0, index);
          if (this.lowerCaseTagNames) {
            name = name.toLowerCase();
          }
          return name;
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        ondeclaration(start, endIndex) {
          this.endIndex = endIndex;
          const value = this.getSlice(start, endIndex);
          if (this.cbs.onprocessinginstruction) {
            const name = this.htmlMode ? this.lowerCaseTagNames ? DOCUMENT_TYPE : value.slice(0, DOCUMENT_TYPE.length) : this.getInstructionName(value);
            this.cbs.onprocessinginstruction(`!${name}`, `!${value}`);
          }
          this.startIndex = endIndex + 1;
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @internal
         */
        onprocessinginstruction(start, endIndex) {
          this.endIndex = endIndex;
          const value = this.getSlice(start, endIndex);
          if (this.cbs.onprocessinginstruction) {
            const name = this.getInstructionName(value);
            this.cbs.onprocessinginstruction(`?${name}`, `?${value}`);
          }
          this.startIndex = endIndex + 1;
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @param offset Offset applied when computing parser indices.
         * @internal
         */
        oncomment(start, endIndex, offset) {
          this.endIndex = endIndex;
          this.cbs.oncomment?.(this.getSlice(start, endIndex - offset));
          this.cbs.oncommentend?.();
          this.startIndex = endIndex + 1;
        }
        /**
         * @param start Start index for the current parser event.
         * @param endIndex End index for the current parser event.
         * @param offset Offset applied when computing parser indices.
         * @internal
         */
        oncdata(start, endIndex, offset) {
          this.endIndex = endIndex;
          const value = this.getSlice(start, endIndex - offset);
          if (!this.htmlMode || this.options.recognizeCDATA) {
            this.cbs.oncdatastart?.();
            this.cbs.ontext?.(value);
            this.cbs.oncdataend?.();
          } else if (this.isInForeignContext()) {
            this.cbs.ontext?.(value);
          } else {
            this.cbs.oncomment?.(`[CDATA[${value}]]`);
            this.cbs.oncommentend?.();
          }
          this.startIndex = endIndex + 1;
        }
        /** @internal */
        onend() {
          if (this.cbs.onclosetag) {
            this.endIndex = this.startIndex;
            for (let index = 0; index < this.stack.length; index++) {
              this.cbs.onclosetag(this.stack[index], true);
            }
          }
          this.cbs.onend?.();
        }
        /**
         * Resets the parser to a blank state, ready to parse a new HTML document
         */
        reset() {
          this.cbs.onreset?.();
          this.tokenizer.reset();
          this.tagname = "";
          this.attribname = "";
          this.attribvalue = "";
          this.attribs = null;
          this.stack.length = 0;
          this.startIndex = 0;
          this.endIndex = 0;
          this.cbs.onparserinit?.(this);
          this.buffers.length = 0;
          this.foreignContext.length = 0;
          this.foreignContext.unshift(ForeignContext.None);
          this.bufferOffset = 0;
          this.writeIndex = 0;
          this.ended = false;
        }
        /**
         * Resets the parser, then parses a complete document and
         * pushes it to the handler.
         * @param data Document to parse.
         */
        parseComplete(data) {
          this.reset();
          this.end(data);
        }
        getSlice(start, end) {
          if (start === end) {
            return "";
          }
          while (start - this.bufferOffset >= this.buffers[0].length) {
            this.shiftBuffer();
          }
          let slice = this.buffers[0].slice(start - this.bufferOffset, end - this.bufferOffset);
          while (end - this.bufferOffset > this.buffers[0].length) {
            this.shiftBuffer();
            slice += this.buffers[0].slice(0, end - this.bufferOffset);
          }
          return slice;
        }
        shiftBuffer() {
          this.bufferOffset += this.buffers[0].length;
          this.writeIndex--;
          this.buffers.shift();
        }
        /**
         * Parses a chunk of data and calls the corresponding callbacks.
         * @param chunk Chunk to parse.
         */
        write(chunk) {
          if (this.ended) {
            this.cbs.onerror?.(new Error(".write() after done!"));
            return;
          }
          this.buffers.push(chunk);
          if (this.tokenizer.running) {
            this.tokenizer.write(chunk);
            this.writeIndex++;
          }
        }
        /**
         * Parses the end of the buffer and clears the stack, calls onend.
         * @param chunk Optional final chunk to parse.
         */
        end(chunk) {
          if (this.ended) {
            this.cbs.onerror?.(new Error(".end() after done!"));
            return;
          }
          if (chunk)
            this.write(chunk);
          this.ended = true;
          this.tokenizer.end();
        }
        /**
         * Pauses parsing. The parser won't emit events until `resume` is called.
         */
        pause() {
          this.tokenizer.pause();
        }
        /**
         * Resumes parsing after `pause` was called.
         */
        resume() {
          this.tokenizer.resume();
          while (this.tokenizer.running && this.writeIndex < this.buffers.length) {
            this.tokenizer.write(this.buffers[this.writeIndex++]);
          }
          if (this.ended)
            this.tokenizer.end();
        }
      };
    }
  });

  // node_modules/domhandler/dist/node.js
  function isTag2(node) {
    return isTag(node);
  }
  function isCDATA(node) {
    return node.type === ElementType.CDATA;
  }
  function isText(node) {
    return node.type === ElementType.Text;
  }
  function isComment(node) {
    return node.type === ElementType.Comment;
  }
  function isDirective(node) {
    return node.type === ElementType.Directive;
  }
  function isDocument(node) {
    return node.type === ElementType.Root;
  }
  function hasChildren(node) {
    return Object.hasOwn(node, "children");
  }
  function cloneNode(node, recursive = false) {
    let result;
    if (isText(node)) {
      result = new Text2(node.data);
    } else if (isComment(node)) {
      result = new Comment2(node.data);
    } else if (isTag2(node)) {
      const children = recursive ? cloneChildren(node.children) : [];
      const clone = new Element(node.name, { ...node.attribs }, children);
      for (const child of children) {
        child.parent = clone;
      }
      if (node.namespace != null) {
        clone.namespace = node.namespace;
      }
      if (node["x-attribsNamespace"]) {
        clone["x-attribsNamespace"] = { ...node["x-attribsNamespace"] };
      }
      if (node["x-attribsPrefix"]) {
        clone["x-attribsPrefix"] = { ...node["x-attribsPrefix"] };
      }
      result = clone;
    } else if (isCDATA(node)) {
      const children = recursive ? cloneChildren(node.children) : [];
      const clone = new CDATA2(children);
      for (const child of children) {
        child.parent = clone;
      }
      result = clone;
    } else if (isDocument(node)) {
      const children = recursive ? cloneChildren(node.children) : [];
      const clone = new Document(children);
      for (const child of children) {
        child.parent = clone;
      }
      if (node["x-mode"]) {
        clone["x-mode"] = node["x-mode"];
      }
      result = clone;
    } else if (isDirective(node)) {
      const instruction = new ProcessingInstruction(node.name, node.data);
      if (node["x-name"] != null) {
        instruction["x-name"] = node["x-name"];
        instruction["x-publicId"] = node["x-publicId"];
        instruction["x-systemId"] = node["x-systemId"];
      }
      result = instruction;
    } else {
      throw new Error(`Not implemented yet: ${node.type}`);
    }
    result.startIndex = node.startIndex;
    result.endIndex = node.endIndex;
    if (node.sourceCodeLocation != null) {
      result.sourceCodeLocation = node.sourceCodeLocation;
    }
    return result;
  }
  function cloneChildren(childs) {
    const children = childs.map((child) => cloneNode(child, true));
    for (let index = 1; index < children.length; index++) {
      children[index].prev = children[index - 1];
      children[index - 1].next = children[index];
    }
    return children;
  }
  var Node, DataNode, Text2, Comment2, ProcessingInstruction, NodeWithChildren, CDATA2, Document, Element;
  var init_node = __esm({
    "node_modules/domhandler/dist/node.js"() {
      init_esbuild_process_shim();
      init_dist();
      Node = class {
        constructor() {
          /** Parent of the node */
          __publicField(this, "parent", null);
          /** Previous sibling */
          __publicField(this, "prev", null);
          /** Next sibling */
          __publicField(this, "next", null);
          /** The start index of the node. Requires `withStartIndices` on the handler to be `true. */
          __publicField(this, "startIndex", null);
          /** The end index of the node. Requires `withEndIndices` on the handler to be `true. */
          __publicField(this, "endIndex", null);
        }
        // Read-write aliases for properties
        /**
         * Same as {@link parent}.
         * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
         */
        get parentNode() {
          return this.parent;
        }
        set parentNode(parent) {
          this.parent = parent;
        }
        /**
         * Same as {@link prev}.
         * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
         */
        get previousSibling() {
          return this.prev;
        }
        set previousSibling(previous) {
          this.prev = previous;
        }
        /**
         * Same as {@link next}.
         * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
         */
        get nextSibling() {
          return this.next;
        }
        set nextSibling(next) {
          this.next = next;
        }
        /**
         * Clone this node, and optionally its children.
         * @param recursive Clone child nodes as well.
         * @returns A clone of the node.
         */
        cloneNode(recursive = false) {
          return cloneNode(this, recursive);
        }
      };
      DataNode = class extends Node {
        /**
         * @param data The content of the data node
         */
        constructor(data) {
          super();
          __publicField(this, "data");
          this.data = data;
        }
        /**
         * Same as {@link data}.
         * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
         */
        get nodeValue() {
          return this.data;
        }
        set nodeValue(data) {
          this.data = data;
        }
      };
      Text2 = class extends DataNode {
        constructor() {
          super(...arguments);
          __publicField(this, "type", ElementType.Text);
        }
        get nodeType() {
          return 3;
        }
      };
      Comment2 = class extends DataNode {
        constructor() {
          super(...arguments);
          __publicField(this, "type", ElementType.Comment);
        }
        get nodeType() {
          return 8;
        }
      };
      ProcessingInstruction = class extends DataNode {
        constructor(name, data) {
          super(data);
          __publicField(this, "type", ElementType.Directive);
          __publicField(this, "name");
          /** If this is a doctype, the document type name (parse5 only). */
          __publicField(this, "x-name");
          /** If this is a doctype, the document type public identifier (parse5 only). */
          __publicField(this, "x-publicId");
          /** If this is a doctype, the document type system identifier (parse5 only). */
          __publicField(this, "x-systemId");
          this.name = name;
        }
        get nodeType() {
          return 1;
        }
      };
      NodeWithChildren = class extends Node {
        /**
         * @param children Children of the node. Only certain node types can have children.
         */
        constructor(children) {
          super();
          __publicField(this, "children");
          this.children = children;
        }
        // Aliases
        /** First child of the node. */
        get firstChild() {
          return this.children[0] ?? null;
        }
        /** Last child of the node. */
        get lastChild() {
          return this.children.length > 0 ? this.children[this.children.length - 1] : null;
        }
        /**
         * Same as {@link children}.
         * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
         */
        get childNodes() {
          return this.children;
        }
        set childNodes(children) {
          this.children = children;
        }
      };
      CDATA2 = class extends NodeWithChildren {
        constructor() {
          super(...arguments);
          __publicField(this, "type", ElementType.CDATA);
        }
        get nodeType() {
          return 4;
        }
      };
      Document = class extends NodeWithChildren {
        constructor() {
          super(...arguments);
          __publicField(this, "type", ElementType.Root);
        }
        get nodeType() {
          return 9;
        }
      };
      Element = class extends NodeWithChildren {
        /**
         * @param name Name of the tag, eg. `div`, `span`.
         * @param attribs Object mapping attribute names to attribute values.
         * @param children Children of the node.
         * @param type Node type used for the new node instance.
         */
        constructor(name, attribs, children = [], type = name === "script" ? ElementType.Script : name === "style" ? ElementType.Style : ElementType.Tag) {
          super(children);
          __publicField(this, "name");
          __publicField(this, "attribs");
          __publicField(this, "type");
          /** Element namespace (parse5 only). */
          __publicField(this, "namespace");
          /** Element attribute namespaces (parse5 only). */
          __publicField(this, "x-attribsNamespace");
          /** Element attribute namespace-related prefixes (parse5 only). */
          __publicField(this, "x-attribsPrefix");
          this.name = name;
          this.attribs = attribs;
          this.type = type;
        }
        get nodeType() {
          return 1;
        }
        // DOM Level 1 aliases
        /**
         * Same as {@link name}.
         * [DOM spec](https://dom.spec.whatwg.org)-compatible alias.
         */
        get tagName() {
          return this.name;
        }
        set tagName(name) {
          this.name = name;
        }
        get attributes() {
          return Object.keys(this.attribs).map((name) => ({
            name,
            value: this.attribs[name],
            namespace: this["x-attribsNamespace"]?.[name],
            prefix: this["x-attribsPrefix"]?.[name]
          }));
        }
      };
    }
  });

  // node_modules/domhandler/dist/index.js
  var defaultOptions, DomHandler;
  var init_dist2 = __esm({
    "node_modules/domhandler/dist/index.js"() {
      init_esbuild_process_shim();
      init_dist();
      init_node();
      init_node();
      defaultOptions = {
        withStartIndices: false,
        withEndIndices: false,
        xmlMode: false
      };
      DomHandler = class {
        /**
         * @param callback Called once parsing has completed.
         * @param options Settings for the handler.
         * @param elementCB Callback whenever a tag is closed.
         */
        constructor(callback, options, elementCB) {
          /** The elements of the DOM */
          __publicField(this, "dom", []);
          /** The root element for the DOM */
          __publicField(this, "root", new Document(this.dom));
          /** Called once parsing has completed. */
          __publicField(this, "callback");
          /** Settings for the handler. */
          __publicField(this, "options");
          /** Callback whenever a tag is closed. */
          __publicField(this, "elementCB");
          /** Indicated whether parsing has been completed. */
          __publicField(this, "done", false);
          /** Stack of open tags. */
          __publicField(this, "tagStack", [this.root]);
          /** A data node that is still being written to. */
          __publicField(this, "lastNode", null);
          /** Reference to the parser instance. Used for location information. */
          __publicField(this, "parser", null);
          if (typeof options === "function") {
            elementCB = options;
            options = defaultOptions;
          }
          if (typeof callback === "object") {
            options = callback;
            callback = void 0;
          }
          this.callback = callback ?? null;
          this.options = options ?? defaultOptions;
          this.elementCB = elementCB ?? null;
        }
        onparserinit(parser) {
          this.parser = parser;
        }
        // Resets the handler back to starting state
        onreset() {
          this.dom = [];
          this.root = new Document(this.dom);
          this.done = false;
          this.tagStack = [this.root];
          this.lastNode = null;
          this.parser = null;
        }
        // Signals the handler that parsing is done
        onend() {
          if (this.done)
            return;
          this.done = true;
          this.parser = null;
          this.handleCallback(null);
        }
        onerror(error) {
          this.handleCallback(error);
        }
        onclosetag() {
          this.lastNode = null;
          const element = this.tagStack.pop();
          if (this.options.withEndIndices && this.parser) {
            element.endIndex = this.parser.endIndex;
          }
          if (this.elementCB)
            this.elementCB(element);
        }
        onopentag(name, attribs) {
          const type = this.options.xmlMode ? ElementType.Tag : void 0;
          const element = new Element(name, attribs, void 0, type);
          this.addNode(element);
          this.tagStack.push(element);
        }
        ontext(data) {
          const { lastNode } = this;
          if (lastNode && lastNode.type === ElementType.Text) {
            lastNode.data += data;
            if (this.options.withEndIndices && this.parser) {
              lastNode.endIndex = this.parser.endIndex;
            }
          } else {
            const node = new Text2(data);
            this.addNode(node);
            this.lastNode = node;
          }
        }
        oncomment(data) {
          if (this.lastNode && this.lastNode.type === ElementType.Comment) {
            this.lastNode.data += data;
            return;
          }
          const node = new Comment2(data);
          this.addNode(node);
          this.lastNode = node;
        }
        oncommentend() {
          this.lastNode = null;
        }
        oncdatastart() {
          const text = new Text2("");
          const node = new CDATA2([text]);
          this.addNode(node);
          text.parent = node;
          this.lastNode = text;
        }
        oncdataend() {
          this.lastNode = null;
        }
        onprocessinginstruction(name, data) {
          const node = new ProcessingInstruction(name, data);
          this.addNode(node);
        }
        handleCallback(error) {
          if (typeof this.callback === "function") {
            this.callback(error, this.dom);
          } else if (error) {
            throw error;
          }
        }
        addNode(node) {
          const parent = this.tagStack[this.tagStack.length - 1];
          const previousSibling = parent.children[parent.children.length - 1];
          if (this.options.withStartIndices && this.parser) {
            node.startIndex = this.parser.startIndex;
          }
          if (this.options.withEndIndices && this.parser) {
            node.endIndex = this.parser.endIndex;
          }
          parent.children.push(node);
          if (previousSibling) {
            node.prev = previousSibling;
            previousSibling.next = node;
          }
          node.parent = parent;
          this.lastNode = null;
        }
      };
    }
  });

  // node_modules/domutils/dist/querying.js
  function filter(isMatch, node, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
    return find(isMatch, Array.isArray(node) ? node : [node], shouldRecurse, limit);
  }
  function find(isMatch, nodes, shouldRecurse, limit) {
    const result = [];
    if (limit <= 0)
      return result;
    if (!shouldRecurse) {
      const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
      for (let index = 0; index < searchedNodes.length; index++) {
        const node = searchedNodes[index];
        if (!isMatch(node))
          continue;
        result.push(node);
        if (--limit <= 0)
          break;
      }
      return result;
    }
    const nodeStack = [Array.isArray(nodes) ? nodes : [nodes]];
    const indexStack = [0];
    while (true) {
      const top = nodeStack.length - 1;
      if (indexStack[top] >= nodeStack[top].length) {
        if (indexStack.length === 1) {
          return result;
        }
        nodeStack.pop();
        indexStack.pop();
        continue;
      }
      const element = nodeStack[top][indexStack[top]++];
      if (isMatch(element)) {
        result.push(element);
        if (--limit <= 0)
          return result;
      }
      if (hasChildren(element) && element.children.length > 0) {
        indexStack.push(0);
        nodeStack.push(element.children);
      }
    }
  }
  function findOne(isMatch, nodes, shouldRecurse = true) {
    const searchedNodes = Array.isArray(nodes) ? nodes : [nodes];
    for (const node of searchedNodes) {
      if (isTag2(node) && isMatch(node))
        return node;
      if (!(shouldRecurse && hasChildren(node)))
        continue;
      const { children } = node;
      if (children.length > 0) {
        const found = findOneNested(isMatch, children, 1);
        if (found)
          return found;
      }
    }
    return null;
  }
  function findOneNested(isMatch, nodes, depth) {
    if (depth > 256) {
      const root = nodes[Symbol.iterator]();
      const stack = [{ iterator: root, next: root.next }];
      let found = null;
      let failure;
      try {
        while (stack.length > 0) {
          const list = stack.pop();
          const next = Reflect.apply(list.next, list.iterator, []);
          if (next.done)
            continue;
          const node = next.value;
          stack.push(list);
          if (isTag2(node) && isMatch(node)) {
            found = node;
            break;
          }
          if (!hasChildren(node))
            continue;
          const { children } = node;
          if (children.length > 0) {
            const iterator = children[Symbol.iterator]();
            stack.push({ iterator, next: iterator.next });
          }
        }
      } catch (error) {
        failure = { error };
      }
      while (stack.length > 0) {
        try {
          stack.pop()?.iterator.return?.();
        } catch (error) {
          failure ?? (failure = { error });
        }
      }
      if (failure)
        throw failure.error;
      return found;
    }
    for (const node of nodes) {
      if (isTag2(node) && isMatch(node)) {
        return node;
      }
      if (!hasChildren(node))
        continue;
      const { children } = node;
      if (children.length > 0) {
        const found = findOneNested(isMatch, children, depth + 1);
        if (found)
          return found;
      }
    }
    return null;
  }
  var init_querying = __esm({
    "node_modules/domutils/dist/querying.js"() {
      init_esbuild_process_shim();
      init_dist2();
    }
  });

  // node_modules/domutils/dist/traversal.js
  function getAttributeValue(element, name) {
    const { attribs } = element;
    return attribs != null && Object.hasOwn(attribs, name) ? attribs[name] : void 0;
  }
  var init_traversal = __esm({
    "node_modules/domutils/dist/traversal.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/domutils/dist/legacy.js
  function getAttribCheck(attrib, value) {
    if (typeof value === "function") {
      return (element) => isTag2(element) && /*
       * Absent attributes are passed as `undefined`, although the declared parameter type is `string`.
       * TODO(next major): Type the parameter of attribute predicates in `TestElementOpts` as `string | undefined`.
       */
      value(getAttributeValue(element, attrib));
    }
    return (element) => isTag2(element) && getAttributeValue(element, attrib) === value;
  }
  function getElementById(id, nodes, shouldRecurse = true) {
    if (!Array.isArray(nodes))
      nodes = [nodes];
    return findOne(getAttribCheck("id", id), nodes, shouldRecurse);
  }
  function getElementsByTagName(tagName, nodes, shouldRecurse = true, limit = Number.POSITIVE_INFINITY) {
    return filter(Checks["tag_name"](tagName), nodes, shouldRecurse, limit);
  }
  var Checks;
  var init_legacy = __esm({
    "node_modules/domutils/dist/legacy.js"() {
      init_esbuild_process_shim();
      init_dist2();
      init_querying();
      init_traversal();
      Checks = {
        tag_name(name) {
          if (typeof name === "function") {
            return (element) => isTag2(element) && name(element.name);
          }
          if (name === "*") {
            return isTag2;
          }
          return (element) => isTag2(element) && element.name === name;
        },
        tag_type(type) {
          if (typeof type === "function") {
            return (element) => type(element.type);
          }
          return (element) => element.type === type;
        },
        tag_contains(data) {
          if (typeof data === "function") {
            return (element) => isText(element) && data(element.data);
          }
          return (element) => isText(element) && element.data === data;
        }
      };
    }
  });

  // node_modules/entities/dist/decode-codepoint.js
  function isInvalidCodePoint2(codePoint) {
    return codePoint === 0 || codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111;
  }
  function replaceCodePoint2(codePoint) {
    if (isInvalidCodePoint2(codePoint)) {
      return 65533;
    }
    if (codePoint >= 128 && codePoint <= 159) {
      return c12[codePoint - 128] || codePoint;
    }
    return codePoint;
  }
  function codePointToString2(codePoint) {
    return codePoint - 1 >>> 0 < 127 || codePoint - 160 >>> 0 < 55136 ? String.fromCharCode(codePoint) : String.fromCodePoint(replaceCodePoint2(codePoint));
  }
  var c12;
  var init_decode_codepoint2 = __esm({
    "node_modules/entities/dist/decode-codepoint.js"() {
      init_esbuild_process_shim();
      c12 = [
        8364,
        0,
        8218,
        402,
        8222,
        8230,
        8224,
        8225,
        710,
        8240,
        352,
        8249,
        338,
        0,
        381,
        0,
        0,
        8216,
        8217,
        8220,
        8221,
        8226,
        8211,
        8212,
        732,
        8482,
        353,
        8250,
        339,
        0,
        382,
        376
      ];
    }
  });

  // node_modules/entities/dist/generated/decode-data-html.js
  var htmlDecodeData;
  var init_decode_data_html2 = __esm({
    "node_modules/entities/dist/generated/decode-data-html.js"() {
      init_esbuild_process_shim();
      htmlDecodeData = ["Q=\xA8`p0AEligMPacutebrevecircyfrgravelphamacrndogonpfpplyFunctionringscrsigntildeumlBackslashrvwedcyecausernoullistafropfrevescrumpeqCHcyOPYacutepitalDifferentialDyleyscaronedilirconintdotedillanterDotfrhiircleDotMinusPlusTimeslockwiseContourIntegralseCurlyDoubleQuoteQuoteolonengruentinttourIntegralpfroductunterClockwiseContourIntegralrossscrupCapDDotrahdJcyScyZcyaggerrrshvcaronyeltafriacriticalAcuteDotubleAcuteGraveTildemondfferentialDopftDotEqualubleContourIntegralDotwnArrowLeftArrowRightArrowTeeongLeftArrowRightArrowRightArrowRightArrowTeeUpArrowDownArrowVerticalBarwnArrowBarUpArrowBreveLeftRightVectorTeeVectorVectorBarRightTeeVectorVectorBarTeeArrowarrowscrtrokENGTHacutecaronircydotfrgravelementmacrptySmallSquareVerySmallSquareogonpfpsilonqualTildeilibriumscrimtaumlxistsponentialEFcyfrilledSmallSquareVerySmallSquareopfrAlluriertrfscrGJcyTammadbrevecedilircydotfrgopfreaterEqualLessFullEqualGreaterLessSlantEqualTildescrtHARDcyacektcircfrilbertSpaceopfrizontalLinescrtrokumpDownHumpEqualIEcyJligOcyacutecircydotfrgravemacrginaryIpliesntegralrsectionvisibleCommaTimesogonpftascrtildeukcymlJcircyfropfscrercyukcyKHcyJcyappacedilyfropfscrLJcyTacutembdangplacetrfrrcaronedilyeftAngleBracketrrowBarRightArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorRightArrowVectorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowrightarrowssEqualGreaterFullEqualGreaterLessSlantEqualTildefrleftarrowmidotongLeftArrowRightArrowRightArrowleftarrowrightarrowrightarrowpfwerLeftArrowRightArrowscrhtroktMapcyediumSpacellintrffrinusPlusopfscruNJcyacutecaronedilyegativeMediumSpaceThickSpacenSpaceVeryThinSpacestedGreaterGreaterLessLesswLinefroBreaknBreakingSpacepftCongruentupCapDoubleVerticalBarElementqualTildexistsGreaterEqualFullEqualGreaterLessSlantEqualTildeHumpDownHumpEqualLeftTriangleBarEqualssEqualGreaterLessSlantEqualTildeNestedGreaterGreaterLessLessPrecedesEqualSlantEqualReverseElementightTriangleBarEqualSquareSubsetEqualpersetEqualubsetEqualcceedsEqualSlantEqualTildepersetEqualTildeEqualFullEqualTildeVerticalBarscrtildeuOEligacutecircydblacfrgravemacregaicronopfpenCurlyDoubleQuoteQuoterscrlashtildemesumlverBarraceketParenthesisPartialDcyfrhiilusMinusoincareplanepfrecedesEqualSlantEqualTildeimeoductportionalscriQUOTfropfscrRBarrEGacutengrrtlcaronedilyeverseElementquilibriumUpEquilibriumfrhoightAngleBracketrrowBarLeftArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowopfundImpliesrightarrowscrhuleDelayedSHCHcycyOFTcyacutecaronedilircyfrhortDownArrowLeftArrowRightArrowUpArrowigmamallCircleopfqrtuareIntersectionSubsetEqualpersetEqualUnionscrtarubsetEqualcceedsEqualSlantEqualTildehThatmpersetEqualsetTHORNRADESHcycyabucaronedilyfrhereforetaickSpacenSpaceildeEqualFullEqualTildeopfripleDotscrtrokUacuterrocirbrcyevecircydblacfrgravemacrnderBarraceketParenthesisionPlusogonpfpArrowBarDownArrowDownArrowEquilibriumTeeArrowarrowdownarrowperLeftArrowRightArrowsilonringscrtildeumlVDashbarcydashleerbarticalBarLineSeparatorTildeyThinSpacefropfscrvdashWcircedgefropfscrXfriopfscrYAcyIcyUcyacutecircyfropfscrumlZHcyacutecaronydoteroWidthSpacetafropfscraacutebrevecEdircuteyeligfrgravelefsymphphamacrlgpndanddslopevgelemsdaabcdefghrtvbdsphtzarrogonpfpEacireidosproxeqringscrtympeqtildeumlwconintintbNotackcongepsilonprimesimeqrveewedgebrktbrkcongydquoecausemptyvpsirnoutahweenfrigcapircupodotplustimessqcuptartriangledownupuplusveewedgekarowlacklozengesquaretriangledownleftrightnkk12434ocknequivotopfttomwtiexDLRlrHDUduULRlrVHLRhlrboxdLRlrhDUduminusplustimesuLRlrvHLRhlrprimerevevbarscremiimeolbhsubulletmpEeqcacutepandbrcupcapupdotsretoncapsronedilircupssmdotedilmptyvnterdotfrhcyeckmarkiirEceqlearrowleftrightdRSastcircdashefnintmidscirlubsuitoloneqmmatpfnlementxesngdotintpfrodysrrarrossscrubepetdotudarrlreprsclarrppbrcapcapupdotorsrarrmlyeqprecsuccveewedgerenvearrowleftrightveewedwconintintylctydArrHaraggerlethrrshvbkarowlaccaronydaggerrrotseqegltamptyvfishtrharlriamondsuitsegammasinvideontimesonxjcylcornropollarpfteqdotminusplussquareublebarwedgewnarrowdownarrowsharpoonleftrightrbkarowcornropscryoltroktdotrifuarrharwanglezcyigrarreDDototacutestercaronircolonydotefDotrgravesdotlinterslsdotmacrptysetvsp134ngspogonpfparsllussilonvqcircolonsimlantgtrlessualsestivDDvparslrDotarrscrdotimtahumlroxclistpectationonentialefallingdotseqcyemalefiligligligriligjliglatligtnsnofopfrallkvpartintrac123456823534584556878slownscrgElacutemmadpbrevecircydotelqqslantsccdotollesfrggimeljcylEajnEapproxeqqsimopfravescrimeltccirdotlParquestrapproxrrdoteqlessqlesslesssimvertneqqnEhArrairsplfmiltrdcyrcirwbarcirceartsuitlliprconfrksearowwarowoarrmthtokleftarrowrightarrowpfrbarscrlashtrokybullpheniacutecircyecyxclffrgraveiiintntnfinotajligmacrgelinepartthofpedncarefintieodottcalegersrcallarhkprodocygonpftaprodquestscrinEdotsvvtildeukcymljcircyfrmathopfscrercyukcykappavcedilyfrgreenhcyjcyopfscrlAarrrrtailBarrEgHaracuteemptyvgranmbdangdlepquorrbfsfshklpplsimtltailesbarrbrkracekkeslducaronedililubydcaquorrdharusharsheftarrowtailharpoondownupleftarrowsrightarrowsharpoonssquigarrowthreetimesgqqslantsccdotorgessapproxdoteqgtrqgtrgtrsimfishtloorrgEhardulblkjcylarrcornerhardtrimidotoustachenEapproxeqqsimoangrrbrkngleftarrowrightarrowmapstorightarrowoparrowleftrightparflustimeswastbarzengefparltrarrcornerhardmtrisaquocrhimegqbuortroktccirdothreeimeslarrquestrPariefurdsharuharvertneqqnEmDDotacrletesepstodownleftuprkercommaydasheasuredanglefrhoicrodastcirdotnusbdulcpdrnplusodelspfpscrtposultimapmapnGgtvLeftarrowrightarrowltvRightarrowVDashdashablacutengpEidosproxturalsbspumpecapronedilongdotupydasheArrarhkrowdotquivsearimxistsfrgEeqqslantssimtrhArrarrparisdvjcylArrEarrdreftarrowrightarrowqqslantsssimtriemidopftinEdotvabcnivabcparallelsltolintrcueeceqrArrarrcwightarrowtriesccueerhortmidparallelimeqmidparqsubepeubEeseteqqcceqpEeseteqqtglildelgrianglelefteqrightequmerospvDashHarrapdashgetinfinlArretrierArrtriesimwArrarhkrownearoSacutestcircydashblacivotsoldeligfcirrgonravethbarmintlarrcirrossinetmacregaicrondnusopfparerplusrarrderoffmigoforslopevscrlasholtildemesasumlvbarparallelsimltcyercntiodmilptenkfrhivmmatoneitchforkvlanckhkvusacirbcirdouemnsimtwomointintpfundrEapcueecapproxcurlyeqeqnapproxeqqsimsimimesnEapsimodfalarlinesurfptosimurelscriuncspqfrintopfprimescruaternionsintesteqotrAarrrrtailBarrHaraceutedicemptyvngdelequorrapbfscfshklpplsimtlwtailionalsbarrbrkracekkeslducaronedililubydcaldharquorshealinepartsctgfishtloorrhardulovightarrowtailharpoondownupleftarrowsharpoonsrightarrowssquigarrowthreetimesngsingdotseqlarrharmmoustachenmidoangrrbrkparflustimespargtpolintrarrsaquocrhqbuorthreeimesriefltriuluharxsacutebquocEaproncueedilircnEapsimpolintsimydotbeeArrarhkrowctmiswartminusnxtfrownharpchcyyortmidparallelyigmafvmdoteqgElEneplusrarrlarrmallsetminusshpeparslidletesoftcylbarpfpadesuitrqcapsupssubeseteqpesetequareffrarrscretmnmiletarftarfraightepsilonphinsubEdotedotmultnEeplusrarrseteqqneqqimubpccapproxcurlyeqeqnapproxeqqsimsimmngp123EdotsubedothsolublarrmultnEeplusseteqqneqqimubpwArrarhkrownwarzligtargetubrkcaronedilydotelrecfrhere4foretasymvickapproxsimnspkapsimornildemesbardntoeapbotcirforksaprimeradeiangledownlefteqqrighteqdoteminusplussbtimepeziumscryhcytrokwixtoheadleftarrowrightarrowuArrHaracuterrbrcyevecircydarrblacharfishtrgraveharlrblklcornerroptrimacrlogonpfparrowdownarrowharpoonleftrightlussihlonuparrowsrcornerropingtriscrtdotilderifuarrmlwanglevArrBarvDashangrtrepsilonkappanothingphiiroptorhosigmaubsetneqqpsetneqqthetariangleleftrightcydasheebareqlliprbartfrltrinsubpopfproprtriscrubnEepnEezigzagwcircedbargeqierpfropfpreathscrxcapircupdtrifrhArrarrilArrarrmapnisodotpflustimerArrarrscrqcupuplustriveewedgeyacuteycircyenfricyopfscrucymlzacutecaronydoteetrftafrhcyigrarropfscrwjnjC(D%D($(D'%$$ED($'$'$%$'%E$/D'$F%'D(D&#,%%&&$%$)%+%%$E$F$'$&$(#'D&$(%$&4%($(E'%&%($&$)%*$%$%$+)()')($:&5-($'($%*&&&/%%&)%@$'$F$%&&#%%)$&$&$&$(%%%&$(%$$%&%$E$2.&0,.(.(&'%.$F%$&&&(%6)&+*),---&*/1---)-.&)*+,).%*,&,*'('2+,+)1&'1,)2&'&*('($F%'#&D%D($(E&%$$&$ED($)$'%1(2$'%E$)$'((&+$&%%$%D&$(%-#&$E$3)2$F%'%+$&#'D$$'($$($(%&%$$&$E$$$F$./'*,***'*-*($F$$#)$'%$$'$%$.$&%/$&%'$.'(#'$'$&D(D'%$$&$%D($$%&&*%($%&('+%/,($'%E%%$&$($'E%#(%$$E$F$F%'$'#'$&$'$(%$$E$F$F#'D$$(%'%%%+%%$(%'%$$2(',&,-'*'0).+)1&'('-,)'&*(*)(*/&/('/),))/&')-&'('-%1','*'''-'($E$$%+$($/+-'-',+-'-%E%/(-$&%$%'$$#&$%$-%*$E$+$F$&$$#'$($(%'%$$5+-.)+0%5)+%($E$)%1%%%$&,'(&4&*''+H'(&*-(-L-J-'-M-(&O*H&/2F2((%*(***G*M*(&W,K&+.H.-&1'/3F3(&O2(.I4('H,(().H.-.H(I.(&(+(+,+(&.$FD($$#(D(D'%$$($ED($'%&%($F$6,($$$FE'D(&&D&$)('+&'.#+$%$E$%$$$+$/%%$$%)+(+-+(%&%(&*-%$F%$C'$E$&$F#(D%$(%%%%'%$(%'%$$$%/+-*0$%$%$3)'-&-,(*(0*.,)2&(((&+(+))*0&0((/*,*)0&().&(($&%-$-$&%$$-#)%%$($($$%'%'%&%$$E$0(,(-(*$'$-$F$&%')/))/(+)1()($F$&$%&&)(%)+(+-+(&(%$%$&(+(&&C($'$'%%$%%$$(%'%$$E$+&%%K&)$'(((,(($F$+$F%'C)%%''$'&&D'%$$($ED($'$*)',&(.%&('$'%E$)*&*,%,%.%&((%(%,%/(-%%'&$'$F$(D&#($&$%$'($$%%'&$'*+'+,+(&-$E$F$F$(#($'$E$F$F#F$$$F$F#'$&$&D($'%$$E$F$F$&#'$($(%$$&$0%%$%$&$FC)$($$%D%$E&E&%$D'$$%DD($)&%%&$'&%E$$%&&&$&(&$%$&$&%&&)%*$*$*$*$*$*$*$&%(%*$&&'$&'$'%E$$%$%'%$%%%%%')%D'$F%$%&(%D(D&$*%&#'$*'*'('&*%%'&&)%$&''$'%$$'$()$%(%&%'%%&$&'$E$('&'%&''''(&('&&/.%&(&&&($($.()(+0'0'0(&%%&'$&%%&$E&G%%$F%$&&%'%&'$'$'$&$'$'$'$'$&%'$'$'$&$'$'$'$'$'$'$&&&%'$'$'$&$'$'$'$'$&(&'&(&%'$'$'$&$'$'$'$'$'$'$$($'E'$F%&%%'$%%'$''$&'%%%'$'$($#)%$&&&(&&'%&&&D%&&%$'&&E'%&%&(%$&D'%(E%'($E$&%&('%$$%&$&$'%'..()%*$*&*'*'&$&(&&&'$'(&$'($)$%&($&$'%'))&%%'&&&%E&&F$'%$'%&$F%%'$&$'$$'$))$%&&%%')$%$&(&&'%&&&%&D%')$&+*'(&((F&&.-(%&%&$*%&$(#'$&$(%'%%%%'$$)%&$(%$$$%(&%%(D%%&%($(%D$''$$&'&*''$%$%(%&%$F&)*&&$&$(&&$(%E%$&%(&&(&'&)%/%*'-'..($*%'&&$F&$%%%'$'%%'$$'%&$)$&%)#(%%D(%'$(%%G$%'%$$&$$$'%D$$E'%$&&$$%)%$%$&&$'%&(&($%%'%($$%%%$'%E$&'%%&%%'&'$$(&'%&&**'%'&&&%(%%)$'%&$&%&%%$%E$D&%%$&%&%,&,#0$%$($(%&&&%D$'$G$&%&%&$&$F%'&$'$$*D(($H$($($($'%($G%($($'%'%($'%&%%&$F#%%$$(%&($%$$($'%$$&$$%$%$&$&(%$&%&&)$*$&D'%$E$$%$$'$&$$%$%$%$$%%%''%$&$'$%&$F$'$&%%'$'$D$%%&%%&%'%(%*'%&&&)((&'&&$K%E#'$(%%%'%'&$'&'$$&$'$()&%'%'$E$*&($'%'%.'-%E%'$F%'%'$(%'C)$$E&%$$&E&$%%DD($$%'&%%'%&$'$'&%''''&%%%%&$$%'%&(&%'%$&&&(''&(&'$&%&%E%%$'D($F%%'$'&'$($'$$$%'$'E%#(%$$E$'$F$F%'$'#(($$(%$$E$($&$&$F$F#(%%%'$'$$%$$&$(%)%'%'%%'$'%%$E&%%'$(%'%'%'%'%'&'%%$&&&$'D$'%&%'($&%'&)$$(%'&%%%%$$&%&($%(&(%%$$%*,''..%'-'-1$,+,-'-%$%$&$&(%$&%&&)$*$&D'%&*'&'()''&'&$(%'%D$$%$$''$($%&$&$$%&%)%'%&$(%')'$%%%''%$&$'$%&$'&%%&%.+-')'-%.,(%&&D&&%(%'&&%$&'&$$&'%$'%)%&($%$%&$(%E%$%%'$'$%%&%($%'D$%%&%%&%'%'%'%(%'&$'$'$$*&'$K%E#(D&%%&$'&%$&&)')')%%'$(%$$'$/$E$%D'%$&&&&F&%&($($)$$&%%$($(%E$$$F%'$$%)%&#F%D&D$,(-%D%D&D$-$(%'$'%'%E%$&D&E&%&'%&(%*$D&%F(D$&&&%'%&(F%%%$$'$$%&%''$(%%F%'%'&E%')$$E$E%$&$'D'H&D%&%$&$$'%&%&$$%$&$%$$&$'%D%&%%%$&*(-&$'D'H&D'$%&%$&%($$&$FE$&%(D(F(%)$)$&%(%)$)$$&'('E'D%(%$&&&D'$(E$'%&(D(D%,%&($$%&&&D&D%*)+%%'$($%&%&%((%%%'D'$'F*%,D&%(E&$'D'$'F*%,D$&E'%%%.0%,(1%$$%$&&&%$(%'%E%'%E&D%(%'&D&D'F%'&G%F$'%''$(%%'#%D(%%$&G$%$$'%'%%%%%'$'$'%D$&E'%$$'%$$&$'%&&'%&%$$'%&%(&$&&$F$&%&%&$$%&%$&%(%F$F$%'%%%(%$$&E'%%D(&&)%D&$'#&F$''&&'$&$$%$(&&&&&$&'$E$%&$%'%&$$%*%$$()$'%%%'''$'&'%($'$G%'&'&$$$*%EE&$$%$%%%&%$&$')'*'%'*(&(&'&%&($%%&%&&%%&(''''&$'%%&%'$F%$$(#F$&$F$($F$-'&%&(%E%#(%%%'$'$&$F&&%&%)%%'$'$'%E&%%'%'$(%'$'%'%'%'%'&'%'$%'&%('$'%&%'($&%'&)$$(%'&%%%%$$&%(%&($%%$&'&'''$%%E$$(%'%D$''$($%$&$$,-'(./%(-,+(.(-(-%%%-$'%&%$$()'$'$'&%%&%&&D&&%($&'%%)$'$(%E%$%%&%($$(%'%%'$'$''$)$$#)$'$$%$%%&&%&%$&&%&%%&%&&%)%&%$$&'$'$$'%''$(%E%%%%'%)'$%%$E&&$'%'&$%)(+E$$'($($%$&&&$'$&$'$&$'$&%&'&'$'$/&&%)%%&%%$&$'D$(%$&$'%%E$()&&$$'(D&%(D%&($(&+%'$($(&+%%$&&($&$$'$F%'%'%'$&'$%0+&&%$%&$&&&$'&&'&%'$&'&'&&)%+$)&,$'%'%($%%')'*'%'*(&(&'&%$%%%$F$F$F$&$&&'&&$'&&'(%&'&'&%'$&'&&)%+$)&,$'%'%($$'%''$(%%'D'#)%$$&$(%'%$$&$($E$(('&%(&($%,(&&&%&&&E&$'E&($)%($%%$&%$&&&&&D'&%%$($'%)+'+'/%+$+(0%&&&$&(&'&%&'%)$F&$%&%'$'%1*-#'$&D(%%$'&&D'%$$'%'%&$(%DD($''$%&$()%&&%&$'E$$'%E$)%,%.,(%&%%'$'&%+$()%&&%&%&$F$'%'%%'$$'E%$)#'$&'$$'$(%+&(&*&&'$'(&$'%&('K/D(J/D&('..($%$'$%&&&%%'%'&$$E$'$G'D$F$'$'$F%G(D&F(D$)#($(&%($%'$E$F$$$$%'$F#'%&%%$'$E$'%&$$$'%&$&$&$'%E&&%'$'%&$F%'$(%&$&$(C)&$$'%$D%$E$&$F$F$&E%#)$(%$$&$(%%$E$&$)$F$F$%%%0@0000H8H40H000047P00P@001000@0B0HP@:H9T8P000LB8d@800@I0<110000QQ8400P10030005940@410020000Q02000@0200000@P0101@8000440400000000808000000000@00000000P`0000000040400@0004<000000000008000030000000000P020T400020@0@00000000000000000000000000P0000000400400000400220080000100000000000000000P000000000000P000000@00402000000000@00000000000000000000040000000000000", '\xC6&\xC1\u0102\xC2\u0410\u{1D504}\xC0\u0391\u0100\u2A53\u0104\u{1D538}\u2061\xC5\u{1D49C}\u2254\xC3\xC4\u2216\u2AE7\u2306\u0411\u2235\u212C\u0392\u{1D505}\u{1D539}\u02D8\u212C\u224E\u0427\xA9\u0106\u22D2\u2145\u212D\u010C\xC7\u0108\u2230\u010A\xB8\xB7\u212D\u03A7\u2299\u2296\u2295\u2297\u2232\u201D\u2019\u2237\u2A74\u2261\u222F\u222E\u2102\u2210\u2233\u2A2F\u{1D49E}\u22D3\u224D\u2145\u2911\u0402\u0405\u040F\u2021\u21A1\u2AE4\u010E\u0414\u2207\u0394\u{1D507}\xB4\u02D9\u02DD`\u02DC\u22C4\u2146\u{1D53B}\xA8\u20DC\u2250\u222F\xA8\u21D3\u21D0\u21D4\u2AE4\u27F8\u27FA\u27F9\u21D2\u22A8\u21D1\u21D5\u2225\u2193\u2913\u21F5\u0311\u2950\u295E\u21BD\u2956\u295F\u21C1\u2957\u22A4\u21A7\u21D3\u{1D49F}\u0110\u014A\xD0\xC9\u011A\xCA\u042D\u0116\u{1D508}\xC8\u2208\u0112\u25FB\u25AB\u0118\u{1D53C}\u0395\u2A75\u2242\u21CC\u2130\u2A73\u0397\xCB\u2203\u2147\u0424\u{1D509}\u25FC\u25AA\u{1D53D}\u2200\u2131\u2131\u0403>\u0393\u03DC\u011E\u0122\u011C\u0413\u0120\u{1D50A}\u22D9\u{1D53E}\u2265\u22DB\u2267\u2AA2\u2277\u2A7E\u2273\u{1D4A2}\u226B\u042A\u02C7^\u0124\u210C\u210B\u210D\u2500\u210B\u0126\u224E\u224F\u0415\u0132\u0401\xCD\xCE\u0418\u0130\u2111\xCC\u2111\u012A\u2148\u21D2\u222C\u222B\u22C2\u2063\u2062\u012E\u{1D540}\u0399\u2110\u0128\u0406\xCF\u0134\u0419\u{1D50D}\u{1D541}\u{1D4A5}\u0408\u0404\u0425\u040C\u039A\u0136\u041A\u{1D50E}\u{1D542}\u{1D4A6}\u0409<\u0139\u039B\u27EA\u2112\u219E\u013D\u013B\u041B\u27E8\u2190\u21E4\u21C6\u2308\u27E6\u2961\u21C3\u2959\u230A\u2194\u294E\u22A3\u21A4\u295A\u22B2\u29CF\u22B4\u2951\u2960\u21BF\u2958\u21BC\u2952\u21D0\u21D4\u22DA\u2266\u2276\u2AA1\u2A7D\u2272\u{1D50F}\u22D8\u21DA\u013F\u27F5\u27F7\u27F6\u27F8\u27FA\u27F9\u{1D543}\u2199\u2198\u2112\u21B0\u0141\u226A\u2905\u041C\u205F\u2133\u{1D510}\u2213\u{1D544}\u2133\u039C\u040A\u0143\u0147\u0145\u041D\u200B\u200B\u200B\u200B\u226B\u226A\n\u{1D511}\u2060\xA0\u2115\u2AEC\u2262\u226D\u2226\u2209\u2260\u2242\u0338\u2204\u226F\u2271\u2267\u0338\u226B\u0338\u2279\u2A7E\u0338\u2275\u224E\u0338\u224F\u0338\u22EA\u29CF\u0338\u22EC\u226E\u2270\u2278\u226A\u0338\u2A7D\u0338\u2274\u2AA2\u0338\u2AA1\u0338\u2280\u2AAF\u0338\u22E0\u220C\u22EB\u29D0\u0338\u22ED\u228F\u0338\u22E2\u2290\u0338\u22E3\u2282\u20D2\u2288\u2281\u2AB0\u0338\u22E1\u227F\u0338\u2283\u20D2\u2289\u2241\u2244\u2247\u2249\u2224\u{1D4A9}\xD1\u039D\u0152\xD3\xD4\u041E\u0150\u{1D512}\xD2\u014C\u03A9\u039F\u{1D546}\u201C\u2018\u2A54\u{1D4AA}\xD8\xD5\u2A37\xD6\u203E\u23DE\u23B4\u23DC\u2202\u041F\u{1D513}\u03A6\u03A0\xB1\u210C\u2119\u2ABB\u227A\u2AAF\u227C\u227E\u2033\u220F\u2237\u221D\u{1D4AB}\u03A8"\u{1D514}\u211A\u{1D4AC}\u2910\xAE\u0154\u27EB\u21A0\u2916\u0158\u0156\u0420\u211C\u220B\u21CB\u296F\u211C\u03A1\u27E9\u2192\u21E5\u21C4\u2309\u27E7\u295D\u21C2\u2955\u230B\u22A2\u21A6\u295B\u22B3\u29D0\u22B5\u294F\u295C\u21BE\u2954\u21C0\u2953\u21D2\u211D\u2970\u21DB\u211B\u21B1\u29F4\u0429\u0428\u042C\u015A\u2ABC\u0160\u015E\u015C\u0421\u{1D516}\u2193\u2190\u2192\u2191\u03A3\u2218\u{1D54A}\u221A\u25A1\u2293\u228F\u2291\u2290\u2292\u2294\u{1D4AE}\u22C6\u22D0\u22D0\u2286\u227B\u2AB0\u227D\u227F\u220B\u2211\u22D1\u2283\u2287\u22D1\xDE\u2122\u040B\u0426	\u03A4\u0164\u0162\u0422\u{1D517}\u2234\u0398\u205F\u200A\u2009\u223C\u2243\u2245\u2248\u{1D54B}\u20DB\u{1D4AF}\u0166\xDA\u219F\u2949\u040E\u016C\xDB\u0423\u0170\u{1D518}\xD9\u016A_\u23DF\u23B5\u23DD\u22C3\u228E\u0172\u{1D54C}\u2191\u2912\u21C5\u2195\u296E\u22A5\u21A5\u21D1\u21D5\u2196\u2197\u03D2\u03A5\u016E\u{1D4B0}\u0168\xDC\u22AB\u2AEB\u0412\u22A9\u2AE6\u22C1\u2016\u2016\u2223|\u2758\u2240\u200A\u{1D519}\u{1D54D}\u{1D4B1}\u22AA\u0174\u22C0\u{1D51A}\u{1D54E}\u{1D4B2}\u{1D51B}\u039E\u{1D54F}\u{1D4B3}\u042F\u0407\u042E\xDD\u0176\u042B\u{1D51C}\u{1D550}\u{1D4B4}\u0178\u0416\u0179\u017D\u0417\u017B\u200B\u0396\u2128\u2124\u{1D4B5}\xE1\u0103\u223E\u223E\u0333\u223F\xE2\xB4\u0430\xE6\u2061\u{1D51E}\xE0\u2135\u2135\u03B1\u0101\u2A3F&\u2227\u2A55\u2A5C\u2A58\u2A5A\u2220\u29A4\u2220\u2221\u29A8\u29A9\u29AA\u29AB\u29AC\u29AD\u29AE\u29AF\u221F\u22BE\u299D\u2222\xC5\u237C\u0105\u{1D552}\u2248\u2A70\u2A6F\u224A\u224B\'\u2248\u224A\xE5\u{1D4B6}*\u2248\u224D\xE3\xE4\u2233\u2A11\u2AED\u224C\u03F6\u2035\u223D\u22CD\u22BD\u2305\u2305\u23B5\u23B6\u224C\u0431\u201E\u2235\u2235\u29B0\u03F6\u212C\u03B2\u2136\u226C\u{1D51F}\u22C2\u25EF\u22C3\u2A00\u2A01\u2A02\u2A06\u2605\u25BD\u25B3\u2A04\u22C1\u22C0\u290D\u29EB\u25AA\u25B4\u25BE\u25C2\u25B8\u2423\u2592\u2591\u2593\u2588=\u20E5\u2261\u20E5\u2310\u{1D553}\u22A5\u22A5\u22C8\u2557\u2554\u2556\u2553\u2550\u2566\u2569\u2564\u2567\u255D\u255A\u255C\u2559\u2551\u256C\u2563\u2560\u256B\u2562\u255F\u29C9\u2555\u2552\u2510\u250C\u2500\u2565\u2568\u252C\u2534\u229F\u229E\u22A0\u255B\u2558\u2518\u2514\u2502\u256A\u2561\u255E\u253C\u2524\u251C\u2035\u02D8\xA6\u{1D4B7}\u204F\u223D\u22CD\\\u29C5\u27C8\u2022\u2022\u224E\u2AAE\u224F\u224F\u0107\u2229\u2A44\u2A49\u2A4B\u2A47\u2A40\u2229\uFE00\u2041\u02C7\u2A4D\u010D\xE7\u0109\u2A4C\u2A50\u010B\xB8\u29B2\xA2\xB7\u{1D520}\u0447\u2713\u2713\u03C7\u25CB\u29C3\u02C6\u2257\u21BA\u21BB\xAE\u24C8\u229B\u229A\u229D\u2257\u2A10\u2AEF\u29C2\u2663\u2663:\u2254\u2254,@\u2201\u2218\u2201\u2102\u2245\u2A6D\u222E\u{1D554}\u2210\xA9\u2117\u21B5\u2717\u{1D4B8}\u2ACF\u2AD1\u2AD0\u2AD2\u22EF\u2938\u2935\u22DE\u22DF\u21B6\u293D\u222A\u2A48\u2A46\u2A4A\u228D\u2A45\u222A\uFE00\u21B7\u293C\u22DE\u22DF\u22CE\u22CF\xA4\u21B6\u21B7\u22CE\u22CF\u2232\u2231\u232D\u21D3\u2965\u2020\u2138\u2193\u2010\u22A3\u290F\u02DD\u010F\u0434\u2146\u2021\u21CA\u2A77\xB0\u03B4\u29B1\u297F\u{1D521}\u21C3\u21C2\u22C4\u22C4\u2666\u2666\xA8\u03DD\u22F2\xF7\xF7\u22C7\u22C7\u0452\u231E\u230D$\u{1D555}\u02D9\u2250\u2251\u2238\u2214\u22A1\u2306\u2193\u21CA\u21C3\u21C2\u2910\u231F\u230C\u{1D4B9}\u0455\u29F6\u0111\u22F1\u25BF\u25BE\u21F5\u296F\u29A6\u045F\u27FF\u2A77\u2251\xE9\u2A6E\u011B\u2256\xEA\u2255\u044D\u0117\u2147\u2252\u{1D522}\u2A9A\xE8\u2A96\u2A98\u2A99\u23E7\u2113\u2A95\u2A97\u0113\u2205\u2205\u2205\u2003\u2004\u2005\u014B\u2002\u0119\u{1D556}\u22D5\u29E3\u2A71\u03B5\u03B5\u03F5\u2256\u2255\u2242\u2A96\u2A95=\u225F\u2261\u2A78\u29E5\u2253\u2971\u212F\u2250\u2242\u03B7\xF0\xEB\u20AC!\u2203\u2130\u2147\u2252\u0444\u2640\uFB03\uFB00\uFB04\u{1D523}\uFB01fj\u266D\uFB02\u25B1\u0192\u{1D557}\u2200\u22D4\u2AD9\u2A0D\xBD\u2153\xBC\u2155\u2159\u215B\u2154\u2156\xBE\u2157\u215C\u2158\u215A\u215D\u215E\u2044\u2322\u{1D4BB}\u2267\u2A8C\u01F5\u03B3\u03DD\u2A86\u011F\u011D\u0433\u0121\u2265\u22DB\u2265\u2267\u2A7E\u2A7E\u2AA9\u2A80\u2A82\u2A84\u22DB\uFE00\u2A94\u{1D524}\u226B\u22D9\u2137\u0453\u2277\u2A92\u2AA5\u2AA4\u2269\u2A8A\u2A8A\u2A88\u2A88\u2269\u22E7\u{1D558}`\u210A\u2273\u2A8E\u2A90>\u2AA7\u2A7A\u22D7\u2995\u2A7C\u2A86\u2978\u22D7\u22DB\u2A8C\u2277\u2273\u2269\uFE00\u2269\uFE00\u21D4\u200A\xBD\u210B\u044A\u2194\u2948\u21AD\u210F\u0125\u2665\u2665\u2026\u22B9\u{1D525}\u2925\u2926\u21FF\u223B\u21A9\u21AA\u{1D559}\u2015\u{1D4BD}\u210F\u0127\u2043\u2010\xED\u2063\xEE\u0438\u0435\xA1\u21D4\u{1D526}\xEC\u2148\u2A0C\u222D\u29DC\u2129\u0133\u012B\u2111\u2110\u2111\u0131\u22B7\u01B5\u2208\u2105\u221E\u29DD\u0131\u222B\u22BA\u2124\u22BA\u2A17\u2A3C\u0451\u012F\u{1D55A}\u03B9\u2A3C\xBF\u{1D4BE}\u2208\u22F9\u22F5\u22F4\u22F3\u2208\u2062\u0129\u0456\xEF\u0135\u0439\u{1D527}\u0237\u{1D55B}\u{1D4BF}\u0458\u0454\u03BA\u03F0\u0137\u043A\u{1D528}\u0138\u0445\u045C\u{1D55C}\u{1D4C0}\u21DA\u21D0\u291B\u290E\u2266\u2A8B\u2962\u013A\u29B4\u2112\u03BB\u27E8\u2991\u27E8\u2A85\xAB\u2190\u21E4\u291F\u291D\u21A9\u21AB\u2939\u2973\u21A2\u2AAB\u2919\u2AAD\u2AAD\uFE00\u290C\u2772{[\u298B\u298F\u298D\u013E\u013C\u2308{\u043B\u2936\u201C\u201E\u2967\u294B\u21B2\u2264\u2190\u21A2\u21BD\u21BC\u21C7\u2194\u21C6\u21CB\u21AD\u22CB\u22DA\u2264\u2266\u2A7D\u2A7D\u2AA8\u2A7F\u2A81\u2A83\u22DA\uFE00\u2A93\u2A85\u22D6\u22DA\u2A8B\u2276\u2272\u297C\u230A\u{1D529}\u2276\u2A91\u21BD\u21BC\u296A\u2584\u0459\u226A\u21C7\u231E\u296B\u25FA\u0140\u23B0\u23B0\u2268\u2A89\u2A89\u2A87\u2A87\u2268\u22E6\u27EC\u21FD\u27E6\u27F5\u27F7\u27FC\u27F6\u21AB\u21AC\u2985\u{1D55D}\u2A2D\u2A34\u2217_\u25CA\u25CA\u29EB(\u2993\u21C6\u231F\u21CB\u296D\u200E\u22BF\u2039\u{1D4C1}\u21B0\u2272\u2A8D\u2A8F[\u2018\u201A\u0142<\u2AA6\u2A79\u22D6\u22CB\u22C9\u2976\u2A7B\u2996\u25C3\u22B4\u25C2\u294A\u2966\u2268\uFE00\u2268\uFE00\u223A\xAF\u2642\u2720\u2720\u21A6\u21A6\u21A7\u21A4\u21A5\u25AE\u2A29\u043C\u2014\u2221\u{1D52A}\u2127\xB5\u2223*\u2AF0\xB7\u2212\u229F\u2238\u2A2A\u2ADB\u2026\u2213\u22A7\u{1D55E}\u2213\u{1D4C2}\u223E\u03BC\u22B8\u22B8\u22D9\u0338\u226B\u20D2\u226B\u0338\u21CD\u21CE\u22D8\u0338\u226A\u20D2\u226A\u0338\u21CF\u22AF\u22AE\u2207\u0144\u2220\u20D2\u2249\u2A70\u0338\u224B\u0338\u0149\u2249\u266E\u266E\u2115\xA0\u224E\u0338\u224F\u0338\u2A43\u0148\u0146\u2247\u2A6D\u0338\u2A42\u043D\u2013\u2260\u21D7\u2924\u2197\u2197\u2250\u0338\u2262\u2928\u2242\u0338\u2204\u2204\u{1D52B}\u2267\u0338\u2271\u2271\u2267\u0338\u2A7E\u0338\u2A7E\u0338\u2275\u226F\u226F\u21CE\u21AE\u2AF2\u220B\u22FC\u22FA\u220B\u045A\u21CD\u2266\u0338\u219A\u2025\u2270\u219A\u21AE\u2270\u2266\u0338\u2A7D\u0338\u2A7D\u0338\u226E\u2274\u226E\u22EA\u22EC\u2224\u{1D55F}\xAC\u2209\u22F9\u0338\u22F5\u0338\u2209\u22F7\u22F6\u220C\u220C\u22FE\u22FD\u2226\u2226\u2AFD\u20E5\u2202\u0338\u2A14\u2280\u22E0\u2AAF\u0338\u2280\u2AAF\u0338\u21CF\u219B\u2933\u0338\u219D\u0338\u219B\u22EB\u22ED\u2281\u22E1\u2AB0\u0338\u{1D4C3}\u2224\u2226\u2241\u2244\u2244\u2224\u2226\u22E2\u22E3\u2284\u2AC5\u0338\u2288\u2282\u20D2\u2288\u2AC5\u0338\u2281\u2AB0\u0338\u2285\u2AC6\u0338\u2289\u2283\u20D2\u2289\u2AC6\u0338\u2279\xF1\u2278\u22EA\u22EC\u22EB\u22ED\u03BD#\u2116\u2007\u22AD\u2904\u224D\u20D2\u22AC\u2265\u20D2>\u20D2\u29DE\u2902\u2264\u20D2<\u20D2\u22B4\u20D2\u2903\u22B5\u20D2\u223C\u20D2\u21D6\u2923\u2196\u2196\u2927\u24C8\xF3\u229B\u229A\xF4\u043E\u229D\u0151\u2A38\u2299\u29BC\u0153\u29BF\u{1D52C}\u02DB\xF2\u29C1\u29B5\u03A9\u222E\u21BA\u29BE\u29BB\u203E\u29C0\u014D\u03C9\u03BF\u29B6\u2296\u{1D560}\u29B7\u29B9\u2295\u2228\u21BB\u2A5D\u2134\u2134\xAA\xBA\u22B6\u2A56\u2A57\u2A5B\u2134\xF8\u2298\xF5\u2297\u2A36\xF6\u233D\u2225\xB6\u2225\u2AF3\u2AFD\u2202\u043F%.\u2030\u22A5\u2031\u{1D52D}\u03C6\u03D5\u2133\u260E\u03C0\u22D4\u03D6\u210F\u210E\u210F+\u2A23\u229E\u2A22\u2214\u2A25\u2A72\xB1\u2A26\u2A27\xB1\u2A15\u{1D561}\xA3\u227A\u2AB3\u2AB7\u227C\u2AAF\u227A\u2AB7\u227C\u2AAF\u2AB9\u2AB5\u22E8\u227E\u2032\u2119\u2AB5\u2AB9\u22E8\u220F\u232E\u2312\u2313\u221D\u221D\u227E\u22B0\u{1D4C5}\u03C8\u2008\u{1D52E}\u2A0C\u{1D562}\u2057\u{1D4C6}\u210D\u2A16?\u225F"\u21DB\u21D2\u291C\u290F\u2964\u223D\u0331\u0155\u221A\u29B3\u27E9\u2992\u29A5\u27E9\xBB\u2192\u2975\u21E5\u2920\u2933\u291E\u21AA\u21AC\u2945\u2974\u21A3\u219D\u291A\u2236\u211A\u290D\u2773}]\u298C\u298E\u2990\u0159\u0157\u2309}\u0440\u2937\u2969\u201D\u201D\u21B3\u211C\u211B\u211C\u211D\u25AD\xAE\u297D\u230B\u{1D52F}\u21C1\u21C0\u296C\u03C1\u03F1\u2192\u21A3\u21C1\u21C0\u21C4\u21CC\u21C9\u219D\u22CC\u02DA\u2253\u21C4\u21CC\u200F\u23B1\u23B1\u2AEE\u27ED\u21FE\u27E7\u2986\u{1D563}\u2A2E\u2A35)\u2994\u2A12\u21C9\u203A\u{1D4C7}\u21B1]\u2019\u2019\u22CC\u22CA\u25B9\u22B5\u25B8\u29CE\u2968\u211E\u015B\u201A\u227B\u2AB4\u2AB8\u0161\u227D\u2AB0\u015F\u015D\u2AB6\u2ABA\u22E9\u2A13\u227F\u0441\u22C5\u22A1\u2A66\u21D8\u2925\u2198\u2198\xA7;\u2929\u2216\u2216\u2736\u{1D530}\u2322\u266F\u0449\u0448\u2223\u2225\xAD\u03C3\u03C2\u03C2\u223C\u2A6A\u2243\u2243\u2A9E\u2AA0\u2A9D\u2A9F\u2246\u2A24\u2972\u2190\u2216\u2A33\u29E4\u2223\u2323\u2AAA\u2AAC\u2AAC\uFE00\u044C/\u29C4\u233F\u{1D564}\u2660\u2660\u2225\u2293\u2293\uFE00\u2294\u2294\uFE00\u228F\u2291\u228F\u2291\u2290\u2292\u2290\u2292\u25A1\u25A1\u25AA\u25AA\u2192\u{1D4C8}\u2216\u2323\u22C6\u2606\u2605\u03F5\u03D5\xAF\u2282\u2AC5\u2ABD\u2286\u2AC3\u2AC1\u2ACB\u228A\u2ABF\u2979\u2282\u2286\u2AC5\u228A\u2ACB\u2AC7\u2AD5\u2AD3\u227B\u2AB8\u227D\u2AB0\u2ABA\u2AB6\u22E9\u227F\u2211\u266A\u2283\xB9\xB2\xB3\u2AC6\u2ABE\u2AD8\u2287\u2AC4\u27C9\u2AD7\u297B\u2AC2\u2ACC\u228B\u2AC0\u2283\u2287\u2AC6\u228B\u2ACC\u2AC8\u2AD4\u2AD6\u21D9\u2926\u2199\u2199\u292A\xDF\u2316\u03C4\u23B4\u0165\u0163\u0442\u20DB\u2315\u{1D531}\u2234\u2234\u03B8\u03D1\u03D1\u2248\u223C\u2009\u2248\u223C\xFE\u02DC\xD7\u22A0\u2A31\u2A30\u222D\u2928\u22A4\u2336\u2AF1\u{1D565}\u2ADA\u2929\u2034\u2122\u25B5\u25BF\u25C3\u22B4\u225C\u25B9\u22B5\u25EC\u225C\u2A3A\u2A39\u29CD\u2A3B\u23E2\u{1D4C9}\u0446\u045B\u0167\u226C\u219E\u21A0\u21D1\u2963\xFA\u2191\u045E\u016D\xFB\u0443\u21C5\u0171\u296E\u297E\u{1D532}\xF9\u21BF\u21BE\u2580\u231C\u231C\u230F\u25F8\u016B\xA8\u0173\u{1D566}\u2191\u2195\u21BF\u21BE\u228E\u03C5\u03D2\u03C5\u21C8\u231D\u231D\u230E\u016F\u25F9\u{1D4CA}\u22F0\u0169\u25B5\u25B4\u21C8\xFC\u29A7\u21D5\u2AE8\u2AE9\u22A8\u299C\u03F5\u03F0\u2205\u03D5\u03D6\u221D\u2195\u03F1\u03C2\u228A\uFE00\u2ACB\uFE00\u228B\uFE00\u2ACC\uFE00\u03D1\u22B2\u22B3\u0432\u22A2\u2228\u22BB\u225A\u22EE||\u{1D533}\u22B2\u2282\u20D2\u2283\u20D2\u{1D567}\u221D\u22B3\u{1D4CB}\u2ACB\uFE00\u228A\uFE00\u2ACC\uFE00\u228B\uFE00\u299A\u0175\u2A5F\u2227\u2259\u2118\u{1D534}\u{1D568}\u2118\u2240\u2240\u{1D4CC}\u22C2\u25EF\u22C3\u25BD\u{1D535}\u27FA\u27F7\u03BE\u27F8\u27F5\u27FC\u22FB\u2A00\u{1D569}\u2A01\u2A02\u27F9\u27F6\u{1D4CD}\u2A06\u2A04\u25B3\u22C1\u22C0\xFD\u044F\u0177\u044B\xA5\u{1D536}\u0457\u{1D56A}\u{1D4CE}\u044E\xFF\u017A\u017E\u0437\u017C\u2128\u03B6\u{1D537}\u0436\u21DD\u{1D56B}\u{1D4CF}\u200D\u200C'];
    }
  });

  // node_modules/entities/dist/internal/decode-data-format.js
  function exactKey(text, nameStart, length) {
    return text.charCodeAt(nameStart) << 25 | text.charCodeAt(nameStart + 1) << 18 | text.charCodeAt(nameStart + length - 2) << 11 | CHAR_REMAP[text.charCodeAt(nameStart + length - 1)] << 5 | length;
  }
  function pairIndex(c0, c13) {
    return (c0 * 3 << 3 ^ c13) & PAIR_TABLE_SIZE - 1;
  }
  function bucketOne(key, buckets) {
    return (Math.imul(key, BUCKET_HASH_1) >>> 16) * buckets >>> 16;
  }
  function bucketTwo(key, buckets) {
    return (Math.imul(key, BUCKET_HASH_2) >>> 16) * buckets >>> 16;
  }
  function initDecodeData(packed) {
    const [data, values] = packed;
    const nameCount = data.charCodeAt(0) - HEADER_BIAS << 6 | data.charCodeAt(1) - HEADER_BIAS;
    const suffixesLength = data.charCodeAt(2) - HEADER_BIAS << 6 | data.charCodeAt(3) - HEADER_BIAS;
    const buckets = data.charCodeAt(4) - HEADER_BIAS << 6 | data.charCodeAt(5) - HEADER_BIAS;
    const metaStart = HEADER_LENGTH + suffixesLength;
    const choicesStart = metaStart + 2 * nameCount;
    const slotCount = 2 * buckets;
    const keys = new Int32Array(slotCount);
    const slotMidOff = new Uint16Array(slotCount);
    const slotValue = new Uint16Array(slotCount);
    const lengthBits = new Uint32Array(PAIR_TABLE_SIZE);
    const middleOffsets = /* @__PURE__ */ new Map();
    const middles = [];
    let name = "";
    let suffixOffset = HEADER_LENGTH;
    let valueOffset = 0;
    for (let index = 0; index < nameCount; index++) {
      const meta0 = data.charCodeAt(metaStart + 2 * index) - META_BIAS;
      const meta1 = data.charCodeAt(metaStart + 2 * index + 1) - META_BIAS;
      const prefixLength = meta0 & 31;
      const length = prefixLength + (meta1 & 31);
      const valueLength = (meta1 >> 5) + 1;
      name = name.slice(0, prefixLength) + data.slice(suffixOffset, suffixOffset + length - prefixLength);
      suffixOffset += length - prefixLength;
      const key = exactKey(name, 0, length);
      const choice = data.charCodeAt(choicesStart + Math.floor(index / CHOICE_BITS_PER_CHAR)) - HEADER_BIAS & 1 << index % CHOICE_BITS_PER_CHAR;
      let slot = 2 * (choice === 0 ? bucketOne : bucketTwo)(key, buckets);
      if (keys[slot] !== 0)
        slot += 1;
      keys[slot] = key;
      if (length > 4) {
        const middle = name.slice(2, length - 2);
        const existing = middleOffsets.get(middle);
        if (existing === void 0) {
          middleOffsets.set(middle, middles.length);
          slotMidOff[slot] = middles.length;
          for (let middleIndex = 0; middleIndex < middle.length; middleIndex += 2) {
            middles.push(middle.charCodeAt(middleIndex) | middle.charCodeAt(middleIndex + 1) << 16);
          }
        } else {
          slotMidOff[slot] = existing;
        }
      }
      const pair = pairIndex(name.charCodeAt(0), name.charCodeAt(1));
      lengthBits[pair] |= length <= 16 ? 1 << length - 2 : 32768;
      if ((meta0 & 32) !== 0) {
        lengthBits[pair] |= 1 << length - 2 + 16;
      }
      slotValue[slot] = valueOffset << 2 | valueLength - 1 | (meta0 & 32) >> 4;
      valueOffset += valueLength;
    }
    return {
      keys,
      buckets,
      slotMidOff,
      slotValue,
      values,
      lengthBits,
      middles: new Uint32Array(middles)
    };
  }
  var META_BIAS, HEADER_BIAS, HEADER_LENGTH, CHOICE_BITS_PER_CHAR, BUCKET_HASH_1, BUCKET_HASH_2, PAIR_TABLE_SIZE, CHAR_REMAP;
  var init_decode_data_format = __esm({
    "node_modules/entities/dist/internal/decode-data-format.js"() {
      init_esbuild_process_shim();
      META_BIAS = 35;
      HEADER_BIAS = 48;
      HEADER_LENGTH = 6;
      CHOICE_BITS_PER_CHAR = 6;
      BUCKET_HASH_1 = 2654435761;
      BUCKET_HASH_2 = 2246822507;
      PAIR_TABLE_SIZE = 1024;
      CHAR_REMAP = (() => {
        const remap = new Uint8Array(128);
        for (let code = 48; code <= 57; code++)
          remap[code] = code - 47;
        for (let code = 65; code <= 90; code++)
          remap[code] = code - 54;
        for (let code = 97; code <= 122; code++)
          remap[code] = code - 60;
        return remap;
      })();
    }
  });

  // node_modules/entities/dist/decode.js
  function isNumber2(code) {
    return code - CHAR_ZERO >>> 0 <= 9;
  }
  function isAlphaNumeric(code) {
    return isNumber2(code) || (code | TO_LOWER_BIT2) - CHAR_LOWER_A >>> 0 <= 25;
  }
  function isEntityInAttributeInvalidEnd2(code) {
    return code === CHAR_EQUALS || isAlphaNumeric(code);
  }
  function emitHtmlValue(packed) {
    const off = packed >> 2;
    return (packed & 1) === 0 ? htmlValues.charAt(off) : htmlValues.slice(off, off + (packed & 1) + 1);
  }
  function findSlotHtml(text, start, length) {
    const c0 = text.charCodeAt(start);
    const c13 = text.charCodeAt(start + 1);
    const c2 = text.charCodeAt(start + length - 2);
    const c3 = text.charCodeAt(start + length - 1);
    if ((c0 | c13 | c2 | c3) > 127)
      return -1;
    const key = c0 << 25 | c13 << 18 | c2 << 11 | CHAR_REMAP[c3] << 5 | length;
    let slot = 2 * ((Math.imul(key, BUCKET_HASH_1) >>> 16) * htmlBuckets >>> 16);
    for (let attempt = 0; ; attempt++) {
      if (htmlKeys[slot] === key && (length <= 4 || isMidMatchHtml(slot, text, start, length))) {
        return slot;
      }
      if (htmlKeys[slot + 1] === key && (length <= 4 || isMidMatchHtml(slot + 1, text, start, length))) {
        return slot + 1;
      }
      if (attempt === 1)
        return -1;
      slot = 2 * ((Math.imul(key, BUCKET_HASH_2) >>> 16) * htmlBuckets >>> 16);
    }
  }
  function isMidMatchHtml(slot, text, start, length) {
    let wordIndex = htmlSlotMidOff[slot];
    let index = start + 2;
    const end = start + length - 2;
    while (index + 1 < end) {
      if ((text.charCodeAt(index) | text.charCodeAt(index + 1) << 16) !== htmlMiddles[wordIndex++])
        return false;
      index += 2;
    }
    return index === end || text.charCodeAt(index) === (htmlMiddles[wordIndex] & 65535);
  }
  function unpackConsumed(packed) {
    const consumed = packed >>> NUMERIC_CONSUMED_SHIFT;
    return consumed === NUMERIC_CONSUMED_OVERFLOW ? longNumericConsumed : consumed;
  }
  function parseNumericEntity(input, offset, isStrict) {
    const inputLength = input.length;
    let index = offset;
    let codePoint = 0;
    let digitsStart;
    if ((input.charCodeAt(index) | TO_LOWER_BIT2) === CHAR_LOWER_X) {
      index += 1;
      digitsStart = index;
      while (index < inputLength) {
        const char = input.charCodeAt(index);
        if (char >= 128)
          break;
        const digit = numericDigits[char];
        if (digit <= 15) {
          codePoint = codePoint * 16 + digit;
          index++;
        } else {
          break;
        }
      }
    } else {
      digitsStart = index;
      while (index < inputLength) {
        const char = input.charCodeAt(index);
        if (char >= 128)
          break;
        const digit = numericDigits[char];
        if (digit <= 9) {
          codePoint = codePoint * 10 + digit;
          index++;
        } else {
          break;
        }
      }
    }
    if (index === digitsStart)
      return 0;
    if (codePoint > 1114111)
      codePoint = 1114112;
    let consumed = index - offset + 2;
    if (index < inputLength && input.charCodeAt(index) === CHAR_SEMI) {
      consumed += 1;
    } else if (isStrict) {
      return 0;
    }
    if (consumed >= NUMERIC_CONSUMED_OVERFLOW) {
      longNumericConsumed = consumed;
      consumed = NUMERIC_CONSUMED_OVERFLOW;
    }
    return consumed << NUMERIC_CONSUMED_SHIFT | codePoint;
  }
  function findLegacySlot(input, start, maxLength) {
    let legacy = htmlLengthBits[pairIndex(input.charCodeAt(start), input.charCodeAt(start + 1))] >>> 16 & 31;
    while (legacy !== 0) {
      const top = 31 - Math.clz32(legacy);
      legacy ^= 1 << top;
      if (top + 2 > maxLength)
        continue;
      const slot = findSlotHtml(input, start, top + 2);
      if (slot >= 0 && (htmlSlotValue[slot] & 2) !== 0) {
        return slot << 3 | top + 2;
      }
    }
    return -1;
  }
  function findLongClassMatch(input, start, mode) {
    const length = input.slice(start, start + 32).indexOf(";");
    if (length - 2 >>> 0 <= 29) {
      const slot = findSlotHtml(input, start, length);
      if (slot >= 0)
        return slot << 6 | length + 1;
    }
    if (mode !== DecodingMode2.Strict) {
      const packed = findLegacySlot(input, start, Math.min(31, input.length - start));
      if (packed >= 0) {
        const length2 = packed & 7;
        if (mode !== DecodingMode2.Attribute || start + length2 >= input.length || !isEntityInAttributeInvalidEnd2(input.charCodeAt(start + length2)))
          return packed >> 3 << 6 | length2;
      }
    }
    return -1;
  }
  function nextOffset(input, last) {
    if (last >= input.length)
      return -1;
    return input.charCodeAt(last) === CHAR_AMP ? last : input.indexOf("&", last);
  }
  function decodeHtmlText(input, mode) {
    const isLegacyAllowed = mode !== DecodingMode2.Strict;
    let offset = input.indexOf("&");
    if (offset < 0)
      return input;
    const inputLength = input.length;
    let result = "";
    let last = 0;
    do {
      const start = offset + 1;
      if (start + 1 >= inputLength)
        break;
      const c0 = input.charCodeAt(start);
      if (c0 === CHAR_AMP) {
        offset = start;
        continue;
      }
      if (c0 === CHAR_NUM) {
        const packed = parseNumericEntity(input, start + 1, !isLegacyAllowed);
        const consumed = unpackConsumed(packed);
        if (consumed === 0) {
          offset = input.indexOf("&", start);
        } else {
          if (last !== offset) {
            result += input.slice(last, offset);
          }
          result += codePointToString2(packed & NUMERIC_CODE_POINT_MASK);
          last = offset + consumed;
          offset = nextOffset(input, last);
        }
        continue;
      }
      const bits = htmlLengthBits[pairIndex(c0, input.charCodeAt(start + 1))];
      if ((bits & 32768) !== 0) {
        const packed = findLongClassMatch(input, start, mode);
        if (packed >= 0) {
          if (last !== offset)
            result += input.slice(last, offset);
          result += emitHtmlValue(htmlSlotValue[packed >> 6]);
          last = start + (packed & 63);
          offset = nextOffset(input, last);
        } else {
          offset = input.indexOf("&", start);
        }
        continue;
      }
      let probed = bits & 32767;
      let matched = -1;
      while (probed !== 0) {
        const low = probed & -probed;
        probed ^= low;
        const length = 33 - Math.clz32(low);
        const end = start + length;
        if (end > inputLength)
          break;
        const isTerminated = end < inputLength && input.charCodeAt(end) === CHAR_SEMI;
        if (!(isTerminated || isLegacyAllowed && (bits >>> length + 14 & 1) !== 0))
          continue;
        const slot = findSlotHtml(input, start, length);
        if (slot < 0)
          continue;
        if (isTerminated) {
          matched = slot << 6 | 32 | length + 1;
          break;
        }
        if ((htmlSlotValue[slot] & 2) !== 0) {
          matched = slot << 6 | length;
        }
      }
      if (matched >= 0) {
        const length = matched & 31;
        if ((matched & 32) !== 0 || mode !== DecodingMode2.Attribute || start + length >= inputLength || !isEntityInAttributeInvalidEnd2(input.charCodeAt(start + length))) {
          if (last !== offset)
            result += input.slice(last, offset);
          result += emitHtmlValue(htmlSlotValue[matched >> 6]);
          last = start + length;
          offset = nextOffset(input, last);
          continue;
        }
      }
      offset = input.indexOf("&", start + 1);
    } while (offset >= 0);
    return result + input.slice(last);
  }
  function decodeHTMLAttribute(htmlAttribute) {
    return decodeHtmlText(htmlAttribute, DecodingMode2.Attribute);
  }
  var CHAR_AMP, CHAR_NUM, CHAR_SEMI, CHAR_EQUALS, CHAR_ZERO, CHAR_LOWER_A, CHAR_LOWER_X, CHAR_UPPER_A, TO_LOWER_BIT2, DecodingMode2, htmlDecode, htmlKeys, htmlBuckets, htmlSlotMidOff, htmlLengthBits, htmlMiddles, htmlSlotValue, htmlValues, NUMERIC_CONSUMED_SHIFT, NUMERIC_CODE_POINT_MASK, NUMERIC_CONSUMED_OVERFLOW, longNumericConsumed, numericDigits;
  var init_decode2 = __esm({
    "node_modules/entities/dist/decode.js"() {
      init_esbuild_process_shim();
      init_decode_codepoint2();
      init_decode_data_html2();
      init_decode_data_format();
      CHAR_AMP = 38;
      CHAR_NUM = 35;
      CHAR_SEMI = 59;
      CHAR_EQUALS = 61;
      CHAR_ZERO = 48;
      CHAR_LOWER_A = 97;
      CHAR_LOWER_X = 120;
      CHAR_UPPER_A = 65;
      TO_LOWER_BIT2 = 32;
      (function(DecodingMode3) {
        DecodingMode3[DecodingMode3["Legacy"] = 0] = "Legacy";
        DecodingMode3[DecodingMode3["Strict"] = 1] = "Strict";
        DecodingMode3[DecodingMode3["Attribute"] = 2] = "Attribute";
      })(DecodingMode2 || (DecodingMode2 = {}));
      htmlDecode = /* @__PURE__ */ initDecodeData(htmlDecodeData);
      htmlKeys = /* @__PURE__ */ (() => htmlDecode.keys)();
      htmlBuckets = /* @__PURE__ */ (() => htmlDecode.buckets)();
      htmlSlotMidOff = /* @__PURE__ */ (() => htmlDecode.slotMidOff)();
      htmlLengthBits = /* @__PURE__ */ (() => htmlDecode.lengthBits)();
      htmlMiddles = /* @__PURE__ */ (() => htmlDecode.middles)();
      htmlSlotValue = /* @__PURE__ */ (() => htmlDecode.slotValue)();
      htmlValues = /* @__PURE__ */ (() => htmlDecode.values)();
      NUMERIC_CONSUMED_SHIFT = 21;
      NUMERIC_CODE_POINT_MASK = 2097151;
      NUMERIC_CONSUMED_OVERFLOW = 2047;
      longNumericConsumed = 0;
      numericDigits = /* @__PURE__ */ (() => {
        const digits = new Uint8Array(128).fill(255);
        for (let digit = 0; digit < 10; digit++) {
          digits[CHAR_ZERO + digit] = digit;
        }
        for (let digit = 0; digit < 6; digit++) {
          digits[CHAR_UPPER_A + digit] = digit + 10;
          digits[CHAR_LOWER_A + digit] = digit + 10;
        }
        return digits;
      })();
    }
  });

  // node_modules/entities/dist/escape.js
  function getEscape(char) {
    return char === 34 ? "&quot;" : char === 38 ? "&amp;" : char === 39 ? "&apos;" : char === 60 ? "&lt;" : char === 62 ? "&gt;" : "&nbsp;";
  }
  function isXmlEscapable(code) {
    return code >= 128 || code >= 32 && code < 64 && (XML_BITSET_VALUE >>> code & 1) === 1;
  }
  function encodeXML(input) {
    const { length } = input;
    let out;
    let last = 0;
    let index = 0;
    while (index < length) {
      const char = input.charCodeAt(index);
      if (!isXmlEscapable(char)) {
        const bound = Math.min(index + 32, length);
        let next = index + 1;
        while (next < bound && !isXmlEscapable(input.charCodeAt(next))) {
          next++;
        }
        if (next < bound) {
          index = next;
          continue;
        }
        if (next >= length)
          break;
        xmlEncodeRegex.lastIndex = next;
        if (!xmlEncodeRegex.test(input))
          break;
        index = xmlEncodeRegex.lastIndex - 1;
        continue;
      }
      if (out === void 0)
        out = input.substring(0, index);
      else if (last !== index)
        out += input.substring(last, index);
      if (char < 64) {
        out += getEscape(char);
        last = index += 1;
        continue;
      }
      const cp = input.codePointAt(index);
      out += `&#${cp};`;
      if (cp !== char)
        index++;
      last = index += 1;
    }
    if (out === void 0)
      return input;
    if (last < length)
      out += input.substr(last);
    return out;
  }
  function escapeWithRegex(re, data) {
    re.lastIndex = 0;
    if (!re.test(data))
      return data;
    let out = "";
    let last = 0;
    do {
      const index = re.lastIndex - 1;
      if (last !== index)
        out += data.substring(last, index);
      const char = data.charCodeAt(index);
      out += getEscape(char);
      last = index + 1;
    } while (re.test(data));
    return out + data.substring(last);
  }
  function escapeAttribute(data) {
    return escapeWithRegex(attributeEscapeRegex, data);
  }
  function escapeText(data) {
    return escapeWithRegex(textEscapeRegex, data);
  }
  var XML_BITSET_VALUE, xmlEncodeRegex, attributeEscapeRegex, textEscapeRegex;
  var init_escape = __esm({
    "node_modules/entities/dist/escape.js"() {
      init_esbuild_process_shim();
      XML_BITSET_VALUE = 1342177476;
      xmlEncodeRegex = /["&'<>\u0080-\uFFFF]/g;
      attributeEscapeRegex = /["&<>\u{A0}]/gu;
      textEscapeRegex = /[&<>\u{A0}]/gu;
    }
  });

  // node_modules/entities/dist/index.js
  var EntityLevel, EncodingMode;
  var init_dist3 = __esm({
    "node_modules/entities/dist/index.js"() {
      init_esbuild_process_shim();
      init_decode2();
      init_escape();
      (function(EntityLevel2) {
        EntityLevel2[EntityLevel2["XML"] = 0] = "XML";
        EntityLevel2[EntityLevel2["HTML"] = 1] = "HTML";
      })(EntityLevel || (EntityLevel = {}));
      (function(EncodingMode2) {
        EncodingMode2[EncodingMode2["UTF8"] = 0] = "UTF8";
        EncodingMode2[EncodingMode2["ASCII"] = 1] = "ASCII";
        EncodingMode2[EncodingMode2["Extensive"] = 2] = "Extensive";
        EncodingMode2[EncodingMode2["Attribute"] = 3] = "Attribute";
        EncodingMode2[EncodingMode2["Text"] = 4] = "Text";
      })(EncodingMode || (EncodingMode = {}));
    }
  });

  // node_modules/dom-serializer/dist/foreign-names.js
  var elementNames, attributeNames;
  var init_foreign_names = __esm({
    "node_modules/dom-serializer/dist/foreign-names.js"() {
      init_esbuild_process_shim();
      elementNames = new Map("altGlyph altGlyphDef altGlyphItem animateColor animateMotion animateTransform clipPath feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile feTurbulence foreignObject glyphRef linearGradient radialGradient textPath".split(" ").map((name) => [name.toLowerCase(), name]));
      attributeNames = new Map("definitionURL attributeName attributeType baseFrequency baseProfile calcMode clipPathUnits diffuseConstant edgeMode filterUnits glyphRef gradientTransform gradientUnits kernelMatrix kernelUnitLength keyPoints keySplines keyTimes lengthAdjust limitingConeAngle markerHeight markerUnits markerWidth maskContentUnits maskUnits numOctaves pathLength patternContentUnits patternTransform patternUnits pointsAtX pointsAtY pointsAtZ preserveAlpha preserveAspectRatio primitiveUnits refX refY repeatCount repeatDur requiredExtensions requiredFeatures specularConstant specularExponent spreadMethod startOffset stdDeviation stitchTiles surfaceScale systemLanguage tableValues targetX targetY textLength viewBox viewTarget xChannelSelector yChannelSelector zoomAndPan".split(" ").map((name) => [name.toLowerCase(), name]));
    }
  });

  // node_modules/dom-serializer/dist/index.js
  function render(node, options = {}) {
    let nodes = "length" in node ? node : [node];
    const first = nodes.length === 1 ? nodes[0] : void 0;
    if (first?.type === Root) {
      nodes = first.children;
    }
    if (nodes.length === 0)
      return "";
    const xmlMode = options.xmlMode ?? false;
    return renderChildren(nodes, options, xmlMode);
  }
  function renderChildren(nodes, options, mode) {
    let output = "";
    let index = 0;
    let close = "";
    let stack;
    let htmlAnnotations;
    while (true) {
      siblings: while (index < nodes.length) {
        const node = nodes[index++];
        switch (node.type) {
          case Tag:
          case Script:
          case Style: {
            const element = node;
            let xmlMode = mode;
            if (typeof xmlMode === "string") {
              if (xmlMode === "foreign") {
                element.name = elementNames.get(element.name) ?? element.name;
              }
              const parent = element.parent;
              if (parent) {
                if (options.xmlMode === "foreign") {
                  if (foreignModeIntegrationPoints.has(parent.name)) {
                    xmlMode = false;
                  }
                } else if (xmlMode === "foreign") {
                  switch (parent.name) {
                    case "foreignObject":
                    case "desc":
                    case "title": {
                      xmlMode = false;
                    }
                  }
                } else if (mathIntegrationPoints.has(parent.name) && // `mglyph` and `malignmark` stay MathML there
                element.name !== "mglyph" && element.name !== "malignmark") {
                  xmlMode = false;
                } else if (parent.name === "annotation-xml") {
                  if (element.name === "svg") {
                    xmlMode = "foreign";
                  } else {
                    let isHtml = htmlAnnotations?.get(parent);
                    if (isHtml === void 0) {
                      isHtml = hasHtmlEncoding(parent.attribs, options);
                      if (parent.children.length > 1) {
                        htmlAnnotations ?? (htmlAnnotations = /* @__PURE__ */ new Map());
                        htmlAnnotations.set(parent, isHtml);
                      }
                    }
                    if (isHtml)
                      xmlMode = false;
                  }
                }
              }
            }
            if (!xmlMode && foreignElements.has(element.name)) {
              xmlMode = element.name === "math" && options.xmlMode !== "foreign" ? "math" : "foreign";
            }
            const { name, children } = element;
            const isVoid = !xmlMode && voidElements2.has(name);
            let tag = `<${name}${formatAttributes(element.attribs, options, xmlMode)}`;
            if (children.length === 0 && (xmlMode ? options.selfClosingTags !== false || // `</br>` would be parsed as another `<br>`, also in foreign content
            xmlMode !== true && name === "br" : options.selfClosingTags && isVoid)) {
              tag += xmlMode ? "/>" : " />";
            } else {
              tag += ">";
              if (children.length === 1 && children[0].type === Text) {
                tag += renderText(children[0], options, xmlMode);
                if (!isVoid)
                  tag += `</${name}>`;
              } else if (children.length > 0) {
                const end = isVoid ? "" : `</${name}>`;
                if (index < nodes.length) {
                  stack = { nodes, index, mode, close, parent: stack };
                  close = end;
                } else {
                  close = end + close;
                }
                nodes = children;
                index = 0;
                mode = xmlMode;
              } else if (!isVoid) {
                tag += `</${name}>`;
              }
            }
            output += tag;
            continue siblings;
          }
          case Root: {
            if (index < nodes.length) {
              stack = { nodes, index, mode, close, parent: stack };
              close = "";
            }
            nodes = node.children;
            index = 0;
            continue siblings;
          }
          default: {
            output += renderNode(node, options, mode);
          }
        }
      }
      output += close;
      if (!stack)
        return output;
      ({ nodes, index, mode, close, parent: stack } = stack);
    }
  }
  function renderNode(node, options, xmlMode) {
    switch (node.type) {
      case Directive: {
        return `<${node.data}>`;
      }
      case Comment: {
        return `<!--${node.data}-->`;
      }
      case CDATA: {
        return `<![CDATA[${node.children[0].data}]]>`;
      }
      case Text: {
        return renderText(node, options, xmlMode);
      }
    }
  }
  function renderText(element, options, xmlMode) {
    const data = element.data || "";
    if ((options.encodeEntities ?? options.decodeEntities) !== false && !(!xmlMode && element.parent && unencodedElements.has(element.parent.name))) {
      return (xmlMode || options.encodeEntities !== "utf8" ? encodeXML : escapeText)(data);
    }
    return data;
  }
  function replaceQuotes(value) {
    return value.replaceAll('"', "&quot;");
  }
  function hasHtmlEncoding(attributes, options) {
    for (const key in attributes) {
      if (!Object.hasOwn(attributes, key) || key.toLowerCase() !== "encoding") {
        continue;
      }
      let value = String(attributes[key]);
      if ((options.encodeEntities ?? options.decodeEntities) === false) {
        value = decodeHTMLAttribute(value);
      }
      return value === "text/html" || value === "application/xhtml+xml" || reHtmlEncoding.test(value);
    }
    return false;
  }
  function formatAttributes(attributes, options, xmlMode) {
    if (!attributes)
      return "";
    const encode = (options.encodeEntities ?? options.decodeEntities) === false ? replaceQuotes : xmlMode || options.encodeEntities !== "utf8" ? encodeXML : escapeAttribute;
    const isForeign = typeof xmlMode === "string";
    const isShowEmpty = !!(options.emptyAttrs ?? xmlMode);
    let result = "";
    for (const key in attributes) {
      if (!Object.hasOwn(attributes, key))
        continue;
      const value = attributes[key];
      const k = isForeign ? attributeNames.get(key) ?? key : key;
      result += !isShowEmpty && (value == null || value === "") ? ` ${k}` : ` ${k}="${encode(value == null ? "" : String(value))}"`;
    }
    return result;
  }
  var unencodedElements, voidElements2, foreignElements, foreignModeIntegrationPoints, mathIntegrationPoints, reHtmlEncoding, dist_default;
  var init_dist4 = __esm({
    "node_modules/dom-serializer/dist/index.js"() {
      init_esbuild_process_shim();
      init_dist();
      init_dist3();
      init_foreign_names();
      unencodedElements = new Set("style script xmp iframe noembed noframes plaintext".split(" "));
      voidElements2 = new Set("area base basefont br col command embed frame hr img input isindex keygen link meta param source track wbr".split(" "));
      foreignElements = /* @__PURE__ */ new Set(["svg", "math"]);
      foreignModeIntegrationPoints = new Set("mi mo mn ms mtext annotation-xml foreignObject desc title".split(" "));
      mathIntegrationPoints = /* @__PURE__ */ new Set(["mi", "mo", "mn", "ms", "mtext"]);
      reHtmlEncoding = /^(?:text\/html|application\/xhtml\+xml)$/i;
      dist_default = render;
    }
  });

  // node_modules/domutils/dist/stringify.js
  function getOuterHTML(node, options) {
    return dist_default(node, options);
  }
  function getInnerHTML(node, options) {
    return hasChildren(node) ? node.children.map((node2) => getOuterHTML(node2, options)).join("") : "";
  }
  var init_stringify = __esm({
    "node_modules/domutils/dist/stringify.js"() {
      init_esbuild_process_shim();
      init_dist4();
      init_dist2();
    }
  });

  // node_modules/domutils/dist/feeds.js
  var MEDIA_NUMBERS;
  var init_feeds = __esm({
    "node_modules/domutils/dist/feeds.js"() {
      init_esbuild_process_shim();
      MEDIA_NUMBERS = [
        ["fileSize", Number.parseInt],
        ["bitrate", Number.parseFloat],
        ["framerate", Number.parseFloat],
        ["samplingrate", Number.parseFloat],
        ["channels", Number.parseInt],
        ["duration", Number.parseFloat],
        ["height", Number.parseInt],
        ["width", Number.parseInt]
      ];
    }
  });

  // node_modules/domutils/dist/helpers.js
  var DocumentPosition;
  var init_helpers = __esm({
    "node_modules/domutils/dist/helpers.js"() {
      init_esbuild_process_shim();
      (function(DocumentPosition2) {
        DocumentPosition2[DocumentPosition2["DISCONNECTED"] = 1] = "DISCONNECTED";
        DocumentPosition2[DocumentPosition2["PRECEDING"] = 2] = "PRECEDING";
        DocumentPosition2[DocumentPosition2["FOLLOWING"] = 4] = "FOLLOWING";
        DocumentPosition2[DocumentPosition2["CONTAINS"] = 8] = "CONTAINS";
        DocumentPosition2[DocumentPosition2["CONTAINED_BY"] = 16] = "CONTAINED_BY";
      })(DocumentPosition || (DocumentPosition = {}));
    }
  });

  // node_modules/domutils/dist/manipulation.js
  function removeElement(element) {
    if (element.prev)
      element.prev.next = element.next;
    if (element.next)
      element.next.prev = element.prev;
    if (element.parent) {
      const childs = element.parent.children;
      const childsIndex = childs.lastIndexOf(element);
      if (childsIndex !== -1) {
        childs.splice(childsIndex, 1);
      }
    }
    element.next = null;
    element.prev = null;
    element.parent = null;
  }
  function isInclusiveAncestor(node, target) {
    if (!("children" in node))
      return node === target;
    let list = node.children;
    let index = 0;
    let pending;
    for (let current = target; current !== null && current !== node.parent; current = current.parent) {
      if (current === node)
        return true;
      if (index === list.length) {
        const next = pending?.pop();
        if (next === void 0)
          return false;
        list = next;
        index = 0;
      }
      const descendant = list[index++];
      if ("children" in descendant && descendant.children.length > 0) {
        if (index === list.length) {
          list = descendant.children;
          index = 0;
        } else {
          pending ?? (pending = []);
          pending.push(descendant.children);
        }
      }
    }
    return false;
  }
  function appendChild(parent, child) {
    if (isInclusiveAncestor(child, parent))
      return;
    removeElement(child);
    child.next = null;
    child.parent = parent;
    parent.children.push(child);
    if (parent.children.length > 1) {
      const sibling = parent.children[parent.children.length - 2];
      sibling.next = child;
      child.prev = sibling;
    } else {
      child.prev = null;
    }
  }
  function append(element, next) {
    if (isInclusiveAncestor(next, element))
      return;
    removeElement(next);
    const { parent } = element;
    const currentNext = element.next;
    next.next = currentNext;
    next.prev = element;
    element.next = next;
    next.parent = parent;
    if (currentNext) {
      currentNext.prev = next;
      if (parent) {
        const childs = parent.children;
        childs.splice(childs.lastIndexOf(currentNext), 0, next);
      }
    } else if (parent) {
      parent.children.push(next);
    }
  }
  function prepend(element, previous) {
    if (isInclusiveAncestor(previous, element))
      return;
    removeElement(previous);
    const { parent } = element;
    if (parent) {
      const childs = parent.children;
      childs.splice(childs.indexOf(element), 0, previous);
    }
    if (element.prev) {
      element.prev.next = previous;
    }
    previous.parent = parent;
    previous.prev = element.prev;
    previous.next = element;
    element.prev = previous;
  }
  var init_manipulation = __esm({
    "node_modules/domutils/dist/manipulation.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/domutils/dist/index.js
  var init_dist5 = __esm({
    "node_modules/domutils/dist/index.js"() {
      init_esbuild_process_shim();
      init_feeds();
      init_helpers();
      init_legacy();
      init_manipulation();
      init_querying();
      init_stringify();
      init_traversal();
    }
  });

  // node_modules/htmlparser2/dist/index.js
  var init_dist6 = __esm({
    "node_modules/htmlparser2/dist/index.js"() {
      init_esbuild_process_shim();
      init_Parser();
      init_dist();
      init_dist5();
    }
  });

  // src/dom.ts
  function parseDOM(string, options) {
    if (!options) {
      options = {
        decodeEntities: true,
        lowerCaseTags: true,
        xmlMode: true
      };
    }
    let out = null;
    const handler = new DomHandler(function(error, parsedDOM) {
      if (error) {
        throw error;
      } else {
        out = parsedDOM;
      }
    });
    const parser = new Parser(handler, options);
    parser.write(string);
    parser.end();
    return out;
  }
  function createElement(tagName, attribs) {
    return new Element(tagName.toLowerCase(), attribs ?? {});
  }
  function lastChild(parent) {
    const children = parent.children;
    if (children) {
      return children[children.length - 1];
    }
    return null;
  }
  function nextNode(node) {
    const first = firstChild(node);
    if (first) {
      return first;
    } else {
      let next = nextSibling(node);
      if (next) {
        return next;
      } else {
        let parent = node.parent;
        while (parent) {
          next = nextSibling(parent);
          if (next) {
            return next;
          }
          parent = parent.parent;
        }
        return null;
      }
    }
  }
  function nodeNextBranch(node) {
    let next = nextSibling(node);
    if (next) {
      return next;
    } else {
      let p = node.parent;
      while (p) {
        if (next = nextSibling(p)) {
          return next;
        }
        p = p.parent;
      }
      return null;
    }
  }
  function normalizeDOM(element, skip) {
    if (skip == null) {
      skip = {};
    }
    if (element.name && skip[element.name]) {
      return;
    }
    if ((element.children != null ? element.children.length : 0) > 0) {
      for (const each of element.children.slice()) {
        if (each.type === ElementType.Text) {
          removeElement2(each);
        } else {
          normalizeDOM(each, skip);
        }
      }
    }
  }
  function prettyDOM(element, skip, trimEmpty, indent) {
    if (skip == null) {
      skip = {};
    }
    if (trimEmpty == null) {
      trimEmpty = {};
    }
    if (indent == null) {
      indent = "\n";
    }
    if (element.name && skip[element.name]) {
      return;
    }
    if (element.children.length > 0) {
      const childIndent = indent + "  ";
      for (const each of element.children.slice()) {
        prepend(asChild(each), asChild(createTextNode(childIndent)));
        prettyDOM(each, skip, trimEmpty, childIndent);
      }
      append(asChild(lastChild(element)), asChild(createTextNode(indent)));
    }
  }
  var asChild, asParent, asAny, createTextNode, cloneNode2, appendChild2, removeElement2, firstChild, nextSibling, getElementById2, getElementsByTagName2, hexReferences, getInnerHTML2, getOuterHTML2;
  var init_dom = __esm({
    "src/dom.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_dist();
      init_dist6();
      init_dist2();
      init_dist5();
      asChild = (node) => node;
      asParent = (node) => node;
      asAny = (node) => node;
      createTextNode = (text) => new Text2(text);
      cloneNode2 = (node) => cloneNode(asChild(node), true);
      appendChild2 = (parent, child) => appendChild(asParent(parent), asChild(child));
      removeElement2 = (element) => removeElement(asChild(element));
      firstChild = (parent) => parent.children != null ? parent.children[0] : void 0;
      nextSibling = (node) => node.next;
      getElementById2 = (id, element, _recurse) => getElementById(id, asAny(element));
      getElementsByTagName2 = (name, element, recurse, limit) => getElementsByTagName(name, asAny(element), recurse, limit);
      hexReferences = (html) => html.replace(/&#(\d+);/g, (_m, code) => `&#x${Number(code).toString(16).toUpperCase()};`);
      getInnerHTML2 = (node, options) => hexReferences(getInnerHTML(asChild(node), options));
      getOuterHTML2 = (node, options) => hexReferences(getOuterHTML(asChild(node), options));
    }
  });

  // src/attributed-string-from-bml.ts
  function fromInlineBMLString(inlineBMLString) {
    let result = null;
    const handler = new DomHandler((error, dom) => {
      if (error) {
        return console.log(error);
      } else {
        return result = fromInlineBML(dom);
      }
    });
    const parser = new Parser(
      handler,
      {
        decodeEntities: true,
        lowerCaseTags: true
      }
    );
    parser.write(inlineBMLString);
    parser.end();
    return result;
  }
  function fromInlineBML(domArray) {
    if (domArray.length === 0) {
      new AttributedString();
    }
    if (domArray.length === 1 && domArray[0].type === ElementType.Text) {
      return new AttributedString(domArray[0].data);
    } else {
      const attributedString = new AttributedString();
      for (const each of domArray) {
        addDOMNodeToAttributedString(each, attributedString);
      }
      return attributedString;
    }
  }
  function validateInlineBML(inlineBMLContainer) {
    const end = nodeNextBranch(inlineBMLContainer);
    let each = nextNode(inlineBMLContainer);
    while (each !== end) {
      const tagName = each.name;
      if (tagName) {
        assert(bmlTags[tagName], `Unexpected tagName '${tagName}' in 'P'`);
      }
      each = nextNode(each);
    }
  }
  function inlineBMLToText(inlineBMLContainer) {
    if (inlineBMLContainer) {
      const end = nodeNextBranch(inlineBMLContainer);
      let each = nextNode(inlineBMLContainer);
      const text = [];
      while (each !== end) {
        const { type } = each;
        if (type === ElementType.Text) {
          text.push(each.data);
        } else if (type === ElementType.Tag && !firstChild(each)) {
          const tagName = each.name;
          if (tagName === "br") {
            text.push(AttributedString.LineSeparatorCharacter);
          } else if (tagName === "img") {
            text.push(AttributedString.ObjectReplacementCharacter);
          }
        }
        each = nextNode(each);
      }
      return text.join("");
    } else {
      return "";
    }
  }
  var addDOMNodeToAttributedString;
  var init_attributed_string_from_bml = __esm({
    "src/attributed-string-from-bml.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_attributed_string();
      init_attributed_string_bml_tags();
      init_item_serializer();
      init_dist();
      init_dist6();
      init_dist2();
      init_util();
      init_dom();
      addDOMNodeToAttributedString = function(node, attributedString) {
        const {
          type
        } = node;
        if (type === ElementType.Text) {
          return attributedString.appendText(new AttributedString(ItemSerializer.replaceParagraphBreaks(node.data, "")));
        } else if (type === ElementType.Tag) {
          const tagStart = attributedString.getLength();
          let each = firstChild(node);
          if (each) {
            while (each) {
              addDOMNodeToAttributedString(each, attributedString);
              each = each.next;
            }
            if (bmlTags[node.name]) {
              return attributedString.addAttributeInRange(node.name, node.attribs, tagStart, attributedString.getLength() - tagStart);
            }
          } else if (bmlTags[node.name]) {
            if (node.name === "br") {
              const lineBreak = new AttributedString(AttributedString.LineSeparatorCharacter);
              lineBreak.addAttributeInRange("br", node.attribs, 0, 1);
              return attributedString.appendText(lineBreak);
            } else if (node.name === "img") {
              const image = new AttributedString(AttributedString.ObjectReplacementCharacter);
              image.addAttributeInRange("img", node.attribs, 0, 1);
              return attributedString.appendText(image);
            }
          }
        }
      };
    }
  });

  // src/attributed-string-to-bml.ts
  function toInlineBMLString(attributedString) {
    const p = createElement("p");
    toInlineBMLInContainer(attributedString, p);
    return getInnerHTML2(
      p,
      {
        decodeEntities: true,
        xmlMode: true
      }
    );
  }
  function toInlineBMLInContainer(attributedString, container) {
    const nodeRanges = calculateInitialNodeRanges(attributedString);
    const nodeRangeStack = [
      {
        start: 0,
        end: attributedString.getLength(),
        node: container
      }
    ];
    return buildFragmentFromNodeRanges(nodeRanges, nodeRangeStack);
  }
  var calculateInitialNodeRanges, seekTagRangeEnd, compareNodeRanges, buildFragmentFromNodeRanges;
  var init_attributed_string_to_bml = __esm({
    "src/attributed-string-to-bml.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_attributed_string();
      init_attributed_string_bml_tags();
      init_dist();
      init_util();
      init_dom();
      calculateInitialNodeRanges = function(attributedString) {
        let nodeRanges = [];
        if (attributedString.runBuffer) {
          const tagsToRanges = {};
          let runLocation = 0;
          let runBuffer = 0;
          for (const run of attributedString.getRuns()) {
            for (const attributeName in run.attributes) {
              const attributeValue = run.attributes[attributeName];
              let nodeRange = tagsToRanges[attributeName];
              if (!nodeRange || nodeRange.end <= runLocation) {
                let element;
                if (bmlTags[attributeName]) {
                  element = createElement(attributeName);
                  if (typeof attributeValue === "string") {
                    element.attribs["value"] = attributeValue;
                  } else if (isObject(attributeValue)) {
                    const attributeRecord = attributeValue;
                    for (const attrName in attributeRecord) {
                      element.attribs[attrName] = attributeRecord[attrName].toString();
                    }
                  }
                } else {
                  element = createElement("span");
                  element.attribs[attributeName] = String(attributeValue);
                }
                nodeRange = {
                  node: element,
                  start: runLocation,
                  end: seekTagRangeEnd(attributeName, attributeValue, runBuffer, runLocation, attributedString)
                };
                tagsToRanges[attributeName] = nodeRange;
                nodeRanges.push(nodeRange);
              }
            }
            const text = run.getString();
            if (text !== AttributedString.ObjectReplacementCharacter && text !== AttributedString.LineSeparatorCharacter) {
              nodeRanges.push({
                start: runLocation,
                end: runLocation + run.getLength(),
                node: createTextNode(text)
              });
            }
            runLocation += run.getLength();
            runBuffer++;
          }
          nodeRanges.sort(compareNodeRanges);
        } else {
          const string = attributedString.getString();
          nodeRanges = [{
            start: 0,
            end: string.length,
            node: createTextNode(string)
          }];
        }
        return nodeRanges;
      };
      seekTagRangeEnd = function(tagName, seekTagAttributes, runBuffer, runLocation, attributedString) {
        const attributeRuns = attributedString.getRuns();
        const end = attributeRuns.length;
        for (; ; ) {
          const run = attributeRuns[runBuffer++];
          const runTagAttributes = run.attributes[tagName];
          const equalAttributes = runTagAttributes === seekTagAttributes || deepEqual(runTagAttributes, seekTagAttributes);
          if (!equalAttributes) {
            return runLocation;
          } else if (runBuffer === end) {
            return runLocation + run.getLength();
          }
          runLocation += run.getLength();
        }
      };
      compareNodeRanges = function(a, b) {
        if (a.start < b.start) {
          return -1;
        } else if (a.start > b.start) {
          return 1;
        } else if (a.end !== b.end) {
          return b.end - a.end;
        } else {
          const aNodeType = a.node.type;
          const bNodeType = b.node.type;
          if (aNodeType !== bNodeType) {
            if (aNodeType === ElementType.Text) {
              return 1;
            } else if (bNodeType === ElementType.Text) {
              return -1;
            } else {
              const aTagName = a.node.name;
              const bTagName = b.node.name;
              if (aTagName < bTagName) {
                return -1;
              } else if (aTagName > bTagName) {
                return 1;
              } else {
                return 0;
              }
            }
          } else {
            return 0;
          }
        }
      };
      buildFragmentFromNodeRanges = function(nodeRanges, nodeRangeStack) {
        let i = 0;
        while (i < nodeRanges.length) {
          const range = nodeRanges[i++];
          let parentRange = nodeRangeStack.pop();
          while (nodeRangeStack.length && parentRange.end <= range.start) {
            parentRange = nodeRangeStack.pop();
          }
          if (range.end > parentRange.end) {
            const splitStart = range;
            const splitEnd = {
              end: splitStart.end,
              start: parentRange.end,
              node: cloneNode2(splitStart.node)
            };
            splitStart.end = parentRange.end;
            let j = nodeRanges.indexOf(parentRange);
            while (compareNodeRanges(nodeRanges[j], splitEnd) < 0) {
              j++;
            }
            nodeRanges.splice(j, 0, splitEnd);
          }
          appendChild2(parentRange.node, range.node);
          nodeRangeStack.push(parentRange);
          nodeRangeStack.push(range);
        }
        return nodeRangeStack[0].node;
      };
    }
  });

  // src/attributed-string.ts
  var _AttributedString, AttributedString;
  var init_attributed_string = __esm({
    "src/attributed-string.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_run_buffer();
      init_attributed_string_from_bml();
      init_attributed_string_to_bml();
      _AttributedString = class _AttributedString {
        /*
        Section: Creating
        */
        // Public: Create a new AttributedString with the given text.
        //
        // - `text` Text content for the AttributedString.
        constructor(text) {
          if (text == null) {
            text = "";
          }
          if (text instanceof _AttributedString) {
            this.string = text.getString();
            this.runBuffer = text.runBuffer != null ? text.runBuffer.clone() : void 0;
          } else {
            this.string = text;
          }
        }
        get length() {
          return this.string.length;
        }
        // Public: Return a clone of this AttributedString. The attributes are
        // shallow copied.
        clone(location, length) {
          if (location == null) {
            location = 0;
          }
          if (length == null) {
            length = -1;
          }
          if (length === -1) {
            length = this.getLength() - location;
          }
          if (length === 0) {
            return new _AttributedString();
          } else {
            const clone = new _AttributedString(this.string.substr(location, length));
            if (this.runBuffer) {
              const slice = this.runBuffer.sliceSpansToRange(location, length);
              const insertRuns = [];
              this.runBuffer.iterateRuns(slice.spanIndex, slice.count, (run) => {
                insertRuns.push(run.clone());
              });
              clone._getRunIndex().replaceSpansFromLocation(0, insertRuns);
            }
            return clone;
          }
        }
        getString() {
          return this.string.toString();
        }
        getLength() {
          return this.string.length;
        }
        substring(start, end) {
          return this.string.substring(start, end);
        }
        substr(start, length) {
          return this.string.substr(start, length);
        }
        charAt(position) {
          return this.string.charAt(position);
        }
        charCodeAt(position) {
          return this.string.charCodeAt(position);
        }
        // Public: Delete characters and attributes in range.
        //
        // - `location` Range start character index.
        // - `length` Range length.
        deleteRange(location, length) {
          if (!length) {
            return;
          }
          this.replaceRange(location, length, "");
        }
        // Public: Insert text into the string.
        //
        // - `location` Location to insert at.
        // - `text` text to insert.
        insertText(location, text) {
          if (!text.length) {
            return;
          }
          this.replaceRange(location, 0, text);
        }
        // Public: Append text to the end of the string.
        //
        // - `text` text to insert.
        appendText(text) {
          this.insertText(this.string.length, text);
        }
        // Public: Replace existing text range with new text.
        //
        // - `location` Replace range start character index.
        // - `length` Replace range length.
        // - `text` text to insert.
        replaceRange(location, length, text) {
          let insertString;
          let textRunBuffer;
          if (length === -1) {
            length = this.getLength() - location;
          }
          if (text instanceof _AttributedString) {
            insertString = text.string;
            if (this.runBuffer) {
              textRunBuffer = text._getRunIndex();
            } else {
              textRunBuffer = text.runBuffer;
            }
          } else {
            insertString = text;
          }
          this.string = this.string.substr(0, location) + insertString + this.string.substr(location + length);
          if (this.runBuffer != null) {
            this.runBuffer.replaceRange(location, length, insertString);
          }
          if (textRunBuffer && text.length) {
            if (this.runBuffer) {
              this.setAttributesInRange({}, location, text.length);
            }
            const insertRuns = [];
            textRunBuffer.iterateRuns(0, textRunBuffer.getRunCount(), (run) => {
              insertRuns.push(run.clone());
            });
            this._getRunIndex().replaceSpansFromLocation(location, insertRuns);
          }
        }
        /*
        Section: Attributes
        */
        _getRunIndex() {
          let runBuffer = this.runBuffer;
          if (!runBuffer) {
            this.runBuffer = runBuffer = new RunBuffer();
            this.runBuffer.insertString(0, this.string.toString());
          }
          return runBuffer;
        }
        getRuns() {
          if (this.runBuffer) {
            return this.runBuffer.getRuns();
          } else {
            return [];
          }
        }
        getFirstOccuranceOfAttribute(attribute, effectiveRange, longestEffectiveRange) {
          for (const eachRun of this.getRuns()) {
            if (eachRun.attributes[attribute] != null) {
              return this.getAttributeAtIndex(attribute, eachRun.getLocation(), effectiveRange, longestEffectiveRange);
            }
          }
          return null;
        }
        // Public: Returns an {Object} with keys for each attribute at the given
        // character index, and by reference the range over which the
        // attributes apply.
        //
        // - `index` The character index.
        // - `effectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to effective range of the attributes.
        // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to longest effective range of the attributes.
        getAttributesAtIndex(index, effectiveRange, longestEffectiveRange) {
          if (index >= this.length) {
            throw new Error(`Invalide character index: ${index}`);
          }
          if (this.runBuffer) {
            return this.runBuffer.getAttributesAtIndex(index, effectiveRange, longestEffectiveRange);
          } else {
            if (effectiveRange) {
              effectiveRange.location = 0;
              effectiveRange.length = this.length;
            }
            if (longestEffectiveRange) {
              longestEffectiveRange.location = 0;
              longestEffectiveRange.length = this.length;
            }
            return {};
          }
        }
        // Public: Returns the value for an attribute with a given name of the
        // character at a given character index, and by reference the range over which
        // the attribute applies.
        //
        // - `attribute` Attribute {String} name.
        // - `index` The character index.
        // - `effectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to effective range of the attribute.
        // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to longest effective range of the attribute.
        getAttributeAtIndex(attribute, index, effectiveRange, longestEffectiveRange) {
          if (index >= this.length) {
            throw new Error(`Invalide character index: ${index}`);
          }
          if (this.runBuffer) {
            return this.runBuffer.getAttributeAtIndex(attribute, index, effectiveRange, longestEffectiveRange);
          } else {
            if (effectiveRange) {
              effectiveRange.location = 0;
              effectiveRange.length = this.length;
            }
            if (longestEffectiveRange) {
              longestEffectiveRange.location = 0;
              longestEffectiveRange.length = this.length;
            }
            return void 0;
          }
        }
        // Sets the attributes for the characters in the given range to the
        // given attributes. Replacing any existing attributes in the range.
        //
        // - `attributes` {Object} with keys and values for each attribute
        // - `index` Start character index.
        // - `length` Range length.
        setAttributesInRange(attributes, index, length) {
          this._getRunIndex().setAttributesInRange(attributes, index, length);
        }
        // Public: Adds an attribute to the characters in the given range.
        //
        // - `attribute` The {String} attribute name.
        // - `value` The attribute value.
        // - `index` Start character index.
        // - `length` Range length.
        addAttributeInRange(attribute, value, index, length) {
          this._getRunIndex().addAttributeInRange(attribute, value, index, length);
        }
        // Public: Adds attributes to the characters in the given range.
        //
        // - `attributes` {Object} with keys and values for each attribute
        // - `index` Start index.
        // - `length` Range length.
        addAttributesInRange(attributes, index, length) {
          this._getRunIndex().addAttributesInRange(attributes, index, length);
        }
        // Public: Removes the attribute from the given range.
        //
        // - `attribute` The {String} attribute name
        // - `index` Start character index.
        // - `length` Range length.
        removeAttributeInRange(attribute, index, length) {
          if (this.runBuffer) {
            this.runBuffer.removeAttributeInRange(attribute, index, length);
          }
        }
        /*
        Section: Extracting a Substring
        */
        // Public: Returns an {AttributedString} object consisting of the characters
        // and attributes within a given range in the receiver.
        //
        // - `location` (optional) Range start character index. Defaults to 0.
        // - `length` (optional) Range length. Defaults to end of string.
        attributedSubstringFromRange(location, length) {
          if (location == null) {
            location = 0;
          }
          if (length == null) {
            length = -1;
          }
          return this.clone(location, length);
        }
        /*
        Section: Inline BML (delegates to the sibling conversion modules)
        */
        toInlineBMLString() {
          return toInlineBMLString(this);
        }
        toInlineBMLInContainer(container) {
          return toInlineBMLInContainer(this, container);
        }
        static fromInlineBMLString(inlineBMLString) {
          return fromInlineBMLString(inlineBMLString);
        }
        static fromInlineBML(domArray) {
          return fromInlineBML(domArray);
        }
        static validateInlineBML(inlineBMLContainer) {
          validateInlineBML(inlineBMLContainer);
        }
        static inlineBMLToText(inlineBMLContainer) {
          return inlineBMLToText(inlineBMLContainer);
        }
        /*
        Section: Debug
        */
        // Public: Returns debug string for this item.
        toString() {
          if (this.runBuffer) {
            return this.runBuffer.toString();
          } else if (this.string) {
            return `(${this.string})`;
          } else {
            return "";
          }
        }
      };
      _AttributedString.ObjectReplacementCharacter = "\uFFFC";
      _AttributedString.LineSeparatorCharacter = "\u2028";
      AttributedString = _AttributedString;
    }
  });

  // node_modules/string-hash/index.js
  var require_string_hash = __commonJS({
    "node_modules/string-hash/index.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      function hash(str) {
        var hash2 = 5381, i = str.length;
        while (i) {
          hash2 = hash2 * 33 ^ str.charCodeAt(--i);
        }
        return hash2 >>> 0;
      }
      module.exports = hash;
    }
  });

  // src/date-time-parser.js
  var require_date_time_parser = __commonJS({
    "src/date-time-parser.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      var peg$SyntaxError = class extends SyntaxError {
        constructor(message, expected, found, location) {
          super(message);
          this.expected = expected;
          this.found = found;
          this.location = location;
          this.name = "SyntaxError";
        }
        format(sources) {
          let str = "Error: " + this.message;
          if (this.location) {
            let src = null;
            const st = sources.find((s2) => s2.source === this.location.source);
            if (st) {
              src = st.text.split(/\r\n|\n|\r/g);
            }
            const s = this.location.start;
            const offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
            const loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
            if (src) {
              const e = this.location.end;
              const filler = "".padEnd(offset_s.line.toString().length, " ");
              const line = src[s.line - 1];
              const last = s.line === e.line ? e.column : line.length + 1;
              const hatLen = last - s.column || 1;
              str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + "".padEnd(s.column - 1, " ") + "".padEnd(hatLen, "^");
            } else {
              str += "\n at " + loc;
            }
          }
          return str;
        }
        static buildMessage(expected, found) {
          function hex(ch) {
            return ch.codePointAt(0).toString(16).toUpperCase();
          }
          const nonPrintable = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? new RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
          function unicodeEscape(s) {
            if (nonPrintable) {
              return s.replace(nonPrintable, (ch) => "\\u{" + hex(ch) + "}");
            }
            return s;
          }
          function escape2(s, special) {
            return unicodeEscape(s.replace(special, "\\$&").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (ch) => "\\x0" + hex(ch)).replace(/[\x10-\x1F\x7F-\x9F]/g, (ch) => "\\x" + hex(ch)));
          }
          function literalEscape(s) {
            return escape2(s, /[\\"]/g);
          }
          function classEscape(s) {
            return escape2(s, /[\\\]^-]/g);
          }
          const DESCRIBE_EXPECTATION_FNS = {
            literal(expectation) {
              return '"' + literalEscape(expectation.text) + '"';
            },
            class(expectation) {
              const escapedParts = expectation.parts.map(
                (part) => Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part)
              );
              return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]" + (expectation.unicode ? "u" : "");
            },
            any() {
              return "any character";
            },
            end() {
              return "end of input";
            },
            other(expectation) {
              return expectation.description;
            }
          };
          function describeExpectation(expectation) {
            return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
          }
          function describeExpected(expected2) {
            const descriptions = expected2.map(describeExpectation);
            descriptions.sort();
            if (descriptions.length > 0) {
              let j = 1;
              for (let i = 1; i < descriptions.length; i++) {
                if (descriptions[i - 1] !== descriptions[i]) {
                  descriptions[j] = descriptions[i];
                  j++;
                }
              }
              descriptions.length = j;
            }
            switch (descriptions.length) {
              case 1:
                return descriptions[0];
              case 2:
                return descriptions[0] + " or " + descriptions[1];
              default:
                return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
            }
          }
          function describeFound(found2) {
            return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
          }
          return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
        }
      };
      function peg$parse(input, options) {
        options = options !== void 0 ? options : {};
        const peg$FAILED = {};
        const peg$source = options.grammarSource;
        const peg$startRuleFunctions = {
          DateTimeExpression: peg$parseDateTimeExpression,
          Time: peg$parseTime,
          Duration: peg$parseDuration
        };
        let peg$startRuleFunction = peg$parseDateTimeExpression;
        const peg$c0 = ":";
        const peg$c1 = "-";
        const peg$c2 = "now";
        const peg$c3 = "yesterday";
        const peg$c4 = "today";
        const peg$c5 = "tomorrow";
        const peg$c6 = "this";
        const peg$c7 = "next";
        const peg$c8 = "last";
        const peg$c9 = "january";
        const peg$c10 = "jan";
        const peg$c11 = "february";
        const peg$c12 = "feb";
        const peg$c13 = "march";
        const peg$c14 = "mar";
        const peg$c15 = "april";
        const peg$c16 = "apr";
        const peg$c17 = "may";
        const peg$c18 = "june";
        const peg$c19 = "jun";
        const peg$c20 = "july";
        const peg$c21 = "jul";
        const peg$c22 = "august";
        const peg$c23 = "aug";
        const peg$c24 = "september";
        const peg$c25 = "sep";
        const peg$c26 = "october";
        const peg$c27 = "oct";
        const peg$c28 = "november";
        const peg$c29 = "nov";
        const peg$c30 = "december";
        const peg$c31 = "dec";
        const peg$c32 = "monday";
        const peg$c33 = "mont";
        const peg$c34 = "mon";
        const peg$c35 = "tuesday";
        const peg$c36 = "tue";
        const peg$c37 = "wednesday";
        const peg$c38 = "wed";
        const peg$c39 = "thursday";
        const peg$c40 = "thu";
        const peg$c41 = "friday";
        const peg$c42 = "fri";
        const peg$c43 = "saturday";
        const peg$c44 = "sat";
        const peg$c45 = "sunday";
        const peg$c46 = "sun";
        const peg$c47 = "at";
        const peg$c48 = "pm";
        const peg$c49 = "am";
        const peg$c50 = "milliseconds";
        const peg$c51 = "millisecond";
        const peg$c52 = "ms";
        const peg$c53 = "seconds";
        const peg$c54 = "second";
        const peg$c55 = "sec";
        const peg$c56 = "sa";
        const peg$c57 = "su";
        const peg$c58 = "s";
        const peg$c59 = "minutes";
        const peg$c60 = "minute";
        const peg$c61 = "mins";
        const peg$c62 = "min";
        const peg$c63 = "mo";
        const peg$c64 = "ma";
        const peg$c65 = "m";
        const peg$c66 = "hours";
        const peg$c67 = "hour";
        const peg$c68 = "h";
        const peg$c69 = "days";
        const peg$c70 = "day";
        const peg$c71 = "de";
        const peg$c72 = "d";
        const peg$c73 = "weeks";
        const peg$c74 = "week";
        const peg$c75 = "we";
        const peg$c76 = "w";
        const peg$c77 = "months";
        const peg$c78 = "month";
        const peg$c79 = "oc";
        const peg$c80 = "o";
        const peg$c81 = "quarters";
        const peg$c82 = "quarter";
        const peg$c83 = "q";
        const peg$c84 = "years";
        const peg$c85 = "year";
        const peg$c86 = "y";
        const peg$e0 = peg$literalExpectation(":", false);
        const peg$e1 = peg$literalExpectation("-", false);
        const peg$e2 = peg$classExpectation([["0", "9"]], false, false, false);
        const peg$e3 = peg$literalExpectation("now", true);
        const peg$e4 = peg$literalExpectation("yesterday", true);
        const peg$e5 = peg$literalExpectation("today", true);
        const peg$e6 = peg$literalExpectation("tomorrow", true);
        const peg$e7 = peg$literalExpectation("this", true);
        const peg$e8 = peg$literalExpectation("next", true);
        const peg$e9 = peg$literalExpectation("last", true);
        const peg$e10 = peg$literalExpectation("january", true);
        const peg$e11 = peg$literalExpectation("jan", true);
        const peg$e12 = peg$literalExpectation("february", true);
        const peg$e13 = peg$literalExpectation("feb", true);
        const peg$e14 = peg$literalExpectation("march", true);
        const peg$e15 = peg$literalExpectation("mar", true);
        const peg$e16 = peg$literalExpectation("april", true);
        const peg$e17 = peg$literalExpectation("apr", true);
        const peg$e18 = peg$literalExpectation("may", true);
        const peg$e19 = peg$literalExpectation("june", true);
        const peg$e20 = peg$literalExpectation("jun", true);
        const peg$e21 = peg$literalExpectation("july", true);
        const peg$e22 = peg$literalExpectation("jul", true);
        const peg$e23 = peg$literalExpectation("august", true);
        const peg$e24 = peg$literalExpectation("aug", true);
        const peg$e25 = peg$literalExpectation("september", true);
        const peg$e26 = peg$literalExpectation("sep", true);
        const peg$e27 = peg$literalExpectation("october", true);
        const peg$e28 = peg$literalExpectation("oct", true);
        const peg$e29 = peg$literalExpectation("november", true);
        const peg$e30 = peg$literalExpectation("nov", true);
        const peg$e31 = peg$literalExpectation("december", true);
        const peg$e32 = peg$literalExpectation("dec", true);
        const peg$e33 = peg$literalExpectation("monday", true);
        const peg$e34 = peg$literalExpectation("mont", true);
        const peg$e35 = peg$literalExpectation("mon", true);
        const peg$e36 = peg$literalExpectation("tuesday", true);
        const peg$e37 = peg$literalExpectation("tue", true);
        const peg$e38 = peg$literalExpectation("wednesday", true);
        const peg$e39 = peg$literalExpectation("wed", true);
        const peg$e40 = peg$literalExpectation("thursday", true);
        const peg$e41 = peg$literalExpectation("thu", true);
        const peg$e42 = peg$literalExpectation("friday", true);
        const peg$e43 = peg$literalExpectation("fri", true);
        const peg$e44 = peg$literalExpectation("saturday", true);
        const peg$e45 = peg$literalExpectation("sat", true);
        const peg$e46 = peg$literalExpectation("sunday", true);
        const peg$e47 = peg$literalExpectation("sun", true);
        const peg$e48 = peg$literalExpectation("at", true);
        const peg$e49 = peg$literalExpectation("pm", true);
        const peg$e50 = peg$literalExpectation("am", true);
        const peg$e51 = peg$classExpectation(["+", "-"], false, false, false);
        const peg$e52 = peg$literalExpectation("milliseconds", true);
        const peg$e53 = peg$literalExpectation("millisecond", true);
        const peg$e54 = peg$literalExpectation("ms", true);
        const peg$e55 = peg$literalExpectation("seconds", true);
        const peg$e56 = peg$literalExpectation("second", true);
        const peg$e57 = peg$literalExpectation("sec", true);
        const peg$e58 = peg$literalExpectation("sa", true);
        const peg$e59 = peg$literalExpectation("su", true);
        const peg$e60 = peg$literalExpectation("s", true);
        const peg$e61 = peg$literalExpectation("minutes", true);
        const peg$e62 = peg$literalExpectation("minute", true);
        const peg$e63 = peg$literalExpectation("mins", true);
        const peg$e64 = peg$literalExpectation("min", true);
        const peg$e65 = peg$literalExpectation("mo", true);
        const peg$e66 = peg$literalExpectation("ma", true);
        const peg$e67 = peg$literalExpectation("m", true);
        const peg$e68 = peg$literalExpectation("hours", true);
        const peg$e69 = peg$literalExpectation("hour", true);
        const peg$e70 = peg$literalExpectation("h", true);
        const peg$e71 = peg$literalExpectation("days", true);
        const peg$e72 = peg$literalExpectation("day", true);
        const peg$e73 = peg$literalExpectation("de", true);
        const peg$e74 = peg$literalExpectation("d", true);
        const peg$e75 = peg$literalExpectation("weeks", true);
        const peg$e76 = peg$literalExpectation("week", true);
        const peg$e77 = peg$literalExpectation("we", true);
        const peg$e78 = peg$literalExpectation("w", true);
        const peg$e79 = peg$literalExpectation("months", true);
        const peg$e80 = peg$literalExpectation("month", true);
        const peg$e81 = peg$literalExpectation("oc", true);
        const peg$e82 = peg$literalExpectation("o", true);
        const peg$e83 = peg$literalExpectation("quarters", true);
        const peg$e84 = peg$literalExpectation("quarter", true);
        const peg$e85 = peg$literalExpectation("q", true);
        const peg$e86 = peg$literalExpectation("years", true);
        const peg$e87 = peg$literalExpectation("year", true);
        const peg$e88 = peg$literalExpectation("y", true);
        const peg$e89 = peg$otherExpectation("integer");
        const peg$e90 = peg$classExpectation([" ", "	", "\n", "\r"], false, false, false);
        function peg$f0(dateTime, time, durations) {
          if (!dateTime) {
            dateTime = currentMoment();
          }
          var result = options.moment(dateTime);
          if (time) {
            result = result.startOf("day");
            result.add(time);
          }
          durations.forEach(function(each) {
            result.add(each[0]);
          });
          return result;
        }
        function peg$f1(year, month, day) {
          if (month) {
            month = month[1];
          } else {
            month = 0;
          }
          if (day) {
            day = day[1];
          } else {
            day = 1;
          }
          return options.moment([year[0], month, day]);
        }
        function peg$f2(year) {
          return parseInt(year.join(""), 10);
        }
        function peg$f3(month) {
          return parseInt(month.join(""), 10) - 1;
        }
        function peg$f4(day) {
          return parseInt(day.join(""), 10);
        }
        function peg$f5() {
          return currentMoment();
        }
        function peg$f6() {
          return currentMoment().startOf("day").subtract(1, "day");
        }
        function peg$f7() {
          return currentMoment().startOf("day");
        }
        function peg$f8() {
          return currentMoment().startOf("day").add(1, "day");
        }
        function peg$f9(specifier, month, day) {
          if (day == void 0) {
            day = 1;
          }
          if (!specifier || specifier == "this") {
            return currentMoment().startOf("day").month(month).date(day);
          } else if (specifier == "next") {
            return currentMoment().startOf("day").month(month).date(day).add(1, "year");
          } else if (specifier == "last") {
            return currentMoment().startOf("day").month(month).date(day).subtract(1, "year");
          }
        }
        function peg$f10(specifier) {
          return specifier.toLowerCase();
        }
        function peg$f11(specifier, day) {
          if (!specifier || specifier == "this") {
            return currentMoment().startOf("day").isoWeekday(day);
          } else if (specifier == "next") {
            return currentMoment().startOf("day").isoWeekday(day).add(1, "week");
          } else if (specifier == "last") {
            return currentMoment().startOf("day").isoWeekday(day).subtract(1, "week");
          }
        }
        function peg$f12(specifier, durationUnit) {
          var durationStart = durationUnit;
          if (durationStart == "weeks") {
            durationStart = "isoweeks";
          }
          if (specifier == "this") {
            return currentMoment().startOf(durationStart);
          } else if (specifier == "next") {
            return currentMoment().startOf(durationStart).add(1, durationUnit);
          } else if (specifier == "last") {
            return currentMoment().startOf(durationStart).subtract(1, durationUnit);
          }
        }
        function peg$f13() {
          return "mon";
        }
        function peg$f14(hours, period) {
          if (period == "pm") {
            hours += 12;
          }
          return options.moment.duration({ hours });
        }
        function peg$f15(hours, minutes, seconds, milliseconds, period) {
          if (period == "pm") {
            hours += 12;
          }
          if (seconds) {
            seconds = seconds[1];
          } else {
            seconds = 0;
          }
          if (milliseconds) {
            milliseconds = milliseconds[1];
          } else {
            milliseconds = 0;
          }
          return options.moment.duration({
            hours,
            minutes: minutes[1],
            seconds,
            milliseconds
          });
        }
        function peg$f16(period) {
          return period.toLowerCase();
        }
        function peg$f17(adjust, quantity, durationUnit) {
          if (adjust == "-") {
            quantity *= -1;
          }
          return options.moment.duration(quantity, durationUnit);
        }
        function peg$f18() {
          return "milliseconds";
        }
        function peg$f19() {
          return "seconds";
        }
        function peg$f20() {
          return "minutes";
        }
        function peg$f21() {
          return "hours";
        }
        function peg$f22() {
          return "days";
        }
        function peg$f23() {
          return "weeks";
        }
        function peg$f24() {
          return "months";
        }
        function peg$f25() {
          return "quarters";
        }
        function peg$f26() {
          return "years";
        }
        function peg$f27() {
          return parseInt(text(), 10);
        }
        function peg$f28(whitespace) {
          return whitespace.join("");
        }
        let peg$currPos = options.peg$currPos | 0;
        let peg$savedPos = peg$currPos;
        const peg$posDetailsCache = [{ line: 1, column: 1 }];
        let peg$maxFailPos = peg$currPos;
        let peg$maxFailExpected = options.peg$maxFailExpected || [];
        let peg$silentFails = options.peg$silentFails | 0;
        let peg$resultsCache = /* @__PURE__ */ new Map();
        let peg$result;
        let peg$charCode;
        if (options.startRule) {
          if (!(options.startRule in peg$startRuleFunctions)) {
            throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
          }
          peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
        }
        function text() {
          return input.substring(peg$savedPos, peg$currPos);
        }
        function offset() {
          return peg$savedPos;
        }
        function range() {
          return {
            source: peg$source,
            start: peg$savedPos,
            end: peg$currPos
          };
        }
        function location() {
          return peg$computeLocation(peg$savedPos, peg$currPos);
        }
        function expected(description, location2) {
          location2 = location2 !== void 0 ? location2 : peg$computeLocation(peg$savedPos, peg$currPos);
          throw peg$buildStructuredError(
            [peg$otherExpectation(description)],
            input.substring(peg$savedPos, peg$currPos),
            location2
          );
        }
        function error(message, location2) {
          location2 = location2 !== void 0 ? location2 : peg$computeLocation(peg$savedPos, peg$currPos);
          throw peg$buildSimpleError(message, location2);
        }
        function peg$getUnicode(pos = peg$currPos) {
          const cp = input.codePointAt(pos);
          if (cp === void 0) {
            return "";
          }
          return String.fromCodePoint(cp);
        }
        function peg$literalExpectation(text2, ignoreCase) {
          return { type: "literal", text: text2, ignoreCase };
        }
        function peg$classExpectation(parts, inverted, ignoreCase, unicode) {
          return { type: "class", parts, inverted, ignoreCase, unicode };
        }
        function peg$anyExpectation() {
          return { type: "any" };
        }
        function peg$endExpectation() {
          return { type: "end" };
        }
        function peg$otherExpectation(description) {
          return { type: "other", description };
        }
        function peg$computePosDetails(pos) {
          let details = peg$posDetailsCache[pos];
          let p;
          if (details) {
            return details;
          } else {
            if (pos >= peg$posDetailsCache.length) {
              p = peg$posDetailsCache.length - 1;
            } else {
              p = pos;
              while (!peg$posDetailsCache[--p]) {
              }
            }
            details = peg$posDetailsCache[p];
            details = {
              line: details.line,
              column: details.column
            };
            while (p < pos) {
              if (input.charCodeAt(p) === 10) {
                details.line++;
                details.column = 1;
              } else {
                details.column++;
              }
              p++;
            }
            peg$posDetailsCache[pos] = details;
            return details;
          }
        }
        function peg$computeLocation(startPos, endPos, offset2) {
          const startPosDetails = peg$computePosDetails(startPos);
          const endPosDetails = peg$computePosDetails(endPos);
          const res = {
            source: peg$source,
            start: {
              offset: startPos,
              line: startPosDetails.line,
              column: startPosDetails.column
            },
            end: {
              offset: endPos,
              line: endPosDetails.line,
              column: endPosDetails.column
            }
          };
          if (offset2 && peg$source && typeof peg$source.offset === "function") {
            res.start = peg$source.offset(res.start);
            res.end = peg$source.offset(res.end);
          }
          return res;
        }
        function peg$fail(expected2) {
          if (peg$currPos < peg$maxFailPos) {
            return;
          }
          if (peg$currPos > peg$maxFailPos) {
            peg$maxFailPos = peg$currPos;
            peg$maxFailExpected = [];
          }
          peg$maxFailExpected.push(expected2);
        }
        function peg$buildSimpleError(message, location2) {
          return new peg$SyntaxError(message, null, null, location2);
        }
        function peg$buildStructuredError(expected2, found, location2) {
          return new peg$SyntaxError(
            peg$SyntaxError.buildMessage(expected2, found),
            expected2,
            found,
            location2
          );
        }
        function peg$parseDateTimeExpression() {
          let s0, s1, s2, s3, s4, s5, s6, s7, s8;
          const key = peg$currPos * 20 + 0;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseDate();
          if (s1 === peg$FAILED) {
            s1 = null;
          }
          s2 = peg$parse_();
          s3 = peg$parseTime();
          if (s3 === peg$FAILED) {
            s3 = null;
          }
          s4 = peg$parse_();
          s5 = [];
          for (; ; ) {
            s6 = peg$currPos;
            s7 = peg$parseDuration();
            if (s7 !== peg$FAILED) {
              s8 = peg$parse_();
              s7 = [s7, s8];
              s6 = s7;
            } else {
              peg$currPos = s6;
              s6 = peg$FAILED;
            }
            if (s6 === peg$FAILED) {
              break;
            }
            s5.push(s6);
          }
          peg$savedPos = s0;
          s0 = peg$f0(s1, s3, s5);
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseDate() {
          let s0;
          const key = peg$currPos * 20 + 1;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$parseAbsoluteDate();
          if (s0 === peg$FAILED) {
            s0 = peg$parseRelativeDate();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseAbsoluteDate() {
          let s0, s1, s2, s3, s4, s5, s6, s7, s8, s9;
          const key = peg$currPos * 20 + 2;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$currPos;
          s2 = peg$parseYear();
          if (s2 !== peg$FAILED) {
            s3 = peg$parse_();
            s4 = peg$currPos;
            peg$silentFails++;
            s5 = peg$parseDurationUnit();
            peg$silentFails--;
            if (s5 === peg$FAILED) {
              s4 = void 0;
            } else {
              peg$currPos = s4;
              s4 = peg$FAILED;
            }
            if (s4 !== peg$FAILED) {
              s5 = peg$parse_();
              s6 = peg$currPos;
              peg$silentFails++;
              s7 = peg$parsePeriod();
              peg$silentFails--;
              if (s7 === peg$FAILED) {
                s6 = void 0;
              } else {
                peg$currPos = s6;
                s6 = peg$FAILED;
              }
              if (s6 !== peg$FAILED) {
                s7 = peg$parse_();
                s8 = peg$currPos;
                peg$silentFails++;
                if (input.charCodeAt(peg$currPos) === 58) {
                  s9 = peg$c0;
                  peg$currPos++;
                } else {
                  s9 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e0);
                  }
                }
                peg$silentFails--;
                if (s9 === peg$FAILED) {
                  s8 = void 0;
                } else {
                  peg$currPos = s8;
                  s8 = peg$FAILED;
                }
                if (s8 !== peg$FAILED) {
                  s2 = [s2, s3, s4, s5, s6, s7, s8];
                  s1 = s2;
                } else {
                  peg$currPos = s1;
                  s1 = peg$FAILED;
                }
              } else {
                peg$currPos = s1;
                s1 = peg$FAILED;
              }
            } else {
              peg$currPos = s1;
              s1 = peg$FAILED;
            }
          } else {
            peg$currPos = s1;
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$currPos;
            if (input.charCodeAt(peg$currPos) === 45) {
              s3 = peg$c1;
              peg$currPos++;
            } else {
              s3 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e1);
              }
            }
            if (s3 !== peg$FAILED) {
              s4 = peg$parseMonthNumber();
              if (s4 !== peg$FAILED) {
                s3 = [s3, s4];
                s2 = s3;
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            } else {
              peg$currPos = s2;
              s2 = peg$FAILED;
            }
            if (s2 === peg$FAILED) {
              s2 = null;
            }
            s3 = peg$currPos;
            if (input.charCodeAt(peg$currPos) === 45) {
              s4 = peg$c1;
              peg$currPos++;
            } else {
              s4 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e1);
              }
            }
            if (s4 !== peg$FAILED) {
              s5 = peg$parseDayNumberOfMonth();
              if (s5 !== peg$FAILED) {
                s4 = [s4, s5];
                s3 = s4;
              } else {
                peg$currPos = s3;
                s3 = peg$FAILED;
              }
            } else {
              peg$currPos = s3;
              s3 = peg$FAILED;
            }
            if (s3 === peg$FAILED) {
              s3 = null;
            }
            peg$savedPos = s0;
            s0 = peg$f1(s1, s2, s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseYear() {
          let s0, s1, s2;
          const key = peg$currPos * 20 + 3;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = input.charAt(peg$currPos);
            if (peg$charCode = s2.charCodeAt(0), peg$charCode >= 48 && peg$charCode <= 57) {
              peg$currPos++;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          if (s1.length < 1) {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f2(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseMonthNumber() {
          let s0, s1, s2;
          const key = peg$currPos * 20 + 4;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = input.charAt(peg$currPos);
            if (peg$charCode = s2.charCodeAt(0), peg$charCode >= 48 && peg$charCode <= 57) {
              peg$currPos++;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          if (s1.length < 1) {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f3(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseDayNumberOfMonth() {
          let s0, s1, s2;
          const key = peg$currPos * 20 + 5;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = input.charAt(peg$currPos);
            if (peg$charCode = s2.charCodeAt(0), peg$charCode >= 48 && peg$charCode <= 57) {
              peg$currPos++;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          if (s1.length < 1) {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f4(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseRelativeDate() {
          let s0, s1;
          const key = peg$currPos * 20 + 6;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = input.substr(peg$currPos, 3);
          if (s1.toLowerCase() === peg$c2) {
            peg$currPos += 3;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e3);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f5();
          }
          s0 = s1;
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            s1 = input.substr(peg$currPos, 9);
            if (s1.toLowerCase() === peg$c3) {
              peg$currPos += 9;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e4);
              }
            }
            if (s1 !== peg$FAILED) {
              peg$savedPos = s0;
              s1 = peg$f6();
            }
            s0 = s1;
            if (s0 === peg$FAILED) {
              s0 = peg$currPos;
              s1 = input.substr(peg$currPos, 5);
              if (s1.toLowerCase() === peg$c4) {
                peg$currPos += 5;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e5);
                }
              }
              if (s1 !== peg$FAILED) {
                peg$savedPos = s0;
                s1 = peg$f7();
              }
              s0 = s1;
              if (s0 === peg$FAILED) {
                s0 = peg$currPos;
                s1 = input.substr(peg$currPos, 8);
                if (s1.toLowerCase() === peg$c5) {
                  peg$currPos += 8;
                } else {
                  s1 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e6);
                  }
                }
                if (s1 !== peg$FAILED) {
                  peg$savedPos = s0;
                  s1 = peg$f8();
                }
                s0 = s1;
                if (s0 === peg$FAILED) {
                  s0 = peg$parseRelativeMonth();
                  if (s0 === peg$FAILED) {
                    s0 = peg$parseRelativeDayOfWeek();
                    if (s0 === peg$FAILED) {
                      s0 = peg$parseRelativeDuration();
                    }
                  }
                }
              }
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseRelativeMonth() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 20 + 7;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseRelativeSpecifier();
          if (s1 === peg$FAILED) {
            s1 = null;
          }
          s2 = peg$parse_();
          s3 = peg$parseMonthName();
          if (s3 !== peg$FAILED) {
            s4 = peg$parse_();
            s5 = peg$parseDayNumberOfMonth();
            if (s5 === peg$FAILED) {
              s5 = null;
            }
            peg$savedPos = s0;
            s0 = peg$f9(s1, s3, s5);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseRelativeSpecifier() {
          let s0, s1;
          const key = peg$currPos * 20 + 8;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = input.substr(peg$currPos, 4);
          if (s1.toLowerCase() === peg$c6) {
            peg$currPos += 4;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e7);
            }
          }
          if (s1 === peg$FAILED) {
            s1 = input.substr(peg$currPos, 4);
            if (s1.toLowerCase() === peg$c7) {
              peg$currPos += 4;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e8);
              }
            }
            if (s1 === peg$FAILED) {
              s1 = input.substr(peg$currPos, 4);
              if (s1.toLowerCase() === peg$c8) {
                peg$currPos += 4;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e9);
                }
              }
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f10(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseMonthName() {
          let s0;
          const key = peg$currPos * 20 + 9;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.substr(peg$currPos, 7);
          if (s0.toLowerCase() === peg$c9) {
            peg$currPos += 7;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e10);
            }
          }
          if (s0 === peg$FAILED) {
            s0 = input.substr(peg$currPos, 3);
            if (s0.toLowerCase() === peg$c10) {
              peg$currPos += 3;
            } else {
              s0 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e11);
              }
            }
            if (s0 === peg$FAILED) {
              s0 = input.substr(peg$currPos, 8);
              if (s0.toLowerCase() === peg$c11) {
                peg$currPos += 8;
              } else {
                s0 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e12);
                }
              }
              if (s0 === peg$FAILED) {
                s0 = input.substr(peg$currPos, 3);
                if (s0.toLowerCase() === peg$c12) {
                  peg$currPos += 3;
                } else {
                  s0 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e13);
                  }
                }
                if (s0 === peg$FAILED) {
                  s0 = input.substr(peg$currPos, 5);
                  if (s0.toLowerCase() === peg$c13) {
                    peg$currPos += 5;
                  } else {
                    s0 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e14);
                    }
                  }
                  if (s0 === peg$FAILED) {
                    s0 = input.substr(peg$currPos, 3);
                    if (s0.toLowerCase() === peg$c14) {
                      peg$currPos += 3;
                    } else {
                      s0 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e15);
                      }
                    }
                    if (s0 === peg$FAILED) {
                      s0 = input.substr(peg$currPos, 5);
                      if (s0.toLowerCase() === peg$c15) {
                        peg$currPos += 5;
                      } else {
                        s0 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e16);
                        }
                      }
                      if (s0 === peg$FAILED) {
                        s0 = input.substr(peg$currPos, 3);
                        if (s0.toLowerCase() === peg$c16) {
                          peg$currPos += 3;
                        } else {
                          s0 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e17);
                          }
                        }
                        if (s0 === peg$FAILED) {
                          s0 = input.substr(peg$currPos, 3);
                          if (s0.toLowerCase() === peg$c17) {
                            peg$currPos += 3;
                          } else {
                            s0 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e18);
                            }
                          }
                          if (s0 === peg$FAILED) {
                            s0 = input.substr(peg$currPos, 4);
                            if (s0.toLowerCase() === peg$c18) {
                              peg$currPos += 4;
                            } else {
                              s0 = peg$FAILED;
                              if (peg$silentFails === 0) {
                                peg$fail(peg$e19);
                              }
                            }
                            if (s0 === peg$FAILED) {
                              s0 = input.substr(peg$currPos, 3);
                              if (s0.toLowerCase() === peg$c19) {
                                peg$currPos += 3;
                              } else {
                                s0 = peg$FAILED;
                                if (peg$silentFails === 0) {
                                  peg$fail(peg$e20);
                                }
                              }
                              if (s0 === peg$FAILED) {
                                s0 = input.substr(peg$currPos, 4);
                                if (s0.toLowerCase() === peg$c20) {
                                  peg$currPos += 4;
                                } else {
                                  s0 = peg$FAILED;
                                  if (peg$silentFails === 0) {
                                    peg$fail(peg$e21);
                                  }
                                }
                                if (s0 === peg$FAILED) {
                                  s0 = input.substr(peg$currPos, 3);
                                  if (s0.toLowerCase() === peg$c21) {
                                    peg$currPos += 3;
                                  } else {
                                    s0 = peg$FAILED;
                                    if (peg$silentFails === 0) {
                                      peg$fail(peg$e22);
                                    }
                                  }
                                  if (s0 === peg$FAILED) {
                                    s0 = input.substr(peg$currPos, 6);
                                    if (s0.toLowerCase() === peg$c22) {
                                      peg$currPos += 6;
                                    } else {
                                      s0 = peg$FAILED;
                                      if (peg$silentFails === 0) {
                                        peg$fail(peg$e23);
                                      }
                                    }
                                    if (s0 === peg$FAILED) {
                                      s0 = input.substr(peg$currPos, 3);
                                      if (s0.toLowerCase() === peg$c23) {
                                        peg$currPos += 3;
                                      } else {
                                        s0 = peg$FAILED;
                                        if (peg$silentFails === 0) {
                                          peg$fail(peg$e24);
                                        }
                                      }
                                      if (s0 === peg$FAILED) {
                                        s0 = input.substr(peg$currPos, 9);
                                        if (s0.toLowerCase() === peg$c24) {
                                          peg$currPos += 9;
                                        } else {
                                          s0 = peg$FAILED;
                                          if (peg$silentFails === 0) {
                                            peg$fail(peg$e25);
                                          }
                                        }
                                        if (s0 === peg$FAILED) {
                                          s0 = input.substr(peg$currPos, 3);
                                          if (s0.toLowerCase() === peg$c25) {
                                            peg$currPos += 3;
                                          } else {
                                            s0 = peg$FAILED;
                                            if (peg$silentFails === 0) {
                                              peg$fail(peg$e26);
                                            }
                                          }
                                          if (s0 === peg$FAILED) {
                                            s0 = input.substr(peg$currPos, 7);
                                            if (s0.toLowerCase() === peg$c26) {
                                              peg$currPos += 7;
                                            } else {
                                              s0 = peg$FAILED;
                                              if (peg$silentFails === 0) {
                                                peg$fail(peg$e27);
                                              }
                                            }
                                            if (s0 === peg$FAILED) {
                                              s0 = input.substr(peg$currPos, 3);
                                              if (s0.toLowerCase() === peg$c27) {
                                                peg$currPos += 3;
                                              } else {
                                                s0 = peg$FAILED;
                                                if (peg$silentFails === 0) {
                                                  peg$fail(peg$e28);
                                                }
                                              }
                                              if (s0 === peg$FAILED) {
                                                s0 = input.substr(peg$currPos, 8);
                                                if (s0.toLowerCase() === peg$c28) {
                                                  peg$currPos += 8;
                                                } else {
                                                  s0 = peg$FAILED;
                                                  if (peg$silentFails === 0) {
                                                    peg$fail(peg$e29);
                                                  }
                                                }
                                                if (s0 === peg$FAILED) {
                                                  s0 = input.substr(peg$currPos, 3);
                                                  if (s0.toLowerCase() === peg$c29) {
                                                    peg$currPos += 3;
                                                  } else {
                                                    s0 = peg$FAILED;
                                                    if (peg$silentFails === 0) {
                                                      peg$fail(peg$e30);
                                                    }
                                                  }
                                                  if (s0 === peg$FAILED) {
                                                    s0 = input.substr(peg$currPos, 8);
                                                    if (s0.toLowerCase() === peg$c30) {
                                                      peg$currPos += 8;
                                                    } else {
                                                      s0 = peg$FAILED;
                                                      if (peg$silentFails === 0) {
                                                        peg$fail(peg$e31);
                                                      }
                                                    }
                                                    if (s0 === peg$FAILED) {
                                                      s0 = input.substr(peg$currPos, 3);
                                                      if (s0.toLowerCase() === peg$c31) {
                                                        peg$currPos += 3;
                                                      } else {
                                                        s0 = peg$FAILED;
                                                        if (peg$silentFails === 0) {
                                                          peg$fail(peg$e32);
                                                        }
                                                      }
                                                    }
                                                  }
                                                }
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseRelativeDayOfWeek() {
          let s0, s1, s2, s3;
          const key = peg$currPos * 20 + 10;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseRelativeSpecifier();
          if (s1 === peg$FAILED) {
            s1 = null;
          }
          s2 = peg$parse_();
          s3 = peg$parseDayOfWeek();
          if (s3 !== peg$FAILED) {
            peg$savedPos = s0;
            s0 = peg$f11(s1, s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseRelativeDuration() {
          let s0, s1, s2, s3;
          const key = peg$currPos * 20 + 11;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseRelativeSpecifier();
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            s3 = peg$parseDurationUnit();
            if (s3 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f12(s1, s3);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseDayOfWeek() {
          let s0, s1, s2;
          const key = peg$currPos * 20 + 12;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.substr(peg$currPos, 6);
          if (s0.toLowerCase() === peg$c32) {
            peg$currPos += 6;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e33);
            }
          }
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            s1 = peg$currPos;
            peg$silentFails++;
            s2 = input.substr(peg$currPos, 4);
            if (s2.toLowerCase() === peg$c33) {
              peg$currPos += 4;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e34);
              }
            }
            peg$silentFails--;
            if (s2 === peg$FAILED) {
              s1 = void 0;
            } else {
              peg$currPos = s1;
              s1 = peg$FAILED;
            }
            if (s1 !== peg$FAILED) {
              s2 = input.substr(peg$currPos, 3);
              if (s2.toLowerCase() === peg$c34) {
                peg$currPos += 3;
              } else {
                s2 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e35);
                }
              }
              if (s2 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f13();
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
            if (s0 === peg$FAILED) {
              s0 = input.substr(peg$currPos, 7);
              if (s0.toLowerCase() === peg$c35) {
                peg$currPos += 7;
              } else {
                s0 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e36);
                }
              }
              if (s0 === peg$FAILED) {
                s0 = input.substr(peg$currPos, 3);
                if (s0.toLowerCase() === peg$c36) {
                  peg$currPos += 3;
                } else {
                  s0 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e37);
                  }
                }
                if (s0 === peg$FAILED) {
                  s0 = input.substr(peg$currPos, 9);
                  if (s0.toLowerCase() === peg$c37) {
                    peg$currPos += 9;
                  } else {
                    s0 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e38);
                    }
                  }
                  if (s0 === peg$FAILED) {
                    s0 = input.substr(peg$currPos, 3);
                    if (s0.toLowerCase() === peg$c38) {
                      peg$currPos += 3;
                    } else {
                      s0 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e39);
                      }
                    }
                    if (s0 === peg$FAILED) {
                      s0 = input.substr(peg$currPos, 8);
                      if (s0.toLowerCase() === peg$c39) {
                        peg$currPos += 8;
                      } else {
                        s0 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e40);
                        }
                      }
                      if (s0 === peg$FAILED) {
                        s0 = input.substr(peg$currPos, 3);
                        if (s0.toLowerCase() === peg$c40) {
                          peg$currPos += 3;
                        } else {
                          s0 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e41);
                          }
                        }
                        if (s0 === peg$FAILED) {
                          s0 = input.substr(peg$currPos, 6);
                          if (s0.toLowerCase() === peg$c41) {
                            peg$currPos += 6;
                          } else {
                            s0 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e42);
                            }
                          }
                          if (s0 === peg$FAILED) {
                            s0 = input.substr(peg$currPos, 3);
                            if (s0.toLowerCase() === peg$c42) {
                              peg$currPos += 3;
                            } else {
                              s0 = peg$FAILED;
                              if (peg$silentFails === 0) {
                                peg$fail(peg$e43);
                              }
                            }
                            if (s0 === peg$FAILED) {
                              s0 = input.substr(peg$currPos, 8);
                              if (s0.toLowerCase() === peg$c43) {
                                peg$currPos += 8;
                              } else {
                                s0 = peg$FAILED;
                                if (peg$silentFails === 0) {
                                  peg$fail(peg$e44);
                                }
                              }
                              if (s0 === peg$FAILED) {
                                s0 = input.substr(peg$currPos, 3);
                                if (s0.toLowerCase() === peg$c44) {
                                  peg$currPos += 3;
                                } else {
                                  s0 = peg$FAILED;
                                  if (peg$silentFails === 0) {
                                    peg$fail(peg$e45);
                                  }
                                }
                                if (s0 === peg$FAILED) {
                                  s0 = input.substr(peg$currPos, 6);
                                  if (s0.toLowerCase() === peg$c45) {
                                    peg$currPos += 6;
                                  } else {
                                    s0 = peg$FAILED;
                                    if (peg$silentFails === 0) {
                                      peg$fail(peg$e46);
                                    }
                                  }
                                  if (s0 === peg$FAILED) {
                                    s0 = input.substr(peg$currPos, 3);
                                    if (s0.toLowerCase() === peg$c46) {
                                      peg$currPos += 3;
                                    } else {
                                      s0 = peg$FAILED;
                                      if (peg$silentFails === 0) {
                                        peg$fail(peg$e47);
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseTime() {
          let s0, s1, s2, s3, s4, s5, s6;
          const key = peg$currPos * 20 + 13;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parse_();
          s2 = input.substr(peg$currPos, 2);
          if (s2.toLowerCase() === peg$c47) {
            peg$currPos += 2;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e48);
            }
          }
          if (s2 === peg$FAILED) {
            s2 = null;
          }
          s3 = peg$parse_();
          s4 = peg$parseInteger();
          if (s4 !== peg$FAILED) {
            s5 = peg$parse_();
            s6 = peg$parsePeriod();
            if (s6 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f14(s4, s6);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            s1 = peg$parseInteger();
            if (s1 !== peg$FAILED) {
              s2 = peg$currPos;
              if (input.charCodeAt(peg$currPos) === 58) {
                s3 = peg$c0;
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e0);
                }
              }
              if (s3 !== peg$FAILED) {
                s4 = peg$parseInteger();
                if (s4 !== peg$FAILED) {
                  s3 = [s3, s4];
                  s2 = s3;
                } else {
                  peg$currPos = s2;
                  s2 = peg$FAILED;
                }
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
              if (s2 !== peg$FAILED) {
                s3 = peg$currPos;
                if (input.charCodeAt(peg$currPos) === 58) {
                  s4 = peg$c0;
                  peg$currPos++;
                } else {
                  s4 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e0);
                  }
                }
                if (s4 !== peg$FAILED) {
                  s5 = peg$parseInteger();
                  if (s5 !== peg$FAILED) {
                    s4 = [s4, s5];
                    s3 = s4;
                  } else {
                    peg$currPos = s3;
                    s3 = peg$FAILED;
                  }
                } else {
                  peg$currPos = s3;
                  s3 = peg$FAILED;
                }
                if (s3 === peg$FAILED) {
                  s3 = null;
                }
                s4 = peg$currPos;
                if (input.charCodeAt(peg$currPos) === 58) {
                  s5 = peg$c0;
                  peg$currPos++;
                } else {
                  s5 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e0);
                  }
                }
                if (s5 !== peg$FAILED) {
                  s6 = peg$parseInteger();
                  if (s6 !== peg$FAILED) {
                    s5 = [s5, s6];
                    s4 = s5;
                  } else {
                    peg$currPos = s4;
                    s4 = peg$FAILED;
                  }
                } else {
                  peg$currPos = s4;
                  s4 = peg$FAILED;
                }
                if (s4 === peg$FAILED) {
                  s4 = null;
                }
                s5 = peg$parse_();
                s6 = peg$parsePeriod();
                if (s6 === peg$FAILED) {
                  s6 = null;
                }
                peg$savedPos = s0;
                s0 = peg$f15(s1, s2, s3, s4, s6);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsePeriod() {
          let s0, s1;
          const key = peg$currPos * 20 + 14;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = input.substr(peg$currPos, 2);
          if (s1.toLowerCase() === peg$c48) {
            peg$currPos += 2;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e49);
            }
          }
          if (s1 === peg$FAILED) {
            s1 = input.substr(peg$currPos, 2);
            if (s1.toLowerCase() === peg$c49) {
              peg$currPos += 2;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e50);
              }
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f16(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseDuration() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 20 + 15;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = input.charAt(peg$currPos);
          if (peg$charCode = s1.charCodeAt(0), peg$charCode === 43 || peg$charCode === 45) {
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e51);
            }
          }
          if (s1 === peg$FAILED) {
            s1 = null;
          }
          s2 = peg$parse_();
          s3 = peg$parseInteger();
          if (s3 !== peg$FAILED) {
            s4 = peg$parse_();
            s5 = peg$parseDurationUnit();
            if (s5 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f17(s1, s3, s5);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseDurationUnit() {
          let s0, s1, s2, s3, s4;
          const key = peg$currPos * 20 + 16;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = input.substr(peg$currPos, 12);
          if (s1.toLowerCase() === peg$c50) {
            peg$currPos += 12;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e52);
            }
          }
          if (s1 === peg$FAILED) {
            s1 = input.substr(peg$currPos, 11);
            if (s1.toLowerCase() === peg$c51) {
              peg$currPos += 11;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e53);
              }
            }
            if (s1 === peg$FAILED) {
              s1 = input.substr(peg$currPos, 2);
              if (s1.toLowerCase() === peg$c52) {
                peg$currPos += 2;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e54);
                }
              }
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f18();
          }
          s0 = s1;
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            s1 = input.substr(peg$currPos, 7);
            if (s1.toLowerCase() === peg$c53) {
              peg$currPos += 7;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e55);
              }
            }
            if (s1 === peg$FAILED) {
              s1 = input.substr(peg$currPos, 6);
              if (s1.toLowerCase() === peg$c54) {
                peg$currPos += 6;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e56);
                }
              }
              if (s1 === peg$FAILED) {
                s1 = input.substr(peg$currPos, 3);
                if (s1.toLowerCase() === peg$c55) {
                  peg$currPos += 3;
                } else {
                  s1 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e57);
                  }
                }
                if (s1 === peg$FAILED) {
                  s1 = peg$currPos;
                  s2 = peg$currPos;
                  peg$silentFails++;
                  s3 = input.substr(peg$currPos, 2);
                  if (s3.toLowerCase() === peg$c56) {
                    peg$currPos += 2;
                  } else {
                    s3 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e58);
                    }
                  }
                  peg$silentFails--;
                  if (s3 === peg$FAILED) {
                    s2 = void 0;
                  } else {
                    peg$currPos = s2;
                    s2 = peg$FAILED;
                  }
                  if (s2 !== peg$FAILED) {
                    s3 = peg$currPos;
                    peg$silentFails++;
                    s4 = input.substr(peg$currPos, 2);
                    if (s4.toLowerCase() === peg$c57) {
                      peg$currPos += 2;
                    } else {
                      s4 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e59);
                      }
                    }
                    peg$silentFails--;
                    if (s4 === peg$FAILED) {
                      s3 = void 0;
                    } else {
                      peg$currPos = s3;
                      s3 = peg$FAILED;
                    }
                    if (s3 !== peg$FAILED) {
                      s4 = input.charAt(peg$currPos);
                      if (s4.toLowerCase() === peg$c58) {
                        peg$currPos++;
                      } else {
                        s4 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e60);
                        }
                      }
                      if (s4 !== peg$FAILED) {
                        s2 = [s2, s3, s4];
                        s1 = s2;
                      } else {
                        peg$currPos = s1;
                        s1 = peg$FAILED;
                      }
                    } else {
                      peg$currPos = s1;
                      s1 = peg$FAILED;
                    }
                  } else {
                    peg$currPos = s1;
                    s1 = peg$FAILED;
                  }
                }
              }
            }
            if (s1 !== peg$FAILED) {
              peg$savedPos = s0;
              s1 = peg$f19();
            }
            s0 = s1;
            if (s0 === peg$FAILED) {
              s0 = peg$currPos;
              s1 = input.substr(peg$currPos, 7);
              if (s1.toLowerCase() === peg$c59) {
                peg$currPos += 7;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e61);
                }
              }
              if (s1 === peg$FAILED) {
                s1 = input.substr(peg$currPos, 6);
                if (s1.toLowerCase() === peg$c60) {
                  peg$currPos += 6;
                } else {
                  s1 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e62);
                  }
                }
                if (s1 === peg$FAILED) {
                  s1 = input.substr(peg$currPos, 4);
                  if (s1.toLowerCase() === peg$c61) {
                    peg$currPos += 4;
                  } else {
                    s1 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e63);
                    }
                  }
                  if (s1 === peg$FAILED) {
                    s1 = input.substr(peg$currPos, 3);
                    if (s1.toLowerCase() === peg$c62) {
                      peg$currPos += 3;
                    } else {
                      s1 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e64);
                      }
                    }
                    if (s1 === peg$FAILED) {
                      s1 = peg$currPos;
                      s2 = peg$currPos;
                      peg$silentFails++;
                      s3 = input.substr(peg$currPos, 2);
                      if (s3.toLowerCase() === peg$c63) {
                        peg$currPos += 2;
                      } else {
                        s3 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e65);
                        }
                      }
                      peg$silentFails--;
                      if (s3 === peg$FAILED) {
                        s2 = void 0;
                      } else {
                        peg$currPos = s2;
                        s2 = peg$FAILED;
                      }
                      if (s2 !== peg$FAILED) {
                        s3 = peg$currPos;
                        peg$silentFails++;
                        s4 = input.substr(peg$currPos, 2);
                        if (s4.toLowerCase() === peg$c64) {
                          peg$currPos += 2;
                        } else {
                          s4 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e66);
                          }
                        }
                        peg$silentFails--;
                        if (s4 === peg$FAILED) {
                          s3 = void 0;
                        } else {
                          peg$currPos = s3;
                          s3 = peg$FAILED;
                        }
                        if (s3 !== peg$FAILED) {
                          s4 = input.charAt(peg$currPos);
                          if (s4.toLowerCase() === peg$c65) {
                            peg$currPos++;
                          } else {
                            s4 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e67);
                            }
                          }
                          if (s4 !== peg$FAILED) {
                            s2 = [s2, s3, s4];
                            s1 = s2;
                          } else {
                            peg$currPos = s1;
                            s1 = peg$FAILED;
                          }
                        } else {
                          peg$currPos = s1;
                          s1 = peg$FAILED;
                        }
                      } else {
                        peg$currPos = s1;
                        s1 = peg$FAILED;
                      }
                    }
                  }
                }
              }
              if (s1 !== peg$FAILED) {
                peg$savedPos = s0;
                s1 = peg$f20();
              }
              s0 = s1;
              if (s0 === peg$FAILED) {
                s0 = peg$currPos;
                s1 = input.substr(peg$currPos, 5);
                if (s1.toLowerCase() === peg$c66) {
                  peg$currPos += 5;
                } else {
                  s1 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e68);
                  }
                }
                if (s1 === peg$FAILED) {
                  s1 = input.substr(peg$currPos, 4);
                  if (s1.toLowerCase() === peg$c67) {
                    peg$currPos += 4;
                  } else {
                    s1 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e69);
                    }
                  }
                  if (s1 === peg$FAILED) {
                    s1 = input.charAt(peg$currPos);
                    if (s1.toLowerCase() === peg$c68) {
                      peg$currPos++;
                    } else {
                      s1 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e70);
                      }
                    }
                  }
                }
                if (s1 !== peg$FAILED) {
                  peg$savedPos = s0;
                  s1 = peg$f21();
                }
                s0 = s1;
                if (s0 === peg$FAILED) {
                  s0 = peg$currPos;
                  s1 = input.substr(peg$currPos, 4);
                  if (s1.toLowerCase() === peg$c69) {
                    peg$currPos += 4;
                  } else {
                    s1 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e71);
                    }
                  }
                  if (s1 === peg$FAILED) {
                    s1 = input.substr(peg$currPos, 3);
                    if (s1.toLowerCase() === peg$c70) {
                      peg$currPos += 3;
                    } else {
                      s1 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e72);
                      }
                    }
                    if (s1 === peg$FAILED) {
                      s1 = peg$currPos;
                      s2 = peg$currPos;
                      peg$silentFails++;
                      s3 = input.substr(peg$currPos, 2);
                      if (s3.toLowerCase() === peg$c71) {
                        peg$currPos += 2;
                      } else {
                        s3 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e73);
                        }
                      }
                      peg$silentFails--;
                      if (s3 === peg$FAILED) {
                        s2 = void 0;
                      } else {
                        peg$currPos = s2;
                        s2 = peg$FAILED;
                      }
                      if (s2 !== peg$FAILED) {
                        s3 = input.charAt(peg$currPos);
                        if (s3.toLowerCase() === peg$c72) {
                          peg$currPos++;
                        } else {
                          s3 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e74);
                          }
                        }
                        if (s3 !== peg$FAILED) {
                          s2 = [s2, s3];
                          s1 = s2;
                        } else {
                          peg$currPos = s1;
                          s1 = peg$FAILED;
                        }
                      } else {
                        peg$currPos = s1;
                        s1 = peg$FAILED;
                      }
                    }
                  }
                  if (s1 !== peg$FAILED) {
                    peg$savedPos = s0;
                    s1 = peg$f22();
                  }
                  s0 = s1;
                  if (s0 === peg$FAILED) {
                    s0 = peg$currPos;
                    s1 = input.substr(peg$currPos, 5);
                    if (s1.toLowerCase() === peg$c73) {
                      peg$currPos += 5;
                    } else {
                      s1 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e75);
                      }
                    }
                    if (s1 === peg$FAILED) {
                      s1 = input.substr(peg$currPos, 4);
                      if (s1.toLowerCase() === peg$c74) {
                        peg$currPos += 4;
                      } else {
                        s1 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e76);
                        }
                      }
                      if (s1 === peg$FAILED) {
                        s1 = peg$currPos;
                        s2 = peg$currPos;
                        peg$silentFails++;
                        s3 = input.substr(peg$currPos, 2);
                        if (s3.toLowerCase() === peg$c75) {
                          peg$currPos += 2;
                        } else {
                          s3 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e77);
                          }
                        }
                        peg$silentFails--;
                        if (s3 === peg$FAILED) {
                          s2 = void 0;
                        } else {
                          peg$currPos = s2;
                          s2 = peg$FAILED;
                        }
                        if (s2 !== peg$FAILED) {
                          s3 = input.charAt(peg$currPos);
                          if (s3.toLowerCase() === peg$c76) {
                            peg$currPos++;
                          } else {
                            s3 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e78);
                            }
                          }
                          if (s3 !== peg$FAILED) {
                            s2 = [s2, s3];
                            s1 = s2;
                          } else {
                            peg$currPos = s1;
                            s1 = peg$FAILED;
                          }
                        } else {
                          peg$currPos = s1;
                          s1 = peg$FAILED;
                        }
                      }
                    }
                    if (s1 !== peg$FAILED) {
                      peg$savedPos = s0;
                      s1 = peg$f23();
                    }
                    s0 = s1;
                    if (s0 === peg$FAILED) {
                      s0 = peg$currPos;
                      s1 = input.substr(peg$currPos, 6);
                      if (s1.toLowerCase() === peg$c77) {
                        peg$currPos += 6;
                      } else {
                        s1 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e79);
                        }
                      }
                      if (s1 === peg$FAILED) {
                        s1 = input.substr(peg$currPos, 5);
                        if (s1.toLowerCase() === peg$c78) {
                          peg$currPos += 5;
                        } else {
                          s1 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e80);
                          }
                        }
                        if (s1 === peg$FAILED) {
                          s1 = peg$currPos;
                          s2 = peg$currPos;
                          peg$silentFails++;
                          s3 = input.substr(peg$currPos, 2);
                          if (s3.toLowerCase() === peg$c79) {
                            peg$currPos += 2;
                          } else {
                            s3 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e81);
                            }
                          }
                          peg$silentFails--;
                          if (s3 === peg$FAILED) {
                            s2 = void 0;
                          } else {
                            peg$currPos = s2;
                            s2 = peg$FAILED;
                          }
                          if (s2 !== peg$FAILED) {
                            s3 = input.charAt(peg$currPos);
                            if (s3.toLowerCase() === peg$c80) {
                              peg$currPos++;
                            } else {
                              s3 = peg$FAILED;
                              if (peg$silentFails === 0) {
                                peg$fail(peg$e82);
                              }
                            }
                            if (s3 !== peg$FAILED) {
                              s2 = [s2, s3];
                              s1 = s2;
                            } else {
                              peg$currPos = s1;
                              s1 = peg$FAILED;
                            }
                          } else {
                            peg$currPos = s1;
                            s1 = peg$FAILED;
                          }
                        }
                      }
                      if (s1 !== peg$FAILED) {
                        peg$savedPos = s0;
                        s1 = peg$f24();
                      }
                      s0 = s1;
                      if (s0 === peg$FAILED) {
                        s0 = peg$currPos;
                        s1 = input.substr(peg$currPos, 8);
                        if (s1.toLowerCase() === peg$c81) {
                          peg$currPos += 8;
                        } else {
                          s1 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e83);
                          }
                        }
                        if (s1 === peg$FAILED) {
                          s1 = input.substr(peg$currPos, 7);
                          if (s1.toLowerCase() === peg$c82) {
                            peg$currPos += 7;
                          } else {
                            s1 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e84);
                            }
                          }
                          if (s1 === peg$FAILED) {
                            s1 = input.charAt(peg$currPos);
                            if (s1.toLowerCase() === peg$c83) {
                              peg$currPos++;
                            } else {
                              s1 = peg$FAILED;
                              if (peg$silentFails === 0) {
                                peg$fail(peg$e85);
                              }
                            }
                          }
                        }
                        if (s1 !== peg$FAILED) {
                          peg$savedPos = s0;
                          s1 = peg$f25();
                        }
                        s0 = s1;
                        if (s0 === peg$FAILED) {
                          s0 = peg$currPos;
                          s1 = input.substr(peg$currPos, 5);
                          if (s1.toLowerCase() === peg$c84) {
                            peg$currPos += 5;
                          } else {
                            s1 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e86);
                            }
                          }
                          if (s1 === peg$FAILED) {
                            s1 = input.substr(peg$currPos, 4);
                            if (s1.toLowerCase() === peg$c85) {
                              peg$currPos += 4;
                            } else {
                              s1 = peg$FAILED;
                              if (peg$silentFails === 0) {
                                peg$fail(peg$e87);
                              }
                            }
                            if (s1 === peg$FAILED) {
                              s1 = input.charAt(peg$currPos);
                              if (s1.toLowerCase() === peg$c86) {
                                peg$currPos++;
                              } else {
                                s1 = peg$FAILED;
                                if (peg$silentFails === 0) {
                                  peg$fail(peg$e88);
                                }
                              }
                            }
                          }
                          if (s1 !== peg$FAILED) {
                            peg$savedPos = s0;
                            s1 = peg$f26();
                          }
                          s0 = s1;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseInteger() {
          let s0, s1, s2;
          const key = peg$currPos * 20 + 17;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = input.charAt(peg$currPos);
            if (peg$charCode = s2.charCodeAt(0), peg$charCode >= 48 && peg$charCode <= 57) {
              peg$currPos++;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          if (s1.length < 1) {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f27();
          }
          s0 = s1;
          peg$silentFails--;
          if (s0 === peg$FAILED) {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e89);
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parse_() {
          let s0, s1, s2;
          const key = peg$currPos * 20 + 18;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = peg$parsewhitespace();
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          peg$savedPos = s0;
          s1 = peg$f28(s1);
          s0 = s1;
          peg$silentFails--;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsewhitespace() {
          let s0;
          const key = peg$currPos * 20 + 19;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$charCode = s0.charCodeAt(0), peg$charCode === 32 || peg$charCode === 9 || peg$charCode === 10 || peg$charCode === 13) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e90);
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        if (!options.moment) {
          options.moment = moment;
        }
        function currentMoment() {
          if (!options.currentMoment) {
            options.currentMoment = options.moment();
          }
          return options.moment(options.currentMoment);
        }
        peg$result = peg$startRuleFunction();
        const peg$success = peg$result !== peg$FAILED && peg$currPos === input.length;
        function peg$throw() {
          if (peg$result !== peg$FAILED && peg$currPos < input.length) {
            peg$fail(peg$endExpectation());
          }
          throw peg$buildStructuredError(
            peg$maxFailExpected,
            peg$maxFailPos < input.length ? peg$getUnicode(peg$maxFailPos) : null,
            peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
          );
        }
        if (options.peg$library) {
          return (
            /** @type {any} */
            {
              peg$result,
              peg$currPos,
              peg$FAILED,
              peg$maxFailExpected,
              peg$maxFailPos,
              peg$success,
              peg$throw: peg$success ? void 0 : peg$throw
            }
          );
        }
        if (peg$success) {
          return peg$result;
        } else {
          peg$throw();
        }
      }
      module.exports = {
        StartRules: ["DateTimeExpression", "Time", "Duration"],
        SyntaxError: peg$SyntaxError,
        parse: peg$parse
      };
    }
  });

  // node_modules/moment/moment.js
  var require_moment = __commonJS({
    "node_modules/moment/moment.js"(exports, module) {
      init_esbuild_process_shim();
      (function(global, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : global.moment = factory();
      })(exports, (function() {
        "use strict";
        var hookCallback;
        function hooks() {
          return hookCallback.apply(null, arguments);
        }
        function setHookCallback(callback) {
          hookCallback = callback;
        }
        function isArray(input) {
          return input instanceof Array || Object.prototype.toString.call(input) === "[object Array]";
        }
        function isObject2(input) {
          return input != null && Object.prototype.toString.call(input) === "[object Object]";
        }
        function hasOwnProp(a, b) {
          return Object.prototype.hasOwnProperty.call(a, b);
        }
        function isObjectEmpty(obj) {
          if (Object.getOwnPropertyNames) {
            return Object.getOwnPropertyNames(obj).length === 0;
          } else {
            var k;
            for (k in obj) {
              if (hasOwnProp(obj, k)) {
                return false;
              }
            }
            return true;
          }
        }
        function isUndefined(input) {
          return input === void 0;
        }
        function isNumber3(input) {
          return typeof input === "number" || Object.prototype.toString.call(input) === "[object Number]";
        }
        function isDate(input) {
          return input instanceof Date || Object.prototype.toString.call(input) === "[object Date]";
        }
        function map(arr, fn) {
          var res = [], i, arrLen = arr.length;
          for (i = 0; i < arrLen; ++i) {
            res.push(fn(arr[i], i));
          }
          return res;
        }
        function extend(a, b) {
          for (var i in b) {
            if (hasOwnProp(b, i)) {
              a[i] = b[i];
            }
          }
          if (hasOwnProp(b, "toString")) {
            a.toString = b.toString;
          }
          if (hasOwnProp(b, "valueOf")) {
            a.valueOf = b.valueOf;
          }
          return a;
        }
        function createUTC(input, format2, locale2, strict) {
          return createLocalOrUTC(input, format2, locale2, strict, true).utc();
        }
        function defaultParsingFlags() {
          return {
            empty: false,
            unusedTokens: [],
            unusedInput: [],
            overflow: -2,
            charsLeftOver: 0,
            nullInput: false,
            invalidEra: null,
            invalidMonth: null,
            invalidFormat: false,
            userInvalidated: false,
            iso: false,
            parsedDateParts: [],
            era: null,
            meridiem: null,
            rfc2822: false,
            weekdayMismatch: false
          };
        }
        function getParsingFlags(m) {
          if (m._pf == null) {
            m._pf = defaultParsingFlags();
          }
          return m._pf;
        }
        var some;
        if (Array.prototype.some) {
          some = Array.prototype.some;
        } else {
          some = function(fun) {
            var t = Object(this), len = t.length >>> 0, i;
            for (i = 0; i < len; i++) {
              if (i in t && fun.call(this, t[i], i, t)) {
                return true;
              }
            }
            return false;
          };
        }
        function isValid(m) {
          if (m._isValid == null) {
            var flags = getParsingFlags(m), parsedParts = some.call(flags.parsedDateParts, function(i) {
              return i != null;
            }), isNowValid = !isNaN(m._d.getTime()) && flags.overflow < 0 && !flags.empty && !flags.invalidEra && !flags.invalidMonth && !flags.invalidWeekday && !flags.weekdayMismatch && !flags.nullInput && !flags.invalidFormat && !flags.userInvalidated && (!flags.meridiem || flags.meridiem && parsedParts);
            if (m._strict) {
              isNowValid = isNowValid && flags.charsLeftOver === 0 && flags.unusedTokens.length === 0 && flags.bigHour === void 0;
            }
            if (Object.isFrozen == null || !Object.isFrozen(m)) {
              m._isValid = isNowValid;
            } else {
              return isNowValid;
            }
          }
          return m._isValid;
        }
        function createInvalid(flags) {
          var m = createUTC(NaN);
          if (flags != null) {
            extend(getParsingFlags(m), flags);
          } else {
            getParsingFlags(m).userInvalidated = true;
          }
          return m;
        }
        var momentProperties = hooks.momentProperties = [], updateInProgress = false;
        function copyConfig(to2, from2) {
          var i, prop, val, momentPropertiesLen = momentProperties.length;
          if (!isUndefined(from2._isAMomentObject)) {
            to2._isAMomentObject = from2._isAMomentObject;
          }
          if (!isUndefined(from2._i)) {
            to2._i = from2._i;
          }
          if (!isUndefined(from2._f)) {
            to2._f = from2._f;
          }
          if (!isUndefined(from2._l)) {
            to2._l = from2._l;
          }
          if (!isUndefined(from2._strict)) {
            to2._strict = from2._strict;
          }
          if (!isUndefined(from2._tzm)) {
            to2._tzm = from2._tzm;
          }
          if (!isUndefined(from2._isUTC)) {
            to2._isUTC = from2._isUTC;
          }
          if (!isUndefined(from2._offset)) {
            to2._offset = from2._offset;
          }
          if (!isUndefined(from2._pf)) {
            to2._pf = getParsingFlags(from2);
          }
          if (!isUndefined(from2._locale)) {
            to2._locale = from2._locale;
          }
          if (momentPropertiesLen > 0) {
            for (i = 0; i < momentPropertiesLen; i++) {
              prop = momentProperties[i];
              val = from2[prop];
              if (!isUndefined(val)) {
                to2[prop] = val;
              }
            }
          }
          return to2;
        }
        function Moment(config) {
          copyConfig(this, config);
          this._d = new Date(config._d != null ? config._d.getTime() : NaN);
          if (!this.isValid()) {
            this._d = /* @__PURE__ */ new Date(NaN);
          }
          if (updateInProgress === false) {
            updateInProgress = true;
            hooks.updateOffset(this);
            updateInProgress = false;
          }
        }
        function isMoment(obj) {
          return obj instanceof Moment || obj != null && obj._isAMomentObject != null;
        }
        function warn(msg) {
          if (hooks.suppressDeprecationWarnings === false && typeof console !== "undefined" && console.warn) {
            console.warn("Deprecation warning: " + msg);
          }
        }
        function deprecate(msg, fn) {
          var firstTime = true;
          return extend(function() {
            if (hooks.deprecationHandler != null) {
              hooks.deprecationHandler(null, msg);
            }
            if (firstTime) {
              var args = [], arg, i, key, argLen = arguments.length;
              for (i = 0; i < argLen; i++) {
                arg = "";
                if (typeof arguments[i] === "object") {
                  arg += "\n[" + i + "] ";
                  for (key in arguments[0]) {
                    if (hasOwnProp(arguments[0], key)) {
                      arg += key + ": " + arguments[0][key] + ", ";
                    }
                  }
                  arg = arg.slice(0, -2);
                } else {
                  arg = arguments[i];
                }
                args.push(arg);
              }
              warn(
                msg + "\nArguments: " + Array.prototype.slice.call(args).join("") + "\n" + new Error().stack
              );
              firstTime = false;
            }
            return fn.apply(this, arguments);
          }, fn);
        }
        var deprecations = {};
        function deprecateSimple(name, msg) {
          if (hooks.deprecationHandler != null) {
            hooks.deprecationHandler(name, msg);
          }
          if (!deprecations[name]) {
            warn(msg);
            deprecations[name] = true;
          }
        }
        hooks.suppressDeprecationWarnings = false;
        hooks.deprecationHandler = null;
        function isFunction(input) {
          return typeof Function !== "undefined" && input instanceof Function || Object.prototype.toString.call(input) === "[object Function]";
        }
        function set(config) {
          var prop, i;
          for (i in config) {
            if (hasOwnProp(config, i)) {
              prop = config[i];
              if (isFunction(prop)) {
                this[i] = prop;
              } else {
                this["_" + i] = prop;
              }
            }
          }
          this._config = config;
          this._dayOfMonthOrdinalParseLenient = new RegExp(
            (this._dayOfMonthOrdinalParse.source || this._ordinalParse.source) + "|" + /\d{1,2}/.source
          );
        }
        function mergeConfigs(parentConfig, childConfig) {
          var res = extend({}, parentConfig), prop;
          for (prop in childConfig) {
            if (hasOwnProp(childConfig, prop)) {
              if (isObject2(parentConfig[prop]) && isObject2(childConfig[prop])) {
                res[prop] = {};
                extend(res[prop], parentConfig[prop]);
                extend(res[prop], childConfig[prop]);
              } else if (childConfig[prop] != null) {
                res[prop] = childConfig[prop];
              } else {
                delete res[prop];
              }
            }
          }
          for (prop in parentConfig) {
            if (hasOwnProp(parentConfig, prop) && !hasOwnProp(childConfig, prop) && isObject2(parentConfig[prop])) {
              res[prop] = extend({}, res[prop]);
            }
          }
          return res;
        }
        function Locale(config) {
          if (config != null) {
            this.set(config);
          }
        }
        var keys;
        if (Object.keys) {
          keys = Object.keys;
        } else {
          keys = function(obj) {
            var i, res = [];
            for (i in obj) {
              if (hasOwnProp(obj, i)) {
                res.push(i);
              }
            }
            return res;
          };
        }
        var defaultCalendar = {
          sameDay: "[Today at] LT",
          nextDay: "[Tomorrow at] LT",
          nextWeek: "dddd [at] LT",
          lastDay: "[Yesterday at] LT",
          lastWeek: "[Last] dddd [at] LT",
          sameElse: "L"
        };
        function calendar(key, mom, now2) {
          var output = this._calendar[key] || this._calendar["sameElse"];
          return isFunction(output) ? output.call(mom, now2) : output;
        }
        function zeroFill(number, targetLength, forceSign) {
          var absNumber = "" + Math.abs(number), zerosToFill = targetLength - absNumber.length, sign2 = number >= 0;
          return (sign2 ? forceSign ? "+" : "" : "-") + Math.pow(10, Math.max(0, zerosToFill)).toString().substr(1) + absNumber;
        }
        var formattingTokens = /(\[[^\[]*\])|(\\)?([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g, localFormattingTokens = /(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g, formatFunctions = {}, formatTokenFunctions = {};
        function addFormatToken(token2, padded, ordinal2, callback) {
          var func = callback;
          if (typeof callback === "string") {
            func = function() {
              return this[callback]();
            };
          }
          if (token2) {
            formatTokenFunctions[token2] = func;
          }
          if (padded) {
            formatTokenFunctions[padded[0]] = function() {
              return zeroFill(func.apply(this, arguments), padded[1], padded[2]);
            };
          }
          if (ordinal2) {
            formatTokenFunctions[ordinal2] = function() {
              return this.localeData().ordinal(
                func.apply(this, arguments),
                token2
              );
            };
          }
        }
        function removeFormattingTokens(input) {
          if (input.match(/\[[\s\S]/)) {
            return input.replace(/^\[|\]$/g, "");
          }
          return input.replace(/\\/g, "");
        }
        function makeFormatFunction(format2) {
          var array = format2.match(formattingTokens), i, length;
          for (i = 0, length = array.length; i < length; i++) {
            if (formatTokenFunctions[array[i]]) {
              array[i] = formatTokenFunctions[array[i]];
            } else {
              array[i] = removeFormattingTokens(array[i]);
            }
          }
          return function(mom) {
            var output = "", i2;
            for (i2 = 0; i2 < length; i2++) {
              output += isFunction(array[i2]) ? array[i2].call(mom, format2) : array[i2];
            }
            return output;
          };
        }
        function formatMoment(m, format2) {
          if (!m.isValid()) {
            return m.localeData().invalidDate();
          }
          format2 = expandFormat(format2, m.localeData());
          formatFunctions[format2] = formatFunctions[format2] || makeFormatFunction(format2);
          return formatFunctions[format2](m);
        }
        function expandFormat(format2, locale2) {
          var i = 5;
          function replaceLongDateFormatTokens(input) {
            return locale2.longDateFormat(input) || input;
          }
          localFormattingTokens.lastIndex = 0;
          while (i >= 0 && localFormattingTokens.test(format2)) {
            format2 = format2.replace(
              localFormattingTokens,
              replaceLongDateFormatTokens
            );
            localFormattingTokens.lastIndex = 0;
            i -= 1;
          }
          return format2;
        }
        var defaultLongDateFormat = {
          LTS: "h:mm:ss A",
          LT: "h:mm A",
          L: "MM/DD/YYYY",
          LL: "MMMM D, YYYY",
          LLL: "MMMM D, YYYY h:mm A",
          LLLL: "dddd, MMMM D, YYYY h:mm A"
        };
        function longDateFormat(key) {
          var format2 = this._longDateFormat[key], formatUpper = this._longDateFormat[key.toUpperCase()];
          if (format2 || !formatUpper) {
            return format2;
          }
          this._longDateFormat[key] = formatUpper.match(formattingTokens).map(function(tok) {
            if (tok === "MMMM" || tok === "MM" || tok === "DD" || tok === "dddd") {
              return tok.slice(1);
            }
            return tok;
          }).join("");
          return this._longDateFormat[key];
        }
        var defaultInvalidDate = "Invalid date";
        function invalidDate() {
          return this._invalidDate;
        }
        var defaultOrdinal = "%d", defaultDayOfMonthOrdinalParse = /\d{1,2}/;
        function ordinal(number) {
          return this._ordinal.replace("%d", number);
        }
        var defaultRelativeTime = {
          future: "in %s",
          past: "%s ago",
          s: "a few seconds",
          ss: "%d seconds",
          m: "a minute",
          mm: "%d minutes",
          h: "an hour",
          hh: "%d hours",
          d: "a day",
          dd: "%d days",
          w: "a week",
          ww: "%d weeks",
          M: "a month",
          MM: "%d months",
          y: "a year",
          yy: "%d years"
        };
        function relativeTime(number, withoutSuffix, string, isFuture) {
          var output = this._relativeTime[string];
          return isFunction(output) ? output(number, withoutSuffix, string, isFuture) : output.replace(/%d/i, number);
        }
        function pastFuture(diff2, output) {
          var format2 = this._relativeTime[diff2 > 0 ? "future" : "past"];
          return isFunction(format2) ? format2(output) : format2.replace(/%s/i, output);
        }
        var aliases = {};
        function addUnitAlias(unit, shorthand) {
          var lowerCase = unit.toLowerCase();
          aliases[lowerCase] = aliases[lowerCase + "s"] = aliases[shorthand] = unit;
        }
        function normalizeUnits(units) {
          return typeof units === "string" ? aliases[units] || aliases[units.toLowerCase()] : void 0;
        }
        function normalizeObjectUnits(inputObject) {
          var normalizedInput = {}, normalizedProp, prop;
          for (prop in inputObject) {
            if (hasOwnProp(inputObject, prop)) {
              normalizedProp = normalizeUnits(prop);
              if (normalizedProp) {
                normalizedInput[normalizedProp] = inputObject[prop];
              }
            }
          }
          return normalizedInput;
        }
        var priorities = {};
        function addUnitPriority(unit, priority) {
          priorities[unit] = priority;
        }
        function getPrioritizedUnits(unitsObj) {
          var units = [], u;
          for (u in unitsObj) {
            if (hasOwnProp(unitsObj, u)) {
              units.push({ unit: u, priority: priorities[u] });
            }
          }
          units.sort(function(a, b) {
            return a.priority - b.priority;
          });
          return units;
        }
        function isLeapYear(year) {
          return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
        }
        function absFloor(number) {
          if (number < 0) {
            return Math.ceil(number) || 0;
          } else {
            return Math.floor(number);
          }
        }
        function toInt(argumentForCoercion) {
          var coercedNumber = +argumentForCoercion, value = 0;
          if (coercedNumber !== 0 && isFinite(coercedNumber)) {
            value = absFloor(coercedNumber);
          }
          return value;
        }
        function makeGetSet(unit, keepTime) {
          return function(value) {
            if (value != null) {
              set$1(this, unit, value);
              hooks.updateOffset(this, keepTime);
              return this;
            } else {
              return get(this, unit);
            }
          };
        }
        function get(mom, unit) {
          return mom.isValid() ? mom._d["get" + (mom._isUTC ? "UTC" : "") + unit]() : NaN;
        }
        function set$1(mom, unit, value) {
          if (mom.isValid() && !isNaN(value)) {
            if (unit === "FullYear" && isLeapYear(mom.year()) && mom.month() === 1 && mom.date() === 29) {
              value = toInt(value);
              mom._d["set" + (mom._isUTC ? "UTC" : "") + unit](
                value,
                mom.month(),
                daysInMonth(value, mom.month())
              );
            } else {
              mom._d["set" + (mom._isUTC ? "UTC" : "") + unit](value);
            }
          }
        }
        function stringGet(units) {
          units = normalizeUnits(units);
          if (isFunction(this[units])) {
            return this[units]();
          }
          return this;
        }
        function stringSet(units, value) {
          if (typeof units === "object") {
            units = normalizeObjectUnits(units);
            var prioritized = getPrioritizedUnits(units), i, prioritizedLen = prioritized.length;
            for (i = 0; i < prioritizedLen; i++) {
              this[prioritized[i].unit](units[prioritized[i].unit]);
            }
          } else {
            units = normalizeUnits(units);
            if (isFunction(this[units])) {
              return this[units](value);
            }
          }
          return this;
        }
        var match1 = /\d/, match2 = /\d\d/, match3 = /\d{3}/, match4 = /\d{4}/, match6 = /[+-]?\d{6}/, match1to2 = /\d\d?/, match3to4 = /\d\d\d\d?/, match5to6 = /\d\d\d\d\d\d?/, match1to3 = /\d{1,3}/, match1to4 = /\d{1,4}/, match1to6 = /[+-]?\d{1,6}/, matchUnsigned = /\d+/, matchSigned = /[+-]?\d+/, matchOffset = /Z|[+-]\d\d:?\d\d/gi, matchShortOffset = /Z|[+-]\d\d(?::?\d\d)?/gi, matchTimestamp = /[+-]?\d+(\.\d{1,3})?/, matchWord = /[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFF07\uFF10-\uFFEF]{1,256}|[\u0600-\u06FF\/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i, regexes;
        regexes = {};
        function addRegexToken(token2, regex, strictRegex) {
          regexes[token2] = isFunction(regex) ? regex : function(isStrict, localeData2) {
            return isStrict && strictRegex ? strictRegex : regex;
          };
        }
        function getParseRegexForToken(token2, config) {
          if (!hasOwnProp(regexes, token2)) {
            return new RegExp(unescapeFormat(token2));
          }
          return regexes[token2](config._strict, config._locale);
        }
        function unescapeFormat(s) {
          return regexEscape(
            s.replace("\\", "").replace(
              /\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g,
              function(matched, p1, p2, p3, p4) {
                return p1 || p2 || p3 || p4;
              }
            )
          );
        }
        function regexEscape(s) {
          return s.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
        }
        var tokens = {};
        function addParseToken(token2, callback) {
          var i, func = callback, tokenLen;
          if (typeof token2 === "string") {
            token2 = [token2];
          }
          if (isNumber3(callback)) {
            func = function(input, array) {
              array[callback] = toInt(input);
            };
          }
          tokenLen = token2.length;
          for (i = 0; i < tokenLen; i++) {
            tokens[token2[i]] = func;
          }
        }
        function addWeekParseToken(token2, callback) {
          addParseToken(token2, function(input, array, config, token3) {
            config._w = config._w || {};
            callback(input, config._w, config, token3);
          });
        }
        function addTimeToArrayFromToken(token2, input, config) {
          if (input != null && hasOwnProp(tokens, token2)) {
            tokens[token2](input, config._a, config, token2);
          }
        }
        var YEAR = 0, MONTH = 1, DATE = 2, HOUR = 3, MINUTE = 4, SECOND = 5, MILLISECOND = 6, WEEK = 7, WEEKDAY = 8;
        function mod(n, x) {
          return (n % x + x) % x;
        }
        var indexOf;
        if (Array.prototype.indexOf) {
          indexOf = Array.prototype.indexOf;
        } else {
          indexOf = function(o) {
            var i;
            for (i = 0; i < this.length; ++i) {
              if (this[i] === o) {
                return i;
              }
            }
            return -1;
          };
        }
        function daysInMonth(year, month) {
          if (isNaN(year) || isNaN(month)) {
            return NaN;
          }
          var modMonth = mod(month, 12);
          year += (month - modMonth) / 12;
          return modMonth === 1 ? isLeapYear(year) ? 29 : 28 : 31 - modMonth % 7 % 2;
        }
        addFormatToken("M", ["MM", 2], "Mo", function() {
          return this.month() + 1;
        });
        addFormatToken("MMM", 0, 0, function(format2) {
          return this.localeData().monthsShort(this, format2);
        });
        addFormatToken("MMMM", 0, 0, function(format2) {
          return this.localeData().months(this, format2);
        });
        addUnitAlias("month", "M");
        addUnitPriority("month", 8);
        addRegexToken("M", match1to2);
        addRegexToken("MM", match1to2, match2);
        addRegexToken("MMM", function(isStrict, locale2) {
          return locale2.monthsShortRegex(isStrict);
        });
        addRegexToken("MMMM", function(isStrict, locale2) {
          return locale2.monthsRegex(isStrict);
        });
        addParseToken(["M", "MM"], function(input, array) {
          array[MONTH] = toInt(input) - 1;
        });
        addParseToken(["MMM", "MMMM"], function(input, array, config, token2) {
          var month = config._locale.monthsParse(input, token2, config._strict);
          if (month != null) {
            array[MONTH] = month;
          } else {
            getParsingFlags(config).invalidMonth = input;
          }
        });
        var defaultLocaleMonths = "January_February_March_April_May_June_July_August_September_October_November_December".split(
          "_"
        ), defaultLocaleMonthsShort = "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"), MONTHS_IN_FORMAT = /D[oD]?(\[[^\[\]]*\]|\s)+MMMM?/, defaultMonthsShortRegex = matchWord, defaultMonthsRegex = matchWord;
        function localeMonths(m, format2) {
          if (!m) {
            return isArray(this._months) ? this._months : this._months["standalone"];
          }
          return isArray(this._months) ? this._months[m.month()] : this._months[(this._months.isFormat || MONTHS_IN_FORMAT).test(format2) ? "format" : "standalone"][m.month()];
        }
        function localeMonthsShort(m, format2) {
          if (!m) {
            return isArray(this._monthsShort) ? this._monthsShort : this._monthsShort["standalone"];
          }
          return isArray(this._monthsShort) ? this._monthsShort[m.month()] : this._monthsShort[MONTHS_IN_FORMAT.test(format2) ? "format" : "standalone"][m.month()];
        }
        function handleStrictParse(monthName, format2, strict) {
          var i, ii, mom, llc = monthName.toLocaleLowerCase();
          if (!this._monthsParse) {
            this._monthsParse = [];
            this._longMonthsParse = [];
            this._shortMonthsParse = [];
            for (i = 0; i < 12; ++i) {
              mom = createUTC([2e3, i]);
              this._shortMonthsParse[i] = this.monthsShort(
                mom,
                ""
              ).toLocaleLowerCase();
              this._longMonthsParse[i] = this.months(mom, "").toLocaleLowerCase();
            }
          }
          if (strict) {
            if (format2 === "MMM") {
              ii = indexOf.call(this._shortMonthsParse, llc);
              return ii !== -1 ? ii : null;
            } else {
              ii = indexOf.call(this._longMonthsParse, llc);
              return ii !== -1 ? ii : null;
            }
          } else {
            if (format2 === "MMM") {
              ii = indexOf.call(this._shortMonthsParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._longMonthsParse, llc);
              return ii !== -1 ? ii : null;
            } else {
              ii = indexOf.call(this._longMonthsParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._shortMonthsParse, llc);
              return ii !== -1 ? ii : null;
            }
          }
        }
        function localeMonthsParse(monthName, format2, strict) {
          var i, mom, regex;
          if (this._monthsParseExact) {
            return handleStrictParse.call(this, monthName, format2, strict);
          }
          if (!this._monthsParse) {
            this._monthsParse = [];
            this._longMonthsParse = [];
            this._shortMonthsParse = [];
          }
          for (i = 0; i < 12; i++) {
            mom = createUTC([2e3, i]);
            if (strict && !this._longMonthsParse[i]) {
              this._longMonthsParse[i] = new RegExp(
                "^" + this.months(mom, "").replace(".", "") + "$",
                "i"
              );
              this._shortMonthsParse[i] = new RegExp(
                "^" + this.monthsShort(mom, "").replace(".", "") + "$",
                "i"
              );
            }
            if (!strict && !this._monthsParse[i]) {
              regex = "^" + this.months(mom, "") + "|^" + this.monthsShort(mom, "");
              this._monthsParse[i] = new RegExp(regex.replace(".", ""), "i");
            }
            if (strict && format2 === "MMMM" && this._longMonthsParse[i].test(monthName)) {
              return i;
            } else if (strict && format2 === "MMM" && this._shortMonthsParse[i].test(monthName)) {
              return i;
            } else if (!strict && this._monthsParse[i].test(monthName)) {
              return i;
            }
          }
        }
        function setMonth(mom, value) {
          var dayOfMonth;
          if (!mom.isValid()) {
            return mom;
          }
          if (typeof value === "string") {
            if (/^\d+$/.test(value)) {
              value = toInt(value);
            } else {
              value = mom.localeData().monthsParse(value);
              if (!isNumber3(value)) {
                return mom;
              }
            }
          }
          dayOfMonth = Math.min(mom.date(), daysInMonth(mom.year(), value));
          mom._d["set" + (mom._isUTC ? "UTC" : "") + "Month"](value, dayOfMonth);
          return mom;
        }
        function getSetMonth(value) {
          if (value != null) {
            setMonth(this, value);
            hooks.updateOffset(this, true);
            return this;
          } else {
            return get(this, "Month");
          }
        }
        function getDaysInMonth() {
          return daysInMonth(this.year(), this.month());
        }
        function monthsShortRegex(isStrict) {
          if (this._monthsParseExact) {
            if (!hasOwnProp(this, "_monthsRegex")) {
              computeMonthsParse.call(this);
            }
            if (isStrict) {
              return this._monthsShortStrictRegex;
            } else {
              return this._monthsShortRegex;
            }
          } else {
            if (!hasOwnProp(this, "_monthsShortRegex")) {
              this._monthsShortRegex = defaultMonthsShortRegex;
            }
            return this._monthsShortStrictRegex && isStrict ? this._monthsShortStrictRegex : this._monthsShortRegex;
          }
        }
        function monthsRegex(isStrict) {
          if (this._monthsParseExact) {
            if (!hasOwnProp(this, "_monthsRegex")) {
              computeMonthsParse.call(this);
            }
            if (isStrict) {
              return this._monthsStrictRegex;
            } else {
              return this._monthsRegex;
            }
          } else {
            if (!hasOwnProp(this, "_monthsRegex")) {
              this._monthsRegex = defaultMonthsRegex;
            }
            return this._monthsStrictRegex && isStrict ? this._monthsStrictRegex : this._monthsRegex;
          }
        }
        function computeMonthsParse() {
          function cmpLenRev(a, b) {
            return b.length - a.length;
          }
          var shortPieces = [], longPieces = [], mixedPieces = [], i, mom;
          for (i = 0; i < 12; i++) {
            mom = createUTC([2e3, i]);
            shortPieces.push(this.monthsShort(mom, ""));
            longPieces.push(this.months(mom, ""));
            mixedPieces.push(this.months(mom, ""));
            mixedPieces.push(this.monthsShort(mom, ""));
          }
          shortPieces.sort(cmpLenRev);
          longPieces.sort(cmpLenRev);
          mixedPieces.sort(cmpLenRev);
          for (i = 0; i < 12; i++) {
            shortPieces[i] = regexEscape(shortPieces[i]);
            longPieces[i] = regexEscape(longPieces[i]);
          }
          for (i = 0; i < 24; i++) {
            mixedPieces[i] = regexEscape(mixedPieces[i]);
          }
          this._monthsRegex = new RegExp("^(" + mixedPieces.join("|") + ")", "i");
          this._monthsShortRegex = this._monthsRegex;
          this._monthsStrictRegex = new RegExp(
            "^(" + longPieces.join("|") + ")",
            "i"
          );
          this._monthsShortStrictRegex = new RegExp(
            "^(" + shortPieces.join("|") + ")",
            "i"
          );
        }
        addFormatToken("Y", 0, 0, function() {
          var y = this.year();
          return y <= 9999 ? zeroFill(y, 4) : "+" + y;
        });
        addFormatToken(0, ["YY", 2], 0, function() {
          return this.year() % 100;
        });
        addFormatToken(0, ["YYYY", 4], 0, "year");
        addFormatToken(0, ["YYYYY", 5], 0, "year");
        addFormatToken(0, ["YYYYYY", 6, true], 0, "year");
        addUnitAlias("year", "y");
        addUnitPriority("year", 1);
        addRegexToken("Y", matchSigned);
        addRegexToken("YY", match1to2, match2);
        addRegexToken("YYYY", match1to4, match4);
        addRegexToken("YYYYY", match1to6, match6);
        addRegexToken("YYYYYY", match1to6, match6);
        addParseToken(["YYYYY", "YYYYYY"], YEAR);
        addParseToken("YYYY", function(input, array) {
          array[YEAR] = input.length === 2 ? hooks.parseTwoDigitYear(input) : toInt(input);
        });
        addParseToken("YY", function(input, array) {
          array[YEAR] = hooks.parseTwoDigitYear(input);
        });
        addParseToken("Y", function(input, array) {
          array[YEAR] = parseInt(input, 10);
        });
        function daysInYear(year) {
          return isLeapYear(year) ? 366 : 365;
        }
        hooks.parseTwoDigitYear = function(input) {
          return toInt(input) + (toInt(input) > 68 ? 1900 : 2e3);
        };
        var getSetYear = makeGetSet("FullYear", true);
        function getIsLeapYear() {
          return isLeapYear(this.year());
        }
        function createDate(y, m, d, h, M, s, ms) {
          var date;
          if (y < 100 && y >= 0) {
            date = new Date(y + 400, m, d, h, M, s, ms);
            if (isFinite(date.getFullYear())) {
              date.setFullYear(y);
            }
          } else {
            date = new Date(y, m, d, h, M, s, ms);
          }
          return date;
        }
        function createUTCDate(y) {
          var date, args;
          if (y < 100 && y >= 0) {
            args = Array.prototype.slice.call(arguments);
            args[0] = y + 400;
            date = new Date(Date.UTC.apply(null, args));
            if (isFinite(date.getUTCFullYear())) {
              date.setUTCFullYear(y);
            }
          } else {
            date = new Date(Date.UTC.apply(null, arguments));
          }
          return date;
        }
        function firstWeekOffset(year, dow, doy) {
          var fwd = 7 + dow - doy, fwdlw = (7 + createUTCDate(year, 0, fwd).getUTCDay() - dow) % 7;
          return -fwdlw + fwd - 1;
        }
        function dayOfYearFromWeeks(year, week, weekday, dow, doy) {
          var localWeekday = (7 + weekday - dow) % 7, weekOffset = firstWeekOffset(year, dow, doy), dayOfYear = 1 + 7 * (week - 1) + localWeekday + weekOffset, resYear, resDayOfYear;
          if (dayOfYear <= 0) {
            resYear = year - 1;
            resDayOfYear = daysInYear(resYear) + dayOfYear;
          } else if (dayOfYear > daysInYear(year)) {
            resYear = year + 1;
            resDayOfYear = dayOfYear - daysInYear(year);
          } else {
            resYear = year;
            resDayOfYear = dayOfYear;
          }
          return {
            year: resYear,
            dayOfYear: resDayOfYear
          };
        }
        function weekOfYear(mom, dow, doy) {
          var weekOffset = firstWeekOffset(mom.year(), dow, doy), week = Math.floor((mom.dayOfYear() - weekOffset - 1) / 7) + 1, resWeek, resYear;
          if (week < 1) {
            resYear = mom.year() - 1;
            resWeek = week + weeksInYear(resYear, dow, doy);
          } else if (week > weeksInYear(mom.year(), dow, doy)) {
            resWeek = week - weeksInYear(mom.year(), dow, doy);
            resYear = mom.year() + 1;
          } else {
            resYear = mom.year();
            resWeek = week;
          }
          return {
            week: resWeek,
            year: resYear
          };
        }
        function weeksInYear(year, dow, doy) {
          var weekOffset = firstWeekOffset(year, dow, doy), weekOffsetNext = firstWeekOffset(year + 1, dow, doy);
          return (daysInYear(year) - weekOffset + weekOffsetNext) / 7;
        }
        addFormatToken("w", ["ww", 2], "wo", "week");
        addFormatToken("W", ["WW", 2], "Wo", "isoWeek");
        addUnitAlias("week", "w");
        addUnitAlias("isoWeek", "W");
        addUnitPriority("week", 5);
        addUnitPriority("isoWeek", 5);
        addRegexToken("w", match1to2);
        addRegexToken("ww", match1to2, match2);
        addRegexToken("W", match1to2);
        addRegexToken("WW", match1to2, match2);
        addWeekParseToken(
          ["w", "ww", "W", "WW"],
          function(input, week, config, token2) {
            week[token2.substr(0, 1)] = toInt(input);
          }
        );
        function localeWeek(mom) {
          return weekOfYear(mom, this._week.dow, this._week.doy).week;
        }
        var defaultLocaleWeek = {
          dow: 0,
          // Sunday is the first day of the week.
          doy: 6
          // The week that contains Jan 6th is the first week of the year.
        };
        function localeFirstDayOfWeek() {
          return this._week.dow;
        }
        function localeFirstDayOfYear() {
          return this._week.doy;
        }
        function getSetWeek(input) {
          var week = this.localeData().week(this);
          return input == null ? week : this.add((input - week) * 7, "d");
        }
        function getSetISOWeek(input) {
          var week = weekOfYear(this, 1, 4).week;
          return input == null ? week : this.add((input - week) * 7, "d");
        }
        addFormatToken("d", 0, "do", "day");
        addFormatToken("dd", 0, 0, function(format2) {
          return this.localeData().weekdaysMin(this, format2);
        });
        addFormatToken("ddd", 0, 0, function(format2) {
          return this.localeData().weekdaysShort(this, format2);
        });
        addFormatToken("dddd", 0, 0, function(format2) {
          return this.localeData().weekdays(this, format2);
        });
        addFormatToken("e", 0, 0, "weekday");
        addFormatToken("E", 0, 0, "isoWeekday");
        addUnitAlias("day", "d");
        addUnitAlias("weekday", "e");
        addUnitAlias("isoWeekday", "E");
        addUnitPriority("day", 11);
        addUnitPriority("weekday", 11);
        addUnitPriority("isoWeekday", 11);
        addRegexToken("d", match1to2);
        addRegexToken("e", match1to2);
        addRegexToken("E", match1to2);
        addRegexToken("dd", function(isStrict, locale2) {
          return locale2.weekdaysMinRegex(isStrict);
        });
        addRegexToken("ddd", function(isStrict, locale2) {
          return locale2.weekdaysShortRegex(isStrict);
        });
        addRegexToken("dddd", function(isStrict, locale2) {
          return locale2.weekdaysRegex(isStrict);
        });
        addWeekParseToken(["dd", "ddd", "dddd"], function(input, week, config, token2) {
          var weekday = config._locale.weekdaysParse(input, token2, config._strict);
          if (weekday != null) {
            week.d = weekday;
          } else {
            getParsingFlags(config).invalidWeekday = input;
          }
        });
        addWeekParseToken(["d", "e", "E"], function(input, week, config, token2) {
          week[token2] = toInt(input);
        });
        function parseWeekday(input, locale2) {
          if (typeof input !== "string") {
            return input;
          }
          if (!isNaN(input)) {
            return parseInt(input, 10);
          }
          input = locale2.weekdaysParse(input);
          if (typeof input === "number") {
            return input;
          }
          return null;
        }
        function parseIsoWeekday(input, locale2) {
          if (typeof input === "string") {
            return locale2.weekdaysParse(input) % 7 || 7;
          }
          return isNaN(input) ? null : input;
        }
        function shiftWeekdays(ws, n) {
          return ws.slice(n, 7).concat(ws.slice(0, n));
        }
        var defaultLocaleWeekdays = "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), defaultLocaleWeekdaysShort = "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"), defaultLocaleWeekdaysMin = "Su_Mo_Tu_We_Th_Fr_Sa".split("_"), defaultWeekdaysRegex = matchWord, defaultWeekdaysShortRegex = matchWord, defaultWeekdaysMinRegex = matchWord;
        function localeWeekdays(m, format2) {
          var weekdays = isArray(this._weekdays) ? this._weekdays : this._weekdays[m && m !== true && this._weekdays.isFormat.test(format2) ? "format" : "standalone"];
          return m === true ? shiftWeekdays(weekdays, this._week.dow) : m ? weekdays[m.day()] : weekdays;
        }
        function localeWeekdaysShort(m) {
          return m === true ? shiftWeekdays(this._weekdaysShort, this._week.dow) : m ? this._weekdaysShort[m.day()] : this._weekdaysShort;
        }
        function localeWeekdaysMin(m) {
          return m === true ? shiftWeekdays(this._weekdaysMin, this._week.dow) : m ? this._weekdaysMin[m.day()] : this._weekdaysMin;
        }
        function handleStrictParse$1(weekdayName, format2, strict) {
          var i, ii, mom, llc = weekdayName.toLocaleLowerCase();
          if (!this._weekdaysParse) {
            this._weekdaysParse = [];
            this._shortWeekdaysParse = [];
            this._minWeekdaysParse = [];
            for (i = 0; i < 7; ++i) {
              mom = createUTC([2e3, 1]).day(i);
              this._minWeekdaysParse[i] = this.weekdaysMin(
                mom,
                ""
              ).toLocaleLowerCase();
              this._shortWeekdaysParse[i] = this.weekdaysShort(
                mom,
                ""
              ).toLocaleLowerCase();
              this._weekdaysParse[i] = this.weekdays(mom, "").toLocaleLowerCase();
            }
          }
          if (strict) {
            if (format2 === "dddd") {
              ii = indexOf.call(this._weekdaysParse, llc);
              return ii !== -1 ? ii : null;
            } else if (format2 === "ddd") {
              ii = indexOf.call(this._shortWeekdaysParse, llc);
              return ii !== -1 ? ii : null;
            } else {
              ii = indexOf.call(this._minWeekdaysParse, llc);
              return ii !== -1 ? ii : null;
            }
          } else {
            if (format2 === "dddd") {
              ii = indexOf.call(this._weekdaysParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._shortWeekdaysParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._minWeekdaysParse, llc);
              return ii !== -1 ? ii : null;
            } else if (format2 === "ddd") {
              ii = indexOf.call(this._shortWeekdaysParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._weekdaysParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._minWeekdaysParse, llc);
              return ii !== -1 ? ii : null;
            } else {
              ii = indexOf.call(this._minWeekdaysParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._weekdaysParse, llc);
              if (ii !== -1) {
                return ii;
              }
              ii = indexOf.call(this._shortWeekdaysParse, llc);
              return ii !== -1 ? ii : null;
            }
          }
        }
        function localeWeekdaysParse(weekdayName, format2, strict) {
          var i, mom, regex;
          if (this._weekdaysParseExact) {
            return handleStrictParse$1.call(this, weekdayName, format2, strict);
          }
          if (!this._weekdaysParse) {
            this._weekdaysParse = [];
            this._minWeekdaysParse = [];
            this._shortWeekdaysParse = [];
            this._fullWeekdaysParse = [];
          }
          for (i = 0; i < 7; i++) {
            mom = createUTC([2e3, 1]).day(i);
            if (strict && !this._fullWeekdaysParse[i]) {
              this._fullWeekdaysParse[i] = new RegExp(
                "^" + this.weekdays(mom, "").replace(".", "\\.?") + "$",
                "i"
              );
              this._shortWeekdaysParse[i] = new RegExp(
                "^" + this.weekdaysShort(mom, "").replace(".", "\\.?") + "$",
                "i"
              );
              this._minWeekdaysParse[i] = new RegExp(
                "^" + this.weekdaysMin(mom, "").replace(".", "\\.?") + "$",
                "i"
              );
            }
            if (!this._weekdaysParse[i]) {
              regex = "^" + this.weekdays(mom, "") + "|^" + this.weekdaysShort(mom, "") + "|^" + this.weekdaysMin(mom, "");
              this._weekdaysParse[i] = new RegExp(regex.replace(".", ""), "i");
            }
            if (strict && format2 === "dddd" && this._fullWeekdaysParse[i].test(weekdayName)) {
              return i;
            } else if (strict && format2 === "ddd" && this._shortWeekdaysParse[i].test(weekdayName)) {
              return i;
            } else if (strict && format2 === "dd" && this._minWeekdaysParse[i].test(weekdayName)) {
              return i;
            } else if (!strict && this._weekdaysParse[i].test(weekdayName)) {
              return i;
            }
          }
        }
        function getSetDayOfWeek(input) {
          if (!this.isValid()) {
            return input != null ? this : NaN;
          }
          var day = this._isUTC ? this._d.getUTCDay() : this._d.getDay();
          if (input != null) {
            input = parseWeekday(input, this.localeData());
            return this.add(input - day, "d");
          } else {
            return day;
          }
        }
        function getSetLocaleDayOfWeek(input) {
          if (!this.isValid()) {
            return input != null ? this : NaN;
          }
          var weekday = (this.day() + 7 - this.localeData()._week.dow) % 7;
          return input == null ? weekday : this.add(input - weekday, "d");
        }
        function getSetISODayOfWeek(input) {
          if (!this.isValid()) {
            return input != null ? this : NaN;
          }
          if (input != null) {
            var weekday = parseIsoWeekday(input, this.localeData());
            return this.day(this.day() % 7 ? weekday : weekday - 7);
          } else {
            return this.day() || 7;
          }
        }
        function weekdaysRegex(isStrict) {
          if (this._weekdaysParseExact) {
            if (!hasOwnProp(this, "_weekdaysRegex")) {
              computeWeekdaysParse.call(this);
            }
            if (isStrict) {
              return this._weekdaysStrictRegex;
            } else {
              return this._weekdaysRegex;
            }
          } else {
            if (!hasOwnProp(this, "_weekdaysRegex")) {
              this._weekdaysRegex = defaultWeekdaysRegex;
            }
            return this._weekdaysStrictRegex && isStrict ? this._weekdaysStrictRegex : this._weekdaysRegex;
          }
        }
        function weekdaysShortRegex(isStrict) {
          if (this._weekdaysParseExact) {
            if (!hasOwnProp(this, "_weekdaysRegex")) {
              computeWeekdaysParse.call(this);
            }
            if (isStrict) {
              return this._weekdaysShortStrictRegex;
            } else {
              return this._weekdaysShortRegex;
            }
          } else {
            if (!hasOwnProp(this, "_weekdaysShortRegex")) {
              this._weekdaysShortRegex = defaultWeekdaysShortRegex;
            }
            return this._weekdaysShortStrictRegex && isStrict ? this._weekdaysShortStrictRegex : this._weekdaysShortRegex;
          }
        }
        function weekdaysMinRegex(isStrict) {
          if (this._weekdaysParseExact) {
            if (!hasOwnProp(this, "_weekdaysRegex")) {
              computeWeekdaysParse.call(this);
            }
            if (isStrict) {
              return this._weekdaysMinStrictRegex;
            } else {
              return this._weekdaysMinRegex;
            }
          } else {
            if (!hasOwnProp(this, "_weekdaysMinRegex")) {
              this._weekdaysMinRegex = defaultWeekdaysMinRegex;
            }
            return this._weekdaysMinStrictRegex && isStrict ? this._weekdaysMinStrictRegex : this._weekdaysMinRegex;
          }
        }
        function computeWeekdaysParse() {
          function cmpLenRev(a, b) {
            return b.length - a.length;
          }
          var minPieces = [], shortPieces = [], longPieces = [], mixedPieces = [], i, mom, minp, shortp, longp;
          for (i = 0; i < 7; i++) {
            mom = createUTC([2e3, 1]).day(i);
            minp = regexEscape(this.weekdaysMin(mom, ""));
            shortp = regexEscape(this.weekdaysShort(mom, ""));
            longp = regexEscape(this.weekdays(mom, ""));
            minPieces.push(minp);
            shortPieces.push(shortp);
            longPieces.push(longp);
            mixedPieces.push(minp);
            mixedPieces.push(shortp);
            mixedPieces.push(longp);
          }
          minPieces.sort(cmpLenRev);
          shortPieces.sort(cmpLenRev);
          longPieces.sort(cmpLenRev);
          mixedPieces.sort(cmpLenRev);
          this._weekdaysRegex = new RegExp("^(" + mixedPieces.join("|") + ")", "i");
          this._weekdaysShortRegex = this._weekdaysRegex;
          this._weekdaysMinRegex = this._weekdaysRegex;
          this._weekdaysStrictRegex = new RegExp(
            "^(" + longPieces.join("|") + ")",
            "i"
          );
          this._weekdaysShortStrictRegex = new RegExp(
            "^(" + shortPieces.join("|") + ")",
            "i"
          );
          this._weekdaysMinStrictRegex = new RegExp(
            "^(" + minPieces.join("|") + ")",
            "i"
          );
        }
        function hFormat() {
          return this.hours() % 12 || 12;
        }
        function kFormat() {
          return this.hours() || 24;
        }
        addFormatToken("H", ["HH", 2], 0, "hour");
        addFormatToken("h", ["hh", 2], 0, hFormat);
        addFormatToken("k", ["kk", 2], 0, kFormat);
        addFormatToken("hmm", 0, 0, function() {
          return "" + hFormat.apply(this) + zeroFill(this.minutes(), 2);
        });
        addFormatToken("hmmss", 0, 0, function() {
          return "" + hFormat.apply(this) + zeroFill(this.minutes(), 2) + zeroFill(this.seconds(), 2);
        });
        addFormatToken("Hmm", 0, 0, function() {
          return "" + this.hours() + zeroFill(this.minutes(), 2);
        });
        addFormatToken("Hmmss", 0, 0, function() {
          return "" + this.hours() + zeroFill(this.minutes(), 2) + zeroFill(this.seconds(), 2);
        });
        function meridiem(token2, lowercase) {
          addFormatToken(token2, 0, 0, function() {
            return this.localeData().meridiem(
              this.hours(),
              this.minutes(),
              lowercase
            );
          });
        }
        meridiem("a", true);
        meridiem("A", false);
        addUnitAlias("hour", "h");
        addUnitPriority("hour", 13);
        function matchMeridiem(isStrict, locale2) {
          return locale2._meridiemParse;
        }
        addRegexToken("a", matchMeridiem);
        addRegexToken("A", matchMeridiem);
        addRegexToken("H", match1to2);
        addRegexToken("h", match1to2);
        addRegexToken("k", match1to2);
        addRegexToken("HH", match1to2, match2);
        addRegexToken("hh", match1to2, match2);
        addRegexToken("kk", match1to2, match2);
        addRegexToken("hmm", match3to4);
        addRegexToken("hmmss", match5to6);
        addRegexToken("Hmm", match3to4);
        addRegexToken("Hmmss", match5to6);
        addParseToken(["H", "HH"], HOUR);
        addParseToken(["k", "kk"], function(input, array, config) {
          var kInput = toInt(input);
          array[HOUR] = kInput === 24 ? 0 : kInput;
        });
        addParseToken(["a", "A"], function(input, array, config) {
          config._isPm = config._locale.isPM(input);
          config._meridiem = input;
        });
        addParseToken(["h", "hh"], function(input, array, config) {
          array[HOUR] = toInt(input);
          getParsingFlags(config).bigHour = true;
        });
        addParseToken("hmm", function(input, array, config) {
          var pos = input.length - 2;
          array[HOUR] = toInt(input.substr(0, pos));
          array[MINUTE] = toInt(input.substr(pos));
          getParsingFlags(config).bigHour = true;
        });
        addParseToken("hmmss", function(input, array, config) {
          var pos1 = input.length - 4, pos2 = input.length - 2;
          array[HOUR] = toInt(input.substr(0, pos1));
          array[MINUTE] = toInt(input.substr(pos1, 2));
          array[SECOND] = toInt(input.substr(pos2));
          getParsingFlags(config).bigHour = true;
        });
        addParseToken("Hmm", function(input, array, config) {
          var pos = input.length - 2;
          array[HOUR] = toInt(input.substr(0, pos));
          array[MINUTE] = toInt(input.substr(pos));
        });
        addParseToken("Hmmss", function(input, array, config) {
          var pos1 = input.length - 4, pos2 = input.length - 2;
          array[HOUR] = toInt(input.substr(0, pos1));
          array[MINUTE] = toInt(input.substr(pos1, 2));
          array[SECOND] = toInt(input.substr(pos2));
        });
        function localeIsPM(input) {
          return (input + "").toLowerCase().charAt(0) === "p";
        }
        var defaultLocaleMeridiemParse = /[ap]\.?m?\.?/i, getSetHour = makeGetSet("Hours", true);
        function localeMeridiem(hours2, minutes2, isLower) {
          if (hours2 > 11) {
            return isLower ? "pm" : "PM";
          } else {
            return isLower ? "am" : "AM";
          }
        }
        var baseConfig = {
          calendar: defaultCalendar,
          longDateFormat: defaultLongDateFormat,
          invalidDate: defaultInvalidDate,
          ordinal: defaultOrdinal,
          dayOfMonthOrdinalParse: defaultDayOfMonthOrdinalParse,
          relativeTime: defaultRelativeTime,
          months: defaultLocaleMonths,
          monthsShort: defaultLocaleMonthsShort,
          week: defaultLocaleWeek,
          weekdays: defaultLocaleWeekdays,
          weekdaysMin: defaultLocaleWeekdaysMin,
          weekdaysShort: defaultLocaleWeekdaysShort,
          meridiemParse: defaultLocaleMeridiemParse
        };
        var locales = {}, localeFamilies = {}, globalLocale;
        function commonPrefix(arr1, arr2) {
          var i, minl = Math.min(arr1.length, arr2.length);
          for (i = 0; i < minl; i += 1) {
            if (arr1[i] !== arr2[i]) {
              return i;
            }
          }
          return minl;
        }
        function normalizeLocale(key) {
          return key ? key.toLowerCase().replace("_", "-") : key;
        }
        function chooseLocale(names) {
          var i = 0, j, next, locale2, split;
          while (i < names.length) {
            split = normalizeLocale(names[i]).split("-");
            j = split.length;
            next = normalizeLocale(names[i + 1]);
            next = next ? next.split("-") : null;
            while (j > 0) {
              locale2 = loadLocale(split.slice(0, j).join("-"));
              if (locale2) {
                return locale2;
              }
              if (next && next.length >= j && commonPrefix(split, next) >= j - 1) {
                break;
              }
              j--;
            }
            i++;
          }
          return globalLocale;
        }
        function isLocaleNameSane(name) {
          return name.match("^[^/\\\\]*$") != null;
        }
        function loadLocale(name) {
          var oldLocale = null, aliasedRequire;
          if (locales[name] === void 0 && typeof module !== "undefined" && module && module.exports && isLocaleNameSane(name)) {
            try {
              oldLocale = globalLocale._abbr;
              aliasedRequire = __require;
              aliasedRequire("./locale/" + name);
              getSetGlobalLocale(oldLocale);
            } catch (e) {
              locales[name] = null;
            }
          }
          return locales[name];
        }
        function getSetGlobalLocale(key, values) {
          var data;
          if (key) {
            if (isUndefined(values)) {
              data = getLocale(key);
            } else {
              data = defineLocale(key, values);
            }
            if (data) {
              globalLocale = data;
            } else {
              if (typeof console !== "undefined" && console.warn) {
                console.warn(
                  "Locale " + key + " not found. Did you forget to load it?"
                );
              }
            }
          }
          return globalLocale._abbr;
        }
        function defineLocale(name, config) {
          if (config !== null) {
            var locale2, parentConfig = baseConfig;
            config.abbr = name;
            if (locales[name] != null) {
              deprecateSimple(
                "defineLocaleOverride",
                "use moment.updateLocale(localeName, config) to change an existing locale. moment.defineLocale(localeName, config) should only be used for creating a new locale See http://momentjs.com/guides/#/warnings/define-locale/ for more info."
              );
              parentConfig = locales[name]._config;
            } else if (config.parentLocale != null) {
              if (locales[config.parentLocale] != null) {
                parentConfig = locales[config.parentLocale]._config;
              } else {
                locale2 = loadLocale(config.parentLocale);
                if (locale2 != null) {
                  parentConfig = locale2._config;
                } else {
                  if (!localeFamilies[config.parentLocale]) {
                    localeFamilies[config.parentLocale] = [];
                  }
                  localeFamilies[config.parentLocale].push({
                    name,
                    config
                  });
                  return null;
                }
              }
            }
            locales[name] = new Locale(mergeConfigs(parentConfig, config));
            if (localeFamilies[name]) {
              localeFamilies[name].forEach(function(x) {
                defineLocale(x.name, x.config);
              });
            }
            getSetGlobalLocale(name);
            return locales[name];
          } else {
            delete locales[name];
            return null;
          }
        }
        function updateLocale(name, config) {
          if (config != null) {
            var locale2, tmpLocale, parentConfig = baseConfig;
            if (locales[name] != null && locales[name].parentLocale != null) {
              locales[name].set(mergeConfigs(locales[name]._config, config));
            } else {
              tmpLocale = loadLocale(name);
              if (tmpLocale != null) {
                parentConfig = tmpLocale._config;
              }
              config = mergeConfigs(parentConfig, config);
              if (tmpLocale == null) {
                config.abbr = name;
              }
              locale2 = new Locale(config);
              locale2.parentLocale = locales[name];
              locales[name] = locale2;
            }
            getSetGlobalLocale(name);
          } else {
            if (locales[name] != null) {
              if (locales[name].parentLocale != null) {
                locales[name] = locales[name].parentLocale;
                if (name === getSetGlobalLocale()) {
                  getSetGlobalLocale(name);
                }
              } else if (locales[name] != null) {
                delete locales[name];
              }
            }
          }
          return locales[name];
        }
        function getLocale(key) {
          var locale2;
          if (key && key._locale && key._locale._abbr) {
            key = key._locale._abbr;
          }
          if (!key) {
            return globalLocale;
          }
          if (!isArray(key)) {
            locale2 = loadLocale(key);
            if (locale2) {
              return locale2;
            }
            key = [key];
          }
          return chooseLocale(key);
        }
        function listLocales() {
          return keys(locales);
        }
        function checkOverflow(m) {
          var overflow, a = m._a;
          if (a && getParsingFlags(m).overflow === -2) {
            overflow = a[MONTH] < 0 || a[MONTH] > 11 ? MONTH : a[DATE] < 1 || a[DATE] > daysInMonth(a[YEAR], a[MONTH]) ? DATE : a[HOUR] < 0 || a[HOUR] > 24 || a[HOUR] === 24 && (a[MINUTE] !== 0 || a[SECOND] !== 0 || a[MILLISECOND] !== 0) ? HOUR : a[MINUTE] < 0 || a[MINUTE] > 59 ? MINUTE : a[SECOND] < 0 || a[SECOND] > 59 ? SECOND : a[MILLISECOND] < 0 || a[MILLISECOND] > 999 ? MILLISECOND : -1;
            if (getParsingFlags(m)._overflowDayOfYear && (overflow < YEAR || overflow > DATE)) {
              overflow = DATE;
            }
            if (getParsingFlags(m)._overflowWeeks && overflow === -1) {
              overflow = WEEK;
            }
            if (getParsingFlags(m)._overflowWeekday && overflow === -1) {
              overflow = WEEKDAY;
            }
            getParsingFlags(m).overflow = overflow;
          }
          return m;
        }
        var extendedIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})-(?:\d\d-\d\d|W\d\d-\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?::\d\d(?::\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/, basicIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})(?:\d\d\d\d|W\d\d\d|W\d\d|\d\d\d|\d\d|))(?:(T| )(\d\d(?:\d\d(?:\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/, tzRegex = /Z|[+-]\d\d(?::?\d\d)?/, isoDates = [
          ["YYYYYY-MM-DD", /[+-]\d{6}-\d\d-\d\d/],
          ["YYYY-MM-DD", /\d{4}-\d\d-\d\d/],
          ["GGGG-[W]WW-E", /\d{4}-W\d\d-\d/],
          ["GGGG-[W]WW", /\d{4}-W\d\d/, false],
          ["YYYY-DDD", /\d{4}-\d{3}/],
          ["YYYY-MM", /\d{4}-\d\d/, false],
          ["YYYYYYMMDD", /[+-]\d{10}/],
          ["YYYYMMDD", /\d{8}/],
          ["GGGG[W]WWE", /\d{4}W\d{3}/],
          ["GGGG[W]WW", /\d{4}W\d{2}/, false],
          ["YYYYDDD", /\d{7}/],
          ["YYYYMM", /\d{6}/, false],
          ["YYYY", /\d{4}/, false]
        ], isoTimes = [
          ["HH:mm:ss.SSSS", /\d\d:\d\d:\d\d\.\d+/],
          ["HH:mm:ss,SSSS", /\d\d:\d\d:\d\d,\d+/],
          ["HH:mm:ss", /\d\d:\d\d:\d\d/],
          ["HH:mm", /\d\d:\d\d/],
          ["HHmmss.SSSS", /\d\d\d\d\d\d\.\d+/],
          ["HHmmss,SSSS", /\d\d\d\d\d\d,\d+/],
          ["HHmmss", /\d\d\d\d\d\d/],
          ["HHmm", /\d\d\d\d/],
          ["HH", /\d\d/]
        ], aspNetJsonRegex = /^\/?Date\((-?\d+)/i, rfc2822 = /^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|([+-]\d{4}))$/, obsOffsets = {
          UT: 0,
          GMT: 0,
          EDT: -4 * 60,
          EST: -5 * 60,
          CDT: -5 * 60,
          CST: -6 * 60,
          MDT: -6 * 60,
          MST: -7 * 60,
          PDT: -7 * 60,
          PST: -8 * 60
        };
        function configFromISO(config) {
          var i, l, string = config._i, match = extendedIsoRegex.exec(string) || basicIsoRegex.exec(string), allowTime, dateFormat, timeFormat, tzFormat, isoDatesLen = isoDates.length, isoTimesLen = isoTimes.length;
          if (match) {
            getParsingFlags(config).iso = true;
            for (i = 0, l = isoDatesLen; i < l; i++) {
              if (isoDates[i][1].exec(match[1])) {
                dateFormat = isoDates[i][0];
                allowTime = isoDates[i][2] !== false;
                break;
              }
            }
            if (dateFormat == null) {
              config._isValid = false;
              return;
            }
            if (match[3]) {
              for (i = 0, l = isoTimesLen; i < l; i++) {
                if (isoTimes[i][1].exec(match[3])) {
                  timeFormat = (match[2] || " ") + isoTimes[i][0];
                  break;
                }
              }
              if (timeFormat == null) {
                config._isValid = false;
                return;
              }
            }
            if (!allowTime && timeFormat != null) {
              config._isValid = false;
              return;
            }
            if (match[4]) {
              if (tzRegex.exec(match[4])) {
                tzFormat = "Z";
              } else {
                config._isValid = false;
                return;
              }
            }
            config._f = dateFormat + (timeFormat || "") + (tzFormat || "");
            configFromStringAndFormat(config);
          } else {
            config._isValid = false;
          }
        }
        function extractFromRFC2822Strings(yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr) {
          var result = [
            untruncateYear(yearStr),
            defaultLocaleMonthsShort.indexOf(monthStr),
            parseInt(dayStr, 10),
            parseInt(hourStr, 10),
            parseInt(minuteStr, 10)
          ];
          if (secondStr) {
            result.push(parseInt(secondStr, 10));
          }
          return result;
        }
        function untruncateYear(yearStr) {
          var year = parseInt(yearStr, 10);
          if (year <= 49) {
            return 2e3 + year;
          } else if (year <= 999) {
            return 1900 + year;
          }
          return year;
        }
        function preprocessRFC2822(s) {
          return s.replace(/\([^()]*\)|[\n\t]/g, " ").replace(/(\s\s+)/g, " ").replace(/^\s\s*/, "").replace(/\s\s*$/, "");
        }
        function checkWeekday(weekdayStr, parsedInput, config) {
          if (weekdayStr) {
            var weekdayProvided = defaultLocaleWeekdaysShort.indexOf(weekdayStr), weekdayActual = new Date(
              parsedInput[0],
              parsedInput[1],
              parsedInput[2]
            ).getDay();
            if (weekdayProvided !== weekdayActual) {
              getParsingFlags(config).weekdayMismatch = true;
              config._isValid = false;
              return false;
            }
          }
          return true;
        }
        function calculateOffset(obsOffset, militaryOffset, numOffset) {
          if (obsOffset) {
            return obsOffsets[obsOffset];
          } else if (militaryOffset) {
            return 0;
          } else {
            var hm = parseInt(numOffset, 10), m = hm % 100, h = (hm - m) / 100;
            return h * 60 + m;
          }
        }
        function configFromRFC2822(config) {
          var match = rfc2822.exec(preprocessRFC2822(config._i)), parsedArray;
          if (match) {
            parsedArray = extractFromRFC2822Strings(
              match[4],
              match[3],
              match[2],
              match[5],
              match[6],
              match[7]
            );
            if (!checkWeekday(match[1], parsedArray, config)) {
              return;
            }
            config._a = parsedArray;
            config._tzm = calculateOffset(match[8], match[9], match[10]);
            config._d = createUTCDate.apply(null, config._a);
            config._d.setUTCMinutes(config._d.getUTCMinutes() - config._tzm);
            getParsingFlags(config).rfc2822 = true;
          } else {
            config._isValid = false;
          }
        }
        function configFromString(config) {
          var matched = aspNetJsonRegex.exec(config._i);
          if (matched !== null) {
            config._d = /* @__PURE__ */ new Date(+matched[1]);
            return;
          }
          configFromISO(config);
          if (config._isValid === false) {
            delete config._isValid;
          } else {
            return;
          }
          configFromRFC2822(config);
          if (config._isValid === false) {
            delete config._isValid;
          } else {
            return;
          }
          if (config._strict) {
            config._isValid = false;
          } else {
            hooks.createFromInputFallback(config);
          }
        }
        hooks.createFromInputFallback = deprecate(
          "value provided is not in a recognized RFC2822 or ISO format. moment construction falls back to js Date(), which is not reliable across all browsers and versions. Non RFC2822/ISO date formats are discouraged. Please refer to http://momentjs.com/guides/#/warnings/js-date/ for more info.",
          function(config) {
            config._d = /* @__PURE__ */ new Date(config._i + (config._useUTC ? " UTC" : ""));
          }
        );
        function defaults(a, b, c) {
          if (a != null) {
            return a;
          }
          if (b != null) {
            return b;
          }
          return c;
        }
        function currentDateArray(config) {
          var nowValue = new Date(hooks.now());
          if (config._useUTC) {
            return [
              nowValue.getUTCFullYear(),
              nowValue.getUTCMonth(),
              nowValue.getUTCDate()
            ];
          }
          return [nowValue.getFullYear(), nowValue.getMonth(), nowValue.getDate()];
        }
        function configFromArray(config) {
          var i, date, input = [], currentDate, expectedWeekday, yearToUse;
          if (config._d) {
            return;
          }
          currentDate = currentDateArray(config);
          if (config._w && config._a[DATE] == null && config._a[MONTH] == null) {
            dayOfYearFromWeekInfo(config);
          }
          if (config._dayOfYear != null) {
            yearToUse = defaults(config._a[YEAR], currentDate[YEAR]);
            if (config._dayOfYear > daysInYear(yearToUse) || config._dayOfYear === 0) {
              getParsingFlags(config)._overflowDayOfYear = true;
            }
            date = createUTCDate(yearToUse, 0, config._dayOfYear);
            config._a[MONTH] = date.getUTCMonth();
            config._a[DATE] = date.getUTCDate();
          }
          for (i = 0; i < 3 && config._a[i] == null; ++i) {
            config._a[i] = input[i] = currentDate[i];
          }
          for (; i < 7; i++) {
            config._a[i] = input[i] = config._a[i] == null ? i === 2 ? 1 : 0 : config._a[i];
          }
          if (config._a[HOUR] === 24 && config._a[MINUTE] === 0 && config._a[SECOND] === 0 && config._a[MILLISECOND] === 0) {
            config._nextDay = true;
            config._a[HOUR] = 0;
          }
          config._d = (config._useUTC ? createUTCDate : createDate).apply(
            null,
            input
          );
          expectedWeekday = config._useUTC ? config._d.getUTCDay() : config._d.getDay();
          if (config._tzm != null) {
            config._d.setUTCMinutes(config._d.getUTCMinutes() - config._tzm);
          }
          if (config._nextDay) {
            config._a[HOUR] = 24;
          }
          if (config._w && typeof config._w.d !== "undefined" && config._w.d !== expectedWeekday) {
            getParsingFlags(config).weekdayMismatch = true;
          }
        }
        function dayOfYearFromWeekInfo(config) {
          var w, weekYear, week, weekday, dow, doy, temp, weekdayOverflow, curWeek;
          w = config._w;
          if (w.GG != null || w.W != null || w.E != null) {
            dow = 1;
            doy = 4;
            weekYear = defaults(
              w.GG,
              config._a[YEAR],
              weekOfYear(createLocal(), 1, 4).year
            );
            week = defaults(w.W, 1);
            weekday = defaults(w.E, 1);
            if (weekday < 1 || weekday > 7) {
              weekdayOverflow = true;
            }
          } else {
            dow = config._locale._week.dow;
            doy = config._locale._week.doy;
            curWeek = weekOfYear(createLocal(), dow, doy);
            weekYear = defaults(w.gg, config._a[YEAR], curWeek.year);
            week = defaults(w.w, curWeek.week);
            if (w.d != null) {
              weekday = w.d;
              if (weekday < 0 || weekday > 6) {
                weekdayOverflow = true;
              }
            } else if (w.e != null) {
              weekday = w.e + dow;
              if (w.e < 0 || w.e > 6) {
                weekdayOverflow = true;
              }
            } else {
              weekday = dow;
            }
          }
          if (week < 1 || week > weeksInYear(weekYear, dow, doy)) {
            getParsingFlags(config)._overflowWeeks = true;
          } else if (weekdayOverflow != null) {
            getParsingFlags(config)._overflowWeekday = true;
          } else {
            temp = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy);
            config._a[YEAR] = temp.year;
            config._dayOfYear = temp.dayOfYear;
          }
        }
        hooks.ISO_8601 = function() {
        };
        hooks.RFC_2822 = function() {
        };
        function configFromStringAndFormat(config) {
          if (config._f === hooks.ISO_8601) {
            configFromISO(config);
            return;
          }
          if (config._f === hooks.RFC_2822) {
            configFromRFC2822(config);
            return;
          }
          config._a = [];
          getParsingFlags(config).empty = true;
          var string = "" + config._i, i, parsedInput, tokens2, token2, skipped, stringLength = string.length, totalParsedInputLength = 0, era, tokenLen;
          tokens2 = expandFormat(config._f, config._locale).match(formattingTokens) || [];
          tokenLen = tokens2.length;
          for (i = 0; i < tokenLen; i++) {
            token2 = tokens2[i];
            parsedInput = (string.match(getParseRegexForToken(token2, config)) || [])[0];
            if (parsedInput) {
              skipped = string.substr(0, string.indexOf(parsedInput));
              if (skipped.length > 0) {
                getParsingFlags(config).unusedInput.push(skipped);
              }
              string = string.slice(
                string.indexOf(parsedInput) + parsedInput.length
              );
              totalParsedInputLength += parsedInput.length;
            }
            if (formatTokenFunctions[token2]) {
              if (parsedInput) {
                getParsingFlags(config).empty = false;
              } else {
                getParsingFlags(config).unusedTokens.push(token2);
              }
              addTimeToArrayFromToken(token2, parsedInput, config);
            } else if (config._strict && !parsedInput) {
              getParsingFlags(config).unusedTokens.push(token2);
            }
          }
          getParsingFlags(config).charsLeftOver = stringLength - totalParsedInputLength;
          if (string.length > 0) {
            getParsingFlags(config).unusedInput.push(string);
          }
          if (config._a[HOUR] <= 12 && getParsingFlags(config).bigHour === true && config._a[HOUR] > 0) {
            getParsingFlags(config).bigHour = void 0;
          }
          getParsingFlags(config).parsedDateParts = config._a.slice(0);
          getParsingFlags(config).meridiem = config._meridiem;
          config._a[HOUR] = meridiemFixWrap(
            config._locale,
            config._a[HOUR],
            config._meridiem
          );
          era = getParsingFlags(config).era;
          if (era !== null) {
            config._a[YEAR] = config._locale.erasConvertYear(era, config._a[YEAR]);
          }
          configFromArray(config);
          checkOverflow(config);
        }
        function meridiemFixWrap(locale2, hour, meridiem2) {
          var isPm;
          if (meridiem2 == null) {
            return hour;
          }
          if (locale2.meridiemHour != null) {
            return locale2.meridiemHour(hour, meridiem2);
          } else if (locale2.isPM != null) {
            isPm = locale2.isPM(meridiem2);
            if (isPm && hour < 12) {
              hour += 12;
            }
            if (!isPm && hour === 12) {
              hour = 0;
            }
            return hour;
          } else {
            return hour;
          }
        }
        function configFromStringAndArray(config) {
          var tempConfig, bestMoment, scoreToBeat, i, currentScore, validFormatFound, bestFormatIsValid = false, configfLen = config._f.length;
          if (configfLen === 0) {
            getParsingFlags(config).invalidFormat = true;
            config._d = /* @__PURE__ */ new Date(NaN);
            return;
          }
          for (i = 0; i < configfLen; i++) {
            currentScore = 0;
            validFormatFound = false;
            tempConfig = copyConfig({}, config);
            if (config._useUTC != null) {
              tempConfig._useUTC = config._useUTC;
            }
            tempConfig._f = config._f[i];
            configFromStringAndFormat(tempConfig);
            if (isValid(tempConfig)) {
              validFormatFound = true;
            }
            currentScore += getParsingFlags(tempConfig).charsLeftOver;
            currentScore += getParsingFlags(tempConfig).unusedTokens.length * 10;
            getParsingFlags(tempConfig).score = currentScore;
            if (!bestFormatIsValid) {
              if (scoreToBeat == null || currentScore < scoreToBeat || validFormatFound) {
                scoreToBeat = currentScore;
                bestMoment = tempConfig;
                if (validFormatFound) {
                  bestFormatIsValid = true;
                }
              }
            } else {
              if (currentScore < scoreToBeat) {
                scoreToBeat = currentScore;
                bestMoment = tempConfig;
              }
            }
          }
          extend(config, bestMoment || tempConfig);
        }
        function configFromObject(config) {
          if (config._d) {
            return;
          }
          var i = normalizeObjectUnits(config._i), dayOrDate = i.day === void 0 ? i.date : i.day;
          config._a = map(
            [i.year, i.month, dayOrDate, i.hour, i.minute, i.second, i.millisecond],
            function(obj) {
              return obj && parseInt(obj, 10);
            }
          );
          configFromArray(config);
        }
        function createFromConfig(config) {
          var res = new Moment(checkOverflow(prepareConfig(config)));
          if (res._nextDay) {
            res.add(1, "d");
            res._nextDay = void 0;
          }
          return res;
        }
        function prepareConfig(config) {
          var input = config._i, format2 = config._f;
          config._locale = config._locale || getLocale(config._l);
          if (input === null || format2 === void 0 && input === "") {
            return createInvalid({ nullInput: true });
          }
          if (typeof input === "string") {
            config._i = input = config._locale.preparse(input);
          }
          if (isMoment(input)) {
            return new Moment(checkOverflow(input));
          } else if (isDate(input)) {
            config._d = input;
          } else if (isArray(format2)) {
            configFromStringAndArray(config);
          } else if (format2) {
            configFromStringAndFormat(config);
          } else {
            configFromInput(config);
          }
          if (!isValid(config)) {
            config._d = null;
          }
          return config;
        }
        function configFromInput(config) {
          var input = config._i;
          if (isUndefined(input)) {
            config._d = new Date(hooks.now());
          } else if (isDate(input)) {
            config._d = new Date(input.valueOf());
          } else if (typeof input === "string") {
            configFromString(config);
          } else if (isArray(input)) {
            config._a = map(input.slice(0), function(obj) {
              return parseInt(obj, 10);
            });
            configFromArray(config);
          } else if (isObject2(input)) {
            configFromObject(config);
          } else if (isNumber3(input)) {
            config._d = new Date(input);
          } else {
            hooks.createFromInputFallback(config);
          }
        }
        function createLocalOrUTC(input, format2, locale2, strict, isUTC) {
          var c = {};
          if (format2 === true || format2 === false) {
            strict = format2;
            format2 = void 0;
          }
          if (locale2 === true || locale2 === false) {
            strict = locale2;
            locale2 = void 0;
          }
          if (isObject2(input) && isObjectEmpty(input) || isArray(input) && input.length === 0) {
            input = void 0;
          }
          c._isAMomentObject = true;
          c._useUTC = c._isUTC = isUTC;
          c._l = locale2;
          c._i = input;
          c._f = format2;
          c._strict = strict;
          return createFromConfig(c);
        }
        function createLocal(input, format2, locale2, strict) {
          return createLocalOrUTC(input, format2, locale2, strict, false);
        }
        var prototypeMin = deprecate(
          "moment().min is deprecated, use moment.max instead. http://momentjs.com/guides/#/warnings/min-max/",
          function() {
            var other = createLocal.apply(null, arguments);
            if (this.isValid() && other.isValid()) {
              return other < this ? this : other;
            } else {
              return createInvalid();
            }
          }
        ), prototypeMax = deprecate(
          "moment().max is deprecated, use moment.min instead. http://momentjs.com/guides/#/warnings/min-max/",
          function() {
            var other = createLocal.apply(null, arguments);
            if (this.isValid() && other.isValid()) {
              return other > this ? this : other;
            } else {
              return createInvalid();
            }
          }
        );
        function pickBy(fn, moments) {
          var res, i;
          if (moments.length === 1 && isArray(moments[0])) {
            moments = moments[0];
          }
          if (!moments.length) {
            return createLocal();
          }
          res = moments[0];
          for (i = 1; i < moments.length; ++i) {
            if (!moments[i].isValid() || moments[i][fn](res)) {
              res = moments[i];
            }
          }
          return res;
        }
        function min() {
          var args = [].slice.call(arguments, 0);
          return pickBy("isBefore", args);
        }
        function max() {
          var args = [].slice.call(arguments, 0);
          return pickBy("isAfter", args);
        }
        var now = function() {
          return Date.now ? Date.now() : +/* @__PURE__ */ new Date();
        };
        var ordering = [
          "year",
          "quarter",
          "month",
          "week",
          "day",
          "hour",
          "minute",
          "second",
          "millisecond"
        ];
        function isDurationValid(m) {
          var key, unitHasDecimal = false, i, orderLen = ordering.length;
          for (key in m) {
            if (hasOwnProp(m, key) && !(indexOf.call(ordering, key) !== -1 && (m[key] == null || !isNaN(m[key])))) {
              return false;
            }
          }
          for (i = 0; i < orderLen; ++i) {
            if (m[ordering[i]]) {
              if (unitHasDecimal) {
                return false;
              }
              if (parseFloat(m[ordering[i]]) !== toInt(m[ordering[i]])) {
                unitHasDecimal = true;
              }
            }
          }
          return true;
        }
        function isValid$1() {
          return this._isValid;
        }
        function createInvalid$1() {
          return createDuration(NaN);
        }
        function Duration(duration) {
          var normalizedInput = normalizeObjectUnits(duration), years2 = normalizedInput.year || 0, quarters = normalizedInput.quarter || 0, months2 = normalizedInput.month || 0, weeks2 = normalizedInput.week || normalizedInput.isoWeek || 0, days2 = normalizedInput.day || 0, hours2 = normalizedInput.hour || 0, minutes2 = normalizedInput.minute || 0, seconds2 = normalizedInput.second || 0, milliseconds2 = normalizedInput.millisecond || 0;
          this._isValid = isDurationValid(normalizedInput);
          this._milliseconds = +milliseconds2 + seconds2 * 1e3 + // 1000
          minutes2 * 6e4 + // 1000 * 60
          hours2 * 1e3 * 60 * 60;
          this._days = +days2 + weeks2 * 7;
          this._months = +months2 + quarters * 3 + years2 * 12;
          this._data = {};
          this._locale = getLocale();
          this._bubble();
        }
        function isDuration(obj) {
          return obj instanceof Duration;
        }
        function absRound(number) {
          if (number < 0) {
            return Math.round(-1 * number) * -1;
          } else {
            return Math.round(number);
          }
        }
        function compareArrays(array1, array2, dontConvert) {
          var len = Math.min(array1.length, array2.length), lengthDiff = Math.abs(array1.length - array2.length), diffs = 0, i;
          for (i = 0; i < len; i++) {
            if (dontConvert && array1[i] !== array2[i] || !dontConvert && toInt(array1[i]) !== toInt(array2[i])) {
              diffs++;
            }
          }
          return diffs + lengthDiff;
        }
        function offset(token2, separator) {
          addFormatToken(token2, 0, 0, function() {
            var offset2 = this.utcOffset(), sign2 = "+";
            if (offset2 < 0) {
              offset2 = -offset2;
              sign2 = "-";
            }
            return sign2 + zeroFill(~~(offset2 / 60), 2) + separator + zeroFill(~~offset2 % 60, 2);
          });
        }
        offset("Z", ":");
        offset("ZZ", "");
        addRegexToken("Z", matchShortOffset);
        addRegexToken("ZZ", matchShortOffset);
        addParseToken(["Z", "ZZ"], function(input, array, config) {
          config._useUTC = true;
          config._tzm = offsetFromString(matchShortOffset, input);
        });
        var chunkOffset = /([\+\-]|\d\d)/gi;
        function offsetFromString(matcher, string) {
          var matches = (string || "").match(matcher), chunk, parts, minutes2;
          if (matches === null) {
            return null;
          }
          chunk = matches[matches.length - 1] || [];
          parts = (chunk + "").match(chunkOffset) || ["-", 0, 0];
          minutes2 = +(parts[1] * 60) + toInt(parts[2]);
          return minutes2 === 0 ? 0 : parts[0] === "+" ? minutes2 : -minutes2;
        }
        function cloneWithOffset(input, model) {
          var res, diff2;
          if (model._isUTC) {
            res = model.clone();
            diff2 = (isMoment(input) || isDate(input) ? input.valueOf() : createLocal(input).valueOf()) - res.valueOf();
            res._d.setTime(res._d.valueOf() + diff2);
            hooks.updateOffset(res, false);
            return res;
          } else {
            return createLocal(input).local();
          }
        }
        function getDateOffset(m) {
          return -Math.round(m._d.getTimezoneOffset());
        }
        hooks.updateOffset = function() {
        };
        function getSetOffset(input, keepLocalTime, keepMinutes) {
          var offset2 = this._offset || 0, localAdjust;
          if (!this.isValid()) {
            return input != null ? this : NaN;
          }
          if (input != null) {
            if (typeof input === "string") {
              input = offsetFromString(matchShortOffset, input);
              if (input === null) {
                return this;
              }
            } else if (Math.abs(input) < 16 && !keepMinutes) {
              input = input * 60;
            }
            if (!this._isUTC && keepLocalTime) {
              localAdjust = getDateOffset(this);
            }
            this._offset = input;
            this._isUTC = true;
            if (localAdjust != null) {
              this.add(localAdjust, "m");
            }
            if (offset2 !== input) {
              if (!keepLocalTime || this._changeInProgress) {
                addSubtract(
                  this,
                  createDuration(input - offset2, "m"),
                  1,
                  false
                );
              } else if (!this._changeInProgress) {
                this._changeInProgress = true;
                hooks.updateOffset(this, true);
                this._changeInProgress = null;
              }
            }
            return this;
          } else {
            return this._isUTC ? offset2 : getDateOffset(this);
          }
        }
        function getSetZone(input, keepLocalTime) {
          if (input != null) {
            if (typeof input !== "string") {
              input = -input;
            }
            this.utcOffset(input, keepLocalTime);
            return this;
          } else {
            return -this.utcOffset();
          }
        }
        function setOffsetToUTC(keepLocalTime) {
          return this.utcOffset(0, keepLocalTime);
        }
        function setOffsetToLocal(keepLocalTime) {
          if (this._isUTC) {
            this.utcOffset(0, keepLocalTime);
            this._isUTC = false;
            if (keepLocalTime) {
              this.subtract(getDateOffset(this), "m");
            }
          }
          return this;
        }
        function setOffsetToParsedOffset() {
          if (this._tzm != null) {
            this.utcOffset(this._tzm, false, true);
          } else if (typeof this._i === "string") {
            var tZone = offsetFromString(matchOffset, this._i);
            if (tZone != null) {
              this.utcOffset(tZone);
            } else {
              this.utcOffset(0, true);
            }
          }
          return this;
        }
        function hasAlignedHourOffset(input) {
          if (!this.isValid()) {
            return false;
          }
          input = input ? createLocal(input).utcOffset() : 0;
          return (this.utcOffset() - input) % 60 === 0;
        }
        function isDaylightSavingTime() {
          return this.utcOffset() > this.clone().month(0).utcOffset() || this.utcOffset() > this.clone().month(5).utcOffset();
        }
        function isDaylightSavingTimeShifted() {
          if (!isUndefined(this._isDSTShifted)) {
            return this._isDSTShifted;
          }
          var c = {}, other;
          copyConfig(c, this);
          c = prepareConfig(c);
          if (c._a) {
            other = c._isUTC ? createUTC(c._a) : createLocal(c._a);
            this._isDSTShifted = this.isValid() && compareArrays(c._a, other.toArray()) > 0;
          } else {
            this._isDSTShifted = false;
          }
          return this._isDSTShifted;
        }
        function isLocal() {
          return this.isValid() ? !this._isUTC : false;
        }
        function isUtcOffset() {
          return this.isValid() ? this._isUTC : false;
        }
        function isUtc() {
          return this.isValid() ? this._isUTC && this._offset === 0 : false;
        }
        var aspNetRegex = /^(-|\+)?(?:(\d*)[. ])?(\d+):(\d+)(?::(\d+)(\.\d*)?)?$/, isoRegex = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;
        function createDuration(input, key) {
          var duration = input, match = null, sign2, ret, diffRes;
          if (isDuration(input)) {
            duration = {
              ms: input._milliseconds,
              d: input._days,
              M: input._months
            };
          } else if (isNumber3(input) || !isNaN(+input)) {
            duration = {};
            if (key) {
              duration[key] = +input;
            } else {
              duration.milliseconds = +input;
            }
          } else if (match = aspNetRegex.exec(input)) {
            sign2 = match[1] === "-" ? -1 : 1;
            duration = {
              y: 0,
              d: toInt(match[DATE]) * sign2,
              h: toInt(match[HOUR]) * sign2,
              m: toInt(match[MINUTE]) * sign2,
              s: toInt(match[SECOND]) * sign2,
              ms: toInt(absRound(match[MILLISECOND] * 1e3)) * sign2
              // the millisecond decimal point is included in the match
            };
          } else if (match = isoRegex.exec(input)) {
            sign2 = match[1] === "-" ? -1 : 1;
            duration = {
              y: parseIso(match[2], sign2),
              M: parseIso(match[3], sign2),
              w: parseIso(match[4], sign2),
              d: parseIso(match[5], sign2),
              h: parseIso(match[6], sign2),
              m: parseIso(match[7], sign2),
              s: parseIso(match[8], sign2)
            };
          } else if (duration == null) {
            duration = {};
          } else if (typeof duration === "object" && ("from" in duration || "to" in duration)) {
            diffRes = momentsDifference(
              createLocal(duration.from),
              createLocal(duration.to)
            );
            duration = {};
            duration.ms = diffRes.milliseconds;
            duration.M = diffRes.months;
          }
          ret = new Duration(duration);
          if (isDuration(input) && hasOwnProp(input, "_locale")) {
            ret._locale = input._locale;
          }
          if (isDuration(input) && hasOwnProp(input, "_isValid")) {
            ret._isValid = input._isValid;
          }
          return ret;
        }
        createDuration.fn = Duration.prototype;
        createDuration.invalid = createInvalid$1;
        function parseIso(inp, sign2) {
          var res = inp && parseFloat(inp.replace(",", "."));
          return (isNaN(res) ? 0 : res) * sign2;
        }
        function positiveMomentsDifference(base, other) {
          var res = {};
          res.months = other.month() - base.month() + (other.year() - base.year()) * 12;
          if (base.clone().add(res.months, "M").isAfter(other)) {
            --res.months;
          }
          res.milliseconds = +other - +base.clone().add(res.months, "M");
          return res;
        }
        function momentsDifference(base, other) {
          var res;
          if (!(base.isValid() && other.isValid())) {
            return { milliseconds: 0, months: 0 };
          }
          other = cloneWithOffset(other, base);
          if (base.isBefore(other)) {
            res = positiveMomentsDifference(base, other);
          } else {
            res = positiveMomentsDifference(other, base);
            res.milliseconds = -res.milliseconds;
            res.months = -res.months;
          }
          return res;
        }
        function createAdder(direction, name) {
          return function(val, period) {
            var dur, tmp;
            if (period !== null && !isNaN(+period)) {
              deprecateSimple(
                name,
                "moment()." + name + "(period, number) is deprecated. Please use moment()." + name + "(number, period). See http://momentjs.com/guides/#/warnings/add-inverted-param/ for more info."
              );
              tmp = val;
              val = period;
              period = tmp;
            }
            dur = createDuration(val, period);
            addSubtract(this, dur, direction);
            return this;
          };
        }
        function addSubtract(mom, duration, isAdding, updateOffset) {
          var milliseconds2 = duration._milliseconds, days2 = absRound(duration._days), months2 = absRound(duration._months);
          if (!mom.isValid()) {
            return;
          }
          updateOffset = updateOffset == null ? true : updateOffset;
          if (months2) {
            setMonth(mom, get(mom, "Month") + months2 * isAdding);
          }
          if (days2) {
            set$1(mom, "Date", get(mom, "Date") + days2 * isAdding);
          }
          if (milliseconds2) {
            mom._d.setTime(mom._d.valueOf() + milliseconds2 * isAdding);
          }
          if (updateOffset) {
            hooks.updateOffset(mom, days2 || months2);
          }
        }
        var add = createAdder(1, "add"), subtract = createAdder(-1, "subtract");
        function isString(input) {
          return typeof input === "string" || input instanceof String;
        }
        function isMomentInput(input) {
          return isMoment(input) || isDate(input) || isString(input) || isNumber3(input) || isNumberOrStringArray(input) || isMomentInputObject(input) || input === null || input === void 0;
        }
        function isMomentInputObject(input) {
          var objectTest = isObject2(input) && !isObjectEmpty(input), propertyTest = false, properties = [
            "years",
            "year",
            "y",
            "months",
            "month",
            "M",
            "days",
            "day",
            "d",
            "dates",
            "date",
            "D",
            "hours",
            "hour",
            "h",
            "minutes",
            "minute",
            "m",
            "seconds",
            "second",
            "s",
            "milliseconds",
            "millisecond",
            "ms"
          ], i, property, propertyLen = properties.length;
          for (i = 0; i < propertyLen; i += 1) {
            property = properties[i];
            propertyTest = propertyTest || hasOwnProp(input, property);
          }
          return objectTest && propertyTest;
        }
        function isNumberOrStringArray(input) {
          var arrayTest = isArray(input), dataTypeTest = false;
          if (arrayTest) {
            dataTypeTest = input.filter(function(item) {
              return !isNumber3(item) && isString(input);
            }).length === 0;
          }
          return arrayTest && dataTypeTest;
        }
        function isCalendarSpec(input) {
          var objectTest = isObject2(input) && !isObjectEmpty(input), propertyTest = false, properties = [
            "sameDay",
            "nextDay",
            "lastDay",
            "nextWeek",
            "lastWeek",
            "sameElse"
          ], i, property;
          for (i = 0; i < properties.length; i += 1) {
            property = properties[i];
            propertyTest = propertyTest || hasOwnProp(input, property);
          }
          return objectTest && propertyTest;
        }
        function getCalendarFormat(myMoment, now2) {
          var diff2 = myMoment.diff(now2, "days", true);
          return diff2 < -6 ? "sameElse" : diff2 < -1 ? "lastWeek" : diff2 < 0 ? "lastDay" : diff2 < 1 ? "sameDay" : diff2 < 2 ? "nextDay" : diff2 < 7 ? "nextWeek" : "sameElse";
        }
        function calendar$1(time, formats) {
          if (arguments.length === 1) {
            if (!arguments[0]) {
              time = void 0;
              formats = void 0;
            } else if (isMomentInput(arguments[0])) {
              time = arguments[0];
              formats = void 0;
            } else if (isCalendarSpec(arguments[0])) {
              formats = arguments[0];
              time = void 0;
            }
          }
          var now2 = time || createLocal(), sod = cloneWithOffset(now2, this).startOf("day"), format2 = hooks.calendarFormat(this, sod) || "sameElse", output = formats && (isFunction(formats[format2]) ? formats[format2].call(this, now2) : formats[format2]);
          return this.format(
            output || this.localeData().calendar(format2, this, createLocal(now2))
          );
        }
        function clone() {
          return new Moment(this);
        }
        function isAfter(input, units) {
          var localInput = isMoment(input) ? input : createLocal(input);
          if (!(this.isValid() && localInput.isValid())) {
            return false;
          }
          units = normalizeUnits(units) || "millisecond";
          if (units === "millisecond") {
            return this.valueOf() > localInput.valueOf();
          } else {
            return localInput.valueOf() < this.clone().startOf(units).valueOf();
          }
        }
        function isBefore(input, units) {
          var localInput = isMoment(input) ? input : createLocal(input);
          if (!(this.isValid() && localInput.isValid())) {
            return false;
          }
          units = normalizeUnits(units) || "millisecond";
          if (units === "millisecond") {
            return this.valueOf() < localInput.valueOf();
          } else {
            return this.clone().endOf(units).valueOf() < localInput.valueOf();
          }
        }
        function isBetween(from2, to2, units, inclusivity) {
          var localFrom = isMoment(from2) ? from2 : createLocal(from2), localTo = isMoment(to2) ? to2 : createLocal(to2);
          if (!(this.isValid() && localFrom.isValid() && localTo.isValid())) {
            return false;
          }
          inclusivity = inclusivity || "()";
          return (inclusivity[0] === "(" ? this.isAfter(localFrom, units) : !this.isBefore(localFrom, units)) && (inclusivity[1] === ")" ? this.isBefore(localTo, units) : !this.isAfter(localTo, units));
        }
        function isSame(input, units) {
          var localInput = isMoment(input) ? input : createLocal(input), inputMs;
          if (!(this.isValid() && localInput.isValid())) {
            return false;
          }
          units = normalizeUnits(units) || "millisecond";
          if (units === "millisecond") {
            return this.valueOf() === localInput.valueOf();
          } else {
            inputMs = localInput.valueOf();
            return this.clone().startOf(units).valueOf() <= inputMs && inputMs <= this.clone().endOf(units).valueOf();
          }
        }
        function isSameOrAfter(input, units) {
          return this.isSame(input, units) || this.isAfter(input, units);
        }
        function isSameOrBefore(input, units) {
          return this.isSame(input, units) || this.isBefore(input, units);
        }
        function diff(input, units, asFloat) {
          var that, zoneDelta, output;
          if (!this.isValid()) {
            return NaN;
          }
          that = cloneWithOffset(input, this);
          if (!that.isValid()) {
            return NaN;
          }
          zoneDelta = (that.utcOffset() - this.utcOffset()) * 6e4;
          units = normalizeUnits(units);
          switch (units) {
            case "year":
              output = monthDiff(this, that) / 12;
              break;
            case "month":
              output = monthDiff(this, that);
              break;
            case "quarter":
              output = monthDiff(this, that) / 3;
              break;
            case "second":
              output = (this - that) / 1e3;
              break;
            // 1000
            case "minute":
              output = (this - that) / 6e4;
              break;
            // 1000 * 60
            case "hour":
              output = (this - that) / 36e5;
              break;
            // 1000 * 60 * 60
            case "day":
              output = (this - that - zoneDelta) / 864e5;
              break;
            // 1000 * 60 * 60 * 24, negate dst
            case "week":
              output = (this - that - zoneDelta) / 6048e5;
              break;
            // 1000 * 60 * 60 * 24 * 7, negate dst
            default:
              output = this - that;
          }
          return asFloat ? output : absFloor(output);
        }
        function monthDiff(a, b) {
          if (a.date() < b.date()) {
            return -monthDiff(b, a);
          }
          var wholeMonthDiff = (b.year() - a.year()) * 12 + (b.month() - a.month()), anchor = a.clone().add(wholeMonthDiff, "months"), anchor2, adjust;
          if (b - anchor < 0) {
            anchor2 = a.clone().add(wholeMonthDiff - 1, "months");
            adjust = (b - anchor) / (anchor - anchor2);
          } else {
            anchor2 = a.clone().add(wholeMonthDiff + 1, "months");
            adjust = (b - anchor) / (anchor2 - anchor);
          }
          return -(wholeMonthDiff + adjust) || 0;
        }
        hooks.defaultFormat = "YYYY-MM-DDTHH:mm:ssZ";
        hooks.defaultFormatUtc = "YYYY-MM-DDTHH:mm:ss[Z]";
        function toString() {
          return this.clone().locale("en").format("ddd MMM DD YYYY HH:mm:ss [GMT]ZZ");
        }
        function toISOString(keepOffset) {
          if (!this.isValid()) {
            return null;
          }
          var utc = keepOffset !== true, m = utc ? this.clone().utc() : this;
          if (m.year() < 0 || m.year() > 9999) {
            return formatMoment(
              m,
              utc ? "YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]" : "YYYYYY-MM-DD[T]HH:mm:ss.SSSZ"
            );
          }
          if (isFunction(Date.prototype.toISOString)) {
            if (utc) {
              return this.toDate().toISOString();
            } else {
              return new Date(this.valueOf() + this.utcOffset() * 60 * 1e3).toISOString().replace("Z", formatMoment(m, "Z"));
            }
          }
          return formatMoment(
            m,
            utc ? "YYYY-MM-DD[T]HH:mm:ss.SSS[Z]" : "YYYY-MM-DD[T]HH:mm:ss.SSSZ"
          );
        }
        function inspect() {
          if (!this.isValid()) {
            return "moment.invalid(/* " + this._i + " */)";
          }
          var func = "moment", zone = "", prefix, year, datetime, suffix;
          if (!this.isLocal()) {
            func = this.utcOffset() === 0 ? "moment.utc" : "moment.parseZone";
            zone = "Z";
          }
          prefix = "[" + func + '("]';
          year = 0 <= this.year() && this.year() <= 9999 ? "YYYY" : "YYYYYY";
          datetime = "-MM-DD[T]HH:mm:ss.SSS";
          suffix = zone + '[")]';
          return this.format(prefix + year + datetime + suffix);
        }
        function format(inputString) {
          if (!inputString) {
            inputString = this.isUtc() ? hooks.defaultFormatUtc : hooks.defaultFormat;
          }
          var output = formatMoment(this, inputString);
          return this.localeData().postformat(output);
        }
        function from(time, withoutSuffix) {
          if (this.isValid() && (isMoment(time) && time.isValid() || createLocal(time).isValid())) {
            return createDuration({ to: this, from: time }).locale(this.locale()).humanize(!withoutSuffix);
          } else {
            return this.localeData().invalidDate();
          }
        }
        function fromNow(withoutSuffix) {
          return this.from(createLocal(), withoutSuffix);
        }
        function to(time, withoutSuffix) {
          if (this.isValid() && (isMoment(time) && time.isValid() || createLocal(time).isValid())) {
            return createDuration({ from: this, to: time }).locale(this.locale()).humanize(!withoutSuffix);
          } else {
            return this.localeData().invalidDate();
          }
        }
        function toNow(withoutSuffix) {
          return this.to(createLocal(), withoutSuffix);
        }
        function locale(key) {
          var newLocaleData;
          if (key === void 0) {
            return this._locale._abbr;
          } else {
            newLocaleData = getLocale(key);
            if (newLocaleData != null) {
              this._locale = newLocaleData;
            }
            return this;
          }
        }
        var lang = deprecate(
          "moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.",
          function(key) {
            if (key === void 0) {
              return this.localeData();
            } else {
              return this.locale(key);
            }
          }
        );
        function localeData() {
          return this._locale;
        }
        var MS_PER_SECOND = 1e3, MS_PER_MINUTE = 60 * MS_PER_SECOND, MS_PER_HOUR = 60 * MS_PER_MINUTE, MS_PER_400_YEARS = (365 * 400 + 97) * 24 * MS_PER_HOUR;
        function mod$1(dividend, divisor) {
          return (dividend % divisor + divisor) % divisor;
        }
        function localStartOfDate(y, m, d) {
          if (y < 100 && y >= 0) {
            return new Date(y + 400, m, d) - MS_PER_400_YEARS;
          } else {
            return new Date(y, m, d).valueOf();
          }
        }
        function utcStartOfDate(y, m, d) {
          if (y < 100 && y >= 0) {
            return Date.UTC(y + 400, m, d) - MS_PER_400_YEARS;
          } else {
            return Date.UTC(y, m, d);
          }
        }
        function startOf(units) {
          var time, startOfDate;
          units = normalizeUnits(units);
          if (units === void 0 || units === "millisecond" || !this.isValid()) {
            return this;
          }
          startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;
          switch (units) {
            case "year":
              time = startOfDate(this.year(), 0, 1);
              break;
            case "quarter":
              time = startOfDate(
                this.year(),
                this.month() - this.month() % 3,
                1
              );
              break;
            case "month":
              time = startOfDate(this.year(), this.month(), 1);
              break;
            case "week":
              time = startOfDate(
                this.year(),
                this.month(),
                this.date() - this.weekday()
              );
              break;
            case "isoWeek":
              time = startOfDate(
                this.year(),
                this.month(),
                this.date() - (this.isoWeekday() - 1)
              );
              break;
            case "day":
            case "date":
              time = startOfDate(this.year(), this.month(), this.date());
              break;
            case "hour":
              time = this._d.valueOf();
              time -= mod$1(
                time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
                MS_PER_HOUR
              );
              break;
            case "minute":
              time = this._d.valueOf();
              time -= mod$1(time, MS_PER_MINUTE);
              break;
            case "second":
              time = this._d.valueOf();
              time -= mod$1(time, MS_PER_SECOND);
              break;
          }
          this._d.setTime(time);
          hooks.updateOffset(this, true);
          return this;
        }
        function endOf(units) {
          var time, startOfDate;
          units = normalizeUnits(units);
          if (units === void 0 || units === "millisecond" || !this.isValid()) {
            return this;
          }
          startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;
          switch (units) {
            case "year":
              time = startOfDate(this.year() + 1, 0, 1) - 1;
              break;
            case "quarter":
              time = startOfDate(
                this.year(),
                this.month() - this.month() % 3 + 3,
                1
              ) - 1;
              break;
            case "month":
              time = startOfDate(this.year(), this.month() + 1, 1) - 1;
              break;
            case "week":
              time = startOfDate(
                this.year(),
                this.month(),
                this.date() - this.weekday() + 7
              ) - 1;
              break;
            case "isoWeek":
              time = startOfDate(
                this.year(),
                this.month(),
                this.date() - (this.isoWeekday() - 1) + 7
              ) - 1;
              break;
            case "day":
            case "date":
              time = startOfDate(this.year(), this.month(), this.date() + 1) - 1;
              break;
            case "hour":
              time = this._d.valueOf();
              time += MS_PER_HOUR - mod$1(
                time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
                MS_PER_HOUR
              ) - 1;
              break;
            case "minute":
              time = this._d.valueOf();
              time += MS_PER_MINUTE - mod$1(time, MS_PER_MINUTE) - 1;
              break;
            case "second":
              time = this._d.valueOf();
              time += MS_PER_SECOND - mod$1(time, MS_PER_SECOND) - 1;
              break;
          }
          this._d.setTime(time);
          hooks.updateOffset(this, true);
          return this;
        }
        function valueOf() {
          return this._d.valueOf() - (this._offset || 0) * 6e4;
        }
        function unix() {
          return Math.floor(this.valueOf() / 1e3);
        }
        function toDate() {
          return new Date(this.valueOf());
        }
        function toArray() {
          var m = this;
          return [
            m.year(),
            m.month(),
            m.date(),
            m.hour(),
            m.minute(),
            m.second(),
            m.millisecond()
          ];
        }
        function toObject() {
          var m = this;
          return {
            years: m.year(),
            months: m.month(),
            date: m.date(),
            hours: m.hours(),
            minutes: m.minutes(),
            seconds: m.seconds(),
            milliseconds: m.milliseconds()
          };
        }
        function toJSON() {
          return this.isValid() ? this.toISOString() : null;
        }
        function isValid$2() {
          return isValid(this);
        }
        function parsingFlags() {
          return extend({}, getParsingFlags(this));
        }
        function invalidAt() {
          return getParsingFlags(this).overflow;
        }
        function creationData() {
          return {
            input: this._i,
            format: this._f,
            locale: this._locale,
            isUTC: this._isUTC,
            strict: this._strict
          };
        }
        addFormatToken("N", 0, 0, "eraAbbr");
        addFormatToken("NN", 0, 0, "eraAbbr");
        addFormatToken("NNN", 0, 0, "eraAbbr");
        addFormatToken("NNNN", 0, 0, "eraName");
        addFormatToken("NNNNN", 0, 0, "eraNarrow");
        addFormatToken("y", ["y", 1], "yo", "eraYear");
        addFormatToken("y", ["yy", 2], 0, "eraYear");
        addFormatToken("y", ["yyy", 3], 0, "eraYear");
        addFormatToken("y", ["yyyy", 4], 0, "eraYear");
        addRegexToken("N", matchEraAbbr);
        addRegexToken("NN", matchEraAbbr);
        addRegexToken("NNN", matchEraAbbr);
        addRegexToken("NNNN", matchEraName);
        addRegexToken("NNNNN", matchEraNarrow);
        addParseToken(
          ["N", "NN", "NNN", "NNNN", "NNNNN"],
          function(input, array, config, token2) {
            var era = config._locale.erasParse(input, token2, config._strict);
            if (era) {
              getParsingFlags(config).era = era;
            } else {
              getParsingFlags(config).invalidEra = input;
            }
          }
        );
        addRegexToken("y", matchUnsigned);
        addRegexToken("yy", matchUnsigned);
        addRegexToken("yyy", matchUnsigned);
        addRegexToken("yyyy", matchUnsigned);
        addRegexToken("yo", matchEraYearOrdinal);
        addParseToken(["y", "yy", "yyy", "yyyy"], YEAR);
        addParseToken(["yo"], function(input, array, config, token2) {
          var match;
          if (config._locale._eraYearOrdinalRegex) {
            match = input.match(config._locale._eraYearOrdinalRegex);
          }
          if (config._locale.eraYearOrdinalParse) {
            array[YEAR] = config._locale.eraYearOrdinalParse(input, match);
          } else {
            array[YEAR] = parseInt(input, 10);
          }
        });
        function localeEras(m, format2) {
          var i, l, date, eras = this._eras || getLocale("en")._eras;
          for (i = 0, l = eras.length; i < l; ++i) {
            switch (typeof eras[i].since) {
              case "string":
                date = hooks(eras[i].since).startOf("day");
                eras[i].since = date.valueOf();
                break;
            }
            switch (typeof eras[i].until) {
              case "undefined":
                eras[i].until = Infinity;
                break;
              case "string":
                date = hooks(eras[i].until).startOf("day").valueOf();
                eras[i].until = date.valueOf();
                break;
            }
          }
          return eras;
        }
        function localeErasParse(eraName, format2, strict) {
          var i, l, eras = this.eras(), name, abbr, narrow;
          eraName = eraName.toUpperCase();
          for (i = 0, l = eras.length; i < l; ++i) {
            name = eras[i].name.toUpperCase();
            abbr = eras[i].abbr.toUpperCase();
            narrow = eras[i].narrow.toUpperCase();
            if (strict) {
              switch (format2) {
                case "N":
                case "NN":
                case "NNN":
                  if (abbr === eraName) {
                    return eras[i];
                  }
                  break;
                case "NNNN":
                  if (name === eraName) {
                    return eras[i];
                  }
                  break;
                case "NNNNN":
                  if (narrow === eraName) {
                    return eras[i];
                  }
                  break;
              }
            } else if ([name, abbr, narrow].indexOf(eraName) >= 0) {
              return eras[i];
            }
          }
        }
        function localeErasConvertYear(era, year) {
          var dir = era.since <= era.until ? 1 : -1;
          if (year === void 0) {
            return hooks(era.since).year();
          } else {
            return hooks(era.since).year() + (year - era.offset) * dir;
          }
        }
        function getEraName() {
          var i, l, val, eras = this.localeData().eras();
          for (i = 0, l = eras.length; i < l; ++i) {
            val = this.clone().startOf("day").valueOf();
            if (eras[i].since <= val && val <= eras[i].until) {
              return eras[i].name;
            }
            if (eras[i].until <= val && val <= eras[i].since) {
              return eras[i].name;
            }
          }
          return "";
        }
        function getEraNarrow() {
          var i, l, val, eras = this.localeData().eras();
          for (i = 0, l = eras.length; i < l; ++i) {
            val = this.clone().startOf("day").valueOf();
            if (eras[i].since <= val && val <= eras[i].until) {
              return eras[i].narrow;
            }
            if (eras[i].until <= val && val <= eras[i].since) {
              return eras[i].narrow;
            }
          }
          return "";
        }
        function getEraAbbr() {
          var i, l, val, eras = this.localeData().eras();
          for (i = 0, l = eras.length; i < l; ++i) {
            val = this.clone().startOf("day").valueOf();
            if (eras[i].since <= val && val <= eras[i].until) {
              return eras[i].abbr;
            }
            if (eras[i].until <= val && val <= eras[i].since) {
              return eras[i].abbr;
            }
          }
          return "";
        }
        function getEraYear() {
          var i, l, dir, val, eras = this.localeData().eras();
          for (i = 0, l = eras.length; i < l; ++i) {
            dir = eras[i].since <= eras[i].until ? 1 : -1;
            val = this.clone().startOf("day").valueOf();
            if (eras[i].since <= val && val <= eras[i].until || eras[i].until <= val && val <= eras[i].since) {
              return (this.year() - hooks(eras[i].since).year()) * dir + eras[i].offset;
            }
          }
          return this.year();
        }
        function erasNameRegex(isStrict) {
          if (!hasOwnProp(this, "_erasNameRegex")) {
            computeErasParse.call(this);
          }
          return isStrict ? this._erasNameRegex : this._erasRegex;
        }
        function erasAbbrRegex(isStrict) {
          if (!hasOwnProp(this, "_erasAbbrRegex")) {
            computeErasParse.call(this);
          }
          return isStrict ? this._erasAbbrRegex : this._erasRegex;
        }
        function erasNarrowRegex(isStrict) {
          if (!hasOwnProp(this, "_erasNarrowRegex")) {
            computeErasParse.call(this);
          }
          return isStrict ? this._erasNarrowRegex : this._erasRegex;
        }
        function matchEraAbbr(isStrict, locale2) {
          return locale2.erasAbbrRegex(isStrict);
        }
        function matchEraName(isStrict, locale2) {
          return locale2.erasNameRegex(isStrict);
        }
        function matchEraNarrow(isStrict, locale2) {
          return locale2.erasNarrowRegex(isStrict);
        }
        function matchEraYearOrdinal(isStrict, locale2) {
          return locale2._eraYearOrdinalRegex || matchUnsigned;
        }
        function computeErasParse() {
          var abbrPieces = [], namePieces = [], narrowPieces = [], mixedPieces = [], i, l, eras = this.eras();
          for (i = 0, l = eras.length; i < l; ++i) {
            namePieces.push(regexEscape(eras[i].name));
            abbrPieces.push(regexEscape(eras[i].abbr));
            narrowPieces.push(regexEscape(eras[i].narrow));
            mixedPieces.push(regexEscape(eras[i].name));
            mixedPieces.push(regexEscape(eras[i].abbr));
            mixedPieces.push(regexEscape(eras[i].narrow));
          }
          this._erasRegex = new RegExp("^(" + mixedPieces.join("|") + ")", "i");
          this._erasNameRegex = new RegExp("^(" + namePieces.join("|") + ")", "i");
          this._erasAbbrRegex = new RegExp("^(" + abbrPieces.join("|") + ")", "i");
          this._erasNarrowRegex = new RegExp(
            "^(" + narrowPieces.join("|") + ")",
            "i"
          );
        }
        addFormatToken(0, ["gg", 2], 0, function() {
          return this.weekYear() % 100;
        });
        addFormatToken(0, ["GG", 2], 0, function() {
          return this.isoWeekYear() % 100;
        });
        function addWeekYearFormatToken(token2, getter) {
          addFormatToken(0, [token2, token2.length], 0, getter);
        }
        addWeekYearFormatToken("gggg", "weekYear");
        addWeekYearFormatToken("ggggg", "weekYear");
        addWeekYearFormatToken("GGGG", "isoWeekYear");
        addWeekYearFormatToken("GGGGG", "isoWeekYear");
        addUnitAlias("weekYear", "gg");
        addUnitAlias("isoWeekYear", "GG");
        addUnitPriority("weekYear", 1);
        addUnitPriority("isoWeekYear", 1);
        addRegexToken("G", matchSigned);
        addRegexToken("g", matchSigned);
        addRegexToken("GG", match1to2, match2);
        addRegexToken("gg", match1to2, match2);
        addRegexToken("GGGG", match1to4, match4);
        addRegexToken("gggg", match1to4, match4);
        addRegexToken("GGGGG", match1to6, match6);
        addRegexToken("ggggg", match1to6, match6);
        addWeekParseToken(
          ["gggg", "ggggg", "GGGG", "GGGGG"],
          function(input, week, config, token2) {
            week[token2.substr(0, 2)] = toInt(input);
          }
        );
        addWeekParseToken(["gg", "GG"], function(input, week, config, token2) {
          week[token2] = hooks.parseTwoDigitYear(input);
        });
        function getSetWeekYear(input) {
          return getSetWeekYearHelper.call(
            this,
            input,
            this.week(),
            this.weekday(),
            this.localeData()._week.dow,
            this.localeData()._week.doy
          );
        }
        function getSetISOWeekYear(input) {
          return getSetWeekYearHelper.call(
            this,
            input,
            this.isoWeek(),
            this.isoWeekday(),
            1,
            4
          );
        }
        function getISOWeeksInYear() {
          return weeksInYear(this.year(), 1, 4);
        }
        function getISOWeeksInISOWeekYear() {
          return weeksInYear(this.isoWeekYear(), 1, 4);
        }
        function getWeeksInYear() {
          var weekInfo = this.localeData()._week;
          return weeksInYear(this.year(), weekInfo.dow, weekInfo.doy);
        }
        function getWeeksInWeekYear() {
          var weekInfo = this.localeData()._week;
          return weeksInYear(this.weekYear(), weekInfo.dow, weekInfo.doy);
        }
        function getSetWeekYearHelper(input, week, weekday, dow, doy) {
          var weeksTarget;
          if (input == null) {
            return weekOfYear(this, dow, doy).year;
          } else {
            weeksTarget = weeksInYear(input, dow, doy);
            if (week > weeksTarget) {
              week = weeksTarget;
            }
            return setWeekAll.call(this, input, week, weekday, dow, doy);
          }
        }
        function setWeekAll(weekYear, week, weekday, dow, doy) {
          var dayOfYearData = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy), date = createUTCDate(dayOfYearData.year, 0, dayOfYearData.dayOfYear);
          this.year(date.getUTCFullYear());
          this.month(date.getUTCMonth());
          this.date(date.getUTCDate());
          return this;
        }
        addFormatToken("Q", 0, "Qo", "quarter");
        addUnitAlias("quarter", "Q");
        addUnitPriority("quarter", 7);
        addRegexToken("Q", match1);
        addParseToken("Q", function(input, array) {
          array[MONTH] = (toInt(input) - 1) * 3;
        });
        function getSetQuarter(input) {
          return input == null ? Math.ceil((this.month() + 1) / 3) : this.month((input - 1) * 3 + this.month() % 3);
        }
        addFormatToken("D", ["DD", 2], "Do", "date");
        addUnitAlias("date", "D");
        addUnitPriority("date", 9);
        addRegexToken("D", match1to2);
        addRegexToken("DD", match1to2, match2);
        addRegexToken("Do", function(isStrict, locale2) {
          return isStrict ? locale2._dayOfMonthOrdinalParse || locale2._ordinalParse : locale2._dayOfMonthOrdinalParseLenient;
        });
        addParseToken(["D", "DD"], DATE);
        addParseToken("Do", function(input, array) {
          array[DATE] = toInt(input.match(match1to2)[0]);
        });
        var getSetDayOfMonth = makeGetSet("Date", true);
        addFormatToken("DDD", ["DDDD", 3], "DDDo", "dayOfYear");
        addUnitAlias("dayOfYear", "DDD");
        addUnitPriority("dayOfYear", 4);
        addRegexToken("DDD", match1to3);
        addRegexToken("DDDD", match3);
        addParseToken(["DDD", "DDDD"], function(input, array, config) {
          config._dayOfYear = toInt(input);
        });
        function getSetDayOfYear(input) {
          var dayOfYear = Math.round(
            (this.clone().startOf("day") - this.clone().startOf("year")) / 864e5
          ) + 1;
          return input == null ? dayOfYear : this.add(input - dayOfYear, "d");
        }
        addFormatToken("m", ["mm", 2], 0, "minute");
        addUnitAlias("minute", "m");
        addUnitPriority("minute", 14);
        addRegexToken("m", match1to2);
        addRegexToken("mm", match1to2, match2);
        addParseToken(["m", "mm"], MINUTE);
        var getSetMinute = makeGetSet("Minutes", false);
        addFormatToken("s", ["ss", 2], 0, "second");
        addUnitAlias("second", "s");
        addUnitPriority("second", 15);
        addRegexToken("s", match1to2);
        addRegexToken("ss", match1to2, match2);
        addParseToken(["s", "ss"], SECOND);
        var getSetSecond = makeGetSet("Seconds", false);
        addFormatToken("S", 0, 0, function() {
          return ~~(this.millisecond() / 100);
        });
        addFormatToken(0, ["SS", 2], 0, function() {
          return ~~(this.millisecond() / 10);
        });
        addFormatToken(0, ["SSS", 3], 0, "millisecond");
        addFormatToken(0, ["SSSS", 4], 0, function() {
          return this.millisecond() * 10;
        });
        addFormatToken(0, ["SSSSS", 5], 0, function() {
          return this.millisecond() * 100;
        });
        addFormatToken(0, ["SSSSSS", 6], 0, function() {
          return this.millisecond() * 1e3;
        });
        addFormatToken(0, ["SSSSSSS", 7], 0, function() {
          return this.millisecond() * 1e4;
        });
        addFormatToken(0, ["SSSSSSSS", 8], 0, function() {
          return this.millisecond() * 1e5;
        });
        addFormatToken(0, ["SSSSSSSSS", 9], 0, function() {
          return this.millisecond() * 1e6;
        });
        addUnitAlias("millisecond", "ms");
        addUnitPriority("millisecond", 16);
        addRegexToken("S", match1to3, match1);
        addRegexToken("SS", match1to3, match2);
        addRegexToken("SSS", match1to3, match3);
        var token, getSetMillisecond;
        for (token = "SSSS"; token.length <= 9; token += "S") {
          addRegexToken(token, matchUnsigned);
        }
        function parseMs(input, array) {
          array[MILLISECOND] = toInt(("0." + input) * 1e3);
        }
        for (token = "S"; token.length <= 9; token += "S") {
          addParseToken(token, parseMs);
        }
        getSetMillisecond = makeGetSet("Milliseconds", false);
        addFormatToken("z", 0, 0, "zoneAbbr");
        addFormatToken("zz", 0, 0, "zoneName");
        function getZoneAbbr() {
          return this._isUTC ? "UTC" : "";
        }
        function getZoneName() {
          return this._isUTC ? "Coordinated Universal Time" : "";
        }
        var proto = Moment.prototype;
        proto.add = add;
        proto.calendar = calendar$1;
        proto.clone = clone;
        proto.diff = diff;
        proto.endOf = endOf;
        proto.format = format;
        proto.from = from;
        proto.fromNow = fromNow;
        proto.to = to;
        proto.toNow = toNow;
        proto.get = stringGet;
        proto.invalidAt = invalidAt;
        proto.isAfter = isAfter;
        proto.isBefore = isBefore;
        proto.isBetween = isBetween;
        proto.isSame = isSame;
        proto.isSameOrAfter = isSameOrAfter;
        proto.isSameOrBefore = isSameOrBefore;
        proto.isValid = isValid$2;
        proto.lang = lang;
        proto.locale = locale;
        proto.localeData = localeData;
        proto.max = prototypeMax;
        proto.min = prototypeMin;
        proto.parsingFlags = parsingFlags;
        proto.set = stringSet;
        proto.startOf = startOf;
        proto.subtract = subtract;
        proto.toArray = toArray;
        proto.toObject = toObject;
        proto.toDate = toDate;
        proto.toISOString = toISOString;
        proto.inspect = inspect;
        if (typeof Symbol !== "undefined" && Symbol.for != null) {
          proto[/* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom")] = function() {
            return "Moment<" + this.format() + ">";
          };
        }
        proto.toJSON = toJSON;
        proto.toString = toString;
        proto.unix = unix;
        proto.valueOf = valueOf;
        proto.creationData = creationData;
        proto.eraName = getEraName;
        proto.eraNarrow = getEraNarrow;
        proto.eraAbbr = getEraAbbr;
        proto.eraYear = getEraYear;
        proto.year = getSetYear;
        proto.isLeapYear = getIsLeapYear;
        proto.weekYear = getSetWeekYear;
        proto.isoWeekYear = getSetISOWeekYear;
        proto.quarter = proto.quarters = getSetQuarter;
        proto.month = getSetMonth;
        proto.daysInMonth = getDaysInMonth;
        proto.week = proto.weeks = getSetWeek;
        proto.isoWeek = proto.isoWeeks = getSetISOWeek;
        proto.weeksInYear = getWeeksInYear;
        proto.weeksInWeekYear = getWeeksInWeekYear;
        proto.isoWeeksInYear = getISOWeeksInYear;
        proto.isoWeeksInISOWeekYear = getISOWeeksInISOWeekYear;
        proto.date = getSetDayOfMonth;
        proto.day = proto.days = getSetDayOfWeek;
        proto.weekday = getSetLocaleDayOfWeek;
        proto.isoWeekday = getSetISODayOfWeek;
        proto.dayOfYear = getSetDayOfYear;
        proto.hour = proto.hours = getSetHour;
        proto.minute = proto.minutes = getSetMinute;
        proto.second = proto.seconds = getSetSecond;
        proto.millisecond = proto.milliseconds = getSetMillisecond;
        proto.utcOffset = getSetOffset;
        proto.utc = setOffsetToUTC;
        proto.local = setOffsetToLocal;
        proto.parseZone = setOffsetToParsedOffset;
        proto.hasAlignedHourOffset = hasAlignedHourOffset;
        proto.isDST = isDaylightSavingTime;
        proto.isLocal = isLocal;
        proto.isUtcOffset = isUtcOffset;
        proto.isUtc = isUtc;
        proto.isUTC = isUtc;
        proto.zoneAbbr = getZoneAbbr;
        proto.zoneName = getZoneName;
        proto.dates = deprecate(
          "dates accessor is deprecated. Use date instead.",
          getSetDayOfMonth
        );
        proto.months = deprecate(
          "months accessor is deprecated. Use month instead",
          getSetMonth
        );
        proto.years = deprecate(
          "years accessor is deprecated. Use year instead",
          getSetYear
        );
        proto.zone = deprecate(
          "moment().zone is deprecated, use moment().utcOffset instead. http://momentjs.com/guides/#/warnings/zone/",
          getSetZone
        );
        proto.isDSTShifted = deprecate(
          "isDSTShifted is deprecated. See http://momentjs.com/guides/#/warnings/dst-shifted/ for more information",
          isDaylightSavingTimeShifted
        );
        function createUnix(input) {
          return createLocal(input * 1e3);
        }
        function createInZone() {
          return createLocal.apply(null, arguments).parseZone();
        }
        function preParsePostFormat(string) {
          return string;
        }
        var proto$1 = Locale.prototype;
        proto$1.calendar = calendar;
        proto$1.longDateFormat = longDateFormat;
        proto$1.invalidDate = invalidDate;
        proto$1.ordinal = ordinal;
        proto$1.preparse = preParsePostFormat;
        proto$1.postformat = preParsePostFormat;
        proto$1.relativeTime = relativeTime;
        proto$1.pastFuture = pastFuture;
        proto$1.set = set;
        proto$1.eras = localeEras;
        proto$1.erasParse = localeErasParse;
        proto$1.erasConvertYear = localeErasConvertYear;
        proto$1.erasAbbrRegex = erasAbbrRegex;
        proto$1.erasNameRegex = erasNameRegex;
        proto$1.erasNarrowRegex = erasNarrowRegex;
        proto$1.months = localeMonths;
        proto$1.monthsShort = localeMonthsShort;
        proto$1.monthsParse = localeMonthsParse;
        proto$1.monthsRegex = monthsRegex;
        proto$1.monthsShortRegex = monthsShortRegex;
        proto$1.week = localeWeek;
        proto$1.firstDayOfYear = localeFirstDayOfYear;
        proto$1.firstDayOfWeek = localeFirstDayOfWeek;
        proto$1.weekdays = localeWeekdays;
        proto$1.weekdaysMin = localeWeekdaysMin;
        proto$1.weekdaysShort = localeWeekdaysShort;
        proto$1.weekdaysParse = localeWeekdaysParse;
        proto$1.weekdaysRegex = weekdaysRegex;
        proto$1.weekdaysShortRegex = weekdaysShortRegex;
        proto$1.weekdaysMinRegex = weekdaysMinRegex;
        proto$1.isPM = localeIsPM;
        proto$1.meridiem = localeMeridiem;
        function get$1(format2, index, field, setter) {
          var locale2 = getLocale(), utc = createUTC().set(setter, index);
          return locale2[field](utc, format2);
        }
        function listMonthsImpl(format2, index, field) {
          if (isNumber3(format2)) {
            index = format2;
            format2 = void 0;
          }
          format2 = format2 || "";
          if (index != null) {
            return get$1(format2, index, field, "month");
          }
          var i, out = [];
          for (i = 0; i < 12; i++) {
            out[i] = get$1(format2, i, field, "month");
          }
          return out;
        }
        function listWeekdaysImpl(localeSorted, format2, index, field) {
          if (typeof localeSorted === "boolean") {
            if (isNumber3(format2)) {
              index = format2;
              format2 = void 0;
            }
            format2 = format2 || "";
          } else {
            format2 = localeSorted;
            index = format2;
            localeSorted = false;
            if (isNumber3(format2)) {
              index = format2;
              format2 = void 0;
            }
            format2 = format2 || "";
          }
          var locale2 = getLocale(), shift = localeSorted ? locale2._week.dow : 0, i, out = [];
          if (index != null) {
            return get$1(format2, (index + shift) % 7, field, "day");
          }
          for (i = 0; i < 7; i++) {
            out[i] = get$1(format2, (i + shift) % 7, field, "day");
          }
          return out;
        }
        function listMonths(format2, index) {
          return listMonthsImpl(format2, index, "months");
        }
        function listMonthsShort(format2, index) {
          return listMonthsImpl(format2, index, "monthsShort");
        }
        function listWeekdays(localeSorted, format2, index) {
          return listWeekdaysImpl(localeSorted, format2, index, "weekdays");
        }
        function listWeekdaysShort(localeSorted, format2, index) {
          return listWeekdaysImpl(localeSorted, format2, index, "weekdaysShort");
        }
        function listWeekdaysMin(localeSorted, format2, index) {
          return listWeekdaysImpl(localeSorted, format2, index, "weekdaysMin");
        }
        getSetGlobalLocale("en", {
          eras: [
            {
              since: "0001-01-01",
              until: Infinity,
              offset: 1,
              name: "Anno Domini",
              narrow: "AD",
              abbr: "AD"
            },
            {
              since: "0000-12-31",
              until: -Infinity,
              offset: 1,
              name: "Before Christ",
              narrow: "BC",
              abbr: "BC"
            }
          ],
          dayOfMonthOrdinalParse: /\d{1,2}(th|st|nd|rd)/,
          ordinal: function(number) {
            var b = number % 10, output = toInt(number % 100 / 10) === 1 ? "th" : b === 1 ? "st" : b === 2 ? "nd" : b === 3 ? "rd" : "th";
            return number + output;
          }
        });
        hooks.lang = deprecate(
          "moment.lang is deprecated. Use moment.locale instead.",
          getSetGlobalLocale
        );
        hooks.langData = deprecate(
          "moment.langData is deprecated. Use moment.localeData instead.",
          getLocale
        );
        var mathAbs = Math.abs;
        function abs() {
          var data = this._data;
          this._milliseconds = mathAbs(this._milliseconds);
          this._days = mathAbs(this._days);
          this._months = mathAbs(this._months);
          data.milliseconds = mathAbs(data.milliseconds);
          data.seconds = mathAbs(data.seconds);
          data.minutes = mathAbs(data.minutes);
          data.hours = mathAbs(data.hours);
          data.months = mathAbs(data.months);
          data.years = mathAbs(data.years);
          return this;
        }
        function addSubtract$1(duration, input, value, direction) {
          var other = createDuration(input, value);
          duration._milliseconds += direction * other._milliseconds;
          duration._days += direction * other._days;
          duration._months += direction * other._months;
          return duration._bubble();
        }
        function add$1(input, value) {
          return addSubtract$1(this, input, value, 1);
        }
        function subtract$1(input, value) {
          return addSubtract$1(this, input, value, -1);
        }
        function absCeil(number) {
          if (number < 0) {
            return Math.floor(number);
          } else {
            return Math.ceil(number);
          }
        }
        function bubble() {
          var milliseconds2 = this._milliseconds, days2 = this._days, months2 = this._months, data = this._data, seconds2, minutes2, hours2, years2, monthsFromDays;
          if (!(milliseconds2 >= 0 && days2 >= 0 && months2 >= 0 || milliseconds2 <= 0 && days2 <= 0 && months2 <= 0)) {
            milliseconds2 += absCeil(monthsToDays(months2) + days2) * 864e5;
            days2 = 0;
            months2 = 0;
          }
          data.milliseconds = milliseconds2 % 1e3;
          seconds2 = absFloor(milliseconds2 / 1e3);
          data.seconds = seconds2 % 60;
          minutes2 = absFloor(seconds2 / 60);
          data.minutes = minutes2 % 60;
          hours2 = absFloor(minutes2 / 60);
          data.hours = hours2 % 24;
          days2 += absFloor(hours2 / 24);
          monthsFromDays = absFloor(daysToMonths(days2));
          months2 += monthsFromDays;
          days2 -= absCeil(monthsToDays(monthsFromDays));
          years2 = absFloor(months2 / 12);
          months2 %= 12;
          data.days = days2;
          data.months = months2;
          data.years = years2;
          return this;
        }
        function daysToMonths(days2) {
          return days2 * 4800 / 146097;
        }
        function monthsToDays(months2) {
          return months2 * 146097 / 4800;
        }
        function as(units) {
          if (!this.isValid()) {
            return NaN;
          }
          var days2, months2, milliseconds2 = this._milliseconds;
          units = normalizeUnits(units);
          if (units === "month" || units === "quarter" || units === "year") {
            days2 = this._days + milliseconds2 / 864e5;
            months2 = this._months + daysToMonths(days2);
            switch (units) {
              case "month":
                return months2;
              case "quarter":
                return months2 / 3;
              case "year":
                return months2 / 12;
            }
          } else {
            days2 = this._days + Math.round(monthsToDays(this._months));
            switch (units) {
              case "week":
                return days2 / 7 + milliseconds2 / 6048e5;
              case "day":
                return days2 + milliseconds2 / 864e5;
              case "hour":
                return days2 * 24 + milliseconds2 / 36e5;
              case "minute":
                return days2 * 1440 + milliseconds2 / 6e4;
              case "second":
                return days2 * 86400 + milliseconds2 / 1e3;
              // Math.floor prevents floating point math errors here
              case "millisecond":
                return Math.floor(days2 * 864e5) + milliseconds2;
              default:
                throw new Error("Unknown unit " + units);
            }
          }
        }
        function valueOf$1() {
          if (!this.isValid()) {
            return NaN;
          }
          return this._milliseconds + this._days * 864e5 + this._months % 12 * 2592e6 + toInt(this._months / 12) * 31536e6;
        }
        function makeAs(alias) {
          return function() {
            return this.as(alias);
          };
        }
        var asMilliseconds = makeAs("ms"), asSeconds = makeAs("s"), asMinutes = makeAs("m"), asHours = makeAs("h"), asDays = makeAs("d"), asWeeks = makeAs("w"), asMonths = makeAs("M"), asQuarters = makeAs("Q"), asYears = makeAs("y");
        function clone$1() {
          return createDuration(this);
        }
        function get$2(units) {
          units = normalizeUnits(units);
          return this.isValid() ? this[units + "s"]() : NaN;
        }
        function makeGetter(name) {
          return function() {
            return this.isValid() ? this._data[name] : NaN;
          };
        }
        var milliseconds = makeGetter("milliseconds"), seconds = makeGetter("seconds"), minutes = makeGetter("minutes"), hours = makeGetter("hours"), days = makeGetter("days"), months = makeGetter("months"), years = makeGetter("years");
        function weeks() {
          return absFloor(this.days() / 7);
        }
        var round = Math.round, thresholds = {
          ss: 44,
          // a few seconds to seconds
          s: 45,
          // seconds to minute
          m: 45,
          // minutes to hour
          h: 22,
          // hours to day
          d: 26,
          // days to month/week
          w: null,
          // weeks to month
          M: 11
          // months to year
        };
        function substituteTimeAgo(string, number, withoutSuffix, isFuture, locale2) {
          return locale2.relativeTime(number || 1, !!withoutSuffix, string, isFuture);
        }
        function relativeTime$1(posNegDuration, withoutSuffix, thresholds2, locale2) {
          var duration = createDuration(posNegDuration).abs(), seconds2 = round(duration.as("s")), minutes2 = round(duration.as("m")), hours2 = round(duration.as("h")), days2 = round(duration.as("d")), months2 = round(duration.as("M")), weeks2 = round(duration.as("w")), years2 = round(duration.as("y")), a = seconds2 <= thresholds2.ss && ["s", seconds2] || seconds2 < thresholds2.s && ["ss", seconds2] || minutes2 <= 1 && ["m"] || minutes2 < thresholds2.m && ["mm", minutes2] || hours2 <= 1 && ["h"] || hours2 < thresholds2.h && ["hh", hours2] || days2 <= 1 && ["d"] || days2 < thresholds2.d && ["dd", days2];
          if (thresholds2.w != null) {
            a = a || weeks2 <= 1 && ["w"] || weeks2 < thresholds2.w && ["ww", weeks2];
          }
          a = a || months2 <= 1 && ["M"] || months2 < thresholds2.M && ["MM", months2] || years2 <= 1 && ["y"] || ["yy", years2];
          a[2] = withoutSuffix;
          a[3] = +posNegDuration > 0;
          a[4] = locale2;
          return substituteTimeAgo.apply(null, a);
        }
        function getSetRelativeTimeRounding(roundingFunction) {
          if (roundingFunction === void 0) {
            return round;
          }
          if (typeof roundingFunction === "function") {
            round = roundingFunction;
            return true;
          }
          return false;
        }
        function getSetRelativeTimeThreshold(threshold, limit) {
          if (thresholds[threshold] === void 0) {
            return false;
          }
          if (limit === void 0) {
            return thresholds[threshold];
          }
          thresholds[threshold] = limit;
          if (threshold === "s") {
            thresholds.ss = limit - 1;
          }
          return true;
        }
        function humanize(argWithSuffix, argThresholds) {
          if (!this.isValid()) {
            return this.localeData().invalidDate();
          }
          var withSuffix = false, th = thresholds, locale2, output;
          if (typeof argWithSuffix === "object") {
            argThresholds = argWithSuffix;
            argWithSuffix = false;
          }
          if (typeof argWithSuffix === "boolean") {
            withSuffix = argWithSuffix;
          }
          if (typeof argThresholds === "object") {
            th = Object.assign({}, thresholds, argThresholds);
            if (argThresholds.s != null && argThresholds.ss == null) {
              th.ss = argThresholds.s - 1;
            }
          }
          locale2 = this.localeData();
          output = relativeTime$1(this, !withSuffix, th, locale2);
          if (withSuffix) {
            output = locale2.pastFuture(+this, output);
          }
          return locale2.postformat(output);
        }
        var abs$1 = Math.abs;
        function sign(x) {
          return (x > 0) - (x < 0) || +x;
        }
        function toISOString$1() {
          if (!this.isValid()) {
            return this.localeData().invalidDate();
          }
          var seconds2 = abs$1(this._milliseconds) / 1e3, days2 = abs$1(this._days), months2 = abs$1(this._months), minutes2, hours2, years2, s, total = this.asSeconds(), totalSign, ymSign, daysSign, hmsSign;
          if (!total) {
            return "P0D";
          }
          minutes2 = absFloor(seconds2 / 60);
          hours2 = absFloor(minutes2 / 60);
          seconds2 %= 60;
          minutes2 %= 60;
          years2 = absFloor(months2 / 12);
          months2 %= 12;
          s = seconds2 ? seconds2.toFixed(3).replace(/\.?0+$/, "") : "";
          totalSign = total < 0 ? "-" : "";
          ymSign = sign(this._months) !== sign(total) ? "-" : "";
          daysSign = sign(this._days) !== sign(total) ? "-" : "";
          hmsSign = sign(this._milliseconds) !== sign(total) ? "-" : "";
          return totalSign + "P" + (years2 ? ymSign + years2 + "Y" : "") + (months2 ? ymSign + months2 + "M" : "") + (days2 ? daysSign + days2 + "D" : "") + (hours2 || minutes2 || seconds2 ? "T" : "") + (hours2 ? hmsSign + hours2 + "H" : "") + (minutes2 ? hmsSign + minutes2 + "M" : "") + (seconds2 ? hmsSign + s + "S" : "");
        }
        var proto$2 = Duration.prototype;
        proto$2.isValid = isValid$1;
        proto$2.abs = abs;
        proto$2.add = add$1;
        proto$2.subtract = subtract$1;
        proto$2.as = as;
        proto$2.asMilliseconds = asMilliseconds;
        proto$2.asSeconds = asSeconds;
        proto$2.asMinutes = asMinutes;
        proto$2.asHours = asHours;
        proto$2.asDays = asDays;
        proto$2.asWeeks = asWeeks;
        proto$2.asMonths = asMonths;
        proto$2.asQuarters = asQuarters;
        proto$2.asYears = asYears;
        proto$2.valueOf = valueOf$1;
        proto$2._bubble = bubble;
        proto$2.clone = clone$1;
        proto$2.get = get$2;
        proto$2.milliseconds = milliseconds;
        proto$2.seconds = seconds;
        proto$2.minutes = minutes;
        proto$2.hours = hours;
        proto$2.days = days;
        proto$2.weeks = weeks;
        proto$2.months = months;
        proto$2.years = years;
        proto$2.humanize = humanize;
        proto$2.toISOString = toISOString$1;
        proto$2.toString = toISOString$1;
        proto$2.toJSON = toISOString$1;
        proto$2.locale = locale;
        proto$2.localeData = localeData;
        proto$2.toIsoString = deprecate(
          "toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)",
          toISOString$1
        );
        proto$2.lang = lang;
        addFormatToken("X", 0, 0, "unix");
        addFormatToken("x", 0, 0, "valueOf");
        addRegexToken("x", matchSigned);
        addRegexToken("X", matchTimestamp);
        addParseToken("X", function(input, array, config) {
          config._d = new Date(parseFloat(input) * 1e3);
        });
        addParseToken("x", function(input, array, config) {
          config._d = new Date(toInt(input));
        });
        hooks.version = "2.29.4";
        setHookCallback(createLocal);
        hooks.fn = proto;
        hooks.min = min;
        hooks.max = max;
        hooks.now = now;
        hooks.utc = createUTC;
        hooks.unix = createUnix;
        hooks.months = listMonths;
        hooks.isDate = isDate;
        hooks.locale = getSetGlobalLocale;
        hooks.invalid = createInvalid;
        hooks.duration = createDuration;
        hooks.isMoment = isMoment;
        hooks.weekdays = listWeekdays;
        hooks.parseZone = createInZone;
        hooks.localeData = getLocale;
        hooks.isDuration = isDuration;
        hooks.monthsShort = listMonthsShort;
        hooks.weekdaysMin = listWeekdaysMin;
        hooks.defineLocale = defineLocale;
        hooks.updateLocale = updateLocale;
        hooks.locales = listLocales;
        hooks.weekdaysShort = listWeekdaysShort;
        hooks.normalizeUnits = normalizeUnits;
        hooks.relativeTimeRounding = getSetRelativeTimeRounding;
        hooks.relativeTimeThreshold = getSetRelativeTimeThreshold;
        hooks.calendarFormat = getCalendarFormat;
        hooks.prototype = proto;
        hooks.HTML5_FMT = {
          DATETIME_LOCAL: "YYYY-MM-DDTHH:mm",
          // <input type="datetime-local" />
          DATETIME_LOCAL_SECONDS: "YYYY-MM-DDTHH:mm:ss",
          // <input type="datetime-local" step="1" />
          DATETIME_LOCAL_MS: "YYYY-MM-DDTHH:mm:ss.SSS",
          // <input type="datetime-local" step="0.001" />
          DATE: "YYYY-MM-DD",
          // <input type="date" />
          TIME: "HH:mm",
          // <input type="time" />
          TIME_SECONDS: "HH:mm:ss",
          // <input type="time" step="1" />
          TIME_MS: "HH:mm:ss.SSS",
          // <input type="time" step="0.001" />
          WEEK: "GGGG-[W]WW",
          // <input type="week" />
          MONTH: "YYYY-MM"
          // <input type="month" />
        };
        return hooks;
      }));
    }
  });

  // src/date-time.ts
  var DateTimeParser, import_moment, DateTime;
  var init_date_time = __esm({
    "src/date-time.ts"() {
      "use strict";
      init_esbuild_process_shim();
      DateTimeParser = __toESM(require_date_time_parser());
      import_moment = __toESM(require_moment());
      DateTime = class {
        // Public: Parse the given string and return associated {Date}.
        //
        // - `string` The date/time {String}.
        //
        // Returns {Date} or null.
        static parse(string) {
          try {
            return DateTimeParser.parse(string, { moment: import_moment.default }).toDate();
          } catch {
            const m = (0, import_moment.default)(string, import_moment.default.ISO_8601, true);
            if (m.isValid()) {
              return m.toDate();
            } else {
              return null;
            }
          }
        }
        // Public: Format the given date/time {String} or {Date} as a minimal absolute date/time {String}.
        //
        // - `dateOrString` The date/time {String} or {Date} to format.
        //
        // Returns {String}.
        static format(dateOrString, showMillisecondsIfNeeded, showSecondsIfNeeded) {
          let m;
          if (showMillisecondsIfNeeded == null) {
            showMillisecondsIfNeeded = true;
          }
          if (showSecondsIfNeeded == null) {
            showSecondsIfNeeded = true;
          }
          try {
            m = DateTimeParser.parse(dateOrString, { moment: import_moment.default });
          } catch {
            m = (0, import_moment.default)(dateOrString, import_moment.default.ISO_8601, true);
            if (!m.isValid()) {
              return "invalid date";
            }
          }
          if (m.milliseconds() && showMillisecondsIfNeeded) {
            return m.format("YYYY-MM-DD HH:mm:ss:SSS");
          } else if (m.seconds() && showSecondsIfNeeded) {
            return m.format("YYYY-MM-DD HH:mm:ss");
          } else if (m.hours() || m.minutes()) {
            return m.format("YYYY-MM-DD HH:mm");
          } else {
            return m.format("YYYY-MM-DD");
          }
        }
      };
    }
  });

  // src/mutation.ts
  var _Mutation, Mutation;
  var init_mutation = __esm({
    "src/mutation.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_util();
      _Mutation = class _Mutation {
        constructor(target, type) {
          // Public: Read-only name of changed attribute in the target {Item}, or null.
          this.attributeName = null;
          // Public: Read-only previous value of changed attribute in the target
          // {Item}, or null.
          this.attributeOldValue = null;
          // Preserved expando from the original code: only ever copied, never set.
          this.attributeNewValue = void 0;
          // Public: Read-only value of the body text location where the insert started
          // in the target {Item}, or null.
          this.insertedTextLocation = null;
          // Public: Read-only {Number} length of the inserted body text in the target
          // {Item}, or null.
          this.insertedTextLength = null;
          // Public: Read-only {AttributedString} of replaced body text in the target
          // {Item}, or null.
          this.replacedText = null;
          // Public: Read-only {Array} of child {Item}s added to the target.
          this.addedItems = null;
          // Public: Read-only {Array} of child {Item}s removed from the target.
          this.removedItems = null;
          // Public: Read-only previous sibling {Item} of the added or removed Items,
          // or null.
          this.previousSibling = null;
          // Public: Read-only next sibling {Item} of the added or removed Items, or
          // null.
          this.nextSibling = null;
          this.target = target;
          this.type = type;
          this.flattendedAddedItems = null;
          this.flattenedRemovedItems = null;
        }
        // Public: Read-only {Number} length of replaced body text in the target
        // {Item}, or null.
        get replacedTextLength() {
          return this.replacedText.length;
        }
        static createAttributeMutation(target, attributeName, attributeOldValue) {
          assert(attributeName, "Expect valid attribute name");
          const mutation = new _Mutation(target, _Mutation.ATTRIBUTE_CHANGED);
          mutation.attributeName = attributeName;
          mutation.attributeOldValue = attributeOldValue;
          return mutation;
        }
        static createBodyMutation(target, insertedTextLocation, insertedTextLength, replacedText) {
          assert(insertedTextLocation != null, "Expect valid insertedTextLocation");
          assert(insertedTextLength != null, "Expect valid insertedTextLength");
          const mutation = new _Mutation(target, _Mutation.BODY_CHANGED);
          mutation.insertedTextLocation = insertedTextLocation;
          mutation.insertedTextLength = insertedTextLength;
          mutation.replacedText = replacedText;
          return mutation;
        }
        static createChildrenMutation(target, addedItems, removedItems, previousSibling, nextSibling2) {
          assert(addedItems.length > 0 || removedItems.length > 0, "Children added or removed");
          const mutation = new _Mutation(target, _Mutation.CHILDREN_CHANGED);
          mutation.addedItems = (addedItems != null ? addedItems.slice() : void 0) || [];
          mutation.removedItems = (removedItems != null ? removedItems.slice() : void 0) || [];
          mutation.previousSibling = previousSibling;
          mutation.nextSibling = nextSibling2;
          return mutation;
        }
        copy() {
          const mutation = new _Mutation(this.target, this.type);
          mutation.attributeName = this.attributeName;
          mutation.attributeNewValue = this.attributeNewValue;
          mutation.attributeOldValue = this.attributeOldValue;
          mutation.insertedTextLocation = this.insertedTextLocation;
          mutation.insertedTextLength = this.insertedTextLength;
          mutation.replacedText = this.replacedText != null ? this.replacedText.clone() : null;
          mutation.addedItems = this.addedItems;
          mutation.removedItems = this.removedItems;
          mutation.previousSibling = this.previousSibling;
          mutation.nextSibling = this.nextSibling;
          return mutation;
        }
        getFlattendedAddedItems() {
          if (!this.flattendedAddedItems) {
            this.flattendedAddedItems = [];
            for (const each of this.addedItems) {
              this.flattendedAddedItems.push(each);
              if (each.hasChildren) {
                for (const eachDescendant of each.descendants) {
                  this.flattendedAddedItems.push(eachDescendant);
                }
              }
            }
          }
          return this.flattendedAddedItems;
        }
        getFlattendedAddedItemIDs() {
          return this.getFlattendedAddedItems().map((each) => each.id);
        }
        getFlattendedRemovedItems() {
          if (!this.flattenedRemovedItems) {
            this.flattenedRemovedItems = [];
            for (const each of this.removedItems) {
              this.flattenedRemovedItems.push(each);
              if (each.hasChildren) {
                for (const eachDescendant of each.descendants) {
                  this.flattenedRemovedItems.push(eachDescendant);
                }
              }
            }
          }
          return this.flattenedRemovedItems;
        }
        getFlattendedRemovedItemIDs() {
          return this.getFlattendedRemovedItems().map((each) => each.id);
        }
        performUndoOperation() {
          switch (this.type) {
            case _Mutation.ATTRIBUTE_CHANGED:
              return this.target.setAttribute(this.attributeName, this.attributeOldValue);
            case _Mutation.BODY_CHANGED:
              return this.target.replaceBodyRange(this.insertedTextLocation, this.insertedTextLength, this.replacedText);
            case _Mutation.CHILDREN_CHANGED:
              if (this.addedItems.length) {
                this.target.removeChildren(this.addedItems);
              }
              if (this.removedItems.length) {
                return this.target.insertChildrenBefore(this.removedItems, this.nextSibling, true);
              }
              break;
          }
        }
        coalesce(operation) {
          if (!(operation instanceof _Mutation)) {
            return false;
          }
          if (this.target !== operation.target) {
            return false;
          }
          if (this.type !== operation.type) {
            return false;
          }
          if (this.type !== _Mutation.BODY_CHANGED) {
            return false;
          }
          const thisInsertedTextLocation = this.insertedTextLocation;
          const thisInsertLength = this.insertedTextLength;
          const thisInsertEnd = thisInsertedTextLocation + thisInsertLength;
          const newInsertedTextLocation = operation.insertedTextLocation;
          const newInsertedTextLength = operation.insertedTextLength;
          const newReplaceLength = operation.replacedText.length;
          const newReplaceEnd = newInsertedTextLocation + newReplaceLength;
          const singleInsertAtEnd = newInsertedTextLocation === thisInsertEnd && newInsertedTextLength === 1 && newReplaceLength === 0;
          const singleDeleteFromEnd = newReplaceEnd === thisInsertEnd && newInsertedTextLength === 0 && newReplaceLength === 1;
          if (singleInsertAtEnd) {
            this.insertedTextLength++;
            return true;
          } else if (singleDeleteFromEnd) {
            if (newInsertedTextLocation < thisInsertedTextLocation) {
              this.replacedText.insertText(0, operation.replacedText);
              this.insertedTextLocation--;
            } else {
              this.insertedTextLength--;
            }
            return true;
          } else {
            return false;
          }
        }
      };
      /*
      Section: Constants
      */
      // Public: ATTRIBUTE_CHANGED Mutation type constant.
      _Mutation.ATTRIBUTE_CHANGED = "attribute";
      // Public: BODY_CHANGED Mutation type constant.
      _Mutation.BODY_CHANGED = "body";
      // Public: CHILDREN_CHANGED Mutation type constant.
      _Mutation.CHILDREN_CHANGED = "children";
      Mutation = _Mutation;
    }
  });

  // src/item.ts
  var import_string_hash, Item;
  var init_item = __esm({
    "src/item.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_attributed_string();
      import_string_hash = __toESM(require_string_hash());
      init_date_time();
      init_mutation();
      init_util();
      Item = class _Item {
        constructor(outline, text, id, remappedIDCallback) {
          // Public: Read-only parent {Item}.
          this.parent = null;
          // Public: Read-only first child {Item}.
          this.firstChild = null;
          // Public: Read-only last child {Item}.
          this.lastChild = null;
          // Public: Read-only previous sibling {Item}.
          this.previousSibling = null;
          // Public: Read-only next sibling {Item}.
          this.nextSibling = null;
          /*
          Not going to support nested elements for styling, makes invalidating to hard for now.
          parentNode: null
          Object.defineProperty @::, 'parentNode',
            get: -> @parent
          */
          // Public: Read-only key/value object of the attributes associated with this
          // {Item}.
          this.attributes = null;
          this.id = outline.nextOutlineUniqueItemID(id);
          this.cachedBranchContentID = null;
          this.outline = outline;
          this.inOutline = false;
          this.hasBeenInOutline = false;
          this.bodyHighlighted = null;
          if (text instanceof AttributedString) {
            this.body = text;
          } else {
            this.body = new AttributedString(text);
          }
          outline.itemDidChangeBody(this, "");
          if (id !== this.id) {
            if (remappedIDCallback && id) {
              remappedIDCallback(id, this.id, this);
            }
          }
        }
        get contentID() {
          return (0, import_string_hash.default)(this.bodyString);
        }
        get branchContentID() {
          if (!this.cachedBranchContentID) {
            const childBranchContentIDs = [this.contentID];
            let each = this.firstChild;
            while (each) {
              childBranchContentIDs.push(each.branchContentID);
              each = each.nextSibling;
            }
            this.cachedBranchContentID = `${(0, import_string_hash.default)(childBranchContentIDs.join(""))}`;
          }
          return this.cachedBranchContentID;
        }
        /*
        Section: Structure
        */
        // Public: Read-only true if item is contained by root of owning {Outline}.
        get isInOutline() {
          return this.inOutline;
        }
        set isInOutline(isInOutline) {
          if (this.inOutline !== isInOutline) {
            if (isInOutline) {
              this.hasBeenInOutline = true;
              this.outline.idsToItems.set(this.id, this);
            } else {
              this.outline.idsToItems.delete(this.id);
            }
            this.inOutline = isInOutline;
            let each = this.firstChild;
            while (each) {
              each.isInOutline = isInOutline;
              each = each.nextSibling;
            }
          }
        }
        // Public: Read-only true if is {::outline} root {Item}.
        get isOutlineRoot() {
          return this === this.outline.root;
        }
        get localRoot() {
          if (this.isInOutline) {
            return this.outline.root;
          } else {
            let each = this;
            while (each.parent) {
              each = each.parent;
            }
            return each;
          }
        }
        // Public: Read-only depth of {Item} in outline structure. Calculated by
        // summing the {Item::indent} of this item and it's ancestors.
        get depth() {
          let depth = this.indent;
          let ancestor = this.parent;
          while (ancestor) {
            depth += ancestor.indent;
            ancestor = ancestor.parent;
          }
          return depth;
        }
        get row() {
          if (this.isOutlineRoot) {
            return -1;
          }
          let row = 0;
          let each = this.previousItem;
          while (each) {
            row++;
            each = each.previousItem;
          }
          return row;
        }
        // Public: Read-only previous branch {Item}.
        get previousBranch() {
          return this.previousSibling || this.previousItem;
        }
        // Public: Read-only next branch {Item}.
        get nextBranch() {
          return this.lastBranchItem.nextItem;
        }
        // Public: Read-only {Array} of ancestor {Item}s.
        get ancestors() {
          const ancestors = [];
          let each = this.parent;
          while (each) {
            ancestors.unshift(each);
            each = each.parent;
          }
          return ancestors;
        }
        // Public: Read-only {Array} of descendant {Item}s.
        get descendants() {
          const descendants = [];
          const end = this.nextBranch;
          let each = this.nextItem;
          while (each !== end) {
            descendants.push(each);
            each = each.nextItem;
          }
          return descendants;
        }
        // Public: Read-only last descendant {Item}.
        get lastDescendant() {
          let each = this.lastChild;
          while (each != null ? each.lastChild : void 0) {
            each = each.lastChild;
          }
          return each;
        }
        // Public: Read-only {Array} of this {Item} and its descendants.
        get branchItems() {
          const { descendants } = this;
          descendants.unshift(this);
          return descendants;
        }
        // Public: Last {Item} in branch rooted at this item.
        get lastBranchItem() {
          return this.lastDescendant || this;
        }
        // Public: Read-only previous {Item} in the outline.
        get previousItem() {
          const {
            previousSibling
          } = this;
          if (previousSibling) {
            return previousSibling.lastBranchItem;
          } else {
            const {
              parent
            } = this;
            if (!parent || parent.isOutlineRoot) {
              return null;
            } else {
              return parent;
            }
          }
        }
        get previousItemOrRoot() {
          return this.previousItem || this.parent;
        }
        // Public: Read-only next {Item} in the outline.
        get nextItem() {
          const {
            firstChild: firstChild2
          } = this;
          if (firstChild2) {
            return firstChild2;
          }
          let {
            nextSibling: nextSibling2
          } = this;
          if (nextSibling2) {
            return nextSibling2;
          }
          let {
            parent
          } = this;
          while (parent) {
            ({
              nextSibling: nextSibling2
            } = parent);
            if (nextSibling2) {
              return nextSibling2;
            }
            ({
              parent
            } = parent);
          }
          return null;
        }
        // Public: Read-only has children {Boolean}.
        get hasChildren() {
          return !!this.firstChild;
        }
        // Public: Read-only {Array} of child {Item}s.
        get children() {
          const children = [];
          let each = this.firstChild;
          while (each) {
            children.push(each);
            each = each.nextSibling;
          }
          return children;
        }
        /*
        Section: Mutate Structure
        */
        // Public: Visual indent of {Item} relative to parent. Normally this will be
        // 1 for children with a parent as they are indented one level beyond there
        // parent. But items can be visually over-indented in which case this value
        // would be greater then 1.
        get indent() {
          const indent = this.getAttribute("indent");
          if (indent) {
            return parseInt(indent, 10);
          } else if (this.parent) {
            return 1;
          } else {
            return 0;
          }
        }
        set indent(indent) {
          if (indent < 1) {
            indent = 1;
          }
          const { previousSibling, nextSibling: nextSibling2 } = this;
          if (previousSibling) {
            assert(indent <= previousSibling.indent, "item indent must be less then or equal to previousSibling indent");
          }
          if (nextSibling2) {
            assert(indent >= nextSibling2.indent, "item indent must be greater then or equal to nextSibling indent");
          }
          this.setAttribute("indent", this.parent && indent === 1 ? null : indent);
        }
        /*
        Section: Item Attributes
        */
        // Not used, except for in stylesheet-spec right now.
        get tagName() {
          return "item";
        }
        // Public: Read-only {Array} of this {Item}'s attribute names.
        get attributeNames() {
          if (this.attributes) {
            return Object.keys(this.attributes).sort();
          } else {
            return [];
          }
        }
        /*
        Section: Item Body Text
        */
        // Public: Body text as plain text {String}.
        get bodyString() {
          return this.body.string.toString();
        }
        set bodyString(text) {
          if (text == null) {
            text = "";
          }
          this.replaceBodyRange(0, -1, text);
        }
        // Public: Body "content" text as plain text {String}. Excludes trailing tags
        // and leading syntax. For example used when displaying items to user's in
        // menus.
        get bodyContentString() {
          const range = {};
          if (this.bodyHighlightedAttributedString.getFirstOccuranceOfAttribute("content", null, range) != null) {
            return this.bodyString.substr(range.location, range.length);
          } else {
            return this.bodyString;
          }
        }
        set bodyContentString(text) {
          if (text == null) {
            text = "";
          }
          const range = {};
          if (this.bodyHighlightedAttributedString.getFirstOccuranceOfAttribute("content", null, range) != null) {
            this.replaceBodyRange(range.location, range.length, text);
          } else {
            this.bodyString = text;
          }
        }
        get bodyHTMLString() {
          return this.bodyAttributedString.toInlineBMLString();
        }
        set bodyHTMLString(html) {
          this.bodyAttributedString = AttributedString.fromInlineBMLString(html);
        }
        // Public: Body text as immutable {AttributedString}. Do not modify this
        // AttributedString, instead use the other methods in this "Body Text"
        // section. They will both modify the string and create the appropriate
        // {Mutation} events needed to keep the outline valid.
        get bodyAttributedString() {
          if (this.isOutlineRoot) {
            return new AttributedString();
          }
          return this.body;
        }
        set bodyAttributedString(attributedText) {
          this.replaceBodyRange(0, -1, attributedText);
        }
        // Public: Syntax highlighted body text as immutable {AttributedString}.
        // Unlike `bodyAttributedString` this string contains attributes created by
        // syntax highlighting such as tag name and value ranges.
        //
        // Do not modify this AttributedString, instead use the other methods in this
        // "Body Text" section. They will both modify the string and create the
        // appropriate {Mutation} events needed to keep the outline valid.
        get bodyHighlightedAttributedString() {
          return this.bodyHighlighted != null ? this.bodyHighlighted : this.body;
        }
        clearCachedBranchContentID() {
          let each = this;
          while (each) {
            each.cachedBranchContentID = null;
            each = each.parent;
          }
        }
        /*
        Section: Clone
        */
        // Public: Clones this item.
        //
        // - `deep` (optional) defaults to true.
        //
        // Returns a duplicate {Item} with a new {::id}.
        clone(deep, remappedIDCallback) {
          return this.outline.cloneItem(this, deep, remappedIDCallback);
        }
        // Public: Determines if this item contains the given item.
        //
        // - `item` The {Item} to check for containment.
        //
        // Returns {Boolean}.
        contains(item) {
          let ancestor = item != null ? item.parent : void 0;
          while (ancestor) {
            if (ancestor === this) {
              return true;
            }
            ancestor = ancestor.parent;
          }
          return false;
        }
        // Public: Given an array of items determines and returns the common
        // ancestors of those items.
        //
        // - `items` {Array} of {Item}s.
        //
        // Returns a {Array} of common ancestor {Item}s.
        static getCommonAncestors(items) {
          const commonAncestors = [];
          const itemIDs = {};
          for (const each of items) {
            itemIDs[each.id] = true;
          }
          for (const each of items) {
            let p = each.parent;
            while (p && !itemIDs[p.id]) {
              p = p.parent;
            }
            if (!p) {
              commonAncestors.push(each);
            }
          }
          return commonAncestors;
        }
        // Build tree by processing items in order and builing structure based on
        // item depth. Build efficiently, single call to insertChildrenBefore for
        // each parent.
        static buildItemHiearchy(items, parentStack) {
          if (parentStack == null) {
            parentStack = [];
          }
          _Item.removeItemsFromParents(items);
          let roots = [];
          const siblingsStack = [];
          const insertSiblings = function(siblings2) {
            if (siblings2.parent) {
              const parentDepth = siblings2.parent.depth;
              const siblingsDepth = siblings2.depth;
              const siblingsIndent = siblingsDepth - parentDepth;
              for (const each of siblings2) {
                each.indent = siblingsIndent;
              }
              siblings2.parent.insertChildrenBefore(siblings2, null, true);
            } else {
              roots = roots.concat(siblings2);
            }
          };
          let siblings;
          for (const each of items) {
            const eachDepth = each.depth;
            while ((siblings = siblingsStack[siblingsStack.length - 1]) && siblings.depth > eachDepth) {
              insertSiblings(siblings);
              siblingsStack.pop();
            }
            if (siblings && siblings.depth === eachDepth) {
              siblings.push(each);
            } else {
              let parent;
              while ((parent = parentStack[parentStack.length - 1]) && parent.depth >= eachDepth) {
                parentStack.pop();
              }
              const newGroup = [each];
              newGroup.parent = parent;
              newGroup.depth = eachDepth;
              siblingsStack.push(newGroup);
            }
            parentStack.push(each);
          }
          while (siblingsStack.length) {
            siblings = siblingsStack[siblingsStack.length - 1];
            insertSiblings(siblings);
            siblingsStack.pop();
          }
          return roots;
        }
        static flattenItemHiearchy(items, removeFromParents) {
          if (removeFromParents == null) {
            removeFromParents = true;
          }
          const flattenedItems = [];
          for (const each of items) {
            flattenedItems.push(each);
            if (each.hasChildren) {
              for (const eachDescendant of each.descendants) {
                flattenedItems.push(eachDescendant);
              }
            }
          }
          if (removeFromParents) {
            this.removeItemsFromParents(flattenedItems);
          }
          return flattenedItems;
        }
        // Removes items efficiently in minimal number of mutations. Assumes that
        // items are in continiguous outline order.
        static removeItemsFromParents(items) {
          let siblings = [];
          let previous = null;
          for (const each of items) {
            if (each.parent != null) {
              if (!previous || previous.nextSibling === each) {
                siblings.push(each);
              } else {
                if (siblings[0].parent != null) {
                  siblings[0].parent.removeChildren(siblings);
                }
                siblings = [each];
              }
              previous = each;
            }
          }
          if (siblings.length) {
            if (siblings[0].parent != null) {
              siblings[0].parent.removeChildren(siblings);
            }
          }
        }
        static itemsWithAncestors(items) {
          const ancestorsAndItems = [];
          const addedIDs = {};
          for (const item of items) {
            const index = ancestorsAndItems.length;
            let each = item;
            while (each) {
              if (addedIDs[each.id]) {
                break;
              } else {
                ancestorsAndItems.splice(index, 0, each);
                addedIDs[each.id] = true;
              }
              each = each.parent;
            }
          }
          return ancestorsAndItems;
        }
        // Public: Insert the new children before the referenced sibling in this
        // item's list of children. If referenceSibling isn't defined the new children are
        // inserted at the end. This method resets the indent of children to match
        // referenceSibling's indent or to 1.
        //
        // - `children` {Item} or {Array} of {Item}s to insert.
        // - `referenceSibling` (optional) The referenced sibling {Item} to insert before.
        insertChildrenBefore(children, referenceSibling, maintainIndentHack) {
          let mutation;
          if (maintainIndentHack == null) {
            maintainIndentHack = false;
          }
          if (!Array.isArray(children)) {
            children = [children];
          }
          if (!children.length) {
            return;
          }
          const {
            isInOutline
          } = this;
          const {
            outline
          } = this;
          const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;
          if (generateMutation) {
            outline.undoManager.beginUndoGrouping();
            outline.beginChanges();
          }
          _Item.removeItemsFromParents(children);
          let previousSibling;
          if (referenceSibling) {
            assert(referenceSibling.parent === this, "referenceSibling must be child of this item");
            ({ previousSibling } = referenceSibling);
          } else {
            previousSibling = this.lastChild;
          }
          if (generateMutation) {
            mutation = Mutation.createChildrenMutation(this, children, [], previousSibling, referenceSibling ?? null);
            outline.willChange(mutation);
            outline.recordChange(mutation);
          }
          const childIndent = previousSibling?.indent ?? referenceSibling?.indent ?? 1;
          for (let i = 0; i < children.length; i++) {
            const each = children[i];
            assert(each.parent !== this, "insert items must not already be children");
            assert(each.outline === this.outline, "children must share same outline as parent");
            if (!maintainIndentHack) {
              if (childIndent !== 1) {
                each.indent = childIndent;
              } else if (each.indent !== 0) {
                each.removeAttribute("indent");
              }
            }
            each.previousSibling = children[i - 1] ?? null;
            each.nextSibling = children[i + 1] ?? null;
            each.parent = this;
          }
          const firstChild2 = children[0];
          const lastChild2 = children[children.length - 1];
          firstChild2.previousSibling = previousSibling;
          if (previousSibling != null) {
            previousSibling.nextSibling = firstChild2;
          }
          lastChild2.nextSibling = referenceSibling ?? null;
          if (referenceSibling != null) {
            referenceSibling.previousSibling = lastChild2;
          }
          if (!firstChild2.previousSibling) {
            this.firstChild = firstChild2;
          }
          if (!lastChild2.nextSibling) {
            this.lastChild = lastChild2;
          }
          this.clearCachedBranchContentID();
          if (isInOutline) {
            for (const each of children) {
              each.isInOutline = true;
            }
          }
          if (generateMutation) {
            outline.didChange(mutation);
            outline.endChanges();
            outline.undoManager.endUndoGrouping();
          }
        }
        // Public: Append the new children to this item's list of children.
        //
        // - `children` {Item} or {Array} of {Item}s to append.
        appendChildren(children) {
          this.insertChildrenBefore(children, null);
        }
        // Public: Remove the children from this item's list of children. When an
        // item is removed its the parent's {::depth} is added to the removed item's
        // {::indent}, preserving the removed items depth if needed later.
        //
        // - `children` {Item} or {Array} of child {Item}s to remove.
        removeChildren(children) {
          let mutation;
          if (!Array.isArray(children)) {
            children = [children];
          }
          if (!children.length) {
            return;
          }
          const {
            outline
          } = this;
          const {
            undoManager
          } = outline;
          const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;
          const firstChild2 = children[0];
          const lastChild2 = children[children.length - 1];
          const {
            previousSibling
          } = firstChild2;
          const {
            nextSibling: nextSibling2
          } = lastChild2;
          if (generateMutation) {
            outline.beginChanges();
            outline.undoManager.beginUndoGrouping();
            mutation = Mutation.createChildrenMutation(this, [], children, previousSibling, nextSibling2);
            outline.willChange(mutation);
            outline.recordChange(mutation);
          }
          if (previousSibling != null) {
            previousSibling.nextSibling = nextSibling2;
          }
          if (nextSibling2 != null) {
            nextSibling2.previousSibling = previousSibling;
          }
          if (firstChild2 === this.firstChild) {
            this.firstChild = nextSibling2;
          }
          if (lastChild2 === this.lastChild) {
            this.lastChild = previousSibling;
          }
          const {
            depth
          } = this;
          for (const each of children) {
            assert(each.parent === this, "removed items must be children of this item");
            const eachIndent = each.indent;
            each.isInOutline = false;
            each.nextSibling = null;
            each.previousSibling = null;
            each.parent = null;
            if (!undoManager.isUndoing && !undoManager.isRedoing) {
              each.indent = eachIndent + depth;
            }
          }
          this.clearCachedBranchContentID();
          if (generateMutation) {
            outline.didChange(mutation);
            outline.endChanges();
            outline.undoManager.endUndoGrouping();
          }
        }
        // Public: Remove this item from it's parent item if it has a parent.
        removeFromParent() {
          if (this.parent != null) {
            this.parent.removeChildren(this);
          }
        }
        // Public: Return {Boolean} `true` if this item has the given attribute.
        //
        // - `name` The {String} attribute name.
        hasAttribute(name) {
          return (this.attributes != null ? this.attributes[name] : void 0) != null;
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        getAttribute(name, clazz, array) {
          const value = this.attributes != null ? this.attributes[name] : void 0;
          if (value) {
            return _Item.attributeValueStringToObject(value, clazz, array);
          }
          return value;
        }
        // Public: Adds a new attribute or changes the value of an existing
        // attribute. `id` is reserved and an exception is thrown if you try to set
        // it. Setting an attribute to `null` or `undefined` removes the attribute.
        // Generally all item attribute names should start with `data-` to avoid
        // conflict with built in attribute names.
        //
        // Attribute values are always stored as {String}s so they will stay
        // consistent through any serialization process. For example if you set an
        // attribute to the Number `1.0` when you {::getAttribute} the value is the
        // {String} `"1.0"`. See {::getAttribute} for options to automatically
        // convert the stored {String} back to a {Number} or {Date}.
        //
        // - `name` The {String} attribute name.
        // - `value` The new attribute value.
        setAttribute(name, value) {
          let mutation;
          assert(name !== "id", "id is reserved attribute name");
          let valueString = value;
          if (value) {
            valueString = _Item.objectToAttributeValueString(value);
          }
          const oldValue = this.getAttribute(name);
          if (valueString === oldValue) {
            return;
          }
          const {
            outline
          } = this;
          const {
            undoManager
          } = outline;
          const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;
          if (generateMutation) {
            outline.undoManager.beginUndoGrouping();
            outline.beginChanges();
            mutation = Mutation.createAttributeMutation(this, name, oldValue);
            outline.willChange(mutation);
            outline.recordChange(mutation);
          }
          if (valueString != null) {
            if (!this.attributes) {
              this.attributes = {};
            }
            this.attributes[name] = valueString;
          } else {
            if (this.attributes) {
              delete this.attributes[name];
            }
          }
          undoManager.disableUndoRegistration();
          outline.itemDidChangeAttribute(this, name, valueString, oldValue);
          undoManager.enableUndoRegistration();
          if (generateMutation) {
            outline.didChange(mutation);
            outline.endChanges();
            outline.undoManager.endUndoGrouping();
          }
        }
        // Public: Removes an item attribute.
        //
        // - `name` The {String} attribute name.
        removeAttribute(name) {
          if (this.hasAttribute(name)) {
            this.setAttribute(name, null);
          }
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        static attributeValueStringToObject(value, clazz, array) {
          if (array) {
            const values = value.split(/\s*,\s*/);
            if (clazz) {
              return values.map((each) => _Item.attributeValueStringToObject(each, clazz));
            }
            return values;
          } else {
            switch (clazz) {
              case Number:
              case "Number":
                return parseFloat(value);
              case Boolean:
              case "Boolean":
                if (value === "true") {
                  return true;
                } else {
                  return false;
                }
              case Date:
              case "Date":
                return DateTime.parse(value) ?? "";
              default:
                return value;
            }
          }
        }
        static objectToAttributeValueString(object) {
          switch (typeof object) {
            case "string":
              return object;
            case "number":
            case "boolean":
              return object.toString();
            default:
              if (object instanceof Date) {
                return object.toISOString();
              } else if (Array.isArray(object)) {
                return object.map((each) => _Item.objectToAttributeValueString(each)).join(",");
              } else if (object) {
                return String(object);
              } else {
                return object;
              }
          }
        }
        bodyAttributedSubstringFromRange(location, length) {
          return this.bodyAttributedString.attributedSubstringFromRange(location, length);
        }
        // Public: Returns an {Object} with keys for each attribute at the given
        // character characterIndex, and by reference the range over which the
        // attributes apply.
        //
        // - `characterIndex` The character index.
        // - `effectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to effective range of the attributes.
        // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to longest effective range of the attributes.
        getBodyAttributesAtIndex(characterIndex, effectiveRange, longestEffectiveRange) {
          return this.bodyAttributedString.getAttributesAtIndex(characterIndex, effectiveRange, longestEffectiveRange);
        }
        // Public: Returns the value for an attribute with a given name of the
        // character at a given characterIndex, and by reference the range over which
        // the attribute applies.
        //
        // - `attribute` Attribute {String} name.
        // - `characterIndex` The character index.
        // - `effectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to effective range of the attribute.
        // - `longestEffectiveRange` (optional) {Object} whose `location` and `length`
        //    properties are set to longest effective range of the attribute.
        getBodyAttributeAtIndex(attribute, characterIndex, effectiveRange, longestEffectiveRange) {
          return this.bodyAttributedString.getAttributeAtIndex(attribute, characterIndex, effectiveRange, longestEffectiveRange);
        }
        // Sets the attributes for the characters in the given range to the
        // given attributes. Replacing any existing attributes in the range.
        //
        // - `attributes` {Object} with keys and values for each attribute
        // - `location` Start character index.
        // - `length` Range length.
        setBodyAttributesInRange(attributes, location, length) {
          this.bodyAttributedString.setAttributesInRange(attributes, location, length);
          const changedText = this.bodyAttributedSubstringFromRange(location, length);
          changedText.setAttributesInRange(attributes, location, length);
          this.replaceBodyRange(location, length, changedText);
        }
        // Public: Adds an attribute to the characters in the given range.
        //
        // - `attribute` The {String} attribute name.
        // - `value` The attribute value.
        // - `location` Start character index.
        // - `length` Range length.
        addBodyAttributeInRange(attribute, value, location, length) {
          const attributes = {};
          attributes[attribute] = value;
          this.addBodyAttributesInRange(attributes, location, length);
        }
        // Public: Adds attributes to the characters in the given range.
        //
        // - `attributes` {Object} with keys and values for each attribute
        // - `location` Start index.
        // - `length` Range length.
        addBodyAttributesInRange(attributes, location, length) {
          for (const eachTagName in attributes) {
            assert(eachTagName === eachTagName.toLowerCase(), "Tag Names Must be Lowercase");
          }
          const changedText = this.bodyAttributedSubstringFromRange(location, length);
          changedText.addAttributesInRange(attributes, 0, length);
          this.replaceBodyRange(location, length, changedText);
        }
        // Public: Removes the attribute from the given range.
        //
        // - `attribute` The {String} attribute name
        // - `location` Start character index.
        // - `length` Range length.
        removeBodyAttributeInRange(attribute, location, length) {
          this.removeBodyAttributesInRange([attribute], location, length);
        }
        removeBodyAttributesInRange(attributes, location, length) {
          const changedText = this.bodyAttributedSubstringFromRange(location, length);
          for (const each of attributes) {
            changedText.removeAttributeInRange(each, 0, length);
          }
          this.replaceBodyRange(location, length, changedText);
        }
        insertLineBreakInBody(_index) {
        }
        insertImageInBody(_index, _image) {
        }
        // Public: Replace body text in the given range.
        //
        // - `location` Start character index.
        // - `length` Range length.
        // - `insertedText` {String} or {AttributedString}
        replaceBodyRange(location, length, insertedText) {
          let insertedString, mutation;
          if (this.isOutlineRoot) {
            return;
          }
          if (insertedText instanceof AttributedString) {
            insertedString = insertedText.string;
          } else {
            insertedString = insertedText;
          }
          if (length === 0 && insertedString.length === 0) {
            return;
          }
          const {
            outline
          } = this;
          const {
            undoManager
          } = outline;
          const {
            bodyAttributedString
          } = this;
          const oldBody = bodyAttributedString.getString();
          const generateMutation = this.hasBeenInOutline && !outline.disableMutationEvents;
          assert(insertedString.indexOf("\n") === -1, "Item body text cannot contain newlines");
          assert(location + length <= oldBody.length, "Replace range end must not be greater then body text");
          if (generateMutation) {
            const replacedText = bodyAttributedString.attributedSubstringFromRange(location, length);
            if (replacedText.length === 0 && insertedText.length === 0) {
              return;
            }
            outline.undoManager.beginUndoGrouping();
            mutation = Mutation.createBodyMutation(this, location, insertedString.length, replacedText);
            outline.beginChanges();
            outline.willChange(mutation);
            outline.recordChange(mutation);
          }
          bodyAttributedString.replaceRange(location, length, insertedText);
          this.bodyHighlighted = null;
          undoManager.disableUndoRegistration();
          outline.itemDidChangeBody(this, oldBody);
          undoManager.enableUndoRegistration();
          this.clearCachedBranchContentID();
          if (generateMutation) {
            outline.didChange(mutation);
            outline.endChanges();
            undoManager.endUndoGrouping();
          }
        }
        // Public: Append body text.
        //
        // - `text` {String} or {AttributedString}
        appendBody(text) {
          this.replaceBodyRange(this.bodyString.length, 0, text);
        }
        addBodyHighlightAttributeInRange(attribute, value, index, length) {
          if (!this.bodyHighlighted) {
            this.bodyHighlighted = this.bodyAttributedString.clone();
          }
          this.bodyHighlighted.addAttributeInRange(attribute, value, index, length);
        }
        addBodyHighlightAttributesInRange(attributes, index, length) {
          if (!this.bodyHighlighted) {
            this.bodyHighlighted = this.bodyAttributedString.clone();
          }
          this.bodyHighlighted.addAttributesInRange(attributes, index, length);
        }
        /*
        Section: Debug
        */
        // Extended: Returns debug string for this item and it's descendants.
        branchToString(depthString) {
          if (depthString == null) {
            depthString = "";
          }
          let { indent } = this;
          while (indent) {
            depthString += "  ";
            indent--;
          }
          const results = [this.toString(depthString)];
          for (const each of this.children) {
            results.push(each.branchToString(depthString));
          }
          return results.join("\n");
        }
        // Extended: Returns debug string for this item.
        toString(depthString) {
          return (depthString || "") + "(" + this.id + ") " + this.body.toString();
        }
      };
    }
  });

  // src/serializations/item-references.ts
  var item_references_exports = {};
  __export(item_references_exports, {
    beginSerialization: () => beginSerialization,
    beginSerializeItem: () => beginSerializeItem,
    deserializeItems: () => deserializeItems,
    endSerialization: () => endSerialization,
    endSerializeItem: () => endSerializeItem,
    serializeItemBody: () => serializeItemBody
  });
  var beginSerialization, beginSerializeItem, serializeItemBody, endSerializeItem, endSerialization, deserializeItems;
  var init_item_references = __esm({
    "src/serializations/item-references.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_outline();
      init_item();
      beginSerialization = function(items, options, context) {
        const expandedItemIDsSet = /* @__PURE__ */ new Set();
        const serializedItems = [];
        const expandedItemIDs = options != null ? options.expandedItemIDs : void 0;
        if (expandedItemIDs) {
          for (const each of expandedItemIDs) {
            expandedItemIDsSet.add(each);
          }
        }
        let outline = null;
        for (const each of items) {
          if (outline == null) {
            ({
              outline
            } = each);
          }
          serializedItems.push({
            id: each.id,
            expanded: expandedItemIDsSet.has(each.id)
          });
        }
        context.json = JSON.stringify({
          outlineID: outline.id,
          items: serializedItems
        });
      };
      beginSerializeItem = function(_item, _options, _context) {
      };
      serializeItemBody = function(_item, _bodyAttributedString, _options, _context) {
      };
      endSerializeItem = function(_item, _options, _context) {
      };
      endSerialization = (_options, context) => context.json;
      deserializeItems = function(json, _outline, _options) {
        const parsed = JSON.parse(json);
        const items = [];
        const expandedItemIDs = [];
        items.loadOptions = { expanded: expandedItemIDs };
        const sourceOutline = Outline.getOutlineForID(parsed.outlineID);
        if (sourceOutline) {
          for (const each of parsed.items) {
            const item = sourceOutline.getItemForID(each.id);
            if (item) {
              items.push(item);
              if (each.expanded) {
                expandedItemIDs.push(each.id);
              }
            }
          }
        }
        return Item.getCommonAncestors(items);
      };
    }
  });

  // src/serializations/bml.ts
  var bml_exports = {};
  __export(bml_exports, {
    beginSerialization: () => beginSerialization2,
    beginSerializeItem: () => beginSerializeItem2,
    deserializeItems: () => deserializeItems2,
    endSerialization: () => endSerialization2,
    endSerializeItem: () => endSerializeItem2,
    serializeItemBody: () => serializeItemBody2
  });
  var beginSerialization2, beginSerializeItem2, serializeItemBody2, endSerializeItem2, endSerialization2, deserializeItems2, createItem;
  var init_bml = __esm({
    "src/serializations/bml.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_attributed_string();
      init_util();
      init_birch();
      init_item();
      init_dom();
      beginSerialization2 = function(items, options, context) {
        context.html = createElement("html", { xmlns: "http://www.w3.org/1999/xhtml" });
        context.elementStack = [];
        context.topElement = function() {
          return this.elementStack[this.elementStack.length - 1];
        };
        context.popElement = function() {
          return this.elementStack.pop();
        };
        context.pushElement = function(element) {
          this.elementStack.push(element);
        };
        const head = createElement("head");
        appendChild2(context.html, head);
        const expandedIDs = options != null ? options.expandedIDs : void 0;
        if (expandedIDs != null ? expandedIDs.length : void 0) {
          const expandedMeta = createElement(
            "meta",
            {
              name: "expandedItems",
              content: expandedIDs.join(" ")
            }
          );
          appendChild2(head, expandedMeta);
        }
        const encodingMeta = createElement("meta", { charset: "UTF-8" });
        appendChild2(head, encodingMeta);
        const body = createElement("body");
        appendChild2(context.html, body);
        const rootUL = createElement("ul", { id: Birch.RootID });
        appendChild2(body, rootUL);
        context.pushElement(rootUL);
      };
      beginSerializeItem2 = function(item, options, context) {
        let parentElement = context.topElement();
        if (parentElement.name === "li") {
          context.popElement();
          const ulElement = createElement("ul");
          appendChild2(parentElement, ulElement);
          parentElement = ulElement;
          context.pushElement(ulElement);
        }
        const liElement = createElement("li", { id: item.id });
        for (const eachName of item.attributeNames) {
          const eachValue = item.getAttribute(eachName);
          if (eachName !== "indent" || eachValue !== "1") {
            liElement.attribs[eachName] = eachValue;
          }
        }
        appendChild2(parentElement, liElement);
        context.pushElement(liElement);
      };
      serializeItemBody2 = function(item, bodyAttributedString, options, context) {
        const liElement = context.topElement();
        const pElement = createElement("p");
        bodyAttributedString.toInlineBMLInContainer(pElement);
        context.lastSerializedLI = liElement;
        appendChild2(liElement, pElement);
      };
      endSerializeItem2 = function(_item, _options, context) {
        context.popElement();
      };
      endSerialization2 = function(_options, context) {
        prettyDOM(context.html, { p: true });
        const result = getOuterHTML2(
          context.html,
          {
            decodeEntities: true,
            xmlMode: true
          }
        );
        return "<!DOCTYPE html>\n" + result;
      };
      deserializeItems2 = function(bmlString, outline, _options) {
        const parsedDOM = parseDOM(bmlString);
        const rootUL = getElementById2(Birch.RootID, parsedDOM) ?? getElementById2("Birch.Root", parsedDOM) ?? getElementById2("Birch", parsedDOM) ?? getElementById2("Root", parsedDOM);
        if (rootUL) {
          rootUL.attribs["id"] = Birch.RootID;
          normalizeDOM(rootUL, { "p": true });
          const expandedItemIDs = {};
          const flatItems = [];
          let eachLI = firstChild(rootUL);
          while (eachLI) {
            createItem(outline, eachLI, 0, flatItems, function(oldID, newID) {
              if (expandedItemIDs[oldID]) {
                delete expandedItemIDs[oldID];
              }
              expandedItemIDs[newID] = true;
            });
            eachLI = eachLI.next;
          }
          const items = Item.buildItemHiearchy(flatItems);
          return items;
        } else {
          throw new Error('Could not find <ul id="Birch"> element.');
        }
      };
      createItem = function(outline, liOrRootUL, depth, flatItems, remapIDCallback) {
        const tagName = liOrRootUL.name;
        if (tagName === "li") {
          const p = firstChild(liOrRootUL);
          const pOrUL = lastChild(liOrRootUL);
          const pTagName = p != null ? p.name : void 0;
          const pOrULTagName = pOrUL != null ? pOrUL.name : void 0;
          assert(pTagName === "p", `Expected 'P', but got ${pTagName}`);
          if (pTagName === pOrULTagName) {
            assert(pOrUL === p, "Expect single 'P' child in 'LI'");
          } else {
            assert(pOrULTagName === "ul", `Expected 'UL', but got ${pOrULTagName}`);
            assert(pOrUL.prev === p, "Expected previous sibling of 'UL' to be 'P'");
          }
          AttributedString.validateInlineBML(p);
        } else if (tagName === "ul") {
          assert(liOrRootUL.id === Birch.RootID);
        } else {
          assert(false, `Expected 'LI' or 'UL', but got ${tagName}`);
        }
        const P = firstChild(liOrRootUL);
        const UL = lastChild(liOrRootUL);
        const text = AttributedString.fromInlineBML(P.children);
        const item = outline.createItem(text, liOrRootUL.attribs["id"], remapIDCallback);
        flatItems.push(item);
        if (liOrRootUL.attribs) {
          for (const attributeName of Object.keys(liOrRootUL.attribs)) {
            if (attributeName !== "id") {
              item.setAttribute(attributeName, liOrRootUL.attribs[attributeName]);
            }
          }
        }
        const itemIndent = item.indent || 1;
        depth = depth + itemIndent;
        item.indent = depth;
        if (P !== UL) {
          let eachLI = firstChild(UL);
          while (eachLI) {
            createItem(outline, eachLI, depth, flatItems, remapIDCallback);
            eachLI = eachLI.next;
          }
        }
        return item;
      };
    }
  });

  // src/serializations/opml.ts
  var opml_exports = {};
  __export(opml_exports, {
    beginSerialization: () => beginSerialization3,
    beginSerializeItem: () => beginSerializeItem3,
    deserializeItems: () => deserializeItems3,
    endSerialization: () => endSerialization3,
    endSerializeItem: () => endSerializeItem3,
    serializeItemBody: () => serializeItemBody3
  });
  var beginSerialization3, beginSerializeItem3, serializeItemBody3, endSerializeItem3, endSerialization3, deserializeItems3, createItem2;
  var init_opml = __esm({
    "src/serializations/opml.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_util();
      init_item();
      init_dom();
      beginSerialization3 = function(items, options, context) {
        context.opml = createElement("opml", { version: "2.0" });
        context.elementStack = [];
        context.topElement = function() {
          return this.elementStack[this.elementStack.length - 1];
        };
        context.popElement = function() {
          return this.elementStack.pop();
        };
        context.pushElement = function(element) {
          this.elementStack.push(element);
        };
        const headElement = createElement("head");
        const bodyElement = createElement("body");
        appendChild2(context.opml, headElement);
        appendChild2(context.opml, bodyElement);
        context.pushElement(bodyElement);
      };
      beginSerializeItem3 = function(item, options, context) {
        const parentElement = context.topElement();
        const outlineElement = createElement("outline", { id: item.id });
        for (const eachName of item.attributeNames) {
          if (eachName !== "id" && eachName !== "text") {
            const eachValue = item.getAttribute(eachName);
            if (eachName !== "indent" || eachValue !== "1") {
              outlineElement.attribs[eachName] = eachValue;
            }
          }
        }
        appendChild2(parentElement, outlineElement);
        context.pushElement(outlineElement);
      };
      serializeItemBody3 = function(item, bodyAttributedString, options, context) {
        const outlineElement = context.topElement();
        outlineElement.attribs["text"] = bodyAttributedString.toInlineBMLString();
      };
      endSerializeItem3 = function(_item, _options, context) {
        context.popElement();
      };
      endSerialization3 = function(_options, context) {
        prettyDOM(context.opml, { p: true });
        return getOuterHTML2(
          context.opml,
          {
            decodeEntities: true,
            xmlMode: true
          }
        );
      };
      deserializeItems3 = function(opmlString, outline, _options) {
        const parsedDOM = parseDOM(opmlString);
        const opmlElement = getElementsByTagName2("opml", parsedDOM, false)[0];
        if (!opmlElement) {
          throw new Error("Could not find <opml> element.");
        }
        const bodyElement = getElementsByTagName2("body", opmlElement.children, false)[0];
        if (bodyElement) {
          normalizeDOM(bodyElement);
          const flatItems = [];
          let eachOutline = firstChild(bodyElement);
          while (eachOutline) {
            createItem2(outline, eachOutline, 0, flatItems);
            eachOutline = eachOutline.next;
          }
          const items = Item.buildItemHiearchy(flatItems);
          return items;
        } else {
          throw new Error("Could not find <body> element.");
        }
      };
      createItem2 = function(outline, outlineElement, depth, flatItems, remapIDCallback) {
        assert(outlineElement.name === "outline", `Expected OUTLINE element but got ${outlineElement.name}`);
        const item = outline.createItem("", outlineElement.attribs["id"]);
        item.bodyHTMLString = outlineElement.attribs["text"] || "";
        for (const each of Object.keys(outlineElement.attribs)) {
          if (each !== "id") {
            item.setAttribute(each, outlineElement.attribs[each]);
          }
        }
        const itemIndent = item.indent || 1;
        depth = depth + itemIndent;
        item.indent = depth;
        flatItems.push(item);
        let eachOutline = firstChild(outlineElement);
        while (eachOutline) {
          createItem2(outline, eachOutline, depth, flatItems, remapIDCallback);
          eachOutline = eachOutline.next;
        }
      };
    }
  });

  // src/serializations/taskpaper/tags.ts
  var tagWordStartCharsRegex, tagWordCharsRegex, tagWordRegexString, tagValueRegex, tagValueRegexString, tagRegexString, tagRegex, trailingTagsRegex, reservedTags, encodesAttributeName, parseTags, tagRange, encodeTag, addTag, removeTag, syncTagAttributeToItemBody, encodeNameForAttributeName;
  var init_tags = __esm({
    "src/serializations/taskpaper/tags.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_item();
      tagWordStartCharsRegex = /[A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
      tagWordCharsRegex = /[\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]/;
      tagWordRegexString = `(?:${tagWordStartCharsRegex.source}|${tagWordCharsRegex.source})*`;
      tagValueRegex = /\(((?:\\\(|\\\)|[^()])*)\)/;
      tagValueRegexString = tagValueRegex.source;
      tagRegexString = `(^|\\s+)@(${tagWordRegexString})(?:${tagValueRegexString})?(?=\\s|$)`;
      tagRegex = new RegExp(tagRegexString, "g");
      trailingTagsRegex = new RegExp(`(${tagRegexString})+\\s*$`, "g");
      reservedTags = {
        "data-id": true,
        "data-text": true,
        "data-type": true
      };
      encodesAttributeName = (attributeName) => !reservedTags[attributeName] && attributeName.indexOf("data-") === 0;
      parseTags = function(text, callback) {
        let trailingMatch;
        const tags = {};
        if (text.indexOf("@") !== -1) {
          let match;
          let foundTag = false;
          while (match = tagRegex.exec(text)) {
            foundTag = true;
            const tag = "data-" + match[2];
            let value = match[3] != null ? match[3] : "";
            if (tags[tag] == null && encodesAttributeName(tag)) {
              value = value.replace(/\\\)/g, ")");
              value = value.replace(/\\\(/g, "(");
              tags[tag] = value;
              if (callback) {
                callback(tag, value, match);
              }
            }
          }
          if (foundTag) {
            trailingMatch = text.match(trailingTagsRegex);
          }
        }
        return {
          tags,
          trailingMatch
        };
      };
      tagRange = function(text, tag) {
        let result = void 0;
        tag = "data-" + tag;
        parseTags(text, function(eachTag, _eachValue, eachMatch) {
          if (tag === eachTag) {
            result = {
              location: eachMatch.index,
              length: eachMatch[0].length
            };
          }
        });
        return result;
      };
      encodeTag = function(tag, value) {
        if (value) {
          let valueString = Item.objectToAttributeValueString(value);
          valueString = valueString.replace(/\)/g, "\\)");
          valueString = valueString.replace(/\(/g, "\\(");
          return `@${tag}(${valueString})`;
        } else {
          return `@${tag}`;
        }
      };
      addTag = function(item, tag, value) {
        let tagString = encodeTag(tag, value);
        let range = tagRange(item.bodyString, tag);
        if (!range) {
          range = {
            location: item.bodyString.length,
            length: 0
          };
        }
        if (range.location > 0 && !/\s+$/.test(item.bodyString)) {
          tagString = " " + tagString;
        }
        item.replaceBodyRange(range.location, range.length, tagString);
      };
      removeTag = function(item, tag) {
        const range = tagRange(item.bodyString, tag);
        if (range) {
          item.replaceBodyRange(range.location, range.length, "");
        }
      };
      syncTagAttributeToItemBody = function(item, attributeName, value) {
        const tagName = encodeNameForAttributeName(attributeName);
        if (tagName) {
          if (value != null) {
            addTag(item, tagName, value);
          } else {
            removeTag(item, tagName);
          }
        }
      };
      encodeNameForAttributeName = function(attributeName) {
        if (encodesAttributeName(attributeName)) {
          return attributeName.substr(5);
        } else {
          return null;
        }
      };
    }
  });

  // src/serializations/taskpaper/smart-links.ts
  var emailRegex, pathRegex, webRegex, highlightLinks;
  var init_smart_links = __esm({
    "src/serializations/taskpaper/smart-links.ts"() {
      "use strict";
      init_esbuild_process_shim();
      emailRegex = /\b[A-Z0-9\._%+\-]+@[A-Z0-9\.\-]+\.[A-Z]{2,8}\b/gi;
      pathRegex = /(?:^|\s)(\~?\.?\/(?:\\\s|[^\0 ])+)/gi;
      webRegex = /\b(?:([a-z][\w\-]+:(?:\/{1,3}|[a-z0-9%.])|www\d{0,3}[.])(?:[^\s()<>]+|\([^\s()<>]+\))+(?:\([^\s()<>]+\)|[^`!()\[\]{};:'".,<>?«»“”‘’\s]))/gi;
      highlightLinks = function(item) {
        let linkIndex, linkText, match;
        const {
          bodyString
        } = item;
        if (bodyString.indexOf("@") !== -1) {
          while (match = emailRegex.exec(bodyString)) {
            linkIndex = match.index;
            linkText = bodyString.substring(linkIndex, linkIndex + match[0].length);
            if (bodyString[linkIndex - 1] !== ":") {
              item.addBodyHighlightAttributesInRange({ link: "mailto:" + linkText }, linkIndex, linkText.length);
            }
          }
        }
        if (bodyString.indexOf("/") !== -1) {
          while (match = pathRegex.exec(bodyString)) {
            linkIndex = match.index;
            linkText = match[1];
            linkIndex += match[0].length - match[1].length;
            item.addBodyHighlightAttributesInRange({ link: "path:" + linkText.replace(/\\ /g, " ") }, linkIndex, linkText.length);
          }
        }
        while (match = webRegex.exec(bodyString)) {
          linkIndex = match.index;
          linkText = bodyString.substring(linkIndex, linkIndex + match[0].length);
          let linkTarget = linkText;
          if (linkText.indexOf("www") === 0) {
            linkTarget = "http://" + linkText;
          }
          item.addBodyHighlightAttributesInRange({ link: linkTarget }, linkIndex, linkText.length);
        }
      };
    }
  });

  // src/serializations/taskpaper/types.ts
  var taskRegex, projectRegex, parseType, syncTypeAttributeToItemBody;
  var init_types = __esm({
    "src/serializations/taskpaper/types.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_tags();
      taskRegex = /^-\s/;
      projectRegex = /:$/;
      parseType = function(contentString) {
        if (contentString.match(taskRegex)) {
          return "task";
        } else if (contentString.match(projectRegex)) {
          return "project";
        } else {
          return "note";
        }
      };
      syncTypeAttributeToItemBody = function(item, newType, oldType) {
        let trailingTagsLength;
        switch (oldType) {
          case "project":
            trailingTagsLength = parseTags(item.bodyString).trailingMatch?.[0].length ?? 0;
            item.replaceBodyRange(item.bodyString.length - (1 + trailingTagsLength), 1, "");
            break;
          case "task":
            item.replaceBodyRange(0, 2, "");
            break;
        }
        switch (newType) {
          case "project":
            trailingTagsLength = parseTags(item.bodyString).trailingMatch?.[0].length ?? 0;
            item.replaceBodyRange(item.bodyString.length - trailingTagsLength, 0, ":");
            break;
          case "task":
            item.replaceBodyRange(0, 0, "- ");
            break;
        }
      };
    }
  });

  // src/serializations/taskpaper/change-delegate.ts
  var change_delegate_exports = {};
  __export(change_delegate_exports, {
    processItemDidChangeAttribute: () => processItemDidChangeAttribute,
    processItemDidChangeBody: () => processItemDidChangeBody
  });
  var processItemDidChangeAttribute, processItemDidChangeBody, highlightItemBody;
  var init_change_delegate = __esm({
    "src/serializations/taskpaper/change-delegate.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_smart_links();
      init_types();
      init_tags();
      processItemDidChangeAttribute = function(item, attribute, value, oldValue) {
        const startBodyString = item.bodyString;
        if (attribute === "data-type") {
          syncTypeAttributeToItemBody(item, value, oldValue);
        } else if (encodesAttributeName(attribute)) {
          syncTagAttributeToItemBody(item, attribute, value);
        }
        if (startBodyString !== item.bodyString) {
          highlightItemBody(item);
        }
      };
      processItemDidChangeBody = function(item, oldBody) {
        let contentString;
        const oldTags = parseTags(oldBody).tags;
        const newTagMatches = [];
        const parseResults = parseTags(item.bodyString, (tag, value, match) => {
          newTagMatches.push({ tag, value, match });
        });
        const newTags = parseResults.tags;
        const {
          bodyString
        } = item;
        if (parseResults.trailingMatch) {
          contentString = bodyString.substr(0, bodyString.length - parseResults.trailingMatch[0].length);
        } else {
          contentString = bodyString;
        }
        const type = parseType(contentString);
        item.setAttribute("data-type", type);
        highlightItemBody(item, type, newTags, newTagMatches, contentString);
        for (const tag in oldTags) {
          if (newTags[tag] == null) {
            item.removeAttribute(tag);
          }
        }
        for (const tag in newTags) {
          if (newTags[tag] !== oldTags[tag]) {
            item.setAttribute(tag, newTags[tag]);
          }
        }
      };
      highlightItemBody = function(item, type, tags, tagMatches, contentString) {
        let length;
        const {
          bodyString
        } = item;
        if (!tags) {
          const parsedTagMatches = [];
          const parseResults = parseTags(bodyString, (tag, value, match) => {
            parsedTagMatches.push({ tag, value, match });
          });
          tagMatches = parsedTagMatches;
          if (parseResults.trailingMatch) {
            contentString = bodyString.substr(0, bodyString.length - parseResults.trailingMatch[0].length);
          } else {
            contentString = bodyString;
          }
        }
        for (const each of tagMatches) {
          const { tag, value, match } = each;
          const leadingSpace = match[1];
          const start = match.index + leadingSpace.length;
          length = match[0].length - leadingSpace.length;
          item.addBodyHighlightAttributeInRange("tag", tag, start, length);
          const encodedTagName = encodeNameForAttributeName(tag);
          let attributes = { tagname: tag, link: `filter://@${encodedTagName}` };
          item.addBodyHighlightAttributesInRange(attributes, start, match[2].length + 1);
          if (value != null ? value.length : void 0) {
            if (value.indexOf(",") !== -1) {
              let tagValueItemOffset = 0;
              for (const eachTagValue of value.split(",")) {
                if (eachTagValue.length > 0) {
                  const eachTagQuotedValue = `"${eachTagValue.trim()}"`;
                  attributes = { tagvalue: eachTagValue, link: `filter://@${encodedTagName} contains[l] ${eachTagQuotedValue}` };
                  item.addBodyHighlightAttributesInRange(attributes, start + 1 + match[2].length + 1 + tagValueItemOffset, eachTagValue.length);
                }
                tagValueItemOffset += eachTagValue.length + 1;
              }
            } else {
              attributes = { tagvalue: value, link: `filter://@${encodedTagName} = "${value}"` };
              item.addBodyHighlightAttributesInRange(attributes, start + 1 + match[2].length + 1, value.length);
            }
          }
        }
        if (type == null) {
          type = parseType(contentString);
        }
        if (type === "task") {
          item.addBodyHighlightAttributesInRange({ link: "button://toggledone", lead: "" }, 0, 1);
          if (contentString.length > 2) {
            item.addBodyHighlightAttributeInRange("content", "", 2, contentString.length - 2);
          }
        } else if (type === "project") {
          if (contentString.length > 1) {
            item.addBodyHighlightAttributeInRange("content", "", 0, contentString.length - 1);
          }
        } else {
          if (contentString) {
            item.addBodyHighlightAttributeInRange("content", "", 0, contentString.length);
          }
        }
        highlightLinks(item);
      };
    }
  });

  // src/serializations/text.ts
  var text_exports = {};
  __export(text_exports, {
    beginSerialization: () => beginSerialization4,
    beginSerializeItem: () => beginSerializeItem4,
    deserializeItems: () => deserializeItems4,
    emptyEncodeLastItem: () => emptyEncodeLastItem,
    endSerialization: () => endSerialization4,
    endSerializeItem: () => endSerializeItem4,
    serializeItemBody: () => serializeItemBody4
  });
  var beginSerialization4, beginSerializeItem4, serializeItemBody4, endSerializeItem4, emptyEncodeLastItem, endSerialization4, deserializeItem, _parseLinesAndNormalizeIndentation, deserializeItems4;
  var init_text = __esm({
    "src/serializations/text.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_util();
      init_item();
      beginSerialization4 = function(items, options, context) {
        context.lines = [];
      };
      beginSerializeItem4 = function(_item, _options, _context) {
      };
      serializeItemBody4 = function(item, bodyAttributedString, options, context) {
        context.lines.push(repeat("	", item.depth - options.baseDepth) + bodyAttributedString.string);
      };
      endSerializeItem4 = function(_item, _options, _context) {
      };
      emptyEncodeLastItem = function(_options, context) {
        context.lines.push("");
      };
      endSerialization4 = (_options, context) => context.lines.join("\n");
      deserializeItem = function(text, outline) {
        const item = outline.createItem();
        const indent = text.match(/^\t*/)[0].length + 1;
        const body = text.substring(indent - 1);
        item.indent = indent;
        item.bodyString = body;
        return item;
      };
      _parseLinesAndNormalizeIndentation = function(text) {
        let lines = text.split("\n");
        if (lines.length > 1) {
          let spacesPerTab = Number.MAX_VALUE;
          for (const each of lines) {
            const { length } = each;
            let count = 0;
            let i = 0;
            while (i < length) {
              const char = each[i];
              if (char === " ") {
                count++;
              } else if (char === "	") {
                if (count > 0) {
                  spacesPerTab = Math.min(spacesPerTab, count);
                }
                count = 0;
              } else {
                break;
              }
              i++;
            }
            if (count > 0) {
              spacesPerTab = Math.min(spacesPerTab, count);
            }
          }
          if (spacesPerTab !== Number.MAX_VALUE) {
            text = lines.join("\n");
            const leadingSpacesRegex = new RegExp("^( {" + spacesPerTab + "})+", "gm");
            text = text.replace(leadingSpacesRegex, (matchText) => Array(1 + matchText.length / spacesPerTab).join("	"));
            text = text.replace(/^\s+/gm, function(matchText) {
              const index = matchText.indexOf(" ");
              if (index !== -1) {
                return matchText.substr(0, index);
              } else {
                return matchText;
              }
            });
            lines = text.split("\n");
          }
        }
        return lines;
      };
      deserializeItems4 = function(text, outline, options, deserializeItemCallback) {
        if (deserializeItemCallback == null) {
          deserializeItemCallback = deserializeItem;
        }
        const lines = _parseLinesAndNormalizeIndentation(text);
        const flatItems = [];
        let emptyLines = [];
        for (const eachLine of lines) {
          const eachItem = deserializeItemCallback(eachLine, outline);
          flatItems.push(eachItem);
          if (/^\s*$/.test(eachLine)) {
            emptyLines.push(eachItem);
          } else {
            if (emptyLines.length) {
              const eachItemIndent = eachItem.indent;
              for (const eachEmpty of emptyLines) {
                if (eachEmpty.indent < eachItemIndent) {
                  eachEmpty.indent = eachItemIndent;
                }
              }
              emptyLines = [];
            }
          }
        }
        if (emptyLines.length) {
          for (const eachEmpty of emptyLines) {
            eachEmpty.indent = 1;
          }
        }
        const roots = Item.buildItemHiearchy(flatItems);
        return roots;
      };
    }
  });

  // src/serializations/taskpaper/index.ts
  var taskpaper_exports = {};
  __export(taskpaper_exports, {
    beginSerialization: () => beginSerialization5,
    beginSerializeItem: () => beginSerializeItem5,
    changeDelegate: () => change_delegate_exports,
    deserializeItems: () => deserializeItems5,
    emptyEncodeLastItem: () => emptyEncodeLastItem2,
    endSerialization: () => endSerialization5,
    endSerializeItem: () => endSerializeItem5,
    itemPathTypes: () => itemPathTypes,
    serializeItemBody: () => serializeItemBody5
  });
  var serializeItemBody5, deserializeItem2, deserializeItems5, beginSerialization5, beginSerializeItem5, endSerializeItem5, endSerialization5, emptyEncodeLastItem2, itemPathTypes;
  var init_taskpaper = __esm({
    "src/serializations/taskpaper/index.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_tags();
      init_change_delegate();
      init_util();
      init_text();
      serializeItemBody5 = function(item, bodyAttributedString, options, context) {
        let bodyString = bodyAttributedString.string;
        if (item.outline.changeDelegate !== change_delegate_exports) {
          const itemClone = item.clone();
          let encodedAttributes = [];
          for (const attributeName of item.attributeNames) {
            if (encodesAttributeName(attributeName)) {
              addTag(itemClone, attributeName, itemClone.getAttribute(attributeName));
            }
          }
          if (encodedAttributes.length) {
            encodedAttributes = encodedAttributes.join(" ");
            if (bodyString.length) {
              encodedAttributes = " " + encodedAttributes;
            }
            bodyString += encodedAttributes;
          }
        }
        context.lines.push(repeat("	", item.depth - options.baseDepth) + bodyString);
      };
      deserializeItem2 = function(itemString, outline) {
        const item = outline.createItem();
        const indent = itemString.match(/^\t*/)[0].length + 1;
        let body = itemString.substring(indent - 1);
        item.indent = indent;
        item.bodyString = body;
        if (item.outline.changeDelegate !== change_delegate_exports) {
          let removedLength = 0;
          parseTags(body, function(tag, value, match) {
            item.setAttribute(tag, value);
            const index = match.index - removedLength;
            body = body.substring(0, index) + body.substring(index + match[0].length);
            removedLength += match[0].length;
          });
        }
        return item;
      };
      deserializeItems5 = function(itemsString, outline, options) {
        if (options == null) {
          options = {};
        }
        return deserializeItems4(itemsString, outline, options, deserializeItem2);
      };
      beginSerialization5 = beginSerialization4;
      beginSerializeItem5 = beginSerializeItem4;
      endSerializeItem5 = endSerializeItem4;
      endSerialization5 = endSerialization4;
      emptyEncodeLastItem2 = emptyEncodeLastItem;
      itemPathTypes = { "project": true, "task": true, "note": true };
    }
  });

  // src/serializations/paths.ts
  var paths_exports = {};
  __export(paths_exports, {
    deserializeItems: () => deserializeItems6
  });
  var deserializeItems6;
  var init_paths = __esm({
    "src/serializations/paths.ts"() {
      "use strict";
      init_esbuild_process_shim();
      deserializeItems6 = function(pathList, outline, options) {
        let filenames = pathList.split("\n");
        if (options.type === "public.file-url") {
          filenames = filenames.map((each) => each.replace("file://", ""));
        }
        const items = [];
        for (const each of filenames) {
          const item = outline.createItem();
          item.bodyString = decodeURI(each).trim().replace(/[ ]/g, "\\ ");
          items.push(item);
        }
        return items;
      };
    }
  });

  // src/item-serializer.ts
  var _ItemSerializer, ItemSerializer;
  var init_item_serializer = __esm({
    "src/item-serializer.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_item_references();
      init_bml();
      init_opml();
      init_taskpaper();
      init_paths();
      init_text();
      _ItemSerializer = class _ItemSerializer {
        constructor() {
          throw new Error("This is a static class");
        }
        static registerSerialization(serialization) {
          if (serialization.priority == null) {
            serialization.priority = Infinity;
          }
          this.serializations.push(serialization);
          this.serializations.sort((a, b) => a.priority - b.priority);
        }
        static getSerializationsForType(type) {
          if (this.UTIToTypeMap[type]) {
            type = this.UTIToTypeMap[type];
          }
          let results = this.serializations.filter((each) => each.types.includes(type)).map((each) => each.serialization);
          if (results.length === 0) {
            results = this.getSerializationsForType(_ItemSerializer.TEXTType);
          }
          return results;
        }
        static getSerializationsForExtension(extension) {
          if (extension == null) {
            extension = "";
          }
          extension = extension.toLowerCase();
          let results = this.serializations.filter((each) => each.extensions.includes(extension)).map((each) => each.serialization);
          if (results.length === 0) {
            results = this.getSerializationsForType(_ItemSerializer.TEXTType);
          }
          return results;
        }
        /*
        Section: Serialize & Deserialize Items
        */
        // Public: Serialize items into a supported format.
        //
        // - `items` {Item} {Array} to serialize.
        // - `options` (optional) Serialization options.
        //   * `type` (optional) {String} (default: ItemSerializer.BMLType)
        //   * `startOffset` (optional) {Number} (default: 0) Offset into first into to start at.
        //   * `endOffset` (optional) {Number} (default: lastItem.bodyString.length) Offset from end of last item to end at.
        //   * `expandedItems` (optional) {Item} {Array} of expanded items
        static serializeItems(items, options, legacyOptions) {
          if (options == null) {
            options = {};
          }
          if (typeof options === "string") {
            options = { type: options };
          }
          if (typeof legacyOptions === "string") {
            options = { type: legacyOptions };
          }
          const firstItem = items[0];
          let lastItem = items[items.length - 1];
          if (options.type == null) {
            options.type = (items[0] != null ? items[0].outline.type : void 0) != null ? items[0] != null ? items[0].outline.type : void 0 : _ItemSerializer.BMLType;
          }
          if (options.startOffset == null) {
            options.startOffset = 0;
          }
          if (options.endOffset == null) {
            options.endOffset = (lastItem != null ? lastItem.bodyString.length : void 0) != null ? lastItem != null ? lastItem.bodyString.length : void 0 : 0;
          }
          if (options.baseDepth == null) {
            options.baseDepth = Number.MAX_VALUE;
          }
          const serialization = this.getSerializationsForType(options.type).filter((each) => each.beginSerialization)[0];
          const {
            startOffset
          } = options;
          let {
            endOffset
          } = options;
          let emptyEncodeLastItem3 = false;
          const context = {};
          if (items.length > 1 && endOffset === 0) {
            items.pop();
            lastItem = items[items.length - 1];
            endOffset = lastItem.bodyString.length;
            emptyEncodeLastItem3 = true;
          }
          for (const each of items) {
            if (each.depth < options.baseDepth) {
              options.baseDepth = each.depth;
            }
          }
          serialization.beginSerialization(items, options, context);
          if (items.length === 1) {
            serialization.beginSerializeItem(items[0], options, context);
            serialization.serializeItemBody(items[0], items[0].bodyAttributedSubstringFromRange(startOffset, endOffset - startOffset), options, context);
            serialization.endSerializeItem(items[0], options, context);
          } else {
            const itemStack = [];
            for (const each of items) {
              while (itemStack.length && itemStack[itemStack.length - 1].depth >= each.depth) {
                serialization.endSerializeItem(itemStack.pop(), options, context);
              }
              itemStack.push(each);
              serialization.beginSerializeItem(each, options, context);
              let itemBody = each.bodyAttributedString;
              if (each === firstItem) {
                itemBody = itemBody.attributedSubstringFromRange(startOffset, itemBody.length - startOffset);
              } else if (each === lastItem) {
                itemBody = itemBody.attributedSubstringFromRange(0, endOffset);
              }
              serialization.serializeItemBody(each, itemBody, options, context);
            }
            while (itemStack.length) {
              serialization.endSerializeItem(itemStack.pop(), options, context);
            }
          }
          if (emptyEncodeLastItem3) {
            if (typeof serialization.emptyEncodeLastItem === "function") {
              serialization.emptyEncodeLastItem(options, context);
            }
          }
          return serialization.endSerialization(options, context);
        }
        // Public: Deserialize items from a supported format.
        //
        // - `itemsData` {String} to deserialize.
        // - `outline` {Outline} to use when creating deserialized items.
        // - `options` Deserialization options.
        //   * `type` (optional) {String} (default: ItemSerializer.TEXTType)
        //
        // Returns {Array} of {Item}s.
        static deserializeItems(serializedItems, outline, options) {
          if (options == null) {
            options = {};
          }
          if (typeof options === "string") {
            options = { type: options };
          }
          if (options["type"] == null) {
            options["type"] = outline.type != null ? outline.type : _ItemSerializer.BMLType;
          }
          const serialization = this.getSerializationsForType(options["type"]).filter((each) => each.deserializeItems)[0];
          return serialization.deserializeItems(this.replaceParagraphBreaks(serializedItems, "\n"), outline, options);
        }
        static replaceParagraphBreaks(text, replacement) {
          if (replacement == null) {
            replacement = "\n";
          }
          return text.replace(this.paragraphBreakRegex, replacement);
        }
      };
      /*
      Section: Format Constants
      */
      // Public: Outline and item ID JSON for the pasteboard.
      _ItemSerializer.ItemReferencesType = "application/json+item-ids";
      // Public: BML type constant.
      //
      // - HTML subset for representing outlines in HTML.
      _ItemSerializer.BMLType = "text/bml+html";
      _ItemSerializer.BMLMimeType = _ItemSerializer.BMLType;
      // Public: OPML type constant.
      //
      // - See https://en.wikipedia.org/wiki/OPML
      _ItemSerializer.OPMLType = "text/opml+xml";
      _ItemSerializer.OPMLMimeType = _ItemSerializer.OPMLType;
      // Public: TaskPaper text type constant.
      //
      // - Encode item structure with tabs.
      // - Encode item `data-*` attributes with `tag(value)` pattern.
      _ItemSerializer.TaskPaperType = "text/taskpaper";
      _ItemSerializer.TaskPaperMimeType = _ItemSerializer.TaskPaperType;
      // Public: Plain text type constant.
      //
      // - Encode item structure with tabs.
      _ItemSerializer.TEXTType = "text/plain";
      _ItemSerializer.TEXTMimeType = _ItemSerializer.TEXTType;
      _ItemSerializer.UTIToTypeMap = {
        "public.plain-text": _ItemSerializer.TEXTType,
        "public.utf8-plain-text": _ItemSerializer.TEXTType,
        "com.taskpaper.text": _ItemSerializer.TaskPaperType,
        "com.hogbaysoftware.ItemReferencePboardType": _ItemSerializer.ItemReferencesType,
        "com.hogbaysoftware.BirchMarkupLanguagePboardType": _ItemSerializer.BMLType
      };
      _ItemSerializer.serializations = [];
      /*
      Section: Paragraph Breaks - https://en.wikipedia.org/wiki/Newline
      */
      // Do not include line separator (u2028), that is reserved for when people
      // want a break in an item, but want text to be part of same item.
      _ItemSerializer.paragraphBreakRegex = /\r\n?|[\n\f\u2B7F\u2029]/g;
      ItemSerializer = _ItemSerializer;
      ItemSerializer.registerSerialization({
        priority: 0,
        extensions: [],
        types: [ItemSerializer.ItemReferencesType],
        serialization: item_references_exports
      });
      ItemSerializer.registerSerialization({
        priority: 1,
        extensions: ["bml"],
        types: [ItemSerializer.BMLType],
        serialization: bml_exports
      });
      ItemSerializer.registerSerialization({
        priority: 2,
        extensions: ["opml"],
        types: [ItemSerializer.OPMLType],
        serialization: opml_exports
      });
      ItemSerializer.registerSerialization({
        priority: 3,
        extensions: ["taskpaper"],
        types: [ItemSerializer.TaskPaperType],
        serialization: taskpaper_exports
      });
      ItemSerializer.registerSerialization({
        priority: 4,
        extensions: [],
        types: ["public.file-url", "NSFilenamesPboardType"],
        serialization: paths_exports
      });
      ItemSerializer.registerSerialization({
        priority: 5,
        extensions: [],
        types: [ItemSerializer.TEXTType],
        serialization: text_exports
      });
    }
  });

  // src/undo-manager.ts
  var import_event_kit2, UndoManager;
  var init_undo_manager = __esm({
    "src/undo-manager.ts"() {
      "use strict";
      init_esbuild_process_shim();
      import_event_kit2 = __toESM(require_event_kit());
      init_util();
      UndoManager = class {
        constructor() {
          this.groupingLevel = 0;
          this.disabledLevel = 0;
          this.isRedoing = false;
          this.isUndoing = false;
          this.undoStack = [];
          this.redoStack = [];
          this.currentGroup = null;
          this.emitter = new import_event_kit2.Emitter();
          this.removeAllActions();
        }
        /*
        Section: Event Subscription
        */
        onWillUndo(callback) {
          return this.emitter.on("will-undo", callback);
        }
        onDidUndo(callback) {
          return this.emitter.on("did-undo", callback);
        }
        onWillRedo(callback) {
          return this.emitter.on("will-redo", callback);
        }
        onDidRedo(callback) {
          return this.emitter.on("did-redo", callback);
        }
        onDidOpenUndoGroup(callback) {
          return this.emitter.on("did-open-undo-group", callback);
        }
        onDidCloseUndoGroup(callback) {
          return this.emitter.on("did-close-undo-group", callback);
        }
        /*
        Section: Undo Grouping
        */
        beginUndoGrouping(metadata) {
          this.groupingLevel++;
          if (this.groupingLevel === 1) {
            this.currentGroup = [];
            this.currentGroup.metadata = metadata || {};
            this.emitter.emit("did-open-undo-group", this.currentGroup);
          }
        }
        endUndoGrouping() {
          if (this.groupingLevel > 0) {
            this.groupingLevel--;
            if (this.groupingLevel === 0) {
              if (this.currentGroup.length > 0) {
                if (this.isUndoing) {
                  this.redoStack.push(this.currentGroup);
                } else if (this.isRedoing) {
                  this.undoStack.push(this.currentGroup);
                } else {
                  this.undoStack.push(this.currentGroup);
                  this.redoStack = [];
                }
              }
              this.emitter.emit("did-close-undo-group", this.currentGroup);
              this.currentGroup = null;
            }
          }
        }
        /*
        Section: Undo Registration
        */
        isUndoRegistrationEnabled() {
          return this.disabledLevel === 0;
        }
        disableUndoRegistration() {
          return this.disabledLevel++;
        }
        enableUndoRegistration() {
          return this.disabledLevel--;
        }
        registerUndoOperation(operation) {
          if (!this.isUndoRegistrationEnabled()) {
            return;
          }
          this.beginUndoGrouping();
          this.currentGroup.unshift(operation);
          this.endUndoGrouping();
        }
        setActionName(actionName) {
          this.setUndoGroupMetadata("actionName", actionName.toLocaleString());
        }
        setUndoGroupMetadata(key, value) {
          const { undoStack } = this;
          const lastOrCurrentGoup = this.currentGroup || undoStack[undoStack.length - 1];
          if (lastOrCurrentGoup != null) {
            lastOrCurrentGoup.metadata[key] = value;
          }
        }
        /*
        Section: Undo / Redo
        */
        canUndo() {
          return !this.isUndoing && !this.isRedoing && this.undoStack.length > 0;
        }
        canRedo() {
          return !this.isUndoing && !this.isRedoing && this.redoStack.length > 0;
        }
        undo(context) {
          assert(this.groupingLevel === 0, "Unclosed grouping");
          assert(this.disabledLevel === 0, "Unclosed disable");
          if (!this.canUndo()) {
            return;
          }
          this.endUndoGrouping();
          this.emitter.emit("will-undo");
          this.isUndoing = true;
          this.beginUndoGrouping(this.getUndoGroupMetadata());
          this.undoStack.pop().forEach(function(each) {
            if ("performUndoOperation" in each) {
              each.performUndoOperation(context);
            } else {
              each(context);
            }
          });
          this.endUndoGrouping();
          this.isUndoing = false;
          this.emitter.emit("did-undo", this.getRedoGroupMetadata());
        }
        redo(context) {
          assert(this.groupingLevel === 0, "Unclosed grouping");
          assert(this.disabledLevel === 0, "Unclosed disable");
          if (!this.canRedo()) {
            return;
          }
          this.emitter.emit("will-redo");
          this.isRedoing = true;
          this.beginUndoGrouping(this.getRedoGroupMetadata());
          this.redoStack.pop().forEach(function(each) {
            if ("performUndoOperation" in each) {
              each.performUndoOperation(context);
            } else {
              each(context);
            }
          });
          this.endUndoGrouping();
          this.isRedoing = false;
          this.emitter.emit("did-redo", this.getUndoGroupMetadata());
        }
        getUndoGroupMetadata() {
          return this.undoStack[this.undoStack.length - 1]?.metadata;
        }
        getRedoGroupMetadata() {
          return this.redoStack[this.redoStack.length - 1]?.metadata;
        }
        removeAllActions() {
          assert(this.groupingLevel === 0, "Unclosed grouping");
          assert(this.disabledLevel === 0, "Unclosed disable");
          this.undoStack = [];
          this.redoStack = [];
        }
      };
    }
  });

  // src/item-path-parser.js
  var require_item_path_parser = __commonJS({
    "src/item-path-parser.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      var peg$SyntaxError = class extends SyntaxError {
        constructor(message, expected, found, location) {
          super(message);
          this.expected = expected;
          this.found = found;
          this.location = location;
          this.name = "SyntaxError";
        }
        format(sources) {
          let str = "Error: " + this.message;
          if (this.location) {
            let src = null;
            const st = sources.find((s2) => s2.source === this.location.source);
            if (st) {
              src = st.text.split(/\r\n|\n|\r/g);
            }
            const s = this.location.start;
            const offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
            const loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
            if (src) {
              const e = this.location.end;
              const filler = "".padEnd(offset_s.line.toString().length, " ");
              const line = src[s.line - 1];
              const last = s.line === e.line ? e.column : line.length + 1;
              const hatLen = last - s.column || 1;
              str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + "".padEnd(s.column - 1, " ") + "".padEnd(hatLen, "^");
            } else {
              str += "\n at " + loc;
            }
          }
          return str;
        }
        static buildMessage(expected, found) {
          function hex(ch) {
            return ch.codePointAt(0).toString(16).toUpperCase();
          }
          const nonPrintable = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? new RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
          function unicodeEscape(s) {
            if (nonPrintable) {
              return s.replace(nonPrintable, (ch) => "\\u{" + hex(ch) + "}");
            }
            return s;
          }
          function escape2(s, special) {
            return unicodeEscape(s.replace(special, "\\$&").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (ch) => "\\x0" + hex(ch)).replace(/[\x10-\x1F\x7F-\x9F]/g, (ch) => "\\x" + hex(ch)));
          }
          function literalEscape(s) {
            return escape2(s, /[\\"]/g);
          }
          function classEscape(s) {
            return escape2(s, /[\\\]^-]/g);
          }
          const DESCRIBE_EXPECTATION_FNS = {
            literal(expectation) {
              return '"' + literalEscape(expectation.text) + '"';
            },
            class(expectation) {
              const escapedParts = expectation.parts.map(
                (part) => Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part)
              );
              return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]" + (expectation.unicode ? "u" : "");
            },
            any() {
              return "any character";
            },
            end() {
              return "end of input";
            },
            other(expectation) {
              return expectation.description;
            }
          };
          function describeExpectation(expectation) {
            return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
          }
          function describeExpected(expected2) {
            const descriptions = expected2.map(describeExpectation);
            descriptions.sort();
            if (descriptions.length > 0) {
              let j = 1;
              for (let i = 1; i < descriptions.length; i++) {
                if (descriptions[i - 1] !== descriptions[i]) {
                  descriptions[j] = descriptions[i];
                  j++;
                }
              }
              descriptions.length = j;
            }
            switch (descriptions.length) {
              case 1:
                return descriptions[0];
              case 2:
                return descriptions[0] + " or " + descriptions[1];
              default:
                return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
            }
          }
          function describeFound(found2) {
            return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
          }
          return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
        }
      };
      function peg$parse(input, options) {
        options = options !== void 0 ? options : {};
        const peg$FAILED = {};
        const peg$source = options.grammarSource;
        const peg$startRuleFunctions = {
          ItemPathExpression: peg$parseItemPathExpression,
          StringValue: peg$parseStringValue
        };
        let peg$startRuleFunction = peg$parseItemPathExpression;
        const peg$c0 = "union";
        const peg$c1 = "except";
        const peg$c2 = "intersect";
        const peg$c3 = "[";
        const peg$c4 = "]";
        const peg$c5 = ":";
        const peg$c6 = "-";
        const peg$c7 = "(";
        const peg$c8 = ")";
        const peg$c9 = "/";
        const peg$c10 = "ancestor-or-self::";
        const peg$c11 = "ancestor::";
        const peg$c12 = "child::";
        const peg$c13 = "descendant-or-self::";
        const peg$c14 = "descendant::";
        const peg$c15 = "following-sibling::";
        const peg$c16 = "following::";
        const peg$c17 = "preceding-sibling::";
        const peg$c18 = "preceding::";
        const peg$c19 = "parent::";
        const peg$c20 = "self::";
        const peg$c21 = "//";
        const peg$c22 = "..";
        const peg$c23 = ".";
        const peg$c24 = "or";
        const peg$c25 = "and";
        const peg$c26 = "not";
        const peg$c27 = "*";
        const peg$c28 = "@";
        const peg$c29 = "count";
        const peg$c30 = "beginswith";
        const peg$c31 = "contains";
        const peg$c32 = "endswith";
        const peg$c33 = "matches";
        const peg$c34 = "=";
        const peg$c35 = "!=";
        const peg$c36 = "<=";
        const peg$c37 = ">=";
        const peg$c38 = "l";
        const peg$c39 = '""';
        const peg$c40 = '"';
        const peg$c41 = '\\"';
        const peg$c42 = "\\\\";
        const peg$c43 = "\\/";
        const peg$c44 = "\\b";
        const peg$c45 = "\\f";
        const peg$c46 = "\\n";
        const peg$c47 = "\\r";
        const peg$c48 = "\\t";
        const peg$e0 = peg$literalExpectation("union", false);
        const peg$e1 = peg$literalExpectation("except", false);
        const peg$e2 = peg$literalExpectation("intersect", false);
        const peg$e3 = peg$literalExpectation("[", false);
        const peg$e4 = peg$literalExpectation("]", false);
        const peg$e5 = peg$literalExpectation(":", false);
        const peg$e6 = peg$literalExpectation("-", false);
        const peg$e7 = peg$classExpectation([["0", "9"]], false, false, false);
        const peg$e8 = peg$literalExpectation("(", false);
        const peg$e9 = peg$literalExpectation(")", false);
        const peg$e10 = peg$literalExpectation("/", false);
        const peg$e11 = peg$literalExpectation("ancestor-or-self::", false);
        const peg$e12 = peg$literalExpectation("ancestor::", false);
        const peg$e13 = peg$literalExpectation("child::", false);
        const peg$e14 = peg$literalExpectation("descendant-or-self::", false);
        const peg$e15 = peg$literalExpectation("descendant::", false);
        const peg$e16 = peg$literalExpectation("following-sibling::", false);
        const peg$e17 = peg$literalExpectation("following::", false);
        const peg$e18 = peg$literalExpectation("preceding-sibling::", false);
        const peg$e19 = peg$literalExpectation("preceding::", false);
        const peg$e20 = peg$literalExpectation("parent::", false);
        const peg$e21 = peg$literalExpectation("self::", false);
        const peg$e22 = peg$literalExpectation("//", false);
        const peg$e23 = peg$literalExpectation("..", false);
        const peg$e24 = peg$literalExpectation(".", false);
        const peg$e25 = peg$literalExpectation("or", false);
        const peg$e26 = peg$literalExpectation("and", false);
        const peg$e27 = peg$literalExpectation("not", false);
        const peg$e28 = peg$literalExpectation("*", false);
        const peg$e29 = peg$literalExpectation("@", false);
        const peg$e30 = peg$literalExpectation("count", false);
        const peg$e31 = peg$literalExpectation("beginswith", false);
        const peg$e32 = peg$literalExpectation("contains", false);
        const peg$e33 = peg$literalExpectation("endswith", false);
        const peg$e34 = peg$literalExpectation("matches", false);
        const peg$e35 = peg$literalExpectation("=", false);
        const peg$e36 = peg$literalExpectation("!=", false);
        const peg$e37 = peg$literalExpectation("<=", false);
        const peg$e38 = peg$literalExpectation(">=", false);
        const peg$e39 = peg$classExpectation(["<", ">"], false, false, false);
        const peg$e40 = peg$classExpectation(["b", "d", "i", "n", "s"], false, false, false);
        const peg$e41 = peg$literalExpectation("l", false);
        const peg$e42 = peg$otherExpectation("string");
        const peg$e43 = peg$literalExpectation('""', false);
        const peg$e44 = peg$literalExpectation('"', false);
        const peg$e45 = peg$classExpectation(['"', "\\", ["\0", ""], "\x7F"], true, false, false);
        const peg$e46 = peg$literalExpectation('\\"', false);
        const peg$e47 = peg$literalExpectation("\\\\", false);
        const peg$e48 = peg$literalExpectation("\\/", false);
        const peg$e49 = peg$literalExpectation("\\b", false);
        const peg$e50 = peg$literalExpectation("\\f", false);
        const peg$e51 = peg$literalExpectation("\\n", false);
        const peg$e52 = peg$literalExpectation("\\r", false);
        const peg$e53 = peg$literalExpectation("\\t", false);
        const peg$e54 = peg$classExpectation(["!", ["#", "'"], ["*", "."], ["0", "9"], ";", "=", "?", "\\", "^", "`", ["{", "~"]], false, false, false);
        const peg$e55 = peg$classExpectation([":", ["A", "Z"], "_", ["a", "z"], ["\xC0", "\xD6"], ["\xD8", "\xF6"], ["\xF8", "\u02FF"], ["\u0370", "\u037D"], ["\u037F", "\u1FFF"], ["\u200C", "\u200D"], ["\u2070", "\u218F"], ["\u2C00", "\u2FEF"], ["\u3001", "\uD7FF"], ["\uF900", "\uFDCF"], ["\uFDF0", "\uFFFD"]], false, false, false);
        const peg$e56 = peg$classExpectation([["-", "."], ["0", ":"], ["A", "Z"], "_", ["a", "z"], "\xB7", ["\xC0", "\xD6"], ["\xD8", "\xF6"], ["\xF8", "\u037D"], ["\u037F", "\u1FFF"], ["\u200C", "\u200D"], ["\u203F", "\u2040"], ["\u2070", "\u218F"], ["\u2C00", "\u2FEF"], ["\u3001", "\uD7FF"], ["\uF900", "\uFDCF"], ["\uFDF0", "\uFFFD"]], false, false, false);
        const peg$e57 = peg$classExpectation([" ", "	", "\n", "\r"], false, false, false);
        function peg$f0(paths) {
          paths.keywords = keywords;
          return paths;
        }
        function peg$f1(left, right) {
          return combine(left, right, "union");
        }
        function peg$f2(union) {
          keyword("keyword.set");
          return union;
        }
        function peg$f3(left, right) {
          return combine(left, right, "except");
        }
        function peg$f4(except) {
          keyword("keyword.set");
          return except;
        }
        function peg$f5(left, right) {
          return combine(left, right, "intersect");
        }
        function peg$f6(intersect) {
          keyword("keyword.set");
          return intersect;
        }
        function peg$f7(start, end) {
          return {
            start: start === null ? 0 : start,
            end
          };
        }
        function peg$f8(integer) {
          if (integer !== null) {
            return integer;
          }
          return Number.MAX_VALUE;
        }
        function peg$f9(sign, number) {
          if (sign) {
            return -parseInt(number.join(""), 10);
          } else {
            return parseInt(number.join(""), 10);
          }
        }
        function peg$f10(expression, slice) {
          expression.slice = slice;
          return expression;
        }
        function peg$f11(absolute, step, trailingSteps) {
          absolute = !!absolute;
          if (absolute) {
            keyword("entity.other.axis", "/");
          } else if (step.defaultAxis) {
            step.axis = "descendant";
          }
          var steps = [step];
          if (trailingSteps) {
            steps = steps.concat(trailingSteps);
          }
          return {
            absolute,
            steps
          };
        }
        function peg$f12(axis, type, predicate, slice) {
          return type || predicate;
        }
        function peg$f13(axis, type, predicate, slice) {
          var defaultAxis = false;
          if (!axis) {
            defaultAxis = true;
            axis = "child";
          }
          if (!type) {
            type = "*";
          }
          if (!predicate) {
            predicate = "*";
          }
          return {
            defaultAxis,
            axis,
            type,
            predicate,
            slice
          };
        }
        function peg$f14(axis) {
          keyword("entity.other.axis");
          switch (axis) {
            case "//":
              return "descendant-or-self";
            case "/":
              return "descendant";
            case "..":
              return "parent";
            case ".":
              return "child";
            default:
              return axis.substr(0, axis.length - 2);
          }
        }
        function peg$f15(name) {
          var types = options.types;
          return types && types[name];
        }
        function peg$f16(name) {
          keyword("entity.other.axis");
          return name;
        }
        function peg$f17(step) {
          keyword("entity.other.axis", "/");
          return step;
        }
        function peg$f18(left, right) {
          return combine(left, right, "or");
        }
        function peg$f19(or) {
          keyword("keyword.boolean");
          return or;
        }
        function peg$f20(left, right) {
          return combine(left, right, "and");
        }
        function peg$f21(and) {
          keyword("keyword.boolean");
          return and;
        }
        function peg$f22(not, expression) {
          if (not && not.length % 2) {
            return {
              not: expression
            };
          } else {
            return expression;
          }
        }
        function peg$f23(not) {
          keyword("keyword.boolean");
          return not;
        }
        function peg$f24(expression) {
          return expression;
        }
        function peg$f25(leftValue, relation, modifier, rightValue) {
          return leftValue != null || rightValue != null;
        }
        function peg$f26(leftValue, relation, modifier, rightValue) {
          modifier = modifier || {
            element: "i",
            list: false
          };
          if (!relation && !rightValue) {
            if (leftValue[0] == "getAttribute") {
              return {
                leftValue,
                relation: null,
                modifier,
                rightValue: null
              };
            } else {
              return {
                leftValue: ["getAttribute", "text"],
                relation: relation || "contains",
                modifier,
                rightValue: leftValue
              };
            }
          }
          return {
            leftValue: leftValue || ["getAttribute", "text"],
            relation: relation || "contains",
            modifier,
            rightValue
          };
        }
        function peg$f27(name, trailingSegments) {
          var getAttributeFunction = ["getAttribute", name];
          if (trailingSegments) {
            getAttributeFunction = getAttributeFunction.concat(trailingSegments);
          }
          keyword("entity.other.attribute-name");
          return getAttributeFunction;
        }
        function peg$f28(functionName, itemPathExpression) {
          return [functionName, itemPathExpression];
        }
        function peg$f29(name) {
          return name;
        }
        function peg$f30(chars) {
          return chars.join("");
        }
        function peg$f31(char) {
          return char;
        }
        function peg$f32(name) {
          keyword("entity.other.function-name");
          return name;
        }
        function peg$f33(relation) {
          keyword("keyword.operator.relation");
          return relation;
        }
        function peg$f34(element, list) {
          keyword("keyword.operator.modifier");
          return {
            element: element || "i",
            list: list === "l"
          };
        }
        function peg$f35(strings) {
          var results = [];
          for (var i = 0; i < strings.length; i++) {
            results.push(strings[i].join(""));
          }
          return results.join("").trim();
        }
        function peg$f36() {
          return "";
        }
        function peg$f37(chars) {
          keyword("string.quoted");
          return chars;
        }
        function peg$f38(chars) {
          return chars.join("");
        }
        function peg$f39() {
          return '"';
        }
        function peg$f40() {
          return "\\";
        }
        function peg$f41() {
          return "/";
        }
        function peg$f42() {
          return "\b";
        }
        function peg$f43() {
          return "\f";
        }
        function peg$f44() {
          return "\n";
        }
        function peg$f45() {
          return "\r";
        }
        function peg$f46() {
          return "	";
        }
        function peg$f47(string) {
          return reservedWords[string];
        }
        function peg$f48(string) {
          keyword("string.unquoted");
          return string;
        }
        function peg$f49(startchar, chars) {
          return startchar + chars.join("");
        }
        function peg$f50(whitespace) {
          return whitespace.join("");
        }
        let peg$currPos = options.peg$currPos | 0;
        let peg$savedPos = peg$currPos;
        const peg$posDetailsCache = [{ line: 1, column: 1 }];
        let peg$maxFailPos = peg$currPos;
        let peg$maxFailExpected = options.peg$maxFailExpected || [];
        let peg$silentFails = options.peg$silentFails | 0;
        let peg$resultsCache = /* @__PURE__ */ new Map();
        let peg$result;
        let peg$charCode;
        if (options.startRule) {
          if (!(options.startRule in peg$startRuleFunctions)) {
            throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
          }
          peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
        }
        function text() {
          return input.substring(peg$savedPos, peg$currPos);
        }
        function offset() {
          return peg$savedPos;
        }
        function range() {
          return {
            source: peg$source,
            start: peg$savedPos,
            end: peg$currPos
          };
        }
        function location() {
          return peg$computeLocation(peg$savedPos, peg$currPos);
        }
        function expected(description, location2) {
          location2 = location2 !== void 0 ? location2 : peg$computeLocation(peg$savedPos, peg$currPos);
          throw peg$buildStructuredError(
            [peg$otherExpectation(description)],
            input.substring(peg$savedPos, peg$currPos),
            location2
          );
        }
        function error(message, location2) {
          location2 = location2 !== void 0 ? location2 : peg$computeLocation(peg$savedPos, peg$currPos);
          throw peg$buildSimpleError(message, location2);
        }
        function peg$getUnicode(pos = peg$currPos) {
          const cp = input.codePointAt(pos);
          if (cp === void 0) {
            return "";
          }
          return String.fromCodePoint(cp);
        }
        function peg$literalExpectation(text2, ignoreCase) {
          return { type: "literal", text: text2, ignoreCase };
        }
        function peg$classExpectation(parts, inverted, ignoreCase, unicode) {
          return { type: "class", parts, inverted, ignoreCase, unicode };
        }
        function peg$anyExpectation() {
          return { type: "any" };
        }
        function peg$endExpectation() {
          return { type: "end" };
        }
        function peg$otherExpectation(description) {
          return { type: "other", description };
        }
        function peg$computePosDetails(pos) {
          let details = peg$posDetailsCache[pos];
          let p;
          if (details) {
            return details;
          } else {
            if (pos >= peg$posDetailsCache.length) {
              p = peg$posDetailsCache.length - 1;
            } else {
              p = pos;
              while (!peg$posDetailsCache[--p]) {
              }
            }
            details = peg$posDetailsCache[p];
            details = {
              line: details.line,
              column: details.column
            };
            while (p < pos) {
              if (input.charCodeAt(p) === 10) {
                details.line++;
                details.column = 1;
              } else {
                details.column++;
              }
              p++;
            }
            peg$posDetailsCache[pos] = details;
            return details;
          }
        }
        function peg$computeLocation(startPos, endPos, offset2) {
          const startPosDetails = peg$computePosDetails(startPos);
          const endPosDetails = peg$computePosDetails(endPos);
          const res = {
            source: peg$source,
            start: {
              offset: startPos,
              line: startPosDetails.line,
              column: startPosDetails.column
            },
            end: {
              offset: endPos,
              line: endPosDetails.line,
              column: endPosDetails.column
            }
          };
          if (offset2 && peg$source && typeof peg$source.offset === "function") {
            res.start = peg$source.offset(res.start);
            res.end = peg$source.offset(res.end);
          }
          return res;
        }
        function peg$fail(expected2) {
          if (peg$currPos < peg$maxFailPos) {
            return;
          }
          if (peg$currPos > peg$maxFailPos) {
            peg$maxFailPos = peg$currPos;
            peg$maxFailExpected = [];
          }
          peg$maxFailExpected.push(expected2);
        }
        function peg$buildSimpleError(message, location2) {
          return new peg$SyntaxError(message, null, null, location2);
        }
        function peg$buildStructuredError(expected2, found, location2) {
          return new peg$SyntaxError(
            peg$SyntaxError.buildMessage(expected2, found),
            expected2,
            found,
            location2
          );
        }
        function peg$parseItemPathExpression() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 0;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseUnionPaths();
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            peg$savedPos = s0;
            s0 = peg$f0(s1);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseUnionPaths() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 1;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseExceptPaths();
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            s3 = peg$parseUnionKeyword();
            if (s3 !== peg$FAILED) {
              s4 = peg$parse_();
              s5 = peg$parseUnionPaths();
              if (s5 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f1(s1, s5);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$parseExceptPaths();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseUnionKeyword() {
          let s0, s1;
          const key = peg$currPos * 42 + 2;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 5) === peg$c0) {
            s1 = peg$c0;
            peg$currPos += 5;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e0);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f2(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseExceptPaths() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 3;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseIntersectPaths();
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            s3 = peg$parseExceptKeyword();
            if (s3 !== peg$FAILED) {
              s4 = peg$parse_();
              s5 = peg$parseExceptPaths();
              if (s5 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f3(s1, s5);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$parseIntersectPaths();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseExceptKeyword() {
          let s0, s1;
          const key = peg$currPos * 42 + 4;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 6) === peg$c1) {
            s1 = peg$c1;
            peg$currPos += 6;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e1);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f4(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseIntersectPaths() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 5;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parsePathExpression();
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            s3 = peg$parseIntersectKeyword();
            if (s3 !== peg$FAILED) {
              s4 = peg$parse_();
              s5 = peg$parseIntersectPaths();
              if (s5 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f5(s1, s5);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$parsePathExpression();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseIntersectKeyword() {
          let s0, s1;
          const key = peg$currPos * 42 + 6;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 9) === peg$c2) {
            s1 = peg$c2;
            peg$currPos += 9;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f6(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseSlice() {
          let s0, s1, s2, s3, s4;
          const key = peg$currPos * 42 + 7;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 91) {
            s1 = peg$c3;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e3);
            }
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$parseInteger();
            if (s2 !== peg$FAILED) {
              s3 = peg$parseSliceEnd();
              if (s3 === peg$FAILED) {
                s3 = null;
              }
              if (input.charCodeAt(peg$currPos) === 93) {
                s4 = peg$c4;
                peg$currPos++;
              } else {
                s4 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e4);
                }
              }
              if (s4 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f7(s2, s3);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseSliceEnd() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 8;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 58) {
            s1 = peg$c5;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$parseInteger();
            if (s2 === peg$FAILED) {
              s2 = null;
            }
            peg$savedPos = s0;
            s0 = peg$f8(s2);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseInteger() {
          let s0, s1, s2, s3;
          const key = peg$currPos * 42 + 9;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 45) {
            s1 = peg$c6;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e6);
            }
          }
          if (s1 === peg$FAILED) {
            s1 = null;
          }
          s2 = [];
          for (; ; ) {
            s3 = input.charAt(peg$currPos);
            if (peg$charCode = s3.charCodeAt(0), peg$charCode >= 48 && peg$charCode <= 57) {
              peg$currPos++;
            } else {
              s3 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e7);
              }
            }
            if (s3 === peg$FAILED) {
              break;
            }
            s2.push(s3);
          }
          if (s2.length < 1) {
            s2 = peg$FAILED;
          }
          if (s2 !== peg$FAILED) {
            peg$savedPos = s0;
            s0 = peg$f9(s1, s2);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsePathExpression() {
          let s0, s1, s2, s3, s4, s5, s6, s7;
          const key = peg$currPos * 42 + 10;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$currPos;
          peg$silentFails++;
          s2 = peg$parseOrPredicates();
          peg$silentFails--;
          if (s2 === peg$FAILED) {
            s1 = void 0;
          } else {
            peg$currPos = s1;
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            if (input.charCodeAt(peg$currPos) === 40) {
              s2 = peg$c7;
              peg$currPos++;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e8);
              }
            }
            if (s2 !== peg$FAILED) {
              s3 = peg$parse_();
              s4 = peg$parseUnionPaths();
              if (s4 !== peg$FAILED) {
                s5 = peg$parse_();
                if (input.charCodeAt(peg$currPos) === 41) {
                  s6 = peg$c8;
                  peg$currPos++;
                } else {
                  s6 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e9);
                  }
                }
                if (s6 !== peg$FAILED) {
                  s7 = peg$parseSlice();
                  if (s7 === peg$FAILED) {
                    s7 = null;
                  }
                  peg$savedPos = s0;
                  s0 = peg$f10(s4, s7);
                } else {
                  peg$currPos = s0;
                  s0 = peg$FAILED;
                }
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$parseItemPath();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseItemPath() {
          let s0, s1, s2, s3, s4;
          const key = peg$currPos * 42 + 11;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 47) {
            s1 = peg$c9;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e10);
            }
          }
          if (s1 === peg$FAILED) {
            s1 = null;
          }
          s2 = peg$parsePathStep();
          if (s2 !== peg$FAILED) {
            s3 = [];
            for (; ; ) {
              s4 = peg$parseItemPathTrailingStep();
              if (s4 === peg$FAILED) {
                break;
              }
              s3.push(s4);
            }
            peg$savedPos = s0;
            s0 = peg$f11(s1, s2, s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsePathStep() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 12;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parsePathStepAxis();
          if (s1 === peg$FAILED) {
            s1 = null;
          }
          s2 = peg$parsePathStepType();
          if (s2 === peg$FAILED) {
            s2 = null;
          }
          s3 = peg$parseOrPredicates();
          if (s3 === peg$FAILED) {
            s3 = null;
          }
          s4 = peg$parseSlice();
          if (s4 === peg$FAILED) {
            s4 = null;
          }
          peg$savedPos = peg$currPos;
          s5 = peg$f12(s1, s2, s3, s4);
          if (s5) {
            s5 = void 0;
          } else {
            s5 = peg$FAILED;
          }
          if (s5 !== peg$FAILED) {
            peg$savedPos = s0;
            s0 = peg$f13(s1, s2, s3, s4);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsePathStepAxis() {
          let s0, s1;
          const key = peg$currPos * 42 + 13;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 18) === peg$c10) {
            s1 = peg$c10;
            peg$currPos += 18;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e11);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.substr(peg$currPos, 10) === peg$c11) {
              s1 = peg$c11;
              peg$currPos += 10;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e12);
              }
            }
            if (s1 === peg$FAILED) {
              if (input.substr(peg$currPos, 7) === peg$c12) {
                s1 = peg$c12;
                peg$currPos += 7;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e13);
                }
              }
              if (s1 === peg$FAILED) {
                if (input.substr(peg$currPos, 20) === peg$c13) {
                  s1 = peg$c13;
                  peg$currPos += 20;
                } else {
                  s1 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e14);
                  }
                }
                if (s1 === peg$FAILED) {
                  if (input.substr(peg$currPos, 12) === peg$c14) {
                    s1 = peg$c14;
                    peg$currPos += 12;
                  } else {
                    s1 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e15);
                    }
                  }
                  if (s1 === peg$FAILED) {
                    if (input.substr(peg$currPos, 19) === peg$c15) {
                      s1 = peg$c15;
                      peg$currPos += 19;
                    } else {
                      s1 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e16);
                      }
                    }
                    if (s1 === peg$FAILED) {
                      if (input.substr(peg$currPos, 11) === peg$c16) {
                        s1 = peg$c16;
                        peg$currPos += 11;
                      } else {
                        s1 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e17);
                        }
                      }
                      if (s1 === peg$FAILED) {
                        if (input.substr(peg$currPos, 19) === peg$c17) {
                          s1 = peg$c17;
                          peg$currPos += 19;
                        } else {
                          s1 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e18);
                          }
                        }
                        if (s1 === peg$FAILED) {
                          if (input.substr(peg$currPos, 11) === peg$c18) {
                            s1 = peg$c18;
                            peg$currPos += 11;
                          } else {
                            s1 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e19);
                            }
                          }
                          if (s1 === peg$FAILED) {
                            if (input.substr(peg$currPos, 8) === peg$c19) {
                              s1 = peg$c19;
                              peg$currPos += 8;
                            } else {
                              s1 = peg$FAILED;
                              if (peg$silentFails === 0) {
                                peg$fail(peg$e20);
                              }
                            }
                            if (s1 === peg$FAILED) {
                              if (input.substr(peg$currPos, 6) === peg$c20) {
                                s1 = peg$c20;
                                peg$currPos += 6;
                              } else {
                                s1 = peg$FAILED;
                                if (peg$silentFails === 0) {
                                  peg$fail(peg$e21);
                                }
                              }
                              if (s1 === peg$FAILED) {
                                if (input.substr(peg$currPos, 2) === peg$c21) {
                                  s1 = peg$c21;
                                  peg$currPos += 2;
                                } else {
                                  s1 = peg$FAILED;
                                  if (peg$silentFails === 0) {
                                    peg$fail(peg$e22);
                                  }
                                }
                                if (s1 === peg$FAILED) {
                                  if (input.charCodeAt(peg$currPos) === 47) {
                                    s1 = peg$c9;
                                    peg$currPos++;
                                  } else {
                                    s1 = peg$FAILED;
                                    if (peg$silentFails === 0) {
                                      peg$fail(peg$e10);
                                    }
                                  }
                                  if (s1 === peg$FAILED) {
                                    if (input.substr(peg$currPos, 2) === peg$c22) {
                                      s1 = peg$c22;
                                      peg$currPos += 2;
                                    } else {
                                      s1 = peg$FAILED;
                                      if (peg$silentFails === 0) {
                                        peg$fail(peg$e23);
                                      }
                                    }
                                    if (s1 === peg$FAILED) {
                                      if (input.charCodeAt(peg$currPos) === 46) {
                                        s1 = peg$c23;
                                        peg$currPos++;
                                      } else {
                                        s1 = peg$FAILED;
                                        if (peg$silentFails === 0) {
                                          peg$fail(peg$e24);
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f14(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsePathStepType() {
          let s0, s1, s2, s3;
          const key = peg$currPos * 42 + 14;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseName();
          if (s1 !== peg$FAILED) {
            peg$savedPos = peg$currPos;
            s2 = peg$f15(s1);
            if (s2) {
              s2 = void 0;
            } else {
              s2 = peg$FAILED;
            }
            if (s2 !== peg$FAILED) {
              s3 = peg$parse_();
              peg$savedPos = s0;
              s0 = peg$f16(s1);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseItemPathTrailingStep() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 15;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 47) {
            s1 = peg$c9;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e10);
            }
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$parsePathStep();
            if (s2 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f17(s2);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseOrPredicates() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 16;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseAndPredicates();
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            s3 = peg$parseOrKeyword();
            if (s3 !== peg$FAILED) {
              s4 = peg$parse_();
              s5 = peg$parseOrPredicates();
              if (s5 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f18(s1, s5);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$parseAndPredicates();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseOrKeyword() {
          let s0, s1;
          const key = peg$currPos * 42 + 17;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 2) === peg$c24) {
            s1 = peg$c24;
            peg$currPos += 2;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e25);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f19(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseAndPredicates() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 18;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseNotPredicate();
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            s3 = peg$parseAndKeyword();
            if (s3 !== peg$FAILED) {
              s4 = peg$parse_();
              s5 = peg$parseAndPredicates();
              if (s5 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f20(s1, s5);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$parseNotPredicate();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseAndKeyword() {
          let s0, s1;
          const key = peg$currPos * 42 + 19;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 3) === peg$c25) {
            s1 = peg$c25;
            peg$currPos += 3;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e26);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f21(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseNotPredicate() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 20;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = peg$currPos;
            s3 = peg$parseNotKeyword();
            if (s3 !== peg$FAILED) {
              s4 = [];
              for (; ; ) {
                s5 = peg$parsewhitespace();
                if (s5 === peg$FAILED) {
                  break;
                }
                s4.push(s5);
              }
              if (s4.length < 1) {
                s4 = peg$FAILED;
              }
              if (s4 !== peg$FAILED) {
                s3 = [s3, s4];
                s2 = s3;
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            } else {
              peg$currPos = s2;
              s2 = peg$FAILED;
            }
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          s2 = peg$parsePredicateExpression();
          if (s2 !== peg$FAILED) {
            peg$savedPos = s0;
            s0 = peg$f22(s1, s2);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseNotKeyword() {
          let s0, s1;
          const key = peg$currPos * 42 + 21;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 3) === peg$c26) {
            s1 = peg$c26;
            peg$currPos += 3;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e27);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f23(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsePredicateExpression() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 22;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 40) {
            s1 = peg$c7;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e8);
            }
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$parse_();
            s3 = peg$parseOrPredicates();
            if (s3 !== peg$FAILED) {
              s4 = peg$parse_();
              if (input.charCodeAt(peg$currPos) === 41) {
                s5 = peg$c8;
                peg$currPos++;
              } else {
                s5 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e9);
                }
              }
              if (s5 !== peg$FAILED) {
                peg$savedPos = s0;
                s0 = peg$f24(s3);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$parseComparisionPredicate();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseComparisionPredicate() {
          let s0, s1, s2, s3, s4, s5, s6, s7, s8;
          const key = peg$currPos * 42 + 23;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          if (input.charCodeAt(peg$currPos) === 42) {
            s0 = peg$c27;
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e28);
            }
          }
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            s1 = peg$parsePredicateValue();
            if (s1 === peg$FAILED) {
              s1 = null;
            }
            s2 = peg$parse_();
            s3 = peg$parseRelation();
            if (s3 === peg$FAILED) {
              s3 = null;
            }
            s4 = peg$parse_();
            s5 = peg$parseModifier();
            if (s5 === peg$FAILED) {
              s5 = null;
            }
            s6 = peg$parse_();
            s7 = peg$parsePredicateValue();
            if (s7 === peg$FAILED) {
              s7 = null;
            }
            peg$savedPos = peg$currPos;
            s8 = peg$f25(s1, s3, s5, s7);
            if (s8) {
              s8 = void 0;
            } else {
              s8 = peg$FAILED;
            }
            if (s8 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f26(s1, s3, s5, s7);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsePredicateValue() {
          let s0;
          const key = peg$currPos * 42 + 24;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$parseFunctionValue();
          if (s0 === peg$FAILED) {
            s0 = peg$parseStringValue();
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseFunctionValue() {
          let s0, s1, s2, s3, s4;
          const key = peg$currPos * 42 + 25;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 64) {
            s1 = peg$c28;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e29);
            }
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$parseAttributePathSegmentName();
            if (s2 !== peg$FAILED) {
              s3 = [];
              for (; ; ) {
                s4 = peg$parseAttributePathSegment();
                if (s4 === peg$FAILED) {
                  break;
                }
                s3.push(s4);
              }
              peg$savedPos = s0;
              s0 = peg$f27(s2, s3);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            s1 = peg$parseFunctionName();
            if (s1 !== peg$FAILED) {
              if (input.charCodeAt(peg$currPos) === 40) {
                s2 = peg$c7;
                peg$currPos++;
              } else {
                s2 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e8);
                }
              }
              if (s2 !== peg$FAILED) {
                s3 = peg$parseItemPathExpression();
                if (s3 !== peg$FAILED) {
                  if (input.charCodeAt(peg$currPos) === 41) {
                    s4 = peg$c8;
                    peg$currPos++;
                  } else {
                    s4 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e9);
                    }
                  }
                  if (s4 !== peg$FAILED) {
                    peg$savedPos = s0;
                    s0 = peg$f28(s1, s3);
                  } else {
                    peg$currPos = s0;
                    s0 = peg$FAILED;
                  }
                } else {
                  peg$currPos = s0;
                  s0 = peg$FAILED;
                }
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseAttributePathSegment() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 26;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 58) {
            s1 = peg$c5;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$parseAttributePathSegmentName();
            if (s2 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f29(s2);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseAttributePathSegmentName() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 27;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = peg$parseAttributePathSegmentNameChar();
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          if (s1.length < 1) {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f30(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseAttributePathSegmentNameChar() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 28;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$currPos;
          peg$silentFails++;
          if (input.charCodeAt(peg$currPos) === 58) {
            s2 = peg$c5;
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
          peg$silentFails--;
          if (s2 === peg$FAILED) {
            s1 = void 0;
          } else {
            peg$currPos = s1;
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            s2 = peg$parseNameChar();
            if (s2 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f31(s2);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseFunctionName() {
          let s0, s1;
          const key = peg$currPos * 42 + 29;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 5) === peg$c29) {
            s1 = peg$c29;
            peg$currPos += 5;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e30);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f32(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseRelation() {
          let s0, s1;
          const key = peg$currPos * 42 + 30;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 10) === peg$c30) {
            s1 = peg$c30;
            peg$currPos += 10;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e31);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.substr(peg$currPos, 8) === peg$c31) {
              s1 = peg$c31;
              peg$currPos += 8;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e32);
              }
            }
            if (s1 === peg$FAILED) {
              if (input.substr(peg$currPos, 8) === peg$c32) {
                s1 = peg$c32;
                peg$currPos += 8;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e33);
                }
              }
              if (s1 === peg$FAILED) {
                if (input.substr(peg$currPos, 7) === peg$c33) {
                  s1 = peg$c33;
                  peg$currPos += 7;
                } else {
                  s1 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e34);
                  }
                }
                if (s1 === peg$FAILED) {
                  if (input.charCodeAt(peg$currPos) === 61) {
                    s1 = peg$c34;
                    peg$currPos++;
                  } else {
                    s1 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e35);
                    }
                  }
                  if (s1 === peg$FAILED) {
                    if (input.substr(peg$currPos, 2) === peg$c35) {
                      s1 = peg$c35;
                      peg$currPos += 2;
                    } else {
                      s1 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e36);
                      }
                    }
                    if (s1 === peg$FAILED) {
                      if (input.substr(peg$currPos, 2) === peg$c36) {
                        s1 = peg$c36;
                        peg$currPos += 2;
                      } else {
                        s1 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e37);
                        }
                      }
                      if (s1 === peg$FAILED) {
                        if (input.substr(peg$currPos, 2) === peg$c37) {
                          s1 = peg$c37;
                          peg$currPos += 2;
                        } else {
                          s1 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e38);
                          }
                        }
                        if (s1 === peg$FAILED) {
                          s1 = input.charAt(peg$currPos);
                          if (peg$charCode = s1.charCodeAt(0), peg$charCode === 60 || peg$charCode === 62) {
                            peg$currPos++;
                          } else {
                            s1 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e39);
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f33(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseModifier() {
          let s0, s1, s2, s3, s4;
          const key = peg$currPos * 42 + 31;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 91) {
            s1 = peg$c3;
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e3);
            }
          }
          if (s1 !== peg$FAILED) {
            s2 = input.charAt(peg$currPos);
            if (peg$charCode = s2.charCodeAt(0), peg$charCode === 98 || peg$charCode === 100 || peg$charCode === 105 || peg$charCode === 110 || peg$charCode === 115) {
              peg$currPos++;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e40);
              }
            }
            if (s2 === peg$FAILED) {
              s2 = null;
            }
            if (input.charCodeAt(peg$currPos) === 108) {
              s3 = peg$c38;
              peg$currPos++;
            } else {
              s3 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e41);
              }
            }
            if (s3 === peg$FAILED) {
              s3 = null;
            }
            if (input.charCodeAt(peg$currPos) === 93) {
              s4 = peg$c4;
              peg$currPos++;
            } else {
              s4 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e4);
              }
            }
            if (s4 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f34(s2, s3);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseStringValue() {
          let s0, s1, s2, s3, s4, s5;
          const key = peg$currPos * 42 + 32;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = peg$currPos;
            s3 = peg$parse_();
            s4 = peg$parseQuotedString();
            if (s4 === peg$FAILED) {
              s4 = peg$parseUnquotedString();
            }
            if (s4 !== peg$FAILED) {
              s5 = peg$parse_();
              s3 = [s3, s4, s5];
              s2 = s3;
            } else {
              peg$currPos = s2;
              s2 = peg$FAILED;
            }
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          if (s1.length < 1) {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f35(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseQuotedString() {
          let s0, s1, s2, s3;
          const key = peg$currPos * 42 + 33;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          if (input.substr(peg$currPos, 2) === peg$c39) {
            s1 = peg$c39;
            peg$currPos += 2;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e43);
            }
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f36();
          }
          s0 = s1;
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            if (input.charCodeAt(peg$currPos) === 34) {
              s1 = peg$c40;
              peg$currPos++;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e44);
              }
            }
            if (s1 !== peg$FAILED) {
              s2 = peg$parseChars();
              if (s2 !== peg$FAILED) {
                if (input.charCodeAt(peg$currPos) === 34) {
                  s3 = peg$c40;
                  peg$currPos++;
                } else {
                  s3 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e44);
                  }
                }
                if (s3 !== peg$FAILED) {
                  peg$savedPos = s0;
                  s0 = peg$f37(s2);
                } else {
                  peg$currPos = s0;
                  s0 = peg$FAILED;
                }
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          }
          peg$silentFails--;
          if (s0 === peg$FAILED) {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e42);
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseChars() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 34;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = peg$parseChar();
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          if (s1.length < 1) {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f38(s1);
          }
          s0 = s1;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseChar() {
          let s0, s1;
          const key = peg$currPos * 42 + 35;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (s0 !== "" && !(peg$charCode = s0.charCodeAt(0), peg$charCode === 34 || peg$charCode === 92 || peg$charCode >= 0 && peg$charCode <= 31 || peg$charCode === 127)) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e45);
            }
          }
          if (s0 === peg$FAILED) {
            s0 = peg$currPos;
            if (input.substr(peg$currPos, 2) === peg$c41) {
              s1 = peg$c41;
              peg$currPos += 2;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e46);
              }
            }
            if (s1 !== peg$FAILED) {
              peg$savedPos = s0;
              s1 = peg$f39();
            }
            s0 = s1;
            if (s0 === peg$FAILED) {
              s0 = peg$currPos;
              if (input.substr(peg$currPos, 2) === peg$c42) {
                s1 = peg$c42;
                peg$currPos += 2;
              } else {
                s1 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e47);
                }
              }
              if (s1 !== peg$FAILED) {
                peg$savedPos = s0;
                s1 = peg$f40();
              }
              s0 = s1;
              if (s0 === peg$FAILED) {
                s0 = peg$currPos;
                if (input.substr(peg$currPos, 2) === peg$c43) {
                  s1 = peg$c43;
                  peg$currPos += 2;
                } else {
                  s1 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e48);
                  }
                }
                if (s1 !== peg$FAILED) {
                  peg$savedPos = s0;
                  s1 = peg$f41();
                }
                s0 = s1;
                if (s0 === peg$FAILED) {
                  s0 = peg$currPos;
                  if (input.substr(peg$currPos, 2) === peg$c44) {
                    s1 = peg$c44;
                    peg$currPos += 2;
                  } else {
                    s1 = peg$FAILED;
                    if (peg$silentFails === 0) {
                      peg$fail(peg$e49);
                    }
                  }
                  if (s1 !== peg$FAILED) {
                    peg$savedPos = s0;
                    s1 = peg$f42();
                  }
                  s0 = s1;
                  if (s0 === peg$FAILED) {
                    s0 = peg$currPos;
                    if (input.substr(peg$currPos, 2) === peg$c45) {
                      s1 = peg$c45;
                      peg$currPos += 2;
                    } else {
                      s1 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e50);
                      }
                    }
                    if (s1 !== peg$FAILED) {
                      peg$savedPos = s0;
                      s1 = peg$f43();
                    }
                    s0 = s1;
                    if (s0 === peg$FAILED) {
                      s0 = peg$currPos;
                      if (input.substr(peg$currPos, 2) === peg$c46) {
                        s1 = peg$c46;
                        peg$currPos += 2;
                      } else {
                        s1 = peg$FAILED;
                        if (peg$silentFails === 0) {
                          peg$fail(peg$e51);
                        }
                      }
                      if (s1 !== peg$FAILED) {
                        peg$savedPos = s0;
                        s1 = peg$f44();
                      }
                      s0 = s1;
                      if (s0 === peg$FAILED) {
                        s0 = peg$currPos;
                        if (input.substr(peg$currPos, 2) === peg$c47) {
                          s1 = peg$c47;
                          peg$currPos += 2;
                        } else {
                          s1 = peg$FAILED;
                          if (peg$silentFails === 0) {
                            peg$fail(peg$e52);
                          }
                        }
                        if (s1 !== peg$FAILED) {
                          peg$savedPos = s0;
                          s1 = peg$f45();
                        }
                        s0 = s1;
                        if (s0 === peg$FAILED) {
                          s0 = peg$currPos;
                          if (input.substr(peg$currPos, 2) === peg$c48) {
                            s1 = peg$c48;
                            peg$currPos += 2;
                          } else {
                            s1 = peg$FAILED;
                            if (peg$silentFails === 0) {
                              peg$fail(peg$e53);
                            }
                          }
                          if (s1 !== peg$FAILED) {
                            peg$savedPos = s0;
                            s1 = peg$f46();
                          }
                          s0 = s1;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseUnquotedString() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 36;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = input.charAt(peg$currPos);
          if (peg$charCode = s1.charCodeAt(0), peg$charCode === 33 || peg$charCode >= 35 && peg$charCode <= 39 || peg$charCode >= 42 && peg$charCode <= 46 || peg$charCode >= 48 && peg$charCode <= 57 || peg$charCode === 59 || peg$charCode === 61 || peg$charCode === 63 || peg$charCode === 92 || peg$charCode === 94 || peg$charCode === 96 || peg$charCode >= 123 && peg$charCode <= 126) {
            peg$currPos++;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e54);
            }
          }
          if (s1 === peg$FAILED) {
            s1 = peg$parseName();
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = peg$currPos;
            s2 = peg$f47(s1);
            if (s2) {
              s2 = peg$FAILED;
            } else {
              s2 = void 0;
            }
            if (s2 !== peg$FAILED) {
              peg$savedPos = s0;
              s0 = peg$f48(s1);
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$silentFails--;
          if (s0 === peg$FAILED) {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e42);
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseNameStartChar() {
          let s0;
          const key = peg$currPos * 42 + 37;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$charCode = s0.charCodeAt(0), peg$charCode === 58 || peg$charCode >= 65 && peg$charCode <= 90 || peg$charCode === 95 || peg$charCode >= 97 && peg$charCode <= 122 || peg$charCode >= 192 && peg$charCode <= 214 || peg$charCode >= 216 && peg$charCode <= 246 || peg$charCode >= 248 && peg$charCode <= 767 || peg$charCode >= 880 && peg$charCode <= 893 || peg$charCode >= 895 && peg$charCode <= 8191 || peg$charCode >= 8204 && peg$charCode <= 8205 || peg$charCode >= 8304 && peg$charCode <= 8591 || peg$charCode >= 11264 && peg$charCode <= 12271 || peg$charCode >= 12289 && peg$charCode <= 55295 || peg$charCode >= 63744 && peg$charCode <= 64975 || peg$charCode >= 65008 && peg$charCode <= 65533) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e55);
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseNameChar() {
          let s0;
          const key = peg$currPos * 42 + 38;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$charCode = s0.charCodeAt(0), peg$charCode >= 45 && peg$charCode <= 46 || peg$charCode >= 48 && peg$charCode <= 58 || peg$charCode >= 65 && peg$charCode <= 90 || peg$charCode === 95 || peg$charCode >= 97 && peg$charCode <= 122 || peg$charCode === 183 || peg$charCode >= 192 && peg$charCode <= 214 || peg$charCode >= 216 && peg$charCode <= 246 || peg$charCode >= 248 && peg$charCode <= 893 || peg$charCode >= 895 && peg$charCode <= 8191 || peg$charCode >= 8204 && peg$charCode <= 8205 || peg$charCode >= 8255 && peg$charCode <= 8256 || peg$charCode >= 8304 && peg$charCode <= 8591 || peg$charCode >= 11264 && peg$charCode <= 12271 || peg$charCode >= 12289 && peg$charCode <= 55295 || peg$charCode >= 63744 && peg$charCode <= 64975 || peg$charCode >= 65008 && peg$charCode <= 65533) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e56);
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parseName() {
          let s0, s1, s2, s3;
          const key = peg$currPos * 42 + 39;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseNameStartChar();
          if (s1 !== peg$FAILED) {
            s2 = [];
            for (; ; ) {
              s3 = peg$parseNameChar();
              if (s3 === peg$FAILED) {
                break;
              }
              s2.push(s3);
            }
            peg$savedPos = s0;
            s0 = peg$f49(s1, s2);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parse_() {
          let s0, s1, s2;
          const key = peg$currPos * 42 + 40;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = [];
          for (; ; ) {
            s2 = peg$parsewhitespace();
            if (s2 === peg$FAILED) {
              break;
            }
            s1.push(s2);
          }
          peg$savedPos = s0;
          s1 = peg$f50(s1);
          s0 = s1;
          peg$silentFails--;
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        function peg$parsewhitespace() {
          let s0;
          const key = peg$currPos * 42 + 41;
          const cached = peg$resultsCache.get(key);
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$charCode = s0.charCodeAt(0), peg$charCode === 32 || peg$charCode === 9 || peg$charCode === 10 || peg$charCode === 13) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e57);
            }
          }
          peg$resultsCache.set(key, { nextPos: peg$currPos, result: s0 });
          return s0;
        }
        var reservedWords = {
          "union": true,
          "except": true,
          "intersect": true,
          "and": true,
          "or": true,
          "not": true,
          "beginswith": true,
          "contains": true,
          "endswith": true,
          "like": true,
          "matches": true,
          // Word starts... covers !=, <=, etc
          "=": true,
          "!": true,
          "<": true,
          ">": true
        };
        function combine(left, right, label) {
          if (right) {
            var result = {};
            result[label] = [left, right];
            return result;
          } else {
            return left;
          }
        }
        var keywords = [];
        function keywordCompare(a, b) {
          var aOffset = a.offset;
          var bOffset = b.offset;
          if (aOffset !== bOffset) {
            return aOffset - bOffset;
          } else if (a.text.length !== b.text.length) {
            return a.text.length - b.text.length;
          } else if (a.label !== b.label) {
            if (a < b) {
              return -1;
            } else {
              return 1;
            }
          } else {
            return 0;
          }
        }
        function keyword(label, textValue) {
          textValue = textValue === void 0 ? text() : textValue;
          var offsetValue = location().start.offset;
          var length = keywords.length - 1;
          while (length >= 0 && keywords[length].offset === offsetValue) {
            keywords.pop();
            length--;
          }
          keywords.push({
            label,
            offset: offsetValue,
            text: textValue
          });
          keywords.sort(keywordCompare);
        }
        peg$result = peg$startRuleFunction();
        const peg$success = peg$result !== peg$FAILED && peg$currPos === input.length;
        function peg$throw() {
          if (peg$result !== peg$FAILED && peg$currPos < input.length) {
            peg$fail(peg$endExpectation());
          }
          throw peg$buildStructuredError(
            peg$maxFailExpected,
            peg$maxFailPos < input.length ? peg$getUnicode(peg$maxFailPos) : null,
            peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
          );
        }
        if (options.peg$library) {
          return (
            /** @type {any} */
            {
              peg$result,
              peg$currPos,
              peg$FAILED,
              peg$maxFailExpected,
              peg$maxFailPos,
              peg$success,
              peg$throw: peg$success ? void 0 : peg$throw
            }
          );
        }
        if (peg$success) {
          return peg$result;
        } else {
          peg$throw();
        }
      }
      module.exports = {
        StartRules: ["ItemPathExpression", "StringValue"],
        SyntaxError: peg$SyntaxError,
        parse: peg$parse
      };
    }
  });

  // src/item-path.ts
  function collectPathExpressionHighlightTerms(pathExpressionAST, terms) {
    const { union, intersect, except } = pathExpressionAST;
    if (union || intersect) {
      for (const each of union || intersect) {
        collectPathExpressionHighlightTerms(each, terms);
      }
    } else if (except) {
      collectPathExpressionHighlightTerms(except[0], terms);
    } else {
      const { steps } = pathExpressionAST;
      collectPredicateHighlightTerms(steps[steps.length - 1].predicate, terms);
    }
  }
  function collectPredicateHighlightTerms(predicate, terms) {
    if (predicate === "*" || predicate.not) {
      return;
    }
    const andOr = predicate.and || predicate.or;
    if (andOr) {
      collectPredicateHighlightTerms(andOr[0], terms);
      collectPredicateHighlightTerms(andOr[1], terms);
      return;
    }
    const { leftValue, relation, modifier, rightValue } = predicate;
    if (!Array.isArray(leftValue) || leftValue[0] !== "getAttribute") {
      return;
    }
    const name = leftValue[1];
    if (name === "text") {
      if (typeof rightValue !== "string" || !rightValue || modifier.list || !["i", "s"].includes(modifier.element)) {
        return;
      }
      let pattern;
      switch (relation) {
        case "contains":
          pattern = escapeRegExp(rightValue);
          break;
        case "beginswith":
          pattern = "^" + escapeRegExp(rightValue);
          break;
        case "endswith":
          pattern = escapeRegExp(rightValue) + "$";
          break;
        case "matches":
          pattern = rightValue;
          break;
        default:
          return;
      }
      try {
        terms.text.push(new RegExp(pattern, modifier.element === "s" ? "g" : "gi"));
      } catch {
      }
    } else if (name !== "id" && name !== "type") {
      terms.tags.add(name.startsWith("data-") ? name : "data-" + name);
    }
  }
  var ItemPathParser, ItemPath;
  var init_item_path = __esm({
    "src/item-path.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_item();
      ItemPathParser = __toESM(require_item_path_parser());
      init_util();
      ItemPath = class _ItemPath {
        constructor(pathExpressionString, options) {
          this.now = null;
          this.pathExpressionString = pathExpressionString;
          this.options = options != null ? options : {};
          this.itemToRowMap = /* @__PURE__ */ new Map();
          const parsed = _ItemPath.parse(this.pathExpressionString, void 0, this.options.types);
          this.pathExpressionAST = parsed.parsedPath;
          this.pathExpressionKeywords = parsed.keywords;
          this.pathExpressionError = parsed.error;
        }
        static parse(path, startRule, types) {
          let parsedPath;
          if (startRule == null) {
            startRule = "ItemPathExpression";
          }
          if (types == null) {
            types = {};
          }
          let exception = null;
          let keywords = [];
          try {
            parsedPath = ItemPathParser.parse(
              path,
              {
                startRule,
                types
              }
            );
          } catch (e) {
            exception = e;
          }
          if (parsedPath) {
            ({
              keywords
            } = parsedPath);
          }
          return {
            parsedPath,
            keywords,
            error: exception
          };
        }
        static evaluate(itemPath, contextItem, options) {
          if (options == null) {
            options = {};
          }
          if (typeof itemPath === "string") {
            itemPath = new _ItemPath(itemPath, options);
          }
          itemPath.options = options;
          const results = itemPath.evaluate(contextItem);
          itemPath.options = options;
          return results;
        }
        /*
        Section: Highlighting
        */
        // Returns terms from each path's last step predicate, skipping `not`
        // subtrees and the right side of `except`. Null when there are none.
        getHighlightTerms() {
          const terms = { text: [], tags: /* @__PURE__ */ new Set() };
          if (this.pathExpressionAST) {
            collectPathExpressionHighlightTerms(this.pathExpressionAST, terms);
          }
          return terms.text.length > 0 || terms.tags.size > 0 ? terms : null;
        }
        /*
        Section: Evaluation
        */
        evaluate(item) {
          let result;
          this.now = /* @__PURE__ */ new Date();
          this.itemToRowMap.clear();
          if (this.pathExpressionAST) {
            result = this.evaluatePathExpression(this.pathExpressionAST, item);
          } else {
            result = [];
          }
          this.itemToRowMap.clear();
          return result;
        }
        evaluatePathExpression(pathExpressionAST, item) {
          let results;
          const { union, intersect, except } = pathExpressionAST;
          if (union) {
            results = this.evaluateUnion(union, item);
          } else if (intersect) {
            results = this.evaluateIntersect(intersect, item);
          } else if (except) {
            results = this.evaluateExcept(except, item);
          } else {
            results = this.evaluatePath(pathExpressionAST, item);
          }
          this.sliceResultsFrom(pathExpressionAST.slice, results, 0);
          return results;
        }
        rowForItem(item) {
          if (this.itemToRowMap.size === 0) {
            const {
              root
            } = item.outline;
            this.itemToRowMap.set(root.id, -1);
            let each = root.firstChild;
            let row = 0;
            while (each) {
              this.itemToRowMap.set(each.id, row);
              each = each.nextItem;
              row++;
            }
          }
          return this.itemToRowMap.get(item.id);
        }
        unionOutlineOrderedResults(results1, results2, _outline) {
          const results = [];
          let i = 0;
          let j = 0;
          for (; ; ) {
            const r1 = results1[i];
            const r2 = results2[j];
            if (!r1) {
              if (r2) {
                for (const each of results2.slice(j)) {
                  results.push(each);
                }
              }
              return results;
            } else if (!r2) {
              if (r1) {
                for (const each of results1.slice(i)) {
                  results.push(each);
                }
              }
              return results;
            } else if (r1 === r2) {
              results.push(r2);
              i++;
              j++;
            } else {
              if (this.rowForItem(r1) < this.rowForItem(r2)) {
                results.push(r1);
                i++;
              } else {
                results.push(r2);
                j++;
              }
            }
          }
        }
        evaluateUnion(pathsAST, item) {
          const results1 = this.evaluatePathExpression(pathsAST[0], item);
          const results2 = this.evaluatePathExpression(pathsAST[1], item);
          return this.unionOutlineOrderedResults(results1, results2, item.outline);
        }
        evaluateIntersect(pathsAST, item) {
          const results1 = this.evaluatePathExpression(pathsAST[0], item);
          const results2 = this.evaluatePathExpression(pathsAST[1], item);
          const results = [];
          let i = 0;
          let j = 0;
          for (; ; ) {
            const r1 = results1[i];
            const r2 = results2[j];
            if (!r1) {
              return results;
            } else if (!r2) {
              return results;
            } else if (r1 === r2) {
              results.push(r2);
              i++;
              j++;
            } else {
              if (this.rowForItem(r1) < this.rowForItem(r2)) {
                i++;
              } else {
                j++;
              }
            }
          }
        }
        evaluateExcept(pathsAST, item) {
          const results1 = this.evaluatePathExpression(pathsAST[0], item);
          const results2 = this.evaluatePathExpression(pathsAST[1], item);
          const results = [];
          let i = 0;
          let j = 0;
          for (; ; ) {
            const r1 = results1[i];
            let r2 = results2[j];
            if (r1 && r2) {
              const r1Row = this.rowForItem(r1);
              while (r2 && r1Row > this.rowForItem(r2)) {
                j++;
                r2 = results2[j];
              }
            }
            if (!r1) {
              return results;
            } else if (!r2) {
              for (const each of results1.slice(i)) {
                results.push(each);
              }
              return results;
            } else if (r1 === r2) {
              i++;
              j++;
            } else {
              results.push(r1);
              i++;
            }
          }
        }
        evaluatePath(pathAST, item) {
          let results = [];
          const { outline } = item;
          if (pathAST.absolute) {
            item = this.options.root || item.localRoot;
          }
          let contexts = [item];
          for (const step of pathAST.steps) {
            results = [];
            for (const context of contexts) {
              if (results.length) {
                const contextResults = [];
                this.evaluateStep(step, context, contextResults);
                results = this.unionOutlineOrderedResults(results, contextResults, outline);
              } else {
                this.evaluateStep(step, context, results);
              }
            }
            contexts = results;
          }
          return results;
        }
        evaluateStep(step, item, results) {
          const { predicate, type } = step;
          const from = results.length;
          let each;
          let end;
          switch (step.axis) {
            case "ancestor-or-self":
              each = item;
              while (each) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.splice(from, 0, each);
                }
                each = each.parent;
              }
              break;
            case "ancestor":
              each = item.parent;
              while (each) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.splice(from, 0, each);
                }
                each = each.parent;
              }
              break;
            case "child":
              each = item.firstChild;
              while (each) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.push(each);
                }
                each = each.nextSibling;
              }
              break;
            case "descendant-or-self":
              end = item.nextBranch;
              each = item;
              while (each && each !== end) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.push(each);
                }
                each = each.nextItem;
              }
              break;
            case "descendant":
              end = item.nextBranch;
              each = item.firstChild;
              while (each && each !== end) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.push(each);
                }
                each = each.nextItem;
              }
              break;
            case "following-sibling":
              each = item.nextSibling;
              while (each) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.push(each);
                }
                each = each.nextSibling;
              }
              break;
            case "following":
              each = item.nextItem;
              while (each) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.push(each);
                }
                each = each.nextItem;
              }
              break;
            case "parent":
              each = item.parent;
              if (each && this.evaluatePredicate(type, predicate, each)) {
                results.push(each);
              }
              break;
            case "preceding-sibling":
              each = item.previousSibling;
              while (each) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.splice(from, 0, each);
                }
                each = each.previousSibling;
              }
              break;
            case "preceding":
              each = item.previousItem;
              while (each) {
                if (this.evaluatePredicate(type, predicate, each)) {
                  results.splice(from, 0, each);
                }
                each = each.previousItem;
              }
              break;
            case "self":
              if (this.evaluatePredicate(type, predicate, item)) {
                results.push(item);
              }
              break;
          }
          this.sliceResultsFrom(step.slice, results, from);
        }
        evaluatePredicate(type, predicate, item) {
          let andP, notP, orP;
          if (type !== "*" && type !== item.getAttribute("data-type")) {
            return false;
          } else if (predicate === "*") {
            return true;
          } else if (andP = predicate.and) {
            return this.evaluatePredicate("*", andP[0], item) && this.evaluatePredicate("*", andP[1], item);
          } else if (orP = predicate.or) {
            return this.evaluatePredicate("*", orP[0], item) || this.evaluatePredicate("*", orP[1], item);
          } else if (notP = predicate.not) {
            return !this.evaluatePredicate("*", notP, item);
          } else {
            return this.evaluateComparisonPredicate(predicate, item);
          }
        }
        evaluateComparisonPredicate(predicate, item) {
          const leftValue = this.evaluateValue(predicate, "leftValue", item);
          if (predicate.rightValue == null) {
            return leftValue != null;
          } else {
            const {
              relation
            } = predicate;
            const rightValue = this.evaluateValue(predicate, "rightValue", item);
            return !!this.evaluateRelation(leftValue, relation, rightValue, predicate);
          }
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        evaluateValue(predicate, name, item) {
          let cacheName;
          const value = predicate[name];
          if (value == null) {
            return;
          }
          if (name === "leftValue") {
            cacheName = "leftValueCache";
          } else {
            cacheName = "rightValueCache";
          }
          let evaluatedValue = predicate[cacheName];
          if (!evaluatedValue) {
            if (Array.isArray(value)) {
              evaluatedValue = this.evaluateFunction(value, item);
              cacheName = null;
            } else {
              evaluatedValue = value;
            }
            if (evaluatedValue) {
              evaluatedValue = this.convertValueForModifier(evaluatedValue, predicate.modifier);
            }
            if (cacheName) {
              predicate[cacheName] = evaluatedValue;
            }
          }
          return evaluatedValue;
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        evaluateFunction(valueFunction, item) {
          const functionName = valueFunction[0];
          switch (functionName) {
            case "getAttribute":
              return this.evaluteGetAttributeFunction(valueFunction, item);
            case "count":
              return this.evaluateCountFunction(valueFunction[1], item);
          }
        }
        evaluteGetAttributeFunction(attributePath, item) {
          let value;
          let attributeName = attributePath[1];
          attributeName = (this.options.attributeShortcuts != null ? this.options.attributeShortcuts[attributeName] : void 0) || attributeName;
          switch (attributeName) {
            case "id":
              return item.id;
            case "text":
              return item.bodyString;
            default:
              if (value = item.getAttribute(attributeName)) {
                return value;
              } else {
                return item.getAttribute("data-" + attributeName);
              }
          }
        }
        evaluateCountFunction(pathExpressionAST, item) {
          return "" + this.evaluatePathExpression(pathExpressionAST, item).length;
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        convertValueForModifier(value, modifier) {
          if (modifier.element === "i") {
            if (modifier.list) {
              return Item.attributeValueStringToObject(value, String, true).map((each) => each.toLowerCase());
            } else {
              return value.toLowerCase();
            }
          } else if (modifier.element === "n") {
            return Item.attributeValueStringToObject(value, Number, modifier.list);
          } else if (modifier.element === "d") {
            if (modifier.list) {
              return Item.attributeValueStringToObject(value, Date, true).map((each) => each.getTime?.());
            } else {
              return Item.attributeValueStringToObject(value, Date).getTime?.();
            }
          } else if (modifier.element === "b") {
            return Item.attributeValueStringToObject(value, Boolean, modifier.list);
          } else if (modifier.element === "s") {
            return Item.attributeValueStringToObject(value, String, modifier.list);
          } else {
            throw new Error("Unexpected Modifier: " + modifier);
          }
        }
        // Left/right are attribute values already coerced by modifier ([s]/[n]/[d]/[b])
        // conversion — strings, numbers, booleans, or lists of those.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        evaluateRelation(left, relation, right, predicate) {
          let eachLeft, pass;
          switch (relation) {
            case "=":
              if (Array.isArray(left)) {
                return shallowArrayEqual(left, right);
              } else {
                return left === right;
              }
            case "!=":
              if (Array.isArray(left)) {
                return !shallowArrayEqual(left, right);
              } else {
                return left !== right;
              }
            case "<":
              if (Array.isArray(left)) {
                if (left.length === 0 || right.length === 0) {
                  return false;
                }
                for (const eachRight of right) {
                  pass = false;
                  for (eachLeft of left) {
                    if (eachLeft < eachRight) {
                      pass = true;
                      break;
                    }
                  }
                  if (!pass) {
                    return false;
                  }
                }
                return true;
              } else if (left != null) {
                return left < right;
              } else {
                return false;
              }
            case ">":
              if (Array.isArray(left)) {
                if (left.length === 0 || right.length === 0) {
                  return false;
                }
                for (const eachRight of right) {
                  pass = false;
                  for (eachLeft of left) {
                    if (eachLeft > eachRight) {
                      pass = true;
                      break;
                    }
                  }
                  if (!pass) {
                    return false;
                  }
                }
                return true;
              } else if (left != null) {
                return left > right;
              } else {
                return false;
              }
            case "<=":
              if (Array.isArray(left)) {
                if (left.length === 0 || right.length === 0) {
                  return false;
                }
                for (const eachRight of right) {
                  pass = false;
                  for (eachLeft of left) {
                    if (eachLeft <= eachRight) {
                      pass = true;
                      break;
                    }
                  }
                  if (!pass) {
                    return false;
                  }
                }
                return true;
              } else if (left != null) {
                return left <= right;
              } else {
                return false;
              }
            case ">=":
              if (Array.isArray(left)) {
                if (left.length === 0 || right.length === 0) {
                  return false;
                }
                for (const eachRight of right) {
                  pass = false;
                  for (eachLeft of left) {
                    if (eachLeft >= eachRight) {
                      pass = true;
                      break;
                    }
                  }
                  if (!pass) {
                    return false;
                  }
                }
                return true;
              } else if (left != null) {
                return left >= right;
              } else {
                return false;
              }
            case "beginswith":
              if (Array.isArray(left)) {
                if (left.length === 0 || right.length === 0) {
                  return false;
                }
                for (let index = 0; index < right.length; index++) {
                  if (left[index] !== right[index]) {
                    return false;
                  }
                }
                return true;
              } else if (left != null ? left.startsWith : void 0) {
                return left.startsWith(right);
              } else {
                return false;
              }
            case "contains":
              if (Array.isArray(left)) {
                if (left.length === 0 || right.length === 0) {
                  return false;
                }
                for (const each of right) {
                  if (left.indexOf(each) === -1) {
                    return false;
                  }
                }
                return true;
              } else if (left != null ? left.indexOf : void 0) {
                return left.indexOf(right) !== -1;
              } else {
                return false;
              }
            case "endswith":
              if (Array.isArray(left)) {
                if (left.length === 0 || right.length === 0) {
                  return false;
                }
                let leftEnd = left.length - 1;
                let rightEnd = right.length - 1;
                while (rightEnd >= 0) {
                  if (left[leftEnd] !== right[rightEnd]) {
                    return false;
                  }
                  rightEnd -= 1;
                  leftEnd -= 1;
                }
                return true;
              } else if (left != null ? left.endsWith : void 0) {
                return left.endsWith(right);
              } else {
                return false;
              }
            case "matches": {
              let joinedValueRegexCache = predicate.joinedValueRegexCache;
              if (joinedValueRegexCache === void 0) {
                try {
                  joinedValueRegexCache = [];
                  if (Array.isArray(right)) {
                    for (const each of right) {
                      joinedValueRegexCache.push(new RegExp(each.toString()));
                    }
                  } else {
                    joinedValueRegexCache.push(new RegExp(right.toString()));
                  }
                } catch {
                  joinedValueRegexCache = null;
                }
                predicate.joinedValueRegexCache = joinedValueRegexCache;
              }
              if (joinedValueRegexCache != null && joinedValueRegexCache.length > 0) {
                if (Array.isArray(left)) {
                  if (left.length === 0 || joinedValueRegexCache.length === 0) {
                    return false;
                  }
                  for (const eachRightRegex of joinedValueRegexCache) {
                    pass = false;
                    for (eachLeft of left) {
                      if (eachLeft.toString().match(eachRightRegex)) {
                        pass = true;
                        break;
                      }
                    }
                    if (!pass) {
                      return false;
                    }
                  }
                  return true;
                } else if (left != null) {
                  return left.toString().match(joinedValueRegexCache[0]) != null;
                } else {
                  return false;
                }
              } else {
                return false;
              }
            }
          }
          return false;
        }
        sliceResultsFrom(slice, results, from) {
          if (slice) {
            const length = results.length - from;
            let { start, end } = slice;
            if (length === 0) {
              return;
            }
            if (end != null && end > length) {
              end = length;
            }
            if (start !== 0 || end !== length) {
              let sliced;
              if (start < 0) {
                start += length;
                if (start < 0) {
                  start = 0;
                }
              }
              if (start > length - 1) {
                start = length - 1;
              }
              if (end === null) {
                sliced = results[from + start];
              } else {
                if (end < 0) {
                  end += length;
                }
                if (end < start) {
                  end = start;
                }
                sliced = results.slice(from).slice(start, end);
              }
              results.splice(from, results.length - from, ...Array.isArray(sliced) ? sliced : [sliced]);
            }
          }
        }
        /*
        Section: Path to Item
        */
        static lastSegmentToItem(item) {
          let candidateSegment = null;
          const targetBodyString = item.bodyString.replace(/^\s+|\s+$/g, "");
          let nextCandidateSegmentLength = Math.min(4, targetBodyString.length);
          while (nextCandidateSegmentLength <= targetBodyString.length) {
            candidateSegment = targetBodyString.substr(0, nextCandidateSegmentLength).replace(/^\s+|\s+$/g, "");
            const candidateSegmentLower = candidateSegment.toLowerCase();
            let each = item.parent.firstChild;
            while (each) {
              if (each !== item && each.bodyString.toLowerCase().indexOf(candidateSegmentLower) !== -1) {
                nextCandidateSegmentLength++;
                candidateSegment = null;
                break;
              }
              each = each.nextSibling;
            }
            if (candidateSegment) {
              break;
            }
          }
          if (candidateSegment) {
            candidateSegment = candidateSegment.replace(/"/g, '\\"');
            try {
              ItemPathParser.parse(candidateSegment, { startRule: "StringValue" });
            } catch {
              candidateSegment = `"${candidateSegment}"`;
            }
            return candidateSegment;
          } else {
            return `@id = ${item.id}`;
          }
        }
        static pathToItem(item, hoistedItem) {
          if (hoistedItem == null) {
            hoistedItem = item.localRoot;
          }
          const segments = [];
          while (item !== hoistedItem) {
            segments.push(this.lastSegmentToItem(item));
            item = item.parent;
          }
          return "/" + segments.reverse().join("/");
        }
        /*
        Section: AST To String
        */
        predicateToString(predicate, group) {
          if (predicate === "*") {
            return "*";
          } else {
            let andAST, notAST, orAST;
            const openGroup = group ? "(" : "";
            const closeGroup = group ? ")" : "";
            if (andAST = predicate.and) {
              return openGroup + this.predicateToString(andAST[0], true) + " and " + this.predicateToString(andAST[1], true) + closeGroup;
            } else if (orAST = predicate.or) {
              return openGroup + this.predicateToString(orAST[0], true) + " or " + this.predicateToString(orAST[1], true) + closeGroup;
            } else if (notAST = predicate.not) {
              return "not " + this.predicateToString(notAST, true);
            } else {
              let modifier, relation, rightValue;
              const result = [];
              let {
                leftValue
              } = predicate;
              if (leftValue && !(leftValue[0] === "getAttribute" && leftValue[1] === "text")) {
                leftValue = this.valueToString(predicate.leftValue);
                if (leftValue) {
                  result.push(leftValue);
                }
              }
              if (relation = predicate.relation) {
                if (relation !== "contains") {
                  result.push(relation);
                }
              }
              if (modifier = predicate.modifier) {
                let modifierText = "";
                if (modifier.element !== "i") {
                  modifierText += modifier.element;
                }
                if (modifier.list !== false) {
                  modifierText += "l";
                }
                if (modifierText.length > 0) {
                  result.push("[" + modifierText + "]");
                }
              }
              if (rightValue = this.valueToString(predicate.rightValue)) {
                result.push(rightValue);
              }
              return result.join(" ");
            }
          }
        }
        valueToString(value) {
          if (!value) {
            return;
          }
          if (Array.isArray(value)) {
            const functionName = value[0];
            if (functionName === "getAttribute") {
              return "@" + value.slice(1).join(":");
            } else if (functionName === "count") {
              return "count(" + this.pathExpressionToString(value[1]) + ")";
            }
          } else {
            try {
              ItemPathParser.parse(
                value,
                { startRule: "StringValue" }
              );
            } catch {
              value = '"' + value + '"';
            }
            return value;
          }
        }
        stepToString(step, first) {
          const predicate = this.predicateToString(step.predicate);
          switch (step.axis) {
            case "child":
              return predicate;
            case "descendant":
              if (first) {
                return predicate;
              } else {
                return "/" + predicate;
              }
            case "descendant-or-self":
              return "//" + predicate;
            case "parent":
              return ".." + predicate;
            default:
              return step.axis + "::" + predicate;
          }
        }
        pathToString(pathAST) {
          const stepStrings = [];
          let firstStep = null;
          for (const step of pathAST.steps) {
            if (!firstStep) {
              firstStep = step;
              stepStrings.push(this.stepToString(step, true));
            } else {
              stepStrings.push(this.stepToString(step));
            }
          }
          if (pathAST.absolute && !(firstStep.axis === "descendant")) {
            return "/" + stepStrings.join("/");
          } else {
            return stepStrings.join("/");
          }
        }
        pathExpressionToString(itemPath, group) {
          let except, intersect, union;
          const openGroup = group ? "(" : "";
          const closeGroup = group ? ")" : "";
          if (union = itemPath.union) {
            return openGroup + this.pathExpressionToString(union[0], true) + " union " + this.pathExpressionToString(union[1], true) + closeGroup;
          } else if (intersect = itemPath.intersect) {
            return openGroup + this.pathExpressionToString(intersect[0], true) + " intersect " + this.pathExpressionToString(intersect[1], true) + closeGroup;
          } else if (except = itemPath.except) {
            return openGroup + this.pathExpressionToString(except[0], true) + " except " + this.pathExpressionToString(except[1], true) + closeGroup;
          } else {
            return this.pathToString(itemPath);
          }
        }
        toString() {
          return this.pathExpressionToString(this.pathExpressionAST);
        }
      };
    }
  });

  // src/shortid/random.js
  var require_random = __commonJS({
    "src/shortid/random.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      var seed = 1;
      module.exports = function random() {
        seed = (seed * 9301 + 49297) % 233280;
        return seed / 233280;
      };
      module.exports.seed = function(_seed_) {
        seed = _seed_;
      };
    }
  });

  // src/shortid/alphabet.js
  var require_alphabet = __commonJS({
    "src/shortid/alphabet.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      var random = require_random();
      var ORIGINAL = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_-";
      var alphabet;
      var previousSeed;
      var shuffled;
      function reset() {
        shuffled = false;
      }
      function setCharacters(_alphabet_) {
        if (!_alphabet_) {
          if (alphabet !== ORIGINAL) {
            alphabet = ORIGINAL;
            reset();
          }
          return;
        }
        if (_alphabet_ === alphabet) {
          return;
        }
        if (_alphabet_.length !== ORIGINAL.length) {
          throw new Error("Custom alphabet for shortId must be " + ORIGINAL.length + " unique characters. You submitted " + _alphabet_.length + " characters: " + _alphabet_);
        }
        var unique = _alphabet_.split("").filter(function(item, ind, arr) {
          return ind !== arr.lastIndexOf(item);
        });
        if (unique.length) {
          throw new Error("Custom alphabet for shortId must be " + ORIGINAL.length + " unique characters. These characters were not unique: " + unique.join(", "));
        }
        alphabet = _alphabet_;
        reset();
      }
      function setSeed(seed) {
        random.seed(seed);
        if (previousSeed !== seed) {
          reset();
          previousSeed = seed;
        }
      }
      function shuffle() {
        if (!alphabet) {
          setCharacters(ORIGINAL);
        }
        var sourceArray = alphabet.split("");
        var targetArray = [];
        var r = random();
        var characterIndex;
        while (sourceArray.length > 0) {
          r = random();
          characterIndex = Math.floor(r * sourceArray.length);
          targetArray.push(sourceArray.splice(characterIndex, 1)[0]);
        }
        return targetArray.join("");
      }
      function getShuffled() {
        if (shuffled) {
          return shuffled;
        }
        shuffled = shuffle();
        return shuffled;
      }
      function lookup(index) {
        var alphabetShuffled = getShuffled();
        return alphabetShuffled[index];
      }
      module.exports = {
        characters: setCharacters,
        seed: setSeed,
        lookup,
        shuffled: getShuffled
      };
    }
  });

  // src/shortid/encode.js
  var require_encode = __commonJS({
    "src/shortid/encode.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      function encode(lookup, number) {
        var loopCounter = 0;
        var done;
        var str = "";
        while (!done) {
          str = str + lookup(number >> 4 * loopCounter & 15 | Math.floor(Math.random() * 256) & 48);
          done = number < Math.pow(16, loopCounter + 1);
          loopCounter++;
        }
        return str;
      }
      module.exports = encode;
    }
  });

  // src/shortid/shortid.js
  var require_shortid = __commonJS({
    "src/shortid/shortid.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      var alphabet = require_alphabet();
      var encode = require_encode();
      var REDUCE_TIME = 1415358116771;
      var version = 4;
      var clusterWorkerId = parseInt(process.env.NODE_UNIQUE_ID || 0, 10);
      var counter;
      var previousSeconds;
      function generate() {
        var seconds = Math.floor((Date.now() - REDUCE_TIME) * 1e-3);
        if (seconds === previousSeconds) {
          counter++;
        } else {
          counter = 0;
          previousSeconds = seconds;
        }
        var str = encode(alphabet.lookup, version), code = str.charCodeAt(0);
        while (!(code >= 65 && code <= 90) && !(code >= 97 && code <= 122)) {
          str = encode(alphabet.lookup, version);
          code = str.charCodeAt(0);
        }
        str = str + encode(alphabet.lookup, clusterWorkerId);
        if (counter > 0) {
          str = str + encode(alphabet.lookup, counter);
        }
        str = str + encode(alphabet.lookup, seconds);
        return str;
      }
      function seed(seedValue) {
        alphabet.seed(seedValue);
        return module.exports;
      }
      function worker(workerId) {
        clusterWorkerId = workerId;
        return module.exports;
      }
      function characters(newCharacters) {
        if (newCharacters !== void 0) {
          alphabet.characters(newCharacters);
        }
        return alphabet.shuffled();
      }
      function decode(id) {
        var alphabet2 = characters();
        return {
          version: alphabet2.indexOf(id.substr(0, 1)) & 15,
          worker: alphabet2.indexOf(id.substr(1, 1)) & 15
        };
      }
      module.exports = generate;
      module.exports.generate = generate;
      module.exports.seed = seed;
      module.exports.worker = worker;
      module.exports.characters = characters;
      module.exports.decode = decode;
    }
  });

  // src/shortid/index.js
  var require_shortid2 = __commonJS({
    "src/shortid/index.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      module.exports = require_shortid();
    }
  });

  // src/outline.ts
  var import_event_kit3, import_shortid, _Outline, Outline;
  var init_outline = __esm({
    "src/outline.ts"() {
      "use strict";
      init_esbuild_process_shim();
      import_event_kit3 = __toESM(require_event_kit());
      init_item_serializer();
      init_undo_manager();
      init_item_path();
      init_mutation();
      import_shortid = __toESM(require_shortid2());
      init_util();
      init_birch();
      init_item();
      _Outline = class _Outline {
        /*
        Section: Construction
        */
        // Public: Create a new outline.
        //
        // - `type` (optional) {String} outline type. Default to {ItemSerializer.TEXTType}.
        // - `serialization` (optional) {String} Serialized outline content of `type` to load.
        constructor(type, serialization) {
          this.retainCount = 0;
          this.changes = null;
          this.changeCount = 0;
          this.changingCount = 0;
          this.changesCallbacks = null;
          this.coalescingMutation = null;
          this.stoppedChangingDelay = 300;
          this.stoppedChangingTimeout = null;
          this.id = (0, import_shortid.default)();
          this.metadata = /* @__PURE__ */ new Map();
          this.idsToItems = /* @__PURE__ */ new Map();
          this.branchContentIDsToItems = null;
          this.type = type != null ? type : ItemSerializer.TEXTType;
          this.root = this.createItem("", Birch.RootID);
          this.root.isInOutline = true;
          this.changeDelegateProcessing = 0;
          this.changeDelegate = ItemSerializer.getSerializationsForType(this.type)[0]?.changeDelegate;
          const undoManager = new UndoManager();
          this.undoManager = undoManager;
          this.emitter = new import_event_kit3.Emitter();
          this.undoSubscriptions = new import_event_kit3.CompositeDisposable();
          this.undoSubscriptions.add(
            undoManager.onDidCloseUndoGroup((group) => {
              if (!undoManager.isUndoing && !undoManager.isRedoing && group.length > 0) {
                this.updateChangeCount(_Outline.ChangeDone);
              }
            })
          );
          this.undoSubscriptions.add(
            undoManager.onWillUndo(() => {
              this.breakUndoCoalescing();
            })
          );
          this.undoSubscriptions.add(
            undoManager.onDidUndo(() => {
              this.updateChangeCount(_Outline.ChangeUndone);
              this.breakUndoCoalescing();
            })
          );
          this.undoSubscriptions.add(
            undoManager.onWillRedo(() => {
              this.breakUndoCoalescing();
            })
          );
          this.undoSubscriptions.add(
            undoManager.onDidRedo(() => {
              this.updateChangeCount(_Outline.ChangeRedone);
              this.breakUndoCoalescing();
            })
          );
          this.getTagAttributeNamesToValues();
          if (serialization) {
            this.reloadSerialization(serialization);
          }
        }
        get serializedMetadata() {
          const metadata = {};
          this.metadata.forEach((value, key) => {
            metadata[key] = value;
          });
          return JSON.stringify(metadata);
        }
        set serializedMetadata(jsonMetadata) {
          const metadata = JSON.parse(jsonMetadata);
          if (metadata) {
            this.metadata = /* @__PURE__ */ new Map();
            for (const each of Object.keys(metadata)) {
              this.setMetadata(each, metadata[each]);
            }
          }
        }
        get isEmpty() {
          const {
            firstChild: firstChild2
          } = this.root;
          return !firstChild2 || !firstChild2.nextItem && firstChild2.bodyString.length === 0;
        }
        // Public: Read-only {Array} {Item}s in the outline (except the root).
        get items() {
          return this.root.descendants;
        }
        // Public: Read-only {Boolean} true if outline is changing.
        get isChanging() {
          return this.changingCount > 0;
        }
        // Public: Returns a TaskPaper {Outline}.
        //
        // The outline is configured to handle TaskPaper content at runtime. For
        // example when you set attributes through the {Item} API they are encoded in
        // the item body text as @tags. And when you modify the body text @tags are
        // parsed out and stored as attributes.
        //
        // - `content` {String} (optional) outline content in TaskPaper format.
        static createTaskPaperOutline(content) {
          return new _Outline(ItemSerializer.TaskPaperType, content);
        }
        destroy() {
          if (!this.destroyed) {
            if (this.undoSubscriptions != null) {
              this.undoSubscriptions.dispose();
            }
            if (this.undoManager != null) {
              this.undoManager.removeAllActions();
            }
            this.undoManager.disableUndoRegistration();
            this.destroyed = true;
            this.emitter.emit("did-destroy");
          }
        }
        /*
        Section: Finding Outlines
        */
        // Public: Retrieves all open {Outline}s.
        //
        // Returns an {Array} of {Outline}s.
        static getOutlines() {
          return this.outlines.slice();
        }
        // Public: Returns existing {Outline} with the given outline id.
        //
        // - `id` {String} outline id.
        static getOutlineForID(id) {
          for (const each of this.outlines) {
            if (each.id === id) {
              return each;
            }
          }
        }
        static addOutline(outline) {
          return this.addOutlineAtIndex(outline, this.outlines.length);
        }
        static addOutlineAtIndex(outline, index) {
          assert(!this.getOutlineForID(outline.id));
          this.outlines.splice(index, 0, outline);
          outline.onDidDestroy(() => {
            this.removeOutline(outline);
          });
          return outline;
        }
        static removeOutline(outline) {
          const index = this.outlines.indexOf(outline);
          if (index !== -1) {
            this.removeOutlineAtIndex(index);
          }
        }
        static removeOutlineAtIndex(index) {
          const [outline] = this.outlines.splice(index, 1);
          if (outline != null) {
            outline.destroy();
          }
        }
        /*
        Section: Lifecycle
        */
        isRetained() {
          return this.retainCount > 0;
        }
        retain() {
          assert(!this.destroyed, "Cant retain destroyed outline");
          if (this.retainCount === 0) {
            _Outline.addOutline(this);
          }
          this.retainCount++;
          return this;
        }
        release() {
          this.retainCount--;
          if (!this.isRetained()) {
            this.destroy();
          }
          return this;
        }
        /*
        Section: Metadata
        */
        getMetadata(key) {
          return this.metadata.get(key);
        }
        setMetadata(key, value) {
          if (value) {
            try {
              JSON.stringify(value);
              this.metadata.set(key, value);
            } catch (e) {
              console.log(`value: ${value} not JSON serializable ${e}`);
            }
          } else {
            this.metadata.delete(key);
          }
          this.updateChangeCount(_Outline.ChangeDone);
        }
        /*
        Section: Events
        */
        // Public: Invoke the given callback when the outline begins a series of
        // changes.
        //
        // * `callback` {Function} to be called when the outline begins updating.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onDidBeginChanges(callback) {
          return this.emitter.on("did-begin-changes", callback);
        }
        // Public: Invoke the given callback _before_ the outline changes.
        //
        // * `callback` {Function} to be called when the outline will change.
        //   * `mutation` {Mutation} describing the change.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onWillChange(callback) {
          return this.emitter.on("will-change", callback);
        }
        // Public: Invoke the given callback when the outline changes.
        //
        // See {Outline} Examples for an example of subscribing to this event.
        //
        // - `callback` {Function} to be called when the outline changes.
        //   - `mutation` {Mutation} describing the changes.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onDidChange(callback) {
          return this.emitter.on("did-change", callback);
        }
        // Public: Invoke the given callback when the outline ends a series of
        // changes.
        //
        // * `callback` {Function} to be called when the outline ends updating.
        //   - `changes` {Array} of {Mutation}s.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onDidEndChanges(callback) {
          return this.emitter.on("did-end-changes", callback);
        }
        // Public: Invoke the given callback when the outline's change count is
        // updated.
        //
        // - `callback` {Function} to be called when change count is updated.
        //   - `changeType` The type of change made to the document.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onDidUpdateChangeCount(callback) {
          return this.emitter.on("did-update-change-count", callback);
        }
        onWillReload(callback) {
          return this.emitter.on("will-reload", callback);
        }
        onDidReload(callback) {
          return this.emitter.on("did-reload", callback);
        }
        // Public: Invoke the given callback when the outline is destroyed.
        //
        // - `callback` {Function} to be called when the outline is destroyed.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onDidDestroy(callback) {
          return this.emitter.on("did-destroy", callback);
        }
        getStoppedChangingDelay() {
          return this.stoppedChangingDelay;
        }
        /*
        Section: Reading Items
        */
        // Public: Returns {Item} for given id.
        //
        // - `id` {String} id.
        getItemForID(id) {
          return this.idsToItems.get(id);
        }
        getItemsForIDs(ids) {
          if (!ids) {
            return [];
          }
          const items = [];
          for (const eachID of ids) {
            const each = this.getItemForID(eachID);
            if (each) {
              items.push(each);
            }
          }
          return items;
        }
        getItemForBranchContentID(contentID) {
          if (!this.branchContentIDsToItems) {
            this.branchContentIDsToItems = /* @__PURE__ */ new Map();
            for (const each of this.root.descendants) {
              this.branchContentIDsToItems.set(each.branchContentID, each);
            }
          }
          return this.branchContentIDsToItems.get(contentID);
        }
        getItemForFuzzyContentID(_fuzzyContentID) {
        }
        getAttributeNamesToValues(autoIncludeAttributes, excludeAttributes) {
          if (autoIncludeAttributes == null) {
            autoIncludeAttributes = [];
          }
          if (excludeAttributes == null) {
            excludeAttributes = [];
          }
          const namesToValues = /* @__PURE__ */ new Map();
          for (const each of autoIncludeAttributes) {
            namesToValues.set(each, /* @__PURE__ */ new Set());
          }
          for (const each of this.root.descendants) {
            for (const eachAttributeName of Object.keys(each.attributes)) {
              if (excludeAttributes.indexOf(eachAttributeName) === -1) {
                const valuesSet = namesToValues.get(eachAttributeName) ?? /* @__PURE__ */ new Set();
                for (const eachValue of each.getAttribute(eachAttributeName, void 0, true)) {
                  valuesSet.add(eachValue);
                }
                namesToValues.set(eachAttributeName, valuesSet);
              }
            }
          }
          const entries = Array.from(namesToValues.entries());
          entries.sort((a, b) => a[0].localeCompare(b[0]));
          return entries;
        }
        getTagAttributeNamesToValues(autoIncludeAttributes, excludeAttributes) {
          if (autoIncludeAttributes == null) {
            autoIncludeAttributes = [];
          }
          if (excludeAttributes == null) {
            excludeAttributes = [];
          }
          return this.getAttributeNamesToValues(autoIncludeAttributes, excludeAttributes).filter((each) => each[0].substring(0, 5) === "data-");
        }
        // Public: Evaluate the [item path
        // search](https://www.hogbaysoftware.com/taskpaper/guide/reference/searches/) starting from
        // this outline's {Outline.root} item or from the passed in `contextItem` if
        // present.
        //
        // - `itemPath` {String} itempath expression.
        // - `contextItem` (optional) defaults to {Outline.root}.
        //
        // Returns an {Array} of matching {Item}s.
        evaluateItemPath(itemPath, contextItem, options) {
          if (options == null) {
            options = {};
          }
          if (options.root == null) {
            options.root = this.root;
          }
          if (options.types == null) {
            options.types = ItemSerializer.getSerializationsForType(this.type)[0].itemPathTypes;
          }
          if (contextItem == null) {
            contextItem = this.root;
          }
          return ItemPath.evaluate(itemPath, contextItem, options);
        }
        /*
        Section: Creating Items
        */
        // Public: Create a new item. The new item is owned by this outline, but is
        // not yet inserted into it so it won't be visible until you insert it.
        //
        // - `text` (optional) {String} or {AttributedString}.
        createItem(text, id, remapIDCallback) {
          return new Item(this, text, id, remapIDCallback);
        }
        // Public: The cloned item is owned by this outline, but is not yet inserted
        // into it so it won't be visible until you insert it.
        //
        // - `item` {Item} to clone.
        // - `deep` (optional) defaults to true.
        //
        // Returns Clone of the given {Item}.
        cloneItem(item, deep, remapIDCallback) {
          if (deep == null) {
            deep = true;
          }
          assert(!item.isOutlineRoot, "Can not clone root");
          assert(item.outline === this, "Item must be owned by this outline");
          const clonedItem = this.createItem(item.bodyAttributedString.clone());
          if (item.attributes) {
            clonedItem.attributes = Object.assign({}, item.attributes);
          }
          clonedItem.indent = item.depth;
          let eachChild = deep ? item.firstChild : null;
          if (eachChild) {
            const clonedChildren = [];
            while (eachChild) {
              const clonedChild = this.cloneItem(eachChild, deep);
              clonedChild.indent = eachChild.indent;
              clonedChildren.push(clonedChild);
              eachChild = eachChild.nextSibling;
            }
            clonedItem.insertChildrenBefore(clonedChildren, null, true);
          }
          if (typeof remapIDCallback === "function") {
            remapIDCallback(item.id, clonedItem.id, clonedItem);
          }
          return clonedItem;
        }
        cloneItems(items, deep, remapIDCallback) {
          if (deep == null) {
            deep = true;
          }
          const clones = [];
          for (const each of items) {
            clones.push(this.cloneItem(each, deep, remapIDCallback));
          }
          return clones;
        }
        // Public: Creates a clone of the given {Item} from an external outline that
        // can be inserted into the current outline.
        //
        // - `item` {Item} to import.
        // - `deep` (optional) defaults to true.
        //
        // Returns {Item} clone.
        importItem(item, deep, remapIDCallback) {
          if (deep == null) {
            deep = true;
          }
          assert(!item.isOutlineRoot, "Can not import root item");
          assert(item.outline !== this, "Item must not be owned by this outline");
          const importedItem = this.createItem(item.bodyAttributedString.clone(), item.id, remapIDCallback);
          if (item.attributes) {
            importedItem.attributes = Object.assign({}, item.attributes);
          }
          let eachChild = deep ? item.firstChild : null;
          if (eachChild) {
            const children = [];
            while (eachChild) {
              children.push(this.importItem(eachChild, deep));
              eachChild = eachChild.nextSibling;
            }
            importedItem.appendChildren(children);
          }
          return importedItem;
        }
        /*
        Section: Insert & Remove Items
        */
        // Public: Insert the items before the given `referenceItem`. If the
        // reference item isn't defined insert at the end of this outline.
        //
        // Unlike {Item::insertChildrenBefore} this method uses {Item::indent} to
        // determine where in the outline structure to insert the items. Depending on
        // the indent value these items may become referenceItem's parent, previous
        // sibling, or unrelated.
        //
        // - `items` {Item} or {Array} of {Item}s to insert.
        // - `referenceItem` Reference {Item} to insert before.
        insertItemsBefore(items, referenceItem) {
          if (!Array.isArray(items)) {
            items = [items];
          }
          if (!items.length) {
            return;
          }
          this.groupUndoAndChanges(() => {
            const roots = Item.buildItemHiearchy(items);
            if (referenceItem) {
              assert(referenceItem.isInOutline, "reference item must be in outline if defined");
              assert(referenceItem.outline === this, "reference item outline must be this outline if defined");
            }
            for (const each2 of roots) {
              if (each2.indent < 1) {
                each2.indent = 1;
              }
            }
            const rootGroups = [];
            let currentDepth = void 0;
            let current;
            for (const each2 of roots) {
              if (each2.depth === currentDepth) {
                current.push(each2);
              } else {
                current = [each2];
                rootGroups.push(current);
                currentDepth = each2.depth;
              }
            }
            for (const eachGroup of rootGroups) {
              const eachGroupDepth = eachGroup[0].depth;
              let parent = (referenceItem != null ? referenceItem.previousItemOrRoot : void 0) || this.root.lastBranchItem;
              let nextSibling2 = parent.firstChild;
              let parentDepth = parent.depth;
              while (parentDepth >= eachGroupDepth) {
                nextSibling2 = parent.nextSibling;
                parent = parent.parent;
                parentDepth = parent.depth;
              }
              for (const each2 of eachGroup) {
                each2.indent = eachGroupDepth - parent.depth;
              }
              parent.insertChildrenBefore(eachGroup, nextSibling2, true);
            }
            const lastRoot = roots[roots.length - 1];
            const ancestorStack = [];
            let each = lastRoot;
            while (each) {
              ancestorStack.push(each);
              each = each.lastChild;
            }
            const trailingBranches = [];
            while (referenceItem && referenceItem.depth > lastRoot.depth) {
              trailingBranches.push(referenceItem);
              referenceItem = referenceItem.nextBranch;
            }
            Item.buildItemHiearchy(trailingBranches, ancestorStack);
          });
        }
        // Public: Remove the items but leave their child items in the outline and
        // give them new parents.
        //
        // - `items` {Item} or {Item} {Array} to remove.
        removeItems(items) {
          if (!Array.isArray(items)) {
            items = [items];
          }
          if (!(items.length > 0)) {
            return;
          }
          const contiguousItemRanges = [];
          let previousItem = void 0;
          let currentRange;
          for (const each of items) {
            if (previousItem && previousItem === each.previousItem) {
              currentRange.push(each);
            } else {
              currentRange = [each];
              contiguousItemRanges.push(currentRange);
            }
            previousItem = each;
          }
          this.groupUndoAndChanges(() => {
            for (const each of contiguousItemRanges) {
              this._removeContiguousItems(each);
            }
          });
        }
        _removeContiguousItems(items) {
          const coveredItems = [];
          const commonAncestors = Item.getCommonAncestors(items);
          const end = commonAncestors[commonAncestors.length - 1].nextBranch;
          let each = items[0];
          while (each !== end) {
            coveredItems.push(each);
            each = each.nextItem;
          }
          const insertBefore = coveredItems[coveredItems.length - 1].nextBranch;
          const removeItemsSet = /* @__PURE__ */ new Set();
          for (const eachItem of items) {
            removeItemsSet.add(eachItem);
          }
          const reinsertChildren = [];
          for (const eachCovered of coveredItems) {
            if (!removeItemsSet.has(eachCovered)) {
              reinsertChildren.push(eachCovered);
            }
          }
          Item.removeItemsFromParents(items);
          this.insertItemsBefore(reinsertChildren, insertBefore);
        }
        /*
        Section: Changes
        */
        // Public: Determine if the outline is changed.
        //
        // Returns a {Boolean}.
        isChanged() {
          return this.changeCount !== 0;
        }
        // Public: Updates the receiver’s change count according to the given change
        // type.
        updateChangeCount(changeType) {
          switch (changeType) {
            case _Outline.ChangeDone:
              this.changeCount++;
              break;
            case _Outline.ChangeUndone:
              this.changeCount--;
              break;
            case _Outline.ChangeCleared:
              this.changeCount = 0;
              break;
            case _Outline.ChangeRedone:
              this.changeCount++;
              break;
          }
          this.emitter.emit("did-update-change-count", changeType);
        }
        // Public: Group changes to the outline for better performance.
        //
        // - `callback` Callback that contains code to change {Item}s in this {Outline}.
        groupChanges(callback) {
          this.beginChanges();
          callback();
          this.endChanges();
        }
        willChange(mutation) {
          this.emitter.emit("will-change", mutation);
        }
        beginChanges() {
          this.changingCount++;
          if (this.changingCount === 1) {
            this.changes = [];
            this.changesCallbacks = [];
            this.emitter.emit("did-begin-changes");
          }
        }
        itemDidChangeBody(item, oldBody) {
          if (!this.changeDelegate) {
            return;
          }
          this.changeDelegateProcessing++;
          this.changeDelegate.processItemDidChangeBody(item, oldBody);
          this.changeDelegateProcessing--;
        }
        itemDidChangeAttribute(item, name, value, oldValue) {
          if (!this.changeDelegateProcessing && this.changeDelegate) {
            this.changeDelegate.processItemDidChangeAttribute(item, name, value, oldValue);
          }
        }
        recordChange(mutation) {
          if (!this.undoManager.isUndoRegistrationEnabled()) {
            return;
          }
          if (this.undoManager.isUndoing || this.undoManager.isUndoing) {
            this.breakUndoCoalescing();
          }
          if (this.coalescingMutation && this.coalescingMutation.coalesce(mutation)) {
            const metadata = this.undoManager.getUndoGroupMetadata();
            const undoSelection = metadata?.undoSelection;
            if (undoSelection && this.coalescingMutation.type === Mutation.BODY_CHANGED) {
              undoSelection.anchorOffset = this.coalescingMutation.insertedTextLocation;
              undoSelection.startOffset = this.coalescingMutation.insertedTextLocation;
              undoSelection.headOffset = this.coalescingMutation.insertedTextLocation + this.coalescingMutation.replacedTextLength;
              undoSelection.endOffset = this.coalescingMutation.insertedTextLocation + this.coalescingMutation.replacedTextLength;
            }
          } else {
            this.undoManager.registerUndoOperation(mutation);
            this.coalescingMutation = mutation;
          }
        }
        didChange(mutation) {
          this.changes.push(mutation);
          this.emitter.emit("did-change", mutation);
        }
        endChanges(callback) {
          if (callback) {
            this.changesCallbacks.push(callback);
          }
          this.changingCount--;
          if (this.changingCount === 0) {
            this.branchContentIDsToItems = null;
            this.emitter.emit("did-end-changes", this.changes);
            const changesCallbacks = this.changesCallbacks;
            this.changesCallbacks = null;
            for (const each of changesCallbacks) {
              each(this.changes);
            }
            this.changes = null;
          }
        }
        /*
        Section: Undo
        */
        // Public: Group multiple changes into a single undo group.
        //
        // - `callback` Callback that contains code to change {Item}s in this {Outline}.
        groupUndo(callback) {
          this.beginUndoGrouping();
          callback();
          this.endUndoGrouping();
        }
        // Public: Group multiple changes into a single undo and change
        // group. This is a shortcut for:
        //
        // ```javascript
        // outline.groupUndo(function() {
        //   outline.groupChanges(function() {
        //     console.log('all grouped up!');
        //   });
        // });
        // ```
        //
        // - `callback` Callback that contains code to change {Item}s in this {Outline}.
        groupUndoAndChanges(callback) {
          this.beginUndoGrouping();
          this.beginChanges();
          callback();
          this.endChanges();
          this.endUndoGrouping();
        }
        beginUndoGrouping(metadata) {
          this.undoManager.beginUndoGrouping(metadata);
        }
        endUndoGrouping() {
          this.undoManager.endUndoGrouping();
        }
        breakUndoCoalescing() {
          this.coalescingMutation = null;
        }
        // Public: Undo the last undo group.
        undo() {
          this.undoManager.undo();
        }
        // Public: Redo the last undo group.
        redo() {
          this.undoManager.redo();
        }
        /*
        Section: Serialization
        */
        serializeItems(items, options) {
          if (options == null) {
            options = {};
          }
          return ItemSerializer.serializeItems(items, options);
        }
        deserializeItems(serializedItems, options) {
          if (options == null) {
            options = {};
          }
          try {
            return ItemSerializer.deserializeItems(serializedItems, this, options);
          } catch {
            return null;
          }
        }
        // Public: Return a serialized {String} version of this Outline's content.
        //
        // - `options` (optional) Serialization options as defined in `{ItemSerializer.serializeItems}.
        //   `type` key defaults to {outline::type}.
        serialize(options) {
          if (options == null) {
            options = {};
          }
          if (options["type"] == null) {
            options["type"] = this.type;
          }
          return ItemSerializer.serializeItems(this.root.descendants, options);
        }
        // Public: Reload the content of this outline using the given string serilaization.
        //
        // - `serialization` {String} outline serialization.
        // - `options` (optional) Deserialization options as defined in `{ItemSerializer.deserializeItems}.
        //   `type` key defaults to {outline::type}.
        reloadSerialization(serialization, options) {
          if (options == null) {
            options = {};
          }
          if (serialization != null) {
            if (options["type"] == null) {
              options["type"] = this.type;
            }
            this.emitter.emit("will-reload");
            this.undoManager.removeAllActions();
            this.undoManager.disableUndoRegistration();
            this.groupChanges(() => {
              try {
                const items = ItemSerializer.deserializeItems(serialization, this, options);
                this.root.removeChildren(this.root.children);
                this.root.appendChildren(items);
              } catch {
              }
            });
            this.undoManager.enableUndoRegistration();
            this.updateChangeCount(_Outline.ChangeCleared);
            this.emitter.emit("did-reload");
          }
        }
        /*
        Section: Debug
        */
        // Extended: Returns debug string for this item.
        toString() {
          return this.root.branchToString();
        }
        /*
        Section: Private Utility Methods
        */
        nextOutlineUniqueItemID(candidateID) {
          const {
            loadingLIUsedIDs
          } = this;
          for (; ; ) {
            const id = candidateID || (0, import_shortid.default)();
            if (loadingLIUsedIDs && !loadingLIUsedIDs[id]) {
              loadingLIUsedIDs[id] = true;
              return id;
            } else if (!this.idsToItems.get(id)) {
              return id;
            } else {
              candidateID = null;
            }
          }
        }
      };
      _Outline.ChangeDone = "Done";
      _Outline.ChangeUndone = "Undone";
      _Outline.ChangeRedone = "Redone";
      _Outline.ChangeCleared = "Cleared";
      _Outline.outlines = [];
      Outline = _Outline;
    }
  });

  // src/extensions.ts
  var _Extensions, Extensions;
  var init_extensions = __esm({
    "src/extensions.ts"() {
      "use strict";
      init_esbuild_process_shim();
      _Extensions = class _Extensions {
        constructor() {
          this.extensionPointsToExtensions = /* @__PURE__ */ new Map();
        }
        add(extensionPoint, extension, priority) {
          if (priority == null) {
            priority = _Extensions.PRIORITY_NORMAL;
          }
          let extensions = this.extensionPointsToExtensions.get(extensionPoint);
          if (!extensions) {
            extensions = [];
            this.extensionPointsToExtensions.set(extensionPoint, extensions);
          }
          extensions.needsSort = true;
          return extensions.push({
            extension,
            priority
          });
        }
        // NOTE: preserved quirk from the original CoffeeScript — this returns the
        // extension array's (uncalled) filter function, so nothing is actually
        // removed. Kept byte-equivalent; fix separately if removal is ever needed.
        remove(extensionPoint, _extension) {
          return this.extensionPointsToExtensions.get(extensionPoint)?.filter;
        }
        processExtensions(extensionPoint, callback, returnFirst) {
          const extensions = this.extensionPointsToExtensions.get(extensionPoint);
          if (extensions) {
            if (extensions.needsSort) {
              extensions.sort((a, b) => a.priority - b.priority);
            }
            for (const each of extensions) {
              const result = callback(each);
              if (result !== void 0 && returnFirst) {
                return result;
              }
            }
          }
          return void 0;
        }
      };
      _Extensions.PRIORITY_NORMAL = 0;
      _Extensions.PRIORITY_FIRST = -1;
      _Extensions.PRIORITY_LAST = 1;
      Extensions = _Extensions;
    }
  });

  // src/automation/archive.ts
  function archivableDoneItems(outline) {
    return Item.getCommonAncestors(outline.evaluateItemPath("//@done except //@text = Archive://@done"));
  }
  function archiveDone(outline, options = {}) {
    let archive = outline.evaluateItemPath("//@text = Archive:")[0];
    const doneItems = archivableDoneItems(outline);
    outline.groupUndoAndChanges(function() {
      if (!archive) {
        outline.root.appendChildren(archive = outline.createItem("Archive:"));
      }
      for (const each of doneItems) {
        if (options.removeExtraTags) {
          for (const eachName of each.attributeNames) {
            if (eachName.indexOf("data-") === 0 && eachName !== "data-type" && eachName !== "data-done") {
              each.removeAttribute(eachName);
            }
          }
        }
        if (options.addProjectTag) {
          const projects = outline.evaluateItemPath("ancestor::@type=project", each).map((eachProject) => eachProject.bodyContentString).join(" / ");
          if (projects) {
            each.setAttribute("data-project", projects);
          }
        }
      }
      archive.insertChildrenBefore(doneItems, archive.firstChild);
    });
    return doneItems;
  }
  var init_archive = __esm({
    "src/automation/archive.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_item();
    }
  });

  // src/automation/cookbook.ts
  var itemPathExamples, itemPathCookbook;
  var init_cookbook = __esm({
    "src/automation/cookbook.ts"() {
      "use strict";
      init_esbuild_process_shim();
      itemPathExamples = [
        { query: "//@today", meaning: "items tagged @today, anywhere" },
        { query: "//not @done", meaning: "items not tagged @done" },
        { query: "//@due <[d] today", meaning: "@due date before today" },
        { query: "//@due <=[d] +7 days", meaning: "@due within the next week" },
        { query: "//@priority >=[n] 2", meaning: "numeric comparison" },
        { query: "//@type = task and not @done", meaning: "unfinished tasks (attribute form)" },
        { query: "//task not @done", meaning: "unfinished tasks (type shortcut)" },
        { query: "/project Inbox", meaning: 'top-level project whose text contains "Inbox"' },
        { query: "/project Inbox//task", meaning: "all tasks inside that project" },
        { query: "/project Inbox/*", meaning: "direct children of that project" },
        { query: "//project *//@today", meaning: "@today items inside any project" },
        { query: "//milk", meaning: 'text contains "milk" (case-insensitive)' },
        { query: '//"buy milk"', meaning: "quote text with spaces or keywords" },
        { query: '//@text beginswith[s] "Buy"', meaning: "case-sensitive prefix match" },
        { query: '//@text matches "\\\\d+ apples"', meaning: "regular expression match (escape backslashes)" },
        { query: "//@tags contains[l] home", meaning: 'list modifier: comma-separated value contains "home"' },
        { query: "//@done except //@text = Archive://@done", meaning: "done items outside Archive" },
        { query: "//@today union //@flag", meaning: "either tag (also intersect, except)" },
        { query: "//task[0]", meaning: "first task (slices: [0], [-1], [1:3])" },
        { query: "//@today/ancestor::project", meaning: "projects containing @today items" },
        { query: "//@today/parent::*", meaning: "parents of @today items" }
      ];
      itemPathCookbook = [
        "TaskPaper item paths select items like XPath selects XML nodes.",
        "",
        'Steps: "/" searches children, "//" searches all descendants. Axes: ancestor::, ancestor-or-self::, parent::, child::, descendant::, descendant-or-self::, following-sibling::, following::, preceding-sibling::, preceding::, self::.',
        'Type shortcuts after a step: project, task, note. "*" matches any item.',
        "Predicates: [@attribute] [relation[modifier]] value. Without an attribute the predicate tests @text, the full line. Relations: contains (default), beginswith, endswith, matches, =, !=, <, <=, >, >=. Modifiers: [i] case-insensitive (default), [s] case-sensitive, [n] number, [d] date, [l] comma-separated list.",
        "Attributes: @text, @type, and tags by name (@due, @done). Combine predicates with and, or, not, and parentheses. Combine paths with union, intersect, except.",
        'Date values with [d]: today, tomorrow, yesterday, 2026-10-12, "+7 days", "next monday".',
        "",
        "Examples:",
        ...itemPathExamples.map((each) => `  ${each.query}    ${each.meaning}`)
      ].join("\n");
    }
  });

  // src/automation/errors.ts
  var ErrorCode, AutomationError;
  var init_errors = __esm({
    "src/automation/errors.ts"() {
      "use strict";
      init_esbuild_process_shim();
      ErrorCode = {
        ParseError: -32700,
        MethodNotFound: -32601,
        InvalidParams: -32602,
        InternalError: -32603,
        ItemNotFound: -32001,
        AmbiguousItem: -32002,
        InvalidQuery: -32003,
        InvalidOperation: -32004,
        ScriptError: -32005,
        Unsupported: -32006
      };
      AutomationError = class extends Error {
        constructor(code, message, data) {
          super(message);
          this.name = "AutomationError";
          this.code = code;
          this.data = data;
        }
        toJSON() {
          const json = { code: this.code, message: this.message };
          if (this.data !== void 0) {
            json.data = this.data;
          }
          return json;
        }
      };
    }
  });

  // src/automation/items.ts
  function itemType(item) {
    const type = item.getAttribute("data-type");
    return type === "project" || type === "task" ? type : "note";
  }
  function itemTags(item) {
    const tags = {};
    for (const each of item.attributeNames) {
      if (encodesAttributeName(each)) {
        tags[each.slice(5)] = item.getAttribute(each) ?? "";
      }
    }
    return tags;
  }
  function quoteItemPathString(string) {
    return '"' + string.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
  }
  function stablePath(item) {
    const segments = [];
    let each = item;
    while (each.parent) {
      const text = each.bodyContentString.trim();
      if (!text || /[\x00-\x1f\x7f]/.test(text)) {
        return void 0;
      }
      const lowercase = text.toLowerCase();
      let sibling = each.parent.firstChild;
      while (sibling) {
        if (sibling !== each && sibling.bodyString.toLowerCase().indexOf(lowercase) !== -1) {
          return void 0;
        }
        sibling = sibling.nextSibling;
      }
      segments.push(quoteItemPathString(text));
      each = each.parent;
    }
    return "/" + segments.reverse().join("/");
  }
  function snapshot(item, options = {}) {
    const result = {
      id: item.id,
      type: itemType(item),
      text: item.bodyContentString,
      body: item.bodyString,
      tags: itemTags(item),
      depth: item.depth,
      childCount: 0
    };
    const path = stablePath(item);
    if (path) {
      result.path = path;
    }
    if (item.parent && !item.parent.isOutlineRoot) {
      result.parent = item.parent.id;
    }
    let child = item.firstChild;
    while (child) {
      result.childCount++;
      child = child.nextSibling;
    }
    if (options.branches) {
      result.children = item.children.map((each) => snapshot(each, options));
    }
    return result;
  }
  function itemPathTypes2(outline) {
    return ItemSerializer.getSerializationsForType(outline.type)[0].itemPathTypes;
  }
  function checkQuery(query, outline) {
    const types = outline ? itemPathTypes2(outline) : { project: true, task: true, note: true };
    const { error } = ItemPath.parse(query, void 0, types);
    if (error) {
      throw new AutomationError(ErrorCode.InvalidQuery, `Invalid item path "${query}": ${error.message}`, queryErrorData(error));
    }
  }
  function queryErrorData(error) {
    const start = error.location?.start;
    return start ? { offset: start.offset, line: start.line, column: start.column } : void 0;
  }
  function evaluateQuery(query, outline) {
    checkQuery(query, outline);
    return outline.evaluateItemPath(query);
  }
  function describeRef(ref) {
    return typeof ref === "string" ? ref : JSON.stringify(ref);
  }
  function resolvePath(path, outline, ref) {
    const matches = evaluateQuery(path, outline);
    if (matches.length === 0) {
      throw new AutomationError(ErrorCode.ItemNotFound, `No item matches ${describeRef(ref)}`);
    } else if (matches.length > 1) {
      throw new AutomationError(ErrorCode.AmbiguousItem, `${matches.length} items match ${describeRef(ref)}; use an id or a more specific path`);
    }
    return matches[0];
  }
  function liveItem(id, outline) {
    const item = outline.getItemForID(id);
    return item && item.isInOutline ? item : void 0;
  }
  function resolveRef(ref, context) {
    const { outline } = context;
    if (typeof ref === "string") {
      if (ref.startsWith("@")) {
        const items = context.resolveSymbol?.(ref);
        if (!items) {
          throw new AutomationError(ErrorCode.Unsupported, `${ref} is only available when TaskPaper's editor is the target`);
        }
        return items;
      } else if (ref.startsWith("/")) {
        return [resolvePath(ref, outline, ref)];
      } else {
        const item = liveItem(ref, outline);
        if (!item) {
          throw new AutomationError(ErrorCode.ItemNotFound, `No item with id ${ref}; ids change when a document is reopened, so find the item again`);
        }
        return [item];
      }
    } else {
      const item = ref.id != null ? liveItem(ref.id, outline) : void 0;
      if (item) {
        return [item];
      } else if (ref.path) {
        return [resolvePath(ref.path, outline, ref)];
      } else {
        throw new AutomationError(ErrorCode.ItemNotFound, `No item matches ${describeRef(ref)}`);
      }
    }
  }
  function resolveOne(ref, context, name) {
    const items = resolveRef(ref, context);
    if (items.length !== 1) {
      throw new AutomationError(ErrorCode.InvalidParams, `${name} must name exactly one item, but ${describeRef(ref)} names ${items.length}`);
    }
    return items[0];
  }
  function resolveSelection(params, context) {
    const { items, query } = params;
    if (items != null && query != null) {
      throw new AutomationError(ErrorCode.InvalidParams, "Pass items or query, not both");
    } else if (items == null && query == null) {
      throw new AutomationError(ErrorCode.InvalidParams, "Pass items or query");
    }
    let resolved;
    if (query != null) {
      resolved = evaluateQuery(query, context.outline);
    } else {
      resolved = [];
      for (const each of items) {
        resolved.push(...resolveRef(each, context));
      }
    }
    const seen = /* @__PURE__ */ new Set();
    return resolved.filter((each) => {
      if (each.isOutlineRoot || seen.has(each.id)) {
        return false;
      }
      seen.add(each.id);
      return true;
    });
  }
  function resolveDestination(params, context) {
    const { parent, position, before, after } = params;
    const anchors = [before, after].filter((each) => each != null).length;
    if (anchors > 1 || anchors === 1 && (parent != null || position != null)) {
      throw new AutomationError(ErrorCode.InvalidParams, "Pass before, after, or parent/position, not a combination");
    }
    if (before != null || after != null) {
      const anchor = resolveOne(before ?? after, context, before != null ? "before" : "after");
      if (anchor.isOutlineRoot) {
        throw new AutomationError(ErrorCode.InvalidParams, "Cannot insert before or after the outline root");
      }
      return { parent: anchor.parent, nextSibling: before != null ? anchor : anchor.nextSibling };
    }
    const parentItem = parent != null ? resolveOne(parent, context, "parent") : context.outline.root;
    return { parent: parentItem, nextSibling: position === "first" ? parentItem.firstChild : trailingBlankLines(parentItem) };
  }
  function trailingBlankLines(parent) {
    let first = null;
    let each = parent.lastChild;
    while (each && !each.hasChildren && each.bodyString === "") {
      first = each;
      each = each.previousSibling;
    }
    return first;
  }
  function inOutlineOrder(items, outline) {
    const order = /* @__PURE__ */ new Map();
    outline.root.descendants.forEach((each, index) => order.set(each.id, index));
    return items.slice().sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
  }
  function branchRoots(items, outline) {
    return inOutlineOrder(Item.getCommonAncestors(items), outline);
  }
  function tagAttributeName(name) {
    const tag = name.startsWith("@") ? name.slice(1) : name;
    if (!tag || !tagNameRegex.test(tag)) {
      throw new AutomationError(ErrorCode.InvalidParams, `Invalid tag name "${name}"`);
    }
    if (reservedTagNames.has(tag)) {
      throw new AutomationError(ErrorCode.InvalidParams, `@${tag} is reserved and can't be used as a tag${tag === "type" ? "; use the type param" : ""}`);
    }
    return `data-${tag}`;
  }
  function doneValue(context) {
    if (!context.preferences?.includeDateWhenTaggingDone) {
      return "";
    }
    const now = context.now ?? /* @__PURE__ */ new Date();
    const pad = (n) => String(n).padStart(2, "0");
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }
  var itemRefSchema, selectionProperties, destinationProperties, branchesProperty, itemSnapshotSchema, itemsResultSchema, tagNameRegex, reservedTagNames;
  var init_items = __esm({
    "src/automation/items.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_item();
      init_item_path();
      init_item_serializer();
      init_tags();
      init_errors();
      itemRefSchema = {
        anyOf: [
          { type: "string", minLength: 1 },
          {
            type: "object",
            properties: { id: { type: "string" }, path: { type: "string" } },
            additionalProperties: false
          }
        ],
        description: 'Item id, item path starting with "/" that matches one item, "@selection"/"@focused" (app only), or {id, path} with path used when id is gone.'
      };
      selectionProperties = {
        items: { type: "array", items: itemRefSchema, description: "Items to act on. Pass items or query, not both." },
        query: { type: "string", description: "Item path selecting the items to act on. Pass items or query, not both." }
      };
      destinationProperties = {
        parent: { ...itemRefSchema, description: "New parent item. Defaults to the top level." },
        position: { type: "string", enum: ["first", "last"], description: "Place among parent's children. Defaults to last." },
        before: { ...itemRefSchema, description: "Insert before this item instead of using parent/position." },
        after: { ...itemRefSchema, description: "Insert after this item instead of using parent/position." }
      };
      branchesProperty = {
        type: "boolean",
        description: "Include each item's descendants as nested children."
      };
      itemSnapshotSchema = {
        type: "object",
        description: "An item. `id` is valid while the document stays open; `path`, when present, is an item path that matches only this item and survives reloads.",
        properties: {
          id: { type: "string" },
          path: { type: "string" },
          type: { type: "string", enum: ["project", "task", "note"] },
          text: { type: "string", description: "Text without type syntax and trailing tags." },
          body: { type: "string", description: "Full line text in TaskPaper format." },
          tags: { type: "object", additionalProperties: { type: "string" }, description: 'Tag names (without @) to values; "" when a tag has no value.' },
          depth: { type: "integer", description: "1 for top-level items." },
          parent: { type: "string", description: "Parent item id; absent for top-level items." },
          childCount: { type: "integer" },
          children: { type: "array", description: "Present when branches is requested." }
        }
      };
      itemsResultSchema = {
        type: "object",
        properties: { items: { type: "array", items: itemSnapshotSchema } }
      };
      tagNameRegex = new RegExp(`^${tagWordRegexString}$`);
      reservedTagNames = /* @__PURE__ */ new Set(["id", "type", "text"]);
    }
  });

  // src/automation/schema.ts
  function typeOf(value) {
    if (value === null) {
      return "null";
    } else if (Array.isArray(value)) {
      return "array";
    } else if (typeof value === "number") {
      return Number.isInteger(value) ? "integer" : "number";
    } else {
      return typeof value;
    }
  }
  function matchesType(value, type) {
    const actual = typeOf(value);
    return actual === type || type === "number" && actual === "integer";
  }
  function check(value, schema, path) {
    if (schema.anyOf) {
      const messages = [];
      for (const each of schema.anyOf) {
        const message = check(value, each, path);
        if (message == null) {
          return null;
        }
        messages.push(message);
      }
      return messages.length === 1 ? messages[0] : `${path} must match one of: ${messages.join("; ")}`;
    }
    if (schema.type && !matchesType(value, schema.type)) {
      return `${path} must be ${schema.type === "integer" ? "an integer" : `a ${schema.type}`}`;
    }
    if (schema.enum && !schema.enum.includes(value)) {
      return `${path} must be one of ${schema.enum.map((each) => JSON.stringify(each)).join(", ")}`;
    }
    if (typeof value === "string" && schema.minLength != null && value.length < schema.minLength) {
      return `${path} must not be empty`;
    }
    if (typeof value === "number" && schema.minimum != null && value < schema.minimum) {
      return `${path} must be at least ${schema.minimum}`;
    }
    if (Array.isArray(value) && schema.items) {
      for (let i = 0; i < value.length; i++) {
        const message = check(value[i], schema.items, `${path}[${i}]`);
        if (message != null) {
          return message;
        }
      }
    }
    if (typeOf(value) === "object") {
      const object = value;
      for (const each of schema.required ?? []) {
        if (object[each] === void 0) {
          return `${path}.${each} is required`;
        }
      }
      for (const [key, eachValue] of Object.entries(object)) {
        if (eachValue === void 0) {
          continue;
        }
        const propertySchema = schema.properties?.[key];
        if (propertySchema) {
          const message = check(eachValue, propertySchema, `${path}.${key}`);
          if (message != null) {
            return message;
          }
        } else if (schema.additionalProperties === false) {
          return `${path}.${key} is not a known parameter`;
        } else if (typeof schema.additionalProperties === "object") {
          const message = check(eachValue, schema.additionalProperties, `${path}.${key}`);
          if (message != null) {
            return message;
          }
        }
      }
    }
    return null;
  }
  function validate(value, schema, path = "params") {
    const message = check(value, schema, path);
    if (message != null) {
      throw new AutomationError(ErrorCode.InvalidParams, message);
    }
  }
  var init_schema = __esm({
    "src/automation/schema.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_errors();
    }
  });

  // src/automation/registry.ts
  function register(definition) {
    methods.set(definition.name, definition);
  }
  function describe() {
    return Array.from(methods.values()).map((each) => {
      const params = each.scope !== "global" ? { ...each.params, properties: { document: documentParam, ...each.params.properties } } : each.params;
      const description = {
        name: each.name,
        description: each.description,
        scope: each.scope,
        mutates: each.mutates ?? false,
        params
      };
      if (each.result) {
        description.result = each.result;
      }
      return description;
    });
  }
  function call(name, params, context) {
    const method = methods.get(name);
    if (!method) {
      throw new AutomationError(ErrorCode.MethodNotFound, `Unknown method: ${name}`);
    }
    if (params == null) {
      params = {};
    }
    if (typeof params !== "object" || Array.isArray(params)) {
      throw new AutomationError(ErrorCode.InvalidParams, "params must be an object");
    }
    if (method.scope !== "global") {
      const { document: _document, ...rest } = params;
      params = rest;
    }
    validate(params, method.params);
    const { outline } = context;
    if (method.scope !== "global" && !outline) {
      throw new AutomationError(ErrorCode.InvalidOperation, `${name} needs a document`);
    }
    if (method.scope === "editor" && !context.editor) {
      throw new AutomationError(ErrorCode.Unsupported, `${name} needs TaskPaper's editor, so it only runs in the app`);
    }
    if (method.mutates && outline) {
      outline.beginUndoGrouping();
      outline.beginChanges();
      try {
        return method.run(params, context);
      } finally {
        outline.endChanges();
        outline.endUndoGrouping();
      }
    } else {
      return method.run(params, context);
    }
  }
  function dispatch(name, params, context) {
    try {
      if (typeof params === "string") {
        try {
          params = params.length ? JSON.parse(params) : {};
        } catch (e) {
          throw new AutomationError(ErrorCode.ParseError, `Invalid JSON params: ${e.message}`);
        }
      }
      const result = call(name, params, context ?? {});
      return JSON.stringify({ result: result === void 0 ? null : result });
    } catch (e) {
      const error = e instanceof AutomationError ? e : new AutomationError(ErrorCode.InternalError, String(e?.message ?? e));
      return JSON.stringify({ error });
    }
  }
  var documentParam, methods;
  var init_registry = __esm({
    "src/automation/registry.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_errors();
      init_schema();
      documentParam = {
        type: "string",
        description: "Document file path or id. Defaults to the frontmost document."
      };
      methods = /* @__PURE__ */ new Map();
    }
  });

  // src/automation/outline-methods.ts
  function rejectNewlines(name, value) {
    if (value != null && /[\n\r]/.test(value)) {
      throw new AutomationError(ErrorCode.InvalidParams, `${name} must be a single line; use items.create to add items`);
    }
  }
  function uniqueItems(items) {
    const seen = /* @__PURE__ */ new Set();
    return items.filter((each) => {
      if (each.isOutlineRoot || seen.has(each.id)) {
        return false;
      }
      seen.add(each.id);
      return true;
    });
  }
  function deserializeText(text, outline) {
    text = text.replace(/[\r\n]+$/, "");
    if (!text.trim()) {
      throw new AutomationError(ErrorCode.InvalidParams, "text must not be empty");
    }
    const items = outline.deserializeItems(text);
    if (!items || !items.length) {
      throw new AutomationError(ErrorCode.InvalidParams, "text could not be read as TaskPaper");
    }
    return items;
  }
  function scriptResultToJSON(value) {
    let json;
    try {
      json = JSON.stringify(value, (_key, each) => {
        if (each instanceof Item) {
          return snapshot(each);
        } else if (each instanceof Outline) {
          return { type: "outline", id: each.id };
        } else if (each instanceof Set) {
          return Array.from(each);
        } else if (each instanceof Map) {
          return Object.fromEntries(each);
        }
        return each;
      });
    } catch (e) {
      throw new AutomationError(ErrorCode.ScriptError, `Script result can't be converted to JSON: ${e.message}`);
    }
    return json === void 0 ? null : JSON.parse(json);
  }
  function evaluateScript(script, target, input, globals = {}) {
    let result;
    try {
      const scope = { ...scriptGlobals, ...globals };
      const func = new Function(...Object.keys(scope), `return (${script});`)(...Object.values(scope));
      if (typeof func !== "function") {
        throw new TypeError("script must be a function, such as (outline, input) => input");
      }
      result = func(target, input);
    } catch (e) {
      const error = e;
      throw new AutomationError(ErrorCode.ScriptError, String(error?.message ?? error), { stack: error?.stack });
    }
    if (result != null && typeof result.then === "function") {
      throw new AutomationError(ErrorCode.ScriptError, "Scripts must return their result directly, not a promise");
    }
    return scriptResultToJSON(result);
  }
  var itemTypeSchema, scriptGlobals;
  var init_outline_methods = __esm({
    "src/automation/outline-methods.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_item();
      init_item_path();
      init_outline();
      init_date_time();
      init_tags();
      init_archive();
      init_cookbook();
      init_errors();
      init_items();
      init_registry();
      itemTypeSchema = { type: "string", enum: ["project", "task", "note"] };
      register({
        name: "outline.getText",
        description: "Get the whole document as TaskPaper text.",
        scope: "outline",
        params: { type: "object", properties: {}, additionalProperties: false },
        result: { type: "object", properties: { text: { type: "string" } } },
        run(_params, { outline }) {
          return { text: outline.serialize() };
        }
      });
      register({
        name: "outline.setText",
        description: "Replace the whole document with TaskPaper text. Undoable; all item ids change.",
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: { text: { type: "string", description: "TaskPaper text." } },
          required: ["text"],
          additionalProperties: false
        },
        run({ text }, { outline }) {
          const items = outline.deserializeItems(text);
          if (!items) {
            throw new AutomationError(ErrorCode.InvalidParams, "text could not be read as TaskPaper");
          }
          outline.root.removeChildren(outline.root.children);
          outline.root.appendChildren(items);
          return {};
        }
      });
      register({
        name: "outline.archiveDone",
        description: `Move @done items into the "Archive:" project, creating it if needed. Follows the app's archive preferences.`,
        scope: "outline",
        mutates: true,
        params: { type: "object", properties: {}, additionalProperties: false },
        result: { type: "object", properties: { count: { type: "integer", description: "Archived branches." } } },
        run(_params, { outline, preferences }) {
          const archived = archiveDone(outline, {
            removeExtraTags: preferences?.removeExtraTagsWhenArchivingDone,
            addProjectTag: preferences?.includeProjectWhenArchivingDone
          });
          return { count: archived.length };
        }
      });
      register({
        name: "tags.list",
        description: "List the tags used in the document with their distinct values.",
        scope: "outline",
        params: { type: "object", properties: {}, additionalProperties: false },
        result: {
          type: "object",
          properties: {
            tags: {
              type: "array",
              items: {
                type: "object",
                properties: { name: { type: "string" }, values: { type: "array", items: { type: "string" } } }
              }
            }
          }
        },
        run(_params, { outline }) {
          const tags = outline.getTagAttributeNamesToValues().filter(([name]) => encodesAttributeName(name)).map(([name, values]) => ({
            name: name.slice(5),
            values: Array.from(values).map((each) => String(each)).filter((each) => each.length > 0).sort()
          }));
          return { tags };
        }
      });
      register({
        name: "items.find",
        description: "Find items with an item path and optional filters. Call itemPath.check without a query for item path syntax.",
        scope: "outline",
        params: {
          type: "object",
          properties: {
            query: { type: "string", description: 'Item path. Defaults to all items ("//*").' },
            type: { ...itemTypeSchema, description: "Only items of this type." },
            tag: { type: "string", description: "Only items with this tag (name with or without @)." },
            text: { type: "string", description: "Only items whose text contains this, ignoring case." },
            done: { type: "boolean", description: "Only items with (true) or without (false) @done." },
            limit: { type: "integer", minimum: 0, description: "Maximum items to return. Defaults to 200." },
            branches: branchesProperty
          },
          additionalProperties: false
        },
        result: {
          type: "object",
          properties: {
            items: { type: "array", items: itemSnapshotSchema },
            total: { type: "integer", description: "Matches before limit." }
          }
        },
        run(params, { outline }) {
          let items = evaluateQuery(params.query ?? "//*", outline);
          if (params.type != null) {
            items = items.filter((each) => itemType(each) === params.type);
          }
          if (params.tag != null) {
            const attribute = tagAttributeName(params.tag);
            items = items.filter((each) => each.hasAttribute(attribute));
          }
          if (params.text != null) {
            const text = params.text.toLowerCase();
            items = items.filter((each) => each.bodyContentString.toLowerCase().indexOf(text) !== -1);
          }
          if (params.done != null) {
            items = items.filter((each) => each.hasAttribute("data-done") === params.done);
          }
          items = uniqueItems(items);
          const total = items.length;
          const limited = items.slice(0, params.limit ?? 200);
          return { items: limited.map((each) => snapshot(each, params)), total };
        }
      });
      register({
        name: "items.get",
        description: "Get items by reference, or items related to them.",
        scope: "outline",
        params: {
          type: "object",
          properties: {
            ...selectionProperties,
            relation: {
              type: "string",
              enum: ["self", "children", "descendants", "ancestors", "parent", "project"],
              description: 'Return these relatives instead of the items themselves. "project" is the nearest containing project.'
            },
            limit: { type: "integer", minimum: 0, description: "Maximum items to return." },
            branches: branchesProperty
          },
          additionalProperties: false
        },
        result: itemsResultSchema,
        run(params, context) {
          const selected = resolveSelection(params, context);
          let items = [];
          switch (params.relation ?? "self") {
            case "self":
              items = selected;
              break;
            case "children":
              items = selected.flatMap((each) => each.children);
              break;
            case "descendants":
              items = selected.flatMap((each) => each.descendants);
              break;
            case "ancestors":
              items = selected.flatMap((each) => each.ancestors);
              break;
            case "parent":
              items = selected.map((each) => each.parent);
              break;
            case "project":
              for (const each of selected) {
                const project = each.ancestors.reverse().find((ancestor) => itemType(ancestor) === "project");
                if (project) {
                  items.push(project);
                }
              }
              break;
          }
          items = uniqueItems(items);
          if (params.limit != null) {
            items = items.slice(0, params.limit);
          }
          return { items: items.map((each) => snapshot(each, params)) };
        }
      });
      register({
        name: "items.create",
        description: 'Add items from TaskPaper text: "- " starts a task, a trailing ":" makes a project, @tags are parsed, tab indentation nests. Returns the top-level created items.',
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: {
            text: { type: "string", description: "TaskPaper text. Each line becomes an item." },
            ...destinationProperties
          },
          required: ["text"],
          additionalProperties: false
        },
        result: itemsResultSchema,
        run(params, context) {
          const destination = resolveDestination(params, context);
          const items = deserializeText(params.text, context.outline);
          destination.parent.insertChildrenBefore(items, destination.nextSibling);
          return { items: items.map((each) => snapshot(each)) };
        }
      });
      register({
        name: "items.addToInbox",
        description: 'Add items from TaskPaper text to the end of the "Inbox:" project, creating it at the top of the document if needed. Returns the top-level created items.',
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: {
            text: { type: "string", description: "TaskPaper text. Each line becomes an item." }
          },
          required: ["text"],
          additionalProperties: false
        },
        result: itemsResultSchema,
        run(params, context) {
          const { outline } = context;
          const items = deserializeText(params.text, outline);
          outline.groupUndoAndChanges(() => {
            let inbox = outline.root.descendants.find((each) => itemType(each) === "project" && each.bodyContentString === "Inbox");
            if (!inbox) {
              inbox = outline.createItem("Inbox:");
              outline.root.insertChildrenBefore([inbox], outline.root.firstChild);
            }
            const destination = resolveDestination({ parent: inbox.id }, context);
            destination.parent.insertChildrenBefore(items, destination.nextSibling);
          });
          return { items: items.map((each) => snapshot(each)) };
        }
      });
      register({
        name: "items.update",
        description: "Change items' text, type, tags or done state. Changes apply in parameter order: body, text, prependText, appendText, type, clearTags, setTags, removeTags, toggleTags, done.",
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: {
            ...selectionProperties,
            body: { type: "string", description: "Replace the full line, including type syntax and tags." },
            text: { type: "string", description: "Replace the text, keeping type syntax and trailing tags." },
            prependText: { type: "string", description: "Insert at the start of the text." },
            appendText: { type: "string", description: "Insert at the end of the text, before trailing tags." },
            type: { ...itemTypeSchema, description: "Change the item type." },
            setTags: {
              type: "object",
              additionalProperties: { type: "string" },
              description: 'Tags to add or change, as name to value. Use "" for a tag without a value.'
            },
            removeTags: { type: "array", items: { type: "string" }, description: "Tag names to remove." },
            toggleTags: {
              type: "array",
              items: { type: "string" },
              description: "Tag names to toggle: removed if every item has the tag, otherwise added to the items without it."
            },
            clearTags: { type: "boolean", description: "Remove every tag." },
            done: {
              anyOf: [{ type: "boolean" }, { type: "string", enum: ["toggle"] }],
              description: `Mark done (true), not done (false), or "toggle" (done unless every item is already done). Follows the app's done date preference.`
            }
          },
          additionalProperties: false
        },
        result: itemsResultSchema,
        run(params, context) {
          if (params.body != null && params.text != null) {
            throw new AutomationError(ErrorCode.InvalidParams, "Pass body or text, not both");
          }
          rejectNewlines("body", params.body);
          rejectNewlines("text", params.text);
          rejectNewlines("prependText", params.prependText);
          rejectNewlines("appendText", params.appendText);
          const setTags = Object.entries(params.setTags ?? {}).map(([name, value]) => [tagAttributeName(name), value]);
          const removeTags = (params.removeTags ?? []).map(tagAttributeName);
          const toggleTags = (params.toggleTags ?? []).map(tagAttributeName);
          const items = resolveSelection(params, context);
          for (const each of items) {
            if (params.body != null) {
              each.bodyString = params.body;
            }
            if (params.text != null) {
              each.bodyContentString = params.text;
            }
            if (params.prependText != null) {
              each.bodyContentString = params.prependText + each.bodyContentString;
            }
            if (params.appendText != null) {
              each.bodyContentString = each.bodyContentString + params.appendText;
            }
            if (params.type != null) {
              each.setAttribute("data-type", params.type);
            }
            if (params.clearTags) {
              for (const name of each.attributeNames) {
                if (encodesAttributeName(name)) {
                  each.removeAttribute(name);
                }
              }
            }
            for (const [name, value] of setTags) {
              each.setAttribute(name, value);
            }
            for (const name of removeTags) {
              each.removeAttribute(name);
            }
          }
          const toggle = (name, value) => {
            if (items.every((each) => each.hasAttribute(name))) {
              items.forEach((each) => each.removeAttribute(name));
            } else {
              items.filter((each) => !each.hasAttribute(name)).forEach((each) => each.setAttribute(name, value));
            }
          };
          for (const name of toggleTags) {
            toggle(name, "");
          }
          if (params.done === "toggle") {
            toggle("data-done", doneValue(context));
          } else if (params.done === true) {
            const value = doneValue(context);
            items.filter((each) => !each.hasAttribute("data-done")).forEach((each) => each.setAttribute("data-done", value));
          } else if (params.done === false) {
            items.forEach((each) => each.removeAttribute("data-done"));
          }
          return { items: items.map((each) => snapshot(each)) };
        }
      });
      register({
        name: "items.move",
        description: "Move items, with their children, to a new place.",
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: { ...selectionProperties, ...destinationProperties },
          additionalProperties: false
        },
        result: itemsResultSchema,
        run(params, context) {
          const roots = branchRoots(resolveSelection(params, context), context.outline);
          const destination = resolveDestination(params, context);
          for (const each of roots) {
            if (each === destination.parent || each.contains(destination.parent)) {
              throw new AutomationError(ErrorCode.InvalidOperation, "Cannot move an item into itself or its descendants");
            }
          }
          let { nextSibling: nextSibling2 } = destination;
          while (nextSibling2 && roots.includes(nextSibling2)) {
            nextSibling2 = nextSibling2.nextSibling;
          }
          Item.removeItemsFromParents(roots);
          destination.parent.insertChildrenBefore(roots, nextSibling2);
          return { items: roots.map((each) => snapshot(each)) };
        }
      });
      register({
        name: "items.duplicate",
        description: "Duplicate items with their children. Copies go after the last item unless a destination is given.",
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: { ...selectionProperties, ...destinationProperties },
          additionalProperties: false
        },
        result: itemsResultSchema,
        run(params, context) {
          const roots = branchRoots(resolveSelection(params, context), context.outline);
          if (!roots.length) {
            return { items: [] };
          }
          const hasDestination = [params.parent, params.position, params.before, params.after].some((each) => each != null);
          const last = roots[roots.length - 1];
          const destination = hasDestination ? resolveDestination(params, context) : { parent: last.parent, nextSibling: last.nextSibling };
          const copies = roots.map((each) => context.outline.cloneItem(each, true));
          destination.parent.insertChildrenBefore(copies, destination.nextSibling);
          return { items: copies.map((each) => snapshot(each)) };
        }
      });
      register({
        name: "items.delete",
        description: "Delete items with their children. With keepChildren, delete only the items; their children take their places.",
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: {
            ...selectionProperties,
            keepChildren: { type: "boolean", description: "Keep children, moving them up into the deleted items' places." }
          },
          additionalProperties: false
        },
        result: { type: "object", properties: { count: { type: "integer", description: "Items deleted, including children." } } },
        run(params, context) {
          const { outline } = context;
          const items = resolveSelection(params, context);
          if (params.keepChildren) {
            for (const each of inOutlineOrder(items, outline)) {
              const parent = each.parent;
              if (each.firstChild) {
                parent.insertChildrenBefore(each.children, each);
              }
              parent.removeChildren(each);
            }
            return { count: items.length };
          }
          const roots = branchRoots(items, outline);
          const count = roots.reduce((total, each) => total + 1 + each.descendants.length, 0);
          Item.removeItemsFromParents(roots);
          return { count };
        }
      });
      register({
        name: "itemPath.check",
        description: "Check item path syntax. Without a query, returns an item path syntax guide with examples.",
        scope: "global",
        params: {
          type: "object",
          properties: { query: { type: "string", description: "Item path to check. Counts matches when a document is open." } },
          additionalProperties: false
        },
        run({ query }, { outline }) {
          if (query == null || query === "") {
            return { guide: itemPathCookbook, examples: itemPathExamples };
          }
          const types = outline ? itemPathTypes2(outline) : { project: true, task: true, note: true };
          const { error } = ItemPath.parse(query, void 0, types);
          if (error) {
            return { valid: false, error: { message: error.message, ...queryErrorData(error) } };
          }
          return outline ? { valid: true, count: outline.evaluateItemPath(query).length } : { valid: true };
        }
      });
      scriptGlobals = { Outline, Item, ItemPath, DateTime };
      register({
        name: "script.evaluate",
        description: "Run a JavaScript function against the document: (outline, input) => result. Outline, Item, ItemPath and DateTime are in scope. Returned items become item snapshots. Changes are one undo step.",
        scope: "outline",
        mutates: true,
        params: {
          type: "object",
          properties: {
            script: { type: "string", minLength: 1, description: "Source of a JavaScript function." },
            input: { description: "Any JSON value, passed as the function's second argument." }
          },
          required: ["script"],
          additionalProperties: false
        },
        result: { type: "object", properties: { result: { description: "The function's return value as JSON." } } },
        run({ script, input }, { outline }) {
          return { result: evaluateScript(script, outline, input) };
        }
      });
    }
  });

  // src/automation/index.ts
  var Automation;
  var init_automation = __esm({
    "src/automation/index.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_outline_methods();
      init_registry();
      init_errors();
      init_outline_methods();
      init_archive();
      init_cookbook();
      Automation = {
        register,
        describe,
        call,
        dispatch,
        evaluateScript,
        scriptResultToJSON,
        archiveDone,
        archivableDoneItems,
        itemPathCookbook,
        AutomationError,
        ErrorCode
      };
    }
  });

  // src/item-path-query.ts
  var import_event_kit4, ItemPathQuery;
  var init_item_path_query = __esm({
    "src/item-path-query.ts"() {
      "use strict";
      init_esbuild_process_shim();
      import_event_kit4 = __toESM(require_event_kit());
      init_util();
      ItemPathQuery = class {
        constructor(outline, itemPath) {
          this.outlineSubscription = null;
          // Public: Read-only is query started.
          this.started = false;
          // Public: Read-only {Array} of matching {Item}s.
          this.results = [];
          this._contextItem = null;
          this._itemPath = null;
          this._options = null;
          this._queryFunction = null;
          this.outline = outline;
          this.itemPath = itemPath ?? null;
          this.emitter = new import_event_kit4.Emitter();
          this.debouncedRun = this.run.bind(this);
          this.outlineDestroyedSubscription = this.outline.onDidDestroy(() => this.destroy());
          this.queryFunction = (outline2, contextItem, itemPath2, options) => outline2.evaluateItemPath(itemPath2, contextItem, options);
        }
        destroy() {
          if (!this.destroyed) {
            this.stop();
            this.outlineDestroyedSubscription.dispose();
            this.emitter.emit("did-destroy");
            this.outline = null;
            this.destroyed = true;
          }
        }
        /*
        Section: Configuring Queries
        */
        // Public: Read-write item path context item.
        get contextItem() {
          return this._contextItem;
        }
        set contextItem(_contextItem) {
          this._contextItem = _contextItem;
          this.scheduleRun();
        }
        // Public: Read-write Item path.
        get itemPath() {
          return this._itemPath;
        }
        set itemPath(_itemPath) {
          this._itemPath = _itemPath;
          this.scheduleRun();
        }
        // Public: Read-write item path options.
        get options() {
          return this._options;
        }
        set options(_options) {
          this._options = _options;
          if (this._options != null ? this._options.debounce : void 0) {
            this.debouncedRun = debounce(this.run.bind(this), this._options.debounce);
          } else {
            this.debouncedRun = this.run.bind(this);
          }
          this.scheduleRun();
        }
        get queryFunction() {
          return this._queryFunction;
        }
        set queryFunction(_queryFunction) {
          this._queryFunction = _queryFunction;
          this.scheduleRun();
        }
        /*
        Section: Events
        */
        // Public: Invoke the given callback when the value of {::results} changes.
        //
        // - `callback` {Function} to be called when the path changes.
        //   - `results` {Array} of matches.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onDidChange(callback) {
          return this.emitter.on("did-change", callback);
        }
        // Public: Invoke the given callback when the query is destroyed.
        //
        // - `callback` {Function} to be called when the query is destroyed.
        //
        // Returns a {Disposable} on which `.dispose()` can be called to unsubscribe.
        onDidDestroy(callback) {
          return this.emitter.on("did-destroy", callback);
        }
        /*
        Section: Running Queries
        */
        // Public: Start the query.
        start() {
          if (this.started) {
            return;
          }
          this.started = true;
          this.outlineSubscription = this.outline.onDidEndChanges((changes) => {
            if (changes.length > 0) {
              this.scheduleRun();
            }
          });
          this.run();
        }
        // Public: Stop the query.
        stop() {
          if (!this.started) {
            return;
          }
          this.started = false;
          this.outlineSubscription.dispose();
        }
        scheduleRun() {
          if (this.started) {
            this.debouncedRun();
          }
        }
        run() {
          if (this.started) {
            const nextResults = this.queryFunction(this.outline, this.contextItem, this.itemPath, this.options ?? void 0);
            if (!shallowArrayEqual(this.results, nextResults)) {
              this.results = nextResults;
              this.emitter.emit("did-change", this.results);
            }
          }
        }
      };
    }
  });

  // src/index.ts
  var require_src = __commonJS({
    "src/index.ts"(exports, module) {
      init_esbuild_process_shim();
      init_birch();
      init_outline();
      init_item();
      init_mutation();
      init_item_serializer();
      init_item_path();
      init_date_time();
      init_attributed_string();
      init_extensions();
      init_automation();
      init_item_path_query();
      init_span_buffer();
      init_span();
      var import_shortid2 = __toESM(require_shortid2());
      init_util();
      module.exports = {
        Birch,
        Outline,
        Item,
        Mutation,
        ItemSerializer,
        ItemPath,
        DateTime,
        AttributedString,
        Extensions,
        Automation,
        // Private exports
        ItemPathQuery,
        SpanBuffer,
        Span,
        shortid: import_shortid2.default,
        util: util_exports
      };
    }
  });
  return require_src();
})();
/*! Bundled license information:

moment/moment.js:
  (*! moment.js *)
  (*! version : 2.29.4 *)
  (*! authors : Tim Wood, Iskren Chernev, Moment.js contributors *)
  (*! license : MIT *)
  (*! momentjs.com *)
*/
//# sourceMappingURL=birchoutline.js.map
