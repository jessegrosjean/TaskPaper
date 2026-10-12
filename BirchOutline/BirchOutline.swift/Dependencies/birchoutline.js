"use strict";
var birchoutline = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb2, mod) => function __require2() {
    return mod || (0, cb2[__getOwnPropNames(cb2)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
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
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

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
          value: function isDisposable(object2) {
            return typeof (object2 != null ? object2.dispose : void 0) === "function";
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
            var result2 = 0;
            var _arr = Object.keys(this.handlersByEventName);
            for (var _i = 0; _i < _arr.length; _i++) {
              var eventName = _arr[_i];
              result2 += this.handlersByEventName[eventName].length;
            }
            return result2;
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
      let result2 = "";
      while (count > 1) {
        if (count & 1) {
          result2 += pattern;
        }
        count >>= 1;
        pattern += pattern;
      }
      return result2 + pattern;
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
          for (const each2 of this.children) {
            each2.indexParent = this;
            length += each2.getLength();
            height += each2.getHeight();
          }
          this.length = length;
          this.height = height;
        }
        clone() {
          const children = [];
          for (const each2 of this.children) {
            children.push(each2.clone());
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
          for (const each2 of this.children) {
            strings.push(each2.getString());
          }
          return strings.join("");
        }
        getLocation(child) {
          let length = (this.indexParent != null ? this.indexParent.getLocation(this) : void 0) || 0;
          if (child) {
            for (const each2 of this.children) {
              if (each2 === child) {
                break;
              }
              length += each2.getLength();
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
          for (const each2 of this.children) {
            const childLength = each2.getLength();
            if (location > childLength) {
              location -= childLength;
              spanIndex++;
              spanLocation += childLength;
              spanYOffset += each2.getHeight();
            } else {
              return {
                span: each2,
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
            for (const each2 of this.children) {
              if (each2 === child) {
                break;
              }
              yOffset += each2.getHeight();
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
          for (const each2 of this.children) {
            const childHeight = each2.getHeight();
            if (yOffset > childHeight) {
              yOffset -= childHeight;
              spanIndex++;
              spanLocation += each2.getLength();
              spanYOffset += childHeight;
            } else {
              return {
                span: each2,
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
          for (const each2 of spans) {
            each2.indexParent = this;
            this.length += each2.getLength();
            this.height += each2.getHeight();
          }
          return this.children = this.children.slice(0, index).concat(spans).concat(this.children.slice(index));
        }
        removeSpans(start, removeCount) {
          const end = start + removeCount;
          for (let i = start, end1 = end, asc = start <= end1; asc ? i < end1 : i > end1; asc ? i++ : i--) {
            const each2 = this.children[i];
            each2.indexParent = null;
            this.length -= each2.getLength();
            this.height -= each2.getHeight();
          }
          return this.children.splice(start, removeCount);
        }
        /*
        Section: Util
        */
        collapse(spans) {
          return this.children.map((each2) => spans.push(each2));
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
          for (const each2 of this.children) {
            each2.indexParent = this;
            spanCount += each2.getSpanCount();
            length += each2.getLength();
            height += each2.getHeight();
          }
          this.spanCount = spanCount;
          this.length = length;
          this.height = height;
        }
        clone() {
          const children = [];
          for (const each2 of this.children) {
            children.push(each2.clone());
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
          for (const each2 of this.children) {
            strings.push(each2.getString());
          }
          return strings.join("");
        }
        getLocation(child) {
          let length = (this.indexParent != null ? this.indexParent.getLocation(this) : void 0) || 0;
          if (child) {
            for (const each2 of this.children) {
              if (each2 === child) {
                break;
              }
              length += each2.getLength();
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
          for (const each2 of this.children) {
            const childLength = each2.getLength();
            if (location > childLength) {
              location -= childLength;
              spanIndex += each2.getSpanCount();
              spanLocation += childLength;
              spanYOffset += each2.getHeight();
            } else {
              return each2.getSpanInfoAtLocation(location, spanIndex, spanLocation, spanYOffset);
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
            for (const each2 of this.children) {
              if (each2 === child) {
                break;
              }
              yOffset += each2.getHeight();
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
          for (const each2 of this.children) {
            const childHeight = each2.getHeight();
            if (yOffset > childHeight) {
              yOffset -= childHeight;
              spanIndex += each2.getSpanCount();
              spanLocation += each2.getLength();
              spanYOffset += childHeight;
            } else {
              return each2.getSpanInfoAtYOffset(yOffset + overshoot, spanIndex, spanLocation, spanYOffset);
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
          for (const each2 of this.children) {
            const childSpanCount = each2.getSpanCount();
            if (index >= childSpanCount) {
              index -= childSpanCount;
            } else {
              return each2.getSpan(index);
            }
          }
          return void 0;
        }
        getSpanIndex(child) {
          let index = (this.indexParent != null ? this.indexParent.getSpanIndex(this) : void 0) || 0;
          if (child) {
            for (const each2 of this.children) {
              if (each2 === child) {
                break;
              }
              index += each2.getSpanCount();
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
          for (const each2 of spans) {
            this.length += each2.getLength();
            this.height += each2.getHeight();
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
          this.iterateSpans(spanIndex, count, function(each2) {
            if (prev != null ? prev.mergeWithSpan(each2) : void 0) {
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
          for (const each2 of removeRanges) {
            this.removeSpans(each2.spanIndex, each2.count);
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
          for (const each2 of this.children) {
            each2.collapse(spans);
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
          const clone2 = this.clone();
          clone2.deleteRange(0, location);
          this.deleteRange(location, this.getLength() - location);
          return clone2;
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
            let each2 = this.indexParent;
            while (each2) {
              each2.length += delta;
              each2 = each2.indexParent;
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
            let each2 = this.indexParent;
            while (each2) {
              each2.height += delta;
              each2 = each2.indexParent;
            }
          }
          return this;
        }
        /*
        Section: Spans
        */
        getRoot() {
          let each2 = this.indexParent;
          while (each2) {
            if (each2.isRoot) {
              return each2;
            }
            each2 = each2.indexParent;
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
              const slice2 = this.sliceSpansToRange(location, length);
              if (start.location === 0 && string.length) {
                start.span.replaceRange(0, start.span.getLength(), string);
                this.removeSpans(slice2.spanIndex + 1, slice2.count - 1);
              } else {
                this.removeSpans(slice2.spanIndex, slice2.count);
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
          const range2 = this.getSpanRangeForCharacterRange(location, length, chooseRight);
          return this.getSpans(range2.location, range2.length);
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
          for (const each2 of spans) {
            totalLength += each2.getLength();
          }
          const slice2 = this.sliceSpansToRange(location, totalLength);
          this.removeSpans(slice2.spanIndex, slice2.count);
          this.insertSpans(slice2.spanIndex, spans);
        }
        /*
        Section: Y-Offset
        */
        getSpansInYOffsetRange(topYOffset, bottomYOffset) {
          const range2 = this.getSpanRangeForYOffsetRange(topYOffset, bottomYOffset);
          return this.getSpans(range2.location, range2.length);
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
              const insertedString = spans.map((each2) => each2.getString()).join("");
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
          const clone2 = super.clone();
          clone2.attributes = Object.assign({}, this.attributes);
          return clone2;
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
          const result2 = startRun.attributes;
          if (effectiveRange) {
            effectiveRange.location = start.spanLocation;
            effectiveRange.length = start.span.getLength();
          }
          if (longestEffectiveRange) {
            this._longestEffectiveRange(start.spanIndex, startRun, longestEffectiveRange, (run) => shallowObjectEqual(run.attributes, result2));
          }
          return result2;
        }
        getAttributeAtIndex(attribute, characterIndex, effectiveRange, longestEffectiveRange) {
          const start = this.getSpanInfoAtCharacterIndex(characterIndex);
          const startRun = start.span;
          const result2 = startRun.attributes[attribute];
          if (effectiveRange) {
            effectiveRange.location = start.spanLocation;
            effectiveRange.length = start.span.getLength();
          }
          if (longestEffectiveRange) {
            this._longestEffectiveRange(start.spanIndex, startRun, longestEffectiveRange, (run) => run.attributes[attribute] === result2);
          }
          return result2;
        }
        _longestEffectiveRange(runIndex, attributeRun, range2, shouldExtendRunToInclude) {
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
          range2.location = currentRun.getLocation();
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
          range2.length = currentRun.getLocation() + currentRun.getLength() - range2.location;
          return range2;
        }
        /*
        Changing attributes
        */
        sliceAndIterateRunsByRange(location, length, operation) {
          const slice2 = this.sliceRunsToRange(location, length);
          return this.iterateSpans(slice2.spanIndex, slice2.count, operation);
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

  // node_modules/domelementtype/index.js
  var require_domelementtype = __commonJS({
    "node_modules/domelementtype/index.js"(exports, module) {
      init_esbuild_process_shim();
      module.exports = {
        Text: "text",
        //Text
        Directive: "directive",
        //<? ... ?>
        Comment: "comment",
        //<!-- ... -->
        Script: "script",
        //<script> tags
        Style: "style",
        //<style> tags
        Tag: "tag",
        //Any tag
        CDATA: "cdata",
        //<![CDATA[ ... ]]>
        Doctype: "doctype",
        isTag: function(elem) {
          return elem.type === "tag" || elem.type === "script" || elem.type === "style";
        }
      };
    }
  });

  // node_modules/entities/maps/decode.json
  var require_decode = __commonJS({
    "node_modules/entities/maps/decode.json"(exports, module) {
      module.exports = { "0": 65533, "128": 8364, "130": 8218, "131": 402, "132": 8222, "133": 8230, "134": 8224, "135": 8225, "136": 710, "137": 8240, "138": 352, "139": 8249, "140": 338, "142": 381, "145": 8216, "146": 8217, "147": 8220, "148": 8221, "149": 8226, "150": 8211, "151": 8212, "152": 732, "153": 8482, "154": 353, "155": 8250, "156": 339, "158": 382, "159": 376 };
    }
  });

  // node_modules/entities/lib/decode_codepoint.js
  var require_decode_codepoint = __commonJS({
    "node_modules/entities/lib/decode_codepoint.js"(exports, module) {
      init_esbuild_process_shim();
      var decodeMap = require_decode();
      module.exports = decodeCodePoint;
      function decodeCodePoint(codePoint) {
        if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
          return "\uFFFD";
        }
        if (codePoint in decodeMap) {
          codePoint = decodeMap[codePoint];
        }
        var output = "";
        if (codePoint > 65535) {
          codePoint -= 65536;
          output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
          codePoint = 56320 | codePoint & 1023;
        }
        output += String.fromCharCode(codePoint);
        return output;
      }
    }
  });

  // node_modules/entities/maps/entities.json
  var require_entities = __commonJS({
    "node_modules/entities/maps/entities.json"(exports, module) {
      module.exports = { Aacute: "\xC1", aacute: "\xE1", Abreve: "\u0102", abreve: "\u0103", ac: "\u223E", acd: "\u223F", acE: "\u223E\u0333", Acirc: "\xC2", acirc: "\xE2", acute: "\xB4", Acy: "\u0410", acy: "\u0430", AElig: "\xC6", aelig: "\xE6", af: "\u2061", Afr: "\u{1D504}", afr: "\u{1D51E}", Agrave: "\xC0", agrave: "\xE0", alefsym: "\u2135", aleph: "\u2135", Alpha: "\u0391", alpha: "\u03B1", Amacr: "\u0100", amacr: "\u0101", amalg: "\u2A3F", amp: "&", AMP: "&", andand: "\u2A55", And: "\u2A53", and: "\u2227", andd: "\u2A5C", andslope: "\u2A58", andv: "\u2A5A", ang: "\u2220", ange: "\u29A4", angle: "\u2220", angmsdaa: "\u29A8", angmsdab: "\u29A9", angmsdac: "\u29AA", angmsdad: "\u29AB", angmsdae: "\u29AC", angmsdaf: "\u29AD", angmsdag: "\u29AE", angmsdah: "\u29AF", angmsd: "\u2221", angrt: "\u221F", angrtvb: "\u22BE", angrtvbd: "\u299D", angsph: "\u2222", angst: "\xC5", angzarr: "\u237C", Aogon: "\u0104", aogon: "\u0105", Aopf: "\u{1D538}", aopf: "\u{1D552}", apacir: "\u2A6F", ap: "\u2248", apE: "\u2A70", ape: "\u224A", apid: "\u224B", apos: "'", ApplyFunction: "\u2061", approx: "\u2248", approxeq: "\u224A", Aring: "\xC5", aring: "\xE5", Ascr: "\u{1D49C}", ascr: "\u{1D4B6}", Assign: "\u2254", ast: "*", asymp: "\u2248", asympeq: "\u224D", Atilde: "\xC3", atilde: "\xE3", Auml: "\xC4", auml: "\xE4", awconint: "\u2233", awint: "\u2A11", backcong: "\u224C", backepsilon: "\u03F6", backprime: "\u2035", backsim: "\u223D", backsimeq: "\u22CD", Backslash: "\u2216", Barv: "\u2AE7", barvee: "\u22BD", barwed: "\u2305", Barwed: "\u2306", barwedge: "\u2305", bbrk: "\u23B5", bbrktbrk: "\u23B6", bcong: "\u224C", Bcy: "\u0411", bcy: "\u0431", bdquo: "\u201E", becaus: "\u2235", because: "\u2235", Because: "\u2235", bemptyv: "\u29B0", bepsi: "\u03F6", bernou: "\u212C", Bernoullis: "\u212C", Beta: "\u0392", beta: "\u03B2", beth: "\u2136", between: "\u226C", Bfr: "\u{1D505}", bfr: "\u{1D51F}", bigcap: "\u22C2", bigcirc: "\u25EF", bigcup: "\u22C3", bigodot: "\u2A00", bigoplus: "\u2A01", bigotimes: "\u2A02", bigsqcup: "\u2A06", bigstar: "\u2605", bigtriangledown: "\u25BD", bigtriangleup: "\u25B3", biguplus: "\u2A04", bigvee: "\u22C1", bigwedge: "\u22C0", bkarow: "\u290D", blacklozenge: "\u29EB", blacksquare: "\u25AA", blacktriangle: "\u25B4", blacktriangledown: "\u25BE", blacktriangleleft: "\u25C2", blacktriangleright: "\u25B8", blank: "\u2423", blk12: "\u2592", blk14: "\u2591", blk34: "\u2593", block: "\u2588", bne: "=\u20E5", bnequiv: "\u2261\u20E5", bNot: "\u2AED", bnot: "\u2310", Bopf: "\u{1D539}", bopf: "\u{1D553}", bot: "\u22A5", bottom: "\u22A5", bowtie: "\u22C8", boxbox: "\u29C9", boxdl: "\u2510", boxdL: "\u2555", boxDl: "\u2556", boxDL: "\u2557", boxdr: "\u250C", boxdR: "\u2552", boxDr: "\u2553", boxDR: "\u2554", boxh: "\u2500", boxH: "\u2550", boxhd: "\u252C", boxHd: "\u2564", boxhD: "\u2565", boxHD: "\u2566", boxhu: "\u2534", boxHu: "\u2567", boxhU: "\u2568", boxHU: "\u2569", boxminus: "\u229F", boxplus: "\u229E", boxtimes: "\u22A0", boxul: "\u2518", boxuL: "\u255B", boxUl: "\u255C", boxUL: "\u255D", boxur: "\u2514", boxuR: "\u2558", boxUr: "\u2559", boxUR: "\u255A", boxv: "\u2502", boxV: "\u2551", boxvh: "\u253C", boxvH: "\u256A", boxVh: "\u256B", boxVH: "\u256C", boxvl: "\u2524", boxvL: "\u2561", boxVl: "\u2562", boxVL: "\u2563", boxvr: "\u251C", boxvR: "\u255E", boxVr: "\u255F", boxVR: "\u2560", bprime: "\u2035", breve: "\u02D8", Breve: "\u02D8", brvbar: "\xA6", bscr: "\u{1D4B7}", Bscr: "\u212C", bsemi: "\u204F", bsim: "\u223D", bsime: "\u22CD", bsolb: "\u29C5", bsol: "\\", bsolhsub: "\u27C8", bull: "\u2022", bullet: "\u2022", bump: "\u224E", bumpE: "\u2AAE", bumpe: "\u224F", Bumpeq: "\u224E", bumpeq: "\u224F", Cacute: "\u0106", cacute: "\u0107", capand: "\u2A44", capbrcup: "\u2A49", capcap: "\u2A4B", cap: "\u2229", Cap: "\u22D2", capcup: "\u2A47", capdot: "\u2A40", CapitalDifferentialD: "\u2145", caps: "\u2229\uFE00", caret: "\u2041", caron: "\u02C7", Cayleys: "\u212D", ccaps: "\u2A4D", Ccaron: "\u010C", ccaron: "\u010D", Ccedil: "\xC7", ccedil: "\xE7", Ccirc: "\u0108", ccirc: "\u0109", Cconint: "\u2230", ccups: "\u2A4C", ccupssm: "\u2A50", Cdot: "\u010A", cdot: "\u010B", cedil: "\xB8", Cedilla: "\xB8", cemptyv: "\u29B2", cent: "\xA2", centerdot: "\xB7", CenterDot: "\xB7", cfr: "\u{1D520}", Cfr: "\u212D", CHcy: "\u0427", chcy: "\u0447", check: "\u2713", checkmark: "\u2713", Chi: "\u03A7", chi: "\u03C7", circ: "\u02C6", circeq: "\u2257", circlearrowleft: "\u21BA", circlearrowright: "\u21BB", circledast: "\u229B", circledcirc: "\u229A", circleddash: "\u229D", CircleDot: "\u2299", circledR: "\xAE", circledS: "\u24C8", CircleMinus: "\u2296", CirclePlus: "\u2295", CircleTimes: "\u2297", cir: "\u25CB", cirE: "\u29C3", cire: "\u2257", cirfnint: "\u2A10", cirmid: "\u2AEF", cirscir: "\u29C2", ClockwiseContourIntegral: "\u2232", CloseCurlyDoubleQuote: "\u201D", CloseCurlyQuote: "\u2019", clubs: "\u2663", clubsuit: "\u2663", colon: ":", Colon: "\u2237", Colone: "\u2A74", colone: "\u2254", coloneq: "\u2254", comma: ",", commat: "@", comp: "\u2201", compfn: "\u2218", complement: "\u2201", complexes: "\u2102", cong: "\u2245", congdot: "\u2A6D", Congruent: "\u2261", conint: "\u222E", Conint: "\u222F", ContourIntegral: "\u222E", copf: "\u{1D554}", Copf: "\u2102", coprod: "\u2210", Coproduct: "\u2210", copy: "\xA9", COPY: "\xA9", copysr: "\u2117", CounterClockwiseContourIntegral: "\u2233", crarr: "\u21B5", cross: "\u2717", Cross: "\u2A2F", Cscr: "\u{1D49E}", cscr: "\u{1D4B8}", csub: "\u2ACF", csube: "\u2AD1", csup: "\u2AD0", csupe: "\u2AD2", ctdot: "\u22EF", cudarrl: "\u2938", cudarrr: "\u2935", cuepr: "\u22DE", cuesc: "\u22DF", cularr: "\u21B6", cularrp: "\u293D", cupbrcap: "\u2A48", cupcap: "\u2A46", CupCap: "\u224D", cup: "\u222A", Cup: "\u22D3", cupcup: "\u2A4A", cupdot: "\u228D", cupor: "\u2A45", cups: "\u222A\uFE00", curarr: "\u21B7", curarrm: "\u293C", curlyeqprec: "\u22DE", curlyeqsucc: "\u22DF", curlyvee: "\u22CE", curlywedge: "\u22CF", curren: "\xA4", curvearrowleft: "\u21B6", curvearrowright: "\u21B7", cuvee: "\u22CE", cuwed: "\u22CF", cwconint: "\u2232", cwint: "\u2231", cylcty: "\u232D", dagger: "\u2020", Dagger: "\u2021", daleth: "\u2138", darr: "\u2193", Darr: "\u21A1", dArr: "\u21D3", dash: "\u2010", Dashv: "\u2AE4", dashv: "\u22A3", dbkarow: "\u290F", dblac: "\u02DD", Dcaron: "\u010E", dcaron: "\u010F", Dcy: "\u0414", dcy: "\u0434", ddagger: "\u2021", ddarr: "\u21CA", DD: "\u2145", dd: "\u2146", DDotrahd: "\u2911", ddotseq: "\u2A77", deg: "\xB0", Del: "\u2207", Delta: "\u0394", delta: "\u03B4", demptyv: "\u29B1", dfisht: "\u297F", Dfr: "\u{1D507}", dfr: "\u{1D521}", dHar: "\u2965", dharl: "\u21C3", dharr: "\u21C2", DiacriticalAcute: "\xB4", DiacriticalDot: "\u02D9", DiacriticalDoubleAcute: "\u02DD", DiacriticalGrave: "`", DiacriticalTilde: "\u02DC", diam: "\u22C4", diamond: "\u22C4", Diamond: "\u22C4", diamondsuit: "\u2666", diams: "\u2666", die: "\xA8", DifferentialD: "\u2146", digamma: "\u03DD", disin: "\u22F2", div: "\xF7", divide: "\xF7", divideontimes: "\u22C7", divonx: "\u22C7", DJcy: "\u0402", djcy: "\u0452", dlcorn: "\u231E", dlcrop: "\u230D", dollar: "$", Dopf: "\u{1D53B}", dopf: "\u{1D555}", Dot: "\xA8", dot: "\u02D9", DotDot: "\u20DC", doteq: "\u2250", doteqdot: "\u2251", DotEqual: "\u2250", dotminus: "\u2238", dotplus: "\u2214", dotsquare: "\u22A1", doublebarwedge: "\u2306", DoubleContourIntegral: "\u222F", DoubleDot: "\xA8", DoubleDownArrow: "\u21D3", DoubleLeftArrow: "\u21D0", DoubleLeftRightArrow: "\u21D4", DoubleLeftTee: "\u2AE4", DoubleLongLeftArrow: "\u27F8", DoubleLongLeftRightArrow: "\u27FA", DoubleLongRightArrow: "\u27F9", DoubleRightArrow: "\u21D2", DoubleRightTee: "\u22A8", DoubleUpArrow: "\u21D1", DoubleUpDownArrow: "\u21D5", DoubleVerticalBar: "\u2225", DownArrowBar: "\u2913", downarrow: "\u2193", DownArrow: "\u2193", Downarrow: "\u21D3", DownArrowUpArrow: "\u21F5", DownBreve: "\u0311", downdownarrows: "\u21CA", downharpoonleft: "\u21C3", downharpoonright: "\u21C2", DownLeftRightVector: "\u2950", DownLeftTeeVector: "\u295E", DownLeftVectorBar: "\u2956", DownLeftVector: "\u21BD", DownRightTeeVector: "\u295F", DownRightVectorBar: "\u2957", DownRightVector: "\u21C1", DownTeeArrow: "\u21A7", DownTee: "\u22A4", drbkarow: "\u2910", drcorn: "\u231F", drcrop: "\u230C", Dscr: "\u{1D49F}", dscr: "\u{1D4B9}", DScy: "\u0405", dscy: "\u0455", dsol: "\u29F6", Dstrok: "\u0110", dstrok: "\u0111", dtdot: "\u22F1", dtri: "\u25BF", dtrif: "\u25BE", duarr: "\u21F5", duhar: "\u296F", dwangle: "\u29A6", DZcy: "\u040F", dzcy: "\u045F", dzigrarr: "\u27FF", Eacute: "\xC9", eacute: "\xE9", easter: "\u2A6E", Ecaron: "\u011A", ecaron: "\u011B", Ecirc: "\xCA", ecirc: "\xEA", ecir: "\u2256", ecolon: "\u2255", Ecy: "\u042D", ecy: "\u044D", eDDot: "\u2A77", Edot: "\u0116", edot: "\u0117", eDot: "\u2251", ee: "\u2147", efDot: "\u2252", Efr: "\u{1D508}", efr: "\u{1D522}", eg: "\u2A9A", Egrave: "\xC8", egrave: "\xE8", egs: "\u2A96", egsdot: "\u2A98", el: "\u2A99", Element: "\u2208", elinters: "\u23E7", ell: "\u2113", els: "\u2A95", elsdot: "\u2A97", Emacr: "\u0112", emacr: "\u0113", empty: "\u2205", emptyset: "\u2205", EmptySmallSquare: "\u25FB", emptyv: "\u2205", EmptyVerySmallSquare: "\u25AB", emsp13: "\u2004", emsp14: "\u2005", emsp: "\u2003", ENG: "\u014A", eng: "\u014B", ensp: "\u2002", Eogon: "\u0118", eogon: "\u0119", Eopf: "\u{1D53C}", eopf: "\u{1D556}", epar: "\u22D5", eparsl: "\u29E3", eplus: "\u2A71", epsi: "\u03B5", Epsilon: "\u0395", epsilon: "\u03B5", epsiv: "\u03F5", eqcirc: "\u2256", eqcolon: "\u2255", eqsim: "\u2242", eqslantgtr: "\u2A96", eqslantless: "\u2A95", Equal: "\u2A75", equals: "=", EqualTilde: "\u2242", equest: "\u225F", Equilibrium: "\u21CC", equiv: "\u2261", equivDD: "\u2A78", eqvparsl: "\u29E5", erarr: "\u2971", erDot: "\u2253", escr: "\u212F", Escr: "\u2130", esdot: "\u2250", Esim: "\u2A73", esim: "\u2242", Eta: "\u0397", eta: "\u03B7", ETH: "\xD0", eth: "\xF0", Euml: "\xCB", euml: "\xEB", euro: "\u20AC", excl: "!", exist: "\u2203", Exists: "\u2203", expectation: "\u2130", exponentiale: "\u2147", ExponentialE: "\u2147", fallingdotseq: "\u2252", Fcy: "\u0424", fcy: "\u0444", female: "\u2640", ffilig: "\uFB03", fflig: "\uFB00", ffllig: "\uFB04", Ffr: "\u{1D509}", ffr: "\u{1D523}", filig: "\uFB01", FilledSmallSquare: "\u25FC", FilledVerySmallSquare: "\u25AA", fjlig: "fj", flat: "\u266D", fllig: "\uFB02", fltns: "\u25B1", fnof: "\u0192", Fopf: "\u{1D53D}", fopf: "\u{1D557}", forall: "\u2200", ForAll: "\u2200", fork: "\u22D4", forkv: "\u2AD9", Fouriertrf: "\u2131", fpartint: "\u2A0D", frac12: "\xBD", frac13: "\u2153", frac14: "\xBC", frac15: "\u2155", frac16: "\u2159", frac18: "\u215B", frac23: "\u2154", frac25: "\u2156", frac34: "\xBE", frac35: "\u2157", frac38: "\u215C", frac45: "\u2158", frac56: "\u215A", frac58: "\u215D", frac78: "\u215E", frasl: "\u2044", frown: "\u2322", fscr: "\u{1D4BB}", Fscr: "\u2131", gacute: "\u01F5", Gamma: "\u0393", gamma: "\u03B3", Gammad: "\u03DC", gammad: "\u03DD", gap: "\u2A86", Gbreve: "\u011E", gbreve: "\u011F", Gcedil: "\u0122", Gcirc: "\u011C", gcirc: "\u011D", Gcy: "\u0413", gcy: "\u0433", Gdot: "\u0120", gdot: "\u0121", ge: "\u2265", gE: "\u2267", gEl: "\u2A8C", gel: "\u22DB", geq: "\u2265", geqq: "\u2267", geqslant: "\u2A7E", gescc: "\u2AA9", ges: "\u2A7E", gesdot: "\u2A80", gesdoto: "\u2A82", gesdotol: "\u2A84", gesl: "\u22DB\uFE00", gesles: "\u2A94", Gfr: "\u{1D50A}", gfr: "\u{1D524}", gg: "\u226B", Gg: "\u22D9", ggg: "\u22D9", gimel: "\u2137", GJcy: "\u0403", gjcy: "\u0453", gla: "\u2AA5", gl: "\u2277", glE: "\u2A92", glj: "\u2AA4", gnap: "\u2A8A", gnapprox: "\u2A8A", gne: "\u2A88", gnE: "\u2269", gneq: "\u2A88", gneqq: "\u2269", gnsim: "\u22E7", Gopf: "\u{1D53E}", gopf: "\u{1D558}", grave: "`", GreaterEqual: "\u2265", GreaterEqualLess: "\u22DB", GreaterFullEqual: "\u2267", GreaterGreater: "\u2AA2", GreaterLess: "\u2277", GreaterSlantEqual: "\u2A7E", GreaterTilde: "\u2273", Gscr: "\u{1D4A2}", gscr: "\u210A", gsim: "\u2273", gsime: "\u2A8E", gsiml: "\u2A90", gtcc: "\u2AA7", gtcir: "\u2A7A", gt: ">", GT: ">", Gt: "\u226B", gtdot: "\u22D7", gtlPar: "\u2995", gtquest: "\u2A7C", gtrapprox: "\u2A86", gtrarr: "\u2978", gtrdot: "\u22D7", gtreqless: "\u22DB", gtreqqless: "\u2A8C", gtrless: "\u2277", gtrsim: "\u2273", gvertneqq: "\u2269\uFE00", gvnE: "\u2269\uFE00", Hacek: "\u02C7", hairsp: "\u200A", half: "\xBD", hamilt: "\u210B", HARDcy: "\u042A", hardcy: "\u044A", harrcir: "\u2948", harr: "\u2194", hArr: "\u21D4", harrw: "\u21AD", Hat: "^", hbar: "\u210F", Hcirc: "\u0124", hcirc: "\u0125", hearts: "\u2665", heartsuit: "\u2665", hellip: "\u2026", hercon: "\u22B9", hfr: "\u{1D525}", Hfr: "\u210C", HilbertSpace: "\u210B", hksearow: "\u2925", hkswarow: "\u2926", hoarr: "\u21FF", homtht: "\u223B", hookleftarrow: "\u21A9", hookrightarrow: "\u21AA", hopf: "\u{1D559}", Hopf: "\u210D", horbar: "\u2015", HorizontalLine: "\u2500", hscr: "\u{1D4BD}", Hscr: "\u210B", hslash: "\u210F", Hstrok: "\u0126", hstrok: "\u0127", HumpDownHump: "\u224E", HumpEqual: "\u224F", hybull: "\u2043", hyphen: "\u2010", Iacute: "\xCD", iacute: "\xED", ic: "\u2063", Icirc: "\xCE", icirc: "\xEE", Icy: "\u0418", icy: "\u0438", Idot: "\u0130", IEcy: "\u0415", iecy: "\u0435", iexcl: "\xA1", iff: "\u21D4", ifr: "\u{1D526}", Ifr: "\u2111", Igrave: "\xCC", igrave: "\xEC", ii: "\u2148", iiiint: "\u2A0C", iiint: "\u222D", iinfin: "\u29DC", iiota: "\u2129", IJlig: "\u0132", ijlig: "\u0133", Imacr: "\u012A", imacr: "\u012B", image: "\u2111", ImaginaryI: "\u2148", imagline: "\u2110", imagpart: "\u2111", imath: "\u0131", Im: "\u2111", imof: "\u22B7", imped: "\u01B5", Implies: "\u21D2", incare: "\u2105", in: "\u2208", infin: "\u221E", infintie: "\u29DD", inodot: "\u0131", intcal: "\u22BA", int: "\u222B", Int: "\u222C", integers: "\u2124", Integral: "\u222B", intercal: "\u22BA", Intersection: "\u22C2", intlarhk: "\u2A17", intprod: "\u2A3C", InvisibleComma: "\u2063", InvisibleTimes: "\u2062", IOcy: "\u0401", iocy: "\u0451", Iogon: "\u012E", iogon: "\u012F", Iopf: "\u{1D540}", iopf: "\u{1D55A}", Iota: "\u0399", iota: "\u03B9", iprod: "\u2A3C", iquest: "\xBF", iscr: "\u{1D4BE}", Iscr: "\u2110", isin: "\u2208", isindot: "\u22F5", isinE: "\u22F9", isins: "\u22F4", isinsv: "\u22F3", isinv: "\u2208", it: "\u2062", Itilde: "\u0128", itilde: "\u0129", Iukcy: "\u0406", iukcy: "\u0456", Iuml: "\xCF", iuml: "\xEF", Jcirc: "\u0134", jcirc: "\u0135", Jcy: "\u0419", jcy: "\u0439", Jfr: "\u{1D50D}", jfr: "\u{1D527}", jmath: "\u0237", Jopf: "\u{1D541}", jopf: "\u{1D55B}", Jscr: "\u{1D4A5}", jscr: "\u{1D4BF}", Jsercy: "\u0408", jsercy: "\u0458", Jukcy: "\u0404", jukcy: "\u0454", Kappa: "\u039A", kappa: "\u03BA", kappav: "\u03F0", Kcedil: "\u0136", kcedil: "\u0137", Kcy: "\u041A", kcy: "\u043A", Kfr: "\u{1D50E}", kfr: "\u{1D528}", kgreen: "\u0138", KHcy: "\u0425", khcy: "\u0445", KJcy: "\u040C", kjcy: "\u045C", Kopf: "\u{1D542}", kopf: "\u{1D55C}", Kscr: "\u{1D4A6}", kscr: "\u{1D4C0}", lAarr: "\u21DA", Lacute: "\u0139", lacute: "\u013A", laemptyv: "\u29B4", lagran: "\u2112", Lambda: "\u039B", lambda: "\u03BB", lang: "\u27E8", Lang: "\u27EA", langd: "\u2991", langle: "\u27E8", lap: "\u2A85", Laplacetrf: "\u2112", laquo: "\xAB", larrb: "\u21E4", larrbfs: "\u291F", larr: "\u2190", Larr: "\u219E", lArr: "\u21D0", larrfs: "\u291D", larrhk: "\u21A9", larrlp: "\u21AB", larrpl: "\u2939", larrsim: "\u2973", larrtl: "\u21A2", latail: "\u2919", lAtail: "\u291B", lat: "\u2AAB", late: "\u2AAD", lates: "\u2AAD\uFE00", lbarr: "\u290C", lBarr: "\u290E", lbbrk: "\u2772", lbrace: "{", lbrack: "[", lbrke: "\u298B", lbrksld: "\u298F", lbrkslu: "\u298D", Lcaron: "\u013D", lcaron: "\u013E", Lcedil: "\u013B", lcedil: "\u013C", lceil: "\u2308", lcub: "{", Lcy: "\u041B", lcy: "\u043B", ldca: "\u2936", ldquo: "\u201C", ldquor: "\u201E", ldrdhar: "\u2967", ldrushar: "\u294B", ldsh: "\u21B2", le: "\u2264", lE: "\u2266", LeftAngleBracket: "\u27E8", LeftArrowBar: "\u21E4", leftarrow: "\u2190", LeftArrow: "\u2190", Leftarrow: "\u21D0", LeftArrowRightArrow: "\u21C6", leftarrowtail: "\u21A2", LeftCeiling: "\u2308", LeftDoubleBracket: "\u27E6", LeftDownTeeVector: "\u2961", LeftDownVectorBar: "\u2959", LeftDownVector: "\u21C3", LeftFloor: "\u230A", leftharpoondown: "\u21BD", leftharpoonup: "\u21BC", leftleftarrows: "\u21C7", leftrightarrow: "\u2194", LeftRightArrow: "\u2194", Leftrightarrow: "\u21D4", leftrightarrows: "\u21C6", leftrightharpoons: "\u21CB", leftrightsquigarrow: "\u21AD", LeftRightVector: "\u294E", LeftTeeArrow: "\u21A4", LeftTee: "\u22A3", LeftTeeVector: "\u295A", leftthreetimes: "\u22CB", LeftTriangleBar: "\u29CF", LeftTriangle: "\u22B2", LeftTriangleEqual: "\u22B4", LeftUpDownVector: "\u2951", LeftUpTeeVector: "\u2960", LeftUpVectorBar: "\u2958", LeftUpVector: "\u21BF", LeftVectorBar: "\u2952", LeftVector: "\u21BC", lEg: "\u2A8B", leg: "\u22DA", leq: "\u2264", leqq: "\u2266", leqslant: "\u2A7D", lescc: "\u2AA8", les: "\u2A7D", lesdot: "\u2A7F", lesdoto: "\u2A81", lesdotor: "\u2A83", lesg: "\u22DA\uFE00", lesges: "\u2A93", lessapprox: "\u2A85", lessdot: "\u22D6", lesseqgtr: "\u22DA", lesseqqgtr: "\u2A8B", LessEqualGreater: "\u22DA", LessFullEqual: "\u2266", LessGreater: "\u2276", lessgtr: "\u2276", LessLess: "\u2AA1", lesssim: "\u2272", LessSlantEqual: "\u2A7D", LessTilde: "\u2272", lfisht: "\u297C", lfloor: "\u230A", Lfr: "\u{1D50F}", lfr: "\u{1D529}", lg: "\u2276", lgE: "\u2A91", lHar: "\u2962", lhard: "\u21BD", lharu: "\u21BC", lharul: "\u296A", lhblk: "\u2584", LJcy: "\u0409", ljcy: "\u0459", llarr: "\u21C7", ll: "\u226A", Ll: "\u22D8", llcorner: "\u231E", Lleftarrow: "\u21DA", llhard: "\u296B", lltri: "\u25FA", Lmidot: "\u013F", lmidot: "\u0140", lmoustache: "\u23B0", lmoust: "\u23B0", lnap: "\u2A89", lnapprox: "\u2A89", lne: "\u2A87", lnE: "\u2268", lneq: "\u2A87", lneqq: "\u2268", lnsim: "\u22E6", loang: "\u27EC", loarr: "\u21FD", lobrk: "\u27E6", longleftarrow: "\u27F5", LongLeftArrow: "\u27F5", Longleftarrow: "\u27F8", longleftrightarrow: "\u27F7", LongLeftRightArrow: "\u27F7", Longleftrightarrow: "\u27FA", longmapsto: "\u27FC", longrightarrow: "\u27F6", LongRightArrow: "\u27F6", Longrightarrow: "\u27F9", looparrowleft: "\u21AB", looparrowright: "\u21AC", lopar: "\u2985", Lopf: "\u{1D543}", lopf: "\u{1D55D}", loplus: "\u2A2D", lotimes: "\u2A34", lowast: "\u2217", lowbar: "_", LowerLeftArrow: "\u2199", LowerRightArrow: "\u2198", loz: "\u25CA", lozenge: "\u25CA", lozf: "\u29EB", lpar: "(", lparlt: "\u2993", lrarr: "\u21C6", lrcorner: "\u231F", lrhar: "\u21CB", lrhard: "\u296D", lrm: "\u200E", lrtri: "\u22BF", lsaquo: "\u2039", lscr: "\u{1D4C1}", Lscr: "\u2112", lsh: "\u21B0", Lsh: "\u21B0", lsim: "\u2272", lsime: "\u2A8D", lsimg: "\u2A8F", lsqb: "[", lsquo: "\u2018", lsquor: "\u201A", Lstrok: "\u0141", lstrok: "\u0142", ltcc: "\u2AA6", ltcir: "\u2A79", lt: "<", LT: "<", Lt: "\u226A", ltdot: "\u22D6", lthree: "\u22CB", ltimes: "\u22C9", ltlarr: "\u2976", ltquest: "\u2A7B", ltri: "\u25C3", ltrie: "\u22B4", ltrif: "\u25C2", ltrPar: "\u2996", lurdshar: "\u294A", luruhar: "\u2966", lvertneqq: "\u2268\uFE00", lvnE: "\u2268\uFE00", macr: "\xAF", male: "\u2642", malt: "\u2720", maltese: "\u2720", Map: "\u2905", map: "\u21A6", mapsto: "\u21A6", mapstodown: "\u21A7", mapstoleft: "\u21A4", mapstoup: "\u21A5", marker: "\u25AE", mcomma: "\u2A29", Mcy: "\u041C", mcy: "\u043C", mdash: "\u2014", mDDot: "\u223A", measuredangle: "\u2221", MediumSpace: "\u205F", Mellintrf: "\u2133", Mfr: "\u{1D510}", mfr: "\u{1D52A}", mho: "\u2127", micro: "\xB5", midast: "*", midcir: "\u2AF0", mid: "\u2223", middot: "\xB7", minusb: "\u229F", minus: "\u2212", minusd: "\u2238", minusdu: "\u2A2A", MinusPlus: "\u2213", mlcp: "\u2ADB", mldr: "\u2026", mnplus: "\u2213", models: "\u22A7", Mopf: "\u{1D544}", mopf: "\u{1D55E}", mp: "\u2213", mscr: "\u{1D4C2}", Mscr: "\u2133", mstpos: "\u223E", Mu: "\u039C", mu: "\u03BC", multimap: "\u22B8", mumap: "\u22B8", nabla: "\u2207", Nacute: "\u0143", nacute: "\u0144", nang: "\u2220\u20D2", nap: "\u2249", napE: "\u2A70\u0338", napid: "\u224B\u0338", napos: "\u0149", napprox: "\u2249", natural: "\u266E", naturals: "\u2115", natur: "\u266E", nbsp: "\xA0", nbump: "\u224E\u0338", nbumpe: "\u224F\u0338", ncap: "\u2A43", Ncaron: "\u0147", ncaron: "\u0148", Ncedil: "\u0145", ncedil: "\u0146", ncong: "\u2247", ncongdot: "\u2A6D\u0338", ncup: "\u2A42", Ncy: "\u041D", ncy: "\u043D", ndash: "\u2013", nearhk: "\u2924", nearr: "\u2197", neArr: "\u21D7", nearrow: "\u2197", ne: "\u2260", nedot: "\u2250\u0338", NegativeMediumSpace: "\u200B", NegativeThickSpace: "\u200B", NegativeThinSpace: "\u200B", NegativeVeryThinSpace: "\u200B", nequiv: "\u2262", nesear: "\u2928", nesim: "\u2242\u0338", NestedGreaterGreater: "\u226B", NestedLessLess: "\u226A", NewLine: "\n", nexist: "\u2204", nexists: "\u2204", Nfr: "\u{1D511}", nfr: "\u{1D52B}", ngE: "\u2267\u0338", nge: "\u2271", ngeq: "\u2271", ngeqq: "\u2267\u0338", ngeqslant: "\u2A7E\u0338", nges: "\u2A7E\u0338", nGg: "\u22D9\u0338", ngsim: "\u2275", nGt: "\u226B\u20D2", ngt: "\u226F", ngtr: "\u226F", nGtv: "\u226B\u0338", nharr: "\u21AE", nhArr: "\u21CE", nhpar: "\u2AF2", ni: "\u220B", nis: "\u22FC", nisd: "\u22FA", niv: "\u220B", NJcy: "\u040A", njcy: "\u045A", nlarr: "\u219A", nlArr: "\u21CD", nldr: "\u2025", nlE: "\u2266\u0338", nle: "\u2270", nleftarrow: "\u219A", nLeftarrow: "\u21CD", nleftrightarrow: "\u21AE", nLeftrightarrow: "\u21CE", nleq: "\u2270", nleqq: "\u2266\u0338", nleqslant: "\u2A7D\u0338", nles: "\u2A7D\u0338", nless: "\u226E", nLl: "\u22D8\u0338", nlsim: "\u2274", nLt: "\u226A\u20D2", nlt: "\u226E", nltri: "\u22EA", nltrie: "\u22EC", nLtv: "\u226A\u0338", nmid: "\u2224", NoBreak: "\u2060", NonBreakingSpace: "\xA0", nopf: "\u{1D55F}", Nopf: "\u2115", Not: "\u2AEC", not: "\xAC", NotCongruent: "\u2262", NotCupCap: "\u226D", NotDoubleVerticalBar: "\u2226", NotElement: "\u2209", NotEqual: "\u2260", NotEqualTilde: "\u2242\u0338", NotExists: "\u2204", NotGreater: "\u226F", NotGreaterEqual: "\u2271", NotGreaterFullEqual: "\u2267\u0338", NotGreaterGreater: "\u226B\u0338", NotGreaterLess: "\u2279", NotGreaterSlantEqual: "\u2A7E\u0338", NotGreaterTilde: "\u2275", NotHumpDownHump: "\u224E\u0338", NotHumpEqual: "\u224F\u0338", notin: "\u2209", notindot: "\u22F5\u0338", notinE: "\u22F9\u0338", notinva: "\u2209", notinvb: "\u22F7", notinvc: "\u22F6", NotLeftTriangleBar: "\u29CF\u0338", NotLeftTriangle: "\u22EA", NotLeftTriangleEqual: "\u22EC", NotLess: "\u226E", NotLessEqual: "\u2270", NotLessGreater: "\u2278", NotLessLess: "\u226A\u0338", NotLessSlantEqual: "\u2A7D\u0338", NotLessTilde: "\u2274", NotNestedGreaterGreater: "\u2AA2\u0338", NotNestedLessLess: "\u2AA1\u0338", notni: "\u220C", notniva: "\u220C", notnivb: "\u22FE", notnivc: "\u22FD", NotPrecedes: "\u2280", NotPrecedesEqual: "\u2AAF\u0338", NotPrecedesSlantEqual: "\u22E0", NotReverseElement: "\u220C", NotRightTriangleBar: "\u29D0\u0338", NotRightTriangle: "\u22EB", NotRightTriangleEqual: "\u22ED", NotSquareSubset: "\u228F\u0338", NotSquareSubsetEqual: "\u22E2", NotSquareSuperset: "\u2290\u0338", NotSquareSupersetEqual: "\u22E3", NotSubset: "\u2282\u20D2", NotSubsetEqual: "\u2288", NotSucceeds: "\u2281", NotSucceedsEqual: "\u2AB0\u0338", NotSucceedsSlantEqual: "\u22E1", NotSucceedsTilde: "\u227F\u0338", NotSuperset: "\u2283\u20D2", NotSupersetEqual: "\u2289", NotTilde: "\u2241", NotTildeEqual: "\u2244", NotTildeFullEqual: "\u2247", NotTildeTilde: "\u2249", NotVerticalBar: "\u2224", nparallel: "\u2226", npar: "\u2226", nparsl: "\u2AFD\u20E5", npart: "\u2202\u0338", npolint: "\u2A14", npr: "\u2280", nprcue: "\u22E0", nprec: "\u2280", npreceq: "\u2AAF\u0338", npre: "\u2AAF\u0338", nrarrc: "\u2933\u0338", nrarr: "\u219B", nrArr: "\u21CF", nrarrw: "\u219D\u0338", nrightarrow: "\u219B", nRightarrow: "\u21CF", nrtri: "\u22EB", nrtrie: "\u22ED", nsc: "\u2281", nsccue: "\u22E1", nsce: "\u2AB0\u0338", Nscr: "\u{1D4A9}", nscr: "\u{1D4C3}", nshortmid: "\u2224", nshortparallel: "\u2226", nsim: "\u2241", nsime: "\u2244", nsimeq: "\u2244", nsmid: "\u2224", nspar: "\u2226", nsqsube: "\u22E2", nsqsupe: "\u22E3", nsub: "\u2284", nsubE: "\u2AC5\u0338", nsube: "\u2288", nsubset: "\u2282\u20D2", nsubseteq: "\u2288", nsubseteqq: "\u2AC5\u0338", nsucc: "\u2281", nsucceq: "\u2AB0\u0338", nsup: "\u2285", nsupE: "\u2AC6\u0338", nsupe: "\u2289", nsupset: "\u2283\u20D2", nsupseteq: "\u2289", nsupseteqq: "\u2AC6\u0338", ntgl: "\u2279", Ntilde: "\xD1", ntilde: "\xF1", ntlg: "\u2278", ntriangleleft: "\u22EA", ntrianglelefteq: "\u22EC", ntriangleright: "\u22EB", ntrianglerighteq: "\u22ED", Nu: "\u039D", nu: "\u03BD", num: "#", numero: "\u2116", numsp: "\u2007", nvap: "\u224D\u20D2", nvdash: "\u22AC", nvDash: "\u22AD", nVdash: "\u22AE", nVDash: "\u22AF", nvge: "\u2265\u20D2", nvgt: ">\u20D2", nvHarr: "\u2904", nvinfin: "\u29DE", nvlArr: "\u2902", nvle: "\u2264\u20D2", nvlt: "<\u20D2", nvltrie: "\u22B4\u20D2", nvrArr: "\u2903", nvrtrie: "\u22B5\u20D2", nvsim: "\u223C\u20D2", nwarhk: "\u2923", nwarr: "\u2196", nwArr: "\u21D6", nwarrow: "\u2196", nwnear: "\u2927", Oacute: "\xD3", oacute: "\xF3", oast: "\u229B", Ocirc: "\xD4", ocirc: "\xF4", ocir: "\u229A", Ocy: "\u041E", ocy: "\u043E", odash: "\u229D", Odblac: "\u0150", odblac: "\u0151", odiv: "\u2A38", odot: "\u2299", odsold: "\u29BC", OElig: "\u0152", oelig: "\u0153", ofcir: "\u29BF", Ofr: "\u{1D512}", ofr: "\u{1D52C}", ogon: "\u02DB", Ograve: "\xD2", ograve: "\xF2", ogt: "\u29C1", ohbar: "\u29B5", ohm: "\u03A9", oint: "\u222E", olarr: "\u21BA", olcir: "\u29BE", olcross: "\u29BB", oline: "\u203E", olt: "\u29C0", Omacr: "\u014C", omacr: "\u014D", Omega: "\u03A9", omega: "\u03C9", Omicron: "\u039F", omicron: "\u03BF", omid: "\u29B6", ominus: "\u2296", Oopf: "\u{1D546}", oopf: "\u{1D560}", opar: "\u29B7", OpenCurlyDoubleQuote: "\u201C", OpenCurlyQuote: "\u2018", operp: "\u29B9", oplus: "\u2295", orarr: "\u21BB", Or: "\u2A54", or: "\u2228", ord: "\u2A5D", order: "\u2134", orderof: "\u2134", ordf: "\xAA", ordm: "\xBA", origof: "\u22B6", oror: "\u2A56", orslope: "\u2A57", orv: "\u2A5B", oS: "\u24C8", Oscr: "\u{1D4AA}", oscr: "\u2134", Oslash: "\xD8", oslash: "\xF8", osol: "\u2298", Otilde: "\xD5", otilde: "\xF5", otimesas: "\u2A36", Otimes: "\u2A37", otimes: "\u2297", Ouml: "\xD6", ouml: "\xF6", ovbar: "\u233D", OverBar: "\u203E", OverBrace: "\u23DE", OverBracket: "\u23B4", OverParenthesis: "\u23DC", para: "\xB6", parallel: "\u2225", par: "\u2225", parsim: "\u2AF3", parsl: "\u2AFD", part: "\u2202", PartialD: "\u2202", Pcy: "\u041F", pcy: "\u043F", percnt: "%", period: ".", permil: "\u2030", perp: "\u22A5", pertenk: "\u2031", Pfr: "\u{1D513}", pfr: "\u{1D52D}", Phi: "\u03A6", phi: "\u03C6", phiv: "\u03D5", phmmat: "\u2133", phone: "\u260E", Pi: "\u03A0", pi: "\u03C0", pitchfork: "\u22D4", piv: "\u03D6", planck: "\u210F", planckh: "\u210E", plankv: "\u210F", plusacir: "\u2A23", plusb: "\u229E", pluscir: "\u2A22", plus: "+", plusdo: "\u2214", plusdu: "\u2A25", pluse: "\u2A72", PlusMinus: "\xB1", plusmn: "\xB1", plussim: "\u2A26", plustwo: "\u2A27", pm: "\xB1", Poincareplane: "\u210C", pointint: "\u2A15", popf: "\u{1D561}", Popf: "\u2119", pound: "\xA3", prap: "\u2AB7", Pr: "\u2ABB", pr: "\u227A", prcue: "\u227C", precapprox: "\u2AB7", prec: "\u227A", preccurlyeq: "\u227C", Precedes: "\u227A", PrecedesEqual: "\u2AAF", PrecedesSlantEqual: "\u227C", PrecedesTilde: "\u227E", preceq: "\u2AAF", precnapprox: "\u2AB9", precneqq: "\u2AB5", precnsim: "\u22E8", pre: "\u2AAF", prE: "\u2AB3", precsim: "\u227E", prime: "\u2032", Prime: "\u2033", primes: "\u2119", prnap: "\u2AB9", prnE: "\u2AB5", prnsim: "\u22E8", prod: "\u220F", Product: "\u220F", profalar: "\u232E", profline: "\u2312", profsurf: "\u2313", prop: "\u221D", Proportional: "\u221D", Proportion: "\u2237", propto: "\u221D", prsim: "\u227E", prurel: "\u22B0", Pscr: "\u{1D4AB}", pscr: "\u{1D4C5}", Psi: "\u03A8", psi: "\u03C8", puncsp: "\u2008", Qfr: "\u{1D514}", qfr: "\u{1D52E}", qint: "\u2A0C", qopf: "\u{1D562}", Qopf: "\u211A", qprime: "\u2057", Qscr: "\u{1D4AC}", qscr: "\u{1D4C6}", quaternions: "\u210D", quatint: "\u2A16", quest: "?", questeq: "\u225F", quot: '"', QUOT: '"', rAarr: "\u21DB", race: "\u223D\u0331", Racute: "\u0154", racute: "\u0155", radic: "\u221A", raemptyv: "\u29B3", rang: "\u27E9", Rang: "\u27EB", rangd: "\u2992", range: "\u29A5", rangle: "\u27E9", raquo: "\xBB", rarrap: "\u2975", rarrb: "\u21E5", rarrbfs: "\u2920", rarrc: "\u2933", rarr: "\u2192", Rarr: "\u21A0", rArr: "\u21D2", rarrfs: "\u291E", rarrhk: "\u21AA", rarrlp: "\u21AC", rarrpl: "\u2945", rarrsim: "\u2974", Rarrtl: "\u2916", rarrtl: "\u21A3", rarrw: "\u219D", ratail: "\u291A", rAtail: "\u291C", ratio: "\u2236", rationals: "\u211A", rbarr: "\u290D", rBarr: "\u290F", RBarr: "\u2910", rbbrk: "\u2773", rbrace: "}", rbrack: "]", rbrke: "\u298C", rbrksld: "\u298E", rbrkslu: "\u2990", Rcaron: "\u0158", rcaron: "\u0159", Rcedil: "\u0156", rcedil: "\u0157", rceil: "\u2309", rcub: "}", Rcy: "\u0420", rcy: "\u0440", rdca: "\u2937", rdldhar: "\u2969", rdquo: "\u201D", rdquor: "\u201D", rdsh: "\u21B3", real: "\u211C", realine: "\u211B", realpart: "\u211C", reals: "\u211D", Re: "\u211C", rect: "\u25AD", reg: "\xAE", REG: "\xAE", ReverseElement: "\u220B", ReverseEquilibrium: "\u21CB", ReverseUpEquilibrium: "\u296F", rfisht: "\u297D", rfloor: "\u230B", rfr: "\u{1D52F}", Rfr: "\u211C", rHar: "\u2964", rhard: "\u21C1", rharu: "\u21C0", rharul: "\u296C", Rho: "\u03A1", rho: "\u03C1", rhov: "\u03F1", RightAngleBracket: "\u27E9", RightArrowBar: "\u21E5", rightarrow: "\u2192", RightArrow: "\u2192", Rightarrow: "\u21D2", RightArrowLeftArrow: "\u21C4", rightarrowtail: "\u21A3", RightCeiling: "\u2309", RightDoubleBracket: "\u27E7", RightDownTeeVector: "\u295D", RightDownVectorBar: "\u2955", RightDownVector: "\u21C2", RightFloor: "\u230B", rightharpoondown: "\u21C1", rightharpoonup: "\u21C0", rightleftarrows: "\u21C4", rightleftharpoons: "\u21CC", rightrightarrows: "\u21C9", rightsquigarrow: "\u219D", RightTeeArrow: "\u21A6", RightTee: "\u22A2", RightTeeVector: "\u295B", rightthreetimes: "\u22CC", RightTriangleBar: "\u29D0", RightTriangle: "\u22B3", RightTriangleEqual: "\u22B5", RightUpDownVector: "\u294F", RightUpTeeVector: "\u295C", RightUpVectorBar: "\u2954", RightUpVector: "\u21BE", RightVectorBar: "\u2953", RightVector: "\u21C0", ring: "\u02DA", risingdotseq: "\u2253", rlarr: "\u21C4", rlhar: "\u21CC", rlm: "\u200F", rmoustache: "\u23B1", rmoust: "\u23B1", rnmid: "\u2AEE", roang: "\u27ED", roarr: "\u21FE", robrk: "\u27E7", ropar: "\u2986", ropf: "\u{1D563}", Ropf: "\u211D", roplus: "\u2A2E", rotimes: "\u2A35", RoundImplies: "\u2970", rpar: ")", rpargt: "\u2994", rppolint: "\u2A12", rrarr: "\u21C9", Rrightarrow: "\u21DB", rsaquo: "\u203A", rscr: "\u{1D4C7}", Rscr: "\u211B", rsh: "\u21B1", Rsh: "\u21B1", rsqb: "]", rsquo: "\u2019", rsquor: "\u2019", rthree: "\u22CC", rtimes: "\u22CA", rtri: "\u25B9", rtrie: "\u22B5", rtrif: "\u25B8", rtriltri: "\u29CE", RuleDelayed: "\u29F4", ruluhar: "\u2968", rx: "\u211E", Sacute: "\u015A", sacute: "\u015B", sbquo: "\u201A", scap: "\u2AB8", Scaron: "\u0160", scaron: "\u0161", Sc: "\u2ABC", sc: "\u227B", sccue: "\u227D", sce: "\u2AB0", scE: "\u2AB4", Scedil: "\u015E", scedil: "\u015F", Scirc: "\u015C", scirc: "\u015D", scnap: "\u2ABA", scnE: "\u2AB6", scnsim: "\u22E9", scpolint: "\u2A13", scsim: "\u227F", Scy: "\u0421", scy: "\u0441", sdotb: "\u22A1", sdot: "\u22C5", sdote: "\u2A66", searhk: "\u2925", searr: "\u2198", seArr: "\u21D8", searrow: "\u2198", sect: "\xA7", semi: ";", seswar: "\u2929", setminus: "\u2216", setmn: "\u2216", sext: "\u2736", Sfr: "\u{1D516}", sfr: "\u{1D530}", sfrown: "\u2322", sharp: "\u266F", SHCHcy: "\u0429", shchcy: "\u0449", SHcy: "\u0428", shcy: "\u0448", ShortDownArrow: "\u2193", ShortLeftArrow: "\u2190", shortmid: "\u2223", shortparallel: "\u2225", ShortRightArrow: "\u2192", ShortUpArrow: "\u2191", shy: "\xAD", Sigma: "\u03A3", sigma: "\u03C3", sigmaf: "\u03C2", sigmav: "\u03C2", sim: "\u223C", simdot: "\u2A6A", sime: "\u2243", simeq: "\u2243", simg: "\u2A9E", simgE: "\u2AA0", siml: "\u2A9D", simlE: "\u2A9F", simne: "\u2246", simplus: "\u2A24", simrarr: "\u2972", slarr: "\u2190", SmallCircle: "\u2218", smallsetminus: "\u2216", smashp: "\u2A33", smeparsl: "\u29E4", smid: "\u2223", smile: "\u2323", smt: "\u2AAA", smte: "\u2AAC", smtes: "\u2AAC\uFE00", SOFTcy: "\u042C", softcy: "\u044C", solbar: "\u233F", solb: "\u29C4", sol: "/", Sopf: "\u{1D54A}", sopf: "\u{1D564}", spades: "\u2660", spadesuit: "\u2660", spar: "\u2225", sqcap: "\u2293", sqcaps: "\u2293\uFE00", sqcup: "\u2294", sqcups: "\u2294\uFE00", Sqrt: "\u221A", sqsub: "\u228F", sqsube: "\u2291", sqsubset: "\u228F", sqsubseteq: "\u2291", sqsup: "\u2290", sqsupe: "\u2292", sqsupset: "\u2290", sqsupseteq: "\u2292", square: "\u25A1", Square: "\u25A1", SquareIntersection: "\u2293", SquareSubset: "\u228F", SquareSubsetEqual: "\u2291", SquareSuperset: "\u2290", SquareSupersetEqual: "\u2292", SquareUnion: "\u2294", squarf: "\u25AA", squ: "\u25A1", squf: "\u25AA", srarr: "\u2192", Sscr: "\u{1D4AE}", sscr: "\u{1D4C8}", ssetmn: "\u2216", ssmile: "\u2323", sstarf: "\u22C6", Star: "\u22C6", star: "\u2606", starf: "\u2605", straightepsilon: "\u03F5", straightphi: "\u03D5", strns: "\xAF", sub: "\u2282", Sub: "\u22D0", subdot: "\u2ABD", subE: "\u2AC5", sube: "\u2286", subedot: "\u2AC3", submult: "\u2AC1", subnE: "\u2ACB", subne: "\u228A", subplus: "\u2ABF", subrarr: "\u2979", subset: "\u2282", Subset: "\u22D0", subseteq: "\u2286", subseteqq: "\u2AC5", SubsetEqual: "\u2286", subsetneq: "\u228A", subsetneqq: "\u2ACB", subsim: "\u2AC7", subsub: "\u2AD5", subsup: "\u2AD3", succapprox: "\u2AB8", succ: "\u227B", succcurlyeq: "\u227D", Succeeds: "\u227B", SucceedsEqual: "\u2AB0", SucceedsSlantEqual: "\u227D", SucceedsTilde: "\u227F", succeq: "\u2AB0", succnapprox: "\u2ABA", succneqq: "\u2AB6", succnsim: "\u22E9", succsim: "\u227F", SuchThat: "\u220B", sum: "\u2211", Sum: "\u2211", sung: "\u266A", sup1: "\xB9", sup2: "\xB2", sup3: "\xB3", sup: "\u2283", Sup: "\u22D1", supdot: "\u2ABE", supdsub: "\u2AD8", supE: "\u2AC6", supe: "\u2287", supedot: "\u2AC4", Superset: "\u2283", SupersetEqual: "\u2287", suphsol: "\u27C9", suphsub: "\u2AD7", suplarr: "\u297B", supmult: "\u2AC2", supnE: "\u2ACC", supne: "\u228B", supplus: "\u2AC0", supset: "\u2283", Supset: "\u22D1", supseteq: "\u2287", supseteqq: "\u2AC6", supsetneq: "\u228B", supsetneqq: "\u2ACC", supsim: "\u2AC8", supsub: "\u2AD4", supsup: "\u2AD6", swarhk: "\u2926", swarr: "\u2199", swArr: "\u21D9", swarrow: "\u2199", swnwar: "\u292A", szlig: "\xDF", Tab: "	", target: "\u2316", Tau: "\u03A4", tau: "\u03C4", tbrk: "\u23B4", Tcaron: "\u0164", tcaron: "\u0165", Tcedil: "\u0162", tcedil: "\u0163", Tcy: "\u0422", tcy: "\u0442", tdot: "\u20DB", telrec: "\u2315", Tfr: "\u{1D517}", tfr: "\u{1D531}", there4: "\u2234", therefore: "\u2234", Therefore: "\u2234", Theta: "\u0398", theta: "\u03B8", thetasym: "\u03D1", thetav: "\u03D1", thickapprox: "\u2248", thicksim: "\u223C", ThickSpace: "\u205F\u200A", ThinSpace: "\u2009", thinsp: "\u2009", thkap: "\u2248", thksim: "\u223C", THORN: "\xDE", thorn: "\xFE", tilde: "\u02DC", Tilde: "\u223C", TildeEqual: "\u2243", TildeFullEqual: "\u2245", TildeTilde: "\u2248", timesbar: "\u2A31", timesb: "\u22A0", times: "\xD7", timesd: "\u2A30", tint: "\u222D", toea: "\u2928", topbot: "\u2336", topcir: "\u2AF1", top: "\u22A4", Topf: "\u{1D54B}", topf: "\u{1D565}", topfork: "\u2ADA", tosa: "\u2929", tprime: "\u2034", trade: "\u2122", TRADE: "\u2122", triangle: "\u25B5", triangledown: "\u25BF", triangleleft: "\u25C3", trianglelefteq: "\u22B4", triangleq: "\u225C", triangleright: "\u25B9", trianglerighteq: "\u22B5", tridot: "\u25EC", trie: "\u225C", triminus: "\u2A3A", TripleDot: "\u20DB", triplus: "\u2A39", trisb: "\u29CD", tritime: "\u2A3B", trpezium: "\u23E2", Tscr: "\u{1D4AF}", tscr: "\u{1D4C9}", TScy: "\u0426", tscy: "\u0446", TSHcy: "\u040B", tshcy: "\u045B", Tstrok: "\u0166", tstrok: "\u0167", twixt: "\u226C", twoheadleftarrow: "\u219E", twoheadrightarrow: "\u21A0", Uacute: "\xDA", uacute: "\xFA", uarr: "\u2191", Uarr: "\u219F", uArr: "\u21D1", Uarrocir: "\u2949", Ubrcy: "\u040E", ubrcy: "\u045E", Ubreve: "\u016C", ubreve: "\u016D", Ucirc: "\xDB", ucirc: "\xFB", Ucy: "\u0423", ucy: "\u0443", udarr: "\u21C5", Udblac: "\u0170", udblac: "\u0171", udhar: "\u296E", ufisht: "\u297E", Ufr: "\u{1D518}", ufr: "\u{1D532}", Ugrave: "\xD9", ugrave: "\xF9", uHar: "\u2963", uharl: "\u21BF", uharr: "\u21BE", uhblk: "\u2580", ulcorn: "\u231C", ulcorner: "\u231C", ulcrop: "\u230F", ultri: "\u25F8", Umacr: "\u016A", umacr: "\u016B", uml: "\xA8", UnderBar: "_", UnderBrace: "\u23DF", UnderBracket: "\u23B5", UnderParenthesis: "\u23DD", Union: "\u22C3", UnionPlus: "\u228E", Uogon: "\u0172", uogon: "\u0173", Uopf: "\u{1D54C}", uopf: "\u{1D566}", UpArrowBar: "\u2912", uparrow: "\u2191", UpArrow: "\u2191", Uparrow: "\u21D1", UpArrowDownArrow: "\u21C5", updownarrow: "\u2195", UpDownArrow: "\u2195", Updownarrow: "\u21D5", UpEquilibrium: "\u296E", upharpoonleft: "\u21BF", upharpoonright: "\u21BE", uplus: "\u228E", UpperLeftArrow: "\u2196", UpperRightArrow: "\u2197", upsi: "\u03C5", Upsi: "\u03D2", upsih: "\u03D2", Upsilon: "\u03A5", upsilon: "\u03C5", UpTeeArrow: "\u21A5", UpTee: "\u22A5", upuparrows: "\u21C8", urcorn: "\u231D", urcorner: "\u231D", urcrop: "\u230E", Uring: "\u016E", uring: "\u016F", urtri: "\u25F9", Uscr: "\u{1D4B0}", uscr: "\u{1D4CA}", utdot: "\u22F0", Utilde: "\u0168", utilde: "\u0169", utri: "\u25B5", utrif: "\u25B4", uuarr: "\u21C8", Uuml: "\xDC", uuml: "\xFC", uwangle: "\u29A7", vangrt: "\u299C", varepsilon: "\u03F5", varkappa: "\u03F0", varnothing: "\u2205", varphi: "\u03D5", varpi: "\u03D6", varpropto: "\u221D", varr: "\u2195", vArr: "\u21D5", varrho: "\u03F1", varsigma: "\u03C2", varsubsetneq: "\u228A\uFE00", varsubsetneqq: "\u2ACB\uFE00", varsupsetneq: "\u228B\uFE00", varsupsetneqq: "\u2ACC\uFE00", vartheta: "\u03D1", vartriangleleft: "\u22B2", vartriangleright: "\u22B3", vBar: "\u2AE8", Vbar: "\u2AEB", vBarv: "\u2AE9", Vcy: "\u0412", vcy: "\u0432", vdash: "\u22A2", vDash: "\u22A8", Vdash: "\u22A9", VDash: "\u22AB", Vdashl: "\u2AE6", veebar: "\u22BB", vee: "\u2228", Vee: "\u22C1", veeeq: "\u225A", vellip: "\u22EE", verbar: "|", Verbar: "\u2016", vert: "|", Vert: "\u2016", VerticalBar: "\u2223", VerticalLine: "|", VerticalSeparator: "\u2758", VerticalTilde: "\u2240", VeryThinSpace: "\u200A", Vfr: "\u{1D519}", vfr: "\u{1D533}", vltri: "\u22B2", vnsub: "\u2282\u20D2", vnsup: "\u2283\u20D2", Vopf: "\u{1D54D}", vopf: "\u{1D567}", vprop: "\u221D", vrtri: "\u22B3", Vscr: "\u{1D4B1}", vscr: "\u{1D4CB}", vsubnE: "\u2ACB\uFE00", vsubne: "\u228A\uFE00", vsupnE: "\u2ACC\uFE00", vsupne: "\u228B\uFE00", Vvdash: "\u22AA", vzigzag: "\u299A", Wcirc: "\u0174", wcirc: "\u0175", wedbar: "\u2A5F", wedge: "\u2227", Wedge: "\u22C0", wedgeq: "\u2259", weierp: "\u2118", Wfr: "\u{1D51A}", wfr: "\u{1D534}", Wopf: "\u{1D54E}", wopf: "\u{1D568}", wp: "\u2118", wr: "\u2240", wreath: "\u2240", Wscr: "\u{1D4B2}", wscr: "\u{1D4CC}", xcap: "\u22C2", xcirc: "\u25EF", xcup: "\u22C3", xdtri: "\u25BD", Xfr: "\u{1D51B}", xfr: "\u{1D535}", xharr: "\u27F7", xhArr: "\u27FA", Xi: "\u039E", xi: "\u03BE", xlarr: "\u27F5", xlArr: "\u27F8", xmap: "\u27FC", xnis: "\u22FB", xodot: "\u2A00", Xopf: "\u{1D54F}", xopf: "\u{1D569}", xoplus: "\u2A01", xotime: "\u2A02", xrarr: "\u27F6", xrArr: "\u27F9", Xscr: "\u{1D4B3}", xscr: "\u{1D4CD}", xsqcup: "\u2A06", xuplus: "\u2A04", xutri: "\u25B3", xvee: "\u22C1", xwedge: "\u22C0", Yacute: "\xDD", yacute: "\xFD", YAcy: "\u042F", yacy: "\u044F", Ycirc: "\u0176", ycirc: "\u0177", Ycy: "\u042B", ycy: "\u044B", yen: "\xA5", Yfr: "\u{1D51C}", yfr: "\u{1D536}", YIcy: "\u0407", yicy: "\u0457", Yopf: "\u{1D550}", yopf: "\u{1D56A}", Yscr: "\u{1D4B4}", yscr: "\u{1D4CE}", YUcy: "\u042E", yucy: "\u044E", yuml: "\xFF", Yuml: "\u0178", Zacute: "\u0179", zacute: "\u017A", Zcaron: "\u017D", zcaron: "\u017E", Zcy: "\u0417", zcy: "\u0437", Zdot: "\u017B", zdot: "\u017C", zeetrf: "\u2128", ZeroWidthSpace: "\u200B", Zeta: "\u0396", zeta: "\u03B6", zfr: "\u{1D537}", Zfr: "\u2128", ZHcy: "\u0416", zhcy: "\u0436", zigrarr: "\u21DD", zopf: "\u{1D56B}", Zopf: "\u2124", Zscr: "\u{1D4B5}", zscr: "\u{1D4CF}", zwj: "\u200D", zwnj: "\u200C" };
    }
  });

  // node_modules/entities/maps/legacy.json
  var require_legacy = __commonJS({
    "node_modules/entities/maps/legacy.json"(exports, module) {
      module.exports = { Aacute: "\xC1", aacute: "\xE1", Acirc: "\xC2", acirc: "\xE2", acute: "\xB4", AElig: "\xC6", aelig: "\xE6", Agrave: "\xC0", agrave: "\xE0", amp: "&", AMP: "&", Aring: "\xC5", aring: "\xE5", Atilde: "\xC3", atilde: "\xE3", Auml: "\xC4", auml: "\xE4", brvbar: "\xA6", Ccedil: "\xC7", ccedil: "\xE7", cedil: "\xB8", cent: "\xA2", copy: "\xA9", COPY: "\xA9", curren: "\xA4", deg: "\xB0", divide: "\xF7", Eacute: "\xC9", eacute: "\xE9", Ecirc: "\xCA", ecirc: "\xEA", Egrave: "\xC8", egrave: "\xE8", ETH: "\xD0", eth: "\xF0", Euml: "\xCB", euml: "\xEB", frac12: "\xBD", frac14: "\xBC", frac34: "\xBE", gt: ">", GT: ">", Iacute: "\xCD", iacute: "\xED", Icirc: "\xCE", icirc: "\xEE", iexcl: "\xA1", Igrave: "\xCC", igrave: "\xEC", iquest: "\xBF", Iuml: "\xCF", iuml: "\xEF", laquo: "\xAB", lt: "<", LT: "<", macr: "\xAF", micro: "\xB5", middot: "\xB7", nbsp: "\xA0", not: "\xAC", Ntilde: "\xD1", ntilde: "\xF1", Oacute: "\xD3", oacute: "\xF3", Ocirc: "\xD4", ocirc: "\xF4", Ograve: "\xD2", ograve: "\xF2", ordf: "\xAA", ordm: "\xBA", Oslash: "\xD8", oslash: "\xF8", Otilde: "\xD5", otilde: "\xF5", Ouml: "\xD6", ouml: "\xF6", para: "\xB6", plusmn: "\xB1", pound: "\xA3", quot: '"', QUOT: '"', raquo: "\xBB", reg: "\xAE", REG: "\xAE", sect: "\xA7", shy: "\xAD", sup1: "\xB9", sup2: "\xB2", sup3: "\xB3", szlig: "\xDF", THORN: "\xDE", thorn: "\xFE", times: "\xD7", Uacute: "\xDA", uacute: "\xFA", Ucirc: "\xDB", ucirc: "\xFB", Ugrave: "\xD9", ugrave: "\xF9", uml: "\xA8", Uuml: "\xDC", uuml: "\xFC", Yacute: "\xDD", yacute: "\xFD", yen: "\xA5", yuml: "\xFF" };
    }
  });

  // node_modules/entities/maps/xml.json
  var require_xml = __commonJS({
    "node_modules/entities/maps/xml.json"(exports, module) {
      module.exports = { amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' };
    }
  });

  // node_modules/htmlparser2/lib/Tokenizer.js
  var require_Tokenizer = __commonJS({
    "node_modules/htmlparser2/lib/Tokenizer.js"(exports, module) {
      init_esbuild_process_shim();
      module.exports = Tokenizer;
      var decodeCodePoint = require_decode_codepoint();
      var entityMap = require_entities();
      var legacyMap = require_legacy();
      var xmlMap = require_xml();
      var i = 0;
      var TEXT = i++;
      var BEFORE_TAG_NAME = i++;
      var IN_TAG_NAME = i++;
      var IN_SELF_CLOSING_TAG = i++;
      var BEFORE_CLOSING_TAG_NAME = i++;
      var IN_CLOSING_TAG_NAME = i++;
      var AFTER_CLOSING_TAG_NAME = i++;
      var BEFORE_ATTRIBUTE_NAME = i++;
      var IN_ATTRIBUTE_NAME = i++;
      var AFTER_ATTRIBUTE_NAME = i++;
      var BEFORE_ATTRIBUTE_VALUE = i++;
      var IN_ATTRIBUTE_VALUE_DQ = i++;
      var IN_ATTRIBUTE_VALUE_SQ = i++;
      var IN_ATTRIBUTE_VALUE_NQ = i++;
      var BEFORE_DECLARATION = i++;
      var IN_DECLARATION = i++;
      var IN_PROCESSING_INSTRUCTION = i++;
      var BEFORE_COMMENT = i++;
      var IN_COMMENT = i++;
      var AFTER_COMMENT_1 = i++;
      var AFTER_COMMENT_2 = i++;
      var BEFORE_CDATA_1 = i++;
      var BEFORE_CDATA_2 = i++;
      var BEFORE_CDATA_3 = i++;
      var BEFORE_CDATA_4 = i++;
      var BEFORE_CDATA_5 = i++;
      var BEFORE_CDATA_6 = i++;
      var IN_CDATA = i++;
      var AFTER_CDATA_1 = i++;
      var AFTER_CDATA_2 = i++;
      var BEFORE_SPECIAL = i++;
      var BEFORE_SPECIAL_END = i++;
      var BEFORE_SCRIPT_1 = i++;
      var BEFORE_SCRIPT_2 = i++;
      var BEFORE_SCRIPT_3 = i++;
      var BEFORE_SCRIPT_4 = i++;
      var BEFORE_SCRIPT_5 = i++;
      var AFTER_SCRIPT_1 = i++;
      var AFTER_SCRIPT_2 = i++;
      var AFTER_SCRIPT_3 = i++;
      var AFTER_SCRIPT_4 = i++;
      var AFTER_SCRIPT_5 = i++;
      var BEFORE_STYLE_1 = i++;
      var BEFORE_STYLE_2 = i++;
      var BEFORE_STYLE_3 = i++;
      var BEFORE_STYLE_4 = i++;
      var AFTER_STYLE_1 = i++;
      var AFTER_STYLE_2 = i++;
      var AFTER_STYLE_3 = i++;
      var AFTER_STYLE_4 = i++;
      var BEFORE_ENTITY = i++;
      var BEFORE_NUMERIC_ENTITY = i++;
      var IN_NAMED_ENTITY = i++;
      var IN_NUMERIC_ENTITY = i++;
      var IN_HEX_ENTITY = i++;
      var j = 0;
      var SPECIAL_NONE = j++;
      var SPECIAL_SCRIPT = j++;
      var SPECIAL_STYLE = j++;
      function whitespace(c) {
        return c === " " || c === "\n" || c === "	" || c === "\f" || c === "\r";
      }
      function ifElseState(upper, SUCCESS, FAILURE) {
        var lower = upper.toLowerCase();
        if (upper === lower) {
          return function(c) {
            if (c === lower) {
              this._state = SUCCESS;
            } else {
              this._state = FAILURE;
              this._index--;
            }
          };
        } else {
          return function(c) {
            if (c === lower || c === upper) {
              this._state = SUCCESS;
            } else {
              this._state = FAILURE;
              this._index--;
            }
          };
        }
      }
      function consumeSpecialNameChar(upper, NEXT_STATE) {
        var lower = upper.toLowerCase();
        return function(c) {
          if (c === lower || c === upper) {
            this._state = NEXT_STATE;
          } else {
            this._state = IN_TAG_NAME;
            this._index--;
          }
        };
      }
      function Tokenizer(options, cbs) {
        this._state = TEXT;
        this._buffer = "";
        this._sectionStart = 0;
        this._index = 0;
        this._bufferOffset = 0;
        this._baseState = TEXT;
        this._special = SPECIAL_NONE;
        this._cbs = cbs;
        this._running = true;
        this._ended = false;
        this._xmlMode = !!(options && options.xmlMode);
        this._decodeEntities = !!(options && options.decodeEntities);
      }
      Tokenizer.prototype._stateText = function(c) {
        if (c === "<") {
          if (this._index > this._sectionStart) {
            this._cbs.ontext(this._getSection());
          }
          this._state = BEFORE_TAG_NAME;
          this._sectionStart = this._index;
        } else if (this._decodeEntities && this._special === SPECIAL_NONE && c === "&") {
          if (this._index > this._sectionStart) {
            this._cbs.ontext(this._getSection());
          }
          this._baseState = TEXT;
          this._state = BEFORE_ENTITY;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateBeforeTagName = function(c) {
        if (c === "/") {
          this._state = BEFORE_CLOSING_TAG_NAME;
        } else if (c === "<") {
          this._cbs.ontext(this._getSection());
          this._sectionStart = this._index;
        } else if (c === ">" || this._special !== SPECIAL_NONE || whitespace(c)) {
          this._state = TEXT;
        } else if (c === "!") {
          this._state = BEFORE_DECLARATION;
          this._sectionStart = this._index + 1;
        } else if (c === "?") {
          this._state = IN_PROCESSING_INSTRUCTION;
          this._sectionStart = this._index + 1;
        } else {
          this._state = !this._xmlMode && (c === "s" || c === "S") ? BEFORE_SPECIAL : IN_TAG_NAME;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateInTagName = function(c) {
        if (c === "/" || c === ">" || whitespace(c)) {
          this._emitToken("onopentagname");
          this._state = BEFORE_ATTRIBUTE_NAME;
          this._index--;
        }
      };
      Tokenizer.prototype._stateBeforeCloseingTagName = function(c) {
        if (whitespace(c)) ;
        else if (c === ">") {
          this._state = TEXT;
        } else if (this._special !== SPECIAL_NONE) {
          if (c === "s" || c === "S") {
            this._state = BEFORE_SPECIAL_END;
          } else {
            this._state = TEXT;
            this._index--;
          }
        } else {
          this._state = IN_CLOSING_TAG_NAME;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateInCloseingTagName = function(c) {
        if (c === ">" || whitespace(c)) {
          this._emitToken("onclosetag");
          this._state = AFTER_CLOSING_TAG_NAME;
          this._index--;
        }
      };
      Tokenizer.prototype._stateAfterCloseingTagName = function(c) {
        if (c === ">") {
          this._state = TEXT;
          this._sectionStart = this._index + 1;
        }
      };
      Tokenizer.prototype._stateBeforeAttributeName = function(c) {
        if (c === ">") {
          this._cbs.onopentagend();
          this._state = TEXT;
          this._sectionStart = this._index + 1;
        } else if (c === "/") {
          this._state = IN_SELF_CLOSING_TAG;
        } else if (!whitespace(c)) {
          this._state = IN_ATTRIBUTE_NAME;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateInSelfClosingTag = function(c) {
        if (c === ">") {
          this._cbs.onselfclosingtag();
          this._state = TEXT;
          this._sectionStart = this._index + 1;
        } else if (!whitespace(c)) {
          this._state = BEFORE_ATTRIBUTE_NAME;
          this._index--;
        }
      };
      Tokenizer.prototype._stateInAttributeName = function(c) {
        if (c === "=" || c === "/" || c === ">" || whitespace(c)) {
          this._cbs.onattribname(this._getSection());
          this._sectionStart = -1;
          this._state = AFTER_ATTRIBUTE_NAME;
          this._index--;
        }
      };
      Tokenizer.prototype._stateAfterAttributeName = function(c) {
        if (c === "=") {
          this._state = BEFORE_ATTRIBUTE_VALUE;
        } else if (c === "/" || c === ">") {
          this._cbs.onattribend();
          this._state = BEFORE_ATTRIBUTE_NAME;
          this._index--;
        } else if (!whitespace(c)) {
          this._cbs.onattribend();
          this._state = IN_ATTRIBUTE_NAME;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateBeforeAttributeValue = function(c) {
        if (c === '"') {
          this._state = IN_ATTRIBUTE_VALUE_DQ;
          this._sectionStart = this._index + 1;
        } else if (c === "'") {
          this._state = IN_ATTRIBUTE_VALUE_SQ;
          this._sectionStart = this._index + 1;
        } else if (!whitespace(c)) {
          this._state = IN_ATTRIBUTE_VALUE_NQ;
          this._sectionStart = this._index;
          this._index--;
        }
      };
      Tokenizer.prototype._stateInAttributeValueDoubleQuotes = function(c) {
        if (c === '"') {
          this._emitToken("onattribdata");
          this._cbs.onattribend();
          this._state = BEFORE_ATTRIBUTE_NAME;
        } else if (this._decodeEntities && c === "&") {
          this._emitToken("onattribdata");
          this._baseState = this._state;
          this._state = BEFORE_ENTITY;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateInAttributeValueSingleQuotes = function(c) {
        if (c === "'") {
          this._emitToken("onattribdata");
          this._cbs.onattribend();
          this._state = BEFORE_ATTRIBUTE_NAME;
        } else if (this._decodeEntities && c === "&") {
          this._emitToken("onattribdata");
          this._baseState = this._state;
          this._state = BEFORE_ENTITY;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateInAttributeValueNoQuotes = function(c) {
        if (whitespace(c) || c === ">") {
          this._emitToken("onattribdata");
          this._cbs.onattribend();
          this._state = BEFORE_ATTRIBUTE_NAME;
          this._index--;
        } else if (this._decodeEntities && c === "&") {
          this._emitToken("onattribdata");
          this._baseState = this._state;
          this._state = BEFORE_ENTITY;
          this._sectionStart = this._index;
        }
      };
      Tokenizer.prototype._stateBeforeDeclaration = function(c) {
        this._state = c === "[" ? BEFORE_CDATA_1 : c === "-" ? BEFORE_COMMENT : IN_DECLARATION;
      };
      Tokenizer.prototype._stateInDeclaration = function(c) {
        if (c === ">") {
          this._cbs.ondeclaration(this._getSection());
          this._state = TEXT;
          this._sectionStart = this._index + 1;
        }
      };
      Tokenizer.prototype._stateInProcessingInstruction = function(c) {
        if (c === ">") {
          this._cbs.onprocessinginstruction(this._getSection());
          this._state = TEXT;
          this._sectionStart = this._index + 1;
        }
      };
      Tokenizer.prototype._stateBeforeComment = function(c) {
        if (c === "-") {
          this._state = IN_COMMENT;
          this._sectionStart = this._index + 1;
        } else {
          this._state = IN_DECLARATION;
        }
      };
      Tokenizer.prototype._stateInComment = function(c) {
        if (c === "-") this._state = AFTER_COMMENT_1;
      };
      Tokenizer.prototype._stateAfterComment1 = function(c) {
        if (c === "-") {
          this._state = AFTER_COMMENT_2;
        } else {
          this._state = IN_COMMENT;
        }
      };
      Tokenizer.prototype._stateAfterComment2 = function(c) {
        if (c === ">") {
          this._cbs.oncomment(
            this._buffer.substring(this._sectionStart, this._index - 2)
          );
          this._state = TEXT;
          this._sectionStart = this._index + 1;
        } else if (c !== "-") {
          this._state = IN_COMMENT;
        }
      };
      Tokenizer.prototype._stateBeforeCdata1 = ifElseState(
        "C",
        BEFORE_CDATA_2,
        IN_DECLARATION
      );
      Tokenizer.prototype._stateBeforeCdata2 = ifElseState(
        "D",
        BEFORE_CDATA_3,
        IN_DECLARATION
      );
      Tokenizer.prototype._stateBeforeCdata3 = ifElseState(
        "A",
        BEFORE_CDATA_4,
        IN_DECLARATION
      );
      Tokenizer.prototype._stateBeforeCdata4 = ifElseState(
        "T",
        BEFORE_CDATA_5,
        IN_DECLARATION
      );
      Tokenizer.prototype._stateBeforeCdata5 = ifElseState(
        "A",
        BEFORE_CDATA_6,
        IN_DECLARATION
      );
      Tokenizer.prototype._stateBeforeCdata6 = function(c) {
        if (c === "[") {
          this._state = IN_CDATA;
          this._sectionStart = this._index + 1;
        } else {
          this._state = IN_DECLARATION;
          this._index--;
        }
      };
      Tokenizer.prototype._stateInCdata = function(c) {
        if (c === "]") this._state = AFTER_CDATA_1;
      };
      Tokenizer.prototype._stateAfterCdata1 = function(c) {
        if (c === "]") this._state = AFTER_CDATA_2;
        else this._state = IN_CDATA;
      };
      Tokenizer.prototype._stateAfterCdata2 = function(c) {
        if (c === ">") {
          this._cbs.oncdata(
            this._buffer.substring(this._sectionStart, this._index - 2)
          );
          this._state = TEXT;
          this._sectionStart = this._index + 1;
        } else if (c !== "]") {
          this._state = IN_CDATA;
        }
      };
      Tokenizer.prototype._stateBeforeSpecial = function(c) {
        if (c === "c" || c === "C") {
          this._state = BEFORE_SCRIPT_1;
        } else if (c === "t" || c === "T") {
          this._state = BEFORE_STYLE_1;
        } else {
          this._state = IN_TAG_NAME;
          this._index--;
        }
      };
      Tokenizer.prototype._stateBeforeSpecialEnd = function(c) {
        if (this._special === SPECIAL_SCRIPT && (c === "c" || c === "C")) {
          this._state = AFTER_SCRIPT_1;
        } else if (this._special === SPECIAL_STYLE && (c === "t" || c === "T")) {
          this._state = AFTER_STYLE_1;
        } else this._state = TEXT;
      };
      Tokenizer.prototype._stateBeforeScript1 = consumeSpecialNameChar(
        "R",
        BEFORE_SCRIPT_2
      );
      Tokenizer.prototype._stateBeforeScript2 = consumeSpecialNameChar(
        "I",
        BEFORE_SCRIPT_3
      );
      Tokenizer.prototype._stateBeforeScript3 = consumeSpecialNameChar(
        "P",
        BEFORE_SCRIPT_4
      );
      Tokenizer.prototype._stateBeforeScript4 = consumeSpecialNameChar(
        "T",
        BEFORE_SCRIPT_5
      );
      Tokenizer.prototype._stateBeforeScript5 = function(c) {
        if (c === "/" || c === ">" || whitespace(c)) {
          this._special = SPECIAL_SCRIPT;
        }
        this._state = IN_TAG_NAME;
        this._index--;
      };
      Tokenizer.prototype._stateAfterScript1 = ifElseState("R", AFTER_SCRIPT_2, TEXT);
      Tokenizer.prototype._stateAfterScript2 = ifElseState("I", AFTER_SCRIPT_3, TEXT);
      Tokenizer.prototype._stateAfterScript3 = ifElseState("P", AFTER_SCRIPT_4, TEXT);
      Tokenizer.prototype._stateAfterScript4 = ifElseState("T", AFTER_SCRIPT_5, TEXT);
      Tokenizer.prototype._stateAfterScript5 = function(c) {
        if (c === ">" || whitespace(c)) {
          this._special = SPECIAL_NONE;
          this._state = IN_CLOSING_TAG_NAME;
          this._sectionStart = this._index - 6;
          this._index--;
        } else this._state = TEXT;
      };
      Tokenizer.prototype._stateBeforeStyle1 = consumeSpecialNameChar(
        "Y",
        BEFORE_STYLE_2
      );
      Tokenizer.prototype._stateBeforeStyle2 = consumeSpecialNameChar(
        "L",
        BEFORE_STYLE_3
      );
      Tokenizer.prototype._stateBeforeStyle3 = consumeSpecialNameChar(
        "E",
        BEFORE_STYLE_4
      );
      Tokenizer.prototype._stateBeforeStyle4 = function(c) {
        if (c === "/" || c === ">" || whitespace(c)) {
          this._special = SPECIAL_STYLE;
        }
        this._state = IN_TAG_NAME;
        this._index--;
      };
      Tokenizer.prototype._stateAfterStyle1 = ifElseState("Y", AFTER_STYLE_2, TEXT);
      Tokenizer.prototype._stateAfterStyle2 = ifElseState("L", AFTER_STYLE_3, TEXT);
      Tokenizer.prototype._stateAfterStyle3 = ifElseState("E", AFTER_STYLE_4, TEXT);
      Tokenizer.prototype._stateAfterStyle4 = function(c) {
        if (c === ">" || whitespace(c)) {
          this._special = SPECIAL_NONE;
          this._state = IN_CLOSING_TAG_NAME;
          this._sectionStart = this._index - 5;
          this._index--;
        } else this._state = TEXT;
      };
      Tokenizer.prototype._stateBeforeEntity = ifElseState(
        "#",
        BEFORE_NUMERIC_ENTITY,
        IN_NAMED_ENTITY
      );
      Tokenizer.prototype._stateBeforeNumericEntity = ifElseState(
        "X",
        IN_HEX_ENTITY,
        IN_NUMERIC_ENTITY
      );
      Tokenizer.prototype._parseNamedEntityStrict = function() {
        if (this._sectionStart + 1 < this._index) {
          var entity = this._buffer.substring(
            this._sectionStart + 1,
            this._index
          ), map2 = this._xmlMode ? xmlMap : entityMap;
          if (map2.hasOwnProperty(entity)) {
            this._emitPartial(map2[entity]);
            this._sectionStart = this._index + 1;
          }
        }
      };
      Tokenizer.prototype._parseLegacyEntity = function() {
        var start = this._sectionStart + 1, limit = this._index - start;
        if (limit > 6) limit = 6;
        while (limit >= 2) {
          var entity = this._buffer.substr(start, limit);
          if (legacyMap.hasOwnProperty(entity)) {
            this._emitPartial(legacyMap[entity]);
            this._sectionStart += limit + 1;
            return;
          } else {
            limit--;
          }
        }
      };
      Tokenizer.prototype._stateInNamedEntity = function(c) {
        if (c === ";") {
          this._parseNamedEntityStrict();
          if (this._sectionStart + 1 < this._index && !this._xmlMode) {
            this._parseLegacyEntity();
          }
          this._state = this._baseState;
        } else if ((c < "a" || c > "z") && (c < "A" || c > "Z") && (c < "0" || c > "9")) {
          if (this._xmlMode) ;
          else if (this._sectionStart + 1 === this._index) ;
          else if (this._baseState !== TEXT) {
            if (c !== "=") {
              this._parseNamedEntityStrict();
            }
          } else {
            this._parseLegacyEntity();
          }
          this._state = this._baseState;
          this._index--;
        }
      };
      Tokenizer.prototype._decodeNumericEntity = function(offset, base) {
        var sectionStart = this._sectionStart + offset;
        if (sectionStart !== this._index) {
          var entity = this._buffer.substring(sectionStart, this._index);
          var parsed = parseInt(entity, base);
          this._emitPartial(decodeCodePoint(parsed));
          this._sectionStart = this._index;
        } else {
          this._sectionStart--;
        }
        this._state = this._baseState;
      };
      Tokenizer.prototype._stateInNumericEntity = function(c) {
        if (c === ";") {
          this._decodeNumericEntity(2, 10);
          this._sectionStart++;
        } else if (c < "0" || c > "9") {
          if (!this._xmlMode) {
            this._decodeNumericEntity(2, 10);
          } else {
            this._state = this._baseState;
          }
          this._index--;
        }
      };
      Tokenizer.prototype._stateInHexEntity = function(c) {
        if (c === ";") {
          this._decodeNumericEntity(3, 16);
          this._sectionStart++;
        } else if ((c < "a" || c > "f") && (c < "A" || c > "F") && (c < "0" || c > "9")) {
          if (!this._xmlMode) {
            this._decodeNumericEntity(3, 16);
          } else {
            this._state = this._baseState;
          }
          this._index--;
        }
      };
      Tokenizer.prototype._cleanup = function() {
        if (this._sectionStart < 0) {
          this._buffer = "";
          this._bufferOffset += this._index;
          this._index = 0;
        } else if (this._running) {
          if (this._state === TEXT) {
            if (this._sectionStart !== this._index) {
              this._cbs.ontext(this._buffer.substr(this._sectionStart));
            }
            this._buffer = "";
            this._bufferOffset += this._index;
            this._index = 0;
          } else if (this._sectionStart === this._index) {
            this._buffer = "";
            this._bufferOffset += this._index;
            this._index = 0;
          } else {
            this._buffer = this._buffer.substr(this._sectionStart);
            this._index -= this._sectionStart;
            this._bufferOffset += this._sectionStart;
          }
          this._sectionStart = 0;
        }
      };
      Tokenizer.prototype.write = function(chunk2) {
        if (this._ended) this._cbs.onerror(Error(".write() after done!"));
        this._buffer += chunk2;
        this._parse();
      };
      Tokenizer.prototype._parse = function() {
        while (this._index < this._buffer.length && this._running) {
          var c = this._buffer.charAt(this._index);
          if (this._state === TEXT) {
            this._stateText(c);
          } else if (this._state === BEFORE_TAG_NAME) {
            this._stateBeforeTagName(c);
          } else if (this._state === IN_TAG_NAME) {
            this._stateInTagName(c);
          } else if (this._state === BEFORE_CLOSING_TAG_NAME) {
            this._stateBeforeCloseingTagName(c);
          } else if (this._state === IN_CLOSING_TAG_NAME) {
            this._stateInCloseingTagName(c);
          } else if (this._state === AFTER_CLOSING_TAG_NAME) {
            this._stateAfterCloseingTagName(c);
          } else if (this._state === IN_SELF_CLOSING_TAG) {
            this._stateInSelfClosingTag(c);
          } else if (this._state === BEFORE_ATTRIBUTE_NAME) {
            this._stateBeforeAttributeName(c);
          } else if (this._state === IN_ATTRIBUTE_NAME) {
            this._stateInAttributeName(c);
          } else if (this._state === AFTER_ATTRIBUTE_NAME) {
            this._stateAfterAttributeName(c);
          } else if (this._state === BEFORE_ATTRIBUTE_VALUE) {
            this._stateBeforeAttributeValue(c);
          } else if (this._state === IN_ATTRIBUTE_VALUE_DQ) {
            this._stateInAttributeValueDoubleQuotes(c);
          } else if (this._state === IN_ATTRIBUTE_VALUE_SQ) {
            this._stateInAttributeValueSingleQuotes(c);
          } else if (this._state === IN_ATTRIBUTE_VALUE_NQ) {
            this._stateInAttributeValueNoQuotes(c);
          } else if (this._state === BEFORE_DECLARATION) {
            this._stateBeforeDeclaration(c);
          } else if (this._state === IN_DECLARATION) {
            this._stateInDeclaration(c);
          } else if (this._state === IN_PROCESSING_INSTRUCTION) {
            this._stateInProcessingInstruction(c);
          } else if (this._state === BEFORE_COMMENT) {
            this._stateBeforeComment(c);
          } else if (this._state === IN_COMMENT) {
            this._stateInComment(c);
          } else if (this._state === AFTER_COMMENT_1) {
            this._stateAfterComment1(c);
          } else if (this._state === AFTER_COMMENT_2) {
            this._stateAfterComment2(c);
          } else if (this._state === BEFORE_CDATA_1) {
            this._stateBeforeCdata1(c);
          } else if (this._state === BEFORE_CDATA_2) {
            this._stateBeforeCdata2(c);
          } else if (this._state === BEFORE_CDATA_3) {
            this._stateBeforeCdata3(c);
          } else if (this._state === BEFORE_CDATA_4) {
            this._stateBeforeCdata4(c);
          } else if (this._state === BEFORE_CDATA_5) {
            this._stateBeforeCdata5(c);
          } else if (this._state === BEFORE_CDATA_6) {
            this._stateBeforeCdata6(c);
          } else if (this._state === IN_CDATA) {
            this._stateInCdata(c);
          } else if (this._state === AFTER_CDATA_1) {
            this._stateAfterCdata1(c);
          } else if (this._state === AFTER_CDATA_2) {
            this._stateAfterCdata2(c);
          } else if (this._state === BEFORE_SPECIAL) {
            this._stateBeforeSpecial(c);
          } else if (this._state === BEFORE_SPECIAL_END) {
            this._stateBeforeSpecialEnd(c);
          } else if (this._state === BEFORE_SCRIPT_1) {
            this._stateBeforeScript1(c);
          } else if (this._state === BEFORE_SCRIPT_2) {
            this._stateBeforeScript2(c);
          } else if (this._state === BEFORE_SCRIPT_3) {
            this._stateBeforeScript3(c);
          } else if (this._state === BEFORE_SCRIPT_4) {
            this._stateBeforeScript4(c);
          } else if (this._state === BEFORE_SCRIPT_5) {
            this._stateBeforeScript5(c);
          } else if (this._state === AFTER_SCRIPT_1) {
            this._stateAfterScript1(c);
          } else if (this._state === AFTER_SCRIPT_2) {
            this._stateAfterScript2(c);
          } else if (this._state === AFTER_SCRIPT_3) {
            this._stateAfterScript3(c);
          } else if (this._state === AFTER_SCRIPT_4) {
            this._stateAfterScript4(c);
          } else if (this._state === AFTER_SCRIPT_5) {
            this._stateAfterScript5(c);
          } else if (this._state === BEFORE_STYLE_1) {
            this._stateBeforeStyle1(c);
          } else if (this._state === BEFORE_STYLE_2) {
            this._stateBeforeStyle2(c);
          } else if (this._state === BEFORE_STYLE_3) {
            this._stateBeforeStyle3(c);
          } else if (this._state === BEFORE_STYLE_4) {
            this._stateBeforeStyle4(c);
          } else if (this._state === AFTER_STYLE_1) {
            this._stateAfterStyle1(c);
          } else if (this._state === AFTER_STYLE_2) {
            this._stateAfterStyle2(c);
          } else if (this._state === AFTER_STYLE_3) {
            this._stateAfterStyle3(c);
          } else if (this._state === AFTER_STYLE_4) {
            this._stateAfterStyle4(c);
          } else if (this._state === BEFORE_ENTITY) {
            this._stateBeforeEntity(c);
          } else if (this._state === BEFORE_NUMERIC_ENTITY) {
            this._stateBeforeNumericEntity(c);
          } else if (this._state === IN_NAMED_ENTITY) {
            this._stateInNamedEntity(c);
          } else if (this._state === IN_NUMERIC_ENTITY) {
            this._stateInNumericEntity(c);
          } else if (this._state === IN_HEX_ENTITY) {
            this._stateInHexEntity(c);
          } else {
            this._cbs.onerror(Error("unknown _state"), this._state);
          }
          this._index++;
        }
        this._cleanup();
      };
      Tokenizer.prototype.pause = function() {
        this._running = false;
      };
      Tokenizer.prototype.resume = function() {
        this._running = true;
        if (this._index < this._buffer.length) {
          this._parse();
        }
        if (this._ended) {
          this._finish();
        }
      };
      Tokenizer.prototype.end = function(chunk2) {
        if (this._ended) this._cbs.onerror(Error(".end() after done!"));
        if (chunk2) this.write(chunk2);
        this._ended = true;
        if (this._running) this._finish();
      };
      Tokenizer.prototype._finish = function() {
        if (this._sectionStart < this._index) {
          this._handleTrailingData();
        }
        this._cbs.onend();
      };
      Tokenizer.prototype._handleTrailingData = function() {
        var data = this._buffer.substr(this._sectionStart);
        if (this._state === IN_CDATA || this._state === AFTER_CDATA_1 || this._state === AFTER_CDATA_2) {
          this._cbs.oncdata(data);
        } else if (this._state === IN_COMMENT || this._state === AFTER_COMMENT_1 || this._state === AFTER_COMMENT_2) {
          this._cbs.oncomment(data);
        } else if (this._state === IN_NAMED_ENTITY && !this._xmlMode) {
          this._parseLegacyEntity();
          if (this._sectionStart < this._index) {
            this._state = this._baseState;
            this._handleTrailingData();
          }
        } else if (this._state === IN_NUMERIC_ENTITY && !this._xmlMode) {
          this._decodeNumericEntity(2, 10);
          if (this._sectionStart < this._index) {
            this._state = this._baseState;
            this._handleTrailingData();
          }
        } else if (this._state === IN_HEX_ENTITY && !this._xmlMode) {
          this._decodeNumericEntity(3, 16);
          if (this._sectionStart < this._index) {
            this._state = this._baseState;
            this._handleTrailingData();
          }
        } else if (this._state !== IN_TAG_NAME && this._state !== BEFORE_ATTRIBUTE_NAME && this._state !== BEFORE_ATTRIBUTE_VALUE && this._state !== AFTER_ATTRIBUTE_NAME && this._state !== IN_ATTRIBUTE_NAME && this._state !== IN_ATTRIBUTE_VALUE_SQ && this._state !== IN_ATTRIBUTE_VALUE_DQ && this._state !== IN_ATTRIBUTE_VALUE_NQ && this._state !== IN_CLOSING_TAG_NAME) {
          this._cbs.ontext(data);
        }
      };
      Tokenizer.prototype.reset = function() {
        Tokenizer.call(
          this,
          { xmlMode: this._xmlMode, decodeEntities: this._decodeEntities },
          this._cbs
        );
      };
      Tokenizer.prototype.getAbsoluteIndex = function() {
        return this._bufferOffset + this._index;
      };
      Tokenizer.prototype._getSection = function() {
        return this._buffer.substring(this._sectionStart, this._index);
      };
      Tokenizer.prototype._emitToken = function(name) {
        this._cbs[name](this._getSection());
        this._sectionStart = -1;
      };
      Tokenizer.prototype._emitPartial = function(value) {
        if (this._baseState !== TEXT) {
          this._cbs.onattribdata(value);
        } else {
          this._cbs.ontext(value);
        }
      };
    }
  });

  // node_modules/inherits/inherits_browser.js
  var require_inherits_browser = __commonJS({
    "node_modules/inherits/inherits_browser.js"(exports, module) {
      init_esbuild_process_shim();
      if (typeof Object.create === "function") {
        module.exports = function inherits(ctor2, superCtor) {
          if (superCtor) {
            ctor2.super_ = superCtor;
            ctor2.prototype = Object.create(superCtor.prototype, {
              constructor: {
                value: ctor2,
                enumerable: false,
                writable: true,
                configurable: true
              }
            });
          }
        };
      } else {
        module.exports = function inherits(ctor2, superCtor) {
          if (superCtor) {
            ctor2.super_ = superCtor;
            var TempCtor = function() {
            };
            TempCtor.prototype = superCtor.prototype;
            ctor2.prototype = new TempCtor();
            ctor2.prototype.constructor = ctor2;
          }
        };
      }
    }
  });

  // node_modules/events/events.js
  var require_events = __commonJS({
    "node_modules/events/events.js"(exports, module) {
      "use strict";
      init_esbuild_process_shim();
      var R = typeof Reflect === "object" ? Reflect : null;
      var ReflectApply = R && typeof R.apply === "function" ? R.apply : function ReflectApply2(target, receiver, args) {
        return Function.prototype.apply.call(target, receiver, args);
      };
      var ReflectOwnKeys;
      if (R && typeof R.ownKeys === "function") {
        ReflectOwnKeys = R.ownKeys;
      } else if (Object.getOwnPropertySymbols) {
        ReflectOwnKeys = function ReflectOwnKeys2(target) {
          return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
        };
      } else {
        ReflectOwnKeys = function ReflectOwnKeys2(target) {
          return Object.getOwnPropertyNames(target);
        };
      }
      function ProcessEmitWarning(warning) {
        if (console && console.warn) console.warn(warning);
      }
      var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
        return value !== value;
      };
      function EventEmitter() {
        EventEmitter.init.call(this);
      }
      module.exports = EventEmitter;
      module.exports.once = once;
      EventEmitter.EventEmitter = EventEmitter;
      EventEmitter.prototype._events = void 0;
      EventEmitter.prototype._eventsCount = 0;
      EventEmitter.prototype._maxListeners = void 0;
      var defaultMaxListeners = 10;
      function checkListener(listener) {
        if (typeof listener !== "function") {
          throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
        }
      }
      Object.defineProperty(EventEmitter, "defaultMaxListeners", {
        enumerable: true,
        get: function() {
          return defaultMaxListeners;
        },
        set: function(arg) {
          if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) {
            throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
          }
          defaultMaxListeners = arg;
        }
      });
      EventEmitter.init = function() {
        if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
        }
        this._maxListeners = this._maxListeners || void 0;
      };
      EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
        if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) {
          throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".");
        }
        this._maxListeners = n;
        return this;
      };
      function _getMaxListeners(that) {
        if (that._maxListeners === void 0)
          return EventEmitter.defaultMaxListeners;
        return that._maxListeners;
      }
      EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
        return _getMaxListeners(this);
      };
      EventEmitter.prototype.emit = function emit(type) {
        var args = [];
        for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
        var doError = type === "error";
        var events = this._events;
        if (events !== void 0)
          doError = doError && events.error === void 0;
        else if (!doError)
          return false;
        if (doError) {
          var er;
          if (args.length > 0)
            er = args[0];
          if (er instanceof Error) {
            throw er;
          }
          var err = new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
          err.context = er;
          throw err;
        }
        var handler = events[type];
        if (handler === void 0)
          return false;
        if (typeof handler === "function") {
          ReflectApply(handler, this, args);
        } else {
          var len = handler.length;
          var listeners = arrayClone(handler, len);
          for (var i = 0; i < len; ++i)
            ReflectApply(listeners[i], this, args);
        }
        return true;
      };
      function _addListener(target, type, listener, prepend) {
        var m;
        var events;
        var existing;
        checkListener(listener);
        events = target._events;
        if (events === void 0) {
          events = target._events = /* @__PURE__ */ Object.create(null);
          target._eventsCount = 0;
        } else {
          if (events.newListener !== void 0) {
            target.emit(
              "newListener",
              type,
              listener.listener ? listener.listener : listener
            );
            events = target._events;
          }
          existing = events[type];
        }
        if (existing === void 0) {
          existing = events[type] = listener;
          ++target._eventsCount;
        } else {
          if (typeof existing === "function") {
            existing = events[type] = prepend ? [listener, existing] : [existing, listener];
          } else if (prepend) {
            existing.unshift(listener);
          } else {
            existing.push(listener);
          }
          m = _getMaxListeners(target);
          if (m > 0 && existing.length > m && !existing.warned) {
            existing.warned = true;
            var w = new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
            w.name = "MaxListenersExceededWarning";
            w.emitter = target;
            w.type = type;
            w.count = existing.length;
            ProcessEmitWarning(w);
          }
        }
        return target;
      }
      EventEmitter.prototype.addListener = function addListener(type, listener) {
        return _addListener(this, type, listener, false);
      };
      EventEmitter.prototype.on = EventEmitter.prototype.addListener;
      EventEmitter.prototype.prependListener = function prependListener(type, listener) {
        return _addListener(this, type, listener, true);
      };
      function onceWrapper() {
        if (!this.fired) {
          this.target.removeListener(this.type, this.wrapFn);
          this.fired = true;
          if (arguments.length === 0)
            return this.listener.call(this.target);
          return this.listener.apply(this.target, arguments);
        }
      }
      function _onceWrap(target, type, listener) {
        var state = { fired: false, wrapFn: void 0, target, type, listener };
        var wrapped = onceWrapper.bind(state);
        wrapped.listener = listener;
        state.wrapFn = wrapped;
        return wrapped;
      }
      EventEmitter.prototype.once = function once2(type, listener) {
        checkListener(listener);
        this.on(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter.prototype.prependOnceListener = function prependOnceListener(type, listener) {
        checkListener(listener);
        this.prependListener(type, _onceWrap(this, type, listener));
        return this;
      };
      EventEmitter.prototype.removeListener = function removeListener(type, listener) {
        var list, events, position, i, originalListener;
        checkListener(listener);
        events = this._events;
        if (events === void 0)
          return this;
        list = events[type];
        if (list === void 0)
          return this;
        if (list === listener || list.listener === listener) {
          if (--this._eventsCount === 0)
            this._events = /* @__PURE__ */ Object.create(null);
          else {
            delete events[type];
            if (events.removeListener)
              this.emit("removeListener", type, list.listener || listener);
          }
        } else if (typeof list !== "function") {
          position = -1;
          for (i = list.length - 1; i >= 0; i--) {
            if (list[i] === listener || list[i].listener === listener) {
              originalListener = list[i].listener;
              position = i;
              break;
            }
          }
          if (position < 0)
            return this;
          if (position === 0)
            list.shift();
          else {
            spliceOne(list, position);
          }
          if (list.length === 1)
            events[type] = list[0];
          if (events.removeListener !== void 0)
            this.emit("removeListener", type, originalListener || listener);
        }
        return this;
      };
      EventEmitter.prototype.off = EventEmitter.prototype.removeListener;
      EventEmitter.prototype.removeAllListeners = function removeAllListeners(type) {
        var listeners, events, i;
        events = this._events;
        if (events === void 0)
          return this;
        if (events.removeListener === void 0) {
          if (arguments.length === 0) {
            this._events = /* @__PURE__ */ Object.create(null);
            this._eventsCount = 0;
          } else if (events[type] !== void 0) {
            if (--this._eventsCount === 0)
              this._events = /* @__PURE__ */ Object.create(null);
            else
              delete events[type];
          }
          return this;
        }
        if (arguments.length === 0) {
          var keys2 = Object.keys(events);
          var key;
          for (i = 0; i < keys2.length; ++i) {
            key = keys2[i];
            if (key === "removeListener") continue;
            this.removeAllListeners(key);
          }
          this.removeAllListeners("removeListener");
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
          return this;
        }
        listeners = events[type];
        if (typeof listeners === "function") {
          this.removeListener(type, listeners);
        } else if (listeners !== void 0) {
          for (i = listeners.length - 1; i >= 0; i--) {
            this.removeListener(type, listeners[i]);
          }
        }
        return this;
      };
      function _listeners(target, type, unwrap) {
        var events = target._events;
        if (events === void 0)
          return [];
        var evlistener = events[type];
        if (evlistener === void 0)
          return [];
        if (typeof evlistener === "function")
          return unwrap ? [evlistener.listener || evlistener] : [evlistener];
        return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
      }
      EventEmitter.prototype.listeners = function listeners(type) {
        return _listeners(this, type, true);
      };
      EventEmitter.prototype.rawListeners = function rawListeners(type) {
        return _listeners(this, type, false);
      };
      EventEmitter.listenerCount = function(emitter, type) {
        if (typeof emitter.listenerCount === "function") {
          return emitter.listenerCount(type);
        } else {
          return listenerCount.call(emitter, type);
        }
      };
      EventEmitter.prototype.listenerCount = listenerCount;
      function listenerCount(type) {
        var events = this._events;
        if (events !== void 0) {
          var evlistener = events[type];
          if (typeof evlistener === "function") {
            return 1;
          } else if (evlistener !== void 0) {
            return evlistener.length;
          }
        }
        return 0;
      }
      EventEmitter.prototype.eventNames = function eventNames() {
        return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
      };
      function arrayClone(arr, n) {
        var copy = new Array(n);
        for (var i = 0; i < n; ++i)
          copy[i] = arr[i];
        return copy;
      }
      function spliceOne(list, index) {
        for (; index + 1 < list.length; index++)
          list[index] = list[index + 1];
        list.pop();
      }
      function unwrapListeners(arr) {
        var ret = new Array(arr.length);
        for (var i = 0; i < ret.length; ++i) {
          ret[i] = arr[i].listener || arr[i];
        }
        return ret;
      }
      function once(emitter, name) {
        return new Promise(function(resolve, reject2) {
          function errorListener(err) {
            emitter.removeListener(name, resolver);
            reject2(err);
          }
          function resolver() {
            if (typeof emitter.removeListener === "function") {
              emitter.removeListener("error", errorListener);
            }
            resolve([].slice.call(arguments));
          }
          ;
          eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
          if (name !== "error") {
            addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
          }
        });
      }
      function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
        if (typeof emitter.on === "function") {
          eventTargetAgnosticAddListener(emitter, "error", handler, flags);
        }
      }
      function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
        if (typeof emitter.on === "function") {
          if (flags.once) {
            emitter.once(name, listener);
          } else {
            emitter.on(name, listener);
          }
        } else if (typeof emitter.addEventListener === "function") {
          emitter.addEventListener(name, function wrapListener(arg) {
            if (flags.once) {
              emitter.removeEventListener(name, wrapListener);
            }
            listener(arg);
          });
        } else {
          throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
        }
      }
    }
  });

  // node_modules/htmlparser2/lib/Parser.js
  var require_Parser = __commonJS({
    "node_modules/htmlparser2/lib/Parser.js"(exports, module) {
      init_esbuild_process_shim();
      var Tokenizer = require_Tokenizer();
      var formTags = {
        input: true,
        option: true,
        optgroup: true,
        select: true,
        button: true,
        datalist: true,
        textarea: true
      };
      var openImpliesClose = {
        tr: { tr: true, th: true, td: true },
        th: { th: true },
        td: { thead: true, th: true, td: true },
        body: { head: true, link: true, script: true },
        li: { li: true },
        p: { p: true },
        h1: { p: true },
        h2: { p: true },
        h3: { p: true },
        h4: { p: true },
        h5: { p: true },
        h6: { p: true },
        select: formTags,
        input: formTags,
        output: formTags,
        button: formTags,
        datalist: formTags,
        textarea: formTags,
        option: { option: true },
        optgroup: { optgroup: true }
      };
      var voidElements = {
        __proto__: null,
        area: true,
        base: true,
        basefont: true,
        br: true,
        col: true,
        command: true,
        embed: true,
        frame: true,
        hr: true,
        img: true,
        input: true,
        isindex: true,
        keygen: true,
        link: true,
        meta: true,
        param: true,
        source: true,
        track: true,
        wbr: true
      };
      var foreignContextElements = {
        __proto__: null,
        math: true,
        svg: true
      };
      var htmlIntegrationElements = {
        __proto__: null,
        mi: true,
        mo: true,
        mn: true,
        ms: true,
        mtext: true,
        "annotation-xml": true,
        foreignObject: true,
        desc: true,
        title: true
      };
      var re_nameEnd = /\s|\//;
      function Parser3(cbs, options) {
        this._options = options || {};
        this._cbs = cbs || {};
        this._tagname = "";
        this._attribname = "";
        this._attribvalue = "";
        this._attribs = null;
        this._stack = [];
        this._foreignContext = [];
        this.startIndex = 0;
        this.endIndex = null;
        this._lowerCaseTagNames = "lowerCaseTags" in this._options ? !!this._options.lowerCaseTags : !this._options.xmlMode;
        this._lowerCaseAttributeNames = "lowerCaseAttributeNames" in this._options ? !!this._options.lowerCaseAttributeNames : !this._options.xmlMode;
        if (this._options.Tokenizer) {
          Tokenizer = this._options.Tokenizer;
        }
        this._tokenizer = new Tokenizer(this._options, this);
        if (this._cbs.onparserinit) this._cbs.onparserinit(this);
      }
      require_inherits_browser()(Parser3, require_events().EventEmitter);
      Parser3.prototype._updatePosition = function(initialOffset) {
        if (this.endIndex === null) {
          if (this._tokenizer._sectionStart <= initialOffset) {
            this.startIndex = 0;
          } else {
            this.startIndex = this._tokenizer._sectionStart - initialOffset;
          }
        } else this.startIndex = this.endIndex + 1;
        this.endIndex = this._tokenizer.getAbsoluteIndex();
      };
      Parser3.prototype.ontext = function(data) {
        this._updatePosition(1);
        this.endIndex--;
        if (this._cbs.ontext) this._cbs.ontext(data);
      };
      Parser3.prototype.onopentagname = function(name) {
        if (this._lowerCaseTagNames) {
          name = name.toLowerCase();
        }
        this._tagname = name;
        if (!this._options.xmlMode && name in openImpliesClose) {
          for (var el; (el = this._stack[this._stack.length - 1]) in openImpliesClose[name]; this.onclosetag(el)) ;
        }
        if (this._options.xmlMode || !(name in voidElements)) {
          this._stack.push(name);
          if (name in foreignContextElements) this._foreignContext.push(true);
          else if (name in htmlIntegrationElements)
            this._foreignContext.push(false);
        }
        if (this._cbs.onopentagname) this._cbs.onopentagname(name);
        if (this._cbs.onopentag) this._attribs = {};
      };
      Parser3.prototype.onopentagend = function() {
        this._updatePosition(1);
        if (this._attribs) {
          if (this._cbs.onopentag)
            this._cbs.onopentag(this._tagname, this._attribs);
          this._attribs = null;
        }
        if (!this._options.xmlMode && this._cbs.onclosetag && this._tagname in voidElements) {
          this._cbs.onclosetag(this._tagname);
        }
        this._tagname = "";
      };
      Parser3.prototype.onclosetag = function(name) {
        this._updatePosition(1);
        if (this._lowerCaseTagNames) {
          name = name.toLowerCase();
        }
        if (name in foreignContextElements || name in htmlIntegrationElements) {
          this._foreignContext.pop();
        }
        if (this._stack.length && (!(name in voidElements) || this._options.xmlMode)) {
          var pos = this._stack.lastIndexOf(name);
          if (pos !== -1) {
            if (this._cbs.onclosetag) {
              pos = this._stack.length - pos;
              while (pos--) this._cbs.onclosetag(this._stack.pop());
            } else this._stack.length = pos;
          } else if (name === "p" && !this._options.xmlMode) {
            this.onopentagname(name);
            this._closeCurrentTag();
          }
        } else if (!this._options.xmlMode && (name === "br" || name === "p")) {
          this.onopentagname(name);
          this._closeCurrentTag();
        }
      };
      Parser3.prototype.onselfclosingtag = function() {
        if (this._options.xmlMode || this._options.recognizeSelfClosing || this._foreignContext[this._foreignContext.length - 1]) {
          this._closeCurrentTag();
        } else {
          this.onopentagend();
        }
      };
      Parser3.prototype._closeCurrentTag = function() {
        var name = this._tagname;
        this.onopentagend();
        if (this._stack[this._stack.length - 1] === name) {
          if (this._cbs.onclosetag) {
            this._cbs.onclosetag(name);
          }
          this._stack.pop();
        }
      };
      Parser3.prototype.onattribname = function(name) {
        if (this._lowerCaseAttributeNames) {
          name = name.toLowerCase();
        }
        this._attribname = name;
      };
      Parser3.prototype.onattribdata = function(value) {
        this._attribvalue += value;
      };
      Parser3.prototype.onattribend = function() {
        if (this._cbs.onattribute)
          this._cbs.onattribute(this._attribname, this._attribvalue);
        if (this._attribs && !Object.prototype.hasOwnProperty.call(this._attribs, this._attribname)) {
          this._attribs[this._attribname] = this._attribvalue;
        }
        this._attribname = "";
        this._attribvalue = "";
      };
      Parser3.prototype._getInstructionName = function(value) {
        var idx = value.search(re_nameEnd), name = idx < 0 ? value : value.substr(0, idx);
        if (this._lowerCaseTagNames) {
          name = name.toLowerCase();
        }
        return name;
      };
      Parser3.prototype.ondeclaration = function(value) {
        if (this._cbs.onprocessinginstruction) {
          var name = this._getInstructionName(value);
          this._cbs.onprocessinginstruction("!" + name, "!" + value);
        }
      };
      Parser3.prototype.onprocessinginstruction = function(value) {
        if (this._cbs.onprocessinginstruction) {
          var name = this._getInstructionName(value);
          this._cbs.onprocessinginstruction("?" + name, "?" + value);
        }
      };
      Parser3.prototype.oncomment = function(value) {
        this._updatePosition(4);
        if (this._cbs.oncomment) this._cbs.oncomment(value);
        if (this._cbs.oncommentend) this._cbs.oncommentend();
      };
      Parser3.prototype.oncdata = function(value) {
        this._updatePosition(1);
        if (this._options.xmlMode || this._options.recognizeCDATA) {
          if (this._cbs.oncdatastart) this._cbs.oncdatastart();
          if (this._cbs.ontext) this._cbs.ontext(value);
          if (this._cbs.oncdataend) this._cbs.oncdataend();
        } else {
          this.oncomment("[CDATA[" + value + "]]");
        }
      };
      Parser3.prototype.onerror = function(err) {
        if (this._cbs.onerror) this._cbs.onerror(err);
      };
      Parser3.prototype.onend = function() {
        if (this._cbs.onclosetag) {
          for (var i = this._stack.length; i > 0; this._cbs.onclosetag(this._stack[--i])) ;
        }
        if (this._cbs.onend) this._cbs.onend();
      };
      Parser3.prototype.reset = function() {
        if (this._cbs.onreset) this._cbs.onreset();
        this._tokenizer.reset();
        this._tagname = "";
        this._attribname = "";
        this._attribs = null;
        this._stack = [];
        if (this._cbs.onparserinit) this._cbs.onparserinit(this);
      };
      Parser3.prototype.parseComplete = function(data) {
        this.reset();
        this.end(data);
      };
      Parser3.prototype.write = function(chunk2) {
        this._tokenizer.write(chunk2);
      };
      Parser3.prototype.end = function(chunk2) {
        this._tokenizer.end(chunk2);
      };
      Parser3.prototype.pause = function() {
        this._tokenizer.pause();
      };
      Parser3.prototype.resume = function() {
        this._tokenizer.resume();
      };
      Parser3.prototype.parseChunk = Parser3.prototype.write;
      Parser3.prototype.done = Parser3.prototype.end;
      module.exports = Parser3;
    }
  });

  // node_modules/domhandler/lib/node.js
  var require_node = __commonJS({
    "node_modules/domhandler/lib/node.js"(exports, module) {
      init_esbuild_process_shim();
      var NodePrototype = module.exports = {
        get firstChild() {
          var children = this.children;
          return children && children[0] || null;
        },
        get lastChild() {
          var children = this.children;
          return children && children[children.length - 1] || null;
        },
        get nodeType() {
          return nodeTypes[this.type] || nodeTypes.element;
        }
      };
      var domLvl1 = {
        tagName: "name",
        childNodes: "children",
        parentNode: "parent",
        previousSibling: "prev",
        nextSibling: "next",
        nodeValue: "data"
      };
      var nodeTypes = {
        element: 1,
        text: 3,
        cdata: 4,
        comment: 8
      };
      Object.keys(domLvl1).forEach(function(key) {
        var shorthand = domLvl1[key];
        Object.defineProperty(NodePrototype, key, {
          get: function() {
            return this[shorthand] || null;
          },
          set: function(val) {
            this[shorthand] = val;
            return val;
          }
        });
      });
    }
  });

  // node_modules/domhandler/lib/element.js
  var require_element = __commonJS({
    "node_modules/domhandler/lib/element.js"(exports, module) {
      init_esbuild_process_shim();
      var NodePrototype = require_node();
      var ElementPrototype = module.exports = Object.create(NodePrototype);
      var domLvl1 = {
        tagName: "name"
      };
      Object.keys(domLvl1).forEach(function(key) {
        var shorthand = domLvl1[key];
        Object.defineProperty(ElementPrototype, key, {
          get: function() {
            return this[shorthand] || null;
          },
          set: function(val) {
            this[shorthand] = val;
            return val;
          }
        });
      });
    }
  });

  // node_modules/domhandler/index.js
  var require_domhandler = __commonJS({
    "node_modules/domhandler/index.js"(exports, module) {
      init_esbuild_process_shim();
      var ElementType4 = require_domelementtype();
      var re_whitespace = /\s+/g;
      var NodePrototype = require_node();
      var ElementPrototype = require_element();
      function DomHandler3(callback, options, elementCB) {
        if (typeof callback === "object") {
          elementCB = options;
          options = callback;
          callback = null;
        } else if (typeof options === "function") {
          elementCB = options;
          options = defaultOpts;
        }
        this._callback = callback;
        this._options = options || defaultOpts;
        this._elementCB = elementCB;
        this.dom = [];
        this._done = false;
        this._tagStack = [];
        this._parser = this._parser || null;
      }
      var defaultOpts = {
        normalizeWhitespace: false,
        //Replace all whitespace with single spaces
        withStartIndices: false,
        //Add startIndex properties to nodes
        withEndIndices: false
        //Add endIndex properties to nodes
      };
      DomHandler3.prototype.onparserinit = function(parser) {
        this._parser = parser;
      };
      DomHandler3.prototype.onreset = function() {
        DomHandler3.call(this, this._callback, this._options, this._elementCB);
      };
      DomHandler3.prototype.onend = function() {
        if (this._done) return;
        this._done = true;
        this._parser = null;
        this._handleCallback(null);
      };
      DomHandler3.prototype._handleCallback = DomHandler3.prototype.onerror = function(error) {
        if (typeof this._callback === "function") {
          this._callback(error, this.dom);
        } else {
          if (error) throw error;
        }
      };
      DomHandler3.prototype.onclosetag = function() {
        var elem = this._tagStack.pop();
        if (this._options.withEndIndices && elem) {
          elem.endIndex = this._parser.endIndex;
        }
        if (this._elementCB) this._elementCB(elem);
      };
      DomHandler3.prototype._createDomElement = function(properties) {
        if (!this._options.withDomLvl1) return properties;
        var element;
        if (properties.type === "tag") {
          element = Object.create(ElementPrototype);
        } else {
          element = Object.create(NodePrototype);
        }
        for (var key in properties) {
          if (properties.hasOwnProperty(key)) {
            element[key] = properties[key];
          }
        }
        return element;
      };
      DomHandler3.prototype._addDomElement = function(element) {
        var parent = this._tagStack[this._tagStack.length - 1];
        var siblings = parent ? parent.children : this.dom;
        var previousSibling = siblings[siblings.length - 1];
        element.next = null;
        if (this._options.withStartIndices) {
          element.startIndex = this._parser.startIndex;
        }
        if (this._options.withEndIndices) {
          element.endIndex = this._parser.endIndex;
        }
        if (previousSibling) {
          element.prev = previousSibling;
          previousSibling.next = element;
        } else {
          element.prev = null;
        }
        siblings.push(element);
        element.parent = parent || null;
      };
      DomHandler3.prototype.onopentag = function(name, attribs) {
        var properties = {
          type: name === "script" ? ElementType4.Script : name === "style" ? ElementType4.Style : ElementType4.Tag,
          name,
          attribs,
          children: []
        };
        var element = this._createDomElement(properties);
        this._addDomElement(element);
        this._tagStack.push(element);
      };
      DomHandler3.prototype.ontext = function(data) {
        var normalize = this._options.normalizeWhitespace || this._options.ignoreWhitespace;
        var lastTag;
        if (!this._tagStack.length && this.dom.length && (lastTag = this.dom[this.dom.length - 1]).type === ElementType4.Text) {
          if (normalize) {
            lastTag.data = (lastTag.data + data).replace(re_whitespace, " ");
          } else {
            lastTag.data += data;
          }
        } else {
          if (this._tagStack.length && (lastTag = this._tagStack[this._tagStack.length - 1]) && (lastTag = lastTag.children[lastTag.children.length - 1]) && lastTag.type === ElementType4.Text) {
            if (normalize) {
              lastTag.data = (lastTag.data + data).replace(re_whitespace, " ");
            } else {
              lastTag.data += data;
            }
          } else {
            if (normalize) {
              data = data.replace(re_whitespace, " ");
            }
            var element = this._createDomElement({
              data,
              type: ElementType4.Text
            });
            this._addDomElement(element);
          }
        }
      };
      DomHandler3.prototype.oncomment = function(data) {
        var lastTag = this._tagStack[this._tagStack.length - 1];
        if (lastTag && lastTag.type === ElementType4.Comment) {
          lastTag.data += data;
          return;
        }
        var properties = {
          data,
          type: ElementType4.Comment
        };
        var element = this._createDomElement(properties);
        this._addDomElement(element);
        this._tagStack.push(element);
      };
      DomHandler3.prototype.oncdatastart = function() {
        var properties = {
          children: [{
            data: "",
            type: ElementType4.Text
          }],
          type: ElementType4.CDATA
        };
        var element = this._createDomElement(properties);
        this._addDomElement(element);
        this._tagStack.push(element);
      };
      DomHandler3.prototype.oncommentend = DomHandler3.prototype.oncdataend = function() {
        this._tagStack.pop();
      };
      DomHandler3.prototype.onprocessinginstruction = function(name, data) {
        var element = this._createDomElement({
          name,
          data,
          type: ElementType4.Directive
        });
        this._addDomElement(element);
      };
      module.exports = DomHandler3;
    }
  });

  // node_modules/dom-serializer/node_modules/domelementtype/lib/index.js
  var require_lib = __commonJS({
    "node_modules/dom-serializer/node_modules/domelementtype/lib/index.js"(exports) {
      "use strict";
      init_esbuild_process_shim();
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.Doctype = exports.CDATA = exports.Tag = exports.Style = exports.Script = exports.Comment = exports.Directive = exports.Text = exports.Root = exports.isTag = exports.ElementType = void 0;
      var ElementType4;
      (function(ElementType5) {
        ElementType5["Root"] = "root";
        ElementType5["Text"] = "text";
        ElementType5["Directive"] = "directive";
        ElementType5["Comment"] = "comment";
        ElementType5["Script"] = "script";
        ElementType5["Style"] = "style";
        ElementType5["Tag"] = "tag";
        ElementType5["CDATA"] = "cdata";
        ElementType5["Doctype"] = "doctype";
      })(ElementType4 = exports.ElementType || (exports.ElementType = {}));
      function isTag(elem) {
        return elem.type === ElementType4.Tag || elem.type === ElementType4.Script || elem.type === ElementType4.Style;
      }
      exports.isTag = isTag;
      exports.Root = ElementType4.Root;
      exports.Text = ElementType4.Text;
      exports.Directive = ElementType4.Directive;
      exports.Comment = ElementType4.Comment;
      exports.Script = ElementType4.Script;
      exports.Style = ElementType4.Style;
      exports.Tag = ElementType4.Tag;
      exports.CDATA = ElementType4.CDATA;
      exports.Doctype = ElementType4.Doctype;
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/maps/entities.json
  var require_entities2 = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/maps/entities.json"(exports, module) {
      module.exports = { Aacute: "\xC1", aacute: "\xE1", Abreve: "\u0102", abreve: "\u0103", ac: "\u223E", acd: "\u223F", acE: "\u223E\u0333", Acirc: "\xC2", acirc: "\xE2", acute: "\xB4", Acy: "\u0410", acy: "\u0430", AElig: "\xC6", aelig: "\xE6", af: "\u2061", Afr: "\u{1D504}", afr: "\u{1D51E}", Agrave: "\xC0", agrave: "\xE0", alefsym: "\u2135", aleph: "\u2135", Alpha: "\u0391", alpha: "\u03B1", Amacr: "\u0100", amacr: "\u0101", amalg: "\u2A3F", amp: "&", AMP: "&", andand: "\u2A55", And: "\u2A53", and: "\u2227", andd: "\u2A5C", andslope: "\u2A58", andv: "\u2A5A", ang: "\u2220", ange: "\u29A4", angle: "\u2220", angmsdaa: "\u29A8", angmsdab: "\u29A9", angmsdac: "\u29AA", angmsdad: "\u29AB", angmsdae: "\u29AC", angmsdaf: "\u29AD", angmsdag: "\u29AE", angmsdah: "\u29AF", angmsd: "\u2221", angrt: "\u221F", angrtvb: "\u22BE", angrtvbd: "\u299D", angsph: "\u2222", angst: "\xC5", angzarr: "\u237C", Aogon: "\u0104", aogon: "\u0105", Aopf: "\u{1D538}", aopf: "\u{1D552}", apacir: "\u2A6F", ap: "\u2248", apE: "\u2A70", ape: "\u224A", apid: "\u224B", apos: "'", ApplyFunction: "\u2061", approx: "\u2248", approxeq: "\u224A", Aring: "\xC5", aring: "\xE5", Ascr: "\u{1D49C}", ascr: "\u{1D4B6}", Assign: "\u2254", ast: "*", asymp: "\u2248", asympeq: "\u224D", Atilde: "\xC3", atilde: "\xE3", Auml: "\xC4", auml: "\xE4", awconint: "\u2233", awint: "\u2A11", backcong: "\u224C", backepsilon: "\u03F6", backprime: "\u2035", backsim: "\u223D", backsimeq: "\u22CD", Backslash: "\u2216", Barv: "\u2AE7", barvee: "\u22BD", barwed: "\u2305", Barwed: "\u2306", barwedge: "\u2305", bbrk: "\u23B5", bbrktbrk: "\u23B6", bcong: "\u224C", Bcy: "\u0411", bcy: "\u0431", bdquo: "\u201E", becaus: "\u2235", because: "\u2235", Because: "\u2235", bemptyv: "\u29B0", bepsi: "\u03F6", bernou: "\u212C", Bernoullis: "\u212C", Beta: "\u0392", beta: "\u03B2", beth: "\u2136", between: "\u226C", Bfr: "\u{1D505}", bfr: "\u{1D51F}", bigcap: "\u22C2", bigcirc: "\u25EF", bigcup: "\u22C3", bigodot: "\u2A00", bigoplus: "\u2A01", bigotimes: "\u2A02", bigsqcup: "\u2A06", bigstar: "\u2605", bigtriangledown: "\u25BD", bigtriangleup: "\u25B3", biguplus: "\u2A04", bigvee: "\u22C1", bigwedge: "\u22C0", bkarow: "\u290D", blacklozenge: "\u29EB", blacksquare: "\u25AA", blacktriangle: "\u25B4", blacktriangledown: "\u25BE", blacktriangleleft: "\u25C2", blacktriangleright: "\u25B8", blank: "\u2423", blk12: "\u2592", blk14: "\u2591", blk34: "\u2593", block: "\u2588", bne: "=\u20E5", bnequiv: "\u2261\u20E5", bNot: "\u2AED", bnot: "\u2310", Bopf: "\u{1D539}", bopf: "\u{1D553}", bot: "\u22A5", bottom: "\u22A5", bowtie: "\u22C8", boxbox: "\u29C9", boxdl: "\u2510", boxdL: "\u2555", boxDl: "\u2556", boxDL: "\u2557", boxdr: "\u250C", boxdR: "\u2552", boxDr: "\u2553", boxDR: "\u2554", boxh: "\u2500", boxH: "\u2550", boxhd: "\u252C", boxHd: "\u2564", boxhD: "\u2565", boxHD: "\u2566", boxhu: "\u2534", boxHu: "\u2567", boxhU: "\u2568", boxHU: "\u2569", boxminus: "\u229F", boxplus: "\u229E", boxtimes: "\u22A0", boxul: "\u2518", boxuL: "\u255B", boxUl: "\u255C", boxUL: "\u255D", boxur: "\u2514", boxuR: "\u2558", boxUr: "\u2559", boxUR: "\u255A", boxv: "\u2502", boxV: "\u2551", boxvh: "\u253C", boxvH: "\u256A", boxVh: "\u256B", boxVH: "\u256C", boxvl: "\u2524", boxvL: "\u2561", boxVl: "\u2562", boxVL: "\u2563", boxvr: "\u251C", boxvR: "\u255E", boxVr: "\u255F", boxVR: "\u2560", bprime: "\u2035", breve: "\u02D8", Breve: "\u02D8", brvbar: "\xA6", bscr: "\u{1D4B7}", Bscr: "\u212C", bsemi: "\u204F", bsim: "\u223D", bsime: "\u22CD", bsolb: "\u29C5", bsol: "\\", bsolhsub: "\u27C8", bull: "\u2022", bullet: "\u2022", bump: "\u224E", bumpE: "\u2AAE", bumpe: "\u224F", Bumpeq: "\u224E", bumpeq: "\u224F", Cacute: "\u0106", cacute: "\u0107", capand: "\u2A44", capbrcup: "\u2A49", capcap: "\u2A4B", cap: "\u2229", Cap: "\u22D2", capcup: "\u2A47", capdot: "\u2A40", CapitalDifferentialD: "\u2145", caps: "\u2229\uFE00", caret: "\u2041", caron: "\u02C7", Cayleys: "\u212D", ccaps: "\u2A4D", Ccaron: "\u010C", ccaron: "\u010D", Ccedil: "\xC7", ccedil: "\xE7", Ccirc: "\u0108", ccirc: "\u0109", Cconint: "\u2230", ccups: "\u2A4C", ccupssm: "\u2A50", Cdot: "\u010A", cdot: "\u010B", cedil: "\xB8", Cedilla: "\xB8", cemptyv: "\u29B2", cent: "\xA2", centerdot: "\xB7", CenterDot: "\xB7", cfr: "\u{1D520}", Cfr: "\u212D", CHcy: "\u0427", chcy: "\u0447", check: "\u2713", checkmark: "\u2713", Chi: "\u03A7", chi: "\u03C7", circ: "\u02C6", circeq: "\u2257", circlearrowleft: "\u21BA", circlearrowright: "\u21BB", circledast: "\u229B", circledcirc: "\u229A", circleddash: "\u229D", CircleDot: "\u2299", circledR: "\xAE", circledS: "\u24C8", CircleMinus: "\u2296", CirclePlus: "\u2295", CircleTimes: "\u2297", cir: "\u25CB", cirE: "\u29C3", cire: "\u2257", cirfnint: "\u2A10", cirmid: "\u2AEF", cirscir: "\u29C2", ClockwiseContourIntegral: "\u2232", CloseCurlyDoubleQuote: "\u201D", CloseCurlyQuote: "\u2019", clubs: "\u2663", clubsuit: "\u2663", colon: ":", Colon: "\u2237", Colone: "\u2A74", colone: "\u2254", coloneq: "\u2254", comma: ",", commat: "@", comp: "\u2201", compfn: "\u2218", complement: "\u2201", complexes: "\u2102", cong: "\u2245", congdot: "\u2A6D", Congruent: "\u2261", conint: "\u222E", Conint: "\u222F", ContourIntegral: "\u222E", copf: "\u{1D554}", Copf: "\u2102", coprod: "\u2210", Coproduct: "\u2210", copy: "\xA9", COPY: "\xA9", copysr: "\u2117", CounterClockwiseContourIntegral: "\u2233", crarr: "\u21B5", cross: "\u2717", Cross: "\u2A2F", Cscr: "\u{1D49E}", cscr: "\u{1D4B8}", csub: "\u2ACF", csube: "\u2AD1", csup: "\u2AD0", csupe: "\u2AD2", ctdot: "\u22EF", cudarrl: "\u2938", cudarrr: "\u2935", cuepr: "\u22DE", cuesc: "\u22DF", cularr: "\u21B6", cularrp: "\u293D", cupbrcap: "\u2A48", cupcap: "\u2A46", CupCap: "\u224D", cup: "\u222A", Cup: "\u22D3", cupcup: "\u2A4A", cupdot: "\u228D", cupor: "\u2A45", cups: "\u222A\uFE00", curarr: "\u21B7", curarrm: "\u293C", curlyeqprec: "\u22DE", curlyeqsucc: "\u22DF", curlyvee: "\u22CE", curlywedge: "\u22CF", curren: "\xA4", curvearrowleft: "\u21B6", curvearrowright: "\u21B7", cuvee: "\u22CE", cuwed: "\u22CF", cwconint: "\u2232", cwint: "\u2231", cylcty: "\u232D", dagger: "\u2020", Dagger: "\u2021", daleth: "\u2138", darr: "\u2193", Darr: "\u21A1", dArr: "\u21D3", dash: "\u2010", Dashv: "\u2AE4", dashv: "\u22A3", dbkarow: "\u290F", dblac: "\u02DD", Dcaron: "\u010E", dcaron: "\u010F", Dcy: "\u0414", dcy: "\u0434", ddagger: "\u2021", ddarr: "\u21CA", DD: "\u2145", dd: "\u2146", DDotrahd: "\u2911", ddotseq: "\u2A77", deg: "\xB0", Del: "\u2207", Delta: "\u0394", delta: "\u03B4", demptyv: "\u29B1", dfisht: "\u297F", Dfr: "\u{1D507}", dfr: "\u{1D521}", dHar: "\u2965", dharl: "\u21C3", dharr: "\u21C2", DiacriticalAcute: "\xB4", DiacriticalDot: "\u02D9", DiacriticalDoubleAcute: "\u02DD", DiacriticalGrave: "`", DiacriticalTilde: "\u02DC", diam: "\u22C4", diamond: "\u22C4", Diamond: "\u22C4", diamondsuit: "\u2666", diams: "\u2666", die: "\xA8", DifferentialD: "\u2146", digamma: "\u03DD", disin: "\u22F2", div: "\xF7", divide: "\xF7", divideontimes: "\u22C7", divonx: "\u22C7", DJcy: "\u0402", djcy: "\u0452", dlcorn: "\u231E", dlcrop: "\u230D", dollar: "$", Dopf: "\u{1D53B}", dopf: "\u{1D555}", Dot: "\xA8", dot: "\u02D9", DotDot: "\u20DC", doteq: "\u2250", doteqdot: "\u2251", DotEqual: "\u2250", dotminus: "\u2238", dotplus: "\u2214", dotsquare: "\u22A1", doublebarwedge: "\u2306", DoubleContourIntegral: "\u222F", DoubleDot: "\xA8", DoubleDownArrow: "\u21D3", DoubleLeftArrow: "\u21D0", DoubleLeftRightArrow: "\u21D4", DoubleLeftTee: "\u2AE4", DoubleLongLeftArrow: "\u27F8", DoubleLongLeftRightArrow: "\u27FA", DoubleLongRightArrow: "\u27F9", DoubleRightArrow: "\u21D2", DoubleRightTee: "\u22A8", DoubleUpArrow: "\u21D1", DoubleUpDownArrow: "\u21D5", DoubleVerticalBar: "\u2225", DownArrowBar: "\u2913", downarrow: "\u2193", DownArrow: "\u2193", Downarrow: "\u21D3", DownArrowUpArrow: "\u21F5", DownBreve: "\u0311", downdownarrows: "\u21CA", downharpoonleft: "\u21C3", downharpoonright: "\u21C2", DownLeftRightVector: "\u2950", DownLeftTeeVector: "\u295E", DownLeftVectorBar: "\u2956", DownLeftVector: "\u21BD", DownRightTeeVector: "\u295F", DownRightVectorBar: "\u2957", DownRightVector: "\u21C1", DownTeeArrow: "\u21A7", DownTee: "\u22A4", drbkarow: "\u2910", drcorn: "\u231F", drcrop: "\u230C", Dscr: "\u{1D49F}", dscr: "\u{1D4B9}", DScy: "\u0405", dscy: "\u0455", dsol: "\u29F6", Dstrok: "\u0110", dstrok: "\u0111", dtdot: "\u22F1", dtri: "\u25BF", dtrif: "\u25BE", duarr: "\u21F5", duhar: "\u296F", dwangle: "\u29A6", DZcy: "\u040F", dzcy: "\u045F", dzigrarr: "\u27FF", Eacute: "\xC9", eacute: "\xE9", easter: "\u2A6E", Ecaron: "\u011A", ecaron: "\u011B", Ecirc: "\xCA", ecirc: "\xEA", ecir: "\u2256", ecolon: "\u2255", Ecy: "\u042D", ecy: "\u044D", eDDot: "\u2A77", Edot: "\u0116", edot: "\u0117", eDot: "\u2251", ee: "\u2147", efDot: "\u2252", Efr: "\u{1D508}", efr: "\u{1D522}", eg: "\u2A9A", Egrave: "\xC8", egrave: "\xE8", egs: "\u2A96", egsdot: "\u2A98", el: "\u2A99", Element: "\u2208", elinters: "\u23E7", ell: "\u2113", els: "\u2A95", elsdot: "\u2A97", Emacr: "\u0112", emacr: "\u0113", empty: "\u2205", emptyset: "\u2205", EmptySmallSquare: "\u25FB", emptyv: "\u2205", EmptyVerySmallSquare: "\u25AB", emsp13: "\u2004", emsp14: "\u2005", emsp: "\u2003", ENG: "\u014A", eng: "\u014B", ensp: "\u2002", Eogon: "\u0118", eogon: "\u0119", Eopf: "\u{1D53C}", eopf: "\u{1D556}", epar: "\u22D5", eparsl: "\u29E3", eplus: "\u2A71", epsi: "\u03B5", Epsilon: "\u0395", epsilon: "\u03B5", epsiv: "\u03F5", eqcirc: "\u2256", eqcolon: "\u2255", eqsim: "\u2242", eqslantgtr: "\u2A96", eqslantless: "\u2A95", Equal: "\u2A75", equals: "=", EqualTilde: "\u2242", equest: "\u225F", Equilibrium: "\u21CC", equiv: "\u2261", equivDD: "\u2A78", eqvparsl: "\u29E5", erarr: "\u2971", erDot: "\u2253", escr: "\u212F", Escr: "\u2130", esdot: "\u2250", Esim: "\u2A73", esim: "\u2242", Eta: "\u0397", eta: "\u03B7", ETH: "\xD0", eth: "\xF0", Euml: "\xCB", euml: "\xEB", euro: "\u20AC", excl: "!", exist: "\u2203", Exists: "\u2203", expectation: "\u2130", exponentiale: "\u2147", ExponentialE: "\u2147", fallingdotseq: "\u2252", Fcy: "\u0424", fcy: "\u0444", female: "\u2640", ffilig: "\uFB03", fflig: "\uFB00", ffllig: "\uFB04", Ffr: "\u{1D509}", ffr: "\u{1D523}", filig: "\uFB01", FilledSmallSquare: "\u25FC", FilledVerySmallSquare: "\u25AA", fjlig: "fj", flat: "\u266D", fllig: "\uFB02", fltns: "\u25B1", fnof: "\u0192", Fopf: "\u{1D53D}", fopf: "\u{1D557}", forall: "\u2200", ForAll: "\u2200", fork: "\u22D4", forkv: "\u2AD9", Fouriertrf: "\u2131", fpartint: "\u2A0D", frac12: "\xBD", frac13: "\u2153", frac14: "\xBC", frac15: "\u2155", frac16: "\u2159", frac18: "\u215B", frac23: "\u2154", frac25: "\u2156", frac34: "\xBE", frac35: "\u2157", frac38: "\u215C", frac45: "\u2158", frac56: "\u215A", frac58: "\u215D", frac78: "\u215E", frasl: "\u2044", frown: "\u2322", fscr: "\u{1D4BB}", Fscr: "\u2131", gacute: "\u01F5", Gamma: "\u0393", gamma: "\u03B3", Gammad: "\u03DC", gammad: "\u03DD", gap: "\u2A86", Gbreve: "\u011E", gbreve: "\u011F", Gcedil: "\u0122", Gcirc: "\u011C", gcirc: "\u011D", Gcy: "\u0413", gcy: "\u0433", Gdot: "\u0120", gdot: "\u0121", ge: "\u2265", gE: "\u2267", gEl: "\u2A8C", gel: "\u22DB", geq: "\u2265", geqq: "\u2267", geqslant: "\u2A7E", gescc: "\u2AA9", ges: "\u2A7E", gesdot: "\u2A80", gesdoto: "\u2A82", gesdotol: "\u2A84", gesl: "\u22DB\uFE00", gesles: "\u2A94", Gfr: "\u{1D50A}", gfr: "\u{1D524}", gg: "\u226B", Gg: "\u22D9", ggg: "\u22D9", gimel: "\u2137", GJcy: "\u0403", gjcy: "\u0453", gla: "\u2AA5", gl: "\u2277", glE: "\u2A92", glj: "\u2AA4", gnap: "\u2A8A", gnapprox: "\u2A8A", gne: "\u2A88", gnE: "\u2269", gneq: "\u2A88", gneqq: "\u2269", gnsim: "\u22E7", Gopf: "\u{1D53E}", gopf: "\u{1D558}", grave: "`", GreaterEqual: "\u2265", GreaterEqualLess: "\u22DB", GreaterFullEqual: "\u2267", GreaterGreater: "\u2AA2", GreaterLess: "\u2277", GreaterSlantEqual: "\u2A7E", GreaterTilde: "\u2273", Gscr: "\u{1D4A2}", gscr: "\u210A", gsim: "\u2273", gsime: "\u2A8E", gsiml: "\u2A90", gtcc: "\u2AA7", gtcir: "\u2A7A", gt: ">", GT: ">", Gt: "\u226B", gtdot: "\u22D7", gtlPar: "\u2995", gtquest: "\u2A7C", gtrapprox: "\u2A86", gtrarr: "\u2978", gtrdot: "\u22D7", gtreqless: "\u22DB", gtreqqless: "\u2A8C", gtrless: "\u2277", gtrsim: "\u2273", gvertneqq: "\u2269\uFE00", gvnE: "\u2269\uFE00", Hacek: "\u02C7", hairsp: "\u200A", half: "\xBD", hamilt: "\u210B", HARDcy: "\u042A", hardcy: "\u044A", harrcir: "\u2948", harr: "\u2194", hArr: "\u21D4", harrw: "\u21AD", Hat: "^", hbar: "\u210F", Hcirc: "\u0124", hcirc: "\u0125", hearts: "\u2665", heartsuit: "\u2665", hellip: "\u2026", hercon: "\u22B9", hfr: "\u{1D525}", Hfr: "\u210C", HilbertSpace: "\u210B", hksearow: "\u2925", hkswarow: "\u2926", hoarr: "\u21FF", homtht: "\u223B", hookleftarrow: "\u21A9", hookrightarrow: "\u21AA", hopf: "\u{1D559}", Hopf: "\u210D", horbar: "\u2015", HorizontalLine: "\u2500", hscr: "\u{1D4BD}", Hscr: "\u210B", hslash: "\u210F", Hstrok: "\u0126", hstrok: "\u0127", HumpDownHump: "\u224E", HumpEqual: "\u224F", hybull: "\u2043", hyphen: "\u2010", Iacute: "\xCD", iacute: "\xED", ic: "\u2063", Icirc: "\xCE", icirc: "\xEE", Icy: "\u0418", icy: "\u0438", Idot: "\u0130", IEcy: "\u0415", iecy: "\u0435", iexcl: "\xA1", iff: "\u21D4", ifr: "\u{1D526}", Ifr: "\u2111", Igrave: "\xCC", igrave: "\xEC", ii: "\u2148", iiiint: "\u2A0C", iiint: "\u222D", iinfin: "\u29DC", iiota: "\u2129", IJlig: "\u0132", ijlig: "\u0133", Imacr: "\u012A", imacr: "\u012B", image: "\u2111", ImaginaryI: "\u2148", imagline: "\u2110", imagpart: "\u2111", imath: "\u0131", Im: "\u2111", imof: "\u22B7", imped: "\u01B5", Implies: "\u21D2", incare: "\u2105", in: "\u2208", infin: "\u221E", infintie: "\u29DD", inodot: "\u0131", intcal: "\u22BA", int: "\u222B", Int: "\u222C", integers: "\u2124", Integral: "\u222B", intercal: "\u22BA", Intersection: "\u22C2", intlarhk: "\u2A17", intprod: "\u2A3C", InvisibleComma: "\u2063", InvisibleTimes: "\u2062", IOcy: "\u0401", iocy: "\u0451", Iogon: "\u012E", iogon: "\u012F", Iopf: "\u{1D540}", iopf: "\u{1D55A}", Iota: "\u0399", iota: "\u03B9", iprod: "\u2A3C", iquest: "\xBF", iscr: "\u{1D4BE}", Iscr: "\u2110", isin: "\u2208", isindot: "\u22F5", isinE: "\u22F9", isins: "\u22F4", isinsv: "\u22F3", isinv: "\u2208", it: "\u2062", Itilde: "\u0128", itilde: "\u0129", Iukcy: "\u0406", iukcy: "\u0456", Iuml: "\xCF", iuml: "\xEF", Jcirc: "\u0134", jcirc: "\u0135", Jcy: "\u0419", jcy: "\u0439", Jfr: "\u{1D50D}", jfr: "\u{1D527}", jmath: "\u0237", Jopf: "\u{1D541}", jopf: "\u{1D55B}", Jscr: "\u{1D4A5}", jscr: "\u{1D4BF}", Jsercy: "\u0408", jsercy: "\u0458", Jukcy: "\u0404", jukcy: "\u0454", Kappa: "\u039A", kappa: "\u03BA", kappav: "\u03F0", Kcedil: "\u0136", kcedil: "\u0137", Kcy: "\u041A", kcy: "\u043A", Kfr: "\u{1D50E}", kfr: "\u{1D528}", kgreen: "\u0138", KHcy: "\u0425", khcy: "\u0445", KJcy: "\u040C", kjcy: "\u045C", Kopf: "\u{1D542}", kopf: "\u{1D55C}", Kscr: "\u{1D4A6}", kscr: "\u{1D4C0}", lAarr: "\u21DA", Lacute: "\u0139", lacute: "\u013A", laemptyv: "\u29B4", lagran: "\u2112", Lambda: "\u039B", lambda: "\u03BB", lang: "\u27E8", Lang: "\u27EA", langd: "\u2991", langle: "\u27E8", lap: "\u2A85", Laplacetrf: "\u2112", laquo: "\xAB", larrb: "\u21E4", larrbfs: "\u291F", larr: "\u2190", Larr: "\u219E", lArr: "\u21D0", larrfs: "\u291D", larrhk: "\u21A9", larrlp: "\u21AB", larrpl: "\u2939", larrsim: "\u2973", larrtl: "\u21A2", latail: "\u2919", lAtail: "\u291B", lat: "\u2AAB", late: "\u2AAD", lates: "\u2AAD\uFE00", lbarr: "\u290C", lBarr: "\u290E", lbbrk: "\u2772", lbrace: "{", lbrack: "[", lbrke: "\u298B", lbrksld: "\u298F", lbrkslu: "\u298D", Lcaron: "\u013D", lcaron: "\u013E", Lcedil: "\u013B", lcedil: "\u013C", lceil: "\u2308", lcub: "{", Lcy: "\u041B", lcy: "\u043B", ldca: "\u2936", ldquo: "\u201C", ldquor: "\u201E", ldrdhar: "\u2967", ldrushar: "\u294B", ldsh: "\u21B2", le: "\u2264", lE: "\u2266", LeftAngleBracket: "\u27E8", LeftArrowBar: "\u21E4", leftarrow: "\u2190", LeftArrow: "\u2190", Leftarrow: "\u21D0", LeftArrowRightArrow: "\u21C6", leftarrowtail: "\u21A2", LeftCeiling: "\u2308", LeftDoubleBracket: "\u27E6", LeftDownTeeVector: "\u2961", LeftDownVectorBar: "\u2959", LeftDownVector: "\u21C3", LeftFloor: "\u230A", leftharpoondown: "\u21BD", leftharpoonup: "\u21BC", leftleftarrows: "\u21C7", leftrightarrow: "\u2194", LeftRightArrow: "\u2194", Leftrightarrow: "\u21D4", leftrightarrows: "\u21C6", leftrightharpoons: "\u21CB", leftrightsquigarrow: "\u21AD", LeftRightVector: "\u294E", LeftTeeArrow: "\u21A4", LeftTee: "\u22A3", LeftTeeVector: "\u295A", leftthreetimes: "\u22CB", LeftTriangleBar: "\u29CF", LeftTriangle: "\u22B2", LeftTriangleEqual: "\u22B4", LeftUpDownVector: "\u2951", LeftUpTeeVector: "\u2960", LeftUpVectorBar: "\u2958", LeftUpVector: "\u21BF", LeftVectorBar: "\u2952", LeftVector: "\u21BC", lEg: "\u2A8B", leg: "\u22DA", leq: "\u2264", leqq: "\u2266", leqslant: "\u2A7D", lescc: "\u2AA8", les: "\u2A7D", lesdot: "\u2A7F", lesdoto: "\u2A81", lesdotor: "\u2A83", lesg: "\u22DA\uFE00", lesges: "\u2A93", lessapprox: "\u2A85", lessdot: "\u22D6", lesseqgtr: "\u22DA", lesseqqgtr: "\u2A8B", LessEqualGreater: "\u22DA", LessFullEqual: "\u2266", LessGreater: "\u2276", lessgtr: "\u2276", LessLess: "\u2AA1", lesssim: "\u2272", LessSlantEqual: "\u2A7D", LessTilde: "\u2272", lfisht: "\u297C", lfloor: "\u230A", Lfr: "\u{1D50F}", lfr: "\u{1D529}", lg: "\u2276", lgE: "\u2A91", lHar: "\u2962", lhard: "\u21BD", lharu: "\u21BC", lharul: "\u296A", lhblk: "\u2584", LJcy: "\u0409", ljcy: "\u0459", llarr: "\u21C7", ll: "\u226A", Ll: "\u22D8", llcorner: "\u231E", Lleftarrow: "\u21DA", llhard: "\u296B", lltri: "\u25FA", Lmidot: "\u013F", lmidot: "\u0140", lmoustache: "\u23B0", lmoust: "\u23B0", lnap: "\u2A89", lnapprox: "\u2A89", lne: "\u2A87", lnE: "\u2268", lneq: "\u2A87", lneqq: "\u2268", lnsim: "\u22E6", loang: "\u27EC", loarr: "\u21FD", lobrk: "\u27E6", longleftarrow: "\u27F5", LongLeftArrow: "\u27F5", Longleftarrow: "\u27F8", longleftrightarrow: "\u27F7", LongLeftRightArrow: "\u27F7", Longleftrightarrow: "\u27FA", longmapsto: "\u27FC", longrightarrow: "\u27F6", LongRightArrow: "\u27F6", Longrightarrow: "\u27F9", looparrowleft: "\u21AB", looparrowright: "\u21AC", lopar: "\u2985", Lopf: "\u{1D543}", lopf: "\u{1D55D}", loplus: "\u2A2D", lotimes: "\u2A34", lowast: "\u2217", lowbar: "_", LowerLeftArrow: "\u2199", LowerRightArrow: "\u2198", loz: "\u25CA", lozenge: "\u25CA", lozf: "\u29EB", lpar: "(", lparlt: "\u2993", lrarr: "\u21C6", lrcorner: "\u231F", lrhar: "\u21CB", lrhard: "\u296D", lrm: "\u200E", lrtri: "\u22BF", lsaquo: "\u2039", lscr: "\u{1D4C1}", Lscr: "\u2112", lsh: "\u21B0", Lsh: "\u21B0", lsim: "\u2272", lsime: "\u2A8D", lsimg: "\u2A8F", lsqb: "[", lsquo: "\u2018", lsquor: "\u201A", Lstrok: "\u0141", lstrok: "\u0142", ltcc: "\u2AA6", ltcir: "\u2A79", lt: "<", LT: "<", Lt: "\u226A", ltdot: "\u22D6", lthree: "\u22CB", ltimes: "\u22C9", ltlarr: "\u2976", ltquest: "\u2A7B", ltri: "\u25C3", ltrie: "\u22B4", ltrif: "\u25C2", ltrPar: "\u2996", lurdshar: "\u294A", luruhar: "\u2966", lvertneqq: "\u2268\uFE00", lvnE: "\u2268\uFE00", macr: "\xAF", male: "\u2642", malt: "\u2720", maltese: "\u2720", Map: "\u2905", map: "\u21A6", mapsto: "\u21A6", mapstodown: "\u21A7", mapstoleft: "\u21A4", mapstoup: "\u21A5", marker: "\u25AE", mcomma: "\u2A29", Mcy: "\u041C", mcy: "\u043C", mdash: "\u2014", mDDot: "\u223A", measuredangle: "\u2221", MediumSpace: "\u205F", Mellintrf: "\u2133", Mfr: "\u{1D510}", mfr: "\u{1D52A}", mho: "\u2127", micro: "\xB5", midast: "*", midcir: "\u2AF0", mid: "\u2223", middot: "\xB7", minusb: "\u229F", minus: "\u2212", minusd: "\u2238", minusdu: "\u2A2A", MinusPlus: "\u2213", mlcp: "\u2ADB", mldr: "\u2026", mnplus: "\u2213", models: "\u22A7", Mopf: "\u{1D544}", mopf: "\u{1D55E}", mp: "\u2213", mscr: "\u{1D4C2}", Mscr: "\u2133", mstpos: "\u223E", Mu: "\u039C", mu: "\u03BC", multimap: "\u22B8", mumap: "\u22B8", nabla: "\u2207", Nacute: "\u0143", nacute: "\u0144", nang: "\u2220\u20D2", nap: "\u2249", napE: "\u2A70\u0338", napid: "\u224B\u0338", napos: "\u0149", napprox: "\u2249", natural: "\u266E", naturals: "\u2115", natur: "\u266E", nbsp: "\xA0", nbump: "\u224E\u0338", nbumpe: "\u224F\u0338", ncap: "\u2A43", Ncaron: "\u0147", ncaron: "\u0148", Ncedil: "\u0145", ncedil: "\u0146", ncong: "\u2247", ncongdot: "\u2A6D\u0338", ncup: "\u2A42", Ncy: "\u041D", ncy: "\u043D", ndash: "\u2013", nearhk: "\u2924", nearr: "\u2197", neArr: "\u21D7", nearrow: "\u2197", ne: "\u2260", nedot: "\u2250\u0338", NegativeMediumSpace: "\u200B", NegativeThickSpace: "\u200B", NegativeThinSpace: "\u200B", NegativeVeryThinSpace: "\u200B", nequiv: "\u2262", nesear: "\u2928", nesim: "\u2242\u0338", NestedGreaterGreater: "\u226B", NestedLessLess: "\u226A", NewLine: "\n", nexist: "\u2204", nexists: "\u2204", Nfr: "\u{1D511}", nfr: "\u{1D52B}", ngE: "\u2267\u0338", nge: "\u2271", ngeq: "\u2271", ngeqq: "\u2267\u0338", ngeqslant: "\u2A7E\u0338", nges: "\u2A7E\u0338", nGg: "\u22D9\u0338", ngsim: "\u2275", nGt: "\u226B\u20D2", ngt: "\u226F", ngtr: "\u226F", nGtv: "\u226B\u0338", nharr: "\u21AE", nhArr: "\u21CE", nhpar: "\u2AF2", ni: "\u220B", nis: "\u22FC", nisd: "\u22FA", niv: "\u220B", NJcy: "\u040A", njcy: "\u045A", nlarr: "\u219A", nlArr: "\u21CD", nldr: "\u2025", nlE: "\u2266\u0338", nle: "\u2270", nleftarrow: "\u219A", nLeftarrow: "\u21CD", nleftrightarrow: "\u21AE", nLeftrightarrow: "\u21CE", nleq: "\u2270", nleqq: "\u2266\u0338", nleqslant: "\u2A7D\u0338", nles: "\u2A7D\u0338", nless: "\u226E", nLl: "\u22D8\u0338", nlsim: "\u2274", nLt: "\u226A\u20D2", nlt: "\u226E", nltri: "\u22EA", nltrie: "\u22EC", nLtv: "\u226A\u0338", nmid: "\u2224", NoBreak: "\u2060", NonBreakingSpace: "\xA0", nopf: "\u{1D55F}", Nopf: "\u2115", Not: "\u2AEC", not: "\xAC", NotCongruent: "\u2262", NotCupCap: "\u226D", NotDoubleVerticalBar: "\u2226", NotElement: "\u2209", NotEqual: "\u2260", NotEqualTilde: "\u2242\u0338", NotExists: "\u2204", NotGreater: "\u226F", NotGreaterEqual: "\u2271", NotGreaterFullEqual: "\u2267\u0338", NotGreaterGreater: "\u226B\u0338", NotGreaterLess: "\u2279", NotGreaterSlantEqual: "\u2A7E\u0338", NotGreaterTilde: "\u2275", NotHumpDownHump: "\u224E\u0338", NotHumpEqual: "\u224F\u0338", notin: "\u2209", notindot: "\u22F5\u0338", notinE: "\u22F9\u0338", notinva: "\u2209", notinvb: "\u22F7", notinvc: "\u22F6", NotLeftTriangleBar: "\u29CF\u0338", NotLeftTriangle: "\u22EA", NotLeftTriangleEqual: "\u22EC", NotLess: "\u226E", NotLessEqual: "\u2270", NotLessGreater: "\u2278", NotLessLess: "\u226A\u0338", NotLessSlantEqual: "\u2A7D\u0338", NotLessTilde: "\u2274", NotNestedGreaterGreater: "\u2AA2\u0338", NotNestedLessLess: "\u2AA1\u0338", notni: "\u220C", notniva: "\u220C", notnivb: "\u22FE", notnivc: "\u22FD", NotPrecedes: "\u2280", NotPrecedesEqual: "\u2AAF\u0338", NotPrecedesSlantEqual: "\u22E0", NotReverseElement: "\u220C", NotRightTriangleBar: "\u29D0\u0338", NotRightTriangle: "\u22EB", NotRightTriangleEqual: "\u22ED", NotSquareSubset: "\u228F\u0338", NotSquareSubsetEqual: "\u22E2", NotSquareSuperset: "\u2290\u0338", NotSquareSupersetEqual: "\u22E3", NotSubset: "\u2282\u20D2", NotSubsetEqual: "\u2288", NotSucceeds: "\u2281", NotSucceedsEqual: "\u2AB0\u0338", NotSucceedsSlantEqual: "\u22E1", NotSucceedsTilde: "\u227F\u0338", NotSuperset: "\u2283\u20D2", NotSupersetEqual: "\u2289", NotTilde: "\u2241", NotTildeEqual: "\u2244", NotTildeFullEqual: "\u2247", NotTildeTilde: "\u2249", NotVerticalBar: "\u2224", nparallel: "\u2226", npar: "\u2226", nparsl: "\u2AFD\u20E5", npart: "\u2202\u0338", npolint: "\u2A14", npr: "\u2280", nprcue: "\u22E0", nprec: "\u2280", npreceq: "\u2AAF\u0338", npre: "\u2AAF\u0338", nrarrc: "\u2933\u0338", nrarr: "\u219B", nrArr: "\u21CF", nrarrw: "\u219D\u0338", nrightarrow: "\u219B", nRightarrow: "\u21CF", nrtri: "\u22EB", nrtrie: "\u22ED", nsc: "\u2281", nsccue: "\u22E1", nsce: "\u2AB0\u0338", Nscr: "\u{1D4A9}", nscr: "\u{1D4C3}", nshortmid: "\u2224", nshortparallel: "\u2226", nsim: "\u2241", nsime: "\u2244", nsimeq: "\u2244", nsmid: "\u2224", nspar: "\u2226", nsqsube: "\u22E2", nsqsupe: "\u22E3", nsub: "\u2284", nsubE: "\u2AC5\u0338", nsube: "\u2288", nsubset: "\u2282\u20D2", nsubseteq: "\u2288", nsubseteqq: "\u2AC5\u0338", nsucc: "\u2281", nsucceq: "\u2AB0\u0338", nsup: "\u2285", nsupE: "\u2AC6\u0338", nsupe: "\u2289", nsupset: "\u2283\u20D2", nsupseteq: "\u2289", nsupseteqq: "\u2AC6\u0338", ntgl: "\u2279", Ntilde: "\xD1", ntilde: "\xF1", ntlg: "\u2278", ntriangleleft: "\u22EA", ntrianglelefteq: "\u22EC", ntriangleright: "\u22EB", ntrianglerighteq: "\u22ED", Nu: "\u039D", nu: "\u03BD", num: "#", numero: "\u2116", numsp: "\u2007", nvap: "\u224D\u20D2", nvdash: "\u22AC", nvDash: "\u22AD", nVdash: "\u22AE", nVDash: "\u22AF", nvge: "\u2265\u20D2", nvgt: ">\u20D2", nvHarr: "\u2904", nvinfin: "\u29DE", nvlArr: "\u2902", nvle: "\u2264\u20D2", nvlt: "<\u20D2", nvltrie: "\u22B4\u20D2", nvrArr: "\u2903", nvrtrie: "\u22B5\u20D2", nvsim: "\u223C\u20D2", nwarhk: "\u2923", nwarr: "\u2196", nwArr: "\u21D6", nwarrow: "\u2196", nwnear: "\u2927", Oacute: "\xD3", oacute: "\xF3", oast: "\u229B", Ocirc: "\xD4", ocirc: "\xF4", ocir: "\u229A", Ocy: "\u041E", ocy: "\u043E", odash: "\u229D", Odblac: "\u0150", odblac: "\u0151", odiv: "\u2A38", odot: "\u2299", odsold: "\u29BC", OElig: "\u0152", oelig: "\u0153", ofcir: "\u29BF", Ofr: "\u{1D512}", ofr: "\u{1D52C}", ogon: "\u02DB", Ograve: "\xD2", ograve: "\xF2", ogt: "\u29C1", ohbar: "\u29B5", ohm: "\u03A9", oint: "\u222E", olarr: "\u21BA", olcir: "\u29BE", olcross: "\u29BB", oline: "\u203E", olt: "\u29C0", Omacr: "\u014C", omacr: "\u014D", Omega: "\u03A9", omega: "\u03C9", Omicron: "\u039F", omicron: "\u03BF", omid: "\u29B6", ominus: "\u2296", Oopf: "\u{1D546}", oopf: "\u{1D560}", opar: "\u29B7", OpenCurlyDoubleQuote: "\u201C", OpenCurlyQuote: "\u2018", operp: "\u29B9", oplus: "\u2295", orarr: "\u21BB", Or: "\u2A54", or: "\u2228", ord: "\u2A5D", order: "\u2134", orderof: "\u2134", ordf: "\xAA", ordm: "\xBA", origof: "\u22B6", oror: "\u2A56", orslope: "\u2A57", orv: "\u2A5B", oS: "\u24C8", Oscr: "\u{1D4AA}", oscr: "\u2134", Oslash: "\xD8", oslash: "\xF8", osol: "\u2298", Otilde: "\xD5", otilde: "\xF5", otimesas: "\u2A36", Otimes: "\u2A37", otimes: "\u2297", Ouml: "\xD6", ouml: "\xF6", ovbar: "\u233D", OverBar: "\u203E", OverBrace: "\u23DE", OverBracket: "\u23B4", OverParenthesis: "\u23DC", para: "\xB6", parallel: "\u2225", par: "\u2225", parsim: "\u2AF3", parsl: "\u2AFD", part: "\u2202", PartialD: "\u2202", Pcy: "\u041F", pcy: "\u043F", percnt: "%", period: ".", permil: "\u2030", perp: "\u22A5", pertenk: "\u2031", Pfr: "\u{1D513}", pfr: "\u{1D52D}", Phi: "\u03A6", phi: "\u03C6", phiv: "\u03D5", phmmat: "\u2133", phone: "\u260E", Pi: "\u03A0", pi: "\u03C0", pitchfork: "\u22D4", piv: "\u03D6", planck: "\u210F", planckh: "\u210E", plankv: "\u210F", plusacir: "\u2A23", plusb: "\u229E", pluscir: "\u2A22", plus: "+", plusdo: "\u2214", plusdu: "\u2A25", pluse: "\u2A72", PlusMinus: "\xB1", plusmn: "\xB1", plussim: "\u2A26", plustwo: "\u2A27", pm: "\xB1", Poincareplane: "\u210C", pointint: "\u2A15", popf: "\u{1D561}", Popf: "\u2119", pound: "\xA3", prap: "\u2AB7", Pr: "\u2ABB", pr: "\u227A", prcue: "\u227C", precapprox: "\u2AB7", prec: "\u227A", preccurlyeq: "\u227C", Precedes: "\u227A", PrecedesEqual: "\u2AAF", PrecedesSlantEqual: "\u227C", PrecedesTilde: "\u227E", preceq: "\u2AAF", precnapprox: "\u2AB9", precneqq: "\u2AB5", precnsim: "\u22E8", pre: "\u2AAF", prE: "\u2AB3", precsim: "\u227E", prime: "\u2032", Prime: "\u2033", primes: "\u2119", prnap: "\u2AB9", prnE: "\u2AB5", prnsim: "\u22E8", prod: "\u220F", Product: "\u220F", profalar: "\u232E", profline: "\u2312", profsurf: "\u2313", prop: "\u221D", Proportional: "\u221D", Proportion: "\u2237", propto: "\u221D", prsim: "\u227E", prurel: "\u22B0", Pscr: "\u{1D4AB}", pscr: "\u{1D4C5}", Psi: "\u03A8", psi: "\u03C8", puncsp: "\u2008", Qfr: "\u{1D514}", qfr: "\u{1D52E}", qint: "\u2A0C", qopf: "\u{1D562}", Qopf: "\u211A", qprime: "\u2057", Qscr: "\u{1D4AC}", qscr: "\u{1D4C6}", quaternions: "\u210D", quatint: "\u2A16", quest: "?", questeq: "\u225F", quot: '"', QUOT: '"', rAarr: "\u21DB", race: "\u223D\u0331", Racute: "\u0154", racute: "\u0155", radic: "\u221A", raemptyv: "\u29B3", rang: "\u27E9", Rang: "\u27EB", rangd: "\u2992", range: "\u29A5", rangle: "\u27E9", raquo: "\xBB", rarrap: "\u2975", rarrb: "\u21E5", rarrbfs: "\u2920", rarrc: "\u2933", rarr: "\u2192", Rarr: "\u21A0", rArr: "\u21D2", rarrfs: "\u291E", rarrhk: "\u21AA", rarrlp: "\u21AC", rarrpl: "\u2945", rarrsim: "\u2974", Rarrtl: "\u2916", rarrtl: "\u21A3", rarrw: "\u219D", ratail: "\u291A", rAtail: "\u291C", ratio: "\u2236", rationals: "\u211A", rbarr: "\u290D", rBarr: "\u290F", RBarr: "\u2910", rbbrk: "\u2773", rbrace: "}", rbrack: "]", rbrke: "\u298C", rbrksld: "\u298E", rbrkslu: "\u2990", Rcaron: "\u0158", rcaron: "\u0159", Rcedil: "\u0156", rcedil: "\u0157", rceil: "\u2309", rcub: "}", Rcy: "\u0420", rcy: "\u0440", rdca: "\u2937", rdldhar: "\u2969", rdquo: "\u201D", rdquor: "\u201D", rdsh: "\u21B3", real: "\u211C", realine: "\u211B", realpart: "\u211C", reals: "\u211D", Re: "\u211C", rect: "\u25AD", reg: "\xAE", REG: "\xAE", ReverseElement: "\u220B", ReverseEquilibrium: "\u21CB", ReverseUpEquilibrium: "\u296F", rfisht: "\u297D", rfloor: "\u230B", rfr: "\u{1D52F}", Rfr: "\u211C", rHar: "\u2964", rhard: "\u21C1", rharu: "\u21C0", rharul: "\u296C", Rho: "\u03A1", rho: "\u03C1", rhov: "\u03F1", RightAngleBracket: "\u27E9", RightArrowBar: "\u21E5", rightarrow: "\u2192", RightArrow: "\u2192", Rightarrow: "\u21D2", RightArrowLeftArrow: "\u21C4", rightarrowtail: "\u21A3", RightCeiling: "\u2309", RightDoubleBracket: "\u27E7", RightDownTeeVector: "\u295D", RightDownVectorBar: "\u2955", RightDownVector: "\u21C2", RightFloor: "\u230B", rightharpoondown: "\u21C1", rightharpoonup: "\u21C0", rightleftarrows: "\u21C4", rightleftharpoons: "\u21CC", rightrightarrows: "\u21C9", rightsquigarrow: "\u219D", RightTeeArrow: "\u21A6", RightTee: "\u22A2", RightTeeVector: "\u295B", rightthreetimes: "\u22CC", RightTriangleBar: "\u29D0", RightTriangle: "\u22B3", RightTriangleEqual: "\u22B5", RightUpDownVector: "\u294F", RightUpTeeVector: "\u295C", RightUpVectorBar: "\u2954", RightUpVector: "\u21BE", RightVectorBar: "\u2953", RightVector: "\u21C0", ring: "\u02DA", risingdotseq: "\u2253", rlarr: "\u21C4", rlhar: "\u21CC", rlm: "\u200F", rmoustache: "\u23B1", rmoust: "\u23B1", rnmid: "\u2AEE", roang: "\u27ED", roarr: "\u21FE", robrk: "\u27E7", ropar: "\u2986", ropf: "\u{1D563}", Ropf: "\u211D", roplus: "\u2A2E", rotimes: "\u2A35", RoundImplies: "\u2970", rpar: ")", rpargt: "\u2994", rppolint: "\u2A12", rrarr: "\u21C9", Rrightarrow: "\u21DB", rsaquo: "\u203A", rscr: "\u{1D4C7}", Rscr: "\u211B", rsh: "\u21B1", Rsh: "\u21B1", rsqb: "]", rsquo: "\u2019", rsquor: "\u2019", rthree: "\u22CC", rtimes: "\u22CA", rtri: "\u25B9", rtrie: "\u22B5", rtrif: "\u25B8", rtriltri: "\u29CE", RuleDelayed: "\u29F4", ruluhar: "\u2968", rx: "\u211E", Sacute: "\u015A", sacute: "\u015B", sbquo: "\u201A", scap: "\u2AB8", Scaron: "\u0160", scaron: "\u0161", Sc: "\u2ABC", sc: "\u227B", sccue: "\u227D", sce: "\u2AB0", scE: "\u2AB4", Scedil: "\u015E", scedil: "\u015F", Scirc: "\u015C", scirc: "\u015D", scnap: "\u2ABA", scnE: "\u2AB6", scnsim: "\u22E9", scpolint: "\u2A13", scsim: "\u227F", Scy: "\u0421", scy: "\u0441", sdotb: "\u22A1", sdot: "\u22C5", sdote: "\u2A66", searhk: "\u2925", searr: "\u2198", seArr: "\u21D8", searrow: "\u2198", sect: "\xA7", semi: ";", seswar: "\u2929", setminus: "\u2216", setmn: "\u2216", sext: "\u2736", Sfr: "\u{1D516}", sfr: "\u{1D530}", sfrown: "\u2322", sharp: "\u266F", SHCHcy: "\u0429", shchcy: "\u0449", SHcy: "\u0428", shcy: "\u0448", ShortDownArrow: "\u2193", ShortLeftArrow: "\u2190", shortmid: "\u2223", shortparallel: "\u2225", ShortRightArrow: "\u2192", ShortUpArrow: "\u2191", shy: "\xAD", Sigma: "\u03A3", sigma: "\u03C3", sigmaf: "\u03C2", sigmav: "\u03C2", sim: "\u223C", simdot: "\u2A6A", sime: "\u2243", simeq: "\u2243", simg: "\u2A9E", simgE: "\u2AA0", siml: "\u2A9D", simlE: "\u2A9F", simne: "\u2246", simplus: "\u2A24", simrarr: "\u2972", slarr: "\u2190", SmallCircle: "\u2218", smallsetminus: "\u2216", smashp: "\u2A33", smeparsl: "\u29E4", smid: "\u2223", smile: "\u2323", smt: "\u2AAA", smte: "\u2AAC", smtes: "\u2AAC\uFE00", SOFTcy: "\u042C", softcy: "\u044C", solbar: "\u233F", solb: "\u29C4", sol: "/", Sopf: "\u{1D54A}", sopf: "\u{1D564}", spades: "\u2660", spadesuit: "\u2660", spar: "\u2225", sqcap: "\u2293", sqcaps: "\u2293\uFE00", sqcup: "\u2294", sqcups: "\u2294\uFE00", Sqrt: "\u221A", sqsub: "\u228F", sqsube: "\u2291", sqsubset: "\u228F", sqsubseteq: "\u2291", sqsup: "\u2290", sqsupe: "\u2292", sqsupset: "\u2290", sqsupseteq: "\u2292", square: "\u25A1", Square: "\u25A1", SquareIntersection: "\u2293", SquareSubset: "\u228F", SquareSubsetEqual: "\u2291", SquareSuperset: "\u2290", SquareSupersetEqual: "\u2292", SquareUnion: "\u2294", squarf: "\u25AA", squ: "\u25A1", squf: "\u25AA", srarr: "\u2192", Sscr: "\u{1D4AE}", sscr: "\u{1D4C8}", ssetmn: "\u2216", ssmile: "\u2323", sstarf: "\u22C6", Star: "\u22C6", star: "\u2606", starf: "\u2605", straightepsilon: "\u03F5", straightphi: "\u03D5", strns: "\xAF", sub: "\u2282", Sub: "\u22D0", subdot: "\u2ABD", subE: "\u2AC5", sube: "\u2286", subedot: "\u2AC3", submult: "\u2AC1", subnE: "\u2ACB", subne: "\u228A", subplus: "\u2ABF", subrarr: "\u2979", subset: "\u2282", Subset: "\u22D0", subseteq: "\u2286", subseteqq: "\u2AC5", SubsetEqual: "\u2286", subsetneq: "\u228A", subsetneqq: "\u2ACB", subsim: "\u2AC7", subsub: "\u2AD5", subsup: "\u2AD3", succapprox: "\u2AB8", succ: "\u227B", succcurlyeq: "\u227D", Succeeds: "\u227B", SucceedsEqual: "\u2AB0", SucceedsSlantEqual: "\u227D", SucceedsTilde: "\u227F", succeq: "\u2AB0", succnapprox: "\u2ABA", succneqq: "\u2AB6", succnsim: "\u22E9", succsim: "\u227F", SuchThat: "\u220B", sum: "\u2211", Sum: "\u2211", sung: "\u266A", sup1: "\xB9", sup2: "\xB2", sup3: "\xB3", sup: "\u2283", Sup: "\u22D1", supdot: "\u2ABE", supdsub: "\u2AD8", supE: "\u2AC6", supe: "\u2287", supedot: "\u2AC4", Superset: "\u2283", SupersetEqual: "\u2287", suphsol: "\u27C9", suphsub: "\u2AD7", suplarr: "\u297B", supmult: "\u2AC2", supnE: "\u2ACC", supne: "\u228B", supplus: "\u2AC0", supset: "\u2283", Supset: "\u22D1", supseteq: "\u2287", supseteqq: "\u2AC6", supsetneq: "\u228B", supsetneqq: "\u2ACC", supsim: "\u2AC8", supsub: "\u2AD4", supsup: "\u2AD6", swarhk: "\u2926", swarr: "\u2199", swArr: "\u21D9", swarrow: "\u2199", swnwar: "\u292A", szlig: "\xDF", Tab: "	", target: "\u2316", Tau: "\u03A4", tau: "\u03C4", tbrk: "\u23B4", Tcaron: "\u0164", tcaron: "\u0165", Tcedil: "\u0162", tcedil: "\u0163", Tcy: "\u0422", tcy: "\u0442", tdot: "\u20DB", telrec: "\u2315", Tfr: "\u{1D517}", tfr: "\u{1D531}", there4: "\u2234", therefore: "\u2234", Therefore: "\u2234", Theta: "\u0398", theta: "\u03B8", thetasym: "\u03D1", thetav: "\u03D1", thickapprox: "\u2248", thicksim: "\u223C", ThickSpace: "\u205F\u200A", ThinSpace: "\u2009", thinsp: "\u2009", thkap: "\u2248", thksim: "\u223C", THORN: "\xDE", thorn: "\xFE", tilde: "\u02DC", Tilde: "\u223C", TildeEqual: "\u2243", TildeFullEqual: "\u2245", TildeTilde: "\u2248", timesbar: "\u2A31", timesb: "\u22A0", times: "\xD7", timesd: "\u2A30", tint: "\u222D", toea: "\u2928", topbot: "\u2336", topcir: "\u2AF1", top: "\u22A4", Topf: "\u{1D54B}", topf: "\u{1D565}", topfork: "\u2ADA", tosa: "\u2929", tprime: "\u2034", trade: "\u2122", TRADE: "\u2122", triangle: "\u25B5", triangledown: "\u25BF", triangleleft: "\u25C3", trianglelefteq: "\u22B4", triangleq: "\u225C", triangleright: "\u25B9", trianglerighteq: "\u22B5", tridot: "\u25EC", trie: "\u225C", triminus: "\u2A3A", TripleDot: "\u20DB", triplus: "\u2A39", trisb: "\u29CD", tritime: "\u2A3B", trpezium: "\u23E2", Tscr: "\u{1D4AF}", tscr: "\u{1D4C9}", TScy: "\u0426", tscy: "\u0446", TSHcy: "\u040B", tshcy: "\u045B", Tstrok: "\u0166", tstrok: "\u0167", twixt: "\u226C", twoheadleftarrow: "\u219E", twoheadrightarrow: "\u21A0", Uacute: "\xDA", uacute: "\xFA", uarr: "\u2191", Uarr: "\u219F", uArr: "\u21D1", Uarrocir: "\u2949", Ubrcy: "\u040E", ubrcy: "\u045E", Ubreve: "\u016C", ubreve: "\u016D", Ucirc: "\xDB", ucirc: "\xFB", Ucy: "\u0423", ucy: "\u0443", udarr: "\u21C5", Udblac: "\u0170", udblac: "\u0171", udhar: "\u296E", ufisht: "\u297E", Ufr: "\u{1D518}", ufr: "\u{1D532}", Ugrave: "\xD9", ugrave: "\xF9", uHar: "\u2963", uharl: "\u21BF", uharr: "\u21BE", uhblk: "\u2580", ulcorn: "\u231C", ulcorner: "\u231C", ulcrop: "\u230F", ultri: "\u25F8", Umacr: "\u016A", umacr: "\u016B", uml: "\xA8", UnderBar: "_", UnderBrace: "\u23DF", UnderBracket: "\u23B5", UnderParenthesis: "\u23DD", Union: "\u22C3", UnionPlus: "\u228E", Uogon: "\u0172", uogon: "\u0173", Uopf: "\u{1D54C}", uopf: "\u{1D566}", UpArrowBar: "\u2912", uparrow: "\u2191", UpArrow: "\u2191", Uparrow: "\u21D1", UpArrowDownArrow: "\u21C5", updownarrow: "\u2195", UpDownArrow: "\u2195", Updownarrow: "\u21D5", UpEquilibrium: "\u296E", upharpoonleft: "\u21BF", upharpoonright: "\u21BE", uplus: "\u228E", UpperLeftArrow: "\u2196", UpperRightArrow: "\u2197", upsi: "\u03C5", Upsi: "\u03D2", upsih: "\u03D2", Upsilon: "\u03A5", upsilon: "\u03C5", UpTeeArrow: "\u21A5", UpTee: "\u22A5", upuparrows: "\u21C8", urcorn: "\u231D", urcorner: "\u231D", urcrop: "\u230E", Uring: "\u016E", uring: "\u016F", urtri: "\u25F9", Uscr: "\u{1D4B0}", uscr: "\u{1D4CA}", utdot: "\u22F0", Utilde: "\u0168", utilde: "\u0169", utri: "\u25B5", utrif: "\u25B4", uuarr: "\u21C8", Uuml: "\xDC", uuml: "\xFC", uwangle: "\u29A7", vangrt: "\u299C", varepsilon: "\u03F5", varkappa: "\u03F0", varnothing: "\u2205", varphi: "\u03D5", varpi: "\u03D6", varpropto: "\u221D", varr: "\u2195", vArr: "\u21D5", varrho: "\u03F1", varsigma: "\u03C2", varsubsetneq: "\u228A\uFE00", varsubsetneqq: "\u2ACB\uFE00", varsupsetneq: "\u228B\uFE00", varsupsetneqq: "\u2ACC\uFE00", vartheta: "\u03D1", vartriangleleft: "\u22B2", vartriangleright: "\u22B3", vBar: "\u2AE8", Vbar: "\u2AEB", vBarv: "\u2AE9", Vcy: "\u0412", vcy: "\u0432", vdash: "\u22A2", vDash: "\u22A8", Vdash: "\u22A9", VDash: "\u22AB", Vdashl: "\u2AE6", veebar: "\u22BB", vee: "\u2228", Vee: "\u22C1", veeeq: "\u225A", vellip: "\u22EE", verbar: "|", Verbar: "\u2016", vert: "|", Vert: "\u2016", VerticalBar: "\u2223", VerticalLine: "|", VerticalSeparator: "\u2758", VerticalTilde: "\u2240", VeryThinSpace: "\u200A", Vfr: "\u{1D519}", vfr: "\u{1D533}", vltri: "\u22B2", vnsub: "\u2282\u20D2", vnsup: "\u2283\u20D2", Vopf: "\u{1D54D}", vopf: "\u{1D567}", vprop: "\u221D", vrtri: "\u22B3", Vscr: "\u{1D4B1}", vscr: "\u{1D4CB}", vsubnE: "\u2ACB\uFE00", vsubne: "\u228A\uFE00", vsupnE: "\u2ACC\uFE00", vsupne: "\u228B\uFE00", Vvdash: "\u22AA", vzigzag: "\u299A", Wcirc: "\u0174", wcirc: "\u0175", wedbar: "\u2A5F", wedge: "\u2227", Wedge: "\u22C0", wedgeq: "\u2259", weierp: "\u2118", Wfr: "\u{1D51A}", wfr: "\u{1D534}", Wopf: "\u{1D54E}", wopf: "\u{1D568}", wp: "\u2118", wr: "\u2240", wreath: "\u2240", Wscr: "\u{1D4B2}", wscr: "\u{1D4CC}", xcap: "\u22C2", xcirc: "\u25EF", xcup: "\u22C3", xdtri: "\u25BD", Xfr: "\u{1D51B}", xfr: "\u{1D535}", xharr: "\u27F7", xhArr: "\u27FA", Xi: "\u039E", xi: "\u03BE", xlarr: "\u27F5", xlArr: "\u27F8", xmap: "\u27FC", xnis: "\u22FB", xodot: "\u2A00", Xopf: "\u{1D54F}", xopf: "\u{1D569}", xoplus: "\u2A01", xotime: "\u2A02", xrarr: "\u27F6", xrArr: "\u27F9", Xscr: "\u{1D4B3}", xscr: "\u{1D4CD}", xsqcup: "\u2A06", xuplus: "\u2A04", xutri: "\u25B3", xvee: "\u22C1", xwedge: "\u22C0", Yacute: "\xDD", yacute: "\xFD", YAcy: "\u042F", yacy: "\u044F", Ycirc: "\u0176", ycirc: "\u0177", Ycy: "\u042B", ycy: "\u044B", yen: "\xA5", Yfr: "\u{1D51C}", yfr: "\u{1D536}", YIcy: "\u0407", yicy: "\u0457", Yopf: "\u{1D550}", yopf: "\u{1D56A}", Yscr: "\u{1D4B4}", yscr: "\u{1D4CE}", YUcy: "\u042E", yucy: "\u044E", yuml: "\xFF", Yuml: "\u0178", Zacute: "\u0179", zacute: "\u017A", Zcaron: "\u017D", zcaron: "\u017E", Zcy: "\u0417", zcy: "\u0437", Zdot: "\u017B", zdot: "\u017C", zeetrf: "\u2128", ZeroWidthSpace: "\u200B", Zeta: "\u0396", zeta: "\u03B6", zfr: "\u{1D537}", Zfr: "\u2128", ZHcy: "\u0416", zhcy: "\u0436", zigrarr: "\u21DD", zopf: "\u{1D56B}", Zopf: "\u2124", Zscr: "\u{1D4B5}", zscr: "\u{1D4CF}", zwj: "\u200D", zwnj: "\u200C" };
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/maps/legacy.json
  var require_legacy2 = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/maps/legacy.json"(exports, module) {
      module.exports = { Aacute: "\xC1", aacute: "\xE1", Acirc: "\xC2", acirc: "\xE2", acute: "\xB4", AElig: "\xC6", aelig: "\xE6", Agrave: "\xC0", agrave: "\xE0", amp: "&", AMP: "&", Aring: "\xC5", aring: "\xE5", Atilde: "\xC3", atilde: "\xE3", Auml: "\xC4", auml: "\xE4", brvbar: "\xA6", Ccedil: "\xC7", ccedil: "\xE7", cedil: "\xB8", cent: "\xA2", copy: "\xA9", COPY: "\xA9", curren: "\xA4", deg: "\xB0", divide: "\xF7", Eacute: "\xC9", eacute: "\xE9", Ecirc: "\xCA", ecirc: "\xEA", Egrave: "\xC8", egrave: "\xE8", ETH: "\xD0", eth: "\xF0", Euml: "\xCB", euml: "\xEB", frac12: "\xBD", frac14: "\xBC", frac34: "\xBE", gt: ">", GT: ">", Iacute: "\xCD", iacute: "\xED", Icirc: "\xCE", icirc: "\xEE", iexcl: "\xA1", Igrave: "\xCC", igrave: "\xEC", iquest: "\xBF", Iuml: "\xCF", iuml: "\xEF", laquo: "\xAB", lt: "<", LT: "<", macr: "\xAF", micro: "\xB5", middot: "\xB7", nbsp: "\xA0", not: "\xAC", Ntilde: "\xD1", ntilde: "\xF1", Oacute: "\xD3", oacute: "\xF3", Ocirc: "\xD4", ocirc: "\xF4", Ograve: "\xD2", ograve: "\xF2", ordf: "\xAA", ordm: "\xBA", Oslash: "\xD8", oslash: "\xF8", Otilde: "\xD5", otilde: "\xF5", Ouml: "\xD6", ouml: "\xF6", para: "\xB6", plusmn: "\xB1", pound: "\xA3", quot: '"', QUOT: '"', raquo: "\xBB", reg: "\xAE", REG: "\xAE", sect: "\xA7", shy: "\xAD", sup1: "\xB9", sup2: "\xB2", sup3: "\xB3", szlig: "\xDF", THORN: "\xDE", thorn: "\xFE", times: "\xD7", Uacute: "\xDA", uacute: "\xFA", Ucirc: "\xDB", ucirc: "\xFB", Ugrave: "\xD9", ugrave: "\xF9", uml: "\xA8", Uuml: "\xDC", uuml: "\xFC", Yacute: "\xDD", yacute: "\xFD", yen: "\xA5", yuml: "\xFF" };
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/maps/xml.json
  var require_xml2 = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/maps/xml.json"(exports, module) {
      module.exports = { amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' };
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/maps/decode.json
  var require_decode2 = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/maps/decode.json"(exports, module) {
      module.exports = { "0": 65533, "128": 8364, "130": 8218, "131": 402, "132": 8222, "133": 8230, "134": 8224, "135": 8225, "136": 710, "137": 8240, "138": 352, "139": 8249, "140": 338, "142": 381, "145": 8216, "146": 8217, "147": 8220, "148": 8221, "149": 8226, "150": 8211, "151": 8212, "152": 732, "153": 8482, "154": 353, "155": 8250, "156": 339, "158": 382, "159": 376 };
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/decode_codepoint.js
  var require_decode_codepoint2 = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/decode_codepoint.js"(exports) {
      "use strict";
      init_esbuild_process_shim();
      var __importDefault = exports && exports.__importDefault || function(mod) {
        return mod && mod.__esModule ? mod : { "default": mod };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      var decode_json_1 = __importDefault(require_decode2());
      var fromCodePoint = (
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        String.fromCodePoint || function(codePoint) {
          var output = "";
          if (codePoint > 65535) {
            codePoint -= 65536;
            output += String.fromCharCode(codePoint >>> 10 & 1023 | 55296);
            codePoint = 56320 | codePoint & 1023;
          }
          output += String.fromCharCode(codePoint);
          return output;
        }
      );
      function decodeCodePoint(codePoint) {
        if (codePoint >= 55296 && codePoint <= 57343 || codePoint > 1114111) {
          return "\uFFFD";
        }
        if (codePoint in decode_json_1.default) {
          codePoint = decode_json_1.default[codePoint];
        }
        return fromCodePoint(codePoint);
      }
      exports.default = decodeCodePoint;
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/decode.js
  var require_decode3 = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/decode.js"(exports) {
      "use strict";
      init_esbuild_process_shim();
      var __importDefault = exports && exports.__importDefault || function(mod) {
        return mod && mod.__esModule ? mod : { "default": mod };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.decodeHTML = exports.decodeHTMLStrict = exports.decodeXML = void 0;
      var entities_json_1 = __importDefault(require_entities2());
      var legacy_json_1 = __importDefault(require_legacy2());
      var xml_json_1 = __importDefault(require_xml2());
      var decode_codepoint_1 = __importDefault(require_decode_codepoint2());
      var strictEntityRe = /&(?:[a-zA-Z0-9]+|#[xX][\da-fA-F]+|#\d+);/g;
      exports.decodeXML = getStrictDecoder(xml_json_1.default);
      exports.decodeHTMLStrict = getStrictDecoder(entities_json_1.default);
      function getStrictDecoder(map2) {
        var replace = getReplacer(map2);
        return function(str) {
          return String(str).replace(strictEntityRe, replace);
        };
      }
      var sorter = function(a, b) {
        return a < b ? 1 : -1;
      };
      exports.decodeHTML = (function() {
        var legacy = Object.keys(legacy_json_1.default).sort(sorter);
        var keys2 = Object.keys(entities_json_1.default).sort(sorter);
        for (var i = 0, j = 0; i < keys2.length; i++) {
          if (legacy[j] === keys2[i]) {
            keys2[i] += ";?";
            j++;
          } else {
            keys2[i] += ";";
          }
        }
        var re = new RegExp("&(?:" + keys2.join("|") + "|#[xX][\\da-fA-F]+;?|#\\d+;?)", "g");
        var replace = getReplacer(entities_json_1.default);
        function replacer(str) {
          if (str.substr(-1) !== ";")
            str += ";";
          return replace(str);
        }
        return function(str) {
          return String(str).replace(re, replacer);
        };
      })();
      function getReplacer(map2) {
        return function replace(str) {
          if (str.charAt(1) === "#") {
            var secondChar = str.charAt(2);
            if (secondChar === "X" || secondChar === "x") {
              return decode_codepoint_1.default(parseInt(str.substr(3), 16));
            }
            return decode_codepoint_1.default(parseInt(str.substr(2), 10));
          }
          return map2[str.slice(1, -1)] || str;
        };
      }
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/encode.js
  var require_encode = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/encode.js"(exports) {
      "use strict";
      init_esbuild_process_shim();
      var __importDefault = exports && exports.__importDefault || function(mod) {
        return mod && mod.__esModule ? mod : { "default": mod };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.escapeUTF8 = exports.escape = exports.encodeNonAsciiHTML = exports.encodeHTML = exports.encodeXML = void 0;
      var xml_json_1 = __importDefault(require_xml2());
      var inverseXML = getInverseObj(xml_json_1.default);
      var xmlReplacer = getInverseReplacer(inverseXML);
      exports.encodeXML = getASCIIEncoder(inverseXML);
      var entities_json_1 = __importDefault(require_entities2());
      var inverseHTML = getInverseObj(entities_json_1.default);
      var htmlReplacer = getInverseReplacer(inverseHTML);
      exports.encodeHTML = getInverse(inverseHTML, htmlReplacer);
      exports.encodeNonAsciiHTML = getASCIIEncoder(inverseHTML);
      function getInverseObj(obj) {
        return Object.keys(obj).sort().reduce(function(inverse, name) {
          inverse[obj[name]] = "&" + name + ";";
          return inverse;
        }, {});
      }
      function getInverseReplacer(inverse) {
        var single = [];
        var multiple = [];
        for (var _i = 0, _a = Object.keys(inverse); _i < _a.length; _i++) {
          var k = _a[_i];
          if (k.length === 1) {
            single.push("\\" + k);
          } else {
            multiple.push(k);
          }
        }
        single.sort();
        for (var start = 0; start < single.length - 1; start++) {
          var end = start;
          while (end < single.length - 1 && single[end].charCodeAt(1) + 1 === single[end + 1].charCodeAt(1)) {
            end += 1;
          }
          var count = 1 + end - start;
          if (count < 3)
            continue;
          single.splice(start, count, single[start] + "-" + single[end]);
        }
        multiple.unshift("[" + single.join("") + "]");
        return new RegExp(multiple.join("|"), "g");
      }
      var reNonASCII = /(?:[\x80-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/g;
      var getCodePoint = (
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        String.prototype.codePointAt != null ? (
          // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
          function(str) {
            return str.codePointAt(0);
          }
        ) : (
          // http://mathiasbynens.be/notes/javascript-encoding#surrogate-formulae
          function(c) {
            return (c.charCodeAt(0) - 55296) * 1024 + c.charCodeAt(1) - 56320 + 65536;
          }
        )
      );
      function singleCharReplacer(c) {
        return "&#x" + (c.length > 1 ? getCodePoint(c) : c.charCodeAt(0)).toString(16).toUpperCase() + ";";
      }
      function getInverse(inverse, re) {
        return function(data) {
          return data.replace(re, function(name) {
            return inverse[name];
          }).replace(reNonASCII, singleCharReplacer);
        };
      }
      var reEscapeChars = new RegExp(xmlReplacer.source + "|" + reNonASCII.source, "g");
      function escape(data) {
        return data.replace(reEscapeChars, singleCharReplacer);
      }
      exports.escape = escape;
      function escapeUTF8(data) {
        return data.replace(xmlReplacer, singleCharReplacer);
      }
      exports.escapeUTF8 = escapeUTF8;
      function getASCIIEncoder(obj) {
        return function(data) {
          return data.replace(reEscapeChars, function(c) {
            return obj[c] || singleCharReplacer(c);
          });
        };
      }
    }
  });

  // node_modules/dom-serializer/node_modules/entities/lib/index.js
  var require_lib2 = __commonJS({
    "node_modules/dom-serializer/node_modules/entities/lib/index.js"(exports) {
      "use strict";
      init_esbuild_process_shim();
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.decodeXMLStrict = exports.decodeHTML5Strict = exports.decodeHTML4Strict = exports.decodeHTML5 = exports.decodeHTML4 = exports.decodeHTMLStrict = exports.decodeHTML = exports.decodeXML = exports.encodeHTML5 = exports.encodeHTML4 = exports.escapeUTF8 = exports.escape = exports.encodeNonAsciiHTML = exports.encodeHTML = exports.encodeXML = exports.encode = exports.decodeStrict = exports.decode = void 0;
      var decode_1 = require_decode3();
      var encode_1 = require_encode();
      function decode(data, level) {
        return (!level || level <= 0 ? decode_1.decodeXML : decode_1.decodeHTML)(data);
      }
      exports.decode = decode;
      function decodeStrict(data, level) {
        return (!level || level <= 0 ? decode_1.decodeXML : decode_1.decodeHTMLStrict)(data);
      }
      exports.decodeStrict = decodeStrict;
      function encode(data, level) {
        return (!level || level <= 0 ? encode_1.encodeXML : encode_1.encodeHTML)(data);
      }
      exports.encode = encode;
      var encode_2 = require_encode();
      Object.defineProperty(exports, "encodeXML", { enumerable: true, get: function() {
        return encode_2.encodeXML;
      } });
      Object.defineProperty(exports, "encodeHTML", { enumerable: true, get: function() {
        return encode_2.encodeHTML;
      } });
      Object.defineProperty(exports, "encodeNonAsciiHTML", { enumerable: true, get: function() {
        return encode_2.encodeNonAsciiHTML;
      } });
      Object.defineProperty(exports, "escape", { enumerable: true, get: function() {
        return encode_2.escape;
      } });
      Object.defineProperty(exports, "escapeUTF8", { enumerable: true, get: function() {
        return encode_2.escapeUTF8;
      } });
      Object.defineProperty(exports, "encodeHTML4", { enumerable: true, get: function() {
        return encode_2.encodeHTML;
      } });
      Object.defineProperty(exports, "encodeHTML5", { enumerable: true, get: function() {
        return encode_2.encodeHTML;
      } });
      var decode_2 = require_decode3();
      Object.defineProperty(exports, "decodeXML", { enumerable: true, get: function() {
        return decode_2.decodeXML;
      } });
      Object.defineProperty(exports, "decodeHTML", { enumerable: true, get: function() {
        return decode_2.decodeHTML;
      } });
      Object.defineProperty(exports, "decodeHTMLStrict", { enumerable: true, get: function() {
        return decode_2.decodeHTMLStrict;
      } });
      Object.defineProperty(exports, "decodeHTML4", { enumerable: true, get: function() {
        return decode_2.decodeHTML;
      } });
      Object.defineProperty(exports, "decodeHTML5", { enumerable: true, get: function() {
        return decode_2.decodeHTML;
      } });
      Object.defineProperty(exports, "decodeHTML4Strict", { enumerable: true, get: function() {
        return decode_2.decodeHTMLStrict;
      } });
      Object.defineProperty(exports, "decodeHTML5Strict", { enumerable: true, get: function() {
        return decode_2.decodeHTMLStrict;
      } });
      Object.defineProperty(exports, "decodeXMLStrict", { enumerable: true, get: function() {
        return decode_2.decodeXML;
      } });
    }
  });

  // node_modules/dom-serializer/foreignNames.json
  var require_foreignNames = __commonJS({
    "node_modules/dom-serializer/foreignNames.json"(exports, module) {
      module.exports = {
        elementNames: {
          altglyph: "altGlyph",
          altglyphdef: "altGlyphDef",
          altglyphitem: "altGlyphItem",
          animatecolor: "animateColor",
          animatemotion: "animateMotion",
          animatetransform: "animateTransform",
          clippath: "clipPath",
          feblend: "feBlend",
          fecolormatrix: "feColorMatrix",
          fecomponenttransfer: "feComponentTransfer",
          fecomposite: "feComposite",
          feconvolvematrix: "feConvolveMatrix",
          fediffuselighting: "feDiffuseLighting",
          fedisplacementmap: "feDisplacementMap",
          fedistantlight: "feDistantLight",
          fedropshadow: "feDropShadow",
          feflood: "feFlood",
          fefunca: "feFuncA",
          fefuncb: "feFuncB",
          fefuncg: "feFuncG",
          fefuncr: "feFuncR",
          fegaussianblur: "feGaussianBlur",
          feimage: "feImage",
          femerge: "feMerge",
          femergenode: "feMergeNode",
          femorphology: "feMorphology",
          feoffset: "feOffset",
          fepointlight: "fePointLight",
          fespecularlighting: "feSpecularLighting",
          fespotlight: "feSpotLight",
          fetile: "feTile",
          feturbulence: "feTurbulence",
          foreignobject: "foreignObject",
          glyphref: "glyphRef",
          lineargradient: "linearGradient",
          radialgradient: "radialGradient",
          textpath: "textPath"
        },
        attributeNames: {
          definitionurl: "definitionURL",
          attributename: "attributeName",
          attributetype: "attributeType",
          basefrequency: "baseFrequency",
          baseprofile: "baseProfile",
          calcmode: "calcMode",
          clippathunits: "clipPathUnits",
          diffuseconstant: "diffuseConstant",
          edgemode: "edgeMode",
          filterunits: "filterUnits",
          glyphref: "glyphRef",
          gradienttransform: "gradientTransform",
          gradientunits: "gradientUnits",
          kernelmatrix: "kernelMatrix",
          kernelunitlength: "kernelUnitLength",
          keypoints: "keyPoints",
          keysplines: "keySplines",
          keytimes: "keyTimes",
          lengthadjust: "lengthAdjust",
          limitingconeangle: "limitingConeAngle",
          markerheight: "markerHeight",
          markerunits: "markerUnits",
          markerwidth: "markerWidth",
          maskcontentunits: "maskContentUnits",
          maskunits: "maskUnits",
          numoctaves: "numOctaves",
          pathlength: "pathLength",
          patterncontentunits: "patternContentUnits",
          patterntransform: "patternTransform",
          patternunits: "patternUnits",
          pointsatx: "pointsAtX",
          pointsaty: "pointsAtY",
          pointsatz: "pointsAtZ",
          preservealpha: "preserveAlpha",
          preserveaspectratio: "preserveAspectRatio",
          primitiveunits: "primitiveUnits",
          refx: "refX",
          refy: "refY",
          repeatcount: "repeatCount",
          repeatdur: "repeatDur",
          requiredextensions: "requiredExtensions",
          requiredfeatures: "requiredFeatures",
          specularconstant: "specularConstant",
          specularexponent: "specularExponent",
          spreadmethod: "spreadMethod",
          startoffset: "startOffset",
          stddeviation: "stdDeviation",
          stitchtiles: "stitchTiles",
          surfacescale: "surfaceScale",
          systemlanguage: "systemLanguage",
          tablevalues: "tableValues",
          targetx: "targetX",
          targety: "targetY",
          textlength: "textLength",
          viewbox: "viewBox",
          viewtarget: "viewTarget",
          xchannelselector: "xChannelSelector",
          ychannelselector: "yChannelSelector",
          zoomandpan: "zoomAndPan"
        }
      };
    }
  });

  // node_modules/dom-serializer/index.js
  var require_dom_serializer = __commonJS({
    "node_modules/dom-serializer/index.js"(exports, module) {
      init_esbuild_process_shim();
      var ElementType4 = require_lib();
      var entities = require_lib2();
      var foreignNames = require_foreignNames();
      foreignNames.elementNames.__proto__ = null;
      foreignNames.attributeNames.__proto__ = null;
      var unencodedElements = {
        __proto__: null,
        style: true,
        script: true,
        xmp: true,
        iframe: true,
        noembed: true,
        noframes: true,
        plaintext: true,
        noscript: true
      };
      function formatAttrs(attributes, opts) {
        if (!attributes) return;
        var output = "";
        var value;
        for (var key in attributes) {
          value = attributes[key];
          if (output) {
            output += " ";
          }
          if (opts.xmlMode === "foreign") {
            key = foreignNames.attributeNames[key] || key;
          }
          output += key;
          if (value !== null && value !== "" || opts.xmlMode) {
            output += '="' + (opts.decodeEntities ? entities.encodeXML(value) : value.replace(/\"/g, "&quot;")) + '"';
          }
        }
        return output;
      }
      var singleTag = {
        __proto__: null,
        area: true,
        base: true,
        basefont: true,
        br: true,
        col: true,
        command: true,
        embed: true,
        frame: true,
        hr: true,
        img: true,
        input: true,
        isindex: true,
        keygen: true,
        link: true,
        meta: true,
        param: true,
        source: true,
        track: true,
        wbr: true
      };
      var render = module.exports = function(dom, opts) {
        if (!Array.isArray(dom) && !dom.cheerio) dom = [dom];
        opts = opts || {};
        var output = "";
        for (var i = 0; i < dom.length; i++) {
          var elem = dom[i];
          if (elem.type === "root") output += render(elem.children, opts);
          else if (ElementType4.isTag(elem)) output += renderTag(elem, opts);
          else if (elem.type === ElementType4.Directive)
            output += renderDirective(elem);
          else if (elem.type === ElementType4.Comment) output += renderComment(elem);
          else if (elem.type === ElementType4.CDATA) output += renderCdata(elem);
          else output += renderText(elem, opts);
        }
        return output;
      };
      var foreignModeIntegrationPoints = [
        "mi",
        "mo",
        "mn",
        "ms",
        "mtext",
        "annotation-xml",
        "foreignObject",
        "desc",
        "title"
      ];
      function renderTag(elem, opts) {
        if (opts.xmlMode === "foreign") {
          elem.name = foreignNames.elementNames[elem.name] || elem.name;
          if (elem.parent && foreignModeIntegrationPoints.indexOf(elem.parent.name) >= 0)
            opts = Object.assign({}, opts, { xmlMode: false });
        }
        if (!opts.xmlMode && ["svg", "math"].indexOf(elem.name) >= 0) {
          opts = Object.assign({}, opts, { xmlMode: "foreign" });
        }
        var tag = "<" + elem.name;
        var attribs = formatAttrs(elem.attribs, opts);
        if (attribs) {
          tag += " " + attribs;
        }
        if (opts.xmlMode && (!elem.children || elem.children.length === 0)) {
          tag += "/>";
        } else {
          tag += ">";
          if (elem.children) {
            tag += render(elem.children, opts);
          }
          if (!singleTag[elem.name] || opts.xmlMode) {
            tag += "</" + elem.name + ">";
          }
        }
        return tag;
      }
      function renderDirective(elem) {
        return "<" + elem.data + ">";
      }
      function renderText(elem, opts) {
        var data = elem.data || "";
        if (opts.decodeEntities && !(elem.parent && elem.parent.name in unencodedElements)) {
          data = entities.encodeXML(data);
        }
        return data;
      }
      function renderCdata(elem) {
        return "<![CDATA[" + elem.children[0].data + "]]>";
      }
      function renderComment(elem) {
        return "<!--" + elem.data + "-->";
      }
    }
  });

  // node_modules/domutils/lib/stringify.js
  var require_stringify = __commonJS({
    "node_modules/domutils/lib/stringify.js"(exports, module) {
      init_esbuild_process_shim();
      var ElementType4 = require_domelementtype();
      var getOuterHTML2 = require_dom_serializer();
      var isTag = ElementType4.isTag;
      module.exports = {
        getInnerHTML: getInnerHTML2,
        getOuterHTML: getOuterHTML2,
        getText
      };
      function getInnerHTML2(elem, opts) {
        return elem.children ? elem.children.map(function(elem2) {
          return getOuterHTML2(elem2, opts);
        }).join("") : "";
      }
      function getText(elem) {
        if (Array.isArray(elem)) return elem.map(getText).join("");
        if (isTag(elem)) return elem.name === "br" ? "\n" : getText(elem.children);
        if (elem.type === ElementType4.CDATA) return getText(elem.children);
        if (elem.type === ElementType4.Text) return elem.data;
        return "";
      }
    }
  });

  // node_modules/domutils/lib/traversal.js
  var require_traversal = __commonJS({
    "node_modules/domutils/lib/traversal.js"(exports) {
      init_esbuild_process_shim();
      var getChildren = exports.getChildren = function(elem) {
        return elem.children;
      };
      var getParent = exports.getParent = function(elem) {
        return elem.parent;
      };
      exports.getSiblings = function(elem) {
        var parent = getParent(elem);
        return parent ? getChildren(parent) : [elem];
      };
      exports.getAttributeValue = function(elem, name) {
        return elem.attribs && elem.attribs[name];
      };
      exports.hasAttrib = function(elem, name) {
        return !!elem.attribs && hasOwnProperty.call(elem.attribs, name);
      };
      exports.getName = function(elem) {
        return elem.name;
      };
    }
  });

  // node_modules/domutils/lib/manipulation.js
  var require_manipulation = __commonJS({
    "node_modules/domutils/lib/manipulation.js"(exports) {
      init_esbuild_process_shim();
      exports.removeElement = function(elem) {
        if (elem.prev) elem.prev.next = elem.next;
        if (elem.next) elem.next.prev = elem.prev;
        if (elem.parent) {
          var childs = elem.parent.children;
          childs.splice(childs.lastIndexOf(elem), 1);
        }
      };
      exports.replaceElement = function(elem, replacement) {
        var prev = replacement.prev = elem.prev;
        if (prev) {
          prev.next = replacement;
        }
        var next = replacement.next = elem.next;
        if (next) {
          next.prev = replacement;
        }
        var parent = replacement.parent = elem.parent;
        if (parent) {
          var childs = parent.children;
          childs[childs.lastIndexOf(elem)] = replacement;
        }
      };
      exports.appendChild = function(elem, child) {
        child.parent = elem;
        if (elem.children.push(child) !== 1) {
          var sibling = elem.children[elem.children.length - 2];
          sibling.next = child;
          child.prev = sibling;
          child.next = null;
        }
      };
      exports.append = function(elem, next) {
        var parent = elem.parent, currNext = elem.next;
        next.next = currNext;
        next.prev = elem;
        elem.next = next;
        next.parent = parent;
        if (currNext) {
          currNext.prev = next;
          if (parent) {
            var childs = parent.children;
            childs.splice(childs.lastIndexOf(currNext), 0, next);
          }
        } else if (parent) {
          parent.children.push(next);
        }
      };
      exports.prepend = function(elem, prev) {
        var parent = elem.parent;
        if (parent) {
          var childs = parent.children;
          childs.splice(childs.lastIndexOf(elem), 0, prev);
        }
        if (elem.prev) {
          elem.prev.next = prev;
        }
        prev.parent = parent;
        prev.prev = elem.prev;
        prev.next = elem;
        elem.prev = prev;
      };
    }
  });

  // node_modules/domutils/lib/querying.js
  var require_querying = __commonJS({
    "node_modules/domutils/lib/querying.js"(exports, module) {
      init_esbuild_process_shim();
      var isTag = require_domelementtype().isTag;
      module.exports = {
        filter: filter2,
        find: find2,
        findOneChild,
        findOne,
        existsOne,
        findAll
      };
      function filter2(test, element, recurse, limit) {
        if (!Array.isArray(element)) element = [element];
        if (typeof limit !== "number" || !isFinite(limit)) {
          limit = Infinity;
        }
        return find2(test, element, recurse !== false, limit);
      }
      function find2(test, elems, recurse, limit) {
        var result2 = [], childs;
        for (var i = 0, j = elems.length; i < j; i++) {
          if (test(elems[i])) {
            result2.push(elems[i]);
            if (--limit <= 0) break;
          }
          childs = elems[i].children;
          if (recurse && childs && childs.length > 0) {
            childs = find2(test, childs, recurse, limit);
            result2 = result2.concat(childs);
            limit -= childs.length;
            if (limit <= 0) break;
          }
        }
        return result2;
      }
      function findOneChild(test, elems) {
        for (var i = 0, l = elems.length; i < l; i++) {
          if (test(elems[i])) return elems[i];
        }
        return null;
      }
      function findOne(test, elems) {
        var elem = null;
        for (var i = 0, l = elems.length; i < l && !elem; i++) {
          if (!isTag(elems[i])) {
            continue;
          } else if (test(elems[i])) {
            elem = elems[i];
          } else if (elems[i].children.length > 0) {
            elem = findOne(test, elems[i].children);
          }
        }
        return elem;
      }
      function existsOne(test, elems) {
        for (var i = 0, l = elems.length; i < l; i++) {
          if (isTag(elems[i]) && (test(elems[i]) || elems[i].children.length > 0 && existsOne(test, elems[i].children))) {
            return true;
          }
        }
        return false;
      }
      function findAll(test, rootElems) {
        var result2 = [];
        var stack = rootElems.slice();
        while (stack.length) {
          var elem = stack.shift();
          if (!isTag(elem)) continue;
          if (elem.children && elem.children.length > 0) {
            stack.unshift.apply(stack, elem.children);
          }
          if (test(elem)) result2.push(elem);
        }
        return result2;
      }
    }
  });

  // node_modules/domutils/lib/legacy.js
  var require_legacy3 = __commonJS({
    "node_modules/domutils/lib/legacy.js"(exports) {
      init_esbuild_process_shim();
      var ElementType4 = require_domelementtype();
      var isTag = exports.isTag = ElementType4.isTag;
      exports.testElement = function(options, element) {
        for (var key in options) {
          if (!options.hasOwnProperty(key)) ;
          else if (key === "tag_name") {
            if (!isTag(element) || !options.tag_name(element.name)) {
              return false;
            }
          } else if (key === "tag_type") {
            if (!options.tag_type(element.type)) return false;
          } else if (key === "tag_contains") {
            if (isTag(element) || !options.tag_contains(element.data)) {
              return false;
            }
          } else if (!element.attribs || !options[key](element.attribs[key])) {
            return false;
          }
        }
        return true;
      };
      var Checks = {
        tag_name: function(name) {
          if (typeof name === "function") {
            return function(elem) {
              return isTag(elem) && name(elem.name);
            };
          } else if (name === "*") {
            return isTag;
          } else {
            return function(elem) {
              return isTag(elem) && elem.name === name;
            };
          }
        },
        tag_type: function(type) {
          if (typeof type === "function") {
            return function(elem) {
              return type(elem.type);
            };
          } else {
            return function(elem) {
              return elem.type === type;
            };
          }
        },
        tag_contains: function(data) {
          if (typeof data === "function") {
            return function(elem) {
              return !isTag(elem) && data(elem.data);
            };
          } else {
            return function(elem) {
              return !isTag(elem) && elem.data === data;
            };
          }
        }
      };
      function getAttribCheck(attrib, value) {
        if (typeof value === "function") {
          return function(elem) {
            return elem.attribs && value(elem.attribs[attrib]);
          };
        } else {
          return function(elem) {
            return elem.attribs && elem.attribs[attrib] === value;
          };
        }
      }
      function combineFuncs(a, b) {
        return function(elem) {
          return a(elem) || b(elem);
        };
      }
      exports.getElements = function(options, element, recurse, limit) {
        var funcs = Object.keys(options).map(function(key) {
          var value = options[key];
          return key in Checks ? Checks[key](value) : getAttribCheck(key, value);
        });
        return funcs.length === 0 ? [] : this.filter(
          funcs.reduce(combineFuncs),
          element,
          recurse,
          limit
        );
      };
      exports.getElementById = function(id, element, recurse) {
        if (!Array.isArray(element)) element = [element];
        return this.findOne(getAttribCheck("id", id), element, recurse !== false);
      };
      exports.getElementsByTagName = function(name, element, recurse, limit) {
        return this.filter(Checks.tag_name(name), element, recurse, limit);
      };
      exports.getElementsByTagType = function(type, element, recurse, limit) {
        return this.filter(Checks.tag_type(type), element, recurse, limit);
      };
    }
  });

  // node_modules/domutils/lib/helpers.js
  var require_helpers = __commonJS({
    "node_modules/domutils/lib/helpers.js"(exports) {
      init_esbuild_process_shim();
      exports.removeSubsets = function(nodes) {
        var idx = nodes.length, node, ancestor, replace;
        while (--idx > -1) {
          node = ancestor = nodes[idx];
          nodes[idx] = null;
          replace = true;
          while (ancestor) {
            if (nodes.indexOf(ancestor) > -1) {
              replace = false;
              nodes.splice(idx, 1);
              break;
            }
            ancestor = ancestor.parent;
          }
          if (replace) {
            nodes[idx] = node;
          }
        }
        return nodes;
      };
      var POSITION = {
        DISCONNECTED: 1,
        PRECEDING: 2,
        FOLLOWING: 4,
        CONTAINS: 8,
        CONTAINED_BY: 16
      };
      var comparePos = exports.compareDocumentPosition = function(nodeA, nodeB) {
        var aParents = [];
        var bParents = [];
        var current, sharedParent, siblings, aSibling, bSibling, idx;
        if (nodeA === nodeB) {
          return 0;
        }
        current = nodeA;
        while (current) {
          aParents.unshift(current);
          current = current.parent;
        }
        current = nodeB;
        while (current) {
          bParents.unshift(current);
          current = current.parent;
        }
        idx = 0;
        while (aParents[idx] === bParents[idx]) {
          idx++;
        }
        if (idx === 0) {
          return POSITION.DISCONNECTED;
        }
        sharedParent = aParents[idx - 1];
        siblings = sharedParent.children;
        aSibling = aParents[idx];
        bSibling = bParents[idx];
        if (siblings.indexOf(aSibling) > siblings.indexOf(bSibling)) {
          if (sharedParent === nodeB) {
            return POSITION.FOLLOWING | POSITION.CONTAINED_BY;
          }
          return POSITION.FOLLOWING;
        } else {
          if (sharedParent === nodeA) {
            return POSITION.PRECEDING | POSITION.CONTAINS;
          }
          return POSITION.PRECEDING;
        }
      };
      exports.uniqueSort = function(nodes) {
        var idx = nodes.length, node, position;
        nodes = nodes.slice();
        while (--idx > -1) {
          node = nodes[idx];
          position = nodes.indexOf(node);
          if (position > -1 && position < idx) {
            nodes.splice(idx, 1);
          }
        }
        nodes.sort(function(a, b) {
          var relative = comparePos(a, b);
          if (relative & POSITION.PRECEDING) {
            return -1;
          } else if (relative & POSITION.FOLLOWING) {
            return 1;
          }
          return 0;
        });
        return nodes;
      };
    }
  });

  // node_modules/domutils/index.js
  var require_domutils = __commonJS({
    "node_modules/domutils/index.js"(exports, module) {
      init_esbuild_process_shim();
      var DomUtils = module.exports;
      [
        require_stringify(),
        require_traversal(),
        require_manipulation(),
        require_querying(),
        require_legacy3(),
        require_helpers()
      ].forEach(function(ext) {
        Object.keys(ext).forEach(function(key) {
          DomUtils[key] = ext[key].bind(DomUtils);
        });
      });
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
    const handler = new import_domhandler.default(function(error, parsedDOM) {
      if (error) {
        throw error;
      } else {
        out = parsedDOM;
      }
    });
    const parser = new import_Parser.default(handler, options);
    parser.write(string);
    parser.done();
    return out;
  }
  function createElement(tagName, attribs) {
    if (attribs == null) {
      attribs = {};
    }
    return {
      type: import_domelementtype.default.Tag,
      name: tagName.toLowerCase(),
      attribs,
      children: []
    };
  }
  function cloneNode(node) {
    const clone2 = Object.assign({}, node);
    if (clone2.children) {
      clone2.children = [];
      for (const each2 of node.children) {
        import_domutils.default.appendChild(clone2, cloneNode(each2));
      }
    }
    return clone2;
  }
  function lastChild(parent) {
    const children = parent.children;
    if (children) {
      return children[children.length - 1];
    }
    return null;
  }
  function nextNode(node) {
    const first2 = firstChild(node);
    if (first2) {
      return first2;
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
      for (const each2 of element.children.slice()) {
        if (each2.type === import_domelementtype.default.Text) {
          removeElement(each2);
        } else {
          normalizeDOM(each2, skip);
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
      for (const each2 of element.children.slice()) {
        import_domutils.default.prepend(each2, createTextNode(childIndent));
        prettyDOM(each2, skip, trimEmpty, childIndent);
      }
      import_domutils.default.append(lastChild(element), createTextNode(indent));
    }
  }
  var import_domelementtype, import_Parser, import_domhandler, import_domutils, createTextNode, appendChild, removeElement, firstChild, nextSibling, getElementById, getElementsByTagName, getInnerHTML, getOuterHTML;
  var init_dom = __esm({
    "src/dom.ts"() {
      "use strict";
      init_esbuild_process_shim();
      import_domelementtype = __toESM(require_domelementtype());
      import_Parser = __toESM(require_Parser());
      import_domhandler = __toESM(require_domhandler());
      import_domutils = __toESM(require_domutils());
      createTextNode = (text) => ({
        type: import_domelementtype.default.Text,
        data: text
      });
      appendChild = (parent, child) => import_domutils.default.appendChild(parent, child);
      removeElement = (element) => import_domutils.default.removeElement(element);
      firstChild = (parent) => parent.children != null ? parent.children[0] : void 0;
      nextSibling = (node) => node.next;
      getElementById = (id, element, _recurse) => import_domutils.default.getElementById(id, element);
      getElementsByTagName = (name, element, recurse, limit) => import_domutils.default.getElementsByTagName(name, element, recurse, limit);
      getInnerHTML = (node, options) => import_domutils.default.getInnerHTML(node, options);
      getOuterHTML = (node, options) => import_domutils.default.getOuterHTML(node, options);
    }
  });

  // src/attributed-string-from-bml.ts
  function fromInlineBMLString(inlineBMLString) {
    let result2 = null;
    const handler = new htmlparser.DomHandler((error, dom) => {
      if (error) {
        return console.log(error);
      } else {
        return result2 = fromInlineBML(dom);
      }
    });
    const parser = new htmlparser.Parser(
      handler,
      {
        decodeEntities: true,
        lowerCaseTags: true
      }
    );
    parser.write(inlineBMLString);
    parser.done();
    return result2;
  }
  function fromInlineBML(domArray) {
    if (domArray.length === 0) {
      new AttributedString();
    }
    if (domArray.length === 1 && domArray[0].type === import_domelementtype2.default.Text) {
      return new AttributedString(domArray[0].data);
    } else {
      const attributedString = new AttributedString();
      for (const each2 of domArray) {
        addDOMNodeToAttributedString(each2, attributedString);
      }
      return attributedString;
    }
  }
  function validateInlineBML(inlineBMLContainer) {
    const end = nodeNextBranch(inlineBMLContainer);
    let each2 = nextNode(inlineBMLContainer);
    while (each2 !== end) {
      const tagName = each2.name;
      if (tagName) {
        assert(bmlTags[tagName], `Unexpected tagName '${tagName}' in 'P'`);
      }
      each2 = nextNode(each2);
    }
  }
  function inlineBMLToText(inlineBMLContainer) {
    if (inlineBMLContainer) {
      const end = nodeNextBranch(inlineBMLContainer);
      let each2 = nextNode(inlineBMLContainer);
      const text = [];
      while (each2 !== end) {
        const { type } = each2;
        if (type === import_domelementtype2.default.Text) {
          text.push(each2.data);
        } else if (type === import_domelementtype2.default.Tag && !firstChild(each2)) {
          const tagName = each2.name;
          if (tagName === "br") {
            text.push(AttributedString.LineSeparatorCharacter);
          } else if (tagName === "img") {
            text.push(AttributedString.ObjectReplacementCharacter);
          }
        }
        each2 = nextNode(each2);
      }
      return text.join("");
    } else {
      return "";
    }
  }
  var import_domelementtype2, import_Parser2, import_domhandler2, htmlparser, addDOMNodeToAttributedString;
  var init_attributed_string_from_bml = __esm({
    "src/attributed-string-from-bml.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_attributed_string();
      init_attributed_string_bml_tags();
      init_item_serializer();
      import_domelementtype2 = __toESM(require_domelementtype());
      import_Parser2 = __toESM(require_Parser());
      import_domhandler2 = __toESM(require_domhandler());
      init_util();
      init_dom();
      htmlparser = { Parser: import_Parser2.default, DomHandler: import_domhandler2.default };
      addDOMNodeToAttributedString = function(node, attributedString) {
        const {
          type
        } = node;
        if (type === import_domelementtype2.default.Text) {
          return attributedString.appendText(new AttributedString(ItemSerializer.replaceParagraphBreaks(node.data, "")));
        } else if (type === import_domelementtype2.default.Tag) {
          const tagStart = attributedString.getLength();
          let each2 = firstChild(node);
          if (each2) {
            while (each2) {
              addDOMNodeToAttributedString(each2, attributedString);
              each2 = each2.next;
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

  // node_modules/underscore/modules/_setup.js
  var VERSION, root, ArrayProto, ObjProto, SymbolProto, push, slice, toString, hasOwnProperty2, supportsArrayBuffer, supportsDataView, nativeIsArray, nativeKeys, nativeCreate, nativeIsView, _isNaN, _isFinite, hasEnumBug, nonEnumerableProps, MAX_ARRAY_INDEX;
  var init_setup = __esm({
    "node_modules/underscore/modules/_setup.js"() {
      init_esbuild_process_shim();
      VERSION = "1.13.8";
      root = typeof self == "object" && self.self === self && self || typeof global == "object" && global.global === global && global || Function("return this")() || {};
      ArrayProto = Array.prototype;
      ObjProto = Object.prototype;
      SymbolProto = typeof Symbol !== "undefined" ? Symbol.prototype : null;
      push = ArrayProto.push;
      slice = ArrayProto.slice;
      toString = ObjProto.toString;
      hasOwnProperty2 = ObjProto.hasOwnProperty;
      supportsArrayBuffer = typeof ArrayBuffer !== "undefined";
      supportsDataView = typeof DataView !== "undefined";
      nativeIsArray = Array.isArray;
      nativeKeys = Object.keys;
      nativeCreate = Object.create;
      nativeIsView = supportsArrayBuffer && ArrayBuffer.isView;
      _isNaN = isNaN;
      _isFinite = isFinite;
      hasEnumBug = !{ toString: null }.propertyIsEnumerable("toString");
      nonEnumerableProps = [
        "valueOf",
        "isPrototypeOf",
        "toString",
        "propertyIsEnumerable",
        "hasOwnProperty",
        "toLocaleString"
      ];
      MAX_ARRAY_INDEX = Math.pow(2, 53) - 1;
    }
  });

  // node_modules/underscore/modules/restArguments.js
  function restArguments(func, startIndex) {
    startIndex = startIndex == null ? func.length - 1 : +startIndex;
    return function() {
      var length = Math.max(arguments.length - startIndex, 0), rest2 = Array(length), index = 0;
      for (; index < length; index++) {
        rest2[index] = arguments[index + startIndex];
      }
      switch (startIndex) {
        case 0:
          return func.call(this, rest2);
        case 1:
          return func.call(this, arguments[0], rest2);
        case 2:
          return func.call(this, arguments[0], arguments[1], rest2);
      }
      var args = Array(startIndex + 1);
      for (index = 0; index < startIndex; index++) {
        args[index] = arguments[index];
      }
      args[startIndex] = rest2;
      return func.apply(this, args);
    };
  }
  var init_restArguments = __esm({
    "node_modules/underscore/modules/restArguments.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/isObject.js
  function isObject(obj) {
    var type = typeof obj;
    return type === "function" || type === "object" && !!obj;
  }
  var init_isObject = __esm({
    "node_modules/underscore/modules/isObject.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/isNull.js
  function isNull(obj) {
    return obj === null;
  }
  var init_isNull = __esm({
    "node_modules/underscore/modules/isNull.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/isUndefined.js
  function isUndefined(obj) {
    return obj === void 0;
  }
  var init_isUndefined = __esm({
    "node_modules/underscore/modules/isUndefined.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/isBoolean.js
  function isBoolean(obj) {
    return obj === true || obj === false || toString.call(obj) === "[object Boolean]";
  }
  var init_isBoolean = __esm({
    "node_modules/underscore/modules/isBoolean.js"() {
      init_esbuild_process_shim();
      init_setup();
    }
  });

  // node_modules/underscore/modules/isElement.js
  function isElement(obj) {
    return !!(obj && obj.nodeType === 1);
  }
  var init_isElement = __esm({
    "node_modules/underscore/modules/isElement.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/_tagTester.js
  function tagTester(name) {
    var tag = "[object " + name + "]";
    return function(obj) {
      return toString.call(obj) === tag;
    };
  }
  var init_tagTester = __esm({
    "node_modules/underscore/modules/_tagTester.js"() {
      init_esbuild_process_shim();
      init_setup();
    }
  });

  // node_modules/underscore/modules/isString.js
  var isString_default;
  var init_isString = __esm({
    "node_modules/underscore/modules/isString.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isString_default = tagTester("String");
    }
  });

  // node_modules/underscore/modules/isNumber.js
  var isNumber_default;
  var init_isNumber = __esm({
    "node_modules/underscore/modules/isNumber.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isNumber_default = tagTester("Number");
    }
  });

  // node_modules/underscore/modules/isDate.js
  var isDate_default;
  var init_isDate = __esm({
    "node_modules/underscore/modules/isDate.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isDate_default = tagTester("Date");
    }
  });

  // node_modules/underscore/modules/isRegExp.js
  var isRegExp_default;
  var init_isRegExp = __esm({
    "node_modules/underscore/modules/isRegExp.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isRegExp_default = tagTester("RegExp");
    }
  });

  // node_modules/underscore/modules/isError.js
  var isError_default;
  var init_isError = __esm({
    "node_modules/underscore/modules/isError.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isError_default = tagTester("Error");
    }
  });

  // node_modules/underscore/modules/isSymbol.js
  var isSymbol_default;
  var init_isSymbol = __esm({
    "node_modules/underscore/modules/isSymbol.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isSymbol_default = tagTester("Symbol");
    }
  });

  // node_modules/underscore/modules/isArrayBuffer.js
  var isArrayBuffer_default;
  var init_isArrayBuffer = __esm({
    "node_modules/underscore/modules/isArrayBuffer.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isArrayBuffer_default = tagTester("ArrayBuffer");
    }
  });

  // node_modules/underscore/modules/isFunction.js
  var isFunction, nodelist, isFunction_default;
  var init_isFunction = __esm({
    "node_modules/underscore/modules/isFunction.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      init_setup();
      isFunction = tagTester("Function");
      nodelist = root.document && root.document.childNodes;
      if (typeof /./ != "function" && typeof Int8Array != "object" && typeof nodelist != "function") {
        isFunction = function(obj) {
          return typeof obj == "function" || false;
        };
      }
      isFunction_default = isFunction;
    }
  });

  // node_modules/underscore/modules/_hasObjectTag.js
  var hasObjectTag_default;
  var init_hasObjectTag = __esm({
    "node_modules/underscore/modules/_hasObjectTag.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      hasObjectTag_default = tagTester("Object");
    }
  });

  // node_modules/underscore/modules/_stringTagBug.js
  var hasDataViewBug, isIE11;
  var init_stringTagBug = __esm({
    "node_modules/underscore/modules/_stringTagBug.js"() {
      init_esbuild_process_shim();
      init_setup();
      init_hasObjectTag();
      hasDataViewBug = supportsDataView && (!/\[native code\]/.test(String(DataView)) || hasObjectTag_default(new DataView(new ArrayBuffer(8))));
      isIE11 = typeof Map !== "undefined" && hasObjectTag_default(/* @__PURE__ */ new Map());
    }
  });

  // node_modules/underscore/modules/isDataView.js
  function alternateIsDataView(obj) {
    return obj != null && isFunction_default(obj.getInt8) && isArrayBuffer_default(obj.buffer);
  }
  var isDataView, isDataView_default;
  var init_isDataView = __esm({
    "node_modules/underscore/modules/isDataView.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      init_isFunction();
      init_isArrayBuffer();
      init_stringTagBug();
      isDataView = tagTester("DataView");
      isDataView_default = hasDataViewBug ? alternateIsDataView : isDataView;
    }
  });

  // node_modules/underscore/modules/isArray.js
  var isArray_default;
  var init_isArray = __esm({
    "node_modules/underscore/modules/isArray.js"() {
      init_esbuild_process_shim();
      init_setup();
      init_tagTester();
      isArray_default = nativeIsArray || tagTester("Array");
    }
  });

  // node_modules/underscore/modules/_has.js
  function has(obj, key) {
    return obj != null && hasOwnProperty2.call(obj, key);
  }
  var init_has = __esm({
    "node_modules/underscore/modules/_has.js"() {
      init_esbuild_process_shim();
      init_setup();
    }
  });

  // node_modules/underscore/modules/isArguments.js
  var isArguments, isArguments_default;
  var init_isArguments = __esm({
    "node_modules/underscore/modules/isArguments.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      init_has();
      isArguments = tagTester("Arguments");
      (function() {
        if (!isArguments(arguments)) {
          isArguments = function(obj) {
            return has(obj, "callee");
          };
        }
      })();
      isArguments_default = isArguments;
    }
  });

  // node_modules/underscore/modules/isFinite.js
  function isFinite2(obj) {
    return !isSymbol_default(obj) && _isFinite(obj) && !isNaN(parseFloat(obj));
  }
  var init_isFinite = __esm({
    "node_modules/underscore/modules/isFinite.js"() {
      init_esbuild_process_shim();
      init_setup();
      init_isSymbol();
    }
  });

  // node_modules/underscore/modules/isNaN.js
  function isNaN2(obj) {
    return isNumber_default(obj) && _isNaN(obj);
  }
  var init_isNaN = __esm({
    "node_modules/underscore/modules/isNaN.js"() {
      init_esbuild_process_shim();
      init_setup();
      init_isNumber();
    }
  });

  // node_modules/underscore/modules/constant.js
  function constant(value) {
    return function() {
      return value;
    };
  }
  var init_constant = __esm({
    "node_modules/underscore/modules/constant.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/_createSizePropertyCheck.js
  function createSizePropertyCheck(getSizeProperty) {
    return function(collection) {
      var sizeProperty = getSizeProperty(collection);
      return typeof sizeProperty == "number" && sizeProperty >= 0 && sizeProperty <= MAX_ARRAY_INDEX;
    };
  }
  var init_createSizePropertyCheck = __esm({
    "node_modules/underscore/modules/_createSizePropertyCheck.js"() {
      init_esbuild_process_shim();
      init_setup();
    }
  });

  // node_modules/underscore/modules/_shallowProperty.js
  function shallowProperty(key) {
    return function(obj) {
      return obj == null ? void 0 : obj[key];
    };
  }
  var init_shallowProperty = __esm({
    "node_modules/underscore/modules/_shallowProperty.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/_getByteLength.js
  var getByteLength_default;
  var init_getByteLength = __esm({
    "node_modules/underscore/modules/_getByteLength.js"() {
      init_esbuild_process_shim();
      init_shallowProperty();
      getByteLength_default = shallowProperty("byteLength");
    }
  });

  // node_modules/underscore/modules/_isBufferLike.js
  var isBufferLike_default;
  var init_isBufferLike = __esm({
    "node_modules/underscore/modules/_isBufferLike.js"() {
      init_esbuild_process_shim();
      init_createSizePropertyCheck();
      init_getByteLength();
      isBufferLike_default = createSizePropertyCheck(getByteLength_default);
    }
  });

  // node_modules/underscore/modules/isTypedArray.js
  function isTypedArray(obj) {
    return nativeIsView ? nativeIsView(obj) && !isDataView_default(obj) : isBufferLike_default(obj) && typedArrayPattern.test(toString.call(obj));
  }
  var typedArrayPattern, isTypedArray_default;
  var init_isTypedArray = __esm({
    "node_modules/underscore/modules/isTypedArray.js"() {
      init_esbuild_process_shim();
      init_setup();
      init_isDataView();
      init_constant();
      init_isBufferLike();
      typedArrayPattern = /\[object ((I|Ui)nt(8|16|32)|Float(32|64)|Uint8Clamped|Big(I|Ui)nt64)Array\]/;
      isTypedArray_default = supportsArrayBuffer ? isTypedArray : constant(false);
    }
  });

  // node_modules/underscore/modules/_getLength.js
  var getLength_default;
  var init_getLength = __esm({
    "node_modules/underscore/modules/_getLength.js"() {
      init_esbuild_process_shim();
      init_shallowProperty();
      getLength_default = shallowProperty("length");
    }
  });

  // node_modules/underscore/modules/_collectNonEnumProps.js
  function emulatedSet(keys2) {
    var hash = {};
    for (var l = keys2.length, i = 0; i < l; ++i) hash[keys2[i]] = true;
    return {
      contains: function(key) {
        return hash[key] === true;
      },
      push: function(key) {
        hash[key] = true;
        return keys2.push(key);
      }
    };
  }
  function collectNonEnumProps(obj, keys2) {
    keys2 = emulatedSet(keys2);
    var nonEnumIdx = nonEnumerableProps.length;
    var constructor = obj.constructor;
    var proto = isFunction_default(constructor) && constructor.prototype || ObjProto;
    var prop = "constructor";
    if (has(obj, prop) && !keys2.contains(prop)) keys2.push(prop);
    while (nonEnumIdx--) {
      prop = nonEnumerableProps[nonEnumIdx];
      if (prop in obj && obj[prop] !== proto[prop] && !keys2.contains(prop)) {
        keys2.push(prop);
      }
    }
  }
  var init_collectNonEnumProps = __esm({
    "node_modules/underscore/modules/_collectNonEnumProps.js"() {
      init_esbuild_process_shim();
      init_setup();
      init_isFunction();
      init_has();
    }
  });

  // node_modules/underscore/modules/keys.js
  function keys(obj) {
    if (!isObject(obj)) return [];
    if (nativeKeys) return nativeKeys(obj);
    var keys2 = [];
    for (var key in obj) if (has(obj, key)) keys2.push(key);
    if (hasEnumBug) collectNonEnumProps(obj, keys2);
    return keys2;
  }
  var init_keys = __esm({
    "node_modules/underscore/modules/keys.js"() {
      init_esbuild_process_shim();
      init_isObject();
      init_setup();
      init_has();
      init_collectNonEnumProps();
    }
  });

  // node_modules/underscore/modules/isEmpty.js
  function isEmpty(obj) {
    if (obj == null) return true;
    var length = getLength_default(obj);
    if (typeof length == "number" && (isArray_default(obj) || isString_default(obj) || isArguments_default(obj))) return length === 0;
    return getLength_default(keys(obj)) === 0;
  }
  var init_isEmpty = __esm({
    "node_modules/underscore/modules/isEmpty.js"() {
      init_esbuild_process_shim();
      init_getLength();
      init_isArray();
      init_isString();
      init_isArguments();
      init_keys();
    }
  });

  // node_modules/underscore/modules/isMatch.js
  function isMatch(object2, attrs) {
    var _keys = keys(attrs), length = _keys.length;
    if (object2 == null) return !length;
    var obj = Object(object2);
    for (var i = 0; i < length; i++) {
      var key = _keys[i];
      if (attrs[key] !== obj[key] || !(key in obj)) return false;
    }
    return true;
  }
  var init_isMatch = __esm({
    "node_modules/underscore/modules/isMatch.js"() {
      init_esbuild_process_shim();
      init_keys();
    }
  });

  // node_modules/underscore/modules/underscore.js
  function _(obj) {
    if (obj instanceof _) return obj;
    if (!(this instanceof _)) return new _(obj);
    this._wrapped = obj;
  }
  var init_underscore = __esm({
    "node_modules/underscore/modules/underscore.js"() {
      init_esbuild_process_shim();
      init_setup();
      _.VERSION = VERSION;
      _.prototype.value = function() {
        return this._wrapped;
      };
      _.prototype.valueOf = _.prototype.toJSON = _.prototype.value;
      _.prototype.toString = function() {
        return String(this._wrapped);
      };
    }
  });

  // node_modules/underscore/modules/_toBufferView.js
  function toBufferView(bufferSource) {
    return new Uint8Array(
      bufferSource.buffer || bufferSource,
      bufferSource.byteOffset || 0,
      getByteLength_default(bufferSource)
    );
  }
  var init_toBufferView = __esm({
    "node_modules/underscore/modules/_toBufferView.js"() {
      init_esbuild_process_shim();
      init_getByteLength();
    }
  });

  // node_modules/underscore/modules/isEqual.js
  function isEqual(a, b) {
    var todo = [{ a, b }];
    var aStack = [], bStack = [];
    while (todo.length) {
      var frame = todo.pop();
      if (frame === true) {
        aStack.pop();
        bStack.pop();
        continue;
      }
      a = frame.a;
      b = frame.b;
      if (a === b) {
        if (a !== 0 || 1 / a === 1 / b) continue;
        return false;
      }
      if (a == null || b == null) return false;
      if (a !== a) {
        if (b !== b) continue;
        return false;
      }
      var type = typeof a;
      if (type !== "function" && type !== "object" && typeof b != "object") return false;
      if (a instanceof _) a = a._wrapped;
      if (b instanceof _) b = b._wrapped;
      var className = toString.call(a);
      if (className !== toString.call(b)) return false;
      if (hasDataViewBug && className == "[object Object]" && isDataView_default(a)) {
        if (!isDataView_default(b)) return false;
        className = tagDataView;
      }
      switch (className) {
        // These types are compared by value.
        case "[object RegExp]":
        // RegExps are coerced to strings for comparison (Note: '' + /a/i === '/a/i')
        case "[object String]":
          if ("" + a === "" + b) continue;
          return false;
        case "[object Number]":
          todo.push({ a: +a, b: +b });
          continue;
        case "[object Date]":
        case "[object Boolean]":
          if (+a === +b) continue;
          return false;
        case "[object Symbol]":
          if (SymbolProto.valueOf.call(a) === SymbolProto.valueOf.call(b)) continue;
          return false;
        case "[object ArrayBuffer]":
        case tagDataView:
          todo.push({ a: toBufferView(a), b: toBufferView(b) });
          continue;
      }
      var areArrays = className === "[object Array]";
      if (!areArrays && isTypedArray_default(a)) {
        var byteLength = getByteLength_default(a);
        if (byteLength !== getByteLength_default(b)) return false;
        if (a.buffer === b.buffer && a.byteOffset === b.byteOffset) continue;
        areArrays = true;
      }
      if (!areArrays) {
        if (typeof a != "object" || typeof b != "object") return false;
        var aCtor = a.constructor, bCtor = b.constructor;
        if (aCtor !== bCtor && !(isFunction_default(aCtor) && aCtor instanceof aCtor && isFunction_default(bCtor) && bCtor instanceof bCtor) && ("constructor" in a && "constructor" in b)) {
          return false;
        }
      }
      var length = aStack.length;
      while (length--) {
        if (aStack[length] === a) {
          if (bStack[length] === b) break;
          return false;
        }
      }
      if (length >= 0) continue;
      aStack.push(a);
      bStack.push(b);
      todo.push(true);
      if (areArrays) {
        length = a.length;
        if (length !== b.length) return false;
        while (length--) {
          todo.push({ a: a[length], b: b[length] });
        }
      } else {
        var _keys = keys(a), key;
        length = _keys.length;
        if (keys(b).length !== length) return false;
        while (length--) {
          key = _keys[length];
          if (!has(b, key)) return false;
          todo.push({ a: a[key], b: b[key] });
        }
      }
    }
    return true;
  }
  var tagDataView;
  var init_isEqual = __esm({
    "node_modules/underscore/modules/isEqual.js"() {
      init_esbuild_process_shim();
      init_underscore();
      init_setup();
      init_getByteLength();
      init_isTypedArray();
      init_isFunction();
      init_stringTagBug();
      init_isDataView();
      init_keys();
      init_has();
      init_toBufferView();
      tagDataView = "[object DataView]";
    }
  });

  // node_modules/underscore/modules/allKeys.js
  function allKeys(obj) {
    if (!isObject(obj)) return [];
    var keys2 = [];
    for (var key in obj) keys2.push(key);
    if (hasEnumBug) collectNonEnumProps(obj, keys2);
    return keys2;
  }
  var init_allKeys = __esm({
    "node_modules/underscore/modules/allKeys.js"() {
      init_esbuild_process_shim();
      init_isObject();
      init_setup();
      init_collectNonEnumProps();
    }
  });

  // node_modules/underscore/modules/_methodFingerprint.js
  function ie11fingerprint(methods2) {
    var length = getLength_default(methods2);
    return function(obj) {
      if (obj == null) return false;
      var keys2 = allKeys(obj);
      if (getLength_default(keys2)) return false;
      for (var i = 0; i < length; i++) {
        if (!isFunction_default(obj[methods2[i]])) return false;
      }
      return methods2 !== weakMapMethods || !isFunction_default(obj[forEachName]);
    };
  }
  var forEachName, hasName, commonInit, mapTail, mapMethods, weakMapMethods, setMethods;
  var init_methodFingerprint = __esm({
    "node_modules/underscore/modules/_methodFingerprint.js"() {
      init_esbuild_process_shim();
      init_getLength();
      init_isFunction();
      init_allKeys();
      forEachName = "forEach";
      hasName = "has";
      commonInit = ["clear", "delete"];
      mapTail = ["get", hasName, "set"];
      mapMethods = commonInit.concat(forEachName, mapTail);
      weakMapMethods = commonInit.concat(mapTail);
      setMethods = ["add"].concat(commonInit, forEachName, hasName);
    }
  });

  // node_modules/underscore/modules/isMap.js
  var isMap_default;
  var init_isMap = __esm({
    "node_modules/underscore/modules/isMap.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      init_stringTagBug();
      init_methodFingerprint();
      isMap_default = isIE11 ? ie11fingerprint(mapMethods) : tagTester("Map");
    }
  });

  // node_modules/underscore/modules/isWeakMap.js
  var isWeakMap_default;
  var init_isWeakMap = __esm({
    "node_modules/underscore/modules/isWeakMap.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      init_stringTagBug();
      init_methodFingerprint();
      isWeakMap_default = isIE11 ? ie11fingerprint(weakMapMethods) : tagTester("WeakMap");
    }
  });

  // node_modules/underscore/modules/isSet.js
  var isSet_default;
  var init_isSet = __esm({
    "node_modules/underscore/modules/isSet.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      init_stringTagBug();
      init_methodFingerprint();
      isSet_default = isIE11 ? ie11fingerprint(setMethods) : tagTester("Set");
    }
  });

  // node_modules/underscore/modules/isWeakSet.js
  var isWeakSet_default;
  var init_isWeakSet = __esm({
    "node_modules/underscore/modules/isWeakSet.js"() {
      init_esbuild_process_shim();
      init_tagTester();
      isWeakSet_default = tagTester("WeakSet");
    }
  });

  // node_modules/underscore/modules/values.js
  function values(obj) {
    var _keys = keys(obj);
    var length = _keys.length;
    var values2 = Array(length);
    for (var i = 0; i < length; i++) {
      values2[i] = obj[_keys[i]];
    }
    return values2;
  }
  var init_values = __esm({
    "node_modules/underscore/modules/values.js"() {
      init_esbuild_process_shim();
      init_keys();
    }
  });

  // node_modules/underscore/modules/pairs.js
  function pairs(obj) {
    var _keys = keys(obj);
    var length = _keys.length;
    var pairs2 = Array(length);
    for (var i = 0; i < length; i++) {
      pairs2[i] = [_keys[i], obj[_keys[i]]];
    }
    return pairs2;
  }
  var init_pairs = __esm({
    "node_modules/underscore/modules/pairs.js"() {
      init_esbuild_process_shim();
      init_keys();
    }
  });

  // node_modules/underscore/modules/invert.js
  function invert(obj) {
    var result2 = {};
    var _keys = keys(obj);
    for (var i = 0, length = _keys.length; i < length; i++) {
      result2[obj[_keys[i]]] = _keys[i];
    }
    return result2;
  }
  var init_invert = __esm({
    "node_modules/underscore/modules/invert.js"() {
      init_esbuild_process_shim();
      init_keys();
    }
  });

  // node_modules/underscore/modules/functions.js
  function functions(obj) {
    var names = [];
    for (var key in obj) {
      if (isFunction_default(obj[key])) names.push(key);
    }
    return names.sort();
  }
  var init_functions = __esm({
    "node_modules/underscore/modules/functions.js"() {
      init_esbuild_process_shim();
      init_isFunction();
    }
  });

  // node_modules/underscore/modules/_createAssigner.js
  function createAssigner(keysFunc, defaults) {
    return function(obj) {
      var length = arguments.length;
      if (defaults) obj = Object(obj);
      if (length < 2 || obj == null) return obj;
      for (var index = 1; index < length; index++) {
        var source = arguments[index], keys2 = keysFunc(source), l = keys2.length;
        for (var i = 0; i < l; i++) {
          var key = keys2[i];
          if (!defaults || obj[key] === void 0) obj[key] = source[key];
        }
      }
      return obj;
    };
  }
  var init_createAssigner = __esm({
    "node_modules/underscore/modules/_createAssigner.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/extend.js
  var extend_default;
  var init_extend = __esm({
    "node_modules/underscore/modules/extend.js"() {
      init_esbuild_process_shim();
      init_createAssigner();
      init_allKeys();
      extend_default = createAssigner(allKeys);
    }
  });

  // node_modules/underscore/modules/extendOwn.js
  var extendOwn_default;
  var init_extendOwn = __esm({
    "node_modules/underscore/modules/extendOwn.js"() {
      init_esbuild_process_shim();
      init_createAssigner();
      init_keys();
      extendOwn_default = createAssigner(keys);
    }
  });

  // node_modules/underscore/modules/defaults.js
  var defaults_default;
  var init_defaults = __esm({
    "node_modules/underscore/modules/defaults.js"() {
      init_esbuild_process_shim();
      init_createAssigner();
      init_allKeys();
      defaults_default = createAssigner(allKeys, true);
    }
  });

  // node_modules/underscore/modules/_baseCreate.js
  function ctor() {
    return function() {
    };
  }
  function baseCreate(prototype) {
    if (!isObject(prototype)) return {};
    if (nativeCreate) return nativeCreate(prototype);
    var Ctor = ctor();
    Ctor.prototype = prototype;
    var result2 = new Ctor();
    Ctor.prototype = null;
    return result2;
  }
  var init_baseCreate = __esm({
    "node_modules/underscore/modules/_baseCreate.js"() {
      init_esbuild_process_shim();
      init_isObject();
      init_setup();
    }
  });

  // node_modules/underscore/modules/create.js
  function create(prototype, props) {
    var result2 = baseCreate(prototype);
    if (props) extendOwn_default(result2, props);
    return result2;
  }
  var init_create = __esm({
    "node_modules/underscore/modules/create.js"() {
      init_esbuild_process_shim();
      init_baseCreate();
      init_extendOwn();
    }
  });

  // node_modules/underscore/modules/clone.js
  function clone(obj) {
    if (!isObject(obj)) return obj;
    return isArray_default(obj) ? obj.slice() : extend_default({}, obj);
  }
  var init_clone = __esm({
    "node_modules/underscore/modules/clone.js"() {
      init_esbuild_process_shim();
      init_isObject();
      init_isArray();
      init_extend();
    }
  });

  // node_modules/underscore/modules/tap.js
  function tap(obj, interceptor) {
    interceptor(obj);
    return obj;
  }
  var init_tap = __esm({
    "node_modules/underscore/modules/tap.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/toPath.js
  function toPath(path) {
    return isArray_default(path) ? path : [path];
  }
  var init_toPath = __esm({
    "node_modules/underscore/modules/toPath.js"() {
      init_esbuild_process_shim();
      init_underscore();
      init_isArray();
      _.toPath = toPath;
    }
  });

  // node_modules/underscore/modules/_toPath.js
  function toPath2(path) {
    return _.toPath(path);
  }
  var init_toPath2 = __esm({
    "node_modules/underscore/modules/_toPath.js"() {
      init_esbuild_process_shim();
      init_underscore();
      init_toPath();
    }
  });

  // node_modules/underscore/modules/_deepGet.js
  function deepGet(obj, path) {
    var length = path.length;
    for (var i = 0; i < length; i++) {
      if (obj == null) return void 0;
      obj = obj[path[i]];
    }
    return length ? obj : void 0;
  }
  var init_deepGet = __esm({
    "node_modules/underscore/modules/_deepGet.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/get.js
  function get(object2, path, defaultValue) {
    var value = deepGet(object2, toPath2(path));
    return isUndefined(value) ? defaultValue : value;
  }
  var init_get = __esm({
    "node_modules/underscore/modules/get.js"() {
      init_esbuild_process_shim();
      init_toPath2();
      init_deepGet();
      init_isUndefined();
    }
  });

  // node_modules/underscore/modules/has.js
  function has2(obj, path) {
    path = toPath2(path);
    var length = path.length;
    for (var i = 0; i < length; i++) {
      var key = path[i];
      if (!has(obj, key)) return false;
      obj = obj[key];
    }
    return !!length;
  }
  var init_has2 = __esm({
    "node_modules/underscore/modules/has.js"() {
      init_esbuild_process_shim();
      init_has();
      init_toPath2();
    }
  });

  // node_modules/underscore/modules/identity.js
  function identity(value) {
    return value;
  }
  var init_identity = __esm({
    "node_modules/underscore/modules/identity.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/matcher.js
  function matcher(attrs) {
    attrs = extendOwn_default({}, attrs);
    return function(obj) {
      return isMatch(obj, attrs);
    };
  }
  var init_matcher = __esm({
    "node_modules/underscore/modules/matcher.js"() {
      init_esbuild_process_shim();
      init_extendOwn();
      init_isMatch();
    }
  });

  // node_modules/underscore/modules/property.js
  function property(path) {
    path = toPath2(path);
    return function(obj) {
      return deepGet(obj, path);
    };
  }
  var init_property = __esm({
    "node_modules/underscore/modules/property.js"() {
      init_esbuild_process_shim();
      init_deepGet();
      init_toPath2();
    }
  });

  // node_modules/underscore/modules/_optimizeCb.js
  function optimizeCb(func, context, argCount) {
    if (context === void 0) return func;
    switch (argCount == null ? 3 : argCount) {
      case 1:
        return function(value) {
          return func.call(context, value);
        };
      // The 2-argument case is omitted because we’re not using it.
      case 3:
        return function(value, index, collection) {
          return func.call(context, value, index, collection);
        };
      case 4:
        return function(accumulator, value, index, collection) {
          return func.call(context, accumulator, value, index, collection);
        };
    }
    return function() {
      return func.apply(context, arguments);
    };
  }
  var init_optimizeCb = __esm({
    "node_modules/underscore/modules/_optimizeCb.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/_baseIteratee.js
  function baseIteratee(value, context, argCount) {
    if (value == null) return identity;
    if (isFunction_default(value)) return optimizeCb(value, context, argCount);
    if (isObject(value) && !isArray_default(value)) return matcher(value);
    return property(value);
  }
  var init_baseIteratee = __esm({
    "node_modules/underscore/modules/_baseIteratee.js"() {
      init_esbuild_process_shim();
      init_identity();
      init_isFunction();
      init_isObject();
      init_isArray();
      init_matcher();
      init_property();
      init_optimizeCb();
    }
  });

  // node_modules/underscore/modules/iteratee.js
  function iteratee(value, context) {
    return baseIteratee(value, context, Infinity);
  }
  var init_iteratee = __esm({
    "node_modules/underscore/modules/iteratee.js"() {
      init_esbuild_process_shim();
      init_underscore();
      init_baseIteratee();
      _.iteratee = iteratee;
    }
  });

  // node_modules/underscore/modules/_cb.js
  function cb(value, context, argCount) {
    if (_.iteratee !== iteratee) return _.iteratee(value, context);
    return baseIteratee(value, context, argCount);
  }
  var init_cb = __esm({
    "node_modules/underscore/modules/_cb.js"() {
      init_esbuild_process_shim();
      init_underscore();
      init_baseIteratee();
      init_iteratee();
    }
  });

  // node_modules/underscore/modules/mapObject.js
  function mapObject(obj, iteratee2, context) {
    iteratee2 = cb(iteratee2, context);
    var _keys = keys(obj), length = _keys.length, results = {};
    for (var index = 0; index < length; index++) {
      var currentKey = _keys[index];
      results[currentKey] = iteratee2(obj[currentKey], currentKey, obj);
    }
    return results;
  }
  var init_mapObject = __esm({
    "node_modules/underscore/modules/mapObject.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_keys();
    }
  });

  // node_modules/underscore/modules/noop.js
  function noop() {
  }
  var init_noop = __esm({
    "node_modules/underscore/modules/noop.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/propertyOf.js
  function propertyOf(obj) {
    if (obj == null) return noop;
    return function(path) {
      return get(obj, path);
    };
  }
  var init_propertyOf = __esm({
    "node_modules/underscore/modules/propertyOf.js"() {
      init_esbuild_process_shim();
      init_noop();
      init_get();
    }
  });

  // node_modules/underscore/modules/times.js
  function times(n, iteratee2, context) {
    var accum = Array(Math.max(0, n));
    iteratee2 = optimizeCb(iteratee2, context, 1);
    for (var i = 0; i < n; i++) accum[i] = iteratee2(i);
    return accum;
  }
  var init_times = __esm({
    "node_modules/underscore/modules/times.js"() {
      init_esbuild_process_shim();
      init_optimizeCb();
    }
  });

  // node_modules/underscore/modules/random.js
  function random(min2, max2) {
    if (max2 == null) {
      max2 = min2;
      min2 = 0;
    }
    return min2 + Math.floor(Math.random() * (max2 - min2 + 1));
  }
  var init_random = __esm({
    "node_modules/underscore/modules/random.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/now.js
  var now_default;
  var init_now = __esm({
    "node_modules/underscore/modules/now.js"() {
      init_esbuild_process_shim();
      now_default = Date.now || function() {
        return (/* @__PURE__ */ new Date()).getTime();
      };
    }
  });

  // node_modules/underscore/modules/_createEscaper.js
  function createEscaper(map2) {
    var escaper = function(match) {
      return map2[match];
    };
    var source = "(?:" + keys(map2).join("|") + ")";
    var testRegexp = RegExp(source);
    var replaceRegexp = RegExp(source, "g");
    return function(string) {
      string = string == null ? "" : "" + string;
      return testRegexp.test(string) ? string.replace(replaceRegexp, escaper) : string;
    };
  }
  var init_createEscaper = __esm({
    "node_modules/underscore/modules/_createEscaper.js"() {
      init_esbuild_process_shim();
      init_keys();
    }
  });

  // node_modules/underscore/modules/_escapeMap.js
  var escapeMap_default;
  var init_escapeMap = __esm({
    "node_modules/underscore/modules/_escapeMap.js"() {
      init_esbuild_process_shim();
      escapeMap_default = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#x27;",
        "`": "&#x60;"
      };
    }
  });

  // node_modules/underscore/modules/escape.js
  var escape_default;
  var init_escape = __esm({
    "node_modules/underscore/modules/escape.js"() {
      init_esbuild_process_shim();
      init_createEscaper();
      init_escapeMap();
      escape_default = createEscaper(escapeMap_default);
    }
  });

  // node_modules/underscore/modules/_unescapeMap.js
  var unescapeMap_default;
  var init_unescapeMap = __esm({
    "node_modules/underscore/modules/_unescapeMap.js"() {
      init_esbuild_process_shim();
      init_invert();
      init_escapeMap();
      unescapeMap_default = invert(escapeMap_default);
    }
  });

  // node_modules/underscore/modules/unescape.js
  var unescape_default;
  var init_unescape = __esm({
    "node_modules/underscore/modules/unescape.js"() {
      init_esbuild_process_shim();
      init_createEscaper();
      init_unescapeMap();
      unescape_default = createEscaper(unescapeMap_default);
    }
  });

  // node_modules/underscore/modules/templateSettings.js
  var templateSettings_default;
  var init_templateSettings = __esm({
    "node_modules/underscore/modules/templateSettings.js"() {
      init_esbuild_process_shim();
      init_underscore();
      templateSettings_default = _.templateSettings = {
        evaluate: /<%([\s\S]+?)%>/g,
        interpolate: /<%=([\s\S]+?)%>/g,
        escape: /<%-([\s\S]+?)%>/g
      };
    }
  });

  // node_modules/underscore/modules/template.js
  function escapeChar(match) {
    return "\\" + escapes[match];
  }
  function template(text, settings, oldSettings) {
    if (!settings && oldSettings) settings = oldSettings;
    settings = defaults_default({}, settings, _.templateSettings);
    var matcher2 = RegExp([
      (settings.escape || noMatch).source,
      (settings.interpolate || noMatch).source,
      (settings.evaluate || noMatch).source
    ].join("|") + "|$", "g");
    var index = 0;
    var source = "__p+='";
    text.replace(matcher2, function(match, escape, interpolate, evaluate, offset) {
      source += text.slice(index, offset).replace(escapeRegExp, escapeChar);
      index = offset + match.length;
      if (escape) {
        source += "'+\n((__t=(" + escape + "))==null?'':_.escape(__t))+\n'";
      } else if (interpolate) {
        source += "'+\n((__t=(" + interpolate + "))==null?'':__t)+\n'";
      } else if (evaluate) {
        source += "';\n" + evaluate + "\n__p+='";
      }
      return match;
    });
    source += "';\n";
    var argument = settings.variable;
    if (argument) {
      if (!bareIdentifier.test(argument)) throw new Error(
        "variable is not a bare identifier: " + argument
      );
    } else {
      source = "with(obj||{}){\n" + source + "}\n";
      argument = "obj";
    }
    source = "var __t,__p='',__j=Array.prototype.join,print=function(){__p+=__j.call(arguments,'');};\n" + source + "return __p;\n";
    var render;
    try {
      render = new Function(argument, "_", source);
    } catch (e) {
      e.source = source;
      throw e;
    }
    var template2 = function(data) {
      return render.call(this, data, _);
    };
    template2.source = "function(" + argument + "){\n" + source + "}";
    return template2;
  }
  var noMatch, escapes, escapeRegExp, bareIdentifier;
  var init_template = __esm({
    "node_modules/underscore/modules/template.js"() {
      init_esbuild_process_shim();
      init_defaults();
      init_underscore();
      init_templateSettings();
      noMatch = /(.)^/;
      escapes = {
        "'": "'",
        "\\": "\\",
        "\r": "r",
        "\n": "n",
        "\u2028": "u2028",
        "\u2029": "u2029"
      };
      escapeRegExp = /\\|'|\r|\n|\u2028|\u2029/g;
      bareIdentifier = /^\s*(\w|\$)+\s*$/;
    }
  });

  // node_modules/underscore/modules/result.js
  function result(obj, path, fallback) {
    path = toPath2(path);
    var length = path.length;
    if (!length) {
      return isFunction_default(fallback) ? fallback.call(obj) : fallback;
    }
    for (var i = 0; i < length; i++) {
      var prop = obj == null ? void 0 : obj[path[i]];
      if (prop === void 0) {
        prop = fallback;
        i = length;
      }
      obj = isFunction_default(prop) ? prop.call(obj) : prop;
    }
    return obj;
  }
  var init_result = __esm({
    "node_modules/underscore/modules/result.js"() {
      init_esbuild_process_shim();
      init_isFunction();
      init_toPath2();
    }
  });

  // node_modules/underscore/modules/uniqueId.js
  function uniqueId(prefix) {
    var id = ++idCounter + "";
    return prefix ? prefix + id : id;
  }
  var idCounter;
  var init_uniqueId = __esm({
    "node_modules/underscore/modules/uniqueId.js"() {
      init_esbuild_process_shim();
      idCounter = 0;
    }
  });

  // node_modules/underscore/modules/chain.js
  function chain(obj) {
    var instance = _(obj);
    instance._chain = true;
    return instance;
  }
  var init_chain = __esm({
    "node_modules/underscore/modules/chain.js"() {
      init_esbuild_process_shim();
      init_underscore();
    }
  });

  // node_modules/underscore/modules/_executeBound.js
  function executeBound(sourceFunc, boundFunc, context, callingContext, args) {
    if (!(callingContext instanceof boundFunc)) return sourceFunc.apply(context, args);
    var self2 = baseCreate(sourceFunc.prototype);
    var result2 = sourceFunc.apply(self2, args);
    if (isObject(result2)) return result2;
    return self2;
  }
  var init_executeBound = __esm({
    "node_modules/underscore/modules/_executeBound.js"() {
      init_esbuild_process_shim();
      init_baseCreate();
      init_isObject();
    }
  });

  // node_modules/underscore/modules/partial.js
  var partial, partial_default;
  var init_partial = __esm({
    "node_modules/underscore/modules/partial.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_executeBound();
      init_underscore();
      partial = restArguments(function(func, boundArgs) {
        var placeholder = partial.placeholder;
        var bound = function() {
          var position = 0, length = boundArgs.length;
          var args = Array(length);
          for (var i = 0; i < length; i++) {
            args[i] = boundArgs[i] === placeholder ? arguments[position++] : boundArgs[i];
          }
          while (position < arguments.length) args.push(arguments[position++]);
          return executeBound(func, bound, this, this, args);
        };
        return bound;
      });
      partial.placeholder = _;
      partial_default = partial;
    }
  });

  // node_modules/underscore/modules/bind.js
  var bind_default;
  var init_bind = __esm({
    "node_modules/underscore/modules/bind.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_isFunction();
      init_executeBound();
      bind_default = restArguments(function(func, context, args) {
        if (!isFunction_default(func)) throw new TypeError("Bind must be called on a function");
        var bound = restArguments(function(callArgs) {
          return executeBound(func, bound, context, this, args.concat(callArgs));
        });
        return bound;
      });
    }
  });

  // node_modules/underscore/modules/_isArrayLike.js
  var isArrayLike_default;
  var init_isArrayLike = __esm({
    "node_modules/underscore/modules/_isArrayLike.js"() {
      init_esbuild_process_shim();
      init_createSizePropertyCheck();
      init_getLength();
      isArrayLike_default = createSizePropertyCheck(getLength_default);
    }
  });

  // node_modules/underscore/modules/_flatten.js
  function flatten(input, depth, strict) {
    if (!depth && depth !== 0) depth = Infinity;
    var output = [], idx = 0, i = 0, length = getLength_default(input) || 0, stack = [];
    while (true) {
      if (i >= length) {
        if (!stack.length) break;
        var frame = stack.pop();
        i = frame.i;
        input = frame.v;
        length = getLength_default(input);
        continue;
      }
      var value = input[i++];
      if (stack.length >= depth) {
        output[idx++] = value;
      } else if (isArrayLike_default(value) && (isArray_default(value) || isArguments_default(value))) {
        stack.push({ i, v: input });
        i = 0;
        input = value;
        length = getLength_default(input);
      } else if (!strict) {
        output[idx++] = value;
      }
    }
    return output;
  }
  var init_flatten = __esm({
    "node_modules/underscore/modules/_flatten.js"() {
      init_esbuild_process_shim();
      init_getLength();
      init_isArrayLike();
      init_isArray();
      init_isArguments();
    }
  });

  // node_modules/underscore/modules/bindAll.js
  var bindAll_default;
  var init_bindAll = __esm({
    "node_modules/underscore/modules/bindAll.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_flatten();
      init_bind();
      bindAll_default = restArguments(function(obj, keys2) {
        keys2 = flatten(keys2, false, false);
        var index = keys2.length;
        if (index < 1) throw new Error("bindAll must be passed function names");
        while (index--) {
          var key = keys2[index];
          obj[key] = bind_default(obj[key], obj);
        }
        return obj;
      });
    }
  });

  // node_modules/underscore/modules/memoize.js
  function memoize(func, hasher) {
    var memoize2 = function(key) {
      var cache = memoize2.cache;
      var address = "" + (hasher ? hasher.apply(this, arguments) : key);
      if (!has(cache, address)) cache[address] = func.apply(this, arguments);
      return cache[address];
    };
    memoize2.cache = {};
    return memoize2;
  }
  var init_memoize = __esm({
    "node_modules/underscore/modules/memoize.js"() {
      init_esbuild_process_shim();
      init_has();
    }
  });

  // node_modules/underscore/modules/delay.js
  var delay_default;
  var init_delay = __esm({
    "node_modules/underscore/modules/delay.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      delay_default = restArguments(function(func, wait, args) {
        return setTimeout(function() {
          return func.apply(null, args);
        }, wait);
      });
    }
  });

  // node_modules/underscore/modules/defer.js
  var defer_default;
  var init_defer = __esm({
    "node_modules/underscore/modules/defer.js"() {
      init_esbuild_process_shim();
      init_partial();
      init_delay();
      init_underscore();
      defer_default = partial_default(delay_default, _, 1);
    }
  });

  // node_modules/underscore/modules/throttle.js
  function throttle(func, wait, options) {
    var timeout, context, args, result2;
    var previous = 0;
    if (!options) options = {};
    var later = function() {
      previous = options.leading === false ? 0 : now_default();
      timeout = null;
      result2 = func.apply(context, args);
      if (!timeout) context = args = null;
    };
    var throttled = function() {
      var _now = now_default();
      if (!previous && options.leading === false) previous = _now;
      var remaining = wait - (_now - previous);
      context = this;
      args = arguments;
      if (remaining <= 0 || remaining > wait) {
        if (timeout) {
          clearTimeout(timeout);
          timeout = null;
        }
        previous = _now;
        result2 = func.apply(context, args);
        if (!timeout) context = args = null;
      } else if (!timeout && options.trailing !== false) {
        timeout = setTimeout(later, remaining);
      }
      return result2;
    };
    throttled.cancel = function() {
      clearTimeout(timeout);
      previous = 0;
      timeout = context = args = null;
    };
    return throttled;
  }
  var init_throttle = __esm({
    "node_modules/underscore/modules/throttle.js"() {
      init_esbuild_process_shim();
      init_now();
    }
  });

  // node_modules/underscore/modules/debounce.js
  function debounce(func, wait, immediate) {
    var timeout, previous, args, result2, context;
    var later = function() {
      var passed = now_default() - previous;
      if (wait > passed) {
        timeout = setTimeout(later, wait - passed);
      } else {
        timeout = null;
        if (!immediate) result2 = func.apply(context, args);
        if (!timeout) args = context = null;
      }
    };
    var debounced = restArguments(function(_args) {
      context = this;
      args = _args;
      previous = now_default();
      if (!timeout) {
        timeout = setTimeout(later, wait);
        if (immediate) result2 = func.apply(context, args);
      }
      return result2;
    });
    debounced.cancel = function() {
      clearTimeout(timeout);
      timeout = args = context = null;
    };
    return debounced;
  }
  var init_debounce = __esm({
    "node_modules/underscore/modules/debounce.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_now();
    }
  });

  // node_modules/underscore/modules/wrap.js
  function wrap(func, wrapper) {
    return partial_default(wrapper, func);
  }
  var init_wrap = __esm({
    "node_modules/underscore/modules/wrap.js"() {
      init_esbuild_process_shim();
      init_partial();
    }
  });

  // node_modules/underscore/modules/negate.js
  function negate(predicate) {
    return function() {
      return !predicate.apply(this, arguments);
    };
  }
  var init_negate = __esm({
    "node_modules/underscore/modules/negate.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/compose.js
  function compose() {
    var args = arguments;
    var start = args.length - 1;
    return function() {
      var i = start;
      var result2 = args[start].apply(this, arguments);
      while (i--) result2 = args[i].call(this, result2);
      return result2;
    };
  }
  var init_compose = __esm({
    "node_modules/underscore/modules/compose.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/after.js
  function after(times2, func) {
    return function() {
      if (--times2 < 1) {
        return func.apply(this, arguments);
      }
    };
  }
  var init_after = __esm({
    "node_modules/underscore/modules/after.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/before.js
  function before(times2, func) {
    var memo;
    return function() {
      if (--times2 > 0) {
        memo = func.apply(this, arguments);
      }
      if (times2 <= 1) func = null;
      return memo;
    };
  }
  var init_before = __esm({
    "node_modules/underscore/modules/before.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/once.js
  var once_default;
  var init_once = __esm({
    "node_modules/underscore/modules/once.js"() {
      init_esbuild_process_shim();
      init_partial();
      init_before();
      once_default = partial_default(before, 2);
    }
  });

  // node_modules/underscore/modules/findKey.js
  function findKey(obj, predicate, context) {
    predicate = cb(predicate, context);
    var _keys = keys(obj), key;
    for (var i = 0, length = _keys.length; i < length; i++) {
      key = _keys[i];
      if (predicate(obj[key], key, obj)) return key;
    }
  }
  var init_findKey = __esm({
    "node_modules/underscore/modules/findKey.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_keys();
    }
  });

  // node_modules/underscore/modules/_createPredicateIndexFinder.js
  function createPredicateIndexFinder(dir) {
    return function(array, predicate, context) {
      predicate = cb(predicate, context);
      var length = getLength_default(array);
      var index = dir > 0 ? 0 : length - 1;
      for (; index >= 0 && index < length; index += dir) {
        if (predicate(array[index], index, array)) return index;
      }
      return -1;
    };
  }
  var init_createPredicateIndexFinder = __esm({
    "node_modules/underscore/modules/_createPredicateIndexFinder.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_getLength();
    }
  });

  // node_modules/underscore/modules/findIndex.js
  var findIndex_default;
  var init_findIndex = __esm({
    "node_modules/underscore/modules/findIndex.js"() {
      init_esbuild_process_shim();
      init_createPredicateIndexFinder();
      findIndex_default = createPredicateIndexFinder(1);
    }
  });

  // node_modules/underscore/modules/findLastIndex.js
  var findLastIndex_default;
  var init_findLastIndex = __esm({
    "node_modules/underscore/modules/findLastIndex.js"() {
      init_esbuild_process_shim();
      init_createPredicateIndexFinder();
      findLastIndex_default = createPredicateIndexFinder(-1);
    }
  });

  // node_modules/underscore/modules/sortedIndex.js
  function sortedIndex(array, obj, iteratee2, context) {
    iteratee2 = cb(iteratee2, context, 1);
    var value = iteratee2(obj);
    var low = 0, high = getLength_default(array);
    while (low < high) {
      var mid = Math.floor((low + high) / 2);
      if (iteratee2(array[mid]) < value) low = mid + 1;
      else high = mid;
    }
    return low;
  }
  var init_sortedIndex = __esm({
    "node_modules/underscore/modules/sortedIndex.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_getLength();
    }
  });

  // node_modules/underscore/modules/_createIndexFinder.js
  function createIndexFinder(dir, predicateFind, sortedIndex2) {
    return function(array, item, idx) {
      var i = 0, length = getLength_default(array);
      if (typeof idx == "number") {
        if (dir > 0) {
          i = idx >= 0 ? idx : Math.max(idx + length, i);
        } else {
          length = idx >= 0 ? Math.min(idx + 1, length) : idx + length + 1;
        }
      } else if (sortedIndex2 && idx && length) {
        idx = sortedIndex2(array, item);
        return array[idx] === item ? idx : -1;
      }
      if (item !== item) {
        idx = predicateFind(slice.call(array, i, length), isNaN2);
        return idx >= 0 ? idx + i : -1;
      }
      for (idx = dir > 0 ? i : length - 1; idx >= 0 && idx < length; idx += dir) {
        if (array[idx] === item) return idx;
      }
      return -1;
    };
  }
  var init_createIndexFinder = __esm({
    "node_modules/underscore/modules/_createIndexFinder.js"() {
      init_esbuild_process_shim();
      init_getLength();
      init_setup();
      init_isNaN();
    }
  });

  // node_modules/underscore/modules/indexOf.js
  var indexOf_default;
  var init_indexOf = __esm({
    "node_modules/underscore/modules/indexOf.js"() {
      init_esbuild_process_shim();
      init_sortedIndex();
      init_findIndex();
      init_createIndexFinder();
      indexOf_default = createIndexFinder(1, findIndex_default, sortedIndex);
    }
  });

  // node_modules/underscore/modules/lastIndexOf.js
  var lastIndexOf_default;
  var init_lastIndexOf = __esm({
    "node_modules/underscore/modules/lastIndexOf.js"() {
      init_esbuild_process_shim();
      init_findLastIndex();
      init_createIndexFinder();
      lastIndexOf_default = createIndexFinder(-1, findLastIndex_default);
    }
  });

  // node_modules/underscore/modules/find.js
  function find(obj, predicate, context) {
    var keyFinder = isArrayLike_default(obj) ? findIndex_default : findKey;
    var key = keyFinder(obj, predicate, context);
    if (key !== void 0 && key !== -1) return obj[key];
  }
  var init_find = __esm({
    "node_modules/underscore/modules/find.js"() {
      init_esbuild_process_shim();
      init_isArrayLike();
      init_findIndex();
      init_findKey();
    }
  });

  // node_modules/underscore/modules/findWhere.js
  function findWhere(obj, attrs) {
    return find(obj, matcher(attrs));
  }
  var init_findWhere = __esm({
    "node_modules/underscore/modules/findWhere.js"() {
      init_esbuild_process_shim();
      init_find();
      init_matcher();
    }
  });

  // node_modules/underscore/modules/each.js
  function each(obj, iteratee2, context) {
    iteratee2 = optimizeCb(iteratee2, context);
    var i, length;
    if (isArrayLike_default(obj)) {
      for (i = 0, length = obj.length; i < length; i++) {
        iteratee2(obj[i], i, obj);
      }
    } else {
      var _keys = keys(obj);
      for (i = 0, length = _keys.length; i < length; i++) {
        iteratee2(obj[_keys[i]], _keys[i], obj);
      }
    }
    return obj;
  }
  var init_each = __esm({
    "node_modules/underscore/modules/each.js"() {
      init_esbuild_process_shim();
      init_optimizeCb();
      init_isArrayLike();
      init_keys();
    }
  });

  // node_modules/underscore/modules/map.js
  function map(obj, iteratee2, context) {
    iteratee2 = cb(iteratee2, context);
    var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length, results = Array(length);
    for (var index = 0; index < length; index++) {
      var currentKey = _keys ? _keys[index] : index;
      results[index] = iteratee2(obj[currentKey], currentKey, obj);
    }
    return results;
  }
  var init_map = __esm({
    "node_modules/underscore/modules/map.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_isArrayLike();
      init_keys();
    }
  });

  // node_modules/underscore/modules/_createReduce.js
  function createReduce(dir) {
    var reducer = function(obj, iteratee2, memo, initial2) {
      var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length, index = dir > 0 ? 0 : length - 1;
      if (!initial2) {
        memo = obj[_keys ? _keys[index] : index];
        index += dir;
      }
      for (; index >= 0 && index < length; index += dir) {
        var currentKey = _keys ? _keys[index] : index;
        memo = iteratee2(memo, obj[currentKey], currentKey, obj);
      }
      return memo;
    };
    return function(obj, iteratee2, memo, context) {
      var initial2 = arguments.length >= 3;
      return reducer(obj, optimizeCb(iteratee2, context, 4), memo, initial2);
    };
  }
  var init_createReduce = __esm({
    "node_modules/underscore/modules/_createReduce.js"() {
      init_esbuild_process_shim();
      init_isArrayLike();
      init_keys();
      init_optimizeCb();
    }
  });

  // node_modules/underscore/modules/reduce.js
  var reduce_default;
  var init_reduce = __esm({
    "node_modules/underscore/modules/reduce.js"() {
      init_esbuild_process_shim();
      init_createReduce();
      reduce_default = createReduce(1);
    }
  });

  // node_modules/underscore/modules/reduceRight.js
  var reduceRight_default;
  var init_reduceRight = __esm({
    "node_modules/underscore/modules/reduceRight.js"() {
      init_esbuild_process_shim();
      init_createReduce();
      reduceRight_default = createReduce(-1);
    }
  });

  // node_modules/underscore/modules/filter.js
  function filter(obj, predicate, context) {
    var results = [];
    predicate = cb(predicate, context);
    each(obj, function(value, index, list) {
      if (predicate(value, index, list)) results.push(value);
    });
    return results;
  }
  var init_filter = __esm({
    "node_modules/underscore/modules/filter.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_each();
    }
  });

  // node_modules/underscore/modules/reject.js
  function reject(obj, predicate, context) {
    return filter(obj, negate(cb(predicate)), context);
  }
  var init_reject = __esm({
    "node_modules/underscore/modules/reject.js"() {
      init_esbuild_process_shim();
      init_filter();
      init_negate();
      init_cb();
    }
  });

  // node_modules/underscore/modules/every.js
  function every(obj, predicate, context) {
    predicate = cb(predicate, context);
    var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length;
    for (var index = 0; index < length; index++) {
      var currentKey = _keys ? _keys[index] : index;
      if (!predicate(obj[currentKey], currentKey, obj)) return false;
    }
    return true;
  }
  var init_every = __esm({
    "node_modules/underscore/modules/every.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_isArrayLike();
      init_keys();
    }
  });

  // node_modules/underscore/modules/some.js
  function some(obj, predicate, context) {
    predicate = cb(predicate, context);
    var _keys = !isArrayLike_default(obj) && keys(obj), length = (_keys || obj).length;
    for (var index = 0; index < length; index++) {
      var currentKey = _keys ? _keys[index] : index;
      if (predicate(obj[currentKey], currentKey, obj)) return true;
    }
    return false;
  }
  var init_some = __esm({
    "node_modules/underscore/modules/some.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_isArrayLike();
      init_keys();
    }
  });

  // node_modules/underscore/modules/contains.js
  function contains(obj, item, fromIndex, guard) {
    if (!isArrayLike_default(obj)) obj = values(obj);
    if (typeof fromIndex != "number" || guard) fromIndex = 0;
    return indexOf_default(obj, item, fromIndex) >= 0;
  }
  var init_contains = __esm({
    "node_modules/underscore/modules/contains.js"() {
      init_esbuild_process_shim();
      init_isArrayLike();
      init_values();
      init_indexOf();
    }
  });

  // node_modules/underscore/modules/invoke.js
  var invoke_default;
  var init_invoke = __esm({
    "node_modules/underscore/modules/invoke.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_isFunction();
      init_map();
      init_deepGet();
      init_toPath2();
      invoke_default = restArguments(function(obj, path, args) {
        var contextPath, func;
        if (isFunction_default(path)) {
          func = path;
        } else {
          path = toPath2(path);
          contextPath = path.slice(0, -1);
          path = path[path.length - 1];
        }
        return map(obj, function(context) {
          var method = func;
          if (!method) {
            if (contextPath && contextPath.length) {
              context = deepGet(context, contextPath);
            }
            if (context == null) return void 0;
            method = context[path];
          }
          return method == null ? method : method.apply(context, args);
        });
      });
    }
  });

  // node_modules/underscore/modules/pluck.js
  function pluck(obj, key) {
    return map(obj, property(key));
  }
  var init_pluck = __esm({
    "node_modules/underscore/modules/pluck.js"() {
      init_esbuild_process_shim();
      init_map();
      init_property();
    }
  });

  // node_modules/underscore/modules/where.js
  function where(obj, attrs) {
    return filter(obj, matcher(attrs));
  }
  var init_where = __esm({
    "node_modules/underscore/modules/where.js"() {
      init_esbuild_process_shim();
      init_filter();
      init_matcher();
    }
  });

  // node_modules/underscore/modules/max.js
  function max(obj, iteratee2, context) {
    var result2 = -Infinity, lastComputed = -Infinity, value, computed;
    if (iteratee2 == null || typeof iteratee2 == "number" && typeof obj[0] != "object" && obj != null) {
      obj = isArrayLike_default(obj) ? obj : values(obj);
      for (var i = 0, length = obj.length; i < length; i++) {
        value = obj[i];
        if (value != null && value > result2) {
          result2 = value;
        }
      }
    } else {
      iteratee2 = cb(iteratee2, context);
      each(obj, function(v, index, list) {
        computed = iteratee2(v, index, list);
        if (computed > lastComputed || computed === -Infinity && result2 === -Infinity) {
          result2 = v;
          lastComputed = computed;
        }
      });
    }
    return result2;
  }
  var init_max = __esm({
    "node_modules/underscore/modules/max.js"() {
      init_esbuild_process_shim();
      init_isArrayLike();
      init_values();
      init_cb();
      init_each();
    }
  });

  // node_modules/underscore/modules/min.js
  function min(obj, iteratee2, context) {
    var result2 = Infinity, lastComputed = Infinity, value, computed;
    if (iteratee2 == null || typeof iteratee2 == "number" && typeof obj[0] != "object" && obj != null) {
      obj = isArrayLike_default(obj) ? obj : values(obj);
      for (var i = 0, length = obj.length; i < length; i++) {
        value = obj[i];
        if (value != null && value < result2) {
          result2 = value;
        }
      }
    } else {
      iteratee2 = cb(iteratee2, context);
      each(obj, function(v, index, list) {
        computed = iteratee2(v, index, list);
        if (computed < lastComputed || computed === Infinity && result2 === Infinity) {
          result2 = v;
          lastComputed = computed;
        }
      });
    }
    return result2;
  }
  var init_min = __esm({
    "node_modules/underscore/modules/min.js"() {
      init_esbuild_process_shim();
      init_isArrayLike();
      init_values();
      init_cb();
      init_each();
    }
  });

  // node_modules/underscore/modules/toArray.js
  function toArray(obj) {
    if (!obj) return [];
    if (isArray_default(obj)) return slice.call(obj);
    if (isString_default(obj)) {
      return obj.match(reStrSymbol);
    }
    if (isArrayLike_default(obj)) return map(obj, identity);
    return values(obj);
  }
  var reStrSymbol;
  var init_toArray = __esm({
    "node_modules/underscore/modules/toArray.js"() {
      init_esbuild_process_shim();
      init_isArray();
      init_setup();
      init_isString();
      init_isArrayLike();
      init_map();
      init_identity();
      init_values();
      reStrSymbol = /[^\ud800-\udfff]|[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g;
    }
  });

  // node_modules/underscore/modules/sample.js
  function sample(obj, n, guard) {
    if (n == null || guard) {
      if (!isArrayLike_default(obj)) obj = values(obj);
      return obj[random(obj.length - 1)];
    }
    var sample2 = toArray(obj);
    var length = getLength_default(sample2);
    n = Math.max(Math.min(n, length), 0);
    var last2 = length - 1;
    for (var index = 0; index < n; index++) {
      var rand = random(index, last2);
      var temp = sample2[index];
      sample2[index] = sample2[rand];
      sample2[rand] = temp;
    }
    return sample2.slice(0, n);
  }
  var init_sample = __esm({
    "node_modules/underscore/modules/sample.js"() {
      init_esbuild_process_shim();
      init_isArrayLike();
      init_values();
      init_getLength();
      init_random();
      init_toArray();
    }
  });

  // node_modules/underscore/modules/shuffle.js
  function shuffle(obj) {
    return sample(obj, Infinity);
  }
  var init_shuffle = __esm({
    "node_modules/underscore/modules/shuffle.js"() {
      init_esbuild_process_shim();
      init_sample();
    }
  });

  // node_modules/underscore/modules/sortBy.js
  function sortBy(obj, iteratee2, context) {
    var index = 0;
    iteratee2 = cb(iteratee2, context);
    return pluck(map(obj, function(value, key, list) {
      return {
        value,
        index: index++,
        criteria: iteratee2(value, key, list)
      };
    }).sort(function(left, right) {
      var a = left.criteria;
      var b = right.criteria;
      if (a !== b) {
        if (a > b || a === void 0) return 1;
        if (a < b || b === void 0) return -1;
      }
      return left.index - right.index;
    }), "value");
  }
  var init_sortBy = __esm({
    "node_modules/underscore/modules/sortBy.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_pluck();
      init_map();
    }
  });

  // node_modules/underscore/modules/_group.js
  function group(behavior, partition) {
    return function(obj, iteratee2, context) {
      var result2 = partition ? [[], []] : {};
      iteratee2 = cb(iteratee2, context);
      each(obj, function(value, index) {
        var key = iteratee2(value, index, obj);
        behavior(result2, value, key);
      });
      return result2;
    };
  }
  var init_group = __esm({
    "node_modules/underscore/modules/_group.js"() {
      init_esbuild_process_shim();
      init_cb();
      init_each();
    }
  });

  // node_modules/underscore/modules/groupBy.js
  var groupBy_default;
  var init_groupBy = __esm({
    "node_modules/underscore/modules/groupBy.js"() {
      init_esbuild_process_shim();
      init_group();
      init_has();
      groupBy_default = group(function(result2, value, key) {
        if (has(result2, key)) result2[key].push(value);
        else result2[key] = [value];
      });
    }
  });

  // node_modules/underscore/modules/indexBy.js
  var indexBy_default;
  var init_indexBy = __esm({
    "node_modules/underscore/modules/indexBy.js"() {
      init_esbuild_process_shim();
      init_group();
      indexBy_default = group(function(result2, value, key) {
        result2[key] = value;
      });
    }
  });

  // node_modules/underscore/modules/countBy.js
  var countBy_default;
  var init_countBy = __esm({
    "node_modules/underscore/modules/countBy.js"() {
      init_esbuild_process_shim();
      init_group();
      init_has();
      countBy_default = group(function(result2, value, key) {
        if (has(result2, key)) result2[key]++;
        else result2[key] = 1;
      });
    }
  });

  // node_modules/underscore/modules/partition.js
  var partition_default;
  var init_partition = __esm({
    "node_modules/underscore/modules/partition.js"() {
      init_esbuild_process_shim();
      init_group();
      partition_default = group(function(result2, value, pass) {
        result2[pass ? 0 : 1].push(value);
      }, true);
    }
  });

  // node_modules/underscore/modules/size.js
  function size(obj) {
    if (obj == null) return 0;
    return isArrayLike_default(obj) ? obj.length : keys(obj).length;
  }
  var init_size = __esm({
    "node_modules/underscore/modules/size.js"() {
      init_esbuild_process_shim();
      init_isArrayLike();
      init_keys();
    }
  });

  // node_modules/underscore/modules/_keyInObj.js
  function keyInObj(value, key, obj) {
    return key in obj;
  }
  var init_keyInObj = __esm({
    "node_modules/underscore/modules/_keyInObj.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/pick.js
  var pick_default;
  var init_pick = __esm({
    "node_modules/underscore/modules/pick.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_isFunction();
      init_optimizeCb();
      init_allKeys();
      init_keyInObj();
      init_flatten();
      pick_default = restArguments(function(obj, keys2) {
        var result2 = {}, iteratee2 = keys2[0];
        if (obj == null) return result2;
        if (isFunction_default(iteratee2)) {
          if (keys2.length > 1) iteratee2 = optimizeCb(iteratee2, keys2[1]);
          keys2 = allKeys(obj);
        } else {
          iteratee2 = keyInObj;
          keys2 = flatten(keys2, false, false);
          obj = Object(obj);
        }
        for (var i = 0, length = keys2.length; i < length; i++) {
          var key = keys2[i];
          var value = obj[key];
          if (iteratee2(value, key, obj)) result2[key] = value;
        }
        return result2;
      });
    }
  });

  // node_modules/underscore/modules/omit.js
  var omit_default;
  var init_omit = __esm({
    "node_modules/underscore/modules/omit.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_isFunction();
      init_negate();
      init_map();
      init_flatten();
      init_contains();
      init_pick();
      omit_default = restArguments(function(obj, keys2) {
        var iteratee2 = keys2[0], context;
        if (isFunction_default(iteratee2)) {
          iteratee2 = negate(iteratee2);
          if (keys2.length > 1) context = keys2[1];
        } else {
          keys2 = map(flatten(keys2, false, false), String);
          iteratee2 = function(value, key) {
            return !contains(keys2, key);
          };
        }
        return pick_default(obj, iteratee2, context);
      });
    }
  });

  // node_modules/underscore/modules/initial.js
  function initial(array, n, guard) {
    return slice.call(array, 0, Math.max(0, array.length - (n == null || guard ? 1 : n)));
  }
  var init_initial = __esm({
    "node_modules/underscore/modules/initial.js"() {
      init_esbuild_process_shim();
      init_setup();
    }
  });

  // node_modules/underscore/modules/first.js
  function first(array, n, guard) {
    if (array == null || array.length < 1) return n == null || guard ? void 0 : [];
    if (n == null || guard) return array[0];
    return initial(array, array.length - n);
  }
  var init_first = __esm({
    "node_modules/underscore/modules/first.js"() {
      init_esbuild_process_shim();
      init_initial();
    }
  });

  // node_modules/underscore/modules/rest.js
  function rest(array, n, guard) {
    return slice.call(array, n == null || guard ? 1 : n);
  }
  var init_rest = __esm({
    "node_modules/underscore/modules/rest.js"() {
      init_esbuild_process_shim();
      init_setup();
    }
  });

  // node_modules/underscore/modules/last.js
  function last(array, n, guard) {
    if (array == null || array.length < 1) return n == null || guard ? void 0 : [];
    if (n == null || guard) return array[array.length - 1];
    return rest(array, Math.max(0, array.length - n));
  }
  var init_last = __esm({
    "node_modules/underscore/modules/last.js"() {
      init_esbuild_process_shim();
      init_rest();
    }
  });

  // node_modules/underscore/modules/compact.js
  function compact(array) {
    return filter(array, Boolean);
  }
  var init_compact = __esm({
    "node_modules/underscore/modules/compact.js"() {
      init_esbuild_process_shim();
      init_filter();
    }
  });

  // node_modules/underscore/modules/flatten.js
  function flatten2(array, depth) {
    return flatten(array, depth, false);
  }
  var init_flatten2 = __esm({
    "node_modules/underscore/modules/flatten.js"() {
      init_esbuild_process_shim();
      init_flatten();
    }
  });

  // node_modules/underscore/modules/difference.js
  var difference_default;
  var init_difference = __esm({
    "node_modules/underscore/modules/difference.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_flatten();
      init_filter();
      init_contains();
      difference_default = restArguments(function(array, rest2) {
        rest2 = flatten(rest2, true, true);
        return filter(array, function(value) {
          return !contains(rest2, value);
        });
      });
    }
  });

  // node_modules/underscore/modules/without.js
  var without_default;
  var init_without = __esm({
    "node_modules/underscore/modules/without.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_difference();
      without_default = restArguments(function(array, otherArrays) {
        return difference_default(array, otherArrays);
      });
    }
  });

  // node_modules/underscore/modules/uniq.js
  function uniq(array, isSorted, iteratee2, context) {
    if (!isBoolean(isSorted)) {
      context = iteratee2;
      iteratee2 = isSorted;
      isSorted = false;
    }
    if (iteratee2 != null) iteratee2 = cb(iteratee2, context);
    var result2 = [];
    var seen = [];
    for (var i = 0, length = getLength_default(array); i < length; i++) {
      var value = array[i], computed = iteratee2 ? iteratee2(value, i, array) : value;
      if (isSorted && !iteratee2) {
        if (!i || seen !== computed) result2.push(value);
        seen = computed;
      } else if (iteratee2) {
        if (!contains(seen, computed)) {
          seen.push(computed);
          result2.push(value);
        }
      } else if (!contains(result2, value)) {
        result2.push(value);
      }
    }
    return result2;
  }
  var init_uniq = __esm({
    "node_modules/underscore/modules/uniq.js"() {
      init_esbuild_process_shim();
      init_isBoolean();
      init_cb();
      init_getLength();
      init_contains();
    }
  });

  // node_modules/underscore/modules/union.js
  var union_default;
  var init_union = __esm({
    "node_modules/underscore/modules/union.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_uniq();
      init_flatten();
      union_default = restArguments(function(arrays) {
        return uniq(flatten(arrays, true, true));
      });
    }
  });

  // node_modules/underscore/modules/intersection.js
  function intersection(array) {
    var result2 = [];
    var argsLength = arguments.length;
    for (var i = 0, length = getLength_default(array); i < length; i++) {
      var item = array[i];
      if (contains(result2, item)) continue;
      var j;
      for (j = 1; j < argsLength; j++) {
        if (!contains(arguments[j], item)) break;
      }
      if (j === argsLength) result2.push(item);
    }
    return result2;
  }
  var init_intersection = __esm({
    "node_modules/underscore/modules/intersection.js"() {
      init_esbuild_process_shim();
      init_getLength();
      init_contains();
    }
  });

  // node_modules/underscore/modules/unzip.js
  function unzip(array) {
    var length = array && max(array, getLength_default).length || 0;
    var result2 = Array(length);
    for (var index = 0; index < length; index++) {
      result2[index] = pluck(array, index);
    }
    return result2;
  }
  var init_unzip = __esm({
    "node_modules/underscore/modules/unzip.js"() {
      init_esbuild_process_shim();
      init_max();
      init_getLength();
      init_pluck();
    }
  });

  // node_modules/underscore/modules/zip.js
  var zip_default;
  var init_zip = __esm({
    "node_modules/underscore/modules/zip.js"() {
      init_esbuild_process_shim();
      init_restArguments();
      init_unzip();
      zip_default = restArguments(unzip);
    }
  });

  // node_modules/underscore/modules/object.js
  function object(list, values2) {
    var result2 = {};
    for (var i = 0, length = getLength_default(list); i < length; i++) {
      if (values2) {
        result2[list[i]] = values2[i];
      } else {
        result2[list[i][0]] = list[i][1];
      }
    }
    return result2;
  }
  var init_object = __esm({
    "node_modules/underscore/modules/object.js"() {
      init_esbuild_process_shim();
      init_getLength();
    }
  });

  // node_modules/underscore/modules/range.js
  function range(start, stop, step) {
    if (stop == null) {
      stop = start || 0;
      start = 0;
    }
    if (!step) {
      step = stop < start ? -1 : 1;
    }
    var length = Math.max(Math.ceil((stop - start) / step), 0);
    var range2 = Array(length);
    for (var idx = 0; idx < length; idx++, start += step) {
      range2[idx] = start;
    }
    return range2;
  }
  var init_range = __esm({
    "node_modules/underscore/modules/range.js"() {
      init_esbuild_process_shim();
    }
  });

  // node_modules/underscore/modules/chunk.js
  function chunk(array, count) {
    if (count == null || count < 1) return [];
    var result2 = [];
    var i = 0, length = array.length;
    while (i < length) {
      result2.push(slice.call(array, i, i += count));
    }
    return result2;
  }
  var init_chunk = __esm({
    "node_modules/underscore/modules/chunk.js"() {
      init_esbuild_process_shim();
      init_setup();
    }
  });

  // node_modules/underscore/modules/_chainResult.js
  function chainResult(instance, obj) {
    return instance._chain ? _(obj).chain() : obj;
  }
  var init_chainResult = __esm({
    "node_modules/underscore/modules/_chainResult.js"() {
      init_esbuild_process_shim();
      init_underscore();
    }
  });

  // node_modules/underscore/modules/mixin.js
  function mixin(obj) {
    each(functions(obj), function(name) {
      var func = _[name] = obj[name];
      _.prototype[name] = function() {
        var args = [this._wrapped];
        push.apply(args, arguments);
        return chainResult(this, func.apply(_, args));
      };
    });
    return _;
  }
  var init_mixin = __esm({
    "node_modules/underscore/modules/mixin.js"() {
      init_esbuild_process_shim();
      init_underscore();
      init_each();
      init_functions();
      init_setup();
      init_chainResult();
    }
  });

  // node_modules/underscore/modules/underscore-array-methods.js
  var underscore_array_methods_default;
  var init_underscore_array_methods = __esm({
    "node_modules/underscore/modules/underscore-array-methods.js"() {
      init_esbuild_process_shim();
      init_underscore();
      init_each();
      init_setup();
      init_chainResult();
      each(["pop", "push", "reverse", "shift", "sort", "splice", "unshift"], function(name) {
        var method = ArrayProto[name];
        _.prototype[name] = function() {
          var obj = this._wrapped;
          if (obj != null) {
            method.apply(obj, arguments);
            if ((name === "shift" || name === "splice") && obj.length === 0) {
              delete obj[0];
            }
          }
          return chainResult(this, obj);
        };
      });
      each(["concat", "join", "slice"], function(name) {
        var method = ArrayProto[name];
        _.prototype[name] = function() {
          var obj = this._wrapped;
          if (obj != null) obj = method.apply(obj, arguments);
          return chainResult(this, obj);
        };
      });
      underscore_array_methods_default = _;
    }
  });

  // node_modules/underscore/modules/index.js
  var modules_exports = {};
  __export(modules_exports, {
    VERSION: () => VERSION,
    after: () => after,
    all: () => every,
    allKeys: () => allKeys,
    any: () => some,
    assign: () => extendOwn_default,
    before: () => before,
    bind: () => bind_default,
    bindAll: () => bindAll_default,
    chain: () => chain,
    chunk: () => chunk,
    clone: () => clone,
    collect: () => map,
    compact: () => compact,
    compose: () => compose,
    constant: () => constant,
    contains: () => contains,
    countBy: () => countBy_default,
    create: () => create,
    debounce: () => debounce,
    default: () => underscore_array_methods_default,
    defaults: () => defaults_default,
    defer: () => defer_default,
    delay: () => delay_default,
    detect: () => find,
    difference: () => difference_default,
    drop: () => rest,
    each: () => each,
    escape: () => escape_default,
    every: () => every,
    extend: () => extend_default,
    extendOwn: () => extendOwn_default,
    filter: () => filter,
    find: () => find,
    findIndex: () => findIndex_default,
    findKey: () => findKey,
    findLastIndex: () => findLastIndex_default,
    findWhere: () => findWhere,
    first: () => first,
    flatten: () => flatten2,
    foldl: () => reduce_default,
    foldr: () => reduceRight_default,
    forEach: () => each,
    functions: () => functions,
    get: () => get,
    groupBy: () => groupBy_default,
    has: () => has2,
    head: () => first,
    identity: () => identity,
    include: () => contains,
    includes: () => contains,
    indexBy: () => indexBy_default,
    indexOf: () => indexOf_default,
    initial: () => initial,
    inject: () => reduce_default,
    intersection: () => intersection,
    invert: () => invert,
    invoke: () => invoke_default,
    isArguments: () => isArguments_default,
    isArray: () => isArray_default,
    isArrayBuffer: () => isArrayBuffer_default,
    isBoolean: () => isBoolean,
    isDataView: () => isDataView_default,
    isDate: () => isDate_default,
    isElement: () => isElement,
    isEmpty: () => isEmpty,
    isEqual: () => isEqual,
    isError: () => isError_default,
    isFinite: () => isFinite2,
    isFunction: () => isFunction_default,
    isMap: () => isMap_default,
    isMatch: () => isMatch,
    isNaN: () => isNaN2,
    isNull: () => isNull,
    isNumber: () => isNumber_default,
    isObject: () => isObject,
    isRegExp: () => isRegExp_default,
    isSet: () => isSet_default,
    isString: () => isString_default,
    isSymbol: () => isSymbol_default,
    isTypedArray: () => isTypedArray_default,
    isUndefined: () => isUndefined,
    isWeakMap: () => isWeakMap_default,
    isWeakSet: () => isWeakSet_default,
    iteratee: () => iteratee,
    keys: () => keys,
    last: () => last,
    lastIndexOf: () => lastIndexOf_default,
    map: () => map,
    mapObject: () => mapObject,
    matcher: () => matcher,
    matches: () => matcher,
    max: () => max,
    memoize: () => memoize,
    methods: () => functions,
    min: () => min,
    mixin: () => mixin,
    negate: () => negate,
    noop: () => noop,
    now: () => now_default,
    object: () => object,
    omit: () => omit_default,
    once: () => once_default,
    pairs: () => pairs,
    partial: () => partial_default,
    partition: () => partition_default,
    pick: () => pick_default,
    pluck: () => pluck,
    property: () => property,
    propertyOf: () => propertyOf,
    random: () => random,
    range: () => range,
    reduce: () => reduce_default,
    reduceRight: () => reduceRight_default,
    reject: () => reject,
    rest: () => rest,
    restArguments: () => restArguments,
    result: () => result,
    sample: () => sample,
    select: () => filter,
    shuffle: () => shuffle,
    size: () => size,
    some: () => some,
    sortBy: () => sortBy,
    sortedIndex: () => sortedIndex,
    tail: () => rest,
    take: () => first,
    tap: () => tap,
    template: () => template,
    templateSettings: () => templateSettings_default,
    throttle: () => throttle,
    times: () => times,
    toArray: () => toArray,
    toPath: () => toPath,
    transpose: () => unzip,
    unescape: () => unescape_default,
    union: () => union_default,
    uniq: () => uniq,
    unique: () => uniq,
    uniqueId: () => uniqueId,
    unzip: () => unzip,
    values: () => values,
    where: () => where,
    without: () => without_default,
    wrap: () => wrap,
    zip: () => zip_default
  });
  var init_modules = __esm({
    "node_modules/underscore/modules/index.js"() {
      init_esbuild_process_shim();
      init_setup();
      init_restArguments();
      init_isObject();
      init_isNull();
      init_isUndefined();
      init_isBoolean();
      init_isElement();
      init_isString();
      init_isNumber();
      init_isDate();
      init_isRegExp();
      init_isError();
      init_isSymbol();
      init_isArrayBuffer();
      init_isDataView();
      init_isArray();
      init_isFunction();
      init_isArguments();
      init_isFinite();
      init_isNaN();
      init_isTypedArray();
      init_isEmpty();
      init_isMatch();
      init_isEqual();
      init_isMap();
      init_isWeakMap();
      init_isSet();
      init_isWeakSet();
      init_keys();
      init_allKeys();
      init_values();
      init_pairs();
      init_invert();
      init_functions();
      init_extend();
      init_extendOwn();
      init_defaults();
      init_create();
      init_clone();
      init_tap();
      init_get();
      init_has2();
      init_mapObject();
      init_identity();
      init_constant();
      init_noop();
      init_toPath();
      init_property();
      init_propertyOf();
      init_matcher();
      init_times();
      init_random();
      init_now();
      init_escape();
      init_unescape();
      init_templateSettings();
      init_template();
      init_result();
      init_uniqueId();
      init_chain();
      init_iteratee();
      init_partial();
      init_bind();
      init_bindAll();
      init_memoize();
      init_delay();
      init_defer();
      init_throttle();
      init_debounce();
      init_wrap();
      init_negate();
      init_compose();
      init_after();
      init_before();
      init_once();
      init_findKey();
      init_findIndex();
      init_findLastIndex();
      init_sortedIndex();
      init_indexOf();
      init_lastIndexOf();
      init_find();
      init_findWhere();
      init_each();
      init_map();
      init_reduce();
      init_reduceRight();
      init_filter();
      init_reject();
      init_every();
      init_some();
      init_contains();
      init_invoke();
      init_pluck();
      init_where();
      init_max();
      init_min();
      init_shuffle();
      init_sample();
      init_sortBy();
      init_groupBy();
      init_indexBy();
      init_countBy();
      init_partition();
      init_toArray();
      init_size();
      init_pick();
      init_omit();
      init_first();
      init_initial();
      init_last();
      init_rest();
      init_compact();
      init_flatten2();
      init_without();
      init_uniq();
      init_union();
      init_intersection();
      init_difference();
      init_unzip();
      init_zip();
      init_object();
      init_range();
      init_chunk();
      init_mixin();
      init_underscore_array_methods();
    }
  });

  // node_modules/underscore/modules/index-default.js
  var _2, index_default_default;
  var init_index_default = __esm({
    "node_modules/underscore/modules/index-default.js"() {
      init_esbuild_process_shim();
      init_modules();
      init_modules();
      _2 = mixin(modules_exports);
      _2._ = _2;
      index_default_default = _2;
    }
  });

  // node_modules/underscore/modules/index-all.js
  var index_all_exports = {};
  __export(index_all_exports, {
    VERSION: () => VERSION,
    after: () => after,
    all: () => every,
    allKeys: () => allKeys,
    any: () => some,
    assign: () => extendOwn_default,
    before: () => before,
    bind: () => bind_default,
    bindAll: () => bindAll_default,
    chain: () => chain,
    chunk: () => chunk,
    clone: () => clone,
    collect: () => map,
    compact: () => compact,
    compose: () => compose,
    constant: () => constant,
    contains: () => contains,
    countBy: () => countBy_default,
    create: () => create,
    debounce: () => debounce,
    default: () => index_default_default,
    defaults: () => defaults_default,
    defer: () => defer_default,
    delay: () => delay_default,
    detect: () => find,
    difference: () => difference_default,
    drop: () => rest,
    each: () => each,
    escape: () => escape_default,
    every: () => every,
    extend: () => extend_default,
    extendOwn: () => extendOwn_default,
    filter: () => filter,
    find: () => find,
    findIndex: () => findIndex_default,
    findKey: () => findKey,
    findLastIndex: () => findLastIndex_default,
    findWhere: () => findWhere,
    first: () => first,
    flatten: () => flatten2,
    foldl: () => reduce_default,
    foldr: () => reduceRight_default,
    forEach: () => each,
    functions: () => functions,
    get: () => get,
    groupBy: () => groupBy_default,
    has: () => has2,
    head: () => first,
    identity: () => identity,
    include: () => contains,
    includes: () => contains,
    indexBy: () => indexBy_default,
    indexOf: () => indexOf_default,
    initial: () => initial,
    inject: () => reduce_default,
    intersection: () => intersection,
    invert: () => invert,
    invoke: () => invoke_default,
    isArguments: () => isArguments_default,
    isArray: () => isArray_default,
    isArrayBuffer: () => isArrayBuffer_default,
    isBoolean: () => isBoolean,
    isDataView: () => isDataView_default,
    isDate: () => isDate_default,
    isElement: () => isElement,
    isEmpty: () => isEmpty,
    isEqual: () => isEqual,
    isError: () => isError_default,
    isFinite: () => isFinite2,
    isFunction: () => isFunction_default,
    isMap: () => isMap_default,
    isMatch: () => isMatch,
    isNaN: () => isNaN2,
    isNull: () => isNull,
    isNumber: () => isNumber_default,
    isObject: () => isObject,
    isRegExp: () => isRegExp_default,
    isSet: () => isSet_default,
    isString: () => isString_default,
    isSymbol: () => isSymbol_default,
    isTypedArray: () => isTypedArray_default,
    isUndefined: () => isUndefined,
    isWeakMap: () => isWeakMap_default,
    isWeakSet: () => isWeakSet_default,
    iteratee: () => iteratee,
    keys: () => keys,
    last: () => last,
    lastIndexOf: () => lastIndexOf_default,
    map: () => map,
    mapObject: () => mapObject,
    matcher: () => matcher,
    matches: () => matcher,
    max: () => max,
    memoize: () => memoize,
    methods: () => functions,
    min: () => min,
    mixin: () => mixin,
    negate: () => negate,
    noop: () => noop,
    now: () => now_default,
    object: () => object,
    omit: () => omit_default,
    once: () => once_default,
    pairs: () => pairs,
    partial: () => partial_default,
    partition: () => partition_default,
    pick: () => pick_default,
    pluck: () => pluck,
    property: () => property,
    propertyOf: () => propertyOf,
    random: () => random,
    range: () => range,
    reduce: () => reduce_default,
    reduceRight: () => reduceRight_default,
    reject: () => reject,
    rest: () => rest,
    restArguments: () => restArguments,
    result: () => result,
    sample: () => sample,
    select: () => filter,
    shuffle: () => shuffle,
    size: () => size,
    some: () => some,
    sortBy: () => sortBy,
    sortedIndex: () => sortedIndex,
    tail: () => rest,
    take: () => first,
    tap: () => tap,
    template: () => template,
    templateSettings: () => templateSettings_default,
    throttle: () => throttle,
    times: () => times,
    toArray: () => toArray,
    toPath: () => toPath,
    transpose: () => unzip,
    unescape: () => unescape_default,
    union: () => union_default,
    uniq: () => uniq,
    unique: () => uniq,
    uniqueId: () => uniqueId,
    unzip: () => unzip,
    values: () => values,
    where: () => where,
    without: () => without_default,
    wrap: () => wrap,
    zip: () => zip_default
  });
  var init_index_all = __esm({
    "node_modules/underscore/modules/index-all.js"() {
      init_esbuild_process_shim();
      init_index_default();
      init_modules();
    }
  });

  // node_modules/underscore-plus/lib/underscore-plus.js
  var require_underscore_plus = __commonJS({
    "node_modules/underscore-plus/lib/underscore-plus.js"(exports, module) {
      init_esbuild_process_shim();
      (function() {
        var isEqual2, isPlainObject, macModifierKeyMap, nonMacModifierKeyMap, plus, shiftKeyMap, splitKeyPath, _6, __slice = [].slice;
        _6 = (init_index_all(), __toCommonJS(index_all_exports));
        macModifierKeyMap = {
          cmd: "\u2318",
          ctrl: "\u2303",
          alt: "\u2325",
          option: "\u2325",
          shift: "\u21E7",
          enter: "\u23CE",
          left: "\u2190",
          right: "\u2192",
          up: "\u2191",
          down: "\u2193"
        };
        nonMacModifierKeyMap = {
          cmd: "Cmd",
          ctrl: "Ctrl",
          alt: "Alt",
          option: "Alt",
          shift: "Shift",
          enter: "Enter",
          left: "Left",
          right: "Right",
          up: "Up",
          down: "Down"
        };
        shiftKeyMap = {
          "~": "`",
          "_": "-",
          "+": "=",
          "|": "\\",
          "{": "[",
          "}": "]",
          ":": ";",
          '"': "'",
          "<": ",",
          ">": ".",
          "?": "/"
        };
        splitKeyPath = function(keyPath) {
          var char, i, keyPathArray, startIndex, _i, _len;
          startIndex = 0;
          keyPathArray = [];
          if (keyPath == null) {
            return keyPathArray;
          }
          for (i = _i = 0, _len = keyPath.length; _i < _len; i = ++_i) {
            char = keyPath[i];
            if (char === "." && (i === 0 || keyPath[i - 1] !== "\\")) {
              keyPathArray.push(keyPath.substring(startIndex, i));
              startIndex = i + 1;
            }
          }
          keyPathArray.push(keyPath.substr(startIndex, keyPath.length));
          return keyPathArray;
        };
        isPlainObject = function(value) {
          return _6.isObject(value) && !_6.isArray(value);
        };
        plus = {
          adviseBefore: function(object2, methodName, advice) {
            var original;
            original = object2[methodName];
            return object2[methodName] = function() {
              var args;
              args = 1 <= arguments.length ? __slice.call(arguments, 0) : [];
              if (advice.apply(this, args) !== false) {
                return original.apply(this, args);
              }
            };
          },
          camelize: function(string) {
            if (string) {
              return string.replace(/[_-]+(\w)/g, function(m) {
                return m[1].toUpperCase();
              });
            } else {
              return "";
            }
          },
          capitalize: function(word) {
            if (!word) {
              return "";
            }
            if (word.toLowerCase() === "github") {
              return "GitHub";
            } else {
              return word[0].toUpperCase() + word.slice(1);
            }
          },
          compactObject: function(object2) {
            var key, newObject, value;
            newObject = {};
            for (key in object2) {
              value = object2[key];
              if (value != null) {
                newObject[key] = value;
              }
            }
            return newObject;
          },
          dasherize: function(string) {
            if (!string) {
              return "";
            }
            string = string[0].toLowerCase() + string.slice(1);
            return string.replace(/([A-Z])|(_)/g, function(m, letter) {
              if (letter) {
                return "-" + letter.toLowerCase();
              } else {
                return "-";
              }
            });
          },
          deepClone: function(object2) {
            if (_6.isArray(object2)) {
              return object2.map(function(value) {
                return plus.deepClone(value);
              });
            } else if (_6.isObject(object2) && !_6.isFunction(object2)) {
              return plus.mapObject(object2, /* @__PURE__ */ (function(_this) {
                return function(key, value) {
                  return [key, plus.deepClone(value)];
                };
              })(this));
            } else {
              return object2;
            }
          },
          deepExtend: function(target) {
            var i, key, object2, result2, _i, _len, _ref;
            result2 = target;
            i = 0;
            while (++i < arguments.length) {
              object2 = arguments[i];
              if (isPlainObject(result2) && isPlainObject(object2)) {
                _ref = Object.keys(object2);
                for (_i = 0, _len = _ref.length; _i < _len; _i++) {
                  key = _ref[_i];
                  result2[key] = plus.deepExtend(result2[key], object2[key]);
                }
              } else {
                result2 = plus.deepClone(object2);
              }
            }
            return result2;
          },
          deepContains: function(array, target) {
            var object2, _i, _len;
            if (array == null) {
              return false;
            }
            for (_i = 0, _len = array.length; _i < _len; _i++) {
              object2 = array[_i];
              if (_6.isEqual(object2, target)) {
                return true;
              }
            }
            return false;
          },
          endsWith: function(string, suffix) {
            if (suffix == null) {
              suffix = "";
            }
            if (string) {
              return string.indexOf(suffix, string.length - suffix.length) !== -1;
            } else {
              return false;
            }
          },
          escapeAttribute: function(string) {
            if (string) {
              return string.replace(/"/g, "&quot;").replace(/\n/g, "").replace(/\\/g, "-");
            } else {
              return "";
            }
          },
          escapeRegExp: function(string) {
            if (string) {
              return string.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
            } else {
              return "";
            }
          },
          humanizeEventName: function(eventName, eventDoc) {
            var event, namespace, namespaceDoc, _ref;
            _ref = eventName.split(":"), namespace = _ref[0], event = _ref[1];
            if (event == null) {
              return plus.undasherize(namespace);
            }
            namespaceDoc = plus.undasherize(namespace);
            if (eventDoc == null) {
              eventDoc = plus.undasherize(event);
            }
            return "" + namespaceDoc + ": " + eventDoc;
          },
          humanizeKey: function(key, platform) {
            var modifierKeyMap;
            if (platform == null) {
              platform = process.platform;
            }
            if (!key) {
              return key;
            }
            modifierKeyMap = platform === "darwin" ? macModifierKeyMap : nonMacModifierKeyMap;
            if (modifierKeyMap[key]) {
              return modifierKeyMap[key];
            } else if (key.length === 1 && shiftKeyMap[key] != null) {
              return [modifierKeyMap.shift, shiftKeyMap[key]];
            } else if (key.length === 1 && key === key.toUpperCase() && key.toUpperCase() !== key.toLowerCase()) {
              return [modifierKeyMap.shift, key.toUpperCase()];
            } else if (key.length === 1 || /f[0-9]{1,2}/.test(key)) {
              return key.toUpperCase();
            } else {
              if (platform === "darwin") {
                return key;
              } else {
                return plus.capitalize(key);
              }
            }
          },
          humanizeKeystroke: function(keystroke, platform) {
            var humanizedKeystrokes, index, key, keys2, keystrokes, splitKeystroke, _i, _j, _len, _len1;
            if (platform == null) {
              platform = process.platform;
            }
            if (!keystroke) {
              return keystroke;
            }
            keystrokes = keystroke.split(" ");
            humanizedKeystrokes = [];
            for (_i = 0, _len = keystrokes.length; _i < _len; _i++) {
              keystroke = keystrokes[_i];
              keys2 = [];
              splitKeystroke = keystroke.split("-");
              for (index = _j = 0, _len1 = splitKeystroke.length; _j < _len1; index = ++_j) {
                key = splitKeystroke[index];
                if (key === "" && splitKeystroke[index - 1] === "") {
                  key = "-";
                }
                if (key) {
                  keys2.push(plus.humanizeKey(key, platform));
                }
              }
              keys2 = _6.uniq(_6.flatten(keys2));
              if (platform === "darwin") {
                keys2 = keys2.join("");
              } else {
                keys2 = keys2.join("+");
              }
              humanizedKeystrokes.push(keys2);
            }
            return humanizedKeystrokes.join(" ");
          },
          isSubset: function(potentialSubset, potentialSuperset) {
            return _6.every(potentialSubset, function(element) {
              return _6.include(potentialSuperset, element);
            });
          },
          losslessInvert: function(hash) {
            var inverted, key, value;
            inverted = {};
            for (key in hash) {
              value = hash[key];
              if (inverted[value] == null) {
                inverted[value] = [];
              }
              inverted[value].push(key);
            }
            return inverted;
          },
          mapObject: function(object2, iterator) {
            var key, newObject, value, _i, _len, _ref, _ref1;
            newObject = {};
            _ref = Object.keys(object2);
            for (_i = 0, _len = _ref.length; _i < _len; _i++) {
              key = _ref[_i];
              _ref1 = iterator(key, object2[key]), key = _ref1[0], value = _ref1[1];
              newObject[key] = value;
            }
            return newObject;
          },
          multiplyString: function(string, n) {
            var finalString, i;
            finalString = "";
            i = 0;
            while (i < n) {
              finalString += string;
              i++;
            }
            return finalString;
          },
          pluralize: function(count, singular, plural) {
            if (count == null) {
              count = 0;
            }
            if (plural == null) {
              plural = singular + "s";
            }
            if (count === 1) {
              return "" + count + " " + singular;
            } else {
              return "" + count + " " + plural;
            }
          },
          remove: function(array, element) {
            var index;
            index = array.indexOf(element);
            if (index >= 0) {
              array.splice(index, 1);
            }
            return array;
          },
          setValueForKeyPath: function(object2, keyPath, value) {
            var key, keys2;
            keys2 = splitKeyPath(keyPath);
            while (keys2.length > 1) {
              key = keys2.shift();
              if (object2[key] == null) {
                object2[key] = {};
              }
              object2 = object2[key];
            }
            if (value != null) {
              return object2[keys2.shift()] = value;
            } else {
              return delete object2[keys2.shift()];
            }
          },
          hasKeyPath: function(object2, keyPath) {
            var key, keys2, _i, _len;
            keys2 = splitKeyPath(keyPath);
            for (_i = 0, _len = keys2.length; _i < _len; _i++) {
              key = keys2[_i];
              if (!object2.hasOwnProperty(key)) {
                return false;
              }
              object2 = object2[key];
            }
            return true;
          },
          spliceWithArray: function(originalArray, start, length, insertedArray, chunkSize) {
            var chunkStart, _i, _ref, _results;
            if (chunkSize == null) {
              chunkSize = 1e5;
            }
            if (insertedArray.length < chunkSize) {
              return originalArray.splice.apply(originalArray, [start, length].concat(__slice.call(insertedArray)));
            } else {
              originalArray.splice(start, length);
              _results = [];
              for (chunkStart = _i = 0, _ref = insertedArray.length; chunkSize > 0 ? _i <= _ref : _i >= _ref; chunkStart = _i += chunkSize) {
                _results.push(originalArray.splice.apply(originalArray, [start + chunkStart, 0].concat(__slice.call(insertedArray.slice(chunkStart, chunkStart + chunkSize)))));
              }
              return _results;
            }
          },
          sum: function(array) {
            var elt, sum, _i, _len;
            sum = 0;
            for (_i = 0, _len = array.length; _i < _len; _i++) {
              elt = array[_i];
              sum += elt;
            }
            return sum;
          },
          uncamelcase: function(string) {
            var result2;
            if (!string) {
              return "";
            }
            result2 = string.replace(/([A-Z])|_+/g, function(match, letter) {
              if (letter == null) {
                letter = "";
              }
              return " " + letter;
            });
            return plus.capitalize(result2.trim());
          },
          undasherize: function(string) {
            if (string) {
              return string.split("-").map(plus.capitalize).join(" ");
            } else {
              return "";
            }
          },
          underscore: function(string) {
            if (!string) {
              return "";
            }
            string = string[0].toLowerCase() + string.slice(1);
            return string.replace(/([A-Z])|-+/g, function(match, letter) {
              if (letter == null) {
                letter = "";
              }
              return "_" + letter.toLowerCase();
            });
          },
          valueForKeyPath: function(object2, keyPath) {
            var key, keys2, _i, _len;
            keys2 = splitKeyPath(keyPath);
            for (_i = 0, _len = keys2.length; _i < _len; _i++) {
              key = keys2[_i];
              object2 = object2[key];
              if (object2 == null) {
                return;
              }
            }
            return object2;
          },
          isEqual: function(a, b, aStack, bStack) {
            if (_6.isArray(aStack) && _6.isArray(bStack)) {
              return isEqual2(a, b, aStack, bStack);
            } else {
              return isEqual2(a, b);
            }
          },
          isEqualForProperties: function() {
            var a, b, properties, property2, _i, _len;
            a = arguments[0], b = arguments[1], properties = 3 <= arguments.length ? __slice.call(arguments, 2) : [];
            for (_i = 0, _len = properties.length; _i < _len; _i++) {
              property2 = properties[_i];
              if (!_6.isEqual(a[property2], b[property2])) {
                return false;
              }
            }
            return true;
          }
        };
        isEqual2 = function(a, b, aStack, bStack) {
          var aCtor, aCtorValid, aElement, aKeyCount, aValue, bCtor, bCtorValid, bKeyCount, bValue, equal, i, key, stackIndex, _i, _len;
          if (aStack == null) {
            aStack = [];
          }
          if (bStack == null) {
            bStack = [];
          }
          if (a === b) {
            return _6.isEqual(a, b);
          }
          if (_6.isFunction(a) || _6.isFunction(b)) {
            return _6.isEqual(a, b);
          }
          stackIndex = aStack.length;
          while (stackIndex--) {
            if (aStack[stackIndex] === a) {
              return bStack[stackIndex] === b;
            }
          }
          aStack.push(a);
          bStack.push(b);
          equal = false;
          if (_6.isFunction(a != null ? a.isEqual : void 0)) {
            equal = a.isEqual(b, aStack, bStack);
          } else if (_6.isFunction(b != null ? b.isEqual : void 0)) {
            equal = b.isEqual(a, bStack, aStack);
          } else if (_6.isArray(a) && _6.isArray(b) && a.length === b.length) {
            equal = true;
            for (i = _i = 0, _len = a.length; _i < _len; i = ++_i) {
              aElement = a[i];
              if (!isEqual2(aElement, b[i], aStack, bStack)) {
                equal = false;
                break;
              }
            }
          } else if (_6.isRegExp(a) && _6.isRegExp(b)) {
            equal = _6.isEqual(a, b);
          } else if (_6.isElement(a) && _6.isElement(b)) {
            equal = a === b;
          } else if (_6.isObject(a) && _6.isObject(b)) {
            aCtor = a.constructor;
            bCtor = b.constructor;
            aCtorValid = _6.isFunction(aCtor) && aCtor instanceof aCtor;
            bCtorValid = _6.isFunction(bCtor) && bCtor instanceof bCtor;
            if (aCtor !== bCtor && !(aCtorValid && bCtorValid)) {
              equal = false;
            } else {
              aKeyCount = 0;
              equal = true;
              for (key in a) {
                aValue = a[key];
                if (!_6.has(a, key)) {
                  continue;
                }
                aKeyCount++;
                if (!(_6.has(b, key) && isEqual2(aValue, b[key], aStack, bStack))) {
                  equal = false;
                  break;
                }
              }
              if (equal) {
                bKeyCount = 0;
                for (key in b) {
                  bValue = b[key];
                  if (_6.has(b, key)) {
                    bKeyCount++;
                  }
                }
                equal = aKeyCount === bKeyCount;
              }
            }
          } else {
            equal = _6.isEqual(a, b);
          }
          aStack.pop();
          bStack.pop();
          return equal;
        };
        module.exports = _6.extend({}, _6, plus);
      }).call(exports);
    }
  });

  // src/attributed-string-to-bml.ts
  function toInlineBMLString(attributedString) {
    const p = createElement("p");
    toInlineBMLInContainer(attributedString, p);
    return getInnerHTML(
      p,
      {
        decodeEntities: true,
        lowerCaseTags: true,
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
  var import_domelementtype3, import_underscore_plus, calculateInitialNodeRanges, seekTagRangeEnd, compareNodeRanges, buildFragmentFromNodeRanges;
  var init_attributed_string_to_bml = __esm({
    "src/attributed-string-to-bml.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_attributed_string();
      init_attributed_string_bml_tags();
      import_domelementtype3 = __toESM(require_domelementtype());
      import_underscore_plus = __toESM(require_underscore_plus());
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
                  } else if (import_underscore_plus.default.isObject(attributeValue)) {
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
          const equalAttributes = runTagAttributes === seekTagAttributes || import_underscore_plus.default.isEqual(runTagAttributes, seekTagAttributes);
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
            if (aNodeType === import_domelementtype3.default.Text) {
              return 1;
            } else if (bNodeType === import_domelementtype3.default.Text) {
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
          const range2 = nodeRanges[i++];
          let parentRange = nodeRangeStack.pop();
          while (nodeRangeStack.length && parentRange.end <= range2.start) {
            parentRange = nodeRangeStack.pop();
          }
          if (range2.end > parentRange.end) {
            const splitStart = range2;
            const splitEnd = {
              end: splitStart.end,
              start: parentRange.end,
              node: cloneNode(splitStart.node)
            };
            splitStart.end = parentRange.end;
            let j = nodeRanges.indexOf(parentRange);
            while (compareNodeRanges(nodeRanges[j], splitEnd) < 0) {
              j++;
            }
            nodeRanges.splice(j, 0, splitEnd);
          }
          appendChild(parentRange.node, range2.node);
          nodeRangeStack.push(parentRange);
          nodeRangeStack.push(range2);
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
            const clone2 = new _AttributedString(this.string.substr(location, length));
            if (this.runBuffer) {
              const slice2 = this.runBuffer.sliceSpansToRange(location, length);
              const insertRuns = [];
              this.runBuffer.iterateRuns(slice2.spanIndex, slice2.count, (run) => {
                insertRuns.push(run.clone());
              });
              clone2._getRunIndex().replaceSpansFromLocation(0, insertRuns);
            }
            return clone2;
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
      function peg$subclass(child, parent) {
        function C() {
          this.constructor = child;
        }
        C.prototype = parent.prototype;
        child.prototype = new C();
      }
      function peg$SyntaxError(message, expected, found, location) {
        var self2 = Error.call(this, message);
        if (Object.setPrototypeOf) {
          Object.setPrototypeOf(self2, peg$SyntaxError.prototype);
        }
        self2.expected = expected;
        self2.found = found;
        self2.location = location;
        self2.name = "SyntaxError";
        return self2;
      }
      peg$subclass(peg$SyntaxError, Error);
      function peg$padEnd(str, targetLength, padString) {
        padString = padString || " ";
        if (str.length > targetLength) {
          return str;
        }
        targetLength -= str.length;
        padString += padString.repeat(targetLength);
        return str + padString.slice(0, targetLength);
      }
      peg$SyntaxError.prototype.format = function(sources) {
        var str = "Error: " + this.message;
        if (this.location) {
          var src = null;
          var k;
          for (k = 0; k < sources.length; k++) {
            if (sources[k].source === this.location.source) {
              src = sources[k].text.split(/\r\n|\n|\r/g);
              break;
            }
          }
          var s = this.location.start;
          var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
          var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
          if (src) {
            var e = this.location.end;
            var filler = peg$padEnd("", offset_s.line.toString().length, " ");
            var line = src[s.line - 1];
            var last2 = s.line === e.line ? e.column : line.length + 1;
            var hatLen = last2 - s.column || 1;
            str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
          } else {
            str += "\n at " + loc;
          }
        }
        return str;
      };
      peg$SyntaxError.buildMessage = function(expected, found) {
        var DESCRIBE_EXPECTATION_FNS = {
          literal: function(expectation) {
            return '"' + literalEscape(expectation.text) + '"';
          },
          class: function(expectation) {
            var escapedParts = expectation.parts.map(function(part) {
              return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
            });
            return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
          },
          any: function() {
            return "any character";
          },
          end: function() {
            return "end of input";
          },
          other: function(expectation) {
            return expectation.description;
          }
        };
        function hex(ch) {
          return ch.charCodeAt(0).toString(16).toUpperCase();
        }
        function literalEscape(s) {
          return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
            return "\\x0" + hex(ch);
          }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
            return "\\x" + hex(ch);
          });
        }
        function classEscape(s) {
          return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
            return "\\x0" + hex(ch);
          }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
            return "\\x" + hex(ch);
          });
        }
        function describeExpectation(expectation) {
          return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
        }
        function describeExpected(expected2) {
          var descriptions = expected2.map(describeExpectation);
          var i, j;
          descriptions.sort();
          if (descriptions.length > 0) {
            for (i = 1, j = 1; i < descriptions.length; i++) {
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
      };
      function peg$parse(input, options) {
        options = options !== void 0 ? options : {};
        var peg$FAILED = {};
        var peg$source = options.grammarSource;
        var peg$startRuleFunctions = { DateTimeExpression: peg$parseDateTimeExpression, Time: peg$parseTime, Duration: peg$parseDuration };
        var peg$startRuleFunction = peg$parseDateTimeExpression;
        var peg$c0 = ":";
        var peg$c1 = "-";
        var peg$c2 = "now";
        var peg$c3 = "yesterday";
        var peg$c4 = "today";
        var peg$c5 = "tomorrow";
        var peg$c6 = "this";
        var peg$c7 = "next";
        var peg$c8 = "last";
        var peg$c9 = "january";
        var peg$c10 = "jan";
        var peg$c11 = "february";
        var peg$c12 = "feb";
        var peg$c13 = "march";
        var peg$c14 = "mar";
        var peg$c15 = "april";
        var peg$c16 = "apr";
        var peg$c17 = "may";
        var peg$c18 = "june";
        var peg$c19 = "jun";
        var peg$c20 = "july";
        var peg$c21 = "jul";
        var peg$c22 = "august";
        var peg$c23 = "aug";
        var peg$c24 = "september";
        var peg$c25 = "sep";
        var peg$c26 = "october";
        var peg$c27 = "oct";
        var peg$c28 = "november";
        var peg$c29 = "nov";
        var peg$c30 = "december";
        var peg$c31 = "dec";
        var peg$c32 = "monday";
        var peg$c33 = "mont";
        var peg$c34 = "mon";
        var peg$c35 = "tuesday";
        var peg$c36 = "tue";
        var peg$c37 = "wednesday";
        var peg$c38 = "wed";
        var peg$c39 = "thursday";
        var peg$c40 = "thu";
        var peg$c41 = "friday";
        var peg$c42 = "fri";
        var peg$c43 = "saturday";
        var peg$c44 = "sat";
        var peg$c45 = "sunday";
        var peg$c46 = "sun";
        var peg$c47 = "at";
        var peg$c48 = "pm";
        var peg$c49 = "am";
        var peg$c50 = "milliseconds";
        var peg$c51 = "millisecond";
        var peg$c52 = "ms";
        var peg$c53 = "seconds";
        var peg$c54 = "second";
        var peg$c55 = "sec";
        var peg$c56 = "sa";
        var peg$c57 = "su";
        var peg$c58 = "s";
        var peg$c59 = "minutes";
        var peg$c60 = "minute";
        var peg$c61 = "mins";
        var peg$c62 = "min";
        var peg$c63 = "mo";
        var peg$c64 = "ma";
        var peg$c65 = "m";
        var peg$c66 = "hours";
        var peg$c67 = "hour";
        var peg$c68 = "h";
        var peg$c69 = "days";
        var peg$c70 = "day";
        var peg$c71 = "de";
        var peg$c72 = "d";
        var peg$c73 = "weeks";
        var peg$c74 = "week";
        var peg$c75 = "we";
        var peg$c76 = "w";
        var peg$c77 = "months";
        var peg$c78 = "month";
        var peg$c79 = "oc";
        var peg$c80 = "o";
        var peg$c81 = "quarters";
        var peg$c82 = "quarter";
        var peg$c83 = "q";
        var peg$c84 = "years";
        var peg$c85 = "year";
        var peg$c86 = "y";
        var peg$r0 = /^[0-9]/;
        var peg$r1 = /^[+\-]/;
        var peg$r2 = /^[ \t\n\r]/;
        var peg$e0 = peg$literalExpectation(":", false);
        var peg$e1 = peg$literalExpectation("-", false);
        var peg$e2 = peg$classExpectation([["0", "9"]], false, false);
        var peg$e3 = peg$literalExpectation("now", true);
        var peg$e4 = peg$literalExpectation("yesterday", true);
        var peg$e5 = peg$literalExpectation("today", true);
        var peg$e6 = peg$literalExpectation("tomorrow", true);
        var peg$e7 = peg$literalExpectation("this", true);
        var peg$e8 = peg$literalExpectation("next", true);
        var peg$e9 = peg$literalExpectation("last", true);
        var peg$e10 = peg$literalExpectation("january", true);
        var peg$e11 = peg$literalExpectation("jan", true);
        var peg$e12 = peg$literalExpectation("february", true);
        var peg$e13 = peg$literalExpectation("feb", true);
        var peg$e14 = peg$literalExpectation("march", true);
        var peg$e15 = peg$literalExpectation("mar", true);
        var peg$e16 = peg$literalExpectation("april", true);
        var peg$e17 = peg$literalExpectation("apr", true);
        var peg$e18 = peg$literalExpectation("may", true);
        var peg$e19 = peg$literalExpectation("june", true);
        var peg$e20 = peg$literalExpectation("jun", true);
        var peg$e21 = peg$literalExpectation("july", true);
        var peg$e22 = peg$literalExpectation("jul", true);
        var peg$e23 = peg$literalExpectation("august", true);
        var peg$e24 = peg$literalExpectation("aug", true);
        var peg$e25 = peg$literalExpectation("september", true);
        var peg$e26 = peg$literalExpectation("sep", true);
        var peg$e27 = peg$literalExpectation("october", true);
        var peg$e28 = peg$literalExpectation("oct", true);
        var peg$e29 = peg$literalExpectation("november", true);
        var peg$e30 = peg$literalExpectation("nov", true);
        var peg$e31 = peg$literalExpectation("december", true);
        var peg$e32 = peg$literalExpectation("dec", true);
        var peg$e33 = peg$literalExpectation("monday", true);
        var peg$e34 = peg$literalExpectation("mont", true);
        var peg$e35 = peg$literalExpectation("mon", true);
        var peg$e36 = peg$literalExpectation("tuesday", true);
        var peg$e37 = peg$literalExpectation("tue", true);
        var peg$e38 = peg$literalExpectation("wednesday", true);
        var peg$e39 = peg$literalExpectation("wed", true);
        var peg$e40 = peg$literalExpectation("thursday", true);
        var peg$e41 = peg$literalExpectation("thu", true);
        var peg$e42 = peg$literalExpectation("friday", true);
        var peg$e43 = peg$literalExpectation("fri", true);
        var peg$e44 = peg$literalExpectation("saturday", true);
        var peg$e45 = peg$literalExpectation("sat", true);
        var peg$e46 = peg$literalExpectation("sunday", true);
        var peg$e47 = peg$literalExpectation("sun", true);
        var peg$e48 = peg$literalExpectation("at", true);
        var peg$e49 = peg$literalExpectation("pm", true);
        var peg$e50 = peg$literalExpectation("am", true);
        var peg$e51 = peg$classExpectation(["+", "-"], false, false);
        var peg$e52 = peg$literalExpectation("milliseconds", true);
        var peg$e53 = peg$literalExpectation("millisecond", true);
        var peg$e54 = peg$literalExpectation("ms", true);
        var peg$e55 = peg$literalExpectation("seconds", true);
        var peg$e56 = peg$literalExpectation("second", true);
        var peg$e57 = peg$literalExpectation("sec", true);
        var peg$e58 = peg$literalExpectation("sa", true);
        var peg$e59 = peg$literalExpectation("su", true);
        var peg$e60 = peg$literalExpectation("s", true);
        var peg$e61 = peg$literalExpectation("minutes", true);
        var peg$e62 = peg$literalExpectation("minute", true);
        var peg$e63 = peg$literalExpectation("mins", true);
        var peg$e64 = peg$literalExpectation("min", true);
        var peg$e65 = peg$literalExpectation("mo", true);
        var peg$e66 = peg$literalExpectation("ma", true);
        var peg$e67 = peg$literalExpectation("m", true);
        var peg$e68 = peg$literalExpectation("hours", true);
        var peg$e69 = peg$literalExpectation("hour", true);
        var peg$e70 = peg$literalExpectation("h", true);
        var peg$e71 = peg$literalExpectation("days", true);
        var peg$e72 = peg$literalExpectation("day", true);
        var peg$e73 = peg$literalExpectation("de", true);
        var peg$e74 = peg$literalExpectation("d", true);
        var peg$e75 = peg$literalExpectation("weeks", true);
        var peg$e76 = peg$literalExpectation("week", true);
        var peg$e77 = peg$literalExpectation("we", true);
        var peg$e78 = peg$literalExpectation("w", true);
        var peg$e79 = peg$literalExpectation("months", true);
        var peg$e80 = peg$literalExpectation("month", true);
        var peg$e81 = peg$literalExpectation("oc", true);
        var peg$e82 = peg$literalExpectation("o", true);
        var peg$e83 = peg$literalExpectation("quarters", true);
        var peg$e84 = peg$literalExpectation("quarter", true);
        var peg$e85 = peg$literalExpectation("q", true);
        var peg$e86 = peg$literalExpectation("years", true);
        var peg$e87 = peg$literalExpectation("year", true);
        var peg$e88 = peg$literalExpectation("y", true);
        var peg$e89 = peg$otherExpectation("integer");
        var peg$e90 = peg$otherExpectation("whitespace");
        var peg$e91 = peg$classExpectation([" ", "	", "\n", "\r"], false, false);
        var peg$f0 = function(dateTime, time, durations) {
          if (!dateTime) {
            dateTime = currentMoment();
          }
          var result2 = options.moment(dateTime);
          if (time) {
            result2 = result2.startOf("day");
            result2.add(time);
          }
          durations.forEach(function(each2) {
            result2.add(each2[0]);
          });
          return result2;
        };
        var peg$f1 = function(year, month, day) {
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
        };
        var peg$f2 = function(year) {
          return parseInt(year.join(""), 10);
        };
        var peg$f3 = function(month) {
          return parseInt(month.join(""), 10) - 1;
        };
        var peg$f4 = function(day) {
          return parseInt(day.join(""), 10);
        };
        var peg$f5 = function() {
          return currentMoment();
        };
        var peg$f6 = function() {
          return currentMoment().startOf("day").subtract(1, "day");
        };
        var peg$f7 = function() {
          return currentMoment().startOf("day");
        };
        var peg$f8 = function() {
          return currentMoment().startOf("day").add(1, "day");
        };
        var peg$f9 = function(specifier, month, day) {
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
        };
        var peg$f10 = function(specifier) {
          return specifier.toLowerCase();
        };
        var peg$f11 = function(specifier, day) {
          if (!specifier || specifier == "this") {
            return currentMoment().startOf("day").isoWeekday(day);
          } else if (specifier == "next") {
            return currentMoment().startOf("day").isoWeekday(day).add(1, "week");
          } else if (specifier == "last") {
            return currentMoment().startOf("day").isoWeekday(day).subtract(1, "week");
          }
        };
        var peg$f12 = function(specifier, durationUnit) {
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
        };
        var peg$f13 = function() {
          return "mon";
        };
        var peg$f14 = function(hours, period) {
          if (period == "pm") {
            hours += 12;
          }
          return options.moment.duration({ hours });
        };
        var peg$f15 = function(hours, minutes, seconds, milliseconds, period) {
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
        };
        var peg$f16 = function(period) {
          return period.toLowerCase();
        };
        var peg$f17 = function(adjust, quantity, durationUnit) {
          if (adjust == "-") {
            quantity *= -1;
          }
          return options.moment.duration(quantity, durationUnit);
        };
        var peg$f18 = function() {
          return "milliseconds";
        };
        var peg$f19 = function() {
          return "seconds";
        };
        var peg$f20 = function() {
          return "minutes";
        };
        var peg$f21 = function() {
          return "hours";
        };
        var peg$f22 = function() {
          return "days";
        };
        var peg$f23 = function() {
          return "weeks";
        };
        var peg$f24 = function() {
          return "months";
        };
        var peg$f25 = function() {
          return "quarters";
        };
        var peg$f26 = function() {
          return "years";
        };
        var peg$f27 = function() {
          return parseInt(text(), 10);
        };
        var peg$f28 = function(whitespace) {
          return whitespace.join("");
        };
        var peg$currPos = options.peg$currPos | 0;
        var peg$savedPos = peg$currPos;
        var peg$posDetailsCache = [{ line: 1, column: 1 }];
        var peg$maxFailPos = peg$currPos;
        var peg$maxFailExpected = options.peg$maxFailExpected || [];
        var peg$silentFails = options.peg$silentFails | 0;
        var peg$resultsCache = {};
        var peg$result;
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
        function range2() {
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
        function peg$literalExpectation(text2, ignoreCase) {
          return { type: "literal", text: text2, ignoreCase };
        }
        function peg$classExpectation(parts, inverted, ignoreCase) {
          return { type: "class", parts, inverted, ignoreCase };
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
          var details = peg$posDetailsCache[pos];
          var p;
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
          var startPosDetails = peg$computePosDetails(startPos);
          var endPosDetails = peg$computePosDetails(endPos);
          var res = {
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
          var s0, s1, s2, s3, s4, s5, s6, s7, s8;
          var key = peg$currPos * 20 + 0;
          var cached = peg$resultsCache[key];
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
          while (s6 !== peg$FAILED) {
            s5.push(s6);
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
          }
          peg$savedPos = s0;
          s0 = peg$f0(s1, s3, s5);
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseDate() {
          var s0;
          var key = peg$currPos * 20 + 1;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$parseAbsoluteDate();
          if (s0 === peg$FAILED) {
            s0 = peg$parseRelativeDate();
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseAbsoluteDate() {
          var s0, s1, s2, s3, s4, s5, s6, s7, s8, s9;
          var key = peg$currPos * 20 + 2;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseYear() {
          var s0, s1, s2;
          var key = peg$currPos * 20 + 3;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s2 !== peg$FAILED) {
            while (s2 !== peg$FAILED) {
              s1.push(s2);
              s2 = input.charAt(peg$currPos);
              if (peg$r0.test(s2)) {
                peg$currPos++;
              } else {
                s2 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e2);
                }
              }
            }
          } else {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f2(s1);
          }
          s0 = s1;
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseMonthNumber() {
          var s0, s1, s2;
          var key = peg$currPos * 20 + 4;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s2 !== peg$FAILED) {
            while (s2 !== peg$FAILED) {
              s1.push(s2);
              s2 = input.charAt(peg$currPos);
              if (peg$r0.test(s2)) {
                peg$currPos++;
              } else {
                s2 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e2);
                }
              }
            }
          } else {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f3(s1);
          }
          s0 = s1;
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseDayNumberOfMonth() {
          var s0, s1, s2;
          var key = peg$currPos * 20 + 5;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s2 !== peg$FAILED) {
            while (s2 !== peg$FAILED) {
              s1.push(s2);
              s2 = input.charAt(peg$currPos);
              if (peg$r0.test(s2)) {
                peg$currPos++;
              } else {
                s2 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e2);
                }
              }
            }
          } else {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f4(s1);
          }
          s0 = s1;
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseRelativeDate() {
          var s0, s1;
          var key = peg$currPos * 20 + 6;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseRelativeMonth() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 20 + 7;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseRelativeSpecifier() {
          var s0, s1;
          var key = peg$currPos * 20 + 8;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseMonthName() {
          var s0;
          var key = peg$currPos * 20 + 9;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseRelativeDayOfWeek() {
          var s0, s1, s2, s3;
          var key = peg$currPos * 20 + 10;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseRelativeDuration() {
          var s0, s1, s2, s3;
          var key = peg$currPos * 20 + 11;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseDayOfWeek() {
          var s0, s1, s2;
          var key = peg$currPos * 20 + 12;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseTime() {
          var s0, s1, s2, s3, s4, s5, s6;
          var key = peg$currPos * 20 + 13;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsePeriod() {
          var s0, s1;
          var key = peg$currPos * 20 + 14;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseDuration() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 20 + 15;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = input.charAt(peg$currPos);
          if (peg$r1.test(s1)) {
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseDurationUnit() {
          var s0, s1, s2, s3, s4;
          var key = peg$currPos * 20 + 16;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseInteger() {
          var s0, s1, s2;
          var key = peg$currPos * 20 + 17;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = [];
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s2 !== peg$FAILED) {
            while (s2 !== peg$FAILED) {
              s1.push(s2);
              s2 = input.charAt(peg$currPos);
              if (peg$r0.test(s2)) {
                peg$currPos++;
              } else {
                s2 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e2);
                }
              }
            }
          } else {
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parse_() {
          var s0, s1, s2;
          var key = peg$currPos * 20 + 18;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = [];
          s2 = peg$parsewhitespace();
          while (s2 !== peg$FAILED) {
            s1.push(s2);
            s2 = peg$parsewhitespace();
          }
          peg$savedPos = s0;
          s1 = peg$f28(s1);
          s0 = s1;
          peg$silentFails--;
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e90);
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsewhitespace() {
          var s0;
          var key = peg$currPos * 20 + 19;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$r2.test(s0)) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e91);
            }
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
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
        if (options.peg$library) {
          return (
            /** @type {any} */
            {
              peg$result,
              peg$currPos,
              peg$FAILED,
              peg$maxFailExpected,
              peg$maxFailPos
            }
          );
        }
        if (peg$result !== peg$FAILED && peg$currPos === input.length) {
          return peg$result;
        } else {
          if (peg$result !== peg$FAILED && peg$currPos < input.length) {
            peg$fail(peg$endExpectation());
          }
          throw peg$buildStructuredError(
            peg$maxFailExpected,
            peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
            peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
          );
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
      (function(global2, factory) {
        typeof exports === "object" && typeof module !== "undefined" ? module.exports = factory() : typeof define === "function" && define.amd ? define(factory) : global2.moment = factory();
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
        function isUndefined2(input) {
          return input === void 0;
        }
        function isNumber(input) {
          return typeof input === "number" || Object.prototype.toString.call(input) === "[object Number]";
        }
        function isDate(input) {
          return input instanceof Date || Object.prototype.toString.call(input) === "[object Date]";
        }
        function map2(arr, fn) {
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
        var some2;
        if (Array.prototype.some) {
          some2 = Array.prototype.some;
        } else {
          some2 = function(fun) {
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
            var flags = getParsingFlags(m), parsedParts = some2.call(flags.parsedDateParts, function(i) {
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
          if (!isUndefined2(from2._isAMomentObject)) {
            to2._isAMomentObject = from2._isAMomentObject;
          }
          if (!isUndefined2(from2._i)) {
            to2._i = from2._i;
          }
          if (!isUndefined2(from2._f)) {
            to2._f = from2._f;
          }
          if (!isUndefined2(from2._l)) {
            to2._l = from2._l;
          }
          if (!isUndefined2(from2._strict)) {
            to2._strict = from2._strict;
          }
          if (!isUndefined2(from2._tzm)) {
            to2._tzm = from2._tzm;
          }
          if (!isUndefined2(from2._isUTC)) {
            to2._isUTC = from2._isUTC;
          }
          if (!isUndefined2(from2._offset)) {
            to2._offset = from2._offset;
          }
          if (!isUndefined2(from2._pf)) {
            to2._pf = getParsingFlags(from2);
          }
          if (!isUndefined2(from2._locale)) {
            to2._locale = from2._locale;
          }
          if (momentPropertiesLen > 0) {
            for (i = 0; i < momentPropertiesLen; i++) {
              prop = momentProperties[i];
              val = from2[prop];
              if (!isUndefined2(val)) {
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
        function isFunction2(input) {
          return typeof Function !== "undefined" && input instanceof Function || Object.prototype.toString.call(input) === "[object Function]";
        }
        function set(config) {
          var prop, i;
          for (i in config) {
            if (hasOwnProp(config, i)) {
              prop = config[i];
              if (isFunction2(prop)) {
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
        var keys2;
        if (Object.keys) {
          keys2 = Object.keys;
        } else {
          keys2 = function(obj) {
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
          return isFunction2(output) ? output.call(mom, now2) : output;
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
              output += isFunction2(array[i2]) ? array[i2].call(mom, format2) : array[i2];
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
          return isFunction2(output) ? output(number, withoutSuffix, string, isFuture) : output.replace(/%d/i, number);
        }
        function pastFuture(diff2, output) {
          var format2 = this._relativeTime[diff2 > 0 ? "future" : "past"];
          return isFunction2(format2) ? format2(output) : format2.replace(/%s/i, output);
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
              return get2(this, unit);
            }
          };
        }
        function get2(mom, unit) {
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
          if (isFunction2(this[units])) {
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
            if (isFunction2(this[units])) {
              return this[units](value);
            }
          }
          return this;
        }
        var match1 = /\d/, match2 = /\d\d/, match3 = /\d{3}/, match4 = /\d{4}/, match6 = /[+-]?\d{6}/, match1to2 = /\d\d?/, match3to4 = /\d\d\d\d?/, match5to6 = /\d\d\d\d\d\d?/, match1to3 = /\d{1,3}/, match1to4 = /\d{1,4}/, match1to6 = /[+-]?\d{1,6}/, matchUnsigned = /\d+/, matchSigned = /[+-]?\d+/, matchOffset = /Z|[+-]\d\d:?\d\d/gi, matchShortOffset = /Z|[+-]\d\d(?::?\d\d)?/gi, matchTimestamp = /[+-]?\d+(\.\d{1,3})?/, matchWord = /[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFF07\uFF10-\uFFEF]{1,256}|[\u0600-\u06FF\/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i, regexes;
        regexes = {};
        function addRegexToken(token2, regex, strictRegex) {
          regexes[token2] = isFunction2(regex) ? regex : function(isStrict, localeData2) {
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
          if (isNumber(callback)) {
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
              if (!isNumber(value)) {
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
            return get2(this, "Month");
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
        function getSetGlobalLocale(key, values2) {
          var data;
          if (key) {
            if (isUndefined2(values2)) {
              data = getLocale(key);
            } else {
              data = defineLocale(key, values2);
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
          return keys2(locales);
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
          var result2 = [
            untruncateYear(yearStr),
            defaultLocaleMonthsShort.indexOf(monthStr),
            parseInt(dayStr, 10),
            parseInt(hourStr, 10),
            parseInt(minuteStr, 10)
          ];
          if (secondStr) {
            result2.push(parseInt(secondStr, 10));
          }
          return result2;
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
          config._a = map2(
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
          if (isUndefined2(input)) {
            config._d = new Date(hooks.now());
          } else if (isDate(input)) {
            config._d = new Date(input.valueOf());
          } else if (typeof input === "string") {
            configFromString(config);
          } else if (isArray(input)) {
            config._a = map2(input.slice(0), function(obj) {
              return parseInt(obj, 10);
            });
            configFromArray(config);
          } else if (isObject2(input)) {
            configFromObject(config);
          } else if (isNumber(input)) {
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
        function min2() {
          var args = [].slice.call(arguments, 0);
          return pickBy("isBefore", args);
        }
        function max2() {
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
        function offsetFromString(matcher2, string) {
          var matches = (string || "").match(matcher2), chunk2, parts, minutes2;
          if (matches === null) {
            return null;
          }
          chunk2 = matches[matches.length - 1] || [];
          parts = (chunk2 + "").match(chunkOffset) || ["-", 0, 0];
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
          if (!isUndefined2(this._isDSTShifted)) {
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
          } else if (isNumber(input) || !isNaN(+input)) {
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
            setMonth(mom, get2(mom, "Month") + months2 * isAdding);
          }
          if (days2) {
            set$1(mom, "Date", get2(mom, "Date") + days2 * isAdding);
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
          return isMoment(input) || isDate(input) || isString(input) || isNumber(input) || isNumberOrStringArray(input) || isMomentInputObject(input) || input === null || input === void 0;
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
          ], i, property2, propertyLen = properties.length;
          for (i = 0; i < propertyLen; i += 1) {
            property2 = properties[i];
            propertyTest = propertyTest || hasOwnProp(input, property2);
          }
          return objectTest && propertyTest;
        }
        function isNumberOrStringArray(input) {
          var arrayTest = isArray(input), dataTypeTest = false;
          if (arrayTest) {
            dataTypeTest = input.filter(function(item) {
              return !isNumber(item) && isString(input);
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
          ], i, property2;
          for (i = 0; i < properties.length; i += 1) {
            property2 = properties[i];
            propertyTest = propertyTest || hasOwnProp(input, property2);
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
          var now2 = time || createLocal(), sod = cloneWithOffset(now2, this).startOf("day"), format2 = hooks.calendarFormat(this, sod) || "sameElse", output = formats && (isFunction2(formats[format2]) ? formats[format2].call(this, now2) : formats[format2]);
          return this.format(
            output || this.localeData().calendar(format2, this, createLocal(now2))
          );
        }
        function clone2() {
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
        function toString2() {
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
          if (isFunction2(Date.prototype.toISOString)) {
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
        function toArray2() {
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
        proto.clone = clone2;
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
        proto.toArray = toArray2;
        proto.toObject = toObject;
        proto.toDate = toDate;
        proto.toISOString = toISOString;
        proto.inspect = inspect;
        if (typeof Symbol !== "undefined" && Symbol.for != null) {
          proto[Symbol.for("nodejs.util.inspect.custom")] = function() {
            return "Moment<" + this.format() + ">";
          };
        }
        proto.toJSON = toJSON;
        proto.toString = toString2;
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
          if (isNumber(format2)) {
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
            if (isNumber(format2)) {
              index = format2;
              format2 = void 0;
            }
            format2 = format2 || "";
          } else {
            format2 = localeSorted;
            index = format2;
            localeSorted = false;
            if (isNumber(format2)) {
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
        hooks.min = min2;
        hooks.max = max2;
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
            for (const each2 of this.addedItems) {
              this.flattendedAddedItems.push(each2);
              if (each2.hasChildren) {
                for (const eachDescendant of each2.descendants) {
                  this.flattendedAddedItems.push(eachDescendant);
                }
              }
            }
          }
          return this.flattendedAddedItems;
        }
        getFlattendedAddedItemIDs() {
          return this.getFlattendedAddedItems().map((each2) => each2.id);
        }
        getFlattendedRemovedItems() {
          if (!this.flattenedRemovedItems) {
            this.flattenedRemovedItems = [];
            for (const each2 of this.removedItems) {
              this.flattenedRemovedItems.push(each2);
              if (each2.hasChildren) {
                for (const eachDescendant of each2.descendants) {
                  this.flattenedRemovedItems.push(eachDescendant);
                }
              }
            }
          }
          return this.flattenedRemovedItems;
        }
        getFlattendedRemovedItemIDs() {
          return this.getFlattendedRemovedItems().map((each2) => each2.id);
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
            let each2 = this.firstChild;
            while (each2) {
              childBranchContentIDs.push(each2.branchContentID);
              each2 = each2.nextSibling;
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
            let each2 = this.firstChild;
            while (each2) {
              each2.isInOutline = isInOutline;
              each2 = each2.nextSibling;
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
            let each2 = this;
            while (each2.parent) {
              each2 = each2.parent;
            }
            return each2;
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
          let each2 = this.previousItem;
          while (each2) {
            row++;
            each2 = each2.previousItem;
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
          let each2 = this.parent;
          while (each2) {
            ancestors.unshift(each2);
            each2 = each2.parent;
          }
          return ancestors;
        }
        // Public: Read-only {Array} of descendant {Item}s.
        get descendants() {
          const descendants = [];
          const end = this.nextBranch;
          let each2 = this.nextItem;
          while (each2 !== end) {
            descendants.push(each2);
            each2 = each2.nextItem;
          }
          return descendants;
        }
        // Public: Read-only last descendant {Item}.
        get lastDescendant() {
          let each2 = this.lastChild;
          while (each2 != null ? each2.lastChild : void 0) {
            each2 = each2.lastChild;
          }
          return each2;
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
          let each2 = this.firstChild;
          while (each2) {
            children.push(each2);
            each2 = each2.nextSibling;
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
          const range2 = {};
          if (this.bodyHighlightedAttributedString.getFirstOccuranceOfAttribute("content", null, range2) != null) {
            return this.bodyString.substr(range2.location, range2.length);
          } else {
            return this.bodyString;
          }
        }
        set bodyContentString(text) {
          if (text == null) {
            text = "";
          }
          const range2 = {};
          if (this.bodyHighlightedAttributedString.getFirstOccuranceOfAttribute("content", null, range2) != null) {
            this.replaceBodyRange(range2.location, range2.length, text);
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
          let each2 = this;
          while (each2) {
            each2.cachedBranchContentID = null;
            each2 = each2.parent;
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
          for (const each2 of items) {
            itemIDs[each2.id] = true;
          }
          for (const each2 of items) {
            let p = each2.parent;
            while (p && !itemIDs[p.id]) {
              p = p.parent;
            }
            if (!p) {
              commonAncestors.push(each2);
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
              for (const each2 of siblings2) {
                each2.indent = siblingsIndent;
              }
              siblings2.parent.insertChildrenBefore(siblings2, null, true);
            } else {
              roots = roots.concat(siblings2);
            }
          };
          let siblings;
          for (const each2 of items) {
            const eachDepth = each2.depth;
            while ((siblings = siblingsStack[siblingsStack.length - 1]) && siblings.depth > eachDepth) {
              insertSiblings(siblings);
              siblingsStack.pop();
            }
            if (siblings && siblings.depth === eachDepth) {
              siblings.push(each2);
            } else {
              let parent;
              while ((parent = parentStack[parentStack.length - 1]) && parent.depth >= eachDepth) {
                parentStack.pop();
              }
              const newGroup = [each2];
              newGroup.parent = parent;
              newGroup.depth = eachDepth;
              siblingsStack.push(newGroup);
            }
            parentStack.push(each2);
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
          for (const each2 of items) {
            flattenedItems.push(each2);
            if (each2.hasChildren) {
              for (const eachDescendant of each2.descendants) {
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
          for (const each2 of items) {
            if (each2.parent != null) {
              if (!previous || previous.nextSibling === each2) {
                siblings.push(each2);
              } else {
                if (siblings[0].parent != null) {
                  siblings[0].parent.removeChildren(siblings);
                }
                siblings = [each2];
              }
              previous = each2;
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
            let each2 = item;
            while (each2) {
              if (addedIDs[each2.id]) {
                break;
              } else {
                ancestorsAndItems.splice(index, 0, each2);
                addedIDs[each2.id] = true;
              }
              each2 = each2.parent;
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
            const each2 = children[i];
            assert(each2.parent !== this, "insert items must not already be children");
            assert(each2.outline === this.outline, "children must share same outline as parent");
            if (!maintainIndentHack) {
              if (childIndent !== 1) {
                each2.indent = childIndent;
              } else if (each2.indent !== 0) {
                each2.removeAttribute("indent");
              }
            }
            each2.previousSibling = children[i - 1] ?? null;
            each2.nextSibling = children[i + 1] ?? null;
            each2.parent = this;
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
            for (const each2 of children) {
              each2.isInOutline = true;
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
          for (const each2 of children) {
            assert(each2.parent === this, "removed items must be children of this item");
            const eachIndent = each2.indent;
            each2.isInOutline = false;
            each2.nextSibling = null;
            each2.previousSibling = null;
            each2.parent = null;
            if (!undoManager.isUndoing && !undoManager.isRedoing) {
              each2.indent = eachIndent + depth;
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
            const values2 = value.split(/\s*,\s*/);
            if (clazz) {
              return values2.map((each2) => _Item.attributeValueStringToObject(each2, clazz));
            }
            return values2;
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
        static objectToAttributeValueString(object2) {
          switch (typeof object2) {
            case "string":
              return object2;
            case "number":
            case "boolean":
              return object2.toString();
            default:
              if (object2 instanceof Date) {
                return object2.toISOString();
              } else if (Array.isArray(object2)) {
                return object2.map((each2) => _Item.objectToAttributeValueString(each2)).join(",");
              } else if (object2) {
                return String(object2);
              } else {
                return object2;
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
          for (const each2 of attributes) {
            changedText.removeAttributeInRange(each2, 0, length);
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
          for (const each2 of this.children) {
            results.push(each2.branchToString(depthString));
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
          for (const each2 of expandedItemIDs) {
            expandedItemIDsSet.add(each2);
          }
        }
        let outline = null;
        for (const each2 of items) {
          if (outline == null) {
            ({
              outline
            } = each2);
          }
          serializedItems.push({
            id: each2.id,
            expanded: expandedItemIDsSet.has(each2.id)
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
          for (const each2 of parsed.items) {
            const item = sourceOutline.getItemForID(each2.id);
            if (item) {
              items.push(item);
              if (each2.expanded) {
                expandedItemIDs.push(each2.id);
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
        appendChild(context.html, head);
        const expandedIDs = options != null ? options.expandedIDs : void 0;
        if (expandedIDs != null ? expandedIDs.length : void 0) {
          const expandedMeta = createElement(
            "meta",
            {
              name: "expandedItems",
              content: expandedIDs.join(" ")
            }
          );
          appendChild(head, expandedMeta);
        }
        const encodingMeta = createElement("meta", { charset: "UTF-8" });
        appendChild(head, encodingMeta);
        const body = createElement("body");
        appendChild(context.html, body);
        const rootUL = createElement("ul", { id: Birch.RootID });
        appendChild(body, rootUL);
        context.pushElement(rootUL);
      };
      beginSerializeItem2 = function(item, options, context) {
        let parentElement = context.topElement();
        if (parentElement.name === "li") {
          context.popElement();
          const ulElement = createElement("ul");
          appendChild(parentElement, ulElement);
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
        appendChild(parentElement, liElement);
        context.pushElement(liElement);
      };
      serializeItemBody2 = function(item, bodyAttributedString, options, context) {
        const liElement = context.topElement();
        const pElement = createElement("p");
        bodyAttributedString.toInlineBMLInContainer(pElement);
        context.lastSerializedLI = liElement;
        appendChild(liElement, pElement);
      };
      endSerializeItem2 = function(_item, _options, context) {
        context.popElement();
      };
      endSerialization2 = function(_options, context) {
        prettyDOM(context.html, { p: true });
        const result2 = getOuterHTML(
          context.html,
          {
            decodeEntities: true,
            lowerCaseTags: true,
            xmlMode: true
          }
        );
        return "<!DOCTYPE html>\n" + result2;
      };
      deserializeItems2 = function(bmlString, outline, _options) {
        const parsedDOM = parseDOM(bmlString);
        const rootUL = getElementById(Birch.RootID, parsedDOM) ?? getElementById("Birch.Root", parsedDOM) ?? getElementById("Birch", parsedDOM) ?? getElementById("Root", parsedDOM);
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
        appendChild(context.opml, headElement);
        appendChild(context.opml, bodyElement);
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
        appendChild(parentElement, outlineElement);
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
        return getOuterHTML(
          context.opml,
          {
            decodeEntities: true,
            lowerCaseTags: true,
            xmlMode: true
          }
        );
      };
      deserializeItems3 = function(opmlString, outline, _options) {
        const parsedDOM = parseDOM(opmlString);
        const opmlElement = getElementsByTagName("opml", parsedDOM, false)[0];
        if (!opmlElement) {
          throw new Error("Could not find <opml> element.");
        }
        const bodyElement = getElementsByTagName("body", opmlElement.children, false)[0];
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
        for (const each2 of Object.keys(outlineElement.attribs)) {
          if (each2 !== "id") {
            item.setAttribute(each2, outlineElement.attribs[each2]);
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
        let result2 = void 0;
        tag = "data-" + tag;
        parseTags(text, function(eachTag, _eachValue, eachMatch) {
          if (tag === eachTag) {
            result2 = {
              location: eachMatch.index,
              length: eachMatch[0].length
            };
          }
        });
        return result2;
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
        let range2 = tagRange(item.bodyString, tag);
        if (!range2) {
          range2 = {
            location: item.bodyString.length,
            length: 0
          };
        }
        if (range2.location > 0 && !/\s+$/.test(item.bodyString)) {
          tagString = " " + tagString;
        }
        item.replaceBodyRange(range2.location, range2.length, tagString);
      };
      removeTag = function(item, tag) {
        const range2 = tagRange(item.bodyString, tag);
        if (range2) {
          item.replaceBodyRange(range2.location, range2.length, "");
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
          ({
            tags
          } = parseResults);
          if (parseResults.trailingMatch) {
            contentString = bodyString.substr(0, bodyString.length - parseResults.trailingMatch[0].length);
          } else {
            contentString = bodyString;
          }
        }
        for (const each2 of tagMatches) {
          const { tag, value, match } = each2;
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
          for (const each2 of lines) {
            const { length } = each2;
            let count = 0;
            let i = 0;
            while (i < length) {
              const char = each2[i];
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
        if (options == null) {
          options = {};
        }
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

  // src/serializations/writeroom/index.ts
  var writeroom_exports = {};
  __export(writeroom_exports, {
    beginSerialization: () => beginSerialization6,
    beginSerializeItem: () => beginSerializeItem6,
    deserializeItems: () => deserializeItems6,
    emptyEncodeLastItem: () => emptyEncodeLastItem3,
    endSerialization: () => endSerialization6,
    endSerializeItem: () => endSerializeItem6,
    itemPathTypes: () => itemPathTypes2,
    serializeItemBody: () => serializeItemBody6
  });
  var beginSerialization6, beginSerializeItem6, serializeItemBody6, endSerializeItem6, endSerialization6, emptyEncodeLastItem3, deserializeItems6, itemPathTypes2;
  var init_writeroom = __esm({
    "src/serializations/writeroom/index.ts"() {
      "use strict";
      init_esbuild_process_shim();
      init_text();
      beginSerialization6 = beginSerialization4;
      beginSerializeItem6 = beginSerializeItem4;
      serializeItemBody6 = serializeItemBody4;
      endSerializeItem6 = endSerializeItem4;
      endSerialization6 = endSerialization4;
      emptyEncodeLastItem3 = emptyEncodeLastItem;
      deserializeItems6 = deserializeItems4;
      itemPathTypes2 = {};
    }
  });

  // src/serializations/paths.ts
  var paths_exports = {};
  __export(paths_exports, {
    deserializeItems: () => deserializeItems7
  });
  var deserializeItems7;
  var init_paths = __esm({
    "src/serializations/paths.ts"() {
      "use strict";
      init_esbuild_process_shim();
      deserializeItems7 = function(pathList, outline, options) {
        let filenames = pathList.split("\n");
        if (options.type === "public.file-url") {
          filenames = filenames.map((each2) => each2.replace("file://", ""));
        }
        const items = [];
        for (const each2 of filenames) {
          const item = outline.createItem();
          item.bodyString = decodeURI(each2).trim().replace(/[ ]/g, "\\ ");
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
      init_writeroom();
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
          let results = this.serializations.filter((each2) => each2.types.includes(type)).map((each2) => each2.serialization);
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
          let results = this.serializations.filter((each2) => each2.extensions.includes(extension)).map((each2) => each2.serialization);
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
          const serialization = this.getSerializationsForType(options.type).filter((each2) => each2.beginSerialization)[0];
          const {
            startOffset
          } = options;
          let {
            endOffset
          } = options;
          let emptyEncodeLastItem4 = false;
          const context = {};
          if (items.length > 1 && endOffset === 0) {
            items.pop();
            lastItem = items[items.length - 1];
            endOffset = lastItem.bodyString.length;
            emptyEncodeLastItem4 = true;
          }
          for (const each2 of items) {
            if (each2.depth < options.baseDepth) {
              options.baseDepth = each2.depth;
            }
          }
          serialization.beginSerialization(items, options, context);
          if (items.length === 1) {
            serialization.beginSerializeItem(items[0], options, context);
            serialization.serializeItemBody(items[0], items[0].bodyAttributedSubstringFromRange(startOffset, endOffset - startOffset), options, context);
            serialization.endSerializeItem(items[0], options, context);
          } else {
            const itemStack = [];
            for (const each2 of items) {
              while (itemStack.length && itemStack[itemStack.length - 1].depth >= each2.depth) {
                serialization.endSerializeItem(itemStack.pop(), options, context);
              }
              itemStack.push(each2);
              serialization.beginSerializeItem(each2, options, context);
              let itemBody = each2.bodyAttributedString;
              if (each2 === firstItem) {
                itemBody = itemBody.attributedSubstringFromRange(startOffset, itemBody.length - startOffset);
              } else if (each2 === lastItem) {
                itemBody = itemBody.attributedSubstringFromRange(0, endOffset);
              }
              serialization.serializeItemBody(each2, itemBody, options, context);
            }
            while (itemStack.length) {
              serialization.endSerializeItem(itemStack.pop(), options, context);
            }
          }
          if (emptyEncodeLastItem4) {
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
          const serialization = this.getSerializationsForType(options["type"]).filter((each2) => each2.deserializeItems)[0];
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
      _ItemSerializer.WriteRoomType = "text/writeroom";
      _ItemSerializer.WriteRoomMimeType = _ItemSerializer.WriteRoomType;
      // Public: Plain text type constant.
      //
      // - Encode item structure with tabs.
      _ItemSerializer.TEXTType = "text/plain";
      _ItemSerializer.TEXTMimeType = _ItemSerializer.TEXTType;
      _ItemSerializer.UTIToTypeMap = {
        "public.plain-text": _ItemSerializer.TEXTType,
        "public.utf8-plain-text": _ItemSerializer.TEXTType,
        "com.taskpaper.text": _ItemSerializer.TaskPaperType,
        "com.writeroom.text": _ItemSerializer.WriteRoomType,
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
        priority: 3,
        extensions: ["writeroom"],
        types: [ItemSerializer.WriteRoomType],
        serialization: writeroom_exports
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
          this.undoStack.pop().forEach(function(each2) {
            if ("performUndoOperation" in each2) {
              each2.performUndoOperation(context);
            } else {
              each2(context);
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
          this.redoStack.pop().forEach(function(each2) {
            if ("performUndoOperation" in each2) {
              each2.performUndoOperation(context);
            } else {
              each2(context);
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
      function peg$subclass(child, parent) {
        function C() {
          this.constructor = child;
        }
        C.prototype = parent.prototype;
        child.prototype = new C();
      }
      function peg$SyntaxError(message, expected, found, location) {
        var self2 = Error.call(this, message);
        if (Object.setPrototypeOf) {
          Object.setPrototypeOf(self2, peg$SyntaxError.prototype);
        }
        self2.expected = expected;
        self2.found = found;
        self2.location = location;
        self2.name = "SyntaxError";
        return self2;
      }
      peg$subclass(peg$SyntaxError, Error);
      function peg$padEnd(str, targetLength, padString) {
        padString = padString || " ";
        if (str.length > targetLength) {
          return str;
        }
        targetLength -= str.length;
        padString += padString.repeat(targetLength);
        return str + padString.slice(0, targetLength);
      }
      peg$SyntaxError.prototype.format = function(sources) {
        var str = "Error: " + this.message;
        if (this.location) {
          var src = null;
          var k;
          for (k = 0; k < sources.length; k++) {
            if (sources[k].source === this.location.source) {
              src = sources[k].text.split(/\r\n|\n|\r/g);
              break;
            }
          }
          var s = this.location.start;
          var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
          var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
          if (src) {
            var e = this.location.end;
            var filler = peg$padEnd("", offset_s.line.toString().length, " ");
            var line = src[s.line - 1];
            var last2 = s.line === e.line ? e.column : line.length + 1;
            var hatLen = last2 - s.column || 1;
            str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
          } else {
            str += "\n at " + loc;
          }
        }
        return str;
      };
      peg$SyntaxError.buildMessage = function(expected, found) {
        var DESCRIBE_EXPECTATION_FNS = {
          literal: function(expectation) {
            return '"' + literalEscape(expectation.text) + '"';
          },
          class: function(expectation) {
            var escapedParts = expectation.parts.map(function(part) {
              return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
            });
            return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
          },
          any: function() {
            return "any character";
          },
          end: function() {
            return "end of input";
          },
          other: function(expectation) {
            return expectation.description;
          }
        };
        function hex(ch) {
          return ch.charCodeAt(0).toString(16).toUpperCase();
        }
        function literalEscape(s) {
          return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
            return "\\x0" + hex(ch);
          }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
            return "\\x" + hex(ch);
          });
        }
        function classEscape(s) {
          return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
            return "\\x0" + hex(ch);
          }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
            return "\\x" + hex(ch);
          });
        }
        function describeExpectation(expectation) {
          return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
        }
        function describeExpected(expected2) {
          var descriptions = expected2.map(describeExpectation);
          var i, j;
          descriptions.sort();
          if (descriptions.length > 0) {
            for (i = 1, j = 1; i < descriptions.length; i++) {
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
      };
      function peg$parse(input, options) {
        options = options !== void 0 ? options : {};
        var peg$FAILED = {};
        var peg$source = options.grammarSource;
        var peg$startRuleFunctions = { ItemPathExpression: peg$parseItemPathExpression, StringValue: peg$parseStringValue };
        var peg$startRuleFunction = peg$parseItemPathExpression;
        var peg$c0 = "union";
        var peg$c1 = "except";
        var peg$c2 = "intersect";
        var peg$c3 = "[";
        var peg$c4 = "]";
        var peg$c5 = ":";
        var peg$c6 = "-";
        var peg$c7 = "(";
        var peg$c8 = ")";
        var peg$c9 = "/";
        var peg$c10 = "ancestor-or-self::";
        var peg$c11 = "ancestor::";
        var peg$c12 = "child::";
        var peg$c13 = "descendant-or-self::";
        var peg$c14 = "descendant::";
        var peg$c15 = "following-sibling::";
        var peg$c16 = "following::";
        var peg$c17 = "preceding-sibling::";
        var peg$c18 = "preceding::";
        var peg$c19 = "parent::";
        var peg$c20 = "self::";
        var peg$c21 = "//";
        var peg$c22 = "..";
        var peg$c23 = ".";
        var peg$c24 = "or";
        var peg$c25 = "and";
        var peg$c26 = "not";
        var peg$c27 = "*";
        var peg$c28 = "@";
        var peg$c29 = "count";
        var peg$c30 = "beginswith";
        var peg$c31 = "contains";
        var peg$c32 = "endswith";
        var peg$c33 = "matches";
        var peg$c34 = "=";
        var peg$c35 = "!=";
        var peg$c36 = "<=";
        var peg$c37 = ">=";
        var peg$c38 = "l";
        var peg$c39 = '""';
        var peg$c40 = '"';
        var peg$c41 = '\\"';
        var peg$c42 = "\\\\";
        var peg$c43 = "\\/";
        var peg$c44 = "\\b";
        var peg$c45 = "\\f";
        var peg$c46 = "\\n";
        var peg$c47 = "\\r";
        var peg$c48 = "\\t";
        var peg$r0 = /^[0-9]/;
        var peg$r1 = /^[<>]/;
        var peg$r2 = /^[bdins]/;
        var peg$r3 = /^[^"\\\0-\x1F\x7F]/;
        var peg$r4 = /^[!#-'*-.0-9;=?\\\^`{-~]/;
        var peg$r5 = /^[:A-Z_a-z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
        var peg$r6 = /^[\--.0-:A-Z_a-z\xB7\xC0-\xD6\xD8-\xF6\xF8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
        var peg$r7 = /^[ \t\n\r]/;
        var peg$e0 = peg$literalExpectation("union", false);
        var peg$e1 = peg$literalExpectation("except", false);
        var peg$e2 = peg$literalExpectation("intersect", false);
        var peg$e3 = peg$literalExpectation("[", false);
        var peg$e4 = peg$literalExpectation("]", false);
        var peg$e5 = peg$literalExpectation(":", false);
        var peg$e6 = peg$literalExpectation("-", false);
        var peg$e7 = peg$classExpectation([["0", "9"]], false, false);
        var peg$e8 = peg$literalExpectation("(", false);
        var peg$e9 = peg$literalExpectation(")", false);
        var peg$e10 = peg$literalExpectation("/", false);
        var peg$e11 = peg$literalExpectation("ancestor-or-self::", false);
        var peg$e12 = peg$literalExpectation("ancestor::", false);
        var peg$e13 = peg$literalExpectation("child::", false);
        var peg$e14 = peg$literalExpectation("descendant-or-self::", false);
        var peg$e15 = peg$literalExpectation("descendant::", false);
        var peg$e16 = peg$literalExpectation("following-sibling::", false);
        var peg$e17 = peg$literalExpectation("following::", false);
        var peg$e18 = peg$literalExpectation("preceding-sibling::", false);
        var peg$e19 = peg$literalExpectation("preceding::", false);
        var peg$e20 = peg$literalExpectation("parent::", false);
        var peg$e21 = peg$literalExpectation("self::", false);
        var peg$e22 = peg$literalExpectation("//", false);
        var peg$e23 = peg$literalExpectation("..", false);
        var peg$e24 = peg$literalExpectation(".", false);
        var peg$e25 = peg$literalExpectation("or", false);
        var peg$e26 = peg$literalExpectation("and", false);
        var peg$e27 = peg$literalExpectation("not", false);
        var peg$e28 = peg$literalExpectation("*", false);
        var peg$e29 = peg$literalExpectation("@", false);
        var peg$e30 = peg$literalExpectation("count", false);
        var peg$e31 = peg$literalExpectation("beginswith", false);
        var peg$e32 = peg$literalExpectation("contains", false);
        var peg$e33 = peg$literalExpectation("endswith", false);
        var peg$e34 = peg$literalExpectation("matches", false);
        var peg$e35 = peg$literalExpectation("=", false);
        var peg$e36 = peg$literalExpectation("!=", false);
        var peg$e37 = peg$literalExpectation("<=", false);
        var peg$e38 = peg$literalExpectation(">=", false);
        var peg$e39 = peg$classExpectation(["<", ">"], false, false);
        var peg$e40 = peg$classExpectation(["b", "d", "i", "n", "s"], false, false);
        var peg$e41 = peg$literalExpectation("l", false);
        var peg$e42 = peg$otherExpectation("string");
        var peg$e43 = peg$literalExpectation('""', false);
        var peg$e44 = peg$literalExpectation('"', false);
        var peg$e45 = peg$classExpectation(['"', "\\", ["\0", ""], "\x7F"], true, false);
        var peg$e46 = peg$literalExpectation('\\"', false);
        var peg$e47 = peg$literalExpectation("\\\\", false);
        var peg$e48 = peg$literalExpectation("\\/", false);
        var peg$e49 = peg$literalExpectation("\\b", false);
        var peg$e50 = peg$literalExpectation("\\f", false);
        var peg$e51 = peg$literalExpectation("\\n", false);
        var peg$e52 = peg$literalExpectation("\\r", false);
        var peg$e53 = peg$literalExpectation("\\t", false);
        var peg$e54 = peg$classExpectation(["!", ["#", "'"], ["*", "."], ["0", "9"], ";", "=", "?", "\\", "^", "`", ["{", "~"]], false, false);
        var peg$e55 = peg$classExpectation([":", ["A", "Z"], "_", ["a", "z"], ["\xC0", "\xD6"], ["\xD8", "\xF6"], ["\xF8", "\u02FF"], ["\u0370", "\u037D"], ["\u037F", "\u1FFF"], ["\u200C", "\u200D"], ["\u2070", "\u218F"], ["\u2C00", "\u2FEF"], ["\u3001", "\uD7FF"], ["\uF900", "\uFDCF"], ["\uFDF0", "\uFFFD"]], false, false);
        var peg$e56 = peg$classExpectation([["-", "."], ["0", ":"], ["A", "Z"], "_", ["a", "z"], "\xB7", ["\xC0", "\xD6"], ["\xD8", "\xF6"], ["\xF8", "\u037D"], ["\u037F", "\u1FFF"], ["\u200C", "\u200D"], ["\u203F", "\u2040"], ["\u2070", "\u218F"], ["\u2C00", "\u2FEF"], ["\u3001", "\uD7FF"], ["\uF900", "\uFDCF"], ["\uFDF0", "\uFFFD"]], false, false);
        var peg$e57 = peg$otherExpectation("whitespace");
        var peg$e58 = peg$classExpectation([" ", "	", "\n", "\r"], false, false);
        var peg$f0 = function(paths) {
          paths.keywords = keywords;
          return paths;
        };
        var peg$f1 = function(left, right) {
          return combine(left, right, "union");
        };
        var peg$f2 = function(union) {
          keyword("keyword.set");
          return union;
        };
        var peg$f3 = function(left, right) {
          return combine(left, right, "except");
        };
        var peg$f4 = function(except) {
          keyword("keyword.set");
          return except;
        };
        var peg$f5 = function(left, right) {
          return combine(left, right, "intersect");
        };
        var peg$f6 = function(intersect) {
          keyword("keyword.set");
          return intersect;
        };
        var peg$f7 = function(start, end) {
          return {
            start: start === null ? 0 : start,
            end
          };
        };
        var peg$f8 = function(integer) {
          if (integer !== null) {
            return integer;
          }
          return Number.MAX_VALUE;
        };
        var peg$f9 = function(sign, number) {
          if (sign) {
            return -parseInt(number.join(""), 10);
          } else {
            return parseInt(number.join(""), 10);
          }
        };
        var peg$f10 = function(expression, slice2) {
          expression.slice = slice2;
          return expression;
        };
        var peg$f11 = function(absolute, step, trailingSteps) {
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
        };
        var peg$f12 = function(axis, type, predicate, slice2) {
          return type || predicate;
        };
        var peg$f13 = function(axis, type, predicate, slice2) {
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
            slice: slice2
          };
        };
        var peg$f14 = function(axis) {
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
        };
        var peg$f15 = function(name) {
          var types = options.types;
          return types && types[name];
        };
        var peg$f16 = function(name) {
          keyword("entity.other.axis");
          return name;
        };
        var peg$f17 = function(step) {
          keyword("entity.other.axis", "/");
          return step;
        };
        var peg$f18 = function(left, right) {
          return combine(left, right, "or");
        };
        var peg$f19 = function(or) {
          keyword("keyword.boolean");
          return or;
        };
        var peg$f20 = function(left, right) {
          return combine(left, right, "and");
        };
        var peg$f21 = function(and) {
          keyword("keyword.boolean");
          return and;
        };
        var peg$f22 = function(not, expression) {
          if (not && not.length % 2) {
            return {
              not: expression
            };
          } else {
            return expression;
          }
        };
        var peg$f23 = function(not) {
          keyword("keyword.boolean");
          return not;
        };
        var peg$f24 = function(expression) {
          return expression;
        };
        var peg$f25 = function(leftValue, relation, modifier, rightValue) {
          return leftValue != null || rightValue != null;
        };
        var peg$f26 = function(leftValue, relation, modifier, rightValue) {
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
        };
        var peg$f27 = function(name, trailingSegments) {
          var getAttributeFunction = ["getAttribute", name];
          if (trailingSegments) {
            getAttributeFunction = getAttributeFunction.concat(trailingSegments);
          }
          keyword("entity.other.attribute-name");
          return getAttributeFunction;
        };
        var peg$f28 = function(functionName, itemPathExpression) {
          return [functionName, itemPathExpression];
        };
        var peg$f29 = function(name) {
          return name;
        };
        var peg$f30 = function(chars) {
          return chars.join("");
        };
        var peg$f31 = function(char) {
          return char;
        };
        var peg$f32 = function(name) {
          keyword("entity.other.function-name");
          return name;
        };
        var peg$f33 = function(relation) {
          keyword("keyword.operator.relation");
          return relation;
        };
        var peg$f34 = function(element, list) {
          keyword("keyword.operator.modifier");
          return {
            element: element || "i",
            list: list === "l"
          };
        };
        var peg$f35 = function(strings) {
          var results = [];
          for (var i = 0; i < strings.length; i++) {
            results.push(strings[i].join(""));
          }
          return results.join("").trim();
        };
        var peg$f36 = function() {
          return "";
        };
        var peg$f37 = function(chars) {
          keyword("string.quoted");
          return chars;
        };
        var peg$f38 = function(chars) {
          return chars.join("");
        };
        var peg$f39 = function() {
          return '"';
        };
        var peg$f40 = function() {
          return "\\";
        };
        var peg$f41 = function() {
          return "/";
        };
        var peg$f42 = function() {
          return "\b";
        };
        var peg$f43 = function() {
          return "\f";
        };
        var peg$f44 = function() {
          return "\n";
        };
        var peg$f45 = function() {
          return "\r";
        };
        var peg$f46 = function() {
          return "	";
        };
        var peg$f47 = function(string) {
          return reservedWords[string];
        };
        var peg$f48 = function(string) {
          keyword("string.unquoted");
          return string;
        };
        var peg$f49 = function(startchar, chars) {
          return startchar + chars.join("");
        };
        var peg$f50 = function(whitespace) {
          return whitespace.join("");
        };
        var peg$currPos = options.peg$currPos | 0;
        var peg$savedPos = peg$currPos;
        var peg$posDetailsCache = [{ line: 1, column: 1 }];
        var peg$maxFailPos = peg$currPos;
        var peg$maxFailExpected = options.peg$maxFailExpected || [];
        var peg$silentFails = options.peg$silentFails | 0;
        var peg$resultsCache = {};
        var peg$result;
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
        function range2() {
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
        function peg$literalExpectation(text2, ignoreCase) {
          return { type: "literal", text: text2, ignoreCase };
        }
        function peg$classExpectation(parts, inverted, ignoreCase) {
          return { type: "class", parts, inverted, ignoreCase };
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
          var details = peg$posDetailsCache[pos];
          var p;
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
          var startPosDetails = peg$computePosDetails(startPos);
          var endPosDetails = peg$computePosDetails(endPos);
          var res = {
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
          var s0, s1, s2;
          var key = peg$currPos * 42 + 0;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseUnionPaths() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 1;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseUnionKeyword() {
          var s0, s1;
          var key = peg$currPos * 42 + 2;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseExceptPaths() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 3;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseExceptKeyword() {
          var s0, s1;
          var key = peg$currPos * 42 + 4;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseIntersectPaths() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 5;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseIntersectKeyword() {
          var s0, s1;
          var key = peg$currPos * 42 + 6;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseSlice() {
          var s0, s1, s2, s3, s4;
          var key = peg$currPos * 42 + 7;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseSliceEnd() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 8;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseInteger() {
          var s0, s1, s2, s3;
          var key = peg$currPos * 42 + 9;
          var cached = peg$resultsCache[key];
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
          s3 = input.charAt(peg$currPos);
          if (peg$r0.test(s3)) {
            peg$currPos++;
          } else {
            s3 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e7);
            }
          }
          if (s3 !== peg$FAILED) {
            while (s3 !== peg$FAILED) {
              s2.push(s3);
              s3 = input.charAt(peg$currPos);
              if (peg$r0.test(s3)) {
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e7);
                }
              }
            }
          } else {
            s2 = peg$FAILED;
          }
          if (s2 !== peg$FAILED) {
            peg$savedPos = s0;
            s0 = peg$f9(s1, s2);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsePathExpression() {
          var s0, s1, s2, s3, s4, s5, s6, s7;
          var key = peg$currPos * 42 + 10;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseItemPath() {
          var s0, s1, s2, s3, s4;
          var key = peg$currPos * 42 + 11;
          var cached = peg$resultsCache[key];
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
            s4 = peg$parseItemPathTrailingStep();
            while (s4 !== peg$FAILED) {
              s3.push(s4);
              s4 = peg$parseItemPathTrailingStep();
            }
            peg$savedPos = s0;
            s0 = peg$f11(s1, s2, s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsePathStep() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 12;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsePathStepAxis() {
          var s0, s1;
          var key = peg$currPos * 42 + 13;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsePathStepType() {
          var s0, s1, s2, s3;
          var key = peg$currPos * 42 + 14;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseItemPathTrailingStep() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 15;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseOrPredicates() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 16;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseOrKeyword() {
          var s0, s1;
          var key = peg$currPos * 42 + 17;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseAndPredicates() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 18;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseAndKeyword() {
          var s0, s1;
          var key = peg$currPos * 42 + 19;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseNotPredicate() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 20;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          s2 = peg$currPos;
          s3 = peg$parseNotKeyword();
          if (s3 !== peg$FAILED) {
            s4 = [];
            s5 = peg$parsewhitespace();
            if (s5 !== peg$FAILED) {
              while (s5 !== peg$FAILED) {
                s4.push(s5);
                s5 = peg$parsewhitespace();
              }
            } else {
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
          while (s2 !== peg$FAILED) {
            s1.push(s2);
            s2 = peg$currPos;
            s3 = peg$parseNotKeyword();
            if (s3 !== peg$FAILED) {
              s4 = [];
              s5 = peg$parsewhitespace();
              if (s5 !== peg$FAILED) {
                while (s5 !== peg$FAILED) {
                  s4.push(s5);
                  s5 = peg$parsewhitespace();
                }
              } else {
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
          }
          s2 = peg$parsePredicateExpression();
          if (s2 !== peg$FAILED) {
            peg$savedPos = s0;
            s0 = peg$f22(s1, s2);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseNotKeyword() {
          var s0, s1;
          var key = peg$currPos * 42 + 21;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsePredicateExpression() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 22;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseComparisionPredicate() {
          var s0, s1, s2, s3, s4, s5, s6, s7, s8;
          var key = peg$currPos * 42 + 23;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsePredicateValue() {
          var s0;
          var key = peg$currPos * 42 + 24;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$parseFunctionValue();
          if (s0 === peg$FAILED) {
            s0 = peg$parseStringValue();
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseFunctionValue() {
          var s0, s1, s2, s3, s4;
          var key = peg$currPos * 42 + 25;
          var cached = peg$resultsCache[key];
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
              s4 = peg$parseAttributePathSegment();
              while (s4 !== peg$FAILED) {
                s3.push(s4);
                s4 = peg$parseAttributePathSegment();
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseAttributePathSegment() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 26;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseAttributePathSegmentName() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 27;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          s2 = peg$parseAttributePathSegmentNameChar();
          if (s2 !== peg$FAILED) {
            while (s2 !== peg$FAILED) {
              s1.push(s2);
              s2 = peg$parseAttributePathSegmentNameChar();
            }
          } else {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f30(s1);
          }
          s0 = s1;
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseAttributePathSegmentNameChar() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 28;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseFunctionName() {
          var s0, s1;
          var key = peg$currPos * 42 + 29;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseRelation() {
          var s0, s1;
          var key = peg$currPos * 42 + 30;
          var cached = peg$resultsCache[key];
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
                          if (peg$r1.test(s1)) {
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseModifier() {
          var s0, s1, s2, s3, s4;
          var key = peg$currPos * 42 + 31;
          var cached = peg$resultsCache[key];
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
            if (peg$r2.test(s2)) {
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseStringValue() {
          var s0, s1, s2, s3, s4, s5;
          var key = peg$currPos * 42 + 32;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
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
          if (s2 !== peg$FAILED) {
            while (s2 !== peg$FAILED) {
              s1.push(s2);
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
            }
          } else {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f35(s1);
          }
          s0 = s1;
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseQuotedString() {
          var s0, s1, s2, s3;
          var key = peg$currPos * 42 + 33;
          var cached = peg$resultsCache[key];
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseChars() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 34;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = [];
          s2 = peg$parseChar();
          if (s2 !== peg$FAILED) {
            while (s2 !== peg$FAILED) {
              s1.push(s2);
              s2 = peg$parseChar();
            }
          } else {
            s1 = peg$FAILED;
          }
          if (s1 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$f38(s1);
          }
          s0 = s1;
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseChar() {
          var s0, s1;
          var key = peg$currPos * 42 + 35;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$r3.test(s0)) {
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseUnquotedString() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 36;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = input.charAt(peg$currPos);
          if (peg$r4.test(s1)) {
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
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseNameStartChar() {
          var s0;
          var key = peg$currPos * 42 + 37;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$r5.test(s0)) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e55);
            }
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseNameChar() {
          var s0;
          var key = peg$currPos * 42 + 38;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$r6.test(s0)) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e56);
            }
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parseName() {
          var s0, s1, s2, s3;
          var key = peg$currPos * 42 + 39;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = peg$currPos;
          s1 = peg$parseNameStartChar();
          if (s1 !== peg$FAILED) {
            s2 = [];
            s3 = peg$parseNameChar();
            while (s3 !== peg$FAILED) {
              s2.push(s3);
              s3 = peg$parseNameChar();
            }
            peg$savedPos = s0;
            s0 = peg$f49(s1, s2);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parse_() {
          var s0, s1, s2;
          var key = peg$currPos * 42 + 40;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          peg$silentFails++;
          s0 = peg$currPos;
          s1 = [];
          s2 = peg$parsewhitespace();
          while (s2 !== peg$FAILED) {
            s1.push(s2);
            s2 = peg$parsewhitespace();
          }
          peg$savedPos = s0;
          s1 = peg$f50(s1);
          s0 = s1;
          peg$silentFails--;
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e57);
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
          return s0;
        }
        function peg$parsewhitespace() {
          var s0;
          var key = peg$currPos * 42 + 41;
          var cached = peg$resultsCache[key];
          if (cached) {
            peg$currPos = cached.nextPos;
            return cached.result;
          }
          s0 = input.charAt(peg$currPos);
          if (peg$r7.test(s0)) {
            peg$currPos++;
          } else {
            s0 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e58);
            }
          }
          peg$resultsCache[key] = { nextPos: peg$currPos, result: s0 };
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
            var result2 = {};
            result2[label] = [left, right];
            return result2;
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
        if (options.peg$library) {
          return (
            /** @type {any} */
            {
              peg$result,
              peg$currPos,
              peg$FAILED,
              peg$maxFailExpected,
              peg$maxFailPos
            }
          );
        }
        if (peg$result !== peg$FAILED && peg$currPos === input.length) {
          return peg$result;
        } else {
          if (peg$result !== peg$FAILED && peg$currPos < input.length) {
            peg$fail(peg$endExpectation());
          }
          throw peg$buildStructuredError(
            peg$maxFailExpected,
            peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
            peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
          );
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
      for (const each2 of union || intersect) {
        collectPathExpressionHighlightTerms(each2, terms);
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
          pattern = import_underscore_plus2.default.escapeRegExp(rightValue);
          break;
        case "beginswith":
          pattern = "^" + import_underscore_plus2.default.escapeRegExp(rightValue);
          break;
        case "endswith":
          pattern = import_underscore_plus2.default.escapeRegExp(rightValue) + "$";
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
  var import_underscore_plus2, ItemPathParser, ItemPath;
  var init_item_path = __esm({
    "src/item-path.ts"() {
      "use strict";
      init_esbuild_process_shim();
      import_underscore_plus2 = __toESM(require_underscore_plus());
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
          let result2;
          this.now = /* @__PURE__ */ new Date();
          this.itemToRowMap.clear();
          if (this.pathExpressionAST) {
            result2 = this.evaluatePathExpression(this.pathExpressionAST, item);
          } else {
            result2 = [];
          }
          this.itemToRowMap.clear();
          return result2;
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
              root: root2
            } = item.outline;
            this.itemToRowMap.set(root2.id, -1);
            let each2 = root2.firstChild;
            let row = 0;
            while (each2) {
              this.itemToRowMap.set(each2.id, row);
              each2 = each2.nextItem;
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
                for (const each2 of results2.slice(j)) {
                  results.push(each2);
                }
              }
              return results;
            } else if (!r2) {
              if (r1) {
                for (const each2 of results1.slice(i)) {
                  results.push(each2);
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
              for (const each2 of results1.slice(i)) {
                results.push(each2);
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
          let each2;
          let end;
          switch (step.axis) {
            case "ancestor-or-self":
              each2 = item;
              while (each2) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.splice(from, 0, each2);
                }
                each2 = each2.parent;
              }
              break;
            case "ancestor":
              each2 = item.parent;
              while (each2) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.splice(from, 0, each2);
                }
                each2 = each2.parent;
              }
              break;
            case "child":
              each2 = item.firstChild;
              while (each2) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.push(each2);
                }
                each2 = each2.nextSibling;
              }
              break;
            case "descendant-or-self":
              end = item.nextBranch;
              each2 = item;
              while (each2 && each2 !== end) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.push(each2);
                }
                each2 = each2.nextItem;
              }
              break;
            case "descendant":
              end = item.nextBranch;
              each2 = item.firstChild;
              while (each2 && each2 !== end) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.push(each2);
                }
                each2 = each2.nextItem;
              }
              break;
            case "following-sibling":
              each2 = item.nextSibling;
              while (each2) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.push(each2);
                }
                each2 = each2.nextSibling;
              }
              break;
            case "following":
              each2 = item.nextItem;
              while (each2) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.push(each2);
                }
                each2 = each2.nextItem;
              }
              break;
            case "parent":
              each2 = item.parent;
              if (each2 && this.evaluatePredicate(type, predicate, each2)) {
                results.push(each2);
              }
              break;
            case "preceding-sibling":
              each2 = item.previousSibling;
              while (each2) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.splice(from, 0, each2);
                }
                each2 = each2.previousSibling;
              }
              break;
            case "preceding":
              each2 = item.previousItem;
              while (each2) {
                if (this.evaluatePredicate(type, predicate, each2)) {
                  results.splice(from, 0, each2);
                }
                each2 = each2.previousItem;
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
              return Item.attributeValueStringToObject(value, String, true).map((each2) => each2.toLowerCase());
            } else {
              return value.toLowerCase();
            }
          } else if (modifier.element === "n") {
            return Item.attributeValueStringToObject(value, Number, modifier.list);
          } else if (modifier.element === "d") {
            if (modifier.list) {
              return Item.attributeValueStringToObject(value, Date, true).map((each2) => each2.getTime?.());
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
                for (const each2 of right) {
                  if (left.indexOf(each2) === -1) {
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
                    for (const each2 of right) {
                      joinedValueRegexCache.push(new RegExp(each2.toString()));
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
        sliceResultsFrom(slice2, results, from) {
          if (slice2) {
            const length = results.length - from;
            let { start, end } = slice2;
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
            let each2 = item.parent.firstChild;
            while (each2) {
              if (each2 !== item && each2.bodyString.toLowerCase().indexOf(candidateSegmentLower) !== -1) {
                nextCandidateSegmentLength++;
                candidateSegment = null;
                break;
              }
              each2 = each2.nextSibling;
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
        predicateToString(predicate, group2) {
          if (predicate === "*") {
            return "*";
          } else {
            let andAST, notAST, orAST;
            const openGroup = group2 ? "(" : "";
            const closeGroup = group2 ? ")" : "";
            if (andAST = predicate.and) {
              return openGroup + this.predicateToString(andAST[0], true) + " and " + this.predicateToString(andAST[1], true) + closeGroup;
            } else if (orAST = predicate.or) {
              return openGroup + this.predicateToString(orAST[0], true) + " or " + this.predicateToString(orAST[1], true) + closeGroup;
            } else if (notAST = predicate.not) {
              return "not " + this.predicateToString(notAST, true);
            } else {
              let modifier, relation, rightValue;
              const result2 = [];
              let {
                leftValue
              } = predicate;
              if (leftValue && !(leftValue[0] === "getAttribute" && leftValue[1] === "text")) {
                leftValue = this.valueToString(predicate.leftValue);
                if (leftValue) {
                  result2.push(leftValue);
                }
              }
              if (relation = predicate.relation) {
                if (relation !== "contains") {
                  result2.push(relation);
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
                  result2.push("[" + modifierText + "]");
                }
              }
              if (rightValue = this.valueToString(predicate.rightValue)) {
                result2.push(rightValue);
              }
              return result2.join(" ");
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
        stepToString(step, first2) {
          const predicate = this.predicateToString(step.predicate);
          switch (step.axis) {
            case "child":
              return predicate;
            case "descendant":
              if (first2) {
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
        pathExpressionToString(itemPath, group2) {
          let except, intersect, union;
          const openGroup = group2 ? "(" : "";
          const closeGroup = group2 ? ")" : "";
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
      module.exports = function random2() {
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
      var random2 = require_random();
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
        random2.seed(seed);
        if (previousSeed !== seed) {
          reset();
          previousSeed = seed;
        }
      }
      function shuffle2() {
        if (!alphabet) {
          setCharacters(ORIGINAL);
        }
        var sourceArray = alphabet.split("");
        var targetArray = [];
        var r = random2();
        var characterIndex;
        while (sourceArray.length > 0) {
          r = random2();
          characterIndex = Math.floor(r * sourceArray.length);
          targetArray.push(sourceArray.splice(characterIndex, 1)[0]);
        }
        return targetArray.join("");
      }
      function getShuffled() {
        if (shuffled) {
          return shuffled;
        }
        shuffled = shuffle2();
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
  var require_encode2 = __commonJS({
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
      var encode = require_encode2();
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
            undoManager.onDidCloseUndoGroup((group2) => {
              if (!undoManager.isUndoing && !undoManager.isRedoing && group2.length > 0) {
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
            for (const each2 of Object.keys(metadata)) {
              this.setMetadata(each2, metadata[each2]);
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
        static createWriteRoomOutline(content) {
          return new _Outline(ItemSerializer.WriteRoomType, content);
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
          for (const each2 of this.outlines) {
            if (each2.id === id) {
              return each2;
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
            const each2 = this.getItemForID(eachID);
            if (each2) {
              items.push(each2);
            }
          }
          return items;
        }
        getItemForBranchContentID(contentID) {
          if (!this.branchContentIDsToItems) {
            this.branchContentIDsToItems = /* @__PURE__ */ new Map();
            for (const each2 of this.root.descendants) {
              this.branchContentIDsToItems.set(each2.branchContentID, each2);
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
          for (const each2 of autoIncludeAttributes) {
            namesToValues.set(each2, /* @__PURE__ */ new Set());
          }
          for (const each2 of this.root.descendants) {
            for (const eachAttributeName of Object.keys(each2.attributes)) {
              if (excludeAttributes.indexOf(eachAttributeName) === -1) {
                const valuesSet = namesToValues.get(eachAttributeName) ?? /* @__PURE__ */ new Set();
                for (const eachValue of each2.getAttribute(eachAttributeName, void 0, true)) {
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
          return this.getAttributeNamesToValues(autoIncludeAttributes, excludeAttributes).filter((each2) => each2[0].substring(0, 5) === "data-");
        }
        // Public: Evaluate the [item path
        // search](https://guide.taskpaper.com/reference/searches/) starting from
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
          for (const each2 of items) {
            clones.push(this.cloneItem(each2, deep, remapIDCallback));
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
            for (const each3 of roots) {
              if (each3.indent < 1) {
                each3.indent = 1;
              }
            }
            const rootGroups = [];
            let currentDepth = void 0;
            let current;
            for (const each3 of roots) {
              if (each3.depth === currentDepth) {
                current.push(each3);
              } else {
                current = [each3];
                rootGroups.push(current);
                currentDepth = each3.depth;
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
              for (const each3 of eachGroup) {
                each3.indent = eachGroupDepth - parent.depth;
              }
              parent.insertChildrenBefore(eachGroup, nextSibling2, true);
            }
            const lastRoot = roots[roots.length - 1];
            const ancestorStack = [];
            let each2 = lastRoot;
            while (each2) {
              ancestorStack.push(each2);
              each2 = each2.lastChild;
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
          for (const each2 of items) {
            if (previousItem && previousItem === each2.previousItem) {
              currentRange.push(each2);
            } else {
              currentRange = [each2];
              contiguousItemRanges.push(currentRange);
            }
            previousItem = each2;
          }
          this.groupUndoAndChanges(() => {
            for (const each2 of contiguousItemRanges) {
              this._removeContiguousItems(each2);
            }
          });
        }
        _removeContiguousItems(items) {
          const coveredItems = [];
          const commonAncestors = Item.getCommonAncestors(items);
          const end = commonAncestors[commonAncestors.length - 1].nextBranch;
          let each2 = items[0];
          while (each2 !== end) {
            coveredItems.push(each2);
            each2 = each2.nextItem;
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
            for (const each2 of changesCallbacks) {
              each2(this.changes);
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
            for (const each2 of extensions) {
              const result2 = callback(each2);
              if (result2 !== void 0 && returnFirst) {
                return result2;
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
      for (const each2 of doneItems) {
        if (options.removeExtraTags) {
          for (const eachName of each2.attributeNames) {
            if (eachName.indexOf("data-") === 0 && eachName !== "data-type" && eachName !== "data-done") {
              each2.removeAttribute(eachName);
            }
          }
        }
        if (options.addProjectTag) {
          const projects = outline.evaluateItemPath("ancestor::@type=project", each2).map((eachProject) => eachProject.bodyContentString).join(" / ");
          if (projects) {
            each2.setAttribute("data-project", projects);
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
        ...itemPathExamples.map((each2) => `  ${each2.query}    ${each2.meaning}`)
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
    for (const each2 of item.attributeNames) {
      if (encodesAttributeName(each2)) {
        tags[each2.slice(5)] = item.getAttribute(each2) ?? "";
      }
    }
    return tags;
  }
  function quoteItemPathString(string) {
    return '"' + string.replace(/\\/g, "\\\\").replace(/"/g, '\\"') + '"';
  }
  function stablePath(item) {
    const segments = [];
    let each2 = item;
    while (each2.parent) {
      const text = each2.bodyContentString.trim();
      if (!text || /[\x00-\x1f\x7f]/.test(text)) {
        return void 0;
      }
      const lowercase = text.toLowerCase();
      let sibling = each2.parent.firstChild;
      while (sibling) {
        if (sibling !== each2 && sibling.bodyString.toLowerCase().indexOf(lowercase) !== -1) {
          return void 0;
        }
        sibling = sibling.nextSibling;
      }
      segments.push(quoteItemPathString(text));
      each2 = each2.parent;
    }
    return "/" + segments.reverse().join("/");
  }
  function snapshot(item, options = {}) {
    const result2 = {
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
      result2.path = path;
    }
    if (item.parent && !item.parent.isOutlineRoot) {
      result2.parent = item.parent.id;
    }
    let child = item.firstChild;
    while (child) {
      result2.childCount++;
      child = child.nextSibling;
    }
    if (options.branches) {
      result2.children = item.children.map((each2) => snapshot(each2, options));
    }
    return result2;
  }
  function itemPathTypes3(outline) {
    return ItemSerializer.getSerializationsForType(outline.type)[0].itemPathTypes;
  }
  function checkQuery(query, outline) {
    const types = outline ? itemPathTypes3(outline) : { project: true, task: true, note: true };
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
      for (const each2 of items) {
        resolved.push(...resolveRef(each2, context));
      }
    }
    const seen = /* @__PURE__ */ new Set();
    return resolved.filter((each2) => {
      if (each2.isOutlineRoot || seen.has(each2.id)) {
        return false;
      }
      seen.add(each2.id);
      return true;
    });
  }
  function resolveDestination(params, context) {
    const { parent, position, before: before2, after: after2 } = params;
    const anchors = [before2, after2].filter((each2) => each2 != null).length;
    if (anchors > 1 || anchors === 1 && (parent != null || position != null)) {
      throw new AutomationError(ErrorCode.InvalidParams, "Pass before, after, or parent/position, not a combination");
    }
    if (before2 != null || after2 != null) {
      const anchor = resolveOne(before2 ?? after2, context, before2 != null ? "before" : "after");
      if (anchor.isOutlineRoot) {
        throw new AutomationError(ErrorCode.InvalidParams, "Cannot insert before or after the outline root");
      }
      return { parent: anchor.parent, nextSibling: before2 != null ? anchor : anchor.nextSibling };
    }
    const parentItem = parent != null ? resolveOne(parent, context, "parent") : context.outline.root;
    return { parent: parentItem, nextSibling: position === "first" ? parentItem.firstChild : trailingBlankLines(parentItem) };
  }
  function trailingBlankLines(parent) {
    let first2 = null;
    let each2 = parent.lastChild;
    while (each2 && !each2.hasChildren && each2.bodyString === "") {
      first2 = each2;
      each2 = each2.previousSibling;
    }
    return first2;
  }
  function inOutlineOrder(items, outline) {
    const order = /* @__PURE__ */ new Map();
    outline.root.descendants.forEach((each2, index) => order.set(each2.id, index));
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
      for (const each2 of schema.anyOf) {
        const message = check(value, each2, path);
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
      return `${path} must be one of ${schema.enum.map((each2) => JSON.stringify(each2)).join(", ")}`;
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
      const object2 = value;
      for (const each2 of schema.required ?? []) {
        if (object2[each2] === void 0) {
          return `${path}.${each2} is required`;
        }
      }
      for (const [key, eachValue] of Object.entries(object2)) {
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
    return Array.from(methods.values()).map((each2) => {
      const params = each2.scope !== "global" ? { ...each2.params, properties: { document: documentParam, ...each2.params.properties } } : each2.params;
      const description = {
        name: each2.name,
        description: each2.description,
        scope: each2.scope,
        mutates: each2.mutates ?? false,
        params
      };
      if (each2.result) {
        description.result = each2.result;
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
      const { document: _document, ...rest2 } = params;
      params = rest2;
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
      const result2 = call(name, params, context ?? {});
      return JSON.stringify({ result: result2 === void 0 ? null : result2 });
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
    return items.filter((each2) => {
      if (each2.isOutlineRoot || seen.has(each2.id)) {
        return false;
      }
      seen.add(each2.id);
      return true;
    });
  }
  function scriptResultToJSON(value) {
    let json;
    try {
      json = JSON.stringify(value, (_key, each2) => {
        if (each2 instanceof Item) {
          return snapshot(each2);
        } else if (each2 instanceof Outline) {
          return { type: "outline", id: each2.id };
        } else if (each2 instanceof Set) {
          return Array.from(each2);
        } else if (each2 instanceof Map) {
          return Object.fromEntries(each2);
        }
        return each2;
      });
    } catch (e) {
      throw new AutomationError(ErrorCode.ScriptError, `Script result can't be converted to JSON: ${e.message}`);
    }
    return json === void 0 ? null : JSON.parse(json);
  }
  function evaluateScript(script, target, input, globals = {}) {
    let result2;
    try {
      const scope = { ...scriptGlobals, ...globals };
      const func = new Function(...Object.keys(scope), `return (${script});`)(...Object.values(scope));
      if (typeof func !== "function") {
        throw new TypeError("script must be a function, such as (outline, input) => input");
      }
      result2 = func(target, input);
    } catch (e) {
      const error = e;
      throw new AutomationError(ErrorCode.ScriptError, String(error?.message ?? error), { stack: error?.stack });
    }
    if (result2 != null && typeof result2.then === "function") {
      throw new AutomationError(ErrorCode.ScriptError, "Scripts must return their result directly, not a promise");
    }
    return scriptResultToJSON(result2);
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
          const tags = outline.getTagAttributeNamesToValues().filter(([name]) => encodesAttributeName(name)).map(([name, values2]) => ({
            name: name.slice(5),
            values: Array.from(values2).map((each2) => String(each2)).filter((each2) => each2.length > 0).sort()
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
            items = items.filter((each2) => itemType(each2) === params.type);
          }
          if (params.tag != null) {
            const attribute = tagAttributeName(params.tag);
            items = items.filter((each2) => each2.hasAttribute(attribute));
          }
          if (params.text != null) {
            const text = params.text.toLowerCase();
            items = items.filter((each2) => each2.bodyContentString.toLowerCase().indexOf(text) !== -1);
          }
          if (params.done != null) {
            items = items.filter((each2) => each2.hasAttribute("data-done") === params.done);
          }
          items = uniqueItems(items);
          const total = items.length;
          const limited = items.slice(0, params.limit ?? 200);
          return { items: limited.map((each2) => snapshot(each2, params)), total };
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
              items = selected.flatMap((each2) => each2.children);
              break;
            case "descendants":
              items = selected.flatMap((each2) => each2.descendants);
              break;
            case "ancestors":
              items = selected.flatMap((each2) => each2.ancestors);
              break;
            case "parent":
              items = selected.map((each2) => each2.parent);
              break;
            case "project":
              for (const each2 of selected) {
                const project = each2.ancestors.reverse().find((ancestor) => itemType(ancestor) === "project");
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
          return { items: items.map((each2) => snapshot(each2, params)) };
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
          const text = params.text.replace(/[\r\n]+$/, "");
          if (!text.trim()) {
            throw new AutomationError(ErrorCode.InvalidParams, "text must not be empty");
          }
          const destination = resolveDestination(params, context);
          const items = context.outline.deserializeItems(text);
          if (!items || !items.length) {
            throw new AutomationError(ErrorCode.InvalidParams, "text could not be read as TaskPaper");
          }
          destination.parent.insertChildrenBefore(items, destination.nextSibling);
          return { items: items.map((each2) => snapshot(each2)) };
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
          for (const each2 of items) {
            if (params.body != null) {
              each2.bodyString = params.body;
            }
            if (params.text != null) {
              each2.bodyContentString = params.text;
            }
            if (params.prependText != null) {
              each2.bodyContentString = params.prependText + each2.bodyContentString;
            }
            if (params.appendText != null) {
              each2.bodyContentString = each2.bodyContentString + params.appendText;
            }
            if (params.type != null) {
              each2.setAttribute("data-type", params.type);
            }
            if (params.clearTags) {
              for (const name of each2.attributeNames) {
                if (encodesAttributeName(name)) {
                  each2.removeAttribute(name);
                }
              }
            }
            for (const [name, value] of setTags) {
              each2.setAttribute(name, value);
            }
            for (const name of removeTags) {
              each2.removeAttribute(name);
            }
          }
          const toggle = (name, value) => {
            if (items.every((each2) => each2.hasAttribute(name))) {
              items.forEach((each2) => each2.removeAttribute(name));
            } else {
              items.filter((each2) => !each2.hasAttribute(name)).forEach((each2) => each2.setAttribute(name, value));
            }
          };
          for (const name of toggleTags) {
            toggle(name, "");
          }
          if (params.done === "toggle") {
            toggle("data-done", doneValue(context));
          } else if (params.done === true) {
            const value = doneValue(context);
            items.filter((each2) => !each2.hasAttribute("data-done")).forEach((each2) => each2.setAttribute("data-done", value));
          } else if (params.done === false) {
            items.forEach((each2) => each2.removeAttribute("data-done"));
          }
          return { items: items.map((each2) => snapshot(each2)) };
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
          for (const each2 of roots) {
            if (each2 === destination.parent || each2.contains(destination.parent)) {
              throw new AutomationError(ErrorCode.InvalidOperation, "Cannot move an item into itself or its descendants");
            }
          }
          let { nextSibling: nextSibling2 } = destination;
          while (nextSibling2 && roots.includes(nextSibling2)) {
            nextSibling2 = nextSibling2.nextSibling;
          }
          Item.removeItemsFromParents(roots);
          destination.parent.insertChildrenBefore(roots, nextSibling2);
          return { items: roots.map((each2) => snapshot(each2)) };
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
          const hasDestination = [params.parent, params.position, params.before, params.after].some((each2) => each2 != null);
          const last2 = roots[roots.length - 1];
          const destination = hasDestination ? resolveDestination(params, context) : { parent: last2.parent, nextSibling: last2.nextSibling };
          const copies = roots.map((each2) => context.outline.cloneItem(each2, true));
          destination.parent.insertChildrenBefore(copies, destination.nextSibling);
          return { items: copies.map((each2) => snapshot(each2)) };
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
            for (const each2 of inOutlineOrder(items, outline)) {
              const parent = each2.parent;
              if (each2.firstChild) {
                parent.insertChildrenBefore(each2.children, each2);
              }
              parent.removeChildren(each2);
            }
            return { count: items.length };
          }
          const roots = branchRoots(items, outline);
          const count = roots.reduce((total, each2) => total + 1 + each2.descendants.length, 0);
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
          const types = outline ? itemPathTypes3(outline) : { project: true, task: true, note: true };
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
  var import_event_kit4, import_underscore_plus3, ItemPathQuery;
  var init_item_path_query = __esm({
    "src/item-path-query.ts"() {
      "use strict";
      init_esbuild_process_shim();
      import_event_kit4 = __toESM(require_event_kit());
      init_util();
      import_underscore_plus3 = __toESM(require_underscore_plus());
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
            this.debouncedRun = import_underscore_plus3.default.debounce(this.run.bind(this), this._options.debounce);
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
