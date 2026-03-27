var Du = (e) => {
  throw TypeError(e);
};
var va = (e, t, n) => t.has(e) || Du("Cannot " + n);
var P = (e, t, n) => (
    va(e, t, "read from private field"),
    n ? n.call(e) : t.get(e)
  ),
  ee = (e, t, n) =>
    t.has(e)
      ? Du("Cannot add the same private member more than once")
      : t instanceof WeakSet
        ? t.add(e)
        : t.set(e, n),
  V = (e, t, n, r) => (
    va(e, t, "write to private field"),
    r ? r.call(e, n) : t.set(e, n),
    n
  ),
  Ae = (e, t, n) => (va(e, t, "access private method"), n);
var xs = (e, t, n, r) => ({
  set _(o) {
    V(e, t, o, n);
  },
  get _() {
    return P(e, t, r);
  },
});
function zg(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const o in r)
        if (o !== "default" && !(o in e)) {
          const s = Object.getOwnPropertyDescriptor(r, o);
          s &&
            Object.defineProperty(
              e,
              o,
              s.get ? s : { enumerable: !0, get: () => r[o] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) r(o);
  new MutationObserver((o) => {
    for (const s of o)
      if (s.type === "childList")
        for (const i of s.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && r(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(o) {
    const s = {};
    return (
      o.integrity && (s.integrity = o.integrity),
      o.referrerPolicy && (s.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : o.crossOrigin === "anonymous"
          ? (s.credentials = "omit")
          : (s.credentials = "same-origin"),
      s
    );
  }
  function r(o) {
    if (o.ep) return;
    o.ep = !0;
    const s = n(o);
    fetch(o.href, s);
  }
})();
function _f(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Ff = { exports: {} },
  Li = {},
  zf = { exports: {} },
  K = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var as = Symbol.for("react.element"),
  $g = Symbol.for("react.portal"),
  Ug = Symbol.for("react.fragment"),
  Wg = Symbol.for("react.strict_mode"),
  Bg = Symbol.for("react.profiler"),
  Hg = Symbol.for("react.provider"),
  Vg = Symbol.for("react.context"),
  qg = Symbol.for("react.forward_ref"),
  Qg = Symbol.for("react.suspense"),
  Gg = Symbol.for("react.memo"),
  Kg = Symbol.for("react.lazy"),
  Lu = Symbol.iterator;
function Xg(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Lu && e[Lu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var $f = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Uf = Object.assign,
  Wf = {};
function eo(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = Wf),
    (this.updater = n || $f));
}
eo.prototype.isReactComponent = {};
eo.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
eo.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Bf() {}
Bf.prototype = eo.prototype;
function hc(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = Wf),
    (this.updater = n || $f));
}
var mc = (hc.prototype = new Bf());
mc.constructor = hc;
Uf(mc, eo.prototype);
mc.isPureReactComponent = !0;
var _u = Array.isArray,
  Hf = Object.prototype.hasOwnProperty,
  gc = { current: null },
  Vf = { key: !0, ref: !0, __self: !0, __source: !0 };
function qf(e, t, n) {
  var r,
    o = {},
    s = null,
    i = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (i = t.ref),
    t.key !== void 0 && (s = "" + t.key),
    t))
      Hf.call(t, r) && !Vf.hasOwnProperty(r) && (o[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) o.children = n;
  else if (1 < l) {
    for (var c = Array(l), u = 0; u < l; u++) c[u] = arguments[u + 2];
    o.children = c;
  }
  if (e && e.defaultProps)
    for (r in ((l = e.defaultProps), l)) o[r] === void 0 && (o[r] = l[r]);
  return {
    $$typeof: as,
    type: e,
    key: s,
    ref: i,
    props: o,
    _owner: gc.current,
  };
}
function Yg(e, t) {
  return {
    $$typeof: as,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function vc(e) {
  return typeof e == "object" && e !== null && e.$$typeof === as;
}
function Zg(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Fu = /\/+/g;
function ya(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? Zg("" + e.key)
    : t.toString(36);
}
function Hs(e, t, n, r, o) {
  var s = typeof e;
  (s === "undefined" || s === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else
    switch (s) {
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case as:
          case $g:
            i = !0;
        }
    }
  if (i)
    return (
      (i = e),
      (o = o(i)),
      (e = r === "" ? "." + ya(i, 0) : r),
      _u(o)
        ? ((n = ""),
          e != null && (n = e.replace(Fu, "$&/") + "/"),
          Hs(o, t, n, "", function (u) {
            return u;
          }))
        : o != null &&
          (vc(o) &&
            (o = Yg(
              o,
              n +
                (!o.key || (i && i.key === o.key)
                  ? ""
                  : ("" + o.key).replace(Fu, "$&/") + "/") +
                e,
            )),
          t.push(o)),
      1
    );
  if (((i = 0), (r = r === "" ? "." : r + ":"), _u(e)))
    for (var l = 0; l < e.length; l++) {
      s = e[l];
      var c = r + ya(s, l);
      i += Hs(s, t, n, c, o);
    }
  else if (((c = Xg(e)), typeof c == "function"))
    for (e = c.call(e), l = 0; !(s = e.next()).done; )
      ((s = s.value), (c = r + ya(s, l++)), (i += Hs(s, t, n, c, o)));
  else if (s === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return i;
}
function ws(e, t, n) {
  if (e == null) return e;
  var r = [],
    o = 0;
  return (
    Hs(e, r, "", "", function (s) {
      return t.call(n, s, o++);
    }),
    r
  );
}
function Jg(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var $e = { current: null },
  Vs = { transition: null },
  ev = {
    ReactCurrentDispatcher: $e,
    ReactCurrentBatchConfig: Vs,
    ReactCurrentOwner: gc,
  };
function Qf() {
  throw Error("act(...) is not supported in production builds of React.");
}
K.Children = {
  map: ws,
  forEach: function (e, t, n) {
    ws(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      ws(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      ws(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!vc(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
K.Component = eo;
K.Fragment = Ug;
K.Profiler = Bg;
K.PureComponent = hc;
K.StrictMode = Wg;
K.Suspense = Qg;
K.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ev;
K.act = Qf;
K.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = Uf({}, e.props),
    o = e.key,
    s = e.ref,
    i = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((s = t.ref), (i = gc.current)),
      t.key !== void 0 && (o = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var l = e.type.defaultProps;
    for (c in t)
      Hf.call(t, c) &&
        !Vf.hasOwnProperty(c) &&
        (r[c] = t[c] === void 0 && l !== void 0 ? l[c] : t[c]);
  }
  var c = arguments.length - 2;
  if (c === 1) r.children = n;
  else if (1 < c) {
    l = Array(c);
    for (var u = 0; u < c; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: as, type: e.type, key: o, ref: s, props: r, _owner: i };
};
K.createContext = function (e) {
  return (
    (e = {
      $$typeof: Vg,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: Hg, _context: e }),
    (e.Consumer = e)
  );
};
K.createElement = qf;
K.createFactory = function (e) {
  var t = qf.bind(null, e);
  return ((t.type = e), t);
};
K.createRef = function () {
  return { current: null };
};
K.forwardRef = function (e) {
  return { $$typeof: qg, render: e };
};
K.isValidElement = vc;
K.lazy = function (e) {
  return { $$typeof: Kg, _payload: { _status: -1, _result: e }, _init: Jg };
};
K.memo = function (e, t) {
  return { $$typeof: Gg, type: e, compare: t === void 0 ? null : t };
};
K.startTransition = function (e) {
  var t = Vs.transition;
  Vs.transition = {};
  try {
    e();
  } finally {
    Vs.transition = t;
  }
};
K.unstable_act = Qf;
K.useCallback = function (e, t) {
  return $e.current.useCallback(e, t);
};
K.useContext = function (e) {
  return $e.current.useContext(e);
};
K.useDebugValue = function () {};
K.useDeferredValue = function (e) {
  return $e.current.useDeferredValue(e);
};
K.useEffect = function (e, t) {
  return $e.current.useEffect(e, t);
};
K.useId = function () {
  return $e.current.useId();
};
K.useImperativeHandle = function (e, t, n) {
  return $e.current.useImperativeHandle(e, t, n);
};
K.useInsertionEffect = function (e, t) {
  return $e.current.useInsertionEffect(e, t);
};
K.useLayoutEffect = function (e, t) {
  return $e.current.useLayoutEffect(e, t);
};
K.useMemo = function (e, t) {
  return $e.current.useMemo(e, t);
};
K.useReducer = function (e, t, n) {
  return $e.current.useReducer(e, t, n);
};
K.useRef = function (e) {
  return $e.current.useRef(e);
};
K.useState = function (e) {
  return $e.current.useState(e);
};
K.useSyncExternalStore = function (e, t, n) {
  return $e.current.useSyncExternalStore(e, t, n);
};
K.useTransition = function () {
  return $e.current.useTransition();
};
K.version = "18.3.1";
zf.exports = K;
var y = zf.exports;
const M = _f(y),
  tv = zg({ __proto__: null, default: M }, [y]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var nv = y,
  rv = Symbol.for("react.element"),
  ov = Symbol.for("react.fragment"),
  sv = Object.prototype.hasOwnProperty,
  iv = nv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  av = { key: !0, ref: !0, __self: !0, __source: !0 };
function Gf(e, t, n) {
  var r,
    o = {},
    s = null,
    i = null;
  (n !== void 0 && (s = "" + n),
    t.key !== void 0 && (s = "" + t.key),
    t.ref !== void 0 && (i = t.ref));
  for (r in t) sv.call(t, r) && !av.hasOwnProperty(r) && (o[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) o[r] === void 0 && (o[r] = t[r]);
  return {
    $$typeof: rv,
    type: e,
    key: s,
    ref: i,
    props: o,
    _owner: iv.current,
  };
}
Li.Fragment = ov;
Li.jsx = Gf;
Li.jsxs = Gf;
Ff.exports = Li;
var a = Ff.exports,
  Kf = { exports: {} },
  nt = {},
  Xf = { exports: {} },
  Yf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(j, R) {
    var z = j.length;
    j.push(R);
    e: for (; 0 < z; ) {
      var L = (z - 1) >>> 1,
        $ = j[L];
      if (0 < o($, R)) ((j[L] = R), (j[z] = $), (z = L));
      else break e;
    }
  }
  function n(j) {
    return j.length === 0 ? null : j[0];
  }
  function r(j) {
    if (j.length === 0) return null;
    var R = j[0],
      z = j.pop();
    if (z !== R) {
      j[0] = z;
      e: for (var L = 0, $ = j.length, X = $ >>> 1; L < X; ) {
        var de = 2 * (L + 1) - 1,
          Qe = j[de],
          te = de + 1,
          ft = j[te];
        if (0 > o(Qe, z))
          te < $ && 0 > o(ft, Qe)
            ? ((j[L] = ft), (j[te] = z), (L = te))
            : ((j[L] = Qe), (j[de] = z), (L = de));
        else if (te < $ && 0 > o(ft, z)) ((j[L] = ft), (j[te] = z), (L = te));
        else break e;
      }
    }
    return R;
  }
  function o(j, R) {
    var z = j.sortIndex - R.sortIndex;
    return z !== 0 ? z : j.id - R.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var s = performance;
    e.unstable_now = function () {
      return s.now();
    };
  } else {
    var i = Date,
      l = i.now();
    e.unstable_now = function () {
      return i.now() - l;
    };
  }
  var c = [],
    u = [],
    p = 1,
    f = null,
    d = 3,
    w = !1,
    b = !1,
    x = !1,
    g = typeof setTimeout == "function" ? setTimeout : null,
    h = typeof clearTimeout == "function" ? clearTimeout : null,
    m = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(j) {
    for (var R = n(u); R !== null; ) {
      if (R.callback === null) r(u);
      else if (R.startTime <= j)
        (r(u), (R.sortIndex = R.expirationTime), t(c, R));
      else break;
      R = n(u);
    }
  }
  function S(j) {
    if (((x = !1), v(j), !b))
      if (n(c) !== null) ((b = !0), U(C));
      else {
        var R = n(u);
        R !== null && G(S, R.startTime - j);
      }
  }
  function C(j, R) {
    ((b = !1), x && ((x = !1), h(E), (E = -1)), (w = !0));
    var z = d;
    try {
      for (
        v(R), f = n(c);
        f !== null && (!(f.expirationTime > R) || (j && !_()));
      ) {
        var L = f.callback;
        if (typeof L == "function") {
          ((f.callback = null), (d = f.priorityLevel));
          var $ = L(f.expirationTime <= R);
          ((R = e.unstable_now()),
            typeof $ == "function" ? (f.callback = $) : f === n(c) && r(c),
            v(R));
        } else r(c);
        f = n(c);
      }
      if (f !== null) var X = !0;
      else {
        var de = n(u);
        (de !== null && G(S, de.startTime - R), (X = !1));
      }
      return X;
    } finally {
      ((f = null), (d = z), (w = !1));
    }
  }
  var N = !1,
    k = null,
    E = -1,
    D = 5,
    T = -1;
  function _() {
    return !(e.unstable_now() - T < D);
  }
  function F() {
    if (k !== null) {
      var j = e.unstable_now();
      T = j;
      var R = !0;
      try {
        R = k(!0, j);
      } finally {
        R ? q() : ((N = !1), (k = null));
      }
    } else N = !1;
  }
  var q;
  if (typeof m == "function")
    q = function () {
      m(F);
    };
  else if (typeof MessageChannel < "u") {
    var O = new MessageChannel(),
      Q = O.port2;
    ((O.port1.onmessage = F),
      (q = function () {
        Q.postMessage(null);
      }));
  } else
    q = function () {
      g(F, 0);
    };
  function U(j) {
    ((k = j), N || ((N = !0), q()));
  }
  function G(j, R) {
    E = g(function () {
      j(e.unstable_now());
    }, R);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (j) {
      j.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      b || w || ((b = !0), U(C));
    }),
    (e.unstable_forceFrameRate = function (j) {
      0 > j || 125 < j
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (D = 0 < j ? Math.floor(1e3 / j) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return d;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(c);
    }),
    (e.unstable_next = function (j) {
      switch (d) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = d;
      }
      var z = d;
      d = R;
      try {
        return j();
      } finally {
        d = z;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (j, R) {
      switch (j) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          j = 3;
      }
      var z = d;
      d = j;
      try {
        return R();
      } finally {
        d = z;
      }
    }),
    (e.unstable_scheduleCallback = function (j, R, z) {
      var L = e.unstable_now();
      switch (
        (typeof z == "object" && z !== null
          ? ((z = z.delay), (z = typeof z == "number" && 0 < z ? L + z : L))
          : (z = L),
        j)
      ) {
        case 1:
          var $ = -1;
          break;
        case 2:
          $ = 250;
          break;
        case 5:
          $ = 1073741823;
          break;
        case 4:
          $ = 1e4;
          break;
        default:
          $ = 5e3;
      }
      return (
        ($ = z + $),
        (j = {
          id: p++,
          callback: R,
          priorityLevel: j,
          startTime: z,
          expirationTime: $,
          sortIndex: -1,
        }),
        z > L
          ? ((j.sortIndex = z),
            t(u, j),
            n(c) === null &&
              j === n(u) &&
              (x ? (h(E), (E = -1)) : (x = !0), G(S, z - L)))
          : ((j.sortIndex = $), t(c, j), b || w || ((b = !0), U(C))),
        j
      );
    }),
    (e.unstable_shouldYield = _),
    (e.unstable_wrapCallback = function (j) {
      var R = d;
      return function () {
        var z = d;
        d = R;
        try {
          return j.apply(this, arguments);
        } finally {
          d = z;
        }
      };
    }));
})(Yf);
Xf.exports = Yf;
var lv = Xf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var cv = y,
  tt = lv;
function A(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Zf = new Set(),
  Do = {};
function ar(e, t) {
  (Vr(e, t), Vr(e + "Capture", t));
}
function Vr(e, t) {
  for (Do[e] = t, e = 0; e < t.length; e++) Zf.add(t[e]);
}
var Gt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  il = Object.prototype.hasOwnProperty,
  uv =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  zu = {},
  $u = {};
function dv(e) {
  return il.call($u, e)
    ? !0
    : il.call(zu, e)
      ? !1
      : uv.test(e)
        ? ($u[e] = !0)
        : ((zu[e] = !0), !1);
}
function fv(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function pv(e, t, n, r) {
  if (t === null || typeof t > "u" || fv(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Ue(e, t, n, r, o, s, i) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = o),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = s),
    (this.removeEmptyString = i));
}
var Pe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Pe[e] = new Ue(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Pe[t] = new Ue(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Pe[e] = new Ue(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Pe[e] = new Ue(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Pe[e] = new Ue(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Pe[e] = new Ue(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Pe[e] = new Ue(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Pe[e] = new Ue(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Pe[e] = new Ue(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var yc = /[\-:]([a-z])/g;
function xc(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(yc, xc);
    Pe[t] = new Ue(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(yc, xc);
    Pe[t] = new Ue(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(yc, xc);
  Pe[t] = new Ue(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Pe[e] = new Ue(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Pe.xlinkHref = new Ue(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Pe[e] = new Ue(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function wc(e, t, n, r) {
  var o = Pe.hasOwnProperty(t) ? Pe[t] : null;
  (o !== null
    ? o.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (pv(t, n, o, r) && (n = null),
    r || o === null
      ? dv(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : o.mustUseProperty
        ? (e[o.propertyName] = n === null ? (o.type === 3 ? !1 : "") : n)
        : ((t = o.attributeName),
          (r = o.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((o = o.type),
              (n = o === 3 || (o === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var en = cv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  bs = Symbol.for("react.element"),
  gr = Symbol.for("react.portal"),
  vr = Symbol.for("react.fragment"),
  bc = Symbol.for("react.strict_mode"),
  al = Symbol.for("react.profiler"),
  Jf = Symbol.for("react.provider"),
  ep = Symbol.for("react.context"),
  Sc = Symbol.for("react.forward_ref"),
  ll = Symbol.for("react.suspense"),
  cl = Symbol.for("react.suspense_list"),
  Cc = Symbol.for("react.memo"),
  fn = Symbol.for("react.lazy"),
  tp = Symbol.for("react.offscreen"),
  Uu = Symbol.iterator;
function co(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Uu && e[Uu]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var he = Object.assign,
  xa;
function bo(e) {
  if (xa === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      xa = (t && t[1]) || "";
    }
  return (
    `
` +
    xa +
    e
  );
}
var wa = !1;
function ba(e, t) {
  if (!e || wa) return "";
  wa = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var o = u.stack.split(`
`),
          s = r.stack.split(`
`),
          i = o.length - 1,
          l = s.length - 1;
        1 <= i && 0 <= l && o[i] !== s[l];
      )
        l--;
      for (; 1 <= i && 0 <= l; i--, l--)
        if (o[i] !== s[l]) {
          if (i !== 1 || l !== 1)
            do
              if ((i--, l--, 0 > l || o[i] !== s[l])) {
                var c =
                  `
` + o[i].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    c.includes("<anonymous>") &&
                    (c = c.replace("<anonymous>", e.displayName)),
                  c
                );
              }
            while (1 <= i && 0 <= l);
          break;
        }
    }
  } finally {
    ((wa = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? bo(e) : "";
}
function hv(e) {
  switch (e.tag) {
    case 5:
      return bo(e.type);
    case 16:
      return bo("Lazy");
    case 13:
      return bo("Suspense");
    case 19:
      return bo("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = ba(e.type, !1)), e);
    case 11:
      return ((e = ba(e.type.render, !1)), e);
    case 1:
      return ((e = ba(e.type, !0)), e);
    default:
      return "";
  }
}
function ul(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case vr:
      return "Fragment";
    case gr:
      return "Portal";
    case al:
      return "Profiler";
    case bc:
      return "StrictMode";
    case ll:
      return "Suspense";
    case cl:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case ep:
        return (e.displayName || "Context") + ".Consumer";
      case Jf:
        return (e._context.displayName || "Context") + ".Provider";
      case Sc:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Cc:
        return (
          (t = e.displayName || null),
          t !== null ? t : ul(e.type) || "Memo"
        );
      case fn:
        ((t = e._payload), (e = e._init));
        try {
          return ul(e(t));
        } catch {}
    }
  return null;
}
function mv(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return ul(t);
    case 8:
      return t === bc ? "StrictMode" : "Mode";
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
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Mn(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function np(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function gv(e) {
  var t = np(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var o = n.get,
      s = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return o.call(this);
        },
        set: function (i) {
          ((r = "" + i), s.call(this, i));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (i) {
          r = "" + i;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function Ss(e) {
  e._valueTracker || (e._valueTracker = gv(e));
}
function rp(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = np(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function si(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function dl(e, t) {
  var n = t.checked;
  return he({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Wu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = Mn(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function op(e, t) {
  ((t = t.checked), t != null && wc(e, "checked", t, !1));
}
function fl(e, t) {
  op(e, t);
  var n = Mn(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? pl(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && pl(e, t.type, Mn(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function Bu(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function pl(e, t, n) {
  (t !== "number" || si(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var So = Array.isArray;
function Pr(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var o = 0; o < n.length; o++) t["$" + n[o]] = !0;
    for (n = 0; n < e.length; n++)
      ((o = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== o && (e[n].selected = o),
        o && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + Mn(n), t = null, o = 0; o < e.length; o++) {
      if (e[o].value === n) {
        ((e[o].selected = !0), r && (e[o].defaultSelected = !0));
        return;
      }
      t !== null || e[o].disabled || (t = e[o]);
    }
    t !== null && (t.selected = !0);
  }
}
function hl(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(A(91));
  return he({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Hu(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(A(92));
      if (So(n)) {
        if (1 < n.length) throw Error(A(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: Mn(n) };
}
function sp(e, t) {
  var n = Mn(t.value),
    r = Mn(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function Vu(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function ip(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function ml(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? ip(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var Cs,
  ap = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, o) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, o);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Cs = Cs || document.createElement("div"),
          Cs.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Cs.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function Lo(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var ko = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  vv = ["Webkit", "ms", "Moz", "O"];
Object.keys(ko).forEach(function (e) {
  vv.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (ko[t] = ko[e]));
  });
});
function lp(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (ko.hasOwnProperty(e) && ko[e])
      ? ("" + t).trim()
      : t + "px";
}
function cp(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        o = lp(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, o) : (e[n] = o));
    }
}
var yv = he(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function gl(e, t) {
  if (t) {
    if (yv[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(A(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(A(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(A(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(A(62));
  }
}
function vl(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var yl = null;
function Nc(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var xl = null,
  Ar = null,
  Tr = null;
function qu(e) {
  if ((e = us(e))) {
    if (typeof xl != "function") throw Error(A(280));
    var t = e.stateNode;
    t && ((t = Ui(t)), xl(e.stateNode, e.type, t));
  }
}
function up(e) {
  Ar ? (Tr ? Tr.push(e) : (Tr = [e])) : (Ar = e);
}
function dp() {
  if (Ar) {
    var e = Ar,
      t = Tr;
    if (((Tr = Ar = null), qu(e), t)) for (e = 0; e < t.length; e++) qu(t[e]);
  }
}
function fp(e, t) {
  return e(t);
}
function pp() {}
var Sa = !1;
function hp(e, t, n) {
  if (Sa) return e(t, n);
  Sa = !0;
  try {
    return fp(e, t, n);
  } finally {
    ((Sa = !1), (Ar !== null || Tr !== null) && (pp(), dp()));
  }
}
function _o(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Ui(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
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
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(A(231, t, typeof n));
  return n;
}
var wl = !1;
if (Gt)
  try {
    var uo = {};
    (Object.defineProperty(uo, "passive", {
      get: function () {
        wl = !0;
      },
    }),
      window.addEventListener("test", uo, uo),
      window.removeEventListener("test", uo, uo));
  } catch {
    wl = !1;
  }
function xv(e, t, n, r, o, s, i, l, c) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (p) {
    this.onError(p);
  }
}
var jo = !1,
  ii = null,
  ai = !1,
  bl = null,
  wv = {
    onError: function (e) {
      ((jo = !0), (ii = e));
    },
  };
function bv(e, t, n, r, o, s, i, l, c) {
  ((jo = !1), (ii = null), xv.apply(wv, arguments));
}
function Sv(e, t, n, r, o, s, i, l, c) {
  if ((bv.apply(this, arguments), jo)) {
    if (jo) {
      var u = ii;
      ((jo = !1), (ii = null));
    } else throw Error(A(198));
    ai || ((ai = !0), (bl = u));
  }
}
function lr(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function mp(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Qu(e) {
  if (lr(e) !== e) throw Error(A(188));
}
function Cv(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = lr(e)), t === null)) throw Error(A(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var o = n.return;
    if (o === null) break;
    var s = o.alternate;
    if (s === null) {
      if (((r = o.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (o.child === s.child) {
      for (s = o.child; s; ) {
        if (s === n) return (Qu(o), e);
        if (s === r) return (Qu(o), t);
        s = s.sibling;
      }
      throw Error(A(188));
    }
    if (n.return !== r.return) ((n = o), (r = s));
    else {
      for (var i = !1, l = o.child; l; ) {
        if (l === n) {
          ((i = !0), (n = o), (r = s));
          break;
        }
        if (l === r) {
          ((i = !0), (r = o), (n = s));
          break;
        }
        l = l.sibling;
      }
      if (!i) {
        for (l = s.child; l; ) {
          if (l === n) {
            ((i = !0), (n = s), (r = o));
            break;
          }
          if (l === r) {
            ((i = !0), (r = s), (n = o));
            break;
          }
          l = l.sibling;
        }
        if (!i) throw Error(A(189));
      }
    }
    if (n.alternate !== r) throw Error(A(190));
  }
  if (n.tag !== 3) throw Error(A(188));
  return n.stateNode.current === n ? e : t;
}
function gp(e) {
  return ((e = Cv(e)), e !== null ? vp(e) : null);
}
function vp(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = vp(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var yp = tt.unstable_scheduleCallback,
  Gu = tt.unstable_cancelCallback,
  Nv = tt.unstable_shouldYield,
  kv = tt.unstable_requestPaint,
  ve = tt.unstable_now,
  jv = tt.unstable_getCurrentPriorityLevel,
  kc = tt.unstable_ImmediatePriority,
  xp = tt.unstable_UserBlockingPriority,
  li = tt.unstable_NormalPriority,
  Ev = tt.unstable_LowPriority,
  wp = tt.unstable_IdlePriority,
  _i = null,
  Lt = null;
function Pv(e) {
  if (Lt && typeof Lt.onCommitFiberRoot == "function")
    try {
      Lt.onCommitFiberRoot(_i, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var xt = Math.clz32 ? Math.clz32 : Rv,
  Av = Math.log,
  Tv = Math.LN2;
function Rv(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((Av(e) / Tv) | 0)) | 0);
}
var Ns = 64,
  ks = 4194304;
function Co(e) {
  switch (e & -e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function ci(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    o = e.suspendedLanes,
    s = e.pingedLanes,
    i = n & 268435455;
  if (i !== 0) {
    var l = i & ~o;
    l !== 0 ? (r = Co(l)) : ((s &= i), s !== 0 && (r = Co(s)));
  } else ((i = n & ~o), i !== 0 ? (r = Co(i)) : s !== 0 && (r = Co(s)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & o) &&
    ((o = r & -r), (s = t & -t), o >= s || (o === 16 && (s & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      ((n = 31 - xt(t)), (o = 1 << n), (r |= e[n]), (t &= ~o));
  return r;
}
function Mv(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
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
      return t + 5e3;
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
function Ov(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      o = e.expirationTimes,
      s = e.pendingLanes;
    0 < s;
  ) {
    var i = 31 - xt(s),
      l = 1 << i,
      c = o[i];
    (c === -1
      ? (!(l & n) || l & r) && (o[i] = Mv(l, t))
      : c <= t && (e.expiredLanes |= l),
      (s &= ~l));
  }
}
function Sl(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function bp() {
  var e = Ns;
  return ((Ns <<= 1), !(Ns & 4194240) && (Ns = 64), e);
}
function Ca(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function ls(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - xt(t)),
    (e[t] = n));
}
function Iv(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var o = 31 - xt(n),
      s = 1 << o;
    ((t[o] = 0), (r[o] = -1), (e[o] = -1), (n &= ~s));
  }
}
function jc(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - xt(n),
      o = 1 << r;
    ((o & t) | (e[r] & t) && (e[r] |= t), (n &= ~o));
  }
}
var ne = 0;
function Sp(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var Cp,
  Ec,
  Np,
  kp,
  jp,
  Cl = !1,
  js = [],
  Nn = null,
  kn = null,
  jn = null,
  Fo = new Map(),
  zo = new Map(),
  hn = [],
  Dv =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Ku(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Nn = null;
      break;
    case "dragenter":
    case "dragleave":
      kn = null;
      break;
    case "mouseover":
    case "mouseout":
      jn = null;
      break;
    case "pointerover":
    case "pointerout":
      Fo.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      zo.delete(t.pointerId);
  }
}
function fo(e, t, n, r, o, s) {
  return e === null || e.nativeEvent !== s
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: s,
        targetContainers: [o],
      }),
      t !== null && ((t = us(t)), t !== null && Ec(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      o !== null && t.indexOf(o) === -1 && t.push(o),
      e);
}
function Lv(e, t, n, r, o) {
  switch (t) {
    case "focusin":
      return ((Nn = fo(Nn, e, t, n, r, o)), !0);
    case "dragenter":
      return ((kn = fo(kn, e, t, n, r, o)), !0);
    case "mouseover":
      return ((jn = fo(jn, e, t, n, r, o)), !0);
    case "pointerover":
      var s = o.pointerId;
      return (Fo.set(s, fo(Fo.get(s) || null, e, t, n, r, o)), !0);
    case "gotpointercapture":
      return (
        (s = o.pointerId),
        zo.set(s, fo(zo.get(s) || null, e, t, n, r, o)),
        !0
      );
  }
  return !1;
}
function Ep(e) {
  var t = Hn(e.target);
  if (t !== null) {
    var n = lr(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = mp(n)), t !== null)) {
          ((e.blockedOn = t),
            jp(e.priority, function () {
              Np(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function qs(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Nl(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((yl = r), n.target.dispatchEvent(r), (yl = null));
    } else return ((t = us(n)), t !== null && Ec(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function Xu(e, t, n) {
  qs(e) && n.delete(t);
}
function _v() {
  ((Cl = !1),
    Nn !== null && qs(Nn) && (Nn = null),
    kn !== null && qs(kn) && (kn = null),
    jn !== null && qs(jn) && (jn = null),
    Fo.forEach(Xu),
    zo.forEach(Xu));
}
function po(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Cl ||
      ((Cl = !0),
      tt.unstable_scheduleCallback(tt.unstable_NormalPriority, _v)));
}
function $o(e) {
  function t(o) {
    return po(o, e);
  }
  if (0 < js.length) {
    po(js[0], e);
    for (var n = 1; n < js.length; n++) {
      var r = js[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    Nn !== null && po(Nn, e),
      kn !== null && po(kn, e),
      jn !== null && po(jn, e),
      Fo.forEach(t),
      zo.forEach(t),
      n = 0;
    n < hn.length;
    n++
  )
    ((r = hn[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < hn.length && ((n = hn[0]), n.blockedOn === null); )
    (Ep(n), n.blockedOn === null && hn.shift());
}
var Rr = en.ReactCurrentBatchConfig,
  ui = !0;
function Fv(e, t, n, r) {
  var o = ne,
    s = Rr.transition;
  Rr.transition = null;
  try {
    ((ne = 1), Pc(e, t, n, r));
  } finally {
    ((ne = o), (Rr.transition = s));
  }
}
function zv(e, t, n, r) {
  var o = ne,
    s = Rr.transition;
  Rr.transition = null;
  try {
    ((ne = 4), Pc(e, t, n, r));
  } finally {
    ((ne = o), (Rr.transition = s));
  }
}
function Pc(e, t, n, r) {
  if (ui) {
    var o = Nl(e, t, n, r);
    if (o === null) (Oa(e, t, r, di, n), Ku(e, r));
    else if (Lv(o, e, t, n, r)) r.stopPropagation();
    else if ((Ku(e, r), t & 4 && -1 < Dv.indexOf(e))) {
      for (; o !== null; ) {
        var s = us(o);
        if (
          (s !== null && Cp(s),
          (s = Nl(e, t, n, r)),
          s === null && Oa(e, t, r, di, n),
          s === o)
        )
          break;
        o = s;
      }
      o !== null && r.stopPropagation();
    } else Oa(e, t, r, null, n);
  }
}
var di = null;
function Nl(e, t, n, r) {
  if (((di = null), (e = Nc(r)), (e = Hn(e)), e !== null))
    if (((t = lr(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = mp(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((di = e), null);
}
function Pp(e) {
  switch (e) {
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
      switch (jv()) {
        case kc:
          return 1;
        case xp:
          return 4;
        case li:
        case Ev:
          return 16;
        case wp:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var bn = null,
  Ac = null,
  Qs = null;
function Ap() {
  if (Qs) return Qs;
  var e,
    t = Ac,
    n = t.length,
    r,
    o = "value" in bn ? bn.value : bn.textContent,
    s = o.length;
  for (e = 0; e < n && t[e] === o[e]; e++);
  var i = n - e;
  for (r = 1; r <= i && t[n - r] === o[s - r]; r++);
  return (Qs = o.slice(e, 1 < r ? 1 - r : void 0));
}
function Gs(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Es() {
  return !0;
}
function Yu() {
  return !1;
}
function rt(e) {
  function t(n, r, o, s, i) {
    ((this._reactName = n),
      (this._targetInst = o),
      (this.type = r),
      (this.nativeEvent = s),
      (this.target = i),
      (this.currentTarget = null));
    for (var l in e)
      e.hasOwnProperty(l) && ((n = e[l]), (this[l] = n ? n(s) : s[l]));
    return (
      (this.isDefaultPrevented = (
        s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
      )
        ? Es
        : Yu),
      (this.isPropagationStopped = Yu),
      this
    );
  }
  return (
    he(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Es));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Es));
      },
      persist: function () {},
      isPersistent: Es,
    }),
    t
  );
}
var to = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Tc = rt(to),
  cs = he({}, to, { view: 0, detail: 0 }),
  $v = rt(cs),
  Na,
  ka,
  ho,
  Fi = he({}, cs, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Rc,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== ho &&
            (ho && e.type === "mousemove"
              ? ((Na = e.screenX - ho.screenX), (ka = e.screenY - ho.screenY))
              : (ka = Na = 0),
            (ho = e)),
          Na);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : ka;
    },
  }),
  Zu = rt(Fi),
  Uv = he({}, Fi, { dataTransfer: 0 }),
  Wv = rt(Uv),
  Bv = he({}, cs, { relatedTarget: 0 }),
  ja = rt(Bv),
  Hv = he({}, to, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Vv = rt(Hv),
  qv = he({}, to, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  Qv = rt(qv),
  Gv = he({}, to, { data: 0 }),
  Ju = rt(Gv),
  Kv = {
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
    MozPrintableKey: "Unidentified",
  },
  Xv = {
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
    224: "Meta",
  },
  Yv = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Zv(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Yv[e]) ? !!t[e] : !1;
}
function Rc() {
  return Zv;
}
var Jv = he({}, cs, {
    key: function (e) {
      if (e.key) {
        var t = Kv[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Gs(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? Xv[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Rc,
    charCode: function (e) {
      return e.type === "keypress" ? Gs(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Gs(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  ey = rt(Jv),
  ty = he({}, Fi, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  ed = rt(ty),
  ny = he({}, cs, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Rc,
  }),
  ry = rt(ny),
  oy = he({}, to, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  sy = rt(oy),
  iy = he({}, Fi, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  ay = rt(iy),
  ly = [9, 13, 27, 32],
  Mc = Gt && "CompositionEvent" in window,
  Eo = null;
Gt && "documentMode" in document && (Eo = document.documentMode);
var cy = Gt && "TextEvent" in window && !Eo,
  Tp = Gt && (!Mc || (Eo && 8 < Eo && 11 >= Eo)),
  td = " ",
  nd = !1;
function Rp(e, t) {
  switch (e) {
    case "keyup":
      return ly.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Mp(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var yr = !1;
function uy(e, t) {
  switch (e) {
    case "compositionend":
      return Mp(t);
    case "keypress":
      return t.which !== 32 ? null : ((nd = !0), td);
    case "textInput":
      return ((e = t.data), e === td && nd ? null : e);
    default:
      return null;
  }
}
function dy(e, t) {
  if (yr)
    return e === "compositionend" || (!Mc && Rp(e, t))
      ? ((e = Ap()), (Qs = Ac = bn = null), (yr = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Tp && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var fy = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function rd(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!fy[e.type] : t === "textarea";
}
function Op(e, t, n, r) {
  (up(r),
    (t = fi(t, "onChange")),
    0 < t.length &&
      ((n = new Tc("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t })));
}
var Po = null,
  Uo = null;
function py(e) {
  Hp(e, 0);
}
function zi(e) {
  var t = br(e);
  if (rp(t)) return e;
}
function hy(e, t) {
  if (e === "change") return t;
}
var Ip = !1;
if (Gt) {
  var Ea;
  if (Gt) {
    var Pa = "oninput" in document;
    if (!Pa) {
      var od = document.createElement("div");
      (od.setAttribute("oninput", "return;"),
        (Pa = typeof od.oninput == "function"));
    }
    Ea = Pa;
  } else Ea = !1;
  Ip = Ea && (!document.documentMode || 9 < document.documentMode);
}
function sd() {
  Po && (Po.detachEvent("onpropertychange", Dp), (Uo = Po = null));
}
function Dp(e) {
  if (e.propertyName === "value" && zi(Uo)) {
    var t = [];
    (Op(t, Uo, e, Nc(e)), hp(py, t));
  }
}
function my(e, t, n) {
  e === "focusin"
    ? (sd(), (Po = t), (Uo = n), Po.attachEvent("onpropertychange", Dp))
    : e === "focusout" && sd();
}
function gy(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return zi(Uo);
}
function vy(e, t) {
  if (e === "click") return zi(t);
}
function yy(e, t) {
  if (e === "input" || e === "change") return zi(t);
}
function xy(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var bt = typeof Object.is == "function" ? Object.is : xy;
function Wo(e, t) {
  if (bt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var o = n[r];
    if (!il.call(t, o) || !bt(e[o], t[o])) return !1;
  }
  return !0;
}
function id(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function ad(e, t) {
  var n = id(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = id(n);
  }
}
function Lp(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? Lp(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function _p() {
  for (var e = window, t = si(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = si(e.document);
  }
  return t;
}
function Oc(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function wy(e) {
  var t = _p(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    Lp(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && Oc(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var o = n.textContent.length,
          s = Math.min(r.start, o);
        ((r = r.end === void 0 ? s : Math.min(r.end, o)),
          !e.extend && s > r && ((o = r), (r = s), (s = o)),
          (o = ad(n, s)));
        var i = ad(n, r);
        o &&
          i &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== o.node ||
            e.anchorOffset !== o.offset ||
            e.focusNode !== i.node ||
            e.focusOffset !== i.offset) &&
          ((t = t.createRange()),
          t.setStart(o.node, o.offset),
          e.removeAllRanges(),
          s > r
            ? (e.addRange(t), e.extend(i.node, i.offset))
            : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var by = Gt && "documentMode" in document && 11 >= document.documentMode,
  xr = null,
  kl = null,
  Ao = null,
  jl = !1;
function ld(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  jl ||
    xr == null ||
    xr !== si(r) ||
    ((r = xr),
    "selectionStart" in r && Oc(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Ao && Wo(Ao, r)) ||
      ((Ao = r),
      (r = fi(kl, "onSelect")),
      0 < r.length &&
        ((t = new Tc("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = xr))));
}
function Ps(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var wr = {
    animationend: Ps("Animation", "AnimationEnd"),
    animationiteration: Ps("Animation", "AnimationIteration"),
    animationstart: Ps("Animation", "AnimationStart"),
    transitionend: Ps("Transition", "TransitionEnd"),
  },
  Aa = {},
  Fp = {};
Gt &&
  ((Fp = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete wr.animationend.animation,
    delete wr.animationiteration.animation,
    delete wr.animationstart.animation),
  "TransitionEvent" in window || delete wr.transitionend.transition);
function $i(e) {
  if (Aa[e]) return Aa[e];
  if (!wr[e]) return e;
  var t = wr[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Fp) return (Aa[e] = t[n]);
  return e;
}
var zp = $i("animationend"),
  $p = $i("animationiteration"),
  Up = $i("animationstart"),
  Wp = $i("transitionend"),
  Bp = new Map(),
  cd =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Fn(e, t) {
  (Bp.set(e, t), ar(t, [e]));
}
for (var Ta = 0; Ta < cd.length; Ta++) {
  var Ra = cd[Ta],
    Sy = Ra.toLowerCase(),
    Cy = Ra[0].toUpperCase() + Ra.slice(1);
  Fn(Sy, "on" + Cy);
}
Fn(zp, "onAnimationEnd");
Fn($p, "onAnimationIteration");
Fn(Up, "onAnimationStart");
Fn("dblclick", "onDoubleClick");
Fn("focusin", "onFocus");
Fn("focusout", "onBlur");
Fn(Wp, "onTransitionEnd");
Vr("onMouseEnter", ["mouseout", "mouseover"]);
Vr("onMouseLeave", ["mouseout", "mouseover"]);
Vr("onPointerEnter", ["pointerout", "pointerover"]);
Vr("onPointerLeave", ["pointerout", "pointerover"]);
ar(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
ar(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
ar("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
ar(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
ar(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
ar(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var No =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  Ny = new Set("cancel close invalid load scroll toggle".split(" ").concat(No));
function ud(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), Sv(r, t, void 0, e), (e.currentTarget = null));
}
function Hp(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      o = r.event;
    r = r.listeners;
    e: {
      var s = void 0;
      if (t)
        for (var i = r.length - 1; 0 <= i; i--) {
          var l = r[i],
            c = l.instance,
            u = l.currentTarget;
          if (((l = l.listener), c !== s && o.isPropagationStopped())) break e;
          (ud(o, l, u), (s = c));
        }
      else
        for (i = 0; i < r.length; i++) {
          if (
            ((l = r[i]),
            (c = l.instance),
            (u = l.currentTarget),
            (l = l.listener),
            c !== s && o.isPropagationStopped())
          )
            break e;
          (ud(o, l, u), (s = c));
        }
    }
  }
  if (ai) throw ((e = bl), (ai = !1), (bl = null), e);
}
function le(e, t) {
  var n = t[Rl];
  n === void 0 && (n = t[Rl] = new Set());
  var r = e + "__bubble";
  n.has(r) || (Vp(t, e, 2, !1), n.add(r));
}
function Ma(e, t, n) {
  var r = 0;
  (t && (r |= 4), Vp(n, e, r, t));
}
var As = "_reactListening" + Math.random().toString(36).slice(2);
function Bo(e) {
  if (!e[As]) {
    ((e[As] = !0),
      Zf.forEach(function (n) {
        n !== "selectionchange" && (Ny.has(n) || Ma(n, !1, e), Ma(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[As] || ((t[As] = !0), Ma("selectionchange", !1, t));
  }
}
function Vp(e, t, n, r) {
  switch (Pp(t)) {
    case 1:
      var o = Fv;
      break;
    case 4:
      o = zv;
      break;
    default:
      o = Pc;
  }
  ((n = o.bind(null, t, n, e)),
    (o = void 0),
    !wl ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (o = !0),
    r
      ? o !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: o })
        : e.addEventListener(t, n, !0)
      : o !== void 0
        ? e.addEventListener(t, n, { passive: o })
        : e.addEventListener(t, n, !1));
}
function Oa(e, t, n, r, o) {
  var s = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var l = r.stateNode.containerInfo;
        if (l === o || (l.nodeType === 8 && l.parentNode === o)) break;
        if (i === 4)
          for (i = r.return; i !== null; ) {
            var c = i.tag;
            if (
              (c === 3 || c === 4) &&
              ((c = i.stateNode.containerInfo),
              c === o || (c.nodeType === 8 && c.parentNode === o))
            )
              return;
            i = i.return;
          }
        for (; l !== null; ) {
          if (((i = Hn(l)), i === null)) return;
          if (((c = i.tag), c === 5 || c === 6)) {
            r = s = i;
            continue e;
          }
          l = l.parentNode;
        }
      }
      r = r.return;
    }
  hp(function () {
    var u = s,
      p = Nc(n),
      f = [];
    e: {
      var d = Bp.get(e);
      if (d !== void 0) {
        var w = Tc,
          b = e;
        switch (e) {
          case "keypress":
            if (Gs(n) === 0) break e;
          case "keydown":
          case "keyup":
            w = ey;
            break;
          case "focusin":
            ((b = "focus"), (w = ja));
            break;
          case "focusout":
            ((b = "blur"), (w = ja));
            break;
          case "beforeblur":
          case "afterblur":
            w = ja;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            w = Zu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            w = Wv;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            w = ry;
            break;
          case zp:
          case $p:
          case Up:
            w = Vv;
            break;
          case Wp:
            w = sy;
            break;
          case "scroll":
            w = $v;
            break;
          case "wheel":
            w = ay;
            break;
          case "copy":
          case "cut":
          case "paste":
            w = Qv;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            w = ed;
        }
        var x = (t & 4) !== 0,
          g = !x && e === "scroll",
          h = x ? (d !== null ? d + "Capture" : null) : d;
        x = [];
        for (var m = u, v; m !== null; ) {
          v = m;
          var S = v.stateNode;
          if (
            (v.tag === 5 &&
              S !== null &&
              ((v = S),
              h !== null && ((S = _o(m, h)), S != null && x.push(Ho(m, S, v)))),
            g)
          )
            break;
          m = m.return;
        }
        0 < x.length &&
          ((d = new w(d, b, null, n, p)), f.push({ event: d, listeners: x }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((d = e === "mouseover" || e === "pointerover"),
          (w = e === "mouseout" || e === "pointerout"),
          d &&
            n !== yl &&
            (b = n.relatedTarget || n.fromElement) &&
            (Hn(b) || b[Kt]))
        )
          break e;
        if (
          (w || d) &&
          ((d =
            p.window === p
              ? p
              : (d = p.ownerDocument)
                ? d.defaultView || d.parentWindow
                : window),
          w
            ? ((b = n.relatedTarget || n.toElement),
              (w = u),
              (b = b ? Hn(b) : null),
              b !== null &&
                ((g = lr(b)), b !== g || (b.tag !== 5 && b.tag !== 6)) &&
                (b = null))
            : ((w = null), (b = u)),
          w !== b)
        ) {
          if (
            ((x = Zu),
            (S = "onMouseLeave"),
            (h = "onMouseEnter"),
            (m = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((x = ed),
              (S = "onPointerLeave"),
              (h = "onPointerEnter"),
              (m = "pointer")),
            (g = w == null ? d : br(w)),
            (v = b == null ? d : br(b)),
            (d = new x(S, m + "leave", w, n, p)),
            (d.target = g),
            (d.relatedTarget = v),
            (S = null),
            Hn(p) === u &&
              ((x = new x(h, m + "enter", b, n, p)),
              (x.target = v),
              (x.relatedTarget = g),
              (S = x)),
            (g = S),
            w && b)
          )
            t: {
              for (x = w, h = b, m = 0, v = x; v; v = mr(v)) m++;
              for (v = 0, S = h; S; S = mr(S)) v++;
              for (; 0 < m - v; ) ((x = mr(x)), m--);
              for (; 0 < v - m; ) ((h = mr(h)), v--);
              for (; m--; ) {
                if (x === h || (h !== null && x === h.alternate)) break t;
                ((x = mr(x)), (h = mr(h)));
              }
              x = null;
            }
          else x = null;
          (w !== null && dd(f, d, w, x, !1),
            b !== null && g !== null && dd(f, g, b, x, !0));
        }
      }
      e: {
        if (
          ((d = u ? br(u) : window),
          (w = d.nodeName && d.nodeName.toLowerCase()),
          w === "select" || (w === "input" && d.type === "file"))
        )
          var C = hy;
        else if (rd(d))
          if (Ip) C = yy;
          else {
            C = gy;
            var N = my;
          }
        else
          (w = d.nodeName) &&
            w.toLowerCase() === "input" &&
            (d.type === "checkbox" || d.type === "radio") &&
            (C = vy);
        if (C && (C = C(e, u))) {
          Op(f, C, n, p);
          break e;
        }
        (N && N(e, d, u),
          e === "focusout" &&
            (N = d._wrapperState) &&
            N.controlled &&
            d.type === "number" &&
            pl(d, "number", d.value));
      }
      switch (((N = u ? br(u) : window), e)) {
        case "focusin":
          (rd(N) || N.contentEditable === "true") &&
            ((xr = N), (kl = u), (Ao = null));
          break;
        case "focusout":
          Ao = kl = xr = null;
          break;
        case "mousedown":
          jl = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((jl = !1), ld(f, n, p));
          break;
        case "selectionchange":
          if (by) break;
        case "keydown":
        case "keyup":
          ld(f, n, p);
      }
      var k;
      if (Mc)
        e: {
          switch (e) {
            case "compositionstart":
              var E = "onCompositionStart";
              break e;
            case "compositionend":
              E = "onCompositionEnd";
              break e;
            case "compositionupdate":
              E = "onCompositionUpdate";
              break e;
          }
          E = void 0;
        }
      else
        yr
          ? Rp(e, n) && (E = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (E = "onCompositionStart");
      (E &&
        (Tp &&
          n.locale !== "ko" &&
          (yr || E !== "onCompositionStart"
            ? E === "onCompositionEnd" && yr && (k = Ap())
            : ((bn = p),
              (Ac = "value" in bn ? bn.value : bn.textContent),
              (yr = !0))),
        (N = fi(u, E)),
        0 < N.length &&
          ((E = new Ju(E, e, null, n, p)),
          f.push({ event: E, listeners: N }),
          k ? (E.data = k) : ((k = Mp(n)), k !== null && (E.data = k)))),
        (k = cy ? uy(e, n) : dy(e, n)) &&
          ((u = fi(u, "onBeforeInput")),
          0 < u.length &&
            ((p = new Ju("onBeforeInput", "beforeinput", null, n, p)),
            f.push({ event: p, listeners: u }),
            (p.data = k))));
    }
    Hp(f, t);
  });
}
function Ho(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function fi(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var o = e,
      s = o.stateNode;
    (o.tag === 5 &&
      s !== null &&
      ((o = s),
      (s = _o(e, n)),
      s != null && r.unshift(Ho(e, s, o)),
      (s = _o(e, t)),
      s != null && r.push(Ho(e, s, o))),
      (e = e.return));
  }
  return r;
}
function mr(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function dd(e, t, n, r, o) {
  for (var s = t._reactName, i = []; n !== null && n !== r; ) {
    var l = n,
      c = l.alternate,
      u = l.stateNode;
    if (c !== null && c === r) break;
    (l.tag === 5 &&
      u !== null &&
      ((l = u),
      o
        ? ((c = _o(n, s)), c != null && i.unshift(Ho(n, c, l)))
        : o || ((c = _o(n, s)), c != null && i.push(Ho(n, c, l)))),
      (n = n.return));
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var ky = /\r\n?/g,
  jy = /\u0000|\uFFFD/g;
function fd(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      ky,
      `
`,
    )
    .replace(jy, "");
}
function Ts(e, t, n) {
  if (((t = fd(t)), fd(e) !== t && n)) throw Error(A(425));
}
function pi() {}
var El = null,
  Pl = null;
function Al(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Tl = typeof setTimeout == "function" ? setTimeout : void 0,
  Ey = typeof clearTimeout == "function" ? clearTimeout : void 0,
  pd = typeof Promise == "function" ? Promise : void 0,
  Py =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof pd < "u"
        ? function (e) {
            return pd.resolve(null).then(e).catch(Ay);
          }
        : Tl;
function Ay(e) {
  setTimeout(function () {
    throw e;
  });
}
function Ia(e, t) {
  var n = t,
    r = 0;
  do {
    var o = n.nextSibling;
    if ((e.removeChild(n), o && o.nodeType === 8))
      if (((n = o.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(o), $o(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = o;
  } while (n);
  $o(t);
}
function En(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function hd(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var no = Math.random().toString(36).slice(2),
  Dt = "__reactFiber$" + no,
  Vo = "__reactProps$" + no,
  Kt = "__reactContainer$" + no,
  Rl = "__reactEvents$" + no,
  Ty = "__reactListeners$" + no,
  Ry = "__reactHandles$" + no;
function Hn(e) {
  var t = e[Dt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[Kt] || n[Dt])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = hd(e); e !== null; ) {
          if ((n = e[Dt])) return n;
          e = hd(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function us(e) {
  return (
    (e = e[Dt] || e[Kt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function br(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(A(33));
}
function Ui(e) {
  return e[Vo] || null;
}
var Ml = [],
  Sr = -1;
function zn(e) {
  return { current: e };
}
function ce(e) {
  0 > Sr || ((e.current = Ml[Sr]), (Ml[Sr] = null), Sr--);
}
function se(e, t) {
  (Sr++, (Ml[Sr] = e.current), (e.current = t));
}
var On = {},
  Ie = zn(On),
  He = zn(!1),
  er = On;
function qr(e, t) {
  var n = e.type.contextTypes;
  if (!n) return On;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var o = {},
    s;
  for (s in n) o[s] = t[s];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = o)),
    o
  );
}
function Ve(e) {
  return ((e = e.childContextTypes), e != null);
}
function hi() {
  (ce(He), ce(Ie));
}
function md(e, t, n) {
  if (Ie.current !== On) throw Error(A(168));
  (se(Ie, t), se(He, n));
}
function qp(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var o in r) if (!(o in t)) throw Error(A(108, mv(e) || "Unknown", o));
  return he({}, n, r);
}
function mi(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || On),
    (er = Ie.current),
    se(Ie, e),
    se(He, He.current),
    !0
  );
}
function gd(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(A(169));
  (n
    ? ((e = qp(e, t, er)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      ce(He),
      ce(Ie),
      se(Ie, e))
    : ce(He),
    se(He, n));
}
var Ht = null,
  Wi = !1,
  Da = !1;
function Qp(e) {
  Ht === null ? (Ht = [e]) : Ht.push(e);
}
function My(e) {
  ((Wi = !0), Qp(e));
}
function $n() {
  if (!Da && Ht !== null) {
    Da = !0;
    var e = 0,
      t = ne;
    try {
      var n = Ht;
      for (ne = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((Ht = null), (Wi = !1));
    } catch (o) {
      throw (Ht !== null && (Ht = Ht.slice(e + 1)), yp(kc, $n), o);
    } finally {
      ((ne = t), (Da = !1));
    }
  }
  return null;
}
var Cr = [],
  Nr = 0,
  gi = null,
  vi = 0,
  it = [],
  at = 0,
  tr = null,
  Vt = 1,
  qt = "";
function Wn(e, t) {
  ((Cr[Nr++] = vi), (Cr[Nr++] = gi), (gi = e), (vi = t));
}
function Gp(e, t, n) {
  ((it[at++] = Vt), (it[at++] = qt), (it[at++] = tr), (tr = e));
  var r = Vt;
  e = qt;
  var o = 32 - xt(r) - 1;
  ((r &= ~(1 << o)), (n += 1));
  var s = 32 - xt(t) + o;
  if (30 < s) {
    var i = o - (o % 5);
    ((s = (r & ((1 << i) - 1)).toString(32)),
      (r >>= i),
      (o -= i),
      (Vt = (1 << (32 - xt(t) + o)) | (n << o) | r),
      (qt = s + e));
  } else ((Vt = (1 << s) | (n << o) | r), (qt = e));
}
function Ic(e) {
  e.return !== null && (Wn(e, 1), Gp(e, 1, 0));
}
function Dc(e) {
  for (; e === gi; )
    ((gi = Cr[--Nr]), (Cr[Nr] = null), (vi = Cr[--Nr]), (Cr[Nr] = null));
  for (; e === tr; )
    ((tr = it[--at]),
      (it[at] = null),
      (qt = it[--at]),
      (it[at] = null),
      (Vt = it[--at]),
      (it[at] = null));
}
var Je = null,
  Ze = null,
  ue = !1,
  yt = null;
function Kp(e, t) {
  var n = lt(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function vd(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Je = e), (Ze = En(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Je = e), (Ze = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = tr !== null ? { id: Vt, overflow: qt } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = lt(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Je = e),
            (Ze = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Ol(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Il(e) {
  if (ue) {
    var t = Ze;
    if (t) {
      var n = t;
      if (!vd(e, t)) {
        if (Ol(e)) throw Error(A(418));
        t = En(n.nextSibling);
        var r = Je;
        t && vd(e, t)
          ? Kp(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (ue = !1), (Je = e));
      }
    } else {
      if (Ol(e)) throw Error(A(418));
      ((e.flags = (e.flags & -4097) | 2), (ue = !1), (Je = e));
    }
  }
}
function yd(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  Je = e;
}
function Rs(e) {
  if (e !== Je) return !1;
  if (!ue) return (yd(e), (ue = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Al(e.type, e.memoizedProps))),
    t && (t = Ze))
  ) {
    if (Ol(e)) throw (Xp(), Error(A(418)));
    for (; t; ) (Kp(e, t), (t = En(t.nextSibling)));
  }
  if ((yd(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(A(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ze = En(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ze = null;
    }
  } else Ze = Je ? En(e.stateNode.nextSibling) : null;
  return !0;
}
function Xp() {
  for (var e = Ze; e; ) e = En(e.nextSibling);
}
function Qr() {
  ((Ze = Je = null), (ue = !1));
}
function Lc(e) {
  yt === null ? (yt = [e]) : yt.push(e);
}
var Oy = en.ReactCurrentBatchConfig;
function mo(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(A(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(A(147, e));
      var o = r,
        s = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === s
        ? t.ref
        : ((t = function (i) {
            var l = o.refs;
            i === null ? delete l[s] : (l[s] = i);
          }),
          (t._stringRef = s),
          t);
    }
    if (typeof e != "string") throw Error(A(284));
    if (!n._owner) throw Error(A(290, e));
  }
  return e;
}
function Ms(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      A(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function xd(e) {
  var t = e._init;
  return t(e._payload);
}
function Yp(e) {
  function t(h, m) {
    if (e) {
      var v = h.deletions;
      v === null ? ((h.deletions = [m]), (h.flags |= 16)) : v.push(m);
    }
  }
  function n(h, m) {
    if (!e) return null;
    for (; m !== null; ) (t(h, m), (m = m.sibling));
    return null;
  }
  function r(h, m) {
    for (h = new Map(); m !== null; )
      (m.key !== null ? h.set(m.key, m) : h.set(m.index, m), (m = m.sibling));
    return h;
  }
  function o(h, m) {
    return ((h = Rn(h, m)), (h.index = 0), (h.sibling = null), h);
  }
  function s(h, m, v) {
    return (
      (h.index = v),
      e
        ? ((v = h.alternate),
          v !== null
            ? ((v = v.index), v < m ? ((h.flags |= 2), m) : v)
            : ((h.flags |= 2), m))
        : ((h.flags |= 1048576), m)
    );
  }
  function i(h) {
    return (e && h.alternate === null && (h.flags |= 2), h);
  }
  function l(h, m, v, S) {
    return m === null || m.tag !== 6
      ? ((m = Wa(v, h.mode, S)), (m.return = h), m)
      : ((m = o(m, v)), (m.return = h), m);
  }
  function c(h, m, v, S) {
    var C = v.type;
    return C === vr
      ? p(h, m, v.props.children, S, v.key)
      : m !== null &&
          (m.elementType === C ||
            (typeof C == "object" &&
              C !== null &&
              C.$$typeof === fn &&
              xd(C) === m.type))
        ? ((S = o(m, v.props)), (S.ref = mo(h, m, v)), (S.return = h), S)
        : ((S = ti(v.type, v.key, v.props, null, h.mode, S)),
          (S.ref = mo(h, m, v)),
          (S.return = h),
          S);
  }
  function u(h, m, v, S) {
    return m === null ||
      m.tag !== 4 ||
      m.stateNode.containerInfo !== v.containerInfo ||
      m.stateNode.implementation !== v.implementation
      ? ((m = Ba(v, h.mode, S)), (m.return = h), m)
      : ((m = o(m, v.children || [])), (m.return = h), m);
  }
  function p(h, m, v, S, C) {
    return m === null || m.tag !== 7
      ? ((m = Zn(v, h.mode, S, C)), (m.return = h), m)
      : ((m = o(m, v)), (m.return = h), m);
  }
  function f(h, m, v) {
    if ((typeof m == "string" && m !== "") || typeof m == "number")
      return ((m = Wa("" + m, h.mode, v)), (m.return = h), m);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case bs:
          return (
            (v = ti(m.type, m.key, m.props, null, h.mode, v)),
            (v.ref = mo(h, null, m)),
            (v.return = h),
            v
          );
        case gr:
          return ((m = Ba(m, h.mode, v)), (m.return = h), m);
        case fn:
          var S = m._init;
          return f(h, S(m._payload), v);
      }
      if (So(m) || co(m))
        return ((m = Zn(m, h.mode, v, null)), (m.return = h), m);
      Ms(h, m);
    }
    return null;
  }
  function d(h, m, v, S) {
    var C = m !== null ? m.key : null;
    if ((typeof v == "string" && v !== "") || typeof v == "number")
      return C !== null ? null : l(h, m, "" + v, S);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case bs:
          return v.key === C ? c(h, m, v, S) : null;
        case gr:
          return v.key === C ? u(h, m, v, S) : null;
        case fn:
          return ((C = v._init), d(h, m, C(v._payload), S));
      }
      if (So(v) || co(v)) return C !== null ? null : p(h, m, v, S, null);
      Ms(h, v);
    }
    return null;
  }
  function w(h, m, v, S, C) {
    if ((typeof S == "string" && S !== "") || typeof S == "number")
      return ((h = h.get(v) || null), l(m, h, "" + S, C));
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case bs:
          return (
            (h = h.get(S.key === null ? v : S.key) || null),
            c(m, h, S, C)
          );
        case gr:
          return (
            (h = h.get(S.key === null ? v : S.key) || null),
            u(m, h, S, C)
          );
        case fn:
          var N = S._init;
          return w(h, m, v, N(S._payload), C);
      }
      if (So(S) || co(S)) return ((h = h.get(v) || null), p(m, h, S, C, null));
      Ms(m, S);
    }
    return null;
  }
  function b(h, m, v, S) {
    for (
      var C = null, N = null, k = m, E = (m = 0), D = null;
      k !== null && E < v.length;
      E++
    ) {
      k.index > E ? ((D = k), (k = null)) : (D = k.sibling);
      var T = d(h, k, v[E], S);
      if (T === null) {
        k === null && (k = D);
        break;
      }
      (e && k && T.alternate === null && t(h, k),
        (m = s(T, m, E)),
        N === null ? (C = T) : (N.sibling = T),
        (N = T),
        (k = D));
    }
    if (E === v.length) return (n(h, k), ue && Wn(h, E), C);
    if (k === null) {
      for (; E < v.length; E++)
        ((k = f(h, v[E], S)),
          k !== null &&
            ((m = s(k, m, E)),
            N === null ? (C = k) : (N.sibling = k),
            (N = k)));
      return (ue && Wn(h, E), C);
    }
    for (k = r(h, k); E < v.length; E++)
      ((D = w(k, h, E, v[E], S)),
        D !== null &&
          (e && D.alternate !== null && k.delete(D.key === null ? E : D.key),
          (m = s(D, m, E)),
          N === null ? (C = D) : (N.sibling = D),
          (N = D)));
    return (
      e &&
        k.forEach(function (_) {
          return t(h, _);
        }),
      ue && Wn(h, E),
      C
    );
  }
  function x(h, m, v, S) {
    var C = co(v);
    if (typeof C != "function") throw Error(A(150));
    if (((v = C.call(v)), v == null)) throw Error(A(151));
    for (
      var N = (C = null), k = m, E = (m = 0), D = null, T = v.next();
      k !== null && !T.done;
      E++, T = v.next()
    ) {
      k.index > E ? ((D = k), (k = null)) : (D = k.sibling);
      var _ = d(h, k, T.value, S);
      if (_ === null) {
        k === null && (k = D);
        break;
      }
      (e && k && _.alternate === null && t(h, k),
        (m = s(_, m, E)),
        N === null ? (C = _) : (N.sibling = _),
        (N = _),
        (k = D));
    }
    if (T.done) return (n(h, k), ue && Wn(h, E), C);
    if (k === null) {
      for (; !T.done; E++, T = v.next())
        ((T = f(h, T.value, S)),
          T !== null &&
            ((m = s(T, m, E)),
            N === null ? (C = T) : (N.sibling = T),
            (N = T)));
      return (ue && Wn(h, E), C);
    }
    for (k = r(h, k); !T.done; E++, T = v.next())
      ((T = w(k, h, E, T.value, S)),
        T !== null &&
          (e && T.alternate !== null && k.delete(T.key === null ? E : T.key),
          (m = s(T, m, E)),
          N === null ? (C = T) : (N.sibling = T),
          (N = T)));
    return (
      e &&
        k.forEach(function (F) {
          return t(h, F);
        }),
      ue && Wn(h, E),
      C
    );
  }
  function g(h, m, v, S) {
    if (
      (typeof v == "object" &&
        v !== null &&
        v.type === vr &&
        v.key === null &&
        (v = v.props.children),
      typeof v == "object" && v !== null)
    ) {
      switch (v.$$typeof) {
        case bs:
          e: {
            for (var C = v.key, N = m; N !== null; ) {
              if (N.key === C) {
                if (((C = v.type), C === vr)) {
                  if (N.tag === 7) {
                    (n(h, N.sibling),
                      (m = o(N, v.props.children)),
                      (m.return = h),
                      (h = m));
                    break e;
                  }
                } else if (
                  N.elementType === C ||
                  (typeof C == "object" &&
                    C !== null &&
                    C.$$typeof === fn &&
                    xd(C) === N.type)
                ) {
                  (n(h, N.sibling),
                    (m = o(N, v.props)),
                    (m.ref = mo(h, N, v)),
                    (m.return = h),
                    (h = m));
                  break e;
                }
                n(h, N);
                break;
              } else t(h, N);
              N = N.sibling;
            }
            v.type === vr
              ? ((m = Zn(v.props.children, h.mode, S, v.key)),
                (m.return = h),
                (h = m))
              : ((S = ti(v.type, v.key, v.props, null, h.mode, S)),
                (S.ref = mo(h, m, v)),
                (S.return = h),
                (h = S));
          }
          return i(h);
        case gr:
          e: {
            for (N = v.key; m !== null; ) {
              if (m.key === N)
                if (
                  m.tag === 4 &&
                  m.stateNode.containerInfo === v.containerInfo &&
                  m.stateNode.implementation === v.implementation
                ) {
                  (n(h, m.sibling),
                    (m = o(m, v.children || [])),
                    (m.return = h),
                    (h = m));
                  break e;
                } else {
                  n(h, m);
                  break;
                }
              else t(h, m);
              m = m.sibling;
            }
            ((m = Ba(v, h.mode, S)), (m.return = h), (h = m));
          }
          return i(h);
        case fn:
          return ((N = v._init), g(h, m, N(v._payload), S));
      }
      if (So(v)) return b(h, m, v, S);
      if (co(v)) return x(h, m, v, S);
      Ms(h, v);
    }
    return (typeof v == "string" && v !== "") || typeof v == "number"
      ? ((v = "" + v),
        m !== null && m.tag === 6
          ? (n(h, m.sibling), (m = o(m, v)), (m.return = h), (h = m))
          : (n(h, m), (m = Wa(v, h.mode, S)), (m.return = h), (h = m)),
        i(h))
      : n(h, m);
  }
  return g;
}
var Gr = Yp(!0),
  Zp = Yp(!1),
  yi = zn(null),
  xi = null,
  kr = null,
  _c = null;
function Fc() {
  _c = kr = xi = null;
}
function zc(e) {
  var t = yi.current;
  (ce(yi), (e._currentValue = t));
}
function Dl(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Mr(e, t) {
  ((xi = e),
    (_c = kr = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Be = !0), (e.firstContext = null)));
}
function ut(e) {
  var t = e._currentValue;
  if (_c !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), kr === null)) {
      if (xi === null) throw Error(A(308));
      ((kr = e), (xi.dependencies = { lanes: 0, firstContext: e }));
    } else kr = kr.next = e;
  return t;
}
var Vn = null;
function $c(e) {
  Vn === null ? (Vn = [e]) : Vn.push(e);
}
function Jp(e, t, n, r) {
  var o = t.interleaved;
  return (
    o === null ? ((n.next = n), $c(t)) : ((n.next = o.next), (o.next = n)),
    (t.interleaved = n),
    Xt(e, r)
  );
}
function Xt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var pn = !1;
function Uc(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function eh(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function Qt(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Pn(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), J & 2)) {
    var o = r.pending;
    return (
      o === null ? (t.next = t) : ((t.next = o.next), (o.next = t)),
      (r.pending = t),
      Xt(e, n)
    );
  }
  return (
    (o = r.interleaved),
    o === null ? ((t.next = t), $c(r)) : ((t.next = o.next), (o.next = t)),
    (r.interleaved = t),
    Xt(e, n)
  );
}
function Ks(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), jc(e, n));
  }
}
function wd(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var o = null,
      s = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var i = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (s === null ? (o = s = i) : (s = s.next = i), (n = n.next));
      } while (n !== null);
      s === null ? (o = s = t) : (s = s.next = t);
    } else o = s = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: o,
      lastBaseUpdate: s,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function wi(e, t, n, r) {
  var o = e.updateQueue;
  pn = !1;
  var s = o.firstBaseUpdate,
    i = o.lastBaseUpdate,
    l = o.shared.pending;
  if (l !== null) {
    o.shared.pending = null;
    var c = l,
      u = c.next;
    ((c.next = null), i === null ? (s = u) : (i.next = u), (i = c));
    var p = e.alternate;
    p !== null &&
      ((p = p.updateQueue),
      (l = p.lastBaseUpdate),
      l !== i &&
        (l === null ? (p.firstBaseUpdate = u) : (l.next = u),
        (p.lastBaseUpdate = c)));
  }
  if (s !== null) {
    var f = o.baseState;
    ((i = 0), (p = u = c = null), (l = s));
    do {
      var d = l.lane,
        w = l.eventTime;
      if ((r & d) === d) {
        p !== null &&
          (p = p.next =
            {
              eventTime: w,
              lane: 0,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null,
            });
        e: {
          var b = e,
            x = l;
          switch (((d = t), (w = n), x.tag)) {
            case 1:
              if (((b = x.payload), typeof b == "function")) {
                f = b.call(w, f, d);
                break e;
              }
              f = b;
              break e;
            case 3:
              b.flags = (b.flags & -65537) | 128;
            case 0:
              if (
                ((b = x.payload),
                (d = typeof b == "function" ? b.call(w, f, d) : b),
                d == null)
              )
                break e;
              f = he({}, f, d);
              break e;
            case 2:
              pn = !0;
          }
        }
        l.callback !== null &&
          l.lane !== 0 &&
          ((e.flags |= 64),
          (d = o.effects),
          d === null ? (o.effects = [l]) : d.push(l));
      } else
        ((w = {
          eventTime: w,
          lane: d,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null,
        }),
          p === null ? ((u = p = w), (c = f)) : (p = p.next = w),
          (i |= d));
      if (((l = l.next), l === null)) {
        if (((l = o.shared.pending), l === null)) break;
        ((d = l),
          (l = d.next),
          (d.next = null),
          (o.lastBaseUpdate = d),
          (o.shared.pending = null));
      }
    } while (!0);
    if (
      (p === null && (c = f),
      (o.baseState = c),
      (o.firstBaseUpdate = u),
      (o.lastBaseUpdate = p),
      (t = o.shared.interleaved),
      t !== null)
    ) {
      o = t;
      do ((i |= o.lane), (o = o.next));
      while (o !== t);
    } else s === null && (o.shared.lanes = 0);
    ((rr |= i), (e.lanes = i), (e.memoizedState = f));
  }
}
function bd(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        o = r.callback;
      if (o !== null) {
        if (((r.callback = null), (r = n), typeof o != "function"))
          throw Error(A(191, o));
        o.call(r);
      }
    }
}
var ds = {},
  _t = zn(ds),
  qo = zn(ds),
  Qo = zn(ds);
function qn(e) {
  if (e === ds) throw Error(A(174));
  return e;
}
function Wc(e, t) {
  switch ((se(Qo, t), se(qo, e), se(_t, ds), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : ml(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = ml(t, e)));
  }
  (ce(_t), se(_t, t));
}
function Kr() {
  (ce(_t), ce(qo), ce(Qo));
}
function th(e) {
  qn(Qo.current);
  var t = qn(_t.current),
    n = ml(t, e.type);
  t !== n && (se(qo, e), se(_t, n));
}
function Bc(e) {
  qo.current === e && (ce(_t), ce(qo));
}
var fe = zn(0);
function bi(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var La = [];
function Hc() {
  for (var e = 0; e < La.length; e++)
    La[e]._workInProgressVersionPrimary = null;
  La.length = 0;
}
var Xs = en.ReactCurrentDispatcher,
  _a = en.ReactCurrentBatchConfig,
  nr = 0,
  pe = null,
  xe = null,
  Ce = null,
  Si = !1,
  To = !1,
  Go = 0,
  Iy = 0;
function Te() {
  throw Error(A(321));
}
function Vc(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!bt(e[n], t[n])) return !1;
  return !0;
}
function qc(e, t, n, r, o, s) {
  if (
    ((nr = s),
    (pe = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (Xs.current = e === null || e.memoizedState === null ? Fy : zy),
    (e = n(r, o)),
    To)
  ) {
    s = 0;
    do {
      if (((To = !1), (Go = 0), 25 <= s)) throw Error(A(301));
      ((s += 1),
        (Ce = xe = null),
        (t.updateQueue = null),
        (Xs.current = $y),
        (e = n(r, o)));
    } while (To);
  }
  if (
    ((Xs.current = Ci),
    (t = xe !== null && xe.next !== null),
    (nr = 0),
    (Ce = xe = pe = null),
    (Si = !1),
    t)
  )
    throw Error(A(300));
  return e;
}
function Qc() {
  var e = Go !== 0;
  return ((Go = 0), e);
}
function Rt() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (Ce === null ? (pe.memoizedState = Ce = e) : (Ce = Ce.next = e), Ce);
}
function dt() {
  if (xe === null) {
    var e = pe.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = xe.next;
  var t = Ce === null ? pe.memoizedState : Ce.next;
  if (t !== null) ((Ce = t), (xe = e));
  else {
    if (e === null) throw Error(A(310));
    ((xe = e),
      (e = {
        memoizedState: xe.memoizedState,
        baseState: xe.baseState,
        baseQueue: xe.baseQueue,
        queue: xe.queue,
        next: null,
      }),
      Ce === null ? (pe.memoizedState = Ce = e) : (Ce = Ce.next = e));
  }
  return Ce;
}
function Ko(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Fa(e) {
  var t = dt(),
    n = t.queue;
  if (n === null) throw Error(A(311));
  n.lastRenderedReducer = e;
  var r = xe,
    o = r.baseQueue,
    s = n.pending;
  if (s !== null) {
    if (o !== null) {
      var i = o.next;
      ((o.next = s.next), (s.next = i));
    }
    ((r.baseQueue = o = s), (n.pending = null));
  }
  if (o !== null) {
    ((s = o.next), (r = r.baseState));
    var l = (i = null),
      c = null,
      u = s;
    do {
      var p = u.lane;
      if ((nr & p) === p)
        (c !== null &&
          (c = c.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action)));
      else {
        var f = {
          lane: p,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        (c === null ? ((l = c = f), (i = r)) : (c = c.next = f),
          (pe.lanes |= p),
          (rr |= p));
      }
      u = u.next;
    } while (u !== null && u !== s);
    (c === null ? (i = r) : (c.next = l),
      bt(r, t.memoizedState) || (Be = !0),
      (t.memoizedState = r),
      (t.baseState = i),
      (t.baseQueue = c),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    o = e;
    do ((s = o.lane), (pe.lanes |= s), (rr |= s), (o = o.next));
    while (o !== e);
  } else o === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function za(e) {
  var t = dt(),
    n = t.queue;
  if (n === null) throw Error(A(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    o = n.pending,
    s = t.memoizedState;
  if (o !== null) {
    n.pending = null;
    var i = (o = o.next);
    do ((s = e(s, i.action)), (i = i.next));
    while (i !== o);
    (bt(s, t.memoizedState) || (Be = !0),
      (t.memoizedState = s),
      t.baseQueue === null && (t.baseState = s),
      (n.lastRenderedState = s));
  }
  return [s, r];
}
function nh() {}
function rh(e, t) {
  var n = pe,
    r = dt(),
    o = t(),
    s = !bt(r.memoizedState, o);
  if (
    (s && ((r.memoizedState = o), (Be = !0)),
    (r = r.queue),
    Gc(ih.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || s || (Ce !== null && Ce.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Xo(9, sh.bind(null, n, r, o, t), void 0, null),
      Ne === null)
    )
      throw Error(A(349));
    nr & 30 || oh(n, t, o);
  }
  return o;
}
function oh(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = pe.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (pe.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function sh(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), ah(t) && lh(e));
}
function ih(e, t, n) {
  return n(function () {
    ah(t) && lh(e);
  });
}
function ah(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !bt(e, n);
  } catch {
    return !0;
  }
}
function lh(e) {
  var t = Xt(e, 1);
  t !== null && wt(t, e, 1, -1);
}
function Sd(e) {
  var t = Rt();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ko,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = _y.bind(null, pe, e)),
    [t.memoizedState, e]
  );
}
function Xo(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = pe.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (pe.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function ch() {
  return dt().memoizedState;
}
function Ys(e, t, n, r) {
  var o = Rt();
  ((pe.flags |= e),
    (o.memoizedState = Xo(1 | t, n, void 0, r === void 0 ? null : r)));
}
function Bi(e, t, n, r) {
  var o = dt();
  r = r === void 0 ? null : r;
  var s = void 0;
  if (xe !== null) {
    var i = xe.memoizedState;
    if (((s = i.destroy), r !== null && Vc(r, i.deps))) {
      o.memoizedState = Xo(t, n, s, r);
      return;
    }
  }
  ((pe.flags |= e), (o.memoizedState = Xo(1 | t, n, s, r)));
}
function Cd(e, t) {
  return Ys(8390656, 8, e, t);
}
function Gc(e, t) {
  return Bi(2048, 8, e, t);
}
function uh(e, t) {
  return Bi(4, 2, e, t);
}
function dh(e, t) {
  return Bi(4, 4, e, t);
}
function fh(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function ph(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    Bi(4, 4, fh.bind(null, t, e), n)
  );
}
function Kc() {}
function hh(e, t) {
  var n = dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Vc(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function mh(e, t) {
  var n = dt();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Vc(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function gh(e, t, n) {
  return nr & 21
    ? (bt(n, t) || ((n = bp()), (pe.lanes |= n), (rr |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Be = !0)), (e.memoizedState = n));
}
function Dy(e, t) {
  var n = ne;
  ((ne = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = _a.transition;
  _a.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((ne = n), (_a.transition = r));
  }
}
function vh() {
  return dt().memoizedState;
}
function Ly(e, t, n) {
  var r = Tn(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    yh(e))
  )
    xh(t, n);
  else if (((n = Jp(e, t, n, r)), n !== null)) {
    var o = ze();
    (wt(n, e, r, o), wh(n, t, r));
  }
}
function _y(e, t, n) {
  var r = Tn(e),
    o = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (yh(e)) xh(t, o);
  else {
    var s = e.alternate;
    if (
      e.lanes === 0 &&
      (s === null || s.lanes === 0) &&
      ((s = t.lastRenderedReducer), s !== null)
    )
      try {
        var i = t.lastRenderedState,
          l = s(i, n);
        if (((o.hasEagerState = !0), (o.eagerState = l), bt(l, i))) {
          var c = t.interleaved;
          (c === null
            ? ((o.next = o), $c(t))
            : ((o.next = c.next), (c.next = o)),
            (t.interleaved = o));
          return;
        }
      } catch {
      } finally {
      }
    ((n = Jp(e, t, o, r)),
      n !== null && ((o = ze()), wt(n, e, r, o), wh(n, t, r)));
  }
}
function yh(e) {
  var t = e.alternate;
  return e === pe || (t !== null && t === pe);
}
function xh(e, t) {
  To = Si = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function wh(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), jc(e, n));
  }
}
var Ci = {
    readContext: ut,
    useCallback: Te,
    useContext: Te,
    useEffect: Te,
    useImperativeHandle: Te,
    useInsertionEffect: Te,
    useLayoutEffect: Te,
    useMemo: Te,
    useReducer: Te,
    useRef: Te,
    useState: Te,
    useDebugValue: Te,
    useDeferredValue: Te,
    useTransition: Te,
    useMutableSource: Te,
    useSyncExternalStore: Te,
    useId: Te,
    unstable_isNewReconciler: !1,
  },
  Fy = {
    readContext: ut,
    useCallback: function (e, t) {
      return ((Rt().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: ut,
    useEffect: Cd,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        Ys(4194308, 4, fh.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return Ys(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Ys(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Rt();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var r = Rt();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = Ly.bind(null, pe, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Rt();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: Sd,
    useDebugValue: Kc,
    useDeferredValue: function (e) {
      return (Rt().memoizedState = e);
    },
    useTransition: function () {
      var e = Sd(!1),
        t = e[0];
      return ((e = Dy.bind(null, e[1])), (Rt().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = pe,
        o = Rt();
      if (ue) {
        if (n === void 0) throw Error(A(407));
        n = n();
      } else {
        if (((n = t()), Ne === null)) throw Error(A(349));
        nr & 30 || oh(r, t, n);
      }
      o.memoizedState = n;
      var s = { value: n, getSnapshot: t };
      return (
        (o.queue = s),
        Cd(ih.bind(null, r, s, e), [e]),
        (r.flags |= 2048),
        Xo(9, sh.bind(null, r, s, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Rt(),
        t = Ne.identifierPrefix;
      if (ue) {
        var n = qt,
          r = Vt;
        ((n = (r & ~(1 << (32 - xt(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Go++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = Iy++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  zy = {
    readContext: ut,
    useCallback: hh,
    useContext: ut,
    useEffect: Gc,
    useImperativeHandle: ph,
    useInsertionEffect: uh,
    useLayoutEffect: dh,
    useMemo: mh,
    useReducer: Fa,
    useRef: ch,
    useState: function () {
      return Fa(Ko);
    },
    useDebugValue: Kc,
    useDeferredValue: function (e) {
      var t = dt();
      return gh(t, xe.memoizedState, e);
    },
    useTransition: function () {
      var e = Fa(Ko)[0],
        t = dt().memoizedState;
      return [e, t];
    },
    useMutableSource: nh,
    useSyncExternalStore: rh,
    useId: vh,
    unstable_isNewReconciler: !1,
  },
  $y = {
    readContext: ut,
    useCallback: hh,
    useContext: ut,
    useEffect: Gc,
    useImperativeHandle: ph,
    useInsertionEffect: uh,
    useLayoutEffect: dh,
    useMemo: mh,
    useReducer: za,
    useRef: ch,
    useState: function () {
      return za(Ko);
    },
    useDebugValue: Kc,
    useDeferredValue: function (e) {
      var t = dt();
      return xe === null ? (t.memoizedState = e) : gh(t, xe.memoizedState, e);
    },
    useTransition: function () {
      var e = za(Ko)[0],
        t = dt().memoizedState;
      return [e, t];
    },
    useMutableSource: nh,
    useSyncExternalStore: rh,
    useId: vh,
    unstable_isNewReconciler: !1,
  };
function ht(e, t) {
  if (e && e.defaultProps) {
    ((t = he({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Ll(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : he({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var Hi = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? lr(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = ze(),
      o = Tn(e),
      s = Qt(r, o);
    ((s.payload = t),
      n != null && (s.callback = n),
      (t = Pn(e, s, o)),
      t !== null && (wt(t, e, o, r), Ks(t, e, o)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = ze(),
      o = Tn(e),
      s = Qt(r, o);
    ((s.tag = 1),
      (s.payload = t),
      n != null && (s.callback = n),
      (t = Pn(e, s, o)),
      t !== null && (wt(t, e, o, r), Ks(t, e, o)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = ze(),
      r = Tn(e),
      o = Qt(n, r);
    ((o.tag = 2),
      t != null && (o.callback = t),
      (t = Pn(e, o, r)),
      t !== null && (wt(t, e, r, n), Ks(t, e, r)));
  },
};
function Nd(e, t, n, r, o, s, i) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, s, i)
      : t.prototype && t.prototype.isPureReactComponent
        ? !Wo(n, r) || !Wo(o, s)
        : !0
  );
}
function bh(e, t, n) {
  var r = !1,
    o = On,
    s = t.contextType;
  return (
    typeof s == "object" && s !== null
      ? (s = ut(s))
      : ((o = Ve(t) ? er : Ie.current),
        (r = t.contextTypes),
        (s = (r = r != null) ? qr(e, o) : On)),
    (t = new t(n, s)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Hi),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = o),
      (e.__reactInternalMemoizedMaskedChildContext = s)),
    t
  );
}
function kd(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Hi.enqueueReplaceState(t, t.state, null));
}
function _l(e, t, n, r) {
  var o = e.stateNode;
  ((o.props = n), (o.state = e.memoizedState), (o.refs = {}), Uc(e));
  var s = t.contextType;
  (typeof s == "object" && s !== null
    ? (o.context = ut(s))
    : ((s = Ve(t) ? er : Ie.current), (o.context = qr(e, s))),
    (o.state = e.memoizedState),
    (s = t.getDerivedStateFromProps),
    typeof s == "function" && (Ll(e, t, s, n), (o.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function" ||
      (typeof o.UNSAFE_componentWillMount != "function" &&
        typeof o.componentWillMount != "function") ||
      ((t = o.state),
      typeof o.componentWillMount == "function" && o.componentWillMount(),
      typeof o.UNSAFE_componentWillMount == "function" &&
        o.UNSAFE_componentWillMount(),
      t !== o.state && Hi.enqueueReplaceState(o, o.state, null),
      wi(e, n, o, r),
      (o.state = e.memoizedState)),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308));
}
function Xr(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += hv(r)), (r = r.return));
    while (r);
    var o = n;
  } catch (s) {
    o =
      `
Error generating stack: ` +
      s.message +
      `
` +
      s.stack;
  }
  return { value: e, source: t, stack: o, digest: null };
}
function $a(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Fl(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Uy = typeof WeakMap == "function" ? WeakMap : Map;
function Sh(e, t, n) {
  ((n = Qt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (ki || ((ki = !0), (Gl = r)), Fl(e, t));
    }),
    n
  );
}
function Ch(e, t, n) {
  ((n = Qt(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var o = t.value;
    ((n.payload = function () {
      return r(o);
    }),
      (n.callback = function () {
        Fl(e, t);
      }));
  }
  var s = e.stateNode;
  return (
    s !== null &&
      typeof s.componentDidCatch == "function" &&
      (n.callback = function () {
        (Fl(e, t),
          typeof r != "function" &&
            (An === null ? (An = new Set([this])) : An.add(this)));
        var i = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: i !== null ? i : "",
        });
      }),
    n
  );
}
function jd(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Uy();
    var o = new Set();
    r.set(t, o);
  } else ((o = r.get(t)), o === void 0 && ((o = new Set()), r.set(t, o)));
  o.has(n) || (o.add(n), (e = tx.bind(null, e, t, n)), t.then(e, e));
}
function Ed(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Pd(e, t, n, r, o) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = o), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = Qt(-1, 1)), (t.tag = 2), Pn(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Wy = en.ReactCurrentOwner,
  Be = !1;
function _e(e, t, n, r) {
  t.child = e === null ? Zp(t, null, n, r) : Gr(t, e.child, n, r);
}
function Ad(e, t, n, r, o) {
  n = n.render;
  var s = t.ref;
  return (
    Mr(t, o),
    (r = qc(e, t, n, r, s, o)),
    (n = Qc()),
    e !== null && !Be
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        Yt(e, t, o))
      : (ue && n && Ic(t), (t.flags |= 1), _e(e, t, r, o), t.child)
  );
}
function Td(e, t, n, r, o) {
  if (e === null) {
    var s = n.type;
    return typeof s == "function" &&
      !ru(s) &&
      s.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = s), Nh(e, t, s, r, o))
      : ((e = ti(n.type, null, r, t, t.mode, o)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((s = e.child), !(e.lanes & o))) {
    var i = s.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Wo), n(i, r) && e.ref === t.ref)
    )
      return Yt(e, t, o);
  }
  return (
    (t.flags |= 1),
    (e = Rn(s, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Nh(e, t, n, r, o) {
  if (e !== null) {
    var s = e.memoizedProps;
    if (Wo(s, r) && e.ref === t.ref)
      if (((Be = !1), (t.pendingProps = r = s), (e.lanes & o) !== 0))
        e.flags & 131072 && (Be = !0);
      else return ((t.lanes = e.lanes), Yt(e, t, o));
  }
  return zl(e, t, n, r, o);
}
function kh(e, t, n) {
  var r = t.pendingProps,
    o = r.children,
    s = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        se(Er, Xe),
        (Xe |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = s !== null ? s.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          se(Er, Xe),
          (Xe |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = s !== null ? s.baseLanes : n),
        se(Er, Xe),
        (Xe |= r));
    }
  else
    (s !== null ? ((r = s.baseLanes | n), (t.memoizedState = null)) : (r = n),
      se(Er, Xe),
      (Xe |= r));
  return (_e(e, t, o, n), t.child);
}
function jh(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function zl(e, t, n, r, o) {
  var s = Ve(n) ? er : Ie.current;
  return (
    (s = qr(t, s)),
    Mr(t, o),
    (n = qc(e, t, n, r, s, o)),
    (r = Qc()),
    e !== null && !Be
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~o),
        Yt(e, t, o))
      : (ue && r && Ic(t), (t.flags |= 1), _e(e, t, n, o), t.child)
  );
}
function Rd(e, t, n, r, o) {
  if (Ve(n)) {
    var s = !0;
    mi(t);
  } else s = !1;
  if ((Mr(t, o), t.stateNode === null))
    (Zs(e, t), bh(t, n, r), _l(t, n, r, o), (r = !0));
  else if (e === null) {
    var i = t.stateNode,
      l = t.memoizedProps;
    i.props = l;
    var c = i.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = ut(u))
      : ((u = Ve(n) ? er : Ie.current), (u = qr(t, u)));
    var p = n.getDerivedStateFromProps,
      f =
        typeof p == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function";
    (f ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((l !== r || c !== u) && kd(t, i, r, u)),
      (pn = !1));
    var d = t.memoizedState;
    ((i.state = d),
      wi(t, r, i, o),
      (c = t.memoizedState),
      l !== r || d !== c || He.current || pn
        ? (typeof p == "function" && (Ll(t, n, p, r), (c = t.memoizedState)),
          (l = pn || Nd(t, n, l, r, d, c, u))
            ? (f ||
                (typeof i.UNSAFE_componentWillMount != "function" &&
                  typeof i.componentWillMount != "function") ||
                (typeof i.componentWillMount == "function" &&
                  i.componentWillMount(),
                typeof i.UNSAFE_componentWillMount == "function" &&
                  i.UNSAFE_componentWillMount()),
              typeof i.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = c)),
          (i.props = r),
          (i.state = c),
          (i.context = u),
          (r = l))
        : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1)));
  } else {
    ((i = t.stateNode),
      eh(e, t),
      (l = t.memoizedProps),
      (u = t.type === t.elementType ? l : ht(t.type, l)),
      (i.props = u),
      (f = t.pendingProps),
      (d = i.context),
      (c = n.contextType),
      typeof c == "object" && c !== null
        ? (c = ut(c))
        : ((c = Ve(n) ? er : Ie.current), (c = qr(t, c))));
    var w = n.getDerivedStateFromProps;
    ((p =
      typeof w == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function") ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((l !== f || d !== c) && kd(t, i, r, c)),
      (pn = !1),
      (d = t.memoizedState),
      (i.state = d),
      wi(t, r, i, o));
    var b = t.memoizedState;
    l !== f || d !== b || He.current || pn
      ? (typeof w == "function" && (Ll(t, n, w, r), (b = t.memoizedState)),
        (u = pn || Nd(t, n, u, r, d, b, c) || !1)
          ? (p ||
              (typeof i.UNSAFE_componentWillUpdate != "function" &&
                typeof i.componentWillUpdate != "function") ||
              (typeof i.componentWillUpdate == "function" &&
                i.componentWillUpdate(r, b, c),
              typeof i.UNSAFE_componentWillUpdate == "function" &&
                i.UNSAFE_componentWillUpdate(r, b, c)),
            typeof i.componentDidUpdate == "function" && (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof i.componentDidUpdate != "function" ||
              (l === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (l === e.memoizedProps && d === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = b)),
        (i.props = r),
        (i.state = b),
        (i.context = c),
        (r = u))
      : (typeof i.componentDidUpdate != "function" ||
          (l === e.memoizedProps && d === e.memoizedState) ||
          (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" ||
          (l === e.memoizedProps && d === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return $l(e, t, n, r, s, o);
}
function $l(e, t, n, r, o, s) {
  jh(e, t);
  var i = (t.flags & 128) !== 0;
  if (!r && !i) return (o && gd(t, n, !1), Yt(e, t, s));
  ((r = t.stateNode), (Wy.current = t));
  var l =
    i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && i
      ? ((t.child = Gr(t, e.child, null, s)), (t.child = Gr(t, null, l, s)))
      : _e(e, t, l, s),
    (t.memoizedState = r.state),
    o && gd(t, n, !0),
    t.child
  );
}
function Eh(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? md(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && md(e, t.context, !1),
    Wc(e, t.containerInfo));
}
function Md(e, t, n, r, o) {
  return (Qr(), Lc(o), (t.flags |= 256), _e(e, t, n, r), t.child);
}
var Ul = { dehydrated: null, treeContext: null, retryLane: 0 };
function Wl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Ph(e, t, n) {
  var r = t.pendingProps,
    o = fe.current,
    s = !1,
    i = (t.flags & 128) !== 0,
    l;
  if (
    ((l = i) ||
      (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l
      ? ((s = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (o |= 1),
    se(fe, o & 1),
    e === null)
  )
    return (
      Il(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((i = r.children),
          (e = r.fallback),
          s
            ? ((r = t.mode),
              (s = t.child),
              (i = { mode: "hidden", children: i }),
              !(r & 1) && s !== null
                ? ((s.childLanes = 0), (s.pendingProps = i))
                : (s = Qi(i, r, 0, null)),
              (e = Zn(e, r, n, null)),
              (s.return = t),
              (e.return = t),
              (s.sibling = e),
              (t.child = s),
              (t.child.memoizedState = Wl(n)),
              (t.memoizedState = Ul),
              e)
            : Xc(t, i))
    );
  if (((o = e.memoizedState), o !== null && ((l = o.dehydrated), l !== null)))
    return By(e, t, i, r, l, o, n);
  if (s) {
    ((s = r.fallback), (i = t.mode), (o = e.child), (l = o.sibling));
    var c = { mode: "hidden", children: r.children };
    return (
      !(i & 1) && t.child !== o
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = c),
          (t.deletions = null))
        : ((r = Rn(o, c)), (r.subtreeFlags = o.subtreeFlags & 14680064)),
      l !== null ? (s = Rn(l, s)) : ((s = Zn(s, i, n, null)), (s.flags |= 2)),
      (s.return = t),
      (r.return = t),
      (r.sibling = s),
      (t.child = r),
      (r = s),
      (s = t.child),
      (i = e.child.memoizedState),
      (i =
        i === null
          ? Wl(n)
          : {
              baseLanes: i.baseLanes | n,
              cachePool: null,
              transitions: i.transitions,
            }),
      (s.memoizedState = i),
      (s.childLanes = e.childLanes & ~n),
      (t.memoizedState = Ul),
      r
    );
  }
  return (
    (s = e.child),
    (e = s.sibling),
    (r = Rn(s, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function Xc(e, t) {
  return (
    (t = Qi({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Os(e, t, n, r) {
  return (
    r !== null && Lc(r),
    Gr(t, e.child, null, n),
    (e = Xc(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function By(e, t, n, r, o, s, i) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = $a(Error(A(422)))), Os(e, t, i, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((s = r.fallback),
          (o = t.mode),
          (r = Qi({ mode: "visible", children: r.children }, o, 0, null)),
          (s = Zn(s, o, i, null)),
          (s.flags |= 2),
          (r.return = t),
          (s.return = t),
          (r.sibling = s),
          (t.child = r),
          t.mode & 1 && Gr(t, e.child, null, i),
          (t.child.memoizedState = Wl(i)),
          (t.memoizedState = Ul),
          s);
  if (!(t.mode & 1)) return Os(e, t, i, null);
  if (o.data === "$!") {
    if (((r = o.nextSibling && o.nextSibling.dataset), r)) var l = r.dgst;
    return (
      (r = l),
      (s = Error(A(419))),
      (r = $a(s, r, void 0)),
      Os(e, t, i, r)
    );
  }
  if (((l = (i & e.childLanes) !== 0), Be || l)) {
    if (((r = Ne), r !== null)) {
      switch (i & -i) {
        case 4:
          o = 2;
          break;
        case 16:
          o = 8;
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
          o = 32;
          break;
        case 536870912:
          o = 268435456;
          break;
        default:
          o = 0;
      }
      ((o = o & (r.suspendedLanes | i) ? 0 : o),
        o !== 0 &&
          o !== s.retryLane &&
          ((s.retryLane = o), Xt(e, o), wt(r, e, o, -1)));
    }
    return (nu(), (r = $a(Error(A(421)))), Os(e, t, i, r));
  }
  return o.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = nx.bind(null, e)),
      (o._reactRetry = t),
      null)
    : ((e = s.treeContext),
      (Ze = En(o.nextSibling)),
      (Je = t),
      (ue = !0),
      (yt = null),
      e !== null &&
        ((it[at++] = Vt),
        (it[at++] = qt),
        (it[at++] = tr),
        (Vt = e.id),
        (qt = e.overflow),
        (tr = t)),
      (t = Xc(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Od(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), Dl(e.return, t, n));
}
function Ua(e, t, n, r, o) {
  var s = e.memoizedState;
  s === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o,
      })
    : ((s.isBackwards = t),
      (s.rendering = null),
      (s.renderingStartTime = 0),
      (s.last = r),
      (s.tail = n),
      (s.tailMode = o));
}
function Ah(e, t, n) {
  var r = t.pendingProps,
    o = r.revealOrder,
    s = r.tail;
  if ((_e(e, t, r.children, n), (r = fe.current), r & 2))
    ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Od(e, n, t);
        else if (e.tag === 19) Od(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((se(fe, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (o) {
      case "forwards":
        for (n = t.child, o = null; n !== null; )
          ((e = n.alternate),
            e !== null && bi(e) === null && (o = n),
            (n = n.sibling));
        ((n = o),
          n === null
            ? ((o = t.child), (t.child = null))
            : ((o = n.sibling), (n.sibling = null)),
          Ua(t, !1, o, n, s));
        break;
      case "backwards":
        for (n = null, o = t.child, t.child = null; o !== null; ) {
          if (((e = o.alternate), e !== null && bi(e) === null)) {
            t.child = o;
            break;
          }
          ((e = o.sibling), (o.sibling = n), (n = o), (o = e));
        }
        Ua(t, !0, n, null, s);
        break;
      case "together":
        Ua(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function Zs(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function Yt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (rr |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(A(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Rn(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = Rn(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function Hy(e, t, n) {
  switch (t.tag) {
    case 3:
      (Eh(t), Qr());
      break;
    case 5:
      th(t);
      break;
    case 1:
      Ve(t.type) && mi(t);
      break;
    case 4:
      Wc(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        o = t.memoizedProps.value;
      (se(yi, r._currentValue), (r._currentValue = o));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (se(fe, fe.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? Ph(e, t, n)
            : (se(fe, fe.current & 1),
              (e = Yt(e, t, n)),
              e !== null ? e.sibling : null);
      se(fe, fe.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return Ah(e, t, n);
        t.flags |= 128;
      }
      if (
        ((o = t.memoizedState),
        o !== null &&
          ((o.rendering = null), (o.tail = null), (o.lastEffect = null)),
        se(fe, fe.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), kh(e, t, n));
  }
  return Yt(e, t, n);
}
var Th, Bl, Rh, Mh;
Th = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
Bl = function () {};
Rh = function (e, t, n, r) {
  var o = e.memoizedProps;
  if (o !== r) {
    ((e = t.stateNode), qn(_t.current));
    var s = null;
    switch (n) {
      case "input":
        ((o = dl(e, o)), (r = dl(e, r)), (s = []));
        break;
      case "select":
        ((o = he({}, o, { value: void 0 })),
          (r = he({}, r, { value: void 0 })),
          (s = []));
        break;
      case "textarea":
        ((o = hl(e, o)), (r = hl(e, r)), (s = []));
        break;
      default:
        typeof o.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = pi);
    }
    gl(n, r);
    var i;
    n = null;
    for (u in o)
      if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
        if (u === "style") {
          var l = o[u];
          for (i in l) l.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (Do.hasOwnProperty(u)
              ? s || (s = [])
              : (s = s || []).push(u, null));
    for (u in r) {
      var c = r[u];
      if (
        ((l = o != null ? o[u] : void 0),
        r.hasOwnProperty(u) && c !== l && (c != null || l != null))
      )
        if (u === "style")
          if (l) {
            for (i in l)
              !l.hasOwnProperty(i) ||
                (c && c.hasOwnProperty(i)) ||
                (n || (n = {}), (n[i] = ""));
            for (i in c)
              c.hasOwnProperty(i) &&
                l[i] !== c[i] &&
                (n || (n = {}), (n[i] = c[i]));
          } else (n || (s || (s = []), s.push(u, n)), (n = c));
        else
          u === "dangerouslySetInnerHTML"
            ? ((c = c ? c.__html : void 0),
              (l = l ? l.__html : void 0),
              c != null && l !== c && (s = s || []).push(u, c))
            : u === "children"
              ? (typeof c != "string" && typeof c != "number") ||
                (s = s || []).push(u, "" + c)
              : u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                (Do.hasOwnProperty(u)
                  ? (c != null && u === "onScroll" && le("scroll", e),
                    s || l === c || (s = []))
                  : (s = s || []).push(u, c));
    }
    n && (s = s || []).push("style", n);
    var u = s;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Mh = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function go(e, t) {
  if (!ue)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function Re(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var o = e.child; o !== null; )
      ((n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags & 14680064),
        (r |= o.flags & 14680064),
        (o.return = e),
        (o = o.sibling));
  else
    for (o = e.child; o !== null; )
      ((n |= o.lanes | o.childLanes),
        (r |= o.subtreeFlags),
        (r |= o.flags),
        (o.return = e),
        (o = o.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function Vy(e, t, n) {
  var r = t.pendingProps;
  switch ((Dc(t), t.tag)) {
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
      return (Re(t), null);
    case 1:
      return (Ve(t.type) && hi(), Re(t), null);
    case 3:
      return (
        (r = t.stateNode),
        Kr(),
        ce(He),
        ce(Ie),
        Hc(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Rs(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), yt !== null && (Yl(yt), (yt = null)))),
        Bl(e, t),
        Re(t),
        null
      );
    case 5:
      Bc(t);
      var o = qn(Qo.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Rh(e, t, n, r, o),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(A(166));
          return (Re(t), null);
        }
        if (((e = qn(_t.current)), Rs(t))) {
          ((r = t.stateNode), (n = t.type));
          var s = t.memoizedProps;
          switch (((r[Dt] = t), (r[Vo] = s), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (le("cancel", r), le("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              le("load", r);
              break;
            case "video":
            case "audio":
              for (o = 0; o < No.length; o++) le(No[o], r);
              break;
            case "source":
              le("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (le("error", r), le("load", r));
              break;
            case "details":
              le("toggle", r);
              break;
            case "input":
              (Wu(r, s), le("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!s.multiple }),
                le("invalid", r));
              break;
            case "textarea":
              (Hu(r, s), le("invalid", r));
          }
          (gl(n, s), (o = null));
          for (var i in s)
            if (s.hasOwnProperty(i)) {
              var l = s[i];
              i === "children"
                ? typeof l == "string"
                  ? r.textContent !== l &&
                    (s.suppressHydrationWarning !== !0 &&
                      Ts(r.textContent, l, e),
                    (o = ["children", l]))
                  : typeof l == "number" &&
                    r.textContent !== "" + l &&
                    (s.suppressHydrationWarning !== !0 &&
                      Ts(r.textContent, l, e),
                    (o = ["children", "" + l]))
                : Do.hasOwnProperty(i) &&
                  l != null &&
                  i === "onScroll" &&
                  le("scroll", r);
            }
          switch (n) {
            case "input":
              (Ss(r), Bu(r, s, !0));
              break;
            case "textarea":
              (Ss(r), Vu(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof s.onClick == "function" && (r.onclick = pi);
          }
          ((r = o), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((i = o.nodeType === 9 ? o : o.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = ip(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = i.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = i.createElement(n, { is: r.is }))
                  : ((e = i.createElement(n)),
                    n === "select" &&
                      ((i = e),
                      r.multiple
                        ? (i.multiple = !0)
                        : r.size && (i.size = r.size)))
              : (e = i.createElementNS(e, n)),
            (e[Dt] = t),
            (e[Vo] = r),
            Th(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((i = vl(n, r)), n)) {
              case "dialog":
                (le("cancel", e), le("close", e), (o = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (le("load", e), (o = r));
                break;
              case "video":
              case "audio":
                for (o = 0; o < No.length; o++) le(No[o], e);
                o = r;
                break;
              case "source":
                (le("error", e), (o = r));
                break;
              case "img":
              case "image":
              case "link":
                (le("error", e), le("load", e), (o = r));
                break;
              case "details":
                (le("toggle", e), (o = r));
                break;
              case "input":
                (Wu(e, r), (o = dl(e, r)), le("invalid", e));
                break;
              case "option":
                o = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (o = he({}, r, { value: void 0 })),
                  le("invalid", e));
                break;
              case "textarea":
                (Hu(e, r), (o = hl(e, r)), le("invalid", e));
                break;
              default:
                o = r;
            }
            (gl(n, o), (l = o));
            for (s in l)
              if (l.hasOwnProperty(s)) {
                var c = l[s];
                s === "style"
                  ? cp(e, c)
                  : s === "dangerouslySetInnerHTML"
                    ? ((c = c ? c.__html : void 0), c != null && ap(e, c))
                    : s === "children"
                      ? typeof c == "string"
                        ? (n !== "textarea" || c !== "") && Lo(e, c)
                        : typeof c == "number" && Lo(e, "" + c)
                      : s !== "suppressContentEditableWarning" &&
                        s !== "suppressHydrationWarning" &&
                        s !== "autoFocus" &&
                        (Do.hasOwnProperty(s)
                          ? c != null && s === "onScroll" && le("scroll", e)
                          : c != null && wc(e, s, c, i));
              }
            switch (n) {
              case "input":
                (Ss(e), Bu(e, r, !1));
                break;
              case "textarea":
                (Ss(e), Vu(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Mn(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (s = r.value),
                  s != null
                    ? Pr(e, !!r.multiple, s, !1)
                    : r.defaultValue != null &&
                      Pr(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof o.onClick == "function" && (e.onclick = pi);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (Re(t), null);
    case 6:
      if (e && t.stateNode != null) Mh(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(A(166));
        if (((n = qn(Qo.current)), qn(_t.current), Rs(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[Dt] = t),
            (s = r.nodeValue !== n) && ((e = Je), e !== null))
          )
            switch (e.tag) {
              case 3:
                Ts(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Ts(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          s && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Dt] = t),
            (t.stateNode = r));
      }
      return (Re(t), null);
    case 13:
      if (
        (ce(fe),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (ue && Ze !== null && t.mode & 1 && !(t.flags & 128))
          (Xp(), Qr(), (t.flags |= 98560), (s = !1));
        else if (((s = Rs(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!s) throw Error(A(318));
            if (
              ((s = t.memoizedState),
              (s = s !== null ? s.dehydrated : null),
              !s)
            )
              throw Error(A(317));
            s[Dt] = t;
          } else
            (Qr(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (Re(t), (s = !1));
        } else (yt !== null && (Yl(yt), (yt = null)), (s = !0));
        if (!s) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || fe.current & 1 ? be === 0 && (be = 3) : nu())),
          t.updateQueue !== null && (t.flags |= 4),
          Re(t),
          null);
    case 4:
      return (
        Kr(),
        Bl(e, t),
        e === null && Bo(t.stateNode.containerInfo),
        Re(t),
        null
      );
    case 10:
      return (zc(t.type._context), Re(t), null);
    case 17:
      return (Ve(t.type) && hi(), Re(t), null);
    case 19:
      if ((ce(fe), (s = t.memoizedState), s === null)) return (Re(t), null);
      if (((r = (t.flags & 128) !== 0), (i = s.rendering), i === null))
        if (r) go(s, !1);
        else {
          if (be !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((i = bi(e)), i !== null)) {
                for (
                  t.flags |= 128,
                    go(s, !1),
                    r = i.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((s = n),
                    (e = r),
                    (s.flags &= 14680066),
                    (i = s.alternate),
                    i === null
                      ? ((s.childLanes = 0),
                        (s.lanes = e),
                        (s.child = null),
                        (s.subtreeFlags = 0),
                        (s.memoizedProps = null),
                        (s.memoizedState = null),
                        (s.updateQueue = null),
                        (s.dependencies = null),
                        (s.stateNode = null))
                      : ((s.childLanes = i.childLanes),
                        (s.lanes = i.lanes),
                        (s.child = i.child),
                        (s.subtreeFlags = 0),
                        (s.deletions = null),
                        (s.memoizedProps = i.memoizedProps),
                        (s.memoizedState = i.memoizedState),
                        (s.updateQueue = i.updateQueue),
                        (s.type = i.type),
                        (e = i.dependencies),
                        (s.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (se(fe, (fe.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          s.tail !== null &&
            ve() > Yr &&
            ((t.flags |= 128), (r = !0), go(s, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = bi(i)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              go(s, !0),
              s.tail === null && s.tailMode === "hidden" && !i.alternate && !ue)
            )
              return (Re(t), null);
          } else
            2 * ve() - s.renderingStartTime > Yr &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), go(s, !1), (t.lanes = 4194304));
        s.isBackwards
          ? ((i.sibling = t.child), (t.child = i))
          : ((n = s.last),
            n !== null ? (n.sibling = i) : (t.child = i),
            (s.last = i));
      }
      return s.tail !== null
        ? ((t = s.tail),
          (s.rendering = t),
          (s.tail = t.sibling),
          (s.renderingStartTime = ve()),
          (t.sibling = null),
          (n = fe.current),
          se(fe, r ? (n & 1) | 2 : n & 1),
          t)
        : (Re(t), null);
    case 22:
    case 23:
      return (
        tu(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Xe & 1073741824 && (Re(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Re(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(A(156, t.tag));
}
function qy(e, t) {
  switch ((Dc(t), t.tag)) {
    case 1:
      return (
        Ve(t.type) && hi(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Kr(),
        ce(He),
        ce(Ie),
        Hc(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (Bc(t), null);
    case 13:
      if (
        (ce(fe), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(A(340));
        Qr();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (ce(fe), null);
    case 4:
      return (Kr(), null);
    case 10:
      return (zc(t.type._context), null);
    case 22:
    case 23:
      return (tu(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Is = !1,
  Oe = !1,
  Qy = typeof WeakSet == "function" ? WeakSet : Set,
  I = null;
function jr(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        ge(e, t, r);
      }
    else n.current = null;
}
function Hl(e, t, n) {
  try {
    n();
  } catch (r) {
    ge(e, t, r);
  }
}
var Id = !1;
function Gy(e, t) {
  if (((El = ui), (e = _p()), Oc(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var o = r.anchorOffset,
            s = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, s.nodeType);
          } catch {
            n = null;
            break e;
          }
          var i = 0,
            l = -1,
            c = -1,
            u = 0,
            p = 0,
            f = e,
            d = null;
          t: for (;;) {
            for (
              var w;
              f !== n || (o !== 0 && f.nodeType !== 3) || (l = i + o),
                f !== s || (r !== 0 && f.nodeType !== 3) || (c = i + r),
                f.nodeType === 3 && (i += f.nodeValue.length),
                (w = f.firstChild) !== null;
            )
              ((d = f), (f = w));
            for (;;) {
              if (f === e) break t;
              if (
                (d === n && ++u === o && (l = i),
                d === s && ++p === r && (c = i),
                (w = f.nextSibling) !== null)
              )
                break;
              ((f = d), (d = f.parentNode));
            }
            f = w;
          }
          n = l === -1 || c === -1 ? null : { start: l, end: c };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (Pl = { focusedElem: e, selectionRange: n }, ui = !1, I = t; I !== null; )
    if (((t = I), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (I = e));
    else
      for (; I !== null; ) {
        t = I;
        try {
          var b = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (b !== null) {
                  var x = b.memoizedProps,
                    g = b.memoizedState,
                    h = t.stateNode,
                    m = h.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? x : ht(t.type, x),
                      g,
                    );
                  h.__reactInternalSnapshotBeforeUpdate = m;
                }
                break;
              case 3:
                var v = t.stateNode.containerInfo;
                v.nodeType === 1
                  ? (v.textContent = "")
                  : v.nodeType === 9 &&
                    v.documentElement &&
                    v.removeChild(v.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(A(163));
            }
        } catch (S) {
          ge(t, t.return, S);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (I = e));
          break;
        }
        I = t.return;
      }
  return ((b = Id), (Id = !1), b);
}
function Ro(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var o = (r = r.next);
    do {
      if ((o.tag & e) === e) {
        var s = o.destroy;
        ((o.destroy = void 0), s !== void 0 && Hl(t, n, s));
      }
      o = o.next;
    } while (o !== r);
  }
}
function Vi(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Vl(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function Oh(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), Oh(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Dt], delete t[Vo], delete t[Rl], delete t[Ty], delete t[Ry])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Ih(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Dd(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || Ih(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ql(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = pi)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ql(e, t, n), e = e.sibling; e !== null; )
      (ql(e, t, n), (e = e.sibling));
}
function Ql(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ql(e, t, n), e = e.sibling; e !== null; )
      (Ql(e, t, n), (e = e.sibling));
}
var je = null,
  vt = !1;
function ln(e, t, n) {
  for (n = n.child; n !== null; ) (Dh(e, t, n), (n = n.sibling));
}
function Dh(e, t, n) {
  if (Lt && typeof Lt.onCommitFiberUnmount == "function")
    try {
      Lt.onCommitFiberUnmount(_i, n);
    } catch {}
  switch (n.tag) {
    case 5:
      Oe || jr(n, t);
    case 6:
      var r = je,
        o = vt;
      ((je = null),
        ln(e, t, n),
        (je = r),
        (vt = o),
        je !== null &&
          (vt
            ? ((e = je),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : je.removeChild(n.stateNode)));
      break;
    case 18:
      je !== null &&
        (vt
          ? ((e = je),
            (n = n.stateNode),
            e.nodeType === 8
              ? Ia(e.parentNode, n)
              : e.nodeType === 1 && Ia(e, n),
            $o(e))
          : Ia(je, n.stateNode));
      break;
    case 4:
      ((r = je),
        (o = vt),
        (je = n.stateNode.containerInfo),
        (vt = !0),
        ln(e, t, n),
        (je = r),
        (vt = o));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !Oe &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        o = r = r.next;
        do {
          var s = o,
            i = s.destroy;
          ((s = s.tag),
            i !== void 0 && (s & 2 || s & 4) && Hl(n, t, i),
            (o = o.next));
        } while (o !== r);
      }
      ln(e, t, n);
      break;
    case 1:
      if (
        !Oe &&
        (jr(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (l) {
          ge(n, t, l);
        }
      ln(e, t, n);
      break;
    case 21:
      ln(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((Oe = (r = Oe) || n.memoizedState !== null), ln(e, t, n), (Oe = r))
        : ln(e, t, n);
      break;
    default:
      ln(e, t, n);
  }
}
function Ld(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new Qy()),
      t.forEach(function (r) {
        var o = rx.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(o, o));
      }));
  }
}
function pt(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var o = n[r];
      try {
        var s = e,
          i = t,
          l = i;
        e: for (; l !== null; ) {
          switch (l.tag) {
            case 5:
              ((je = l.stateNode), (vt = !1));
              break e;
            case 3:
              ((je = l.stateNode.containerInfo), (vt = !0));
              break e;
            case 4:
              ((je = l.stateNode.containerInfo), (vt = !0));
              break e;
          }
          l = l.return;
        }
        if (je === null) throw Error(A(160));
        (Dh(s, i, o), (je = null), (vt = !1));
        var c = o.alternate;
        (c !== null && (c.return = null), (o.return = null));
      } catch (u) {
        ge(o, t, u);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) (Lh(t, e), (t = t.sibling));
}
function Lh(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((pt(t, e), At(e), r & 4)) {
        try {
          (Ro(3, e, e.return), Vi(3, e));
        } catch (x) {
          ge(e, e.return, x);
        }
        try {
          Ro(5, e, e.return);
        } catch (x) {
          ge(e, e.return, x);
        }
      }
      break;
    case 1:
      (pt(t, e), At(e), r & 512 && n !== null && jr(n, n.return));
      break;
    case 5:
      if (
        (pt(t, e),
        At(e),
        r & 512 && n !== null && jr(n, n.return),
        e.flags & 32)
      ) {
        var o = e.stateNode;
        try {
          Lo(o, "");
        } catch (x) {
          ge(e, e.return, x);
        }
      }
      if (r & 4 && ((o = e.stateNode), o != null)) {
        var s = e.memoizedProps,
          i = n !== null ? n.memoizedProps : s,
          l = e.type,
          c = e.updateQueue;
        if (((e.updateQueue = null), c !== null))
          try {
            (l === "input" && s.type === "radio" && s.name != null && op(o, s),
              vl(l, i));
            var u = vl(l, s);
            for (i = 0; i < c.length; i += 2) {
              var p = c[i],
                f = c[i + 1];
              p === "style"
                ? cp(o, f)
                : p === "dangerouslySetInnerHTML"
                  ? ap(o, f)
                  : p === "children"
                    ? Lo(o, f)
                    : wc(o, p, f, u);
            }
            switch (l) {
              case "input":
                fl(o, s);
                break;
              case "textarea":
                sp(o, s);
                break;
              case "select":
                var d = o._wrapperState.wasMultiple;
                o._wrapperState.wasMultiple = !!s.multiple;
                var w = s.value;
                w != null
                  ? Pr(o, !!s.multiple, w, !1)
                  : d !== !!s.multiple &&
                    (s.defaultValue != null
                      ? Pr(o, !!s.multiple, s.defaultValue, !0)
                      : Pr(o, !!s.multiple, s.multiple ? [] : "", !1));
            }
            o[Vo] = s;
          } catch (x) {
            ge(e, e.return, x);
          }
      }
      break;
    case 6:
      if ((pt(t, e), At(e), r & 4)) {
        if (e.stateNode === null) throw Error(A(162));
        ((o = e.stateNode), (s = e.memoizedProps));
        try {
          o.nodeValue = s;
        } catch (x) {
          ge(e, e.return, x);
        }
      }
      break;
    case 3:
      if (
        (pt(t, e), At(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          $o(t.containerInfo);
        } catch (x) {
          ge(e, e.return, x);
        }
      break;
    case 4:
      (pt(t, e), At(e));
      break;
    case 13:
      (pt(t, e),
        At(e),
        (o = e.child),
        o.flags & 8192 &&
          ((s = o.memoizedState !== null),
          (o.stateNode.isHidden = s),
          !s ||
            (o.alternate !== null && o.alternate.memoizedState !== null) ||
            (Jc = ve())),
        r & 4 && Ld(e));
      break;
    case 22:
      if (
        ((p = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((Oe = (u = Oe) || p), pt(t, e), (Oe = u)) : pt(t, e),
        At(e),
        r & 8192)
      ) {
        if (
          ((u = e.memoizedState !== null),
          (e.stateNode.isHidden = u) && !p && e.mode & 1)
        )
          for (I = e, p = e.child; p !== null; ) {
            for (f = I = p; I !== null; ) {
              switch (((d = I), (w = d.child), d.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ro(4, d, d.return);
                  break;
                case 1:
                  jr(d, d.return);
                  var b = d.stateNode;
                  if (typeof b.componentWillUnmount == "function") {
                    ((r = d), (n = d.return));
                    try {
                      ((t = r),
                        (b.props = t.memoizedProps),
                        (b.state = t.memoizedState),
                        b.componentWillUnmount());
                    } catch (x) {
                      ge(r, n, x);
                    }
                  }
                  break;
                case 5:
                  jr(d, d.return);
                  break;
                case 22:
                  if (d.memoizedState !== null) {
                    Fd(f);
                    continue;
                  }
              }
              w !== null ? ((w.return = d), (I = w)) : Fd(f);
            }
            p = p.sibling;
          }
        e: for (p = null, f = e; ; ) {
          if (f.tag === 5) {
            if (p === null) {
              p = f;
              try {
                ((o = f.stateNode),
                  u
                    ? ((s = o.style),
                      typeof s.setProperty == "function"
                        ? s.setProperty("display", "none", "important")
                        : (s.display = "none"))
                    : ((l = f.stateNode),
                      (c = f.memoizedProps.style),
                      (i =
                        c != null && c.hasOwnProperty("display")
                          ? c.display
                          : null),
                      (l.style.display = lp("display", i))));
              } catch (x) {
                ge(e, e.return, x);
              }
            }
          } else if (f.tag === 6) {
            if (p === null)
              try {
                f.stateNode.nodeValue = u ? "" : f.memoizedProps;
              } catch (x) {
                ge(e, e.return, x);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            ((f.child.return = f), (f = f.child));
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            (p === f && (p = null), (f = f.return));
          }
          (p === f && (p = null),
            (f.sibling.return = f.return),
            (f = f.sibling));
        }
      }
      break;
    case 19:
      (pt(t, e), At(e), r & 4 && Ld(e));
      break;
    case 21:
      break;
    default:
      (pt(t, e), At(e));
  }
}
function At(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (Ih(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(A(160));
      }
      switch (r.tag) {
        case 5:
          var o = r.stateNode;
          r.flags & 32 && (Lo(o, ""), (r.flags &= -33));
          var s = Dd(e);
          Ql(e, s, o);
          break;
        case 3:
        case 4:
          var i = r.stateNode.containerInfo,
            l = Dd(e);
          ql(e, l, i);
          break;
        default:
          throw Error(A(161));
      }
    } catch (c) {
      ge(e, e.return, c);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Ky(e, t, n) {
  ((I = e), _h(e));
}
function _h(e, t, n) {
  for (var r = (e.mode & 1) !== 0; I !== null; ) {
    var o = I,
      s = o.child;
    if (o.tag === 22 && r) {
      var i = o.memoizedState !== null || Is;
      if (!i) {
        var l = o.alternate,
          c = (l !== null && l.memoizedState !== null) || Oe;
        l = Is;
        var u = Oe;
        if (((Is = i), (Oe = c) && !u))
          for (I = o; I !== null; )
            ((i = I),
              (c = i.child),
              i.tag === 22 && i.memoizedState !== null
                ? zd(o)
                : c !== null
                  ? ((c.return = i), (I = c))
                  : zd(o));
        for (; s !== null; ) ((I = s), _h(s), (s = s.sibling));
        ((I = o), (Is = l), (Oe = u));
      }
      _d(e);
    } else
      o.subtreeFlags & 8772 && s !== null ? ((s.return = o), (I = s)) : _d(e);
  }
}
function _d(e) {
  for (; I !== null; ) {
    var t = I;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Oe || Vi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Oe)
                if (n === null) r.componentDidMount();
                else {
                  var o =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : ht(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    o,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var s = t.updateQueue;
              s !== null && bd(t, s, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                bd(t, i, n);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var c = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    c.autoFocus && n.focus();
                    break;
                  case "img":
                    c.src && (n.src = c.src);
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
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var p = u.memoizedState;
                  if (p !== null) {
                    var f = p.dehydrated;
                    f !== null && $o(f);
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
              throw Error(A(163));
          }
        Oe || (t.flags & 512 && Vl(t));
      } catch (d) {
        ge(t, t.return, d);
      }
    }
    if (t === e) {
      I = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (I = n));
      break;
    }
    I = t.return;
  }
}
function Fd(e) {
  for (; I !== null; ) {
    var t = I;
    if (t === e) {
      I = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (I = n));
      break;
    }
    I = t.return;
  }
}
function zd(e) {
  for (; I !== null; ) {
    var t = I;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Vi(4, t);
          } catch (c) {
            ge(t, n, c);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var o = t.return;
            try {
              r.componentDidMount();
            } catch (c) {
              ge(t, o, c);
            }
          }
          var s = t.return;
          try {
            Vl(t);
          } catch (c) {
            ge(t, s, c);
          }
          break;
        case 5:
          var i = t.return;
          try {
            Vl(t);
          } catch (c) {
            ge(t, i, c);
          }
      }
    } catch (c) {
      ge(t, t.return, c);
    }
    if (t === e) {
      I = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      ((l.return = t.return), (I = l));
      break;
    }
    I = t.return;
  }
}
var Xy = Math.ceil,
  Ni = en.ReactCurrentDispatcher,
  Yc = en.ReactCurrentOwner,
  ct = en.ReactCurrentBatchConfig,
  J = 0,
  Ne = null,
  ye = null,
  Ee = 0,
  Xe = 0,
  Er = zn(0),
  be = 0,
  Yo = null,
  rr = 0,
  qi = 0,
  Zc = 0,
  Mo = null,
  We = null,
  Jc = 0,
  Yr = 1 / 0,
  Bt = null,
  ki = !1,
  Gl = null,
  An = null,
  Ds = !1,
  Sn = null,
  ji = 0,
  Oo = 0,
  Kl = null,
  Js = -1,
  ei = 0;
function ze() {
  return J & 6 ? ve() : Js !== -1 ? Js : (Js = ve());
}
function Tn(e) {
  return e.mode & 1
    ? J & 2 && Ee !== 0
      ? Ee & -Ee
      : Oy.transition !== null
        ? (ei === 0 && (ei = bp()), ei)
        : ((e = ne),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Pp(e.type))),
          e)
    : 1;
}
function wt(e, t, n, r) {
  if (50 < Oo) throw ((Oo = 0), (Kl = null), Error(A(185)));
  (ls(e, n, r),
    (!(J & 2) || e !== Ne) &&
      (e === Ne && (!(J & 2) && (qi |= n), be === 4 && mn(e, Ee)),
      qe(e, r),
      n === 1 && J === 0 && !(t.mode & 1) && ((Yr = ve() + 500), Wi && $n())));
}
function qe(e, t) {
  var n = e.callbackNode;
  Ov(e, t);
  var r = ci(e, e === Ne ? Ee : 0);
  if (r === 0)
    (n !== null && Gu(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Gu(n), t === 1))
      (e.tag === 0 ? My($d.bind(null, e)) : Qp($d.bind(null, e)),
        Py(function () {
          !(J & 6) && $n();
        }),
        (n = null));
    else {
      switch (Sp(r)) {
        case 1:
          n = kc;
          break;
        case 4:
          n = xp;
          break;
        case 16:
          n = li;
          break;
        case 536870912:
          n = wp;
          break;
        default:
          n = li;
      }
      n = Vh(n, Fh.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Fh(e, t) {
  if (((Js = -1), (ei = 0), J & 6)) throw Error(A(327));
  var n = e.callbackNode;
  if (Or() && e.callbackNode !== n) return null;
  var r = ci(e, e === Ne ? Ee : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ei(e, r);
  else {
    t = r;
    var o = J;
    J |= 2;
    var s = $h();
    (Ne !== e || Ee !== t) && ((Bt = null), (Yr = ve() + 500), Yn(e, t));
    do
      try {
        Jy();
        break;
      } catch (l) {
        zh(e, l);
      }
    while (!0);
    (Fc(),
      (Ni.current = s),
      (J = o),
      ye !== null ? (t = 0) : ((Ne = null), (Ee = 0), (t = be)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((o = Sl(e)), o !== 0 && ((r = o), (t = Xl(e, o)))), t === 1)
    )
      throw ((n = Yo), Yn(e, 0), mn(e, r), qe(e, ve()), n);
    if (t === 6) mn(e, r);
    else {
      if (
        ((o = e.current.alternate),
        !(r & 30) &&
          !Yy(o) &&
          ((t = Ei(e, r)),
          t === 2 && ((s = Sl(e)), s !== 0 && ((r = s), (t = Xl(e, s)))),
          t === 1))
      )
        throw ((n = Yo), Yn(e, 0), mn(e, r), qe(e, ve()), n);
      switch (((e.finishedWork = o), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(A(345));
        case 2:
          Bn(e, We, Bt);
          break;
        case 3:
          if (
            (mn(e, r), (r & 130023424) === r && ((t = Jc + 500 - ve()), 10 < t))
          ) {
            if (ci(e, 0) !== 0) break;
            if (((o = e.suspendedLanes), (o & r) !== r)) {
              (ze(), (e.pingedLanes |= e.suspendedLanes & o));
              break;
            }
            e.timeoutHandle = Tl(Bn.bind(null, e, We, Bt), t);
            break;
          }
          Bn(e, We, Bt);
          break;
        case 4:
          if ((mn(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, o = -1; 0 < r; ) {
            var i = 31 - xt(r);
            ((s = 1 << i), (i = t[i]), i > o && (o = i), (r &= ~s));
          }
          if (
            ((r = o),
            (r = ve() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Xy(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Tl(Bn.bind(null, e, We, Bt), r);
            break;
          }
          Bn(e, We, Bt);
          break;
        case 5:
          Bn(e, We, Bt);
          break;
        default:
          throw Error(A(329));
      }
    }
  }
  return (qe(e, ve()), e.callbackNode === n ? Fh.bind(null, e) : null);
}
function Xl(e, t) {
  var n = Mo;
  return (
    e.current.memoizedState.isDehydrated && (Yn(e, t).flags |= 256),
    (e = Ei(e, t)),
    e !== 2 && ((t = We), (We = n), t !== null && Yl(t)),
    e
  );
}
function Yl(e) {
  We === null ? (We = e) : We.push.apply(We, e);
}
function Yy(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var o = n[r],
            s = o.getSnapshot;
          o = o.value;
          try {
            if (!bt(s(), o)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function mn(e, t) {
  for (
    t &= ~Zc,
      t &= ~qi,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - xt(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function $d(e) {
  if (J & 6) throw Error(A(327));
  Or();
  var t = ci(e, 0);
  if (!(t & 1)) return (qe(e, ve()), null);
  var n = Ei(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Sl(e);
    r !== 0 && ((t = r), (n = Xl(e, r)));
  }
  if (n === 1) throw ((n = Yo), Yn(e, 0), mn(e, t), qe(e, ve()), n);
  if (n === 6) throw Error(A(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Bn(e, We, Bt),
    qe(e, ve()),
    null
  );
}
function eu(e, t) {
  var n = J;
  J |= 1;
  try {
    return e(t);
  } finally {
    ((J = n), J === 0 && ((Yr = ve() + 500), Wi && $n()));
  }
}
function or(e) {
  Sn !== null && Sn.tag === 0 && !(J & 6) && Or();
  var t = J;
  J |= 1;
  var n = ct.transition,
    r = ne;
  try {
    if (((ct.transition = null), (ne = 1), e)) return e();
  } finally {
    ((ne = r), (ct.transition = n), (J = t), !(J & 6) && $n());
  }
}
function tu() {
  ((Xe = Er.current), ce(Er));
}
function Yn(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Ey(n)), ye !== null))
    for (n = ye.return; n !== null; ) {
      var r = n;
      switch ((Dc(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && hi());
          break;
        case 3:
          (Kr(), ce(He), ce(Ie), Hc());
          break;
        case 5:
          Bc(r);
          break;
        case 4:
          Kr();
          break;
        case 13:
          ce(fe);
          break;
        case 19:
          ce(fe);
          break;
        case 10:
          zc(r.type._context);
          break;
        case 22:
        case 23:
          tu();
      }
      n = n.return;
    }
  if (
    ((Ne = e),
    (ye = e = Rn(e.current, null)),
    (Ee = Xe = t),
    (be = 0),
    (Yo = null),
    (Zc = qi = rr = 0),
    (We = Mo = null),
    Vn !== null)
  ) {
    for (t = 0; t < Vn.length; t++)
      if (((n = Vn[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var o = r.next,
          s = n.pending;
        if (s !== null) {
          var i = s.next;
          ((s.next = o), (r.next = i));
        }
        n.pending = r;
      }
    Vn = null;
  }
  return e;
}
function zh(e, t) {
  do {
    var n = ye;
    try {
      if ((Fc(), (Xs.current = Ci), Si)) {
        for (var r = pe.memoizedState; r !== null; ) {
          var o = r.queue;
          (o !== null && (o.pending = null), (r = r.next));
        }
        Si = !1;
      }
      if (
        ((nr = 0),
        (Ce = xe = pe = null),
        (To = !1),
        (Go = 0),
        (Yc.current = null),
        n === null || n.return === null)
      ) {
        ((be = 1), (Yo = t), (ye = null));
        break;
      }
      e: {
        var s = e,
          i = n.return,
          l = n,
          c = t;
        if (
          ((t = Ee),
          (l.flags |= 32768),
          c !== null && typeof c == "object" && typeof c.then == "function")
        ) {
          var u = c,
            p = l,
            f = p.tag;
          if (!(p.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var d = p.alternate;
            d
              ? ((p.updateQueue = d.updateQueue),
                (p.memoizedState = d.memoizedState),
                (p.lanes = d.lanes))
              : ((p.updateQueue = null), (p.memoizedState = null));
          }
          var w = Ed(i);
          if (w !== null) {
            ((w.flags &= -257),
              Pd(w, i, l, s, t),
              w.mode & 1 && jd(s, u, t),
              (t = w),
              (c = u));
            var b = t.updateQueue;
            if (b === null) {
              var x = new Set();
              (x.add(c), (t.updateQueue = x));
            } else b.add(c);
            break e;
          } else {
            if (!(t & 1)) {
              (jd(s, u, t), nu());
              break e;
            }
            c = Error(A(426));
          }
        } else if (ue && l.mode & 1) {
          var g = Ed(i);
          if (g !== null) {
            (!(g.flags & 65536) && (g.flags |= 256),
              Pd(g, i, l, s, t),
              Lc(Xr(c, l)));
            break e;
          }
        }
        ((s = c = Xr(c, l)),
          be !== 4 && (be = 2),
          Mo === null ? (Mo = [s]) : Mo.push(s),
          (s = i));
        do {
          switch (s.tag) {
            case 3:
              ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
              var h = Sh(s, c, t);
              wd(s, h);
              break e;
            case 1:
              l = c;
              var m = s.type,
                v = s.stateNode;
              if (
                !(s.flags & 128) &&
                (typeof m.getDerivedStateFromError == "function" ||
                  (v !== null &&
                    typeof v.componentDidCatch == "function" &&
                    (An === null || !An.has(v))))
              ) {
                ((s.flags |= 65536), (t &= -t), (s.lanes |= t));
                var S = Ch(s, l, t);
                wd(s, S);
                break e;
              }
          }
          s = s.return;
        } while (s !== null);
      }
      Wh(n);
    } catch (C) {
      ((t = C), ye === n && n !== null && (ye = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function $h() {
  var e = Ni.current;
  return ((Ni.current = Ci), e === null ? Ci : e);
}
function nu() {
  ((be === 0 || be === 3 || be === 2) && (be = 4),
    Ne === null || (!(rr & 268435455) && !(qi & 268435455)) || mn(Ne, Ee));
}
function Ei(e, t) {
  var n = J;
  J |= 2;
  var r = $h();
  (Ne !== e || Ee !== t) && ((Bt = null), Yn(e, t));
  do
    try {
      Zy();
      break;
    } catch (o) {
      zh(e, o);
    }
  while (!0);
  if ((Fc(), (J = n), (Ni.current = r), ye !== null)) throw Error(A(261));
  return ((Ne = null), (Ee = 0), be);
}
function Zy() {
  for (; ye !== null; ) Uh(ye);
}
function Jy() {
  for (; ye !== null && !Nv(); ) Uh(ye);
}
function Uh(e) {
  var t = Hh(e.alternate, e, Xe);
  ((e.memoizedProps = e.pendingProps),
    t === null ? Wh(e) : (ye = t),
    (Yc.current = null));
}
function Wh(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = qy(n, t)), n !== null)) {
        ((n.flags &= 32767), (ye = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((be = 6), (ye = null));
        return;
      }
    } else if (((n = Vy(n, t, Xe)), n !== null)) {
      ye = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      ye = t;
      return;
    }
    ye = t = e;
  } while (t !== null);
  be === 0 && (be = 5);
}
function Bn(e, t, n) {
  var r = ne,
    o = ct.transition;
  try {
    ((ct.transition = null), (ne = 1), ex(e, t, n, r));
  } finally {
    ((ct.transition = o), (ne = r));
  }
  return null;
}
function ex(e, t, n, r) {
  do Or();
  while (Sn !== null);
  if (J & 6) throw Error(A(327));
  n = e.finishedWork;
  var o = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(A(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var s = n.lanes | n.childLanes;
  if (
    (Iv(e, s),
    e === Ne && ((ye = Ne = null), (Ee = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Ds ||
      ((Ds = !0),
      Vh(li, function () {
        return (Or(), null);
      })),
    (s = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || s)
  ) {
    ((s = ct.transition), (ct.transition = null));
    var i = ne;
    ne = 1;
    var l = J;
    ((J |= 4),
      (Yc.current = null),
      Gy(e, n),
      Lh(n, e),
      wy(Pl),
      (ui = !!El),
      (Pl = El = null),
      (e.current = n),
      Ky(n),
      kv(),
      (J = l),
      (ne = i),
      (ct.transition = s));
  } else e.current = n;
  if (
    (Ds && ((Ds = !1), (Sn = e), (ji = o)),
    (s = e.pendingLanes),
    s === 0 && (An = null),
    Pv(n.stateNode),
    qe(e, ve()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((o = t[n]), r(o.value, { componentStack: o.stack, digest: o.digest }));
  if (ki) throw ((ki = !1), (e = Gl), (Gl = null), e);
  return (
    ji & 1 && e.tag !== 0 && Or(),
    (s = e.pendingLanes),
    s & 1 ? (e === Kl ? Oo++ : ((Oo = 0), (Kl = e))) : (Oo = 0),
    $n(),
    null
  );
}
function Or() {
  if (Sn !== null) {
    var e = Sp(ji),
      t = ct.transition,
      n = ne;
    try {
      if (((ct.transition = null), (ne = 16 > e ? 16 : e), Sn === null))
        var r = !1;
      else {
        if (((e = Sn), (Sn = null), (ji = 0), J & 6)) throw Error(A(331));
        var o = J;
        for (J |= 4, I = e.current; I !== null; ) {
          var s = I,
            i = s.child;
          if (I.flags & 16) {
            var l = s.deletions;
            if (l !== null) {
              for (var c = 0; c < l.length; c++) {
                var u = l[c];
                for (I = u; I !== null; ) {
                  var p = I;
                  switch (p.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Ro(8, p, s);
                  }
                  var f = p.child;
                  if (f !== null) ((f.return = p), (I = f));
                  else
                    for (; I !== null; ) {
                      p = I;
                      var d = p.sibling,
                        w = p.return;
                      if ((Oh(p), p === u)) {
                        I = null;
                        break;
                      }
                      if (d !== null) {
                        ((d.return = w), (I = d));
                        break;
                      }
                      I = w;
                    }
                }
              }
              var b = s.alternate;
              if (b !== null) {
                var x = b.child;
                if (x !== null) {
                  b.child = null;
                  do {
                    var g = x.sibling;
                    ((x.sibling = null), (x = g));
                  } while (x !== null);
                }
              }
              I = s;
            }
          }
          if (s.subtreeFlags & 2064 && i !== null) ((i.return = s), (I = i));
          else
            e: for (; I !== null; ) {
              if (((s = I), s.flags & 2048))
                switch (s.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ro(9, s, s.return);
                }
              var h = s.sibling;
              if (h !== null) {
                ((h.return = s.return), (I = h));
                break e;
              }
              I = s.return;
            }
        }
        var m = e.current;
        for (I = m; I !== null; ) {
          i = I;
          var v = i.child;
          if (i.subtreeFlags & 2064 && v !== null) ((v.return = i), (I = v));
          else
            e: for (i = m; I !== null; ) {
              if (((l = I), l.flags & 2048))
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Vi(9, l);
                  }
                } catch (C) {
                  ge(l, l.return, C);
                }
              if (l === i) {
                I = null;
                break e;
              }
              var S = l.sibling;
              if (S !== null) {
                ((S.return = l.return), (I = S));
                break e;
              }
              I = l.return;
            }
        }
        if (
          ((J = o), $n(), Lt && typeof Lt.onPostCommitFiberRoot == "function")
        )
          try {
            Lt.onPostCommitFiberRoot(_i, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((ne = n), (ct.transition = t));
    }
  }
  return !1;
}
function Ud(e, t, n) {
  ((t = Xr(n, t)),
    (t = Sh(e, t, 1)),
    (e = Pn(e, t, 1)),
    (t = ze()),
    e !== null && (ls(e, 1, t), qe(e, t)));
}
function ge(e, t, n) {
  if (e.tag === 3) Ud(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Ud(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (An === null || !An.has(r)))
        ) {
          ((e = Xr(n, e)),
            (e = Ch(t, e, 1)),
            (t = Pn(t, e, 1)),
            (e = ze()),
            t !== null && (ls(t, 1, e), qe(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function tx(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = ze()),
    (e.pingedLanes |= e.suspendedLanes & n),
    Ne === e &&
      (Ee & n) === n &&
      (be === 4 || (be === 3 && (Ee & 130023424) === Ee && 500 > ve() - Jc)
        ? Yn(e, 0)
        : (Zc |= n)),
    qe(e, t));
}
function Bh(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = ks), (ks <<= 1), !(ks & 130023424) && (ks = 4194304))
      : (t = 1));
  var n = ze();
  ((e = Xt(e, t)), e !== null && (ls(e, t, n), qe(e, n)));
}
function nx(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), Bh(e, n));
}
function rx(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        o = e.memoizedState;
      o !== null && (n = o.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(A(314));
  }
  (r !== null && r.delete(t), Bh(e, n));
}
var Hh;
Hh = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || He.current) Be = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((Be = !1), Hy(e, t, n));
      Be = !!(e.flags & 131072);
    }
  else ((Be = !1), ue && t.flags & 1048576 && Gp(t, vi, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (Zs(e, t), (e = t.pendingProps));
      var o = qr(t, Ie.current);
      (Mr(t, n), (o = qc(null, t, r, e, o, n)));
      var s = Qc();
      return (
        (t.flags |= 1),
        typeof o == "object" &&
        o !== null &&
        typeof o.render == "function" &&
        o.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Ve(r) ? ((s = !0), mi(t)) : (s = !1),
            (t.memoizedState =
              o.state !== null && o.state !== void 0 ? o.state : null),
            Uc(t),
            (o.updater = Hi),
            (t.stateNode = o),
            (o._reactInternals = t),
            _l(t, r, e, n),
            (t = $l(null, t, r, !0, s, n)))
          : ((t.tag = 0), ue && s && Ic(t), _e(null, t, o, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (Zs(e, t),
          (e = t.pendingProps),
          (o = r._init),
          (r = o(r._payload)),
          (t.type = r),
          (o = t.tag = sx(r)),
          (e = ht(r, e)),
          o)
        ) {
          case 0:
            t = zl(null, t, r, e, n);
            break e;
          case 1:
            t = Rd(null, t, r, e, n);
            break e;
          case 11:
            t = Ad(null, t, r, e, n);
            break e;
          case 14:
            t = Td(null, t, r, ht(r.type, e), n);
            break e;
        }
        throw Error(A(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ht(r, o)),
        zl(e, t, r, o, n)
      );
    case 1:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ht(r, o)),
        Rd(e, t, r, o, n)
      );
    case 3:
      e: {
        if ((Eh(t), e === null)) throw Error(A(387));
        ((r = t.pendingProps),
          (s = t.memoizedState),
          (o = s.element),
          eh(e, t),
          wi(t, r, null, n));
        var i = t.memoizedState;
        if (((r = i.element), s.isDehydrated))
          if (
            ((s = {
              element: r,
              isDehydrated: !1,
              cache: i.cache,
              pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
              transitions: i.transitions,
            }),
            (t.updateQueue.baseState = s),
            (t.memoizedState = s),
            t.flags & 256)
          ) {
            ((o = Xr(Error(A(423)), t)), (t = Md(e, t, r, n, o)));
            break e;
          } else if (r !== o) {
            ((o = Xr(Error(A(424)), t)), (t = Md(e, t, r, n, o)));
            break e;
          } else
            for (
              Ze = En(t.stateNode.containerInfo.firstChild),
                Je = t,
                ue = !0,
                yt = null,
                n = Zp(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((Qr(), r === o)) {
            t = Yt(e, t, n);
            break e;
          }
          _e(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        th(t),
        e === null && Il(t),
        (r = t.type),
        (o = t.pendingProps),
        (s = e !== null ? e.memoizedProps : null),
        (i = o.children),
        Al(r, o) ? (i = null) : s !== null && Al(r, s) && (t.flags |= 32),
        jh(e, t),
        _e(e, t, i, n),
        t.child
      );
    case 6:
      return (e === null && Il(t), null);
    case 13:
      return Ph(e, t, n);
    case 4:
      return (
        Wc(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Gr(t, null, r, n)) : _e(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ht(r, o)),
        Ad(e, t, r, o, n)
      );
    case 7:
      return (_e(e, t, t.pendingProps, n), t.child);
    case 8:
      return (_e(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (_e(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (o = t.pendingProps),
          (s = t.memoizedProps),
          (i = o.value),
          se(yi, r._currentValue),
          (r._currentValue = i),
          s !== null)
        )
          if (bt(s.value, i)) {
            if (s.children === o.children && !He.current) {
              t = Yt(e, t, n);
              break e;
            }
          } else
            for (s = t.child, s !== null && (s.return = t); s !== null; ) {
              var l = s.dependencies;
              if (l !== null) {
                i = s.child;
                for (var c = l.firstContext; c !== null; ) {
                  if (c.context === r) {
                    if (s.tag === 1) {
                      ((c = Qt(-1, n & -n)), (c.tag = 2));
                      var u = s.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var p = u.pending;
                        (p === null
                          ? (c.next = c)
                          : ((c.next = p.next), (p.next = c)),
                          (u.pending = c));
                      }
                    }
                    ((s.lanes |= n),
                      (c = s.alternate),
                      c !== null && (c.lanes |= n),
                      Dl(s.return, n, t),
                      (l.lanes |= n));
                    break;
                  }
                  c = c.next;
                }
              } else if (s.tag === 10) i = s.type === t.type ? null : s.child;
              else if (s.tag === 18) {
                if (((i = s.return), i === null)) throw Error(A(341));
                ((i.lanes |= n),
                  (l = i.alternate),
                  l !== null && (l.lanes |= n),
                  Dl(i, n, t),
                  (i = s.sibling));
              } else i = s.child;
              if (i !== null) i.return = s;
              else
                for (i = s; i !== null; ) {
                  if (i === t) {
                    i = null;
                    break;
                  }
                  if (((s = i.sibling), s !== null)) {
                    ((s.return = i.return), (i = s));
                    break;
                  }
                  i = i.return;
                }
              s = i;
            }
        (_e(e, t, o.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (o = t.type),
        (r = t.pendingProps.children),
        Mr(t, n),
        (o = ut(o)),
        (r = r(o)),
        (t.flags |= 1),
        _e(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (o = ht(r, t.pendingProps)),
        (o = ht(r.type, o)),
        Td(e, t, r, o, n)
      );
    case 15:
      return Nh(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (o = t.pendingProps),
        (o = t.elementType === r ? o : ht(r, o)),
        Zs(e, t),
        (t.tag = 1),
        Ve(r) ? ((e = !0), mi(t)) : (e = !1),
        Mr(t, n),
        bh(t, r, o),
        _l(t, r, o, n),
        $l(null, t, r, !0, e, n)
      );
    case 19:
      return Ah(e, t, n);
    case 22:
      return kh(e, t, n);
  }
  throw Error(A(156, t.tag));
};
function Vh(e, t) {
  return yp(e, t);
}
function ox(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function lt(e, t, n, r) {
  return new ox(e, t, n, r);
}
function ru(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function sx(e) {
  if (typeof e == "function") return ru(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Sc)) return 11;
    if (e === Cc) return 14;
  }
  return 2;
}
function Rn(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = lt(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function ti(e, t, n, r, o, s) {
  var i = 2;
  if (((r = e), typeof e == "function")) ru(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else
    e: switch (e) {
      case vr:
        return Zn(n.children, o, s, t);
      case bc:
        ((i = 8), (o |= 8));
        break;
      case al:
        return (
          (e = lt(12, n, t, o | 2)),
          (e.elementType = al),
          (e.lanes = s),
          e
        );
      case ll:
        return ((e = lt(13, n, t, o)), (e.elementType = ll), (e.lanes = s), e);
      case cl:
        return ((e = lt(19, n, t, o)), (e.elementType = cl), (e.lanes = s), e);
      case tp:
        return Qi(n, o, s, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Jf:
              i = 10;
              break e;
            case ep:
              i = 9;
              break e;
            case Sc:
              i = 11;
              break e;
            case Cc:
              i = 14;
              break e;
            case fn:
              ((i = 16), (r = null));
              break e;
          }
        throw Error(A(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = lt(i, n, t, o)),
    (t.elementType = e),
    (t.type = r),
    (t.lanes = s),
    t
  );
}
function Zn(e, t, n, r) {
  return ((e = lt(7, e, r, t)), (e.lanes = n), e);
}
function Qi(e, t, n, r) {
  return (
    (e = lt(22, e, r, t)),
    (e.elementType = tp),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Wa(e, t, n) {
  return ((e = lt(6, e, null, t)), (e.lanes = n), e);
}
function Ba(e, t, n) {
  return (
    (t = lt(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function ix(e, t, n, r, o) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Ca(0)),
    (this.expirationTimes = Ca(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Ca(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = o),
    (this.mutableSourceEagerHydrationData = null));
}
function ou(e, t, n, r, o, s, i, l, c) {
  return (
    (e = new ix(e, t, n, l, c)),
    t === 1 ? ((t = 1), s === !0 && (t |= 8)) : (t = 0),
    (s = lt(3, null, null, t)),
    (e.current = s),
    (s.stateNode = e),
    (s.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Uc(s),
    e
  );
}
function ax(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: gr,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function qh(e) {
  if (!e) return On;
  e = e._reactInternals;
  e: {
    if (lr(e) !== e || e.tag !== 1) throw Error(A(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Ve(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(A(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Ve(n)) return qp(e, n, t);
  }
  return t;
}
function Qh(e, t, n, r, o, s, i, l, c) {
  return (
    (e = ou(n, r, !0, e, o, s, i, l, c)),
    (e.context = qh(null)),
    (n = e.current),
    (r = ze()),
    (o = Tn(n)),
    (s = Qt(r, o)),
    (s.callback = t ?? null),
    Pn(n, s, o),
    (e.current.lanes = o),
    ls(e, o, r),
    qe(e, r),
    e
  );
}
function Gi(e, t, n, r) {
  var o = t.current,
    s = ze(),
    i = Tn(o);
  return (
    (n = qh(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = Qt(s, i)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Pn(o, t, i)),
    e !== null && (wt(e, o, i, s), Ks(e, o, i)),
    i
  );
}
function Pi(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Wd(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function su(e, t) {
  (Wd(e, t), (e = e.alternate) && Wd(e, t));
}
function lx() {
  return null;
}
var Gh =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function iu(e) {
  this._internalRoot = e;
}
Ki.prototype.render = iu.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(A(409));
  Gi(e, t, null, null);
};
Ki.prototype.unmount = iu.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (or(function () {
      Gi(null, e, null, null);
    }),
      (t[Kt] = null));
  }
};
function Ki(e) {
  this._internalRoot = e;
}
Ki.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = kp();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < hn.length && t !== 0 && t < hn[n].priority; n++);
    (hn.splice(n, 0, e), n === 0 && Ep(e));
  }
};
function au(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Xi(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Bd() {}
function cx(e, t, n, r, o) {
  if (o) {
    if (typeof r == "function") {
      var s = r;
      r = function () {
        var u = Pi(i);
        s.call(u);
      };
    }
    var i = Qh(t, r, e, 0, null, !1, !1, "", Bd);
    return (
      (e._reactRootContainer = i),
      (e[Kt] = i.current),
      Bo(e.nodeType === 8 ? e.parentNode : e),
      or(),
      i
    );
  }
  for (; (o = e.lastChild); ) e.removeChild(o);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var u = Pi(c);
      l.call(u);
    };
  }
  var c = ou(e, 0, !1, null, null, !1, !1, "", Bd);
  return (
    (e._reactRootContainer = c),
    (e[Kt] = c.current),
    Bo(e.nodeType === 8 ? e.parentNode : e),
    or(function () {
      Gi(t, c, n, r);
    }),
    c
  );
}
function Yi(e, t, n, r, o) {
  var s = n._reactRootContainer;
  if (s) {
    var i = s;
    if (typeof o == "function") {
      var l = o;
      o = function () {
        var c = Pi(i);
        l.call(c);
      };
    }
    Gi(t, i, e, o);
  } else i = cx(n, t, e, o, r);
  return Pi(i);
}
Cp = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Co(t.pendingLanes);
        n !== 0 &&
          (jc(t, n | 1), qe(t, ve()), !(J & 6) && ((Yr = ve() + 500), $n()));
      }
      break;
    case 13:
      (or(function () {
        var r = Xt(e, 1);
        if (r !== null) {
          var o = ze();
          wt(r, e, 1, o);
        }
      }),
        su(e, 1));
  }
};
Ec = function (e) {
  if (e.tag === 13) {
    var t = Xt(e, 134217728);
    if (t !== null) {
      var n = ze();
      wt(t, e, 134217728, n);
    }
    su(e, 134217728);
  }
};
Np = function (e) {
  if (e.tag === 13) {
    var t = Tn(e),
      n = Xt(e, t);
    if (n !== null) {
      var r = ze();
      wt(n, e, t, r);
    }
    su(e, t);
  }
};
kp = function () {
  return ne;
};
jp = function (e, t) {
  var n = ne;
  try {
    return ((ne = e), t());
  } finally {
    ne = n;
  }
};
xl = function (e, t, n) {
  switch (t) {
    case "input":
      if ((fl(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var o = Ui(r);
            if (!o) throw Error(A(90));
            (rp(r), fl(r, o));
          }
        }
      }
      break;
    case "textarea":
      sp(e, n);
      break;
    case "select":
      ((t = n.value), t != null && Pr(e, !!n.multiple, t, !1));
  }
};
fp = eu;
pp = or;
var ux = { usingClientEntryPoint: !1, Events: [us, br, Ui, up, dp, eu] },
  vo = {
    findFiberByHostInstance: Hn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  dx = {
    bundleType: vo.bundleType,
    version: vo.version,
    rendererPackageName: vo.rendererPackageName,
    rendererConfig: vo.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: en.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = gp(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: vo.findFiberByHostInstance || lx,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ls = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ls.isDisabled && Ls.supportsFiber)
    try {
      ((_i = Ls.inject(dx)), (Lt = Ls));
    } catch {}
}
nt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ux;
nt.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!au(t)) throw Error(A(200));
  return ax(e, t, null, n);
};
nt.createRoot = function (e, t) {
  if (!au(e)) throw Error(A(299));
  var n = !1,
    r = "",
    o = Gh;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    (t = ou(e, 1, !1, null, null, n, !1, r, o)),
    (e[Kt] = t.current),
    Bo(e.nodeType === 8 ? e.parentNode : e),
    new iu(t)
  );
};
nt.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(A(188))
      : ((e = Object.keys(e).join(",")), Error(A(268, e)));
  return ((e = gp(t)), (e = e === null ? null : e.stateNode), e);
};
nt.flushSync = function (e) {
  return or(e);
};
nt.hydrate = function (e, t, n) {
  if (!Xi(t)) throw Error(A(200));
  return Yi(null, e, t, !0, n);
};
nt.hydrateRoot = function (e, t, n) {
  if (!au(e)) throw Error(A(405));
  var r = (n != null && n.hydratedSources) || null,
    o = !1,
    s = "",
    i = Gh;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (o = !0),
      n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
    (t = Qh(t, null, e, 1, n ?? null, o, !1, s, i)),
    (e[Kt] = t.current),
    Bo(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (o = n._getVersion),
        (o = o(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, o])
          : t.mutableSourceEagerHydrationData.push(n, o));
  return new Ki(t);
};
nt.render = function (e, t, n) {
  if (!Xi(t)) throw Error(A(200));
  return Yi(null, e, t, !1, n);
};
nt.unmountComponentAtNode = function (e) {
  if (!Xi(e)) throw Error(A(40));
  return e._reactRootContainer
    ? (or(function () {
        Yi(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[Kt] = null));
        });
      }),
      !0)
    : !1;
};
nt.unstable_batchedUpdates = eu;
nt.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Xi(n)) throw Error(A(200));
  if (e == null || e._reactInternals === void 0) throw Error(A(38));
  return Yi(e, t, n, !1, r);
};
nt.version = "18.3.1-next-f1338f8080-20240426";
function Kh() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kh);
    } catch (e) {
      console.error(e);
    }
}
(Kh(), (Kf.exports = nt));
var fs = Kf.exports;
const Xh = _f(fs);
var Yh,
  Hd = fs;
((Yh = Hd.createRoot), Hd.hydrateRoot);
const fx = 1,
  px = 1e6;
let Ha = 0;
function hx() {
  return ((Ha = (Ha + 1) % Number.MAX_SAFE_INTEGER), Ha.toString());
}
const Va = new Map(),
  Vd = (e) => {
    if (Va.has(e)) return;
    const t = setTimeout(() => {
      (Va.delete(e), Io({ type: "REMOVE_TOAST", toastId: e }));
    }, px);
    Va.set(e, t);
  },
  mx = (e, t) => {
    switch (t.type) {
      case "ADD_TOAST":
        return { ...e, toasts: [t.toast, ...e.toasts].slice(0, fx) };
      case "UPDATE_TOAST":
        return {
          ...e,
          toasts: e.toasts.map((n) =>
            n.id === t.toast.id ? { ...n, ...t.toast } : n,
          ),
        };
      case "DISMISS_TOAST": {
        const { toastId: n } = t;
        return (
          n
            ? Vd(n)
            : e.toasts.forEach((r) => {
                Vd(r.id);
              }),
          {
            ...e,
            toasts: e.toasts.map((r) =>
              r.id === n || n === void 0 ? { ...r, open: !1 } : r,
            ),
          }
        );
      }
      case "REMOVE_TOAST":
        return t.toastId === void 0
          ? { ...e, toasts: [] }
          : { ...e, toasts: e.toasts.filter((n) => n.id !== t.toastId) };
    }
  },
  ni = [];
let ri = { toasts: [] };
function Io(e) {
  ((ri = mx(ri, e)),
    ni.forEach((t) => {
      t(ri);
    }));
}
function gx({ ...e }) {
  const t = hx(),
    n = (o) => Io({ type: "UPDATE_TOAST", toast: { ...o, id: t } }),
    r = () => Io({ type: "DISMISS_TOAST", toastId: t });
  return (
    Io({
      type: "ADD_TOAST",
      toast: {
        ...e,
        id: t,
        open: !0,
        onOpenChange: (o) => {
          o || r();
        },
      },
    }),
    { id: t, dismiss: r, update: n }
  );
}
function ro() {
  const [e, t] = y.useState(ri);
  return (
    y.useEffect(
      () => (
        ni.push(t),
        () => {
          const n = ni.indexOf(t);
          n > -1 && ni.splice(n, 1);
        }
      ),
      [e],
    ),
    {
      ...e,
      toast: gx,
      dismiss: (n) => Io({ type: "DISMISS_TOAST", toastId: n }),
    }
  );
}
function we(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
  return function (o) {
    if ((e == null || e(o), n === !1 || !o.defaultPrevented))
      return t == null ? void 0 : t(o);
  };
}
function vx(e, t) {
  typeof e == "function" ? e(t) : e != null && (e.current = t);
}
function Zh(...e) {
  return (t) => e.forEach((n) => vx(n, t));
}
function St(...e) {
  return y.useCallback(Zh(...e), e);
}
function yx(e, t = []) {
  let n = [];
  function r(s, i) {
    const l = y.createContext(i),
      c = n.length;
    n = [...n, i];
    function u(f) {
      const { scope: d, children: w, ...b } = f,
        x = (d == null ? void 0 : d[e][c]) || l,
        g = y.useMemo(() => b, Object.values(b));
      return a.jsx(x.Provider, { value: g, children: w });
    }
    function p(f, d) {
      const w = (d == null ? void 0 : d[e][c]) || l,
        b = y.useContext(w);
      if (b) return b;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return ((u.displayName = s + "Provider"), [u, p]);
  }
  const o = () => {
    const s = n.map((i) => y.createContext(i));
    return function (l) {
      const c = (l == null ? void 0 : l[e]) || s;
      return y.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: c } }), [l, c]);
    };
  };
  return ((o.scopeName = e), [r, xx(o, ...t)]);
}
function xx(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (s) {
      const i = r.reduce((l, { useScope: c, scopeName: u }) => {
        const f = c(s)[`__scope${u}`];
        return { ...l, ...f };
      }, {});
      return y.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((n.scopeName = t.scopeName), n);
}
var Zo = y.forwardRef((e, t) => {
  const { children: n, ...r } = e,
    o = y.Children.toArray(n),
    s = o.find(wx);
  if (s) {
    const i = s.props.children,
      l = o.map((c) =>
        c === s
          ? y.Children.count(i) > 1
            ? y.Children.only(null)
            : y.isValidElement(i)
              ? i.props.children
              : null
          : c,
      );
    return a.jsx(Zl, {
      ...r,
      ref: t,
      children: y.isValidElement(i) ? y.cloneElement(i, void 0, l) : null,
    });
  }
  return a.jsx(Zl, { ...r, ref: t, children: n });
});
Zo.displayName = "Slot";
var Zl = y.forwardRef((e, t) => {
  const { children: n, ...r } = e;
  if (y.isValidElement(n)) {
    const o = Sx(n);
    return y.cloneElement(n, { ...bx(r, n.props), ref: t ? Zh(t, o) : o });
  }
  return y.Children.count(n) > 1 ? y.Children.only(null) : null;
});
Zl.displayName = "SlotClone";
var Jh = ({ children: e }) => a.jsx(a.Fragment, { children: e });
function wx(e) {
  return y.isValidElement(e) && e.type === Jh;
}
function bx(e, t) {
  const n = { ...t };
  for (const r in t) {
    const o = e[r],
      s = t[r];
    /^on[A-Z]/.test(r)
      ? o && s
        ? (n[r] = (...l) => {
            (s(...l), o(...l));
          })
        : o && (n[r] = o)
      : r === "style"
        ? (n[r] = { ...o, ...s })
        : r === "className" && (n[r] = [o, s].filter(Boolean).join(" "));
  }
  return { ...e, ...n };
}
function Sx(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function Cx(e) {
  const t = e + "CollectionProvider",
    [n, r] = yx(t),
    [o, s] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
    i = (w) => {
      const { scope: b, children: x } = w,
        g = M.useRef(null),
        h = M.useRef(new Map()).current;
      return a.jsx(o, { scope: b, itemMap: h, collectionRef: g, children: x });
    };
  i.displayName = t;
  const l = e + "CollectionSlot",
    c = M.forwardRef((w, b) => {
      const { scope: x, children: g } = w,
        h = s(l, x),
        m = St(b, h.collectionRef);
      return a.jsx(Zo, { ref: m, children: g });
    });
  c.displayName = l;
  const u = e + "CollectionItemSlot",
    p = "data-radix-collection-item",
    f = M.forwardRef((w, b) => {
      const { scope: x, children: g, ...h } = w,
        m = M.useRef(null),
        v = St(b, m),
        S = s(u, x);
      return (
        M.useEffect(
          () => (
            S.itemMap.set(m, { ref: m, ...h }),
            () => void S.itemMap.delete(m)
          ),
        ),
        a.jsx(Zo, { [p]: "", ref: v, children: g })
      );
    });
  f.displayName = u;
  function d(w) {
    const b = s(e + "CollectionConsumer", w);
    return M.useCallback(() => {
      const g = b.collectionRef.current;
      if (!g) return [];
      const h = Array.from(g.querySelectorAll(`[${p}]`));
      return Array.from(b.itemMap.values()).sort(
        (S, C) => h.indexOf(S.ref.current) - h.indexOf(C.ref.current),
      );
    }, [b.collectionRef, b.itemMap]);
  }
  return [{ Provider: i, Slot: c, ItemSlot: f }, d, r];
}
function em(e, t = []) {
  let n = [];
  function r(s, i) {
    const l = y.createContext(i),
      c = n.length;
    n = [...n, i];
    const u = (f) => {
      var h;
      const { scope: d, children: w, ...b } = f,
        x = ((h = d == null ? void 0 : d[e]) == null ? void 0 : h[c]) || l,
        g = y.useMemo(() => b, Object.values(b));
      return a.jsx(x.Provider, { value: g, children: w });
    };
    u.displayName = s + "Provider";
    function p(f, d) {
      var x;
      const w = ((x = d == null ? void 0 : d[e]) == null ? void 0 : x[c]) || l,
        b = y.useContext(w);
      if (b) return b;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return [u, p];
  }
  const o = () => {
    const s = n.map((i) => y.createContext(i));
    return function (l) {
      const c = (l == null ? void 0 : l[e]) || s;
      return y.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: c } }), [l, c]);
    };
  };
  return ((o.scopeName = e), [r, Nx(o, ...t)]);
}
function Nx(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (s) {
      const i = r.reduce((l, { useScope: c, scopeName: u }) => {
        const f = c(s)[`__scope${u}`];
        return { ...l, ...f };
      }, {});
      return y.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((n.scopeName = t.scopeName), n);
}
var kx = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "span",
    "svg",
    "ul",
  ],
  De = kx.reduce((e, t) => {
    const n = y.forwardRef((r, o) => {
      const { asChild: s, ...i } = r,
        l = s ? Zo : t;
      return (
        typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        a.jsx(l, { ...i, ref: o })
      );
    });
    return ((n.displayName = `Primitive.${t}`), { ...e, [t]: n });
  }, {});
function tm(e, t) {
  e && fs.flushSync(() => e.dispatchEvent(t));
}
function Ft(e) {
  const t = y.useRef(e);
  return (
    y.useEffect(() => {
      t.current = e;
    }),
    y.useMemo(
      () =>
        (...n) => {
          var r;
          return (r = t.current) == null ? void 0 : r.call(t, ...n);
        },
      [],
    )
  );
}
function jx(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Ft(e);
  y.useEffect(() => {
    const r = (o) => {
      o.key === "Escape" && n(o);
    };
    return (
      t.addEventListener("keydown", r, { capture: !0 }),
      () => t.removeEventListener("keydown", r, { capture: !0 })
    );
  }, [n, t]);
}
var Ex = "DismissableLayer",
  Jl = "dismissableLayer.update",
  Px = "dismissableLayer.pointerDownOutside",
  Ax = "dismissableLayer.focusOutside",
  qd,
  nm = y.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set(),
  }),
  lu = y.forwardRef((e, t) => {
    const {
        disableOutsidePointerEvents: n = !1,
        onEscapeKeyDown: r,
        onPointerDownOutside: o,
        onFocusOutside: s,
        onInteractOutside: i,
        onDismiss: l,
        ...c
      } = e,
      u = y.useContext(nm),
      [p, f] = y.useState(null),
      d =
        (p == null ? void 0 : p.ownerDocument) ??
        (globalThis == null ? void 0 : globalThis.document),
      [, w] = y.useState({}),
      b = St(t, (k) => f(k)),
      x = Array.from(u.layers),
      [g] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1),
      h = x.indexOf(g),
      m = p ? x.indexOf(p) : -1,
      v = u.layersWithOutsidePointerEventsDisabled.size > 0,
      S = m >= h,
      C = Rx((k) => {
        const E = k.target,
          D = [...u.branches].some((T) => T.contains(E));
        !S ||
          D ||
          (o == null || o(k),
          i == null || i(k),
          k.defaultPrevented || l == null || l());
      }, d),
      N = Mx((k) => {
        const E = k.target;
        [...u.branches].some((T) => T.contains(E)) ||
          (s == null || s(k),
          i == null || i(k),
          k.defaultPrevented || l == null || l());
      }, d);
    return (
      jx((k) => {
        m === u.layers.size - 1 &&
          (r == null || r(k),
          !k.defaultPrevented && l && (k.preventDefault(), l()));
      }, d),
      y.useEffect(() => {
        if (p)
          return (
            n &&
              (u.layersWithOutsidePointerEventsDisabled.size === 0 &&
                ((qd = d.body.style.pointerEvents),
                (d.body.style.pointerEvents = "none")),
              u.layersWithOutsidePointerEventsDisabled.add(p)),
            u.layers.add(p),
            Qd(),
            () => {
              n &&
                u.layersWithOutsidePointerEventsDisabled.size === 1 &&
                (d.body.style.pointerEvents = qd);
            }
          );
      }, [p, d, n, u]),
      y.useEffect(
        () => () => {
          p &&
            (u.layers.delete(p),
            u.layersWithOutsidePointerEventsDisabled.delete(p),
            Qd());
        },
        [p, u],
      ),
      y.useEffect(() => {
        const k = () => w({});
        return (
          document.addEventListener(Jl, k),
          () => document.removeEventListener(Jl, k)
        );
      }, []),
      a.jsx(De.div, {
        ...c,
        ref: b,
        style: {
          pointerEvents: v ? (S ? "auto" : "none") : void 0,
          ...e.style,
        },
        onFocusCapture: we(e.onFocusCapture, N.onFocusCapture),
        onBlurCapture: we(e.onBlurCapture, N.onBlurCapture),
        onPointerDownCapture: we(
          e.onPointerDownCapture,
          C.onPointerDownCapture,
        ),
      })
    );
  });
lu.displayName = Ex;
var Tx = "DismissableLayerBranch",
  rm = y.forwardRef((e, t) => {
    const n = y.useContext(nm),
      r = y.useRef(null),
      o = St(t, r);
    return (
      y.useEffect(() => {
        const s = r.current;
        if (s)
          return (
            n.branches.add(s),
            () => {
              n.branches.delete(s);
            }
          );
      }, [n.branches]),
      a.jsx(De.div, { ...e, ref: o })
    );
  });
rm.displayName = Tx;
function Rx(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Ft(e),
    r = y.useRef(!1),
    o = y.useRef(() => {});
  return (
    y.useEffect(() => {
      const s = (l) => {
          if (l.target && !r.current) {
            let c = function () {
              om(Px, n, u, { discrete: !0 });
            };
            const u = { originalEvent: l };
            l.pointerType === "touch"
              ? (t.removeEventListener("click", o.current),
                (o.current = c),
                t.addEventListener("click", o.current, { once: !0 }))
              : c();
          } else t.removeEventListener("click", o.current);
          r.current = !1;
        },
        i = window.setTimeout(() => {
          t.addEventListener("pointerdown", s);
        }, 0);
      return () => {
        (window.clearTimeout(i),
          t.removeEventListener("pointerdown", s),
          t.removeEventListener("click", o.current));
      };
    }, [t, n]),
    { onPointerDownCapture: () => (r.current = !0) }
  );
}
function Mx(e, t = globalThis == null ? void 0 : globalThis.document) {
  const n = Ft(e),
    r = y.useRef(!1);
  return (
    y.useEffect(() => {
      const o = (s) => {
        s.target &&
          !r.current &&
          om(Ax, n, { originalEvent: s }, { discrete: !1 });
      };
      return (
        t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
      );
    }, [t, n]),
    {
      onFocusCapture: () => (r.current = !0),
      onBlurCapture: () => (r.current = !1),
    }
  );
}
function Qd() {
  const e = new CustomEvent(Jl);
  document.dispatchEvent(e);
}
function om(e, t, n, { discrete: r }) {
  const o = n.originalEvent.target,
    s = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
  (t && o.addEventListener(e, t, { once: !0 }),
    r ? tm(o, s) : o.dispatchEvent(s));
}
var Ox = lu,
  Ix = rm,
  sr = globalThis != null && globalThis.document ? y.useLayoutEffect : () => {},
  Dx = "Portal",
  sm = y.forwardRef((e, t) => {
    var l;
    const { container: n, ...r } = e,
      [o, s] = y.useState(!1);
    sr(() => s(!0), []);
    const i =
      n ||
      (o &&
        ((l = globalThis == null ? void 0 : globalThis.document) == null
          ? void 0
          : l.body));
    return i ? Xh.createPortal(a.jsx(De.div, { ...r, ref: t }), i) : null;
  });
sm.displayName = Dx;
function Lx(e, t) {
  return y.useReducer((n, r) => t[n][r] ?? n, e);
}
var cu = (e) => {
  const { present: t, children: n } = e,
    r = _x(t),
    o =
      typeof n == "function" ? n({ present: r.isPresent }) : y.Children.only(n),
    s = St(r.ref, Fx(o));
  return typeof n == "function" || r.isPresent
    ? y.cloneElement(o, { ref: s })
    : null;
};
cu.displayName = "Presence";
function _x(e) {
  const [t, n] = y.useState(),
    r = y.useRef({}),
    o = y.useRef(e),
    s = y.useRef("none"),
    i = e ? "mounted" : "unmounted",
    [l, c] = Lx(i, {
      mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
      unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
      unmounted: { MOUNT: "mounted" },
    });
  return (
    y.useEffect(() => {
      const u = _s(r.current);
      s.current = l === "mounted" ? u : "none";
    }, [l]),
    sr(() => {
      const u = r.current,
        p = o.current;
      if (p !== e) {
        const d = s.current,
          w = _s(u);
        (e
          ? c("MOUNT")
          : w === "none" || (u == null ? void 0 : u.display) === "none"
            ? c("UNMOUNT")
            : c(p && d !== w ? "ANIMATION_OUT" : "UNMOUNT"),
          (o.current = e));
      }
    }, [e, c]),
    sr(() => {
      if (t) {
        let u;
        const p = t.ownerDocument.defaultView ?? window,
          f = (w) => {
            const x = _s(r.current).includes(w.animationName);
            if (w.target === t && x && (c("ANIMATION_END"), !o.current)) {
              const g = t.style.animationFillMode;
              ((t.style.animationFillMode = "forwards"),
                (u = p.setTimeout(() => {
                  t.style.animationFillMode === "forwards" &&
                    (t.style.animationFillMode = g);
                })));
            }
          },
          d = (w) => {
            w.target === t && (s.current = _s(r.current));
          };
        return (
          t.addEventListener("animationstart", d),
          t.addEventListener("animationcancel", f),
          t.addEventListener("animationend", f),
          () => {
            (p.clearTimeout(u),
              t.removeEventListener("animationstart", d),
              t.removeEventListener("animationcancel", f),
              t.removeEventListener("animationend", f));
          }
        );
      } else c("ANIMATION_END");
    }, [t, c]),
    {
      isPresent: ["mounted", "unmountSuspended"].includes(l),
      ref: y.useCallback((u) => {
        (u && (r.current = getComputedStyle(u)), n(u));
      }, []),
    }
  );
}
function _s(e) {
  return (e == null ? void 0 : e.animationName) || "none";
}
function Fx(e) {
  var r, o;
  let t =
      (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
        ? void 0
        : r.get,
    n = t && "isReactWarning" in t && t.isReactWarning;
  return n
    ? e.ref
    : ((t =
        (o = Object.getOwnPropertyDescriptor(e, "ref")) == null
          ? void 0
          : o.get),
      (n = t && "isReactWarning" in t && t.isReactWarning),
      n ? e.props.ref : e.props.ref || e.ref);
}
function zx({ prop: e, defaultProp: t, onChange: n = () => {} }) {
  const [r, o] = $x({ defaultProp: t, onChange: n }),
    s = e !== void 0,
    i = s ? e : r,
    l = Ft(n),
    c = y.useCallback(
      (u) => {
        if (s) {
          const f = typeof u == "function" ? u(e) : u;
          f !== e && l(f);
        } else o(u);
      },
      [s, e, o, l],
    );
  return [i, c];
}
function $x({ defaultProp: e, onChange: t }) {
  const n = y.useState(e),
    [r] = n,
    o = y.useRef(r),
    s = Ft(t);
  return (
    y.useEffect(() => {
      o.current !== r && (s(r), (o.current = r));
    }, [r, o, s]),
    n
  );
}
var Ux = "VisuallyHidden",
  Zi = y.forwardRef((e, t) =>
    a.jsx(De.span, {
      ...e,
      ref: t,
      style: {
        position: "absolute",
        border: 0,
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0, 0, 0, 0)",
        whiteSpace: "nowrap",
        wordWrap: "normal",
        ...e.style,
      },
    }),
  );
Zi.displayName = Ux;
var Wx = Zi,
  uu = "ToastProvider",
  [du, Bx, Hx] = Cx("Toast"),
  [im, aC] = em("Toast", [Hx]),
  [Vx, Ji] = im(uu),
  am = (e) => {
    const {
        __scopeToast: t,
        label: n = "Notification",
        duration: r = 5e3,
        swipeDirection: o = "right",
        swipeThreshold: s = 50,
        children: i,
      } = e,
      [l, c] = y.useState(null),
      [u, p] = y.useState(0),
      f = y.useRef(!1),
      d = y.useRef(!1);
    return (
      n.trim() ||
        console.error(
          `Invalid prop \`label\` supplied to \`${uu}\`. Expected non-empty \`string\`.`,
        ),
      a.jsx(du.Provider, {
        scope: t,
        children: a.jsx(Vx, {
          scope: t,
          label: n,
          duration: r,
          swipeDirection: o,
          swipeThreshold: s,
          toastCount: u,
          viewport: l,
          onViewportChange: c,
          onToastAdd: y.useCallback(() => p((w) => w + 1), []),
          onToastRemove: y.useCallback(() => p((w) => w - 1), []),
          isFocusedToastEscapeKeyDownRef: f,
          isClosePausedRef: d,
          children: i,
        }),
      })
    );
  };
am.displayName = uu;
var lm = "ToastViewport",
  qx = ["F8"],
  ec = "toast.viewportPause",
  tc = "toast.viewportResume",
  cm = y.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        hotkey: r = qx,
        label: o = "Notifications ({hotkey})",
        ...s
      } = e,
      i = Ji(lm, n),
      l = Bx(n),
      c = y.useRef(null),
      u = y.useRef(null),
      p = y.useRef(null),
      f = y.useRef(null),
      d = St(t, f, i.onViewportChange),
      w = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      b = i.toastCount > 0;
    (y.useEffect(() => {
      const g = (h) => {
        var v;
        r.length !== 0 &&
          r.every((S) => h[S] || h.code === S) &&
          ((v = f.current) == null || v.focus());
      };
      return (
        document.addEventListener("keydown", g),
        () => document.removeEventListener("keydown", g)
      );
    }, [r]),
      y.useEffect(() => {
        const g = c.current,
          h = f.current;
        if (b && g && h) {
          const m = () => {
              if (!i.isClosePausedRef.current) {
                const N = new CustomEvent(ec);
                (h.dispatchEvent(N), (i.isClosePausedRef.current = !0));
              }
            },
            v = () => {
              if (i.isClosePausedRef.current) {
                const N = new CustomEvent(tc);
                (h.dispatchEvent(N), (i.isClosePausedRef.current = !1));
              }
            },
            S = (N) => {
              !g.contains(N.relatedTarget) && v();
            },
            C = () => {
              g.contains(document.activeElement) || v();
            };
          return (
            g.addEventListener("focusin", m),
            g.addEventListener("focusout", S),
            g.addEventListener("pointermove", m),
            g.addEventListener("pointerleave", C),
            window.addEventListener("blur", m),
            window.addEventListener("focus", v),
            () => {
              (g.removeEventListener("focusin", m),
                g.removeEventListener("focusout", S),
                g.removeEventListener("pointermove", m),
                g.removeEventListener("pointerleave", C),
                window.removeEventListener("blur", m),
                window.removeEventListener("focus", v));
            }
          );
        }
      }, [b, i.isClosePausedRef]));
    const x = y.useCallback(
      ({ tabbingDirection: g }) => {
        const m = l().map((v) => {
          const S = v.ref.current,
            C = [S, ...s0(S)];
          return g === "forwards" ? C : C.reverse();
        });
        return (g === "forwards" ? m.reverse() : m).flat();
      },
      [l],
    );
    return (
      y.useEffect(() => {
        const g = f.current;
        if (g) {
          const h = (m) => {
            var C, N, k;
            const v = m.altKey || m.ctrlKey || m.metaKey;
            if (m.key === "Tab" && !v) {
              const E = document.activeElement,
                D = m.shiftKey;
              if (m.target === g && D) {
                (C = u.current) == null || C.focus();
                return;
              }
              const F = x({ tabbingDirection: D ? "backwards" : "forwards" }),
                q = F.findIndex((O) => O === E);
              qa(F.slice(q + 1))
                ? m.preventDefault()
                : D
                  ? (N = u.current) == null || N.focus()
                  : (k = p.current) == null || k.focus();
            }
          };
          return (
            g.addEventListener("keydown", h),
            () => g.removeEventListener("keydown", h)
          );
        }
      }, [l, x]),
      a.jsxs(Ix, {
        ref: c,
        role: "region",
        "aria-label": o.replace("{hotkey}", w),
        tabIndex: -1,
        style: { pointerEvents: b ? void 0 : "none" },
        children: [
          b &&
            a.jsx(nc, {
              ref: u,
              onFocusFromOutsideViewport: () => {
                const g = x({ tabbingDirection: "forwards" });
                qa(g);
              },
            }),
          a.jsx(du.Slot, {
            scope: n,
            children: a.jsx(De.ol, { tabIndex: -1, ...s, ref: d }),
          }),
          b &&
            a.jsx(nc, {
              ref: p,
              onFocusFromOutsideViewport: () => {
                const g = x({ tabbingDirection: "backwards" });
                qa(g);
              },
            }),
        ],
      })
    );
  });
cm.displayName = lm;
var um = "ToastFocusProxy",
  nc = y.forwardRef((e, t) => {
    const { __scopeToast: n, onFocusFromOutsideViewport: r, ...o } = e,
      s = Ji(um, n);
    return a.jsx(Zi, {
      "aria-hidden": !0,
      tabIndex: 0,
      ...o,
      ref: t,
      style: { position: "fixed" },
      onFocus: (i) => {
        var u;
        const l = i.relatedTarget;
        !((u = s.viewport) != null && u.contains(l)) && r();
      },
    });
  });
nc.displayName = um;
var ea = "Toast",
  Qx = "toast.swipeStart",
  Gx = "toast.swipeMove",
  Kx = "toast.swipeCancel",
  Xx = "toast.swipeEnd",
  dm = y.forwardRef((e, t) => {
    const { forceMount: n, open: r, defaultOpen: o, onOpenChange: s, ...i } = e,
      [l = !0, c] = zx({ prop: r, defaultProp: o, onChange: s });
    return a.jsx(cu, {
      present: n || l,
      children: a.jsx(Jx, {
        open: l,
        ...i,
        ref: t,
        onClose: () => c(!1),
        onPause: Ft(e.onPause),
        onResume: Ft(e.onResume),
        onSwipeStart: we(e.onSwipeStart, (u) => {
          u.currentTarget.setAttribute("data-swipe", "start");
        }),
        onSwipeMove: we(e.onSwipeMove, (u) => {
          const { x: p, y: f } = u.detail.delta;
          (u.currentTarget.setAttribute("data-swipe", "move"),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-x",
              `${p}px`,
            ),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-move-y",
              `${f}px`,
            ));
        }),
        onSwipeCancel: we(e.onSwipeCancel, (u) => {
          (u.currentTarget.setAttribute("data-swipe", "cancel"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y"));
        }),
        onSwipeEnd: we(e.onSwipeEnd, (u) => {
          const { x: p, y: f } = u.detail.delta;
          (u.currentTarget.setAttribute("data-swipe", "end"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
            u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-x",
              `${p}px`,
            ),
            u.currentTarget.style.setProperty(
              "--radix-toast-swipe-end-y",
              `${f}px`,
            ),
            c(!1));
        }),
      }),
    });
  });
dm.displayName = ea;
var [Yx, Zx] = im(ea, { onClose() {} }),
  Jx = y.forwardRef((e, t) => {
    const {
        __scopeToast: n,
        type: r = "foreground",
        duration: o,
        open: s,
        onClose: i,
        onEscapeKeyDown: l,
        onPause: c,
        onResume: u,
        onSwipeStart: p,
        onSwipeMove: f,
        onSwipeCancel: d,
        onSwipeEnd: w,
        ...b
      } = e,
      x = Ji(ea, n),
      [g, h] = y.useState(null),
      m = St(t, (O) => h(O)),
      v = y.useRef(null),
      S = y.useRef(null),
      C = o || x.duration,
      N = y.useRef(0),
      k = y.useRef(C),
      E = y.useRef(0),
      { onToastAdd: D, onToastRemove: T } = x,
      _ = Ft(() => {
        var Q;
        ((g == null ? void 0 : g.contains(document.activeElement)) &&
          ((Q = x.viewport) == null || Q.focus()),
          i());
      }),
      F = y.useCallback(
        (O) => {
          !O ||
            O === 1 / 0 ||
            (window.clearTimeout(E.current),
            (N.current = new Date().getTime()),
            (E.current = window.setTimeout(_, O)));
        },
        [_],
      );
    (y.useEffect(() => {
      const O = x.viewport;
      if (O) {
        const Q = () => {
            (F(k.current), u == null || u());
          },
          U = () => {
            const G = new Date().getTime() - N.current;
            ((k.current = k.current - G),
              window.clearTimeout(E.current),
              c == null || c());
          };
        return (
          O.addEventListener(ec, U),
          O.addEventListener(tc, Q),
          () => {
            (O.removeEventListener(ec, U), O.removeEventListener(tc, Q));
          }
        );
      }
    }, [x.viewport, C, c, u, F]),
      y.useEffect(() => {
        s && !x.isClosePausedRef.current && F(C);
      }, [s, C, x.isClosePausedRef, F]),
      y.useEffect(() => (D(), () => T()), [D, T]));
    const q = y.useMemo(() => (g ? ym(g) : null), [g]);
    return x.viewport
      ? a.jsxs(a.Fragment, {
          children: [
            q &&
              a.jsx(e0, {
                __scopeToast: n,
                role: "status",
                "aria-live": r === "foreground" ? "assertive" : "polite",
                "aria-atomic": !0,
                children: q,
              }),
            a.jsx(Yx, {
              scope: n,
              onClose: _,
              children: fs.createPortal(
                a.jsx(du.ItemSlot, {
                  scope: n,
                  children: a.jsx(Ox, {
                    asChild: !0,
                    onEscapeKeyDown: we(l, () => {
                      (x.isFocusedToastEscapeKeyDownRef.current || _(),
                        (x.isFocusedToastEscapeKeyDownRef.current = !1));
                    }),
                    children: a.jsx(De.li, {
                      role: "status",
                      "aria-live": "off",
                      "aria-atomic": !0,
                      tabIndex: 0,
                      "data-state": s ? "open" : "closed",
                      "data-swipe-direction": x.swipeDirection,
                      ...b,
                      ref: m,
                      style: {
                        userSelect: "none",
                        touchAction: "none",
                        ...e.style,
                      },
                      onKeyDown: we(e.onKeyDown, (O) => {
                        O.key === "Escape" &&
                          (l == null || l(O.nativeEvent),
                          O.nativeEvent.defaultPrevented ||
                            ((x.isFocusedToastEscapeKeyDownRef.current = !0),
                            _()));
                      }),
                      onPointerDown: we(e.onPointerDown, (O) => {
                        O.button === 0 &&
                          (v.current = { x: O.clientX, y: O.clientY });
                      }),
                      onPointerMove: we(e.onPointerMove, (O) => {
                        if (!v.current) return;
                        const Q = O.clientX - v.current.x,
                          U = O.clientY - v.current.y,
                          G = !!S.current,
                          j = ["left", "right"].includes(x.swipeDirection),
                          R = ["left", "up"].includes(x.swipeDirection)
                            ? Math.min
                            : Math.max,
                          z = j ? R(0, Q) : 0,
                          L = j ? 0 : R(0, U),
                          $ = O.pointerType === "touch" ? 10 : 2,
                          X = { x: z, y: L },
                          de = { originalEvent: O, delta: X };
                        G
                          ? ((S.current = X), Fs(Gx, f, de, { discrete: !1 }))
                          : Gd(X, x.swipeDirection, $)
                            ? ((S.current = X),
                              Fs(Qx, p, de, { discrete: !1 }),
                              O.target.setPointerCapture(O.pointerId))
                            : (Math.abs(Q) > $ || Math.abs(U) > $) &&
                              (v.current = null);
                      }),
                      onPointerUp: we(e.onPointerUp, (O) => {
                        const Q = S.current,
                          U = O.target;
                        if (
                          (U.hasPointerCapture(O.pointerId) &&
                            U.releasePointerCapture(O.pointerId),
                          (S.current = null),
                          (v.current = null),
                          Q)
                        ) {
                          const G = O.currentTarget,
                            j = { originalEvent: O, delta: Q };
                          (Gd(Q, x.swipeDirection, x.swipeThreshold)
                            ? Fs(Xx, w, j, { discrete: !0 })
                            : Fs(Kx, d, j, { discrete: !0 }),
                            G.addEventListener(
                              "click",
                              (R) => R.preventDefault(),
                              { once: !0 },
                            ));
                        }
                      }),
                    }),
                  }),
                }),
                x.viewport,
              ),
            }),
          ],
        })
      : null;
  }),
  e0 = (e) => {
    const { __scopeToast: t, children: n, ...r } = e,
      o = Ji(ea, t),
      [s, i] = y.useState(!1),
      [l, c] = y.useState(!1);
    return (
      r0(() => i(!0)),
      y.useEffect(() => {
        const u = window.setTimeout(() => c(!0), 1e3);
        return () => window.clearTimeout(u);
      }, []),
      l
        ? null
        : a.jsx(sm, {
            asChild: !0,
            children: a.jsx(Zi, {
              ...r,
              children:
                s && a.jsxs(a.Fragment, { children: [o.label, " ", n] }),
            }),
          })
    );
  },
  t0 = "ToastTitle",
  fm = y.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return a.jsx(De.div, { ...r, ref: t });
  });
fm.displayName = t0;
var n0 = "ToastDescription",
  pm = y.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e;
    return a.jsx(De.div, { ...r, ref: t });
  });
pm.displayName = n0;
var hm = "ToastAction",
  mm = y.forwardRef((e, t) => {
    const { altText: n, ...r } = e;
    return n.trim()
      ? a.jsx(vm, {
          altText: n,
          asChild: !0,
          children: a.jsx(fu, { ...r, ref: t }),
        })
      : (console.error(
          `Invalid prop \`altText\` supplied to \`${hm}\`. Expected non-empty \`string\`.`,
        ),
        null);
  });
mm.displayName = hm;
var gm = "ToastClose",
  fu = y.forwardRef((e, t) => {
    const { __scopeToast: n, ...r } = e,
      o = Zx(gm, n);
    return a.jsx(vm, {
      asChild: !0,
      children: a.jsx(De.button, {
        type: "button",
        ...r,
        ref: t,
        onClick: we(e.onClick, o.onClose),
      }),
    });
  });
fu.displayName = gm;
var vm = y.forwardRef((e, t) => {
  const { __scopeToast: n, altText: r, ...o } = e;
  return a.jsx(De.div, {
    "data-radix-toast-announce-exclude": "",
    "data-radix-toast-announce-alt": r || void 0,
    ...o,
    ref: t,
  });
});
function ym(e) {
  const t = [];
  return (
    Array.from(e.childNodes).forEach((r) => {
      if (
        (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        o0(r))
      ) {
        const o = r.ariaHidden || r.hidden || r.style.display === "none",
          s = r.dataset.radixToastAnnounceExclude === "";
        if (!o)
          if (s) {
            const i = r.dataset.radixToastAnnounceAlt;
            i && t.push(i);
          } else t.push(...ym(r));
      }
    }),
    t
  );
}
function Fs(e, t, n, { discrete: r }) {
  const o = n.originalEvent.currentTarget,
    s = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
  (t && o.addEventListener(e, t, { once: !0 }),
    r ? tm(o, s) : o.dispatchEvent(s));
}
var Gd = (e, t, n = 0) => {
  const r = Math.abs(e.x),
    o = Math.abs(e.y),
    s = r > o;
  return t === "left" || t === "right" ? s && r > n : !s && o > n;
};
function r0(e = () => {}) {
  const t = Ft(e);
  sr(() => {
    let n = 0,
      r = 0;
    return (
      (n = window.requestAnimationFrame(
        () => (r = window.requestAnimationFrame(t)),
      )),
      () => {
        (window.cancelAnimationFrame(n), window.cancelAnimationFrame(r));
      }
    );
  }, [t]);
}
function o0(e) {
  return e.nodeType === e.ELEMENT_NODE;
}
function s0(e) {
  const t = [],
    n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: (r) => {
        const o = r.tagName === "INPUT" && r.type === "hidden";
        return r.disabled || r.hidden || o
          ? NodeFilter.FILTER_SKIP
          : r.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
      },
    });
  for (; n.nextNode(); ) t.push(n.currentNode);
  return t;
}
function qa(e) {
  const t = document.activeElement;
  return e.some((n) =>
    n === t ? !0 : (n.focus(), document.activeElement !== t),
  );
}
var i0 = am,
  xm = cm,
  wm = dm,
  bm = fm,
  Sm = pm,
  Cm = mm,
  Nm = fu;
function km(e) {
  var t,
    n,
    r = "";
  if (typeof e == "string" || typeof e == "number") r += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++)
        e[t] && (n = km(e[t])) && (r && (r += " "), (r += n));
    } else for (n in e) e[n] && (r && (r += " "), (r += n));
  return r;
}
function jm() {
  for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
    (e = arguments[n]) && (t = km(e)) && (r && (r += " "), (r += t));
  return r;
}
const Kd = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
  Xd = jm,
  pu = (e, t) => (n) => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
      return Xd(
        e,
        n == null ? void 0 : n.class,
        n == null ? void 0 : n.className,
      );
    const { variants: o, defaultVariants: s } = t,
      i = Object.keys(o).map((u) => {
        const p = n == null ? void 0 : n[u],
          f = s == null ? void 0 : s[u];
        if (p === null) return null;
        const d = Kd(p) || Kd(f);
        return o[u][d];
      }),
      l =
        n &&
        Object.entries(n).reduce((u, p) => {
          let [f, d] = p;
          return (d === void 0 || (u[f] = d), u);
        }, {}),
      c =
        t == null || (r = t.compoundVariants) === null || r === void 0
          ? void 0
          : r.reduce((u, p) => {
              let { class: f, className: d, ...w } = p;
              return Object.entries(w).every((b) => {
                let [x, g] = b;
                return Array.isArray(g)
                  ? g.includes({ ...s, ...l }[x])
                  : { ...s, ...l }[x] === g;
              })
                ? [...u, f, d]
                : u;
            }, []);
    return Xd(
      e,
      i,
      c,
      n == null ? void 0 : n.class,
      n == null ? void 0 : n.className,
    );
  };
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const a0 = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  Em = (...e) =>
    e
      .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var l0 = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const c0 = y.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: o = "",
      children: s,
      iconNode: i,
      ...l
    },
    c,
  ) =>
    y.createElement(
      "svg",
      {
        ref: c,
        ...l0,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
        className: Em("lucide", o),
        ...l,
      },
      [
        ...i.map(([u, p]) => y.createElement(u, p)),
        ...(Array.isArray(s) ? s : [s]),
      ],
    ),
);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ot = (e, t) => {
  const n = y.forwardRef(({ className: r, ...o }, s) =>
    y.createElement(c0, {
      ref: s,
      iconNode: t,
      className: Em(`lucide-${a0(e)}`, r),
      ...o,
    }),
  );
  return ((n.displayName = `${e}`), n);
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ct = ot("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const u0 = ot("Award", [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv",
    },
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const d0 = ot("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const f0 = ot("Calculator", [
  [
    "rect",
    { width: "16", height: "20", x: "4", y: "2", rx: "2", key: "1nb95v" },
  ],
  ["line", { x1: "8", x2: "16", y1: "6", y2: "6", key: "x4nwl0" }],
  ["line", { x1: "16", x2: "16", y1: "14", y2: "18", key: "wjye3r" }],
  ["path", { d: "M16 10h.01", key: "1m94wz" }],
  ["path", { d: "M12 10h.01", key: "1nrarc" }],
  ["path", { d: "M8 10h.01", key: "19clt8" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const p0 = ot("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const h0 = ot("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const m0 = ot("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  [
    "path",
    {
      d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
      key: "a6xqqp",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const g0 = ot("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const v0 = ot("RotateCcw", [
  [
    "path",
    { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
  ],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ps = ot("Star", [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s",
    },
  ],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const y0 = ot("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const x0 = ot("Trophy", [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  [
    "path",
    {
      d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",
      key: "1nw9bq",
    },
  ],
  [
    "path",
    {
      d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",
      key: "1np0yb",
    },
  ],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }],
]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const w0 = ot("X", [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ]),
  hu = "-",
  b0 = (e) => {
    const t = C0(e),
      { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
    return {
      getClassGroupId: (i) => {
        const l = i.split(hu);
        return (l[0] === "" && l.length !== 1 && l.shift(), Pm(l, t) || S0(i));
      },
      getConflictingClassGroupIds: (i, l) => {
        const c = n[i] || [];
        return l && r[i] ? [...c, ...r[i]] : c;
      },
    };
  },
  Pm = (e, t) => {
    var i;
    if (e.length === 0) return t.classGroupId;
    const n = e[0],
      r = t.nextPart.get(n),
      o = r ? Pm(e.slice(1), r) : void 0;
    if (o) return o;
    if (t.validators.length === 0) return;
    const s = e.join(hu);
    return (i = t.validators.find(({ validator: l }) => l(s))) == null
      ? void 0
      : i.classGroupId;
  },
  Yd = /^\[(.+)\]$/,
  S0 = (e) => {
    if (Yd.test(e)) {
      const t = Yd.exec(e)[1],
        n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
      if (n) return "arbitrary.." + n;
    }
  },
  C0 = (e) => {
    const { theme: t, prefix: n } = e,
      r = { nextPart: new Map(), validators: [] };
    return (
      k0(Object.entries(e.classGroups), n).forEach(([s, i]) => {
        rc(i, r, s, t);
      }),
      r
    );
  },
  rc = (e, t, n, r) => {
    e.forEach((o) => {
      if (typeof o == "string") {
        const s = o === "" ? t : Zd(t, o);
        s.classGroupId = n;
        return;
      }
      if (typeof o == "function") {
        if (N0(o)) {
          rc(o(r), t, n, r);
          return;
        }
        t.validators.push({ validator: o, classGroupId: n });
        return;
      }
      Object.entries(o).forEach(([s, i]) => {
        rc(i, Zd(t, s), n, r);
      });
    });
  },
  Zd = (e, t) => {
    let n = e;
    return (
      t.split(hu).forEach((r) => {
        (n.nextPart.has(r) ||
          n.nextPart.set(r, { nextPart: new Map(), validators: [] }),
          (n = n.nextPart.get(r)));
      }),
      n
    );
  },
  N0 = (e) => e.isThemeGetter,
  k0 = (e, t) =>
    t
      ? e.map(([n, r]) => {
          const o = r.map((s) =>
            typeof s == "string"
              ? t + s
              : typeof s == "object"
                ? Object.fromEntries(
                    Object.entries(s).map(([i, l]) => [t + i, l]),
                  )
                : s,
          );
          return [n, o];
        })
      : e,
  j0 = (e) => {
    if (e < 1) return { get: () => {}, set: () => {} };
    let t = 0,
      n = new Map(),
      r = new Map();
    const o = (s, i) => {
      (n.set(s, i), t++, t > e && ((t = 0), (r = n), (n = new Map())));
    };
    return {
      get(s) {
        let i = n.get(s);
        if (i !== void 0) return i;
        if ((i = r.get(s)) !== void 0) return (o(s, i), i);
      },
      set(s, i) {
        n.has(s) ? n.set(s, i) : o(s, i);
      },
    };
  },
  Am = "!",
  E0 = (e) => {
    const { separator: t, experimentalParseClassName: n } = e,
      r = t.length === 1,
      o = t[0],
      s = t.length,
      i = (l) => {
        const c = [];
        let u = 0,
          p = 0,
          f;
        for (let g = 0; g < l.length; g++) {
          let h = l[g];
          if (u === 0) {
            if (h === o && (r || l.slice(g, g + s) === t)) {
              (c.push(l.slice(p, g)), (p = g + s));
              continue;
            }
            if (h === "/") {
              f = g;
              continue;
            }
          }
          h === "[" ? u++ : h === "]" && u--;
        }
        const d = c.length === 0 ? l : l.substring(p),
          w = d.startsWith(Am),
          b = w ? d.substring(1) : d,
          x = f && f > p ? f - p : void 0;
        return {
          modifiers: c,
          hasImportantModifier: w,
          baseClassName: b,
          maybePostfixModifierPosition: x,
        };
      };
    return n ? (l) => n({ className: l, parseClassName: i }) : i;
  },
  P0 = (e) => {
    if (e.length <= 1) return e;
    const t = [];
    let n = [];
    return (
      e.forEach((r) => {
        r[0] === "[" ? (t.push(...n.sort(), r), (n = [])) : n.push(r);
      }),
      t.push(...n.sort()),
      t
    );
  },
  A0 = (e) => ({ cache: j0(e.cacheSize), parseClassName: E0(e), ...b0(e) }),
  T0 = /\s+/,
  R0 = (e, t) => {
    const {
        parseClassName: n,
        getClassGroupId: r,
        getConflictingClassGroupIds: o,
      } = t,
      s = [],
      i = e.trim().split(T0);
    let l = "";
    for (let c = i.length - 1; c >= 0; c -= 1) {
      const u = i[c],
        {
          modifiers: p,
          hasImportantModifier: f,
          baseClassName: d,
          maybePostfixModifierPosition: w,
        } = n(u);
      let b = !!w,
        x = r(b ? d.substring(0, w) : d);
      if (!x) {
        if (!b) {
          l = u + (l.length > 0 ? " " + l : l);
          continue;
        }
        if (((x = r(d)), !x)) {
          l = u + (l.length > 0 ? " " + l : l);
          continue;
        }
        b = !1;
      }
      const g = P0(p).join(":"),
        h = f ? g + Am : g,
        m = h + x;
      if (s.includes(m)) continue;
      s.push(m);
      const v = o(x, b);
      for (let S = 0; S < v.length; ++S) {
        const C = v[S];
        s.push(h + C);
      }
      l = u + (l.length > 0 ? " " + l : l);
    }
    return l;
  };
function M0() {
  let e = 0,
    t,
    n,
    r = "";
  for (; e < arguments.length; )
    (t = arguments[e++]) && (n = Tm(t)) && (r && (r += " "), (r += n));
  return r;
}
const Tm = (e) => {
  if (typeof e == "string") return e;
  let t,
    n = "";
  for (let r = 0; r < e.length; r++)
    e[r] && (t = Tm(e[r])) && (n && (n += " "), (n += t));
  return n;
};
function O0(e, ...t) {
  let n,
    r,
    o,
    s = i;
  function i(c) {
    const u = t.reduce((p, f) => f(p), e());
    return ((n = A0(u)), (r = n.cache.get), (o = n.cache.set), (s = l), l(c));
  }
  function l(c) {
    const u = r(c);
    if (u) return u;
    const p = R0(c, n);
    return (o(c, p), p);
  }
  return function () {
    return s(M0.apply(null, arguments));
  };
}
const ae = (e) => {
    const t = (n) => n[e] || [];
    return ((t.isThemeGetter = !0), t);
  },
  Rm = /^\[(?:([a-z-]+):)?(.+)\]$/i,
  I0 = /^\d+\/\d+$/,
  D0 = new Set(["px", "full", "screen"]),
  L0 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
  _0 =
    /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
  F0 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
  z0 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
  $0 =
    /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
  Ut = (e) => Ir(e) || D0.has(e) || I0.test(e),
  cn = (e) => oo(e, "length", G0),
  Ir = (e) => !!e && !Number.isNaN(Number(e)),
  Qa = (e) => oo(e, "number", Ir),
  yo = (e) => !!e && Number.isInteger(Number(e)),
  U0 = (e) => e.endsWith("%") && Ir(e.slice(0, -1)),
  H = (e) => Rm.test(e),
  un = (e) => L0.test(e),
  W0 = new Set(["length", "size", "percentage"]),
  B0 = (e) => oo(e, W0, Mm),
  H0 = (e) => oo(e, "position", Mm),
  V0 = new Set(["image", "url"]),
  q0 = (e) => oo(e, V0, X0),
  Q0 = (e) => oo(e, "", K0),
  xo = () => !0,
  oo = (e, t, n) => {
    const r = Rm.exec(e);
    return r
      ? r[1]
        ? typeof t == "string"
          ? r[1] === t
          : t.has(r[1])
        : n(r[2])
      : !1;
  },
  G0 = (e) => _0.test(e) && !F0.test(e),
  Mm = () => !1,
  K0 = (e) => z0.test(e),
  X0 = (e) => $0.test(e),
  Y0 = () => {
    const e = ae("colors"),
      t = ae("spacing"),
      n = ae("blur"),
      r = ae("brightness"),
      o = ae("borderColor"),
      s = ae("borderRadius"),
      i = ae("borderSpacing"),
      l = ae("borderWidth"),
      c = ae("contrast"),
      u = ae("grayscale"),
      p = ae("hueRotate"),
      f = ae("invert"),
      d = ae("gap"),
      w = ae("gradientColorStops"),
      b = ae("gradientColorStopPositions"),
      x = ae("inset"),
      g = ae("margin"),
      h = ae("opacity"),
      m = ae("padding"),
      v = ae("saturate"),
      S = ae("scale"),
      C = ae("sepia"),
      N = ae("skew"),
      k = ae("space"),
      E = ae("translate"),
      D = () => ["auto", "contain", "none"],
      T = () => ["auto", "hidden", "clip", "visible", "scroll"],
      _ = () => ["auto", H, t],
      F = () => [H, t],
      q = () => ["", Ut, cn],
      O = () => ["auto", Ir, H],
      Q = () => [
        "bottom",
        "center",
        "left",
        "left-bottom",
        "left-top",
        "right",
        "right-bottom",
        "right-top",
        "top",
      ],
      U = () => ["solid", "dashed", "dotted", "double", "none"],
      G = () => [
        "normal",
        "multiply",
        "screen",
        "overlay",
        "darken",
        "lighten",
        "color-dodge",
        "color-burn",
        "hard-light",
        "soft-light",
        "difference",
        "exclusion",
        "hue",
        "saturation",
        "color",
        "luminosity",
      ],
      j = () => [
        "start",
        "end",
        "center",
        "between",
        "around",
        "evenly",
        "stretch",
      ],
      R = () => ["", "0", H],
      z = () => [
        "auto",
        "avoid",
        "all",
        "avoid-page",
        "page",
        "left",
        "right",
        "column",
      ],
      L = () => [Ir, H];
    return {
      cacheSize: 500,
      separator: ":",
      theme: {
        colors: [xo],
        spacing: [Ut, cn],
        blur: ["none", "", un, H],
        brightness: L(),
        borderColor: [e],
        borderRadius: ["none", "", "full", un, H],
        borderSpacing: F(),
        borderWidth: q(),
        contrast: L(),
        grayscale: R(),
        hueRotate: L(),
        invert: R(),
        gap: F(),
        gradientColorStops: [e],
        gradientColorStopPositions: [U0, cn],
        inset: _(),
        margin: _(),
        opacity: L(),
        padding: F(),
        saturate: L(),
        scale: L(),
        sepia: R(),
        skew: L(),
        space: F(),
        translate: F(),
      },
      classGroups: {
        aspect: [{ aspect: ["auto", "square", "video", H] }],
        container: ["container"],
        columns: [{ columns: [un] }],
        "break-after": [{ "break-after": z() }],
        "break-before": [{ "break-before": z() }],
        "break-inside": [
          { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
        ],
        "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
        box: [{ box: ["border", "content"] }],
        display: [
          "block",
          "inline-block",
          "inline",
          "flex",
          "inline-flex",
          "table",
          "inline-table",
          "table-caption",
          "table-cell",
          "table-column",
          "table-column-group",
          "table-footer-group",
          "table-header-group",
          "table-row-group",
          "table-row",
          "flow-root",
          "grid",
          "inline-grid",
          "contents",
          "list-item",
          "hidden",
        ],
        float: [{ float: ["right", "left", "none", "start", "end"] }],
        clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [
          { object: ["contain", "cover", "fill", "none", "scale-down"] },
        ],
        "object-position": [{ object: [...Q(), H] }],
        overflow: [{ overflow: T() }],
        "overflow-x": [{ "overflow-x": T() }],
        "overflow-y": [{ "overflow-y": T() }],
        overscroll: [{ overscroll: D() }],
        "overscroll-x": [{ "overscroll-x": D() }],
        "overscroll-y": [{ "overscroll-y": D() }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{ inset: [x] }],
        "inset-x": [{ "inset-x": [x] }],
        "inset-y": [{ "inset-y": [x] }],
        start: [{ start: [x] }],
        end: [{ end: [x] }],
        top: [{ top: [x] }],
        right: [{ right: [x] }],
        bottom: [{ bottom: [x] }],
        left: [{ left: [x] }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{ z: ["auto", yo, H] }],
        basis: [{ basis: _() }],
        "flex-direction": [
          { flex: ["row", "row-reverse", "col", "col-reverse"] },
        ],
        "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
        flex: [{ flex: ["1", "auto", "initial", "none", H] }],
        grow: [{ grow: R() }],
        shrink: [{ shrink: R() }],
        order: [{ order: ["first", "last", "none", yo, H] }],
        "grid-cols": [{ "grid-cols": [xo] }],
        "col-start-end": [{ col: ["auto", { span: ["full", yo, H] }, H] }],
        "col-start": [{ "col-start": O() }],
        "col-end": [{ "col-end": O() }],
        "grid-rows": [{ "grid-rows": [xo] }],
        "row-start-end": [{ row: ["auto", { span: [yo, H] }, H] }],
        "row-start": [{ "row-start": O() }],
        "row-end": [{ "row-end": O() }],
        "grid-flow": [
          { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
        ],
        "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", H] }],
        "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", H] }],
        gap: [{ gap: [d] }],
        "gap-x": [{ "gap-x": [d] }],
        "gap-y": [{ "gap-y": [d] }],
        "justify-content": [{ justify: ["normal", ...j()] }],
        "justify-items": [
          { "justify-items": ["start", "end", "center", "stretch"] },
        ],
        "justify-self": [
          { "justify-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        "align-content": [{ content: ["normal", ...j(), "baseline"] }],
        "align-items": [
          { items: ["start", "end", "center", "baseline", "stretch"] },
        ],
        "align-self": [
          { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
        ],
        "place-content": [{ "place-content": [...j(), "baseline"] }],
        "place-items": [
          { "place-items": ["start", "end", "center", "baseline", "stretch"] },
        ],
        "place-self": [
          { "place-self": ["auto", "start", "end", "center", "stretch"] },
        ],
        p: [{ p: [m] }],
        px: [{ px: [m] }],
        py: [{ py: [m] }],
        ps: [{ ps: [m] }],
        pe: [{ pe: [m] }],
        pt: [{ pt: [m] }],
        pr: [{ pr: [m] }],
        pb: [{ pb: [m] }],
        pl: [{ pl: [m] }],
        m: [{ m: [g] }],
        mx: [{ mx: [g] }],
        my: [{ my: [g] }],
        ms: [{ ms: [g] }],
        me: [{ me: [g] }],
        mt: [{ mt: [g] }],
        mr: [{ mr: [g] }],
        mb: [{ mb: [g] }],
        ml: [{ ml: [g] }],
        "space-x": [{ "space-x": [k] }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{ "space-y": [k] }],
        "space-y-reverse": ["space-y-reverse"],
        w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", H, t] }],
        "min-w": [{ "min-w": [H, t, "min", "max", "fit"] }],
        "max-w": [
          {
            "max-w": [
              H,
              t,
              "none",
              "full",
              "min",
              "max",
              "fit",
              "prose",
              { screen: [un] },
              un,
            ],
          },
        ],
        h: [{ h: [H, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
        "min-h": [
          { "min-h": [H, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        "max-h": [
          { "max-h": [H, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
        ],
        size: [{ size: [H, t, "auto", "min", "max", "fit"] }],
        "font-size": [{ text: ["base", un, cn] }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [
          {
            font: [
              "thin",
              "extralight",
              "light",
              "normal",
              "medium",
              "semibold",
              "bold",
              "extrabold",
              "black",
              Qa,
            ],
          },
        ],
        "font-family": [{ font: [xo] }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractons"],
        tracking: [
          {
            tracking: [
              "tighter",
              "tight",
              "normal",
              "wide",
              "wider",
              "widest",
              H,
            ],
          },
        ],
        "line-clamp": [{ "line-clamp": ["none", Ir, Qa] }],
        leading: [
          {
            leading: [
              "none",
              "tight",
              "snug",
              "normal",
              "relaxed",
              "loose",
              Ut,
              H,
            ],
          },
        ],
        "list-image": [{ "list-image": ["none", H] }],
        "list-style-type": [{ list: ["none", "disc", "decimal", H] }],
        "list-style-position": [{ list: ["inside", "outside"] }],
        "placeholder-color": [{ placeholder: [e] }],
        "placeholder-opacity": [{ "placeholder-opacity": [h] }],
        "text-alignment": [
          { text: ["left", "center", "right", "justify", "start", "end"] },
        ],
        "text-color": [{ text: [e] }],
        "text-opacity": [{ "text-opacity": [h] }],
        "text-decoration": [
          "underline",
          "overline",
          "line-through",
          "no-underline",
        ],
        "text-decoration-style": [{ decoration: [...U(), "wavy"] }],
        "text-decoration-thickness": [
          { decoration: ["auto", "from-font", Ut, cn] },
        ],
        "underline-offset": [{ "underline-offset": ["auto", Ut, H] }],
        "text-decoration-color": [{ decoration: [e] }],
        "text-transform": [
          "uppercase",
          "lowercase",
          "capitalize",
          "normal-case",
        ],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
        indent: [{ indent: F() }],
        "vertical-align": [
          {
            align: [
              "baseline",
              "top",
              "middle",
              "bottom",
              "text-top",
              "text-bottom",
              "sub",
              "super",
              H,
            ],
          },
        ],
        whitespace: [
          {
            whitespace: [
              "normal",
              "nowrap",
              "pre",
              "pre-line",
              "pre-wrap",
              "break-spaces",
            ],
          },
        ],
        break: [{ break: ["normal", "words", "all", "keep"] }],
        hyphens: [{ hyphens: ["none", "manual", "auto"] }],
        content: [{ content: ["none", H] }],
        "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
        "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
        "bg-opacity": [{ "bg-opacity": [h] }],
        "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
        "bg-position": [{ bg: [...Q(), H0] }],
        "bg-repeat": [
          { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
        ],
        "bg-size": [{ bg: ["auto", "cover", "contain", B0] }],
        "bg-image": [
          {
            bg: [
              "none",
              { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
              q0,
            ],
          },
        ],
        "bg-color": [{ bg: [e] }],
        "gradient-from-pos": [{ from: [b] }],
        "gradient-via-pos": [{ via: [b] }],
        "gradient-to-pos": [{ to: [b] }],
        "gradient-from": [{ from: [w] }],
        "gradient-via": [{ via: [w] }],
        "gradient-to": [{ to: [w] }],
        rounded: [{ rounded: [s] }],
        "rounded-s": [{ "rounded-s": [s] }],
        "rounded-e": [{ "rounded-e": [s] }],
        "rounded-t": [{ "rounded-t": [s] }],
        "rounded-r": [{ "rounded-r": [s] }],
        "rounded-b": [{ "rounded-b": [s] }],
        "rounded-l": [{ "rounded-l": [s] }],
        "rounded-ss": [{ "rounded-ss": [s] }],
        "rounded-se": [{ "rounded-se": [s] }],
        "rounded-ee": [{ "rounded-ee": [s] }],
        "rounded-es": [{ "rounded-es": [s] }],
        "rounded-tl": [{ "rounded-tl": [s] }],
        "rounded-tr": [{ "rounded-tr": [s] }],
        "rounded-br": [{ "rounded-br": [s] }],
        "rounded-bl": [{ "rounded-bl": [s] }],
        "border-w": [{ border: [l] }],
        "border-w-x": [{ "border-x": [l] }],
        "border-w-y": [{ "border-y": [l] }],
        "border-w-s": [{ "border-s": [l] }],
        "border-w-e": [{ "border-e": [l] }],
        "border-w-t": [{ "border-t": [l] }],
        "border-w-r": [{ "border-r": [l] }],
        "border-w-b": [{ "border-b": [l] }],
        "border-w-l": [{ "border-l": [l] }],
        "border-opacity": [{ "border-opacity": [h] }],
        "border-style": [{ border: [...U(), "hidden"] }],
        "divide-x": [{ "divide-x": [l] }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{ "divide-y": [l] }],
        "divide-y-reverse": ["divide-y-reverse"],
        "divide-opacity": [{ "divide-opacity": [h] }],
        "divide-style": [{ divide: U() }],
        "border-color": [{ border: [o] }],
        "border-color-x": [{ "border-x": [o] }],
        "border-color-y": [{ "border-y": [o] }],
        "border-color-s": [{ "border-s": [o] }],
        "border-color-e": [{ "border-e": [o] }],
        "border-color-t": [{ "border-t": [o] }],
        "border-color-r": [{ "border-r": [o] }],
        "border-color-b": [{ "border-b": [o] }],
        "border-color-l": [{ "border-l": [o] }],
        "divide-color": [{ divide: [o] }],
        "outline-style": [{ outline: ["", ...U()] }],
        "outline-offset": [{ "outline-offset": [Ut, H] }],
        "outline-w": [{ outline: [Ut, cn] }],
        "outline-color": [{ outline: [e] }],
        "ring-w": [{ ring: q() }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{ ring: [e] }],
        "ring-opacity": [{ "ring-opacity": [h] }],
        "ring-offset-w": [{ "ring-offset": [Ut, cn] }],
        "ring-offset-color": [{ "ring-offset": [e] }],
        shadow: [{ shadow: ["", "inner", "none", un, Q0] }],
        "shadow-color": [{ shadow: [xo] }],
        opacity: [{ opacity: [h] }],
        "mix-blend": [{ "mix-blend": [...G(), "plus-lighter", "plus-darker"] }],
        "bg-blend": [{ "bg-blend": G() }],
        filter: [{ filter: ["", "none"] }],
        blur: [{ blur: [n] }],
        brightness: [{ brightness: [r] }],
        contrast: [{ contrast: [c] }],
        "drop-shadow": [{ "drop-shadow": ["", "none", un, H] }],
        grayscale: [{ grayscale: [u] }],
        "hue-rotate": [{ "hue-rotate": [p] }],
        invert: [{ invert: [f] }],
        saturate: [{ saturate: [v] }],
        sepia: [{ sepia: [C] }],
        "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
        "backdrop-blur": [{ "backdrop-blur": [n] }],
        "backdrop-brightness": [{ "backdrop-brightness": [r] }],
        "backdrop-contrast": [{ "backdrop-contrast": [c] }],
        "backdrop-grayscale": [{ "backdrop-grayscale": [u] }],
        "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [p] }],
        "backdrop-invert": [{ "backdrop-invert": [f] }],
        "backdrop-opacity": [{ "backdrop-opacity": [h] }],
        "backdrop-saturate": [{ "backdrop-saturate": [v] }],
        "backdrop-sepia": [{ "backdrop-sepia": [C] }],
        "border-collapse": [{ border: ["collapse", "separate"] }],
        "border-spacing": [{ "border-spacing": [i] }],
        "border-spacing-x": [{ "border-spacing-x": [i] }],
        "border-spacing-y": [{ "border-spacing-y": [i] }],
        "table-layout": [{ table: ["auto", "fixed"] }],
        caption: [{ caption: ["top", "bottom"] }],
        transition: [
          {
            transition: [
              "none",
              "all",
              "",
              "colors",
              "opacity",
              "shadow",
              "transform",
              H,
            ],
          },
        ],
        duration: [{ duration: L() }],
        ease: [{ ease: ["linear", "in", "out", "in-out", H] }],
        delay: [{ delay: L() }],
        animate: [{ animate: ["none", "spin", "ping", "pulse", "bounce", H] }],
        transform: [{ transform: ["", "gpu", "none"] }],
        scale: [{ scale: [S] }],
        "scale-x": [{ "scale-x": [S] }],
        "scale-y": [{ "scale-y": [S] }],
        rotate: [{ rotate: [yo, H] }],
        "translate-x": [{ "translate-x": [E] }],
        "translate-y": [{ "translate-y": [E] }],
        "skew-x": [{ "skew-x": [N] }],
        "skew-y": [{ "skew-y": [N] }],
        "transform-origin": [
          {
            origin: [
              "center",
              "top",
              "top-right",
              "right",
              "bottom-right",
              "bottom",
              "bottom-left",
              "left",
              "top-left",
              H,
            ],
          },
        ],
        accent: [{ accent: ["auto", e] }],
        appearance: [{ appearance: ["none", "auto"] }],
        cursor: [
          {
            cursor: [
              "auto",
              "default",
              "pointer",
              "wait",
              "text",
              "move",
              "help",
              "not-allowed",
              "none",
              "context-menu",
              "progress",
              "cell",
              "crosshair",
              "vertical-text",
              "alias",
              "copy",
              "no-drop",
              "grab",
              "grabbing",
              "all-scroll",
              "col-resize",
              "row-resize",
              "n-resize",
              "e-resize",
              "s-resize",
              "w-resize",
              "ne-resize",
              "nw-resize",
              "se-resize",
              "sw-resize",
              "ew-resize",
              "ns-resize",
              "nesw-resize",
              "nwse-resize",
              "zoom-in",
              "zoom-out",
              H,
            ],
          },
        ],
        "caret-color": [{ caret: [e] }],
        "pointer-events": [{ "pointer-events": ["none", "auto"] }],
        resize: [{ resize: ["none", "y", "x", ""] }],
        "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
        "scroll-m": [{ "scroll-m": F() }],
        "scroll-mx": [{ "scroll-mx": F() }],
        "scroll-my": [{ "scroll-my": F() }],
        "scroll-ms": [{ "scroll-ms": F() }],
        "scroll-me": [{ "scroll-me": F() }],
        "scroll-mt": [{ "scroll-mt": F() }],
        "scroll-mr": [{ "scroll-mr": F() }],
        "scroll-mb": [{ "scroll-mb": F() }],
        "scroll-ml": [{ "scroll-ml": F() }],
        "scroll-p": [{ "scroll-p": F() }],
        "scroll-px": [{ "scroll-px": F() }],
        "scroll-py": [{ "scroll-py": F() }],
        "scroll-ps": [{ "scroll-ps": F() }],
        "scroll-pe": [{ "scroll-pe": F() }],
        "scroll-pt": [{ "scroll-pt": F() }],
        "scroll-pr": [{ "scroll-pr": F() }],
        "scroll-pb": [{ "scroll-pb": F() }],
        "scroll-pl": [{ "scroll-pl": F() }],
        "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
        "snap-stop": [{ snap: ["normal", "always"] }],
        "snap-type": [{ snap: ["none", "x", "y", "both"] }],
        "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
        touch: [{ touch: ["auto", "none", "manipulation"] }],
        "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
        "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{ select: ["none", "text", "all", "auto"] }],
        "will-change": [
          { "will-change": ["auto", "scroll", "contents", "transform", H] },
        ],
        fill: [{ fill: [e, "none"] }],
        "stroke-w": [{ stroke: [Ut, cn, Qa] }],
        stroke: [{ stroke: [e, "none"] }],
        sr: ["sr-only", "not-sr-only"],
        "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: [
          "inset-x",
          "inset-y",
          "start",
          "end",
          "top",
          "right",
          "bottom",
          "left",
        ],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": [
          "fvn-ordinal",
          "fvn-slashed-zero",
          "fvn-figure",
          "fvn-spacing",
          "fvn-fraction",
        ],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: [
          "rounded-s",
          "rounded-e",
          "rounded-t",
          "rounded-r",
          "rounded-b",
          "rounded-l",
          "rounded-ss",
          "rounded-se",
          "rounded-ee",
          "rounded-es",
          "rounded-tl",
          "rounded-tr",
          "rounded-br",
          "rounded-bl",
        ],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": [
          "border-w-s",
          "border-w-e",
          "border-w-t",
          "border-w-r",
          "border-w-b",
          "border-w-l",
        ],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": [
          "border-color-s",
          "border-color-e",
          "border-color-t",
          "border-color-r",
          "border-color-b",
          "border-color-l",
        ],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        "scroll-m": [
          "scroll-mx",
          "scroll-my",
          "scroll-ms",
          "scroll-me",
          "scroll-mt",
          "scroll-mr",
          "scroll-mb",
          "scroll-ml",
        ],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": [
          "scroll-px",
          "scroll-py",
          "scroll-ps",
          "scroll-pe",
          "scroll-pt",
          "scroll-pr",
          "scroll-pb",
          "scroll-pl",
        ],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"],
      },
      conflictingClassGroupModifiers: { "font-size": ["leading"] },
    };
  },
  Z0 = O0(Y0);
function re(...e) {
  return Z0(jm(e));
}
const J0 = i0,
  Om = y.forwardRef(({ className: e, ...t }, n) =>
    a.jsx(xm, {
      ref: n,
      className: re(
        "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
        e,
      ),
      ...t,
    }),
  );
Om.displayName = xm.displayName;
const ew = pu(
    "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
    {
      variants: {
        variant: {
          default: "border bg-background text-foreground",
          destructive:
            "destructive group border-destructive bg-destructive text-destructive-foreground",
        },
      },
      defaultVariants: { variant: "default" },
    },
  ),
  Im = y.forwardRef(({ className: e, variant: t, ...n }, r) =>
    a.jsx(wm, { ref: r, className: re(ew({ variant: t }), e), ...n }),
  );
Im.displayName = wm.displayName;
const tw = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx(Cm, {
    ref: n,
    className: re(
      "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive",
      e,
    ),
    ...t,
  }),
);
tw.displayName = Cm.displayName;
const Dm = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx(Nm, {
    ref: n,
    className: re(
      "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
      e,
    ),
    "toast-close": "",
    ...t,
    children: a.jsx(w0, { className: "h-4 w-4" }),
  }),
);
Dm.displayName = Nm.displayName;
const Lm = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx(bm, { ref: n, className: re("text-sm font-semibold", e), ...t }),
);
Lm.displayName = bm.displayName;
const _m = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx(Sm, { ref: n, className: re("text-sm opacity-90", e), ...t }),
);
_m.displayName = Sm.displayName;
function nw() {
  const { toasts: e } = ro();
  return a.jsxs(J0, {
    children: [
      e.map(function ({ id: t, title: n, description: r, action: o, ...s }) {
        return a.jsxs(
          Im,
          {
            ...s,
            children: [
              a.jsxs("div", {
                className: "grid gap-1",
                children: [
                  n && a.jsx(Lm, { children: n }),
                  r && a.jsx(_m, { children: r }),
                ],
              }),
              o,
              a.jsx(Dm, {}),
            ],
          },
          t,
        );
      }),
      a.jsx(Om, {}),
    ],
  });
}
var Jd = ["light", "dark"],
  rw = "(prefers-color-scheme: dark)",
  ow = y.createContext(void 0),
  sw = { setTheme: (e) => {}, themes: [] },
  iw = () => {
    var e;
    return (e = y.useContext(ow)) != null ? e : sw;
  };
y.memo(
  ({
    forcedTheme: e,
    storageKey: t,
    attribute: n,
    enableSystem: r,
    enableColorScheme: o,
    defaultTheme: s,
    value: i,
    attrs: l,
    nonce: c,
  }) => {
    let u = s === "system",
      p =
        n === "class"
          ? `var d=document.documentElement,c=d.classList;${`c.remove(${l.map((b) => `'${b}'`).join(",")})`};`
          : `var d=document.documentElement,n='${n}',s='setAttribute';`,
      f = o
        ? Jd.includes(s) && s
          ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${s}'`
          : "if(e==='light'||e==='dark')d.style.colorScheme=e"
        : "",
      d = (b, x = !1, g = !0) => {
        let h = i ? i[b] : b,
          m = x ? b + "|| ''" : `'${h}'`,
          v = "";
        return (
          o &&
            g &&
            !x &&
            Jd.includes(b) &&
            (v += `d.style.colorScheme = '${b}';`),
          n === "class"
            ? x || h
              ? (v += `c.add(${m})`)
              : (v += "null")
            : h && (v += `d[s](n,${m})`),
          v
        );
      },
      w = e
        ? `!function(){${p}${d(e)}}()`
        : r
          ? `!function(){try{${p}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${rw}',m=window.matchMedia(t);if(m.media!==t||m.matches){${d("dark")}}else{${d("light")}}}else if(e){${i ? `var x=${JSON.stringify(i)};` : ""}${d(i ? "x[e]" : "e", !0)}}${u ? "" : "else{" + d(s, !1, !1) + "}"}${f}}catch(e){}}()`
          : `!function(){try{${p}var e=localStorage.getItem('${t}');if(e){${i ? `var x=${JSON.stringify(i)};` : ""}${d(i ? "x[e]" : "e", !0)}}else{${d(s, !1, !1)};}${f}}catch(t){}}();`;
    return y.createElement("script", {
      nonce: c,
      dangerouslySetInnerHTML: { __html: w },
    });
  },
);
var aw = (e) => {
    switch (e) {
      case "success":
        return uw;
      case "info":
        return fw;
      case "warning":
        return dw;
      case "error":
        return pw;
      default:
        return null;
    }
  },
  lw = Array(12).fill(0),
  cw = ({ visible: e }) =>
    M.createElement(
      "div",
      { className: "sonner-loading-wrapper", "data-visible": e },
      M.createElement(
        "div",
        { className: "sonner-spinner" },
        lw.map((t, n) =>
          M.createElement("div", {
            className: "sonner-loading-bar",
            key: `spinner-bar-${n}`,
          }),
        ),
      ),
    ),
  uw = M.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    M.createElement("path", {
      fillRule: "evenodd",
      d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
      clipRule: "evenodd",
    }),
  ),
  dw = M.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 24 24",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    M.createElement("path", {
      fillRule: "evenodd",
      d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
      clipRule: "evenodd",
    }),
  ),
  fw = M.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    M.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
      clipRule: "evenodd",
    }),
  ),
  pw = M.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 20 20",
      fill: "currentColor",
      height: "20",
      width: "20",
    },
    M.createElement("path", {
      fillRule: "evenodd",
      d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
      clipRule: "evenodd",
    }),
  ),
  hw = () => {
    let [e, t] = M.useState(document.hidden);
    return (
      M.useEffect(() => {
        let n = () => {
          t(document.hidden);
        };
        return (
          document.addEventListener("visibilitychange", n),
          () => window.removeEventListener("visibilitychange", n)
        );
      }, []),
      e
    );
  },
  oc = 1,
  mw = class {
    constructor() {
      ((this.subscribe = (e) => (
        this.subscribers.push(e),
        () => {
          let t = this.subscribers.indexOf(e);
          this.subscribers.splice(t, 1);
        }
      )),
        (this.publish = (e) => {
          this.subscribers.forEach((t) => t(e));
        }),
        (this.addToast = (e) => {
          (this.publish(e), (this.toasts = [...this.toasts, e]));
        }),
        (this.create = (e) => {
          var t;
          let { message: n, ...r } = e,
            o =
              typeof (e == null ? void 0 : e.id) == "number" ||
              ((t = e.id) == null ? void 0 : t.length) > 0
                ? e.id
                : oc++,
            s = this.toasts.find((l) => l.id === o),
            i = e.dismissible === void 0 ? !0 : e.dismissible;
          return (
            s
              ? (this.toasts = this.toasts.map((l) =>
                  l.id === o
                    ? (this.publish({ ...l, ...e, id: o, title: n }),
                      { ...l, ...e, id: o, dismissible: i, title: n })
                    : l,
                ))
              : this.addToast({ title: n, ...r, dismissible: i, id: o }),
            o
          );
        }),
        (this.dismiss = (e) => (
          e ||
            this.toasts.forEach((t) => {
              this.subscribers.forEach((n) => n({ id: t.id, dismiss: !0 }));
            }),
          this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
          e
        )),
        (this.message = (e, t) => this.create({ ...t, message: e })),
        (this.error = (e, t) =>
          this.create({ ...t, message: e, type: "error" })),
        (this.success = (e, t) =>
          this.create({ ...t, type: "success", message: e })),
        (this.info = (e, t) => this.create({ ...t, type: "info", message: e })),
        (this.warning = (e, t) =>
          this.create({ ...t, type: "warning", message: e })),
        (this.loading = (e, t) =>
          this.create({ ...t, type: "loading", message: e })),
        (this.promise = (e, t) => {
          if (!t) return;
          let n;
          t.loading !== void 0 &&
            (n = this.create({
              ...t,
              promise: e,
              type: "loading",
              message: t.loading,
              description:
                typeof t.description != "function" ? t.description : void 0,
            }));
          let r = e instanceof Promise ? e : e(),
            o = n !== void 0;
          return (
            r
              .then(async (s) => {
                if (vw(s) && !s.ok) {
                  o = !1;
                  let i =
                      typeof t.error == "function"
                        ? await t.error(`HTTP error! status: ${s.status}`)
                        : t.error,
                    l =
                      typeof t.description == "function"
                        ? await t.description(`HTTP error! status: ${s.status}`)
                        : t.description;
                  this.create({
                    id: n,
                    type: "error",
                    message: i,
                    description: l,
                  });
                } else if (t.success !== void 0) {
                  o = !1;
                  let i =
                      typeof t.success == "function"
                        ? await t.success(s)
                        : t.success,
                    l =
                      typeof t.description == "function"
                        ? await t.description(s)
                        : t.description;
                  this.create({
                    id: n,
                    type: "success",
                    message: i,
                    description: l,
                  });
                }
              })
              .catch(async (s) => {
                if (t.error !== void 0) {
                  o = !1;
                  let i =
                      typeof t.error == "function" ? await t.error(s) : t.error,
                    l =
                      typeof t.description == "function"
                        ? await t.description(s)
                        : t.description;
                  this.create({
                    id: n,
                    type: "error",
                    message: i,
                    description: l,
                  });
                }
              })
              .finally(() => {
                var s;
                (o && (this.dismiss(n), (n = void 0)),
                  (s = t.finally) == null || s.call(t));
              }),
            n
          );
        }),
        (this.custom = (e, t) => {
          let n = (t == null ? void 0 : t.id) || oc++;
          return (this.create({ jsx: e(n), id: n, ...t }), n);
        }),
        (this.subscribers = []),
        (this.toasts = []));
    }
  },
  Ke = new mw(),
  gw = (e, t) => {
    let n = (t == null ? void 0 : t.id) || oc++;
    return (Ke.addToast({ title: e, ...t, id: n }), n);
  },
  vw = (e) =>
    e &&
    typeof e == "object" &&
    "ok" in e &&
    typeof e.ok == "boolean" &&
    "status" in e &&
    typeof e.status == "number",
  yw = gw,
  xw = () => Ke.toasts;
Object.assign(
  yw,
  {
    success: Ke.success,
    info: Ke.info,
    warning: Ke.warning,
    error: Ke.error,
    custom: Ke.custom,
    message: Ke.message,
    promise: Ke.promise,
    dismiss: Ke.dismiss,
    loading: Ke.loading,
  },
  { getHistory: xw },
);
function ww(e, { insertAt: t } = {}) {
  if (typeof document > "u") return;
  let n = document.head || document.getElementsByTagName("head")[0],
    r = document.createElement("style");
  ((r.type = "text/css"),
    t === "top" && n.firstChild
      ? n.insertBefore(r, n.firstChild)
      : n.appendChild(r),
    r.styleSheet
      ? (r.styleSheet.cssText = e)
      : r.appendChild(document.createTextNode(e)));
}
ww(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999}:where([data-sonner-toaster][data-x-position="right"]){right:max(var(--offset),env(safe-area-inset-right))}:where([data-sonner-toaster][data-x-position="left"]){left:max(var(--offset),env(safe-area-inset-left))}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:max(var(--offset),env(safe-area-inset-top))}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:max(var(--offset),env(safe-area-inset-bottom))}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;background:var(--gray1);color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:0;right:0;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount, 0px));transition:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation:swipe-out .2s ease-out forwards}@keyframes swipe-out{0%{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount)));opacity:1}to{transform:translateY(calc(var(--lift) * var(--offset) + var(--swipe-amount) + var(--lift) * -100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;--mobile-offset: 16px;right:var(--mobile-offset);left:var(--mobile-offset);width:100%}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset)}[data-sonner-toaster][data-y-position=bottom]{bottom:20px}[data-sonner-toaster][data-y-position=top]{top:20px}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset);right:var(--mobile-offset);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function zs(e) {
  return e.label !== void 0;
}
var bw = 3,
  Sw = "32px",
  Cw = 4e3,
  Nw = 356,
  kw = 14,
  jw = 20,
  Ew = 200;
function Pw(...e) {
  return e.filter(Boolean).join(" ");
}
var Aw = (e) => {
  var t, n, r, o, s, i, l, c, u, p;
  let {
      invert: f,
      toast: d,
      unstyled: w,
      interacting: b,
      setHeights: x,
      visibleToasts: g,
      heights: h,
      index: m,
      toasts: v,
      expanded: S,
      removeToast: C,
      defaultRichColors: N,
      closeButton: k,
      style: E,
      cancelButtonStyle: D,
      actionButtonStyle: T,
      className: _ = "",
      descriptionClassName: F = "",
      duration: q,
      position: O,
      gap: Q,
      loadingIcon: U,
      expandByDefault: G,
      classNames: j,
      icons: R,
      closeButtonAriaLabel: z = "Close toast",
      pauseWhenPageIsHidden: L,
      cn: $,
    } = e,
    [X, de] = M.useState(!1),
    [Qe, te] = M.useState(!1),
    [ft, nn] = M.useState(!1),
    [rn, on] = M.useState(!1),
    [ms, dr] = M.useState(0),
    [Un, lo] = M.useState(0),
    gs = M.useRef(null),
    sn = M.useRef(null),
    pa = m === 0,
    ha = m + 1 <= g,
    ke = d.type,
    fr = d.dismissible !== !1,
    Mg = d.className || "",
    Og = d.descriptionClassName || "",
    vs = M.useMemo(
      () => h.findIndex((B) => B.toastId === d.id) || 0,
      [h, d.id],
    ),
    Ig = M.useMemo(() => {
      var B;
      return (B = d.closeButton) != null ? B : k;
    }, [d.closeButton, k]),
    Tu = M.useMemo(() => d.duration || q || Cw, [d.duration, q]),
    ma = M.useRef(0),
    pr = M.useRef(0),
    Ru = M.useRef(0),
    hr = M.useRef(null),
    [Mu, Dg] = O.split("-"),
    Ou = M.useMemo(
      () => h.reduce((B, ie, oe) => (oe >= vs ? B : B + ie.height), 0),
      [h, vs],
    ),
    Iu = hw(),
    Lg = d.invert || f,
    ga = ke === "loading";
  ((pr.current = M.useMemo(() => vs * Q + Ou, [vs, Ou])),
    M.useEffect(() => {
      de(!0);
    }, []),
    M.useLayoutEffect(() => {
      if (!X) return;
      let B = sn.current,
        ie = B.style.height;
      B.style.height = "auto";
      let oe = B.getBoundingClientRect().height;
      ((B.style.height = ie),
        lo(oe),
        x((Et) =>
          Et.find((Pt) => Pt.toastId === d.id)
            ? Et.map((Pt) => (Pt.toastId === d.id ? { ...Pt, height: oe } : Pt))
            : [{ toastId: d.id, height: oe, position: d.position }, ...Et],
        ));
    }, [X, d.title, d.description, x, d.id]));
  let an = M.useCallback(() => {
    (te(!0),
      dr(pr.current),
      x((B) => B.filter((ie) => ie.toastId !== d.id)),
      setTimeout(() => {
        C(d);
      }, Ew));
  }, [d, C, x, pr]);
  (M.useEffect(() => {
    if (
      (d.promise && ke === "loading") ||
      d.duration === 1 / 0 ||
      d.type === "loading"
    )
      return;
    let B,
      ie = Tu;
    return (
      S || b || (L && Iu)
        ? (() => {
            if (Ru.current < ma.current) {
              let oe = new Date().getTime() - ma.current;
              ie = ie - oe;
            }
            Ru.current = new Date().getTime();
          })()
        : ie !== 1 / 0 &&
          ((ma.current = new Date().getTime()),
          (B = setTimeout(() => {
            var oe;
            ((oe = d.onAutoClose) == null || oe.call(d, d), an());
          }, ie))),
      () => clearTimeout(B)
    );
  }, [S, b, G, d, Tu, an, d.promise, ke, L, Iu]),
    M.useEffect(() => {
      let B = sn.current;
      if (B) {
        let ie = B.getBoundingClientRect().height;
        return (
          lo(ie),
          x((oe) => [
            { toastId: d.id, height: ie, position: d.position },
            ...oe,
          ]),
          () => x((oe) => oe.filter((Et) => Et.toastId !== d.id))
        );
      }
    }, [x, d.id]),
    M.useEffect(() => {
      d.delete && an();
    }, [an, d.delete]));
  function _g() {
    return R != null && R.loading
      ? M.createElement(
          "div",
          { className: "sonner-loader", "data-visible": ke === "loading" },
          R.loading,
        )
      : U
        ? M.createElement(
            "div",
            { className: "sonner-loader", "data-visible": ke === "loading" },
            U,
          )
        : M.createElement(cw, { visible: ke === "loading" });
  }
  return M.createElement(
    "li",
    {
      "aria-live": d.important ? "assertive" : "polite",
      "aria-atomic": "true",
      role: "status",
      tabIndex: 0,
      ref: sn,
      className: $(
        _,
        Mg,
        j == null ? void 0 : j.toast,
        (t = d == null ? void 0 : d.classNames) == null ? void 0 : t.toast,
        j == null ? void 0 : j.default,
        j == null ? void 0 : j[ke],
        (n = d == null ? void 0 : d.classNames) == null ? void 0 : n[ke],
      ),
      "data-sonner-toast": "",
      "data-rich-colors": (r = d.richColors) != null ? r : N,
      "data-styled": !(d.jsx || d.unstyled || w),
      "data-mounted": X,
      "data-promise": !!d.promise,
      "data-removed": Qe,
      "data-visible": ha,
      "data-y-position": Mu,
      "data-x-position": Dg,
      "data-index": m,
      "data-front": pa,
      "data-swiping": ft,
      "data-dismissible": fr,
      "data-type": ke,
      "data-invert": Lg,
      "data-swipe-out": rn,
      "data-expanded": !!(S || (G && X)),
      style: {
        "--index": m,
        "--toasts-before": m,
        "--z-index": v.length - m,
        "--offset": `${Qe ? ms : pr.current}px`,
        "--initial-height": G ? "auto" : `${Un}px`,
        ...E,
        ...d.style,
      },
      onPointerDown: (B) => {
        ga ||
          !fr ||
          ((gs.current = new Date()),
          dr(pr.current),
          B.target.setPointerCapture(B.pointerId),
          B.target.tagName !== "BUTTON" &&
            (nn(!0), (hr.current = { x: B.clientX, y: B.clientY })));
      },
      onPointerUp: () => {
        var B, ie, oe, Et;
        if (rn || !fr) return;
        hr.current = null;
        let Pt = Number(
            ((B = sn.current) == null
              ? void 0
              : B.style.getPropertyValue("--swipe-amount").replace("px", "")) ||
              0,
          ),
          ys =
            new Date().getTime() -
            ((ie = gs.current) == null ? void 0 : ie.getTime()),
          Fg = Math.abs(Pt) / ys;
        if (Math.abs(Pt) >= jw || Fg > 0.11) {
          (dr(pr.current),
            (oe = d.onDismiss) == null || oe.call(d, d),
            an(),
            on(!0));
          return;
        }
        ((Et = sn.current) == null ||
          Et.style.setProperty("--swipe-amount", "0px"),
          nn(!1));
      },
      onPointerMove: (B) => {
        var ie;
        if (!hr.current || !fr) return;
        let oe = B.clientY - hr.current.y,
          Et = B.clientX - hr.current.x,
          Pt = (Mu === "top" ? Math.min : Math.max)(0, oe),
          ys = B.pointerType === "touch" ? 10 : 2;
        Math.abs(Pt) > ys
          ? (ie = sn.current) == null ||
            ie.style.setProperty("--swipe-amount", `${oe}px`)
          : Math.abs(Et) > ys && (hr.current = null);
      },
    },
    Ig && !d.jsx
      ? M.createElement(
          "button",
          {
            "aria-label": z,
            "data-disabled": ga,
            "data-close-button": !0,
            onClick:
              ga || !fr
                ? () => {}
                : () => {
                    var B;
                    (an(), (B = d.onDismiss) == null || B.call(d, d));
                  },
            className: $(
              j == null ? void 0 : j.closeButton,
              (o = d == null ? void 0 : d.classNames) == null
                ? void 0
                : o.closeButton,
            ),
          },
          M.createElement(
            "svg",
            {
              xmlns: "http://www.w3.org/2000/svg",
              width: "12",
              height: "12",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "1.5",
              strokeLinecap: "round",
              strokeLinejoin: "round",
            },
            M.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
            M.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }),
          ),
        )
      : null,
    d.jsx || M.isValidElement(d.title)
      ? d.jsx || d.title
      : M.createElement(
          M.Fragment,
          null,
          ke || d.icon || d.promise
            ? M.createElement(
                "div",
                {
                  "data-icon": "",
                  className: $(
                    j == null ? void 0 : j.icon,
                    (s = d == null ? void 0 : d.classNames) == null
                      ? void 0
                      : s.icon,
                  ),
                },
                d.promise || (d.type === "loading" && !d.icon)
                  ? d.icon || _g()
                  : null,
                d.type !== "loading"
                  ? d.icon || (R == null ? void 0 : R[ke]) || aw(ke)
                  : null,
              )
            : null,
          M.createElement(
            "div",
            {
              "data-content": "",
              className: $(
                j == null ? void 0 : j.content,
                (i = d == null ? void 0 : d.classNames) == null
                  ? void 0
                  : i.content,
              ),
            },
            M.createElement(
              "div",
              {
                "data-title": "",
                className: $(
                  j == null ? void 0 : j.title,
                  (l = d == null ? void 0 : d.classNames) == null
                    ? void 0
                    : l.title,
                ),
              },
              d.title,
            ),
            d.description
              ? M.createElement(
                  "div",
                  {
                    "data-description": "",
                    className: $(
                      F,
                      Og,
                      j == null ? void 0 : j.description,
                      (c = d == null ? void 0 : d.classNames) == null
                        ? void 0
                        : c.description,
                    ),
                  },
                  d.description,
                )
              : null,
          ),
          M.isValidElement(d.cancel)
            ? d.cancel
            : d.cancel && zs(d.cancel)
              ? M.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-cancel": !0,
                    style: d.cancelButtonStyle || D,
                    onClick: (B) => {
                      var ie, oe;
                      zs(d.cancel) &&
                        fr &&
                        ((oe = (ie = d.cancel).onClick) == null ||
                          oe.call(ie, B),
                        an());
                    },
                    className: $(
                      j == null ? void 0 : j.cancelButton,
                      (u = d == null ? void 0 : d.classNames) == null
                        ? void 0
                        : u.cancelButton,
                    ),
                  },
                  d.cancel.label,
                )
              : null,
          M.isValidElement(d.action)
            ? d.action
            : d.action && zs(d.action)
              ? M.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-action": !0,
                    style: d.actionButtonStyle || T,
                    onClick: (B) => {
                      var ie, oe;
                      zs(d.action) &&
                        (B.defaultPrevented ||
                          ((oe = (ie = d.action).onClick) == null ||
                            oe.call(ie, B),
                          an()));
                    },
                    className: $(
                      j == null ? void 0 : j.actionButton,
                      (p = d == null ? void 0 : d.classNames) == null
                        ? void 0
                        : p.actionButton,
                    ),
                  },
                  d.action.label,
                )
              : null,
        ),
  );
};
function ef() {
  if (typeof window > "u" || typeof document > "u") return "ltr";
  let e = document.documentElement.getAttribute("dir");
  return e === "auto" || !e
    ? window.getComputedStyle(document.documentElement).direction
    : e;
}
var Tw = (e) => {
  let {
      invert: t,
      position: n = "bottom-right",
      hotkey: r = ["altKey", "KeyT"],
      expand: o,
      closeButton: s,
      className: i,
      offset: l,
      theme: c = "light",
      richColors: u,
      duration: p,
      style: f,
      visibleToasts: d = bw,
      toastOptions: w,
      dir: b = ef(),
      gap: x = kw,
      loadingIcon: g,
      icons: h,
      containerAriaLabel: m = "Notifications",
      pauseWhenPageIsHidden: v,
      cn: S = Pw,
    } = e,
    [C, N] = M.useState([]),
    k = M.useMemo(
      () =>
        Array.from(
          new Set(
            [n].concat(C.filter((L) => L.position).map((L) => L.position)),
          ),
        ),
      [C, n],
    ),
    [E, D] = M.useState([]),
    [T, _] = M.useState(!1),
    [F, q] = M.useState(!1),
    [O, Q] = M.useState(
      c !== "system"
        ? c
        : typeof window < "u" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light",
    ),
    U = M.useRef(null),
    G = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
    j = M.useRef(null),
    R = M.useRef(!1),
    z = M.useCallback(
      (L) => {
        var $;
        ((($ = C.find((X) => X.id === L.id)) != null && $.delete) ||
          Ke.dismiss(L.id),
          N((X) => X.filter(({ id: de }) => de !== L.id)));
      },
      [C],
    );
  return (
    M.useEffect(
      () =>
        Ke.subscribe((L) => {
          if (L.dismiss) {
            N(($) => $.map((X) => (X.id === L.id ? { ...X, delete: !0 } : X)));
            return;
          }
          setTimeout(() => {
            Xh.flushSync(() => {
              N(($) => {
                let X = $.findIndex((de) => de.id === L.id);
                return X !== -1
                  ? [...$.slice(0, X), { ...$[X], ...L }, ...$.slice(X + 1)]
                  : [L, ...$];
              });
            });
          });
        }),
      [],
    ),
    M.useEffect(() => {
      if (c !== "system") {
        Q(c);
        return;
      }
      (c === "system" &&
        (window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? Q("dark")
          : Q("light")),
        typeof window < "u" &&
          window
            .matchMedia("(prefers-color-scheme: dark)")
            .addEventListener("change", ({ matches: L }) => {
              Q(L ? "dark" : "light");
            }));
    }, [c]),
    M.useEffect(() => {
      C.length <= 1 && _(!1);
    }, [C]),
    M.useEffect(() => {
      let L = ($) => {
        var X, de;
        (r.every((Qe) => $[Qe] || $.code === Qe) &&
          (_(!0), (X = U.current) == null || X.focus()),
          $.code === "Escape" &&
            (document.activeElement === U.current ||
              ((de = U.current) != null &&
                de.contains(document.activeElement))) &&
            _(!1));
      };
      return (
        document.addEventListener("keydown", L),
        () => document.removeEventListener("keydown", L)
      );
    }, [r]),
    M.useEffect(() => {
      if (U.current)
        return () => {
          j.current &&
            (j.current.focus({ preventScroll: !0 }),
            (j.current = null),
            (R.current = !1));
        };
    }, [U.current]),
    C.length
      ? M.createElement(
          "section",
          { "aria-label": `${m} ${G}`, tabIndex: -1 },
          k.map((L, $) => {
            var X;
            let [de, Qe] = L.split("-");
            return M.createElement(
              "ol",
              {
                key: L,
                dir: b === "auto" ? ef() : b,
                tabIndex: -1,
                ref: U,
                className: i,
                "data-sonner-toaster": !0,
                "data-theme": O,
                "data-y-position": de,
                "data-x-position": Qe,
                style: {
                  "--front-toast-height": `${((X = E[0]) == null ? void 0 : X.height) || 0}px`,
                  "--offset": typeof l == "number" ? `${l}px` : l || Sw,
                  "--width": `${Nw}px`,
                  "--gap": `${x}px`,
                  ...f,
                },
                onBlur: (te) => {
                  R.current &&
                    !te.currentTarget.contains(te.relatedTarget) &&
                    ((R.current = !1),
                    j.current &&
                      (j.current.focus({ preventScroll: !0 }),
                      (j.current = null)));
                },
                onFocus: (te) => {
                  (te.target instanceof HTMLElement &&
                    te.target.dataset.dismissible === "false") ||
                    R.current ||
                    ((R.current = !0), (j.current = te.relatedTarget));
                },
                onMouseEnter: () => _(!0),
                onMouseMove: () => _(!0),
                onMouseLeave: () => {
                  F || _(!1);
                },
                onPointerDown: (te) => {
                  (te.target instanceof HTMLElement &&
                    te.target.dataset.dismissible === "false") ||
                    q(!0);
                },
                onPointerUp: () => q(!1),
              },
              C.filter(
                (te) => (!te.position && $ === 0) || te.position === L,
              ).map((te, ft) => {
                var nn, rn;
                return M.createElement(Aw, {
                  key: te.id,
                  icons: h,
                  index: ft,
                  toast: te,
                  defaultRichColors: u,
                  duration:
                    (nn = w == null ? void 0 : w.duration) != null ? nn : p,
                  className: w == null ? void 0 : w.className,
                  descriptionClassName:
                    w == null ? void 0 : w.descriptionClassName,
                  invert: t,
                  visibleToasts: d,
                  closeButton:
                    (rn = w == null ? void 0 : w.closeButton) != null ? rn : s,
                  interacting: F,
                  position: L,
                  style: w == null ? void 0 : w.style,
                  unstyled: w == null ? void 0 : w.unstyled,
                  classNames: w == null ? void 0 : w.classNames,
                  cancelButtonStyle: w == null ? void 0 : w.cancelButtonStyle,
                  actionButtonStyle: w == null ? void 0 : w.actionButtonStyle,
                  removeToast: z,
                  toasts: C.filter((on) => on.position == te.position),
                  heights: E.filter((on) => on.position == te.position),
                  setHeights: D,
                  expandByDefault: o,
                  gap: x,
                  loadingIcon: g,
                  expanded: T,
                  pauseWhenPageIsHidden: v,
                  cn: S,
                });
              }),
            );
          }),
        )
      : null
  );
};
const Rw = ({ ...e }) => {
    const { theme: t = "system" } = iw();
    return a.jsx(Tw, {
      theme: t,
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      },
      ...e,
    });
  },
  Mw = ["top", "right", "bottom", "left"],
  In = Math.min,
  Ye = Math.max,
  Ai = Math.round,
  $s = Math.floor,
  Dn = (e) => ({ x: e, y: e }),
  Ow = { left: "right", right: "left", bottom: "top", top: "bottom" },
  Iw = { start: "end", end: "start" };
function sc(e, t, n) {
  return Ye(e, In(t, n));
}
function Zt(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function Jt(e) {
  return e.split("-")[0];
}
function so(e) {
  return e.split("-")[1];
}
function mu(e) {
  return e === "x" ? "y" : "x";
}
function gu(e) {
  return e === "y" ? "height" : "width";
}
function Ln(e) {
  return ["top", "bottom"].includes(Jt(e)) ? "y" : "x";
}
function vu(e) {
  return mu(Ln(e));
}
function Dw(e, t, n) {
  n === void 0 && (n = !1);
  const r = so(e),
    o = vu(e),
    s = gu(o);
  let i =
    o === "x"
      ? r === (n ? "end" : "start")
        ? "right"
        : "left"
      : r === "start"
        ? "bottom"
        : "top";
  return (t.reference[s] > t.floating[s] && (i = Ti(i)), [i, Ti(i)]);
}
function Lw(e) {
  const t = Ti(e);
  return [ic(e), t, ic(t)];
}
function ic(e) {
  return e.replace(/start|end/g, (t) => Iw[t]);
}
function _w(e, t, n) {
  const r = ["left", "right"],
    o = ["right", "left"],
    s = ["top", "bottom"],
    i = ["bottom", "top"];
  switch (e) {
    case "top":
    case "bottom":
      return n ? (t ? o : r) : t ? r : o;
    case "left":
    case "right":
      return t ? s : i;
    default:
      return [];
  }
}
function Fw(e, t, n, r) {
  const o = so(e);
  let s = _w(Jt(e), n === "start", r);
  return (
    o && ((s = s.map((i) => i + "-" + o)), t && (s = s.concat(s.map(ic)))),
    s
  );
}
function Ti(e) {
  return e.replace(/left|right|bottom|top/g, (t) => Ow[t]);
}
function zw(e) {
  return { top: 0, right: 0, bottom: 0, left: 0, ...e };
}
function Fm(e) {
  return typeof e != "number"
    ? zw(e)
    : { top: e, right: e, bottom: e, left: e };
}
function Ri(e) {
  const { x: t, y: n, width: r, height: o } = e;
  return {
    width: r,
    height: o,
    top: n,
    left: t,
    right: t + r,
    bottom: n + o,
    x: t,
    y: n,
  };
}
function tf(e, t, n) {
  let { reference: r, floating: o } = e;
  const s = Ln(t),
    i = vu(t),
    l = gu(i),
    c = Jt(t),
    u = s === "y",
    p = r.x + r.width / 2 - o.width / 2,
    f = r.y + r.height / 2 - o.height / 2,
    d = r[l] / 2 - o[l] / 2;
  let w;
  switch (c) {
    case "top":
      w = { x: p, y: r.y - o.height };
      break;
    case "bottom":
      w = { x: p, y: r.y + r.height };
      break;
    case "right":
      w = { x: r.x + r.width, y: f };
      break;
    case "left":
      w = { x: r.x - o.width, y: f };
      break;
    default:
      w = { x: r.x, y: r.y };
  }
  switch (so(t)) {
    case "start":
      w[i] -= d * (n && u ? -1 : 1);
      break;
    case "end":
      w[i] += d * (n && u ? -1 : 1);
      break;
  }
  return w;
}
const $w = async (e, t, n) => {
  const {
      placement: r = "bottom",
      strategy: o = "absolute",
      middleware: s = [],
      platform: i,
    } = n,
    l = s.filter(Boolean),
    c = await (i.isRTL == null ? void 0 : i.isRTL(t));
  let u = await i.getElementRects({ reference: e, floating: t, strategy: o }),
    { x: p, y: f } = tf(u, r, c),
    d = r,
    w = {},
    b = 0;
  for (let x = 0; x < l.length; x++) {
    const { name: g, fn: h } = l[x],
      {
        x: m,
        y: v,
        data: S,
        reset: C,
      } = await h({
        x: p,
        y: f,
        initialPlacement: r,
        placement: d,
        strategy: o,
        middlewareData: w,
        rects: u,
        platform: i,
        elements: { reference: e, floating: t },
      });
    ((p = m ?? p),
      (f = v ?? f),
      (w = { ...w, [g]: { ...w[g], ...S } }),
      C &&
        b <= 50 &&
        (b++,
        typeof C == "object" &&
          (C.placement && (d = C.placement),
          C.rects &&
            (u =
              C.rects === !0
                ? await i.getElementRects({
                    reference: e,
                    floating: t,
                    strategy: o,
                  })
                : C.rects),
          ({ x: p, y: f } = tf(u, d, c))),
        (x = -1)));
  }
  return { x: p, y: f, placement: d, strategy: o, middlewareData: w };
};
async function Jo(e, t) {
  var n;
  t === void 0 && (t = {});
  const { x: r, y: o, platform: s, rects: i, elements: l, strategy: c } = e,
    {
      boundary: u = "clippingAncestors",
      rootBoundary: p = "viewport",
      elementContext: f = "floating",
      altBoundary: d = !1,
      padding: w = 0,
    } = Zt(t, e),
    b = Fm(w),
    g = l[d ? (f === "floating" ? "reference" : "floating") : f],
    h = Ri(
      await s.getClippingRect({
        element:
          (n = await (s.isElement == null ? void 0 : s.isElement(g))) == null ||
          n
            ? g
            : g.contextElement ||
              (await (s.getDocumentElement == null
                ? void 0
                : s.getDocumentElement(l.floating))),
        boundary: u,
        rootBoundary: p,
        strategy: c,
      }),
    ),
    m =
      f === "floating"
        ? { x: r, y: o, width: i.floating.width, height: i.floating.height }
        : i.reference,
    v = await (s.getOffsetParent == null
      ? void 0
      : s.getOffsetParent(l.floating)),
    S = (await (s.isElement == null ? void 0 : s.isElement(v)))
      ? (await (s.getScale == null ? void 0 : s.getScale(v))) || { x: 1, y: 1 }
      : { x: 1, y: 1 },
    C = Ri(
      s.convertOffsetParentRelativeRectToViewportRelativeRect
        ? await s.convertOffsetParentRelativeRectToViewportRelativeRect({
            elements: l,
            rect: m,
            offsetParent: v,
            strategy: c,
          })
        : m,
    );
  return {
    top: (h.top - C.top + b.top) / S.y,
    bottom: (C.bottom - h.bottom + b.bottom) / S.y,
    left: (h.left - C.left + b.left) / S.x,
    right: (C.right - h.right + b.right) / S.x,
  };
}
const Uw = (e) => ({
    name: "arrow",
    options: e,
    async fn(t) {
      const {
          x: n,
          y: r,
          placement: o,
          rects: s,
          platform: i,
          elements: l,
          middlewareData: c,
        } = t,
        { element: u, padding: p = 0 } = Zt(e, t) || {};
      if (u == null) return {};
      const f = Fm(p),
        d = { x: n, y: r },
        w = vu(o),
        b = gu(w),
        x = await i.getDimensions(u),
        g = w === "y",
        h = g ? "top" : "left",
        m = g ? "bottom" : "right",
        v = g ? "clientHeight" : "clientWidth",
        S = s.reference[b] + s.reference[w] - d[w] - s.floating[b],
        C = d[w] - s.reference[w],
        N = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(u));
      let k = N ? N[v] : 0;
      (!k || !(await (i.isElement == null ? void 0 : i.isElement(N)))) &&
        (k = l.floating[v] || s.floating[b]);
      const E = S / 2 - C / 2,
        D = k / 2 - x[b] / 2 - 1,
        T = In(f[h], D),
        _ = In(f[m], D),
        F = T,
        q = k - x[b] - _,
        O = k / 2 - x[b] / 2 + E,
        Q = sc(F, O, q),
        U =
          !c.arrow &&
          so(o) != null &&
          O !== Q &&
          s.reference[b] / 2 - (O < F ? T : _) - x[b] / 2 < 0,
        G = U ? (O < F ? O - F : O - q) : 0;
      return {
        [w]: d[w] + G,
        data: {
          [w]: Q,
          centerOffset: O - Q - G,
          ...(U && { alignmentOffset: G }),
        },
        reset: U,
      };
    },
  }),
  Ww = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "flip",
        options: e,
        async fn(t) {
          var n, r;
          const {
              placement: o,
              middlewareData: s,
              rects: i,
              initialPlacement: l,
              platform: c,
              elements: u,
            } = t,
            {
              mainAxis: p = !0,
              crossAxis: f = !0,
              fallbackPlacements: d,
              fallbackStrategy: w = "bestFit",
              fallbackAxisSideDirection: b = "none",
              flipAlignment: x = !0,
              ...g
            } = Zt(e, t);
          if ((n = s.arrow) != null && n.alignmentOffset) return {};
          const h = Jt(o),
            m = Ln(l),
            v = Jt(l) === l,
            S = await (c.isRTL == null ? void 0 : c.isRTL(u.floating)),
            C = d || (v || !x ? [Ti(l)] : Lw(l)),
            N = b !== "none";
          !d && N && C.push(...Fw(l, x, b, S));
          const k = [l, ...C],
            E = await Jo(t, g),
            D = [];
          let T = ((r = s.flip) == null ? void 0 : r.overflows) || [];
          if ((p && D.push(E[h]), f)) {
            const O = Dw(o, i, S);
            D.push(E[O[0]], E[O[1]]);
          }
          if (
            ((T = [...T, { placement: o, overflows: D }]),
            !D.every((O) => O <= 0))
          ) {
            var _, F;
            const O = (((_ = s.flip) == null ? void 0 : _.index) || 0) + 1,
              Q = k[O];
            if (Q)
              return {
                data: { index: O, overflows: T },
                reset: { placement: Q },
              };
            let U =
              (F = T.filter((G) => G.overflows[0] <= 0).sort(
                (G, j) => G.overflows[1] - j.overflows[1],
              )[0]) == null
                ? void 0
                : F.placement;
            if (!U)
              switch (w) {
                case "bestFit": {
                  var q;
                  const G =
                    (q = T.filter((j) => {
                      if (N) {
                        const R = Ln(j.placement);
                        return R === m || R === "y";
                      }
                      return !0;
                    })
                      .map((j) => [
                        j.placement,
                        j.overflows
                          .filter((R) => R > 0)
                          .reduce((R, z) => R + z, 0),
                      ])
                      .sort((j, R) => j[1] - R[1])[0]) == null
                      ? void 0
                      : q[0];
                  G && (U = G);
                  break;
                }
                case "initialPlacement":
                  U = l;
                  break;
              }
            if (o !== U) return { reset: { placement: U } };
          }
          return {};
        },
      }
    );
  };
function nf(e, t) {
  return {
    top: e.top - t.height,
    right: e.right - t.width,
    bottom: e.bottom - t.height,
    left: e.left - t.width,
  };
}
function rf(e) {
  return Mw.some((t) => e[t] >= 0);
}
const Bw = function (e) {
  return (
    e === void 0 && (e = {}),
    {
      name: "hide",
      options: e,
      async fn(t) {
        const { rects: n } = t,
          { strategy: r = "referenceHidden", ...o } = Zt(e, t);
        switch (r) {
          case "referenceHidden": {
            const s = await Jo(t, { ...o, elementContext: "reference" }),
              i = nf(s, n.reference);
            return {
              data: { referenceHiddenOffsets: i, referenceHidden: rf(i) },
            };
          }
          case "escaped": {
            const s = await Jo(t, { ...o, altBoundary: !0 }),
              i = nf(s, n.floating);
            return { data: { escapedOffsets: i, escaped: rf(i) } };
          }
          default:
            return {};
        }
      },
    }
  );
};
async function Hw(e, t) {
  const { placement: n, platform: r, elements: o } = e,
    s = await (r.isRTL == null ? void 0 : r.isRTL(o.floating)),
    i = Jt(n),
    l = so(n),
    c = Ln(n) === "y",
    u = ["left", "top"].includes(i) ? -1 : 1,
    p = s && c ? -1 : 1,
    f = Zt(t, e);
  let {
    mainAxis: d,
    crossAxis: w,
    alignmentAxis: b,
  } = typeof f == "number"
    ? { mainAxis: f, crossAxis: 0, alignmentAxis: null }
    : {
        mainAxis: f.mainAxis || 0,
        crossAxis: f.crossAxis || 0,
        alignmentAxis: f.alignmentAxis,
      };
  return (
    l && typeof b == "number" && (w = l === "end" ? b * -1 : b),
    c ? { x: w * p, y: d * u } : { x: d * u, y: w * p }
  );
}
const Vw = function (e) {
    return (
      e === void 0 && (e = 0),
      {
        name: "offset",
        options: e,
        async fn(t) {
          var n, r;
          const { x: o, y: s, placement: i, middlewareData: l } = t,
            c = await Hw(t, e);
          return i === ((n = l.offset) == null ? void 0 : n.placement) &&
            (r = l.arrow) != null &&
            r.alignmentOffset
            ? {}
            : { x: o + c.x, y: s + c.y, data: { ...c, placement: i } };
        },
      }
    );
  },
  qw = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "shift",
        options: e,
        async fn(t) {
          const { x: n, y: r, placement: o } = t,
            {
              mainAxis: s = !0,
              crossAxis: i = !1,
              limiter: l = {
                fn: (g) => {
                  let { x: h, y: m } = g;
                  return { x: h, y: m };
                },
              },
              ...c
            } = Zt(e, t),
            u = { x: n, y: r },
            p = await Jo(t, c),
            f = Ln(Jt(o)),
            d = mu(f);
          let w = u[d],
            b = u[f];
          if (s) {
            const g = d === "y" ? "top" : "left",
              h = d === "y" ? "bottom" : "right",
              m = w + p[g],
              v = w - p[h];
            w = sc(m, w, v);
          }
          if (i) {
            const g = f === "y" ? "top" : "left",
              h = f === "y" ? "bottom" : "right",
              m = b + p[g],
              v = b - p[h];
            b = sc(m, b, v);
          }
          const x = l.fn({ ...t, [d]: w, [f]: b });
          return {
            ...x,
            data: { x: x.x - n, y: x.y - r, enabled: { [d]: s, [f]: i } },
          };
        },
      }
    );
  },
  Qw = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        options: e,
        fn(t) {
          const { x: n, y: r, placement: o, rects: s, middlewareData: i } = t,
            { offset: l = 0, mainAxis: c = !0, crossAxis: u = !0 } = Zt(e, t),
            p = { x: n, y: r },
            f = Ln(o),
            d = mu(f);
          let w = p[d],
            b = p[f];
          const x = Zt(l, t),
            g =
              typeof x == "number"
                ? { mainAxis: x, crossAxis: 0 }
                : { mainAxis: 0, crossAxis: 0, ...x };
          if (c) {
            const v = d === "y" ? "height" : "width",
              S = s.reference[d] - s.floating[v] + g.mainAxis,
              C = s.reference[d] + s.reference[v] - g.mainAxis;
            w < S ? (w = S) : w > C && (w = C);
          }
          if (u) {
            var h, m;
            const v = d === "y" ? "width" : "height",
              S = ["top", "left"].includes(Jt(o)),
              C =
                s.reference[f] -
                s.floating[v] +
                ((S && ((h = i.offset) == null ? void 0 : h[f])) || 0) +
                (S ? 0 : g.crossAxis),
              N =
                s.reference[f] +
                s.reference[v] +
                (S ? 0 : ((m = i.offset) == null ? void 0 : m[f]) || 0) -
                (S ? g.crossAxis : 0);
            b < C ? (b = C) : b > N && (b = N);
          }
          return { [d]: w, [f]: b };
        },
      }
    );
  },
  Gw = function (e) {
    return (
      e === void 0 && (e = {}),
      {
        name: "size",
        options: e,
        async fn(t) {
          var n, r;
          const { placement: o, rects: s, platform: i, elements: l } = t,
            { apply: c = () => {}, ...u } = Zt(e, t),
            p = await Jo(t, u),
            f = Jt(o),
            d = so(o),
            w = Ln(o) === "y",
            { width: b, height: x } = s.floating;
          let g, h;
          f === "top" || f === "bottom"
            ? ((g = f),
              (h =
                d ===
                ((await (i.isRTL == null ? void 0 : i.isRTL(l.floating)))
                  ? "start"
                  : "end")
                  ? "left"
                  : "right"))
            : ((h = f), (g = d === "end" ? "top" : "bottom"));
          const m = x - p.top - p.bottom,
            v = b - p.left - p.right,
            S = In(x - p[g], m),
            C = In(b - p[h], v),
            N = !t.middlewareData.shift;
          let k = S,
            E = C;
          if (
            ((n = t.middlewareData.shift) != null && n.enabled.x && (E = v),
            (r = t.middlewareData.shift) != null && r.enabled.y && (k = m),
            N && !d)
          ) {
            const T = Ye(p.left, 0),
              _ = Ye(p.right, 0),
              F = Ye(p.top, 0),
              q = Ye(p.bottom, 0);
            w
              ? (E = b - 2 * (T !== 0 || _ !== 0 ? T + _ : Ye(p.left, p.right)))
              : (k =
                  x - 2 * (F !== 0 || q !== 0 ? F + q : Ye(p.top, p.bottom)));
          }
          await c({ ...t, availableWidth: E, availableHeight: k });
          const D = await i.getDimensions(l.floating);
          return b !== D.width || x !== D.height
            ? { reset: { rects: !0 } }
            : {};
        },
      }
    );
  };
function ta() {
  return typeof window < "u";
}
function io(e) {
  return zm(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function et(e) {
  var t;
  return (
    (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
    window
  );
}
function $t(e) {
  var t;
  return (t = (zm(e) ? e.ownerDocument : e.document) || window.document) == null
    ? void 0
    : t.documentElement;
}
function zm(e) {
  return ta() ? e instanceof Node || e instanceof et(e).Node : !1;
}
function Nt(e) {
  return ta() ? e instanceof Element || e instanceof et(e).Element : !1;
}
function zt(e) {
  return ta() ? e instanceof HTMLElement || e instanceof et(e).HTMLElement : !1;
}
function of(e) {
  return !ta() || typeof ShadowRoot > "u"
    ? !1
    : e instanceof ShadowRoot || e instanceof et(e).ShadowRoot;
}
function hs(e) {
  const { overflow: t, overflowX: n, overflowY: r, display: o } = kt(e);
  return (
    /auto|scroll|overlay|hidden|clip/.test(t + r + n) &&
    !["inline", "contents"].includes(o)
  );
}
function Kw(e) {
  return ["table", "td", "th"].includes(io(e));
}
function na(e) {
  return [":popover-open", ":modal"].some((t) => {
    try {
      return e.matches(t);
    } catch {
      return !1;
    }
  });
}
function yu(e) {
  const t = xu(),
    n = Nt(e) ? kt(e) : e;
  return (
    n.transform !== "none" ||
    n.perspective !== "none" ||
    (n.containerType ? n.containerType !== "normal" : !1) ||
    (!t && (n.backdropFilter ? n.backdropFilter !== "none" : !1)) ||
    (!t && (n.filter ? n.filter !== "none" : !1)) ||
    ["transform", "perspective", "filter"].some((r) =>
      (n.willChange || "").includes(r),
    ) ||
    ["paint", "layout", "strict", "content"].some((r) =>
      (n.contain || "").includes(r),
    )
  );
}
function Xw(e) {
  let t = _n(e);
  for (; zt(t) && !Zr(t); ) {
    if (yu(t)) return t;
    if (na(t)) return null;
    t = _n(t);
  }
  return null;
}
function xu() {
  return typeof CSS > "u" || !CSS.supports
    ? !1
    : CSS.supports("-webkit-backdrop-filter", "none");
}
function Zr(e) {
  return ["html", "body", "#document"].includes(io(e));
}
function kt(e) {
  return et(e).getComputedStyle(e);
}
function ra(e) {
  return Nt(e)
    ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
    : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
}
function _n(e) {
  if (io(e) === "html") return e;
  const t = e.assignedSlot || e.parentNode || (of(e) && e.host) || $t(e);
  return of(t) ? t.host : t;
}
function $m(e) {
  const t = _n(e);
  return Zr(t)
    ? e.ownerDocument
      ? e.ownerDocument.body
      : e.body
    : zt(t) && hs(t)
      ? t
      : $m(t);
}
function es(e, t, n) {
  var r;
  (t === void 0 && (t = []), n === void 0 && (n = !0));
  const o = $m(e),
    s = o === ((r = e.ownerDocument) == null ? void 0 : r.body),
    i = et(o);
  if (s) {
    const l = ac(i);
    return t.concat(
      i,
      i.visualViewport || [],
      hs(o) ? o : [],
      l && n ? es(l) : [],
    );
  }
  return t.concat(o, es(o, [], n));
}
function ac(e) {
  return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
function Um(e) {
  const t = kt(e);
  let n = parseFloat(t.width) || 0,
    r = parseFloat(t.height) || 0;
  const o = zt(e),
    s = o ? e.offsetWidth : n,
    i = o ? e.offsetHeight : r,
    l = Ai(n) !== s || Ai(r) !== i;
  return (l && ((n = s), (r = i)), { width: n, height: r, $: l });
}
function wu(e) {
  return Nt(e) ? e : e.contextElement;
}
function Dr(e) {
  const t = wu(e);
  if (!zt(t)) return Dn(1);
  const n = t.getBoundingClientRect(),
    { width: r, height: o, $: s } = Um(t);
  let i = (s ? Ai(n.width) : n.width) / r,
    l = (s ? Ai(n.height) : n.height) / o;
  return (
    (!i || !Number.isFinite(i)) && (i = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    { x: i, y: l }
  );
}
const Yw = Dn(0);
function Wm(e) {
  const t = et(e);
  return !xu() || !t.visualViewport
    ? Yw
    : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
}
function Zw(e, t, n) {
  return (t === void 0 && (t = !1), !n || (t && n !== et(e)) ? !1 : t);
}
function ir(e, t, n, r) {
  (t === void 0 && (t = !1), n === void 0 && (n = !1));
  const o = e.getBoundingClientRect(),
    s = wu(e);
  let i = Dn(1);
  t && (r ? Nt(r) && (i = Dr(r)) : (i = Dr(e)));
  const l = Zw(s, n, r) ? Wm(s) : Dn(0);
  let c = (o.left + l.x) / i.x,
    u = (o.top + l.y) / i.y,
    p = o.width / i.x,
    f = o.height / i.y;
  if (s) {
    const d = et(s),
      w = r && Nt(r) ? et(r) : r;
    let b = d,
      x = ac(b);
    for (; x && r && w !== b; ) {
      const g = Dr(x),
        h = x.getBoundingClientRect(),
        m = kt(x),
        v = h.left + (x.clientLeft + parseFloat(m.paddingLeft)) * g.x,
        S = h.top + (x.clientTop + parseFloat(m.paddingTop)) * g.y;
      ((c *= g.x),
        (u *= g.y),
        (p *= g.x),
        (f *= g.y),
        (c += v),
        (u += S),
        (b = et(x)),
        (x = ac(b)));
    }
  }
  return Ri({ width: p, height: f, x: c, y: u });
}
function Jw(e) {
  let { elements: t, rect: n, offsetParent: r, strategy: o } = e;
  const s = o === "fixed",
    i = $t(r),
    l = t ? na(t.floating) : !1;
  if (r === i || (l && s)) return n;
  let c = { scrollLeft: 0, scrollTop: 0 },
    u = Dn(1);
  const p = Dn(0),
    f = zt(r);
  if (
    (f || (!f && !s)) &&
    ((io(r) !== "body" || hs(i)) && (c = ra(r)), zt(r))
  ) {
    const d = ir(r);
    ((u = Dr(r)), (p.x = d.x + r.clientLeft), (p.y = d.y + r.clientTop));
  }
  return {
    width: n.width * u.x,
    height: n.height * u.y,
    x: n.x * u.x - c.scrollLeft * u.x + p.x,
    y: n.y * u.y - c.scrollTop * u.y + p.y,
  };
}
function e1(e) {
  return Array.from(e.getClientRects());
}
function lc(e, t) {
  const n = ra(e).scrollLeft;
  return t ? t.left + n : ir($t(e)).left + n;
}
function t1(e) {
  const t = $t(e),
    n = ra(e),
    r = e.ownerDocument.body,
    o = Ye(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
    s = Ye(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
  let i = -n.scrollLeft + lc(e);
  const l = -n.scrollTop;
  return (
    kt(r).direction === "rtl" && (i += Ye(t.clientWidth, r.clientWidth) - o),
    { width: o, height: s, x: i, y: l }
  );
}
function n1(e, t) {
  const n = et(e),
    r = $t(e),
    o = n.visualViewport;
  let s = r.clientWidth,
    i = r.clientHeight,
    l = 0,
    c = 0;
  if (o) {
    ((s = o.width), (i = o.height));
    const u = xu();
    (!u || (u && t === "fixed")) && ((l = o.offsetLeft), (c = o.offsetTop));
  }
  return { width: s, height: i, x: l, y: c };
}
function r1(e, t) {
  const n = ir(e, !0, t === "fixed"),
    r = n.top + e.clientTop,
    o = n.left + e.clientLeft,
    s = zt(e) ? Dr(e) : Dn(1),
    i = e.clientWidth * s.x,
    l = e.clientHeight * s.y,
    c = o * s.x,
    u = r * s.y;
  return { width: i, height: l, x: c, y: u };
}
function sf(e, t, n) {
  let r;
  if (t === "viewport") r = n1(e, n);
  else if (t === "document") r = t1($t(e));
  else if (Nt(t)) r = r1(t, n);
  else {
    const o = Wm(e);
    r = { ...t, x: t.x - o.x, y: t.y - o.y };
  }
  return Ri(r);
}
function Bm(e, t) {
  const n = _n(e);
  return n === t || !Nt(n) || Zr(n)
    ? !1
    : kt(n).position === "fixed" || Bm(n, t);
}
function o1(e, t) {
  const n = t.get(e);
  if (n) return n;
  let r = es(e, [], !1).filter((l) => Nt(l) && io(l) !== "body"),
    o = null;
  const s = kt(e).position === "fixed";
  let i = s ? _n(e) : e;
  for (; Nt(i) && !Zr(i); ) {
    const l = kt(i),
      c = yu(i);
    (!c && l.position === "fixed" && (o = null),
      (
        s
          ? !c && !o
          : (!c &&
              l.position === "static" &&
              !!o &&
              ["absolute", "fixed"].includes(o.position)) ||
            (hs(i) && !c && Bm(e, i))
      )
        ? (r = r.filter((p) => p !== i))
        : (o = l),
      (i = _n(i)));
  }
  return (t.set(e, r), r);
}
function s1(e) {
  let { element: t, boundary: n, rootBoundary: r, strategy: o } = e;
  const i = [
      ...(n === "clippingAncestors"
        ? na(t)
          ? []
          : o1(t, this._c)
        : [].concat(n)),
      r,
    ],
    l = i[0],
    c = i.reduce(
      (u, p) => {
        const f = sf(t, p, o);
        return (
          (u.top = Ye(f.top, u.top)),
          (u.right = In(f.right, u.right)),
          (u.bottom = In(f.bottom, u.bottom)),
          (u.left = Ye(f.left, u.left)),
          u
        );
      },
      sf(t, l, o),
    );
  return {
    width: c.right - c.left,
    height: c.bottom - c.top,
    x: c.left,
    y: c.top,
  };
}
function i1(e) {
  const { width: t, height: n } = Um(e);
  return { width: t, height: n };
}
function a1(e, t, n) {
  const r = zt(t),
    o = $t(t),
    s = n === "fixed",
    i = ir(e, !0, s, t);
  let l = { scrollLeft: 0, scrollTop: 0 };
  const c = Dn(0);
  if (r || (!r && !s))
    if (((io(t) !== "body" || hs(o)) && (l = ra(t)), r)) {
      const w = ir(t, !0, s, t);
      ((c.x = w.x + t.clientLeft), (c.y = w.y + t.clientTop));
    } else o && (c.x = lc(o));
  let u = 0,
    p = 0;
  if (o && !r && !s) {
    const w = o.getBoundingClientRect();
    ((p = w.top + l.scrollTop), (u = w.left + l.scrollLeft - lc(o, w)));
  }
  const f = i.left + l.scrollLeft - c.x - u,
    d = i.top + l.scrollTop - c.y - p;
  return { x: f, y: d, width: i.width, height: i.height };
}
function Ga(e) {
  return kt(e).position === "static";
}
function af(e, t) {
  if (!zt(e) || kt(e).position === "fixed") return null;
  if (t) return t(e);
  let n = e.offsetParent;
  return ($t(e) === n && (n = n.ownerDocument.body), n);
}
function Hm(e, t) {
  const n = et(e);
  if (na(e)) return n;
  if (!zt(e)) {
    let o = _n(e);
    for (; o && !Zr(o); ) {
      if (Nt(o) && !Ga(o)) return o;
      o = _n(o);
    }
    return n;
  }
  let r = af(e, t);
  for (; r && Kw(r) && Ga(r); ) r = af(r, t);
  return r && Zr(r) && Ga(r) && !yu(r) ? n : r || Xw(e) || n;
}
const l1 = async function (e) {
  const t = this.getOffsetParent || Hm,
    n = this.getDimensions,
    r = await n(e.floating);
  return {
    reference: a1(e.reference, await t(e.floating), e.strategy),
    floating: { x: 0, y: 0, width: r.width, height: r.height },
  };
};
function c1(e) {
  return kt(e).direction === "rtl";
}
const u1 = {
  convertOffsetParentRelativeRectToViewportRelativeRect: Jw,
  getDocumentElement: $t,
  getClippingRect: s1,
  getOffsetParent: Hm,
  getElementRects: l1,
  getClientRects: e1,
  getDimensions: i1,
  getScale: Dr,
  isElement: Nt,
  isRTL: c1,
};
function d1(e, t) {
  let n = null,
    r;
  const o = $t(e);
  function s() {
    var l;
    (clearTimeout(r), (l = n) == null || l.disconnect(), (n = null));
  }
  function i(l, c) {
    (l === void 0 && (l = !1), c === void 0 && (c = 1), s());
    const { left: u, top: p, width: f, height: d } = e.getBoundingClientRect();
    if ((l || t(), !f || !d)) return;
    const w = $s(p),
      b = $s(o.clientWidth - (u + f)),
      x = $s(o.clientHeight - (p + d)),
      g = $s(u),
      m = {
        rootMargin: -w + "px " + -b + "px " + -x + "px " + -g + "px",
        threshold: Ye(0, In(1, c)) || 1,
      };
    let v = !0;
    function S(C) {
      const N = C[0].intersectionRatio;
      if (N !== c) {
        if (!v) return i();
        N
          ? i(!1, N)
          : (r = setTimeout(() => {
              i(!1, 1e-7);
            }, 1e3));
      }
      v = !1;
    }
    try {
      n = new IntersectionObserver(S, { ...m, root: o.ownerDocument });
    } catch {
      n = new IntersectionObserver(S, m);
    }
    n.observe(e);
  }
  return (i(!0), s);
}
function f1(e, t, n, r) {
  r === void 0 && (r = {});
  const {
      ancestorScroll: o = !0,
      ancestorResize: s = !0,
      elementResize: i = typeof ResizeObserver == "function",
      layoutShift: l = typeof IntersectionObserver == "function",
      animationFrame: c = !1,
    } = r,
    u = wu(e),
    p = o || s ? [...(u ? es(u) : []), ...es(t)] : [];
  p.forEach((h) => {
    (o && h.addEventListener("scroll", n, { passive: !0 }),
      s && h.addEventListener("resize", n));
  });
  const f = u && l ? d1(u, n) : null;
  let d = -1,
    w = null;
  i &&
    ((w = new ResizeObserver((h) => {
      let [m] = h;
      (m &&
        m.target === u &&
        w &&
        (w.unobserve(t),
        cancelAnimationFrame(d),
        (d = requestAnimationFrame(() => {
          var v;
          (v = w) == null || v.observe(t);
        }))),
        n());
    })),
    u && !c && w.observe(u),
    w.observe(t));
  let b,
    x = c ? ir(e) : null;
  c && g();
  function g() {
    const h = ir(e);
    (x &&
      (h.x !== x.x ||
        h.y !== x.y ||
        h.width !== x.width ||
        h.height !== x.height) &&
      n(),
      (x = h),
      (b = requestAnimationFrame(g)));
  }
  return (
    n(),
    () => {
      var h;
      (p.forEach((m) => {
        (o && m.removeEventListener("scroll", n),
          s && m.removeEventListener("resize", n));
      }),
        f == null || f(),
        (h = w) == null || h.disconnect(),
        (w = null),
        c && cancelAnimationFrame(b));
    }
  );
}
const p1 = Vw,
  h1 = qw,
  m1 = Ww,
  g1 = Gw,
  v1 = Bw,
  lf = Uw,
  y1 = Qw,
  x1 = (e, t, n) => {
    const r = new Map(),
      o = { platform: u1, ...n },
      s = { ...o.platform, _c: r };
    return $w(e, t, { ...o, platform: s });
  };
var oi = typeof document < "u" ? y.useLayoutEffect : y.useEffect;
function Mi(e, t) {
  if (e === t) return !0;
  if (typeof e != typeof t) return !1;
  if (typeof e == "function" && e.toString() === t.toString()) return !0;
  let n, r, o;
  if (e && t && typeof e == "object") {
    if (Array.isArray(e)) {
      if (((n = e.length), n !== t.length)) return !1;
      for (r = n; r-- !== 0; ) if (!Mi(e[r], t[r])) return !1;
      return !0;
    }
    if (((o = Object.keys(e)), (n = o.length), n !== Object.keys(t).length))
      return !1;
    for (r = n; r-- !== 0; ) if (!{}.hasOwnProperty.call(t, o[r])) return !1;
    for (r = n; r-- !== 0; ) {
      const s = o[r];
      if (!(s === "_owner" && e.$$typeof) && !Mi(e[s], t[s])) return !1;
    }
    return !0;
  }
  return e !== e && t !== t;
}
function Vm(e) {
  return typeof window > "u"
    ? 1
    : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function cf(e, t) {
  const n = Vm(e);
  return Math.round(t * n) / n;
}
function Ka(e) {
  const t = y.useRef(e);
  return (
    oi(() => {
      t.current = e;
    }),
    t
  );
}
function w1(e) {
  e === void 0 && (e = {});
  const {
      placement: t = "bottom",
      strategy: n = "absolute",
      middleware: r = [],
      platform: o,
      elements: { reference: s, floating: i } = {},
      transform: l = !0,
      whileElementsMounted: c,
      open: u,
    } = e,
    [p, f] = y.useState({
      x: 0,
      y: 0,
      strategy: n,
      placement: t,
      middlewareData: {},
      isPositioned: !1,
    }),
    [d, w] = y.useState(r);
  Mi(d, r) || w(r);
  const [b, x] = y.useState(null),
    [g, h] = y.useState(null),
    m = y.useCallback((j) => {
      j !== N.current && ((N.current = j), x(j));
    }, []),
    v = y.useCallback((j) => {
      j !== k.current && ((k.current = j), h(j));
    }, []),
    S = s || b,
    C = i || g,
    N = y.useRef(null),
    k = y.useRef(null),
    E = y.useRef(p),
    D = c != null,
    T = Ka(c),
    _ = Ka(o),
    F = Ka(u),
    q = y.useCallback(() => {
      if (!N.current || !k.current) return;
      const j = { placement: t, strategy: n, middleware: d };
      (_.current && (j.platform = _.current),
        x1(N.current, k.current, j).then((R) => {
          const z = { ...R, isPositioned: F.current !== !1 };
          O.current &&
            !Mi(E.current, z) &&
            ((E.current = z),
            fs.flushSync(() => {
              f(z);
            }));
        }));
    }, [d, t, n, _, F]);
  oi(() => {
    u === !1 &&
      E.current.isPositioned &&
      ((E.current.isPositioned = !1), f((j) => ({ ...j, isPositioned: !1 })));
  }, [u]);
  const O = y.useRef(!1);
  (oi(
    () => (
      (O.current = !0),
      () => {
        O.current = !1;
      }
    ),
    [],
  ),
    oi(() => {
      if ((S && (N.current = S), C && (k.current = C), S && C)) {
        if (T.current) return T.current(S, C, q);
        q();
      }
    }, [S, C, q, T, D]));
  const Q = y.useMemo(
      () => ({ reference: N, floating: k, setReference: m, setFloating: v }),
      [m, v],
    ),
    U = y.useMemo(() => ({ reference: S, floating: C }), [S, C]),
    G = y.useMemo(() => {
      const j = { position: n, left: 0, top: 0 };
      if (!U.floating) return j;
      const R = cf(U.floating, p.x),
        z = cf(U.floating, p.y);
      return l
        ? {
            ...j,
            transform: "translate(" + R + "px, " + z + "px)",
            ...(Vm(U.floating) >= 1.5 && { willChange: "transform" }),
          }
        : { position: n, left: R, top: z };
    }, [n, l, U.floating, p.x, p.y]);
  return y.useMemo(
    () => ({ ...p, update: q, refs: Q, elements: U, floatingStyles: G }),
    [p, q, Q, U, G],
  );
}
const b1 = (e) => {
    function t(n) {
      return {}.hasOwnProperty.call(n, "current");
    }
    return {
      name: "arrow",
      options: e,
      fn(n) {
        const { element: r, padding: o } = typeof e == "function" ? e(n) : e;
        return r && t(r)
          ? r.current != null
            ? lf({ element: r.current, padding: o }).fn(n)
            : {}
          : r
            ? lf({ element: r, padding: o }).fn(n)
            : {};
      },
    };
  },
  S1 = (e, t) => ({ ...p1(e), options: [e, t] }),
  C1 = (e, t) => ({ ...h1(e), options: [e, t] }),
  N1 = (e, t) => ({ ...y1(e), options: [e, t] }),
  k1 = (e, t) => ({ ...m1(e), options: [e, t] }),
  j1 = (e, t) => ({ ...g1(e), options: [e, t] }),
  E1 = (e, t) => ({ ...v1(e), options: [e, t] }),
  P1 = (e, t) => ({ ...b1(e), options: [e, t] });
var A1 = "Arrow",
  qm = y.forwardRef((e, t) => {
    const { children: n, width: r = 10, height: o = 5, ...s } = e;
    return a.jsx(De.svg, {
      ...s,
      ref: t,
      width: r,
      height: o,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? n : a.jsx("polygon", { points: "0,0 30,0 15,10" }),
    });
  });
qm.displayName = A1;
var T1 = qm;
function R1(e, t = []) {
  let n = [];
  function r(s, i) {
    const l = y.createContext(i),
      c = n.length;
    n = [...n, i];
    function u(f) {
      const { scope: d, children: w, ...b } = f,
        x = (d == null ? void 0 : d[e][c]) || l,
        g = y.useMemo(() => b, Object.values(b));
      return a.jsx(x.Provider, { value: g, children: w });
    }
    function p(f, d) {
      const w = (d == null ? void 0 : d[e][c]) || l,
        b = y.useContext(w);
      if (b) return b;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return ((u.displayName = s + "Provider"), [u, p]);
  }
  const o = () => {
    const s = n.map((i) => y.createContext(i));
    return function (l) {
      const c = (l == null ? void 0 : l[e]) || s;
      return y.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: c } }), [l, c]);
    };
  };
  return ((o.scopeName = e), [r, M1(o, ...t)]);
}
function M1(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (s) {
      const i = r.reduce((l, { useScope: c, scopeName: u }) => {
        const f = c(s)[`__scope${u}`];
        return { ...l, ...f };
      }, {});
      return y.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((n.scopeName = t.scopeName), n);
}
function O1(e) {
  const [t, n] = y.useState(void 0);
  return (
    sr(() => {
      if (e) {
        n({ width: e.offsetWidth, height: e.offsetHeight });
        const r = new ResizeObserver((o) => {
          if (!Array.isArray(o) || !o.length) return;
          const s = o[0];
          let i, l;
          if ("borderBoxSize" in s) {
            const c = s.borderBoxSize,
              u = Array.isArray(c) ? c[0] : c;
            ((i = u.inlineSize), (l = u.blockSize));
          } else ((i = e.offsetWidth), (l = e.offsetHeight));
          n({ width: i, height: l });
        });
        return (r.observe(e, { box: "border-box" }), () => r.unobserve(e));
      } else n(void 0);
    }, [e]),
    t
  );
}
var Qm = "Popper",
  [Gm, Km] = R1(Qm),
  [lC, Xm] = Gm(Qm),
  Ym = "PopperAnchor",
  Zm = y.forwardRef((e, t) => {
    const { __scopePopper: n, virtualRef: r, ...o } = e,
      s = Xm(Ym, n),
      i = y.useRef(null),
      l = St(t, i);
    return (
      y.useEffect(() => {
        s.onAnchorChange((r == null ? void 0 : r.current) || i.current);
      }),
      r ? null : a.jsx(De.div, { ...o, ref: l })
    );
  });
Zm.displayName = Ym;
var bu = "PopperContent",
  [I1, D1] = Gm(bu),
  Jm = y.forwardRef((e, t) => {
    var ft, nn, rn, on, ms, dr;
    const {
        __scopePopper: n,
        side: r = "bottom",
        sideOffset: o = 0,
        align: s = "center",
        alignOffset: i = 0,
        arrowPadding: l = 0,
        avoidCollisions: c = !0,
        collisionBoundary: u = [],
        collisionPadding: p = 0,
        sticky: f = "partial",
        hideWhenDetached: d = !1,
        updatePositionStrategy: w = "optimized",
        onPlaced: b,
        ...x
      } = e,
      g = Xm(bu, n),
      [h, m] = y.useState(null),
      v = St(t, (Un) => m(Un)),
      [S, C] = y.useState(null),
      N = O1(S),
      k = (N == null ? void 0 : N.width) ?? 0,
      E = (N == null ? void 0 : N.height) ?? 0,
      D = r + (s !== "center" ? "-" + s : ""),
      T =
        typeof p == "number"
          ? p
          : { top: 0, right: 0, bottom: 0, left: 0, ...p },
      _ = Array.isArray(u) ? u : [u],
      F = _.length > 0,
      q = { padding: T, boundary: _.filter(_1), altBoundary: F },
      {
        refs: O,
        floatingStyles: Q,
        placement: U,
        isPositioned: G,
        middlewareData: j,
      } = w1({
        strategy: "fixed",
        placement: D,
        whileElementsMounted: (...Un) =>
          f1(...Un, { animationFrame: w === "always" }),
        elements: { reference: g.anchor },
        middleware: [
          S1({ mainAxis: o + E, alignmentAxis: i }),
          c &&
            C1({
              mainAxis: !0,
              crossAxis: !1,
              limiter: f === "partial" ? N1() : void 0,
              ...q,
            }),
          c && k1({ ...q }),
          j1({
            ...q,
            apply: ({
              elements: Un,
              rects: lo,
              availableWidth: gs,
              availableHeight: sn,
            }) => {
              const { width: pa, height: ha } = lo.reference,
                ke = Un.floating.style;
              (ke.setProperty("--radix-popper-available-width", `${gs}px`),
                ke.setProperty("--radix-popper-available-height", `${sn}px`),
                ke.setProperty("--radix-popper-anchor-width", `${pa}px`),
                ke.setProperty("--radix-popper-anchor-height", `${ha}px`));
            },
          }),
          S && P1({ element: S, padding: l }),
          F1({ arrowWidth: k, arrowHeight: E }),
          d && E1({ strategy: "referenceHidden", ...q }),
        ],
      }),
      [R, z] = ng(U),
      L = Ft(b);
    sr(() => {
      G && (L == null || L());
    }, [G, L]);
    const $ = (ft = j.arrow) == null ? void 0 : ft.x,
      X = (nn = j.arrow) == null ? void 0 : nn.y,
      de = ((rn = j.arrow) == null ? void 0 : rn.centerOffset) !== 0,
      [Qe, te] = y.useState();
    return (
      sr(() => {
        h && te(window.getComputedStyle(h).zIndex);
      }, [h]),
      a.jsx("div", {
        ref: O.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Q,
          transform: G ? Q.transform : "translate(0, -200%)",
          minWidth: "max-content",
          zIndex: Qe,
          "--radix-popper-transform-origin": [
            (on = j.transformOrigin) == null ? void 0 : on.x,
            (ms = j.transformOrigin) == null ? void 0 : ms.y,
          ].join(" "),
          ...(((dr = j.hide) == null ? void 0 : dr.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none",
          }),
        },
        dir: e.dir,
        children: a.jsx(I1, {
          scope: n,
          placedSide: R,
          onArrowChange: C,
          arrowX: $,
          arrowY: X,
          shouldHideArrow: de,
          children: a.jsx(De.div, {
            "data-side": R,
            "data-align": z,
            ...x,
            ref: v,
            style: { ...x.style, animation: G ? void 0 : "none" },
          }),
        }),
      })
    );
  });
Jm.displayName = bu;
var eg = "PopperArrow",
  L1 = { top: "bottom", right: "left", bottom: "top", left: "right" },
  tg = y.forwardRef(function (t, n) {
    const { __scopePopper: r, ...o } = t,
      s = D1(eg, r),
      i = L1[s.placedSide];
    return a.jsx("span", {
      ref: s.onArrowChange,
      style: {
        position: "absolute",
        left: s.arrowX,
        top: s.arrowY,
        [i]: 0,
        transformOrigin: {
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0",
        }[s.placedSide],
        transform: {
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)",
        }[s.placedSide],
        visibility: s.shouldHideArrow ? "hidden" : void 0,
      },
      children: a.jsx(T1, {
        ...o,
        ref: n,
        style: { ...o.style, display: "block" },
      }),
    });
  });
tg.displayName = eg;
function _1(e) {
  return e !== null;
}
var F1 = (e) => ({
  name: "transformOrigin",
  options: e,
  fn(t) {
    var g, h, m;
    const { placement: n, rects: r, middlewareData: o } = t,
      i = ((g = o.arrow) == null ? void 0 : g.centerOffset) !== 0,
      l = i ? 0 : e.arrowWidth,
      c = i ? 0 : e.arrowHeight,
      [u, p] = ng(n),
      f = { start: "0%", center: "50%", end: "100%" }[p],
      d = (((h = o.arrow) == null ? void 0 : h.x) ?? 0) + l / 2,
      w = (((m = o.arrow) == null ? void 0 : m.y) ?? 0) + c / 2;
    let b = "",
      x = "";
    return (
      u === "bottom"
        ? ((b = i ? f : `${d}px`), (x = `${-c}px`))
        : u === "top"
          ? ((b = i ? f : `${d}px`), (x = `${r.floating.height + c}px`))
          : u === "right"
            ? ((b = `${-c}px`), (x = i ? f : `${w}px`))
            : u === "left" &&
              ((b = `${r.floating.width + c}px`), (x = i ? f : `${w}px`)),
      { data: { x: b, y: x } }
    );
  },
});
function ng(e) {
  const [t, n = "center"] = e.split("-");
  return [t, n];
}
var z1 = Zm,
  $1 = Jm,
  U1 = tg,
  [oa, cC] = em("Tooltip", [Km]),
  Su = Km(),
  rg = "TooltipProvider",
  W1 = 700,
  uf = "tooltip.open",
  [B1, og] = oa(rg),
  sg = (e) => {
    const {
        __scopeTooltip: t,
        delayDuration: n = W1,
        skipDelayDuration: r = 300,
        disableHoverableContent: o = !1,
        children: s,
      } = e,
      [i, l] = y.useState(!0),
      c = y.useRef(!1),
      u = y.useRef(0);
    return (
      y.useEffect(() => {
        const p = u.current;
        return () => window.clearTimeout(p);
      }, []),
      a.jsx(B1, {
        scope: t,
        isOpenDelayed: i,
        delayDuration: n,
        onOpen: y.useCallback(() => {
          (window.clearTimeout(u.current), l(!1));
        }, []),
        onClose: y.useCallback(() => {
          (window.clearTimeout(u.current),
            (u.current = window.setTimeout(() => l(!0), r)));
        }, [r]),
        isPointerInTransitRef: c,
        onPointerInTransitChange: y.useCallback((p) => {
          c.current = p;
        }, []),
        disableHoverableContent: o,
        children: s,
      })
    );
  };
sg.displayName = rg;
var ig = "Tooltip",
  [uC, sa] = oa(ig),
  cc = "TooltipTrigger",
  H1 = y.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      o = sa(cc, n),
      s = og(cc, n),
      i = Su(n),
      l = y.useRef(null),
      c = St(t, l, o.onTriggerChange),
      u = y.useRef(!1),
      p = y.useRef(!1),
      f = y.useCallback(() => (u.current = !1), []);
    return (
      y.useEffect(
        () => () => document.removeEventListener("pointerup", f),
        [f],
      ),
      a.jsx(z1, {
        asChild: !0,
        ...i,
        children: a.jsx(De.button, {
          "aria-describedby": o.open ? o.contentId : void 0,
          "data-state": o.stateAttribute,
          ...r,
          ref: c,
          onPointerMove: we(e.onPointerMove, (d) => {
            d.pointerType !== "touch" &&
              !p.current &&
              !s.isPointerInTransitRef.current &&
              (o.onTriggerEnter(), (p.current = !0));
          }),
          onPointerLeave: we(e.onPointerLeave, () => {
            (o.onTriggerLeave(), (p.current = !1));
          }),
          onPointerDown: we(e.onPointerDown, () => {
            ((u.current = !0),
              document.addEventListener("pointerup", f, { once: !0 }));
          }),
          onFocus: we(e.onFocus, () => {
            u.current || o.onOpen();
          }),
          onBlur: we(e.onBlur, o.onClose),
          onClick: we(e.onClick, o.onClose),
        }),
      })
    );
  });
H1.displayName = cc;
var V1 = "TooltipPortal",
  [dC, q1] = oa(V1, { forceMount: void 0 }),
  Jr = "TooltipContent",
  ag = y.forwardRef((e, t) => {
    const n = q1(Jr, e.__scopeTooltip),
      { forceMount: r = n.forceMount, side: o = "top", ...s } = e,
      i = sa(Jr, e.__scopeTooltip);
    return a.jsx(cu, {
      present: r || i.open,
      children: i.disableHoverableContent
        ? a.jsx(lg, { side: o, ...s, ref: t })
        : a.jsx(Q1, { side: o, ...s, ref: t }),
    });
  }),
  Q1 = y.forwardRef((e, t) => {
    const n = sa(Jr, e.__scopeTooltip),
      r = og(Jr, e.__scopeTooltip),
      o = y.useRef(null),
      s = St(t, o),
      [i, l] = y.useState(null),
      { trigger: c, onClose: u } = n,
      p = o.current,
      { onPointerInTransitChange: f } = r,
      d = y.useCallback(() => {
        (l(null), f(!1));
      }, [f]),
      w = y.useCallback(
        (b, x) => {
          const g = b.currentTarget,
            h = { x: b.clientX, y: b.clientY },
            m = Y1(h, g.getBoundingClientRect()),
            v = Z1(h, m),
            S = J1(x.getBoundingClientRect()),
            C = tb([...v, ...S]);
          (l(C), f(!0));
        },
        [f],
      );
    return (
      y.useEffect(() => () => d(), [d]),
      y.useEffect(() => {
        if (c && p) {
          const b = (g) => w(g, p),
            x = (g) => w(g, c);
          return (
            c.addEventListener("pointerleave", b),
            p.addEventListener("pointerleave", x),
            () => {
              (c.removeEventListener("pointerleave", b),
                p.removeEventListener("pointerleave", x));
            }
          );
        }
      }, [c, p, w, d]),
      y.useEffect(() => {
        if (i) {
          const b = (x) => {
            const g = x.target,
              h = { x: x.clientX, y: x.clientY },
              m =
                (c == null ? void 0 : c.contains(g)) ||
                (p == null ? void 0 : p.contains(g)),
              v = !eb(h, i);
            m ? d() : v && (d(), u());
          };
          return (
            document.addEventListener("pointermove", b),
            () => document.removeEventListener("pointermove", b)
          );
        }
      }, [c, p, i, u, d]),
      a.jsx(lg, { ...e, ref: s })
    );
  }),
  [G1, K1] = oa(ig, { isInside: !1 }),
  lg = y.forwardRef((e, t) => {
    const {
        __scopeTooltip: n,
        children: r,
        "aria-label": o,
        onEscapeKeyDown: s,
        onPointerDownOutside: i,
        ...l
      } = e,
      c = sa(Jr, n),
      u = Su(n),
      { onClose: p } = c;
    return (
      y.useEffect(
        () => (
          document.addEventListener(uf, p),
          () => document.removeEventListener(uf, p)
        ),
        [p],
      ),
      y.useEffect(() => {
        if (c.trigger) {
          const f = (d) => {
            const w = d.target;
            w != null && w.contains(c.trigger) && p();
          };
          return (
            window.addEventListener("scroll", f, { capture: !0 }),
            () => window.removeEventListener("scroll", f, { capture: !0 })
          );
        }
      }, [c.trigger, p]),
      a.jsx(lu, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: s,
        onPointerDownOutside: i,
        onFocusOutside: (f) => f.preventDefault(),
        onDismiss: p,
        children: a.jsxs($1, {
          "data-state": c.stateAttribute,
          ...u,
          ...l,
          ref: t,
          style: {
            ...l.style,
            "--radix-tooltip-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-tooltip-content-available-width":
              "var(--radix-popper-available-width)",
            "--radix-tooltip-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-tooltip-trigger-height":
              "var(--radix-popper-anchor-height)",
          },
          children: [
            a.jsx(Jh, { children: r }),
            a.jsx(G1, {
              scope: n,
              isInside: !0,
              children: a.jsx(Wx, {
                id: c.contentId,
                role: "tooltip",
                children: o || r,
              }),
            }),
          ],
        }),
      })
    );
  });
ag.displayName = Jr;
var cg = "TooltipArrow",
  X1 = y.forwardRef((e, t) => {
    const { __scopeTooltip: n, ...r } = e,
      o = Su(n);
    return K1(cg, n).isInside ? null : a.jsx(U1, { ...o, ...r, ref: t });
  });
X1.displayName = cg;
function Y1(e, t) {
  const n = Math.abs(t.top - e.y),
    r = Math.abs(t.bottom - e.y),
    o = Math.abs(t.right - e.x),
    s = Math.abs(t.left - e.x);
  switch (Math.min(n, r, o, s)) {
    case s:
      return "left";
    case o:
      return "right";
    case n:
      return "top";
    case r:
      return "bottom";
    default:
      throw new Error("unreachable");
  }
}
function Z1(e, t, n = 5) {
  const r = [];
  switch (t) {
    case "top":
      r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
      break;
    case "bottom":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
      break;
    case "left":
      r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
      break;
    case "right":
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
      break;
  }
  return r;
}
function J1(e) {
  const { top: t, right: n, bottom: r, left: o } = e;
  return [
    { x: o, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: o, y: r },
  ];
}
function eb(e, t) {
  const { x: n, y: r } = e;
  let o = !1;
  for (let s = 0, i = t.length - 1; s < t.length; i = s++) {
    const l = t[s].x,
      c = t[s].y,
      u = t[i].x,
      p = t[i].y;
    c > r != p > r && n < ((u - l) * (r - c)) / (p - c) + l && (o = !o);
  }
  return o;
}
function tb(e) {
  const t = e.slice();
  return (
    t.sort((n, r) =>
      n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0,
    ),
    nb(t)
  );
}
function nb(e) {
  if (e.length <= 1) return e.slice();
  const t = [];
  for (let r = 0; r < e.length; r++) {
    const o = e[r];
    for (; t.length >= 2; ) {
      const s = t[t.length - 1],
        i = t[t.length - 2];
      if ((s.x - i.x) * (o.y - i.y) >= (s.y - i.y) * (o.x - i.x)) t.pop();
      else break;
    }
    t.push(o);
  }
  t.pop();
  const n = [];
  for (let r = e.length - 1; r >= 0; r--) {
    const o = e[r];
    for (; n.length >= 2; ) {
      const s = n[n.length - 1],
        i = n[n.length - 2];
      if ((s.x - i.x) * (o.y - i.y) >= (s.y - i.y) * (o.x - i.x)) n.pop();
      else break;
    }
    n.push(o);
  }
  return (
    n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y
      ? t
      : t.concat(n)
  );
}
var rb = sg,
  ug = ag;
const ob = rb,
  sb = y.forwardRef(({ className: e, sideOffset: t = 4, ...n }, r) =>
    a.jsx(ug, {
      ref: r,
      sideOffset: t,
      className: re(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        e,
      ),
      ...n,
    }),
  );
sb.displayName = ug.displayName;
var ia = class {
    constructor() {
      ((this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this)));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          (this.listeners.delete(e), this.onUnsubscribe());
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  aa = typeof window > "u" || "Deno" in globalThis;
function mt() {}
function ib(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function ab(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function lb(e, t) {
  return Math.max(e + (t || 0) - Date.now(), 0);
}
function df(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function cb(e, t) {
  return typeof e == "function" ? e(t) : e;
}
function ff(e, t) {
  const {
    type: n = "all",
    exact: r,
    fetchStatus: o,
    predicate: s,
    queryKey: i,
    stale: l,
  } = e;
  if (i) {
    if (r) {
      if (t.queryHash !== Cu(i, t.options)) return !1;
    } else if (!ns(t.queryKey, i)) return !1;
  }
  if (n !== "all") {
    const c = t.isActive();
    if ((n === "active" && !c) || (n === "inactive" && c)) return !1;
  }
  return !(
    (typeof l == "boolean" && t.isStale() !== l) ||
    (o && o !== t.state.fetchStatus) ||
    (s && !s(t))
  );
}
function pf(e, t) {
  const { exact: n, status: r, predicate: o, mutationKey: s } = e;
  if (s) {
    if (!t.options.mutationKey) return !1;
    if (n) {
      if (ts(t.options.mutationKey) !== ts(s)) return !1;
    } else if (!ns(t.options.mutationKey, s)) return !1;
  }
  return !((r && t.state.status !== r) || (o && !o(t)));
}
function Cu(e, t) {
  return ((t == null ? void 0 : t.queryKeyHashFn) || ts)(e);
}
function ts(e) {
  return JSON.stringify(e, (t, n) =>
    uc(n)
      ? Object.keys(n)
          .sort()
          .reduce((r, o) => ((r[o] = n[o]), r), {})
      : n,
  );
}
function ns(e, t) {
  return e === t
    ? !0
    : typeof e != typeof t
      ? !1
      : e && t && typeof e == "object" && typeof t == "object"
        ? !Object.keys(t).some((n) => !ns(e[n], t[n]))
        : !1;
}
function dg(e, t) {
  if (e === t) return e;
  const n = hf(e) && hf(t);
  if (n || (uc(e) && uc(t))) {
    const r = n ? e : Object.keys(e),
      o = r.length,
      s = n ? t : Object.keys(t),
      i = s.length,
      l = n ? [] : {};
    let c = 0;
    for (let u = 0; u < i; u++) {
      const p = n ? u : s[u];
      ((!n && r.includes(p)) || n) && e[p] === void 0 && t[p] === void 0
        ? ((l[p] = void 0), c++)
        : ((l[p] = dg(e[p], t[p])), l[p] === e[p] && e[p] !== void 0 && c++);
    }
    return o === i && c === o ? e : l;
  }
  return t;
}
function hf(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function uc(e) {
  if (!mf(e)) return !1;
  const t = e.constructor;
  if (t === void 0) return !0;
  const n = t.prototype;
  return !(
    !mf(n) ||
    !n.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function mf(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function ub(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function db(e, t, n) {
  return typeof n.structuralSharing == "function"
    ? n.structuralSharing(e, t)
    : n.structuralSharing !== !1
      ? dg(e, t)
      : t;
}
function fb(e, t, n = 0) {
  const r = [...e, t];
  return n && r.length > n ? r.slice(1) : r;
}
function pb(e, t, n = 0) {
  const r = [t, ...e];
  return n && r.length > n ? r.slice(0, -1) : r;
}
var Nu = Symbol();
function fg(e, t) {
  return !e.queryFn && t != null && t.initialPromise
    ? () => t.initialPromise
    : !e.queryFn || e.queryFn === Nu
      ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
}
var Qn,
  gn,
  Lr,
  Af,
  hb =
    ((Af = class extends ia {
      constructor() {
        super();
        ee(this, Qn);
        ee(this, gn);
        ee(this, Lr);
        V(this, Lr, (t) => {
          if (!aa && window.addEventListener) {
            const n = () => t();
            return (
              window.addEventListener("visibilitychange", n, !1),
              () => {
                window.removeEventListener("visibilitychange", n);
              }
            );
          }
        });
      }
      onSubscribe() {
        P(this, gn) || this.setEventListener(P(this, Lr));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = P(this, gn)) == null || t.call(this), V(this, gn, void 0));
      }
      setEventListener(t) {
        var n;
        (V(this, Lr, t),
          (n = P(this, gn)) == null || n.call(this),
          V(
            this,
            gn,
            t((r) => {
              typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
            }),
          ));
      }
      setFocused(t) {
        P(this, Qn) !== t && (V(this, Qn, t), this.onFocus());
      }
      onFocus() {
        const t = this.isFocused();
        this.listeners.forEach((n) => {
          n(t);
        });
      }
      isFocused() {
        var t;
        return typeof P(this, Qn) == "boolean"
          ? P(this, Qn)
          : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !==
              "hidden";
      }
    }),
    (Qn = new WeakMap()),
    (gn = new WeakMap()),
    (Lr = new WeakMap()),
    Af),
  pg = new hb(),
  _r,
  vn,
  Fr,
  Tf,
  mb =
    ((Tf = class extends ia {
      constructor() {
        super();
        ee(this, _r, !0);
        ee(this, vn);
        ee(this, Fr);
        V(this, Fr, (t) => {
          if (!aa && window.addEventListener) {
            const n = () => t(!0),
              r = () => t(!1);
            return (
              window.addEventListener("online", n, !1),
              window.addEventListener("offline", r, !1),
              () => {
                (window.removeEventListener("online", n),
                  window.removeEventListener("offline", r));
              }
            );
          }
        });
      }
      onSubscribe() {
        P(this, vn) || this.setEventListener(P(this, Fr));
      }
      onUnsubscribe() {
        var t;
        this.hasListeners() ||
          ((t = P(this, vn)) == null || t.call(this), V(this, vn, void 0));
      }
      setEventListener(t) {
        var n;
        (V(this, Fr, t),
          (n = P(this, vn)) == null || n.call(this),
          V(this, vn, t(this.setOnline.bind(this))));
      }
      setOnline(t) {
        P(this, _r) !== t &&
          (V(this, _r, t),
          this.listeners.forEach((r) => {
            r(t);
          }));
      }
      isOnline() {
        return P(this, _r);
      }
    }),
    (_r = new WeakMap()),
    (vn = new WeakMap()),
    (Fr = new WeakMap()),
    Tf),
  Oi = new mb();
function gb() {
  let e, t;
  const n = new Promise((o, s) => {
    ((e = o), (t = s));
  });
  ((n.status = "pending"), n.catch(() => {}));
  function r(o) {
    (Object.assign(n, o), delete n.resolve, delete n.reject);
  }
  return (
    (n.resolve = (o) => {
      (r({ status: "fulfilled", value: o }), e(o));
    }),
    (n.reject = (o) => {
      (r({ status: "rejected", reason: o }), t(o));
    }),
    n
  );
}
function vb(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function hg(e) {
  return (e ?? "online") === "online" ? Oi.isOnline() : !0;
}
var mg = class extends Error {
  constructor(e) {
    (super("CancelledError"),
      (this.revert = e == null ? void 0 : e.revert),
      (this.silent = e == null ? void 0 : e.silent));
  }
};
function Xa(e) {
  return e instanceof mg;
}
function gg(e) {
  let t = !1,
    n = 0,
    r = !1,
    o;
  const s = gb(),
    i = (x) => {
      var g;
      r || (d(new mg(x)), (g = e.abort) == null || g.call(e));
    },
    l = () => {
      t = !0;
    },
    c = () => {
      t = !1;
    },
    u = () =>
      pg.isFocused() &&
      (e.networkMode === "always" || Oi.isOnline()) &&
      e.canRun(),
    p = () => hg(e.networkMode) && e.canRun(),
    f = (x) => {
      var g;
      r ||
        ((r = !0),
        (g = e.onSuccess) == null || g.call(e, x),
        o == null || o(),
        s.resolve(x));
    },
    d = (x) => {
      var g;
      r ||
        ((r = !0),
        (g = e.onError) == null || g.call(e, x),
        o == null || o(),
        s.reject(x));
    },
    w = () =>
      new Promise((x) => {
        var g;
        ((o = (h) => {
          (r || u()) && x(h);
        }),
          (g = e.onPause) == null || g.call(e));
      }).then(() => {
        var x;
        ((o = void 0), r || (x = e.onContinue) == null || x.call(e));
      }),
    b = () => {
      if (r) return;
      let x;
      const g = n === 0 ? e.initialPromise : void 0;
      try {
        x = g ?? e.fn();
      } catch (h) {
        x = Promise.reject(h);
      }
      Promise.resolve(x)
        .then(f)
        .catch((h) => {
          var N;
          if (r) return;
          const m = e.retry ?? (aa ? 0 : 3),
            v = e.retryDelay ?? vb,
            S = typeof v == "function" ? v(n, h) : v,
            C =
              m === !0 ||
              (typeof m == "number" && n < m) ||
              (typeof m == "function" && m(n, h));
          if (t || !C) {
            d(h);
            return;
          }
          (n++,
            (N = e.onFail) == null || N.call(e, n, h),
            ub(S)
              .then(() => (u() ? void 0 : w()))
              .then(() => {
                t ? d(h) : b();
              }));
        });
    };
  return {
    promise: s,
    cancel: i,
    continue: () => (o == null || o(), s),
    cancelRetry: l,
    continueRetry: c,
    canStart: p,
    start: () => (p() ? b() : w().then(b), s),
  };
}
function yb() {
  let e = [],
    t = 0,
    n = (l) => {
      l();
    },
    r = (l) => {
      l();
    },
    o = (l) => setTimeout(l, 0);
  const s = (l) => {
      t
        ? e.push(l)
        : o(() => {
            n(l);
          });
    },
    i = () => {
      const l = e;
      ((e = []),
        l.length &&
          o(() => {
            r(() => {
              l.forEach((c) => {
                n(c);
              });
            });
          }));
    };
  return {
    batch: (l) => {
      let c;
      t++;
      try {
        c = l();
      } finally {
        (t--, t || i());
      }
      return c;
    },
    batchCalls:
      (l) =>
      (...c) => {
        s(() => {
          l(...c);
        });
      },
    schedule: s,
    setNotifyFunction: (l) => {
      n = l;
    },
    setBatchNotifyFunction: (l) => {
      r = l;
    },
    setScheduler: (l) => {
      o = l;
    },
  };
}
var Fe = yb(),
  Gn,
  Rf,
  vg =
    ((Rf = class {
      constructor() {
        ee(this, Gn);
      }
      destroy() {
        this.clearGcTimeout();
      }
      scheduleGc() {
        (this.clearGcTimeout(),
          ab(this.gcTime) &&
            V(
              this,
              Gn,
              setTimeout(() => {
                this.optionalRemove();
              }, this.gcTime),
            ));
      }
      updateGcTime(e) {
        this.gcTime = Math.max(
          this.gcTime || 0,
          e ?? (aa ? 1 / 0 : 5 * 60 * 1e3),
        );
      }
      clearGcTimeout() {
        P(this, Gn) && (clearTimeout(P(this, Gn)), V(this, Gn, void 0));
      }
    }),
    (Gn = new WeakMap()),
    Rf),
  zr,
  $r,
  st,
  Me,
  ss,
  Kn,
  gt,
  Wt,
  Mf,
  xb =
    ((Mf = class extends vg {
      constructor(t) {
        super();
        ee(this, gt);
        ee(this, zr);
        ee(this, $r);
        ee(this, st);
        ee(this, Me);
        ee(this, ss);
        ee(this, Kn);
        (V(this, Kn, !1),
          V(this, ss, t.defaultOptions),
          this.setOptions(t.options),
          (this.observers = []),
          V(this, st, t.cache),
          (this.queryKey = t.queryKey),
          (this.queryHash = t.queryHash),
          V(this, zr, bb(this.options)),
          (this.state = t.state ?? P(this, zr)),
          this.scheduleGc());
      }
      get meta() {
        return this.options.meta;
      }
      get promise() {
        var t;
        return (t = P(this, Me)) == null ? void 0 : t.promise;
      }
      setOptions(t) {
        ((this.options = { ...P(this, ss), ...t }),
          this.updateGcTime(this.options.gcTime));
      }
      optionalRemove() {
        !this.observers.length &&
          this.state.fetchStatus === "idle" &&
          P(this, st).remove(this);
      }
      setData(t, n) {
        const r = db(this.state.data, t, this.options);
        return (
          Ae(this, gt, Wt).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual,
          }),
          r
        );
      }
      setState(t, n) {
        Ae(this, gt, Wt).call(this, {
          type: "setState",
          state: t,
          setStateOptions: n,
        });
      }
      cancel(t) {
        var r, o;
        const n = (r = P(this, Me)) == null ? void 0 : r.promise;
        return (
          (o = P(this, Me)) == null || o.cancel(t),
          n ? n.then(mt).catch(mt) : Promise.resolve()
        );
      }
      destroy() {
        (super.destroy(), this.cancel({ silent: !0 }));
      }
      reset() {
        (this.destroy(), this.setState(P(this, zr)));
      }
      isActive() {
        return this.observers.some((t) => cb(t.options.enabled, this) !== !1);
      }
      isDisabled() {
        return this.getObserversCount() > 0
          ? !this.isActive()
          : this.options.queryFn === Nu ||
              this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
      }
      isStale() {
        return this.state.isInvalidated
          ? !0
          : this.getObserversCount() > 0
            ? this.observers.some((t) => t.getCurrentResult().isStale)
            : this.state.data === void 0;
      }
      isStaleByTime(t = 0) {
        return (
          this.state.isInvalidated ||
          this.state.data === void 0 ||
          !lb(this.state.dataUpdatedAt, t)
        );
      }
      onFocus() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnWindowFocus());
        (t == null || t.refetch({ cancelRefetch: !1 }),
          (n = P(this, Me)) == null || n.continue());
      }
      onOnline() {
        var n;
        const t = this.observers.find((r) => r.shouldFetchOnReconnect());
        (t == null || t.refetch({ cancelRefetch: !1 }),
          (n = P(this, Me)) == null || n.continue());
      }
      addObserver(t) {
        this.observers.includes(t) ||
          (this.observers.push(t),
          this.clearGcTimeout(),
          P(this, st).notify({
            type: "observerAdded",
            query: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        this.observers.includes(t) &&
          ((this.observers = this.observers.filter((n) => n !== t)),
          this.observers.length ||
            (P(this, Me) &&
              (P(this, Kn)
                ? P(this, Me).cancel({ revert: !0 })
                : P(this, Me).cancelRetry()),
            this.scheduleGc()),
          P(this, st).notify({
            type: "observerRemoved",
            query: this,
            observer: t,
          }));
      }
      getObserversCount() {
        return this.observers.length;
      }
      invalidate() {
        this.state.isInvalidated ||
          Ae(this, gt, Wt).call(this, { type: "invalidate" });
      }
      fetch(t, n) {
        var c, u, p;
        if (this.state.fetchStatus !== "idle") {
          if (this.state.data !== void 0 && n != null && n.cancelRefetch)
            this.cancel({ silent: !0 });
          else if (P(this, Me))
            return (P(this, Me).continueRetry(), P(this, Me).promise);
        }
        if ((t && this.setOptions(t), !this.options.queryFn)) {
          const f = this.observers.find((d) => d.options.queryFn);
          f && this.setOptions(f.options);
        }
        const r = new AbortController(),
          o = (f) => {
            Object.defineProperty(f, "signal", {
              enumerable: !0,
              get: () => (V(this, Kn, !0), r.signal),
            });
          },
          s = () => {
            const f = fg(this.options, n),
              d = { queryKey: this.queryKey, meta: this.meta };
            return (
              o(d),
              V(this, Kn, !1),
              this.options.persister ? this.options.persister(f, d, this) : f(d)
            );
          },
          i = {
            fetchOptions: n,
            options: this.options,
            queryKey: this.queryKey,
            state: this.state,
            fetchFn: s,
          };
        (o(i),
          (c = this.options.behavior) == null || c.onFetch(i, this),
          V(this, $r, this.state),
          (this.state.fetchStatus === "idle" ||
            this.state.fetchMeta !==
              ((u = i.fetchOptions) == null ? void 0 : u.meta)) &&
            Ae(this, gt, Wt).call(this, {
              type: "fetch",
              meta: (p = i.fetchOptions) == null ? void 0 : p.meta,
            }));
        const l = (f) => {
          var d, w, b, x;
          ((Xa(f) && f.silent) ||
            Ae(this, gt, Wt).call(this, { type: "error", error: f }),
            Xa(f) ||
              ((w = (d = P(this, st).config).onError) == null ||
                w.call(d, f, this),
              (x = (b = P(this, st).config).onSettled) == null ||
                x.call(b, this.state.data, f, this)),
            this.scheduleGc());
        };
        return (
          V(
            this,
            Me,
            gg({
              initialPromise: n == null ? void 0 : n.initialPromise,
              fn: i.fetchFn,
              abort: r.abort.bind(r),
              onSuccess: (f) => {
                var d, w, b, x;
                if (f === void 0) {
                  l(new Error(`${this.queryHash} data is undefined`));
                  return;
                }
                try {
                  this.setData(f);
                } catch (g) {
                  l(g);
                  return;
                }
                ((w = (d = P(this, st).config).onSuccess) == null ||
                  w.call(d, f, this),
                  (x = (b = P(this, st).config).onSettled) == null ||
                    x.call(b, f, this.state.error, this),
                  this.scheduleGc());
              },
              onError: l,
              onFail: (f, d) => {
                Ae(this, gt, Wt).call(this, {
                  type: "failed",
                  failureCount: f,
                  error: d,
                });
              },
              onPause: () => {
                Ae(this, gt, Wt).call(this, { type: "pause" });
              },
              onContinue: () => {
                Ae(this, gt, Wt).call(this, { type: "continue" });
              },
              retry: i.options.retry,
              retryDelay: i.options.retryDelay,
              networkMode: i.options.networkMode,
              canRun: () => !0,
            }),
          ),
          P(this, Me).start()
        );
      }
    }),
    (zr = new WeakMap()),
    ($r = new WeakMap()),
    (st = new WeakMap()),
    (Me = new WeakMap()),
    (ss = new WeakMap()),
    (Kn = new WeakMap()),
    (gt = new WeakSet()),
    (Wt = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              fetchFailureCount: t.failureCount,
              fetchFailureReason: t.error,
            };
          case "pause":
            return { ...r, fetchStatus: "paused" };
          case "continue":
            return { ...r, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...r,
              ...wb(r.data, this.options),
              fetchMeta: t.meta ?? null,
            };
          case "success":
            return {
              ...r,
              data: t.data,
              dataUpdateCount: r.dataUpdateCount + 1,
              dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: "success",
              ...(!t.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
          case "error":
            const o = t.error;
            return Xa(o) && o.revert && P(this, $r)
              ? { ...P(this, $r), fetchStatus: "idle" }
              : {
                  ...r,
                  error: o,
                  errorUpdateCount: r.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: r.fetchFailureCount + 1,
                  fetchFailureReason: o,
                  fetchStatus: "idle",
                  status: "error",
                };
          case "invalidate":
            return { ...r, isInvalidated: !0 };
          case "setState":
            return { ...r, ...t.state };
        }
      };
      ((this.state = n(this.state)),
        Fe.batch(() => {
          (this.observers.forEach((r) => {
            r.onQueryUpdate();
          }),
            P(this, st).notify({ query: this, type: "updated", action: t }));
        }));
    }),
    Mf);
function wb(e, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: hg(t.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function bb(e) {
  const t =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    n = t !== void 0,
    r = n
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: t,
    dataUpdateCount: 0,
    dataUpdatedAt: n ? (r ?? Date.now()) : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: n ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var Mt,
  Of,
  Sb =
    ((Of = class extends ia {
      constructor(t = {}) {
        super();
        ee(this, Mt);
        ((this.config = t), V(this, Mt, new Map()));
      }
      build(t, n, r) {
        const o = n.queryKey,
          s = n.queryHash ?? Cu(o, n);
        let i = this.get(s);
        return (
          i ||
            ((i = new xb({
              cache: this,
              queryKey: o,
              queryHash: s,
              options: t.defaultQueryOptions(n),
              state: r,
              defaultOptions: t.getQueryDefaults(o),
            })),
            this.add(i)),
          i
        );
      }
      add(t) {
        P(this, Mt).has(t.queryHash) ||
          (P(this, Mt).set(t.queryHash, t),
          this.notify({ type: "added", query: t }));
      }
      remove(t) {
        const n = P(this, Mt).get(t.queryHash);
        n &&
          (t.destroy(),
          n === t && P(this, Mt).delete(t.queryHash),
          this.notify({ type: "removed", query: t }));
      }
      clear() {
        Fe.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      get(t) {
        return P(this, Mt).get(t);
      }
      getAll() {
        return [...P(this, Mt).values()];
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => ff(n, r));
      }
      findAll(t = {}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter((r) => ff(t, r)) : n;
      }
      notify(t) {
        Fe.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      onFocus() {
        Fe.batch(() => {
          this.getAll().forEach((t) => {
            t.onFocus();
          });
        });
      }
      onOnline() {
        Fe.batch(() => {
          this.getAll().forEach((t) => {
            t.onOnline();
          });
        });
      }
    }),
    (Mt = new WeakMap()),
    Of),
  Ot,
  Le,
  Xn,
  It,
  dn,
  If,
  Cb =
    ((If = class extends vg {
      constructor(t) {
        super();
        ee(this, It);
        ee(this, Ot);
        ee(this, Le);
        ee(this, Xn);
        ((this.mutationId = t.mutationId),
          V(this, Le, t.mutationCache),
          V(this, Ot, []),
          (this.state = t.state || Nb()),
          this.setOptions(t.options),
          this.scheduleGc());
      }
      setOptions(t) {
        ((this.options = t), this.updateGcTime(this.options.gcTime));
      }
      get meta() {
        return this.options.meta;
      }
      addObserver(t) {
        P(this, Ot).includes(t) ||
          (P(this, Ot).push(t),
          this.clearGcTimeout(),
          P(this, Le).notify({
            type: "observerAdded",
            mutation: this,
            observer: t,
          }));
      }
      removeObserver(t) {
        (V(
          this,
          Ot,
          P(this, Ot).filter((n) => n !== t),
        ),
          this.scheduleGc(),
          P(this, Le).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t,
          }));
      }
      optionalRemove() {
        P(this, Ot).length ||
          (this.state.status === "pending"
            ? this.scheduleGc()
            : P(this, Le).remove(this));
      }
      continue() {
        var t;
        return (
          ((t = P(this, Xn)) == null ? void 0 : t.continue()) ??
          this.execute(this.state.variables)
        );
      }
      async execute(t) {
        var o, s, i, l, c, u, p, f, d, w, b, x, g, h, m, v, S, C, N, k;
        V(
          this,
          Xn,
          gg({
            fn: () =>
              this.options.mutationFn
                ? this.options.mutationFn(t)
                : Promise.reject(new Error("No mutationFn found")),
            onFail: (E, D) => {
              Ae(this, It, dn).call(this, {
                type: "failed",
                failureCount: E,
                error: D,
              });
            },
            onPause: () => {
              Ae(this, It, dn).call(this, { type: "pause" });
            },
            onContinue: () => {
              Ae(this, It, dn).call(this, { type: "continue" });
            },
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => P(this, Le).canRun(this),
          }),
        );
        const n = this.state.status === "pending",
          r = !P(this, Xn).canStart();
        try {
          if (!n) {
            (Ae(this, It, dn).call(this, {
              type: "pending",
              variables: t,
              isPaused: r,
            }),
              await ((s = (o = P(this, Le).config).onMutate) == null
                ? void 0
                : s.call(o, t, this)));
            const D = await ((l = (i = this.options).onMutate) == null
              ? void 0
              : l.call(i, t));
            D !== this.state.context &&
              Ae(this, It, dn).call(this, {
                type: "pending",
                context: D,
                variables: t,
                isPaused: r,
              });
          }
          const E = await P(this, Xn).start();
          return (
            await ((u = (c = P(this, Le).config).onSuccess) == null
              ? void 0
              : u.call(c, E, t, this.state.context, this)),
            await ((f = (p = this.options).onSuccess) == null
              ? void 0
              : f.call(p, E, t, this.state.context)),
            await ((w = (d = P(this, Le).config).onSettled) == null
              ? void 0
              : w.call(
                  d,
                  E,
                  null,
                  this.state.variables,
                  this.state.context,
                  this,
                )),
            await ((x = (b = this.options).onSettled) == null
              ? void 0
              : x.call(b, E, null, t, this.state.context)),
            Ae(this, It, dn).call(this, { type: "success", data: E }),
            E
          );
        } catch (E) {
          try {
            throw (
              await ((h = (g = P(this, Le).config).onError) == null
                ? void 0
                : h.call(g, E, t, this.state.context, this)),
              await ((v = (m = this.options).onError) == null
                ? void 0
                : v.call(m, E, t, this.state.context)),
              await ((C = (S = P(this, Le).config).onSettled) == null
                ? void 0
                : C.call(
                    S,
                    void 0,
                    E,
                    this.state.variables,
                    this.state.context,
                    this,
                  )),
              await ((k = (N = this.options).onSettled) == null
                ? void 0
                : k.call(N, void 0, E, t, this.state.context)),
              E
            );
          } finally {
            Ae(this, It, dn).call(this, { type: "error", error: E });
          }
        } finally {
          P(this, Le).runNext(this);
        }
      }
    }),
    (Ot = new WeakMap()),
    (Le = new WeakMap()),
    (Xn = new WeakMap()),
    (It = new WeakSet()),
    (dn = function (t) {
      const n = (r) => {
        switch (t.type) {
          case "failed":
            return {
              ...r,
              failureCount: t.failureCount,
              failureReason: t.error,
            };
          case "pause":
            return { ...r, isPaused: !0 };
          case "continue":
            return { ...r, isPaused: !1 };
          case "pending":
            return {
              ...r,
              context: t.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: t.isPaused,
              status: "pending",
              variables: t.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...r,
              data: t.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...r,
              data: void 0,
              error: t.error,
              failureCount: r.failureCount + 1,
              failureReason: t.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      ((this.state = n(this.state)),
        Fe.batch(() => {
          (P(this, Ot).forEach((r) => {
            r.onMutationUpdate(t);
          }),
            P(this, Le).notify({ mutation: this, type: "updated", action: t }));
        }));
    }),
    If);
function Nb() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var Ge,
  is,
  Df,
  kb =
    ((Df = class extends ia {
      constructor(t = {}) {
        super();
        ee(this, Ge);
        ee(this, is);
        ((this.config = t), V(this, Ge, new Map()), V(this, is, Date.now()));
      }
      build(t, n, r) {
        const o = new Cb({
          mutationCache: this,
          mutationId: ++xs(this, is)._,
          options: t.defaultMutationOptions(n),
          state: r,
        });
        return (this.add(o), o);
      }
      add(t) {
        const n = Us(t),
          r = P(this, Ge).get(n) ?? [];
        (r.push(t),
          P(this, Ge).set(n, r),
          this.notify({ type: "added", mutation: t }));
      }
      remove(t) {
        var r;
        const n = Us(t);
        if (P(this, Ge).has(n)) {
          const o =
            (r = P(this, Ge).get(n)) == null
              ? void 0
              : r.filter((s) => s !== t);
          o && (o.length === 0 ? P(this, Ge).delete(n) : P(this, Ge).set(n, o));
        }
        this.notify({ type: "removed", mutation: t });
      }
      canRun(t) {
        var r;
        const n =
          (r = P(this, Ge).get(Us(t))) == null
            ? void 0
            : r.find((o) => o.state.status === "pending");
        return !n || n === t;
      }
      runNext(t) {
        var r;
        const n =
          (r = P(this, Ge).get(Us(t))) == null
            ? void 0
            : r.find((o) => o !== t && o.state.isPaused);
        return (n == null ? void 0 : n.continue()) ?? Promise.resolve();
      }
      clear() {
        Fe.batch(() => {
          this.getAll().forEach((t) => {
            this.remove(t);
          });
        });
      }
      getAll() {
        return [...P(this, Ge).values()].flat();
      }
      find(t) {
        const n = { exact: !0, ...t };
        return this.getAll().find((r) => pf(n, r));
      }
      findAll(t = {}) {
        return this.getAll().filter((n) => pf(t, n));
      }
      notify(t) {
        Fe.batch(() => {
          this.listeners.forEach((n) => {
            n(t);
          });
        });
      }
      resumePausedMutations() {
        const t = this.getAll().filter((n) => n.state.isPaused);
        return Fe.batch(() =>
          Promise.all(t.map((n) => n.continue().catch(mt))),
        );
      }
    }),
    (Ge = new WeakMap()),
    (is = new WeakMap()),
    Df);
function Us(e) {
  var t;
  return (
    ((t = e.options.scope) == null ? void 0 : t.id) ?? String(e.mutationId)
  );
}
function gf(e) {
  return {
    onFetch: (t, n) => {
      var p, f, d, w, b;
      const r = t.options,
        o =
          (d =
            (f = (p = t.fetchOptions) == null ? void 0 : p.meta) == null
              ? void 0
              : f.fetchMore) == null
            ? void 0
            : d.direction,
        s = ((w = t.state.data) == null ? void 0 : w.pages) || [],
        i = ((b = t.state.data) == null ? void 0 : b.pageParams) || [];
      let l = { pages: [], pageParams: [] },
        c = 0;
      const u = async () => {
        let x = !1;
        const g = (v) => {
            Object.defineProperty(v, "signal", {
              enumerable: !0,
              get: () => (
                t.signal.aborted
                  ? (x = !0)
                  : t.signal.addEventListener("abort", () => {
                      x = !0;
                    }),
                t.signal
              ),
            });
          },
          h = fg(t.options, t.fetchOptions),
          m = async (v, S, C) => {
            if (x) return Promise.reject();
            if (S == null && v.pages.length) return Promise.resolve(v);
            const N = {
              queryKey: t.queryKey,
              pageParam: S,
              direction: C ? "backward" : "forward",
              meta: t.options.meta,
            };
            g(N);
            const k = await h(N),
              { maxPages: E } = t.options,
              D = C ? pb : fb;
            return {
              pages: D(v.pages, k, E),
              pageParams: D(v.pageParams, S, E),
            };
          };
        if (o && s.length) {
          const v = o === "backward",
            S = v ? jb : vf,
            C = { pages: s, pageParams: i },
            N = S(r, C);
          l = await m(C, N, v);
        } else {
          const v = e ?? s.length;
          do {
            const S = c === 0 ? (i[0] ?? r.initialPageParam) : vf(r, l);
            if (c > 0 && S == null) break;
            ((l = await m(l, S)), c++);
          } while (c < v);
        }
        return l;
      };
      t.options.persister
        ? (t.fetchFn = () => {
            var x, g;
            return (g = (x = t.options).persister) == null
              ? void 0
              : g.call(
                  x,
                  u,
                  {
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal,
                  },
                  n,
                );
          })
        : (t.fetchFn = u);
    },
  };
}
function vf(e, { pages: t, pageParams: n }) {
  const r = t.length - 1;
  return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
}
function jb(e, { pages: t, pageParams: n }) {
  var r;
  return t.length > 0
    ? (r = e.getPreviousPageParam) == null
      ? void 0
      : r.call(e, t[0], t, n[0], n)
    : void 0;
}
var me,
  yn,
  xn,
  Ur,
  Wr,
  wn,
  Br,
  Hr,
  Lf,
  Eb =
    ((Lf = class {
      constructor(e = {}) {
        ee(this, me);
        ee(this, yn);
        ee(this, xn);
        ee(this, Ur);
        ee(this, Wr);
        ee(this, wn);
        ee(this, Br);
        ee(this, Hr);
        (V(this, me, e.queryCache || new Sb()),
          V(this, yn, e.mutationCache || new kb()),
          V(this, xn, e.defaultOptions || {}),
          V(this, Ur, new Map()),
          V(this, Wr, new Map()),
          V(this, wn, 0));
      }
      mount() {
        (xs(this, wn)._++,
          P(this, wn) === 1 &&
            (V(
              this,
              Br,
              pg.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), P(this, me).onFocus());
              }),
            ),
            V(
              this,
              Hr,
              Oi.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), P(this, me).onOnline());
              }),
            )));
      }
      unmount() {
        var e, t;
        (xs(this, wn)._--,
          P(this, wn) === 0 &&
            ((e = P(this, Br)) == null || e.call(this),
            V(this, Br, void 0),
            (t = P(this, Hr)) == null || t.call(this),
            V(this, Hr, void 0)));
      }
      isFetching(e) {
        return P(this, me).findAll({ ...e, fetchStatus: "fetching" }).length;
      }
      isMutating(e) {
        return P(this, yn).findAll({ ...e, status: "pending" }).length;
      }
      getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = P(this, me).get(t.queryHash)) == null
          ? void 0
          : n.state.data;
      }
      ensureQueryData(e) {
        const t = this.getQueryData(e.queryKey);
        if (t === void 0) return this.fetchQuery(e);
        {
          const n = this.defaultQueryOptions(e),
            r = P(this, me).build(this, n);
          return (
            e.revalidateIfStale &&
              r.isStaleByTime(df(n.staleTime, r)) &&
              this.prefetchQuery(n),
            Promise.resolve(t)
          );
        }
      }
      getQueriesData(e) {
        return P(this, me)
          .findAll(e)
          .map(({ queryKey: t, state: n }) => {
            const r = n.data;
            return [t, r];
          });
      }
      setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({ queryKey: e }),
          o = P(this, me).get(r.queryHash),
          s = o == null ? void 0 : o.state.data,
          i = ib(t, s);
        if (i !== void 0)
          return P(this, me)
            .build(this, r)
            .setData(i, { ...n, manual: !0 });
      }
      setQueriesData(e, t, n) {
        return Fe.batch(() =>
          P(this, me)
            .findAll(e)
            .map(({ queryKey: r }) => [r, this.setQueryData(r, t, n)]),
        );
      }
      getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({ queryKey: e });
        return (n = P(this, me).get(t.queryHash)) == null ? void 0 : n.state;
      }
      removeQueries(e) {
        const t = P(this, me);
        Fe.batch(() => {
          t.findAll(e).forEach((n) => {
            t.remove(n);
          });
        });
      }
      resetQueries(e, t) {
        const n = P(this, me),
          r = { type: "active", ...e };
        return Fe.batch(
          () => (
            n.findAll(e).forEach((o) => {
              o.reset();
            }),
            this.refetchQueries(r, t)
          ),
        );
      }
      cancelQueries(e = {}, t = {}) {
        const n = { revert: !0, ...t },
          r = Fe.batch(() =>
            P(this, me)
              .findAll(e)
              .map((o) => o.cancel(n)),
          );
        return Promise.all(r).then(mt).catch(mt);
      }
      invalidateQueries(e = {}, t = {}) {
        return Fe.batch(() => {
          if (
            (P(this, me)
              .findAll(e)
              .forEach((r) => {
                r.invalidate();
              }),
            e.refetchType === "none")
          )
            return Promise.resolve();
          const n = { ...e, type: e.refetchType ?? e.type ?? "active" };
          return this.refetchQueries(n, t);
        });
      }
      refetchQueries(e = {}, t) {
        const n = {
            ...t,
            cancelRefetch: (t == null ? void 0 : t.cancelRefetch) ?? !0,
          },
          r = Fe.batch(() =>
            P(this, me)
              .findAll(e)
              .filter((o) => !o.isDisabled())
              .map((o) => {
                let s = o.fetch(void 0, n);
                return (
                  n.throwOnError || (s = s.catch(mt)),
                  o.state.fetchStatus === "paused" ? Promise.resolve() : s
                );
              }),
          );
        return Promise.all(r).then(mt);
      }
      fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = P(this, me).build(this, t);
        return n.isStaleByTime(df(t.staleTime, n))
          ? n.fetch(t)
          : Promise.resolve(n.state.data);
      }
      prefetchQuery(e) {
        return this.fetchQuery(e).then(mt).catch(mt);
      }
      fetchInfiniteQuery(e) {
        return ((e.behavior = gf(e.pages)), this.fetchQuery(e));
      }
      prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(mt).catch(mt);
      }
      ensureInfiniteQueryData(e) {
        return ((e.behavior = gf(e.pages)), this.ensureQueryData(e));
      }
      resumePausedMutations() {
        return Oi.isOnline()
          ? P(this, yn).resumePausedMutations()
          : Promise.resolve();
      }
      getQueryCache() {
        return P(this, me);
      }
      getMutationCache() {
        return P(this, yn);
      }
      getDefaultOptions() {
        return P(this, xn);
      }
      setDefaultOptions(e) {
        V(this, xn, e);
      }
      setQueryDefaults(e, t) {
        P(this, Ur).set(ts(e), { queryKey: e, defaultOptions: t });
      }
      getQueryDefaults(e) {
        const t = [...P(this, Ur).values()];
        let n = {};
        return (
          t.forEach((r) => {
            ns(e, r.queryKey) && (n = { ...n, ...r.defaultOptions });
          }),
          n
        );
      }
      setMutationDefaults(e, t) {
        P(this, Wr).set(ts(e), { mutationKey: e, defaultOptions: t });
      }
      getMutationDefaults(e) {
        const t = [...P(this, Wr).values()];
        let n = {};
        return (
          t.forEach((r) => {
            ns(e, r.mutationKey) && (n = { ...n, ...r.defaultOptions });
          }),
          n
        );
      }
      defaultQueryOptions(e) {
        if (e._defaulted) return e;
        const t = {
          ...P(this, xn).queries,
          ...this.getQueryDefaults(e.queryKey),
          ...e,
          _defaulted: !0,
        };
        return (
          t.queryHash || (t.queryHash = Cu(t.queryKey, t)),
          t.refetchOnReconnect === void 0 &&
            (t.refetchOnReconnect = t.networkMode !== "always"),
          t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
          !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
          t.enabled !== !0 && t.queryFn === Nu && (t.enabled = !1),
          t
        );
      }
      defaultMutationOptions(e) {
        return e != null && e._defaulted
          ? e
          : {
              ...P(this, xn).mutations,
              ...((e == null ? void 0 : e.mutationKey) &&
                this.getMutationDefaults(e.mutationKey)),
              ...e,
              _defaulted: !0,
            };
      }
      clear() {
        (P(this, me).clear(), P(this, yn).clear());
      }
    }),
    (me = new WeakMap()),
    (yn = new WeakMap()),
    (xn = new WeakMap()),
    (Ur = new WeakMap()),
    (Wr = new WeakMap()),
    (wn = new WeakMap()),
    (Br = new WeakMap()),
    (Hr = new WeakMap()),
    Lf),
  Pb = y.createContext(void 0),
  Ab = ({ client: e, children: t }) => (
    y.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e],
    ),
    a.jsx(Pb.Provider, { value: e, children: t })
  );
/**
 * @remix-run/router v1.20.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function rs() {
  return (
    (rs = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    rs.apply(this, arguments)
  );
}
var Cn;
(function (e) {
  ((e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE"));
})(Cn || (Cn = {}));
const yf = "popstate";
function Tb(e) {
  e === void 0 && (e = {});
  function t(o, s) {
    let {
      pathname: i = "/",
      search: l = "",
      hash: c = "",
    } = cr(o.location.hash.substr(1));
    return (
      !i.startsWith("/") && !i.startsWith(".") && (i = "/" + i),
      dc(
        "",
        { pathname: i, search: l, hash: c },
        (s.state && s.state.usr) || null,
        (s.state && s.state.key) || "default",
      )
    );
  }
  function n(o, s) {
    let i = o.document.querySelector("base"),
      l = "";
    if (i && i.getAttribute("href")) {
      let c = o.location.href,
        u = c.indexOf("#");
      l = u === -1 ? c : c.slice(0, u);
    }
    return l + "#" + (typeof s == "string" ? s : yg(s));
  }
  function r(o, s) {
    ku(
      o.pathname.charAt(0) === "/",
      "relative pathnames are not supported in hash history.push(" +
        JSON.stringify(s) +
        ")",
    );
  }
  return Mb(t, n, r, e);
}
function Se(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function ku(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function Rb() {
  return Math.random().toString(36).substr(2, 8);
}
function xf(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function dc(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    rs(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? cr(t) : t,
      { state: n, key: (t && t.key) || r || Rb() },
    )
  );
}
function yg(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function cr(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    (r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e));
  }
  return t;
}
function Mb(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: o = document.defaultView, v5Compat: s = !1 } = r,
    i = o.history,
    l = Cn.Pop,
    c = null,
    u = p();
  u == null && ((u = 0), i.replaceState(rs({}, i.state, { idx: u }), ""));
  function p() {
    return (i.state || { idx: null }).idx;
  }
  function f() {
    l = Cn.Pop;
    let g = p(),
      h = g == null ? null : g - u;
    ((u = g), c && c({ action: l, location: x.location, delta: h }));
  }
  function d(g, h) {
    l = Cn.Push;
    let m = dc(x.location, g, h);
    (n && n(m, g), (u = p() + 1));
    let v = xf(m, u),
      S = x.createHref(m);
    try {
      i.pushState(v, "", S);
    } catch (C) {
      if (C instanceof DOMException && C.name === "DataCloneError") throw C;
      o.location.assign(S);
    }
    s && c && c({ action: l, location: x.location, delta: 1 });
  }
  function w(g, h) {
    l = Cn.Replace;
    let m = dc(x.location, g, h);
    (n && n(m, g), (u = p()));
    let v = xf(m, u),
      S = x.createHref(m);
    (i.replaceState(v, "", S),
      s && c && c({ action: l, location: x.location, delta: 0 }));
  }
  function b(g) {
    let h = o.location.origin !== "null" ? o.location.origin : o.location.href,
      m = typeof g == "string" ? g : yg(g);
    return (
      (m = m.replace(/ $/, "%20")),
      Se(
        h,
        "No window.location.(origin|href) available to create URL for href: " +
          m,
      ),
      new URL(m, h)
    );
  }
  let x = {
    get action() {
      return l;
    },
    get location() {
      return e(o, i);
    },
    listen(g) {
      if (c) throw new Error("A history only accepts one active listener");
      return (
        o.addEventListener(yf, f),
        (c = g),
        () => {
          (o.removeEventListener(yf, f), (c = null));
        }
      );
    },
    createHref(g) {
      return t(o, g);
    },
    createURL: b,
    encodeLocation(g) {
      let h = b(g);
      return { pathname: h.pathname, search: h.search, hash: h.hash };
    },
    push: d,
    replace: w,
    go(g) {
      return i.go(g);
    },
  };
  return x;
}
var wf;
(function (e) {
  ((e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error"));
})(wf || (wf = {}));
function Ob(e, t, n) {
  return (n === void 0 && (n = "/"), Ib(e, t, n, !1));
}
function Ib(e, t, n, r) {
  let o = typeof t == "string" ? cr(t) : t,
    s = bg(o.pathname || "/", n);
  if (s == null) return null;
  let i = xg(e);
  Db(i);
  let l = null;
  for (let c = 0; l == null && c < i.length; ++c) {
    let u = qb(s);
    l = Hb(i[c], u, r);
  }
  return l;
}
function xg(e, t, n, r) {
  (t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = ""));
  let o = (s, i, l) => {
    let c = {
      relativePath: l === void 0 ? s.path || "" : l,
      caseSensitive: s.caseSensitive === !0,
      childrenIndex: i,
      route: s,
    };
    c.relativePath.startsWith("/") &&
      (Se(
        c.relativePath.startsWith(r),
        'Absolute route path "' +
          c.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes.",
      ),
      (c.relativePath = c.relativePath.slice(r.length)));
    let u = Jn([r, c.relativePath]),
      p = n.concat(c);
    (s.children &&
      s.children.length > 0 &&
      (Se(
        s.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + u + '".'),
      ),
      xg(s.children, t, p, u)),
      !(s.path == null && !s.index) &&
        t.push({ path: u, score: Wb(u, s.index), routesMeta: p }));
  };
  return (
    e.forEach((s, i) => {
      var l;
      if (s.path === "" || !((l = s.path) != null && l.includes("?"))) o(s, i);
      else for (let c of wg(s.path)) o(s, i, c);
    }),
    t
  );
}
function wg(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    o = n.endsWith("?"),
    s = n.replace(/\?$/, "");
  if (r.length === 0) return o ? [s, ""] : [s];
  let i = wg(r.join("/")),
    l = [];
  return (
    l.push(...i.map((c) => (c === "" ? s : [s, c].join("/")))),
    o && l.push(...i),
    l.map((c) => (e.startsWith("/") && c === "" ? "/" : c))
  );
}
function Db(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : Bb(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex),
        ),
  );
}
const Lb = /^:[\w-]+$/,
  _b = 3,
  Fb = 2,
  zb = 1,
  $b = 10,
  Ub = -2,
  bf = (e) => e === "*";
function Wb(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(bf) && (r += Ub),
    t && (r += Fb),
    n
      .filter((o) => !bf(o))
      .reduce((o, s) => o + (Lb.test(s) ? _b : s === "" ? zb : $b), r)
  );
}
function Bb(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, o) => r === t[o])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function Hb(e, t, n) {
  let { routesMeta: r } = e,
    o = {},
    s = "/",
    i = [];
  for (let l = 0; l < r.length; ++l) {
    let c = r[l],
      u = l === r.length - 1,
      p = s === "/" ? t : t.slice(s.length) || "/",
      f = Sf(
        { path: c.relativePath, caseSensitive: c.caseSensitive, end: u },
        p,
      ),
      d = c.route;
    if (
      (!f &&
        u &&
        n &&
        !r[r.length - 1].route.index &&
        (f = Sf(
          { path: c.relativePath, caseSensitive: c.caseSensitive, end: !1 },
          p,
        )),
      !f)
    )
      return null;
    (Object.assign(o, f.params),
      i.push({
        params: o,
        pathname: Jn([s, f.pathname]),
        pathnameBase: Zb(Jn([s, f.pathnameBase])),
        route: d,
      }),
      f.pathnameBase !== "/" && (s = Jn([s, f.pathnameBase])));
  }
  return i;
}
function Sf(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = Vb(e.path, e.caseSensitive, e.end),
    o = t.match(n);
  if (!o) return null;
  let s = o[0],
    i = s.replace(/(.)\/+$/, "$1"),
    l = o.slice(1);
  return {
    params: r.reduce((u, p, f) => {
      let { paramName: d, isOptional: w } = p;
      if (d === "*") {
        let x = l[f] || "";
        i = s.slice(0, s.length - x.length).replace(/(.)\/+$/, "$1");
      }
      const b = l[f];
      return (
        w && !b ? (u[d] = void 0) : (u[d] = (b || "").replace(/%2F/g, "/")),
        u
      );
    }, {}),
    pathname: s,
    pathnameBase: i,
    pattern: e,
  };
}
function Vb(e, t, n) {
  (t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    ku(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'),
    ));
  let r = [],
    o =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (i, l, c) => (
            r.push({ paramName: l, isOptional: c != null }),
            c ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
        ? (o += "\\/*$")
        : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o, t ? void 0 : "i"), r]
  );
}
function qb(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      ku(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ")."),
      ),
      e
    );
  }
}
function bg(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function Qb(e, t) {
  t === void 0 && (t = "/");
  let {
    pathname: n,
    search: r = "",
    hash: o = "",
  } = typeof e == "string" ? cr(e) : e;
  return {
    pathname: n ? (n.startsWith("/") ? n : Gb(n, t)) : t,
    search: Jb(r),
    hash: eS(o),
  };
}
function Gb(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((o) => {
      o === ".." ? n.length > 1 && n.pop() : o !== "." && n.push(o);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function Ya(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function Kb(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0),
  );
}
function Xb(e, t) {
  let n = Kb(e);
  return t
    ? n.map((r, o) => (o === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function Yb(e, t, n, r) {
  r === void 0 && (r = !1);
  let o;
  typeof e == "string"
    ? (o = cr(e))
    : ((o = rs({}, e)),
      Se(
        !o.pathname || !o.pathname.includes("?"),
        Ya("?", "pathname", "search", o),
      ),
      Se(
        !o.pathname || !o.pathname.includes("#"),
        Ya("#", "pathname", "hash", o),
      ),
      Se(!o.search || !o.search.includes("#"), Ya("#", "search", "hash", o)));
  let s = e === "" || o.pathname === "",
    i = s ? "/" : o.pathname,
    l;
  if (i == null) l = n;
  else {
    let f = t.length - 1;
    if (!r && i.startsWith("..")) {
      let d = i.split("/");
      for (; d[0] === ".."; ) (d.shift(), (f -= 1));
      o.pathname = d.join("/");
    }
    l = f >= 0 ? t[f] : "/";
  }
  let c = Qb(o, l),
    u = i && i !== "/" && i.endsWith("/"),
    p = (s || i === ".") && n.endsWith("/");
  return (!c.pathname.endsWith("/") && (u || p) && (c.pathname += "/"), c);
}
const Jn = (e) => e.join("/").replace(/\/\/+/g, "/"),
  Zb = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  Jb = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  eS = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function tS(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Sg = ["post", "put", "patch", "delete"];
new Set(Sg);
const nS = ["get", ...Sg];
new Set(nS);
/**
 * React Router v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function os() {
  return (
    (os = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    os.apply(this, arguments)
  );
}
const ju = y.createContext(null),
  rS = y.createContext(null),
  la = y.createContext(null),
  ca = y.createContext(null),
  ao = y.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  Cg = y.createContext(null);
function ua() {
  return y.useContext(ca) != null;
}
function da() {
  return (ua() || Se(!1), y.useContext(ca).location);
}
function Ng(e) {
  y.useContext(la).static || y.useLayoutEffect(e);
}
function tn() {
  let { isDataRoute: e } = y.useContext(ao);
  return e ? gS() : oS();
}
function oS() {
  ua() || Se(!1);
  let e = y.useContext(ju),
    { basename: t, future: n, navigator: r } = y.useContext(la),
    { matches: o } = y.useContext(ao),
    { pathname: s } = da(),
    i = JSON.stringify(Xb(o, n.v7_relativeSplatPath)),
    l = y.useRef(!1);
  return (
    Ng(() => {
      l.current = !0;
    }),
    y.useCallback(
      function (u, p) {
        if ((p === void 0 && (p = {}), !l.current)) return;
        if (typeof u == "number") {
          r.go(u);
          return;
        }
        let f = Yb(u, JSON.parse(i), s, p.relative === "path");
        (e == null &&
          t !== "/" &&
          (f.pathname = f.pathname === "/" ? t : Jn([t, f.pathname])),
          (p.replace ? r.replace : r.push)(f, p.state, p));
      },
      [t, r, i, s, e],
    )
  );
}
function sS(e, t) {
  return iS(e, t);
}
function iS(e, t, n, r) {
  ua() || Se(!1);
  let { navigator: o } = y.useContext(la),
    { matches: s } = y.useContext(ao),
    i = s[s.length - 1],
    l = i ? i.params : {};
  i && i.pathname;
  let c = i ? i.pathnameBase : "/";
  i && i.route;
  let u = da(),
    p;
  if (t) {
    var f;
    let g = typeof t == "string" ? cr(t) : t;
    (c === "/" || ((f = g.pathname) != null && f.startsWith(c)) || Se(!1),
      (p = g));
  } else p = u;
  let d = p.pathname || "/",
    w = d;
  if (c !== "/") {
    let g = c.replace(/^\//, "").split("/");
    w = "/" + d.replace(/^\//, "").split("/").slice(g.length).join("/");
  }
  let b = Ob(e, { pathname: w }),
    x = dS(
      b &&
        b.map((g) =>
          Object.assign({}, g, {
            params: Object.assign({}, l, g.params),
            pathname: Jn([
              c,
              o.encodeLocation
                ? o.encodeLocation(g.pathname).pathname
                : g.pathname,
            ]),
            pathnameBase:
              g.pathnameBase === "/"
                ? c
                : Jn([
                    c,
                    o.encodeLocation
                      ? o.encodeLocation(g.pathnameBase).pathname
                      : g.pathnameBase,
                  ]),
          }),
        ),
      s,
      n,
      r,
    );
  return t && x
    ? y.createElement(
        ca.Provider,
        {
          value: {
            location: os(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              p,
            ),
            navigationType: Cn.Pop,
          },
        },
        x,
      )
    : x;
}
function aS() {
  let e = mS(),
    t = tS(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    o = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return y.createElement(
    y.Fragment,
    null,
    y.createElement("h2", null, "Unexpected Application Error!"),
    y.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? y.createElement("pre", { style: o }, n) : null,
    null,
  );
}
const lS = y.createElement(aS, null);
class cS extends y.Component {
  constructor(t) {
    (super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      }));
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n,
    );
  }
  render() {
    return this.state.error !== void 0
      ? y.createElement(
          ao.Provider,
          { value: this.props.routeContext },
          y.createElement(Cg.Provider, {
            value: this.state.error,
            children: this.props.component,
          }),
        )
      : this.props.children;
  }
}
function uS(e) {
  let { routeContext: t, match: n, children: r } = e,
    o = y.useContext(ju);
  return (
    o &&
      o.static &&
      o.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    y.createElement(ao.Provider, { value: t }, r)
  );
}
function dS(e, t, n, r) {
  var o;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var s;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (s = r) != null &&
      s.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let i = e,
    l = (o = n) == null ? void 0 : o.errors;
  if (l != null) {
    let p = i.findIndex(
      (f) => f.route.id && (l == null ? void 0 : l[f.route.id]) !== void 0,
    );
    (p >= 0 || Se(!1), (i = i.slice(0, Math.min(i.length, p + 1))));
  }
  let c = !1,
    u = -1;
  if (n && r && r.v7_partialHydration)
    for (let p = 0; p < i.length; p++) {
      let f = i[p];
      if (
        ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (u = p),
        f.route.id)
      ) {
        let { loaderData: d, errors: w } = n,
          b =
            f.route.loader &&
            d[f.route.id] === void 0 &&
            (!w || w[f.route.id] === void 0);
        if (f.route.lazy || b) {
          ((c = !0), u >= 0 ? (i = i.slice(0, u + 1)) : (i = [i[0]]));
          break;
        }
      }
    }
  return i.reduceRight((p, f, d) => {
    let w,
      b = !1,
      x = null,
      g = null;
    n &&
      ((w = l && f.route.id ? l[f.route.id] : void 0),
      (x = f.route.errorElement || lS),
      c &&
        (u < 0 && d === 0
          ? ((b = !0), (g = null))
          : u === d &&
            ((b = !0), (g = f.route.hydrateFallbackElement || null))));
    let h = t.concat(i.slice(0, d + 1)),
      m = () => {
        let v;
        return (
          w
            ? (v = x)
            : b
              ? (v = g)
              : f.route.Component
                ? (v = y.createElement(f.route.Component, null))
                : f.route.element
                  ? (v = f.route.element)
                  : (v = p),
          y.createElement(uS, {
            match: f,
            routeContext: { outlet: p, matches: h, isDataRoute: n != null },
            children: v,
          })
        );
      };
    return n && (f.route.ErrorBoundary || f.route.errorElement || d === 0)
      ? y.createElement(cS, {
          location: n.location,
          revalidation: n.revalidation,
          component: x,
          error: w,
          children: m(),
          routeContext: { outlet: null, matches: h, isDataRoute: !0 },
        })
      : m();
  }, null);
}
var kg = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(kg || {}),
  Ii = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(Ii || {});
function fS(e) {
  let t = y.useContext(ju);
  return (t || Se(!1), t);
}
function pS(e) {
  let t = y.useContext(rS);
  return (t || Se(!1), t);
}
function hS(e) {
  let t = y.useContext(ao);
  return (t || Se(!1), t);
}
function jg(e) {
  let t = hS(),
    n = t.matches[t.matches.length - 1];
  return (n.route.id || Se(!1), n.route.id);
}
function mS() {
  var e;
  let t = y.useContext(Cg),
    n = pS(Ii.UseRouteError),
    r = jg(Ii.UseRouteError);
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function gS() {
  let { router: e } = fS(kg.UseNavigateStable),
    t = jg(Ii.UseNavigateStable),
    n = y.useRef(!1);
  return (
    Ng(() => {
      n.current = !0;
    }),
    y.useCallback(
      function (o, s) {
        (s === void 0 && (s = {}),
          n.current &&
            (typeof o == "number"
              ? e.navigate(o)
              : e.navigate(o, os({ fromRouteId: t }, s))));
      },
      [e, t],
    )
  );
}
function Tt(e) {
  Se(!1);
}
function vS(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: o = Cn.Pop,
    navigator: s,
    static: i = !1,
    future: l,
  } = e;
  ua() && Se(!1);
  let c = t.replace(/^\/*/, "/"),
    u = y.useMemo(
      () => ({
        basename: c,
        navigator: s,
        static: i,
        future: os({ v7_relativeSplatPath: !1 }, l),
      }),
      [c, l, s, i],
    );
  typeof r == "string" && (r = cr(r));
  let {
      pathname: p = "/",
      search: f = "",
      hash: d = "",
      state: w = null,
      key: b = "default",
    } = r,
    x = y.useMemo(() => {
      let g = bg(p, c);
      return g == null
        ? null
        : {
            location: { pathname: g, search: f, hash: d, state: w, key: b },
            navigationType: o,
          };
    }, [c, p, f, d, w, b, o]);
  return x == null
    ? null
    : y.createElement(
        la.Provider,
        { value: u },
        y.createElement(ca.Provider, { children: n, value: x }),
      );
}
function yS(e) {
  let { children: t, location: n } = e;
  return sS(fc(t), n);
}
new Promise(() => {});
function fc(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    y.Children.forEach(e, (r, o) => {
      if (!y.isValidElement(r)) return;
      let s = [...t, o];
      if (r.type === y.Fragment) {
        n.push.apply(n, fc(r.props.children, s));
        return;
      }
      (r.type !== Tt && Se(!1), !r.props.index || !r.props.children || Se(!1));
      let i = {
        id: r.props.id || s.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      (r.props.children && (i.children = fc(r.props.children, s)), n.push(i));
    }),
    n
  );
}
/**
 * React Router DOM v6.27.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function pc(e) {
  return (
    e === void 0 && (e = ""),
    new URLSearchParams(
      typeof e == "string" || Array.isArray(e) || e instanceof URLSearchParams
        ? e
        : Object.keys(e).reduce((t, n) => {
            let r = e[n];
            return t.concat(Array.isArray(r) ? r.map((o) => [n, o]) : [[n, r]]);
          }, []),
    )
  );
}
function xS(e, t) {
  let n = pc(e);
  return (
    t &&
      t.forEach((r, o) => {
        n.has(o) ||
          t.getAll(o).forEach((s) => {
            n.append(o, s);
          });
      }),
    n
  );
}
const wS = "6";
try {
  window.__reactRouterVersion = wS;
} catch {}
const bS = "startTransition",
  Cf = tv[bS];
function SS(e) {
  let { basename: t, children: n, future: r, window: o } = e,
    s = y.useRef();
  s.current == null && (s.current = Tb({ window: o, v5Compat: !0 }));
  let i = s.current,
    [l, c] = y.useState({ action: i.action, location: i.location }),
    { v7_startTransition: u } = r || {},
    p = y.useCallback(
      (f) => {
        u && Cf ? Cf(() => c(f)) : c(f);
      },
      [c, u],
    );
  return (
    y.useLayoutEffect(() => i.listen(p), [i, p]),
    y.createElement(vS, {
      basename: t,
      children: n,
      location: l.location,
      navigationType: l.action,
      navigator: i,
      future: r,
    })
  );
}
var Nf;
(function (e) {
  ((e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState"));
})(Nf || (Nf = {}));
var kf;
(function (e) {
  ((e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration"));
})(kf || (kf = {}));
function fa(e) {
  let t = y.useRef(pc(e)),
    n = y.useRef(!1),
    r = da(),
    o = y.useMemo(() => xS(r.search, n.current ? null : t.current), [r.search]),
    s = tn(),
    i = y.useCallback(
      (l, c) => {
        const u = pc(typeof l == "function" ? l(o) : l);
        ((n.current = !0), s("?" + u, c));
      },
      [s, o],
    );
  return [o, i];
}
const Za = {
    word: "from-word-blue to-blue-600 hover:shadow-word-blue/30",
    excel: "from-excel-green to-green-600 hover:shadow-excel-green/30",
    powerpoint:
      "from-powerpoint-orange to-orange-600 hover:shadow-powerpoint-orange/30",
    access: "from-access-red to-red-600 hover:shadow-access-red/30",
  },
  Ws = ({
    title: e,
    description: t,
    icon: n,
    mascot: r,
    color: o,
    progress: s,
    totalLessons: i,
    onClick: l,
    className: c,
  }) => {
    const u = Math.floor((s / 100) * i);
    return a.jsxs("div", {
      className: re(
        "group relative overflow-hidden rounded-3xl bg-card p-8 cursor-pointer transition-all duration-300",
        "hover:scale-105 hover:shadow-2xl transform-gpu",
        "border border-border/50",
        c,
      ),
      onClick: l,
      children: [
        a.jsx("div", {
          className: re(
            "absolute inset-0 bg-gradient-to-br opacity-5 transition-opacity duration-300",
            "group-hover:opacity-10",
            Za[o],
          ),
        }),
        a.jsxs("div", {
          className: "relative z-10",
          children: [
            a.jsxs("div", {
              className: "flex items-center justify-between mb-6",
              children: [
                a.jsx("div", { className: "text-4xl", children: n }),
                a.jsx("div", {
                  className: re(
                    "w-16 h-16 rounded-full bg-gradient-to-br flex items-center justify-center text-2xl",
                    Za[o],
                  ),
                  children: a.jsx("img", {
                    src: r,
                    alt: `${e} mascot`,
                    className:
                      "w-12 h-12 rounded-full object-cover animate-bounce-soft",
                  }),
                }),
              ],
            }),
            a.jsx("h3", {
              className:
                "text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors",
              children: e,
            }),
            a.jsx("p", {
              className: "text-muted-foreground mb-6 leading-relaxed",
              children: t,
            }),
            a.jsxs("div", {
              className: "space-y-3",
              children: [
                a.jsxs("div", {
                  className: "flex justify-between text-sm",
                  children: [
                    a.jsx("span", {
                      className: "text-muted-foreground",
                      children: "Progress",
                    }),
                    a.jsxs("span", {
                      className: "font-semibold text-foreground",
                      children: [u, "/", i, " lessons"],
                    }),
                  ],
                }),
                a.jsx("div", {
                  className: "h-2 bg-muted rounded-full overflow-hidden",
                  children: a.jsx("div", {
                    className: re(
                      "h-full bg-gradient-to-r transition-all duration-500 ease-out",
                      Za[o],
                    ),
                    style: { width: `${s}%` },
                  }),
                }),
                a.jsx("div", {
                  className: "text-right",
                  children: a.jsxs("span", {
                    className: "text-xs text-muted-foreground",
                    children: [s, "% complete"],
                  }),
                }),
              ],
            }),
          ],
        }),
        a.jsx("div", {
          className: re(
            "absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            "ring-1 ring-primary/20 group-hover:animate-glow-pulse",
          ),
        }),
      ],
    });
  },
  Bs = ({ title: e, value: t, icon: n, trend: r, className: o }) =>
    a.jsxs("div", {
      className: re(
        "bg-card rounded-2xl p-6 border border-border/50 shadow-card",
        "hover:shadow-lg transition-all duration-300 hover:scale-105",
        o,
      ),
      children: [
        a.jsxs("div", {
          className: "flex items-center justify-between mb-4",
          children: [
            a.jsx("div", {
              className: "p-3 bg-gradient-primary rounded-xl text-white",
              children: n,
            }),
            r &&
              a.jsxs("div", {
                className: re(
                  "flex items-center gap-1 text-sm font-medium",
                  r.isPositive ? "text-success" : "text-destructive",
                ),
                children: [
                  a.jsx("span", {
                    className: re("text-xs", r.isPositive ? "↗" : "↙"),
                    children: r.isPositive ? "↗" : "↙",
                  }),
                  Math.abs(r.value),
                  "%",
                ],
              }),
          ],
        }),
        a.jsx("h3", {
          className: "text-2xl font-bold text-foreground mb-1",
          children: t,
        }),
        a.jsx("p", { className: "text-muted-foreground text-sm", children: e }),
      ],
    }),
  jf = [
    "from-primary to-primary-glow",
    "from-secondary to-pink-500",
    "from-accent to-yellow-500",
    "from-success to-emerald-500",
    "from-purple-500 to-indigo-500",
  ],
  CS = ({ level: e, title: t, isUnlocked: n, className: r }) => {
    const o = jf[e % jf.length];
    return a.jsxs("div", {
      className: re(
        "relative group transition-all duration-300",
        n ? "cursor-pointer hover:scale-110" : "opacity-50 cursor-not-allowed",
        r,
      ),
      children: [
        a.jsxs("div", {
          className: re(
            "w-16 h-16 rounded-full border-4 border-white shadow-lg flex items-center justify-center",
            "text-white font-bold text-lg relative overflow-hidden",
            n ? `bg-gradient-to-br ${o}` : "bg-muted",
          ),
          children: [
            e,
            n &&
              a.jsx("div", {
                className:
                  "absolute inset-0 bg-white/20 rounded-full animate-ping",
              }),
          ],
        }),
        !n &&
          a.jsx("div", {
            className: "absolute inset-0 flex items-center justify-center",
            children: a.jsx("span", {
              className: "text-muted-foreground text-lg",
              children: "🔒",
            }),
          }),
        a.jsx("div", {
          className: re(
            "absolute top-full mt-2 left-1/2 transform -translate-x-1/2",
            "bg-foreground text-background px-3 py-1 rounded-lg text-xs whitespace-nowrap",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-200",
            "pointer-events-none",
          ),
          children: t,
        }),
      ],
    });
  },
  NS = pu(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    {
      variants: {
        variant: {
          default: "bg-primary text-primary-foreground hover:bg-primary/90",
          destructive:
            "bg-destructive text-destructive-foreground hover:bg-destructive/90",
          outline:
            "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
          secondary:
            "bg-secondary text-secondary-foreground hover:bg-secondary/80",
          ghost: "hover:bg-accent hover:text-accent-foreground",
          link: "text-primary underline-offset-4 hover:underline",
        },
        size: {
          default: "h-10 px-4 py-2",
          sm: "h-9 rounded-md px-3",
          lg: "h-11 rounded-md px-8",
          icon: "h-10 w-10",
        },
      },
      defaultVariants: { variant: "default", size: "default" },
    },
  ),
  W = y.forwardRef(
    ({ className: e, variant: t, size: n, asChild: r = !1, ...o }, s) => {
      const i = r ? Zo : "button";
      return a.jsx(i, {
        className: re(NS({ variant: t, size: n, className: e })),
        ref: s,
        ...o,
      });
    },
  );
W.displayName = "Button";
const Z = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx("div", {
    ref: n,
    className: re(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      e,
    ),
    ...t,
  }),
);
Z.displayName = "Card";
const kS = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx("div", {
    ref: n,
    className: re("flex flex-col space-y-1.5 p-6", e),
    ...t,
  }),
);
kS.displayName = "CardHeader";
const jS = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx("h3", {
    ref: n,
    className: re("text-2xl font-semibold leading-none tracking-tight", e),
    ...t,
  }),
);
jS.displayName = "CardTitle";
const ES = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx("p", {
    ref: n,
    className: re("text-sm text-muted-foreground", e),
    ...t,
  }),
);
ES.displayName = "CardDescription";
const PS = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx("div", { ref: n, className: re("p-6 pt-0", e), ...t }),
);
PS.displayName = "CardContent";
const AS = y.forwardRef(({ className: e, ...t }, n) =>
  a.jsx("div", {
    ref: n,
    className: re("flex items-center p-6 pt-0", e),
    ...t,
  }),
);
AS.displayName = "CardFooter";
const TS = pu(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  },
);
function Y({ className: e, variant: t, ...n }) {
  return a.jsx("div", { className: re(TS({ variant: t }), e), ...n });
}
const Ja = {
    totalXP: 0,
    level: 1,
    streak: 0,
    lastPlayedDate: "",
    completedLessons: 0,
    gameResults: [],
    dailyChallenges: [],
    wordProgress: { easy: !1, medium: !1, hard: !1 },
    excelProgress: { easy: !1, medium: !1, hard: !1 },
    powerpointProgress: { easy: !1, medium: !1, hard: !1 },
    accessProgress: { easy: !1, medium: !1, hard: !1 },
  },
  el = "office-adventure-progress";
function tl(e) {
  return e < 100
    ? 1
    : e < 300
      ? 2
      : e < 600
        ? 3
        : e < 1e3
          ? 4
          : e < 1500
            ? 5
            : e < 2100
              ? 6
              : e < 2800
                ? 7
                : e < 3600
                  ? 8
                  : e < 4500
                    ? 9
                    : 10;
}
function wo() {
  return new Date().toISOString().split("T")[0];
}
function ur() {
  const [e, t] = y.useState(() => {
    try {
      const c = localStorage.getItem(el);
      if (c) {
        const u = JSON.parse(c),
          p = wo(),
          f = new Date(Date.now() - 864e5).toISOString().split("T")[0];
        return (
          u.lastPlayedDate !== p && u.lastPlayedDate !== f && (u.streak = 0),
          { ...Ja, ...u }
        );
      }
    } catch {}
    return Ja;
  });
  y.useEffect(() => {
    localStorage.setItem(el, JSON.stringify(e));
  }, [e]);
  const n = y.useCallback((c) => {
      t((u) => {
        const p = u.totalXP + c,
          f = wo(),
          d =
            u.lastPlayedDate === f
              ? u.streak
              : u.lastPlayedDate ===
                  new Date(Date.now() - 864e5).toISOString().split("T")[0]
                ? u.streak + 1
                : 1;
        return { ...u, totalXP: p, level: tl(p), streak: d, lastPlayedDate: f };
      });
    }, []),
    r = y.useCallback((c) => {
      t((u) => {
        const p =
            c.score *
            (c.difficulty === "easy" ? 1 : c.difficulty === "medium" ? 2 : 3),
          f = u.totalXP + p,
          d = wo(),
          w =
            u.lastPlayedDate === d
              ? u.streak
              : u.lastPlayedDate ===
                  new Date(Date.now() - 864e5).toISOString().split("T")[0]
                ? u.streak + 1
                : 1,
          b = `${c.game}Progress`,
          x = { ...u[b], [c.difficulty]: !0 };
        return {
          ...u,
          totalXP: f,
          level: tl(f),
          streak: w,
          lastPlayedDate: d,
          completedLessons: u.completedLessons + c.lessonsCompleted,
          gameResults: [...u.gameResults, c],
          [b]: x,
        };
      });
    }, []),
    o = y.useCallback((c, u) => {
      t((p) => {
        const f = wo();
        if (p.dailyChallenges.some((g) => g.date === f)) return p;
        const w = c * 3,
          b = p.totalXP + w,
          x =
            p.lastPlayedDate === f
              ? p.streak
              : p.lastPlayedDate ===
                  new Date(Date.now() - 864e5).toISOString().split("T")[0]
                ? p.streak + 1
                : 1;
        return {
          ...p,
          totalXP: b,
          level: tl(b),
          streak: x,
          lastPlayedDate: f,
          dailyChallenges: [
            ...p.dailyChallenges,
            { date: f, completed: !0, score: c, maxScore: u },
          ],
        };
      });
    }, []),
    s = y.useCallback(
      (c) => {
        const u = `${c}Progress`,
          p = e[u],
          f = [p.easy, p.medium, p.hard].filter(Boolean).length;
        return Math.round((f / 3) * 100);
      },
      [e],
    ),
    i = y.useCallback(
      () => e.dailyChallenges.some((c) => c.date === wo()),
      [e],
    ),
    l = y.useCallback(() => {
      (t(Ja), localStorage.removeItem(el));
    }, []);
  return {
    progress: e,
    addXP: n,
    completeGame: r,
    completeDailyChallenge: o,
    getGameProgress: s,
    isTodayChallengeDone: i,
    resetProgress: l,
  };
}
const RS = "" + new URL("office-hero-w6BdXbPc.jpg", import.meta.url).href,
  MS = "" + new URL("word-mascot-DMj_PuL0.jpg", import.meta.url).href,
  OS = "" + new URL("excel-mascot-DokDdbny.jpg", import.meta.url).href,
  IS = "" + new URL("powerpoint-mascot-jI5K155b.jpg", import.meta.url).href,
  DS = "" + new URL("access-mascot-Cju9WtvL.jpg", import.meta.url).href,
  LS = () => {
    const e = tn(),
      { progress: t, getGameProgress: n, isTodayChallengeDone: r } = ur(),
      o = [
        { level: 1, title: "Beginner", isUnlocked: t.level >= 1 },
        { level: 2, title: "Apprentice", isUnlocked: t.level >= 2 },
        { level: 3, title: "Skilled", isUnlocked: t.level >= 3 },
        { level: 4, title: "Expert", isUnlocked: t.level >= 4 },
        { level: 5, title: "Master", isUnlocked: t.level >= 5 },
        { level: 6, title: "Legend", isUnlocked: t.level >= 6 },
      ];
    return a.jsxs("div", {
      className: "min-h-screen bg-background",
      children: [
        a.jsxs("section", {
          className: "relative overflow-hidden bg-gradient-hero py-20 px-4",
          children: [
            a.jsx("div", { className: "absolute inset-0 bg-black/10" }),
            a.jsx("div", {
              className: "relative z-10 max-w-7xl mx-auto",
              children: a.jsxs("div", {
                className: "grid lg:grid-cols-2 gap-12 items-center",
                children: [
                  a.jsxs("div", {
                    className: "text-center lg:text-left space-y-8",
                    children: [
                      a.jsx(Y, {
                        className:
                          "bg-white/20 text-white border-white/30 hover:bg-white/30 transition-colors",
                        children: "🎮 Interactive Learning Game",
                      }),
                      a.jsxs("h1", {
                        className:
                          "text-5xl lg:text-6xl font-bold text-white leading-tight",
                        children: [
                          "Master Microsoft",
                          a.jsx("span", {
                            className:
                              "bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent block",
                            children: "Office Adventure",
                          }),
                        ],
                      }),
                      a.jsx("p", {
                        className:
                          "text-xl text-white/90 leading-relaxed max-w-lg",
                        children:
                          "Learn Word, Excel, PowerPoint & Access through fun, interactive challenges. Level up your skills and become an Office master! 🌟",
                      }),
                      a.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4",
                        children: [
                          a.jsx(W, {
                            size: "lg",
                            className:
                              "bg-white text-foreground hover:bg-white/90 text-lg px-8 py-4 h-auto animate-bounce-soft",
                            onClick: () => e("/word-game"),
                            children: "Start Your Adventure! 🚀",
                          }),
                          a.jsx(W, {
                            size: "lg",
                            variant: "outline",
                            className:
                              "border-white/30 text-white hover:bg-white/10 text-lg px-8 py-4 h-auto",
                            onClick: () => e("/progress"),
                            children: "View Progress 📊",
                          }),
                        ],
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "relative",
                    children: [
                      a.jsx("img", {
                        src: RS,
                        alt: "Office Adventure Hero",
                        className:
                          "w-full h-auto rounded-3xl shadow-2xl animate-float",
                      }),
                      a.jsx("div", {
                        className:
                          "absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-3xl blur-lg -z-10",
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        }),
        a.jsx("section", {
          className: "py-12 px-4 bg-muted/20",
          children: a.jsx("div", {
            className: "max-w-7xl mx-auto",
            children: a.jsxs("div", {
              className: "grid grid-cols-2 md:grid-cols-4 gap-6",
              children: [
                a.jsx(Bs, {
                  title: "Total XP",
                  value: t.totalXP.toLocaleString(),
                  icon: a.jsx("span", { className: "text-xl", children: "⭐" }),
                }),
                a.jsx(Bs, {
                  title: "Current Level",
                  value: t.level,
                  icon: a.jsx("span", { className: "text-xl", children: "🏆" }),
                }),
                a.jsx(Bs, {
                  title: "Day Streak",
                  value: `${t.streak} days`,
                  icon: a.jsx("span", { className: "text-xl", children: "🔥" }),
                }),
                a.jsx(Bs, {
                  title: "Lessons Done",
                  value: t.completedLessons,
                  icon: a.jsx("span", { className: "text-xl", children: "📚" }),
                }),
              ],
            }),
          }),
        }),
        a.jsx("section", {
          className: "py-12 px-4",
          children: a.jsxs("div", {
            className: "max-w-4xl mx-auto text-center",
            children: [
              a.jsx("h2", {
                className: "text-3xl font-bold text-foreground mb-8",
                children: "Your Learning Journey",
              }),
              a.jsx("div", {
                className: "flex justify-center items-center gap-8 flex-wrap",
                children: o.map((s, i) =>
                  a.jsxs(
                    "div",
                    {
                      className: "flex items-center",
                      children: [
                        a.jsx(CS, { ...s }),
                        i < o.length - 1 &&
                          a.jsx("div", {
                            className:
                              "w-8 h-1 bg-gradient-to-r from-primary to-secondary mx-4 rounded-full",
                          }),
                      ],
                    },
                    s.level,
                  ),
                ),
              }),
            ],
          }),
        }),
        a.jsx("section", {
          className: "py-16 px-4",
          children: a.jsxs("div", {
            className: "max-w-7xl mx-auto",
            children: [
              a.jsxs("div", {
                className: "text-center mb-12",
                children: [
                  a.jsx("h2", {
                    className: "text-4xl font-bold text-foreground mb-4",
                    children: "Choose Your Office Adventure",
                  }),
                  a.jsx("p", {
                    className:
                      "text-xl text-muted-foreground max-w-2xl mx-auto",
                    children:
                      "Each app has its own exciting challenges and rewards. Start with any one or master them all!",
                  }),
                ],
              }),
              a.jsxs("div", {
                className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8",
                children: [
                  a.jsx(Ws, {
                    title: "Word Wizard",
                    description:
                      "Master document creation, formatting, and advanced features through magical writing quests!",
                    icon: a.jsx("span", {
                      className: "text-4xl",
                      children: "📝",
                    }),
                    mascot: MS,
                    color: "word",
                    progress: n("word"),
                    totalLessons: 10,
                    onClick: () => e("/word-game"),
                    className: "animate-slide-in-up",
                  }),
                  a.jsx(Ws, {
                    title: "Excel Explorer",
                    description:
                      "Discover the power of spreadsheets, formulas, and data analysis in exciting number adventures!",
                    icon: a.jsx("span", {
                      className: "text-4xl",
                      children: "📊",
                    }),
                    mascot: OS,
                    color: "excel",
                    progress: n("excel"),
                    totalLessons: 10,
                    onClick: () => e("/excel-game"),
                    className: "animate-slide-in-up animation-delay-200",
                  }),
                  a.jsx(Ws, {
                    title: "PowerPoint Pro",
                    description:
                      "Create stunning presentations and tell amazing stories with slides that wow your audience!",
                    icon: a.jsx("span", {
                      className: "text-4xl",
                      children: "🎨",
                    }),
                    mascot: IS,
                    color: "powerpoint",
                    progress: n("powerpoint"),
                    totalLessons: 10,
                    onClick: () => e("/powerpoint-game"),
                    className: "animate-slide-in-up animation-delay-400",
                  }),
                  a.jsx(Ws, {
                    title: "Access Adventure",
                    description:
                      "Master database management, queries, forms, and reports to organize data like a pro!",
                    icon: a.jsx("span", {
                      className: "text-4xl",
                      children: "🗄️",
                    }),
                    mascot: DS,
                    color: "access",
                    progress: n("access"),
                    totalLessons: 10,
                    onClick: () => e("/access-game"),
                    className: "animate-slide-in-up animation-delay-400",
                  }),
                ],
              }),
            ],
          }),
        }),
        a.jsx("section", {
          className: "py-16 px-4 bg-muted/10",
          children: a.jsx("div", {
            className: "max-w-4xl mx-auto",
            children: a.jsx(Z, {
              className:
                "p-8 bg-gradient-primary text-white border-0 shadow-2xl",
              children: a.jsxs("div", {
                className: "text-center space-y-6",
                children: [
                  a.jsx("div", {
                    className: "text-6xl animate-bounce-soft",
                    children: "🎯",
                  }),
                  a.jsx("h3", {
                    className: "text-3xl font-bold",
                    children: r()
                      ? "Today's Challenge Complete! ✅"
                      : "Ready for Your Daily Challenge?",
                  }),
                  a.jsx("p", {
                    className: "text-lg opacity-90",
                    children: r()
                      ? "Great job! Come back tomorrow for a new challenge!"
                      : "Complete daily challenges to earn bonus XP (3x multiplier!) and unlock exclusive rewards!",
                  }),
                  a.jsx(W, {
                    size: "lg",
                    className:
                      "bg-white text-primary hover:bg-white/90 text-lg px-8 py-4 h-auto",
                    onClick: () => e("/daily-challenge"),
                    children: r()
                      ? "View Results 📊"
                      : "Take Daily Challenge 💪",
                  }),
                ],
              }),
            }),
          }),
        }),
        a.jsx("section", {
          className: "py-16 px-4",
          children: a.jsxs("div", {
            className: "max-w-4xl mx-auto text-center",
            children: [
              a.jsx("h2", {
                className: "text-3xl font-bold text-foreground mb-4",
                children: "📺 Want to Learn More?",
              }),
              a.jsx("p", {
                className: "text-xl text-muted-foreground mb-8",
                children:
                  "Check out curated YouTube tutorials and playlists to deepen your Office skills!",
              }),
              a.jsx(W, {
                size: "lg",
                onClick: () => e("/learn"),
                className: "text-lg px-8 py-4 h-auto",
                children: "Browse Learning Resources 📚",
              }),
            ],
          }),
        }),
        a.jsx("footer", {
          className: "py-8 px-4 border-t border-border/50",
          children: a.jsx("div", {
            className: "max-w-7xl mx-auto text-center",
            children: a.jsx("p", {
              className: "text-muted-foreground",
              children:
                "🌟 Keep learning, keep growing! Your Office adventure awaits! 🌟",
            }),
          }),
        }),
      ],
    });
  },
  _S = () => {
    const e = da();
    return (
      y.useEffect(() => {
        console.error(
          "404 Error: User attempted to access non-existent route:",
          e.pathname,
        );
      }, [e.pathname]),
      a.jsx("div", {
        className: "min-h-screen flex items-center justify-center bg-gray-100",
        children: a.jsxs("div", {
          className: "text-center",
          children: [
            a.jsx("h1", {
              className: "text-4xl font-bold mb-4",
              children: "404",
            }),
            a.jsx("p", {
              className: "text-xl text-gray-600 mb-4",
              children: "Oops! Page not found",
            }),
            a.jsx("a", {
              href: "/",
              className: "text-blue-500 hover:text-blue-700 underline",
              children: "Return to Home",
            }),
          ],
        }),
      })
    );
  };
function FS(e, t = []) {
  let n = [];
  function r(s, i) {
    const l = y.createContext(i),
      c = n.length;
    n = [...n, i];
    function u(f) {
      const { scope: d, children: w, ...b } = f,
        x = (d == null ? void 0 : d[e][c]) || l,
        g = y.useMemo(() => b, Object.values(b));
      return a.jsx(x.Provider, { value: g, children: w });
    }
    function p(f, d) {
      const w = (d == null ? void 0 : d[e][c]) || l,
        b = y.useContext(w);
      if (b) return b;
      if (i !== void 0) return i;
      throw new Error(`\`${f}\` must be used within \`${s}\``);
    }
    return ((u.displayName = s + "Provider"), [u, p]);
  }
  const o = () => {
    const s = n.map((i) => y.createContext(i));
    return function (l) {
      const c = (l == null ? void 0 : l[e]) || s;
      return y.useMemo(() => ({ [`__scope${e}`]: { ...l, [e]: c } }), [l, c]);
    };
  };
  return ((o.scopeName = e), [r, zS(o, ...t)]);
}
function zS(...e) {
  const t = e[0];
  if (e.length === 1) return t;
  const n = () => {
    const r = e.map((o) => ({ useScope: o(), scopeName: o.scopeName }));
    return function (s) {
      const i = r.reduce((l, { useScope: c, scopeName: u }) => {
        const f = c(s)[`__scope${u}`];
        return { ...l, ...f };
      }, {});
      return y.useMemo(() => ({ [`__scope${t.scopeName}`]: i }), [i]);
    };
  };
  return ((n.scopeName = t.scopeName), n);
}
var Eu = "Progress",
  Pu = 100,
  [$S, fC] = FS(Eu),
  [US, WS] = $S(Eu),
  Eg = y.forwardRef((e, t) => {
    const {
      __scopeProgress: n,
      value: r = null,
      max: o,
      getValueLabel: s = BS,
      ...i
    } = e;
    (o || o === 0) && !Ef(o) && console.error(HS(`${o}`, "Progress"));
    const l = Ef(o) ? o : Pu;
    r !== null && !Pf(r, l) && console.error(VS(`${r}`, "Progress"));
    const c = Pf(r, l) ? r : null,
      u = Di(c) ? s(c, l) : void 0;
    return a.jsx(US, {
      scope: n,
      value: c,
      max: l,
      children: a.jsx(De.div, {
        "aria-valuemax": l,
        "aria-valuemin": 0,
        "aria-valuenow": Di(c) ? c : void 0,
        "aria-valuetext": u,
        role: "progressbar",
        "data-state": Tg(c, l),
        "data-value": c ?? void 0,
        "data-max": l,
        ...i,
        ref: t,
      }),
    });
  });
Eg.displayName = Eu;
var Pg = "ProgressIndicator",
  Ag = y.forwardRef((e, t) => {
    const { __scopeProgress: n, ...r } = e,
      o = WS(Pg, n);
    return a.jsx(De.div, {
      "data-state": Tg(o.value, o.max),
      "data-value": o.value ?? void 0,
      "data-max": o.max,
      ...r,
      ref: t,
    });
  });
Ag.displayName = Pg;
function BS(e, t) {
  return `${Math.round((e / t) * 100)}%`;
}
function Tg(e, t) {
  return e == null ? "indeterminate" : e === t ? "complete" : "loading";
}
function Di(e) {
  return typeof e == "number";
}
function Ef(e) {
  return Di(e) && !isNaN(e) && e > 0;
}
function Pf(e, t) {
  return Di(e) && !isNaN(e) && e <= t && e >= 0;
}
function HS(e, t) {
  return `Invalid prop \`max\` of value \`${e}\` supplied to \`${t}\`. Only numbers greater than 0 are valid max values. Defaulting to \`${Pu}\`.`;
}
function VS(e, t) {
  return `Invalid prop \`value\` of value \`${e}\` supplied to \`${t}\`. The \`value\` prop must be:
  - a positive number
  - less than the value passed to \`max\` (or ${Pu} if no \`max\` prop is set)
  - \`null\` or \`undefined\` if the progress is indeterminate.

Defaulting to \`null\`.`;
}
var Rg = Eg,
  qS = Ag;
const jt = y.forwardRef(({ className: e, value: t, ...n }, r) =>
  a.jsx(Rg, {
    ref: r,
    className: re(
      "relative h-4 w-full overflow-hidden rounded-full bg-secondary",
      e,
    ),
    ...n,
    children: a.jsx(qS, {
      className: "h-full w-full flex-1 bg-primary transition-all",
      style: { transform: `translateX(-${100 - (t || 0)}%)` },
    }),
  }),
);
jt.displayName = Rg.displayName;
const nl = {
    easy: {
      label: "🟢 Easy",
      color: "bg-success",
      challenges: [
        {
          id: 1,
          instruction: "Make the word 'important' bold",
          text: "This is very important information for the report.",
          targetFormat: "bold",
          hint: "Bold makes text stand out. Use Ctrl+B in Word.",
        },
        {
          id: 2,
          instruction: "Make the word 'emphasized' italic",
          text: "The word emphasized should be styled differently.",
          targetFormat: "italic",
          hint: "Italic tilts text. Use Ctrl+I in Word.",
        },
        {
          id: 3,
          instruction: "Underline the word 'underlined'",
          text: "This word should be underlined for clarity.",
          targetFormat: "underline",
          hint: "Underline draws a line below text. Use Ctrl+U.",
        },
        {
          id: 4,
          instruction: "Make 'Chapter Title' a heading",
          text: "Chapter Title",
          targetFormat: "heading",
          hint: "Headings organize your document structure.",
        },
        {
          id: 5,
          instruction: "Make the word 'notice' bold",
          text: "Please take notice of this announcement.",
          targetFormat: "bold",
          hint: "Bold is great for drawing attention.",
        },
        {
          id: 6,
          instruction: "What format is best for a document subtitle?",
          text: "A Guide to Modern Writing",
          targetFormat: "italic",
          hint: "Subtitles are commonly italicized.",
        },
        {
          id: 7,
          instruction: "How should the title 'Introduction' be formatted?",
          text: "Introduction",
          targetFormat: "heading",
          hint: "Section titles use heading styles.",
        },
        {
          id: 8,
          instruction: "Make 'CAUTION' stand out in this safety note",
          text: "CAUTION: Wet floor ahead.",
          targetFormat: "bold",
          hint: "Safety words use bold for visibility.",
        },
        {
          id: 9,
          instruction: "Format the website link text appropriately",
          text: "Visit www.example.com for more details.",
          targetFormat: "underline",
          hint: "Links are traditionally underlined.",
        },
        {
          id: 10,
          instruction: "How should a foreign phrase be formatted?",
          text: "The term carpe diem means seize the day.",
          targetFormat: "italic",
          hint: "Foreign phrases are italicized in English text.",
        },
      ],
    },
    medium: {
      label: "🟡 Medium",
      color: "bg-accent",
      challenges: [
        {
          id: 1,
          instruction: "Which format best suits a document title?",
          text: "Annual Report 2024",
          targetFormat: "heading",
          hint: "Titles should use heading styles for proper formatting.",
        },
        {
          id: 2,
          instruction: "What format is used for book titles in citations?",
          text: "As described in The Great Gatsby by F. Scott Fitzgerald.",
          targetFormat: "italic",
          hint: "Book titles in formal writing are typically italicized.",
        },
        {
          id: 3,
          instruction: "Format 'WARNING' to grab maximum attention",
          text: "WARNING: Do not open this door during testing.",
          targetFormat: "bold",
          hint: "Bold text commands attention for warnings.",
        },
        {
          id: 4,
          instruction: "Format 'hyperlink' as it appears in documents",
          text: "Click the hyperlink to visit our website.",
          targetFormat: "underline",
          hint: "Hyperlinks are traditionally underlined in documents.",
        },
        {
          id: 5,
          instruction: "Make the subtitle properly formatted",
          text: "A Comprehensive Guide",
          targetFormat: "italic",
          hint: "Subtitles are often italicized below headings.",
        },
        {
          id: 6,
          instruction: "Format 'URGENT' appropriately",
          text: "URGENT: Meeting rescheduled to 3 PM today.",
          targetFormat: "bold",
          hint: "Urgent notices need bold to stand out.",
        },
        {
          id: 7,
          instruction: "Apply heading format to organize this section",
          text: "Introduction",
          targetFormat: "heading",
          hint: "Section headers use heading styles.",
        },
        {
          id: 8,
          instruction: "How should you format a movie title in an essay?",
          text: "The film Inception explores the world of dreams.",
          targetFormat: "italic",
          hint: "Movie titles are italicized in academic and formal writing.",
        },
        {
          id: 9,
          instruction: "Format this email address as a clickable element",
          text: "Contact us at support@company.com for help.",
          targetFormat: "underline",
          hint: "Email addresses are underlined like hyperlinks.",
        },
        {
          id: 10,
          instruction: "How should 'Key Takeaway' be formatted as a label?",
          text: "Key Takeaway: Always save your work frequently.",
          targetFormat: "bold",
          hint: "Labels and callouts use bold for emphasis.",
        },
      ],
    },
    hard: {
      label: "🔴 Hard",
      color: "bg-destructive",
      challenges: [
        {
          id: 1,
          instruction:
            "In APA format, how should journal article titles appear?",
          text: "The effects of climate change on marine ecosystems",
          targetFormat: "italic",
          hint: "APA style: Journal article titles in running text are italicized.",
        },
        {
          id: 2,
          instruction: "Format this legal document header correctly",
          text: "TERMS AND CONDITIONS",
          targetFormat: "heading",
          hint: "Legal headers use heading format for structure and TOC generation.",
        },
        {
          id: 3,
          instruction: "How should defined terms appear in contracts?",
          text: "The term Licensee refers to the purchasing party.",
          targetFormat: "bold",
          hint: "Defined terms in legal docs are typically bolded.",
        },
        {
          id: 4,
          instruction: "Format this footnote reference indicator",
          text: "See appendix for details¹",
          targetFormat: "underline",
          hint: "Footnote references can be underlined for visibility.",
        },
        {
          id: 5,
          instruction:
            "What's the correct format for emphasis in academic writing?",
          text: "The results were statistically significant.",
          targetFormat: "italic",
          hint: "Academic emphasis uses italics, not bold or underline.",
        },
        {
          id: 6,
          instruction: "Format this table of contents entry as a main heading",
          text: "Chapter 3: Methodology",
          targetFormat: "heading",
          hint: "TOC main entries mirror heading styles.",
        },
        {
          id: 7,
          instruction: "How should key terms appear in a glossary?",
          text: "Algorithm: A step-by-step procedure for calculations.",
          targetFormat: "bold",
          hint: "Glossary terms are bolded before their definitions.",
        },
        {
          id: 8,
          instruction: "Format this cross-reference properly",
          text: "Refer to Section 4.2 for more information.",
          targetFormat: "underline",
          hint: "Cross-references are underlined like hyperlinks.",
        },
        {
          id: 9,
          instruction: "Apply correct format for a pull quote",
          text: "Innovation distinguishes between a leader and a follower.",
          targetFormat: "italic",
          hint: "Pull quotes use italics for visual distinction.",
        },
        {
          id: 10,
          instruction: "Format this document's main title",
          text: "Quarterly Financial Performance Review",
          targetFormat: "heading",
          hint: "Main document titles always use heading format.",
        },
      ],
    },
  },
  QS = () => {
    const { toast: e } = ro(),
      t = tn(),
      [n] = fa(),
      { completeGame: r } = ur(),
      [o, s] = y.useState(n.get("difficulty")),
      [i, l] = y.useState(0),
      [c, u] = y.useState(0),
      [p, f] = y.useState(!1),
      [d, w] = y.useState(""),
      [b, x] = y.useState(!1),
      [g, h] = y.useState(!1);
    if (!o)
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsxs("div", {
          className: "max-w-4xl mx-auto",
          children: [
            a.jsxs(W, {
              variant: "ghost",
              onClick: () => t("/"),
              className: "mb-8",
              children: [
                a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                " Back to Home",
              ],
            }),
            a.jsx(Z, {
              className:
                "p-8 mb-10 bg-gradient-to-br from-word-blue/10 to-blue-50/30 border-word-blue/30",
              children: a.jsxs("div", {
                className: "text-center space-y-4",
                children: [
                  a.jsx("div", { className: "text-6xl", children: "📝" }),
                  a.jsx("h1", {
                    className: "text-4xl font-bold text-foreground",
                    children: "Word Wizard",
                  }),
                  a.jsxs("p", {
                    className:
                      "text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed",
                    children: [
                      "Welcome to ",
                      a.jsx("strong", { children: "Microsoft Word" }),
                      " — the world's most popular word processor! Word lets you create professional documents, reports, letters, and more. In this adventure, you'll learn essential formatting skills like ",
                      a.jsx("em", { children: "bold" }),
                      ", ",
                      a.jsx("em", { children: "italic" }),
                      ", ",
                      a.jsx("em", { children: "underline" }),
                      ", and headings that make your documents look polished and professional.",
                    ],
                  }),
                  a.jsxs("div", {
                    className: "flex flex-wrap justify-center gap-3 pt-2",
                    children: [
                      a.jsx(Y, {
                        variant: "outline",
                        children: "📄 Document Creation",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "✏️ Text Formatting",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "📑 Styles & Headings",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "📖 Citations & References",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            a.jsx("div", {
              className: "text-center mb-8",
              children: a.jsx("h2", {
                className: "text-2xl font-bold text-foreground",
                children: "Choose Your Difficulty",
              }),
            }),
            a.jsx("div", {
              className: "grid md:grid-cols-3 gap-6",
              children: Object.entries(nl).map(([N, k]) =>
                a.jsx(
                  Z,
                  {
                    className:
                      "p-8 cursor-pointer hover:scale-105 transition-all hover:shadow-xl border-2 hover:border-word-blue",
                    onClick: () => s(N),
                    children: a.jsxs("div", {
                      className: "text-center space-y-4",
                      children: [
                        a.jsx("div", {
                          className: "text-4xl",
                          children: k.label.split(" ")[0],
                        }),
                        a.jsx("h3", {
                          className: "text-2xl font-bold",
                          children: k.label.split(" ")[1],
                        }),
                        a.jsxs("p", {
                          className: "text-muted-foreground",
                          children: [k.challenges.length, " challenges"],
                        }),
                        a.jsx(Y, {
                          className: `${k.color} text-white`,
                          children:
                            N === "easy"
                              ? "1x XP"
                              : N === "medium"
                                ? "2x XP"
                                : "3x XP",
                        }),
                      ],
                    }),
                  },
                  N,
                ),
              ),
            }),
          ],
        }),
      });
    const m = nl[o].challenges,
      v = m[i],
      S = ((i + (g ? 1 : 0)) / m.length) * 100,
      C = (N) => {
        g ||
          (w(N),
          h(!0),
          N === v.targetFormat
            ? (u((k) => k + 1),
              e({
                title: "Correct! ✨",
                description: `${N} is the right formatting choice!`,
              }))
            : e({
                title: "Not quite! 🤔",
                description: `The correct answer was ${v.targetFormat}. ${v.hint}`,
                variant: "destructive",
              }),
          setTimeout(() => {
            if (i < m.length - 1) (l((k) => k + 1), w(""), h(!1), x(!1));
            else {
              const k = N === v.targetFormat ? c + 1 : c;
              (r({
                game: "word",
                difficulty: o,
                score: k,
                maxScore: m.length,
                completedAt: new Date().toISOString(),
                lessonsCompleted: m.length,
              }),
                f(!0));
            }
          }, 2e3));
      };
    if (p) {
      const N = c,
        k = Math.round((N / m.length) * 100);
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsx("div", {
          className: "max-w-2xl mx-auto mt-16",
          children: a.jsx(Z, {
            className:
              "p-10 text-center bg-gradient-to-br from-word-blue/10 to-blue-100/30 border-word-blue/30",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsx("div", {
                  className: "text-7xl",
                  children: k >= 80 ? "🏆" : k >= 50 ? "⭐" : "📝",
                }),
                a.jsx("h2", {
                  className: "text-3xl font-bold text-foreground",
                  children: "Word Wizard Complete!",
                }),
                a.jsxs("div", {
                  className: "text-5xl font-bold text-word-blue",
                  children: [N, "/", m.length],
                }),
                a.jsx("p", {
                  className: "text-xl text-muted-foreground",
                  children:
                    k >= 80
                      ? "Outstanding! You really know your Word formatting!"
                      : k >= 50
                        ? "Good job! Keep practicing to improve!"
                        : "Keep learning! Practice makes perfect!",
                }),
                a.jsxs("div", {
                  className: "flex items-center justify-center gap-2 text-lg",
                  children: [
                    a.jsx(ps, { className: "w-5 h-5 text-accent" }),
                    a.jsxs("span", {
                      className: "font-semibold",
                      children: [
                        "+",
                        N * (o === "easy" ? 1 : o === "medium" ? 2 : 3),
                        " XP earned",
                      ],
                    }),
                  ],
                }),
                a.jsx(jt, { value: k, className: "h-4" }),
                a.jsxs("div", {
                  className: "flex gap-4 justify-center pt-4",
                  children: [
                    a.jsx(W, {
                      size: "lg",
                      onClick: () => t("/"),
                      children: "Return Home",
                    }),
                    a.jsx(W, {
                      size: "lg",
                      variant: "outline",
                      onClick: () => {
                        (s(null), l(0), u(0), f(!1), h(!1));
                      },
                      children: "Try Again",
                    }),
                    o !== "hard" &&
                      a.jsx(W, {
                        size: "lg",
                        variant: "secondary",
                        onClick: () => {
                          (s(o === "easy" ? "medium" : "hard"),
                            l(0),
                            u(0),
                            f(!1),
                            h(!1));
                        },
                        children: "Next Difficulty →",
                      }),
                  ],
                }),
              ],
            }),
          }),
        }),
      });
    }
    return a.jsx("div", {
      className: "min-h-screen bg-background p-4",
      children: a.jsxs("div", {
        className: "max-w-4xl mx-auto",
        children: [
          a.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [
              a.jsxs(W, {
                variant: "ghost",
                onClick: () => s(null),
                children: [
                  a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                  " Change Difficulty",
                ],
              }),
              a.jsx(Y, {
                className: "bg-word-blue text-white",
                children: nl[o].label,
              }),
            ],
          }),
          a.jsxs("div", {
            className: "mb-8",
            children: [
              a.jsxs("div", {
                className: "flex justify-between items-center mb-2",
                children: [
                  a.jsxs("h2", {
                    className: "text-xl font-semibold",
                    children: ["Challenge ", i + 1, " of ", m.length],
                  }),
                  a.jsxs("div", {
                    className: "text-lg font-bold text-word-blue",
                    children: ["Score: ", c, "/", m.length],
                  }),
                ],
              }),
              a.jsx(jt, { value: S, className: "h-3" }),
            ],
          }),
          a.jsx(Z, {
            className:
              "p-8 mb-6 bg-gradient-to-br from-word-blue/5 to-blue-100/20 border-word-blue/20",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    a.jsx("div", {
                      className:
                        "w-8 h-8 bg-word-blue text-white rounded-full flex items-center justify-center font-bold text-sm",
                      children: i + 1,
                    }),
                    a.jsx("h3", {
                      className: "text-xl font-bold text-foreground",
                      children: v.instruction,
                    }),
                  ],
                }),
                a.jsx("div", {
                  className:
                    "bg-card p-6 rounded-lg border-2 border-dashed border-word-blue/30",
                  children: a.jsx("p", {
                    className: "text-lg leading-relaxed font-serif",
                    children: v.text,
                  }),
                }),
                b &&
                  a.jsxs("div", {
                    className: "p-4 bg-accent/10 rounded-lg text-sm",
                    children: [
                      "💡 ",
                      a.jsx("strong", { children: "Hint:" }),
                      " ",
                      v.hint,
                    ],
                  }),
                a.jsxs("div", {
                  className: "space-y-3",
                  children: [
                    a.jsx("p", {
                      className: "font-medium text-muted-foreground",
                      children: "Choose the correct formatting:",
                    }),
                    a.jsx("div", {
                      className: "grid grid-cols-2 md:grid-cols-4 gap-3",
                      children: ["bold", "italic", "underline", "heading"].map(
                        (N) =>
                          a.jsx(
                            W,
                            {
                              onClick: () => C(N),
                              disabled: g,
                              variant: "outline",
                              className: `h-16 text-lg capitalize transition-all ${g && N === v.targetFormat ? "bg-success/20 border-success text-success ring-2 ring-success" : g && N === d && N !== v.targetFormat ? "bg-destructive/20 border-destructive text-destructive" : ""} ${g ? "" : "hover:bg-word-blue hover:text-white"}`,
                              children:
                                N === "bold"
                                  ? a.jsxs(a.Fragment, {
                                      children: [
                                        a.jsx("strong", { children: "B" }),
                                        " Bold",
                                      ],
                                    })
                                  : N === "italic"
                                    ? a.jsxs(a.Fragment, {
                                        children: [
                                          a.jsx("em", { children: "I" }),
                                          " Italic",
                                        ],
                                      })
                                    : N === "underline"
                                      ? a.jsxs(a.Fragment, {
                                          children: [
                                            a.jsx("u", { children: "U" }),
                                            " Underline",
                                          ],
                                        })
                                      : a.jsx(a.Fragment, {
                                          children: "H Heading",
                                        }),
                            },
                            N,
                          ),
                      ),
                    }),
                  ],
                }),
                !g &&
                  a.jsx(W, {
                    variant: "ghost",
                    size: "sm",
                    onClick: () => x(!0),
                    className: "text-muted-foreground",
                    children: "Need a hint? 💡",
                  }),
              ],
            }),
          }),
          a.jsxs(Z, {
            className: "p-6 bg-muted/20",
            children: [
              a.jsx("h4", {
                className: "font-semibold mb-3",
                children: "💡 Word Formatting Tips",
              }),
              a.jsxs("ul", {
                className: "space-y-1 text-sm text-muted-foreground",
                children: [
                  a.jsxs("li", {
                    children: [
                      "• ",
                      a.jsx("strong", { children: "Bold (Ctrl+B)" }),
                      " - Makes text stand out for emphasis",
                    ],
                  }),
                  a.jsxs("li", {
                    children: [
                      "• ",
                      a.jsx("strong", { children: "Italic (Ctrl+I)" }),
                      " - Used for titles, foreign words, emphasis",
                    ],
                  }),
                  a.jsxs("li", {
                    children: [
                      "• ",
                      a.jsx("strong", { children: "Underline (Ctrl+U)" }),
                      " - Highlights links and important info",
                    ],
                  }),
                  a.jsxs("li", {
                    children: [
                      "• ",
                      a.jsx("strong", { children: "Heading" }),
                      " - Organizes document structure and navigation",
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  },
  Au = y.forwardRef(({ className: e, type: t, ...n }, r) =>
    a.jsx("input", {
      type: t,
      className: re(
        "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        e,
      ),
      ref: r,
      ...n,
    }),
  );
Au.displayName = "Input";
const rl = {
    easy: {
      label: "🟢 Easy",
      color: "bg-success",
      challenges: [
        {
          id: 1,
          instruction: "Calculate the SUM of all values",
          data: [10, 25, 15, 30],
          formula: "=SUM(A1:A4)",
          correctAnswer: 80,
          hint: "Add all numbers together: 10+25+15+30",
        },
        {
          id: 2,
          instruction: "Find the AVERAGE of the values",
          data: [20, 40, 60, 80],
          formula: "=AVERAGE(A1:A4)",
          correctAnswer: 50,
          hint: "Add all numbers, then divide by count: (20+40+60+80)/4",
        },
        {
          id: 3,
          instruction: "Find the MAXIMUM value",
          data: [45, 67, 23, 89, 34],
          formula: "=MAX(A1:A5)",
          correctAnswer: 89,
          hint: "Look for the largest number in the list",
        },
        {
          id: 4,
          instruction: "COUNT how many values there are",
          data: [12, 8, 19, 5, 33, 41],
          formula: "=COUNT(A1:A6)",
          correctAnswer: 6,
          hint: "Simply count how many numbers are in the cells",
        },
        {
          id: 5,
          instruction: "Find the MINIMUM value",
          data: [55, 12, 38, 27],
          formula: "=MIN(A1:A4)",
          correctAnswer: 12,
          hint: "Look for the smallest number",
        },
        {
          id: 6,
          instruction: "Calculate the SUM of these scores",
          data: [85, 92, 78, 90, 88],
          formula: "=SUM(A1:A5)",
          correctAnswer: 433,
          hint: "Add: 85+92+78+90+88",
        },
        {
          id: 7,
          instruction: "Find the AVERAGE test score",
          data: [70, 80, 90],
          formula: "=AVERAGE(A1:A3)",
          correctAnswer: 80,
          hint: "(70+80+90)/3 = 80",
        },
        {
          id: 8,
          instruction: "What is the MAX temperature?",
          data: [22, 28, 31, 19, 25],
          formula: "=MAX(A1:A5)",
          correctAnswer: 31,
          hint: "The highest temperature in the list",
        },
        {
          id: 9,
          instruction: "COUNT the number of students",
          data: [95, 87, 76, 92, 88, 91, 83],
          formula: "=COUNT(A1:A7)",
          correctAnswer: 7,
          hint: "Count each number in the range",
        },
        {
          id: 10,
          instruction: "Find the MIN price",
          data: [15, 22, 8, 35, 12],
          formula: "=MIN(A1:A5)",
          correctAnswer: 8,
          hint: "The lowest price in the range",
        },
      ],
    },
    medium: {
      label: "🟡 Medium",
      color: "bg-accent",
      challenges: [
        {
          id: 1,
          instruction: "Calculate SUM of these sales figures",
          data: [150, 225, 340, 180, 290],
          formula: "=SUM(A1:A5)",
          correctAnswer: 1185,
          hint: "Add: 150+225+340+180+290",
        },
        {
          id: 2,
          instruction: "What is the AVERAGE monthly revenue?",
          data: [5200, 4800, 6100, 5500, 4900, 5800],
          formula: "=AVERAGE(A1:A6)",
          correctAnswer: 5383,
          hint: "Sum all values and divide by 6. Round to nearest whole number.",
        },
        {
          id: 3,
          instruction: "Find the range (MAX - MIN)",
          data: [42, 78, 15, 93, 56],
          formula: "=MAX(A1:A5)-MIN(A1:A5)",
          correctAnswer: 78,
          hint: "Subtract smallest (15) from largest (93)",
        },
        {
          id: 4,
          instruction: "Calculate 15% of the SUM",
          data: [200, 300, 500],
          formula: "=SUM(A1:A3)*0.15",
          correctAnswer: 150,
          hint: "First find sum (1000), then multiply by 0.15",
        },
        {
          id: 5,
          instruction: "What is the SUM of values greater than 50?",
          data: [25, 75, 30, 80, 45, 90],
          formula: '=SUMIF(A1:A6,">50")',
          correctAnswer: 245,
          hint: "Only add: 75+80+90",
        },
        {
          id: 6,
          instruction: "Calculate the PRODUCT of all values",
          data: [2, 3, 5],
          formula: "=PRODUCT(A1:A3)",
          correctAnswer: 30,
          hint: "Multiply: 2×3×5",
        },
        {
          id: 7,
          instruction: "Find the MEDIAN value",
          data: [12, 45, 23, 67, 34],
          formula: "=MEDIAN(A1:A5)",
          correctAnswer: 34,
          hint: "Sort values (12,23,34,45,67), pick the middle one",
        },
        {
          id: 8,
          instruction: "Calculate 20% tax on total sales",
          data: [400, 600, 250, 750],
          formula: "=SUM(A1:A4)*0.2",
          correctAnswer: 400,
          hint: "Sum=2000, 20% of 2000=400",
        },
        {
          id: 9,
          instruction: "Find the difference between highest and lowest scores",
          data: [88, 45, 72, 96, 63],
          formula: "=MAX(A1:A5)-MIN(A1:A5)",
          correctAnswer: 51,
          hint: "96-45=51",
        },
        {
          id: 10,
          instruction: "Calculate AVERAGE of top 3 values",
          data: [30, 90, 60, 80, 70],
          formula: "=AVERAGE(LARGE(A1:A5,{1,2,3}))",
          correctAnswer: 80,
          hint: "Top 3: 90,80,70. Average=(90+80+70)/3=80",
        },
      ],
    },
    hard: {
      label: "🔴 Hard",
      color: "bg-destructive",
      challenges: [
        {
          id: 1,
          instruction:
            "Calculate compound interest: Principal=1000, Rate=5%, Year=2",
          data: [1e3, 5, 2],
          formula: "=A1*(1+B1/100)^C1",
          correctAnswer: 1103,
          hint: "1000 × (1.05)² = 1102.50, round to 1103",
        },
        {
          id: 2,
          instruction: "Calculate weighted average (weights: 0.3, 0.3, 0.4)",
          data: [80, 90, 70],
          formula: "=SUMPRODUCT(A1:A3,B1:B3)",
          correctAnswer: 79,
          hint: "(80×0.3)+(90×0.3)+(70×0.4) = 24+27+28 = 79",
        },
        {
          id: 3,
          instruction: "How many values are above the average?",
          data: [10, 20, 30, 40, 50],
          formula: '=COUNTIF(A1:A5,">"&AVERAGE(A1:A5))',
          correctAnswer: 2,
          hint: "Average is 30. Values above 30: 40 and 50 = 2 values",
        },
        {
          id: 4,
          instruction: "Calculate standard deviation (population)",
          data: [4, 8, 6, 2, 10],
          formula: "=STDEV.P(A1:A5)",
          correctAnswer: 3,
          hint: "Mean=6, variance≈8, √8≈2.83≈3",
        },
        {
          id: 5,
          instruction: "What percentage is MAX of the total SUM?",
          data: [25, 50, 75, 100],
          formula: "=MAX(A1:A4)/SUM(A1:A4)*100",
          correctAnswer: 40,
          hint: "Max=100, Sum=250, 100/250×100=40%",
        },
        {
          id: 6,
          instruction: "Calculate the SUM of the top 3 values",
          data: [15, 42, 8, 67, 31, 55],
          formula: "=LARGE(A1:A6,1)+LARGE(A1:A6,2)+LARGE(A1:A6,3)",
          correctAnswer: 164,
          hint: "Top 3: 67+55+42=164",
        },
        {
          id: 7,
          instruction: "If bonus is 10% for scores > 80, total bonus?",
          data: [75, 85, 90, 70, 95],
          formula: '=SUMIF(A1:A5,">80")*0.1',
          correctAnswer: 27,
          hint: "Scores>80: 85+90+95=270, 10% of 270=27",
        },
        {
          id: 8,
          instruction: "Calculate moving average of last 3 values",
          data: [10, 20, 30, 40, 50],
          formula: "=AVERAGE(C1:E1)",
          correctAnswer: 40,
          hint: "Last 3: (30+40+50)/3 = 40",
        },
        {
          id: 9,
          instruction: "Find the MODE (most frequent value)",
          data: [5, 3, 7, 3, 9, 3, 7],
          formula: "=MODE(A1:A7)",
          correctAnswer: 3,
          hint: "3 appears three times, more than any other value",
        },
        {
          id: 10,
          instruction: "Calculate profit margin: Revenue=500, Cost=350",
          data: [500, 350],
          formula: "=(A1-B1)/A1*100",
          correctAnswer: 30,
          hint: "(500-350)/500×100 = 30%",
        },
      ],
    },
  },
  GS = () => {
    const { toast: e } = ro(),
      t = tn(),
      [n] = fa(),
      { completeGame: r } = ur(),
      [o, s] = y.useState(n.get("difficulty")),
      [i, l] = y.useState(0),
      [c, u] = y.useState(0),
      [p, f] = y.useState(""),
      [d, w] = y.useState(!1),
      [b, x] = y.useState(!1);
    if (!o)
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsxs("div", {
          className: "max-w-4xl mx-auto",
          children: [
            a.jsxs(W, {
              variant: "ghost",
              onClick: () => t("/"),
              className: "mb-8",
              children: [
                a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                " Back to Home",
              ],
            }),
            a.jsx(Z, {
              className:
                "p-8 mb-10 bg-gradient-to-br from-excel-green/10 to-green-50/30 border-excel-green/30",
              children: a.jsxs("div", {
                className: "text-center space-y-4",
                children: [
                  a.jsx("div", { className: "text-6xl", children: "📊" }),
                  a.jsx("h1", {
                    className: "text-4xl font-bold text-foreground",
                    children: "Excel Explorer",
                  }),
                  a.jsxs("p", {
                    className:
                      "text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed",
                    children: [
                      "Welcome to ",
                      a.jsx("strong", { children: "Microsoft Excel" }),
                      " — the ultimate spreadsheet tool! Excel helps you organize data, perform calculations, create charts, and analyze information. In this adventure, you'll master formulas like ",
                      a.jsx("em", { children: "SUM" }),
                      ", ",
                      a.jsx("em", { children: "AVERAGE" }),
                      ", ",
                      a.jsx("em", { children: "MAX" }),
                      ", and ",
                      a.jsx("em", { children: "MIN" }),
                      ", and progress to advanced functions like SUMIF, MEDIAN, and statistical analysis.",
                    ],
                  }),
                  a.jsxs("div", {
                    className: "flex flex-wrap justify-center gap-3 pt-2",
                    children: [
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🔢 Formulas & Functions",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "📈 Data Analysis",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "📉 Charts & Graphs",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🧮 Statistical Functions",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            a.jsx("div", {
              className: "text-center mb-8",
              children: a.jsx("h2", {
                className: "text-2xl font-bold text-foreground",
                children: "Choose Your Difficulty",
              }),
            }),
            a.jsx("div", {
              className: "grid md:grid-cols-3 gap-6",
              children: Object.entries(rl).map(([S, C]) =>
                a.jsx(
                  Z,
                  {
                    className:
                      "p-8 cursor-pointer hover:scale-105 transition-all hover:shadow-xl border-2 hover:border-excel-green",
                    onClick: () => s(S),
                    children: a.jsxs("div", {
                      className: "text-center space-y-4",
                      children: [
                        a.jsx("div", {
                          className: "text-4xl",
                          children: C.label.split(" ")[0],
                        }),
                        a.jsx("h3", {
                          className: "text-2xl font-bold",
                          children: C.label.split(" ")[1],
                        }),
                        a.jsxs("p", {
                          className: "text-muted-foreground",
                          children: [C.challenges.length, " challenges"],
                        }),
                        a.jsx(Y, {
                          className: `${C.color} text-white`,
                          children:
                            S === "easy"
                              ? "1x XP"
                              : S === "medium"
                                ? "2x XP"
                                : "3x XP",
                        }),
                      ],
                    }),
                  },
                  S,
                ),
              ),
            }),
          ],
        }),
      });
    const g = rl[o].challenges,
      h = g[i],
      m = (i / g.length) * 100,
      v = () => {
        const S = parseFloat(p);
        if (isNaN(S)) {
          e({
            title: "Invalid input! 🔢",
            description: "Please enter a valid number.",
            variant: "destructive",
          });
          return;
        }
        const C = Math.abs(S - h.correctAnswer) <= 1;
        (C
          ? (u((N) => N + 1),
            e({
              title: "Excellent! 🎉",
              description: `Correct! ${h.formula} = ${h.correctAnswer}`,
            }))
          : e({
              title: "Not quite! 🤔",
              description: `The correct answer is ${h.correctAnswer}. ${h.hint}`,
              variant: "destructive",
            }),
          setTimeout(() => {
            if (i < g.length - 1) (l((N) => N + 1), f(""), x(!1));
            else {
              const N = C ? c + 1 : c;
              (r({
                game: "excel",
                difficulty: o,
                score: N,
                maxScore: g.length,
                completedAt: new Date().toISOString(),
                lessonsCompleted: g.length,
              }),
                w(!0));
            }
          }, 2e3));
      };
    if (d) {
      const S = Math.round((c / g.length) * 100);
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsx("div", {
          className: "max-w-2xl mx-auto mt-16",
          children: a.jsx(Z, {
            className:
              "p-10 text-center bg-gradient-to-br from-excel-green/10 to-green-100/30 border-excel-green/30",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsx("div", {
                  className: "text-7xl",
                  children: S >= 80 ? "🏆" : S >= 50 ? "⭐" : "📊",
                }),
                a.jsx("h2", {
                  className: "text-3xl font-bold text-foreground",
                  children: "Excel Explorer Complete!",
                }),
                a.jsxs("div", {
                  className: "text-5xl font-bold text-excel-green",
                  children: [c, "/", g.length],
                }),
                a.jsx("p", {
                  className: "text-xl text-muted-foreground",
                  children:
                    S >= 80
                      ? "Amazing! You're an Excel formula master!"
                      : S >= 50
                        ? "Good work! Keep practicing those formulas!"
                        : "Keep at it! Formulas get easier with practice!",
                }),
                a.jsxs("div", {
                  className: "flex items-center justify-center gap-2 text-lg",
                  children: [
                    a.jsx(ps, { className: "w-5 h-5 text-accent" }),
                    a.jsxs("span", {
                      className: "font-semibold",
                      children: [
                        "+",
                        c * (o === "easy" ? 1 : o === "medium" ? 2 : 3),
                        " XP earned",
                      ],
                    }),
                  ],
                }),
                a.jsx(jt, { value: S, className: "h-4" }),
                a.jsxs("div", {
                  className: "flex gap-4 justify-center pt-4",
                  children: [
                    a.jsx(W, {
                      size: "lg",
                      onClick: () => t("/"),
                      children: "Return Home",
                    }),
                    a.jsx(W, {
                      size: "lg",
                      variant: "outline",
                      onClick: () => {
                        (s(null), l(0), u(0), w(!1), f(""));
                      },
                      children: "Try Again",
                    }),
                    o !== "hard" &&
                      a.jsx(W, {
                        size: "lg",
                        variant: "secondary",
                        onClick: () => {
                          (s(o === "easy" ? "medium" : "hard"),
                            l(0),
                            u(0),
                            w(!1),
                            f(""));
                        },
                        children: "Next Difficulty →",
                      }),
                  ],
                }),
              ],
            }),
          }),
        }),
      });
    }
    return a.jsx("div", {
      className: "min-h-screen bg-background p-4",
      children: a.jsxs("div", {
        className: "max-w-4xl mx-auto",
        children: [
          a.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [
              a.jsxs(W, {
                variant: "ghost",
                onClick: () => s(null),
                children: [
                  a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                  " Change Difficulty",
                ],
              }),
              a.jsx(Y, {
                className: "bg-excel-green text-white",
                children: rl[o].label,
              }),
            ],
          }),
          a.jsxs("div", {
            className: "mb-8",
            children: [
              a.jsxs("div", {
                className: "flex justify-between items-center mb-2",
                children: [
                  a.jsxs("h2", {
                    className: "text-xl font-semibold",
                    children: ["Formula ", i + 1, " of ", g.length],
                  }),
                  a.jsxs("div", {
                    className: "text-lg font-bold text-excel-green",
                    children: ["Score: ", c, "/", g.length],
                  }),
                ],
              }),
              a.jsx(jt, { value: m, className: "h-3" }),
            ],
          }),
          a.jsx(Z, {
            className:
              "p-8 mb-6 bg-gradient-to-br from-excel-green/5 to-green-100/20 border-excel-green/20",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    a.jsx("div", {
                      className:
                        "w-8 h-8 bg-excel-green text-white rounded-full flex items-center justify-center font-bold text-sm",
                      children: i + 1,
                    }),
                    a.jsx("h3", {
                      className: "text-xl font-bold text-foreground",
                      children: h.instruction,
                    }),
                  ],
                }),
                a.jsxs("div", {
                  className: "bg-card rounded-lg border overflow-hidden",
                  children: [
                    a.jsxs("div", {
                      className: "grid grid-cols-2 bg-muted",
                      children: [
                        a.jsx("div", {
                          className:
                            "p-3 font-semibold text-center border-r border-border",
                          children: "Cell",
                        }),
                        a.jsx("div", {
                          className: "p-3 font-semibold text-center",
                          children: "Value",
                        }),
                      ],
                    }),
                    h.data.map((S, C) =>
                      a.jsxs(
                        "div",
                        {
                          className: "grid grid-cols-2 border-t border-border",
                          children: [
                            a.jsxs("div", {
                              className:
                                "p-3 text-center bg-muted/50 font-mono border-r border-border",
                              children: ["A", C + 1],
                            }),
                            a.jsx("div", {
                              className: "p-3 text-center font-mono text-lg",
                              children: S,
                            }),
                          ],
                        },
                        C,
                      ),
                    ),
                  ],
                }),
                a.jsxs("div", {
                  className: "bg-excel-green/10 p-4 rounded-lg",
                  children: [
                    a.jsxs("div", {
                      className: "flex items-center gap-2 mb-2",
                      children: [
                        a.jsx(f0, { className: "w-5 h-5 text-excel-green" }),
                        a.jsx("span", {
                          className: "font-semibold text-excel-green",
                          children: "Formula:",
                        }),
                      ],
                    }),
                    a.jsx("code", {
                      className:
                        "text-lg font-mono bg-card px-3 py-1 rounded border",
                      children: h.formula,
                    }),
                  ],
                }),
                b &&
                  a.jsxs("div", {
                    className: "p-4 bg-accent/10 rounded-lg text-sm",
                    children: [
                      "💡 ",
                      a.jsx("strong", { children: "Hint:" }),
                      " ",
                      h.hint,
                    ],
                  }),
                a.jsxs("div", {
                  className: "flex gap-3",
                  children: [
                    a.jsx(Au, {
                      type: "number",
                      value: p,
                      onChange: (S) => f(S.target.value),
                      onKeyDown: (S) => S.key === "Enter" && v(),
                      placeholder: "Enter the result...",
                      className: "flex-1 text-lg font-mono",
                    }),
                    a.jsxs(W, {
                      onClick: v,
                      className:
                        "bg-excel-green hover:bg-excel-green/90 text-white px-8",
                      disabled: !p.trim(),
                      children: [
                        a.jsx(p0, { className: "w-4 h-4 mr-2" }),
                        " Check",
                      ],
                    }),
                  ],
                }),
                a.jsx(W, {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => x(!0),
                  className: "text-muted-foreground",
                  children: "Need a hint? 💡",
                }),
              ],
            }),
          }),
        ],
      }),
    });
  },
  ol = {
    easy: {
      label: "🟢 Easy",
      color: "bg-success",
      challenges: [
        {
          id: 1,
          question: "What is the first slide in a presentation usually called?",
          options: [
            "Content Slide",
            "Title Slide",
            "Blank Slide",
            "Summary Slide",
          ],
          correctIndex: 1,
          explanation:
            "The title slide introduces your presentation with a title and subtitle.",
          category: "Basics",
        },
        {
          id: 2,
          question: "Which view shows all slides as thumbnails?",
          options: [
            "Normal View",
            "Slide Sorter View",
            "Reading View",
            "Outline View",
          ],
          correctIndex: 1,
          explanation:
            "Slide Sorter View displays all slides as thumbnails for easy rearranging.",
          category: "Views",
        },
        {
          id: 3,
          question: "What does the 'New Slide' button do?",
          options: [
            "Deletes a slide",
            "Adds a new slide",
            "Duplicates the presentation",
            "Saves the file",
          ],
          correctIndex: 1,
          explanation:
            "The New Slide button adds a new slide after the currently selected one.",
          category: "Basics",
        },
        {
          id: 4,
          question: "Which tab contains animation options?",
          options: ["Home", "Insert", "Animations", "Design"],
          correctIndex: 2,
          explanation:
            "The Animations tab has all options for adding and customizing animations.",
          category: "Navigation",
        },
        {
          id: 5,
          question: "How do you start a slideshow from the beginning?",
          options: ["Press F5", "Press F1", "Press Ctrl+S", "Press Ctrl+P"],
          correctIndex: 0,
          explanation: "F5 starts the slideshow from the first slide.",
          category: "Shortcuts",
        },
        {
          id: 6,
          question: "What can you insert into a slide?",
          options: [
            "Only text",
            "Text, images, and charts",
            "Only images",
            "Only charts",
          ],
          correctIndex: 1,
          explanation:
            "Slides can contain text, images, charts, videos, shapes, and more.",
          category: "Basics",
        },
        {
          id: 7,
          question: "What is the purpose of slide notes?",
          options: [
            "Decorate the slide",
            "Add speaker reminders",
            "Change slide layout",
            "Add sound effects",
          ],
          correctIndex: 1,
          explanation:
            "Notes are for the presenter's reference during the presentation.",
          category: "Basics",
        },
        {
          id: 8,
          question: "How do you duplicate a slide?",
          options: ["Ctrl+D", "Ctrl+X", "Ctrl+Z", "Ctrl+P"],
          correctIndex: 0,
          explanation: "Ctrl+D duplicates the selected slide.",
          category: "Shortcuts",
        },
        {
          id: 9,
          question: "Where do you find pre-designed slide layouts?",
          options: ["View tab", "Home tab > Layout", "File tab", "Insert tab"],
          correctIndex: 1,
          explanation:
            "The Layout button on the Home tab shows available slide layouts.",
          category: "Navigation",
        },
        {
          id: 10,
          question: "What does the Design tab control?",
          options: [
            "Animations",
            "Themes and backgrounds",
            "Text editing",
            "File saving",
          ],
          correctIndex: 1,
          explanation:
            "The Design tab lets you apply themes, change backgrounds, and set slide sizes.",
          category: "Navigation",
        },
      ],
    },
    medium: {
      label: "🟡 Medium",
      color: "bg-accent",
      challenges: [
        {
          id: 1,
          question:
            "What is the recommended maximum number of bullet points per slide?",
          options: ["3-5", "8-10", "12-15", "No limit"],
          correctIndex: 0,
          explanation:
            "3-5 bullet points keeps slides readable and maintains audience attention.",
          category: "Design",
        },
        {
          id: 2,
          question: "Which animation type makes an object appear on the slide?",
          options: ["Exit", "Emphasis", "Entrance", "Motion Path"],
          correctIndex: 2,
          explanation:
            "Entrance animations control how objects appear on the slide.",
          category: "Animations",
        },
        {
          id: 3,
          question: "What is a 'Slide Master'?",
          options: [
            "The first slide",
            "A template that controls layout for all slides",
            "A type of animation",
            "A printing option",
          ],
          correctIndex: 1,
          explanation:
            "Slide Master defines fonts, colors, and layouts for all slides.",
          category: "Advanced",
        },
        {
          id: 4,
          question:
            "What is the ideal font size for body text in presentations?",
          options: ["8-10 pt", "12-14 pt", "24-28 pt", "48-60 pt"],
          correctIndex: 2,
          explanation:
            "24-28pt ensures readability even from the back of a room.",
          category: "Design",
        },
        {
          id: 5,
          question: "Which file format preserves animations when sharing?",
          options: [".pdf", ".pptx", ".jpg", ".txt"],
          correctIndex: 1,
          explanation:
            ".pptx is PowerPoint's native format that preserves all features.",
          category: "Files",
        },
        {
          id: 6,
          question: "What does 'Transition' refer to?",
          options: [
            "Text formatting",
            "Animation between slides",
            "Inserting images",
            "Printing settings",
          ],
          correctIndex: 1,
          explanation:
            "Transitions are animations that occur when moving from one slide to another.",
          category: "Transitions",
        },
        {
          id: 7,
          question:
            "Which design principle means using the same style throughout?",
          options: ["Contrast", "Consistency", "Complexity", "Creativity"],
          correctIndex: 1,
          explanation:
            "Consistency in fonts, colors, and layouts creates a professional presentation.",
          category: "Design",
        },
        {
          id: 8,
          question: "What is the 'Animation Pane' used for?",
          options: [
            "Drawing shapes",
            "Managing animation order and timing",
            "Inserting images",
            "Changing themes",
          ],
          correctIndex: 1,
          explanation:
            "The Animation Pane shows all animations on a slide and lets you reorder and time them.",
          category: "Animations",
        },
        {
          id: 9,
          question: "How can you group multiple objects on a slide?",
          options: [
            "Double-click them",
            "Select all + Ctrl+G",
            "Use the eraser tool",
            "Right-click > Paste",
          ],
          correctIndex: 1,
          explanation:
            "Select multiple objects with Ctrl+Click, then Ctrl+G to group them.",
          category: "Advanced",
        },
        {
          id: 10,
          question: "What does 'Rehearse Timings' do?",
          options: [
            "Adds music",
            "Records how long you spend on each slide",
            "Changes fonts",
            "Prints handouts",
          ],
          correctIndex: 1,
          explanation:
            "Rehearse Timings lets you practice and record the time spent on each slide.",
          category: "Presenting",
        },
      ],
    },
    hard: {
      label: "🔴 Hard",
      color: "bg-destructive",
      challenges: [
        {
          id: 1,
          question: "What is the 10-20-30 rule in presentations?",
          options: [
            "10 slides, 20 minutes, 30pt font",
            "10 images, 20 slides, 30 animations",
            "10 colors, 20 fonts, 30 layouts",
            "10 minutes, 20 slides, 30 bullet points",
          ],
          correctIndex: 0,
          explanation:
            "Guy Kawasaki's rule: max 10 slides, 20 minutes, minimum 30pt font size.",
          category: "Best Practices",
        },
        {
          id: 2,
          question:
            "Which color combination provides the best contrast for readability?",
          options: [
            "Yellow on white",
            "Dark blue on light background",
            "Light gray on white",
            "Red on green",
          ],
          correctIndex: 1,
          explanation:
            "Dark text on light backgrounds provides optimal contrast and readability.",
          category: "Design",
        },
        {
          id: 3,
          question: "What is the 'Presenter View' used for?",
          options: [
            "Editing slides",
            "Showing notes while presenting",
            "Creating templates",
            "Exporting to PDF",
          ],
          correctIndex: 1,
          explanation:
            "Presenter View shows your notes and upcoming slides on your screen while the audience sees only the current slide.",
          category: "Presenting",
        },
        {
          id: 4,
          question: "What aspect ratio is standard for modern presentations?",
          options: ["4:3", "16:9", "1:1", "21:9"],
          correctIndex: 1,
          explanation:
            "16:9 widescreen is the modern standard, matching most projectors and screens.",
          category: "Technical",
        },
        {
          id: 5,
          question: "Which technique helps reduce 'Death by PowerPoint'?",
          options: [
            "More text per slide",
            "Using the 'Assertion-Evidence' structure",
            "Adding more animations",
            "Using smaller fonts",
          ],
          correctIndex: 1,
          explanation:
            "Assertion-Evidence uses a clear statement as the title with visual evidence below.",
          category: "Best Practices",
        },
        {
          id: 6,
          question: "What is 'Morph' transition?",
          options: [
            "A basic fade",
            "Smooth animation between similar objects on consecutive slides",
            "A 3D rotation effect",
            "A sound effect",
          ],
          correctIndex: 1,
          explanation:
            "Morph creates smooth, cinematic transitions by animating differences between two slides.",
          category: "Advanced",
        },
        {
          id: 7,
          question: "How should you handle Q&A in a presentation?",
          options: [
            "Skip it entirely",
            "Add a Q&A slide and prepare for common questions",
            "Only take questions via email",
            "Answer every question for 30+ minutes",
          ],
          correctIndex: 1,
          explanation:
            "A dedicated Q&A slide signals the audience and preparing answers shows professionalism.",
          category: "Presenting",
        },
        {
          id: 8,
          question: "What is the purpose of 'Section Zoom' in PowerPoint?",
          options: [
            "Magnify text",
            "Create interactive navigation between sections",
            "Zoom into images",
            "Increase slide size",
          ],
          correctIndex: 1,
          explanation:
            "Section Zoom creates interactive, non-linear navigation links between presentation sections.",
          category: "Advanced",
        },
        {
          id: 9,
          question:
            "Which accessibility feature should all presentations include?",
          options: [
            "Bright colors only",
            "Alt text for images",
            "Animations on every element",
            "Very small fonts",
          ],
          correctIndex: 1,
          explanation:
            "Alt text makes images accessible to screen readers for visually impaired audiences.",
          category: "Accessibility",
        },
        {
          id: 10,
          question:
            "What is the recommended maximum presentation duration for optimal engagement?",
          options: ["90 minutes", "60 minutes", "18-20 minutes", "5 minutes"],
          correctIndex: 2,
          explanation:
            "TED talks popularized the ~18 minute format as optimal for attention span.",
          category: "Best Practices",
        },
      ],
    },
  },
  KS = () => {
    const { toast: e } = ro(),
      t = tn(),
      [n] = fa(),
      { completeGame: r } = ur(),
      [o, s] = y.useState(n.get("difficulty")),
      [i, l] = y.useState(0),
      [c, u] = y.useState(0),
      [p, f] = y.useState(!1),
      [d, w] = y.useState(!1),
      [b, x] = y.useState(null);
    if (!o)
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsxs("div", {
          className: "max-w-4xl mx-auto",
          children: [
            a.jsxs(W, {
              variant: "ghost",
              onClick: () => t("/"),
              className: "mb-8",
              children: [
                a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                " Back to Home",
              ],
            }),
            a.jsx(Z, {
              className:
                "p-8 mb-10 bg-gradient-to-br from-powerpoint-orange/10 to-orange-50/30 border-powerpoint-orange/30",
              children: a.jsxs("div", {
                className: "text-center space-y-4",
                children: [
                  a.jsx("div", { className: "text-6xl", children: "🎨" }),
                  a.jsx("h1", {
                    className: "text-4xl font-bold text-foreground",
                    children: "PowerPoint Pro",
                  }),
                  a.jsxs("p", {
                    className:
                      "text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed",
                    children: [
                      "Welcome to ",
                      a.jsx("strong", { children: "Microsoft PowerPoint" }),
                      " — the go-to tool for creating stunning presentations! PowerPoint lets you combine text, images, animations, and transitions to tell compelling stories. In this adventure, you'll learn slide design best practices, animation techniques, and professional presenting skills.",
                    ],
                  }),
                  a.jsxs("div", {
                    className: "flex flex-wrap justify-center gap-3 pt-2",
                    children: [
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🖼️ Slide Design",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "✨ Animations",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🎭 Transitions",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🎤 Presenting Skills",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            a.jsx("div", {
              className: "text-center mb-8",
              children: a.jsx("h2", {
                className: "text-2xl font-bold text-foreground",
                children: "Choose Your Difficulty",
              }),
            }),
            a.jsx("div", {
              className: "grid md:grid-cols-3 gap-6",
              children: Object.entries(ol).map(([S, C]) =>
                a.jsx(
                  Z,
                  {
                    className:
                      "p-8 cursor-pointer hover:scale-105 transition-all hover:shadow-xl border-2 hover:border-powerpoint-orange",
                    onClick: () => s(S),
                    children: a.jsxs("div", {
                      className: "text-center space-y-4",
                      children: [
                        a.jsx("div", {
                          className: "text-4xl",
                          children: C.label.split(" ")[0],
                        }),
                        a.jsx("h3", {
                          className: "text-2xl font-bold",
                          children: C.label.split(" ")[1],
                        }),
                        a.jsxs("p", {
                          className: "text-muted-foreground",
                          children: [C.challenges.length, " challenges"],
                        }),
                        a.jsx(Y, {
                          className: `${C.color} text-white`,
                          children:
                            S === "easy"
                              ? "1x XP"
                              : S === "medium"
                                ? "2x XP"
                                : "3x XP",
                        }),
                      ],
                    }),
                  },
                  S,
                ),
              ),
            }),
          ],
        }),
      });
    const g = ol[o].challenges,
      h = g[i],
      m = ((i + (d ? 1 : 0)) / g.length) * 100,
      v = (S) => {
        d ||
          (x(S),
          w(!0),
          S === h.correctIndex
            ? (u((C) => C + 1),
              e({ title: "Correct! 🎉", description: h.explanation }))
            : e({
                title: "Not quite! 🤔",
                description: `Correct answer: ${h.options[h.correctIndex]}. ${h.explanation}`,
                variant: "destructive",
              }),
          setTimeout(() => {
            if (i < g.length - 1) (l((C) => C + 1), w(!1), x(null));
            else {
              const C = S === h.correctIndex ? c + 1 : c;
              (r({
                game: "powerpoint",
                difficulty: o,
                score: C,
                maxScore: g.length,
                completedAt: new Date().toISOString(),
                lessonsCompleted: g.length,
              }),
                f(!0));
            }
          }, 2500));
      };
    if (p) {
      const S = Math.round((c / g.length) * 100);
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsx("div", {
          className: "max-w-2xl mx-auto mt-16",
          children: a.jsx(Z, {
            className:
              "p-10 text-center bg-gradient-to-br from-powerpoint-orange/10 to-orange-100/30 border-powerpoint-orange/30",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsx("div", {
                  className: "text-7xl",
                  children: S >= 80 ? "🏆" : S >= 50 ? "⭐" : "🎨",
                }),
                a.jsx("h2", {
                  className: "text-3xl font-bold text-foreground",
                  children: "PowerPoint Pro Complete!",
                }),
                a.jsxs("div", {
                  className: "text-5xl font-bold text-powerpoint-orange",
                  children: [c, "/", g.length],
                }),
                a.jsx("p", {
                  className: "text-xl text-muted-foreground",
                  children:
                    S >= 80
                      ? "Outstanding! You're a presentation guru!"
                      : S >= 50
                        ? "Nice work! Keep refining your skills!"
                        : "Keep practicing! Great presentations take time to master!",
                }),
                a.jsxs("div", {
                  className: "flex items-center justify-center gap-2 text-lg",
                  children: [
                    a.jsx(ps, { className: "w-5 h-5 text-accent" }),
                    a.jsxs("span", {
                      className: "font-semibold",
                      children: [
                        "+",
                        c * (o === "easy" ? 1 : o === "medium" ? 2 : 3),
                        " XP earned",
                      ],
                    }),
                  ],
                }),
                a.jsx(jt, { value: S, className: "h-4" }),
                a.jsxs("div", {
                  className: "flex gap-4 justify-center pt-4",
                  children: [
                    a.jsx(W, {
                      size: "lg",
                      onClick: () => t("/"),
                      children: "Return Home",
                    }),
                    a.jsx(W, {
                      size: "lg",
                      variant: "outline",
                      onClick: () => {
                        (s(null), l(0), u(0), f(!1), w(!1), x(null));
                      },
                      children: "Try Again",
                    }),
                    o !== "hard" &&
                      a.jsx(W, {
                        size: "lg",
                        variant: "secondary",
                        onClick: () => {
                          (s(o === "easy" ? "medium" : "hard"),
                            l(0),
                            u(0),
                            f(!1),
                            w(!1),
                            x(null));
                        },
                        children: "Next Difficulty →",
                      }),
                  ],
                }),
              ],
            }),
          }),
        }),
      });
    }
    return a.jsx("div", {
      className: "min-h-screen bg-background p-4",
      children: a.jsxs("div", {
        className: "max-w-4xl mx-auto",
        children: [
          a.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [
              a.jsxs(W, {
                variant: "ghost",
                onClick: () => s(null),
                children: [
                  a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                  " Change Difficulty",
                ],
              }),
              a.jsxs("div", {
                className: "flex gap-2",
                children: [
                  a.jsx(Y, { variant: "outline", children: h.category }),
                  a.jsx(Y, {
                    className: "bg-powerpoint-orange text-white",
                    children: ol[o].label,
                  }),
                ],
              }),
            ],
          }),
          a.jsxs("div", {
            className: "mb-8",
            children: [
              a.jsxs("div", {
                className: "flex justify-between items-center mb-2",
                children: [
                  a.jsxs("h2", {
                    className: "text-xl font-semibold",
                    children: ["Question ", i + 1, " of ", g.length],
                  }),
                  a.jsxs("div", {
                    className: "text-lg font-bold text-powerpoint-orange",
                    children: ["Score: ", c, "/", g.length],
                  }),
                ],
              }),
              a.jsx(jt, { value: m, className: "h-3" }),
            ],
          }),
          a.jsx(Z, {
            className:
              "p-8 mb-6 bg-gradient-to-br from-powerpoint-orange/5 to-orange-100/20 border-powerpoint-orange/20",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsx("h3", {
                  className: "text-xl font-bold text-foreground",
                  children: h.question,
                }),
                a.jsx("div", {
                  className: "grid gap-3",
                  children: h.options.map((S, C) =>
                    a.jsxs(
                      W,
                      {
                        onClick: () => v(C),
                        disabled: d,
                        variant: "outline",
                        className: `h-auto p-4 text-left justify-start text-base transition-all ${d && C === h.correctIndex ? "bg-success/20 border-success text-success ring-2 ring-success" : d && C === b && C !== h.correctIndex ? "bg-destructive/20 border-destructive text-destructive" : ""} ${d ? "" : "hover:bg-powerpoint-orange/10 hover:border-powerpoint-orange"}`,
                        children: [
                          a.jsx("span", {
                            className:
                              "w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-3 text-sm font-bold shrink-0",
                            children: String.fromCharCode(65 + C),
                          }),
                          S,
                        ],
                      },
                      C,
                    ),
                  ),
                }),
                d &&
                  a.jsxs("div", {
                    className: "p-4 bg-muted/30 rounded-lg text-sm",
                    children: [
                      "📖 ",
                      a.jsx("strong", { children: "Explanation:" }),
                      " ",
                      h.explanation,
                    ],
                  }),
              ],
            }),
          }),
        ],
      }),
    });
  },
  sl = {
    easy: {
      label: "🟢 Easy",
      color: "bg-success",
      challenges: [
        {
          id: 1,
          question: "What is Microsoft Access primarily used for?",
          options: [
            "Word processing",
            "Database management",
            "Presentations",
            "Spreadsheets",
          ],
          correctIndex: 1,
          explanation:
            "Microsoft Access is a database management system (DBMS) for storing and managing structured data.",
          category: "Basics",
        },
        {
          id: 2,
          question: "What is a 'Table' in Access?",
          options: [
            "A chart",
            "A collection of related data organized in rows and columns",
            "A type of query",
            "A form template",
          ],
          correctIndex: 1,
          explanation:
            "Tables store data in rows (records) and columns (fields), similar to a spreadsheet.",
          category: "Tables",
        },
        {
          id: 3,
          question: "What is a 'Record' in a database?",
          options: [
            "A column",
            "A single row of data in a table",
            "A database file",
            "A query result",
          ],
          correctIndex: 1,
          explanation:
            "A record is one complete set of information — one row in a table.",
          category: "Basics",
        },
        {
          id: 4,
          question: "What is a 'Field' in a database?",
          options: [
            "An entire table",
            "A single column that stores one type of data",
            "A form",
            "A report",
          ],
          correctIndex: 1,
          explanation:
            "A field is a column in a table — it holds one category of data like 'Name' or 'Age'.",
          category: "Basics",
        },
        {
          id: 5,
          question: "Which view lets you enter data into a table?",
          options: [
            "Design View",
            "Datasheet View",
            "SQL View",
            "Print Preview",
          ],
          correctIndex: 1,
          explanation:
            "Datasheet View shows the table as a grid where you can type data directly.",
          category: "Views",
        },
        {
          id: 6,
          question: "What file extension does an Access database use?",
          options: [".xlsx", ".accdb", ".docx", ".pptx"],
          correctIndex: 1,
          explanation:
            "Access databases use the .accdb extension (Access Database).",
          category: "Basics",
        },
        {
          id: 7,
          question: "What is a 'Primary Key'?",
          options: [
            "The first column",
            "A unique identifier for each record",
            "A password",
            "A foreign table",
          ],
          correctIndex: 1,
          explanation:
            "A primary key uniquely identifies each record in a table — no two records can have the same primary key.",
          category: "Keys",
        },
        {
          id: 8,
          question: "What are the main objects in an Access database?",
          options: [
            "Files and Folders",
            "Tables, Queries, Forms, Reports",
            "Slides and Animations",
            "Cells and Formulas",
          ],
          correctIndex: 1,
          explanation:
            "Access has four main objects: Tables (store data), Queries (ask questions), Forms (data entry), Reports (print data).",
          category: "Basics",
        },
        {
          id: 9,
          question: "What does a 'Form' do in Access?",
          options: [
            "Creates charts",
            "Provides a user-friendly way to enter data",
            "Runs calculations",
            "Prints reports",
          ],
          correctIndex: 1,
          explanation:
            "Forms provide an easy-to-use interface for entering, viewing, and editing data.",
          category: "Forms",
        },
        {
          id: 10,
          question: "What is the purpose of a 'Report' in Access?",
          options: [
            "Enter new data",
            "Present data in a formatted, printable layout",
            "Delete records",
            "Create tables",
          ],
          correctIndex: 1,
          explanation:
            "Reports format and summarize data for printing or viewing.",
          category: "Reports",
        },
      ],
    },
    medium: {
      label: "🟡 Medium",
      color: "bg-accent",
      challenges: [
        {
          id: 1,
          question: "What is a 'Query' used for in Access?",
          options: [
            "Formatting text",
            "Asking questions about and filtering data",
            "Creating slide shows",
            "Adding images",
          ],
          correctIndex: 1,
          explanation:
            "Queries retrieve, filter, and manipulate data from tables based on criteria you specify.",
          category: "Queries",
        },
        {
          id: 2,
          question: "What type of query retrieves data without changing it?",
          options: [
            "Action Query",
            "Select Query",
            "Delete Query",
            "Update Query",
          ],
          correctIndex: 1,
          explanation:
            "A Select Query retrieves and displays data without modifying the underlying tables.",
          category: "Queries",
        },
        {
          id: 3,
          question: "What is a 'Foreign Key'?",
          options: [
            "A key from another country",
            "A field that links to the primary key of another table",
            "The first field in a table",
            "An encryption key",
          ],
          correctIndex: 1,
          explanation:
            "A foreign key creates a relationship between two tables by referencing another table's primary key.",
          category: "Relationships",
        },
        {
          id: 4,
          question: "What is 'Referential Integrity'?",
          options: [
            "Data backup",
            "Rules ensuring relationships between tables remain consistent",
            "Password protection",
            "Data formatting",
          ],
          correctIndex: 1,
          explanation:
            "Referential integrity ensures you can't add a record that references a non-existent record in a related table.",
          category: "Relationships",
        },
        {
          id: 5,
          question: "Which data type stores True/False values?",
          options: ["Text", "Number", "Yes/No", "Memo"],
          correctIndex: 2,
          explanation:
            "The Yes/No data type stores Boolean (True/False) values.",
          category: "Data Types",
        },
        {
          id: 6,
          question: "What is a 'Junction Table'?",
          options: [
            "A table for calculations",
            "A table that connects two tables in a many-to-many relationship",
            "A temporary table",
            "A system table",
          ],
          correctIndex: 1,
          explanation:
            "A junction table resolves many-to-many relationships by containing foreign keys from both related tables.",
          category: "Relationships",
        },
        {
          id: 7,
          question: "What does the 'Criteria' row in Query Design do?",
          options: [
            "Sorts data",
            "Filters which records are shown",
            "Changes field names",
            "Adds new records",
          ],
          correctIndex: 1,
          explanation:
            "The Criteria row lets you specify conditions to filter which records appear in query results.",
          category: "Queries",
        },
        {
          id: 8,
          question: "What is an 'AutoNumber' field?",
          options: [
            "A calculator",
            "A field that automatically assigns a unique number to each new record",
            "A phone number field",
            "A formula field",
          ],
          correctIndex: 1,
          explanation:
            "AutoNumber automatically generates a unique sequential number for each new record — often used as a primary key.",
          category: "Data Types",
        },
        {
          id: 9,
          question: "What is 'Design View' used for?",
          options: [
            "Entering data",
            "Creating and modifying the structure of tables, queries, forms, and reports",
            "Running macros",
            "Browsing the internet",
          ],
          correctIndex: 1,
          explanation:
            "Design View lets you define or modify the structure (fields, data types, properties) of database objects.",
          category: "Views",
        },
        {
          id: 10,
          question: "What is a 'Combo Box' on a form?",
          options: [
            "A text field",
            "A dropdown list for selecting from predefined values",
            "A button",
            "A label",
          ],
          correctIndex: 1,
          explanation:
            "A combo box provides a dropdown list so users can select from predefined options, reducing data entry errors.",
          category: "Forms",
        },
      ],
    },
    hard: {
      label: "🔴 Hard",
      color: "bg-destructive",
      challenges: [
        {
          id: 1,
          question: "What is 'Normalization' in database design?",
          options: [
            "Making text normal sized",
            "Organizing data to reduce redundancy and improve integrity",
            "Resetting the database",
            "Compressing files",
          ],
          correctIndex: 1,
          explanation:
            "Normalization splits data into related tables to eliminate duplicate data and ensure data integrity.",
          category: "Design",
        },
        {
          id: 2,
          question: "What is a 'Crosstab Query'?",
          options: [
            "A query that crosses out data",
            "A query that displays summarized data in a spreadsheet-like grid",
            "A query that deletes records",
            "A query that merges tables",
          ],
          correctIndex: 1,
          explanation:
            "Crosstab queries summarize data (Sum, Count, Avg) and display it in a row-and-column grid format.",
          category: "Advanced Queries",
        },
        {
          id: 3,
          question: "What SQL keyword is used to filter grouped results?",
          options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"],
          correctIndex: 1,
          explanation:
            "HAVING filters results after GROUP BY aggregation, while WHERE filters before grouping.",
          category: "SQL",
        },
        {
          id: 4,
          question: "What is a 'Subquery'?",
          options: [
            "A small table",
            "A query nested inside another query",
            "A backup query",
            "A deleted query",
          ],
          correctIndex: 1,
          explanation:
            "A subquery is a SELECT statement embedded within another query, used for complex filtering.",
          category: "SQL",
        },
        {
          id: 5,
          question: "What does 'CASCADE DELETE' do?",
          options: [
            "Deletes the database",
            "Automatically deletes related records when a parent record is deleted",
            "Deletes all queries",
            "Removes formatting",
          ],
          correctIndex: 1,
          explanation:
            "Cascade Delete automatically removes child records when their parent record is deleted, maintaining referential integrity.",
          category: "Relationships",
        },
        {
          id: 6,
          question:
            "What is the difference between a 'Bound' and 'Unbound' control?",
          options: [
            "Color difference",
            "Bound is connected to a data source; unbound is not",
            "Size difference",
            "Speed difference",
          ],
          correctIndex: 1,
          explanation:
            "Bound controls display data from a field; unbound controls (like labels or buttons) aren't connected to data.",
          category: "Forms",
        },
        {
          id: 7,
          question: "What is an 'Append Query'?",
          options: [
            "A query that adds records from one table to another",
            "A query that formats text",
            "A query that sorts data",
            "A query that prints reports",
          ],
          correctIndex: 0,
          explanation:
            "An Append Query copies records from one table and adds them to another existing table.",
          category: "Action Queries",
        },
        {
          id: 8,
          question: "What is 'VBA' used for in Access?",
          options: [
            "Video editing",
            "Writing custom code to automate tasks and add functionality",
            "Creating presentations",
            "Browsing the web",
          ],
          correctIndex: 1,
          explanation:
            "VBA (Visual Basic for Applications) lets you write custom programming code to automate and extend Access.",
          category: "Programming",
        },
        {
          id: 9,
          question: "What is a 'Parameter Query'?",
          options: [
            "A query with fixed results",
            "A query that prompts the user for input before running",
            "A query that creates tables",
            "A query that deletes data",
          ],
          correctIndex: 1,
          explanation:
            "Parameter queries display a dialog box asking users to enter criteria, making the query dynamic and reusable.",
          category: "Advanced Queries",
        },
        {
          id: 10,
          question: "What is 'Data Macro' in Access?",
          options: [
            "A keyboard shortcut",
            "Event-driven logic attached to table events (like before insert/update)",
            "A type of chart",
            "A backup tool",
          ],
          correctIndex: 1,
          explanation:
            "Data macros run automatically when table events occur (insert, update, delete), similar to database triggers.",
          category: "Automation",
        },
      ],
    },
  },
  XS = () => {
    const { toast: e } = ro(),
      t = tn(),
      [n] = fa(),
      { completeGame: r } = ur(),
      [o, s] = y.useState(n.get("difficulty")),
      [i, l] = y.useState(0),
      [c, u] = y.useState(0),
      [p, f] = y.useState(!1),
      [d, w] = y.useState(!1),
      [b, x] = y.useState(null);
    if (!o)
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsxs("div", {
          className: "max-w-4xl mx-auto",
          children: [
            a.jsxs(W, {
              variant: "ghost",
              onClick: () => t("/"),
              className: "mb-8",
              children: [
                a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                " Back to Home",
              ],
            }),
            a.jsx(Z, {
              className:
                "p-8 mb-10 bg-gradient-to-br from-access-red/10 to-red-50/30 border-access-red/30",
              children: a.jsxs("div", {
                className: "text-center space-y-4",
                children: [
                  a.jsx("div", { className: "text-6xl", children: "🗄️" }),
                  a.jsx("h1", {
                    className: "text-4xl font-bold text-foreground",
                    children: "Access Adventure",
                  }),
                  a.jsxs("p", {
                    className:
                      "text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed",
                    children: [
                      "Welcome to ",
                      a.jsx("strong", { children: "Microsoft Access" }),
                      " — a powerful database management system! Access helps you store, organize, and retrieve large amounts of data using tables, queries, forms, and reports. In this adventure, you'll learn database fundamentals, relationships, SQL queries, and even advanced topics like normalization and VBA automation.",
                    ],
                  }),
                  a.jsxs("div", {
                    className: "flex flex-wrap justify-center gap-3 pt-2",
                    children: [
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🗃️ Tables & Records",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🔍 Queries & SQL",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "📋 Forms & Reports",
                      }),
                      a.jsx(Y, {
                        variant: "outline",
                        children: "🔗 Relationships",
                      }),
                    ],
                  }),
                ],
              }),
            }),
            a.jsx("div", {
              className: "text-center mb-8",
              children: a.jsx("h2", {
                className: "text-2xl font-bold text-foreground",
                children: "Choose Your Difficulty",
              }),
            }),
            a.jsx("div", {
              className: "grid md:grid-cols-3 gap-6",
              children: Object.entries(sl).map(([S, C]) =>
                a.jsx(
                  Z,
                  {
                    className:
                      "p-8 cursor-pointer hover:scale-105 transition-all hover:shadow-xl border-2 hover:border-access-red",
                    onClick: () => s(S),
                    children: a.jsxs("div", {
                      className: "text-center space-y-4",
                      children: [
                        a.jsx("div", {
                          className: "text-4xl",
                          children: C.label.split(" ")[0],
                        }),
                        a.jsx("h3", {
                          className: "text-2xl font-bold",
                          children: C.label.split(" ")[1],
                        }),
                        a.jsxs("p", {
                          className: "text-muted-foreground",
                          children: [C.challenges.length, " challenges"],
                        }),
                        a.jsx(Y, {
                          className: `${C.color} text-white`,
                          children:
                            S === "easy"
                              ? "1x XP"
                              : S === "medium"
                                ? "2x XP"
                                : "3x XP",
                        }),
                      ],
                    }),
                  },
                  S,
                ),
              ),
            }),
          ],
        }),
      });
    const g = sl[o].challenges,
      h = g[i],
      m = ((i + (d ? 1 : 0)) / g.length) * 100,
      v = (S) => {
        d ||
          (x(S),
          w(!0),
          S === h.correctIndex
            ? (u((C) => C + 1),
              e({ title: "Correct! 🎉", description: h.explanation }))
            : e({
                title: "Not quite! 🤔",
                description: `Correct answer: ${h.options[h.correctIndex]}. ${h.explanation}`,
                variant: "destructive",
              }),
          setTimeout(() => {
            if (i < g.length - 1) (l((C) => C + 1), w(!1), x(null));
            else {
              const C = S === h.correctIndex ? c + 1 : c;
              (r({
                game: "access",
                difficulty: o,
                score: C,
                maxScore: g.length,
                completedAt: new Date().toISOString(),
                lessonsCompleted: g.length,
              }),
                f(!0));
            }
          }, 2500));
      };
    if (p) {
      const S = Math.round((c / g.length) * 100);
      return a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsx("div", {
          className: "max-w-2xl mx-auto mt-16",
          children: a.jsx(Z, {
            className:
              "p-10 text-center bg-gradient-to-br from-access-red/10 to-red-100/30 border-access-red/30",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsx("div", {
                  className: "text-7xl",
                  children: S >= 80 ? "🏆" : S >= 50 ? "⭐" : "🗄️",
                }),
                a.jsx("h2", {
                  className: "text-3xl font-bold text-foreground",
                  children: "Access Adventure Complete!",
                }),
                a.jsxs("div", {
                  className: "text-5xl font-bold text-access-red",
                  children: [c, "/", g.length],
                }),
                a.jsx("p", {
                  className: "text-xl text-muted-foreground",
                  children:
                    S >= 80
                      ? "Outstanding! You're a database expert!"
                      : S >= 50
                        ? "Nice work! Keep learning about databases!"
                        : "Keep practicing! Database skills are valuable!",
                }),
                a.jsxs("div", {
                  className: "flex items-center justify-center gap-2 text-lg",
                  children: [
                    a.jsx(ps, { className: "w-5 h-5 text-accent" }),
                    a.jsxs("span", {
                      className: "font-semibold",
                      children: [
                        "+",
                        c * (o === "easy" ? 1 : o === "medium" ? 2 : 3),
                        " XP earned",
                      ],
                    }),
                  ],
                }),
                a.jsx(jt, { value: S, className: "h-4" }),
                a.jsxs("div", {
                  className: "flex gap-4 justify-center pt-4",
                  children: [
                    a.jsx(W, {
                      size: "lg",
                      onClick: () => t("/"),
                      children: "Return Home",
                    }),
                    a.jsx(W, {
                      size: "lg",
                      variant: "outline",
                      onClick: () => {
                        (s(null), l(0), u(0), f(!1), w(!1), x(null));
                      },
                      children: "Try Again",
                    }),
                    o !== "hard" &&
                      a.jsx(W, {
                        size: "lg",
                        variant: "secondary",
                        onClick: () => {
                          (s(o === "easy" ? "medium" : "hard"),
                            l(0),
                            u(0),
                            f(!1),
                            w(!1),
                            x(null));
                        },
                        children: "Next Difficulty →",
                      }),
                  ],
                }),
              ],
            }),
          }),
        }),
      });
    }
    return a.jsx("div", {
      className: "min-h-screen bg-background p-4",
      children: a.jsxs("div", {
        className: "max-w-4xl mx-auto",
        children: [
          a.jsxs("div", {
            className: "flex items-center justify-between mb-8",
            children: [
              a.jsxs(W, {
                variant: "ghost",
                onClick: () => s(null),
                children: [
                  a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                  " Change Difficulty",
                ],
              }),
              a.jsxs("div", {
                className: "flex gap-2",
                children: [
                  a.jsx(Y, { variant: "outline", children: h.category }),
                  a.jsx(Y, {
                    className: "bg-access-red text-white",
                    children: sl[o].label,
                  }),
                ],
              }),
            ],
          }),
          a.jsxs("div", {
            className: "mb-8",
            children: [
              a.jsxs("div", {
                className: "flex justify-between items-center mb-2",
                children: [
                  a.jsxs("h2", {
                    className: "text-xl font-semibold",
                    children: ["Question ", i + 1, " of ", g.length],
                  }),
                  a.jsxs("div", {
                    className: "text-lg font-bold text-access-red",
                    children: ["Score: ", c, "/", g.length],
                  }),
                ],
              }),
              a.jsx(jt, { value: m, className: "h-3" }),
            ],
          }),
          a.jsx(Z, {
            className:
              "p-8 mb-6 bg-gradient-to-br from-access-red/5 to-red-100/20 border-access-red/20",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsx("h3", {
                  className: "text-xl font-bold text-foreground",
                  children: h.question,
                }),
                a.jsx("div", {
                  className: "grid gap-3",
                  children: h.options.map((S, C) =>
                    a.jsxs(
                      W,
                      {
                        onClick: () => v(C),
                        disabled: d,
                        variant: "outline",
                        className: `h-auto p-4 text-left justify-start text-base transition-all ${d && C === h.correctIndex ? "bg-success/20 border-success text-success ring-2 ring-success" : d && C === b && C !== h.correctIndex ? "bg-destructive/20 border-destructive text-destructive" : ""} ${d ? "" : "hover:bg-access-red/10 hover:border-access-red"}`,
                        children: [
                          a.jsx("span", {
                            className:
                              "w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-3 text-sm font-bold shrink-0",
                            children: String.fromCharCode(65 + C),
                          }),
                          S,
                        ],
                      },
                      C,
                    ),
                  ),
                }),
                d &&
                  a.jsxs("div", {
                    className: "p-4 bg-muted/30 rounded-lg text-sm",
                    children: [
                      "📖 ",
                      a.jsx("strong", { children: "Explanation:" }),
                      " ",
                      h.explanation,
                    ],
                  }),
              ],
            }),
          }),
        ],
      }),
    });
  },
  YS = [
    {
      id: 1,
      category: "word",
      type: "multiple-choice",
      question: "What shortcut makes text bold in Word?",
      options: ["Ctrl+I", "Ctrl+B", "Ctrl+U", "Ctrl+H"],
      correctAnswer: "Ctrl+B",
      correctIndex: 1,
      explanation: "Ctrl+B toggles bold formatting on selected text.",
    },
    {
      id: 2,
      category: "word",
      type: "multiple-choice",
      question: "Which feature checks spelling and grammar?",
      options: [
        "Find & Replace",
        "Track Changes",
        "Spelling & Grammar (F7)",
        "Mail Merge",
      ],
      correctAnswer: "Spelling & Grammar (F7)",
      correctIndex: 2,
      explanation: "F7 opens the Spelling & Grammar checker.",
    },
    {
      id: 3,
      category: "word",
      type: "multiple-choice",
      question: "What does Ctrl+Z do?",
      options: ["Zoom in", "Undo last action", "Close document", "Save file"],
      correctAnswer: "Undo last action",
      correctIndex: 1,
      explanation: "Ctrl+Z undoes the last action performed.",
    },
    {
      id: 4,
      category: "word",
      type: "multiple-choice",
      question: "How do you create a bulleted list?",
      options: [
        "Insert > Table",
        "Home > Bullets button",
        "View > Outline",
        "Design > Themes",
      ],
      correctAnswer: "Home > Bullets button",
      correctIndex: 1,
      explanation: "The Bullets button on the Home tab creates bulleted lists.",
    },
    {
      id: 5,
      category: "word",
      type: "multiple-choice",
      question: "What is 'Track Changes' used for?",
      options: [
        "Counting words",
        "Recording edits for review",
        "Adding page numbers",
        "Changing fonts",
      ],
      correctAnswer: "Recording edits for review",
      correctIndex: 1,
      explanation:
        "Track Changes records all edits so others can review and accept/reject them.",
    },
    {
      id: 6,
      category: "word",
      type: "multiple-choice",
      question: "Which tab has page margin settings?",
      options: ["Home", "Insert", "Layout", "View"],
      correctAnswer: "Layout",
      correctIndex: 2,
      explanation:
        "The Layout tab contains margin, orientation, and page size settings.",
    },
    {
      id: 7,
      category: "word",
      type: "multiple-choice",
      question: "What does Ctrl+A do?",
      options: ["Add a page", "Select all text", "Align text", "Auto-save"],
      correctAnswer: "Select all text",
      correctIndex: 1,
      explanation: "Ctrl+A selects all content in the document.",
    },
    {
      id: 8,
      category: "word",
      type: "multiple-choice",
      question: "How to insert a page break?",
      options: ["Enter key 10 times", "Ctrl+Enter", "Tab key", "Ctrl+Tab"],
      correctAnswer: "Ctrl+Enter",
      correctIndex: 1,
      explanation: "Ctrl+Enter inserts a page break at the cursor position.",
    },
    {
      id: 9,
      category: "excel",
      type: "number-input",
      question: "What is =SUM(5, 10, 15)?",
      correctAnswer: 30,
      explanation: "SUM adds all values: 5+10+15=30",
    },
    {
      id: 10,
      category: "excel",
      type: "number-input",
      question: "What is =AVERAGE(10, 20, 30)?",
      correctAnswer: 20,
      explanation: "AVERAGE: (10+20+30)/3 = 20",
    },
    {
      id: 11,
      category: "excel",
      type: "number-input",
      question: "What is =MAX(5, 12, 8, 3)?",
      correctAnswer: 12,
      explanation: "MAX returns the largest value: 12",
    },
    {
      id: 12,
      category: "excel",
      type: "number-input",
      question: "What is =MIN(15, 7, 22, 9)?",
      correctAnswer: 7,
      explanation: "MIN returns the smallest value: 7",
    },
    {
      id: 13,
      category: "excel",
      type: "number-input",
      question: "What is =COUNT(3, 7, 1, 9, 2)?",
      correctAnswer: 5,
      explanation: "COUNT returns the number of values: 5",
    },
    {
      id: 14,
      category: "excel",
      type: "number-input",
      question: "What is =PRODUCT(2, 4, 5)?",
      correctAnswer: 40,
      explanation: "PRODUCT multiplies: 2×4×5=40",
    },
    {
      id: 15,
      category: "excel",
      type: "number-input",
      question: "What is =POWER(3, 3)?",
      correctAnswer: 27,
      explanation: "POWER(3,3) = 3³ = 27",
    },
    {
      id: 16,
      category: "excel",
      type: "number-input",
      question: "What is =MOD(17, 5)?",
      correctAnswer: 2,
      explanation: "MOD returns remainder: 17÷5 = 3 remainder 2",
    },
    {
      id: 17,
      category: "powerpoint",
      type: "multiple-choice",
      question: "What key starts a slideshow?",
      options: ["F1", "F5", "F10", "F12"],
      correctAnswer: "F5",
      correctIndex: 1,
      explanation: "F5 starts the presentation from the beginning.",
    },
    {
      id: 18,
      category: "powerpoint",
      type: "multiple-choice",
      question: "What is the ideal number of words per slide?",
      options: ["50-100", "20-30", "5-10", "100+"],
      correctAnswer: "20-30",
      correctIndex: 1,
      explanation:
        "20-30 words keeps slides scannable and maintains audience attention.",
    },
    {
      id: 19,
      category: "powerpoint",
      type: "multiple-choice",
      question: "Which animation makes objects disappear?",
      options: ["Entrance", "Emphasis", "Exit", "Motion Path"],
      correctAnswer: "Exit",
      correctIndex: 2,
      explanation: "Exit animations remove objects from the slide.",
    },
    {
      id: 20,
      category: "powerpoint",
      type: "multiple-choice",
      question: "What does Shift+F5 do?",
      options: [
        "New slide",
        "Start from current slide",
        "Save presentation",
        "Print",
      ],
      correctAnswer: "Start from current slide",
      correctIndex: 1,
      explanation: "Shift+F5 starts the slideshow from the current slide.",
    },
    {
      id: 21,
      category: "powerpoint",
      type: "multiple-choice",
      question: "What's the best font for presentations?",
      options: [
        "Comic Sans",
        "Sans-serif fonts like Arial",
        "Decorative scripts",
        "Monospace fonts",
      ],
      correctAnswer: "Sans-serif fonts like Arial",
      correctIndex: 1,
      explanation:
        "Sans-serif fonts are clean and readable on screens at any size.",
    },
    {
      id: 22,
      category: "powerpoint",
      type: "multiple-choice",
      question: "What is SmartArt used for?",
      options: [
        "Playing music",
        "Creating visual diagrams",
        "Recording narration",
        "Printing handouts",
      ],
      correctAnswer: "Creating visual diagrams",
      correctIndex: 1,
      explanation:
        "SmartArt creates professional diagrams, org charts, and visual lists.",
    },
    {
      id: 23,
      category: "powerpoint",
      type: "multiple-choice",
      question: "How many fonts should you use per presentation?",
      options: ["1-2", "4-5", "6+", "As many as possible"],
      correctAnswer: "1-2",
      correctIndex: 0,
      explanation: "1-2 fonts maintains consistency and professionalism.",
    },
    {
      id: 24,
      category: "powerpoint",
      type: "multiple-choice",
      question: "What's the purpose of speaker notes?",
      options: [
        "Audience handouts only",
        "Reminders visible only to presenter",
        "Slide decorations",
        "File metadata",
      ],
      correctAnswer: "Reminders visible only to presenter",
      correctIndex: 1,
      explanation:
        "Speaker notes appear in Presenter View for the speaker's reference only.",
    },
  ];
function ZS(e) {
  let t = 0;
  for (let i = 0; i < e.length; i++)
    ((t = (t << 5) - t + e.charCodeAt(i)), (t |= 0));
  const n = [...YS].sort((i, l) => {
      const c = ((t * (i.id + 1)) & 2147483647) % 1e3,
        u = ((t * (l.id + 1)) & 2147483647) % 1e3;
      return c - u;
    }),
    r = n.find((i) => i.category === "word"),
    o = n.find((i) => i.category === "excel"),
    s = n.find((i) => i.category === "powerpoint");
  return [r, o, s];
}
const JS = () => {
  const { toast: e } = ro(),
    t = tn(),
    { completeDailyChallenge: n, isTodayChallengeDone: r } = ur(),
    o = new Date().toISOString().split("T")[0],
    s = y.useMemo(() => ZS(o), [o]),
    [i, l] = y.useState(0),
    [c, u] = y.useState(0),
    [p, f] = y.useState(r()),
    [d, w] = y.useState(!1),
    [b, x] = y.useState(null),
    [g, h] = y.useState(""),
    m = r(),
    v = s[i],
    S = ((i + (d ? 1 : 0)) / s.length) * 100,
    C = {
      word: "bg-word-blue",
      excel: "bg-excel-green",
      powerpoint: "bg-powerpoint-orange",
    },
    N = { word: "📝", excel: "📊", powerpoint: "🎨" },
    k = (T) => {
      if (d) return;
      (x(T), w(!0));
      const _ = T === v.correctIndex;
      (_
        ? (u((F) => F + 1),
          e({ title: "Correct! 🎉", description: v.explanation }))
        : e({
            title: "Not quite! 🤔",
            description: `${v.explanation}`,
            variant: "destructive",
          }),
        setTimeout(() => D(_), 2e3));
    },
    E = () => {
      if (d) return;
      const T = parseFloat(g);
      if (isNaN(T)) {
        e({ title: "Enter a number!", variant: "destructive" });
        return;
      }
      w(!0);
      const _ = Math.abs(T - v.correctAnswer) <= 1;
      (_
        ? (u((F) => F + 1),
          e({ title: "Correct! 🎉", description: v.explanation }))
        : e({
            title: "Not quite! 🤔",
            description: `Answer: ${v.correctAnswer}. ${v.explanation}`,
            variant: "destructive",
          }),
        setTimeout(() => D(_), 2e3));
    },
    D = (T) => {
      if (i < s.length - 1) (l((_) => _ + 1), w(!1), x(null), h(""));
      else {
        const _ = T ? c + 1 : c;
        (n(_, s.length), f(!0));
      }
    };
  return m || p
    ? a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsx("div", {
          className: "max-w-2xl mx-auto mt-16",
          children: a.jsx(Z, {
            className:
              "p-10 text-center bg-gradient-to-br from-primary/10 to-secondary/10",
            children: a.jsxs("div", {
              className: "space-y-6",
              children: [
                a.jsx("div", {
                  className: "text-7xl",
                  children: m && !p ? "✅" : c === s.length ? "🏆" : "⭐",
                }),
                a.jsx("h2", {
                  className: "text-3xl font-bold text-foreground",
                  children:
                    m && !p
                      ? "Today's Challenge Complete!"
                      : "Daily Challenge Done!",
                }),
                p && !m
                  ? a.jsxs(a.Fragment, {
                      children: [
                        a.jsxs("div", {
                          className: "text-5xl font-bold text-primary",
                          children: [c, "/", s.length],
                        }),
                        a.jsxs("div", {
                          className:
                            "flex items-center justify-center gap-2 text-lg",
                          children: [
                            a.jsx(ps, { className: "w-5 h-5 text-accent" }),
                            a.jsxs("span", {
                              className: "font-semibold",
                              children: ["+", c * 3, " XP earned"],
                            }),
                          ],
                        }),
                      ],
                    })
                  : a.jsx("p", {
                      className: "text-xl text-muted-foreground",
                      children: "Come back tomorrow for a new challenge! 🌅",
                    }),
                a.jsxs("div", {
                  className:
                    "flex items-center justify-center gap-2 text-muted-foreground",
                  children: [
                    a.jsx(h0, { className: "w-4 h-4" }),
                    a.jsxs("span", { children: ["New challenge in ", eC()] }),
                  ],
                }),
                a.jsx(W, {
                  size: "lg",
                  onClick: () => t("/"),
                  children: "Return Home",
                }),
              ],
            }),
          }),
        }),
      })
    : a.jsx("div", {
        className: "min-h-screen bg-background p-4",
        children: a.jsxs("div", {
          className: "max-w-4xl mx-auto",
          children: [
            a.jsxs("div", {
              className: "flex items-center justify-between mb-8",
              children: [
                a.jsxs(W, {
                  variant: "ghost",
                  onClick: () => t("/"),
                  children: [
                    a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
                    " Back to Home",
                  ],
                }),
                a.jsxs("div", {
                  className: "flex gap-2 items-center",
                  children: [
                    a.jsx(Y, { variant: "outline", children: o }),
                    a.jsx(Y, {
                      className: "bg-primary text-primary-foreground",
                      children: "Daily Challenge",
                    }),
                  ],
                }),
              ],
            }),
            a.jsxs("div", {
              className: "text-center mb-8",
              children: [
                a.jsx("h1", {
                  className: "text-3xl font-bold text-foreground mb-2",
                  children: "🎯 Daily Challenge",
                }),
                a.jsx("p", {
                  className: "text-muted-foreground",
                  children:
                    "3 questions across Word, Excel & PowerPoint • 3x XP bonus!",
                }),
              ],
            }),
            a.jsxs("div", {
              className: "mb-8",
              children: [
                a.jsxs("div", {
                  className: "flex justify-between items-center mb-2",
                  children: [
                    a.jsxs("h2", {
                      className: "text-lg font-semibold",
                      children: ["Question ", i + 1, " of ", s.length],
                    }),
                    a.jsxs("div", {
                      className: "text-lg font-bold text-primary",
                      children: ["Score: ", c, "/", s.length],
                    }),
                  ],
                }),
                a.jsx(jt, { value: S, className: "h-3" }),
              ],
            }),
            a.jsx(Z, {
              className: "p-8 mb-6",
              children: a.jsxs("div", {
                className: "space-y-6",
                children: [
                  a.jsx("div", {
                    className: "flex items-center gap-3",
                    children: a.jsxs(Y, {
                      className: `${C[v.category]} text-white`,
                      children: [
                        N[v.category],
                        " ",
                        v.category.charAt(0).toUpperCase() +
                          v.category.slice(1),
                      ],
                    }),
                  }),
                  a.jsx("h3", {
                    className: "text-xl font-bold text-foreground",
                    children: v.question,
                  }),
                  v.type === "multiple-choice" && v.options
                    ? a.jsx("div", {
                        className: "grid gap-3",
                        children: v.options.map((T, _) =>
                          a.jsxs(
                            W,
                            {
                              onClick: () => k(_),
                              disabled: d,
                              variant: "outline",
                              className: `h-auto p-4 text-left justify-start text-base transition-all ${d && _ === v.correctIndex ? "bg-success/20 border-success text-success ring-2 ring-success" : d && _ === b && _ !== v.correctIndex ? "bg-destructive/20 border-destructive text-destructive" : ""} ${d ? "" : "hover:bg-primary/10 hover:border-primary"}`,
                              children: [
                                a.jsx("span", {
                                  className:
                                    "w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-3 text-sm font-bold shrink-0",
                                  children: String.fromCharCode(65 + _),
                                }),
                                T,
                              ],
                            },
                            _,
                          ),
                        ),
                      })
                    : a.jsxs("div", {
                        className: "flex gap-3",
                        children: [
                          a.jsx(Au, {
                            type: "number",
                            value: g,
                            onChange: (T) => h(T.target.value),
                            onKeyDown: (T) => T.key === "Enter" && E(),
                            placeholder: "Enter your answer...",
                            className: "flex-1 text-lg font-mono",
                            disabled: d,
                          }),
                          a.jsx(W, {
                            onClick: E,
                            disabled: d || !g.trim(),
                            className: "px-8",
                            children: "Check",
                          }),
                        ],
                      }),
                  d &&
                    a.jsxs("div", {
                      className: "p-4 bg-muted/30 rounded-lg text-sm",
                      children: [
                        "📖 ",
                        a.jsx("strong", { children: "Explanation:" }),
                        " ",
                        v.explanation,
                      ],
                    }),
                ],
              }),
            }),
          ],
        }),
      });
};
function eC() {
  const e = new Date(),
    t = new Date(e);
  t.setHours(24, 0, 0, 0);
  const n = t.getTime() - e.getTime(),
    r = Math.floor(n / (1e3 * 60 * 60)),
    o = Math.floor((n % (1e3 * 60 * 60)) / (1e3 * 60));
  return `${r}h ${o}m`;
}
const tC = () => {
    const e = tn(),
      { progress: t, getGameProgress: n, resetProgress: r } = ur(),
      [o, s] = y.useState("overview"),
      i = [
        {
          key: "word",
          name: "Word Wizard",
          emoji: "📝",
          color: "text-word-blue",
          bgColor: "bg-word-blue",
          route: "/word-game",
        },
        {
          key: "excel",
          name: "Excel Explorer",
          emoji: "📊",
          color: "text-excel-green",
          bgColor: "bg-excel-green",
          route: "/excel-game",
        },
        {
          key: "powerpoint",
          name: "PowerPoint Pro",
          emoji: "🎨",
          color: "text-powerpoint-orange",
          bgColor: "bg-powerpoint-orange",
          route: "/powerpoint-game",
        },
        {
          key: "access",
          name: "Access Adventure",
          emoji: "🗄️",
          color: "text-access-red",
          bgColor: "bg-access-red",
          route: "/access-game",
        },
      ],
      l = [
        { level: 1, title: "Beginner", xp: 0 },
        { level: 2, title: "Apprentice", xp: 100 },
        { level: 3, title: "Skilled", xp: 300 },
        { level: 4, title: "Expert", xp: 600 },
        { level: 5, title: "Master", xp: 1e3 },
        { level: 6, title: "Legend", xp: 1500 },
        { level: 7, title: "Champion", xp: 2100 },
        { level: 8, title: "Hero", xp: 2800 },
        { level: 9, title: "Sage", xp: 3600 },
        { level: 10, title: "Grandmaster", xp: 4500 },
      ],
      c = l.find((g) => g.level === t.level) || l[0],
      u = l.find((g) => g.level === t.level + 1),
      p = u ? u.xp - t.totalXP : 0,
      f = u ? ((t.totalXP - c.xp) / (u.xp - c.xp)) * 100 : 100,
      d = t.gameResults.length,
      w =
        d > 0
          ? Math.round(
              t.gameResults.reduce(
                (g, h) => g + (h.score / h.maxScore) * 100,
                0,
              ) / d,
            )
          : 0,
      b = [
        {
          name: "First Steps",
          emoji: "👶",
          unlocked: t.totalXP > 0,
          desc: "Complete your first lesson",
        },
        {
          name: "Word Warrior",
          emoji: "⚔️",
          unlocked: t.wordProgress.easy,
          desc: "Complete Word Easy mode",
        },
        {
          name: "Excel Expert",
          emoji: "🧮",
          unlocked: t.excelProgress.easy,
          desc: "Complete Excel Easy mode",
        },
        {
          name: "Slide Star",
          emoji: "⭐",
          unlocked: t.powerpointProgress.easy,
          desc: "Complete PowerPoint Easy mode",
        },
        {
          name: "Data Detective",
          emoji: "🔍",
          unlocked: t.accessProgress.easy,
          desc: "Complete Access Easy mode",
        },
        {
          name: "Streak Master",
          emoji: "🔥",
          unlocked: t.streak >= 3,
          desc: "Maintain a 3-day streak",
        },
        {
          name: "XP Hunter",
          emoji: "💰",
          unlocked: t.totalXP >= 100,
          desc: "Earn 100 XP",
        },
        {
          name: "Level Up!",
          emoji: "🆙",
          unlocked: t.level >= 3,
          desc: "Reach Level 3",
        },
        {
          name: "Daily Devotee",
          emoji: "📅",
          unlocked: t.dailyChallenges.length >= 3,
          desc: "Complete 3 daily challenges",
        },
        {
          name: "Hard Mode Hero",
          emoji: "💪",
          unlocked:
            t.wordProgress.hard ||
            t.excelProgress.hard ||
            t.powerpointProgress.hard ||
            t.accessProgress.hard,
          desc: "Complete any Hard mode",
        },
        {
          name: "Office Master",
          emoji: "👑",
          unlocked: t.level >= 5,
          desc: "Reach Level 5",
        },
        {
          name: "Grandmaster",
          emoji: "🏅",
          unlocked: t.level >= 10,
          desc: "Reach Level 10",
        },
      ],
      x = b.filter((g) => g.unlocked).length;
    return a.jsx("div", {
      className: "min-h-screen bg-background p-4",
      children: a.jsxs("div", {
        className: "max-w-5xl mx-auto",
        children: [
          a.jsxs(W, {
            variant: "ghost",
            onClick: () => e("/"),
            className: "mb-6",
            children: [
              a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
              " Back to Home",
            ],
          }),
          a.jsxs(Z, {
            className:
              "p-8 mb-8 bg-gradient-primary text-white border-0 shadow-2xl relative overflow-hidden",
            children: [
              a.jsx("div", { className: "absolute inset-0 bg-black/5" }),
              a.jsx("div", {
                className: "relative z-10",
                children: a.jsxs("div", {
                  className: "flex flex-col md:flex-row items-center gap-8",
                  children: [
                    a.jsxs("div", {
                      className: "text-center",
                      children: [
                        a.jsx("div", {
                          className: "text-8xl mb-2",
                          children:
                            t.level >= 8
                              ? "👑"
                              : t.level >= 5
                                ? "🏆"
                                : t.level >= 3
                                  ? "⭐"
                                  : "🌱",
                        }),
                        a.jsxs("div", {
                          className: "text-3xl font-bold",
                          children: ["Level ", t.level],
                        }),
                        a.jsx("div", {
                          className: "text-white/80",
                          children: c.title,
                        }),
                      ],
                    }),
                    a.jsxs("div", {
                      className: "flex-1 w-full space-y-4",
                      children: [
                        a.jsxs("div", {
                          className: "grid grid-cols-3 gap-4 text-center",
                          children: [
                            a.jsxs("div", {
                              className: "bg-white/10 rounded-xl p-4",
                              children: [
                                a.jsx("div", {
                                  className: "text-3xl font-bold",
                                  children: t.totalXP,
                                }),
                                a.jsx("div", {
                                  className: "text-sm text-white/70",
                                  children: "Total XP",
                                }),
                              ],
                            }),
                            a.jsxs("div", {
                              className: "bg-white/10 rounded-xl p-4",
                              children: [
                                a.jsx("div", {
                                  className: "text-3xl font-bold",
                                  children: t.streak,
                                }),
                                a.jsx("div", {
                                  className: "text-sm text-white/70",
                                  children: "Day Streak 🔥",
                                }),
                              ],
                            }),
                            a.jsxs("div", {
                              className: "bg-white/10 rounded-xl p-4",
                              children: [
                                a.jsx("div", {
                                  className: "text-3xl font-bold",
                                  children: t.completedLessons,
                                }),
                                a.jsx("div", {
                                  className: "text-sm text-white/70",
                                  children: "Lessons Done",
                                }),
                              ],
                            }),
                          ],
                        }),
                        a.jsxs("div", {
                          children: [
                            a.jsxs("div", {
                              className: "flex justify-between text-sm mb-1",
                              children: [
                                a.jsxs("span", {
                                  children: ["Level ", t.level],
                                }),
                                u &&
                                  a.jsxs("span", {
                                    children: [p, " XP to Level ", u.level],
                                  }),
                              ],
                            }),
                            a.jsx("div", {
                              className:
                                "h-4 bg-white/20 rounded-full overflow-hidden",
                              children: a.jsx("div", {
                                className:
                                  "h-full bg-white/90 rounded-full transition-all duration-1000 ease-out",
                                style: { width: `${Math.min(f, 100)}%` },
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
          a.jsx("div", {
            className: "flex gap-2 mb-8",
            children: [
              { id: "overview", label: "🏠 Overview", icon: y0 },
              { id: "games", label: "🎮 Games", icon: u0 },
              { id: "history", label: "📜 History", icon: d0 },
            ].map((g) =>
              a.jsx(
                W,
                {
                  variant: o === g.id ? "default" : "outline",
                  onClick: () => s(g.id),
                  className: "flex-1 h-12 text-base",
                  children: g.label,
                },
                g.id,
              ),
            ),
          }),
          o === "overview" &&
            a.jsxs("div", {
              className: "space-y-8",
              children: [
                a.jsxs("div", {
                  className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                  children: [
                    a.jsxs(Z, {
                      className:
                        "p-5 text-center hover:scale-105 transition-transform cursor-default",
                      children: [
                        a.jsx("div", {
                          className: "text-3xl mb-1",
                          children: "🎮",
                        }),
                        a.jsx("div", {
                          className: "text-2xl font-bold",
                          children: d,
                        }),
                        a.jsx("div", {
                          className: "text-sm text-muted-foreground",
                          children: "Games Played",
                        }),
                      ],
                    }),
                    a.jsxs(Z, {
                      className:
                        "p-5 text-center hover:scale-105 transition-transform cursor-default",
                      children: [
                        a.jsx("div", {
                          className: "text-3xl mb-1",
                          children: "📈",
                        }),
                        a.jsxs("div", {
                          className: "text-2xl font-bold",
                          children: [w, "%"],
                        }),
                        a.jsx("div", {
                          className: "text-sm text-muted-foreground",
                          children: "Avg Score",
                        }),
                      ],
                    }),
                    a.jsxs(Z, {
                      className:
                        "p-5 text-center hover:scale-105 transition-transform cursor-default",
                      children: [
                        a.jsx("div", {
                          className: "text-3xl mb-1",
                          children: "🎯",
                        }),
                        a.jsx("div", {
                          className: "text-2xl font-bold",
                          children: t.dailyChallenges.length,
                        }),
                        a.jsx("div", {
                          className: "text-sm text-muted-foreground",
                          children: "Daily Challenges",
                        }),
                      ],
                    }),
                    a.jsxs(Z, {
                      className:
                        "p-5 text-center hover:scale-105 transition-transform cursor-default",
                      children: [
                        a.jsx("div", {
                          className: "text-3xl mb-1",
                          children: "🏅",
                        }),
                        a.jsxs("div", {
                          className: "text-2xl font-bold",
                          children: [x, "/", b.length],
                        }),
                        a.jsx("div", {
                          className: "text-sm text-muted-foreground",
                          children: "Achievements",
                        }),
                      ],
                    }),
                  ],
                }),
                a.jsxs(Z, {
                  className: "p-6",
                  children: [
                    a.jsxs("h2", {
                      className:
                        "text-2xl font-bold mb-4 flex items-center gap-2",
                      children: [
                        a.jsx(x0, { className: "w-6 h-6 text-primary" }),
                        " Achievements",
                      ],
                    }),
                    a.jsx("div", {
                      className:
                        "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3",
                      children: b.map((g) =>
                        a.jsxs(
                          "div",
                          {
                            className: `p-4 rounded-xl border-2 text-center transition-all ${g.unlocked ? "border-primary/30 bg-primary/5 hover:scale-105 cursor-default" : "border-border bg-muted/30 opacity-50 grayscale"}`,
                            children: [
                              a.jsx("div", {
                                className: "text-3xl mb-1",
                                children: g.emoji,
                              }),
                              a.jsx("div", {
                                className: "font-semibold text-sm",
                                children: g.name,
                              }),
                              a.jsx("div", {
                                className: "text-xs text-muted-foreground mt-1",
                                children: g.desc,
                              }),
                              g.unlocked &&
                                a.jsx(Y, {
                                  className:
                                    "mt-2 bg-success text-success-foreground text-xs",
                                  children: "Unlocked!",
                                }),
                            ],
                          },
                          g.name,
                        ),
                      ),
                    }),
                  ],
                }),
                a.jsxs(Z, {
                  className: "p-6",
                  children: [
                    a.jsx("h2", {
                      className: "text-2xl font-bold mb-4",
                      children: "🗺️ Level Journey",
                    }),
                    a.jsx("div", {
                      className: "flex flex-wrap gap-3",
                      children: l.map((g) =>
                        a.jsxs(
                          "div",
                          {
                            className: `flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all ${t.level >= g.level ? "border-primary bg-primary/10 text-primary font-bold" : t.level === g.level - 1 ? "border-accent bg-accent/10 text-accent-foreground animate-pulse" : "border-border text-muted-foreground"}`,
                            children: [
                              a.jsx("span", {
                                children:
                                  t.level >= g.level
                                    ? "✅"
                                    : t.level === g.level - 1
                                      ? "🔜"
                                      : "🔒",
                              }),
                              a.jsxs("span", {
                                children: ["Lvl ", g.level, ": ", g.title],
                              }),
                              a.jsxs("span", {
                                className: "text-xs opacity-60",
                                children: ["(", g.xp, " XP)"],
                              }),
                            ],
                          },
                          g.level,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
          o === "games" &&
            a.jsx("div", {
              className: "space-y-4",
              children: i.map((g) => {
                const h = t[`${g.key}Progress`],
                  m = n(g.key),
                  v = t.gameResults.filter((C) => C.game === g.key),
                  S =
                    v.length > 0
                      ? Math.max(
                          ...v.map((C) =>
                            Math.round((C.score / C.maxScore) * 100),
                          ),
                        )
                      : 0;
                return a.jsxs(
                  Z,
                  {
                    className: "p-6 hover:shadow-lg transition-shadow",
                    children: [
                      a.jsxs("div", {
                        className: "flex items-center justify-between mb-4",
                        children: [
                          a.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              a.jsx("span", {
                                className: "text-4xl",
                                children: g.emoji,
                              }),
                              a.jsxs("div", {
                                children: [
                                  a.jsx("h3", {
                                    className: "text-xl font-bold",
                                    children: g.name,
                                  }),
                                  a.jsxs("div", {
                                    className:
                                      "flex gap-2 text-sm text-muted-foreground",
                                    children: [
                                      a.jsxs("span", {
                                        children: [m, "% complete"],
                                      }),
                                      a.jsx("span", { children: "•" }),
                                      a.jsxs("span", {
                                        children: [v.length, " attempts"],
                                      }),
                                      S > 0 &&
                                        a.jsxs(a.Fragment, {
                                          children: [
                                            a.jsx("span", { children: "•" }),
                                            a.jsxs("span", {
                                              children: ["Best: ", S, "%"],
                                            }),
                                          ],
                                        }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          a.jsx(W, {
                            onClick: () => e(g.route),
                            className: `${g.bgColor} text-white hover:opacity-90`,
                            children: m === 0 ? "Start 🚀" : "Continue ▶️",
                          }),
                        ],
                      }),
                      a.jsx(jt, { value: m, className: "h-3 mb-3" }),
                      a.jsx("div", {
                        className: "flex gap-2",
                        children: ["easy", "medium", "hard"].map((C) =>
                          a.jsxs(
                            Y,
                            {
                              variant: h[C] ? "default" : "outline",
                              className: `${h[C] ? (C === "easy" ? "bg-success" : C === "medium" ? "bg-accent" : "bg-destructive") : ""} transition-all ${h[C] ? "scale-105" : ""}`,
                              children: [
                                C === "easy"
                                  ? "🟢"
                                  : C === "medium"
                                    ? "🟡"
                                    : "🔴",
                                " ",
                                C.charAt(0).toUpperCase() + C.slice(1),
                                " ",
                                h[C] ? "✓" : "",
                              ],
                            },
                            C,
                          ),
                        ),
                      }),
                    ],
                  },
                  g.key,
                );
              }),
            }),
          o === "history" &&
            a.jsxs("div", {
              className: "space-y-6",
              children: [
                t.gameResults.length > 0
                  ? a.jsxs(Z, {
                      className: "p-6",
                      children: [
                        a.jsx("h2", {
                          className: "text-2xl font-bold mb-4",
                          children: "🎮 Recent Results",
                        }),
                        a.jsx("div", {
                          className: "space-y-3",
                          children: t.gameResults
                            .slice(-10)
                            .reverse()
                            .map((g, h) => {
                              const m = Math.round(
                                (g.score / g.maxScore) * 100,
                              );
                              return a.jsxs(
                                "div",
                                {
                                  className:
                                    "flex items-center justify-between p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors",
                                  children: [
                                    a.jsxs("div", {
                                      className: "flex items-center gap-3",
                                      children: [
                                        a.jsx("span", {
                                          className: "text-2xl",
                                          children:
                                            g.game === "word"
                                              ? "📝"
                                              : g.game === "excel"
                                                ? "📊"
                                                : g.game === "access"
                                                  ? "🗄️"
                                                  : "🎨",
                                        }),
                                        a.jsxs("div", {
                                          children: [
                                            a.jsx("span", {
                                              className:
                                                "font-semibold capitalize",
                                              children: g.game,
                                            }),
                                            a.jsx(Y, {
                                              variant: "outline",
                                              className:
                                                "ml-2 text-xs capitalize",
                                              children: g.difficulty,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    a.jsxs("div", {
                                      className: "flex items-center gap-4",
                                      children: [
                                        a.jsx("div", {
                                          className:
                                            "w-20 h-2 bg-muted rounded-full overflow-hidden",
                                          children: a.jsx("div", {
                                            className: `h-full rounded-full ${m >= 80 ? "bg-success" : m >= 50 ? "bg-accent" : "bg-destructive"}`,
                                            style: { width: `${m}%` },
                                          }),
                                        }),
                                        a.jsxs("div", {
                                          className: "text-right min-w-[80px]",
                                          children: [
                                            a.jsxs("div", {
                                              className: "font-bold",
                                              children: [
                                                g.score,
                                                "/",
                                                g.maxScore,
                                              ],
                                            }),
                                            a.jsx("div", {
                                              className:
                                                "text-xs text-muted-foreground",
                                              children: new Date(
                                                g.completedAt,
                                              ).toLocaleDateString(),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                h,
                              );
                            }),
                        }),
                      ],
                    })
                  : a.jsxs(Z, {
                      className: "p-12 text-center",
                      children: [
                        a.jsx("div", {
                          className: "text-6xl mb-4",
                          children: "🎮",
                        }),
                        a.jsx("h3", {
                          className: "text-xl font-bold mb-2",
                          children: "No Games Played Yet",
                        }),
                        a.jsx("p", {
                          className: "text-muted-foreground mb-4",
                          children:
                            "Start an adventure to see your results here!",
                        }),
                        a.jsx(W, {
                          onClick: () => e("/"),
                          children: "Start Playing",
                        }),
                      ],
                    }),
                t.dailyChallenges.length > 0 &&
                  a.jsxs(Z, {
                    className: "p-6",
                    children: [
                      a.jsx("h2", {
                        className: "text-2xl font-bold mb-4",
                        children: "🎯 Daily Challenge History",
                      }),
                      a.jsx("div", {
                        className: "space-y-3",
                        children: t.dailyChallenges
                          .slice(-7)
                          .reverse()
                          .map((g, h) =>
                            a.jsxs(
                              "div",
                              {
                                className:
                                  "flex items-center justify-between p-4 rounded-xl bg-muted/30",
                                children: [
                                  a.jsxs("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                      a.jsx("span", { children: "🎯" }),
                                      a.jsx("span", {
                                        className: "font-medium",
                                        children: g.date,
                                      }),
                                    ],
                                  }),
                                  a.jsxs("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                      a.jsxs("div", {
                                        className: "font-bold",
                                        children: [g.score, "/", g.maxScore],
                                      }),
                                      a.jsx(Y, {
                                        className:
                                          g.score === g.maxScore
                                            ? "bg-success"
                                            : "bg-accent",
                                        children:
                                          g.score === g.maxScore
                                            ? "Perfect! 🌟"
                                            : "Done ✓",
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              h,
                            ),
                          ),
                      }),
                    ],
                  }),
              ],
            }),
          a.jsx("div", {
            className: "text-center mt-12 mb-16",
            children: a.jsxs(W, {
              variant: "ghost",
              className: "text-muted-foreground",
              onClick: () => {
                confirm("Reset all progress? This cannot be undone.") && r();
              },
              children: [
                a.jsx(v0, { className: "w-4 h-4 mr-2" }),
                " Reset Progress",
              ],
            }),
          }),
        ],
      }),
    });
  },
  nC = {
    "Microsoft Word": {
      emoji: "📝",
      color: "bg-word-blue",
      videos: [
        {
          title: "Word Tutorial for Beginners",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=S-nHYzK-BVg",
          description:
            "Complete beginner guide covering all essential Word features.",
          type: "video",
        },
        {
          title: "Word Full Course Tutorial",
          channel: "Learn Skills Daily",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=oTX-rINkrJc&t=5s",
          description: "Comprehensive 6-hour course from basic to advanced.",
          type: "video",
        },
        {
          title: "Top 15 Microsoft Word Tips & Tricks",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=LxgheItBIzQ",
          description: "Master Microsoft Word with these 15 essential tips and tricks!",
          type: "video",
        },
        {
          title: "How to use Microsoft Word",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/playlist?list=PLlKpQrBME6xJi-alBn-OFEAX79E3bZ_H4",
          description:
            "In these step-by-step tutorials, learn how to use Microsoft Word. Find out how to get started with MS Word in under 10 minutes. ",
          type: "playlist",
        },
      ],
    },
    "Microsoft Excel": {
      emoji: "📊",
      color: "bg-excel-green",
      videos: [
        {
          title: "Excel Tutorial for Beginners",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=Vl0H-qTclOg",
          description: "Complete Excel beginner guide with hands-on examples.",
          type: "video",
        },
        {
          title: "Excel Full Course (2.5 Hours)",
          channel: "Analytics Vidhya",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=MMQJ-ySgGn0",
          description: "Excel Full Course offers a beginner level guide to Mastering Microsoft Excel",
          type: "video",
        },
        {
          title: "Excel Formulas and Functions - Tutorial for Beginners ",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=ZwiQ0W5lTEg",
          description: "Master essential Excel formulas and functions in this beginner-friendly tutorial",
          type: "video",
        },
        {
          title: "Excel Tutorial Playlist",
          channel: "GCFGlobal",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/playlist?list=PL0o_zxa4K1BWYhjLZRtBWRTghtPGQwEfe",
          description:
            "Learn the essentials of Excel in only 2 hours.",
          type: "playlist",
        },
      ],
    },
    "Microsoft PowerPoint": {
      emoji: "🎨",
      color: "bg-powerpoint-orange",
      videos: [
        {
          title: "PowerPoint Tutorial for Beginners",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=l5Ij7nUy9UQ",
          description: "Learn PowerPoint from scratch with practical examples.",
          type: "video",
        },
        {
          title: "PowerPoint Full Course Tutorial (6+ Hours)",
          channel: "Learn Skills Daily",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=QxkXikn-cr0",
          description:
            "Complete PowerPoint course covering design and presenting.",
          type: "video",
        },
        {
          title: "PowerPoint Tips & Tricks",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=zcITARGg3CQ",
          description:
            "Master 15 essential Microsoft PowerPoint tips and tricks in this comprehensive tutorial.",
          type: "video",
        },
        {
          title: "PowerPoint Tutorial Playlist",
          channel: "Luis Urrutia",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/playlist?list=PLWHTlB4WmWgvJHIRgmqricmeo_QJJDsAU",
          description:
            "Step-by-step PowerPoint tutorials for all skill levels.",
          type: "playlist",
        },
      ],
    },
    "Microsoft Access": {
      emoji: "🗄️",
      color: "bg-access-red",
      videos: [
        {
          title: "How to use Microsoft Access - Beginners Tutorial ",
          channel: "Kevin Stratvert",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=ubmwp8kbfPc",
          description: "step-by-step tutorial, learn how to use Microsoft Access.",
          type: "video",
        },
        {
          title: "Microsoft Access Full Course",
          channel: "Learn Skills Daily",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=pIZdMPDQ79U",
          description: "Learn tables, queries, forms, and reports in Access.",
          type: "video",
        },
        {
          title: "How to Create a Database in Mircosoft Access",
          channel: "Computer Learning Zone",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=FP31SN07dzw",
          description: "Master database design principles and normalization.",
          type: "video",
        },
        {
          title: " Microsoft Access Playlist",
          channel: "GCFGlobal",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/playlist?list=PLpQQipWcxwt-EHfE5zXtUrLtFYnOPBRE_",
          description:
            "Comprehensive Access tutorials from basics to advanced.",
          type: "playlist",
        },
      ],
    },
    "Microsoft Office (General)": {
      emoji: "💼",
      color: "bg-primary",
      videos: [
        {
          title: "Microsoft 365 Complete Beginner Guide",
          channel: "Simon Sez IT",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=zYn-qyN5A3E",
          description: "Overview of all Microsoft 365 apps and features.",
          type: "video",
        },
        {
          title: "Best Microsoft Office Tips and Tricks",
          channel: "Simon Sez IT",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/watch?v=xIvCLKVh_Mw",
          description: "Essential tips across all Office applications.",
          type: "video",
        },
        {
          title: "Office 365 Productivity Hacks and Tips",
          channel: "Simon Sez IT",
          // NOTE: YouTube video link for learning resources
          url: "https://www.youtube.com/playlist?list=PLzj7TwUeMQ3iYkOPsV0q-xU1hmUMN8Jfe",
          description:
            "Boost your productivity across the entire MS Office 365 suite.",
          type: "playlist",
        },
      ],
    },
  },
  rC = () => {
    const e = tn();
    return a.jsx("div", {
      className: "min-h-screen bg-background p-4",
      children: a.jsxs("div", {
        className: "max-w-5xl mx-auto",
        children: [
          a.jsxs(W, {
            variant: "ghost",
            onClick: () => e("/"),
            className: "mb-6",
            children: [
              a.jsx(Ct, { className: "w-4 h-4 mr-2" }),
              " Back to Home",
            ],
          }),
          a.jsxs("div", {
            className: "text-center mb-12",
            children: [
              a.jsx("h1", {
                className: "text-4xl font-bold text-foreground mb-4",
                children: "📺 Learning Resources",
              }),
              a.jsx("p", {
                className: "text-xl text-muted-foreground max-w-2xl mx-auto",
                children:
                  "Curated YouTube tutorials and playlists to help you master Microsoft Office. Watch, learn, then come back to test your skills!",
              }),
            ],
          }),
          a.jsx("div", {
            className: "space-y-10",
            children: Object.entries(nC).map(
              ([t, { emoji: n, color: r, videos: o }]) =>
                a.jsxs(
                  "div",
                  {
                    children: [
                      a.jsxs("div", {
                        className: "flex items-center gap-3 mb-4",
                        children: [
                          a.jsx("span", { className: "text-3xl", children: n }),
                          a.jsx("h2", {
                            className: "text-2xl font-bold text-foreground",
                            children: t,
                          }),
                        ],
                      }),
                      a.jsx("div", {
                        className: "grid md:grid-cols-2 gap-4",
                        children: o.map((s, i) =>
                          a.jsx(
                            Z,
                            {
                              className:
                                "p-5 hover:shadow-lg transition-all hover:scale-[1.02] group",
                              children: a.jsxs("div", {
                                className: "flex items-start gap-4",
                                children: [
                                  a.jsx("div", {
                                    className: `${r} text-white p-3 rounded-xl shrink-0`,
                                    children: a.jsx(g0, {
                                      className: "w-5 h-5",
                                    }),
                                  }),
                                  a.jsxs("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                      a.jsx("div", {
                                        className:
                                          "flex items-center gap-2 mb-1",
                                        children: a.jsx(Y, {
                                          variant: "outline",
                                          className: "text-xs",
                                          children:
                                            s.type === "playlist"
                                              ? "📋 Playlist"
                                              : "▶️ Video",
                                        }),
                                      }),
                                      a.jsx("h3", {
                                        className:
                                          "font-bold text-foreground leading-tight mb-1",
                                        children: s.title,
                                      }),
                                      a.jsxs("p", {
                                        className:
                                          "text-sm text-muted-foreground mb-1",
                                        children: ["by ", s.channel],
                                      }),
                                      a.jsx("p", {
                                        className:
                                          "text-sm text-muted-foreground mb-3",
                                        children: s.description,
                                      }),
                                      a.jsxs("a", {
                                        href: s.url,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        className:
                                          "inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline",
                                        children: [
                                          "Watch on YouTube ",
                                          a.jsx(m0, { className: "w-3 h-3" }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            },
                            i,
                          ),
                        ),
                      }),
                    ],
                  },
                  t,
                ),
            ),
          }),
          a.jsx("div", {
            className: "text-center mt-16 mb-8",
            children: a.jsxs(Z, {
              className:
                "p-8 bg-gradient-primary text-white border-0 inline-block",
              children: [
                a.jsx("h3", {
                  className: "text-2xl font-bold mb-3",
                  children: "Ready to Test Your Knowledge? 💪",
                }),
                a.jsx("p", {
                  className: "text-white/80 mb-4",
                  children: "Head back and put your new skills to the test!",
                }),
                a.jsx(W, {
                  className: "bg-white text-primary hover:bg-white/90",
                  onClick: () => e("/"),
                  children: "Back to Adventures 🚀",
                }),
              ],
            }),
          }),
        ],
      }),
    });
  },
  oC = new Eb(),
  sC = () =>
    a.jsx(Ab, {
      client: oC,
      children: a.jsxs(ob, {
        children: [
          a.jsx(nw, {}),
          a.jsx(Rw, {}),
          a.jsx(SS, {
            children: a.jsxs(yS, {
              children: [
                a.jsx(Tt, { path: "/", element: a.jsx(LS, {}) }),
                a.jsx(Tt, { path: "/word-game", element: a.jsx(QS, {}) }),
                a.jsx(Tt, { path: "/excel-game", element: a.jsx(GS, {}) }),
                a.jsx(Tt, { path: "/powerpoint-game", element: a.jsx(KS, {}) }),
                a.jsx(Tt, { path: "/access-game", element: a.jsx(XS, {}) }),
                a.jsx(Tt, { path: "/daily-challenge", element: a.jsx(JS, {}) }),
                a.jsx(Tt, { path: "/progress", element: a.jsx(tC, {}) }),
                a.jsx(Tt, { path: "/learn", element: a.jsx(rC, {}) }),
                a.jsx(Tt, { path: "*", element: a.jsx(_S, {}) }),
              ],
            }),
          }),
        ],
      }),
    });
Yh(document.getElementById("root")).render(a.jsx(sC, {}));
