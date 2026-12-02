(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
function getDefaultExportFromCjs(x2) {
  return x2 && x2.__esModule && Object.prototype.hasOwnProperty.call(x2, "default") ? x2["default"] : x2;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1 = Symbol.for("react.element"), n$1 = Symbol.for("react.portal"), p$2 = Symbol.for("react.fragment"), q$1 = Symbol.for("react.strict_mode"), r = Symbol.for("react.profiler"), t = Symbol.for("react.provider"), u = Symbol.for("react.context"), v$1 = Symbol.for("react.forward_ref"), w = Symbol.for("react.suspense"), x = Symbol.for("react.memo"), y = Symbol.for("react.lazy"), z$1 = Symbol.iterator;
function A$1(a) {
  if (null === a || "object" !== typeof a) return null;
  a = z$1 && a[z$1] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var B$1 = { isMounted: function() {
  return false;
}, enqueueForceUpdate: function() {
}, enqueueReplaceState: function() {
}, enqueueSetState: function() {
} }, C$1 = Object.assign, D$1 = {};
function E$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
E$1.prototype.isReactComponent = {};
E$1.prototype.setState = function(a, b) {
  if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
  this.updater.enqueueSetState(this, a, b, "setState");
};
E$1.prototype.forceUpdate = function(a) {
  this.updater.enqueueForceUpdate(this, a, "forceUpdate");
};
function F() {
}
F.prototype = E$1.prototype;
function G$1(a, b, e) {
  this.props = a;
  this.context = b;
  this.refs = D$1;
  this.updater = e || B$1;
}
var H$1 = G$1.prototype = new F();
H$1.constructor = G$1;
C$1(H$1, E$1.prototype);
H$1.isPureReactComponent = true;
var I$1 = Array.isArray, J = Object.prototype.hasOwnProperty, K$1 = { current: null }, L$1 = { key: true, ref: true, __self: true, __source: true };
function M$1(a, b, e) {
  var d, c = {}, k2 = null, h = null;
  if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k2 = "" + b.key), b) J.call(b, d) && !L$1.hasOwnProperty(d) && (c[d] = b[d]);
  var g = arguments.length - 2;
  if (1 === g) c.children = e;
  else if (1 < g) {
    for (var f2 = Array(g), m2 = 0; m2 < g; m2++) f2[m2] = arguments[m2 + 2];
    c.children = f2;
  }
  if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
  return { $$typeof: l$1, type: a, key: k2, ref: h, props: c, _owner: K$1.current };
}
function N$1(a, b) {
  return { $$typeof: l$1, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
}
function O$1(a) {
  return "object" === typeof a && null !== a && a.$$typeof === l$1;
}
function escape(a) {
  var b = { "=": "=0", ":": "=2" };
  return "$" + a.replace(/[=:]/g, function(a2) {
    return b[a2];
  });
}
var P$1 = /\/+/g;
function Q$1(a, b) {
  return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
}
function R$1(a, b, e, d, c) {
  var k2 = typeof a;
  if ("undefined" === k2 || "boolean" === k2) a = null;
  var h = false;
  if (null === a) h = true;
  else switch (k2) {
    case "string":
    case "number":
      h = true;
      break;
    case "object":
      switch (a.$$typeof) {
        case l$1:
        case n$1:
          h = true;
      }
  }
  if (h) return h = a, c = c(h), a = "" === d ? "." + Q$1(h, 0) : d, I$1(c) ? (e = "", null != a && (e = a.replace(P$1, "$&/") + "/"), R$1(c, b, e, "", function(a2) {
    return a2;
  })) : null != c && (O$1(c) && (c = N$1(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P$1, "$&/") + "/") + a)), b.push(c)), 1;
  h = 0;
  d = "" === d ? "." : d + ":";
  if (I$1(a)) for (var g = 0; g < a.length; g++) {
    k2 = a[g];
    var f2 = d + Q$1(k2, g);
    h += R$1(k2, b, e, f2, c);
  }
  else if (f2 = A$1(a), "function" === typeof f2) for (a = f2.call(a), g = 0; !(k2 = a.next()).done; ) k2 = k2.value, f2 = d + Q$1(k2, g++), h += R$1(k2, b, e, f2, c);
  else if ("object" === k2) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
  return h;
}
function S$1(a, b, e) {
  if (null == a) return a;
  var d = [], c = 0;
  R$1(a, d, "", "", function(a2) {
    return b.call(e, a2, c++);
  });
  return d;
}
function T$1(a) {
  if (-1 === a._status) {
    var b = a._result;
    b = b();
    b.then(function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
    }, function(b2) {
      if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
    });
    -1 === a._status && (a._status = 0, a._result = b);
  }
  if (1 === a._status) return a._result.default;
  throw a._result;
}
var U$1 = { current: null }, V$1 = { transition: null }, W$1 = { ReactCurrentDispatcher: U$1, ReactCurrentBatchConfig: V$1, ReactCurrentOwner: K$1 };
function X$1() {
  throw Error("act(...) is not supported in production builds of React.");
}
react_production_min.Children = { map: S$1, forEach: function(a, b, e) {
  S$1(a, function() {
    b.apply(this, arguments);
  }, e);
}, count: function(a) {
  var b = 0;
  S$1(a, function() {
    b++;
  });
  return b;
}, toArray: function(a) {
  return S$1(a, function(a2) {
    return a2;
  }) || [];
}, only: function(a) {
  if (!O$1(a)) throw Error("React.Children.only expected to receive a single React element child.");
  return a;
} };
react_production_min.Component = E$1;
react_production_min.Fragment = p$2;
react_production_min.Profiler = r;
react_production_min.PureComponent = G$1;
react_production_min.StrictMode = q$1;
react_production_min.Suspense = w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W$1;
react_production_min.act = X$1;
react_production_min.cloneElement = function(a, b, e) {
  if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
  var d = C$1({}, a.props), c = a.key, k2 = a.ref, h = a._owner;
  if (null != b) {
    void 0 !== b.ref && (k2 = b.ref, h = K$1.current);
    void 0 !== b.key && (c = "" + b.key);
    if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
    for (f2 in b) J.call(b, f2) && !L$1.hasOwnProperty(f2) && (d[f2] = void 0 === b[f2] && void 0 !== g ? g[f2] : b[f2]);
  }
  var f2 = arguments.length - 2;
  if (1 === f2) d.children = e;
  else if (1 < f2) {
    g = Array(f2);
    for (var m2 = 0; m2 < f2; m2++) g[m2] = arguments[m2 + 2];
    d.children = g;
  }
  return { $$typeof: l$1, type: a.type, key: c, ref: k2, props: d, _owner: h };
};
react_production_min.createContext = function(a) {
  a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
  a.Provider = { $$typeof: t, _context: a };
  return a.Consumer = a;
};
react_production_min.createElement = M$1;
react_production_min.createFactory = function(a) {
  var b = M$1.bind(null, a);
  b.type = a;
  return b;
};
react_production_min.createRef = function() {
  return { current: null };
};
react_production_min.forwardRef = function(a) {
  return { $$typeof: v$1, render: a };
};
react_production_min.isValidElement = O$1;
react_production_min.lazy = function(a) {
  return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T$1 };
};
react_production_min.memo = function(a, b) {
  return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
};
react_production_min.startTransition = function(a) {
  var b = V$1.transition;
  V$1.transition = {};
  try {
    a();
  } finally {
    V$1.transition = b;
  }
};
react_production_min.unstable_act = X$1;
react_production_min.useCallback = function(a, b) {
  return U$1.current.useCallback(a, b);
};
react_production_min.useContext = function(a) {
  return U$1.current.useContext(a);
};
react_production_min.useDebugValue = function() {
};
react_production_min.useDeferredValue = function(a) {
  return U$1.current.useDeferredValue(a);
};
react_production_min.useEffect = function(a, b) {
  return U$1.current.useEffect(a, b);
};
react_production_min.useId = function() {
  return U$1.current.useId();
};
react_production_min.useImperativeHandle = function(a, b, e) {
  return U$1.current.useImperativeHandle(a, b, e);
};
react_production_min.useInsertionEffect = function(a, b) {
  return U$1.current.useInsertionEffect(a, b);
};
react_production_min.useLayoutEffect = function(a, b) {
  return U$1.current.useLayoutEffect(a, b);
};
react_production_min.useMemo = function(a, b) {
  return U$1.current.useMemo(a, b);
};
react_production_min.useReducer = function(a, b, e) {
  return U$1.current.useReducer(a, b, e);
};
react_production_min.useRef = function(a) {
  return U$1.current.useRef(a);
};
react_production_min.useState = function(a) {
  return U$1.current.useState(a);
};
react_production_min.useSyncExternalStore = function(a, b, e) {
  return U$1.current.useSyncExternalStore(a, b, e);
};
react_production_min.useTransition = function() {
  return U$1.current.useTransition();
};
react_production_min.version = "18.3.1";
{
  react.exports = react_production_min;
}
var reactExports = react.exports;
const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f = reactExports, k = Symbol.for("react.element"), l = Symbol.for("react.fragment"), m$1 = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p$1 = { key: true, ref: true, __self: true, __source: true };
function q(c, a, g) {
  var b, d = {}, e = null, h = null;
  void 0 !== g && (e = "" + g);
  void 0 !== a.key && (e = "" + a.key);
  void 0 !== a.ref && (h = a.ref);
  for (b in a) m$1.call(a, b) && !p$1.hasOwnProperty(b) && (d[b] = a[b]);
  if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
  return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
}
reactJsxRuntime_production_min.Fragment = l;
reactJsxRuntime_production_min.jsx = q;
reactJsxRuntime_production_min.jsxs = q;
{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}
var jsxRuntimeExports = jsxRuntime.exports;
var client = {};
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(exports) {
  function f2(a, b) {
    var c = a.length;
    a.push(b);
    a: for (; 0 < c; ) {
      var d = c - 1 >>> 1, e = a[d];
      if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
      else break a;
    }
  }
  function h(a) {
    return 0 === a.length ? null : a[0];
  }
  function k2(a) {
    if (0 === a.length) return null;
    var b = a[0], c = a.pop();
    if (c !== b) {
      a[0] = c;
      a: for (var d = 0, e = a.length, w2 = e >>> 1; d < w2; ) {
        var m2 = 2 * (d + 1) - 1, C2 = a[m2], n2 = m2 + 1, x2 = a[n2];
        if (0 > g(C2, c)) n2 < e && 0 > g(x2, C2) ? (a[d] = x2, a[n2] = c, d = n2) : (a[d] = C2, a[m2] = c, d = m2);
        else if (n2 < e && 0 > g(x2, c)) a[d] = x2, a[n2] = c, d = n2;
        else break a;
      }
    }
    return b;
  }
  function g(a, b) {
    var c = a.sortIndex - b.sortIndex;
    return 0 !== c ? c : a.id - b.id;
  }
  if ("object" === typeof performance && "function" === typeof performance.now) {
    var l2 = performance;
    exports.unstable_now = function() {
      return l2.now();
    };
  } else {
    var p2 = Date, q2 = p2.now();
    exports.unstable_now = function() {
      return p2.now() - q2;
    };
  }
  var r2 = [], t2 = [], u2 = 1, v2 = null, y2 = 3, z2 = false, A2 = false, B2 = false, D2 = "function" === typeof setTimeout ? setTimeout : null, E2 = "function" === typeof clearTimeout ? clearTimeout : null, F2 = "undefined" !== typeof setImmediate ? setImmediate : null;
  "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function G2(a) {
    for (var b = h(t2); null !== b; ) {
      if (null === b.callback) k2(t2);
      else if (b.startTime <= a) k2(t2), b.sortIndex = b.expirationTime, f2(r2, b);
      else break;
      b = h(t2);
    }
  }
  function H2(a) {
    B2 = false;
    G2(a);
    if (!A2) if (null !== h(r2)) A2 = true, I2(J2);
    else {
      var b = h(t2);
      null !== b && K2(H2, b.startTime - a);
    }
  }
  function J2(a, b) {
    A2 = false;
    B2 && (B2 = false, E2(L2), L2 = -1);
    z2 = true;
    var c = y2;
    try {
      G2(b);
      for (v2 = h(r2); null !== v2 && (!(v2.expirationTime > b) || a && !M2()); ) {
        var d = v2.callback;
        if ("function" === typeof d) {
          v2.callback = null;
          y2 = v2.priorityLevel;
          var e = d(v2.expirationTime <= b);
          b = exports.unstable_now();
          "function" === typeof e ? v2.callback = e : v2 === h(r2) && k2(r2);
          G2(b);
        } else k2(r2);
        v2 = h(r2);
      }
      if (null !== v2) var w2 = true;
      else {
        var m2 = h(t2);
        null !== m2 && K2(H2, m2.startTime - b);
        w2 = false;
      }
      return w2;
    } finally {
      v2 = null, y2 = c, z2 = false;
    }
  }
  var N2 = false, O2 = null, L2 = -1, P2 = 5, Q2 = -1;
  function M2() {
    return exports.unstable_now() - Q2 < P2 ? false : true;
  }
  function R2() {
    if (null !== O2) {
      var a = exports.unstable_now();
      Q2 = a;
      var b = true;
      try {
        b = O2(true, a);
      } finally {
        b ? S2() : (N2 = false, O2 = null);
      }
    } else N2 = false;
  }
  var S2;
  if ("function" === typeof F2) S2 = function() {
    F2(R2);
  };
  else if ("undefined" !== typeof MessageChannel) {
    var T2 = new MessageChannel(), U2 = T2.port2;
    T2.port1.onmessage = R2;
    S2 = function() {
      U2.postMessage(null);
    };
  } else S2 = function() {
    D2(R2, 0);
  };
  function I2(a) {
    O2 = a;
    N2 || (N2 = true, S2());
  }
  function K2(a, b) {
    L2 = D2(function() {
      a(exports.unstable_now());
    }, b);
  }
  exports.unstable_IdlePriority = 5;
  exports.unstable_ImmediatePriority = 1;
  exports.unstable_LowPriority = 4;
  exports.unstable_NormalPriority = 3;
  exports.unstable_Profiling = null;
  exports.unstable_UserBlockingPriority = 2;
  exports.unstable_cancelCallback = function(a) {
    a.callback = null;
  };
  exports.unstable_continueExecution = function() {
    A2 || z2 || (A2 = true, I2(J2));
  };
  exports.unstable_forceFrameRate = function(a) {
    0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P2 = 0 < a ? Math.floor(1e3 / a) : 5;
  };
  exports.unstable_getCurrentPriorityLevel = function() {
    return y2;
  };
  exports.unstable_getFirstCallbackNode = function() {
    return h(r2);
  };
  exports.unstable_next = function(a) {
    switch (y2) {
      case 1:
      case 2:
      case 3:
        var b = 3;
        break;
      default:
        b = y2;
    }
    var c = y2;
    y2 = b;
    try {
      return a();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_pauseExecution = function() {
  };
  exports.unstable_requestPaint = function() {
  };
  exports.unstable_runWithPriority = function(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        a = 3;
    }
    var c = y2;
    y2 = a;
    try {
      return b();
    } finally {
      y2 = c;
    }
  };
  exports.unstable_scheduleCallback = function(a, b, c) {
    var d = exports.unstable_now();
    "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
    switch (a) {
      case 1:
        var e = -1;
        break;
      case 2:
        e = 250;
        break;
      case 5:
        e = 1073741823;
        break;
      case 4:
        e = 1e4;
        break;
      default:
        e = 5e3;
    }
    e = c + e;
    a = { id: u2++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
    c > d ? (a.sortIndex = c, f2(t2, a), null === h(r2) && a === h(t2) && (B2 ? (E2(L2), L2 = -1) : B2 = true, K2(H2, c - d))) : (a.sortIndex = e, f2(r2, a), A2 || z2 || (A2 = true, I2(J2)));
    return a;
  };
  exports.unstable_shouldYield = M2;
  exports.unstable_wrapCallback = function(a) {
    var b = y2;
    return function() {
      var c = y2;
      y2 = b;
      try {
        return a.apply(this, arguments);
      } finally {
        y2 = c;
      }
    };
  };
})(scheduler_production_min);
{
  scheduler.exports = scheduler_production_min;
}
var schedulerExports = scheduler.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa = reactExports, ca = schedulerExports;
function p(a) {
  for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
  return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
var da = /* @__PURE__ */ new Set(), ea = {};
function fa(a, b) {
  ha(a, b);
  ha(a + "Capture", b);
}
function ha(a, b) {
  ea[a] = b;
  for (a = 0; a < b.length; a++) da.add(b[a]);
}
var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
function oa(a) {
  if (ja.call(ma, a)) return true;
  if (ja.call(la, a)) return false;
  if (ka.test(a)) return ma[a] = true;
  la[a] = true;
  return false;
}
function pa(a, b, c, d) {
  if (null !== c && 0 === c.type) return false;
  switch (typeof b) {
    case "function":
    case "symbol":
      return true;
    case "boolean":
      if (d) return false;
      if (null !== c) return !c.acceptsBooleans;
      a = a.toLowerCase().slice(0, 5);
      return "data-" !== a && "aria-" !== a;
    default:
      return false;
  }
}
function qa(a, b, c, d) {
  if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
  if (d) return false;
  if (null !== c) switch (c.type) {
    case 3:
      return !b;
    case 4:
      return false === b;
    case 5:
      return isNaN(b);
    case 6:
      return isNaN(b) || 1 > b;
  }
  return false;
}
function v(a, b, c, d, e, f2, g) {
  this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
  this.attributeName = d;
  this.attributeNamespace = e;
  this.mustUseProperty = c;
  this.propertyName = a;
  this.type = b;
  this.sanitizeURL = f2;
  this.removeEmptyString = g;
}
var z = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
  z[a] = new v(a, 0, false, a, null, false, false);
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
  var b = a[0];
  z[b] = new v(b, 1, false, a[1], null, false, false);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
  z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
  z[a] = new v(a, 2, false, a, null, false, false);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
  z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
});
["checked", "multiple", "muted", "selected"].forEach(function(a) {
  z[a] = new v(a, 3, true, a, null, false, false);
});
["capture", "download"].forEach(function(a) {
  z[a] = new v(a, 4, false, a, null, false, false);
});
["cols", "rows", "size", "span"].forEach(function(a) {
  z[a] = new v(a, 6, false, a, null, false, false);
});
["rowSpan", "start"].forEach(function(a) {
  z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
});
var ra = /[\-:]([a-z])/g;
function sa(a) {
  return a[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
  var b = a.replace(
    ra,
    sa
  );
  z[b] = new v(b, 1, false, a, null, false, false);
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
});
["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
  var b = a.replace(ra, sa);
  z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
});
["tabIndex", "crossOrigin"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
});
z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
["src", "href", "action", "formAction"].forEach(function(a) {
  z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
});
function ta(a, b, c, d) {
  var e = z.hasOwnProperty(b) ? z[b] : null;
  if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
}
var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = Symbol.for("react.element"), wa = Symbol.for("react.portal"), ya = Symbol.for("react.fragment"), za = Symbol.for("react.strict_mode"), Aa = Symbol.for("react.profiler"), Ba = Symbol.for("react.provider"), Ca = Symbol.for("react.context"), Da = Symbol.for("react.forward_ref"), Ea = Symbol.for("react.suspense"), Fa = Symbol.for("react.suspense_list"), Ga = Symbol.for("react.memo"), Ha = Symbol.for("react.lazy");
var Ia = Symbol.for("react.offscreen");
var Ja = Symbol.iterator;
function Ka(a) {
  if (null === a || "object" !== typeof a) return null;
  a = Ja && a[Ja] || a["@@iterator"];
  return "function" === typeof a ? a : null;
}
var A = Object.assign, La;
function Ma(a) {
  if (void 0 === La) try {
    throw Error();
  } catch (c) {
    var b = c.stack.trim().match(/\n( *(at )?)/);
    La = b && b[1] || "";
  }
  return "\n" + La + a;
}
var Na = false;
function Oa(a, b) {
  if (!a || Na) return "";
  Na = true;
  var c = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (b) if (b = function() {
      throw Error();
    }, Object.defineProperty(b.prototype, "props", { set: function() {
      throw Error();
    } }), "object" === typeof Reflect && Reflect.construct) {
      try {
        Reflect.construct(b, []);
      } catch (l2) {
        var d = l2;
      }
      Reflect.construct(a, [], b);
    } else {
      try {
        b.call();
      } catch (l2) {
        d = l2;
      }
      a.call(b.prototype);
    }
    else {
      try {
        throw Error();
      } catch (l2) {
        d = l2;
      }
      a();
    }
  } catch (l2) {
    if (l2 && d && "string" === typeof l2.stack) {
      for (var e = l2.stack.split("\n"), f2 = d.stack.split("\n"), g = e.length - 1, h = f2.length - 1; 1 <= g && 0 <= h && e[g] !== f2[h]; ) h--;
      for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f2[h]) {
        if (1 !== g || 1 !== h) {
          do
            if (g--, h--, 0 > h || e[g] !== f2[h]) {
              var k2 = "\n" + e[g].replace(" at new ", " at ");
              a.displayName && k2.includes("<anonymous>") && (k2 = k2.replace("<anonymous>", a.displayName));
              return k2;
            }
          while (1 <= g && 0 <= h);
        }
        break;
      }
    }
  } finally {
    Na = false, Error.prepareStackTrace = c;
  }
  return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
}
function Pa(a) {
  switch (a.tag) {
    case 5:
      return Ma(a.type);
    case 16:
      return Ma("Lazy");
    case 13:
      return Ma("Suspense");
    case 19:
      return Ma("SuspenseList");
    case 0:
    case 2:
    case 15:
      return a = Oa(a.type, false), a;
    case 11:
      return a = Oa(a.type.render, false), a;
    case 1:
      return a = Oa(a.type, true), a;
    default:
      return "";
  }
}
function Qa(a) {
  if (null == a) return null;
  if ("function" === typeof a) return a.displayName || a.name || null;
  if ("string" === typeof a) return a;
  switch (a) {
    case ya:
      return "Fragment";
    case wa:
      return "Portal";
    case Aa:
      return "Profiler";
    case za:
      return "StrictMode";
    case Ea:
      return "Suspense";
    case Fa:
      return "SuspenseList";
  }
  if ("object" === typeof a) switch (a.$$typeof) {
    case Ca:
      return (a.displayName || "Context") + ".Consumer";
    case Ba:
      return (a._context.displayName || "Context") + ".Provider";
    case Da:
      var b = a.render;
      a = a.displayName;
      a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      return a;
    case Ga:
      return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
    case Ha:
      b = a._payload;
      a = a._init;
      try {
        return Qa(a(b));
      } catch (c) {
      }
  }
  return null;
}
function Ra(a) {
  var b = a.type;
  switch (a.tag) {
    case 24:
      return "Cache";
    case 9:
      return (b.displayName || "Context") + ".Consumer";
    case 10:
      return (b._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
    case 7:
      return "Fragment";
    case 5:
      return b;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Qa(b);
    case 8:
      return b === za ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if ("function" === typeof b) return b.displayName || b.name || null;
      if ("string" === typeof b) return b;
  }
  return null;
}
function Sa(a) {
  switch (typeof a) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return a;
    case "object":
      return a;
    default:
      return "";
  }
}
function Ta(a) {
  var b = a.type;
  return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
}
function Ua(a) {
  var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
  if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
    var e = c.get, f2 = c.set;
    Object.defineProperty(a, b, { configurable: true, get: function() {
      return e.call(this);
    }, set: function(a2) {
      d = "" + a2;
      f2.call(this, a2);
    } });
    Object.defineProperty(a, b, { enumerable: c.enumerable });
    return { getValue: function() {
      return d;
    }, setValue: function(a2) {
      d = "" + a2;
    }, stopTracking: function() {
      a._valueTracker = null;
      delete a[b];
    } };
  }
}
function Va(a) {
  a._valueTracker || (a._valueTracker = Ua(a));
}
function Wa(a) {
  if (!a) return false;
  var b = a._valueTracker;
  if (!b) return true;
  var c = b.getValue();
  var d = "";
  a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
  a = d;
  return a !== c ? (b.setValue(a), true) : false;
}
function Xa(a) {
  a = a || ("undefined" !== typeof document ? document : void 0);
  if ("undefined" === typeof a) return null;
  try {
    return a.activeElement || a.body;
  } catch (b) {
    return a.body;
  }
}
function Ya(a, b) {
  var c = b.checked;
  return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
}
function Za(a, b) {
  var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
  c = Sa(null != b.value ? b.value : c);
  a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
}
function ab(a, b) {
  b = b.checked;
  null != b && ta(a, "checked", b, false);
}
function bb(a, b) {
  ab(a, b);
  var c = Sa(b.value), d = b.type;
  if (null != c) if ("number" === d) {
    if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
  } else a.value !== "" + c && (a.value = "" + c);
  else if ("submit" === d || "reset" === d) {
    a.removeAttribute("value");
    return;
  }
  b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
  null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
}
function db(a, b, c) {
  if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
    var d = b.type;
    if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
    b = "" + a._wrapperState.initialValue;
    c || b === a.value || (a.value = b);
    a.defaultValue = b;
  }
  c = a.name;
  "" !== c && (a.name = "");
  a.defaultChecked = !!a._wrapperState.initialChecked;
  "" !== c && (a.name = c);
}
function cb(a, b, c) {
  if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
}
var eb = Array.isArray;
function fb(a, b, c, d) {
  a = a.options;
  if (b) {
    b = {};
    for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
    for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
  } else {
    c = "" + Sa(c);
    b = null;
    for (e = 0; e < a.length; e++) {
      if (a[e].value === c) {
        a[e].selected = true;
        d && (a[e].defaultSelected = true);
        return;
      }
      null !== b || a[e].disabled || (b = a[e]);
    }
    null !== b && (b.selected = true);
  }
}
function gb(a, b) {
  if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
  return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
}
function hb(a, b) {
  var c = b.value;
  if (null == c) {
    c = b.children;
    b = b.defaultValue;
    if (null != c) {
      if (null != b) throw Error(p(92));
      if (eb(c)) {
        if (1 < c.length) throw Error(p(93));
        c = c[0];
      }
      b = c;
    }
    null == b && (b = "");
    c = b;
  }
  a._wrapperState = { initialValue: Sa(c) };
}
function ib(a, b) {
  var c = Sa(b.value), d = Sa(b.defaultValue);
  null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
  null != d && (a.defaultValue = "" + d);
}
function jb(a) {
  var b = a.textContent;
  b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
}
function kb(a) {
  switch (a) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lb(a, b) {
  return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
}
var mb, nb = function(a) {
  return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
    MSApp.execUnsafeLocalFunction(function() {
      return a(b, c, d, e);
    });
  } : a;
}(function(a, b) {
  if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
  else {
    mb = mb || document.createElement("div");
    mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
    for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
    for (; b.firstChild; ) a.appendChild(b.firstChild);
  }
});
function ob(a, b) {
  if (b) {
    var c = a.firstChild;
    if (c && c === a.lastChild && 3 === c.nodeType) {
      c.nodeValue = b;
      return;
    }
  }
  a.textContent = b;
}
var pb = {
  animationIterationCount: true,
  aspectRatio: true,
  borderImageOutset: true,
  borderImageSlice: true,
  borderImageWidth: true,
  boxFlex: true,
  boxFlexGroup: true,
  boxOrdinalGroup: true,
  columnCount: true,
  columns: true,
  flex: true,
  flexGrow: true,
  flexPositive: true,
  flexShrink: true,
  flexNegative: true,
  flexOrder: true,
  gridArea: true,
  gridRow: true,
  gridRowEnd: true,
  gridRowSpan: true,
  gridRowStart: true,
  gridColumn: true,
  gridColumnEnd: true,
  gridColumnSpan: true,
  gridColumnStart: true,
  fontWeight: true,
  lineClamp: true,
  lineHeight: true,
  opacity: true,
  order: true,
  orphans: true,
  tabSize: true,
  widows: true,
  zIndex: true,
  zoom: true,
  fillOpacity: true,
  floodOpacity: true,
  stopOpacity: true,
  strokeDasharray: true,
  strokeDashoffset: true,
  strokeMiterlimit: true,
  strokeOpacity: true,
  strokeWidth: true
}, qb = ["Webkit", "ms", "Moz", "O"];
Object.keys(pb).forEach(function(a) {
  qb.forEach(function(b) {
    b = b + a.charAt(0).toUpperCase() + a.substring(1);
    pb[b] = pb[a];
  });
});
function rb(a, b, c) {
  return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
}
function sb(a, b) {
  a = a.style;
  for (var c in b) if (b.hasOwnProperty(c)) {
    var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
    "float" === c && (c = "cssFloat");
    d ? a.setProperty(c, e) : a[c] = e;
  }
}
var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
function ub(a, b) {
  if (b) {
    if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
    if (null != b.dangerouslySetInnerHTML) {
      if (null != b.children) throw Error(p(60));
      if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
    }
    if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
  }
}
function vb(a, b) {
  if (-1 === a.indexOf("-")) return "string" === typeof b.is;
  switch (a) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
var wb = null;
function xb(a) {
  a = a.target || a.srcElement || window;
  a.correspondingUseElement && (a = a.correspondingUseElement);
  return 3 === a.nodeType ? a.parentNode : a;
}
var yb = null, zb = null, Ab = null;
function Bb(a) {
  if (a = Cb(a)) {
    if ("function" !== typeof yb) throw Error(p(280));
    var b = a.stateNode;
    b && (b = Db(b), yb(a.stateNode, a.type, b));
  }
}
function Eb(a) {
  zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
}
function Fb() {
  if (zb) {
    var a = zb, b = Ab;
    Ab = zb = null;
    Bb(a);
    if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
  }
}
function Gb(a, b) {
  return a(b);
}
function Hb() {
}
var Ib = false;
function Jb(a, b, c) {
  if (Ib) return a(b, c);
  Ib = true;
  try {
    return Gb(a, b, c);
  } finally {
    if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
  }
}
function Kb(a, b) {
  var c = a.stateNode;
  if (null === c) return null;
  var d = Db(c);
  if (null === d) return null;
  c = d[b];
  a: switch (b) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
      a = !d;
      break a;
    default:
      a = false;
  }
  if (a) return null;
  if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
  return c;
}
var Lb = false;
if (ia) try {
  var Mb = {};
  Object.defineProperty(Mb, "passive", { get: function() {
    Lb = true;
  } });
  window.addEventListener("test", Mb, Mb);
  window.removeEventListener("test", Mb, Mb);
} catch (a) {
  Lb = false;
}
function Nb(a, b, c, d, e, f2, g, h, k2) {
  var l2 = Array.prototype.slice.call(arguments, 3);
  try {
    b.apply(c, l2);
  } catch (m2) {
    this.onError(m2);
  }
}
var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
  Ob = true;
  Pb = a;
} };
function Tb(a, b, c, d, e, f2, g, h, k2) {
  Ob = false;
  Pb = null;
  Nb.apply(Sb, arguments);
}
function Ub(a, b, c, d, e, f2, g, h, k2) {
  Tb.apply(this, arguments);
  if (Ob) {
    if (Ob) {
      var l2 = Pb;
      Ob = false;
      Pb = null;
    } else throw Error(p(198));
    Qb || (Qb = true, Rb = l2);
  }
}
function Vb(a) {
  var b = a, c = a;
  if (a.alternate) for (; b.return; ) b = b.return;
  else {
    a = b;
    do
      b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
    while (a);
  }
  return 3 === b.tag ? c : null;
}
function Wb(a) {
  if (13 === a.tag) {
    var b = a.memoizedState;
    null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
    if (null !== b) return b.dehydrated;
  }
  return null;
}
function Xb(a) {
  if (Vb(a) !== a) throw Error(p(188));
}
function Yb(a) {
  var b = a.alternate;
  if (!b) {
    b = Vb(a);
    if (null === b) throw Error(p(188));
    return b !== a ? null : a;
  }
  for (var c = a, d = b; ; ) {
    var e = c.return;
    if (null === e) break;
    var f2 = e.alternate;
    if (null === f2) {
      d = e.return;
      if (null !== d) {
        c = d;
        continue;
      }
      break;
    }
    if (e.child === f2.child) {
      for (f2 = e.child; f2; ) {
        if (f2 === c) return Xb(e), a;
        if (f2 === d) return Xb(e), b;
        f2 = f2.sibling;
      }
      throw Error(p(188));
    }
    if (c.return !== d.return) c = e, d = f2;
    else {
      for (var g = false, h = e.child; h; ) {
        if (h === c) {
          g = true;
          c = e;
          d = f2;
          break;
        }
        if (h === d) {
          g = true;
          d = e;
          c = f2;
          break;
        }
        h = h.sibling;
      }
      if (!g) {
        for (h = f2.child; h; ) {
          if (h === c) {
            g = true;
            c = f2;
            d = e;
            break;
          }
          if (h === d) {
            g = true;
            d = f2;
            c = e;
            break;
          }
          h = h.sibling;
        }
        if (!g) throw Error(p(189));
      }
    }
    if (c.alternate !== d) throw Error(p(190));
  }
  if (3 !== c.tag) throw Error(p(188));
  return c.stateNode.current === c ? a : b;
}
function Zb(a) {
  a = Yb(a);
  return null !== a ? $b(a) : null;
}
function $b(a) {
  if (5 === a.tag || 6 === a.tag) return a;
  for (a = a.child; null !== a; ) {
    var b = $b(a);
    if (null !== b) return b;
    a = a.sibling;
  }
  return null;
}
var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
function mc(a) {
  if (lc && "function" === typeof lc.onCommitFiberRoot) try {
    lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
  } catch (b) {
  }
}
var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
function nc(a) {
  a >>>= 0;
  return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
}
var rc = 64, sc = 4194304;
function tc(a) {
  switch (a & -a) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return a & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return a & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return a;
  }
}
function uc(a, b) {
  var c = a.pendingLanes;
  if (0 === c) return 0;
  var d = 0, e = a.suspendedLanes, f2 = a.pingedLanes, g = c & 268435455;
  if (0 !== g) {
    var h = g & ~e;
    0 !== h ? d = tc(h) : (f2 &= g, 0 !== f2 && (d = tc(f2)));
  } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f2 && (d = tc(f2));
  if (0 === d) return 0;
  if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f2 = b & -b, e >= f2 || 16 === e && 0 !== (f2 & 4194240))) return b;
  0 !== (d & 4) && (d |= c & 16);
  b = a.entangledLanes;
  if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
  return d;
}
function vc(a, b) {
  switch (a) {
    case 1:
    case 2:
    case 4:
      return b + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return b + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function wc(a, b) {
  for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f2 = a.pendingLanes; 0 < f2; ) {
    var g = 31 - oc(f2), h = 1 << g, k2 = e[g];
    if (-1 === k2) {
      if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
    } else k2 <= b && (a.expiredLanes |= h);
    f2 &= ~h;
  }
}
function xc(a) {
  a = a.pendingLanes & -1073741825;
  return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
}
function yc() {
  var a = rc;
  rc <<= 1;
  0 === (rc & 4194240) && (rc = 64);
  return a;
}
function zc(a) {
  for (var b = [], c = 0; 31 > c; c++) b.push(a);
  return b;
}
function Ac(a, b, c) {
  a.pendingLanes |= b;
  536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
  a = a.eventTimes;
  b = 31 - oc(b);
  a[b] = c;
}
function Bc(a, b) {
  var c = a.pendingLanes & ~b;
  a.pendingLanes = b;
  a.suspendedLanes = 0;
  a.pingedLanes = 0;
  a.expiredLanes &= b;
  a.mutableReadLanes &= b;
  a.entangledLanes &= b;
  b = a.entanglements;
  var d = a.eventTimes;
  for (a = a.expirationTimes; 0 < c; ) {
    var e = 31 - oc(c), f2 = 1 << e;
    b[e] = 0;
    d[e] = -1;
    a[e] = -1;
    c &= ~f2;
  }
}
function Cc(a, b) {
  var c = a.entangledLanes |= b;
  for (a = a.entanglements; c; ) {
    var d = 31 - oc(c), e = 1 << d;
    e & b | a[d] & b && (a[d] |= b);
    c &= ~e;
  }
}
var C = 0;
function Dc(a) {
  a &= -a;
  return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
}
var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a, b) {
  switch (a) {
    case "focusin":
    case "focusout":
      Lc = null;
      break;
    case "dragenter":
    case "dragleave":
      Mc = null;
      break;
    case "mouseover":
    case "mouseout":
      Nc = null;
      break;
    case "pointerover":
    case "pointerout":
      Oc.delete(b.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Pc.delete(b.pointerId);
  }
}
function Tc(a, b, c, d, e, f2) {
  if (null === a || a.nativeEvent !== f2) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f2, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
  a.eventSystemFlags |= d;
  b = a.targetContainers;
  null !== e && -1 === b.indexOf(e) && b.push(e);
  return a;
}
function Uc(a, b, c, d, e) {
  switch (b) {
    case "focusin":
      return Lc = Tc(Lc, a, b, c, d, e), true;
    case "dragenter":
      return Mc = Tc(Mc, a, b, c, d, e), true;
    case "mouseover":
      return Nc = Tc(Nc, a, b, c, d, e), true;
    case "pointerover":
      var f2 = e.pointerId;
      Oc.set(f2, Tc(Oc.get(f2) || null, a, b, c, d, e));
      return true;
    case "gotpointercapture":
      return f2 = e.pointerId, Pc.set(f2, Tc(Pc.get(f2) || null, a, b, c, d, e)), true;
  }
  return false;
}
function Vc(a) {
  var b = Wc(a.target);
  if (null !== b) {
    var c = Vb(b);
    if (null !== c) {
      if (b = c.tag, 13 === b) {
        if (b = Wb(c), null !== b) {
          a.blockedOn = b;
          Ic(a.priority, function() {
            Gc(c);
          });
          return;
        }
      } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
        a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
        return;
      }
    }
  }
  a.blockedOn = null;
}
function Xc(a) {
  if (null !== a.blockedOn) return false;
  for (var b = a.targetContainers; 0 < b.length; ) {
    var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
    if (null === c) {
      c = a.nativeEvent;
      var d = new c.constructor(c.type, c);
      wb = d;
      c.target.dispatchEvent(d);
      wb = null;
    } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
    b.shift();
  }
  return true;
}
function Zc(a, b, c) {
  Xc(a) && c.delete(b);
}
function $c() {
  Jc = false;
  null !== Lc && Xc(Lc) && (Lc = null);
  null !== Mc && Xc(Mc) && (Mc = null);
  null !== Nc && Xc(Nc) && (Nc = null);
  Oc.forEach(Zc);
  Pc.forEach(Zc);
}
function ad(a, b) {
  a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
}
function bd(a) {
  function b(b2) {
    return ad(b2, a);
  }
  if (0 < Kc.length) {
    ad(Kc[0], a);
    for (var c = 1; c < Kc.length; c++) {
      var d = Kc[c];
      d.blockedOn === a && (d.blockedOn = null);
    }
  }
  null !== Lc && ad(Lc, a);
  null !== Mc && ad(Mc, a);
  null !== Nc && ad(Nc, a);
  Oc.forEach(b);
  Pc.forEach(b);
  for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
  for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
}
var cd = ua.ReactCurrentBatchConfig, dd = true;
function ed(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 1, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function gd(a, b, c, d) {
  var e = C, f2 = cd.transition;
  cd.transition = null;
  try {
    C = 4, fd(a, b, c, d);
  } finally {
    C = e, cd.transition = f2;
  }
}
function fd(a, b, c, d) {
  if (dd) {
    var e = Yc(a, b, c, d);
    if (null === e) hd(a, b, d, id, c), Sc(a, d);
    else if (Uc(e, a, b, c, d)) d.stopPropagation();
    else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
      for (; null !== e; ) {
        var f2 = Cb(e);
        null !== f2 && Ec(f2);
        f2 = Yc(a, b, c, d);
        null === f2 && hd(a, b, d, id, c);
        if (f2 === e) break;
        e = f2;
      }
      null !== e && d.stopPropagation();
    } else hd(a, b, d, null, c);
  }
}
var id = null;
function Yc(a, b, c, d) {
  id = null;
  a = xb(d);
  a = Wc(a);
  if (null !== a) if (b = Vb(a), null === b) a = null;
  else if (c = b.tag, 13 === c) {
    a = Wb(b);
    if (null !== a) return a;
    a = null;
  } else if (3 === c) {
    if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
    a = null;
  } else b !== a && (a = null);
  id = a;
  return null;
}
function jd(a) {
  switch (a) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (ec()) {
        case fc:
          return 1;
        case gc:
          return 4;
        case hc:
        case ic:
          return 16;
        case jc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var kd = null, ld = null, md = null;
function nd() {
  if (md) return md;
  var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f2 = e.length;
  for (a = 0; a < c && b[a] === e[a]; a++) ;
  var g = c - a;
  for (d = 1; d <= g && b[c - d] === e[f2 - d]; d++) ;
  return md = e.slice(a, 1 < d ? 1 - d : void 0);
}
function od(a) {
  var b = a.keyCode;
  "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
  10 === a && (a = 13);
  return 32 <= a || 13 === a ? a : 0;
}
function pd() {
  return true;
}
function qd() {
  return false;
}
function rd(a) {
  function b(b2, d, e, f2, g) {
    this._reactName = b2;
    this._targetInst = e;
    this.type = d;
    this.nativeEvent = f2;
    this.target = g;
    this.currentTarget = null;
    for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f2) : f2[c]);
    this.isDefaultPrevented = (null != f2.defaultPrevented ? f2.defaultPrevented : false === f2.returnValue) ? pd : qd;
    this.isPropagationStopped = qd;
    return this;
  }
  A(b.prototype, { preventDefault: function() {
    this.defaultPrevented = true;
    var a2 = this.nativeEvent;
    a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
  }, stopPropagation: function() {
    var a2 = this.nativeEvent;
    a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
  }, persist: function() {
  }, isPersistent: pd });
  return b;
}
var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
  return a.timeStamp || Date.now();
}, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
  return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
}, movementX: function(a) {
  if ("movementX" in a) return a.movementX;
  a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
  return wd;
}, movementY: function(a) {
  return "movementY" in a ? a.movementY : xd;
} }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
  return "clipboardData" in a ? a.clipboardData : window.clipboardData;
} }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, Nd = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
}, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Pd(a) {
  var b = this.nativeEvent;
  return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
}
function zd() {
  return Pd;
}
var Qd = A({}, ud, { key: function(a) {
  if (a.key) {
    var b = Md[a.key] || a.key;
    if ("Unidentified" !== b) return b;
  }
  return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
}, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
  return "keypress" === a.type ? od(a) : 0;
}, keyCode: function(a) {
  return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
}, which: function(a) {
  return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
} }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
  deltaX: function(a) {
    return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
  },
  deltaY: function(a) {
    return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
  },
  deltaZ: 0,
  deltaMode: 0
}), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
ia && "documentMode" in document && (be = document.documentMode);
var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
function ge(a, b) {
  switch (a) {
    case "keyup":
      return -1 !== $d.indexOf(b.keyCode);
    case "keydown":
      return 229 !== b.keyCode;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function he(a) {
  a = a.detail;
  return "object" === typeof a && "data" in a ? a.data : null;
}
var ie = false;
function je(a, b) {
  switch (a) {
    case "compositionend":
      return he(b);
    case "keypress":
      if (32 !== b.which) return null;
      fe = true;
      return ee;
    case "textInput":
      return a = b.data, a === ee && fe ? null : a;
    default:
      return null;
  }
}
function ke(a, b) {
  if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
  switch (a) {
    case "paste":
      return null;
    case "keypress":
      if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
        if (b.char && 1 < b.char.length) return b.char;
        if (b.which) return String.fromCharCode(b.which);
      }
      return null;
    case "compositionend":
      return de && "ko" !== b.locale ? null : b.data;
    default:
      return null;
  }
}
var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
function me(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
}
function ne(a, b, c, d) {
  Eb(d);
  b = oe(b, "onChange");
  0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
}
var pe = null, qe = null;
function re(a) {
  se(a, 0);
}
function te(a) {
  var b = ue(a);
  if (Wa(b)) return a;
}
function ve(a, b) {
  if ("change" === a) return b;
}
var we = false;
if (ia) {
  var xe;
  if (ia) {
    var ye = "oninput" in document;
    if (!ye) {
      var ze = document.createElement("div");
      ze.setAttribute("oninput", "return;");
      ye = "function" === typeof ze.oninput;
    }
    xe = ye;
  } else xe = false;
  we = xe && (!document.documentMode || 9 < document.documentMode);
}
function Ae() {
  pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
}
function Be(a) {
  if ("value" === a.propertyName && te(qe)) {
    var b = [];
    ne(b, qe, a, xb(a));
    Jb(re, b);
  }
}
function Ce(a, b, c) {
  "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
}
function De(a) {
  if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
}
function Ee(a, b) {
  if ("click" === a) return te(b);
}
function Fe(a, b) {
  if ("input" === a || "change" === a) return te(b);
}
function Ge(a, b) {
  return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
}
var He = "function" === typeof Object.is ? Object.is : Ge;
function Ie(a, b) {
  if (He(a, b)) return true;
  if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
  var c = Object.keys(a), d = Object.keys(b);
  if (c.length !== d.length) return false;
  for (d = 0; d < c.length; d++) {
    var e = c[d];
    if (!ja.call(b, e) || !He(a[e], b[e])) return false;
  }
  return true;
}
function Je(a) {
  for (; a && a.firstChild; ) a = a.firstChild;
  return a;
}
function Ke(a, b) {
  var c = Je(a);
  a = 0;
  for (var d; c; ) {
    if (3 === c.nodeType) {
      d = a + c.textContent.length;
      if (a <= b && d >= b) return { node: c, offset: b - a };
      a = d;
    }
    a: {
      for (; c; ) {
        if (c.nextSibling) {
          c = c.nextSibling;
          break a;
        }
        c = c.parentNode;
      }
      c = void 0;
    }
    c = Je(c);
  }
}
function Le(a, b) {
  return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
}
function Me() {
  for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
    try {
      var c = "string" === typeof b.contentWindow.location.href;
    } catch (d) {
      c = false;
    }
    if (c) a = b.contentWindow;
    else break;
    b = Xa(a.document);
  }
  return b;
}
function Ne(a) {
  var b = a && a.nodeName && a.nodeName.toLowerCase();
  return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
}
function Oe(a) {
  var b = Me(), c = a.focusedElem, d = a.selectionRange;
  if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
    if (null !== d && Ne(c)) {
      if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
      else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
        a = a.getSelection();
        var e = c.textContent.length, f2 = Math.min(d.start, e);
        d = void 0 === d.end ? f2 : Math.min(d.end, e);
        !a.extend && f2 > d && (e = d, d = f2, f2 = e);
        e = Ke(c, f2);
        var g = Ke(
          c,
          d
        );
        e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f2 > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
      }
    }
    b = [];
    for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
    "function" === typeof c.focus && c.focus();
    for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
  }
}
var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
function Ue(a, b, c) {
  var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
  Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
}
function Ve(a, b) {
  var c = {};
  c[a.toLowerCase()] = b.toLowerCase();
  c["Webkit" + a] = "webkit" + b;
  c["Moz" + a] = "moz" + b;
  return c;
}
var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
function Ze(a) {
  if (Xe[a]) return Xe[a];
  if (!We[a]) return a;
  var b = We[a], c;
  for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
  return a;
}
var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a, b) {
  df.set(a, b);
  fa(b, [a]);
}
for (var gf = 0; gf < ef.length; gf++) {
  var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
  ff(jf, "on" + kf);
}
ff($e, "onAnimationEnd");
ff(af, "onAnimationIteration");
ff(bf, "onAnimationStart");
ff("dblclick", "onDoubleClick");
ff("focusin", "onFocus");
ff("focusout", "onBlur");
ff(cf, "onTransitionEnd");
ha("onMouseEnter", ["mouseout", "mouseover"]);
ha("onMouseLeave", ["mouseout", "mouseover"]);
ha("onPointerEnter", ["pointerout", "pointerover"]);
ha("onPointerLeave", ["pointerout", "pointerover"]);
fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a, b, c) {
  var d = a.type || "unknown-event";
  a.currentTarget = c;
  Ub(d, b, void 0, a);
  a.currentTarget = null;
}
function se(a, b) {
  b = 0 !== (b & 4);
  for (var c = 0; c < a.length; c++) {
    var d = a[c], e = d.event;
    d = d.listeners;
    a: {
      var f2 = void 0;
      if (b) for (var g = d.length - 1; 0 <= g; g--) {
        var h = d[g], k2 = h.instance, l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
      else for (g = 0; g < d.length; g++) {
        h = d[g];
        k2 = h.instance;
        l2 = h.currentTarget;
        h = h.listener;
        if (k2 !== f2 && e.isPropagationStopped()) break a;
        nf(e, h, l2);
        f2 = k2;
      }
    }
  }
  if (Qb) throw a = Rb, Qb = false, Rb = null, a;
}
function D(a, b) {
  var c = b[of];
  void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
  var d = a + "__bubble";
  c.has(d) || (pf(b, a, 2, false), c.add(d));
}
function qf(a, b, c) {
  var d = 0;
  b && (d |= 4);
  pf(c, a, d, b);
}
var rf = "_reactListening" + Math.random().toString(36).slice(2);
function sf(a) {
  if (!a[rf]) {
    a[rf] = true;
    da.forEach(function(b2) {
      "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
    });
    var b = 9 === a.nodeType ? a : a.ownerDocument;
    null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
  }
}
function pf(a, b, c, d) {
  switch (jd(b)) {
    case 1:
      var e = ed;
      break;
    case 4:
      e = gd;
      break;
    default:
      e = fd;
  }
  c = e.bind(null, b, c, a);
  e = void 0;
  !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
  d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
}
function hd(a, b, c, d, e) {
  var f2 = d;
  if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
    if (null === d) return;
    var g = d.tag;
    if (3 === g || 4 === g) {
      var h = d.stateNode.containerInfo;
      if (h === e || 8 === h.nodeType && h.parentNode === e) break;
      if (4 === g) for (g = d.return; null !== g; ) {
        var k2 = g.tag;
        if (3 === k2 || 4 === k2) {
          if (k2 = g.stateNode.containerInfo, k2 === e || 8 === k2.nodeType && k2.parentNode === e) return;
        }
        g = g.return;
      }
      for (; null !== h; ) {
        g = Wc(h);
        if (null === g) return;
        k2 = g.tag;
        if (5 === k2 || 6 === k2) {
          d = f2 = g;
          continue a;
        }
        h = h.parentNode;
      }
    }
    d = d.return;
  }
  Jb(function() {
    var d2 = f2, e2 = xb(c), g2 = [];
    a: {
      var h2 = df.get(a);
      if (void 0 !== h2) {
        var k3 = td, n2 = a;
        switch (a) {
          case "keypress":
            if (0 === od(c)) break a;
          case "keydown":
          case "keyup":
            k3 = Rd;
            break;
          case "focusin":
            n2 = "focus";
            k3 = Fd;
            break;
          case "focusout":
            n2 = "blur";
            k3 = Fd;
            break;
          case "beforeblur":
          case "afterblur":
            k3 = Fd;
            break;
          case "click":
            if (2 === c.button) break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            k3 = Bd;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            k3 = Dd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            k3 = Vd;
            break;
          case $e:
          case af:
          case bf:
            k3 = Hd;
            break;
          case cf:
            k3 = Xd;
            break;
          case "scroll":
            k3 = vd;
            break;
          case "wheel":
            k3 = Zd;
            break;
          case "copy":
          case "cut":
          case "paste":
            k3 = Jd;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            k3 = Td;
        }
        var t2 = 0 !== (b & 4), J2 = !t2 && "scroll" === a, x2 = t2 ? null !== h2 ? h2 + "Capture" : null : h2;
        t2 = [];
        for (var w2 = d2, u2; null !== w2; ) {
          u2 = w2;
          var F2 = u2.stateNode;
          5 === u2.tag && null !== F2 && (u2 = F2, null !== x2 && (F2 = Kb(w2, x2), null != F2 && t2.push(tf(w2, F2, u2))));
          if (J2) break;
          w2 = w2.return;
        }
        0 < t2.length && (h2 = new k3(h2, n2, null, c, e2), g2.push({ event: h2, listeners: t2 }));
      }
    }
    if (0 === (b & 7)) {
      a: {
        h2 = "mouseover" === a || "pointerover" === a;
        k3 = "mouseout" === a || "pointerout" === a;
        if (h2 && c !== wb && (n2 = c.relatedTarget || c.fromElement) && (Wc(n2) || n2[uf])) break a;
        if (k3 || h2) {
          h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
          if (k3) {
            if (n2 = c.relatedTarget || c.toElement, k3 = d2, n2 = n2 ? Wc(n2) : null, null !== n2 && (J2 = Vb(n2), n2 !== J2 || 5 !== n2.tag && 6 !== n2.tag)) n2 = null;
          } else k3 = null, n2 = d2;
          if (k3 !== n2) {
            t2 = Bd;
            F2 = "onMouseLeave";
            x2 = "onMouseEnter";
            w2 = "mouse";
            if ("pointerout" === a || "pointerover" === a) t2 = Td, F2 = "onPointerLeave", x2 = "onPointerEnter", w2 = "pointer";
            J2 = null == k3 ? h2 : ue(k3);
            u2 = null == n2 ? h2 : ue(n2);
            h2 = new t2(F2, w2 + "leave", k3, c, e2);
            h2.target = J2;
            h2.relatedTarget = u2;
            F2 = null;
            Wc(e2) === d2 && (t2 = new t2(x2, w2 + "enter", n2, c, e2), t2.target = u2, t2.relatedTarget = J2, F2 = t2);
            J2 = F2;
            if (k3 && n2) b: {
              t2 = k3;
              x2 = n2;
              w2 = 0;
              for (u2 = t2; u2; u2 = vf(u2)) w2++;
              u2 = 0;
              for (F2 = x2; F2; F2 = vf(F2)) u2++;
              for (; 0 < w2 - u2; ) t2 = vf(t2), w2--;
              for (; 0 < u2 - w2; ) x2 = vf(x2), u2--;
              for (; w2--; ) {
                if (t2 === x2 || null !== x2 && t2 === x2.alternate) break b;
                t2 = vf(t2);
                x2 = vf(x2);
              }
              t2 = null;
            }
            else t2 = null;
            null !== k3 && wf(g2, h2, k3, t2, false);
            null !== n2 && null !== J2 && wf(g2, J2, n2, t2, true);
          }
        }
      }
      a: {
        h2 = d2 ? ue(d2) : window;
        k3 = h2.nodeName && h2.nodeName.toLowerCase();
        if ("select" === k3 || "input" === k3 && "file" === h2.type) var na = ve;
        else if (me(h2)) if (we) na = Fe;
        else {
          na = De;
          var xa = Ce;
        }
        else (k3 = h2.nodeName) && "input" === k3.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
        if (na && (na = na(a, d2))) {
          ne(g2, na, c, e2);
          break a;
        }
        xa && xa(a, h2, d2);
        "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
      }
      xa = d2 ? ue(d2) : window;
      switch (a) {
        case "focusin":
          if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
          break;
        case "focusout":
          Se = Re = Qe = null;
          break;
        case "mousedown":
          Te = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          Te = false;
          Ue(g2, c, e2);
          break;
        case "selectionchange":
          if (Pe) break;
        case "keydown":
        case "keyup":
          Ue(g2, c, e2);
      }
      var $a;
      if (ae) b: {
        switch (a) {
          case "compositionstart":
            var ba = "onCompositionStart";
            break b;
          case "compositionend":
            ba = "onCompositionEnd";
            break b;
          case "compositionupdate":
            ba = "onCompositionUpdate";
            break b;
        }
        ba = void 0;
      }
      else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
      ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
      if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
    }
    se(g2, b);
  });
}
function tf(a, b, c) {
  return { instance: a, listener: b, currentTarget: c };
}
function oe(a, b) {
  for (var c = b + "Capture", d = []; null !== a; ) {
    var e = a, f2 = e.stateNode;
    5 === e.tag && null !== f2 && (e = f2, f2 = Kb(a, c), null != f2 && d.unshift(tf(a, f2, e)), f2 = Kb(a, b), null != f2 && d.push(tf(a, f2, e)));
    a = a.return;
  }
  return d;
}
function vf(a) {
  if (null === a) return null;
  do
    a = a.return;
  while (a && 5 !== a.tag);
  return a ? a : null;
}
function wf(a, b, c, d, e) {
  for (var f2 = b._reactName, g = []; null !== c && c !== d; ) {
    var h = c, k2 = h.alternate, l2 = h.stateNode;
    if (null !== k2 && k2 === d) break;
    5 === h.tag && null !== l2 && (h = l2, e ? (k2 = Kb(c, f2), null != k2 && g.unshift(tf(c, k2, h))) : e || (k2 = Kb(c, f2), null != k2 && g.push(tf(c, k2, h))));
    c = c.return;
  }
  0 !== g.length && a.push({ event: b, listeners: g });
}
var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
function zf(a) {
  return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
}
function Af(a, b, c) {
  b = zf(b);
  if (zf(a) !== b && c) throw Error(p(425));
}
function Bf() {
}
var Cf = null, Df = null;
function Ef(a, b) {
  return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
}
var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
  return Hf.resolve(null).then(a).catch(If);
} : Ff;
function If(a) {
  setTimeout(function() {
    throw a;
  });
}
function Kf(a, b) {
  var c = b, d = 0;
  do {
    var e = c.nextSibling;
    a.removeChild(c);
    if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
      if (0 === d) {
        a.removeChild(e);
        bd(b);
        return;
      }
      d--;
    } else "$" !== c && "$?" !== c && "$!" !== c || d++;
    c = e;
  } while (c);
  bd(b);
}
function Lf(a) {
  for (; null != a; a = a.nextSibling) {
    var b = a.nodeType;
    if (1 === b || 3 === b) break;
    if (8 === b) {
      b = a.data;
      if ("$" === b || "$!" === b || "$?" === b) break;
      if ("/$" === b) return null;
    }
  }
  return a;
}
function Mf(a) {
  a = a.previousSibling;
  for (var b = 0; a; ) {
    if (8 === a.nodeType) {
      var c = a.data;
      if ("$" === c || "$!" === c || "$?" === c) {
        if (0 === b) return a;
        b--;
      } else "/$" === c && b++;
    }
    a = a.previousSibling;
  }
  return null;
}
var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
function Wc(a) {
  var b = a[Of];
  if (b) return b;
  for (var c = a.parentNode; c; ) {
    if (b = c[uf] || c[Of]) {
      c = b.alternate;
      if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
        if (c = a[Of]) return c;
        a = Mf(a);
      }
      return b;
    }
    a = c;
    c = a.parentNode;
  }
  return null;
}
function Cb(a) {
  a = a[Of] || a[uf];
  return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
}
function ue(a) {
  if (5 === a.tag || 6 === a.tag) return a.stateNode;
  throw Error(p(33));
}
function Db(a) {
  return a[Pf] || null;
}
var Sf = [], Tf = -1;
function Uf(a) {
  return { current: a };
}
function E(a) {
  0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
}
function G(a, b) {
  Tf++;
  Sf[Tf] = a.current;
  a.current = b;
}
var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
function Yf(a, b) {
  var c = a.type.contextTypes;
  if (!c) return Vf;
  var d = a.stateNode;
  if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
  var e = {}, f2;
  for (f2 in c) e[f2] = b[f2];
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
  return e;
}
function Zf(a) {
  a = a.childContextTypes;
  return null !== a && void 0 !== a;
}
function $f() {
  E(Wf);
  E(H);
}
function ag(a, b, c) {
  if (H.current !== Vf) throw Error(p(168));
  G(H, b);
  G(Wf, c);
}
function bg(a, b, c) {
  var d = a.stateNode;
  b = b.childContextTypes;
  if ("function" !== typeof d.getChildContext) return c;
  d = d.getChildContext();
  for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
  return A({}, c, d);
}
function cg(a) {
  a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
  Xf = H.current;
  G(H, a);
  G(Wf, Wf.current);
  return true;
}
function dg(a, b, c) {
  var d = a.stateNode;
  if (!d) throw Error(p(169));
  c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
  G(Wf, c);
}
var eg = null, fg = false, gg = false;
function hg(a) {
  null === eg ? eg = [a] : eg.push(a);
}
function ig(a) {
  fg = true;
  hg(a);
}
function jg() {
  if (!gg && null !== eg) {
    gg = true;
    var a = 0, b = C;
    try {
      var c = eg;
      for (C = 1; a < c.length; a++) {
        var d = c[a];
        do
          d = d(true);
        while (null !== d);
      }
      eg = null;
      fg = false;
    } catch (e) {
      throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
    } finally {
      C = b, gg = false;
    }
  }
  return null;
}
var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
function tg(a, b) {
  kg[lg++] = ng;
  kg[lg++] = mg;
  mg = a;
  ng = b;
}
function ug(a, b, c) {
  og[pg++] = rg;
  og[pg++] = sg;
  og[pg++] = qg;
  qg = a;
  var d = rg;
  a = sg;
  var e = 32 - oc(d) - 1;
  d &= ~(1 << e);
  c += 1;
  var f2 = 32 - oc(b) + e;
  if (30 < f2) {
    var g = e - e % 5;
    f2 = (d & (1 << g) - 1).toString(32);
    d >>= g;
    e -= g;
    rg = 1 << 32 - oc(b) + e | c << e | d;
    sg = f2 + a;
  } else rg = 1 << f2 | c << e | d, sg = a;
}
function vg(a) {
  null !== a.return && (tg(a, 1), ug(a, 1, 0));
}
function wg(a) {
  for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
  for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
}
var xg = null, yg = null, I = false, zg = null;
function Ag(a, b) {
  var c = Bg(5, null, null, 0);
  c.elementType = "DELETED";
  c.stateNode = b;
  c.return = a;
  b = a.deletions;
  null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
}
function Cg(a, b) {
  switch (a.tag) {
    case 5:
      var c = a.type;
      b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
      return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
    case 6:
      return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
    case 13:
      return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
    default:
      return false;
  }
}
function Dg(a) {
  return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
}
function Eg(a) {
  if (I) {
    var b = yg;
    if (b) {
      var c = b;
      if (!Cg(a, b)) {
        if (Dg(a)) throw Error(p(418));
        b = Lf(c.nextSibling);
        var d = xg;
        b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
      }
    } else {
      if (Dg(a)) throw Error(p(418));
      a.flags = a.flags & -4097 | 2;
      I = false;
      xg = a;
    }
  }
}
function Fg(a) {
  for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
  xg = a;
}
function Gg(a) {
  if (a !== xg) return false;
  if (!I) return Fg(a), I = true, false;
  var b;
  (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
  if (b && (b = yg)) {
    if (Dg(a)) throw Hg(), Error(p(418));
    for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
  }
  Fg(a);
  if (13 === a.tag) {
    a = a.memoizedState;
    a = null !== a ? a.dehydrated : null;
    if (!a) throw Error(p(317));
    a: {
      a = a.nextSibling;
      for (b = 0; a; ) {
        if (8 === a.nodeType) {
          var c = a.data;
          if ("/$" === c) {
            if (0 === b) {
              yg = Lf(a.nextSibling);
              break a;
            }
            b--;
          } else "$" !== c && "$!" !== c && "$?" !== c || b++;
        }
        a = a.nextSibling;
      }
      yg = null;
    }
  } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
  return true;
}
function Hg() {
  for (var a = yg; a; ) a = Lf(a.nextSibling);
}
function Ig() {
  yg = xg = null;
  I = false;
}
function Jg(a) {
  null === zg ? zg = [a] : zg.push(a);
}
var Kg = ua.ReactCurrentBatchConfig;
function Lg(a, b, c) {
  a = c.ref;
  if (null !== a && "function" !== typeof a && "object" !== typeof a) {
    if (c._owner) {
      c = c._owner;
      if (c) {
        if (1 !== c.tag) throw Error(p(309));
        var d = c.stateNode;
      }
      if (!d) throw Error(p(147, a));
      var e = d, f2 = "" + a;
      if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f2) return b.ref;
      b = function(a2) {
        var b2 = e.refs;
        null === a2 ? delete b2[f2] : b2[f2] = a2;
      };
      b._stringRef = f2;
      return b;
    }
    if ("string" !== typeof a) throw Error(p(284));
    if (!c._owner) throw Error(p(290, a));
  }
  return a;
}
function Mg(a, b) {
  a = Object.prototype.toString.call(b);
  throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
}
function Ng(a) {
  var b = a._init;
  return b(a._payload);
}
function Og(a) {
  function b(b2, c2) {
    if (a) {
      var d2 = b2.deletions;
      null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
    }
  }
  function c(c2, d2) {
    if (!a) return null;
    for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
    return null;
  }
  function d(a2, b2) {
    for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
    return a2;
  }
  function e(a2, b2) {
    a2 = Pg(a2, b2);
    a2.index = 0;
    a2.sibling = null;
    return a2;
  }
  function f2(b2, c2, d2) {
    b2.index = d2;
    if (!a) return b2.flags |= 1048576, c2;
    d2 = b2.alternate;
    if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
    b2.flags |= 2;
    return c2;
  }
  function g(b2) {
    a && null === b2.alternate && (b2.flags |= 2);
    return b2;
  }
  function h(a2, b2, c2, d2) {
    if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function k2(a2, b2, c2, d2) {
    var f3 = c2.type;
    if (f3 === ya) return m2(a2, b2, c2.props.children, d2, c2.key);
    if (null !== b2 && (b2.elementType === f3 || "object" === typeof f3 && null !== f3 && f3.$$typeof === Ha && Ng(f3) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
    d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
    d2.ref = Lg(a2, b2, c2);
    d2.return = a2;
    return d2;
  }
  function l2(a2, b2, c2, d2) {
    if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
    b2 = e(b2, c2.children || []);
    b2.return = a2;
    return b2;
  }
  function m2(a2, b2, c2, d2, f3) {
    if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f3), b2.return = a2, b2;
    b2 = e(b2, c2);
    b2.return = a2;
    return b2;
  }
  function q2(a2, b2, c2) {
    if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
    if ("object" === typeof b2 && null !== b2) {
      switch (b2.$$typeof) {
        case va:
          return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
        case wa:
          return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
        case Ha:
          var d2 = b2._init;
          return q2(a2, d2(b2._payload), c2);
      }
      if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
      Mg(a2, b2);
    }
    return null;
  }
  function r2(a2, b2, c2, d2) {
    var e2 = null !== b2 ? b2.key : null;
    if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
    if ("object" === typeof c2 && null !== c2) {
      switch (c2.$$typeof) {
        case va:
          return c2.key === e2 ? k2(a2, b2, c2, d2) : null;
        case wa:
          return c2.key === e2 ? l2(a2, b2, c2, d2) : null;
        case Ha:
          return e2 = c2._init, r2(
            a2,
            b2,
            e2(c2._payload),
            d2
          );
      }
      if (eb(c2) || Ka(c2)) return null !== e2 ? null : m2(a2, b2, c2, d2, null);
      Mg(a2, c2);
    }
    return null;
  }
  function y2(a2, b2, c2, d2, e2) {
    if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
    if ("object" === typeof d2 && null !== d2) {
      switch (d2.$$typeof) {
        case va:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k2(b2, a2, d2, e2);
        case wa:
          return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l2(b2, a2, d2, e2);
        case Ha:
          var f3 = d2._init;
          return y2(a2, b2, c2, f3(d2._payload), e2);
      }
      if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m2(b2, a2, d2, e2, null);
      Mg(b2, d2);
    }
    return null;
  }
  function n2(e2, g2, h2, k3) {
    for (var l3 = null, m3 = null, u2 = g2, w2 = g2 = 0, x2 = null; null !== u2 && w2 < h2.length; w2++) {
      u2.index > w2 ? (x2 = u2, u2 = null) : x2 = u2.sibling;
      var n3 = r2(e2, u2, h2[w2], k3);
      if (null === n3) {
        null === u2 && (u2 = x2);
        break;
      }
      a && u2 && null === n3.alternate && b(e2, u2);
      g2 = f2(n3, g2, w2);
      null === m3 ? l3 = n3 : m3.sibling = n3;
      m3 = n3;
      u2 = x2;
    }
    if (w2 === h2.length) return c(e2, u2), I && tg(e2, w2), l3;
    if (null === u2) {
      for (; w2 < h2.length; w2++) u2 = q2(e2, h2[w2], k3), null !== u2 && (g2 = f2(u2, g2, w2), null === m3 ? l3 = u2 : m3.sibling = u2, m3 = u2);
      I && tg(e2, w2);
      return l3;
    }
    for (u2 = d(e2, u2); w2 < h2.length; w2++) x2 = y2(u2, e2, w2, h2[w2], k3), null !== x2 && (a && null !== x2.alternate && u2.delete(null === x2.key ? w2 : x2.key), g2 = f2(x2, g2, w2), null === m3 ? l3 = x2 : m3.sibling = x2, m3 = x2);
    a && u2.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function t2(e2, g2, h2, k3) {
    var l3 = Ka(h2);
    if ("function" !== typeof l3) throw Error(p(150));
    h2 = l3.call(h2);
    if (null == h2) throw Error(p(151));
    for (var u2 = l3 = null, m3 = g2, w2 = g2 = 0, x2 = null, n3 = h2.next(); null !== m3 && !n3.done; w2++, n3 = h2.next()) {
      m3.index > w2 ? (x2 = m3, m3 = null) : x2 = m3.sibling;
      var t3 = r2(e2, m3, n3.value, k3);
      if (null === t3) {
        null === m3 && (m3 = x2);
        break;
      }
      a && m3 && null === t3.alternate && b(e2, m3);
      g2 = f2(t3, g2, w2);
      null === u2 ? l3 = t3 : u2.sibling = t3;
      u2 = t3;
      m3 = x2;
    }
    if (n3.done) return c(
      e2,
      m3
    ), I && tg(e2, w2), l3;
    if (null === m3) {
      for (; !n3.done; w2++, n3 = h2.next()) n3 = q2(e2, n3.value, k3), null !== n3 && (g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
      I && tg(e2, w2);
      return l3;
    }
    for (m3 = d(e2, m3); !n3.done; w2++, n3 = h2.next()) n3 = y2(m3, e2, w2, n3.value, k3), null !== n3 && (a && null !== n3.alternate && m3.delete(null === n3.key ? w2 : n3.key), g2 = f2(n3, g2, w2), null === u2 ? l3 = n3 : u2.sibling = n3, u2 = n3);
    a && m3.forEach(function(a2) {
      return b(e2, a2);
    });
    I && tg(e2, w2);
    return l3;
  }
  function J2(a2, d2, f3, h2) {
    "object" === typeof f3 && null !== f3 && f3.type === ya && null === f3.key && (f3 = f3.props.children);
    if ("object" === typeof f3 && null !== f3) {
      switch (f3.$$typeof) {
        case va:
          a: {
            for (var k3 = f3.key, l3 = d2; null !== l3; ) {
              if (l3.key === k3) {
                k3 = f3.type;
                if (k3 === ya) {
                  if (7 === l3.tag) {
                    c(a2, l3.sibling);
                    d2 = e(l3, f3.props.children);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                } else if (l3.elementType === k3 || "object" === typeof k3 && null !== k3 && k3.$$typeof === Ha && Ng(k3) === l3.type) {
                  c(a2, l3.sibling);
                  d2 = e(l3, f3.props);
                  d2.ref = Lg(a2, l3, f3);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                }
                c(a2, l3);
                break;
              } else b(a2, l3);
              l3 = l3.sibling;
            }
            f3.type === ya ? (d2 = Tg(f3.props.children, a2.mode, h2, f3.key), d2.return = a2, a2 = d2) : (h2 = Rg(f3.type, f3.key, f3.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f3), h2.return = a2, a2 = h2);
          }
          return g(a2);
        case wa:
          a: {
            for (l3 = f3.key; null !== d2; ) {
              if (d2.key === l3) if (4 === d2.tag && d2.stateNode.containerInfo === f3.containerInfo && d2.stateNode.implementation === f3.implementation) {
                c(a2, d2.sibling);
                d2 = e(d2, f3.children || []);
                d2.return = a2;
                a2 = d2;
                break a;
              } else {
                c(a2, d2);
                break;
              }
              else b(a2, d2);
              d2 = d2.sibling;
            }
            d2 = Sg(f3, a2.mode, h2);
            d2.return = a2;
            a2 = d2;
          }
          return g(a2);
        case Ha:
          return l3 = f3._init, J2(a2, d2, l3(f3._payload), h2);
      }
      if (eb(f3)) return n2(a2, d2, f3, h2);
      if (Ka(f3)) return t2(a2, d2, f3, h2);
      Mg(a2, f3);
    }
    return "string" === typeof f3 && "" !== f3 || "number" === typeof f3 ? (f3 = "" + f3, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f3), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f3, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
  }
  return J2;
}
var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
function $g() {
  Zg = Yg = Xg = null;
}
function ah(a) {
  var b = Wg.current;
  E(Wg);
  a._currentValue = b;
}
function bh(a, b, c) {
  for (; null !== a; ) {
    var d = a.alternate;
    (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
    if (a === c) break;
    a = a.return;
  }
}
function ch(a, b) {
  Xg = a;
  Zg = Yg = null;
  a = a.dependencies;
  null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
}
function eh(a) {
  var b = a._currentValue;
  if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
    if (null === Xg) throw Error(p(308));
    Yg = a;
    Xg.dependencies = { lanes: 0, firstContext: a };
  } else Yg = Yg.next = a;
  return b;
}
var fh = null;
function gh(a) {
  null === fh ? fh = [a] : fh.push(a);
}
function hh(a, b, c, d) {
  var e = b.interleaved;
  null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
  b.interleaved = c;
  return ih(a, d);
}
function ih(a, b) {
  a.lanes |= b;
  var c = a.alternate;
  null !== c && (c.lanes |= b);
  c = a;
  for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
  return 3 === c.tag ? c.stateNode : null;
}
var jh = false;
function kh(a) {
  a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
}
function lh(a, b) {
  a = a.updateQueue;
  b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
}
function mh(a, b) {
  return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
}
function nh(a, b, c) {
  var d = a.updateQueue;
  if (null === d) return null;
  d = d.shared;
  if (0 !== (K & 2)) {
    var e = d.pending;
    null === e ? b.next = b : (b.next = e.next, e.next = b);
    d.pending = b;
    return ih(a, c);
  }
  e = d.interleaved;
  null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
  d.interleaved = b;
  return ih(a, c);
}
function oh(a, b, c) {
  b = b.updateQueue;
  if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
function ph(a, b) {
  var c = a.updateQueue, d = a.alternate;
  if (null !== d && (d = d.updateQueue, c === d)) {
    var e = null, f2 = null;
    c = c.firstBaseUpdate;
    if (null !== c) {
      do {
        var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
        null === f2 ? e = f2 = g : f2 = f2.next = g;
        c = c.next;
      } while (null !== c);
      null === f2 ? e = f2 = b : f2 = f2.next = b;
    } else e = f2 = b;
    c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f2, shared: d.shared, effects: d.effects };
    a.updateQueue = c;
    return;
  }
  a = c.lastBaseUpdate;
  null === a ? c.firstBaseUpdate = b : a.next = b;
  c.lastBaseUpdate = b;
}
function qh(a, b, c, d) {
  var e = a.updateQueue;
  jh = false;
  var f2 = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
  if (null !== h) {
    e.shared.pending = null;
    var k2 = h, l2 = k2.next;
    k2.next = null;
    null === g ? f2 = l2 : g.next = l2;
    g = k2;
    var m2 = a.alternate;
    null !== m2 && (m2 = m2.updateQueue, h = m2.lastBaseUpdate, h !== g && (null === h ? m2.firstBaseUpdate = l2 : h.next = l2, m2.lastBaseUpdate = k2));
  }
  if (null !== f2) {
    var q2 = e.baseState;
    g = 0;
    m2 = l2 = k2 = null;
    h = f2;
    do {
      var r2 = h.lane, y2 = h.eventTime;
      if ((d & r2) === r2) {
        null !== m2 && (m2 = m2.next = {
          eventTime: y2,
          lane: 0,
          tag: h.tag,
          payload: h.payload,
          callback: h.callback,
          next: null
        });
        a: {
          var n2 = a, t2 = h;
          r2 = b;
          y2 = c;
          switch (t2.tag) {
            case 1:
              n2 = t2.payload;
              if ("function" === typeof n2) {
                q2 = n2.call(y2, q2, r2);
                break a;
              }
              q2 = n2;
              break a;
            case 3:
              n2.flags = n2.flags & -65537 | 128;
            case 0:
              n2 = t2.payload;
              r2 = "function" === typeof n2 ? n2.call(y2, q2, r2) : n2;
              if (null === r2 || void 0 === r2) break a;
              q2 = A({}, q2, r2);
              break a;
            case 2:
              jh = true;
          }
        }
        null !== h.callback && 0 !== h.lane && (a.flags |= 64, r2 = e.effects, null === r2 ? e.effects = [h] : r2.push(h));
      } else y2 = { eventTime: y2, lane: r2, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m2 ? (l2 = m2 = y2, k2 = q2) : m2 = m2.next = y2, g |= r2;
      h = h.next;
      if (null === h) if (h = e.shared.pending, null === h) break;
      else r2 = h, h = r2.next, r2.next = null, e.lastBaseUpdate = r2, e.shared.pending = null;
    } while (1);
    null === m2 && (k2 = q2);
    e.baseState = k2;
    e.firstBaseUpdate = l2;
    e.lastBaseUpdate = m2;
    b = e.shared.interleaved;
    if (null !== b) {
      e = b;
      do
        g |= e.lane, e = e.next;
      while (e !== b);
    } else null === f2 && (e.shared.lanes = 0);
    rh |= g;
    a.lanes = g;
    a.memoizedState = q2;
  }
}
function sh(a, b, c) {
  a = b.effects;
  b.effects = null;
  if (null !== a) for (b = 0; b < a.length; b++) {
    var d = a[b], e = d.callback;
    if (null !== e) {
      d.callback = null;
      d = c;
      if ("function" !== typeof e) throw Error(p(191, e));
      e.call(d);
    }
  }
}
var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
function xh(a) {
  if (a === th) throw Error(p(174));
  return a;
}
function yh(a, b) {
  G(wh, b);
  G(vh, a);
  G(uh, th);
  a = b.nodeType;
  switch (a) {
    case 9:
    case 11:
      b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
      break;
    default:
      a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
  }
  E(uh);
  G(uh, b);
}
function zh() {
  E(uh);
  E(vh);
  E(wh);
}
function Ah(a) {
  xh(wh.current);
  var b = xh(uh.current);
  var c = lb(b, a.type);
  b !== c && (G(vh, a), G(uh, c));
}
function Bh(a) {
  vh.current === a && (E(uh), E(vh));
}
var L = Uf(0);
function Ch(a) {
  for (var b = a; null !== b; ) {
    if (13 === b.tag) {
      var c = b.memoizedState;
      if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
    } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
      if (0 !== (b.flags & 128)) return b;
    } else if (null !== b.child) {
      b.child.return = b;
      b = b.child;
      continue;
    }
    if (b === a) break;
    for (; null === b.sibling; ) {
      if (null === b.return || b.return === a) return null;
      b = b.return;
    }
    b.sibling.return = b.return;
    b = b.sibling;
  }
  return null;
}
var Dh = [];
function Eh() {
  for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
  Dh.length = 0;
}
var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
function P() {
  throw Error(p(321));
}
function Mh(a, b) {
  if (null === b) return false;
  for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
  return true;
}
function Nh(a, b, c, d, e, f2) {
  Hh = f2;
  M = b;
  b.memoizedState = null;
  b.updateQueue = null;
  b.lanes = 0;
  Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
  a = c(d, e);
  if (Jh) {
    f2 = 0;
    do {
      Jh = false;
      Kh = 0;
      if (25 <= f2) throw Error(p(301));
      f2 += 1;
      O = N = null;
      b.updateQueue = null;
      Fh.current = Qh;
      a = c(d, e);
    } while (Jh);
  }
  Fh.current = Rh;
  b = null !== N && null !== N.next;
  Hh = 0;
  O = N = M = null;
  Ih = false;
  if (b) throw Error(p(300));
  return a;
}
function Sh() {
  var a = 0 !== Kh;
  Kh = 0;
  return a;
}
function Th() {
  var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  null === O ? M.memoizedState = O = a : O = O.next = a;
  return O;
}
function Uh() {
  if (null === N) {
    var a = M.alternate;
    a = null !== a ? a.memoizedState : null;
  } else a = N.next;
  var b = null === O ? M.memoizedState : O.next;
  if (null !== b) O = b, N = a;
  else {
    if (null === a) throw Error(p(310));
    N = a;
    a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
  }
  return O;
}
function Vh(a, b) {
  return "function" === typeof b ? b(a) : b;
}
function Wh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = N, e = d.baseQueue, f2 = c.pending;
  if (null !== f2) {
    if (null !== e) {
      var g = e.next;
      e.next = f2.next;
      f2.next = g;
    }
    d.baseQueue = e = f2;
    c.pending = null;
  }
  if (null !== e) {
    f2 = e.next;
    d = d.baseState;
    var h = g = null, k2 = null, l2 = f2;
    do {
      var m2 = l2.lane;
      if ((Hh & m2) === m2) null !== k2 && (k2 = k2.next = { lane: 0, action: l2.action, hasEagerState: l2.hasEagerState, eagerState: l2.eagerState, next: null }), d = l2.hasEagerState ? l2.eagerState : a(d, l2.action);
      else {
        var q2 = {
          lane: m2,
          action: l2.action,
          hasEagerState: l2.hasEagerState,
          eagerState: l2.eagerState,
          next: null
        };
        null === k2 ? (h = k2 = q2, g = d) : k2 = k2.next = q2;
        M.lanes |= m2;
        rh |= m2;
      }
      l2 = l2.next;
    } while (null !== l2 && l2 !== f2);
    null === k2 ? g = d : k2.next = h;
    He(d, b.memoizedState) || (dh = true);
    b.memoizedState = d;
    b.baseState = g;
    b.baseQueue = k2;
    c.lastRenderedState = d;
  }
  a = c.interleaved;
  if (null !== a) {
    e = a;
    do
      f2 = e.lane, M.lanes |= f2, rh |= f2, e = e.next;
    while (e !== a);
  } else null === e && (c.lanes = 0);
  return [b.memoizedState, c.dispatch];
}
function Xh(a) {
  var b = Uh(), c = b.queue;
  if (null === c) throw Error(p(311));
  c.lastRenderedReducer = a;
  var d = c.dispatch, e = c.pending, f2 = b.memoizedState;
  if (null !== e) {
    c.pending = null;
    var g = e = e.next;
    do
      f2 = a(f2, g.action), g = g.next;
    while (g !== e);
    He(f2, b.memoizedState) || (dh = true);
    b.memoizedState = f2;
    null === b.baseQueue && (b.baseState = f2);
    c.lastRenderedState = f2;
  }
  return [f2, d];
}
function Yh() {
}
function Zh(a, b) {
  var c = M, d = Uh(), e = b(), f2 = !He(d.memoizedState, e);
  f2 && (d.memoizedState = e, dh = true);
  d = d.queue;
  $h(ai.bind(null, c, d, a), [a]);
  if (d.getSnapshot !== b || f2 || null !== O && O.memoizedState.tag & 1) {
    c.flags |= 2048;
    bi(9, ci.bind(null, c, d, e, b), void 0, null);
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(c, b, e);
  }
  return e;
}
function di(a, b, c) {
  a.flags |= 16384;
  a = { getSnapshot: b, value: c };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
}
function ci(a, b, c, d) {
  b.value = c;
  b.getSnapshot = d;
  ei(b) && fi(a);
}
function ai(a, b, c) {
  return c(function() {
    ei(b) && fi(a);
  });
}
function ei(a) {
  var b = a.getSnapshot;
  a = a.value;
  try {
    var c = b();
    return !He(a, c);
  } catch (d) {
    return true;
  }
}
function fi(a) {
  var b = ih(a, 1);
  null !== b && gi(b, a, 1, -1);
}
function hi(a) {
  var b = Th();
  "function" === typeof a && (a = a());
  b.memoizedState = b.baseState = a;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
  b.queue = a;
  a = a.dispatch = ii.bind(null, M, a);
  return [b.memoizedState, a];
}
function bi(a, b, c, d) {
  a = { tag: a, create: b, destroy: c, deps: d, next: null };
  b = M.updateQueue;
  null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
  return a;
}
function ji() {
  return Uh().memoizedState;
}
function ki(a, b, c, d) {
  var e = Th();
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
}
function li(a, b, c, d) {
  var e = Uh();
  d = void 0 === d ? null : d;
  var f2 = void 0;
  if (null !== N) {
    var g = N.memoizedState;
    f2 = g.destroy;
    if (null !== d && Mh(d, g.deps)) {
      e.memoizedState = bi(b, c, f2, d);
      return;
    }
  }
  M.flags |= a;
  e.memoizedState = bi(1 | b, c, f2, d);
}
function mi(a, b) {
  return ki(8390656, 8, a, b);
}
function $h(a, b) {
  return li(2048, 8, a, b);
}
function ni(a, b) {
  return li(4, 2, a, b);
}
function oi(a, b) {
  return li(4, 4, a, b);
}
function pi(a, b) {
  if ("function" === typeof b) return a = a(), b(a), function() {
    b(null);
  };
  if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
    b.current = null;
  };
}
function qi(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return li(4, 4, pi.bind(null, b, a), c);
}
function ri() {
}
function si(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  c.memoizedState = [a, b];
  return a;
}
function ti(a, b) {
  var c = Uh();
  b = void 0 === b ? null : b;
  var d = c.memoizedState;
  if (null !== d && null !== b && Mh(b, d[1])) return d[0];
  a = a();
  c.memoizedState = [a, b];
  return a;
}
function ui(a, b, c) {
  if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
  He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
  return b;
}
function vi(a, b) {
  var c = C;
  C = 0 !== c && 4 > c ? c : 4;
  a(true);
  var d = Gh.transition;
  Gh.transition = {};
  try {
    a(false), b();
  } finally {
    C = c, Gh.transition = d;
  }
}
function wi() {
  return Uh().memoizedState;
}
function xi(a, b, c) {
  var d = yi(a);
  c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, c);
  else if (c = hh(a, b, c, d), null !== c) {
    var e = R();
    gi(c, a, d, e);
    Bi(c, b, d);
  }
}
function ii(a, b, c) {
  var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
  if (zi(a)) Ai(b, e);
  else {
    var f2 = a.alternate;
    if (0 === a.lanes && (null === f2 || 0 === f2.lanes) && (f2 = b.lastRenderedReducer, null !== f2)) try {
      var g = b.lastRenderedState, h = f2(g, c);
      e.hasEagerState = true;
      e.eagerState = h;
      if (He(h, g)) {
        var k2 = b.interleaved;
        null === k2 ? (e.next = e, gh(b)) : (e.next = k2.next, k2.next = e);
        b.interleaved = e;
        return;
      }
    } catch (l2) {
    } finally {
    }
    c = hh(a, b, e, d);
    null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
  }
}
function zi(a) {
  var b = a.alternate;
  return a === M || null !== b && b === M;
}
function Ai(a, b) {
  Jh = Ih = true;
  var c = a.pending;
  null === c ? b.next = b : (b.next = c.next, c.next = b);
  a.pending = b;
}
function Bi(a, b, c) {
  if (0 !== (c & 4194240)) {
    var d = b.lanes;
    d &= a.pendingLanes;
    c |= d;
    b.lanes = c;
    Cc(a, c);
  }
}
var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
  Th().memoizedState = [a, void 0 === b ? null : b];
  return a;
}, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
  c = null !== c && void 0 !== c ? c.concat([a]) : null;
  return ki(
    4194308,
    4,
    pi.bind(null, b, a),
    c
  );
}, useLayoutEffect: function(a, b) {
  return ki(4194308, 4, a, b);
}, useInsertionEffect: function(a, b) {
  return ki(4, 2, a, b);
}, useMemo: function(a, b) {
  var c = Th();
  b = void 0 === b ? null : b;
  a = a();
  c.memoizedState = [a, b];
  return a;
}, useReducer: function(a, b, c) {
  var d = Th();
  b = void 0 !== c ? c(b) : b;
  d.memoizedState = d.baseState = b;
  a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
  d.queue = a;
  a = a.dispatch = xi.bind(null, M, a);
  return [d.memoizedState, a];
}, useRef: function(a) {
  var b = Th();
  a = { current: a };
  return b.memoizedState = a;
}, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
  return Th().memoizedState = a;
}, useTransition: function() {
  var a = hi(false), b = a[0];
  a = vi.bind(null, a[1]);
  Th().memoizedState = a;
  return [b, a];
}, useMutableSource: function() {
}, useSyncExternalStore: function(a, b, c) {
  var d = M, e = Th();
  if (I) {
    if (void 0 === c) throw Error(p(407));
    c = c();
  } else {
    c = b();
    if (null === Q) throw Error(p(349));
    0 !== (Hh & 30) || di(d, b, c);
  }
  e.memoizedState = c;
  var f2 = { value: c, getSnapshot: b };
  e.queue = f2;
  mi(ai.bind(
    null,
    d,
    f2,
    a
  ), [a]);
  d.flags |= 2048;
  bi(9, ci.bind(null, d, f2, c, b), void 0, null);
  return c;
}, useId: function() {
  var a = Th(), b = Q.identifierPrefix;
  if (I) {
    var c = sg;
    var d = rg;
    c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
    b = ":" + b + "R" + c;
    c = Kh++;
    0 < c && (b += "H" + c.toString(32));
    b += ":";
  } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
  return a.memoizedState = b;
}, unstable_isNewReconciler: false }, Ph = {
  readContext: eh,
  useCallback: si,
  useContext: eh,
  useEffect: $h,
  useImperativeHandle: qi,
  useInsertionEffect: ni,
  useLayoutEffect: oi,
  useMemo: ti,
  useReducer: Wh,
  useRef: ji,
  useState: function() {
    return Wh(Vh);
  },
  useDebugValue: ri,
  useDeferredValue: function(a) {
    var b = Uh();
    return ui(b, N.memoizedState, a);
  },
  useTransition: function() {
    var a = Wh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  },
  useMutableSource: Yh,
  useSyncExternalStore: Zh,
  useId: wi,
  unstable_isNewReconciler: false
}, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
  return Xh(Vh);
}, useDebugValue: ri, useDeferredValue: function(a) {
  var b = Uh();
  return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
}, useTransition: function() {
  var a = Xh(Vh)[0], b = Uh().memoizedState;
  return [a, b];
}, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
function Ci(a, b) {
  if (a && a.defaultProps) {
    b = A({}, b);
    a = a.defaultProps;
    for (var c in a) void 0 === b[c] && (b[c] = a[c]);
    return b;
  }
  return b;
}
function Di(a, b, c, d) {
  b = a.memoizedState;
  c = c(d, b);
  c = null === c || void 0 === c ? b : A({}, b, c);
  a.memoizedState = c;
  0 === a.lanes && (a.updateQueue.baseState = c);
}
var Ei = { isMounted: function(a) {
  return (a = a._reactInternals) ? Vb(a) === a : false;
}, enqueueSetState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueReplaceState: function(a, b, c) {
  a = a._reactInternals;
  var d = R(), e = yi(a), f2 = mh(d, e);
  f2.tag = 1;
  f2.payload = b;
  void 0 !== c && null !== c && (f2.callback = c);
  b = nh(a, f2, e);
  null !== b && (gi(b, a, e, d), oh(b, a, e));
}, enqueueForceUpdate: function(a, b) {
  a = a._reactInternals;
  var c = R(), d = yi(a), e = mh(c, d);
  e.tag = 2;
  void 0 !== b && null !== b && (e.callback = b);
  b = nh(a, e, d);
  null !== b && (gi(b, a, d, c), oh(b, a, d));
} };
function Fi(a, b, c, d, e, f2, g) {
  a = a.stateNode;
  return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f2, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f2) : true;
}
function Gi(a, b, c) {
  var d = false, e = Vf;
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? f2 = eh(f2) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f2 = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
  b = new b(c, f2);
  a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
  b.updater = Ei;
  a.stateNode = b;
  b._reactInternals = a;
  d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f2);
  return b;
}
function Hi(a, b, c, d) {
  a = b.state;
  "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
  "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
  b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
}
function Ii(a, b, c, d) {
  var e = a.stateNode;
  e.props = c;
  e.state = a.memoizedState;
  e.refs = {};
  kh(a);
  var f2 = b.contextType;
  "object" === typeof f2 && null !== f2 ? e.context = eh(f2) : (f2 = Zf(b) ? Xf : H.current, e.context = Yf(a, f2));
  e.state = a.memoizedState;
  f2 = b.getDerivedStateFromProps;
  "function" === typeof f2 && (Di(a, b, f2, c), e.state = a.memoizedState);
  "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
  "function" === typeof e.componentDidMount && (a.flags |= 4194308);
}
function Ji(a, b) {
  try {
    var c = "", d = b;
    do
      c += Pa(d), d = d.return;
    while (d);
    var e = c;
  } catch (f2) {
    e = "\nError generating stack: " + f2.message + "\n" + f2.stack;
  }
  return { value: a, source: b, stack: e, digest: null };
}
function Ki(a, b, c) {
  return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
}
function Li(a, b) {
  try {
    console.error(b.value);
  } catch (c) {
    setTimeout(function() {
      throw c;
    });
  }
}
var Mi = "function" === typeof WeakMap ? WeakMap : Map;
function Ni(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  c.payload = { element: null };
  var d = b.value;
  c.callback = function() {
    Oi || (Oi = true, Pi = d);
    Li(a, b);
  };
  return c;
}
function Qi(a, b, c) {
  c = mh(-1, c);
  c.tag = 3;
  var d = a.type.getDerivedStateFromError;
  if ("function" === typeof d) {
    var e = b.value;
    c.payload = function() {
      return d(e);
    };
    c.callback = function() {
      Li(a, b);
    };
  }
  var f2 = a.stateNode;
  null !== f2 && "function" === typeof f2.componentDidCatch && (c.callback = function() {
    Li(a, b);
    "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
    var c2 = b.stack;
    this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
  });
  return c;
}
function Si(a, b, c) {
  var d = a.pingCache;
  if (null === d) {
    d = a.pingCache = new Mi();
    var e = /* @__PURE__ */ new Set();
    d.set(b, e);
  } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
  e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
}
function Ui(a) {
  do {
    var b;
    if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
    if (b) return a;
    a = a.return;
  } while (null !== a);
  return null;
}
function Vi(a, b, c, d, e) {
  if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
  a.flags |= 65536;
  a.lanes = e;
  return a;
}
var Wi = ua.ReactCurrentOwner, dh = false;
function Xi(a, b, c, d) {
  b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
}
function Yi(a, b, c, d, e) {
  c = c.render;
  var f2 = b.ref;
  ch(b, e);
  d = Nh(a, b, c, d, f2, e);
  c = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && c && vg(b);
  b.flags |= 1;
  Xi(a, b, d, e);
  return b.child;
}
function $i(a, b, c, d, e) {
  if (null === a) {
    var f2 = c.type;
    if ("function" === typeof f2 && !aj(f2) && void 0 === f2.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f2, bj(a, b, f2, d, e);
    a = Rg(c.type, null, d, b, b.mode, e);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  f2 = a.child;
  if (0 === (a.lanes & e)) {
    var g = f2.memoizedProps;
    c = c.compare;
    c = null !== c ? c : Ie;
    if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
  }
  b.flags |= 1;
  a = Pg(f2, d);
  a.ref = b.ref;
  a.return = b;
  return b.child = a;
}
function bj(a, b, c, d, e) {
  if (null !== a) {
    var f2 = a.memoizedProps;
    if (Ie(f2, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f2, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
    else return b.lanes = a.lanes, Zi(a, b, e);
  }
  return cj(a, b, c, d, e);
}
function dj(a, b, c) {
  var d = b.pendingProps, e = d.children, f2 = null !== a ? a.memoizedState : null;
  if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
  else {
    if (0 === (c & 1073741824)) return a = null !== f2 ? f2.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
    b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
    d = null !== f2 ? f2.baseLanes : c;
    G(ej, fj);
    fj |= d;
  }
  else null !== f2 ? (d = f2.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
  Xi(a, b, e, c);
  return b.child;
}
function gj(a, b) {
  var c = b.ref;
  if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
}
function cj(a, b, c, d, e) {
  var f2 = Zf(c) ? Xf : H.current;
  f2 = Yf(b, f2);
  ch(b, e);
  c = Nh(a, b, c, d, f2, e);
  d = Sh();
  if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
  I && d && vg(b);
  b.flags |= 1;
  Xi(a, b, c, e);
  return b.child;
}
function hj(a, b, c, d, e) {
  if (Zf(c)) {
    var f2 = true;
    cg(b);
  } else f2 = false;
  ch(b, e);
  if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
  else if (null === a) {
    var g = b.stateNode, h = b.memoizedProps;
    g.props = h;
    var k2 = g.context, l2 = c.contextType;
    "object" === typeof l2 && null !== l2 ? l2 = eh(l2) : (l2 = Zf(c) ? Xf : H.current, l2 = Yf(b, l2));
    var m2 = c.getDerivedStateFromProps, q2 = "function" === typeof m2 || "function" === typeof g.getSnapshotBeforeUpdate;
    q2 || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k2 !== l2) && Hi(b, g, d, l2);
    jh = false;
    var r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    k2 = b.memoizedState;
    h !== d || r2 !== k2 || Wf.current || jh ? ("function" === typeof m2 && (Di(b, c, m2, d), k2 = b.memoizedState), (h = jh || Fi(b, c, h, d, r2, k2, l2)) ? (q2 || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k2), g.props = d, g.state = k2, g.context = l2, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
  } else {
    g = b.stateNode;
    lh(a, b);
    h = b.memoizedProps;
    l2 = b.type === b.elementType ? h : Ci(b.type, h);
    g.props = l2;
    q2 = b.pendingProps;
    r2 = g.context;
    k2 = c.contextType;
    "object" === typeof k2 && null !== k2 ? k2 = eh(k2) : (k2 = Zf(c) ? Xf : H.current, k2 = Yf(b, k2));
    var y2 = c.getDerivedStateFromProps;
    (m2 = "function" === typeof y2 || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q2 || r2 !== k2) && Hi(b, g, d, k2);
    jh = false;
    r2 = b.memoizedState;
    g.state = r2;
    qh(b, d, g, e);
    var n2 = b.memoizedState;
    h !== q2 || r2 !== n2 || Wf.current || jh ? ("function" === typeof y2 && (Di(b, c, y2, d), n2 = b.memoizedState), (l2 = jh || Fi(b, c, l2, d, r2, n2, k2) || false) ? (m2 || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n2, k2), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n2, k2)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n2), g.props = d, g.state = n2, g.context = k2, d = l2) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r2 === a.memoizedState || (b.flags |= 1024), d = false);
  }
  return jj(a, b, c, d, f2, e);
}
function jj(a, b, c, d, e, f2) {
  gj(a, b);
  var g = 0 !== (b.flags & 128);
  if (!d && !g) return e && dg(b, c, false), Zi(a, b, f2);
  d = b.stateNode;
  Wi.current = b;
  var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
  b.flags |= 1;
  null !== a && g ? (b.child = Ug(b, a.child, null, f2), b.child = Ug(b, null, h, f2)) : Xi(a, b, h, f2);
  b.memoizedState = d.state;
  e && dg(b, c, true);
  return b.child;
}
function kj(a) {
  var b = a.stateNode;
  b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
  yh(a, b.containerInfo);
}
function lj(a, b, c, d, e) {
  Ig();
  Jg(e);
  b.flags |= 256;
  Xi(a, b, c, d);
  return b.child;
}
var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
function nj(a) {
  return { baseLanes: a, cachePool: null, transitions: null };
}
function oj(a, b, c) {
  var d = b.pendingProps, e = L.current, f2 = false, g = 0 !== (b.flags & 128), h;
  (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
  if (h) f2 = true, b.flags &= -129;
  else if (null === a || null !== a.memoizedState) e |= 1;
  G(L, e & 1);
  if (null === a) {
    Eg(b);
    a = b.memoizedState;
    if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
    g = d.children;
    a = d.fallback;
    return f2 ? (d = b.mode, f2 = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f2 ? (f2.childLanes = 0, f2.pendingProps = g) : f2 = pj(g, d, 0, null), a = Tg(a, d, c, null), f2.return = b, a.return = b, f2.sibling = a, b.child = f2, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
  }
  e = a.memoizedState;
  if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
  if (f2) {
    f2 = d.fallback;
    g = b.mode;
    e = a.child;
    h = e.sibling;
    var k2 = { mode: "hidden", children: d.children };
    0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k2, b.deletions = null) : (d = Pg(e, k2), d.subtreeFlags = e.subtreeFlags & 14680064);
    null !== h ? f2 = Pg(h, f2) : (f2 = Tg(f2, g, c, null), f2.flags |= 2);
    f2.return = b;
    d.return = b;
    d.sibling = f2;
    b.child = d;
    d = f2;
    f2 = b.child;
    g = a.child.memoizedState;
    g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
    f2.memoizedState = g;
    f2.childLanes = a.childLanes & ~c;
    b.memoizedState = mj;
    return d;
  }
  f2 = a.child;
  a = f2.sibling;
  d = Pg(f2, { mode: "visible", children: d.children });
  0 === (b.mode & 1) && (d.lanes = c);
  d.return = b;
  d.sibling = null;
  null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
  b.child = d;
  b.memoizedState = null;
  return d;
}
function qj(a, b) {
  b = pj({ mode: "visible", children: b }, a.mode, 0, null);
  b.return = a;
  return a.child = b;
}
function sj(a, b, c, d) {
  null !== d && Jg(d);
  Ug(b, a.child, null, c);
  a = qj(b, b.pendingProps.children);
  a.flags |= 2;
  b.memoizedState = null;
  return a;
}
function rj(a, b, c, d, e, f2, g) {
  if (c) {
    if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
    if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
    f2 = d.fallback;
    e = b.mode;
    d = pj({ mode: "visible", children: d.children }, e, 0, null);
    f2 = Tg(f2, e, g, null);
    f2.flags |= 2;
    d.return = b;
    f2.return = b;
    d.sibling = f2;
    b.child = d;
    0 !== (b.mode & 1) && Ug(b, a.child, null, g);
    b.child.memoizedState = nj(g);
    b.memoizedState = mj;
    return f2;
  }
  if (0 === (b.mode & 1)) return sj(a, b, g, null);
  if ("$!" === e.data) {
    d = e.nextSibling && e.nextSibling.dataset;
    if (d) var h = d.dgst;
    d = h;
    f2 = Error(p(419));
    d = Ki(f2, d, void 0);
    return sj(a, b, g, d);
  }
  h = 0 !== (g & a.childLanes);
  if (dh || h) {
    d = Q;
    if (null !== d) {
      switch (g & -g) {
        case 4:
          e = 2;
          break;
        case 16:
          e = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          e = 32;
          break;
        case 536870912:
          e = 268435456;
          break;
        default:
          e = 0;
      }
      e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
      0 !== e && e !== f2.retryLane && (f2.retryLane = e, ih(a, e), gi(d, a, e, -1));
    }
    tj();
    d = Ki(Error(p(421)));
    return sj(a, b, g, d);
  }
  if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
  a = f2.treeContext;
  yg = Lf(e.nextSibling);
  xg = b;
  I = true;
  zg = null;
  null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
  b = qj(b, d.children);
  b.flags |= 4096;
  return b;
}
function vj(a, b, c) {
  a.lanes |= b;
  var d = a.alternate;
  null !== d && (d.lanes |= b);
  bh(a.return, b, c);
}
function wj(a, b, c, d, e) {
  var f2 = a.memoizedState;
  null === f2 ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f2.isBackwards = b, f2.rendering = null, f2.renderingStartTime = 0, f2.last = d, f2.tail = c, f2.tailMode = e);
}
function xj(a, b, c) {
  var d = b.pendingProps, e = d.revealOrder, f2 = d.tail;
  Xi(a, b, d.children, c);
  d = L.current;
  if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
  else {
    if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
      if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
      else if (19 === a.tag) vj(a, c, b);
      else if (null !== a.child) {
        a.child.return = a;
        a = a.child;
        continue;
      }
      if (a === b) break a;
      for (; null === a.sibling; ) {
        if (null === a.return || a.return === b) break a;
        a = a.return;
      }
      a.sibling.return = a.return;
      a = a.sibling;
    }
    d &= 1;
  }
  G(L, d);
  if (0 === (b.mode & 1)) b.memoizedState = null;
  else switch (e) {
    case "forwards":
      c = b.child;
      for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
      c = e;
      null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
      wj(b, false, e, c, f2);
      break;
    case "backwards":
      c = null;
      e = b.child;
      for (b.child = null; null !== e; ) {
        a = e.alternate;
        if (null !== a && null === Ch(a)) {
          b.child = e;
          break;
        }
        a = e.sibling;
        e.sibling = c;
        c = e;
        e = a;
      }
      wj(b, true, c, null, f2);
      break;
    case "together":
      wj(b, false, null, null, void 0);
      break;
    default:
      b.memoizedState = null;
  }
  return b.child;
}
function ij(a, b) {
  0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
}
function Zi(a, b, c) {
  null !== a && (b.dependencies = a.dependencies);
  rh |= b.lanes;
  if (0 === (c & b.childLanes)) return null;
  if (null !== a && b.child !== a.child) throw Error(p(153));
  if (null !== b.child) {
    a = b.child;
    c = Pg(a, a.pendingProps);
    b.child = c;
    for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
    c.sibling = null;
  }
  return b.child;
}
function yj(a, b, c) {
  switch (b.tag) {
    case 3:
      kj(b);
      Ig();
      break;
    case 5:
      Ah(b);
      break;
    case 1:
      Zf(b.type) && cg(b);
      break;
    case 4:
      yh(b, b.stateNode.containerInfo);
      break;
    case 10:
      var d = b.type._context, e = b.memoizedProps.value;
      G(Wg, d._currentValue);
      d._currentValue = e;
      break;
    case 13:
      d = b.memoizedState;
      if (null !== d) {
        if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
        if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
        G(L, L.current & 1);
        a = Zi(a, b, c);
        return null !== a ? a.sibling : null;
      }
      G(L, L.current & 1);
      break;
    case 19:
      d = 0 !== (c & b.childLanes);
      if (0 !== (a.flags & 128)) {
        if (d) return xj(a, b, c);
        b.flags |= 128;
      }
      e = b.memoizedState;
      null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
      G(L, L.current);
      if (d) break;
      else return null;
    case 22:
    case 23:
      return b.lanes = 0, dj(a, b, c);
  }
  return Zi(a, b, c);
}
var zj, Aj, Bj, Cj;
zj = function(a, b) {
  for (var c = b.child; null !== c; ) {
    if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
    else if (4 !== c.tag && null !== c.child) {
      c.child.return = c;
      c = c.child;
      continue;
    }
    if (c === b) break;
    for (; null === c.sibling; ) {
      if (null === c.return || c.return === b) return;
      c = c.return;
    }
    c.sibling.return = c.return;
    c = c.sibling;
  }
};
Aj = function() {
};
Bj = function(a, b, c, d) {
  var e = a.memoizedProps;
  if (e !== d) {
    a = b.stateNode;
    xh(uh.current);
    var f2 = null;
    switch (c) {
      case "input":
        e = Ya(a, e);
        d = Ya(a, d);
        f2 = [];
        break;
      case "select":
        e = A({}, e, { value: void 0 });
        d = A({}, d, { value: void 0 });
        f2 = [];
        break;
      case "textarea":
        e = gb(a, e);
        d = gb(a, d);
        f2 = [];
        break;
      default:
        "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
    }
    ub(c, d);
    var g;
    c = null;
    for (l2 in e) if (!d.hasOwnProperty(l2) && e.hasOwnProperty(l2) && null != e[l2]) if ("style" === l2) {
      var h = e[l2];
      for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
    } else "dangerouslySetInnerHTML" !== l2 && "children" !== l2 && "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && "autoFocus" !== l2 && (ea.hasOwnProperty(l2) ? f2 || (f2 = []) : (f2 = f2 || []).push(l2, null));
    for (l2 in d) {
      var k2 = d[l2];
      h = null != e ? e[l2] : void 0;
      if (d.hasOwnProperty(l2) && k2 !== h && (null != k2 || null != h)) if ("style" === l2) if (h) {
        for (g in h) !h.hasOwnProperty(g) || k2 && k2.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
        for (g in k2) k2.hasOwnProperty(g) && h[g] !== k2[g] && (c || (c = {}), c[g] = k2[g]);
      } else c || (f2 || (f2 = []), f2.push(
        l2,
        c
      )), c = k2;
      else "dangerouslySetInnerHTML" === l2 ? (k2 = k2 ? k2.__html : void 0, h = h ? h.__html : void 0, null != k2 && h !== k2 && (f2 = f2 || []).push(l2, k2)) : "children" === l2 ? "string" !== typeof k2 && "number" !== typeof k2 || (f2 = f2 || []).push(l2, "" + k2) : "suppressContentEditableWarning" !== l2 && "suppressHydrationWarning" !== l2 && (ea.hasOwnProperty(l2) ? (null != k2 && "onScroll" === l2 && D("scroll", a), f2 || h === k2 || (f2 = [])) : (f2 = f2 || []).push(l2, k2));
    }
    c && (f2 = f2 || []).push("style", c);
    var l2 = f2;
    if (b.updateQueue = l2) b.flags |= 4;
  }
};
Cj = function(a, b, c, d) {
  c !== d && (b.flags |= 4);
};
function Dj(a, b) {
  if (!I) switch (a.tailMode) {
    case "hidden":
      b = a.tail;
      for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
      null === c ? a.tail = null : c.sibling = null;
      break;
    case "collapsed":
      c = a.tail;
      for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
      null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
  }
}
function S(a) {
  var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
  if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
  else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
  a.subtreeFlags |= d;
  a.childLanes = c;
  return b;
}
function Ej(a, b, c) {
  var d = b.pendingProps;
  wg(b);
  switch (b.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return S(b), null;
    case 1:
      return Zf(b.type) && $f(), S(b), null;
    case 3:
      d = b.stateNode;
      zh();
      E(Wf);
      E(H);
      Eh();
      d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
      if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
      Aj(a, b);
      S(b);
      return null;
    case 5:
      Bh(b);
      var e = xh(wh.current);
      c = b.type;
      if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      else {
        if (!d) {
          if (null === b.stateNode) throw Error(p(166));
          S(b);
          return null;
        }
        a = xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.type;
          var f2 = b.memoizedProps;
          d[Of] = b;
          d[Pf] = f2;
          a = 0 !== (b.mode & 1);
          switch (c) {
            case "dialog":
              D("cancel", d);
              D("close", d);
              break;
            case "iframe":
            case "object":
            case "embed":
              D("load", d);
              break;
            case "video":
            case "audio":
              for (e = 0; e < lf.length; e++) D(lf[e], d);
              break;
            case "source":
              D("error", d);
              break;
            case "img":
            case "image":
            case "link":
              D(
                "error",
                d
              );
              D("load", d);
              break;
            case "details":
              D("toggle", d);
              break;
            case "input":
              Za(d, f2);
              D("invalid", d);
              break;
            case "select":
              d._wrapperState = { wasMultiple: !!f2.multiple };
              D("invalid", d);
              break;
            case "textarea":
              hb(d, f2), D("invalid", d);
          }
          ub(c, f2);
          e = null;
          for (var g in f2) if (f2.hasOwnProperty(g)) {
            var h = f2[g];
            "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f2.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f2.suppressHydrationWarning && Af(
              d.textContent,
              h,
              a
            ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
          }
          switch (c) {
            case "input":
              Va(d);
              db(d, f2, true);
              break;
            case "textarea":
              Va(d);
              jb(d);
              break;
            case "select":
            case "option":
              break;
            default:
              "function" === typeof f2.onClick && (d.onclick = Bf);
          }
          d = e;
          b.updateQueue = d;
          null !== d && (b.flags |= 4);
        } else {
          g = 9 === e.nodeType ? e : e.ownerDocument;
          "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
          "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
          a[Of] = b;
          a[Pf] = d;
          zj(a, b, false, false);
          b.stateNode = a;
          a: {
            g = vb(c, d);
            switch (c) {
              case "dialog":
                D("cancel", a);
                D("close", a);
                e = d;
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", a);
                e = d;
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], a);
                e = d;
                break;
              case "source":
                D("error", a);
                e = d;
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  a
                );
                D("load", a);
                e = d;
                break;
              case "details":
                D("toggle", a);
                e = d;
                break;
              case "input":
                Za(a, d);
                e = Ya(a, d);
                D("invalid", a);
                break;
              case "option":
                e = d;
                break;
              case "select":
                a._wrapperState = { wasMultiple: !!d.multiple };
                e = A({}, d, { value: void 0 });
                D("invalid", a);
                break;
              case "textarea":
                hb(a, d);
                e = gb(a, d);
                D("invalid", a);
                break;
              default:
                e = d;
            }
            ub(c, e);
            h = e;
            for (f2 in h) if (h.hasOwnProperty(f2)) {
              var k2 = h[f2];
              "style" === f2 ? sb(a, k2) : "dangerouslySetInnerHTML" === f2 ? (k2 = k2 ? k2.__html : void 0, null != k2 && nb(a, k2)) : "children" === f2 ? "string" === typeof k2 ? ("textarea" !== c || "" !== k2) && ob(a, k2) : "number" === typeof k2 && ob(a, "" + k2) : "suppressContentEditableWarning" !== f2 && "suppressHydrationWarning" !== f2 && "autoFocus" !== f2 && (ea.hasOwnProperty(f2) ? null != k2 && "onScroll" === f2 && D("scroll", a) : null != k2 && ta(a, f2, k2, g));
            }
            switch (c) {
              case "input":
                Va(a);
                db(a, d, false);
                break;
              case "textarea":
                Va(a);
                jb(a);
                break;
              case "option":
                null != d.value && a.setAttribute("value", "" + Sa(d.value));
                break;
              case "select":
                a.multiple = !!d.multiple;
                f2 = d.value;
                null != f2 ? fb(a, !!d.multiple, f2, false) : null != d.defaultValue && fb(
                  a,
                  !!d.multiple,
                  d.defaultValue,
                  true
                );
                break;
              default:
                "function" === typeof e.onClick && (a.onclick = Bf);
            }
            switch (c) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                d = !!d.autoFocus;
                break a;
              case "img":
                d = true;
                break a;
              default:
                d = false;
            }
          }
          d && (b.flags |= 4);
        }
        null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
      }
      S(b);
      return null;
    case 6:
      if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
      else {
        if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
        c = xh(wh.current);
        xh(uh.current);
        if (Gg(b)) {
          d = b.stateNode;
          c = b.memoizedProps;
          d[Of] = b;
          if (f2 = d.nodeValue !== c) {
            if (a = xg, null !== a) switch (a.tag) {
              case 3:
                Af(d.nodeValue, c, 0 !== (a.mode & 1));
                break;
              case 5:
                true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
            }
          }
          f2 && (b.flags |= 4);
        } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
      }
      S(b);
      return null;
    case 13:
      E(L);
      d = b.memoizedState;
      if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
        if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f2 = false;
        else if (f2 = Gg(b), null !== d && null !== d.dehydrated) {
          if (null === a) {
            if (!f2) throw Error(p(318));
            f2 = b.memoizedState;
            f2 = null !== f2 ? f2.dehydrated : null;
            if (!f2) throw Error(p(317));
            f2[Of] = b;
          } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
          S(b);
          f2 = false;
        } else null !== zg && (Fj(zg), zg = null), f2 = true;
        if (!f2) return b.flags & 65536 ? b : null;
      }
      if (0 !== (b.flags & 128)) return b.lanes = c, b;
      d = null !== d;
      d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
      null !== b.updateQueue && (b.flags |= 4);
      S(b);
      return null;
    case 4:
      return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
    case 10:
      return ah(b.type._context), S(b), null;
    case 17:
      return Zf(b.type) && $f(), S(b), null;
    case 19:
      E(L);
      f2 = b.memoizedState;
      if (null === f2) return S(b), null;
      d = 0 !== (b.flags & 128);
      g = f2.rendering;
      if (null === g) if (d) Dj(f2, false);
      else {
        if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
          g = Ch(a);
          if (null !== g) {
            b.flags |= 128;
            Dj(f2, false);
            d = g.updateQueue;
            null !== d && (b.updateQueue = d, b.flags |= 4);
            b.subtreeFlags = 0;
            d = c;
            for (c = b.child; null !== c; ) f2 = c, a = d, f2.flags &= 14680066, g = f2.alternate, null === g ? (f2.childLanes = 0, f2.lanes = a, f2.child = null, f2.subtreeFlags = 0, f2.memoizedProps = null, f2.memoizedState = null, f2.updateQueue = null, f2.dependencies = null, f2.stateNode = null) : (f2.childLanes = g.childLanes, f2.lanes = g.lanes, f2.child = g.child, f2.subtreeFlags = 0, f2.deletions = null, f2.memoizedProps = g.memoizedProps, f2.memoizedState = g.memoizedState, f2.updateQueue = g.updateQueue, f2.type = g.type, a = g.dependencies, f2.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
            G(L, L.current & 1 | 2);
            return b.child;
          }
          a = a.sibling;
        }
        null !== f2.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
      }
      else {
        if (!d) if (a = Ch(g), null !== a) {
          if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f2, true), null === f2.tail && "hidden" === f2.tailMode && !g.alternate && !I) return S(b), null;
        } else 2 * B() - f2.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f2, false), b.lanes = 4194304);
        f2.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f2.last, null !== c ? c.sibling = g : b.child = g, f2.last = g);
      }
      if (null !== f2.tail) return b = f2.tail, f2.rendering = b, f2.tail = b.sibling, f2.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
      S(b);
      return null;
    case 22:
    case 23:
      return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(p(156, b.tag));
}
function Ij(a, b) {
  wg(b);
  switch (b.tag) {
    case 1:
      return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 3:
      return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
    case 5:
      return Bh(b), null;
    case 13:
      E(L);
      a = b.memoizedState;
      if (null !== a && null !== a.dehydrated) {
        if (null === b.alternate) throw Error(p(340));
        Ig();
      }
      a = b.flags;
      return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
    case 19:
      return E(L), null;
    case 4:
      return zh(), null;
    case 10:
      return ah(b.type._context), null;
    case 22:
    case 23:
      return Hj(), null;
    case 24:
      return null;
    default:
      return null;
  }
}
var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
function Lj(a, b) {
  var c = a.ref;
  if (null !== c) if ("function" === typeof c) try {
    c(null);
  } catch (d) {
    W(a, b, d);
  }
  else c.current = null;
}
function Mj(a, b, c) {
  try {
    c();
  } catch (d) {
    W(a, b, d);
  }
}
var Nj = false;
function Oj(a, b) {
  Cf = dd;
  a = Me();
  if (Ne(a)) {
    if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
    else a: {
      c = (c = a.ownerDocument) && c.defaultView || window;
      var d = c.getSelection && c.getSelection();
      if (d && 0 !== d.rangeCount) {
        c = d.anchorNode;
        var e = d.anchorOffset, f2 = d.focusNode;
        d = d.focusOffset;
        try {
          c.nodeType, f2.nodeType;
        } catch (F2) {
          c = null;
          break a;
        }
        var g = 0, h = -1, k2 = -1, l2 = 0, m2 = 0, q2 = a, r2 = null;
        b: for (; ; ) {
          for (var y2; ; ) {
            q2 !== c || 0 !== e && 3 !== q2.nodeType || (h = g + e);
            q2 !== f2 || 0 !== d && 3 !== q2.nodeType || (k2 = g + d);
            3 === q2.nodeType && (g += q2.nodeValue.length);
            if (null === (y2 = q2.firstChild)) break;
            r2 = q2;
            q2 = y2;
          }
          for (; ; ) {
            if (q2 === a) break b;
            r2 === c && ++l2 === e && (h = g);
            r2 === f2 && ++m2 === d && (k2 = g);
            if (null !== (y2 = q2.nextSibling)) break;
            q2 = r2;
            r2 = q2.parentNode;
          }
          q2 = y2;
        }
        c = -1 === h || -1 === k2 ? null : { start: h, end: k2 };
      } else c = null;
    }
    c = c || { start: 0, end: 0 };
  } else c = null;
  Df = { focusedElem: a, selectionRange: c };
  dd = false;
  for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
  else for (; null !== V; ) {
    b = V;
    try {
      var n2 = b.alternate;
      if (0 !== (b.flags & 1024)) switch (b.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (null !== n2) {
            var t2 = n2.memoizedProps, J2 = n2.memoizedState, x2 = b.stateNode, w2 = x2.getSnapshotBeforeUpdate(b.elementType === b.type ? t2 : Ci(b.type, t2), J2);
            x2.__reactInternalSnapshotBeforeUpdate = w2;
          }
          break;
        case 3:
          var u2 = b.stateNode.containerInfo;
          1 === u2.nodeType ? u2.textContent = "" : 9 === u2.nodeType && u2.documentElement && u2.removeChild(u2.documentElement);
          break;
        case 5:
        case 6:
        case 4:
        case 17:
          break;
        default:
          throw Error(p(163));
      }
    } catch (F2) {
      W(b, b.return, F2);
    }
    a = b.sibling;
    if (null !== a) {
      a.return = b.return;
      V = a;
      break;
    }
    V = b.return;
  }
  n2 = Nj;
  Nj = false;
  return n2;
}
function Pj(a, b, c) {
  var d = b.updateQueue;
  d = null !== d ? d.lastEffect : null;
  if (null !== d) {
    var e = d = d.next;
    do {
      if ((e.tag & a) === a) {
        var f2 = e.destroy;
        e.destroy = void 0;
        void 0 !== f2 && Mj(b, c, f2);
      }
      e = e.next;
    } while (e !== d);
  }
}
function Qj(a, b) {
  b = b.updateQueue;
  b = null !== b ? b.lastEffect : null;
  if (null !== b) {
    var c = b = b.next;
    do {
      if ((c.tag & a) === a) {
        var d = c.create;
        c.destroy = d();
      }
      c = c.next;
    } while (c !== b);
  }
}
function Rj(a) {
  var b = a.ref;
  if (null !== b) {
    var c = a.stateNode;
    switch (a.tag) {
      case 5:
        a = c;
        break;
      default:
        a = c;
    }
    "function" === typeof b ? b(a) : b.current = a;
  }
}
function Sj(a) {
  var b = a.alternate;
  null !== b && (a.alternate = null, Sj(b));
  a.child = null;
  a.deletions = null;
  a.sibling = null;
  5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
  a.stateNode = null;
  a.return = null;
  a.dependencies = null;
  a.memoizedProps = null;
  a.memoizedState = null;
  a.pendingProps = null;
  a.stateNode = null;
  a.updateQueue = null;
}
function Tj(a) {
  return 5 === a.tag || 3 === a.tag || 4 === a.tag;
}
function Uj(a) {
  a: for (; ; ) {
    for (; null === a.sibling; ) {
      if (null === a.return || Tj(a.return)) return null;
      a = a.return;
    }
    a.sibling.return = a.return;
    for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
      if (a.flags & 2) continue a;
      if (null === a.child || 4 === a.tag) continue a;
      else a.child.return = a, a = a.child;
    }
    if (!(a.flags & 2)) return a.stateNode;
  }
}
function Vj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
  else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
}
function Wj(a, b, c) {
  var d = a.tag;
  if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
  else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
}
var X = null, Xj = false;
function Yj(a, b, c) {
  for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
}
function Zj(a, b, c) {
  if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
    lc.onCommitFiberUnmount(kc, c);
  } catch (h) {
  }
  switch (c.tag) {
    case 5:
      U || Lj(c, b);
    case 6:
      var d = X, e = Xj;
      X = null;
      Yj(a, b, c);
      X = d;
      Xj = e;
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
      break;
    case 18:
      null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
      break;
    case 4:
      d = X;
      e = Xj;
      X = c.stateNode.containerInfo;
      Xj = true;
      Yj(a, b, c);
      X = d;
      Xj = e;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
        e = d = d.next;
        do {
          var f2 = e, g = f2.destroy;
          f2 = f2.tag;
          void 0 !== g && (0 !== (f2 & 2) ? Mj(c, b, g) : 0 !== (f2 & 4) && Mj(c, b, g));
          e = e.next;
        } while (e !== d);
      }
      Yj(a, b, c);
      break;
    case 1:
      if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
        d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
      } catch (h) {
        W(c, b, h);
      }
      Yj(a, b, c);
      break;
    case 21:
      Yj(a, b, c);
      break;
    case 22:
      c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
      break;
    default:
      Yj(a, b, c);
  }
}
function ak(a) {
  var b = a.updateQueue;
  if (null !== b) {
    a.updateQueue = null;
    var c = a.stateNode;
    null === c && (c = a.stateNode = new Kj());
    b.forEach(function(b2) {
      var d = bk.bind(null, a, b2);
      c.has(b2) || (c.add(b2), b2.then(d, d));
    });
  }
}
function ck(a, b) {
  var c = b.deletions;
  if (null !== c) for (var d = 0; d < c.length; d++) {
    var e = c[d];
    try {
      var f2 = a, g = b, h = g;
      a: for (; null !== h; ) {
        switch (h.tag) {
          case 5:
            X = h.stateNode;
            Xj = false;
            break a;
          case 3:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
          case 4:
            X = h.stateNode.containerInfo;
            Xj = true;
            break a;
        }
        h = h.return;
      }
      if (null === X) throw Error(p(160));
      Zj(f2, g, e);
      X = null;
      Xj = false;
      var k2 = e.alternate;
      null !== k2 && (k2.return = null);
      e.return = null;
    } catch (l2) {
      W(e, b, l2);
    }
  }
  if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
}
function dk(a, b) {
  var c = a.alternate, d = a.flags;
  switch (a.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      ck(b, a);
      ek(a);
      if (d & 4) {
        try {
          Pj(3, a, a.return), Qj(3, a);
        } catch (t2) {
          W(a, a.return, t2);
        }
        try {
          Pj(5, a, a.return);
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 1:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      break;
    case 5:
      ck(b, a);
      ek(a);
      d & 512 && null !== c && Lj(c, c.return);
      if (a.flags & 32) {
        var e = a.stateNode;
        try {
          ob(e, "");
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      if (d & 4 && (e = a.stateNode, null != e)) {
        var f2 = a.memoizedProps, g = null !== c ? c.memoizedProps : f2, h = a.type, k2 = a.updateQueue;
        a.updateQueue = null;
        if (null !== k2) try {
          "input" === h && "radio" === f2.type && null != f2.name && ab(e, f2);
          vb(h, g);
          var l2 = vb(h, f2);
          for (g = 0; g < k2.length; g += 2) {
            var m2 = k2[g], q2 = k2[g + 1];
            "style" === m2 ? sb(e, q2) : "dangerouslySetInnerHTML" === m2 ? nb(e, q2) : "children" === m2 ? ob(e, q2) : ta(e, m2, q2, l2);
          }
          switch (h) {
            case "input":
              bb(e, f2);
              break;
            case "textarea":
              ib(e, f2);
              break;
            case "select":
              var r2 = e._wrapperState.wasMultiple;
              e._wrapperState.wasMultiple = !!f2.multiple;
              var y2 = f2.value;
              null != y2 ? fb(e, !!f2.multiple, y2, false) : r2 !== !!f2.multiple && (null != f2.defaultValue ? fb(
                e,
                !!f2.multiple,
                f2.defaultValue,
                true
              ) : fb(e, !!f2.multiple, f2.multiple ? [] : "", false));
          }
          e[Pf] = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 6:
      ck(b, a);
      ek(a);
      if (d & 4) {
        if (null === a.stateNode) throw Error(p(162));
        e = a.stateNode;
        f2 = a.memoizedProps;
        try {
          e.nodeValue = f2;
        } catch (t2) {
          W(a, a.return, t2);
        }
      }
      break;
    case 3:
      ck(b, a);
      ek(a);
      if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
        bd(b.containerInfo);
      } catch (t2) {
        W(a, a.return, t2);
      }
      break;
    case 4:
      ck(b, a);
      ek(a);
      break;
    case 13:
      ck(b, a);
      ek(a);
      e = a.child;
      e.flags & 8192 && (f2 = null !== e.memoizedState, e.stateNode.isHidden = f2, !f2 || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
      d & 4 && ak(a);
      break;
    case 22:
      m2 = null !== c && null !== c.memoizedState;
      a.mode & 1 ? (U = (l2 = U) || m2, ck(b, a), U = l2) : ck(b, a);
      ek(a);
      if (d & 8192) {
        l2 = null !== a.memoizedState;
        if ((a.stateNode.isHidden = l2) && !m2 && 0 !== (a.mode & 1)) for (V = a, m2 = a.child; null !== m2; ) {
          for (q2 = V = m2; null !== V; ) {
            r2 = V;
            y2 = r2.child;
            switch (r2.tag) {
              case 0:
              case 11:
              case 14:
              case 15:
                Pj(4, r2, r2.return);
                break;
              case 1:
                Lj(r2, r2.return);
                var n2 = r2.stateNode;
                if ("function" === typeof n2.componentWillUnmount) {
                  d = r2;
                  c = r2.return;
                  try {
                    b = d, n2.props = b.memoizedProps, n2.state = b.memoizedState, n2.componentWillUnmount();
                  } catch (t2) {
                    W(d, c, t2);
                  }
                }
                break;
              case 5:
                Lj(r2, r2.return);
                break;
              case 22:
                if (null !== r2.memoizedState) {
                  gk(q2);
                  continue;
                }
            }
            null !== y2 ? (y2.return = r2, V = y2) : gk(q2);
          }
          m2 = m2.sibling;
        }
        a: for (m2 = null, q2 = a; ; ) {
          if (5 === q2.tag) {
            if (null === m2) {
              m2 = q2;
              try {
                e = q2.stateNode, l2 ? (f2 = e.style, "function" === typeof f2.setProperty ? f2.setProperty("display", "none", "important") : f2.display = "none") : (h = q2.stateNode, k2 = q2.memoizedProps.style, g = void 0 !== k2 && null !== k2 && k2.hasOwnProperty("display") ? k2.display : null, h.style.display = rb("display", g));
              } catch (t2) {
                W(a, a.return, t2);
              }
            }
          } else if (6 === q2.tag) {
            if (null === m2) try {
              q2.stateNode.nodeValue = l2 ? "" : q2.memoizedProps;
            } catch (t2) {
              W(a, a.return, t2);
            }
          } else if ((22 !== q2.tag && 23 !== q2.tag || null === q2.memoizedState || q2 === a) && null !== q2.child) {
            q2.child.return = q2;
            q2 = q2.child;
            continue;
          }
          if (q2 === a) break a;
          for (; null === q2.sibling; ) {
            if (null === q2.return || q2.return === a) break a;
            m2 === q2 && (m2 = null);
            q2 = q2.return;
          }
          m2 === q2 && (m2 = null);
          q2.sibling.return = q2.return;
          q2 = q2.sibling;
        }
      }
      break;
    case 19:
      ck(b, a);
      ek(a);
      d & 4 && ak(a);
      break;
    case 21:
      break;
    default:
      ck(
        b,
        a
      ), ek(a);
  }
}
function ek(a) {
  var b = a.flags;
  if (b & 2) {
    try {
      a: {
        for (var c = a.return; null !== c; ) {
          if (Tj(c)) {
            var d = c;
            break a;
          }
          c = c.return;
        }
        throw Error(p(160));
      }
      switch (d.tag) {
        case 5:
          var e = d.stateNode;
          d.flags & 32 && (ob(e, ""), d.flags &= -33);
          var f2 = Uj(a);
          Wj(a, f2, e);
          break;
        case 3:
        case 4:
          var g = d.stateNode.containerInfo, h = Uj(a);
          Vj(a, h, g);
          break;
        default:
          throw Error(p(161));
      }
    } catch (k2) {
      W(a, a.return, k2);
    }
    a.flags &= -3;
  }
  b & 4096 && (a.flags &= -4097);
}
function hk(a, b, c) {
  V = a;
  ik(a);
}
function ik(a, b, c) {
  for (var d = 0 !== (a.mode & 1); null !== V; ) {
    var e = V, f2 = e.child;
    if (22 === e.tag && d) {
      var g = null !== e.memoizedState || Jj;
      if (!g) {
        var h = e.alternate, k2 = null !== h && null !== h.memoizedState || U;
        h = Jj;
        var l2 = U;
        Jj = g;
        if ((U = k2) && !l2) for (V = e; null !== V; ) g = V, k2 = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k2 ? (k2.return = g, V = k2) : jk(e);
        for (; null !== f2; ) V = f2, ik(f2), f2 = f2.sibling;
        V = e;
        Jj = h;
        U = l2;
      }
      kk(a);
    } else 0 !== (e.subtreeFlags & 8772) && null !== f2 ? (f2.return = e, V = f2) : kk(a);
  }
}
function kk(a) {
  for (; null !== V; ) {
    var b = V;
    if (0 !== (b.flags & 8772)) {
      var c = b.alternate;
      try {
        if (0 !== (b.flags & 8772)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            U || Qj(5, b);
            break;
          case 1:
            var d = b.stateNode;
            if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
            else {
              var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
              d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
            }
            var f2 = b.updateQueue;
            null !== f2 && sh(b, f2, d);
            break;
          case 3:
            var g = b.updateQueue;
            if (null !== g) {
              c = null;
              if (null !== b.child) switch (b.child.tag) {
                case 5:
                  c = b.child.stateNode;
                  break;
                case 1:
                  c = b.child.stateNode;
              }
              sh(b, g, c);
            }
            break;
          case 5:
            var h = b.stateNode;
            if (null === c && b.flags & 4) {
              c = h;
              var k2 = b.memoizedProps;
              switch (b.type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  k2.autoFocus && c.focus();
                  break;
                case "img":
                  k2.src && (c.src = k2.src);
              }
            }
            break;
          case 6:
            break;
          case 4:
            break;
          case 12:
            break;
          case 13:
            if (null === b.memoizedState) {
              var l2 = b.alternate;
              if (null !== l2) {
                var m2 = l2.memoizedState;
                if (null !== m2) {
                  var q2 = m2.dehydrated;
                  null !== q2 && bd(q2);
                }
              }
            }
            break;
          case 19:
          case 17:
          case 21:
          case 22:
          case 23:
          case 25:
            break;
          default:
            throw Error(p(163));
        }
        U || b.flags & 512 && Rj(b);
      } catch (r2) {
        W(b, b.return, r2);
      }
    }
    if (b === a) {
      V = null;
      break;
    }
    c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function gk(a) {
  for (; null !== V; ) {
    var b = V;
    if (b === a) {
      V = null;
      break;
    }
    var c = b.sibling;
    if (null !== c) {
      c.return = b.return;
      V = c;
      break;
    }
    V = b.return;
  }
}
function jk(a) {
  for (; null !== V; ) {
    var b = V;
    try {
      switch (b.tag) {
        case 0:
        case 11:
        case 15:
          var c = b.return;
          try {
            Qj(4, b);
          } catch (k2) {
            W(b, c, k2);
          }
          break;
        case 1:
          var d = b.stateNode;
          if ("function" === typeof d.componentDidMount) {
            var e = b.return;
            try {
              d.componentDidMount();
            } catch (k2) {
              W(b, e, k2);
            }
          }
          var f2 = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, f2, k2);
          }
          break;
        case 5:
          var g = b.return;
          try {
            Rj(b);
          } catch (k2) {
            W(b, g, k2);
          }
      }
    } catch (k2) {
      W(b, b.return, k2);
    }
    if (b === a) {
      V = null;
      break;
    }
    var h = b.sibling;
    if (null !== h) {
      h.return = b.return;
      V = h;
      break;
    }
    V = b.return;
  }
}
var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
function R() {
  return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
}
function yi(a) {
  if (0 === (a.mode & 1)) return 1;
  if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
  if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
  a = C;
  if (0 !== a) return a;
  a = window.event;
  a = void 0 === a ? 16 : jd(a.type);
  return a;
}
function gi(a, b, c, d) {
  if (50 < yk) throw yk = 0, zk = null, Error(p(185));
  Ac(a, c, d);
  if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
}
function Dk(a, b) {
  var c = a.callbackNode;
  wc(a, b);
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
  else if (b = d & -d, a.callbackPriority !== b) {
    null != c && bc(c);
    if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
      0 === (K & 6) && jg();
    }), c = null;
    else {
      switch (Dc(d)) {
        case 1:
          c = fc;
          break;
        case 4:
          c = gc;
          break;
        case 16:
          c = hc;
          break;
        case 536870912:
          c = jc;
          break;
        default:
          c = hc;
      }
      c = Fk(c, Gk.bind(null, a));
    }
    a.callbackPriority = b;
    a.callbackNode = c;
  }
}
function Gk(a, b) {
  Ak = -1;
  Bk = 0;
  if (0 !== (K & 6)) throw Error(p(327));
  var c = a.callbackNode;
  if (Hk() && a.callbackNode !== c) return null;
  var d = uc(a, a === Q ? Z : 0);
  if (0 === d) return null;
  if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
  else {
    b = d;
    var e = K;
    K |= 2;
    var f2 = Jk();
    if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
    do
      try {
        Lk();
        break;
      } catch (h) {
        Mk(a, h);
      }
    while (1);
    $g();
    mk.current = f2;
    K = e;
    null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
  }
  if (0 !== b) {
    2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
    if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
    if (6 === b) Ck(a, d);
    else {
      e = a.current.alternate;
      if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f2 = xc(a), 0 !== f2 && (d = f2, b = Nk(a, f2))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      a.finishedWork = e;
      a.finishedLanes = d;
      switch (b) {
        case 0:
        case 1:
          throw Error(p(345));
        case 2:
          Pk(a, tk, uk);
          break;
        case 3:
          Ck(a, d);
          if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
            if (0 !== uc(a, 0)) break;
            e = a.suspendedLanes;
            if ((e & d) !== d) {
              R();
              a.pingedLanes |= a.suspendedLanes & e;
              break;
            }
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 4:
          Ck(a, d);
          if ((d & 4194240) === d) break;
          b = a.eventTimes;
          for (e = -1; 0 < d; ) {
            var g = 31 - oc(d);
            f2 = 1 << g;
            g = b[g];
            g > e && (e = g);
            d &= ~f2;
          }
          d = e;
          d = B() - d;
          d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
          if (10 < d) {
            a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
            break;
          }
          Pk(a, tk, uk);
          break;
        case 5:
          Pk(a, tk, uk);
          break;
        default:
          throw Error(p(329));
      }
    }
  }
  Dk(a, B());
  return a.callbackNode === c ? Gk.bind(null, a) : null;
}
function Nk(a, b) {
  var c = sk;
  a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
  a = Ik(a, b);
  2 !== a && (b = tk, tk = c, null !== b && Fj(b));
  return a;
}
function Fj(a) {
  null === tk ? tk = a : tk.push.apply(tk, a);
}
function Ok(a) {
  for (var b = a; ; ) {
    if (b.flags & 16384) {
      var c = b.updateQueue;
      if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
        var e = c[d], f2 = e.getSnapshot;
        e = e.value;
        try {
          if (!He(f2(), e)) return false;
        } catch (g) {
          return false;
        }
      }
    }
    c = b.child;
    if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
    else {
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return true;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
  }
  return true;
}
function Ck(a, b) {
  b &= ~rk;
  b &= ~qk;
  a.suspendedLanes |= b;
  a.pingedLanes &= ~b;
  for (a = a.expirationTimes; 0 < b; ) {
    var c = 31 - oc(b), d = 1 << c;
    a[c] = -1;
    b &= ~d;
  }
}
function Ek(a) {
  if (0 !== (K & 6)) throw Error(p(327));
  Hk();
  var b = uc(a, 0);
  if (0 === (b & 1)) return Dk(a, B()), null;
  var c = Ik(a, b);
  if (0 !== a.tag && 2 === c) {
    var d = xc(a);
    0 !== d && (b = d, c = Nk(a, d));
  }
  if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
  if (6 === c) throw Error(p(345));
  a.finishedWork = a.current.alternate;
  a.finishedLanes = b;
  Pk(a, tk, uk);
  Dk(a, B());
  return null;
}
function Qk(a, b) {
  var c = K;
  K |= 1;
  try {
    return a(b);
  } finally {
    K = c, 0 === K && (Gj = B() + 500, fg && jg());
  }
}
function Rk(a) {
  null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
  var b = K;
  K |= 1;
  var c = ok.transition, d = C;
  try {
    if (ok.transition = null, C = 1, a) return a();
  } finally {
    C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
  }
}
function Hj() {
  fj = ej.current;
  E(ej);
}
function Kk(a, b) {
  a.finishedWork = null;
  a.finishedLanes = 0;
  var c = a.timeoutHandle;
  -1 !== c && (a.timeoutHandle = -1, Gf(c));
  if (null !== Y) for (c = Y.return; null !== c; ) {
    var d = c;
    wg(d);
    switch (d.tag) {
      case 1:
        d = d.type.childContextTypes;
        null !== d && void 0 !== d && $f();
        break;
      case 3:
        zh();
        E(Wf);
        E(H);
        Eh();
        break;
      case 5:
        Bh(d);
        break;
      case 4:
        zh();
        break;
      case 13:
        E(L);
        break;
      case 19:
        E(L);
        break;
      case 10:
        ah(d.type._context);
        break;
      case 22:
      case 23:
        Hj();
    }
    c = c.return;
  }
  Q = a;
  Y = a = Pg(a.current, null);
  Z = fj = b;
  T = 0;
  pk = null;
  rk = qk = rh = 0;
  tk = sk = null;
  if (null !== fh) {
    for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
      c.interleaved = null;
      var e = d.next, f2 = c.pending;
      if (null !== f2) {
        var g = f2.next;
        f2.next = e;
        d.next = g;
      }
      c.pending = d;
    }
    fh = null;
  }
  return a;
}
function Mk(a, b) {
  do {
    var c = Y;
    try {
      $g();
      Fh.current = Rh;
      if (Ih) {
        for (var d = M.memoizedState; null !== d; ) {
          var e = d.queue;
          null !== e && (e.pending = null);
          d = d.next;
        }
        Ih = false;
      }
      Hh = 0;
      O = N = M = null;
      Jh = false;
      Kh = 0;
      nk.current = null;
      if (null === c || null === c.return) {
        T = 1;
        pk = b;
        Y = null;
        break;
      }
      a: {
        var f2 = a, g = c.return, h = c, k2 = b;
        b = Z;
        h.flags |= 32768;
        if (null !== k2 && "object" === typeof k2 && "function" === typeof k2.then) {
          var l2 = k2, m2 = h, q2 = m2.tag;
          if (0 === (m2.mode & 1) && (0 === q2 || 11 === q2 || 15 === q2)) {
            var r2 = m2.alternate;
            r2 ? (m2.updateQueue = r2.updateQueue, m2.memoizedState = r2.memoizedState, m2.lanes = r2.lanes) : (m2.updateQueue = null, m2.memoizedState = null);
          }
          var y2 = Ui(g);
          if (null !== y2) {
            y2.flags &= -257;
            Vi(y2, g, h, f2, b);
            y2.mode & 1 && Si(f2, l2, b);
            b = y2;
            k2 = l2;
            var n2 = b.updateQueue;
            if (null === n2) {
              var t2 = /* @__PURE__ */ new Set();
              t2.add(k2);
              b.updateQueue = t2;
            } else n2.add(k2);
            break a;
          } else {
            if (0 === (b & 1)) {
              Si(f2, l2, b);
              tj();
              break a;
            }
            k2 = Error(p(426));
          }
        } else if (I && h.mode & 1) {
          var J2 = Ui(g);
          if (null !== J2) {
            0 === (J2.flags & 65536) && (J2.flags |= 256);
            Vi(J2, g, h, f2, b);
            Jg(Ji(k2, h));
            break a;
          }
        }
        f2 = k2 = Ji(k2, h);
        4 !== T && (T = 2);
        null === sk ? sk = [f2] : sk.push(f2);
        f2 = g;
        do {
          switch (f2.tag) {
            case 3:
              f2.flags |= 65536;
              b &= -b;
              f2.lanes |= b;
              var x2 = Ni(f2, k2, b);
              ph(f2, x2);
              break a;
            case 1:
              h = k2;
              var w2 = f2.type, u2 = f2.stateNode;
              if (0 === (f2.flags & 128) && ("function" === typeof w2.getDerivedStateFromError || null !== u2 && "function" === typeof u2.componentDidCatch && (null === Ri || !Ri.has(u2)))) {
                f2.flags |= 65536;
                b &= -b;
                f2.lanes |= b;
                var F2 = Qi(f2, h, b);
                ph(f2, F2);
                break a;
              }
          }
          f2 = f2.return;
        } while (null !== f2);
      }
      Sk(c);
    } catch (na) {
      b = na;
      Y === c && null !== c && (Y = c = c.return);
      continue;
    }
    break;
  } while (1);
}
function Jk() {
  var a = mk.current;
  mk.current = Rh;
  return null === a ? Rh : a;
}
function tj() {
  if (0 === T || 3 === T || 2 === T) T = 4;
  null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
}
function Ik(a, b) {
  var c = K;
  K |= 2;
  var d = Jk();
  if (Q !== a || Z !== b) uk = null, Kk(a, b);
  do
    try {
      Tk();
      break;
    } catch (e) {
      Mk(a, e);
    }
  while (1);
  $g();
  K = c;
  mk.current = d;
  if (null !== Y) throw Error(p(261));
  Q = null;
  Z = 0;
  return T;
}
function Tk() {
  for (; null !== Y; ) Uk(Y);
}
function Lk() {
  for (; null !== Y && !cc(); ) Uk(Y);
}
function Uk(a) {
  var b = Vk(a.alternate, a, fj);
  a.memoizedProps = a.pendingProps;
  null === b ? Sk(a) : Y = b;
  nk.current = null;
}
function Sk(a) {
  var b = a;
  do {
    var c = b.alternate;
    a = b.return;
    if (0 === (b.flags & 32768)) {
      if (c = Ej(c, b, fj), null !== c) {
        Y = c;
        return;
      }
    } else {
      c = Ij(c, b);
      if (null !== c) {
        c.flags &= 32767;
        Y = c;
        return;
      }
      if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
      else {
        T = 6;
        Y = null;
        return;
      }
    }
    b = b.sibling;
    if (null !== b) {
      Y = b;
      return;
    }
    Y = b = a;
  } while (null !== b);
  0 === T && (T = 5);
}
function Pk(a, b, c) {
  var d = C, e = ok.transition;
  try {
    ok.transition = null, C = 1, Wk(a, b, c, d);
  } finally {
    ok.transition = e, C = d;
  }
  return null;
}
function Wk(a, b, c, d) {
  do
    Hk();
  while (null !== wk);
  if (0 !== (K & 6)) throw Error(p(327));
  c = a.finishedWork;
  var e = a.finishedLanes;
  if (null === c) return null;
  a.finishedWork = null;
  a.finishedLanes = 0;
  if (c === a.current) throw Error(p(177));
  a.callbackNode = null;
  a.callbackPriority = 0;
  var f2 = c.lanes | c.childLanes;
  Bc(a, f2);
  a === Q && (Y = Q = null, Z = 0);
  0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
    Hk();
    return null;
  }));
  f2 = 0 !== (c.flags & 15990);
  if (0 !== (c.subtreeFlags & 15990) || f2) {
    f2 = ok.transition;
    ok.transition = null;
    var g = C;
    C = 1;
    var h = K;
    K |= 4;
    nk.current = null;
    Oj(a, c);
    dk(c, a);
    Oe(Df);
    dd = !!Cf;
    Df = Cf = null;
    a.current = c;
    hk(c);
    dc();
    K = h;
    C = g;
    ok.transition = f2;
  } else a.current = c;
  vk && (vk = false, wk = a, xk = e);
  f2 = a.pendingLanes;
  0 === f2 && (Ri = null);
  mc(c.stateNode);
  Dk(a, B());
  if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
  if (Oi) throw Oi = false, a = Pi, Pi = null, a;
  0 !== (xk & 1) && 0 !== a.tag && Hk();
  f2 = a.pendingLanes;
  0 !== (f2 & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
  jg();
  return null;
}
function Hk() {
  if (null !== wk) {
    var a = Dc(xk), b = ok.transition, c = C;
    try {
      ok.transition = null;
      C = 16 > a ? 16 : a;
      if (null === wk) var d = false;
      else {
        a = wk;
        wk = null;
        xk = 0;
        if (0 !== (K & 6)) throw Error(p(331));
        var e = K;
        K |= 4;
        for (V = a.current; null !== V; ) {
          var f2 = V, g = f2.child;
          if (0 !== (V.flags & 16)) {
            var h = f2.deletions;
            if (null !== h) {
              for (var k2 = 0; k2 < h.length; k2++) {
                var l2 = h[k2];
                for (V = l2; null !== V; ) {
                  var m2 = V;
                  switch (m2.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(8, m2, f2);
                  }
                  var q2 = m2.child;
                  if (null !== q2) q2.return = m2, V = q2;
                  else for (; null !== V; ) {
                    m2 = V;
                    var r2 = m2.sibling, y2 = m2.return;
                    Sj(m2);
                    if (m2 === l2) {
                      V = null;
                      break;
                    }
                    if (null !== r2) {
                      r2.return = y2;
                      V = r2;
                      break;
                    }
                    V = y2;
                  }
                }
              }
              var n2 = f2.alternate;
              if (null !== n2) {
                var t2 = n2.child;
                if (null !== t2) {
                  n2.child = null;
                  do {
                    var J2 = t2.sibling;
                    t2.sibling = null;
                    t2 = J2;
                  } while (null !== t2);
                }
              }
              V = f2;
            }
          }
          if (0 !== (f2.subtreeFlags & 2064) && null !== g) g.return = f2, V = g;
          else b: for (; null !== V; ) {
            f2 = V;
            if (0 !== (f2.flags & 2048)) switch (f2.tag) {
              case 0:
              case 11:
              case 15:
                Pj(9, f2, f2.return);
            }
            var x2 = f2.sibling;
            if (null !== x2) {
              x2.return = f2.return;
              V = x2;
              break b;
            }
            V = f2.return;
          }
        }
        var w2 = a.current;
        for (V = w2; null !== V; ) {
          g = V;
          var u2 = g.child;
          if (0 !== (g.subtreeFlags & 2064) && null !== u2) u2.return = g, V = u2;
          else b: for (g = w2; null !== V; ) {
            h = V;
            if (0 !== (h.flags & 2048)) try {
              switch (h.tag) {
                case 0:
                case 11:
                case 15:
                  Qj(9, h);
              }
            } catch (na) {
              W(h, h.return, na);
            }
            if (h === g) {
              V = null;
              break b;
            }
            var F2 = h.sibling;
            if (null !== F2) {
              F2.return = h.return;
              V = F2;
              break b;
            }
            V = h.return;
          }
        }
        K = e;
        jg();
        if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
          lc.onPostCommitFiberRoot(kc, a);
        } catch (na) {
        }
        d = true;
      }
      return d;
    } finally {
      C = c, ok.transition = b;
    }
  }
  return false;
}
function Xk(a, b, c) {
  b = Ji(c, b);
  b = Ni(a, b, 1);
  a = nh(a, b, 1);
  b = R();
  null !== a && (Ac(a, 1, b), Dk(a, b));
}
function W(a, b, c) {
  if (3 === a.tag) Xk(a, a, c);
  else for (; null !== b; ) {
    if (3 === b.tag) {
      Xk(b, a, c);
      break;
    } else if (1 === b.tag) {
      var d = b.stateNode;
      if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
        a = Ji(c, a);
        a = Qi(b, a, 1);
        b = nh(b, a, 1);
        a = R();
        null !== b && (Ac(b, 1, a), Dk(b, a));
        break;
      }
    }
    b = b.return;
  }
}
function Ti(a, b, c) {
  var d = a.pingCache;
  null !== d && d.delete(b);
  b = R();
  a.pingedLanes |= a.suspendedLanes & c;
  Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
  Dk(a, b);
}
function Yk(a, b) {
  0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
  var c = R();
  a = ih(a, b);
  null !== a && (Ac(a, b, c), Dk(a, c));
}
function uj(a) {
  var b = a.memoizedState, c = 0;
  null !== b && (c = b.retryLane);
  Yk(a, c);
}
function bk(a, b) {
  var c = 0;
  switch (a.tag) {
    case 13:
      var d = a.stateNode;
      var e = a.memoizedState;
      null !== e && (c = e.retryLane);
      break;
    case 19:
      d = a.stateNode;
      break;
    default:
      throw Error(p(314));
  }
  null !== d && d.delete(b);
  Yk(a, c);
}
var Vk;
Vk = function(a, b, c) {
  if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
  else {
    if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
    dh = 0 !== (a.flags & 131072) ? true : false;
  }
  else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
  b.lanes = 0;
  switch (b.tag) {
    case 2:
      var d = b.type;
      ij(a, b);
      a = b.pendingProps;
      var e = Yf(b, H.current);
      ch(b, c);
      e = Nh(null, b, d, a, e, c);
      var f2 = Sh();
      b.flags |= 1;
      "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f2 = true, cg(b)) : f2 = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f2, c)) : (b.tag = 0, I && f2 && vg(b), Xi(null, b, e, c), b = b.child);
      return b;
    case 16:
      d = b.elementType;
      a: {
        ij(a, b);
        a = b.pendingProps;
        e = d._init;
        d = e(d._payload);
        b.type = d;
        e = b.tag = Zk(d);
        a = Ci(d, a);
        switch (e) {
          case 0:
            b = cj(null, b, d, a, c);
            break a;
          case 1:
            b = hj(null, b, d, a, c);
            break a;
          case 11:
            b = Yi(null, b, d, a, c);
            break a;
          case 14:
            b = $i(null, b, d, Ci(d.type, a), c);
            break a;
        }
        throw Error(p(
          306,
          d,
          ""
        ));
      }
      return b;
    case 0:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
    case 1:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
    case 3:
      a: {
        kj(b);
        if (null === a) throw Error(p(387));
        d = b.pendingProps;
        f2 = b.memoizedState;
        e = f2.element;
        lh(a, b);
        qh(b, d, null, c);
        var g = b.memoizedState;
        d = g.element;
        if (f2.isDehydrated) if (f2 = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f2, b.memoizedState = f2, b.flags & 256) {
          e = Ji(Error(p(423)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else if (d !== e) {
          e = Ji(Error(p(424)), b);
          b = lj(a, b, d, c, e);
          break a;
        } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
        else {
          Ig();
          if (d === e) {
            b = Zi(a, b, c);
            break a;
          }
          Xi(a, b, d, c);
        }
        b = b.child;
      }
      return b;
    case 5:
      return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f2 = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f2 && Ef(d, f2) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
    case 6:
      return null === a && Eg(b), null;
    case 13:
      return oj(a, b, c);
    case 4:
      return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
    case 11:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
    case 7:
      return Xi(a, b, b.pendingProps, c), b.child;
    case 8:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 12:
      return Xi(a, b, b.pendingProps.children, c), b.child;
    case 10:
      a: {
        d = b.type._context;
        e = b.pendingProps;
        f2 = b.memoizedProps;
        g = e.value;
        G(Wg, d._currentValue);
        d._currentValue = g;
        if (null !== f2) if (He(f2.value, g)) {
          if (f2.children === e.children && !Wf.current) {
            b = Zi(a, b, c);
            break a;
          }
        } else for (f2 = b.child, null !== f2 && (f2.return = b); null !== f2; ) {
          var h = f2.dependencies;
          if (null !== h) {
            g = f2.child;
            for (var k2 = h.firstContext; null !== k2; ) {
              if (k2.context === d) {
                if (1 === f2.tag) {
                  k2 = mh(-1, c & -c);
                  k2.tag = 2;
                  var l2 = f2.updateQueue;
                  if (null !== l2) {
                    l2 = l2.shared;
                    var m2 = l2.pending;
                    null === m2 ? k2.next = k2 : (k2.next = m2.next, m2.next = k2);
                    l2.pending = k2;
                  }
                }
                f2.lanes |= c;
                k2 = f2.alternate;
                null !== k2 && (k2.lanes |= c);
                bh(
                  f2.return,
                  c,
                  b
                );
                h.lanes |= c;
                break;
              }
              k2 = k2.next;
            }
          } else if (10 === f2.tag) g = f2.type === b.type ? null : f2.child;
          else if (18 === f2.tag) {
            g = f2.return;
            if (null === g) throw Error(p(341));
            g.lanes |= c;
            h = g.alternate;
            null !== h && (h.lanes |= c);
            bh(g, c, b);
            g = f2.sibling;
          } else g = f2.child;
          if (null !== g) g.return = f2;
          else for (g = f2; null !== g; ) {
            if (g === b) {
              g = null;
              break;
            }
            f2 = g.sibling;
            if (null !== f2) {
              f2.return = g.return;
              g = f2;
              break;
            }
            g = g.return;
          }
          f2 = g;
        }
        Xi(a, b, e.children, c);
        b = b.child;
      }
      return b;
    case 9:
      return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
    case 14:
      return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
    case 15:
      return bj(a, b, b.type, b.pendingProps, c);
    case 17:
      return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
    case 19:
      return xj(a, b, c);
    case 22:
      return dj(a, b, c);
  }
  throw Error(p(156, b.tag));
};
function Fk(a, b) {
  return ac(a, b);
}
function $k(a, b, c, d) {
  this.tag = a;
  this.key = c;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = b;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = d;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function Bg(a, b, c, d) {
  return new $k(a, b, c, d);
}
function aj(a) {
  a = a.prototype;
  return !(!a || !a.isReactComponent);
}
function Zk(a) {
  if ("function" === typeof a) return aj(a) ? 1 : 0;
  if (void 0 !== a && null !== a) {
    a = a.$$typeof;
    if (a === Da) return 11;
    if (a === Ga) return 14;
  }
  return 2;
}
function Pg(a, b) {
  var c = a.alternate;
  null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
  c.flags = a.flags & 14680064;
  c.childLanes = a.childLanes;
  c.lanes = a.lanes;
  c.child = a.child;
  c.memoizedProps = a.memoizedProps;
  c.memoizedState = a.memoizedState;
  c.updateQueue = a.updateQueue;
  b = a.dependencies;
  c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
  c.sibling = a.sibling;
  c.index = a.index;
  c.ref = a.ref;
  return c;
}
function Rg(a, b, c, d, e, f2) {
  var g = 2;
  d = a;
  if ("function" === typeof a) aj(a) && (g = 1);
  else if ("string" === typeof a) g = 5;
  else a: switch (a) {
    case ya:
      return Tg(c.children, e, f2, b);
    case za:
      g = 8;
      e |= 8;
      break;
    case Aa:
      return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f2, a;
    case Ea:
      return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f2, a;
    case Fa:
      return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f2, a;
    case Ia:
      return pj(c, e, f2, b);
    default:
      if ("object" === typeof a && null !== a) switch (a.$$typeof) {
        case Ba:
          g = 10;
          break a;
        case Ca:
          g = 9;
          break a;
        case Da:
          g = 11;
          break a;
        case Ga:
          g = 14;
          break a;
        case Ha:
          g = 16;
          d = null;
          break a;
      }
      throw Error(p(130, null == a ? a : typeof a, ""));
  }
  b = Bg(g, c, b, e);
  b.elementType = a;
  b.type = d;
  b.lanes = f2;
  return b;
}
function Tg(a, b, c, d) {
  a = Bg(7, a, d, b);
  a.lanes = c;
  return a;
}
function pj(a, b, c, d) {
  a = Bg(22, a, d, b);
  a.elementType = Ia;
  a.lanes = c;
  a.stateNode = { isHidden: false };
  return a;
}
function Qg(a, b, c) {
  a = Bg(6, a, null, b);
  a.lanes = c;
  return a;
}
function Sg(a, b, c) {
  b = Bg(4, null !== a.children ? a.children : [], a.key, b);
  b.lanes = c;
  b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
  return b;
}
function al(a, b, c, d, e) {
  this.tag = b;
  this.containerInfo = a;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = zc(0);
  this.expirationTimes = zc(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = zc(0);
  this.identifierPrefix = d;
  this.onRecoverableError = e;
  this.mutableSourceEagerHydrationData = null;
}
function bl(a, b, c, d, e, f2, g, h, k2) {
  a = new al(a, b, c, h, k2);
  1 === b ? (b = 1, true === f2 && (b |= 8)) : b = 0;
  f2 = Bg(3, null, null, b);
  a.current = f2;
  f2.stateNode = a;
  f2.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
  kh(f2);
  return a;
}
function cl(a, b, c) {
  var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
  return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
}
function dl(a) {
  if (!a) return Vf;
  a = a._reactInternals;
  a: {
    if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
    var b = a;
    do {
      switch (b.tag) {
        case 3:
          b = b.stateNode.context;
          break a;
        case 1:
          if (Zf(b.type)) {
            b = b.stateNode.__reactInternalMemoizedMergedChildContext;
            break a;
          }
      }
      b = b.return;
    } while (null !== b);
    throw Error(p(171));
  }
  if (1 === a.tag) {
    var c = a.type;
    if (Zf(c)) return bg(a, c, b);
  }
  return b;
}
function el(a, b, c, d, e, f2, g, h, k2) {
  a = bl(c, d, true, a, e, f2, g, h, k2);
  a.context = dl(null);
  c = a.current;
  d = R();
  e = yi(c);
  f2 = mh(d, e);
  f2.callback = void 0 !== b && null !== b ? b : null;
  nh(c, f2, e);
  a.current.lanes = e;
  Ac(a, e, d);
  Dk(a, d);
  return a;
}
function fl(a, b, c, d) {
  var e = b.current, f2 = R(), g = yi(e);
  c = dl(c);
  null === b.context ? b.context = c : b.pendingContext = c;
  b = mh(f2, g);
  b.payload = { element: a };
  d = void 0 === d ? null : d;
  null !== d && (b.callback = d);
  a = nh(e, b, g);
  null !== a && (gi(a, e, g, f2), oh(a, e, g));
  return g;
}
function gl(a) {
  a = a.current;
  if (!a.child) return null;
  switch (a.child.tag) {
    case 5:
      return a.child.stateNode;
    default:
      return a.child.stateNode;
  }
}
function hl(a, b) {
  a = a.memoizedState;
  if (null !== a && null !== a.dehydrated) {
    var c = a.retryLane;
    a.retryLane = 0 !== c && c < b ? c : b;
  }
}
function il(a, b) {
  hl(a, b);
  (a = a.alternate) && hl(a, b);
}
function jl() {
  return null;
}
var kl = "function" === typeof reportError ? reportError : function(a) {
  console.error(a);
};
function ll(a) {
  this._internalRoot = a;
}
ml.prototype.render = ll.prototype.render = function(a) {
  var b = this._internalRoot;
  if (null === b) throw Error(p(409));
  fl(a, b, null, null);
};
ml.prototype.unmount = ll.prototype.unmount = function() {
  var a = this._internalRoot;
  if (null !== a) {
    this._internalRoot = null;
    var b = a.containerInfo;
    Rk(function() {
      fl(null, a, null, null);
    });
    b[uf] = null;
  }
};
function ml(a) {
  this._internalRoot = a;
}
ml.prototype.unstable_scheduleHydration = function(a) {
  if (a) {
    var b = Hc();
    a = { blockedOn: null, target: a, priority: b };
    for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
    Qc.splice(c, 0, a);
    0 === c && Vc(a);
  }
};
function nl(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
}
function ol(a) {
  return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
}
function pl() {
}
function ql(a, b, c, d, e) {
  if (e) {
    if ("function" === typeof d) {
      var f2 = d;
      d = function() {
        var a2 = gl(g);
        f2.call(a2);
      };
    }
    var g = el(b, d, a, 0, null, false, false, "", pl);
    a._reactRootContainer = g;
    a[uf] = g.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk();
    return g;
  }
  for (; e = a.lastChild; ) a.removeChild(e);
  if ("function" === typeof d) {
    var h = d;
    d = function() {
      var a2 = gl(k2);
      h.call(a2);
    };
  }
  var k2 = bl(a, 0, false, null, null, false, false, "", pl);
  a._reactRootContainer = k2;
  a[uf] = k2.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  Rk(function() {
    fl(b, k2, c, d);
  });
  return k2;
}
function rl(a, b, c, d, e) {
  var f2 = c._reactRootContainer;
  if (f2) {
    var g = f2;
    if ("function" === typeof e) {
      var h = e;
      e = function() {
        var a2 = gl(g);
        h.call(a2);
      };
    }
    fl(b, g, a, e);
  } else g = ql(c, b, a, e, d);
  return gl(g);
}
Ec = function(a) {
  switch (a.tag) {
    case 3:
      var b = a.stateNode;
      if (b.current.memoizedState.isDehydrated) {
        var c = tc(b.pendingLanes);
        0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
      }
      break;
    case 13:
      Rk(function() {
        var b2 = ih(a, 1);
        if (null !== b2) {
          var c2 = R();
          gi(b2, a, 1, c2);
        }
      }), il(a, 1);
  }
};
Fc = function(a) {
  if (13 === a.tag) {
    var b = ih(a, 134217728);
    if (null !== b) {
      var c = R();
      gi(b, a, 134217728, c);
    }
    il(a, 134217728);
  }
};
Gc = function(a) {
  if (13 === a.tag) {
    var b = yi(a), c = ih(a, b);
    if (null !== c) {
      var d = R();
      gi(c, a, b, d);
    }
    il(a, b);
  }
};
Hc = function() {
  return C;
};
Ic = function(a, b) {
  var c = C;
  try {
    return C = a, b();
  } finally {
    C = c;
  }
};
yb = function(a, b, c) {
  switch (b) {
    case "input":
      bb(a, c);
      b = c.name;
      if ("radio" === c.type && null != b) {
        for (c = a; c.parentNode; ) c = c.parentNode;
        c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
        for (b = 0; b < c.length; b++) {
          var d = c[b];
          if (d !== a && d.form === a.form) {
            var e = Db(d);
            if (!e) throw Error(p(90));
            Wa(d);
            bb(d, e);
          }
        }
      }
      break;
    case "textarea":
      ib(a, c);
      break;
    case "select":
      b = c.value, null != b && fb(a, !!c.multiple, b, false);
  }
};
Gb = Qk;
Hb = Rk;
var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
  a = Zb(a);
  return null === a ? null : a.stateNode;
}, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
  var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!vl.isDisabled && vl.supportsFiber) try {
    kc = vl.inject(ul), lc = vl;
  } catch (a) {
  }
}
reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
reactDom_production_min.createPortal = function(a, b) {
  var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
  if (!nl(b)) throw Error(p(200));
  return cl(a, b, null, c);
};
reactDom_production_min.createRoot = function(a, b) {
  if (!nl(a)) throw Error(p(299));
  var c = false, d = "", e = kl;
  null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
  b = bl(a, 1, false, null, null, c, false, d, e);
  a[uf] = b.current;
  sf(8 === a.nodeType ? a.parentNode : a);
  return new ll(b);
};
reactDom_production_min.findDOMNode = function(a) {
  if (null == a) return null;
  if (1 === a.nodeType) return a;
  var b = a._reactInternals;
  if (void 0 === b) {
    if ("function" === typeof a.render) throw Error(p(188));
    a = Object.keys(a).join(",");
    throw Error(p(268, a));
  }
  a = Zb(b);
  a = null === a ? null : a.stateNode;
  return a;
};
reactDom_production_min.flushSync = function(a) {
  return Rk(a);
};
reactDom_production_min.hydrate = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, true, c);
};
reactDom_production_min.hydrateRoot = function(a, b, c) {
  if (!nl(a)) throw Error(p(405));
  var d = null != c && c.hydratedSources || null, e = false, f2 = "", g = kl;
  null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f2 = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
  b = el(b, null, a, 1, null != c ? c : null, e, false, f2, g);
  a[uf] = b.current;
  sf(a);
  if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
    c,
    e
  );
  return new ml(b);
};
reactDom_production_min.render = function(a, b, c) {
  if (!ol(b)) throw Error(p(200));
  return rl(null, a, b, false, c);
};
reactDom_production_min.unmountComponentAtNode = function(a) {
  if (!ol(a)) throw Error(p(40));
  return a._reactRootContainer ? (Rk(function() {
    rl(null, null, a, false, function() {
      a._reactRootContainer = null;
      a[uf] = null;
    });
  }), true) : false;
};
reactDom_production_min.unstable_batchedUpdates = Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
  if (!ol(c)) throw Error(p(200));
  if (null == a || void 0 === a._reactInternals) throw Error(p(38));
  return rl(a, b, c, false, d);
};
reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
function checkDCE() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
    return;
  }
  try {
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    console.error(err);
  }
}
{
  checkDCE();
  reactDom.exports = reactDom_production_min;
}
var reactDomExports = reactDom.exports;
var m = reactDomExports;
{
  client.createRoot = m.createRoot;
  client.hydrateRoot = m.hydrateRoot;
}
const BLEND_MODES = [
  { value: "source-over", label: "Normal" },
  { value: "multiply", label: "Multiply" },
  { value: "screen", label: "Screen" },
  { value: "overlay", label: "Overlay" },
  { value: "darken", label: "Darken" },
  { value: "lighten", label: "Lighten" },
  { value: "soft-light", label: "Soft Light" },
  { value: "hard-light", label: "Hard Light" },
  { value: "color-dodge", label: "Color Dodge" },
  { value: "difference", label: "Difference" }
];
const DEFAULT_GRADIENT = {
  type: "linear",
  angle: 135,
  stops: [
    { id: "s1", offset: 0, color: "#3B82F6" },
    { id: "s2", offset: 1, color: "#06B6D4" }
  ]
};
const DEFAULT_ADJUSTMENTS = {
  brightness: 0,
  contrast: 0,
  exposure: 0,
  highlights: 0,
  shadows: 0,
  hue: 0,
  saturation: 0,
  warmth: 0,
  blur: 0,
  sharpen: 0,
  chromaKeyEnabled: false,
  chromaColor: "#00FF00",
  chromaTolerance: 28,
  chromaSmooth: 8
};
const DEFAULT_GLOBAL_FILTERS = {
  canvasRotation: 0,
  vignetteEnabled: false,
  vignetteColor: "#000000",
  vignetteAlpha: 0.45,
  noiseAlpha: 0,
  stripesEnabled: false,
  stripesRepeat: 24,
  stripesAlpha: 0.15,
  brightness: 0,
  contrast: 0,
  exposure: 0,
  highlights: 0,
  shadows: 0,
  hue: 0,
  saturation: 0,
  warmth: 0,
  sharpen: 0,
  activeLut: "none"
};
function createDefaultLayer(partial) {
  return {
    visible: true,
    locked: false,
    blendMode: "source-over",
    x: 540,
    y: 540,
    width: 600,
    height: 180,
    rotation: 0,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    flipH: false,
    flipV: false,
    opacity: 1,
    fillType: "solid",
    fill: "#212121",
    fillGradient: { ...DEFAULT_GRADIENT, stops: DEFAULT_GRADIENT.stops.map((s) => ({ ...s })) },
    textureScale: 100,
    strokeType: "solid",
    strokeColor: "#000000",
    strokeGradient: { ...DEFAULT_GRADIENT, stops: DEFAULT_GRADIENT.stops.map((s) => ({ ...s })) },
    strokeWidth: 0,
    shadowEnabled: false,
    shadowColor: "rgba(0,0,0,0.65)",
    shadowBlur: 14,
    shadowOffsetX: 4,
    shadowOffsetY: 6,
    shadowGlow: false,
    innerShadowEnabled: false,
    innerShadowColor: "rgba(0,0,0,0.6)",
    innerShadowBlur: 8,
    innerShadowOffsetX: 2,
    innerShadowOffsetY: 3,
    embossEnabled: false,
    embossAngle: 90,
    embossIntensity: 65,
    embossAmbient: 45,
    embossHardness: 50,
    embossBevel: 5,
    perspectiveEnabled: false,
    perspectiveQuad: {
      tl: { x: 0, y: 0 },
      tr: { x: 0, y: 0 },
      br: { x: 0, y: 0 },
      bl: { x: 0, y: 0 }
    },
    maskEnabled: false,
    maskMode: "in",
    maskPoints: [
      { x: -180, y: -60, cp1x: -180, cp1y: -60, cp2x: -120, cp2y: -80 },
      { x: 180, y: -60, cp1x: 120, cp1y: -80, cp2x: 180, cp2y: -60 },
      { x: 180, y: 60, cp1x: 180, cp1y: 60, cp2x: 120, cp2y: 80 },
      { x: -180, y: 60, cp1x: -120, cp1y: 80, cp2x: -180, cp2y: 60 }
    ],
    depth3d: 0,
    depthMode: "oblique",
    depthAngle: 135,
    depthDarken: 35,
    depthColor: "#1E3A8A",
    depthLightAngle: 45,
    depthLightIntensity: 60,
    floorShadowEnabled: false,
    floorShadowBlur: 18,
    reflectionEnabled: false,
    reflectionOffset: 8,
    reflectionAlpha: 0.45,
    text: "New Text",
    fontFamily: "Montserrat",
    fontSize: 92,
    bold: false,
    italic: false,
    underline: false,
    align: "center",
    paddingLeft: 12,
    paddingRight: 12,
    letterSpacing: 0,
    wordSpacing: 0,
    lineSpacing: 1.2,
    curveAngle: 0,
    wordStyles: [],
    bgEnabled: false,
    bgFillType: "solid",
    bgColor: "#2563EB",
    bgGradient: { ...DEFAULT_GRADIENT },
    bgPadLeft: 24,
    bgPadRight: 24,
    bgPadTop: 16,
    bgPadBottom: 16,
    bgRadius: 16,
    shapeKind: "rounded",
    shapeRadius: 28,
    arrowStartHead: "none",
    arrowEndHead: "triangle",
    arrowShaftWidth: 18,
    bezierPoints: [
      { x: -160, y: 40, cp1x: -160, cp1y: 40, cp2x: -80, cp2y: -90 },
      { x: 0, y: -40, cp1x: -40, cp1y: -90, cp2x: 40, cp2y: 60 },
      { x: 160, y: 40, cp1x: 80, cp1y: 90, cp2x: 160, cp2y: 40 }
    ],
    bezierClosed: false,
    drawingStrokes: [],
    eraserStrokes: [],
    cropShape: "none",
    colorTint: "#3B82F6",
    colorTintAlpha: 0,
    adjustments: { ...DEFAULT_ADJUSTMENTS },
    ...partial
  };
}
const BUILT_IN_FONTS = [
  { id: "montserrat", label: "Montserrat", family: "Montserrat", category: "Latin" },
  { id: "inter", label: "Inter", family: "Inter", category: "Latin" },
  { id: "roboto", label: "Roboto", family: "Roboto", category: "Latin" },
  { id: "oswald", label: "Oswald", family: "Oswald", category: "Latin" },
  { id: "bebas_neue", label: "Bebas Neue", family: "Bebas Neue", category: "Latin" },
  { id: "anton", label: "Anton", family: "Anton", category: "Latin" },
  { id: "bangers", label: "Bangers", family: "Bangers", category: "Latin" },
  { id: "playfair", label: "Playfair Display", family: "Playfair Display", category: "Latin" },
  { id: "pacifico", label: "Pacifico", family: "Pacifico", category: "Latin" },
  { id: "lobster", label: "Lobster", family: "Lobster", category: "Latin" },
  { id: "dancing", label: "Dancing Script", family: "Dancing Script", category: "Latin" },
  { id: "jetbrains", label: "JetBrains Mono", family: "JetBrains Mono", category: "Latin" },
  { id: "anek_ml", label: "Anek Malayalam", family: "Anek Malayalam", category: "Malayalam" },
  { id: "noto_sans_ml", label: "Noto Sans Malayalam", family: "Noto Sans Malayalam", category: "Malayalam" },
  { id: "manjari", label: "Manjari", family: "Manjari", category: "Malayalam" },
  { id: "gayathri", label: "Gayathri", family: "Gayathri", category: "Malayalam" },
  { id: "noto_serif_ml", label: "Noto Serif Malayalam", family: "Noto Serif Malayalam", category: "Malayalam" },
  { id: "chilanka", label: "Chilanka", family: "Chilanka", category: "Malayalam" },
  { id: "cairo", label: "Cairo", family: "Cairo", category: "Arabic" },
  { id: "amiri", label: "Amiri", family: "Amiri", category: "Arabic" },
  { id: "reem_kufi", label: "Reem Kufi", family: "Reem Kufi", category: "Arabic" },
  { id: "aref_ruqaa", label: "Aref Ruqaa", family: "Aref Ruqaa", category: "Arabic" }
];
const CATEGORIZED_QUOTES = [
  { category: "English", text: "Creativity takes courage.", author: "Henri Matisse" },
  { category: "English", text: "Design is intelligence made visible.", author: "Alina Wheeler" },
  { category: "English", text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { category: "English", text: "Make it simple, but significant.", author: "Don Draper" },
  { category: "Arabic", text: "الجمال في البساطة والإبداع", author: "حكمة عربية" },
  { category: "Arabic", text: "من جد وجد ومن زرع حصد", author: "مثل عربي" },
  { category: "Arabic", text: "الإبداع لا حدود له", author: "تصميم استوديو" },
  { category: "Malayalam", text: "സ്വപ്നങ്ങൾ കാണുക, അത് യാഥാർത്ഥ്യമാക്കുക", author: "പ്രചോദനം" },
  { category: "Malayalam", text: "വിജയം കഠിനാധ്വാനത്തിലൂടെ മാത്രം", author: "മലയാളം" },
  { category: "Malayalam", text: "കലയും സർഗ്ഗാത്മകതയും ജീവിതത്തിന്റെ വെളിച്ചമാണ്", author: "സാഹിത്യം" }
];
const BUILT_IN_TEXT_STYLES = [
  {
    id: "style-3d-gold",
    name: "3D Gold Extrude",
    previewText: "GOLD 3D",
    fillType: "gradient",
    fill: "#F59E0B",
    fillGradient: {
      type: "linear",
      angle: 90,
      stops: [
        { id: "g1", offset: 0, color: "#FEF08A" },
        { id: "g2", offset: 0.5, color: "#F59E0B" },
        { id: "g3", offset: 1, color: "#B45309" }
      ]
    },
    strokeColor: "#78350F",
    strokeWidth: 3,
    fontFamily: "Anton",
    bold: true,
    italic: false,
    depth3d: 14,
    depthColor: "#451A03",
    shadowEnabled: true,
    shadowColor: "rgba(0,0,0,0.75)",
    shadowBlur: 18,
    reflectionEnabled: false,
    embossEnabled: true
  },
  {
    id: "style-cyber-neon",
    name: "Cyber Neon Glow",
    previewText: "NEON",
    fillType: "solid",
    fill: "#E0F2FE",
    fillGradient: DEFAULT_GRADIENT,
    strokeColor: "#06B6D4",
    strokeWidth: 4,
    fontFamily: "Orbitron, Montserrat",
    bold: true,
    italic: false,
    depth3d: 0,
    depthColor: "#083344",
    shadowEnabled: true,
    shadowColor: "#06B6D4",
    shadowBlur: 28,
    reflectionEnabled: true,
    embossEnabled: false
  },
  {
    id: "style-reflective-chrome",
    name: "Reflective Chrome",
    previewText: "CHROME",
    fillType: "gradient",
    fill: "#FFFFFF",
    fillGradient: {
      type: "linear",
      angle: 90,
      stops: [
        { id: "c1", offset: 0, color: "#F8FAFC" },
        { id: "c2", offset: 0.48, color: "#94A3B8" },
        { id: "c3", offset: 0.52, color: "#1E293B" },
        { id: "c4", offset: 1, color: "#E2E8F0" }
      ]
    },
    strokeColor: "#0F172A",
    strokeWidth: 2,
    fontFamily: "Bebas Neue",
    bold: true,
    italic: false,
    depth3d: 8,
    depthColor: "#0F172A",
    shadowEnabled: true,
    shadowColor: "rgba(0,0,0,0.5)",
    shadowBlur: 12,
    reflectionEnabled: true,
    embossEnabled: true
  },
  {
    id: "style-meme-impact",
    name: "Classic Meme",
    previewText: "TOP TEXT",
    fillType: "solid",
    fill: "#FFFFFF",
    fillGradient: DEFAULT_GRADIENT,
    strokeColor: "#000000",
    strokeWidth: 7,
    fontFamily: "Anton",
    bold: true,
    italic: false,
    depth3d: 0,
    depthColor: "#000000",
    shadowEnabled: true,
    shadowColor: "rgba(0,0,0,0.85)",
    shadowBlur: 6,
    reflectionEnabled: false,
    embossEnabled: false
  }
];
const VECTOR_STICKERS = [
  { id: "stk-badge", label: "Pro Badge", color1: "#3B82F6", color2: "#1D4ED8", kind: "shield" },
  { id: "stk-star", label: "Gold Star", color1: "#FBBF24", color2: "#D97706", kind: "star" },
  { id: "stk-heart", label: "Ruby Heart", color1: "#F43F5E", color2: "#BE123C", kind: "heart" },
  { id: "stk-burst", label: "Burst 6pt", color1: "#A855F7", color2: "#6B21A8", kind: "star-6" },
  { id: "stk-speech", label: "Speech Tag", color1: "#10B981", color2: "#047857", kind: "speech" },
  { id: "stk-hex", label: "Cyber Hex", color1: "#06B6D4", color2: "#0E7490", kind: "hexagon" }
];
const BUILT_IN_BACKGROUNDS = [
  { id: "bg-pure-white", name: "Studio White", c1: "#FFFFFF", c2: "#FFFFFF", angle: 135 },
  { id: "bg-deep-space", name: "Deep Carbon", c1: "#0F172A", c2: "#020617", angle: 135 },
  { id: "bg-royal-indigo", name: "Royal Indigo", c1: "#1E1B4B", c2: "#312E81", angle: 120 },
  { id: "bg-cyber-violet", name: "Cyber Violet", c1: "#2E1065", c2: "#090D16", angle: 145 },
  { id: "bg-emerald-mist", name: "Emerald Mist", c1: "#064E3B", c2: "#022C22", angle: 160 },
  { id: "bg-sunset-amber", name: "Sunset Amber", c1: "#7C2D12", c2: "#451A03", angle: 115 },
  { id: "bg-ocean-cyan", name: "Ocean Cyan", c1: "#083344", c2: "#1E3A8A", angle: 135 },
  { id: "bg-warm-paper", name: "Editorial Cream", c1: "#FFFBEB", c2: "#FEF3C7", angle: 135 }
];
const RTL_REGEX = /[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;
function createCanvasGradient(ctx, grad, x2, y2, w2, h) {
  let g;
  if (grad.type === "radial") {
    const cx = x2 + w2 / 2;
    const cy = y2 + h / 2;
    const r2 = Math.max(w2, h) * 0.6;
    g = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(10, r2));
  } else {
    const rad = (grad.angle || 0) * Math.PI / 180;
    const cx = x2 + w2 / 2;
    const cy = y2 + h / 2;
    const halfDiag = Math.hypot(w2, h) / 2;
    const dx = Math.cos(rad) * halfDiag;
    const dy = Math.sin(rad) * halfDiag;
    g = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
  }
  const stops = grad.stops && grad.stops.length > 0 ? grad.stops : [
    { id: "1", offset: 0, color: "#3B82F6" },
    { id: "2", offset: 1, color: "#06B6D4" }
  ];
  for (const s of stops) {
    g.addColorStop(Math.min(1, Math.max(0, s.offset)), s.color);
  }
  return g;
}
function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16) || 0,
      g: parseInt(clean[1] + clean[1], 16) || 0,
      b: parseInt(clean[2] + clean[2], 16) || 0
    };
  }
  return {
    r: parseInt(clean.slice(0, 2), 16) || 0,
    g: parseInt(clean.slice(2, 4), 16) || 0,
    b: parseInt(clean.slice(4, 6), 16) || 0
  };
}
function darkenHex(hex, percent) {
  const { r: r2, g, b } = hexToRgb(hex.startsWith("#") ? hex : "#1E3A8A");
  const factor = Math.max(0, 1 - percent / 100);
  const nr = Math.round(r2 * factor);
  const ng2 = Math.round(g * factor);
  const nb2 = Math.round(b * factor);
  return `rgb(${nr}, ${ng2}, ${nb2})`;
}
function buildShapePath(ctx, kind, w2, h, radius = 28) {
  const hw = w2 / 2;
  const hh2 = h / 2;
  ctx.beginPath();
  switch (kind) {
    case "circle": {
      const r2 = Math.min(hw, hh2);
      ctx.arc(0, 0, r2, 0, Math.PI * 2);
      break;
    }
    case "oval":
      ctx.ellipse(0, 0, hw, hh2, 0, 0, Math.PI * 2);
      break;
    case "triangle":
      ctx.moveTo(0, -hh2);
      ctx.lineTo(hw, hh2);
      ctx.lineTo(-hw, hh2);
      ctx.closePath();
      break;
    case "right-triangle":
      ctx.moveTo(-hw, -hh2);
      ctx.lineTo(hw, hh2);
      ctx.lineTo(-hw, hh2);
      ctx.closePath();
      break;
    case "diamond":
      ctx.moveTo(0, -hh2);
      ctx.lineTo(hw, 0);
      ctx.lineTo(0, hh2);
      ctx.lineTo(-hw, 0);
      ctx.closePath();
      break;
    case "pentagon":
    case "hexagon":
    case "octagon": {
      const sides = kind === "pentagon" ? 5 : kind === "hexagon" ? 6 : 8;
      for (let i = 0; i < sides; i++) {
        const ang = i * 2 * Math.PI / sides - Math.PI / 2;
        const px = Math.cos(ang) * hw;
        const py = Math.sin(ang) * hh2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    }
    case "star":
    case "star-6": {
      const spikes = kind === "star-6" ? 6 : 5;
      const outerR = Math.min(hw, hh2);
      const innerR = outerR * 0.45;
      for (let i = 0; i < spikes * 2; i++) {
        const r2 = i % 2 === 0 ? outerR : innerR;
        const angle = i * Math.PI / spikes - Math.PI / 2;
        const px = Math.cos(angle) * r2;
        const py = Math.sin(angle) * r2;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      break;
    }
    case "heart": {
      const topCurveHeight = hh2 * 0.6;
      ctx.moveTo(0, -hh2 * 0.35);
      ctx.bezierCurveTo(0, -hh2, -hw, -hh2, -hw, -hh2 * 0.35);
      ctx.bezierCurveTo(-hw, topCurveHeight * 0.5, 0, hh2 * 0.65, 0, hh2);
      ctx.bezierCurveTo(0, hh2 * 0.65, hw, topCurveHeight * 0.5, hw, -hh2 * 0.35);
      ctx.bezierCurveTo(hw, -hh2, 0, -hh2, 0, -hh2 * 0.35);
      ctx.closePath();
      break;
    }
    case "cross": {
      const t2 = Math.min(hw, hh2) * 0.36;
      ctx.moveTo(-t2, -hh2);
      ctx.lineTo(t2, -hh2);
      ctx.lineTo(t2, -t2);
      ctx.lineTo(hw, -t2);
      ctx.lineTo(hw, t2);
      ctx.lineTo(t2, t2);
      ctx.lineTo(t2, hh2);
      ctx.lineTo(-t2, hh2);
      ctx.lineTo(-t2, t2);
      ctx.lineTo(-hw, t2);
      ctx.lineTo(-hw, -t2);
      ctx.lineTo(-t2, -t2);
      ctx.closePath();
      break;
    }
    case "shield":
      ctx.moveTo(0, -hh2);
      ctx.lineTo(hw, -hh2 * 0.62);
      ctx.quadraticCurveTo(hw, hh2 * 0.45, 0, hh2);
      ctx.quadraticCurveTo(-hw, hh2 * 0.45, -hw, -hh2 * 0.62);
      ctx.closePath();
      break;
    case "speech": {
      const bh2 = hh2 * 0.72;
      ctx.roundRect(-hw, -hh2, w2, bh2 * 2, Math.min(24, radius));
      ctx.moveTo(-hw * 0.3, bh2);
      ctx.lineTo(-hw * 0.5, hh2);
      ctx.lineTo(hw * 0.05, bh2);
      ctx.closePath();
      break;
    }
    case "rounded":
      ctx.roundRect(-hw, -hh2, w2, h, Math.max(0, radius));
      break;
    case "rect":
    default:
      ctx.roundRect(-hw, -hh2, w2, h, 0);
      break;
  }
}
function getLayerFillStyle(ctx, layer, imageCache, onAsyncAssetLoaded) {
  if (layer.fillType === "gradient" && layer.fillGradient) {
    return createCanvasGradient(
      ctx,
      layer.fillGradient,
      -layer.width / 2,
      -layer.height / 2,
      layer.width,
      layer.height
    );
  }
  if (layer.fillType === "texture" && layer.textureDataUrl) {
    const img = imageCache[layer.textureDataUrl];
    if (img && img.complete) {
      const pat = ctx.createPattern(img, "repeat");
      if (pat) {
        const s = Math.max(0.1, (layer.textureScale || 100) / 100);
        if (typeof DOMMatrix !== "undefined" && pat.setTransform) {
          pat.setTransform(new DOMMatrix().scale(s, s));
        }
        return pat;
      }
    } else {
      const newImg = new Image();
      newImg.crossOrigin = "anonymous";
      newImg.onload = () => {
        imageCache[layer.textureDataUrl] = newImg;
        onAsyncAssetLoaded();
      };
      newImg.src = layer.textureDataUrl;
    }
  }
  return layer.fill || "#212121";
}
function getLayerStrokeStyle(ctx, layer) {
  if (layer.strokeType === "gradient" && layer.strokeGradient) {
    return createCanvasGradient(
      ctx,
      layer.strokeGradient,
      -layer.width / 2,
      -layer.height / 2,
      layer.width,
      layer.height
    );
  }
  return layer.strokeColor || "#000000";
}
function buildLayerFilterCss(layer) {
  const a = layer.adjustments;
  if (!a) return "none";
  const parts = [];
  const br = 100 + (a.brightness || 0) + (a.exposure || 0) * 0.6;
  if (br !== 100) parts.push(`brightness(${Math.max(10, br)}%)`);
  const ct = 100 + (a.contrast || 0) + (a.highlights || 0) * 0.25 - (a.shadows || 0) * 0.2;
  if (ct !== 100) parts.push(`contrast(${Math.max(10, ct)}%)`);
  const sat = 100 + (a.saturation || 0);
  if (sat !== 100) parts.push(`saturate(${Math.max(0, sat)}%)`);
  const hue = (a.hue || 0) + (a.warmth || 0) * 0.25;
  if (hue !== 0) parts.push(`hue-rotate(${Math.round(hue)}deg)`);
  if ((a.warmth || 0) > 10) parts.push(`sepia(${Math.min(60, Math.round(a.warmth * 0.45))}%)`);
  if ((a.blur || 0) > 0) parts.push(`blur(${a.blur}px)`);
  return parts.length > 0 ? parts.join(" ") : "none";
}
function buildGlobalFilterCss(gf) {
  const parts = [];
  let br = 100 + (gf.brightness || 0) + (gf.exposure || 0) * 0.6;
  let ct = 100 + (gf.contrast || 0) + (gf.highlights || 0) * 0.25 - (gf.shadows || 0) * 0.2 + (gf.sharpen || 0) * 0.25;
  let sat = 100 + (gf.saturation || 0);
  let hue = (gf.hue || 0) + (gf.warmth || 0) * 0.25;
  let sepia = (gf.warmth || 0) > 10 ? Math.min(60, Math.round(gf.warmth * 0.45)) : 0;
  if (gf.activeLut === "cinematic") {
    ct += 16;
    sat -= 12;
    hue -= 8;
  } else if (gf.activeLut === "vintage") {
    sepia = Math.max(sepia, 38);
    ct -= 6;
    br += 4;
  } else if (gf.activeLut === "bw") {
    sat = 0;
    ct += 18;
  } else if (gf.activeLut === "matte") {
    ct -= 14;
    br += 8;
    sat -= 15;
  } else if (gf.activeLut === "warm-gold") {
    sepia = Math.max(sepia, 26);
    sat += 18;
    br += 4;
  } else if (gf.activeLut === "cool-studio") {
    hue -= 16;
    ct += 10;
    sat += 8;
  }
  if (br !== 100) parts.push(`brightness(${Math.max(10, Math.round(br))}%)`);
  if (ct !== 100) parts.push(`contrast(${Math.max(10, Math.round(ct))}%)`);
  if (sat !== 100) parts.push(`saturate(${Math.max(0, Math.round(sat))}%)`);
  if (hue !== 0) parts.push(`hue-rotate(${Math.round(hue)}deg)`);
  if (sepia > 0) parts.push(`sepia(${sepia}%)`);
  return parts.length > 0 ? parts.join(" ") : "none";
}
function getChromaKeyedImage(img, layer, chromaCache) {
  const adj = layer.adjustments;
  if (!adj || !adj.chromaKeyEnabled) return img;
  const cacheKey = `${layer.id}_${adj.chromaColor}_${adj.chromaTolerance}_${adj.chromaSmooth}`;
  if (chromaCache[cacheKey]) return chromaCache[cacheKey];
  const off = document.createElement("canvas");
  const w2 = Math.min(1024, Math.max(1, img.naturalWidth || img.width || 512));
  const h = Math.min(1024, Math.max(1, img.naturalHeight || img.height || 512));
  off.width = w2;
  off.height = h;
  const octx = off.getContext("2d");
  if (!octx) return img;
  octx.drawImage(img, 0, 0, w2, h);
  try {
    const imgData = octx.getImageData(0, 0, w2, h);
    const data = imgData.data;
    const target = hexToRgb(adj.chromaColor || "#00FF00");
    const tol = (adj.chromaTolerance || 28) * 2.55;
    const smooth = Math.max(1, (adj.chromaSmooth || 8) * 2.55);
    for (let i = 0; i < data.length; i += 4) {
      const dr = data[i] - target.r;
      const dg2 = data[i + 1] - target.g;
      const db2 = data[i + 2] - target.b;
      const dist = Math.sqrt(dr * dr + dg2 * dg2 + db2 * db2);
      if (dist <= tol) {
        data[i + 3] = 0;
      } else if (dist <= tol + smooth) {
        const factor = (dist - tol) / smooth;
        data[i + 3] = Math.round(data[i + 3] * factor);
      }
    }
    octx.putImageData(imgData, 0, 0);
    chromaCache[cacheKey] = off;
    return off;
  } catch {
    return img;
  }
}
function renderLayerContent(ctx, layer, imageCache, chromaCache, onAsyncAssetLoaded, isReflectionPass = false) {
  const fillStyle = getLayerFillStyle(ctx, layer, imageCache, onAsyncAssetLoaded);
  const strokeStyle = getLayerStrokeStyle(ctx, layer);
  if (layer.maskEnabled && layer.maskPoints && layer.maskPoints.length >= 3) {
    ctx.beginPath();
    if (layer.maskMode === "out") {
      ctx.rect(-layer.width * 2, -layer.height * 2, layer.width * 4, layer.height * 4);
    }
    const pts = layer.maskPoints;
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < pts.length; i++) {
      const curr = pts[i];
      const next = pts[(i + 1) % pts.length];
      ctx.bezierCurveTo(curr.cp2x, curr.cp2y, next.cp1x, next.cp1y, next.x, next.y);
    }
    ctx.closePath();
    ctx.clip(layer.maskMode === "out" ? "evenodd" : "nonzero");
  }
  if (layer.type === "text") {
    const rawText = layer.text || "";
    const lines = rawText.split("\n");
    const fontSize = layer.fontSize || 80;
    const fontStyle = `${layer.italic ? "italic " : ""}${layer.bold ? "700 " : "400 "}${fontSize}px "${layer.fontFamily || "Montserrat"}", sans-serif`;
    ctx.font = fontStyle;
    ctx.textBaseline = "middle";
    const isRtl = RTL_REGEX.test(rawText);
    ctx.direction = isRtl ? "rtl" : "ltr";
    if ("letterSpacing" in ctx) {
      ctx.letterSpacing = `${layer.letterSpacing || 0}px`;
    }
    if ("wordSpacing" in ctx) {
      ctx.wordSpacing = `${layer.wordSpacing || 0}px`;
    }
    const lineH = fontSize * (layer.lineSpacing || 1.2);
    const totalH = lines.length * lineH;
    if (!isReflectionPass && layer.floorShadowEnabled) {
      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.45)";
      ctx.filter = `blur(${Math.max(4, layer.floorShadowBlur || 16)}px)`;
      ctx.beginPath();
      ctx.ellipse(0, totalH / 2 + fontSize * 0.35, layer.width * 0.42, Math.max(8, fontSize * 0.16), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (layer.bgEnabled && !isReflectionPass) {
      ctx.save();
      const padL = layer.bgPadLeft ?? 24;
      const padR = layer.bgPadRight ?? 24;
      const padT = layer.bgPadTop ?? 16;
      const padB = layer.bgPadBottom ?? 16;
      const bw = layer.width + padL + padR;
      const bh2 = Math.max(layer.height, totalH) + padT + padB;
      if (layer.bgFillType === "gradient" && layer.bgGradient) {
        ctx.fillStyle = createCanvasGradient(ctx, layer.bgGradient, -bw / 2, -bh2 / 2, bw, bh2);
      } else {
        ctx.fillStyle = layer.bgColor || "#2563EB";
      }
      ctx.beginPath();
      ctx.roundRect(-bw / 2, -bh2 / 2, bw, bh2, layer.bgRadius ?? 16);
      ctx.fill();
      ctx.restore();
    }
    const curve = layer.curveAngle || 0;
    if (Math.abs(curve) >= 2 && rawText.trim().length > 0) {
      const cleanLine = lines.join(" ");
      const chars = Array.from(cleanLine);
      const totalArcRad = curve / 100 * Math.PI * 1.65;
      const textWidth = Math.max(60, ctx.measureText(cleanLine).width + chars.length * (layer.letterSpacing || 0));
      const radius = textWidth / Math.max(0.08, Math.abs(totalArcRad));
      const startAngle = -totalArcRad / 2;
      const drawCurvedPass = (dxOffset, dyOffset, overrideFill, isStroke = false) => {
        ctx.save();
        ctx.translate(dxOffset, dyOffset);
        const dir = curve > 0 ? 1 : -1;
        ctx.translate(0, dir * radius);
        let accumW = 0;
        for (const ch2 of chars) {
          const cw = ctx.measureText(ch2).width + (layer.letterSpacing || 0);
          const frac = (accumW + cw / 2) / textWidth;
          const theta = startAngle + frac * totalArcRad;
          ctx.save();
          ctx.rotate(theta);
          ctx.translate(0, -dir * radius);
          ctx.textAlign = "center";
          if (isStroke && layer.strokeWidth > 0) {
            ctx.lineWidth = layer.strokeWidth * 2;
            ctx.lineJoin = "round";
            ctx.strokeStyle = strokeStyle;
            ctx.strokeText(ch2, 0, 0);
          } else {
            ctx.fillStyle = overrideFill || fillStyle;
            ctx.fillText(ch2, 0, 0);
          }
          ctx.restore();
          accumW += cw;
        }
        ctx.restore();
      };
      if (layer.depth3d > 0) {
        const rad = (layer.depthAngle || 135) * Math.PI / 180;
        const extrudeColor = darkenHex(layer.depthColor || "#1E3A8A", layer.depthDarken || 30);
        for (let d = layer.depth3d; d >= 1; d--) {
          drawCurvedPass(Math.cos(rad) * d * 0.85, Math.sin(rad) * d * 0.85, extrudeColor, false);
        }
      }
      if (layer.strokeWidth > 0) {
        drawCurvedPass(0, 0, void 0, true);
      }
      drawCurvedPass(0, 0, fillStyle, false);
    } else {
      const padL = layer.paddingLeft || 0;
      const padR = layer.paddingRight || 0;
      let wordGlobalCounter = 0;
      lines.forEach((line, idx) => {
        const ly = -totalH / 2 + idx * lineH + lineH / 2;
        const align = layer.align === "justify" ? "center" : layer.align || "center";
        ctx.textAlign = align;
        const lx = align === "left" ? -layer.width / 2 + 16 + padL : align === "right" ? layer.width / 2 - 16 - padR : (padL - padR) * 0.5;
        if (layer.depth3d && layer.depth3d > 0) {
          ctx.save();
          const rad = (layer.depthAngle || 135) * Math.PI / 180;
          const extrudeColor = darkenHex(layer.depthColor || "#1E3A8A", layer.depthDarken || 30);
          ctx.fillStyle = extrudeColor;
          for (let d = layer.depth3d; d >= 1; d--) {
            const pScale = layer.depthMode === "perspective" ? 1 - d * 6e-3 : 1;
            ctx.save();
            ctx.scale(pScale, pScale);
            ctx.fillText(line, lx + Math.cos(rad) * d * 0.85, ly + Math.sin(rad) * d * 0.85);
            ctx.restore();
          }
          ctx.restore();
        }
        if (layer.strokeWidth > 0) {
          ctx.lineWidth = layer.strokeWidth * 2;
          ctx.lineJoin = "round";
          ctx.strokeStyle = strokeStyle;
          ctx.strokeText(line, lx, ly);
        }
        const hasWordStyles = layer.wordStyles && layer.wordStyles.length > 0;
        if (hasWordStyles && !isRtl) {
          const words = line.split(" ");
          const fullW = ctx.measureText(line).width;
          let cursorX = align === "left" ? lx : align === "right" ? lx - fullW : lx - fullW / 2;
          ctx.save();
          ctx.textAlign = "left";
          words.forEach((w2, wIdx) => {
            var _a;
            const currentWordIdx = wordGlobalCounter + wIdx;
            const override = (_a = layer.wordStyles) == null ? void 0 : _a.find((ws) => ws.wordIndex === currentWordIdx);
            ctx.save();
            if (override == null ? void 0 : override.fontFamily) {
              ctx.font = `${layer.italic ? "italic " : ""}${layer.bold ? "700 " : "400 "}${fontSize}px "${override.fontFamily}", sans-serif`;
            }
            ctx.fillStyle = (override == null ? void 0 : override.color) || fillStyle;
            ctx.fillText(w2, cursorX, ly);
            const ww = ctx.measureText(w2 + " ").width;
            cursorX += ww;
            ctx.restore();
          });
          ctx.restore();
          wordGlobalCounter += words.length;
        } else {
          ctx.fillStyle = fillStyle;
          ctx.fillText(line, lx, ly);
        }
        if (layer.underline) {
          const measuredW = ctx.measureText(line).width;
          const ux = align === "left" ? lx : align === "right" ? lx - measuredW : lx - measuredW / 2;
          ctx.save();
          ctx.strokeStyle = fillStyle;
          ctx.lineWidth = Math.max(2, fontSize * 0.06);
          ctx.beginPath();
          ctx.moveTo(ux, ly + fontSize * 0.45);
          ctx.lineTo(ux + measuredW, ly + fontSize * 0.45);
          ctx.stroke();
          ctx.restore();
        }
        if (layer.innerShadowEnabled) {
          ctx.save();
          ctx.globalAlpha = 0.55;
          ctx.fillStyle = layer.innerShadowColor || "rgba(0,0,0,0.65)";
          ctx.fillText(line, lx + (layer.innerShadowOffsetX || 2) * 0.5, ly + (layer.innerShadowOffsetY || 2) * 0.5);
          ctx.restore();
        }
        if (layer.embossEnabled) {
          const eRad = (layer.embossAngle || 90) * Math.PI / 180;
          const bevel = Math.max(1, (layer.embossBevel || 4) * 0.35);
          const alpha = Math.min(0.85, (layer.embossIntensity || 65) / 100);
          ctx.save();
          ctx.globalAlpha = alpha * 0.7;
          ctx.fillStyle = "#FFFFFF";
          ctx.fillText(line, lx - Math.cos(eRad) * bevel, ly - Math.sin(eRad) * bevel);
          ctx.fillStyle = "rgba(0,0,0,0.75)";
          ctx.fillText(line, lx + Math.cos(eRad) * bevel, ly + Math.sin(eRad) * bevel);
          ctx.restore();
        }
      });
    }
  } else if (layer.type === "shape" || layer.type === "sticker") {
    const kind = layer.shapeKind || "rounded";
    const radius = layer.shapeRadius ?? 28;
    if (layer.depth3d && layer.depth3d > 0) {
      const rad = (layer.depthAngle || 135) * Math.PI / 180;
      const extrudeColor = darkenHex(layer.depthColor || layer.fill, layer.depthDarken || 35);
      for (let d = layer.depth3d; d >= 1; d--) {
        ctx.save();
        ctx.translate(Math.cos(rad) * d * 0.85, Math.sin(rad) * d * 0.85);
        buildShapePath(ctx, kind, layer.width, layer.height, radius);
        ctx.fillStyle = extrudeColor;
        ctx.fill();
        ctx.restore();
      }
    }
    buildShapePath(ctx, kind, layer.width, layer.height, radius);
    ctx.fillStyle = fillStyle;
    ctx.fill();
    if (layer.strokeWidth > 0) {
      ctx.lineWidth = layer.strokeWidth;
      ctx.strokeStyle = strokeStyle;
      ctx.stroke();
    }
    if (layer.embossEnabled) {
      const bevel = Math.max(1.5, (layer.embossBevel || 4) * 0.5);
      ctx.save();
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = bevel;
      ctx.stroke();
      ctx.restore();
    }
  } else if (layer.type === "arrow") {
    const hw = layer.width / 2;
    const shaft = Math.max(4, layer.arrowShaftWidth || 18);
    const headLen = Math.min(hw * 0.55, shaft * 2.4);
    const startHead = layer.arrowStartHead || "none";
    const endHead = layer.arrowEndHead || "triangle";
    const leftX = -hw + (startHead !== "none" ? headLen * 0.7 : 0);
    const rightX = hw - (endHead !== "none" ? headLen * 0.7 : 0);
    ctx.save();
    ctx.fillStyle = fillStyle;
    ctx.strokeStyle = strokeStyle;
    ctx.beginPath();
    ctx.roundRect(leftX, -shaft / 2, Math.max(8, rightX - leftX), shaft, shaft / 3);
    ctx.fill();
    if (layer.strokeWidth > 0) {
      ctx.lineWidth = layer.strokeWidth;
      ctx.stroke();
    }
    if (endHead === "triangle") {
      ctx.beginPath();
      ctx.moveTo(hw, 0);
      ctx.lineTo(hw - headLen, -headLen * 0.8);
      ctx.lineTo(hw - headLen, headLen * 0.8);
      ctx.closePath();
      ctx.fill();
    } else if (endHead === "circle") {
      ctx.beginPath();
      ctx.arc(hw - headLen * 0.4, 0, headLen * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (endHead === "diamond") {
      ctx.beginPath();
      ctx.moveTo(hw, 0);
      ctx.lineTo(hw - headLen * 0.5, -headLen * 0.6);
      ctx.lineTo(hw - headLen, 0);
      ctx.lineTo(hw - headLen * 0.5, headLen * 0.6);
      ctx.closePath();
      ctx.fill();
    } else if (endHead === "bar") {
      ctx.fillRect(hw - shaft * 0.6, -headLen * 0.8, shaft * 0.6, headLen * 1.6);
    }
    if (startHead === "triangle") {
      ctx.beginPath();
      ctx.moveTo(-hw, 0);
      ctx.lineTo(-hw + headLen, -headLen * 0.8);
      ctx.lineTo(-hw + headLen, headLen * 0.8);
      ctx.closePath();
      ctx.fill();
    } else if (startHead === "circle") {
      ctx.beginPath();
      ctx.arc(-hw + headLen * 0.4, 0, headLen * 0.45, 0, Math.PI * 2);
      ctx.fill();
    } else if (startHead === "diamond") {
      ctx.beginPath();
      ctx.moveTo(-hw, 0);
      ctx.lineTo(-hw + headLen * 0.5, -headLen * 0.6);
      ctx.lineTo(-hw + headLen, 0);
      ctx.lineTo(-hw + headLen * 0.5, headLen * 0.6);
      ctx.closePath();
      ctx.fill();
    } else if (startHead === "bar") {
      ctx.fillRect(-hw, -headLen * 0.8, shaft * 0.6, headLen * 1.6);
    }
    ctx.restore();
  } else if (layer.type === "bezier" && layer.bezierPoints && layer.bezierPoints.length >= 2) {
    const pts = layer.bezierPoints;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      ctx.bezierCurveTo(curr.cp2x, curr.cp2y, next.cp1x, next.cp1y, next.x, next.y);
    }
    if (layer.bezierClosed && pts.length > 2) {
      const last = pts[pts.length - 1];
      const first = pts[0];
      ctx.bezierCurveTo(last.cp2x, last.cp2y, first.cp1x, first.cp1y, first.x, first.y);
      ctx.closePath();
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    ctx.lineWidth = Math.max(2, layer.strokeWidth || 6);
    ctx.strokeStyle = layer.strokeWidth > 0 ? strokeStyle : fillStyle;
    ctx.stroke();
  } else if (layer.type === "drawing" && layer.drawingStrokes) {
    for (const st of layer.drawingStrokes) {
      if (st.points.length === 0) continue;
      ctx.save();
      if (st.isEraser) {
        ctx.globalCompositeOperation = "destination-out";
      }
      if (st.neonGlow && !st.isEraser) {
        ctx.shadowColor = st.color;
        ctx.shadowBlur = st.size * 1.8;
      }
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = st.size;
      ctx.strokeStyle = st.color;
      if (st.dashed) {
        ctx.setLineDash([st.size * 2, st.size * 1.4]);
      }
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        const prev = st.points[i - 1];
        const curr = st.points[i];
        const mx = (prev.x + curr.x) / 2;
        const my = (prev.y + curr.y) / 2;
        ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
      }
      ctx.stroke();
      if (st.fillInside && st.points.length > 2 && !st.isEraser) {
        ctx.closePath();
        ctx.fillStyle = st.color;
        ctx.globalAlpha = 0.35;
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (layer.type === "image" && layer.imageDataUrl) {
    const img = imageCache[layer.imageDataUrl];
    if (img && img.complete) {
      ctx.save();
      const hw = layer.width / 2;
      const hh2 = layer.height / 2;
      if (layer.cropShape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(hw, hh2), 0, Math.PI * 2);
        ctx.clip();
      } else if (layer.cropShape === "square") {
        const s = Math.min(layer.width, layer.height);
        ctx.beginPath();
        ctx.rect(-s / 2, -s / 2, s, s);
        ctx.clip();
      } else if (layer.cropShape === "4:5") {
        const cw = Math.min(layer.width, layer.height * 0.8);
        const ch2 = cw * 1.25;
        ctx.beginPath();
        ctx.rect(-cw / 2, -ch2 / 2, cw, ch2);
        ctx.clip();
      } else if (layer.cropShape === "16:9") {
        const cw = layer.width;
        const ch2 = Math.min(layer.height, cw * 9 / 16);
        ctx.beginPath();
        ctx.rect(-cw / 2, -ch2 / 2, cw, ch2);
        ctx.clip();
      }
      const sourceDrawable = getChromaKeyedImage(img, layer, chromaCache);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(sourceDrawable, -hw, -hh2, layer.width, layer.height);
      if (layer.colorTintAlpha && layer.colorTintAlpha > 0 && layer.colorTint) {
        ctx.save();
        ctx.globalAlpha = layer.colorTintAlpha;
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = layer.colorTint;
        ctx.fillRect(-hw, -hh2, layer.width, layer.height);
        ctx.restore();
      }
      if (layer.strokeWidth > 0) {
        ctx.lineWidth = layer.strokeWidth * 2;
        ctx.strokeStyle = strokeStyle;
        if (layer.cropShape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, Math.min(hw, hh2), 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.strokeRect(-hw, -hh2, layer.width, layer.height);
        }
      }
      ctx.restore();
    } else {
      const newImg = new Image();
      newImg.crossOrigin = "anonymous";
      newImg.onload = () => {
        imageCache[layer.imageDataUrl] = newImg;
        onAsyncAssetLoaded();
      };
      newImg.src = layer.imageDataUrl;
    }
  }
  if (layer.eraserStrokes && layer.eraserStrokes.length > 0) {
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    for (const st of layer.eraserStrokes) {
      if (st.points.length === 0) continue;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = st.size;
      ctx.beginPath();
      ctx.moveTo(st.points[0].x, st.points[0].y);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i].x, st.points[i].y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }
}
function renderStudioScene(ctx, opts) {
  const {
    canvasW,
    canvasH,
    bgMode,
    bgColor,
    bgGradient,
    bgImage,
    bgBlur,
    bgGalleryId,
    layers,
    selectedId,
    multiSelectedIds = [],
    activeTool,
    showGrid,
    gridRows,
    gridCols,
    showSafeMargins,
    snapGuides,
    globalFilters,
    fitWidth,
    includeSelectionOverlay,
    imageCache,
    chromaCache,
    onAsyncAssetLoaded
  } = opts;
  const outW = ctx.canvas.width;
  const outH = ctx.canvas.height;
  const sx = outW / Math.max(1, canvasW);
  const sy = outH / Math.max(1, canvasH);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, outW, outH);
  ctx.clip();
  ctx.scale(sx, sy);
  const globalCssFilter = buildGlobalFilterCss(globalFilters);
  if (globalCssFilter !== "none") {
    ctx.filter = globalCssFilter;
  }
  if (globalFilters.canvasRotation) {
    ctx.translate(canvasW / 2, canvasH / 2);
    ctx.rotate(globalFilters.canvasRotation * Math.PI / 180);
    ctx.translate(-canvasW / 2, -canvasH / 2);
  }
  if (bgMode === "transparent") {
    if (includeSelectionOverlay) {
      const tile = 28;
      for (let y2 = 0; y2 < canvasH; y2 += tile) {
        for (let x2 = 0; x2 < canvasW; x2 += tile) {
          ctx.fillStyle = (Math.floor(x2 / tile) + Math.floor(y2 / tile)) % 2 === 0 ? "#E6E9EE" : "#CBD2DC";
          ctx.fillRect(x2, y2, tile, tile);
        }
      }
    }
  } else if (bgMode === "color") {
    ctx.fillStyle = bgColor || "#FFFFFF";
    ctx.fillRect(0, 0, canvasW, canvasH);
  } else if (bgMode === "gradient") {
    ctx.fillStyle = createCanvasGradient(ctx, bgGradient, 0, 0, canvasW, canvasH);
    ctx.fillRect(0, 0, canvasW, canvasH);
  } else if (bgMode === "gallery") {
    const preset = BUILT_IN_BACKGROUNDS.find((b) => b.id === bgGalleryId) || BUILT_IN_BACKGROUNDS[0];
    const grad = ctx.createLinearGradient(0, 0, canvasW, canvasH);
    grad.addColorStop(0, preset.c1);
    grad.addColorStop(1, preset.c2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvasW, canvasH);
  } else if (bgMode === "image" && bgImage) {
    const img = imageCache[bgImage];
    if (img && img.complete) {
      ctx.save();
      if (bgBlur > 0) {
        ctx.filter = `${globalCssFilter !== "none" ? globalCssFilter + " " : ""}blur(${bgBlur}px)`;
      }
      ctx.drawImage(img, 0, 0, canvasW, canvasH);
      ctx.restore();
    } else {
      const newImg = new Image();
      newImg.crossOrigin = "anonymous";
      newImg.onload = () => {
        imageCache[bgImage] = newImg;
        onAsyncAssetLoaded();
      };
      newImg.src = bgImage;
    }
  }
  for (const layer of layers) {
    if (!layer.visible) continue;
    ctx.save();
    ctx.globalAlpha = layer.opacity;
    ctx.globalCompositeOperation = layer.blendMode || "source-over";
    const layerFilter = buildLayerFilterCss(layer);
    if (layerFilter !== "none") {
      ctx.filter = `${globalCssFilter !== "none" ? globalCssFilter + " " : ""}${layerFilter}`;
    }
    ctx.translate(layer.x, layer.y);
    const totalRotDeg = (layer.rotation || 0) + (layer.rotateZ || 0);
    ctx.rotate(totalRotDeg * Math.PI / 180);
    const cosY = Math.cos((layer.rotateY || 0) * Math.PI / 180);
    const cosX = Math.cos((layer.rotateX || 0) * Math.PI / 180);
    const skewX = Math.sin((layer.rotateY || 0) * Math.PI / 180) * 0.35;
    const skewY = Math.sin((layer.rotateX || 0) * Math.PI / 180) * 0.35;
    const scaleX = (layer.flipH ? -1 : 1) * Math.max(0.18, Math.abs(cosY));
    const scaleY = (layer.flipV ? -1 : 1) * Math.max(0.18, Math.abs(cosX));
    ctx.transform(scaleX, skewY, skewX, scaleY, 0, 0);
    if (layer.perspectiveEnabled && layer.perspectiveQuad) {
      const q2 = layer.perspectiveQuad;
      const w2 = Math.max(1, layer.width);
      const h = Math.max(1, layer.height);
      const pSkewX = (q2.bl.x - q2.tl.x) / h;
      const pSkewY = (q2.tr.y - q2.tl.y) / w2;
      const pScaleX = Math.max(0.25, 1 + (q2.tr.x - q2.tl.x) / w2);
      const pScaleY = Math.max(0.25, 1 + (q2.bl.y - q2.tl.y) / h);
      ctx.transform(pScaleX, pSkewY, pSkewX, pScaleY, (q2.tl.x + q2.br.x) * 0.25, (q2.tl.y + q2.br.y) * 0.25);
    }
    if (layer.shadowEnabled) {
      ctx.shadowColor = layer.shadowColor;
      ctx.shadowBlur = layer.shadowGlow ? Math.max(20, layer.shadowBlur * 1.6) : layer.shadowBlur;
      ctx.shadowOffsetX = layer.shadowGlow ? 0 : layer.shadowOffsetX;
      ctx.shadowOffsetY = layer.shadowGlow ? 0 : layer.shadowOffsetY;
    }
    renderLayerContent(ctx, layer, imageCache, chromaCache, onAsyncAssetLoaded, false);
    if (layer.reflectionEnabled) {
      ctx.save();
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.translate(0, layer.height + (layer.reflectionOffset ?? 8));
      ctx.scale(1, -1);
      ctx.globalAlpha = layer.opacity * (layer.reflectionAlpha ?? 0.4);
      renderLayerContent(ctx, layer, imageCache, chromaCache, onAsyncAssetLoaded, true);
      ctx.restore();
    }
    ctx.restore();
  }
  ctx.filter = "none";
  if (globalFilters.stripesEnabled && globalFilters.stripesAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = globalFilters.stripesAlpha;
    ctx.fillStyle = "#000000";
    const step = Math.max(6, Math.round(canvasH / Math.max(4, globalFilters.stripesRepeat || 24)));
    for (let y2 = 0; y2 < canvasH; y2 += step) {
      ctx.fillRect(0, y2, canvasW, Math.max(2, step * 0.35));
    }
    ctx.restore();
  }
  if (globalFilters.vignetteEnabled && globalFilters.vignetteAlpha > 0) {
    ctx.save();
    const cx = canvasW / 2;
    const cy = canvasH / 2;
    const r2 = Math.hypot(cx, cy);
    const vGrad = ctx.createRadialGradient(cx, cy, r2 * 0.35, cx, cy, r2);
    vGrad.addColorStop(0, "rgba(0,0,0,0)");
    const { r: vr, g: vg2, b: vb2 } = hexToRgb(globalFilters.vignetteColor || "#000000");
    vGrad.addColorStop(1, `rgba(${vr},${vg2},${vb2},${globalFilters.vignetteAlpha})`);
    ctx.fillStyle = vGrad;
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.restore();
  }
  if (globalFilters.noiseAlpha > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.45, globalFilters.noiseAlpha);
    const step = Math.max(4, Math.round(Math.min(canvasW, canvasH) / 140));
    for (let y2 = 0; y2 < canvasH; y2 += step * 2) {
      for (let x2 = 0; x2 < canvasW; x2 += step * 2) {
        const hash = Math.sin(x2 * 12.9898 + y2 * 78.233) * 43758.5453;
        const v2 = hash - Math.floor(hash) > 0.5 ? 255 : 0;
        ctx.fillStyle = `rgb(${v2},${v2},${v2})`;
        ctx.fillRect(x2, y2, step, step);
      }
    }
    ctx.restore();
  }
  if (includeSelectionOverlay) {
    const displayScale = fitWidth / Math.max(1, canvasW);
    const invScale = 1 / Math.max(0.15, displayScale);
    if (showGrid) {
      ctx.save();
      ctx.strokeStyle = "rgba(59, 130, 246, 0.45)";
      ctx.lineWidth = 1.75 * invScale;
      const cols = Math.max(2, gridCols || 3);
      const rows = Math.max(2, gridRows || 3);
      for (let c = 1; c < cols; c++) {
        ctx.beginPath();
        ctx.moveTo(canvasW * c / cols, 0);
        ctx.lineTo(canvasW * c / cols, canvasH);
        ctx.stroke();
      }
      for (let r2 = 1; r2 < rows; r2++) {
        ctx.beginPath();
        ctx.moveTo(0, canvasH * r2 / rows);
        ctx.lineTo(canvasW, canvasH * r2 / rows);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (showSafeMargins) {
      ctx.save();
      ctx.strokeStyle = "rgba(244, 63, 94, 0.65)";
      ctx.lineWidth = 1.75 * invScale;
      ctx.setLineDash([8 * invScale, 6 * invScale]);
      const mx = canvasW * 0.06;
      const my = canvasH * 0.06;
      ctx.strokeRect(mx, my, canvasW - mx * 2, canvasH - my * 2);
      ctx.restore();
    }
    if (snapGuides && (snapGuides.x !== void 0 || snapGuides.y !== void 0)) {
      ctx.save();
      ctx.strokeStyle = "#06B6D4";
      ctx.lineWidth = 2 * invScale;
      if (snapGuides.x !== void 0) {
        ctx.beginPath();
        ctx.moveTo(snapGuides.x, 0);
        ctx.lineTo(snapGuides.x, canvasH);
        ctx.stroke();
      }
      if (snapGuides.y !== void 0) {
        ctx.beginPath();
        ctx.moveTo(0, snapGuides.y);
        ctx.lineTo(canvasW, snapGuides.y);
        ctx.stroke();
      }
      ctx.restore();
    }
    for (const mId of multiSelectedIds) {
      if (mId === selectedId) continue;
      const ml2 = layers.find((l2) => l2.id === mId);
      if (!ml2 || !ml2.visible) continue;
      ctx.save();
      ctx.translate(ml2.x, ml2.y);
      ctx.rotate((ml2.rotation + (ml2.rotateZ || 0)) * Math.PI / 180);
      ctx.strokeStyle = "#8B5CF6";
      ctx.lineWidth = 2 * invScale;
      ctx.setLineDash([6 * invScale, 4 * invScale]);
      ctx.strokeRect(-ml2.width / 2, -ml2.height / 2, ml2.width, ml2.height);
      ctx.restore();
    }
    const selectedLayer = layers.find((l2) => l2.id === selectedId);
    if (selectedLayer && selectedLayer.visible) {
      const handleRadius = 15 * invScale;
      const innerRadius = 10.5 * invScale;
      ctx.save();
      ctx.translate(selectedLayer.x, selectedLayer.y);
      ctx.rotate((selectedLayer.rotation + (selectedLayer.rotateZ || 0)) * Math.PI / 180);
      const hw = selectedLayer.width / 2;
      const hh2 = selectedLayer.height / 2;
      ctx.strokeStyle = selectedLayer.locked ? "#F59E0B" : "#3B82F6";
      ctx.lineWidth = 2.25 * invScale;
      ctx.setLineDash([10 * invScale, 6 * invScale]);
      ctx.strokeRect(-hw, -hh2, selectedLayer.width, selectedLayer.height);
      ctx.setLineDash([]);
      if (!selectedLayer.locked) {
        if (activeTool === "perspective" && selectedLayer.perspectiveQuad) {
          const q2 = selectedLayer.perspectiveQuad;
          const corners = [
            { x: -hw + q2.tl.x, y: -hh2 + q2.tl.y },
            { x: hw + q2.tr.x, y: -hh2 + q2.tr.y },
            { x: hw + q2.br.x, y: hh2 + q2.br.y },
            { x: -hw + q2.bl.x, y: hh2 + q2.bl.y }
          ];
          ctx.beginPath();
          ctx.moveTo(corners[0].x, corners[0].y);
          corners.forEach((c) => ctx.lineTo(c.x, c.y));
          ctx.closePath();
          ctx.strokeStyle = "#EC4899";
          ctx.lineWidth = 2 * invScale;
          ctx.stroke();
          for (const c of corners) {
            ctx.beginPath();
            ctx.arc(c.x, c.y, handleRadius, 0, Math.PI * 2);
            ctx.fillStyle = "#FFFFFF";
            ctx.fill();
            ctx.beginPath();
            ctx.arc(c.x, c.y, innerRadius, 0, Math.PI * 2);
            ctx.fillStyle = "#EC4899";
            ctx.fill();
          }
        } else {
          ctx.beginPath();
          ctx.arc(-hw, hh2, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(-hw, hh2, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = "#2563EB";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(hw, hh2, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(hw, hh2, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = "#2563EB";
          ctx.fill();
          if (selectedLayer.type === "text" || selectedLayer.type === "arrow") {
            const pw = 14 * invScale;
            const ph2 = 36 * invScale;
            ctx.beginPath();
            ctx.roundRect(hw - pw / 2, -ph2 / 2, pw, ph2, 7 * invScale);
            ctx.fillStyle = "#FFFFFF";
            ctx.fill();
            ctx.beginPath();
            ctx.roundRect(hw - pw * 0.65 / 2, -(ph2 * 0.78) / 2, pw * 0.65, ph2 * 0.78, 5 * invScale);
            ctx.fillStyle = "#2563EB";
            ctx.fill();
          }
          const rotDist = 42 * invScale;
          ctx.beginPath();
          ctx.moveTo(0, hh2);
          ctx.lineTo(0, hh2 + rotDist);
          ctx.strokeStyle = "#3B82F6";
          ctx.lineWidth = 2.25 * invScale;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, hh2 + rotDist, handleRadius, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFFFF";
          ctx.fill();
          ctx.beginPath();
          ctx.arc(0, hh2 + rotDist, innerRadius, 0, Math.PI * 2);
          ctx.fillStyle = "#06B6D4";
          ctx.fill();
        }
        if (selectedLayer.type === "bezier" && selectedLayer.bezierPoints) {
          for (const pt of selectedLayer.bezierPoints) {
            ctx.beginPath();
            ctx.moveTo(pt.cp1x, pt.cp1y);
            ctx.lineTo(pt.x, pt.y);
            ctx.lineTo(pt.cp2x, pt.cp2y);
            ctx.strokeStyle = "#38BDF8";
            ctx.lineWidth = 1.5 * invScale;
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 7 * invScale, 0, Math.PI * 2);
            ctx.fillStyle = "#2563EB";
            ctx.fill();
          }
        }
      }
      ctx.restore();
    }
  }
  ctx.restore();
}
const DB_NAME = "pixelstudio_pro_db";
const DB_VERSION = 1;
function openStudioDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db2 = req.result;
      if (!db2.objectStoreNames.contains("projects")) {
        db2.createObjectStore("projects", { keyPath: "id" });
      }
      if (!db2.objectStoreNames.contains("drafts")) {
        db2.createObjectStore("drafts", { keyPath: "id" });
      }
      if (!db2.objectStoreNames.contains("fonts")) {
        db2.createObjectStore("fonts", { keyPath: "id" });
      }
      if (!db2.objectStoreNames.contains("styles")) {
        db2.createObjectStore("styles", { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
async function saveProjectToDb(project) {
  try {
    const db2 = await openStudioDb();
    await new Promise((resolve, reject) => {
      const tx = db2.transaction("projects", "readwrite");
      tx.objectStore("projects").put(project);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    try {
      const list = JSON.parse(localStorage.getItem("ps_projects") || "[]");
      const next = [project, ...list.filter((p2) => p2.id !== project.id)].slice(0, 20);
      localStorage.setItem("ps_projects", JSON.stringify(next));
    } catch {
    }
  }
}
async function loadProjectsFromDb() {
  try {
    const db2 = await openStudioDb();
    return await new Promise((resolve, reject) => {
      const tx = db2.transaction("projects", "readonly");
      const req = tx.objectStore("projects").getAll();
      req.onsuccess = () => {
        const res = req.result || [];
        res.sort((a, b) => b.updatedAt - a.updatedAt);
        resolve(res);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      return JSON.parse(localStorage.getItem("ps_projects") || "[]");
    } catch {
      return [];
    }
  }
}
async function deleteProjectFromDb(id2) {
  try {
    const db2 = await openStudioDb();
    await new Promise((resolve, reject) => {
      const tx = db2.transaction("projects", "readwrite");
      tx.objectStore("projects").delete(id2);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
  }
}
async function saveDraftToDb(project) {
  try {
    const db2 = await openStudioDb();
    await new Promise((resolve, reject) => {
      const tx = db2.transaction("drafts", "readwrite");
      tx.objectStore("drafts").put({ ...project, id: "autosave_draft" });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
  }
}
async function loadDraftFromDb() {
  try {
    const db2 = await openStudioDb();
    return await new Promise((resolve, reject) => {
      const tx = db2.transaction("drafts", "readonly");
      const req = tx.objectStore("drafts").get("autosave_draft");
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}
async function saveCustomFontToDb(record) {
  try {
    const db2 = await openStudioDb();
    await new Promise((resolve, reject) => {
      const tx = db2.transaction("fonts", "readwrite");
      tx.objectStore("fonts").put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
  }
}
async function loadCustomFontsFromDb() {
  try {
    const db2 = await openStudioDb();
    const records = await new Promise((resolve, reject) => {
      const tx = db2.transaction("fonts", "readonly");
      const req = tx.objectStore("fonts").getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
    const loaded = [];
    for (const rec of records) {
      try {
        const fontFace = new FontFace(rec.family, rec.buffer);
        await fontFace.load();
        document.fonts.add(fontFace);
        loaded.push({
          id: rec.id,
          label: rec.label,
          family: rec.family,
          category: "Custom"
        });
      } catch {
      }
    }
    return loaded;
  } catch {
    return [];
  }
}
async function saveTextStyleToDb(style) {
  try {
    const db2 = await openStudioDb();
    await new Promise((resolve, reject) => {
      const tx = db2.transaction("styles", "readwrite");
      tx.objectStore("styles").put(style);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
  }
}
async function loadTextStylesFromDb() {
  try {
    const db2 = await openStudioDb();
    return await new Promise((resolve, reject) => {
      const tx = db2.transaction("styles", "readonly");
      const req = tx.objectStore("styles").getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}
const SvgBase = ({
  size = 18,
  className = "",
  children
}) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "svg",
  {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: `shrink-0 ${className}`,
    "aria-hidden": "true",
    children
  }
);
const IconPlus = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 5v14M5 12h14" }) });
const IconMinus = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 12h14" }) });
const IconType = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "4 7 4 4 20 4 20 7" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "9", y1: "20", x2: "15", y2: "20" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "4", x2: "12", y2: "20" })
] });
const IconShapes = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "14", width: "7", height: "7", rx: "1.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "17.5", cy: "17.5", r: "3.5" })
] });
const IconImage = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "9", r: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" })
] });
const IconDownload = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "7 10 12 15 17 10" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "15", x2: "12", y2: "3" })
] });
const IconShare = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "18", cy: "5", r: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6", cy: "12", r: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "18", cy: "19", r: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
] });
const IconQuote = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" })
] });
const IconRefreshCw = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 3v5h-5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 16H3v5" })
] });
const IconSun = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-15.66 5.66 1.41-1.41m11.32-11.32 1.41-1.41" })
] });
const IconMoon = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }) });
const IconTrash = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 6h18" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "10", y1: "11", x2: "10", y2: "17" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "14", y1: "11", x2: "14", y2: "17" })
] });
const IconCopy = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
] });
const IconUndo = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 7v6h6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" })
] });
const IconRedo = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 7v6h-6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" })
] });
const IconZoom = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "21", x2: "16.65", y2: "16.65" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "11", y1: "8", x2: "11", y2: "14" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "8", y1: "11", x2: "14", y2: "11" })
] });
const IconGrid = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 9h18M3 15h18M9 3v18M15 3v18" })
] });
const IconMagnet = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m5 8 4 4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m12 15 4 4" })
] });
const IconLayers = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "2 17 12 22 22 17" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "2 12 12 17 22 12" })
] });
const IconEdit = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 20h9" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" })
] });
const IconPalette = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" })
] });
const IconBringFront = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m18 15-6-6-6 6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 6h12" })
] });
const IconSendBack = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m6 9 6 6 6-6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 18h12" })
] });
const IconTextSize = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 7V4h16v3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 20h6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 4v16" })
] });
const IconDroplet = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" }) });
const IconEyedropper = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m2 22 1-1h3l9-9" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 21v-3l9-9" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" })
] });
const IconFontFamily = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 20h4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 20h6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 14h6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m3 20 6-16h2l6 16" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 10v10" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 14a3 3 0 1 0 3 3" })
] });
const IconBoldStyle = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" })
] });
const IconItalicStyle = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "19", y1: "4", x2: "10", y2: "4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "14", y1: "20", x2: "5", y2: "20" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "15", y1: "4", x2: "9", y2: "20" })
] });
const IconUnderlineStyle = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 4v6a6 6 0 0 0 12 0V4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "4", y1: "20", x2: "20", y2: "20" })
] });
const IconStroke = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m15 5 4 4" })
] });
const IconCube3D = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "3.29 7 12 12 20.71 7" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "22", x2: "12", y2: "12" })
] });
const IconSquare = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "4", width: "16", height: "16", rx: "3" }) });
const IconTransparency = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 9h18M3 15h18M9 3v18M15 3v18", strokeOpacity: "0.6" })
] });
const IconGradient = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 17 17 3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 21 21 8" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 21 21 14" })
] });
const IconSparkles = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 3v4M3 5h4M19 17v4M17 19h4" })
] });
const IconSliders = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "4", y1: "21", x2: "4", y2: "14" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "4", y1: "10", x2: "4", y2: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "21", x2: "12", y2: "12" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "8", x2: "12", y2: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "20", y1: "21", x2: "20", y2: "16" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "20", y1: "12", x2: "20", y2: "3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "2", y1: "14", x2: "6", y2: "14" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "10", y1: "8", x2: "14", y2: "8" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "18", y1: "16", x2: "22", y2: "16" })
] });
const IconCanvasFrame = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "22", y1: "6", x2: "2", y2: "6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "22", y1: "18", x2: "2", y2: "18" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "6", y1: "2", x2: "6", y2: "22" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "18", y1: "2", x2: "18", y2: "22" })
] });
const IconEye = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "3" })
] });
const IconEyeOff = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "2", y1: "2", x2: "22", y2: "22" })
] });
const IconLock = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 11V7a5 5 0 0 1 10 0v4" })
] });
const IconUnlock = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "11", width: "18", height: "11", rx: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7 11V7a5 5 0 0 1 9.9-1" })
] });
const IconClose = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
] });
const IconChevronDown = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "6 9 12 15 18 9" }) });
const IconChevronUp = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "18 15 12 9 6 15" }) });
const IconUpload = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "17 8 12 3 7 8" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "3", x2: "12", y2: "15" })
] });
const IconAlignLeft = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "6", x2: "3", y2: "6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "15", y1: "12", x2: "3", y2: "12" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "17", y1: "18", x2: "3", y2: "18" })
] });
const IconAlignCenter = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "6", x2: "3", y2: "6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "17", y1: "12", x2: "7", y2: "12" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "19", y1: "18", x2: "5", y2: "18" })
] });
const IconAlignRight = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "6", x2: "3", y2: "6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "12", x2: "9", y2: "12" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "18", x2: "7", y2: "18" })
] });
const IconAlignJustify = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "6", x2: "3", y2: "6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "12", x2: "3", y2: "12" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "21", y1: "18", x2: "3", y2: "18" })
] });
const IconMove = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "5 9 2 12 5 15" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "9 5 12 2 15 5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "15 19 12 22 9 19" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "19 9 22 12 19 15" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "2", x2: "12", y2: "22" })
] });
const IconTarget = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "12", r: "2" })
] });
const IconRotate = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 3v5h-5" })
] });
const IconPerspective = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "6 4 18 4 21 20 3 20 6 4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "6", cy: "4", r: "1.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "18", cy: "4", r: "1.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "21", cy: "20", r: "1.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "3", cy: "20", r: "1.5" })
] });
const IconCurve = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 17a9 9 0 0 1 18 0" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "3", cy: "17", r: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "21", cy: "17", r: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "8", r: "2" })
] });
const IconSpacing = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 4v16" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 4v16" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 12h8" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m10 9-3 3 3 3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m14 9 3 3-3 3" })
] });
const IconShadow = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "4", y: "4", width: "12", height: "12", rx: "2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 20h10a2 2 0 0 0 2-2V8" })
] });
const IconEmboss = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "12", y1: "22", x2: "12", y2: "15.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "22 8.5 12 15.5 2 8.5" })
] });
const IconMask = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "9", cy: "9", r: "6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "15", cy: "15", r: "6" })
] });
const IconReflection = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m7 8 5-5 5 5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 12h18" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m7 16 5 5 5-5", strokeDasharray: "2 2" })
] });
const IconBrush = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" })
] });
const IconPenTool = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m12 19 7-7 3 3-7 7-3-3z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m2 2 7.586 7.586" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "11", cy: "11", r: "2" })
] });
const IconArrowRight = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "5", y1: "12", x2: "19", y2: "12" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: "12 5 19 12 12 19" })
] });
const IconEraser = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M22 21H7" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m5 11 9 9" })
] });
const IconCrop = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18 22V8a2 2 0 0 0-2-2H2" })
] });
const IconFlipH = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m3 7 5 5-5 5V7" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m21 7-5 5 5 5V7" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 20v2M12 14v2M12 8v2M12 2v2" })
] });
const IconFlipV = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m7 3 5 5 5-5H7" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m7 21 5-5 5 5H7" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M20 12h2M14 12h2M8 12h2M2 12h2" })
] });
const IconCamera = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "12", cy: "13", r: "3" })
] });
const IconFolder = (props) => /* @__PURE__ */ jsxRuntimeExports.jsx(SvgBase, { ...props, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }) });
const IconMerge = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m8 6 4-4 4 4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M12 2v10.3a4 4 0 0 1-1.172 2.828L4 22" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "m20 22-5-5" })
] });
const IconGroup = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "3", y: "3", width: "8", height: "8", rx: "1.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: "13", y: "13", width: "8", height: "8", rx: "1.5" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 4h6v6" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M10 20H4v-6" })
] });
const IconFullscreen = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M21 8V5a2 2 0 0 0-2-2h-3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M3 16v3a2 2 0 0 0 2 2h3" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" })
] });
const IconSticker = (props) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SvgBase, { ...props, children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M14 3v4a2 2 0 0 0 2 2h4" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "10", cy: "13", r: "1" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("circle", { cx: "14", cy: "13", r: "1" }),
  /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9.5 16.5c1 1 3.5 1 4.5 0" })
] });
const LayersPanel = ({
  layers,
  selectedId,
  multiSelectedIds,
  darkDock,
  onSelect,
  onToggleMultiSelect,
  onClose,
  onToggleVisible,
  onToggleLocked,
  onDuplicate,
  onDelete,
  onReorder,
  onChangeBlendMode,
  onMergeSelected,
  onGroupSelected,
  onQuickEdit
}) => {
  const [dragIdx, setDragIdx] = reactExports.useState(null);
  const selectedLayer = layers.find((l2) => l2.id === selectedId) || null;
  const glassClass = darkDock ? "glass-dark text-slate-100" : "glass-light text-slate-800";
  const tileBaseClass = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700";
  const tileActiveClass = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `absolute right-2.5 top-2.5 bottom-2.5 w-80 max-w-[90vw] rounded-2xl border p-3.5 flex flex-col z-30 shadow-2xl ${glassClass}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pb-2.5 mb-2.5 border-b border-current/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconLayers, { size: 16, className: "text-blue-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xs font-bold tracking-wide uppercase", children: [
              "Pro Layers (",
              layers.length,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: onClose,
              className: `min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border transition ${tileBaseClass}`,
              title: "Close Layers Panel",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconClose, { size: 15 })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-1.5 mb-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              disabled: multiSelectedIds.length < 2,
              onClick: onMergeSelected,
              className: `flex-1 min-h-[36px] px-2.5 py-1 rounded-[10px] border text-[11px] font-semibold flex items-center justify-center gap-1.5 disabled:opacity-35 transition ${tileBaseClass}`,
              title: "Flatten & Merge Checked Layers into One Raster Layer",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconMerge, { size: 14 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Merge (",
                  multiSelectedIds.length,
                  ")"
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              disabled: multiSelectedIds.length < 2,
              onClick: onGroupSelected,
              className: `flex-1 min-h-[36px] px-2.5 py-1 rounded-[10px] border text-[11px] font-semibold flex items-center justify-center gap-1.5 disabled:opacity-35 transition ${tileBaseClass}`,
              title: "Group / Ungroup Checked Layers",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconGroup, { size: 14 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Group" })
              ]
            }
          )
        ] }),
        selectedLayer && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 mb-2.5 px-2.5 py-1.5 rounded-[10px] border border-current/10 bg-current/[0.03]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-medium opacity-75", children: "Blend Mode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: selectedLayer.blendMode || "source-over",
              onChange: (e) => onChangeBlendMode(selectedLayer.id, e.target.value),
              className: `min-h-[30px] px-2 py-0.5 rounded-[8px] border text-xs font-medium outline-none ${darkDock ? "bg-slate-900 border-white/15 text-white" : "bg-white border-black/15 text-slate-800"}`,
              children: BLEND_MODES.map((bm) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: bm.value, children: bm.label }, bm.value))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto studio-scroll flex flex-col gap-2 pr-0.5", children: [...layers].reverse().map((l2, revIdx) => {
          const actualIdx = layers.length - 1 - revIdx;
          const isChecked = multiSelectedIds.includes(l2.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              draggable: true,
              onDragStart: () => setDragIdx(actualIdx),
              onDragOver: (e) => e.preventDefault(),
              onDrop: () => {
                if (dragIdx !== null && dragIdx !== actualIdx) {
                  onReorder(dragIdx, actualIdx);
                }
                setDragIdx(null);
              },
              onClick: () => onSelect(l2.id),
              className: `flex flex-col gap-1.5 p-2 rounded-[12px] cursor-pointer border transition ${l2.id === selectedId ? tileActiveClass : tileBaseClass}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "checkbox",
                        checked: isChecked,
                        onChange: (e) => {
                          e.stopPropagation();
                          onToggleMultiSelect(l2.id);
                        },
                        onClick: (e) => e.stopPropagation(),
                        className: "w-3.5 h-3.5 rounded accent-blue-600 cursor-pointer shrink-0",
                        title: "Select for Merge or Group"
                      }
                    ),
                    l2.type === "text" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconType, { size: 14, className: "opacity-75" }) : l2.type === "shape" || l2.type === "sticker" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconShapes, { size: 14, className: "opacity-75" }) : l2.type === "bezier" || l2.type === "drawing" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconPenTool, { size: 14, className: "opacity-75" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(IconImage, { size: 14, className: "opacity-75" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium truncate max-w-[115px]", children: l2.name }),
                    l2.groupId && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[9px] font-semibold", children: "GRP" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          onToggleVisible(l2.id);
                        },
                        className: `min-h-[30px] min-w-[30px] flex items-center justify-center rounded-lg border transition ${tileBaseClass}`,
                        title: l2.visible ? "Hide Layer" : "Show Layer",
                        children: l2.visible ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconEye, { size: 13 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(IconEyeOff, { size: 13, className: "opacity-45" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          onToggleLocked(l2.id);
                        },
                        className: `min-h-[30px] min-w-[30px] flex items-center justify-center rounded-lg border transition ${tileBaseClass}`,
                        title: l2.locked ? "Unlock Layer" : "Lock Layer",
                        children: l2.locked ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconLock, { size: 13, className: "text-amber-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(IconUnlock, { size: 13, className: "opacity-55" })
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1 border-t border-current/10 text-[10px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        disabled: actualIdx === layers.length - 1,
                        onClick: (e) => {
                          e.stopPropagation();
                          onReorder(actualIdx, actualIdx + 1);
                        },
                        className: `min-h-[26px] px-1.5 rounded border disabled:opacity-30 flex items-center gap-0.5 ${tileBaseClass}`,
                        title: "Move Up",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconBringFront, { size: 12 })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        disabled: actualIdx === 0,
                        onClick: (e) => {
                          e.stopPropagation();
                          onReorder(actualIdx, actualIdx - 1);
                        },
                        className: `min-h-[26px] px-1.5 rounded border disabled:opacity-30 flex items-center gap-0.5 ${tileBaseClass}`,
                        title: "Move Down",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSendBack, { size: 12 })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          onQuickEdit(l2);
                        },
                        className: `min-h-[26px] px-2 rounded border flex items-center gap-1 ${tileBaseClass}`,
                        title: "Quick Edit Layer",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(IconEdit, { size: 11 }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Edit" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          onDuplicate(l2.id);
                        },
                        className: `min-h-[26px] px-1.5 rounded border flex items-center ${tileBaseClass}`,
                        title: "Duplicate Layer",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconCopy, { size: 11 })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          onDelete(l2.id);
                        },
                        className: "min-h-[26px] px-1.5 rounded border border-red-500/30 bg-red-500/10 text-red-400 flex items-center",
                        title: "Delete Layer",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconTrash, { size: 11 })
                      }
                    )
                  ] })
                ] })
              ]
            },
            l2.id
          );
        }) })
      ]
    }
  );
};
const RES_PRESETS = [
  { label: "Default", w: 1080, h: 1080 },
  { label: "Medium HD", w: 1280, h: 1280 },
  { label: "High FHD", w: 1920, h: 1920 },
  { label: "Very High 2K", w: 2560, h: 2560 },
  { label: "Ultra 4K", w: 3840, h: 3840 },
  { label: "8K Master", w: 7680, h: 7680 }
];
const ExportModal = ({
  canvasW,
  canvasH,
  customWInput,
  customHInput,
  setCustomWInput,
  setCustomHInput,
  darkDock,
  previewDataUrl,
  onGeneratePreview,
  onClose,
  onExport
}) => {
  const [format, setFormat] = reactExports.useState("png");
  reactExports.useEffect(() => {
    onGeneratePreview == null ? void 0 : onGeneratePreview(format);
  }, [format, customWInput, customHInput, onGeneratePreview]);
  const glassClass = darkDock ? "glass-dark text-slate-100" : "glass-light text-slate-800";
  const tileBaseClass = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700";
  const tileActiveClass = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  const inputSurfaceClass = darkDock ? "bg-black/35 border-white/[0.1] text-white" : "bg-white border-black/[0.12] text-slate-900";
  const aspect = canvasW / Math.max(1, canvasH);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl p-5 w-full max-w-md border shadow-2xl my-auto ${glassClass}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold tracking-wide uppercase", children: "Export & Quick Share" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: `min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconClose, { size: 15 })
        }
      )
    ] }),
    previewDataUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3.5 flex flex-col items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-h-44 rounded-xl overflow-hidden border border-white/10 bg-black/30 flex items-center justify-center p-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: previewDataUrl,
          alt: "Export Preview",
          className: "max-h-40 w-auto object-contain rounded-lg select-auto"
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] opacity-80 text-center mt-1.5 leading-snug", children: "Tap Download, Share, or long-press the preview image to save to Gallery." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs font-medium opacity-75 mb-1.5", children: "Format" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1.5", children: [
        ["png", "PNG (Alpha)"],
        ["jpeg", "JPG"],
        ["webp", "WebP"],
        ["pdf", "Print PDF"]
      ].map(([fmt, lbl]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setFormat(fmt),
          className: `min-h-[38px] px-2 py-1 rounded-[10px] border text-xs font-semibold transition ${format === fmt ? tileActiveClass : tileBaseClass}`,
          children: lbl
        },
        fmt
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block text-xs font-medium opacity-75 mb-1.5", children: "Quality / Resolution Preset" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1.5", children: RES_PRESETS.map((p2) => {
        const targetW = p2.label === "Default" ? canvasW : p2.w;
        const targetH = p2.label === "Default" ? canvasH : Math.round(p2.w / aspect);
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              setCustomWInput(String(targetW));
              setCustomHInput(String(targetH));
            },
            className: `min-h-[36px] px-2 py-1 rounded-[10px] border text-[11px] font-medium transition ${tileBaseClass}`,
            children: p2.label
          },
          p2.label
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2.5 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs font-medium", children: [
        "Custom Width (px)",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            min: 64,
            max: 2e4,
            value: customWInput,
            onChange: (e) => setCustomWInput(e.target.value),
            className: `w-full min-h-[42px] mt-1 px-2.5 py-1.5 rounded-[10px] border text-sm font-mono ${inputSurfaceClass}`
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "text-xs font-medium", children: [
        "Custom Height (px)",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "number",
            min: 64,
            max: 2e4,
            value: customHInput,
            onChange: (e) => setCustomHInput(e.target.value),
            className: `w-full min-h-[42px] mt-1 px-2.5 py-1.5 rounded-[10px] border text-sm font-mono ${inputSurfaceClass}`
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-end gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: `min-h-[42px] px-3.5 py-1.5 rounded-[11px] border text-xs font-medium ${tileBaseClass}`,
          children: "Close"
        }
      ),
      format !== "pdf" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onExport(format, true),
          className: `min-h-[42px] px-3.5 py-1.5 rounded-[11px] border text-xs font-semibold flex items-center gap-1.5 ${tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconShare, { size: 15 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Share / Save to Photos" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onExport(format, false),
          className: "min-h-[42px] px-4 py-1.5 rounded-[11px] bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconDownload, { size: 15 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Download" })
          ]
        }
      )
    ] })
  ] }) });
};
const GRADIENT_PRESETS = [
  { name: "Cyber Blue", stops: ["#2563EB", "#06B6D4"] },
  { name: "Royal Gold", stops: ["#FEF08A", "#F59E0B", "#B45309"] },
  { name: "Neon Berry", stops: ["#EC4899", "#8B5CF6", "#3B82F6"] },
  { name: "Emerald Lush", stops: ["#10B981", "#047857"] },
  { name: "Sunset Fire", stops: ["#F97316", "#EF4444", "#7F1D1D"] },
  { name: "Silver Chrome", stops: ["#F8FAFC", "#64748B", "#0F172A"] }
];
const GradientEditor = ({ gradient, onChange, darkDock }) => {
  var _a;
  const stops = ((_a = gradient == null ? void 0 : gradient.stops) == null ? void 0 : _a.length) ? gradient.stops : [
    { id: "s1", offset: 0, color: "#2563EB" },
    { id: "s2", offset: 1, color: "#06B6D4" }
  ];
  const [activeStopId, setActiveStopId] = reactExports.useState(stops[0].id);
  const activeStop = stops.find((s) => s.id === activeStopId) || stops[0];
  const tileBase = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.04] hover:bg-slate-900/[0.08] border-black/[0.08] text-slate-700";
  const tileActive = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  const cssPreview = gradient.type === "radial" ? `radial-gradient(circle, ${[...stops].sort((a, b) => a.offset - b.offset).map((s) => `${s.color} ${Math.round(s.offset * 100)}%`).join(", ")})` : `linear-gradient(${gradient.angle}deg, ${[...stops].sort((a, b) => a.offset - b.offset).map((s) => `${s.color} ${Math.round(s.offset * 100)}%`).join(", ")})`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5 p-2.5 rounded-[12px] border border-current/10 bg-current/[0.02]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full h-7 rounded-[9px] border border-white/20 shadow-inner",
        style: { background: cssPreview }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onChange({ ...gradient, type: "linear" }),
          className: `min-h-[34px] px-2.5 py-1 rounded-[9px] border text-xs font-medium transition ${gradient.type === "linear" ? tileActive : tileBase}`,
          children: "Linear"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onChange({ ...gradient, type: "radial" }),
          className: `min-h-[34px] px-2.5 py-1 rounded-[9px] border text-xs font-medium transition ${gradient.type === "radial" ? tileActive : tileBase}`,
          children: "Radial"
        }
      ),
      gradient.type === "linear" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-xs flex-1 min-w-[130px] ml-auto", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-75 shrink-0", children: [
          gradient.angle,
          "°"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 360,
            value: gradient.angle || 0,
            onChange: (e) => onChange({ ...gradient, angle: Number(e.target.value) }),
            className: "studio-slider flex-1"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
      stops.map((st, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setActiveStopId(st.id),
          className: `min-h-[32px] px-2 py-1 rounded-[9px] border text-[11px] font-medium flex items-center gap-1.5 transition ${activeStop.id === st.id ? tileActive : tileBase}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 rounded-full border border-white/40", style: { backgroundColor: st.color } }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "#",
              idx + 1
            ] })
          ]
        },
        st.id
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            const newId = "stop-" + Date.now();
            const nextStops = [...stops, { id: newId, offset: 0.5, color: "#38BDF8" }];
            onChange({ ...gradient, stops: nextStops });
            setActiveStopId(newId);
          },
          className: `min-h-[32px] px-2 py-1 rounded-[9px] border text-[11px] font-semibold flex items-center gap-1 ${tileBase}`,
          title: "Add Gradient Stop",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconPlus, { size: 13 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Stop" })
          ]
        }
      ),
      stops.length > 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            const nextStops = stops.filter((s) => s.id !== activeStop.id);
            onChange({ ...gradient, stops: nextStops });
            setActiveStopId(nextStops[0].id);
          },
          className: "min-h-[32px] px-2 py-1 rounded-[9px] border border-red-500/30 bg-red-500/10 text-red-400 text-[11px] flex items-center",
          title: "Remove Stop",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconTrash, { size: 13 })
        }
      )
    ] }),
    activeStop && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-9 h-9 rounded-[10px] border border-current/20 overflow-hidden cursor-pointer shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "color",
            value: activeStop.color,
            onChange: (e) => {
              const next = stops.map((s) => s.id === activeStop.id ? { ...s, color: e.target.value } : s);
              onChange({ ...gradient, stops: next });
            },
            className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: activeStop.color } })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 text-xs flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-75 shrink-0", children: [
          "Pos ",
          Math.round(activeStop.offset * 100),
          "%"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 100,
            value: Math.round(activeStop.offset * 100),
            onChange: (e) => {
              const val = Number(e.target.value) / 100;
              const next = stops.map((s) => s.id === activeStop.id ? { ...s, offset: val } : s);
              onChange({ ...gradient, stops: next });
            },
            className: "studio-slider flex-1"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 pt-1 border-t border-current/10", children: GRADIENT_PRESETS.map((p2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => {
          const pStops = p2.stops.filter((c) => Boolean(c)).map((c, i, arr) => ({
            id: `p_${i}`,
            offset: i / Math.max(1, arr.length - 1),
            color: c
          }));
          onChange({ ...gradient, stops: pStops });
          setActiveStopId(pStops[0].id);
        },
        className: `min-h-[28px] px-2 py-0.5 rounded-[8px] border text-[10px] font-medium flex items-center gap-1.5 ${tileBase}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-3 h-3 rounded-full",
              style: { background: `linear-gradient(135deg, ${p2.stops[0]}, ${p2.stops[p2.stops.length - 1]})` }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: p2.name })
        ]
      },
      p2.name
    )) })
  ] });
};
const TextToolsPanel = ({
  selectedLayer,
  activeTool,
  setActiveTool,
  darkDock,
  canvasW,
  canvasH,
  allFonts,
  recentFonts,
  savedStyles,
  eyedropperTarget,
  setEyedropperTarget,
  onAddText,
  onOpenQuotes,
  onUpdateSelected,
  onDeleteSelected,
  onDuplicateSelected,
  onBringToFront,
  onSendToBack,
  onImportFont,
  onSaveStyle,
  onApplyStyle,
  onSelectFont
}) => {
  var _a, _b, _c, _d;
  const [nudgeStep, setNudgeStep] = reactExports.useState(8);
  const [fontFilter, setFontFilter] = reactExports.useState("All");
  const [selectedWordIdx, setSelectedWordIdx] = reactExports.useState(0);
  const tileBaseClass = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700";
  const tileActiveClass = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  const inputSurfaceClass = darkDock ? "bg-black/35 border-white/[0.1] text-white placeholder-slate-400" : "bg-white border-black/[0.12] text-slate-900 placeholder-slate-400";
  if (!selectedLayer || selectedLayer.type !== "text") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tool-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onAddText("New Text"),
          className: "flex flex-col items-center justify-center gap-1.5 min-h-[60px] p-2 rounded-[12px] bg-blue-600 text-white text-xs font-semibold shadow-sm active:scale-[0.98] transition",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconPlus, { size: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Add Text" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onOpenQuotes,
          className: `flex flex-col items-center justify-center gap-1.5 min-h-[60px] p-2 rounded-[12px] border text-xs font-semibold active:scale-[0.98] transition ${tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconQuote, { size: 18 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Quotes" })
          ]
        }
      )
    ] });
  }
  const visibleFonts = allFonts.filter((f2) => {
    if (fontFilter === "All") return true;
    if (fontFilter === "My Fonts") return f2.category === "Custom";
    if (fontFilter === "Recent") return recentFonts.includes(f2.family);
    return f2.category === fontFilter;
  });
  const handleTextureUpload = (e) => {
    var _a2;
    const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateSelected((l2) => ({ ...l2, fillType: "texture", textureDataUrl: reader.result }), true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const words = (selectedLayer.text || "").split(/\s+/).filter(Boolean);
  const TOOLS = [
    { id: "styles", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconPalette, { size: 16 }), label: "Styles", action: () => setActiveTool("styles") },
    { id: "edit", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconEdit, { size: 16 }), label: "Edit", action: () => setActiveTool("edit") },
    { id: "delete", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconTrash, { size: 16 }), label: "Delete", action: onDeleteSelected },
    { id: "copy", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconCopy, { size: 16 }), label: "Copy", action: onDuplicateSelected },
    { id: "front", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconBringFront, { size: 16 }), label: "To Front", action: onBringToFront },
    { id: "back", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSendBack, { size: 16 }), label: "To Back", action: onSendToBack },
    { id: "position", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconMove, { size: 16 }), label: "Position", action: () => setActiveTool("position") },
    { id: "relpos", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconTarget, { size: 16 }), label: "Align", action: () => setActiveTool("relpos") },
    { id: "size", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconTextSize, { size: 16 }), label: "Size", action: () => setActiveTool("size") },
    { id: "padding", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSpacing, { size: 16 }), label: "Padding", action: () => setActiveTool("padding") },
    { id: "color", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconDroplet, { size: 16 }), label: "Color", action: () => setActiveTool("color") },
    { id: "texture", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconImage, { size: 16 }), label: "Texture", action: () => setActiveTool("texture") },
    { id: "opacity", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconShadow, { size: 16 }), label: "Opacity", action: () => setActiveTool("opacity") },
    { id: "rotate", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconRotate, { size: 16 }), label: "Rotate", action: () => setActiveTool("rotate") },
    { id: "mask", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconMask, { size: 16 }), label: "Mask", action: () => setActiveTool("mask") },
    { id: "font", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconFontFamily, { size: 16 }), label: "Font", action: () => setActiveTool("font") },
    { id: "style", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconBoldStyle, { size: 16 }), label: "B / I / U", action: () => setActiveTool("style") },
    { id: "curve", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconCurve, { size: 16 }), label: "Curve", action: () => setActiveTool("curve") },
    { id: "bgbox", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSquare, { size: 16 }), label: "Bg Box", action: () => setActiveTool("bgbox") },
    { id: "align", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconAlignCenter, { size: 16 }), label: "Text Align", action: () => setActiveTool("align") },
    { id: "spacing", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSpacing, { size: 16 }), label: "Spacing", action: () => setActiveTool("spacing") },
    { id: "stroke", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconStroke, { size: 16 }), label: "Stroke", action: () => setActiveTool("stroke") },
    { id: "shadow", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconShadow, { size: 16 }), label: "Shadow", action: () => setActiveTool("shadow") },
    { id: "innershadow", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconShadow, { size: 16 }), label: "Inner Shd", action: () => setActiveTool("innershadow") },
    { id: "emboss", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconEmboss, { size: 16 }), label: "Emboss", action: () => setActiveTool("emboss") },
    { id: "perspective", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconPerspective, { size: 16 }), label: "Perspect.", action: () => setActiveTool("perspective") },
    { id: "3drotate", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconRotate, { size: 16 }), label: "3D Rotate", action: () => setActiveTool("3drotate") },
    { id: "3d", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconCube3D, { size: 16 }), label: "3D Text", action: () => setActiveTool("3d") },
    { id: "3dshadow", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconShadow, { size: 16 }), label: "3D Shadow", action: () => setActiveTool("3dshadow") },
    { id: "reflection", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconReflection, { size: 16 }), label: "Reflect", action: () => setActiveTool("reflection") }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tool-grid", children: TOOLS.map((t2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: t2.action,
        className: `flex flex-col items-center justify-center gap-1 min-h-[52px] px-1 py-1.5 rounded-[12px] text-[10.5px] font-medium border active:scale-[0.97] transition ${activeTool === t2.id ? tileActiveClass : tileBaseClass}`,
        children: [
          t2.icon,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "leading-tight text-center truncate max-w-full", children: t2.label })
        ]
      },
      t2.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5 pt-2.5 border-t border-current/10 text-xs", children: [
      activeTool === "styles" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold opacity-80", children: "Typography Styles" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: onSaveStyle,
              className: "min-h-[32px] px-2.5 py-1 rounded-[9px] bg-blue-600 text-white text-[11px] font-semibold flex items-center gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconPlus, { size: 13 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Save Current Style" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto studio-scroll", children: [...savedStyles, ...BUILT_IN_TEXT_STYLES].map((st) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onApplyStyle(st),
            className: `min-h-[42px] px-2.5 py-1.5 rounded-[11px] border text-left flex items-center justify-between transition ${tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold truncate", children: st.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "w-4 h-4 rounded-full border border-white/30 shrink-0 ml-1",
                  style: { backgroundColor: st.fill }
                }
              )
            ]
          },
          st.id
        )) })
      ] }),
      activeTool === "edit" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            rows: 2,
            value: selectedLayer.text || "",
            onChange: (e) => onUpdateSelected((l2) => ({
              ...l2,
              text: e.target.value,
              name: e.target.value.slice(0, 18) || "Text"
            })),
            placeholder: "Enter multi-line Latin, Malayalam, or Arabic text...",
            className: `w-full px-3 py-2 rounded-[11px] border text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-500/50 transition ${inputSurfaceClass}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, text: (l2.text || "").toUpperCase() }), true),
              className: `min-h-[32px] px-2.5 py-1 rounded-[9px] border text-[11px] font-medium ${tileBaseClass}`,
              children: "UPPERCASE"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, text: (l2.text || "").toLowerCase() }), true),
              className: `min-h-[32px] px-2.5 py-1 rounded-[9px] border text-[11px] font-medium ${tileBaseClass}`,
              children: "lowercase"
            }
          )
        ] })
      ] }),
      activeTool === "position" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Nudge Step (",
            nudgeStep,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 1,
              max: 50,
              value: nudgeStep,
              onChange: (e) => setNudgeStep(Number(e.target.value)),
              className: "studio-slider w-36"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, x: l2.x - nudgeStep })),
              className: `min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`,
              children: "Left"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, x: l2.x + nudgeStep })),
              className: `min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`,
              children: "Right"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, y: l2.y - nudgeStep })),
              className: `min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`,
              children: "Up"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, y: l2.y + nudgeStep })),
              className: `min-h-[36px] rounded-[10px] border font-semibold ${tileBaseClass}`,
              children: "Down"
            }
          )
        ] })
      ] }),
      activeTool === "relpos" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, x: l2.width / 2 + 24 }), true),
            className: `min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`,
            children: "Left Edge"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, x: canvasW / 2 }), true),
            className: `min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`,
            children: "H-Center"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, x: canvasW - l2.width / 2 - 24 }), true),
            className: `min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`,
            children: "Right Edge"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, y: l2.height / 2 + 24 }), true),
            className: `min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`,
            children: "Top Edge"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, y: canvasH / 2 }), true),
            className: `min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`,
            children: "V-Center"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, y: canvasH - l2.height / 2 - 24 }), true),
            className: `min-h-[38px] rounded-[10px] border font-medium ${tileBaseClass}`,
            children: "Bottom Edge"
          }
        )
      ] }),
      activeTool === "size" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Font Size (",
            selectedLayer.fontSize || 80,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 12,
              max: 320,
              value: selectedLayer.fontSize || 80,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, fontSize: Number(e.target.value) })),
              className: "studio-slider w-44"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Box Width (",
            selectedLayer.width,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 120,
              max: canvasW,
              value: selectedLayer.width,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, width: Number(e.target.value) })),
              className: "studio-slider w-44"
            }
          )
        ] })
      ] }),
      activeTool === "padding" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Left Padding (",
            selectedLayer.paddingLeft || 0,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 160,
              value: selectedLayer.paddingLeft || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, paddingLeft: Number(e.target.value) })),
              className: "studio-slider w-44"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Right Padding (",
            selectedLayer.paddingRight || 0,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 160,
              value: selectedLayer.paddingRight || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, paddingRight: Number(e.target.value) })),
              className: "studio-slider w-44"
            }
          )
        ] })
      ] }),
      activeTool === "color" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, fillType: "solid" })),
              className: `min-h-[34px] px-3 py-1 rounded-[9px] border font-medium ${selectedLayer.fillType === "solid" ? tileActiveClass : tileBaseClass}`,
              children: "Solid Color"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, fillType: "gradient" })),
              className: `min-h-[34px] px-3 py-1 rounded-[9px] border font-medium ${selectedLayer.fillType === "gradient" ? tileActiveClass : tileBaseClass}`,
              children: "Gradient"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setEyedropperTarget(eyedropperTarget === "layer-fill" ? null : "layer-fill"),
              className: `ml-auto min-h-[34px] px-2.5 py-1 rounded-[9px] border flex items-center gap-1 ${eyedropperTarget === "layer-fill" ? tileActiveClass : tileBaseClass}`,
              title: "Pick Color from Canvas",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconEyedropper, { size: 14 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Pick" })
              ]
            }
          )
        ] }),
        selectedLayer.fillType === "gradient" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          GradientEditor,
          {
            gradient: selectedLayer.fillGradient,
            onChange: (g) => onUpdateSelected((l2) => ({ ...l2, fillGradient: g })),
            darkDock
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-10 h-10 rounded-[10px] border border-current/20 overflow-hidden cursor-pointer shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "color",
                value: selectedLayer.fill,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, fill: e.target.value })),
                className: "absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: selectedLayer.fill } })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: selectedLayer.fill,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, fill: e.target.value })),
              className: `w-28 min-h-[38px] px-2.5 rounded-[10px] border font-mono text-xs ${inputSurfaceClass}`
            }
          )
        ] }),
        words.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 pt-2 border-t border-current/10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] opacity-75", children: "Per-Word Color Override" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            words.map((w2, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSelectedWordIdx(idx),
                className: `min-h-[28px] px-2 py-0.5 rounded-[8px] border text-[11px] ${selectedWordIdx === idx ? tileActiveClass : tileBaseClass}`,
                children: w2
              },
              idx
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-7 h-7 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer ml-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: ((_b = (_a = selectedLayer.wordStyles) == null ? void 0 : _a.find((ws) => ws.wordIndex === selectedWordIdx)) == null ? void 0 : _b.color) || selectedLayer.fill,
                  onChange: (e) => {
                    const val = e.target.value;
                    onUpdateSelected((l2) => {
                      const existing = l2.wordStyles || [];
                      const filtered = existing.filter((ws) => ws.wordIndex !== selectedWordIdx);
                      return {
                        ...l2,
                        wordStyles: [...filtered, { wordIndex: selectedWordIdx, color: val }]
                      };
                    });
                  },
                  className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "block w-full h-full",
                  style: {
                    backgroundColor: ((_d = (_c = selectedLayer.wordStyles) == null ? void 0 : _c.find((ws) => ws.wordIndex === selectedWordIdx)) == null ? void 0 : _d.color) || selectedLayer.fill
                  }
                }
              )
            ] })
          ] })
        ] })
      ] }),
      activeTool === "texture" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "min-h-[36px] px-3 py-1.5 rounded-[10px] bg-blue-600 text-white font-semibold cursor-pointer flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconUpload, { size: 14 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Upload Image Texture" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: handleTextureUpload })
          ] }),
          selectedLayer.fillType === "texture" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, fillType: "solid" }), true),
              className: `min-h-[36px] px-2.5 rounded-[10px] border ${tileBaseClass}`,
              children: "Clear Texture"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Texture Scale (",
            selectedLayer.textureScale || 100,
            "%)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 20,
              max: 300,
              value: selectedLayer.textureScale || 100,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, textureScale: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] })
      ] }),
      activeTool === "opacity" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
          "Opacity (",
          Math.round(selectedLayer.opacity * 100),
          "%)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 0.05,
            max: 1,
            step: 0.02,
            value: selectedLayer.opacity,
            onChange: (e) => onUpdateSelected((l2) => ({ ...l2, opacity: Number(e.target.value) })),
            className: "studio-slider w-44"
          }
        )
      ] }),
      activeTool === "rotate" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
          "Angle (",
          selectedLayer.rotation,
          "°)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: -180,
            max: 180,
            value: selectedLayer.rotation,
            onChange: (e) => onUpdateSelected((l2) => ({ ...l2, rotation: Number(e.target.value) })),
            className: "studio-slider w-40"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, rotation: 0 })),
            className: `min-h-[30px] px-2 rounded-[8px] border text-[11px] ${tileBaseClass}`,
            children: "0°"
          }
        )
      ] }),
      activeTool === "mask" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Bezier Clipping Mask" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: selectedLayer.maskEnabled,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, maskEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.maskEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, maskMode: "in" })),
              className: `min-h-[34px] px-3 rounded-[9px] border ${selectedLayer.maskMode === "in" ? tileActiveClass : tileBaseClass}`,
              children: "Mask In (Clip Inside)"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, maskMode: "out" })),
              className: `min-h-[34px] px-3 rounded-[9px] border ${selectedLayer.maskMode === "out" ? tileActiveClass : tileBaseClass}`,
              children: "Mask Out (Cut Center)"
            }
          )
        ] })
      ] }),
      activeTool === "font" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [
          ["All", "Malayalam", "Arabic", "Latin", "Recent", "My Fonts"].map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setFontFilter(cat),
              className: `min-h-[30px] px-2 py-0.5 rounded-[9px] border text-[11px] font-medium transition ${fontFilter === cat ? tileActiveClass : tileBaseClass}`,
              children: cat
            },
            cat
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "ml-auto min-h-[30px] px-2.5 py-0.5 rounded-[9px] text-[11px] font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/35 cursor-pointer flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconUpload, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: ".ttf/.otf" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: ".ttf,.otf,.woff,.woff2", className: "hidden", onChange: onImportFont })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5 max-h-36 overflow-y-auto studio-scroll pr-1", children: visibleFonts.map((f2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onSelectFont(f2.family),
            style: { fontFamily: `"${f2.family}", sans-serif` },
            className: `min-h-[38px] px-2.5 py-1.5 rounded-[10px] text-xs truncate border text-left transition ${selectedLayer.fontFamily === f2.family ? tileActiveClass : tileBaseClass}`,
            children: f2.label
          },
          f2.id
        )) })
      ] }),
      activeTool === "style" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, bold: !l2.bold })),
            className: `min-h-[38px] px-3.5 rounded-[10px] border flex items-center gap-1.5 ${selectedLayer.bold ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconBoldStyle, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Bold" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, italic: !l2.italic })),
            className: `min-h-[38px] px-3.5 rounded-[10px] border flex items-center gap-1.5 ${selectedLayer.italic ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconItalicStyle, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Italic" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, underline: !l2.underline })),
            className: `min-h-[38px] px-3.5 rounded-[10px] border flex items-center gap-1.5 ${selectedLayer.underline ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconUnderlineStyle, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Underline" })
            ]
          }
        )
      ] }),
      activeTool === "curve" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
          "Bend (",
          selectedLayer.curveAngle || 0,
          "%)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: -100,
            max: 100,
            value: selectedLayer.curveAngle || 0,
            onChange: (e) => onUpdateSelected((l2) => ({ ...l2, curveAngle: Number(e.target.value) })),
            className: "studio-slider w-40"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({ ...l2, curveAngle: 0 })),
            className: `min-h-[30px] px-2 rounded-[8px] border text-[11px] ${tileBaseClass}`,
            children: "Reset"
          }
        )
      ] }),
      activeTool === "bgbox" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Enable Background Box" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: Boolean(selectedLayer.bgEnabled),
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, bgEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.bgEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: selectedLayer.bgColor || "#2563EB",
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, bgColor: e.target.value })),
                  className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "block w-full h-full",
                  style: { backgroundColor: selectedLayer.bgColor || "#2563EB" }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-75", children: [
                "Radius (",
                selectedLayer.bgRadius ?? 16,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 80,
                  value: selectedLayer.bgRadius ?? 16,
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, bgRadius: Number(e.target.value) })),
                  className: "studio-slider flex-1"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Pad X" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 120,
                  value: selectedLayer.bgPadLeft ?? 24,
                  onChange: (e) => {
                    const v2 = Number(e.target.value);
                    onUpdateSelected((l2) => ({ ...l2, bgPadLeft: v2, bgPadRight: v2 }));
                  },
                  className: "studio-slider w-24"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Pad Y" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 120,
                  value: selectedLayer.bgPadTop ?? 16,
                  onChange: (e) => {
                    const v2 = Number(e.target.value);
                    onUpdateSelected((l2) => ({ ...l2, bgPadTop: v2, bgPadBottom: v2 }));
                  },
                  className: "studio-slider w-24"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      activeTool === "align" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1.5", children: [
        ["left", "Left", /* @__PURE__ */ jsxRuntimeExports.jsx(IconAlignLeft, { size: 15 })],
        ["center", "Center", /* @__PURE__ */ jsxRuntimeExports.jsx(IconAlignCenter, { size: 15 })],
        ["right", "Right", /* @__PURE__ */ jsxRuntimeExports.jsx(IconAlignRight, { size: 15 })],
        ["justify", "Justify", /* @__PURE__ */ jsxRuntimeExports.jsx(IconAlignJustify, { size: 15 })]
      ].map(([al2, lbl, ic2]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => onUpdateSelected((l2) => ({ ...l2, align: al2 })),
          className: `min-h-[38px] rounded-[10px] border flex items-center justify-center gap-1 ${selectedLayer.align === al2 ? tileActiveClass : tileBaseClass}`,
          children: [
            ic2,
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: lbl })
          ]
        },
        al2
      )) }),
      activeTool === "spacing" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Letter Spacing (",
            selectedLayer.letterSpacing || 0,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: -10,
              max: 60,
              value: selectedLayer.letterSpacing || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, letterSpacing: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Word Spacing (",
            selectedLayer.wordSpacing || 0,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: -10,
              max: 80,
              value: selectedLayer.wordSpacing || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, wordSpacing: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Line Spacing (",
            (selectedLayer.lineSpacing || 1.2).toFixed(2),
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0.7,
              max: 2.5,
              step: 0.05,
              value: selectedLayer.lineSpacing || 1.2,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, lineSpacing: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] })
      ] }),
      activeTool === "stroke" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "color",
              value: selectedLayer.strokeColor,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, strokeColor: e.target.value })),
              className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: selectedLayer.strokeColor } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Width (",
            selectedLayer.strokeWidth,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 30,
              value: selectedLayer.strokeWidth,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, strokeWidth: Number(e.target.value) })),
              className: "studio-slider flex-1"
            }
          )
        ] })
      ] }) }),
      activeTool === "shadow" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Drop Shadow & Outer Glow" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: selectedLayer.shadowEnabled,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, shadowEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.shadowEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: selectedLayer.shadowColor.startsWith("#") ? selectedLayer.shadowColor : "#000000",
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, shadowColor: e.target.value })),
                  className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: selectedLayer.shadowColor } })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
                "Blur (",
                selectedLayer.shadowBlur,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 60,
                  value: selectedLayer.shadowBlur,
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, shadowBlur: Number(e.target.value) })),
                  className: "studio-slider flex-1"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, shadowGlow: !l2.shadowGlow })),
                className: `min-h-[34px] px-2.5 rounded-[9px] border ${selectedLayer.shadowGlow ? tileActiveClass : tileBaseClass}`,
                children: "Outer Glow"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Offset X" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: -50,
                  max: 50,
                  value: selectedLayer.shadowOffsetX,
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, shadowOffsetX: Number(e.target.value) })),
                  className: "studio-slider w-24"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Offset Y" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: -50,
                  max: 50,
                  value: selectedLayer.shadowOffsetY,
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, shadowOffsetY: Number(e.target.value) })),
                  className: "studio-slider w-24"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      activeTool === "innershadow" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Inner Shadow" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: selectedLayer.innerShadowEnabled,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, innerShadowEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.innerShadowEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Offset X" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: -20,
                max: 20,
                value: selectedLayer.innerShadowOffsetX,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, innerShadowOffsetX: Number(e.target.value) })),
                className: "studio-slider w-24"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Offset Y" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: -20,
                max: 20,
                value: selectedLayer.innerShadowOffsetY,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, innerShadowOffsetY: Number(e.target.value) })),
                className: "studio-slider w-24"
              }
            )
          ] })
        ] })
      ] }),
      activeTool === "emboss" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "3D Bevel Emboss" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: selectedLayer.embossEnabled,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, embossEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.embossEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Light Angle (",
              selectedLayer.embossAngle,
              "°)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 360,
                value: selectedLayer.embossAngle,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, embossAngle: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Intensity (",
              selectedLayer.embossIntensity,
              "%)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 10,
                max: 100,
                value: selectedLayer.embossIntensity,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, embossIntensity: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Bevel Depth (",
              selectedLayer.embossBevel,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 1,
                max: 20,
                value: selectedLayer.embossBevel,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, embossBevel: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] })
      ] }),
      activeTool === "perspective" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "4-Corner Perspective Warp (Drag pink handles on canvas)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: selectedLayer.perspectiveEnabled,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, perspectiveEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.perspectiveEnabled && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onUpdateSelected((l2) => ({
              ...l2,
              perspectiveQuad: {
                tl: { x: 0, y: 0 },
                tr: { x: 0, y: 0 },
                br: { x: 0, y: 0 },
                bl: { x: 0, y: 0 }
              }
            })),
            className: `min-h-[34px] px-3 rounded-[9px] border self-start ${tileBaseClass}`,
            children: "Reset 4 Corners"
          }
        )
      ] }),
      activeTool === "3drotate" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "3D Tilt X (",
            selectedLayer.rotateX || 0,
            "°)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: -75,
              max: 75,
              value: selectedLayer.rotateX || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, rotateX: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "3D Tilt Y (",
            selectedLayer.rotateY || 0,
            "°)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: -75,
              max: 75,
              value: selectedLayer.rotateY || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, rotateY: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "3D Roll Z (",
            selectedLayer.rotateZ || 0,
            "°)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: -180,
              max: 180,
              value: selectedLayer.rotateZ || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, rotateZ: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] })
      ] }),
      activeTool === "3d" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, depthMode: "oblique" })),
              className: `min-h-[32px] px-2.5 rounded-[9px] border ${selectedLayer.depthMode !== "perspective" ? tileActiveClass : tileBaseClass}`,
              children: "Oblique 3D"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, depthMode: "perspective" })),
              className: `min-h-[32px] px-2.5 rounded-[9px] border ${selectedLayer.depthMode === "perspective" ? tileActiveClass : tileBaseClass}`,
              children: "Perspective 3D"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer ml-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "color",
                value: selectedLayer.depthColor || "#1E3A8A",
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, depthColor: e.target.value })),
                className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: selectedLayer.depthColor || "#1E3A8A" } })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "3D Depth (",
            selectedLayer.depth3d || 0,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 45,
              value: selectedLayer.depth3d || 0,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, depth3d: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Extrude Angle (",
            selectedLayer.depthAngle || 135,
            "°)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 360,
              value: selectedLayer.depthAngle || 135,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, depthAngle: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Darken (",
            selectedLayer.depthDarken || 30,
            "%)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 0,
              max: 85,
              value: selectedLayer.depthDarken || 30,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, depthDarken: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] })
      ] }),
      activeTool === "3dshadow" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "3D Floor Shadow" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: Boolean(selectedLayer.floorShadowEnabled),
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, floorShadowEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.floorShadowEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
            "Blur (",
            selectedLayer.floorShadowBlur || 18,
            ")"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 4,
              max: 50,
              value: selectedLayer.floorShadowBlur || 18,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, floorShadowBlur: Number(e.target.value) })),
              className: "studio-slider w-40"
            }
          )
        ] })
      ] }),
      activeTool === "reflection" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Mirror Floor Reflection" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: Boolean(selectedLayer.reflectionEnabled),
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, reflectionEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          )
        ] }),
        selectedLayer.reflectionEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Vertical Offset (",
              selectedLayer.reflectionOffset ?? 8,
              "px)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: -30,
                max: 80,
                value: selectedLayer.reflectionOffset ?? 8,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, reflectionOffset: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Fade Strength (",
              Math.round((selectedLayer.reflectionAlpha ?? 0.45) * 100),
              "%)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0.1,
                max: 0.95,
                step: 0.05,
                value: selectedLayer.reflectionAlpha ?? 0.45,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, reflectionAlpha: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
};
const ALL_SHAPES = [
  { kind: "rounded", label: "Rounded" },
  { kind: "rect", label: "Rectangle" },
  { kind: "circle", label: "Circle" },
  { kind: "oval", label: "Oval" },
  { kind: "triangle", label: "Triangle" },
  { kind: "right-triangle", label: "Right Tri" },
  { kind: "star", label: "5-Pt Star" },
  { kind: "star-6", label: "6-Pt Star" },
  { kind: "heart", label: "Heart" },
  { kind: "pentagon", label: "Pentagon" },
  { kind: "hexagon", label: "Hexagon" },
  { kind: "octagon", label: "Octagon" },
  { kind: "diamond", label: "Diamond" },
  { kind: "cross", label: "Cross" },
  { kind: "shield", label: "Shield" },
  { kind: "speech", label: "Speech" }
];
const ARROW_HEADS = [
  { value: "none", label: "None" },
  { value: "triangle", label: "Arrow" },
  { value: "circle", label: "Circle" },
  { value: "diamond", label: "Diamond" },
  { value: "bar", label: "Bar" }
];
const ObjectToolsPanel = ({
  selectedLayer,
  activeTool,
  setActiveTool,
  darkDock,
  canvasW,
  canvasH,
  drawConfig,
  setDrawConfig,
  eyedropperTarget,
  setEyedropperTarget,
  onAddShape,
  onAddSticker,
  onAddBezier,
  onAddArrow,
  onImportImage,
  onUpdateSelected,
  onDeleteSelected,
  onDuplicateSelected,
  onBringToFront,
  onSendToBack
}) => {
  var _a, _b;
  const [nudgeStep, setNudgeStep] = reactExports.useState(8);
  const tileBaseClass = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700";
  const tileActiveClass = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  const handleTextureUpload = (e) => {
    var _a2;
    const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateSelected((l2) => ({ ...l2, fillType: "texture", textureDataUrl: reader.result }), true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tool-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setDrawConfig((d) => ({ ...d, active: false }));
            setActiveTool("create-shapes");
          },
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${activeTool === "create-shapes" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconShapes, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shapes (16)" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setDrawConfig((d) => ({ ...d, active: false }));
            setActiveTool("create-stickers");
          },
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${activeTool === "create-stickers" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconSticker, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Stickers" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold cursor-pointer active:scale-[0.97] transition ${tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconImage, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Import Img" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: (e) => onImportImage(e, false, false) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setDrawConfig((d) => ({ ...d, active: !d.active, mode: "draw" }));
            setActiveTool("freehand-draw");
          },
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${drawConfig.active && drawConfig.mode === "draw" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconBrush, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Draw Pen" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setDrawConfig((d) => ({ ...d, active: false }));
            onAddBezier();
            setActiveTool("bezier-edit");
          },
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${activeTool === "bezier-edit" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconPenTool, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Bezier Pen" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => {
            setDrawConfig((d) => ({ ...d, active: false }));
            onAddArrow();
            setActiveTool("arrow-edit");
          },
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-semibold active:scale-[0.97] transition ${activeTool === "arrow-edit" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconArrowRight, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Arrow" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          disabled: !selectedLayer,
          onClick: onBringToFront,
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium disabled:opacity-30 active:scale-[0.97] transition ${tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconBringFront, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "To Front" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          disabled: !selectedLayer,
          onClick: onSendToBack,
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium disabled:opacity-30 active:scale-[0.97] transition ${tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconSendBack, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "To Back" })
          ]
        }
      )
    ] }),
    activeTool === "create-shapes" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-1.5 pt-2 border-t border-current/10", children: ALL_SHAPES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => onAddShape(s.kind),
        className: `min-h-[36px] px-1.5 py-1 rounded-[9px] border text-[11px] font-medium truncate transition ${tileBaseClass}`,
        children: s.label
      },
      s.kind
    )) }),
    activeTool === "create-stickers" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-1.5 pt-2 border-t border-current/10", children: VECTOR_STICKERS.map((stk) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => onAddSticker(stk),
        className: `min-h-[42px] px-2.5 py-1.5 rounded-[10px] border text-xs font-semibold flex items-center justify-between transition ${tileBaseClass}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: stk.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "w-4 h-4 rounded-full shrink-0 ml-1",
              style: { background: `linear-gradient(135deg, ${stk.color1}, ${stk.color2})` }
            }
          )
        ]
      },
      stk.id
    )) }),
    (activeTool === "freehand-draw" || drawConfig.active) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-2 border-t border-current/10 text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-blue-400", children: drawConfig.active ? "Freehand Drawing Active (Draw on Canvas)" : "Freehand Brush Settings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setDrawConfig((d) => ({ ...d, active: !d.active })),
            className: `min-h-[30px] px-2.5 rounded-[8px] border text-[11px] font-semibold ${drawConfig.active ? tileActiveClass : tileBaseClass}`,
            children: drawConfig.active ? "Done Drawing" : "Start Drawing"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "color",
              value: drawConfig.color,
              onChange: (e) => setDrawConfig((d) => ({ ...d, color: e.target.value })),
              className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: drawConfig.color } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-75", children: [
            "Size (",
            drawConfig.size,
            "px)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "range",
              min: 2,
              max: 64,
              value: drawConfig.size,
              onChange: (e) => setDrawConfig((d) => ({ ...d, size: Number(e.target.value) })),
              className: "studio-slider flex-1"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setDrawConfig((d) => ({ ...d, neonGlow: !d.neonGlow })),
            className: `min-h-[30px] px-2.5 rounded-[8px] border text-[11px] ${drawConfig.neonGlow ? tileActiveClass : tileBaseClass}`,
            children: "Neon Glow"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setDrawConfig((d) => ({ ...d, dashed: !d.dashed })),
            className: `min-h-[30px] px-2.5 rounded-[8px] border text-[11px] ${drawConfig.dashed ? tileActiveClass : tileBaseClass}`,
            children: "Dashed Line"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setDrawConfig((d) => ({ ...d, fillInside: !d.fillInside })),
            className: `min-h-[30px] px-2.5 rounded-[8px] border text-[11px] ${drawConfig.fillInside ? tileActiveClass : tileBaseClass}`,
            children: "Fill Inside"
          }
        )
      ] })
    ] }),
    selectedLayer && selectedLayer.type !== "text" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2 border-t border-current/10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tool-grid", children: [
        selectedLayer.type === "image" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium cursor-pointer ${tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconUpload, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Replace" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "file",
                  accept: "image/*",
                  className: "hidden",
                  onChange: (e) => onImportImage(e, false, true)
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-crop"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-crop" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconCrop, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Crop / Flip" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onDuplicateSelected,
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconCopy, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Copy" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onDeleteSelected,
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium text-red-400 ${tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconTrash, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Delete" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-pos"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-pos" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconMove, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Position" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-align"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-align" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconTarget, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Align" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-size"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-size" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconTextSize, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Rel. Size" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-color"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-color" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconDroplet, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Color/Tint" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-texture"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-texture" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconImage, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Texture" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-filters"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-filters" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconSliders, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Color Adj" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-stroke"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-stroke" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconStroke, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Stroke" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => {
              setDrawConfig((d) => ({ ...d, active: !d.active, mode: "eraser" }));
              setActiveTool("obj-eraser");
            },
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-eraser" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconEraser, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Eraser" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-chroma"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-chroma" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconEyedropper, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Erase Color" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-mask"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-mask" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconMask, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mask" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-shadow"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-shadow" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconShadow, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shadow" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-emboss"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-emboss" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconEmboss, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Emboss" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("perspective"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "perspective" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconPerspective, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Perspect." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-3d"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-3d" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconCube3D, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "3D Shape" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTool("obj-blend"),
            className: `flex flex-col items-center justify-center gap-1 min-h-[50px] p-1 rounded-[11px] border text-[10px] font-medium ${activeTool === "obj-blend" ? tileActiveClass : tileBaseClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IconLayers, { size: 15 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Blend" })
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-2 border-t border-current/10 text-xs", children: [
        activeTool === "bezier-edit" && selectedLayer.type === "bezier" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => {
                const pts = l2.bezierPoints || [];
                const last = pts[pts.length - 1] || { x: 0, y: 0 };
                return {
                  ...l2,
                  bezierPoints: [
                    ...pts,
                    {
                      x: last.x + 60,
                      y: last.y - 40,
                      cp1x: last.x + 20,
                      cp1y: last.y - 60,
                      cp2x: last.x + 80,
                      cp2y: last.y - 20
                    }
                  ]
                };
              }, true),
              className: `min-h-[34px] px-2.5 rounded-[9px] border flex items-center gap-1 ${tileBaseClass}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconPlus, { size: 13 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Add Node" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({
                ...l2,
                bezierClosed: !l2.bezierClosed
              })),
              className: `min-h-[34px] px-2.5 rounded-[9px] border ${selectedLayer.bezierClosed ? tileActiveClass : tileBaseClass}`,
              children: selectedLayer.bezierClosed ? "Closed Path (Filled)" : "Open Curve"
            }
          )
        ] }),
        activeTool === "arrow-edit" && selectedLayer.type === "arrow" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Start Head" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  value: selectedLayer.arrowStartHead || "none",
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, arrowStartHead: e.target.value })),
                  className: `min-h-[34px] px-2 rounded-[9px] border ${tileBaseClass}`,
                  children: ARROW_HEADS.map((ah2) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ah2.value, className: "text-slate-900", children: ah2.label }, ah2.value))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex flex-col gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "End Head" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  value: selectedLayer.arrowEndHead || "triangle",
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, arrowEndHead: e.target.value })),
                  className: `min-h-[34px] px-2 rounded-[9px] border ${tileBaseClass}`,
                  children: ARROW_HEADS.map((ah2) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: ah2.value, className: "text-slate-900", children: ah2.label }, ah2.value))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Shaft Thickness (",
              selectedLayer.arrowShaftWidth || 18,
              "px)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 4,
                max: 64,
                value: selectedLayer.arrowShaftWidth || 18,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, arrowShaftWidth: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] }),
        activeTool === "obj-crop" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, flipH: !l2.flipH }), true),
                className: `min-h-[34px] px-2.5 rounded-[9px] border flex items-center gap-1 ${selectedLayer.flipH ? tileActiveClass : tileBaseClass}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IconFlipH, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Flip H" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, flipV: !l2.flipV }), true),
                className: `min-h-[34px] px-2.5 rounded-[9px] border flex items-center gap-1 ${selectedLayer.flipV ? tileActiveClass : tileBaseClass}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IconFlipV, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Flip V" })
                ]
              }
            )
          ] }),
          selectedLayer.type === "image" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-1.5", children: ["none", "circle", "square", "4:5", "16:9"].map((cs) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, cropShape: cs }), true),
              className: `min-h-[32px] px-2.5 rounded-[9px] border uppercase text-[10px] font-semibold ${(selectedLayer.cropShape || "none") === cs ? tileActiveClass : tileBaseClass}`,
              children: cs === "none" ? "Full" : cs
            },
            cs
          )) })
        ] }),
        activeTool === "obj-pos" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Nudge (",
              nudgeStep,
              "px)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 1,
                max: 50,
                value: nudgeStep,
                onChange: (e) => setNudgeStep(Number(e.target.value)),
                className: "studio-slider w-36"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, x: l2.x - nudgeStep })),
                className: `min-h-[34px] rounded-[9px] border ${tileBaseClass}`,
                children: "Left"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, x: l2.x + nudgeStep })),
                className: `min-h-[34px] rounded-[9px] border ${tileBaseClass}`,
                children: "Right"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, y: l2.y - nudgeStep })),
                className: `min-h-[34px] rounded-[9px] border ${tileBaseClass}`,
                children: "Up"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, y: l2.y + nudgeStep })),
                className: `min-h-[34px] rounded-[9px] border ${tileBaseClass}`,
                children: "Down"
              }
            )
          ] })
        ] }),
        activeTool === "obj-align" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, x: l2.width / 2 + 24 }), true),
              className: `min-h-[36px] rounded-[9px] border ${tileBaseClass}`,
              children: "Left"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, x: canvasW / 2 }), true),
              className: `min-h-[36px] rounded-[9px] border ${tileBaseClass}`,
              children: "H-Center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, x: canvasW - l2.width / 2 - 24 }), true),
              className: `min-h-[36px] rounded-[9px] border ${tileBaseClass}`,
              children: "Right"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, y: l2.height / 2 + 24 }), true),
              className: `min-h-[36px] rounded-[9px] border ${tileBaseClass}`,
              children: "Top"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, y: canvasH / 2 }), true),
              className: `min-h-[36px] rounded-[9px] border ${tileBaseClass}`,
              children: "V-Center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, y: canvasH - l2.height / 2 - 24 }), true),
              className: `min-h-[36px] rounded-[9px] border ${tileBaseClass}`,
              children: "Bottom"
            }
          )
        ] }),
        activeTool === "obj-size" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Width (",
              Math.round(selectedLayer.width / canvasW * 100),
              "%)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 40,
                max: canvasW * 1.2,
                value: selectedLayer.width,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, width: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Height (",
              Math.round(selectedLayer.height / canvasH * 100),
              "%)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 40,
                max: canvasH * 1.2,
                value: selectedLayer.height,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, height: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Opacity (",
              Math.round(selectedLayer.opacity * 100),
              "%)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0.05,
                max: 1,
                step: 0.05,
                value: selectedLayer.opacity,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, opacity: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] }),
        activeTool === "obj-color" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: selectedLayer.type === "image" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "color",
                value: selectedLayer.colorTint || "#3B82F6",
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, colorTint: e.target.value })),
                className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "block w-full h-full",
                style: { backgroundColor: selectedLayer.colorTint || "#3B82F6" }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Color Tint (",
              Math.round((selectedLayer.colorTintAlpha || 0) * 100),
              "%)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 1,
                step: 0.05,
                value: selectedLayer.colorTintAlpha || 0,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, colorTintAlpha: Number(e.target.value) })),
                className: "studio-slider flex-1"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, fillType: "solid" })),
                className: `min-h-[32px] px-2.5 rounded-[9px] border ${selectedLayer.fillType === "solid" ? tileActiveClass : tileBaseClass}`,
                children: "Solid"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, fillType: "gradient" })),
                className: `min-h-[32px] px-2.5 rounded-[9px] border ${selectedLayer.fillType === "gradient" ? tileActiveClass : tileBaseClass}`,
                children: "Gradient"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer ml-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: selectedLayer.fill,
                  onChange: (e) => onUpdateSelected((l2) => ({ ...l2, fill: e.target.value })),
                  className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: selectedLayer.fill } })
            ] })
          ] }),
          selectedLayer.fillType === "gradient" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            GradientEditor,
            {
              gradient: selectedLayer.fillGradient,
              onChange: (g) => onUpdateSelected((l2) => ({ ...l2, fillGradient: g })),
              darkDock
            }
          )
        ] }) }),
        activeTool === "obj-texture" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "min-h-[36px] px-3 py-1.5 rounded-[10px] bg-blue-600 text-white font-semibold cursor-pointer flex items-center gap-1.5 self-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconUpload, { size: 14 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Upload Texture Pattern" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: handleTextureUpload })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Scale (",
              selectedLayer.textureScale || 100,
              "%)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 20,
                max: 300,
                value: selectedLayer.textureScale || 100,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, textureScale: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] }),
        activeTool === "obj-filters" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5 max-h-44 overflow-y-auto studio-scroll pr-1", children: [
          ["brightness", "Brightness", -100, 100],
          ["contrast", "Contrast", -100, 100],
          ["exposure", "Exposure", -100, 100],
          ["highlights", "Highlights", -100, 100],
          ["shadows", "Shadows", -100, 100],
          ["hue", "Hue", -180, 180],
          ["saturation", "Saturation", -100, 100],
          ["warmth", "Warmth", -100, 100],
          ["blur", "Gaussian Blur", 0, 30]
        ].map(([key, lbl, min, max]) => {
          var _a2, _b2;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2 min-h-[28px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              lbl,
              " (",
              Number(((_a2 = selectedLayer.adjustments) == null ? void 0 : _a2[key]) || 0),
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min,
                max,
                value: Number(((_b2 = selectedLayer.adjustments) == null ? void 0 : _b2[key]) || 0),
                onChange: (e) => onUpdateSelected((l2) => ({
                  ...l2,
                  adjustments: { ...l2.adjustments, [key]: Number(e.target.value) }
                })),
                className: "studio-slider w-36"
              }
            )
          ] }, key);
        }) }),
        activeTool === "obj-stroke" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-9 h-9 rounded-[9px] border border-current/20 overflow-hidden cursor-pointer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "color",
                value: selectedLayer.strokeColor,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, strokeColor: e.target.value })),
                className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: selectedLayer.strokeColor } })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Stroke Width (",
              selectedLayer.strokeWidth,
              "px)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 30,
                value: selectedLayer.strokeWidth,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, strokeWidth: Number(e.target.value) })),
                className: "studio-slider flex-1"
              }
            )
          ] })
        ] }),
        activeTool === "obj-eraser" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-blue-400", children: drawConfig.active && drawConfig.mode === "eraser" ? "Brush Eraser Active (Drag on layer)" : "Manual Brush Eraser" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setDrawConfig((d) => ({
                  ...d,
                  active: !(d.active && d.mode === "eraser"),
                  mode: "eraser"
                })),
                className: `min-h-[30px] px-2.5 rounded-[8px] border font-semibold ${drawConfig.active && drawConfig.mode === "eraser" ? tileActiveClass : tileBaseClass}`,
                children: drawConfig.active && drawConfig.mode === "eraser" ? "Stop Erasing" : "Enable Eraser"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Eraser Size (",
              drawConfig.size,
              "px)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 6,
                max: 80,
                value: drawConfig.size,
                onChange: (e) => setDrawConfig((d) => ({ ...d, size: Number(e.target.value) })),
                className: "studio-slider w-36"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => onUpdateSelected((l2) => ({ ...l2, eraserStrokes: [] }), true),
                className: `min-h-[30px] px-2 rounded-[8px] border ${tileBaseClass}`,
                children: "Restore"
              }
            )
          ] })
        ] }),
        activeTool === "obj-chroma" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Erase Color / Chroma Key" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: Boolean((_a = selectedLayer.adjustments) == null ? void 0 : _a.chromaKeyEnabled),
                onChange: (e) => onUpdateSelected(
                  (l2) => ({
                    ...l2,
                    adjustments: { ...l2.adjustments, chromaKeyEnabled: e.target.checked }
                  }),
                  true
                ),
                className: "w-4 h-4 accent-blue-600"
              }
            )
          ] }),
          ((_b = selectedLayer.adjustments) == null ? void 0 : _b.chromaKeyEnabled) && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-8 h-8 rounded-[8px] border border-current/20 overflow-hidden cursor-pointer", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "color",
                    value: selectedLayer.adjustments.chromaColor || "#00FF00",
                    onChange: (e) => onUpdateSelected((l2) => ({
                      ...l2,
                      adjustments: { ...l2.adjustments, chromaColor: e.target.value }
                    })),
                    className: "absolute -inset-2 w-12 h-12 cursor-pointer opacity-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "block w-full h-full",
                    style: { backgroundColor: selectedLayer.adjustments.chromaColor || "#00FF00" }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setEyedropperTarget(eyedropperTarget === "chroma" ? null : "chroma"),
                  className: `min-h-[32px] px-2.5 rounded-[8px] border flex items-center gap-1 ${eyedropperTarget === "chroma" ? tileActiveClass : tileBaseClass}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IconEyedropper, { size: 13 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Pick Key Color on Canvas" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
                "Tolerance (",
                selectedLayer.adjustments.chromaTolerance,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 2,
                  max: 85,
                  value: selectedLayer.adjustments.chromaTolerance,
                  onChange: (e) => onUpdateSelected((l2) => ({
                    ...l2,
                    adjustments: { ...l2.adjustments, chromaTolerance: Number(e.target.value) }
                  })),
                  className: "studio-slider w-40"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
                "Smooth Edges (",
                selectedLayer.adjustments.chromaSmooth,
                ")"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "range",
                  min: 0,
                  max: 30,
                  value: selectedLayer.adjustments.chromaSmooth,
                  onChange: (e) => onUpdateSelected((l2) => ({
                    ...l2,
                    adjustments: { ...l2.adjustments, chromaSmooth: Number(e.target.value) }
                  })),
                  className: "studio-slider w-40"
                }
              )
            ] })
          ] })
        ] }),
        activeTool === "obj-mask" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Bezier Clipping Mask" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: selectedLayer.maskEnabled,
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, maskEnabled: e.target.checked }), true),
              className: "w-4 h-4 accent-blue-600"
            }
          ),
          selectedLayer.maskEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => onUpdateSelected((l2) => ({ ...l2, maskMode: l2.maskMode === "in" ? "out" : "in" })),
              className: `min-h-[30px] px-2.5 rounded-[8px] border ${tileActiveClass}`,
              children: [
                "Mode: ",
                selectedLayer.maskMode.toUpperCase()
              ]
            }
          )
        ] }),
        activeTool === "obj-shadow" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Drop Shadow" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: selectedLayer.shadowEnabled,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, shadowEnabled: e.target.checked }), true),
                className: "w-4 h-4 accent-blue-600"
              }
            )
          ] }),
          selectedLayer.shadowEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Blur (",
              selectedLayer.shadowBlur,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 60,
                value: selectedLayer.shadowBlur,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, shadowBlur: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] }),
        activeTool === "obj-emboss" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: "Bevel Emboss" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: selectedLayer.embossEnabled,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, embossEnabled: e.target.checked }), true),
                className: "w-4 h-4 accent-blue-600"
              }
            )
          ] }),
          selectedLayer.embossEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "Bevel (",
              selectedLayer.embossBevel,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 1,
                max: 20,
                value: selectedLayer.embossBevel,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, embossBevel: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] }),
        activeTool === "obj-3d" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "3D Extrude Depth (",
              selectedLayer.depth3d || 0,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: 0,
                max: 40,
                value: selectedLayer.depth3d || 0,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, depth3d: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "3D Tilt X (",
              selectedLayer.rotateX || 0,
              "°)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: -75,
                max: 75,
                value: selectedLayer.rotateX || 0,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, rotateX: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
              "3D Tilt Y (",
              selectedLayer.rotateY || 0,
              "°)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "range",
                min: -75,
                max: 75,
                value: selectedLayer.rotateY || 0,
                onChange: (e) => onUpdateSelected((l2) => ({ ...l2, rotateY: Number(e.target.value) })),
                className: "studio-slider w-40"
              }
            )
          ] })
        ] }),
        activeTool === "obj-blend" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-80", children: "Layer Blend Mode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: selectedLayer.blendMode || "source-over",
              onChange: (e) => onUpdateSelected((l2) => ({ ...l2, blendMode: e.target.value }), true),
              className: `min-h-[34px] px-2.5 rounded-[9px] border ${tileBaseClass}`,
              children: BLEND_MODES.map((bm) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: bm.value, className: "text-slate-900", children: bm.label }, bm.value))
            }
          )
        ] })
      ] })
    ] })
  ] });
};
const ASPECT_PRESETS = [
  { label: "1:1 Square", w: 1080, h: 1080 },
  { label: "4:5 Portrait", w: 1080, h: 1350 },
  { label: "9:16 Story", w: 1080, h: 1920 },
  { label: "16:9 Thumb", w: 1920, h: 1080 },
  { label: "YT Banner", w: 2560, h: 1440 },
  { label: "A4 Poster", w: 2480, h: 3508 },
  { label: "A3 Print", w: 3508, h: 4960 }
];
const CanvasToolsPanel = ({
  bgMode,
  setBgMode,
  bgColor,
  setBgColor,
  bgGradient,
  setBgGradient,
  bgBlur,
  setBgBlur,
  bgGalleryId,
  setBgGalleryId,
  customWInput,
  customHInput,
  onChangeSize,
  showGrid,
  setShowGrid,
  gridRows,
  setGridRows,
  gridCols,
  setGridCols,
  snapToGrid,
  setSnapToGrid,
  showSafeMargins,
  setShowSafeMargins,
  darkDock,
  onImportBgImage,
  onOpenCamera
}) => {
  const tileBaseClass = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700";
  const tileActiveClass = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  const inputSurfaceClass = darkDock ? "bg-black/35 border-white/[0.1] text-white" : "bg-white border-black/[0.12] text-slate-900";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tool-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setBgMode("color"),
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${bgMode === "color" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconPalette, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Solid Color" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setBgMode("gradient"),
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${bgMode === "gradient" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconGradient, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Gradient" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setBgMode("transparent"),
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${bgMode === "transparent" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconTransparency, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Transp. PNG" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setBgMode("gallery"),
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${bgMode === "gallery" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconCanvasFrame, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Bg Gallery" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium cursor-pointer transition ${bgMode === "image" ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconUpload, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "From Image" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "file", accept: "image/*", className: "hidden", onChange: onImportBgImage })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onOpenCamera,
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconCamera, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Camera" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setShowGrid((g) => !g),
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${showGrid ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconGrid, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Grid Setup" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setShowSafeMargins((m2) => !m2),
          className: `flex flex-col items-center justify-center gap-1 min-h-[54px] p-1.5 rounded-[12px] border text-[10.5px] font-medium transition ${showSafeMargins ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconImage, { size: 17 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Safe Margin" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2.5 pt-2 border-t border-current/10", children: [
      bgMode === "color" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: "relative w-10 h-10 rounded-[10px] border border-current/20 overflow-hidden cursor-pointer shadow-sm shrink-0",
            title: "Background Color",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "color",
                  value: bgColor,
                  onChange: (e) => setBgColor(e.target.value),
                  className: "absolute -inset-2 w-14 h-14 cursor-pointer opacity-0"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: bgColor } })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: ["#FFFFFF", "#0F172A", "#1E293B", "#FEF3C7", "#E0F2FE", "#FCE7F3", "#ECFDF5"].map((sw) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setBgColor(sw),
            className: "w-7 h-7 rounded-full border border-current/25 shadow-sm",
            style: { backgroundColor: sw }
          },
          sw
        )) })
      ] }),
      bgMode === "gradient" && /* @__PURE__ */ jsxRuntimeExports.jsx(GradientEditor, { gradient: bgGradient, onChange: setBgGradient, darkDock }),
      bgMode === "gallery" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: BUILT_IN_BACKGROUNDS.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setBgGalleryId(b.id),
          className: `min-h-[38px] px-2.5 py-1 rounded-[10px] border text-left flex items-center justify-between ${bgGalleryId === b.id ? tileActiveClass : tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate font-medium", children: b.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-4 h-4 rounded-full border border-white/30 shrink-0 ml-1",
                style: { background: `linear-gradient(135deg, ${b.c1}, ${b.c2})` }
              }
            )
          ]
        },
        b.id
      )) }),
      bgMode === "image" && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
          "Background Blur (",
          bgBlur,
          "px)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 40,
            value: bgBlur,
            onChange: (e) => setBgBlur(Number(e.target.value)),
            className: "studio-slider w-40"
          }
        )
      ] }),
      showGrid && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 p-2 rounded-[10px] border border-current/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Cols" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 2,
              max: 16,
              value: gridCols,
              onChange: (e) => setGridCols(Math.max(2, Number(e.target.value) || 3)),
              className: `w-14 min-h-[32px] px-2 rounded-[8px] border text-center font-mono ${inputSurfaceClass}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75", children: "Rows" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 2,
              max: 16,
              value: gridRows,
              onChange: (e) => setGridRows(Math.max(2, Number(e.target.value) || 3)),
              className: `w-14 min-h-[32px] px-2 rounded-[8px] border text-center font-mono ${inputSurfaceClass}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setSnapToGrid((s) => !s),
            className: `ml-auto min-h-[32px] px-2.5 rounded-[8px] border font-semibold ${snapToGrid ? tileActiveClass : tileBaseClass}`,
            children: [
              "Magnet Snap: ",
              snapToGrid ? "ON" : "OFF"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-2 border-t border-current/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: ASPECT_PRESETS.map((ap) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onChangeSize(ap.w, ap.h),
            className: `min-h-[32px] px-2 py-1 rounded-[9px] border text-[11px] font-medium transition ${tileBaseClass}`,
            children: ap.label
          },
          ap.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-75 shrink-0", children: "Size (px):" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 64,
              max: 2e4,
              value: customWInput,
              onChange: (e) => {
                const v2 = parseInt(e.target.value, 10);
                onChangeSize(v2 >= 64 ? v2 : 1080, parseInt(customHInput, 10) || 1080);
              },
              className: `w-24 min-h-[36px] px-2.5 py-1 rounded-[9px] border text-xs font-mono ${inputSurfaceClass}`,
              placeholder: "Width"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-60", children: "×" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "number",
              min: 64,
              max: 2e4,
              value: customHInput,
              onChange: (e) => {
                const v2 = parseInt(e.target.value, 10);
                onChangeSize(parseInt(customWInput, 10) || 1080, v2 >= 64 ? v2 : 1080);
              },
              className: `w-24 min-h-[36px] px-2.5 py-1 rounded-[9px] border text-xs font-mono ${inputSurfaceClass}`,
              placeholder: "Height"
            }
          )
        ] })
      ] })
    ] })
  ] });
};
const LUT_PRESETS = [
  { id: "none", label: "Original" },
  { id: "cinematic", label: "Cinematic" },
  { id: "vintage", label: "Vintage" },
  { id: "bw", label: "B&W Mono" },
  { id: "matte", label: "Soft Matte" },
  { id: "warm-gold", label: "Warm Gold" },
  { id: "cool-studio", label: "Cool Studio" }
];
const FilterToolsPanel = ({
  globalFilters,
  setGlobalFilters,
  darkDock
}) => {
  const tileBaseClass = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700";
  const tileActiveClass = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 text-xs", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold opacity-80", children: "LUT Color Grading Presets" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setGlobalFilters({ ...DEFAULT_GLOBAL_FILTERS }),
          className: `min-h-[30px] px-2.5 rounded-[8px] border flex items-center gap-1 ${tileBaseClass}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IconRefreshCw, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Reset All" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: LUT_PRESETS.map((lut) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setGlobalFilters((f2) => ({ ...f2, activeLut: lut.id })),
        className: `min-h-[32px] px-2.5 py-1 rounded-[9px] border text-[11px] font-medium transition ${globalFilters.activeLut === lut.id ? tileActiveClass : tileBaseClass}`,
        children: lut.label
      },
      lut.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2 pt-2 border-t border-current/10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
          "Rotate Canvas (",
          globalFilters.canvasRotation,
          "°)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setGlobalFilters((f2) => ({ ...f2, canvasRotation: (f2.canvasRotation + 90) % 360 })),
              className: `min-h-[30px] px-2.5 rounded-[8px] border flex items-center gap-1 ${tileBaseClass}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(IconRotate, { size: 13 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "+90°" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setGlobalFilters((f2) => ({ ...f2, canvasRotation: 0 })),
              className: `min-h-[30px] px-2 rounded-[8px] border ${tileBaseClass}`,
              children: "0°"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: globalFilters.vignetteEnabled,
              onChange: (e) => setGlobalFilters((f2) => ({ ...f2, vignetteEnabled: e.target.checked })),
              className: "w-3.5 h-3.5 accent-blue-600"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-85", children: "Vignette" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "relative w-6 h-6 rounded border border-current/20 overflow-hidden cursor-pointer", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "color",
              value: globalFilters.vignetteColor,
              onChange: (e) => setGlobalFilters((f2) => ({ ...f2, vignetteColor: e.target.value })),
              className: "absolute -inset-2 w-10 h-10 cursor-pointer opacity-0"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-full h-full", style: { backgroundColor: globalFilters.vignetteColor } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 0.95,
            step: 0.05,
            value: globalFilters.vignetteAlpha,
            onChange: (e) => setGlobalFilters((f2) => ({
              ...f2,
              vignetteEnabled: true,
              vignetteAlpha: Number(e.target.value)
            })),
            className: "studio-slider w-32"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "checkbox",
              checked: globalFilters.stripesEnabled,
              onChange: (e) => setGlobalFilters((f2) => ({ ...f2, stripesEnabled: e.target.checked })),
              className: "w-3.5 h-3.5 accent-blue-600"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "opacity-85", children: "Scanline Stripes" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 0.02,
            max: 0.5,
            step: 0.02,
            value: globalFilters.stripesAlpha,
            onChange: (e) => setGlobalFilters((f2) => ({
              ...f2,
              stripesEnabled: true,
              stripesAlpha: Number(e.target.value)
            })),
            className: "studio-slider w-32"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-85", children: [
          "Film Noise / Grain (",
          Math.round(globalFilters.noiseAlpha * 100),
          "%)"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "range",
            min: 0,
            max: 0.35,
            step: 0.01,
            value: globalFilters.noiseAlpha,
            onChange: (e) => setGlobalFilters((f2) => ({ ...f2, noiseAlpha: Number(e.target.value) })),
            className: "studio-slider w-36"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-1.5 pt-2 border-t border-current/10 max-h-44 overflow-y-auto studio-scroll pr-1", children: [
      ["brightness", "Brightness", -100, 100],
      ["contrast", "Contrast", -100, 100],
      ["exposure", "Exposure", -100, 100],
      ["highlights", "Highlights", -100, 100],
      ["shadows", "Shadows", -100, 100],
      ["hue", "Hue Shift", -180, 180],
      ["saturation", "Saturation", -100, 100],
      ["warmth", "Warmth", -100, 100],
      ["sharpen", "Sharpen / Clarity", 0, 100]
    ].map(([key, lbl, min, max]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center justify-between gap-2 min-h-[28px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "opacity-80", children: [
        lbl,
        " (",
        Number(globalFilters[key] || 0),
        ")"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "range",
          min,
          max,
          value: Number(globalFilters[key] || 0),
          onChange: (e) => setGlobalFilters((f2) => ({
            ...f2,
            [key]: Number(e.target.value)
          })),
          className: "studio-slider w-36"
        }
      )
    ] }, key)) })
  ] });
};
const POSTER_PRESETS = [
  {
    name: "Default White",
    badge: "Minimal",
    bgMode: "color",
    bg1: "#FFFFFF",
    bg2: "#FFFFFF",
    txt: "New Text",
    color: "#212121",
    font: "Montserrat",
    depth3d: 0,
    depthColor: "#1E3A8A",
    strokeWidth: 0,
    strokeColor: "#000000",
    reflection: false,
    shadowGlow: false
  },
  {
    name: "3D Gold Studio",
    badge: "3D Extrude",
    bgMode: "gradient",
    bg1: "#0F172A",
    bg2: "#1E1B4B",
    txt: "3D STUDIO",
    color: "#FACC15",
    font: "Anton",
    depth3d: 16,
    depthColor: "#78350F",
    strokeWidth: 3,
    strokeColor: "#451A03",
    reflection: false,
    shadowGlow: false
  },
  {
    name: "Cyber Neon Glow",
    badge: "Neon",
    bgMode: "gradient",
    bg1: "#140024",
    bg2: "#090D16",
    txt: "NEON VIVID",
    color: "#E0F2FE",
    font: "Montserrat",
    depth3d: 0,
    depthColor: "#06B6D4",
    strokeWidth: 4,
    strokeColor: "#06B6D4",
    reflection: true,
    shadowGlow: true
  },
  {
    name: "Reflective Chrome",
    badge: "Reflective",
    bgMode: "gradient",
    bg1: "#111827",
    bg2: "#1F2937",
    txt: "REFLECT",
    color: "#F8FAFC",
    font: "Bebas Neue",
    depth3d: 8,
    depthColor: "#334155",
    strokeWidth: 2,
    strokeColor: "#0F172A",
    reflection: true,
    shadowGlow: false
  },
  {
    name: "Retro Sunset 80s",
    badge: "Retro",
    bgMode: "gradient",
    bg1: "#4C1D95",
    bg2: "#BE185D",
    txt: "RETRO WAVE",
    color: "#FDE047",
    font: "Bangers",
    depth3d: 12,
    depthColor: "#311042",
    strokeWidth: 3,
    strokeColor: "#EC4899",
    reflection: false,
    shadowGlow: true
  },
  {
    name: "Classic Impact Meme",
    badge: "Meme",
    bgMode: "gradient",
    bg1: "#1E293B",
    bg2: "#0F172A",
    txt: "WHEN DESIGN HITS",
    color: "#FFFFFF",
    font: "Anton",
    depth3d: 0,
    depthColor: "#000000",
    strokeWidth: 7,
    strokeColor: "#000000",
    reflection: false,
    shadowGlow: false
  },
  {
    name: "Malayalam Poster",
    badge: "Malayalam",
    bgMode: "gradient",
    bg1: "#064E3B",
    bg2: "#022C22",
    txt: "നമസ്കാരം",
    color: "#FDE68A",
    font: "Noto Sans Malayalam",
    depth3d: 8,
    depthColor: "#022C22",
    strokeWidth: 2,
    strokeColor: "#047857",
    reflection: false,
    shadowGlow: false
  },
  {
    name: "Arabic Calligraphy",
    badge: "Arabic",
    bgMode: "gradient",
    bg1: "#1E1B4B",
    bg2: "#0F172A",
    txt: "مرحبا بكم",
    color: "#FCD34D",
    font: "Cairo",
    depth3d: 10,
    depthColor: "#1E1B4B",
    strokeWidth: 2,
    strokeColor: "#B45309",
    reflection: true,
    shadowGlow: false
  }
];
function App() {
  const [canvasW, setCanvasW] = reactExports.useState(1080);
  const [canvasH, setCanvasH] = reactExports.useState(1080);
  const [bgMode, setBgMode] = reactExports.useState("color");
  const [bgColor, setBgColor] = reactExports.useState("#FFFFFF");
  const [bgGradient, setBgGradient] = reactExports.useState({ ...DEFAULT_GRADIENT });
  const [bgImage, setBgImage] = reactExports.useState(null);
  const [bgBlur, setBgBlur] = reactExports.useState(0);
  const [bgGalleryId, setBgGalleryId] = reactExports.useState("bg-pure-white");
  const [layers, setLayers] = reactExports.useState([
    createDefaultLayer({
      id: "layer-1",
      name: "New Text",
      type: "text",
      text: "New Text",
      x: 540,
      y: 540,
      width: 720,
      height: 180,
      fill: "#212121",
      fontFamily: "Montserrat",
      fontSize: 92
    })
  ]);
  const [selectedId, setSelectedId] = reactExports.useState("layer-1");
  const [multiSelectedIds, setMultiSelectedIds] = reactExports.useState([]);
  const [activeTab, setActiveTab] = reactExports.useState("text");
  const [activeTool, setActiveTool] = reactExports.useState("edit");
  const [darkDock, setDarkDock] = reactExports.useState(true);
  const [drawerCollapsed, setDrawerCollapsed] = reactExports.useState(false);
  const [zoomLock, setZoomLock] = reactExports.useState(false);
  const [zoomScale, setZoomScale] = reactExports.useState(1);
  const [panOffset, setPanOffset] = reactExports.useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = reactExports.useState(false);
  const [gridRows, setGridRows] = reactExports.useState(3);
  const [gridCols, setGridCols] = reactExports.useState(3);
  const [snapToGrid, setSnapToGrid] = reactExports.useState(true);
  const [showSafeMargins, setShowSafeMargins] = reactExports.useState(false);
  const [snapGuides, setSnapGuides] = reactExports.useState({});
  const [showLayers, setShowLayers] = reactExports.useState(false);
  const [showExportModal, setShowExportModal] = reactExports.useState(false);
  const [showQuotesModal, setShowQuotesModal] = reactExports.useState(false);
  const [quoteCategory, setQuoteCategory] = reactExports.useState("All");
  const [showProjectsModal, setShowProjectsModal] = reactExports.useState(false);
  const [showCameraModal, setShowCameraModal] = reactExports.useState(false);
  const [customWInput, setCustomWInput] = reactExports.useState("1080");
  const [customHInput, setCustomHInput] = reactExports.useState("1080");
  const [customFonts, setCustomFonts] = reactExports.useState([]);
  const [recentFonts, setRecentFonts] = reactExports.useState(["Montserrat", "Noto Sans Malayalam", "Cairo"]);
  const [savedProjects, setSavedProjects] = reactExports.useState([]);
  const [savedStyles, setSavedStyles] = reactExports.useState([]);
  const [projectNameInput, setProjectNameInput] = reactExports.useState("My Poster Project");
  const [globalFilters, setGlobalFilters] = reactExports.useState({ ...DEFAULT_GLOBAL_FILTERS });
  const [eyedropperTarget, setEyedropperTarget] = reactExports.useState(null);
  const [drawConfig, setDrawConfig] = reactExports.useState({
    active: false,
    mode: "draw",
    color: "#2563EB",
    size: 12,
    smoothness: 5,
    dashed: false,
    neonGlow: false,
    fillInside: false
  });
  const [undoStack, setUndoStack] = reactExports.useState([]);
  const [redoStack, setRedoStack] = reactExports.useState([]);
  const [updateAvailable, setUpdateAvailable] = reactExports.useState(false);
  const [toastMsg, setToastMsg] = reactExports.useState(null);
  const [renderTick, setRenderTick] = reactExports.useState(0);
  const pasteboardRef = reactExports.useRef(null);
  const canvasRef = reactExports.useRef(null);
  const videoRef = reactExports.useRef(null);
  const [fitSize, setFitSize] = reactExports.useState({ w: 360, h: 360 });
  const imageCacheRef = reactExports.useRef({});
  const chromaCacheRef = reactExports.useRef({});
  const dragStateRef = reactExports.useRef({
    mode: "none",
    layerId: null,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
    origW: 0,
    origH: 0,
    origFontSize: 80,
    origRot: 0
  });
  const selectedLayer = layers.find((l2) => l2.id === selectedId) || null;
  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };
  reactExports.useEffect(() => {
    loadCustomFontsFromDb().then((fonts) => {
      if (fonts.length > 0) setCustomFonts(fonts);
    });
    loadTextStylesFromDb().then((styles) => {
      if (styles.length > 0) setSavedStyles(styles);
    });
    loadProjectsFromDb().then((projs) => {
      setSavedProjects(projs);
    });
  }, []);
  reactExports.useEffect(() => {
    const timer = setTimeout(() => {
      const draft = {
        id: "autosave_draft",
        name: projectNameInput || "Autosave Draft",
        updatedAt: Date.now(),
        canvasW,
        canvasH,
        bgMode,
        bgColor,
        bgGradient,
        bgImage,
        bgBlur,
        bgGalleryId,
        layers,
        globalFilters
      };
      saveDraftToDb(draft);
    }, 1500);
    return () => clearTimeout(timer);
  }, [canvasW, canvasH, bgMode, bgColor, bgGradient, bgImage, bgBlur, bgGalleryId, layers, globalFilters, projectNameInput]);
  const recomputeCanvasFit = reactExports.useCallback(() => {
    const el2 = pasteboardRef.current;
    if (!el2) return;
    const rect = el2.getBoundingClientRect();
    const pad = rect.width < 640 ? 18 : 28;
    const availW = Math.max(120, rect.width - pad * 2);
    const availH = Math.max(120, rect.height - pad * 2);
    const scale = Math.min(availW / Math.max(1, canvasW), availH / Math.max(1, canvasH));
    setFitSize({
      w: Math.round(canvasW * scale),
      h: Math.round(canvasH * scale)
    });
  }, [canvasW, canvasH]);
  reactExports.useEffect(() => {
    recomputeCanvasFit();
    const timer = setTimeout(recomputeCanvasFit, 240);
    const el2 = pasteboardRef.current;
    if (!el2 || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", recomputeCanvasFit);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("resize", recomputeCanvasFit);
      };
    }
    const ro = new ResizeObserver(() => recomputeCanvasFit());
    ro.observe(el2);
    window.addEventListener("orientationchange", recomputeCanvasFit);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener("orientationchange", recomputeCanvasFit);
    };
  }, [recomputeCanvasFit, drawerCollapsed]);
  const checkForUpdate = reactExports.useCallback(async () => {
    try {
      const currentBuildId = true ? "1796211843182" : "";
      const res = await fetch("./version.json?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.buildId && currentBuildId && String(data.buildId) !== String(currentBuildId)) {
        setUpdateAvailable(true);
      }
    } catch {
    }
  }, []);
  reactExports.useEffect(() => {
    checkForUpdate();
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        checkForUpdate();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("focus", checkForUpdate);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("focus", checkForUpdate);
    };
  }, [checkForUpdate]);
  const handleUpdateClick = async () => {
    var _a;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      showToast("Offline mode — turn on data to check for updates");
      return;
    }
    try {
      const currentBuildId = true ? "1796211843182" : "";
      const res = await fetch("./version.json?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) {
        showToast("Offline mode — turn on data to check for updates");
        return;
      }
      const data = await res.json();
      const remoteBuildId = (data == null ? void 0 : data.buildId) ? String(data.buildId) : "";
      if (!remoteBuildId) {
        showToast("Offline mode — turn on data to check for updates");
        return;
      }
      const winWithUpdater = window;
      if (String(remoteBuildId) !== String(currentBuildId)) {
        setUpdateAvailable(true);
        if (typeof ((_a = winWithUpdater.AndroidUpdater) == null ? void 0 : _a.syncUpdate) === "function") {
          showToast("Downloading update for offline use...");
          winWithUpdater.AndroidUpdater.syncUpdate();
          return;
        }
        if ("serviceWorker" in navigator) {
          const registrations = await navigator.serviceWorker.getRegistrations();
          await Promise.all(registrations.map((reg) => reg.unregister()));
        }
        if ("caches" in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((key) => caches.delete(key)));
        }
        window.location.replace(window.location.pathname + "?v=" + remoteBuildId);
      } else {
        setUpdateAvailable(false);
        showToast("PixelStudio is already up to date");
      }
    } catch {
      showToast("Offline mode — turn on data to check for updates");
    }
  };
  const pushUndo = (prevLayers) => {
    setUndoStack((s) => [...s.slice(-55), prevLayers]);
    setRedoStack([]);
  };
  const updateSelected = (updater, recordUndo = false) => {
    if (!selectedId) return;
    if (recordUndo) pushUndo(layers);
    setLayers((prev) => prev.map((l2) => l2.id === selectedId ? updater(l2) : l2));
  };
  const bringToFront = () => {
    if (!selectedId) return;
    pushUndo(layers);
    setLayers((prev) => {
      const target = prev.find((l2) => l2.id === selectedId);
      if (!target) return prev;
      return [...prev.filter((l2) => l2.id !== selectedId), target];
    });
  };
  const sendToBack = () => {
    if (!selectedId) return;
    pushUndo(layers);
    setLayers((prev) => {
      const target = prev.find((l2) => l2.id === selectedId);
      if (!target) return prev;
      return [target, ...prev.filter((l2) => l2.id !== selectedId)];
    });
  };
  reactExports.useEffect(() => {
    const urls = [];
    if (bgImage) urls.push(bgImage);
    for (const l2 of layers) {
      if (l2.imageDataUrl) urls.push(l2.imageDataUrl);
      if (l2.textureDataUrl) urls.push(l2.textureDataUrl);
    }
    for (const url of urls) {
      const existing = imageCacheRef.current[url];
      if (!existing) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          imageCacheRef.current[url] = img;
          setRenderTick((t2) => t2 + 1);
        };
        img.src = url;
      }
    }
  }, [bgImage, layers]);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvasW;
    canvas.height = canvasH;
    renderStudioScene(ctx, {
      canvasW,
      canvasH,
      bgMode,
      bgColor,
      bgGradient,
      bgImage,
      bgBlur,
      bgGalleryId,
      layers,
      selectedId,
      multiSelectedIds,
      activeTool,
      showGrid,
      gridRows,
      gridCols,
      showSafeMargins,
      snapGuides,
      globalFilters,
      fitWidth: fitSize.w,
      includeSelectionOverlay: true,
      imageCache: imageCacheRef.current,
      chromaCache: chromaCacheRef.current,
      onAsyncAssetLoaded: () => setRenderTick((t2) => t2 + 1)
    });
  }, [
    canvasW,
    canvasH,
    bgMode,
    bgColor,
    bgGradient,
    bgImage,
    bgBlur,
    bgGalleryId,
    layers,
    selectedId,
    multiSelectedIds,
    activeTool,
    showGrid,
    gridRows,
    gridCols,
    showSafeMargins,
    snapGuides,
    globalFilters,
    fitSize.w,
    renderTick
  ]);
  const addText = (txt = "New Text") => {
    pushUndo(layers);
    const id2 = "layer-" + Date.now();
    const newLayer = createDefaultLayer({
      id: id2,
      name: txt.slice(0, 18),
      type: "text",
      x: canvasW / 2,
      y: canvasH / 2,
      width: Math.round(canvasW * 0.7),
      height: 160,
      text: txt,
      fontFamily: "Montserrat",
      fontSize: 84,
      fill: "#212121"
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id2);
    setActiveTab("text");
    setDrawerCollapsed(false);
  };
  const addShape = (kind = "rounded") => {
    pushUndo(layers);
    const id2 = "layer-" + Date.now();
    const sz = Math.round(Math.min(canvasW, canvasH) * 0.34);
    const newLayer = createDefaultLayer({
      id: id2,
      name: `Shape (${kind})`,
      type: "shape",
      x: canvasW / 2,
      y: canvasH / 2,
      width: sz,
      height: sz,
      fill: "#2563EB",
      shapeKind: kind
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id2);
    setActiveTab("objects");
    setDrawerCollapsed(false);
  };
  const addSticker = (stk) => {
    pushUndo(layers);
    const id2 = "layer-" + Date.now();
    const sz = Math.round(Math.min(canvasW, canvasH) * 0.32);
    const newLayer = createDefaultLayer({
      id: id2,
      name: stk.label,
      type: "sticker",
      x: canvasW / 2,
      y: canvasH / 2,
      width: sz,
      height: sz,
      shapeKind: stk.kind,
      fillType: "gradient",
      fill: stk.color1,
      fillGradient: {
        type: "linear",
        angle: 135,
        stops: [
          { id: "st1", offset: 0, color: stk.color1 },
          { id: "st2", offset: 1, color: stk.color2 }
        ]
      },
      strokeWidth: 4,
      strokeColor: "#FFFFFF",
      shadowEnabled: true,
      shadowBlur: 16
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id2);
    setActiveTab("objects");
  };
  const addBezierLayer = () => {
    pushUndo(layers);
    const id2 = "layer-" + Date.now();
    const newLayer = createDefaultLayer({
      id: id2,
      name: "Bezier Path",
      type: "bezier",
      x: canvasW / 2,
      y: canvasH / 2,
      width: 380,
      height: 240,
      fill: "#3B82F6",
      strokeColor: "#2563EB",
      strokeWidth: 8,
      bezierClosed: false
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id2);
  };
  const addArrowLayer = () => {
    pushUndo(layers);
    const id2 = "layer-" + Date.now();
    const newLayer = createDefaultLayer({
      id: id2,
      name: "Custom Arrow",
      type: "arrow",
      x: canvasW / 2,
      y: canvasH / 2,
      width: 420,
      height: 110,
      fill: "#2563EB",
      arrowStartHead: "none",
      arrowEndHead: "triangle",
      arrowShaftWidth: 20
    });
    setLayers((prev) => [...prev, newLayer]);
    setSelectedId(id2);
  };
  const handleImportImage = (e, asBg = false, replaceSelected = false) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        imageCacheRef.current[dataUrl] = img;
        if (asBg) {
          setBgImage(dataUrl);
          setBgMode("image");
          showToast("Background image updated");
        } else if (replaceSelected && selectedLayer && selectedLayer.type === "image") {
          updateSelected((l2) => ({ ...l2, imageDataUrl: dataUrl, name: file.name.slice(0, 18) }), true);
          showToast("Layer image replaced");
        } else {
          pushUndo(layers);
          const id2 = "layer-" + Date.now();
          const ratio = img.width / Math.max(1, img.height);
          const maxSide = Math.min(canvasW, canvasH) * 0.56;
          const w2 = ratio >= 1 ? maxSide : maxSide * ratio;
          const h = ratio >= 1 ? maxSide / ratio : maxSide;
          const newLayer = createDefaultLayer({
            id: id2,
            name: file.name.slice(0, 18),
            type: "image",
            x: canvasW / 2,
            y: canvasH / 2,
            width: Math.round(w2),
            height: Math.round(h),
            fill: "#FFFFFF",
            imageDataUrl: dataUrl
          });
          setLayers((prev) => [...prev, newLayer]);
          setSelectedId(id2);
          setActiveTab("objects");
          setDrawerCollapsed(false);
          showToast("High-resolution image imported");
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const handleImportFont = async (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    try {
      const buffer = await file.arrayBuffer();
      const cleanName = file.name.replace(/\.(ttf|otf|woff2?)$/i, "");
      const familyName = `Custom_${cleanName}_${Date.now().toString().slice(-4)}`;
      const fontFace = new FontFace(familyName, buffer.slice(0));
      await fontFace.load();
      document.fonts.add(fontFace);
      const entry = {
        id: familyName,
        label: cleanName,
        family: familyName,
        category: "Custom"
      };
      await saveCustomFontToDb({
        id: familyName,
        label: cleanName,
        family: familyName,
        buffer
      });
      setCustomFonts((prev) => [entry, ...prev]);
      if (selectedLayer && selectedLayer.type === "text") {
        updateSelected((l2) => ({ ...l2, fontFamily: familyName }), true);
      }
      showToast(`Font '${cleanName}' saved & applied`);
    } catch {
      showToast("Invalid font file (.ttf/.otf required)");
    }
    e.target.value = "";
  };
  const handleSelectFont = async (family) => {
    try {
      await document.fonts.load(`700 48px "${family}"`);
      await document.fonts.load(`400 48px "${family}"`);
    } catch {
    }
    setRecentFonts((prev) => [family, ...prev.filter((f2) => f2 !== family)].slice(0, 8));
    updateSelected((l2) => ({ ...l2, fontFamily: family }), true);
    setRenderTick((t2) => t2 + 1);
  };
  const handleMergeSelectedLayers = () => {
    if (multiSelectedIds.length < 2) return;
    pushUndo(layers);
    const toMerge = layers.filter((l2) => multiSelectedIds.includes(l2.id) && l2.visible);
    if (toMerge.length < 2) return;
    const off = document.createElement("canvas");
    off.width = canvasW;
    off.height = canvasH;
    const octx = off.getContext("2d");
    if (!octx) return;
    for (const layer of toMerge) {
      octx.save();
      octx.globalAlpha = layer.opacity;
      octx.globalCompositeOperation = layer.blendMode || "source-over";
      octx.translate(layer.x, layer.y);
      octx.rotate((layer.rotation + (layer.rotateZ || 0)) * Math.PI / 180);
      renderLayerContent(
        octx,
        layer,
        imageCacheRef.current,
        chromaCacheRef.current,
        () => {
        },
        false
      );
      octx.restore();
    }
    const mergedDataUrl = off.toDataURL("image/png");
    const mergedImg = new Image();
    mergedImg.crossOrigin = "anonymous";
    mergedImg.onload = () => {
      imageCacheRef.current[mergedDataUrl] = mergedImg;
      setRenderTick((t2) => t2 + 1);
    };
    mergedImg.src = mergedDataUrl;
    const mergedLayer = createDefaultLayer({
      id: "merged-" + Date.now(),
      name: `Merged (${toMerge.length})`,
      type: "image",
      x: canvasW / 2,
      y: canvasH / 2,
      width: canvasW,
      height: canvasH,
      imageDataUrl: mergedDataUrl
    });
    setLayers((prev) => [
      ...prev.filter((l2) => !multiSelectedIds.includes(l2.id)),
      mergedLayer
    ]);
    setSelectedId(mergedLayer.id);
    setMultiSelectedIds([]);
    showToast(`Merged ${toMerge.length} layers`);
  };
  const handleGroupSelectedLayers = () => {
    if (multiSelectedIds.length < 2) return;
    pushUndo(layers);
    const first = layers.find((l2) => multiSelectedIds.includes(l2.id));
    const newGroupId = (first == null ? void 0 : first.groupId) ? void 0 : "grp-" + Date.now().toString().slice(-4);
    setLayers(
      (prev) => prev.map((l2) => multiSelectedIds.includes(l2.id) ? { ...l2, groupId: newGroupId } : l2)
    );
    showToast(newGroupId ? "Layers grouped" : "Layers ungrouped");
  };
  const buildCurrentProjectFile = (customName) => ({
    id: "proj-" + Date.now(),
    name: projectNameInput || "Studio Project",
    updatedAt: Date.now(),
    canvasW,
    canvasH,
    bgMode,
    bgColor,
    bgGradient,
    bgImage,
    bgBlur,
    bgGalleryId,
    layers,
    globalFilters
  });
  const applyProjectFile = (proj) => {
    var _a;
    pushUndo(layers);
    setCanvasW(proj.canvasW || 1080);
    setCanvasH(proj.canvasH || 1080);
    setCustomWInput(String(proj.canvasW || 1080));
    setCustomHInput(String(proj.canvasH || 1080));
    setBgMode(proj.bgMode || "color");
    setBgColor(proj.bgColor || "#FFFFFF");
    if (proj.bgGradient) setBgGradient(proj.bgGradient);
    setBgImage(proj.bgImage || null);
    setBgBlur(proj.bgBlur || 0);
    if (proj.bgGalleryId) setBgGalleryId(proj.bgGalleryId);
    if ((_a = proj.layers) == null ? void 0 : _a.length) {
      setLayers(proj.layers);
      setSelectedId(proj.layers[proj.layers.length - 1].id);
    }
    if (proj.globalFilters) setGlobalFilters(proj.globalFilters);
    setProjectNameInput(proj.name || "Loaded Project");
    showToast(`Loaded project '${proj.name}'`);
  };
  const handleSaveProject = async () => {
    const proj = buildCurrentProjectFile();
    await saveProjectToDb(proj);
    const updated = await loadProjectsFromDb();
    setSavedProjects(updated);
    showToast(`Project '${proj.name}' saved`);
  };
  const dataUrlToBlobSync = (dataUrl, fallbackMime = "image/png") => {
    const parts = dataUrl.split(",");
    const header = parts[0] || "";
    const base64Data = parts[1] || "";
    const mimeMatch = header.match(/data:([^;]+)/i);
    const mimeType = mimeMatch ? mimeMatch[1] : fallbackMime;
    const binStr = atob(base64Data);
    const len = binStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binStr.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: mimeType });
    return { blob, bytes, mimeType };
  };
  const triggerBrowserBlobDownload = (blob, filename) => {
    const navWithMsSave = navigator;
    if (typeof navWithMsSave.msSaveOrOpenBlob === "function") {
      navWithMsSave.msSaveOrOpenBlob(blob, filename);
      return;
    }
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    }, 350);
    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 6e4);
  };
  const handleExportPlpFile = async () => {
    var _a;
    try {
      const proj = buildCurrentProjectFile();
      const jsonStr = JSON.stringify(proj, null, 2);
      const filename = `${(proj.name || "pixelstudio_project").replace(/\s+/g, "_")}.plp.json`;
      const blob = new Blob([jsonStr], { type: "application/json" });
      const winWithBridge = window;
      if (typeof ((_a = winWithBridge.AndroidDownloader) == null ? void 0 : _a.saveFile) === "function") {
        const b64 = btoa(unescape(encodeURIComponent(jsonStr)));
        winWithBridge.AndroidDownloader.saveFile(
          `data:application/json;base64,${b64}`,
          filename,
          "application/json"
        );
        showToast(`Saved ${filename} to Downloads`);
        return;
      }
      triggerBrowserBlobDownload(blob, filename);
      const isAndroidWebView = typeof navigator !== "undefined" && /; wv\)/i.test(navigator.userAgent) && !winWithBridge.AndroidDownloader;
      if (isAndroidWebView && typeof navigator.share === "function") {
        const file = new File([blob], filename, { type: "application/json" });
        if (typeof navigator.canShare !== "function" || navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: filename }).catch(() => {
          });
        }
      }
      showToast("Exported .plp project file");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      showToast(`Project export failed: ${msg}`);
    }
  };
  const handleImportPlpFile = (e) => {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const proj = JSON.parse(reader.result);
        if (proj && Array.isArray(proj.layers)) {
          applyProjectFile(proj);
          setShowProjectsModal(false);
        } else {
          showToast("Invalid project file format");
        }
      } catch {
        showToast("Could not parse project file");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };
  const [exportPreviewUrl, setExportPreviewUrl] = reactExports.useState(null);
  const generateExportDataUrl = reactExports.useCallback(
    (format, targetW, targetH) => {
      const outW = targetW || Math.max(64, parseInt(customWInput, 10) || canvasW);
      const outH = targetH || Math.max(64, parseInt(customHInput, 10) || canvasH);
      const exportCanvas = document.createElement("canvas");
      exportCanvas.width = outW;
      exportCanvas.height = outH;
      const octx = exportCanvas.getContext("2d");
      if (!octx) return null;
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = "high";
      if ((format === "jpeg" || format === "pdf") && bgMode === "transparent") {
        octx.fillStyle = "#FFFFFF";
        octx.fillRect(0, 0, outW, outH);
      }
      renderStudioScene(octx, {
        canvasW,
        canvasH,
        bgMode,
        bgColor,
        bgGradient,
        bgImage,
        bgBlur,
        bgGalleryId,
        layers,
        selectedId: null,
        showGrid: false,
        gridRows,
        gridCols,
        showSafeMargins: false,
        globalFilters,
        fitWidth: outW,
        includeSelectionOverlay: false,
        imageCache: imageCacheRef.current,
        chromaCache: chromaCacheRef.current,
        onAsyncAssetLoaded: () => {
        }
      });
      const mimeType = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      return exportCanvas.toDataURL(mimeType, 0.96);
    },
    [
      canvasW,
      canvasH,
      customWInput,
      customHInput,
      bgMode,
      bgColor,
      bgGradient,
      bgImage,
      bgBlur,
      bgGalleryId,
      layers,
      gridRows,
      gridCols,
      globalFilters
    ]
  );
  const handleGeneratePreview = reactExports.useCallback(
    (format) => {
      try {
        const aspect = canvasW / Math.max(1, canvasH);
        const previewW = Math.min(1080, Math.max(64, parseInt(customWInput, 10) || canvasW));
        const previewH = Math.max(64, Math.round(previewW / aspect));
        const url = generateExportDataUrl(format, previewW, previewH);
        if (url) setExportPreviewUrl(url);
      } catch {
      }
    },
    [canvasW, canvasH, customWInput, generateExportDataUrl]
  );
  const handleExportImage = async (format, share) => {
    var _a, _b, _c;
    try {
      const outW = Math.max(64, parseInt(customWInput, 10) || canvasW);
      const outH = Math.max(64, parseInt(customHInput, 10) || canvasH);
      const dataUrl = generateExportDataUrl(format, outW, outH);
      if (!dataUrl) {
        showToast("Export failed: could not initialize canvas");
        return;
      }
      setExportPreviewUrl(dataUrl);
      if (format === "pdf") {
        const printFrame = document.createElement("iframe");
        printFrame.style.position = "fixed";
        printFrame.style.right = "0";
        printFrame.style.bottom = "0";
        printFrame.style.width = "0";
        printFrame.style.height = "0";
        printFrame.style.border = "0";
        document.body.appendChild(printFrame);
        const frameDoc = (_a = printFrame.contentWindow) == null ? void 0 : _a.document;
        if (frameDoc) {
          frameDoc.open();
          frameDoc.write(`
            <html>
              <head><title>PixelStudio Print PDF (${outW}x${outH})</title></head>
              <body style="margin:0;display:flex;align-items:center;justify-content:center;">
                <img src="${dataUrl}" style="max-width:100%;max-height:100vh;" onload="setTimeout(function(){ window.focus(); window.print(); }, 150);" />
              </body>
            </html>
          `);
          frameDoc.close();
          setTimeout(() => {
            if (printFrame.parentNode) {
              printFrame.parentNode.removeChild(printFrame);
            }
          }, 6e4);
          showToast("Opened Print / Save as PDF dialog");
          return;
        }
      }
      const mimeType = format === "png" ? "image/png" : format === "webp" ? "image/webp" : "image/jpeg";
      const ext = format === "png" ? "png" : format === "webp" ? "webp" : "jpg";
      const filename = "pixelstudio_" + Date.now() + "." + ext;
      const winWithBridge = window;
      if (typeof ((_b = winWithBridge.AndroidDownloader) == null ? void 0 : _b.saveImage) === "function") {
        winWithBridge.AndroidDownloader.saveImage(dataUrl, filename);
        if (!share) {
          showToast("Saved to Pictures/PixelStudio");
          return;
        }
      }
      const { blob } = dataUrlToBlobSync(dataUrl, mimeType);
      const file = new File([blob], filename, { type: mimeType });
      const isAndroidWebViewWithoutBridge = typeof navigator !== "undefined" && /; wv\)/i.test(navigator.userAgent) && typeof ((_c = winWithBridge.AndroidDownloader) == null ? void 0 : _c.saveImage) !== "function";
      if ((share || isAndroidWebViewWithoutBridge) && typeof navigator !== "undefined" && typeof navigator.share === "function") {
        const canShareFiles = typeof navigator.canShare === "function" ? navigator.canShare({ files: [file] }) : true;
        if (canShareFiles) {
          try {
            await navigator.share({
              files: [file],
              title: filename
            });
            showToast("Saved / Shared image successfully");
            return;
          } catch (err) {
            if (err instanceof Error && err.name === "AbortError") {
              return;
            }
          }
        }
      }
      triggerBrowserBlobDownload(blob, filename);
      if (isAndroidWebViewWithoutBridge && dataUrl.length < 18e5) {
        const dataLink = document.createElement("a");
        dataLink.href = dataUrl;
        dataLink.download = filename;
        dataLink.style.display = "none";
        document.body.appendChild(dataLink);
        dataLink.click();
        document.body.removeChild(dataLink);
      }
      showToast(`Downloaded ${filename} (${outW}×${outH})`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      showToast(`Export failed: ${msg}`);
    }
  };
  const openCameraModal = async () => {
    setShowCameraModal(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      showToast("Camera permission unavailable — use From Image");
    }
  };
  const closeCameraModal = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach((t2) => t2.stop());
      videoRef.current.srcObject = null;
    }
    setShowCameraModal(false);
  };
  const captureCameraFrame = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    const off = document.createElement("canvas");
    off.width = video.videoWidth;
    off.height = video.videoHeight;
    const octx = off.getContext("2d");
    if (!octx) return;
    octx.drawImage(video, 0, 0);
    const dataUrl = off.toDataURL("image/png");
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      imageCacheRef.current[dataUrl] = img;
      setBgImage(dataUrl);
      setBgMode("image");
      closeCameraModal();
      showToast("Camera photo captured to background");
    };
    img.src = dataUrl;
  };
  const handleCanvasPointerDown = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width * canvasW;
    const cy = (e.clientY - rect.top) / rect.height * canvasH;
    if (eyedropperTarget) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const px = Math.min(canvasW - 1, Math.max(0, Math.round(cx)));
        const py = Math.min(canvasH - 1, Math.max(0, Math.round(cy)));
        const pixel = ctx.getImageData(px, py, 1, 1).data;
        const hex = "#" + [pixel[0], pixel[1], pixel[2]].map((v2) => v2.toString(16).padStart(2, "0")).join("").toUpperCase();
        if (eyedropperTarget === "layer-fill") {
          updateSelected((l2) => ({ ...l2, fillType: "solid", fill: hex }), true);
        } else if (eyedropperTarget === "chroma") {
          updateSelected(
            (l2) => ({
              ...l2,
              adjustments: { ...l2.adjustments, chromaKeyEnabled: true, chromaColor: hex }
            }),
            true
          );
        }
        showToast(`Picked ${hex}`);
      }
      setEyedropperTarget(null);
      return;
    }
    if (zoomLock) {
      dragStateRef.current = {
        mode: "move",
        layerId: "__pan__",
        startX: e.clientX,
        startY: e.clientY,
        origX: panOffset.x,
        origY: panOffset.y,
        origW: 0,
        origH: 0,
        origFontSize: 80,
        origRot: 0
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    if (drawConfig.active) {
      pushUndo(layers);
      if (drawConfig.mode === "eraser" && selectedLayer) {
        const rad = -selectedLayer.rotation * Math.PI / 180;
        const dx = cx - selectedLayer.x;
        const dy = cy - selectedLayer.y;
        const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
        const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
        const stroke = {
          points: [{ x: lx, y: ly }],
          color: "#000000",
          size: drawConfig.size,
          smoothness: drawConfig.smoothness,
          dashed: false,
          neonGlow: false,
          fillInside: false,
          isEraser: true
        };
        updateSelected((l2) => ({
          ...l2,
          eraserStrokes: [...l2.eraserStrokes || [], stroke]
        }));
        dragStateRef.current = {
          mode: "freehand",
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: 0,
          origY: 0,
          origW: 0,
          origH: 0,
          origFontSize: 80,
          origRot: 0
        };
      } else {
        let targetId = selectedLayer && selectedLayer.type === "drawing" ? selectedLayer.id : null;
        const pt = { x: cx - canvasW / 2, y: cy - canvasH / 2 };
        const stroke = {
          points: [pt],
          color: drawConfig.color,
          size: drawConfig.size,
          smoothness: drawConfig.smoothness,
          dashed: drawConfig.dashed,
          neonGlow: drawConfig.neonGlow,
          fillInside: drawConfig.fillInside
        };
        if (!targetId) {
          targetId = "draw-" + Date.now();
          const newDrawLayer = createDefaultLayer({
            id: targetId,
            name: "Freehand Sketch",
            type: "drawing",
            x: canvasW / 2,
            y: canvasH / 2,
            width: canvasW,
            height: canvasH,
            drawingStrokes: [stroke]
          });
          setLayers((prev) => [...prev, newDrawLayer]);
          setSelectedId(targetId);
        } else {
          setLayers(
            (prev) => prev.map(
              (l2) => l2.id === targetId ? { ...l2, drawingStrokes: [...l2.drawingStrokes || [], stroke] } : l2
            )
          );
        }
        dragStateRef.current = {
          mode: "freehand",
          layerId: targetId,
          startX: cx,
          startY: cy,
          origX: 0,
          origY: 0,
          origW: 0,
          origH: 0,
          origFontSize: 80,
          origRot: 0
        };
      }
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }
    const displayScale = rect.width / Math.max(1, canvasW);
    const hitRadiusCanvas = 28 / Math.max(0.15, displayScale);
    if (selectedLayer && selectedLayer.visible && !selectedLayer.locked) {
      const rad = -(selectedLayer.rotation + (selectedLayer.rotateZ || 0)) * Math.PI / 180;
      const dx = cx - selectedLayer.x;
      const dy = cy - selectedLayer.y;
      const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
      const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
      const hw = selectedLayer.width / 2;
      const hh2 = selectedLayer.height / 2;
      if (activeTool === "perspective" && selectedLayer.perspectiveQuad) {
        const q2 = selectedLayer.perspectiveQuad;
        const corners = [
          { mode: "persp-tl", x: -hw + q2.tl.x, y: -hh2 + q2.tl.y },
          { mode: "persp-tr", x: hw + q2.tr.x, y: -hh2 + q2.tr.y },
          { mode: "persp-br", x: hw + q2.br.x, y: hh2 + q2.br.y },
          { mode: "persp-bl", x: -hw + q2.bl.x, y: hh2 + q2.bl.y }
        ];
        for (const c of corners) {
          if (Math.hypot(lx - c.x, ly - c.y) <= hitRadiusCanvas) {
            pushUndo(layers);
            updateSelected((l2) => ({ ...l2, perspectiveEnabled: true }));
            dragStateRef.current = {
              mode: c.mode,
              layerId: selectedLayer.id,
              startX: lx,
              startY: ly,
              origX: selectedLayer.x,
              origY: selectedLayer.y,
              origW: selectedLayer.width,
              origH: selectedLayer.height,
              origFontSize: selectedLayer.fontSize || 80,
              origRot: selectedLayer.rotation,
              origQuad: JSON.parse(JSON.stringify(q2))
            };
            e.currentTarget.setPointerCapture(e.pointerId);
            return;
          }
        }
      }
      if (selectedLayer.type === "bezier" && selectedLayer.bezierPoints) {
        for (let idx = 0; idx < selectedLayer.bezierPoints.length; idx++) {
          const pt = selectedLayer.bezierPoints[idx];
          if (Math.hypot(lx - pt.x, ly - pt.y) <= hitRadiusCanvas) {
            pushUndo(layers);
            dragStateRef.current = {
              mode: "bezier-pt",
              layerId: selectedLayer.id,
              bezierIndex: idx,
              startX: lx,
              startY: ly,
              origX: pt.x,
              origY: pt.y,
              origW: 0,
              origH: 0,
              origFontSize: 80,
              origRot: 0
            };
            e.currentTarget.setPointerCapture(e.pointerId);
            return;
          }
        }
      }
      const rotDist = 42 / Math.max(0.15, displayScale);
      if (Math.hypot(lx - -hw, ly - hh2) <= hitRadiusCanvas || Math.hypot(lx - hw, ly - hh2) <= hitRadiusCanvas) {
        pushUndo(layers);
        dragStateRef.current = {
          mode: "scale",
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origFontSize: selectedLayer.fontSize || 80,
          origRot: selectedLayer.rotation
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
      if (Math.hypot(lx - 0, ly - (hh2 + rotDist)) <= hitRadiusCanvas) {
        pushUndo(layers);
        dragStateRef.current = {
          mode: "rotate",
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origFontSize: selectedLayer.fontSize || 80,
          origRot: selectedLayer.rotation
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
      if ((selectedLayer.type === "text" || selectedLayer.type === "arrow") && Math.hypot(lx - hw, ly - 0) <= hitRadiusCanvas) {
        pushUndo(layers);
        dragStateRef.current = {
          mode: "width",
          layerId: selectedLayer.id,
          startX: cx,
          startY: cy,
          origX: selectedLayer.x,
          origY: selectedLayer.y,
          origW: selectedLayer.width,
          origH: selectedLayer.height,
          origFontSize: selectedLayer.fontSize || 80,
          origRot: selectedLayer.rotation
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }
    for (let i = layers.length - 1; i >= 0; i--) {
      const l2 = layers[i];
      if (!l2.visible || l2.locked) continue;
      if (Math.abs(cx - l2.x) <= l2.width / 2 + hitRadiusCanvas * 0.35 && Math.abs(cy - l2.y) <= l2.height / 2 + hitRadiusCanvas * 0.35) {
        setSelectedId(l2.id);
        dragStateRef.current = {
          mode: "move",
          layerId: l2.id,
          startX: cx,
          startY: cy,
          origX: l2.x,
          origY: l2.y,
          origW: l2.width,
          origH: l2.height,
          origFontSize: l2.fontSize || 80,
          origRot: l2.rotation
        };
        e.currentTarget.setPointerCapture(e.pointerId);
        return;
      }
    }
    setSelectedId(null);
  };
  const handleCanvasPointerMove = (e) => {
    const st = dragStateRef.current;
    if (st.mode === "none" || !st.layerId) return;
    if (st.layerId === "__pan__") {
      setPanOffset({
        x: st.origX + (e.clientX - st.startX),
        y: st.origY + (e.clientY - st.startY)
      });
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width * canvasW;
    const cy = (e.clientY - rect.top) / rect.height * canvasH;
    if (st.mode === "freehand") {
      setLayers(
        (prev) => prev.map((l2) => {
          if (l2.id !== st.layerId) return l2;
          if (drawConfig.mode === "eraser") {
            const rad = -l2.rotation * Math.PI / 180;
            const dx = cx - l2.x;
            const dy = cy - l2.y;
            const lx = dx * Math.cos(rad) - dy * Math.sin(rad);
            const ly = dx * Math.sin(rad) + dy * Math.cos(rad);
            const list = [...l2.eraserStrokes || []];
            if (list.length === 0) return l2;
            const last = list[list.length - 1];
            list[list.length - 1] = { ...last, points: [...last.points, { x: lx, y: ly }] };
            return { ...l2, eraserStrokes: list };
          } else {
            const pt = { x: cx - l2.x, y: cy - l2.y };
            const list = [...l2.drawingStrokes || []];
            if (list.length === 0) return l2;
            const last = list[list.length - 1];
            list[list.length - 1] = { ...last, points: [...last.points, pt] };
            return { ...l2, drawingStrokes: list };
          }
        })
      );
      return;
    }
    if (st.mode === "move") {
      let nextX = Math.round(st.origX + (cx - st.startX));
      let nextY = Math.round(st.origY + (cy - st.startY));
      const guides = {};
      const snapTol = 14;
      if (Math.abs(nextX - canvasW / 2) <= snapTol) {
        nextX = canvasW / 2;
        guides.x = canvasW / 2;
      }
      if (Math.abs(nextY - canvasH / 2) <= snapTol) {
        nextY = canvasH / 2;
        guides.y = canvasH / 2;
      }
      if (showGrid && snapToGrid) {
        const colStep = canvasW / Math.max(2, gridCols);
        const rowStep = canvasH / Math.max(2, gridRows);
        const nearCol = Math.round(nextX / colStep) * colStep;
        const nearRow = Math.round(nextY / rowStep) * rowStep;
        if (Math.abs(nextX - nearCol) <= snapTol) {
          nextX = Math.round(nearCol);
          guides.x = nextX;
        }
        if (Math.abs(nextY - nearRow) <= snapTol) {
          nextY = Math.round(nearRow);
          guides.y = nextY;
        }
      }
      setSnapGuides(guides);
      const targetLayer = layers.find((l2) => l2.id === st.layerId);
      const dX = nextX - ((targetLayer == null ? void 0 : targetLayer.x) ?? nextX);
      const dY = nextY - ((targetLayer == null ? void 0 : targetLayer.y) ?? nextY);
      const grp = targetLayer == null ? void 0 : targetLayer.groupId;
      setLayers(
        (prev) => prev.map((l2) => {
          if (l2.id === st.layerId) return { ...l2, x: nextX, y: nextY };
          if (grp && l2.groupId === grp) return { ...l2, x: l2.x + dX, y: l2.y + dY };
          return l2;
        })
      );
    } else if (st.mode === "scale") {
      const origDist = Math.max(20, Math.hypot(st.startX - st.origX, st.startY - st.origY));
      const newDist = Math.max(20, Math.hypot(cx - st.origX, cy - st.origY));
      const factor = Math.min(4.5, Math.max(0.2, newDist / origDist));
      setLayers(
        (prev) => prev.map(
          (l2) => l2.id === st.layerId ? {
            ...l2,
            width: Math.round(st.origW * factor),
            height: Math.round(st.origH * factor),
            fontSize: l2.type === "text" ? Math.round(st.origFontSize * factor) : l2.fontSize
          } : l2
        )
      );
    } else if (st.mode === "width") {
      const dx = cx - st.startX;
      setLayers(
        (prev) => prev.map(
          (l2) => l2.id === st.layerId ? { ...l2, width: Math.max(100, Math.round(st.origW + dx * 2)) } : l2
        )
      );
    } else if (st.mode === "rotate") {
      const deg = Math.atan2(cy - st.origY, cx - st.origX) * 180 / Math.PI - 90;
      let wrapped = deg % 360;
      if (wrapped > 180) wrapped -= 360;
      if (wrapped < -180) wrapped += 360;
      setLayers(
        (prev) => prev.map((l2) => l2.id === st.layerId ? { ...l2, rotation: Math.round(wrapped) } : l2)
      );
    } else if ((st.mode === "persp-tl" || st.mode === "persp-tr" || st.mode === "persp-br" || st.mode === "persp-bl") && st.origQuad) {
      const dx = cx - st.origX;
      const dy = cy - st.origY;
      const key = st.mode === "persp-tl" ? "tl" : st.mode === "persp-tr" ? "tr" : st.mode === "persp-br" ? "br" : "bl";
      const deltaX = dx - st.startX;
      const deltaY = dy - st.startY;
      setLayers(
        (prev) => prev.map(
          (l2) => l2.id === st.layerId ? {
            ...l2,
            perspectiveEnabled: true,
            perspectiveQuad: {
              ...l2.perspectiveQuad,
              [key]: {
                x: Math.round(st.origQuad[key].x + deltaX),
                y: Math.round(st.origQuad[key].y + deltaY)
              }
            }
          } : l2
        )
      );
    } else if (st.mode === "bezier-pt" && st.bezierIndex !== void 0) {
      const target = layers.find((l2) => l2.id === st.layerId);
      if (!target) return;
      const lx = cx - target.x;
      const ly = cy - target.y;
      const idx = st.bezierIndex;
      setLayers(
        (prev) => prev.map((l2) => {
          if (l2.id !== st.layerId || !l2.bezierPoints) return l2;
          const nextPts = l2.bezierPoints.map((p2, i) => {
            if (i !== idx) return p2;
            const dX = lx - p2.x;
            const dY = ly - p2.y;
            return {
              x: lx,
              y: ly,
              cp1x: p2.cp1x + dX,
              cp1y: p2.cp1y + dY,
              cp2x: p2.cp2x + dX,
              cp2y: p2.cp2y + dY
            };
          });
          return { ...l2, bezierPoints: nextPts };
        })
      );
    }
  };
  const handleCanvasPointerUp = () => {
    dragStateRef.current.mode = "none";
    dragStateRef.current.layerId = null;
    setSnapGuides({});
  };
  const allFonts = [...customFonts, ...BUILT_IN_FONTS];
  const filteredQuotes = quoteCategory === "All" ? CATEGORIZED_QUOTES : CATEGORIZED_QUOTES.filter((q2) => q2.category === quoteCategory);
  const glassClass = darkDock ? "glass-dark text-slate-100" : "glass-light text-slate-800";
  const tileBaseClass = darkDock ? "bg-white/[0.04] hover:bg-white/[0.08] border-white/[0.08] text-slate-200" : "bg-slate-900/[0.03] hover:bg-slate-900/[0.07] border-black/[0.08] text-slate-700";
  const tileActiveClass = darkDock ? "bg-blue-600/20 border-blue-500/70 text-blue-300 ring-1 ring-blue-500/40" : "bg-blue-600/12 border-blue-600/70 text-blue-700 ring-1 ring-blue-600/30";
  const inputSurfaceClass = darkDock ? "bg-black/35 border-white/[0.1] text-white" : "bg-white border-black/[0.12] text-slate-900";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `studio-root flex flex-col w-full select-none overflow-hidden transition-colors duration-200 ${darkDock ? "bg-[#0B0E14] text-slate-100" : "bg-[#EEF2F6] text-slate-800"}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "header",
          {
            className: `flex items-center justify-between min-h-[50px] px-2.5 border-b shrink-0 z-30 shadow-sm ${glassClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => addText("New Text"),
                    className: "min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3.5 py-1.5 rounded-[11px] bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 shadow-sm transition",
                    title: "Add Text Layer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconType, { size: 16 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Text" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => addShape("rounded"),
                    className: `min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`,
                    title: "Add Shape Layer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconShapes, { size: 16 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Shape" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    className: `min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium cursor-pointer flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`,
                    title: "Import Image Layer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconImage, { size: 16 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Image" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          type: "file",
                          accept: "image/*",
                          className: "hidden",
                          onChange: (e) => handleImportImage(e, false, false)
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowProjectsModal(true),
                    className: `min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`,
                    title: "My Projects (.plp)",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconFolder, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Projects" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setCustomWInput(String(canvasW));
                      setCustomHInput(String(canvasH));
                      setShowExportModal(true);
                    },
                    className: `min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`,
                    title: "Save or Export High-Res Image",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconDownload, { size: 16 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Export" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowQuotesModal(true),
                    className: `min-h-[40px] sm:min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-[11px] border text-xs font-medium flex items-center gap-1.5 shrink-0 active:scale-[0.98] transition ${tileBaseClass}`,
                    title: "Insert Categorized Quote",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconQuote, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Quotes" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0 ml-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: handleUpdateClick,
                    "data-testid": "top_update_btn",
                    className: `relative flex items-center justify-center gap-1.5 min-h-[40px] sm:min-h-[44px] px-3 py-1.5 rounded-[11px] border text-xs font-semibold active:scale-[0.98] transition ${updateAvailable ? "bg-amber-500/20 border-amber-400/70 text-amber-300 ring-1 ring-amber-400/40" : tileBaseClass}`,
                    title: "Check & reload latest build",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconRefreshCw, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Update" }),
                      updateAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse",
                          title: "New update available"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setDarkDock((d) => !d),
                    className: `min-h-[40px] min-w-[40px] sm:min-h-[44px] sm:min-w-[44px] flex items-center justify-center rounded-[11px] border active:scale-[0.98] transition ${tileBaseClass}`,
                    title: darkDock ? "Switch to Light Studio Theme" : "Switch to Dark Studio Theme",
                    children: darkDock ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconSun, { size: 17 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(IconMoon, { size: 17 })
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex items-center justify-between min-h-[46px] px-2.5 shrink-0 border-b z-20 ${glassClass}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    disabled: !selectedLayer,
                    onClick: () => {
                      if (!selectedId) return;
                      pushUndo(layers);
                      setLayers((prev) => prev.filter((l2) => l2.id !== selectedId));
                      setSelectedId(null);
                    },
                    className: "min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border border-red-500/25 bg-red-500/10 text-red-400 hover:bg-red-500/20 disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition",
                    title: "Delete Selected Layer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconTrash, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Delete" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    disabled: !selectedLayer,
                    onClick: () => {
                      if (!selectedLayer) return;
                      pushUndo(layers);
                      const copy = {
                        ...JSON.parse(JSON.stringify(selectedLayer)),
                        id: "layer-" + Date.now(),
                        name: selectedLayer.name + " Copy",
                        x: selectedLayer.x + 36,
                        y: selectedLayer.y + 36
                      };
                      setLayers((prev) => [...prev, copy]);
                      setSelectedId(copy.id);
                    },
                    className: `min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`,
                    title: "Duplicate Selected Layer",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconCopy, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: "Copy" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    disabled: undoStack.length === 0,
                    onClick: () => {
                      const last = undoStack[undoStack.length - 1];
                      if (!last) return;
                      setRedoStack((r2) => [...r2, layers]);
                      setLayers(last);
                      setUndoStack((u2) => u2.slice(0, -1));
                    },
                    className: `min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`,
                    title: `Undo (${undoStack.length})`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconUndo, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:inline", children: "Undo" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    disabled: redoStack.length === 0,
                    onClick: () => {
                      const next = redoStack[redoStack.length - 1];
                      if (!next) return;
                      setUndoStack((u2) => [...u2, layers]);
                      setLayers(next);
                      setRedoStack((r2) => r2.slice(0, -1));
                    },
                    className: `min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] text-xs font-medium border disabled:opacity-30 flex items-center gap-1.5 shrink-0 transition ${tileBaseClass}`,
                    title: `Redo (${redoStack.length})`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconRedo, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden md:inline", children: "Redo" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0 ml-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `flex items-center rounded-[10px] border overflow-hidden ${tileBaseClass}`, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setZoomScale((z2) => Math.max(0.25, +(z2 - 0.25).toFixed(2))),
                      className: "min-h-[38px] sm:min-h-[42px] px-2 py-1 text-xs flex items-center justify-center",
                      title: "Zoom Out",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconMinus, { size: 13 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setZoomLock((z2) => !z2),
                      className: `min-h-[38px] sm:min-h-[42px] px-2 py-1 text-xs flex items-center gap-1 transition ${zoomLock ? "bg-blue-600 text-white" : ""}`,
                      title: "Toggle Pan / Zoom Lock",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(IconZoom, { size: 14 }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] font-mono", children: [
                          Math.round(zoomScale * 100),
                          "%"
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setZoomScale((z2) => Math.min(5, +(z2 + 0.25).toFixed(2))),
                      className: "min-h-[38px] sm:min-h-[42px] px-2 py-1 text-xs flex items-center justify-center",
                      title: "Zoom In (up to 500%)",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconPlus, { size: 13 })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowGrid((g) => !g),
                    className: `min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-medium flex items-center gap-1 transition ${showGrid ? tileActiveClass : tileBaseClass}`,
                    title: "Toggle Grid Overlay",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconGrid, { size: 15 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSnapToGrid((s) => !s),
                    className: `min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-medium hidden sm:flex items-center gap-1 transition ${snapToGrid ? tileActiveClass : tileBaseClass}`,
                    title: "Toggle Magnet Snap to Grid",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconMagnet, { size: 15 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      var _a, _b, _c;
                      if (!document.fullscreenElement) {
                        (_b = (_a = document.documentElement).requestFullscreen) == null ? void 0 : _b.call(_a).catch(() => {
                        });
                      } else {
                        (_c = document.exitFullscreen) == null ? void 0 : _c.call(document).catch(() => {
                        });
                      }
                    },
                    className: `min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-medium hidden sm:flex items-center justify-center transition ${tileBaseClass}`,
                    title: "Toggle Fullscreen Studio",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconFullscreen, { size: 15 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowLayers((s) => !s),
                    className: `min-h-[38px] sm:min-h-[42px] px-2.5 py-1 rounded-[10px] border text-xs font-semibold flex items-center gap-1.5 transition ${showLayers ? tileActiveClass : tileBaseClass}`,
                    title: "Toggle Pro Layers Panel",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(IconLayers, { size: 15 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: layers.length })
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "studio-body", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              ref: pasteboardRef,
              onWheel: (e) => {
                if (e.ctrlKey || e.metaKey || zoomLock) {
                  e.preventDefault();
                  const delta = e.deltaY < 0 ? 0.15 : -0.15;
                  setZoomScale((z2) => Math.min(5, Math.max(0.25, +(z2 + delta).toFixed(2))));
                }
              },
              className: `canvas-pasteboard relative flex-1 flex items-center justify-center overflow-hidden p-2.5 sm:p-4 ${darkDock ? "bg-[radial-gradient(circle_at_center,#171C28_0%,#0B0E14_100%)]" : "bg-[radial-gradient(circle_at_center,#F8FAFC_0%,#E2E8F0_100%)]"}`,
              children: [
                eyedropperTarget && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-lg z-20", children: "Tap anywhere on the canvas to sample a color" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "relative shadow-[0_20px_50px_rgba(0,0,0,0.45)] ring-1 ring-black/10 overflow-hidden flex items-center justify-center transition-transform duration-75",
                    style: {
                      width: `${Math.round(fitSize.w * zoomScale)}px`,
                      height: `${Math.round(fitSize.h * zoomScale)}px`,
                      transform: `translate(${panOffset.x}px, ${panOffset.y}px)`
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "canvas",
                      {
                        ref: canvasRef,
                        onPointerDown: handleCanvasPointerDown,
                        onPointerMove: handleCanvasPointerMove,
                        onPointerUp: handleCanvasPointerUp,
                        onPointerCancel: handleCanvasPointerUp,
                        className: `canvas-pasteboard w-full h-full block ${eyedropperTarget || drawConfig.active ? "cursor-crosshair" : "cursor-move"}`
                      }
                    )
                  }
                ),
                showLayers && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  LayersPanel,
                  {
                    layers,
                    selectedId,
                    multiSelectedIds,
                    darkDock,
                    onSelect: (id2) => setSelectedId(id2),
                    onToggleMultiSelect: (id2) => setMultiSelectedIds(
                      (prev) => prev.includes(id2) ? prev.filter((x2) => x2 !== id2) : [...prev, id2]
                    ),
                    onClose: () => setShowLayers(false),
                    onToggleVisible: (id2) => setLayers((prev) => prev.map((x2) => x2.id === id2 ? { ...x2, visible: !x2.visible } : x2)),
                    onToggleLocked: (id2) => setLayers((prev) => prev.map((x2) => x2.id === id2 ? { ...x2, locked: !x2.locked } : x2)),
                    onDuplicate: (id2) => {
                      const target = layers.find((l2) => l2.id === id2);
                      if (!target) return;
                      pushUndo(layers);
                      const copy = {
                        ...JSON.parse(JSON.stringify(target)),
                        id: "layer-" + Date.now(),
                        name: target.name + " Copy",
                        x: target.x + 36,
                        y: target.y + 36
                      };
                      setLayers((prev) => [...prev, copy]);
                      setSelectedId(copy.id);
                    },
                    onDelete: (id2) => {
                      pushUndo(layers);
                      setLayers((prev) => prev.filter((l2) => l2.id !== id2));
                      if (selectedId === id2) setSelectedId(null);
                    },
                    onReorder: (fromIdx, toIdx) => {
                      pushUndo(layers);
                      setLayers((prev) => {
                        const copy = [...prev];
                        const [moved] = copy.splice(fromIdx, 1);
                        copy.splice(toIdx, 0, moved);
                        return copy;
                      });
                    },
                    onChangeBlendMode: (id2, mode) => setLayers((prev) => prev.map((l2) => l2.id === id2 ? { ...l2, blendMode: mode } : l2)),
                    onMergeSelected: handleMergeSelectedLayers,
                    onGroupSelected: handleGroupSelectedLayers,
                    onQuickEdit: (l2) => {
                      setSelectedId(l2.id);
                      setActiveTab(l2.type === "text" ? "text" : "objects");
                      setActiveTool(l2.type === "text" ? "edit" : "obj-color");
                      setDrawerCollapsed(false);
                    }
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: `studio-inspector border-t md:border-t-0 md:border-l z-20 ${glassClass}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setDrawerCollapsed((c) => !c),
                className: "mobile-drawer-handle flex items-center justify-between w-full px-3.5 py-1.5 border-b border-current/10 text-[11px] font-semibold tracking-wide uppercase opacity-80 hover:opacity-100 transition",
                title: drawerCollapsed ? "Expand Tool Drawer" : "Minimize Tool Drawer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-blue-500" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                      activeTab,
                      " Studio"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-9 h-1 rounded-full bg-current/25 mx-auto" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] opacity-75", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: drawerCollapsed ? "Expand" : "Hide" }),
                    drawerCollapsed ? /* @__PURE__ */ jsxRuntimeExports.jsx(IconChevronUp, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(IconChevronDown, { size: 14 })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `studio-inspector-drawer studio-scroll p-3 ${drawerCollapsed ? "is-collapsed" : ""}`, children: [
              activeTab === "presets" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: handleSaveProject,
                      className: "min-h-[36px] px-3 py-1 rounded-[10px] bg-blue-600 text-white text-xs font-semibold flex items-center gap-1.5",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(IconFolder, { size: 14 }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Save Project" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setShowProjectsModal(true),
                      className: `min-h-[36px] px-2.5 py-1 rounded-[10px] border text-xs font-medium flex items-center gap-1.5 ${tileBaseClass}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                        "My Projects (",
                        savedProjects.length,
                        ")"
                      ] })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: async () => {
                        const draft = await loadDraftFromDb();
                        if (draft) applyProjectFile(draft);
                        else showToast("No recent autosave draft found");
                      },
                      className: `min-h-[36px] px-2.5 py-1 rounded-[10px] border text-xs font-medium ${tileBaseClass}`,
                      children: "Recover Draft"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: POSTER_PRESETS.map((tpl) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      pushUndo(layers);
                      setBgMode(tpl.bgMode);
                      setBgColor(tpl.bg1);
                      setBgGradient({
                        type: "linear",
                        angle: 135,
                        stops: [
                          { id: "p1", offset: 0, color: tpl.bg1 },
                          { id: "p2", offset: 1, color: tpl.bg2 }
                        ]
                      });
                      if (selectedLayer && selectedLayer.type === "text") {
                        updateSelected((l2) => ({
                          ...l2,
                          text: tpl.txt,
                          name: tpl.txt.slice(0, 18),
                          fillType: "solid",
                          fill: tpl.color,
                          fontFamily: tpl.font,
                          depth3d: tpl.depth3d,
                          depthColor: tpl.depthColor,
                          strokeWidth: tpl.strokeWidth,
                          strokeColor: tpl.strokeColor,
                          reflectionEnabled: tpl.reflection,
                          shadowEnabled: tpl.shadowGlow || tpl.depth3d > 0,
                          shadowGlow: tpl.shadowGlow,
                          shadowColor: tpl.shadowGlow ? tpl.strokeColor : "rgba(0,0,0,0.7)"
                        }));
                      }
                    },
                    className: `min-h-[52px] px-3 py-2 rounded-[12px] border text-left flex items-center justify-between active:scale-[0.98] transition ${tileBaseClass}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold truncate", children: tpl.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] opacity-60", children: tpl.badge })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "w-5 h-5 rounded-full border border-white/30 shrink-0 ml-2 shadow-inner",
                          style: {
                            background: tpl.bgMode === "gradient" ? `linear-gradient(135deg, ${tpl.bg1}, ${tpl.bg2})` : tpl.bg1
                          }
                        }
                      )
                    ]
                  },
                  tpl.name
                )) })
              ] }),
              activeTab === "text" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                TextToolsPanel,
                {
                  selectedLayer,
                  activeTool,
                  setActiveTool,
                  darkDock,
                  canvasW,
                  canvasH,
                  allFonts,
                  recentFonts,
                  savedStyles,
                  eyedropperTarget,
                  setEyedropperTarget,
                  onAddText: addText,
                  onOpenQuotes: () => setShowQuotesModal(true),
                  onUpdateSelected: updateSelected,
                  onDeleteSelected: () => {
                    if (!selectedId) return;
                    pushUndo(layers);
                    setLayers((prev) => prev.filter((l2) => l2.id !== selectedId));
                    setSelectedId(null);
                  },
                  onDuplicateSelected: () => {
                    if (!selectedLayer) return;
                    pushUndo(layers);
                    const copy = {
                      ...JSON.parse(JSON.stringify(selectedLayer)),
                      id: "layer-" + Date.now(),
                      name: selectedLayer.name + " Copy",
                      x: selectedLayer.x + 36,
                      y: selectedLayer.y + 36
                    };
                    setLayers((prev) => [...prev, copy]);
                    setSelectedId(copy.id);
                  },
                  onBringToFront: bringToFront,
                  onSendToBack: sendToBack,
                  onImportFont: handleImportFont,
                  onSaveStyle: async () => {
                    if (!selectedLayer || selectedLayer.type !== "text") return;
                    const newStyle = {
                      id: "st-" + Date.now(),
                      name: (selectedLayer.text || "Custom").slice(0, 14),
                      previewText: selectedLayer.text || "STYLE",
                      fillType: selectedLayer.fillType === "gradient" ? "gradient" : "solid",
                      fill: selectedLayer.fill,
                      fillGradient: selectedLayer.fillGradient,
                      strokeColor: selectedLayer.strokeColor,
                      strokeWidth: selectedLayer.strokeWidth,
                      fontFamily: selectedLayer.fontFamily || "Montserrat",
                      bold: Boolean(selectedLayer.bold),
                      italic: Boolean(selectedLayer.italic),
                      depth3d: selectedLayer.depth3d || 0,
                      depthColor: selectedLayer.depthColor || "#1E3A8A",
                      shadowEnabled: selectedLayer.shadowEnabled,
                      shadowColor: selectedLayer.shadowColor,
                      shadowBlur: selectedLayer.shadowBlur,
                      reflectionEnabled: selectedLayer.reflectionEnabled,
                      embossEnabled: selectedLayer.embossEnabled
                    };
                    await saveTextStyleToDb(newStyle);
                    const list = await loadTextStylesFromDb();
                    setSavedStyles(list);
                    showToast("Saved to My Styles");
                  },
                  onApplyStyle: (st) => {
                    updateSelected(
                      (l2) => ({
                        ...l2,
                        fillType: st.fillType,
                        fill: st.fill,
                        fillGradient: st.fillGradient,
                        strokeColor: st.strokeColor,
                        strokeWidth: st.strokeWidth,
                        fontFamily: st.fontFamily,
                        bold: st.bold,
                        italic: st.italic,
                        depth3d: st.depth3d,
                        depthColor: st.depthColor,
                        shadowEnabled: st.shadowEnabled,
                        shadowColor: st.shadowColor,
                        shadowBlur: st.shadowBlur,
                        reflectionEnabled: st.reflectionEnabled,
                        embossEnabled: st.embossEnabled
                      }),
                      true
                    );
                  },
                  onSelectFont: handleSelectFont
                }
              ),
              activeTab === "objects" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                ObjectToolsPanel,
                {
                  selectedLayer,
                  activeTool,
                  setActiveTool,
                  darkDock,
                  canvasW,
                  canvasH,
                  drawConfig,
                  setDrawConfig,
                  eyedropperTarget,
                  setEyedropperTarget,
                  onAddShape: addShape,
                  onAddSticker: addSticker,
                  onAddBezier: addBezierLayer,
                  onAddArrow: addArrowLayer,
                  onImportImage: handleImportImage,
                  onUpdateSelected: updateSelected,
                  onDeleteSelected: () => {
                    if (!selectedId) return;
                    pushUndo(layers);
                    setLayers((prev) => prev.filter((l2) => l2.id !== selectedId));
                    setSelectedId(null);
                  },
                  onDuplicateSelected: () => {
                    if (!selectedLayer) return;
                    pushUndo(layers);
                    const copy = {
                      ...JSON.parse(JSON.stringify(selectedLayer)),
                      id: "layer-" + Date.now(),
                      name: selectedLayer.name + " Copy",
                      x: selectedLayer.x + 36,
                      y: selectedLayer.y + 36
                    };
                    setLayers((prev) => [...prev, copy]);
                    setSelectedId(copy.id);
                  },
                  onBringToFront: bringToFront,
                  onSendToBack: sendToBack
                }
              ),
              activeTab === "canvas" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                CanvasToolsPanel,
                {
                  bgMode,
                  setBgMode,
                  bgColor,
                  setBgColor,
                  bgGradient,
                  setBgGradient,
                  bgBlur,
                  setBgBlur,
                  bgGalleryId,
                  setBgGalleryId,
                  canvasW,
                  canvasH,
                  customWInput,
                  customHInput,
                  onChangeSize: (w2, h) => {
                    setCustomWInput(String(w2));
                    setCustomHInput(String(h));
                    setCanvasW(w2);
                    setCanvasH(h);
                  },
                  showGrid,
                  setShowGrid,
                  gridRows,
                  setGridRows,
                  gridCols,
                  setGridCols,
                  snapToGrid,
                  setSnapToGrid,
                  showSafeMargins,
                  setShowSafeMargins,
                  darkDock,
                  onImportBgImage: (e) => handleImportImage(e, true, false),
                  onOpenCamera: openCameraModal
                }
              ),
              activeTab === "filters" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterToolsPanel,
                {
                  globalFilters,
                  setGlobalFilters,
                  darkDock
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "grid grid-cols-5 min-h-[52px] border-t border-current/10 text-[11px] font-semibold mt-auto", children: [
              { tab: "presets", label: "Presets", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSparkles, { size: 17 }) },
              { tab: "text", label: "Text", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconType, { size: 17 }) },
              { tab: "objects", label: "Objects", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconShapes, { size: 17 }) },
              { tab: "canvas", label: "Canvas", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconCanvasFrame, { size: 17 }) },
              { tab: "filters", label: "Filters", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IconSliders, { size: 17 }) }
            ].map(({ tab, label, icon }) => {
              const isActive = activeTab === tab;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    if (tab !== "objects") {
                      setDrawConfig((d) => ({ ...d, active: false }));
                    }
                    if (activeTab === tab && window.innerWidth < 768) {
                      setDrawerCollapsed((c) => !c);
                    } else {
                      setActiveTab(tab);
                      setDrawerCollapsed(false);
                    }
                  },
                  className: `min-h-[52px] flex flex-col items-center justify-center gap-0.5 transition ${isActive ? "text-blue-500 border-t-2 border-blue-500 bg-blue-500/10" : "opacity-70 hover:opacity-100"}`,
                  children: [
                    icon,
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
                  ]
                },
                tab
              );
            }) })
          ] })
        ] }),
        showExportModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ExportModal,
          {
            canvasW,
            canvasH,
            customWInput,
            customHInput,
            setCustomWInput,
            setCustomHInput,
            darkDock,
            previewDataUrl: exportPreviewUrl,
            onGeneratePreview: handleGeneratePreview,
            onClose: () => setShowExportModal(false),
            onExport: handleExportImage
          }
        ),
        showQuotesModal && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl p-5 w-full max-w-md border shadow-2xl ${glassClass}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold tracking-wide uppercase", children: "Categorized Quotes Library" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowQuotesModal(false),
                className: `min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconClose, { size: 15 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-3", children: ["All", "English", "Arabic", "Malayalam"].map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setQuoteCategory(cat),
              className: `min-h-[32px] px-3 py-1 rounded-[9px] border text-xs font-medium ${quoteCategory === cat ? tileActiveClass : tileBaseClass}`,
              children: cat
            },
            cat
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 max-h-64 overflow-y-auto studio-scroll mb-3", children: filteredQuotes.map((q2, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => {
                addText(q2.text);
                setShowQuotesModal(false);
              },
              className: `text-left p-3 min-h-[48px] rounded-[12px] border transition ${tileBaseClass}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium", children: [
                  '"',
                  q2.text,
                  '"'
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] opacity-60 mt-1", children: [
                  "— ",
                  q2.author,
                  " (",
                  q2.category,
                  ")"
                ] })
              ]
            },
            idx
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setShowQuotesModal(false),
              className: `min-h-[40px] px-4 py-1.5 rounded-[11px] border text-xs font-medium ${tileBaseClass}`,
              children: "Close"
            }
          ) })
        ] }) }),
        showProjectsModal && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl p-5 w-full max-w-md border shadow-2xl ${glassClass}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold tracking-wide uppercase", children: "My Projects (.PLP)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowProjectsModal(false),
                className: `min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconClose, { size: 15 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "text",
                value: projectNameInput,
                onChange: (e) => setProjectNameInput(e.target.value),
                placeholder: "Project name...",
                className: `flex-1 min-h-[40px] px-3 rounded-[10px] border text-xs ${inputSurfaceClass}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleSaveProject,
                className: "min-h-[40px] px-3.5 rounded-[10px] bg-blue-600 text-white text-xs font-semibold",
                children: "Save"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleExportPlpFile,
                className: `flex-1 min-h-[38px] px-3 rounded-[10px] border text-xs font-semibold flex items-center justify-center gap-1.5 ${tileBaseClass}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IconDownload, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Export .PLP File" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                className: `flex-1 min-h-[38px] px-3 rounded-[10px] border text-xs font-semibold cursor-pointer flex items-center justify-center gap-1.5 ${tileBaseClass}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IconUpload, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Import .PLP File" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "file",
                      accept: ".json,.plp",
                      className: "hidden",
                      onChange: handleImportPlpFile
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2 max-h-56 overflow-y-auto studio-scroll mb-3", children: savedProjects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs opacity-60 py-4 text-center", children: "No saved projects yet. Save your current canvas above." }) : savedProjects.map((p2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center justify-between p-2.5 rounded-[11px] border ${tileBaseClass}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs font-semibold truncate", children: p2.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-[10px] opacity-60", children: [
                    p2.canvasW,
                    "×",
                    p2.canvasH,
                    " • ",
                    p2.layers.length,
                    " layers"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        applyProjectFile(p2);
                        setShowProjectsModal(false);
                      },
                      className: "min-h-[32px] px-2.5 rounded-[8px] bg-blue-600 text-white text-xs font-semibold",
                      children: "Load"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: async () => {
                        await deleteProjectFromDb(p2.id);
                        const list = await loadProjectsFromDb();
                        setSavedProjects(list);
                      },
                      className: "min-h-[32px] px-2 rounded-[8px] border border-red-500/30 bg-red-500/10 text-red-400",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconTrash, { size: 13 })
                    }
                  )
                ] })
              ]
            },
            p2.id
          )) })
        ] }) }),
        showCameraModal && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rounded-2xl p-5 w-full max-w-md border shadow-2xl ${glassClass}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold tracking-wide uppercase", children: "Camera Background Capture" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: closeCameraModal,
                className: `min-h-[34px] min-w-[34px] flex items-center justify-center rounded-[10px] border ${tileBaseClass}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(IconClose, { size: 15 })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "video",
            {
              ref: videoRef,
              playsInline: true,
              muted: true,
              className: "w-full h-56 bg-black rounded-xl object-cover mb-3"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                className: `min-h-[40px] px-3 rounded-[10px] border text-xs font-semibold cursor-pointer flex items-center gap-1.5 ${tileBaseClass}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(IconUpload, { size: 14 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Device Camera File" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      type: "file",
                      accept: "image/*",
                      capture: "environment",
                      className: "hidden",
                      onChange: (e) => {
                        handleImportImage(e, true, false);
                        closeCameraModal();
                      }
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: captureCameraFrame,
                className: "min-h-[40px] px-4 rounded-[10px] bg-blue-600 text-white text-xs font-semibold",
                children: "Capture Frame"
              }
            )
          ] })
        ] }) }),
        toastMsg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "fixed bottom-16 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-slate-900/95 border border-white/20 backdrop-blur-md text-white text-xs font-semibold shadow-2xl z-[100] pointer-events-none", children: toastMsg })
      ]
    }
  );
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {
    });
  });
}
client.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
