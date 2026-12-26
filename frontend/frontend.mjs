// \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), s = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, "default") ? t(o, "default", {
	value: n,
	enumerable: !0
}) : o, n));
// ../sdk-frontend/plugin.ts
function l(e) {
	return {
		manifest: e.manifest,
		tabs: e.tabs,
		routes: e.routes,
		components: e.components,
		onMount: e.onMount,
		onUnmount: e.onUnmount
	};
}
// ../sdk-frontend/api.ts
var u = "";
async function d(e, t, n) {
	let { method: r = "GET", body: i, headers: a } = n ?? {}, o = `${u}/api/plugins/${e}/${t.replace(/^\//, "")}`;
	try {
		let e = await fetch(o, {
			method: r,
			credentials: "include",
			headers: {
				...i !== void 0 && !(i instanceof FormData) ? { "Content-Type": "application/json" } : {},
				...a
			},
			body: i === void 0 ? void 0 : i instanceof FormData ? i : JSON.stringify(i)
		});
		if (!e.ok) {
			let t = `HTTP ${e.status}`;
			try {
				let n = await e.json();
				t = n.error || n.message || t;
			} catch {}
			return {
				success: !1,
				error: t
			};
		}
		let t = await e.json();
		return t && typeof t == "object" && "success" in t ? t : {
			success: !0,
			data: t
		};
	} catch (e) {
		return {
			success: !1,
			error: e instanceof Error ? e.message : "Network error"
		};
	}
}
function f(e) {
	return {
		get(t) {
			return d(e, t);
		},
		post(t, n) {
			return d(e, t, {
				method: "POST",
				body: n
			});
		},
		put(t, n) {
			return d(e, t, {
				method: "PUT",
				body: n
			});
		},
		del(t) {
			return d(e, t, { method: "DELETE" });
		},
		delete(t) {
			return d(e, t, { method: "DELETE" });
		},
		patch(t, n) {
			return d(e, t, {
				method: "PATCH",
				body: n
			});
		}
	};
}
// ../node_modules/react/cjs/react.production.js
var p = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e, t) {
		return E(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function ee(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var te = /\/+/g;
	function k(e, t) {
		return typeof e == "object" && e && e.key != null ? ee("" + e.key) : t.toString(36);
	}
	function ne(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function A(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, A(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + k(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(te, "$&/") + "/"), A(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(te, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + k(a, u), c += A(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + k(a, u++), c += A(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return A(ne(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function re(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return A(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ie(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var j = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, M = {
		map: re,
		forEach: function(e, t, n) {
			re(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return re(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return re(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = M, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ie
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, j);
		} catch (e) {
			j(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.9";
})), m = /* @__PURE__ */ o(((e, t) => {
	t.exports = p();
})), h = /* @__PURE__ */ c(m(), 1);
h.Component;
// ../node_modules/scheduler/cjs/scheduler.production.js
var g = /* @__PURE__ */ o(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) {
			if (n(c) !== null) m = !0, S || (S = !0, O());
			else {
				var t = n(l);
				t !== null && k(x, t.startTime - e);
			}
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && k(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var ee = new MessageChannel(), te = ee.port2;
		ee.port1.onmessage = D, O = function() {
			te.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function k(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, k(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), _ = /* @__PURE__ */ o(((e, t) => {
	t.exports = g();
})), v = /* @__PURE__ */ o(((e) => {
	var t = m();
	function n(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function r() {}
	var i = {
		d: {
			f: r,
			r: function() {
				throw Error(n(522));
			},
			D: r,
			C: r,
			L: r,
			m: r,
			X: r,
			S: r,
			M: r
		},
		p: 0,
		findDOMNode: null
	}, a = Symbol.for("react.portal");
	function o(e, t, n) {
		var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
		return {
			$$typeof: a,
			key: r == null ? null : "" + r,
			children: e,
			containerInfo: t,
			implementation: n
		};
	}
	var s = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	function c(e, t) {
		if (e === "font") return "";
		if (typeof t == "string") return t === "use-credentials" ? t : "";
	}
	e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, e.createPortal = function(e, t) {
		var r = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
		if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(n(299));
		return o(e, t, null, r);
	}, e.flushSync = function(e) {
		var t = s.T, n = i.p;
		try {
			if (s.T = null, i.p = 2, e) return e();
		} finally {
			s.T = t, i.p = n, i.d.f();
		}
	}, e.preconnect = function(e, t) {
		typeof e == "string" && (t ? (t = t.crossOrigin, t = typeof t == "string" ? t === "use-credentials" ? t : "" : void 0) : t = null, i.d.C(e, t));
	}, e.prefetchDNS = function(e) {
		typeof e == "string" && i.d.D(e);
	}, e.preinit = function(e, t) {
		if (typeof e == "string" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin), a = typeof t.integrity == "string" ? t.integrity : void 0, o = typeof t.fetchPriority == "string" ? t.fetchPriority : void 0;
			n === "style" ? i.d.S(e, typeof t.precedence == "string" ? t.precedence : void 0, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o
			}) : n === "script" && i.d.X(e, {
				crossOrigin: r,
				integrity: a,
				fetchPriority: o,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0
			});
		}
	}, e.preinitModule = function(e, t) {
		if (typeof e == "string") {
			if (typeof t == "object" && t) {
				if (t.as == null || t.as === "script") {
					var n = c(t.as, t.crossOrigin);
					i.d.M(e, {
						crossOrigin: n,
						integrity: typeof t.integrity == "string" ? t.integrity : void 0,
						nonce: typeof t.nonce == "string" ? t.nonce : void 0
					});
				}
			} else t ?? i.d.M(e);
		}
	}, e.preload = function(e, t) {
		if (typeof e == "string" && typeof t == "object" && t && typeof t.as == "string") {
			var n = t.as, r = c(n, t.crossOrigin);
			i.d.L(e, n, {
				crossOrigin: r,
				integrity: typeof t.integrity == "string" ? t.integrity : void 0,
				nonce: typeof t.nonce == "string" ? t.nonce : void 0,
				type: typeof t.type == "string" ? t.type : void 0,
				fetchPriority: typeof t.fetchPriority == "string" ? t.fetchPriority : void 0,
				referrerPolicy: typeof t.referrerPolicy == "string" ? t.referrerPolicy : void 0,
				imageSrcSet: typeof t.imageSrcSet == "string" ? t.imageSrcSet : void 0,
				imageSizes: typeof t.imageSizes == "string" ? t.imageSizes : void 0,
				media: typeof t.media == "string" ? t.media : void 0
			});
		}
	}, e.preloadModule = function(e, t) {
		if (typeof e == "string") {
			if (t) {
				var n = c(t.as, t.crossOrigin);
				i.d.m(e, {
					as: typeof t.as == "string" && t.as !== "script" ? t.as : void 0,
					crossOrigin: n,
					integrity: typeof t.integrity == "string" ? t.integrity : void 0
				});
			} else i.d.m(e);
		}
	}, e.requestFormReset = function(e) {
		i.d.r(e);
	}, e.unstable_batchedUpdates = function(e, t) {
		return e(t);
	}, e.useFormState = function(e, t, n) {
		return s.H.useFormState(e, t, n);
	}, e.useFormStatus = function() {
		return s.H.useHostTransitionStatus();
	}, e.version = "19.2.9";
})), y = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = v();
})), b = /* @__PURE__ */ o(((e) => {
	var t = _(), n = m(), r = y();
	function i(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function a(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function o(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function s(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function c(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (o(e) !== e) throw Error(i(188));
	}
	function u(e) {
		var t = e.alternate;
		if (!t) {
			if (t = o(e), t === null) throw Error(i(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var a = n.return;
			if (a === null) break;
			var s = a.alternate;
			if (s === null) {
				if (r = a.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (a.child === s.child) {
				for (s = a.child; s;) {
					if (s === n) return l(a), e;
					if (s === r) return l(a), t;
					s = s.sibling;
				}
				throw Error(i(188));
			}
			if (n.return !== r.return) n = a, r = s;
			else {
				for (var c = !1, u = a.child; u;) {
					if (u === n) {
						c = !0, n = a, r = s;
						break;
					}
					if (u === r) {
						c = !0, r = a, n = s;
						break;
					}
					u = u.sibling;
				}
				if (!c) {
					for (u = s.child; u;) {
						if (u === n) {
							c = !0, n = s, r = a;
							break;
						}
						if (u === r) {
							c = !0, r = s, n = a;
							break;
						}
						u = u.sibling;
					}
					if (!c) throw Error(i(189));
				}
			}
			if (n.alternate !== r) throw Error(i(190));
		}
		if (n.tag !== 3) throw Error(i(188));
		return n.stateNode.current === n ? e : t;
	}
	function d(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = d(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var f = Object.assign, p = Symbol.for("react.element"), h = Symbol.for("react.transitional.element"), g = Symbol.for("react.portal"), v = Symbol.for("react.fragment"), b = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), C = Symbol.for("react.context"), w = Symbol.for("react.forward_ref"), T = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), D = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), ee = Symbol.for("react.activity"), te = Symbol.for("react.memo_cache_sentinel"), k = Symbol.iterator;
	function ne(e) {
		return typeof e != "object" || !e ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var A = Symbol.for("react.client.reference");
	function re(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === A ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case v: return "Fragment";
			case x: return "Profiler";
			case b: return "StrictMode";
			case T: return "Suspense";
			case E: return "SuspenseList";
			case ee: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case g: return "Portal";
			case C: return e.displayName || "Context";
			case S: return (e._context.displayName || "Context") + ".Consumer";
			case w:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case D: return t = e.displayName || null, t === null ? re(e.type) || "Memo" : t;
			case O:
				t = e._payload, e = e._init;
				try {
					return re(e(t));
				} catch {}
		}
		return null;
	}
	var ie = Array.isArray, j = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, M = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, oe = [], se = -1;
	function ce(e) {
		return { current: e };
	}
	function le(e) {
		0 > se || (e.current = oe[se], oe[se] = null, se--);
	}
	function N(e, t) {
		se++, oe[se] = e.current, e.current = t;
	}
	var ue = ce(null), de = ce(null), fe = ce(null), pe = ce(null);
	function me(e, t) {
		switch (N(fe, t), N(de, e), N(ue, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		le(ue), N(ue, e);
	}
	function he() {
		le(ue), le(de), le(fe);
	}
	function ge(e) {
		e.memoizedState !== null && N(pe, e);
		var t = ue.current, n = Hd(t, e.type);
		t !== n && (N(de, e), N(ue, n));
	}
	function _e(e) {
		de.current === e && (le(ue), le(de)), pe.current === e && (le(pe), Qf._currentValue = ae);
	}
	var ve, ye;
	function be(e) {
		if (ve === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ve = t && t[1] || "", ye = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ve + e + ye;
	}
	var xe = !1;
	function Se(e, t) {
		if (!e || xe) return "";
		xe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			xe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? be(n) : "";
	}
	function Ce(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return be(e.type);
			case 16: return be("Lazy");
			case 13: return e.child !== t && t !== null ? be("Suspense Fallback") : be("Suspense");
			case 19: return be("SuspenseList");
			case 0:
			case 15: return Se(e.type, !1);
			case 11: return Se(e.type.render, !1);
			case 1: return Se(e.type, !0);
			case 31: return be("Activity");
			default: return "";
		}
	}
	function we(e) {
		try {
			var t = "", n = null;
			do
				t += Ce(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var Te = Object.prototype.hasOwnProperty, Ee = t.unstable_scheduleCallback, De = t.unstable_cancelCallback, Oe = t.unstable_shouldYield, ke = t.unstable_requestPaint, P = t.unstable_now, Ae = t.unstable_getCurrentPriorityLevel, F = t.unstable_ImmediatePriority, je = t.unstable_UserBlockingPriority, I = t.unstable_NormalPriority, Me = t.unstable_LowPriority, Ne = t.unstable_IdlePriority, Pe = t.log, Fe = t.unstable_setDisableYieldValue, Ie = null, Le = null;
	function Re(e) {
		if (typeof Pe == "function" && Fe(e), Le && typeof Le.setStrictMode == "function") try {
			Le.setStrictMode(Ie, e);
		} catch {}
	}
	var ze = Math.clz32 ? Math.clz32 : He, Be = Math.log, Ve = Math.LN2;
	function He(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Be(e) / Ve | 0) | 0;
	}
	var Ue = 256, We = 262144, Ge = 4194304;
	function Ke(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function qe(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = Ke(n))) : i = Ke(o) : i = Ke(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = Ke(n))) : i = Ke(o)) : i = Ke(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Je(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function Ye(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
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
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function Xe() {
		var e = Ge;
		return Ge <<= 1, !(Ge & 62914560) && (Ge = 4194304), e;
	}
	function Ze(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Qe(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function $e(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - ze(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && et(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function et(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - ze(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function tt(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - ze(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function nt(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : rt(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function rt(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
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
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function it(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function at() {
		var e = M.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function ot(e, t) {
		var n = M.p;
		try {
			return M.p = e, t();
		} finally {
			M.p = n;
		}
	}
	var st = Math.random().toString(36).slice(2), ct = "__reactFiber$" + st, lt = "__reactProps$" + st, ut = "__reactContainer$" + st, dt = "__reactEvents$" + st, ft = "__reactListeners$" + st, pt = "__reactHandles$" + st, mt = "__reactResources$" + st, ht = "__reactMarker$" + st;
	function gt(e) {
		delete e[ct], delete e[lt], delete e[dt], delete e[ft], delete e[pt];
	}
	function _t(e) {
		var t = e[ct];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[ut] || n[ct]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = df(e); e !== null;) {
					if (n = e[ct]) return n;
					e = df(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function vt(e) {
		if (e = e[ct] || e[ut]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function yt(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(i(33));
	}
	function bt(e) {
		var t = e[mt];
		return t ||= e[mt] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function xt(e) {
		e[ht] = !0;
	}
	var St = /* @__PURE__ */ new Set(), Ct = {};
	function wt(e, t) {
		L(e, t), L(e + "Capture", t);
	}
	function L(e, t) {
		for (Ct[e] = t, e = 0; e < t.length; e++) St.add(t[e]);
	}
	var Tt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), Et = {}, R = {};
	function Dt(e) {
		return Te.call(R, e) ? !0 : Te.call(Et, e) ? !1 : Tt.test(e) ? R[e] = !0 : (Et[e] = !0, !1);
	}
	function Ot(e, t, n) {
		if (Dt(t)) {
			if (n === null) e.removeAttribute(t);
			else {
				switch (typeof n) {
					case "undefined":
					case "function":
					case "symbol":
						e.removeAttribute(t);
						return;
					case "boolean":
						var r = t.toLowerCase().slice(0, 5);
						if (r !== "data-" && r !== "aria-") {
							e.removeAttribute(t);
							return;
						}
				}
				e.setAttribute(t, "" + n);
			}
		}
	}
	function z(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function B(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function kt(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function At(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function jt(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function Mt(e) {
		if (!e._valueTracker) {
			var t = At(e) ? "checked" : "value";
			e._valueTracker = jt(e, t, "" + e[t]);
		}
	}
	function V(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = At(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n && (t.setValue(e), !0);
	}
	function H(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Nt = /[\n"\\]/g;
	function Pt(e) {
		return e.replace(Nt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Ft(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + kt(t)) : e.value !== "" + kt(t) && (e.value = "" + kt(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : Lt(e, o, kt(n)) : Lt(e, o, kt(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + kt(s) : e.removeAttribute("name");
	}
	function It(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				Mt(e);
				return;
			}
			n = n == null ? "" : "" + kt(n), t = t == null ? n : "" + kt(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), Mt(e);
	}
	function Lt(e, t, n) {
		t === "number" && H(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Rt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + kt(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function zt(e, t, n) {
		t != null && (t = "" + kt(t), t !== e.value && (e.value = t), n == null) ? e.defaultValue !== t && (e.defaultValue = t) : e.defaultValue = n == null ? "" : "" + kt(n);
	}
	function Bt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(i(92));
				if (ie(r)) {
					if (1 < r.length) throw Error(i(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = kt(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), Mt(e);
	}
	function Vt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Ht = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Ut(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Ht.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function U(e, t, n) {
		if (t != null && typeof t != "object") throw Error(i(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var a in t) r = t[a], t.hasOwnProperty(a) && n[a] !== r && Ut(e, a, r);
		} else for (var o in t) t.hasOwnProperty(o) && Ut(e, o, t[o]);
	}
	function Wt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Gt = /* @__PURE__ */ new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Kt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function qt(e) {
		return Kt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Jt() {}
	var Yt = null;
	function Xt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Zt = null, Qt = null;
	function $t(e) {
		var t = vt(e);
		if (t && (e = t.stateNode)) {
			var n = e[lt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Ft(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Pt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var a = r[lt] || null;
								if (!a) throw Error(i(90));
								Ft(r, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && V(r);
					}
					break a;
				case "textarea":
					zt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Rt(e, !!n.multiple, t, !1);
			}
		}
	}
	var en = !1;
	function tn(e, t, n) {
		if (en) return e(t, n);
		en = !0;
		try {
			return e(t);
		} finally {
			if (en = !1, (Zt !== null || Qt !== null) && (bu(), Zt && (t = Zt, e = Qt, Qt = Zt = null, $t(t), e))) for (t = 0; t < e.length; t++) $t(e[t]);
		}
	}
	function nn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[lt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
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
				(r = !r.disabled) || (e = e.type, r = e !== "button" && e !== "input" && e !== "select" && e !== "textarea"), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(i(231, t, typeof n));
		return n;
	}
	var rn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, an = !1;
	if (rn) try {
		var on = {};
		Object.defineProperty(on, "passive", { get: function() {
			an = !0;
		} }), window.addEventListener("test", on, on), window.removeEventListener("test", on, on);
	} catch {
		an = !1;
	}
	var sn = null, cn = null, ln = null;
	function un() {
		if (ln) return ln;
		var e, t = cn, n = t.length, r, i = "value" in sn ? sn.value : sn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ln = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function dn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function fn() {
		return !0;
	}
	function pn() {
		return !1;
	}
	function mn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? fn : pn, this.isPropagationStopped = pn, this;
		}
		return f(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = fn);
			},
			persist: function() {},
			isPersistent: fn
		}), t;
	}
	var hn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, gn = mn(hn), _n = f({}, hn, {
		view: 0,
		detail: 0
	}), vn = mn(_n), yn, bn, xn, Sn = f({}, _n, {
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
		getModifierState: Nn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== xn && (xn && e.type === "mousemove" ? (yn = e.screenX - xn.screenX, bn = e.screenY - xn.screenY) : bn = yn = 0, xn = e), yn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : bn;
		}
	}), Cn = mn(Sn), wn = mn(f({}, Sn, { dataTransfer: 0 })), Tn = mn(f({}, _n, { relatedTarget: 0 })), En = mn(f({}, hn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Dn = mn(f({}, hn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), On = mn(f({}, hn, { data: 0 })), kn = {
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
	}, An = {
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
	}, jn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Mn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = jn[e]) ? !!t[e] : !1;
	}
	function Nn() {
		return Mn;
	}
	var Pn = mn(f({}, _n, {
		key: function(e) {
			if (e.key) {
				var t = kn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = dn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? An[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Nn,
		charCode: function(e) {
			return e.type === "keypress" ? dn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? dn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Fn = mn(f({}, Sn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), In = mn(f({}, _n, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Nn
	})), Ln = mn(f({}, hn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Rn = mn(f({}, Sn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), zn = mn(f({}, hn, {
		newState: 0,
		oldState: 0
	})), Bn = [
		9,
		13,
		27,
		32
	], Vn = rn && "CompositionEvent" in window, Hn = null;
	rn && "documentMode" in document && (Hn = document.documentMode);
	var Un = rn && "TextEvent" in window && !Hn, Wn = rn && (!Vn || Hn && 8 < Hn && 11 >= Hn), Gn = " ", Kn = !1;
	function qn(e, t) {
		switch (e) {
			case "keyup": return Bn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Jn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Yn = !1;
	function Xn(e, t) {
		switch (e) {
			case "compositionend": return Jn(t);
			case "keypress": return t.which === 32 ? (Kn = !0, Gn) : null;
			case "textInput": return e = t.data, e === Gn && Kn ? null : e;
			default: return null;
		}
	}
	function Zn(e, t) {
		if (Yn) return e === "compositionend" || !Vn && qn(e, t) ? (e = un(), ln = cn = sn = null, Yn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Wn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Qn = {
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
		week: !0
	};
	function $n(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Qn[e.type] : t === "textarea";
	}
	function er(e, t, n, r) {
		Zt ? Qt ? Qt.push(r) : Qt = [r] : Zt = r, t = Ed(t, "onChange"), 0 < t.length && (n = new gn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var tr = null, nr = null;
	function rr(e) {
		yd(e, 0);
	}
	function ir(e) {
		if (V(yt(e))) return e;
	}
	function ar(e, t) {
		if (e === "change") return t;
	}
	var or = !1;
	if (rn) {
		var sr;
		if (rn) {
			var cr = "oninput" in document;
			if (!cr) {
				var lr = document.createElement("div");
				lr.setAttribute("oninput", "return;"), cr = typeof lr.oninput == "function";
			}
			sr = cr;
		} else sr = !1;
		or = sr && (!document.documentMode || 9 < document.documentMode);
	}
	function ur() {
		tr && (tr.detachEvent("onpropertychange", dr), nr = tr = null);
	}
	function dr(e) {
		if (e.propertyName === "value" && ir(nr)) {
			var t = [];
			er(t, nr, e, Xt(e)), tn(rr, t);
		}
	}
	function fr(e, t, n) {
		e === "focusin" ? (ur(), tr = t, nr = n, tr.attachEvent("onpropertychange", dr)) : e === "focusout" && ur();
	}
	function pr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ir(nr);
	}
	function mr(e, t) {
		if (e === "click") return ir(t);
	}
	function hr(e, t) {
		if (e === "input" || e === "change") return ir(t);
	}
	function gr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var _r = typeof Object.is == "function" ? Object.is : gr;
	function vr(e, t) {
		if (_r(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!Te.call(t, i) || !_r(e[i], t[i])) return !1;
		}
		return !0;
	}
	function yr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function br(e, t) {
		var n = yr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = yr(n);
		}
	}
	function xr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Sr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = H(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = H(e.document);
		}
		return t;
	}
	function Cr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var wr = rn && "documentMode" in document && 11 >= document.documentMode, Tr = null, Er = null, Dr = null, Or = !1;
	function kr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Or || Tr == null || Tr !== H(r) || (r = Tr, "selectionStart" in r && Cr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Dr && vr(Dr, r) || (Dr = r, r = Ed(Er, "onSelect"), 0 < r.length && (t = new gn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Tr)));
	}
	function Ar(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var jr = {
		animationend: Ar("Animation", "AnimationEnd"),
		animationiteration: Ar("Animation", "AnimationIteration"),
		animationstart: Ar("Animation", "AnimationStart"),
		transitionrun: Ar("Transition", "TransitionRun"),
		transitionstart: Ar("Transition", "TransitionStart"),
		transitioncancel: Ar("Transition", "TransitionCancel"),
		transitionend: Ar("Transition", "TransitionEnd")
	}, Mr = {}, Nr = {};
	rn && (Nr = document.createElement("div").style, "AnimationEvent" in window || (delete jr.animationend.animation, delete jr.animationiteration.animation, delete jr.animationstart.animation), "TransitionEvent" in window || delete jr.transitionend.transition);
	function Pr(e) {
		if (Mr[e]) return Mr[e];
		if (!jr[e]) return e;
		var t = jr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Nr) return Mr[e] = t[n];
		return e;
	}
	var Fr = Pr("animationend"), Ir = Pr("animationiteration"), Lr = Pr("animationstart"), Rr = Pr("transitionrun"), zr = Pr("transitionstart"), Br = Pr("transitioncancel"), Vr = Pr("transitionend"), Hr = /* @__PURE__ */ new Map(), Ur = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ur.push("scrollEnd");
	function Wr(e, t) {
		Hr.set(e, t), wt(t, [e]);
	}
	var Gr = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Kr = [], qr = 0, Jr = 0;
	function Yr() {
		for (var e = qr, t = Jr = qr = 0; t < e;) {
			var n = Kr[t];
			Kr[t++] = null;
			var r = Kr[t];
			Kr[t++] = null;
			var i = Kr[t];
			Kr[t++] = null;
			var a = Kr[t];
			if (Kr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && $r(n, i, a);
		}
	}
	function Xr(e, t, n, r) {
		Kr[qr++] = e, Kr[qr++] = t, Kr[qr++] = n, Kr[qr++] = r, Jr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Zr(e, t, n, r) {
		return Xr(e, t, n, r), ei(e);
	}
	function Qr(e, t) {
		return Xr(e, null, null, t), ei(e);
	}
	function $r(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - ze(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ei(e) {
		if (50 < du) throw du = 0, fu = null, Error(i(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ti = {};
	function ni(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ri(e, t, n, r) {
		return new ni(e, t, n, r);
	}
	function ii(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ai(e, t) {
		var n = e.alternate;
		return n === null ? (n = ri(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function oi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function si(e, t, n, r, a, o) {
		var s = 0;
		if (r = e, typeof e == "function") ii(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, ue.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case ee: return e = ri(31, n, t, a), e.elementType = ee, e.lanes = o, e;
			case v: return ci(n.children, a, o, t);
			case b:
				s = 8, a |= 24;
				break;
			case x: return e = ri(12, n, t, a | 2), e.elementType = x, e.lanes = o, e;
			case T: return e = ri(13, n, t, a), e.elementType = T, e.lanes = o, e;
			case E: return e = ri(19, n, t, a), e.elementType = E, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case C:
						s = 10;
						break a;
					case S:
						s = 9;
						break a;
					case w:
						s = 11;
						break a;
					case D:
						s = 14;
						break a;
					case O:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(i(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ri(s, n, t, a), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ci(e, t, n, r) {
		return e = ri(7, e, r, t), e.lanes = n, e;
	}
	function li(e, t, n) {
		return e = ri(6, e, null, t), e.lanes = n, e;
	}
	function ui(e) {
		var t = ri(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function di(e, t, n) {
		return t = ri(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var fi = /* @__PURE__ */ new WeakMap();
	function pi(e, t) {
		if (typeof e == "object" && e) {
			var n = fi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: we(t)
			}, fi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: we(t)
		};
	}
	var mi = [], hi = 0, gi = null, _i = 0, vi = [], yi = 0, bi = null, xi = 1, Si = "";
	function Ci(e, t) {
		mi[hi++] = _i, mi[hi++] = gi, gi = e, _i = t;
	}
	function wi(e, t, n) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, bi = e;
		var r = xi;
		e = Si;
		var i = 32 - ze(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - ze(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, xi = 1 << 32 - ze(t) + i | n << i | r, Si = a + e;
		} else xi = 1 << a | n << i | r, Si = e;
	}
	function Ti(e) {
		e.return !== null && (Ci(e, 1), wi(e, 1, 0));
	}
	function Ei(e) {
		for (; e === gi;) gi = mi[--hi], mi[hi] = null, _i = mi[--hi], mi[hi] = null;
		for (; e === bi;) bi = vi[--yi], vi[yi] = null, Si = vi[--yi], vi[yi] = null, xi = vi[--yi], vi[yi] = null;
	}
	function Di(e, t) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, xi = t.id, Si = t.overflow, bi = e;
	}
	var Oi = null, ki = null, W = !1, Ai = null, ji = !1, Mi = Error(i(519));
	function Ni(e) {
		throw zi(pi(Error(i(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Mi;
	}
	function Pi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[ct] = e, t[lt] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < _d.length; n++) Q(_d[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), It(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), Bt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Md(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Ni(e, !0);
	}
	function Fi(e) {
		for (Oi = e.return; Oi;) switch (Oi.tag) {
			case 5:
			case 31:
			case 13:
				ji = !1;
				return;
			case 27:
			case 3:
				ji = !0;
				return;
			default: Oi = Oi.return;
		}
	}
	function Ii(e) {
		if (e !== Oi) return !1;
		if (!W) return Fi(e), W = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = n === "form" || n === "button" || Ud(e.type, e.memoizedProps)), n = !n), n && ki && Ni(e), Fi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ki = uf(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(317));
			ki = uf(e);
		} else t === 27 ? (t = ki, Zd(e.type) ? (e = lf, lf = null, ki = e) : ki = t) : ki = Oi ? cf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Li() {
		ki = Oi = null, W = !1;
	}
	function Ri() {
		var e = Ai;
		return e !== null && (Zl === null ? Zl = e : Zl.push.apply(Zl, e), Ai = null), e;
	}
	function zi(e) {
		Ai === null ? Ai = [e] : Ai.push(e);
	}
	var Bi = ce(null), Vi = null, Hi = null;
	function Ui(e, t, n) {
		N(Bi, t._currentValue), t._currentValue = n;
	}
	function Wi(e) {
		e._currentValue = Bi.current, le(Bi);
	}
	function Gi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ki(e, t, n, r) {
		var a = e.child;
		for (a !== null && (a.return = e); a !== null;) {
			var o = a.dependencies;
			if (o !== null) {
				var s = a.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = a;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Gi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (a.tag === 18) {
				if (s = a.return, s === null) throw Error(i(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Gi(s, n, e), s = null;
			} else s = a.child;
			if (s !== null) s.return = a;
			else for (s = a; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (a = s.sibling, a !== null) {
					a.return = s.return, s = a;
					break;
				}
				s = s.return;
			}
			a = s;
		}
	}
	function qi(e, t, n, r) {
		e = null;
		for (var a = t, o = !1; a !== null;) {
			if (!o) {
				if (a.flags & 524288) o = !0;
				else if (a.flags & 262144) break;
			}
			if (a.tag === 10) {
				var s = a.alternate;
				if (s === null) throw Error(i(387));
				if (s = s.memoizedProps, s !== null) {
					var c = a.type;
					_r(a.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (a === pe.current) {
				if (s = a.alternate, s === null) throw Error(i(387));
				s.memoizedState.memoizedState !== a.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			a = a.return;
		}
		e !== null && Ki(t, e, n, r), t.flags |= 262144;
	}
	function Ji(e) {
		for (e = e.firstContext; e !== null;) {
			if (!_r(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Yi(e) {
		Vi = e, Hi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Xi(e) {
		return Qi(Vi, e);
	}
	function Zi(e, t) {
		return Vi === null && Yi(e), Qi(e, t);
	}
	function Qi(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Hi === null) {
			if (e === null) throw Error(i(308));
			Hi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Hi = Hi.next = t;
		return n;
	}
	var $i = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ea = t.unstable_scheduleCallback, ta = t.unstable_NormalPriority, na = {
		$$typeof: C,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ra() {
		return {
			controller: new $i(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ia(e) {
		e.refCount--, e.refCount === 0 && ea(ta, function() {
			e.controller.abort();
		});
	}
	var aa = null, oa = 0, sa = 0, ca = null;
	function la(e, t) {
		if (aa === null) {
			var n = aa = [];
			oa = 0, sa = dd(), ca = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return oa++, t.then(ua, ua), t;
	}
	function ua() {
		if (--oa === 0 && aa !== null) {
			ca !== null && (ca.status = "fulfilled");
			var e = aa;
			aa = null, sa = 0, ca = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function da(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var fa = j.S;
	j.S = function(e, t) {
		eu = P(), typeof t == "object" && t && typeof t.then == "function" && la(e, t), fa !== null && fa(e, t);
	};
	var pa = ce(null);
	function ma() {
		var e = pa.current;
		return e === null ? Rl.pooledCache : e;
	}
	function ha(e, t) {
		t === null ? N(pa, pa.current) : N(pa, t.pool);
	}
	function ga() {
		var e = ma();
		return e === null ? null : {
			parent: na._currentValue,
			pool: e
		};
	}
	var _a = Error(i(460)), va = Error(i(474)), ya = Error(i(542)), ba = { then: function() {} };
	function xa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Sa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Jt, Jt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ea(e), e;
			default:
				if (typeof t.status == "string") t.then(Jt, Jt);
				else {
					if (e = Rl, e !== null && 100 < e.shellSuspendCounter) throw Error(i(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ea(e), e;
				}
				throw wa = t, _a;
		}
	}
	function Ca(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (wa = e, _a) : e;
		}
	}
	var wa = null;
	function Ta() {
		if (wa === null) throw Error(i(459));
		var e = wa;
		return wa = null, e;
	}
	function Ea(e) {
		if (e === _a || e === ya) throw Error(i(483));
	}
	var Da = null, Oa = 0;
	function ka(e) {
		var t = Oa;
		return Oa += 1, Da === null && (Da = []), Sa(Da, e, t);
	}
	function Aa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ja(e, t) {
		throw t.$$typeof === p ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(i(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Ma(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function a(e, t) {
			return e = ai(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = li(n, e.mode, r), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var i = n.type;
			return i === v ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === i || typeof i == "object" && i && i.$$typeof === O && Ca(i) === t.type) ? (t = a(t, n.props), Aa(t, n), t.return = e, t) : (t = si(n.type, n.key, n.props, null, e.mode, r), Aa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = di(n, e.mode, r), t.return = e, t) : (t = a(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, i) {
			return t === null || t.tag !== 7 ? (t = ci(n, e.mode, r, i), t.return = e, t) : (t = a(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = li("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case h: return n = si(t.type, t.key, t.props, null, e.mode, n), Aa(n, t), n.return = e, n;
					case g: return t = di(t, e.mode, n), t.return = e, t;
					case O: return t = Ca(t), f(e, t, n);
				}
				if (ie(t) || ne(t)) return t = ci(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ka(t), n);
				if (t.$$typeof === C) return f(e, Zi(e, t), n);
				ja(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case h: return n.key === i ? l(e, t, n, r) : null;
					case g: return n.key === i ? u(e, t, n, r) : null;
					case O: return n = Ca(n), p(e, t, n, r);
				}
				if (ie(n) || ne(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ka(n), r);
				if (n.$$typeof === C) return p(e, t, Zi(e, n), r);
				ja(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case h: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case g: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case O: return r = Ca(r), m(e, t, n, r, i);
				}
				if (ie(r) || ne(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ka(r), i);
				if (r.$$typeof === C) return m(e, t, n, Zi(t, r), i);
				ja(t, r);
			}
			return null;
		}
		function _(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), W && Ci(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return W && Ci(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), W && Ci(i, h), l;
		}
		function y(a, s, c, l) {
			if (c == null) throw Error(i(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(a, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(a, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(a, h), W && Ci(a, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(a, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return W && Ci(a, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, a, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(a, e);
			}), W && Ci(a, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === v && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case h:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === v) {
										if (r.tag === 7) {
											n(e, r.sibling), c = a(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === O && Ca(l) === r.type) {
										n(e, r.sibling), c = a(r, o.props), Aa(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							o.type === v ? (c = ci(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = si(o.type, o.key, o.props, null, e.mode, c), Aa(c, o), c.return = e, e = c);
						}
						return s(e);
					case g:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) {
									if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
										n(e, r.sibling), c = a(r, o.children || []), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								}
								t(e, r), r = r.sibling;
							}
							c = di(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case O: return o = Ca(o), b(e, r, o, c);
				}
				if (ie(o)) return _(e, r, o, c);
				if (ne(o)) {
					if (l = ne(o), typeof l != "function") throw Error(i(150));
					return o = l.call(o), y(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, ka(o), c);
				if (o.$$typeof === C) return b(e, r, Zi(e, o), c);
				ja(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = a(r, o), c.return = e, e = c) : (n(e, r), c = li(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Oa = 0;
				var i = b(e, t, n, r);
				return Da = null, i;
			} catch (t) {
				if (t === _a || t === ya) throw t;
				var a = ri(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Na = Ma(!0), Pa = Ma(!1), Fa = !1;
	function Ia(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function La(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ra(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function za(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, q & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ei(e), $r(e, null, n), t;
		}
		return Xr(e, r, t, n), ei(e);
	}
	function Ba(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, tt(e, n);
		}
	}
	function Va(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
		} else e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Ha = !1;
	function Ua() {
		if (Ha) {
			var e = ca;
			if (e !== null) throw e;
		}
	}
	function Wa(e, t, n, r) {
		Ha = !1;
		var i = e.updateQueue;
		Fa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var p = s.lane & -536870913, m = p !== s.lane;
				if (m ? (Y & p) === p : (r & p) === p) {
					p !== 0 && p === sa && (Ha = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var h = e, g = s;
						p = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (h = g.payload, typeof h == "function") {
									d = h.call(_, d, p);
									break a;
								}
								d = h;
								break a;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, p = typeof h == "function" ? h.call(_, d, p) : h, p == null) break a;
								d = f({}, d, p);
								break a;
							case 2: Fa = !0;
						}
					}
					p = s.callback, p !== null && (e.flags |= 64, m && (e.flags |= 8192), m = i.callbacks, m === null ? i.callbacks = [p] : m.push(p));
				} else m = {
					lane: p,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = m, c = d) : u = u.next = m, o |= p;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Gl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Ga(e, t) {
		if (typeof e != "function") throw Error(i(191, e));
		e.call(t);
	}
	function Ka(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ga(n[e], t);
	}
	var qa = ce(null), Ja = ce(0);
	function Ya(e, t) {
		e = Ul, N(Ja, e), N(qa, t), Ul = e | t.baseLanes;
	}
	function Xa() {
		N(Ja, Ul), N(qa, qa.current);
	}
	function Za() {
		Ul = Ja.current, le(qa), le(Ja);
	}
	var Qa = ce(null), $a = null;
	function eo(e) {
		var t = e.alternate;
		N(ao, ao.current & 1), N(Qa, e), $a === null && (t === null || qa.current !== null || t.memoizedState !== null) && ($a = e);
	}
	function to(e) {
		N(ao, ao.current), N(Qa, e), $a === null && ($a = e);
	}
	function no(e) {
		e.tag === 22 ? (N(ao, ao.current), N(Qa, e), $a === null && ($a = e)) : ro(e);
	}
	function ro() {
		N(ao, ao.current), N(Qa, Qa.current);
	}
	function io(e) {
		le(Qa), $a === e && ($a = null), le(ao);
	}
	var ao = ce(0);
	function oo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var so = 0, G = null, K = null, co = null, lo = !1, uo = !1, fo = !1, po = 0, mo = 0, ho = null, go = 0;
	function _o() {
		throw Error(i(321));
	}
	function vo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!_r(e[n], t[n])) return !1;
		return !0;
	}
	function yo(e, t, n, r, i, a) {
		return so = a, G = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, j.H = e === null || e.memoizedState === null ? Is : Ls, fo = !1, a = n(r, i), fo = !1, uo && (a = xo(t, n, r, i)), bo(e), a;
	}
	function bo(e) {
		j.H = Fs;
		var t = K !== null && K.next !== null;
		if (so = 0, co = K = G = null, lo = !1, mo = 0, ho = null, t) throw Error(i(300));
		e === null || ec || (e = e.dependencies, e !== null && Ji(e) && (ec = !0));
	}
	function xo(e, t, n, r) {
		G = e;
		var a = 0;
		do {
			if (uo && (ho = null), mo = 0, uo = !1, 25 <= a) throw Error(i(301));
			if (a += 1, co = K = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			j.H = Rs, o = t(n, r);
		} while (uo);
		return o;
	}
	function So() {
		var e = j.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? ko(t) : t, e = e.useState()[0], (K === null ? null : K.memoizedState) !== e && (G.flags |= 1024), t;
	}
	function Co() {
		var e = po !== 0;
		return po = 0, e;
	}
	function wo(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function To(e) {
		if (lo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			lo = !1;
		}
		so = 0, co = K = G = null, uo = !1, mo = po = 0, ho = null;
	}
	function Eo() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return co === null ? G.memoizedState = co = e : co = co.next = e, co;
	}
	function Do() {
		if (K === null) {
			var e = G.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = K.next;
		var t = co === null ? G.memoizedState : co.next;
		if (t !== null) co = t, K = e;
		else {
			if (e === null) throw G.alternate === null ? Error(i(467)) : Error(i(310));
			K = e, e = {
				memoizedState: K.memoizedState,
				baseState: K.baseState,
				baseQueue: K.baseQueue,
				queue: K.queue,
				next: null
			}, co === null ? G.memoizedState = co = e : co = co.next = e;
		}
		return co;
	}
	function Oo() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function ko(e) {
		var t = mo;
		return mo += 1, ho === null && (ho = []), e = Sa(ho, e, t), t = G, (co === null ? t.memoizedState : co.next) === null && (t = t.alternate, j.H = t === null || t.memoizedState === null ? Is : Ls), e;
	}
	function Ao(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return ko(e);
			if (e.$$typeof === C) return Xi(e);
		}
		throw Error(i(438, String(e)));
	}
	function jo(e) {
		var t = null, n = G.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = G.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = Oo(), G.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = te;
		return t.index++, n;
	}
	function Mo(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function No(e) {
		return Po(Do(), K, e);
	}
	function Po(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(i(311));
		r.lastRenderedReducer = n;
		var a = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (a !== null) {
				var s = a.next;
				a.next = o.next, o.next = s;
			}
			t.baseQueue = a = o, r.pending = null;
		}
		if (o = e.baseState, a === null) e.memoizedState = o;
		else {
			t = a.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (so & f) === f : (Y & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === sa && (d = !0);
					else if ((so & p) === p) {
						u = u.next, p === sa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, G.lanes |= p, Gl |= p;
					f = u.action, fo && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, G.lanes |= f, Gl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !_r(o, e.memoizedState) && (ec = !0, d && (n = ca, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return a === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Fo(e) {
		var t = Do(), n = t.queue;
		if (n === null) throw Error(i(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, a = n.pending, o = t.memoizedState;
		if (a !== null) {
			n.pending = null;
			var s = a = a.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== a);
			_r(o, t.memoizedState) || (ec = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Io(e, t, n) {
		var r = G, a = Do(), o = W;
		if (o) {
			if (n === void 0) throw Error(i(407));
			n = n();
		} else n = t();
		var s = !_r((K || a).memoizedState, n);
		if (s && (a.memoizedState = n, ec = !0), a = a.queue, ss(zo.bind(null, r, a, e), [e]), a.getSnapshot !== t || s || co !== null && co.memoizedState.tag & 1) {
			if (r.flags |= 2048, ns(9, { destroy: void 0 }, Ro.bind(null, r, a, n, t), null), Rl === null) throw Error(i(349));
			o || so & 127 || Lo(r, t, n);
		}
		return n;
	}
	function Lo(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = G.updateQueue, t === null ? (t = Oo(), G.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function Ro(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Bo(t) && Vo(e);
	}
	function zo(e, t, n) {
		return n(function() {
			Bo(t) && Vo(e);
		});
	}
	function Bo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !_r(e, n);
		} catch {
			return !0;
		}
	}
	function Vo(e) {
		var t = Qr(e, 2);
		t !== null && hu(t, e, 2);
	}
	function Ho(e) {
		var t = Eo();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), fo) {
				Re(!0);
				try {
					n();
				} finally {
					Re(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Mo,
			lastRenderedState: e
		}, t;
	}
	function Uo(e, t, n, r) {
		return e.baseState = n, Po(e, K, typeof r == "function" ? r : Mo);
	}
	function Wo(e, t, n, r, a) {
		if (Ms(e)) throw Error(i(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: a,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			j.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Go(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Go(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = j.T, o = {};
			j.T = o;
			try {
				var s = n(i, r), c = j.S;
				c !== null && c(o, s), Ko(e, t, s);
			} catch (n) {
				Jo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), j.T = a;
			}
		} else try {
			a = n(i, r), Ko(e, t, a);
		} catch (n) {
			Jo(e, t, n);
		}
	}
	function Ko(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			qo(e, t, n);
		}, function(n) {
			return Jo(e, t, n);
		}) : qo(e, t, n);
	}
	function qo(e, t, n) {
		t.status = "fulfilled", t.value = n, Yo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Go(e, n)));
	}
	function Jo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Yo(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Yo(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Xo(e, t) {
		return t;
	}
	function Zo(e, t) {
		if (W) {
			var n = Rl.formState;
			if (n !== null) {
				a: {
					var r = G;
					if (W) {
						if (ki) {
							b: {
								for (var i = ki, a = ji; i.nodeType !== 8;) if (!a || (i = cf(i.nextSibling), i === null)) {
									i = null;
									break b;
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ki = cf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Ni(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Eo(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Xo,
			lastRenderedState: t
		}, n.queue = r, n = ks.bind(null, G, r), r.dispatch = n, r = Ho(!1), a = js.bind(null, G, !1, r.queue), r = Eo(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Wo.bind(null, G, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function Qo(e) {
		return $o(Do(), K, e);
	}
	function $o(e, t, n) {
		if (t = Po(e, t, Xo)[0], e = No(Mo)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = ko(t);
		} catch (e) {
			throw e === _a ? ya : e;
		}
		else r = t;
		t = Do();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (G.flags |= 2048, ns(9, { destroy: void 0 }, es.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function es(e, t) {
		e.action = t;
	}
	function ts(e) {
		var t = Do(), n = K;
		if (n !== null) return $o(t, n, e);
		Do(), t = t.memoizedState, n = Do();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function ns(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = G.updateQueue, t === null && (t = Oo(), G.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function rs() {
		return Do().memoizedState;
	}
	function is(e, t, n, r) {
		var i = Eo();
		G.flags |= e, i.memoizedState = ns(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function as(e, t, n, r) {
		var i = Do();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		K !== null && r !== null && vo(r, K.memoizedState.deps) ? i.memoizedState = ns(t, a, n, r) : (G.flags |= e, i.memoizedState = ns(1 | t, a, n, r));
	}
	function os(e, t) {
		is(8390656, 8, e, t);
	}
	function ss(e, t) {
		as(2048, 8, e, t);
	}
	function cs(e) {
		G.flags |= 4;
		var t = G.updateQueue;
		if (t === null) t = Oo(), G.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function ls(e) {
		var t = Do().memoizedState;
		return cs({
			ref: t,
			nextImpl: e
		}), function() {
			if (q & 2) throw Error(i(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function us(e, t) {
		return as(4, 2, e, t);
	}
	function ds(e, t) {
		return as(4, 4, e, t);
	}
	function fs(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ps(e, t, n) {
		n = n == null ? null : n.concat([e]), as(4, 4, fs.bind(null, t, e), n);
	}
	function ms() {}
	function hs(e, t) {
		var n = Do();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && vo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function gs(e, t) {
		var n = Do();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && vo(t, r[1])) return r[0];
		if (r = e(), fo) {
			Re(!0);
			try {
				e();
			} finally {
				Re(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function _s(e, t, n) {
		return n === void 0 || so & 1073741824 && !(Y & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = mu(), G.lanes |= e, Gl |= e, n);
	}
	function vs(e, t, n, r) {
		return _r(n, t) ? n : qa.current === null ? !(so & 42) || so & 1073741824 && !(Y & 261930) ? (ec = !0, e.memoizedState = n) : (e = mu(), G.lanes |= e, Gl |= e, t) : (e = _s(e, n, r), _r(e, t) || (ec = !0), e);
	}
	function ys(e, t, n, r, i) {
		var a = M.p;
		M.p = a !== 0 && 8 > a ? a : 8;
		var o = j.T, s = {};
		j.T = s, js(e, !1, t, n);
		try {
			var c = i(), l = j.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? As(e, t, da(c, r), pu(e)) : As(e, t, r, pu(e));
		} catch (n) {
			As(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, pu());
		} finally {
			M.p = a, o !== null && s.types !== null && (o.types = s.types), j.T = o;
		}
	}
	function bs() {}
	function xs(e, t, n, r) {
		if (e.tag !== 5) throw Error(i(476));
		var a = Ss(e).queue;
		ys(e, a, t, ae, n === null ? bs : function() {
			return Cs(e), n(r);
		});
	}
	function Ss(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: ae,
			baseState: ae,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Mo,
				lastRenderedState: ae
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: Mo,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function Cs(e) {
		var t = Ss(e);
		t.next === null && (t = e.alternate.memoizedState), As(e, t.next.queue, {}, pu());
	}
	function ws() {
		return Xi(Qf);
	}
	function Ts() {
		return Do().memoizedState;
	}
	function Es() {
		return Do().memoizedState;
	}
	function Ds(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = pu();
					e = Ra(n);
					var r = za(t, e, n);
					r !== null && (hu(r, t, n), Ba(r, t, n)), t = { cache: ra() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function Os(e, t, n) {
		var r = pu();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ms(e) ? Ns(t, n) : (n = Zr(e, t, n, r), n !== null && (hu(n, e, r), Ps(n, t, r)));
	}
	function ks(e, t, n) {
		As(e, t, n, pu());
	}
	function As(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Ms(e)) Ns(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, _r(s, o)) return Xr(e, t, i, 0), Rl === null && Yr(), !1;
			} catch {}
			if (n = Zr(e, t, i, r), n !== null) return hu(n, e, r), Ps(n, t, r), !0;
		}
		return !1;
	}
	function js(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: dd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ms(e)) {
			if (t) throw Error(i(479));
		} else t = Zr(e, n, r, 2), t !== null && hu(t, e, 2);
	}
	function Ms(e) {
		var t = e.alternate;
		return e === G || t !== null && t === G;
	}
	function Ns(e, t) {
		uo = lo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Ps(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, tt(e, n);
		}
	}
	var Fs = {
		readContext: Xi,
		use: Ao,
		useCallback: _o,
		useContext: _o,
		useEffect: _o,
		useImperativeHandle: _o,
		useLayoutEffect: _o,
		useInsertionEffect: _o,
		useMemo: _o,
		useReducer: _o,
		useRef: _o,
		useState: _o,
		useDebugValue: _o,
		useDeferredValue: _o,
		useTransition: _o,
		useSyncExternalStore: _o,
		useId: _o,
		useHostTransitionStatus: _o,
		useFormState: _o,
		useActionState: _o,
		useOptimistic: _o,
		useMemoCache: _o,
		useCacheRefresh: _o
	};
	Fs.useEffectEvent = _o;
	var Is = {
		readContext: Xi,
		use: Ao,
		useCallback: function(e, t) {
			return Eo().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Xi,
		useEffect: os,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), is(4194308, 4, fs.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return is(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			is(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Eo();
			t = t === void 0 ? null : t;
			var r = e();
			if (fo) {
				Re(!0);
				try {
					e();
				} finally {
					Re(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Eo();
			if (n !== void 0) {
				var i = n(t);
				if (fo) {
					Re(!0);
					try {
						n(t);
					} finally {
						Re(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = Os.bind(null, G, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Eo();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Ho(e);
			var t = e.queue, n = ks.bind(null, G, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			return _s(Eo(), e, t);
		},
		useTransition: function() {
			var e = Ho(!1);
			return e = ys.bind(null, G, e.queue, !0, !1), Eo().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = G, a = Eo();
			if (W) {
				if (n === void 0) throw Error(i(407));
				n = n();
			} else {
				if (n = t(), Rl === null) throw Error(i(349));
				Y & 127 || Lo(r, t, n);
			}
			a.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return a.queue = o, os(zo.bind(null, r, o, e), [e]), r.flags |= 2048, ns(9, { destroy: void 0 }, Ro.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Eo(), t = Rl.identifierPrefix;
			if (W) {
				var n = Si, r = xi;
				n = (r & ~(1 << 32 - ze(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = po++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = go++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: ws,
		useFormState: Zo,
		useActionState: Zo,
		useOptimistic: function(e) {
			var t = Eo();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = js.bind(null, G, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: jo,
		useCacheRefresh: function() {
			return Eo().memoizedState = Ds.bind(null, G);
		},
		useEffectEvent: function(e) {
			var t = Eo(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (q & 2) throw Error(i(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Ls = {
		readContext: Xi,
		use: Ao,
		useCallback: hs,
		useContext: Xi,
		useEffect: ss,
		useImperativeHandle: ps,
		useInsertionEffect: us,
		useLayoutEffect: ds,
		useMemo: gs,
		useReducer: No,
		useRef: rs,
		useState: function() {
			return No(Mo);
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			return vs(Do(), K.memoizedState, e, t);
		},
		useTransition: function() {
			var e = No(Mo)[0], t = Do().memoizedState;
			return [typeof e == "boolean" ? e : ko(e), t];
		},
		useSyncExternalStore: Io,
		useId: Ts,
		useHostTransitionStatus: ws,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: function(e, t) {
			return Uo(Do(), K, e, t);
		},
		useMemoCache: jo,
		useCacheRefresh: Es
	};
	Ls.useEffectEvent = ls;
	var Rs = {
		readContext: Xi,
		use: Ao,
		useCallback: hs,
		useContext: Xi,
		useEffect: ss,
		useImperativeHandle: ps,
		useInsertionEffect: us,
		useLayoutEffect: ds,
		useMemo: gs,
		useReducer: Fo,
		useRef: rs,
		useState: function() {
			return Fo(Mo);
		},
		useDebugValue: ms,
		useDeferredValue: function(e, t) {
			var n = Do();
			return K === null ? _s(n, e, t) : vs(n, K.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Fo(Mo)[0], t = Do().memoizedState;
			return [typeof e == "boolean" ? e : ko(e), t];
		},
		useSyncExternalStore: Io,
		useId: Ts,
		useHostTransitionStatus: ws,
		useFormState: ts,
		useActionState: ts,
		useOptimistic: function(e, t) {
			var n = Do();
			return K === null ? (n.baseState = e, [e, n.queue.dispatch]) : Uo(n, K, e, t);
		},
		useMemoCache: jo,
		useCacheRefresh: Es
	};
	Rs.useEffectEvent = ls;
	function zs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : f({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Bs = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = pu(), i = Ra(r);
			i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (hu(t, e, r), Ba(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = pu(), i = Ra(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (hu(t, e, r), Ba(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = pu(), r = Ra(n);
			r.tag = 2, t != null && (r.callback = t), t = za(e, r, n), t !== null && (hu(t, e, n), Ba(t, e, n));
		}
	};
	function Vs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !vr(n, r) || !vr(i, a) : !0;
	}
	function Hs(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Bs.enqueueReplaceState(t, t.state, null);
	}
	function Us(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = f({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Ws(e) {
		Gr(e);
	}
	function Gs(e) {
		console.error(e);
	}
	function Ks(e) {
		Gr(e);
	}
	function qs(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Js(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ys(e, t, n) {
		return n = Ra(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			qs(e, t);
		}, n;
	}
	function Xs(e) {
		return e = Ra(e), e.tag = 3, e;
	}
	function Zs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Js(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Js(t, n, r), typeof i != "function" && (ru === null ? ru = /* @__PURE__ */ new Set([this]) : ru.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function Qs(e, t, n, r, a) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && qi(t, n, a, !0), n = Qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return $a === null ? Du() : n.alternate === null && Wl === 0 && (Wl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = a, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([r]) : t.add(r), Gu(e, r, a)), !1;
					case 22: return n.flags |= 65536, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: /* @__PURE__ */ new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([r]) : n.add(r)), Gu(e, r, a)), !1;
				}
				throw Error(i(435, n.tag));
			}
			return Gu(e, r, a), Du(), !1;
		}
		if (W) return t = Qa.current, t === null ? (r !== Mi && (t = Error(i(423), { cause: r }), zi(pi(t, n))), e = e.current.alternate, e.flags |= 65536, a &= -a, e.lanes |= a, r = pi(r, n), a = Ys(e.stateNode, r, a), Va(e, a), Wl !== 4 && (Wl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = a, r !== Mi && (e = Error(i(422), { cause: r }), zi(pi(e, n)))), !1;
		var o = Error(i(520), { cause: r });
		if (o = pi(o, n), Xl === null ? Xl = [o] : Xl.push(o), Wl !== 4 && (Wl = 2), t === null) return !0;
		r = pi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = a & -a, n.lanes |= e, e = Ys(n.stateNode, r, e), Va(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (ru === null || !ru.has(o)))) return n.flags |= 65536, a &= -a, n.lanes |= a, a = Xs(a), Zs(a, e, n, r), Va(n, a), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var $s = Error(i(461)), ec = !1;
	function tc(e, t, n, r) {
		t.child = e === null ? Pa(t, null, n, r) : Na(t, e.child, n, r);
	}
	function nc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Yi(t), r = yo(e, t, n, o, a, i), s = Co(), e !== null && !ec ? (wo(e, t, i), Ec(e, t, i)) : (W && s && Ti(t), t.flags |= 1, tc(e, t, r, i), t.child);
	}
	function rc(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ii(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ic(e, t, a, r, i)) : (e = si(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Dc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? vr : n, n(o, r) && e.ref === t.ref) return Ec(e, t, i);
		}
		return t.flags |= 1, e = ai(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ic(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (vr(a, r) && e.ref === t.ref) {
				if (ec = !1, t.pendingProps = r = a, Dc(e, i)) e.flags & 131072 && (ec = !0);
				else return t.lanes = e.lanes, Ec(e, t, i);
			}
		}
		return fc(e, t, n, r, i);
	}
	function ac(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return sc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ha(t, a === null ? null : a.cachePool), a === null ? Xa() : Ya(t, a), no(t);
			else return r = t.lanes = 536870912, sc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ha(t, null), Xa(), ro(t)) : (ha(t, a.cachePool), Ya(t, a), ro(t), t.memoizedState = null);
		return tc(e, t, i, n), t.child;
	}
	function oc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function sc(e, t, n, r, i) {
		var a = ma();
		return a = a === null ? null : {
			parent: na._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ha(t, null), Xa(), no(t), e !== null && qi(e, t, r, !0), t.childLanes = i, null;
	}
	function cc(e, t) {
		return t = xc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function lc(e, t, n) {
		return Na(t, e.child, null, n), e = cc(t, t.pendingProps), e.flags |= 2, io(t), t.memoizedState = null, e;
	}
	function uc(e, t, n) {
		var r = t.pendingProps, a = !!(t.flags & 128);
		if (t.flags &= -129, e === null) {
			if (W) {
				if (r.mode === "hidden") return e = cc(t, r), t.lanes = 536870912, oc(null, e);
				if (to(t), (e = ki) ? (e = rf(e, ji), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return t.lanes = 536870912, null;
			}
			return cc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (to(t), a) {
				if (t.flags & 256) t.flags &= -257, t = lc(e, t, n);
				else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
				else throw Error(i(558));
			} else if (ec || qi(e, t, n, !1), a = (n & e.childLanes) !== 0, ec || a) {
				if (r = Rl, r !== null && (s = nt(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Qr(e, s), hu(r, e, s), $s;
				Du(), t = lc(e, t, n);
			} else e = o.treeContext, ki = cf(s.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = cc(t, r), t.flags |= 4096;
			return t;
		}
		return e = ai(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function dc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(i(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function fc(e, t, n, r, i) {
		return Yi(t), n = yo(e, t, n, r, void 0, i), r = Co(), e !== null && !ec ? (wo(e, t, i), Ec(e, t, i)) : (W && r && Ti(t), t.flags |= 1, tc(e, t, n, i), t.child);
	}
	function pc(e, t, n, r, i, a) {
		return Yi(t), t.updateQueue = null, n = xo(t, r, n, i), bo(e), r = Co(), e !== null && !ec ? (wo(e, t, a), Ec(e, t, a)) : (W && r && Ti(t), t.flags |= 1, tc(e, t, n, a), t.child);
	}
	function mc(e, t, n, r, i) {
		if (Yi(t), t.stateNode === null) {
			var a = ti, o = n.contextType;
			typeof o == "object" && o && (a = Xi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Bs, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ia(t), o = n.contextType, a.context = typeof o == "object" && o ? Xi(o) : ti, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (zs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Bs.enqueueReplaceState(a, a.state, null), Wa(t, r, a, i), Ua(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Us(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ti, typeof u == "object" && u && (o = Xi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Hs(t, a, r, o), Fa = !1;
			var f = t.memoizedState;
			a.state = f, Wa(t, r, a, i), Ua(), l = t.memoizedState, s || f !== l || Fa ? (typeof d == "function" && (zs(t, n, d, r), l = t.memoizedState), (c = Fa || Vs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, La(e, t), o = t.memoizedProps, u = Us(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ti, typeof l == "object" && l && (c = Xi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Hs(t, a, r, c), Fa = !1, f = t.memoizedState, a.state = f, Wa(t, r, a, i), Ua();
			var p = t.memoizedState;
			o !== d || f !== p || Fa || e !== null && e.dependencies !== null && Ji(e.dependencies) ? (typeof s == "function" && (zs(t, n, s, r), p = t.memoizedState), (u = Fa || Vs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ji(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, dc(e, t), r = !!(t.flags & 128), a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Na(t, e.child, null, i), t.child = Na(t, null, n, i)) : tc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Ec(e, t, i), e;
	}
	function hc(e, t, n, r) {
		return Li(), t.flags |= 256, tc(e, t, n, r), t.child;
	}
	var gc = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function _c(e) {
		return {
			baseLanes: e,
			cachePool: ga()
		};
	}
	function vc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Jl), e;
	}
	function yc(e, t, n) {
		var r = t.pendingProps, a = !1, o = !!(t.flags & 128), s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : !!(ao.current & 2)), s && (a = !0, t.flags &= -129), s = !!(t.flags & 32), t.flags &= -33, e === null) {
			if (W) {
				if (a ? eo(t) : ro(t), (e = ki) ? (e = rf(e, ji), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return of(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, a ? (ro(t), a = t.mode, c = xc({
				mode: "hidden",
				children: c
			}, a), r = ci(r, a, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = _c(n), r.childLanes = vc(e, s, n), t.memoizedState = gc, oc(null, r)) : (eo(t), bc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (eo(t), t.flags &= -257, t = Sc(e, t, n)) : t.memoizedState === null ? (ro(t), c = r.fallback, a = t.mode, r = xc({
				mode: "visible",
				children: r.children
			}, a), c = ci(c, a, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Na(t, e.child, null, n), r = t.child, r.memoizedState = _c(n), r.childLanes = vc(e, s, n), t.memoizedState = gc, t = oc(null, r)) : (ro(t), t.child = e.child, t.flags |= 128, t = null);
			else if (eo(t), of(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(i(419)), r.stack = "", r.digest = s, zi({
					value: r,
					source: null,
					stack: null
				}), t = Sc(e, t, n);
			} else if (ec || qi(e, t, n, !1), s = (n & e.childLanes) !== 0, ec || s) {
				if (s = Rl, s !== null && (r = nt(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, Qr(e, r), hu(s, e, r), $s;
				af(c) || Du(), t = Sc(e, t, n);
			} else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, ki = cf(c.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = bc(t, r.children), t.flags |= 4096);
			return t;
		}
		return a ? (ro(t), c = r.fallback, a = t.mode, l = e.child, u = l.sibling, r = ai(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ci(c, a, n, null), c.flags |= 2) : c = ai(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, oc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = _c(n) : (a = c.cachePool, a === null ? a = ga() : (l = na._currentValue, a = a.parent === l ? a : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: a
		}), r.memoizedState = c, r.childLanes = vc(e, s, n), t.memoizedState = gc, oc(e.child, r)) : (eo(t), n = e.child, e = n.sibling, n = ai(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function bc(e, t) {
		return t = xc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function xc(e, t) {
		return e = ri(22, e, null, t), e.lanes = 0, e;
	}
	function Sc(e, t, n) {
		return Na(t, e.child, null, n), e = bc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function Cc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Gi(e.return, t, n);
	}
	function wc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Tc(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ao.current, s = !!(o & 2);
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, N(ao, o), tc(e, t, r, n), r = W ? _i : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && Cc(e, n, t);
			else if (e.tag === 19) Cc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && oo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), wc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && oo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				wc(t, !0, n, null, a, r);
				break;
			case "together":
				wc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Ec(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Gl |= t.lanes, (n & t.childLanes) === 0) {
			if (e !== null) {
				if (qi(e, t, n, !1), (n & t.childLanes) === 0) return null;
			} else return null;
		}
		if (e !== null && t.child !== e.child) throw Error(i(153));
		if (t.child !== null) {
			for (e = t.child, n = ai(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ai(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Dc(e, t) {
		return (e.lanes & t) !== 0 || (e = e.dependencies, !!(e !== null && Ji(e)));
	}
	function Oc(e, t, n) {
		switch (t.tag) {
			case 3:
				me(t, t.stateNode.containerInfo), Ui(t, na, e.memoizedState.cache), Li();
				break;
			case 27:
			case 5:
				ge(t);
				break;
			case 4:
				me(t, t.stateNode.containerInfo);
				break;
			case 10:
				Ui(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, to(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (eo(t), e = Ec(e, t, n), e === null ? null : e.sibling) : yc(e, t, n) : (eo(t), t.flags |= 128, null);
				eo(t);
				break;
			case 19:
				var i = !!(e.flags & 128);
				if (r = (n & t.childLanes) !== 0, r ||= (qi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Tc(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), N(ao, ao.current), r) break;
				return null;
			case 22: return t.lanes = 0, ac(e, t, n, t.pendingProps);
			case 24: Ui(t, na, e.memoizedState.cache);
		}
		return Ec(e, t, n);
	}
	function kc(e, t, n) {
		if (e !== null) {
			if (e.memoizedProps !== t.pendingProps) ec = !0;
			else {
				if (!Dc(e, n) && !(t.flags & 128)) return ec = !1, Oc(e, t, n);
				ec = !!(e.flags & 131072);
			}
		} else ec = !1, W && t.flags & 1048576 && wi(t, _i, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ca(t.elementType), t.type = e, typeof e == "function") ii(e) ? (r = Us(e, r), t.tag = 1, t = mc(null, t, e, r, n)) : (t.tag = 0, t = fc(null, t, e, r, n));
					else {
						if (e != null) {
							var a = e.$$typeof;
							if (a === w) {
								t.tag = 11, t = nc(null, t, e, r, n);
								break a;
							}
							if (a === D) {
								t.tag = 14, t = rc(null, t, e, r, n);
								break a;
							}
						}
						throw t = re(e) || e, Error(i(306, t, ""));
					}
				}
				return t;
			case 0: return fc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, a = Us(r, t.pendingProps), mc(e, t, r, a, n);
			case 3:
				a: {
					if (me(t, t.stateNode.containerInfo), e === null) throw Error(i(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					a = o.element, La(e, t), Wa(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Ui(t, na, r), r !== o.cache && Ki(t, [na], n, !0), Ua(), r = s.element, o.isDehydrated) {
						if (o = {
							element: r,
							isDehydrated: !1,
							cache: s.cache
						}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
							t = hc(e, t, r, n);
							break a;
						}
						if (r !== a) {
							a = pi(Error(i(424)), t), zi(a), t = hc(e, t, r, n);
							break a;
						}
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (ki = cf(e.firstChild), Oi = t, W = !0, Ai = null, ji = !0, n = Pa(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					} else {
						if (Li(), r === a) {
							t = Ec(e, t, n);
							break a;
						}
						tc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return dc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : W || (n = t.type, e = t.pendingProps, r = Bd(fe.current).createElement(n), r[ct] = t, r[lt] = e, Pd(r, n, e), xt(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ge(t), e === null && W && (r = t.stateNode = ff(t.type, t.pendingProps, fe.current), Oi = t, ji = !0, a = ki, Zd(t.type) ? (lf = a, ki = cf(r.firstChild)) : ki = a), tc(e, t, t.pendingProps.children, n), dc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && W && ((a = r = ki) && (r = tf(r, t.type, t.pendingProps, ji), r === null ? a = !1 : (t.stateNode = r, Oi = t, ki = cf(r.firstChild), ji = !1, a = !0)), a || Ni(t)), ge(t), a = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Ud(a, o) ? r = null : s !== null && Ud(a, s) && (t.flags |= 32), t.memoizedState !== null && (a = yo(e, t, So, null, null, n), Qf._currentValue = a), dc(e, t), tc(e, t, r, n), t.child;
			case 6: return e === null && W && ((e = n = ki) && (n = nf(n, t.pendingProps, ji), n === null ? e = !1 : (t.stateNode = n, Oi = t, ki = null, e = !0)), e || Ni(t)), null;
			case 13: return yc(e, t, n);
			case 4: return me(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Na(t, null, r, n) : tc(e, t, r, n), t.child;
			case 11: return nc(e, t, t.type, t.pendingProps, n);
			case 7: return tc(e, t, t.pendingProps, n), t.child;
			case 8: return tc(e, t, t.pendingProps.children, n), t.child;
			case 12: return tc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Ui(t, t.type, r.value), tc(e, t, r.children, n), t.child;
			case 9: return a = t.type._context, r = t.pendingProps.children, Yi(t), a = Xi(a), r = r(a), t.flags |= 1, tc(e, t, r, n), t.child;
			case 14: return rc(e, t, t.type, t.pendingProps, n);
			case 15: return ic(e, t, t.type, t.pendingProps, n);
			case 19: return Tc(e, t, n);
			case 31: return uc(e, t, n);
			case 22: return ac(e, t, n, t.pendingProps);
			case 24: return Yi(t), r = Xi(na), e === null ? (a = ma(), a === null && (a = Rl, o = ra(), a.pooledCache = o, o.refCount++, o !== null && (a.pooledCacheLanes |= n), a = o), t.memoizedState = {
				parent: r,
				cache: a
			}, Ia(t), Ui(t, na, a)) : ((e.lanes & n) !== 0 && (La(e, t), Wa(t, null, null, n), Ua()), a = e.memoizedState, o = t.memoizedState, a.parent === r ? (r = o.cache, Ui(t, na, r), r !== a.cache && Ki(t, [na], n, !0)) : (a = {
				parent: r,
				cache: r
			}, t.memoizedState = a, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = a), Ui(t, na, r))), tc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(i(156, t.tag));
	}
	function Ac(e) {
		e.flags |= 4;
	}
	function jc(e, t, n, r, i) {
		if ((t = !!(e.mode & 32)) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) {
				if (e.stateNode.complete) e.flags |= 8192;
				else if (wu()) e.flags |= 8192;
				else throw wa = ba, va;
			}
		} else e.flags &= -16777217;
	}
	function Mc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) {
			if (wu()) e.flags |= 8192;
			else throw wa = ba, va;
		}
	}
	function Nc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Xe(), e.lanes |= t, Yl |= t);
	}
	function Pc(e, t) {
		if (!W) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Fc(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Ic(e, t, n) {
		var r = t.pendingProps;
		switch (Ei(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Fc(t), null;
			case 1: return Fc(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Wi(na), he(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ii(t) ? Ac(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ri())), Fc(t), null;
			case 26:
				var a = t.type, o = t.memoizedState;
				return e === null ? (Ac(t), o === null ? (Fc(t), jc(t, a, null, r, n)) : (Fc(t), Mc(t, o))) : o ? o === e.memoizedState ? (Fc(t), t.flags &= -16777217) : (Ac(t), Fc(t), Mc(t, o)) : (e = e.memoizedProps, e !== r && Ac(t), Fc(t), jc(t, a, e, r, n)), null;
			case 27:
				if (_e(t), n = fe.current, a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Fc(t), null;
					}
					e = ue.current, Ii(t) ? Pi(t, e) : (e = ff(a, r, n), t.stateNode = e, Ac(t));
				}
				return Fc(t), null;
			case 5:
				if (_e(t), a = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(i(166));
						return Fc(t), null;
					}
					if (o = ue.current, Ii(t)) Pi(t, o);
					else {
						var s = Bd(fe.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", a);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
								break;
							default: switch (a) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", a);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", a);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(a, { is: r.is }) : s.createElement(a);
							}
						}
						o[ct] = t, o[lt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Pd(o, a, r), a) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && Ac(t);
					}
				}
				return Fc(t), jc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && Ac(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(i(166));
					if (e = fe.current, Ii(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, a = Oi, a !== null) switch (a.tag) {
							case 27:
							case 5: r = a.memoizedProps;
						}
						e[ct] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Md(e.nodeValue, n)), e || Ni(t, !0);
					} else e = Bd(e).createTextNode(r), e[ct] = t, t.stateNode = e;
				}
				return Fc(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ii(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(i(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(i(557));
							e[ct] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Fc(t), e = !1;
					} else n = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (io(t), t) : (io(t), null);
					if (t.flags & 128) throw Error(i(558));
				}
				return Fc(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (a = Ii(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!a) throw Error(i(318));
							if (a = t.memoizedState, a = a === null ? null : a.dehydrated, !a) throw Error(i(317));
							a[ct] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Fc(t), a = !1;
					} else a = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a), a = !0;
					if (!a) return t.flags & 256 ? (io(t), t) : (io(t), null);
				}
				return io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, a = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (a = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== a && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Nc(t, t.updateQueue), Fc(t), null);
			case 4: return he(), e === null && Sd(t.stateNode.containerInfo), Fc(t), null;
			case 10: return Wi(t.type), Fc(t), null;
			case 19:
				if (le(ao), r = t.memoizedState, r === null) return Fc(t), null;
				if (a = !!(t.flags & 128), o = r.rendering, o === null) {
					if (a) Pc(r, !1);
					else {
						if (Wl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
							if (o = oo(e), o !== null) {
								for (t.flags |= 128, Pc(r, !1), e = o.updateQueue, t.updateQueue = e, Nc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) oi(n, e), n = n.sibling;
								return N(ao, ao.current & 1 | 2), W && Ci(t, r.treeForkCount), t.child;
							}
							e = e.sibling;
						}
						r.tail !== null && P() > tu && (t.flags |= 128, a = !0, Pc(r, !1), t.lanes = 4194304);
					}
				} else {
					if (!a) {
						if (e = oo(o), e !== null) {
							if (t.flags |= 128, a = !0, e = e.updateQueue, t.updateQueue = e, Nc(t, e), Pc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !W) return Fc(t), null;
						} else 2 * P() - r.renderingStartTime > tu && n !== 536870912 && (t.flags |= 128, a = !0, Pc(r, !1), t.lanes = 4194304);
					}
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Fc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = P(), e.sibling = null, n = ao.current, N(ao, a ? n & 1 | 2 : n & 1), W && Ci(t, r.treeForkCount), e);
			case 22:
			case 23: return io(t), Za(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Fc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fc(t), n = t.updateQueue, n !== null && Nc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && le(pa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Wi(na), Fc(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(i(156, t.tag));
	}
	function Lc(e, t) {
		switch (Ei(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Wi(na), he(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return _e(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (io(t), t.alternate === null) throw Error(i(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(i(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return le(ao), null;
			case 4: return he(), null;
			case 10: return Wi(t.type), null;
			case 22:
			case 23: return io(t), Za(), e !== null && le(pa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Wi(na), null;
			case 25: return null;
			default: return null;
		}
	}
	function Rc(e, t) {
		switch (Ei(t), t.tag) {
			case 3:
				Wi(na), he();
				break;
			case 26:
			case 27:
			case 5:
				_e(t);
				break;
			case 4:
				he();
				break;
			case 31:
				t.memoizedState !== null && io(t);
				break;
			case 13:
				io(t);
				break;
			case 19:
				le(ao);
				break;
			case 10:
				Wi(t.type);
				break;
			case 22:
			case 23:
				io(t), Za(), e !== null && le(pa);
				break;
			case 24: Wi(na);
		}
	}
	function zc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Bc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Z(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function Vc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ka(t, n);
			} catch (t) {
				Z(e, e.return, t);
			}
		}
	}
	function Hc(e, t, n) {
		n.props = Us(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Uc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Z(e, t, n);
		}
	}
	function Wc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) {
			if (typeof r == "function") try {
				r();
			} catch (n) {
				Z(e, t, n);
			} finally {
				e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
			}
			else if (typeof n == "function") try {
				n(null);
			} catch (n) {
				Z(e, t, n);
			}
			else n.current = null;
		}
	}
	function Gc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function Kc(e, t, n) {
		try {
			var r = e.stateNode;
			Fd(r, e.type, n, t), r[lt] = t;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	function qc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4;
	}
	function Jc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || qc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Yc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Jt));
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Yc(e, t, n), e = e.sibling; e !== null;) Yc(e, t, n), e = e.sibling;
	}
	function Xc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Xc(e, t, n), e = e.sibling; e !== null;) Xc(e, t, n), e = e.sibling;
	}
	function Zc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Pd(t, r, n), t[ct] = e, t[lt] = n;
		} catch (t) {
			Z(e, e.return, t);
		}
	}
	var Qc = !1, $c = !1, el = !1, tl = typeof WeakSet == "function" ? WeakSet : Set, nl = null;
	function rl(e, t) {
		if (e = e.containerInfo, Rd = sp, e = Sr(e), Cr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var a = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === a && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (zd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, nl = t; nl !== null;) if (t = nl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, nl = e;
		else for (; nl !== null;) {
			switch (t = nl, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) a = e[n], a.ref.impl = a.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, a = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Us(n.type, a);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Z(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								ef(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(i(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, nl = e;
				break;
			}
			nl = t.return;
		}
	}
	function il(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				yl(e, n), r & 4 && zc(5, n);
				break;
			case 1:
				if (yl(e, n), r & 4) {
					if (e = n.stateNode, t === null) try {
						e.componentDidMount();
					} catch (e) {
						Z(n, n.return, e);
					}
					else {
						var i = Us(n.type, t.memoizedProps);
						t = t.memoizedState;
						try {
							e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
						} catch (e) {
							Z(n, n.return, e);
						}
					}
				}
				r & 64 && Vc(n), r & 512 && Uc(n, n.return);
				break;
			case 3:
				if (yl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Ka(e, t);
					} catch (e) {
						Z(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Zc(n);
			case 26:
			case 5:
				yl(e, n), t === null && r & 4 && Gc(n), r & 512 && Uc(n, n.return);
				break;
			case 12:
				yl(e, n);
				break;
			case 31:
				yl(e, n), r & 4 && ul(e, n);
				break;
			case 13:
				yl(e, n), r & 4 && dl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Ju.bind(null, n), sf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || Qc, !r) {
					t = t !== null && t.memoizedState !== null || $c, i = Qc;
					var a = $c;
					Qc = r, ($c = t) && !a ? xl(e, n, !!(n.subtreeFlags & 8772)) : yl(e, n), Qc = i, $c = a;
				}
				break;
			case 30: break;
			default: yl(e, n);
		}
	}
	function al(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, al(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && gt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var ol = null, sl = !1;
	function cl(e, t, n) {
		for (n = n.child; n !== null;) ll(e, t, n), n = n.sibling;
	}
	function ll(e, t, n) {
		if (Le && typeof Le.onCommitFiberUnmount == "function") try {
			Le.onCommitFiberUnmount(Ie, n);
		} catch {}
		switch (n.tag) {
			case 26:
				$c || Wc(n, t), cl(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				$c || Wc(n, t);
				var r = ol, i = sl;
				Zd(n.type) && (ol = n.stateNode, sl = !1), cl(e, t, n), pf(n.stateNode), ol = r, sl = i;
				break;
			case 5: $c || Wc(n, t);
			case 6:
				if (r = ol, i = sl, ol = null, cl(e, t, n), ol = r, sl = i, ol !== null) {
					if (sl) try {
						(ol.nodeType === 9 ? ol.body : ol.nodeName === "HTML" ? ol.ownerDocument.body : ol).removeChild(n.stateNode);
					} catch (e) {
						Z(n, t, e);
					}
					else try {
						ol.removeChild(n.stateNode);
					} catch (e) {
						Z(n, t, e);
					}
				}
				break;
			case 18:
				ol !== null && (sl ? (e = ol, Qd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(ol, n.stateNode));
				break;
			case 4:
				r = ol, i = sl, ol = n.stateNode.containerInfo, sl = !0, cl(e, t, n), ol = r, sl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Bc(2, n, t), $c || Bc(4, n, t), cl(e, t, n);
				break;
			case 1:
				$c || (Wc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Hc(n, t, r)), cl(e, t, n);
				break;
			case 21:
				cl(e, t, n);
				break;
			case 22:
				$c = (r = $c) || n.memoizedState !== null, cl(e, t, n), $c = r;
				break;
			default: cl(e, t, n);
		}
	}
	function ul(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Z(t, t.return, e);
			}
		}
	}
	function dl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Z(t, t.return, e);
		}
	}
	function fl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new tl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new tl()), t;
			default: throw Error(i(435, e.tag));
		}
	}
	function pl(e, t) {
		var n = fl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Yu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function ml(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var a = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Zd(c.type)) {
							ol = c.stateNode, sl = !1;
							break a;
						}
						break;
					case 5:
						ol = c.stateNode, sl = !1;
						break a;
					case 3:
					case 4:
						ol = c.stateNode.containerInfo, sl = !0;
						break a;
				}
				c = c.return;
			}
			if (ol === null) throw Error(i(160));
			ll(o, s, a), ol = null, sl = !1, o = a.alternate, o !== null && (o.return = null), a.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) gl(t, e), t = t.sibling;
	}
	var hl = null;
	function gl(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				ml(t, e), _l(e), r & 4 && (Bc(3, e, e.return), zc(3, e), Bc(5, e, e.return));
				break;
			case 1:
				ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), r & 64 && Qc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var a = hl;
				if (ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) {
						if (r === null) {
							if (e.stateNode === null) {
								a: {
									r = e.type, n = e.memoizedProps, a = a.ownerDocument || a;
									b: switch (r) {
										case "title":
											o = a.getElementsByTagName("title")[0], (!o || o[ht] || o[ct] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = a.createElement(r), a.head.insertBefore(o, a.querySelector("head > title"))), Pd(o, r, n), o[ct] = e, xt(o), r = o;
											break a;
										case "link":
											var s = Vf("link", "href", a).get(r + (n.href || ""));
											if (s) {
												for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
											break;
										case "meta":
											if (s = Vf("meta", "content", a).get(r + (n.content || ""))) {
												for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
													s.splice(c, 1);
													break b;
												}
											}
											o = a.createElement(r), Pd(o, r, n), a.head.appendChild(o);
											break;
										default: throw Error(i(468, r));
									}
									o[ct] = e, xt(o), r = o;
								}
								e.stateNode = r;
							} else Hf(a, e.type, e.stateNode);
						} else e.stateNode = If(a, r, e.memoizedProps);
					} else o === r ? r === null && e.stateNode !== null && Kc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(a, e.type, e.stateNode) : If(a, r, e.memoizedProps));
				}
				break;
			case 27:
				ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), n !== null && r & 4 && Kc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (ml(t, e), _l(e), r & 512 && ($c || n === null || Wc(n, n.return)), e.flags & 32) {
					a = e.stateNode;
					try {
						Vt(a, "");
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (a = e.memoizedProps, Kc(e, a, n === null ? a : n.memoizedProps)), r & 1024 && (el = !0);
				break;
			case 6:
				if (ml(t, e), _l(e), r & 4) {
					if (e.stateNode === null) throw Error(i(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Z(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, a = hl, hl = gf(t.containerInfo), ml(t, e), hl = a, _l(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Z(e, e.return, t);
				}
				el && (el = !1, vl(e));
				break;
			case 4:
				r = hl, hl = gf(e.stateNode.containerInfo), ml(t, e), _l(e), hl = r;
				break;
			case 12:
				ml(t, e), _l(e);
				break;
			case 31:
				ml(t, e), _l(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 13:
				ml(t, e), _l(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && ($l = P()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 22:
				a = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = Qc, d = $c;
				if (Qc = u || a, $c = d || l, ml(t, e), $c = d, Qc = u, _l(e), r & 8192) a: for (t = e.stateNode, t._visibility = a ? t._visibility & -2 : t._visibility | 1, a && (n === null || l || Qc || $c || bl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, a) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = a ? "" : l.memoizedProps;
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								a ? $d(m, !0) : $d(l.stateNode, !1);
							} catch (e) {
								Z(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, pl(e, n))));
				break;
			case 19:
				ml(t, e), _l(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, pl(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: ml(t, e), _l(e);
		}
	}
	function _l(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (qc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(i(160));
				switch (n.tag) {
					case 27:
						var a = n.stateNode;
						Xc(e, Jc(e), a);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Vt(o, ""), n.flags &= -33), Xc(e, Jc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Yc(e, Jc(e), s);
						break;
					default: throw Error(i(161));
				}
			} catch (t) {
				Z(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function vl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			vl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function yl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) il(e, t.alternate, t), t = t.sibling;
	}
	function bl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Bc(4, t, t.return), bl(t);
					break;
				case 1:
					Wc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Hc(t, t.return, n), bl(t);
					break;
				case 27: pf(t.stateNode);
				case 26:
				case 5:
					Wc(t, t.return), bl(t);
					break;
				case 22:
					t.memoizedState === null && bl(t);
					break;
				case 30:
					bl(t);
					break;
				default: bl(t);
			}
			e = e.sibling;
		}
	}
	function xl(e, t, n) {
		for (n &&= !!(t.subtreeFlags & 8772), t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					xl(i, a, n), zc(4, a);
					break;
				case 1:
					if (xl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Z(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ga(c[i], s);
						} catch (e) {
							Z(r, r.return, e);
						}
					}
					n && o & 64 && Vc(a), Uc(a, a.return);
					break;
				case 27: Zc(a);
				case 26:
				case 5:
					xl(i, a, n), n && r === null && o & 4 && Gc(a), Uc(a, a.return);
					break;
				case 12:
					xl(i, a, n);
					break;
				case 31:
					xl(i, a, n), n && o & 4 && ul(i, a);
					break;
				case 13:
					xl(i, a, n), n && o & 4 && dl(i, a);
					break;
				case 22:
					a.memoizedState === null && xl(i, a, n), Uc(a, a.return);
					break;
				case 30: break;
				default: xl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Sl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ia(n));
	}
	function Cl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e));
	}
	function wl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) Tl(e, t, n, r), t = t.sibling;
	}
	function Tl(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				wl(e, t, n, r), i & 2048 && zc(9, t);
				break;
			case 1:
				wl(e, t, n, r);
				break;
			case 3:
				wl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e)));
				break;
			case 12:
				if (i & 2048) {
					wl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Z(t, t.return, e);
					}
				} else wl(e, t, n, r);
				break;
			case 31:
				wl(e, t, n, r);
				break;
			case 13:
				wl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? wl(e, t, n, r) : (a._visibility |= 2, El(e, t, n, r, !!(t.subtreeFlags & 10256) || !1)) : a._visibility & 2 ? wl(e, t, n, r) : Dl(e, t), i & 2048 && Sl(o, t);
				break;
			case 24:
				wl(e, t, n, r), i & 2048 && Cl(t.alternate, t);
				break;
			default: wl(e, t, n, r);
		}
	}
	function El(e, t, n, r, i) {
		for (i &&= !!(t.subtreeFlags & 10256) || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					El(a, o, s, c, i), zc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, El(a, o, s, c, i)) : u._visibility & 2 ? El(a, o, s, c, i) : Dl(a, o), i && l & 2048 && Sl(o.alternate, o);
					break;
				case 24:
					El(a, o, s, c, i), i && l & 2048 && Cl(o.alternate, o);
					break;
				default: El(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Dl(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Dl(n, r), i & 2048 && Sl(r.alternate, r);
					break;
				case 24:
					Dl(n, r), i & 2048 && Cl(r.alternate, r);
					break;
				default: Dl(n, r);
			}
			t = t.sibling;
		}
	}
	var Ol = 8192;
	function kl(e, t, n) {
		if (e.subtreeFlags & Ol) for (e = e.child; e !== null;) Al(e, t, n), e = e.sibling;
	}
	function Al(e, t, n) {
		switch (e.tag) {
			case 26:
				kl(e, t, n), e.flags & Ol && e.memoizedState !== null && Gf(n, hl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				kl(e, t, n);
				break;
			case 3:
			case 4:
				var r = hl;
				hl = gf(e.stateNode.containerInfo), kl(e, t, n), hl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = Ol, Ol = 16777216, kl(e, t, n), Ol = r) : kl(e, t, n));
				break;
			default: kl(e, t, n);
		}
	}
	function jl(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Ml(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nl = r, Fl(r, e);
			}
			jl(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Nl(e), e = e.sibling;
	}
	function Nl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Ml(e), e.flags & 2048 && Bc(9, e, e.return);
				break;
			case 3:
				Ml(e);
				break;
			case 12:
				Ml(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Pl(e)) : Ml(e);
				break;
			default: Ml(e);
		}
	}
	function Pl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				nl = r, Fl(r, e);
			}
			jl(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Bc(8, t, t.return), Pl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Pl(t));
					break;
				default: Pl(t);
			}
			e = e.sibling;
		}
	}
	function Fl(e, t) {
		for (; nl !== null;) {
			var n = nl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Bc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ia(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, nl = r;
			else a: for (n = e; nl !== null;) {
				r = nl;
				var i = r.sibling, a = r.return;
				if (al(r), r === n) {
					nl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, nl = i;
					break a;
				}
				nl = a;
			}
		}
	}
	var Il = {
		getCacheForType: function(e) {
			var t = Xi(na), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Xi(na).controller.signal;
		}
	}, Ll = typeof WeakMap == "function" ? WeakMap : Map, q = 0, Rl = null, J = null, Y = 0, X = 0, zl = null, Bl = !1, Vl = !1, Hl = !1, Ul = 0, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = null, Zl = null, Ql = !1, $l = 0, eu = 0, tu = Infinity, nu = null, ru = null, iu = 0, au = null, ou = null, su = 0, cu = 0, lu = null, uu = null, du = 0, fu = null;
	function pu() {
		return q & 2 && Y !== 0 ? Y & -Y : j.T === null ? at() : dd();
	}
	function mu() {
		if (Jl === 0) {
			if (!(Y & 536870912) || W) {
				var e = We;
				We <<= 1, !(We & 3932160) && (We = 262144), Jl = e;
			} else Jl = 536870912;
		}
		return e = Qa.current, e !== null && (e.flags |= 32), Jl;
	}
	function hu(e, t, n) {
		(e === Rl && (X === 2 || X === 9) || e.cancelPendingCommit !== null) && (Su(e, 0), yu(e, Y, Jl, !1)), Qe(e, n), q & 2 && e === Rl || (e === Rl && (!(q & 2) && (Kl |= n), Wl === 4 && yu(e, Y, Jl, !1)), rd(e));
	}
	function gu(e, t, n) {
		if (q & 6) throw Error(i(327));
		var r = !n && !(t & 127) && (t & e.expiredLanes) === 0 || Je(e, t), a = r ? Au(e, t) : Ou(e, t, !0), o = r;
		do {
			if (a === 0) {
				Vl && !r && yu(e, t, 0, !1);
				break;
			}
			if (n = e.current.alternate, o && !vu(n)) a = Ou(e, t, !1), o = !1;
			else {
				if (a === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							a = Xl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Su(c, s).flags |= 256), s = Ou(c, s, !1), s !== 2) {
								if (Hl && !l) {
									c.errorRecoveryDisabledLanes |= o, Kl |= o, a = 4;
									break a;
								}
								o = Zl, Zl = a, o !== null && (Zl === null ? Zl = o : Zl.push.apply(Zl, o));
							}
							a = s;
						}
						if (o = !1, a !== 2) continue;
					}
				}
				if (a === 1) {
					Su(e, 0), yu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = a, o) {
						case 0:
						case 1: throw Error(i(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							yu(r, t, Jl, !Bl);
							break a;
						case 2:
							Zl = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(i(329));
					}
					if ((t & 62914560) === t && (a = $l + 300 - P(), 10 < a)) {
						if (yu(r, t, Jl, !Bl), qe(r, 0, !0) !== 0) break a;
						su = t, r.timeoutHandle = Kd(_u.bind(null, r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Bl, o, "Throttled", -0, 0), a);
						break a;
					}
					_u(r, n, Zl, nu, Ql, t, Jl, Kl, Yl, Bl, o, null, -0, 0);
				}
				break;
			}
		} while (1);
		rd(e);
	}
	function _u(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Jt
			}, Al(t, a, d);
			var m = (a & 62914560) === a ? $l - P() : (a & 4194048) === a ? eu - P() : 0;
			if (m = qf(d, m), m !== null) {
				su = a, e.cancelPendingCommit = m(Lu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), yu(e, a, o, !l);
				return;
			}
		}
		Lu(e, t, a, n, r, i, o, s, c);
	}
	function vu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!_r(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function yu(e, t, n, r) {
		t &= ~ql, t &= ~Kl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - ze(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && et(e, n, t);
	}
	function bu() {
		return q & 6 ? !0 : (id(0, !1), !1);
	}
	function xu() {
		if (J !== null) {
			if (X === 0) var e = J.return;
			else e = J, Hi = Vi = null, To(e), Da = null, Oa = 0, e = J;
			for (; e !== null;) Rc(e.alternate, e), e = e.return;
			J = null;
		}
	}
	function Su(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), su = 0, xu(), Rl = e, J = n = ai(e.current, null), Y = t, X = 0, zl = null, Bl = !1, Vl = Je(e, t), Hl = !1, Yl = Jl = ql = Kl = Gl = Wl = 0, Zl = Xl = null, Ql = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - ze(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Ul = t, Yr(), n;
	}
	function Cu(e, t) {
		G = null, j.H = Fs, t === _a || t === ya ? (t = Ta(), X = 3) : t === va ? (t = Ta(), X = 4) : X = t === $s ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, zl = t, J === null && (Wl = 1, qs(e, pi(t, e.current)));
	}
	function wu() {
		var e = Qa.current;
		return e === null ? !0 : (Y & 4194048) === Y ? $a === null : (Y & 62914560) === Y || Y & 536870912 ? e === $a : !1;
	}
	function Tu() {
		var e = j.H;
		return j.H = Fs, e === null ? Fs : e;
	}
	function Eu() {
		var e = j.A;
		return j.A = Il, e;
	}
	function Du() {
		Wl = 4, Bl || (Y & 4194048) !== Y && Qa.current !== null || (Vl = !0), !(Gl & 134217727) && !(Kl & 134217727) || Rl === null || yu(Rl, Y, Jl, !1);
	}
	function Ou(e, t, n) {
		var r = q;
		q |= 2;
		var i = Tu(), a = Eu();
		(Rl !== e || Y !== t) && (nu = null, Su(e, t)), t = !1;
		var o = Wl;
		a: do
			try {
				if (X !== 0 && J !== null) {
					var s = J, c = zl;
					switch (X) {
						case 8:
							xu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Qa.current === null && (t = !0);
							var l = X;
							if (X = 0, zl = null, Pu(e, s, c, l), n && Vl) {
								o = 0;
								break a;
							}
							break;
						default: l = X, X = 0, zl = null, Pu(e, s, c, l);
					}
				}
				ku(), o = Wl;
				break;
			} catch (t) {
				Cu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Hi = Vi = null, q = r, j.H = i, j.A = a, J === null && (Rl = null, Y = 0, Yr()), o;
	}
	function ku() {
		for (; J !== null;) Mu(J);
	}
	function Au(e, t) {
		var n = q;
		q |= 2;
		var r = Tu(), a = Eu();
		Rl !== e || Y !== t ? (nu = null, tu = P() + 500, Su(e, t)) : Vl = Je(e, t);
		a: do
			try {
				if (X !== 0 && J !== null) {
					t = J;
					var o = zl;
					b: switch (X) {
						case 1:
							X = 0, zl = null, Pu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (xa(o)) {
								X = 0, zl = null, Nu(t);
								break;
							}
							t = function() {
								X !== 2 && X !== 9 || Rl !== e || (X = 7), rd(e);
							}, o.then(t, t);
							break a;
						case 3:
							X = 7;
							break a;
						case 4:
							X = 5;
							break a;
						case 7:
							xa(o) ? (X = 0, zl = null, Nu(t)) : (X = 0, zl = null, Pu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (J.tag) {
								case 26: s = J.memoizedState;
								case 5:
								case 27:
									var c = J;
									if (s ? Wf(s) : c.stateNode.complete) {
										X = 0, zl = null;
										var l = c.sibling;
										if (l !== null) J = l;
										else {
											var u = c.return;
											u === null ? J = null : (J = u, Fu(u));
										}
										break b;
									}
							}
							X = 0, zl = null, Pu(e, t, o, 5);
							break;
						case 6:
							X = 0, zl = null, Pu(e, t, o, 6);
							break;
						case 8:
							xu(), Wl = 6;
							break a;
						default: throw Error(i(462));
					}
				}
				ju();
				break;
			} catch (t) {
				Cu(e, t);
			}
		while (1);
		return Hi = Vi = null, j.H = r, j.A = a, q = n, J === null ? (Rl = null, Y = 0, Yr(), Wl) : 0;
	}
	function ju() {
		for (; J !== null && !Oe();) Mu(J);
	}
	function Mu(e) {
		var t = kc(e.alternate, e, Ul);
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : J = t;
	}
	function Nu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = pc(n, t, t.pendingProps, t.type, void 0, Y);
				break;
			case 11:
				t = pc(n, t, t.pendingProps, t.type.render, t.ref, Y);
				break;
			case 5: To(t);
			default: Rc(n, t), t = J = oi(t, Ul), t = kc(n, t, Ul);
		}
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : J = t;
	}
	function Pu(e, t, n, r) {
		Hi = Vi = null, To(t), Da = null, Oa = 0;
		var i = t.return;
		try {
			if (Qs(e, i, t, n, Y)) {
				Wl = 1, qs(e, pi(n, e.current)), J = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw J = i, t;
			Wl = 1, qs(e, pi(n, e.current)), J = null;
			return;
		}
		t.flags & 32768 ? (W || r === 1 ? e = !0 : Vl || Y & 536870912 ? e = !1 : (Bl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Iu(t, e)) : Fu(t);
	}
	function Fu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Iu(t, Bl);
				return;
			}
			e = t.return;
			var n = Ic(t.alternate, t, Ul);
			if (n !== null) {
				J = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				J = t;
				return;
			}
			J = t = e;
		} while (t !== null);
		Wl === 0 && (Wl = 5);
	}
	function Iu(e, t) {
		do {
			var n = Lc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, J = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				J = e;
				return;
			}
			J = e = n;
		} while (e !== null);
		Wl = 6, J = null;
	}
	function Lu(e, t, n, r, a, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Hu();
		while (iu !== 0);
		if (q & 6) throw Error(i(327));
		if (t !== null) {
			if (t === e.current) throw Error(i(177));
			if (o = t.lanes | t.childLanes, o |= Jr, $e(e, n, o, s, c, l), e === Rl && (J = Rl = null, Y = 0), ou = t, au = e, su = n, cu = o, lu = a, uu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Xu(I, function() {
				return Uu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = !!(t.flags & 13878), t.subtreeFlags & 13878 || r) {
				r = j.T, j.T = null, a = M.p, M.p = 2, s = q, q |= 4;
				try {
					rl(e, t, n);
				} finally {
					q = s, M.p = a, j.T = r;
				}
			}
			iu = 1, Ru(), zu(), Bu();
		}
	}
	function Ru() {
		if (iu === 1) {
			iu = 0;
			var e = au, t = ou, n = !!(t.flags & 13878);
			if (t.subtreeFlags & 13878 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = q;
				q |= 4;
				try {
					gl(t, e);
					var a = zd, o = Sr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && xr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Cr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = br(s, h), v = br(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!Rd, zd = Rd = null;
				} finally {
					q = i, M.p = r, j.T = n;
				}
			}
			e.current = t, iu = 2;
		}
	}
	function zu() {
		if (iu === 2) {
			iu = 0;
			var e = au, t = ou, n = !!(t.flags & 8772);
			if (t.subtreeFlags & 8772 || n) {
				n = j.T, j.T = null;
				var r = M.p;
				M.p = 2;
				var i = q;
				q |= 4;
				try {
					il(e, t.alternate, t);
				} finally {
					q = i, M.p = r, j.T = n;
				}
			}
			iu = 3;
		}
	}
	function Bu() {
		if (iu === 4 || iu === 3) {
			iu = 0, ke();
			var e = au, t = ou, n = su, r = uu;
			t.subtreeFlags & 10256 || t.flags & 10256 ? iu = 5 : (iu = 0, ou = au = null, Vu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (ru = null), it(n), t = t.stateNode, Le && typeof Le.onCommitFiberRoot == "function") try {
				Le.onCommitFiberRoot(Ie, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = j.T, i = M.p, M.p = 2, j.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					j.T = t, M.p = i;
				}
			}
			su & 3 && Hu(), rd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === fu ? du++ : (du = 0, fu = e) : du = 0, id(0, !1);
		}
	}
	function Vu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ia(t)));
	}
	function Hu() {
		return Ru(), zu(), Bu(), Uu();
	}
	function Uu() {
		if (iu !== 5) return !1;
		var e = au, t = cu;
		cu = 0;
		var n = it(su), r = j.T, a = M.p;
		try {
			M.p = 32 > n ? 32 : n, j.T = null, n = lu, lu = null;
			var o = au, s = su;
			if (iu = 0, ou = au = null, su = 0, q & 6) throw Error(i(331));
			var c = q;
			if (q |= 4, Nl(o.current), Tl(o, o.current, s, n), q = c, id(0, !1), Le && typeof Le.onPostCommitFiberRoot == "function") try {
				Le.onPostCommitFiberRoot(Ie, o);
			} catch {}
			return !0;
		} finally {
			M.p = a, j.T = r, Vu(e, t);
		}
	}
	function Wu(e, t, n) {
		t = pi(n, t), t = Ys(e.stateNode, t, 2), e = za(e, t, 2), e !== null && (Qe(e, 2), rd(e));
	}
	function Z(e, t, n) {
		if (e.tag === 3) Wu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Wu(t, e, n);
				break;
			}
			if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (ru === null || !ru.has(r))) {
					e = pi(n, e), n = Xs(2), r = za(t, n, 2), r !== null && (Zs(n, r, t, e), Qe(r, 2), rd(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Gu(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Ll();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Hl = !0, i.add(n), e = Ku.bind(null, e, t, n), t.then(e, e));
	}
	function Ku(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Rl === e && (Y & n) === n && (Wl === 4 || Wl === 3 && (Y & 62914560) === Y && 300 > P() - $l ? !(q & 2) && Su(e, 0) : ql |= n, Yl === Y && (Yl = 0)), rd(e);
	}
	function qu(e, t) {
		t === 0 && (t = Xe()), e = Qr(e, t), e !== null && (Qe(e, t), rd(e));
	}
	function Ju(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), qu(e, n);
	}
	function Yu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, a = e.memoizedState;
				a !== null && (n = a.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(i(314));
		}
		r !== null && r.delete(t), qu(e, n);
	}
	function Xu(e, t) {
		return Ee(e, t);
	}
	var Zu = null, Qu = null, $u = !1, ed = !1, td = !1, nd = 0;
	function rd(e) {
		e !== Qu && e.next === null && (Qu === null ? Zu = Qu = e : Qu = Qu.next = e), ed = !0, $u || ($u = !0, ud());
	}
	function id(e, t) {
		if (!td && ed) {
			td = !0;
			do
				for (var n = !1, r = Zu; r !== null;) {
					if (!t) {
						if (e !== 0) {
							var i = r.pendingLanes;
							if (i === 0) var a = 0;
							else {
								var o = r.suspendedLanes, s = r.pingedLanes;
								a = (1 << 31 - ze(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
							}
							a !== 0 && (n = !0, ld(r, a));
						} else a = Y, a = qe(r, r === Rl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Je(r, a) || (n = !0, ld(r, a));
					}
					r = r.next;
				}
			while (n);
			td = !1;
		}
	}
	function ad() {
		od();
	}
	function od() {
		ed = $u = !1;
		var e = 0;
		nd !== 0 && Gd() && (e = nd);
		for (var t = P(), n = null, r = Zu; r !== null;) {
			var i = r.next, a = sd(r, t);
			a === 0 ? (r.next = null, n === null ? Zu = i : n.next = i, i === null && (Qu = n)) : (n = r, (e !== 0 || a & 3) && (ed = !0)), r = i;
		}
		iu !== 0 && iu !== 5 || id(e, !1), nd !== 0 && (nd = 0);
	}
	function sd(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - ze(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = Ye(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = Rl, n = Y, n = qe(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (X === 2 || X === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && De(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Je(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && De(r), it(n)) {
				case 2:
				case 8:
					n = je;
					break;
				case 32:
					n = I;
					break;
				case 268435456:
					n = Ne;
					break;
				default: n = I;
			}
			return r = cd.bind(null, e), n = Ee(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && De(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function cd(e, t) {
		if (iu !== 0 && iu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Hu() && e.callbackNode !== n) return null;
		var r = Y;
		return r = qe(e, e === Rl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (gu(e, r, t), sd(e, P()), e.callbackNode != null && e.callbackNode === n ? cd.bind(null, e) : null);
	}
	function ld(e, t) {
		if (Hu()) return null;
		gu(e, t, !0);
	}
	function ud() {
		Yd(function() {
			q & 6 ? Ee(F, ad) : od();
		});
	}
	function dd() {
		if (nd === 0) {
			var e = sa;
			e === 0 && (e = Ue, Ue <<= 1, !(Ue & 261888) && (Ue = 256)), nd = e;
		}
		return nd;
	}
	function fd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : qt("" + e);
	}
	function pd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function md(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = fd((i[lt] || null).action), o = r.submitter;
			o && (t = (t = o[lt] || null) ? fd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new gn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (nd !== 0) {
								var e = o ? pd(i, o) : new FormData(i);
								xs(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? pd(i, o) : new FormData(i), xs(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var hd = 0; hd < Ur.length; hd++) {
		var gd = Ur[hd];
		Wr(gd.toLowerCase(), "on" + (gd[0].toUpperCase() + gd.slice(1)));
	}
	Wr(Fr, "onAnimationEnd"), Wr(Ir, "onAnimationIteration"), Wr(Lr, "onAnimationStart"), Wr("dblclick", "onDoubleClick"), Wr("focusin", "onFocus"), Wr("focusout", "onBlur"), Wr(Rr, "onTransitionRun"), Wr(zr, "onTransitionStart"), Wr(Br, "onTransitionCancel"), Wr(Vr, "onTransitionEnd"), L("onMouseEnter", ["mouseout", "mouseover"]), L("onMouseLeave", ["mouseout", "mouseover"]), L("onPointerEnter", ["pointerout", "pointerover"]), L("onPointerLeave", ["pointerout", "pointerover"]), wt("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), wt("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), wt("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), wt("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), wt("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), wt("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var _d = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_d));
	function yd(e, t) {
		t = !!(t & 4);
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[dt];
		n === void 0 && (n = t[dt] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Cd(t, e, 2, !1), n.add(r));
	}
	function bd(e, t, n) {
		var r = 0;
		t && (r |= 4), Cd(n, e, r, t);
	}
	var xd = "_reactListening" + Math.random().toString(36).slice(2);
	function Sd(e) {
		if (!e[xd]) {
			e[xd] = !0, St.forEach(function(t) {
				t !== "selectionchange" && (vd.has(t) || bd(t, !1, e), bd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[xd] || (t[xd] = !0, bd("selectionchange", !1, t));
		}
	}
	function Cd(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !an || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function wd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var s = r.tag;
			if (s === 3 || s === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (s === 4) for (s = r.return; s !== null;) {
					var l = s.tag;
					if ((l === 3 || l === 4) && s.stateNode.containerInfo === i) return;
					s = s.return;
				}
				for (; c !== null;) {
					if (s = _t(c), s === null) return;
					if (l = s.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = s;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		tn(function() {
			var r = a, i = Xt(n), s = [];
			a: {
				var c = Hr.get(e);
				if (c !== void 0) {
					var l = gn, u = e;
					switch (e) {
						case "keypress": if (dn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Pn;
							break;
						case "focusin":
							u = "focus", l = Tn;
							break;
						case "focusout":
							u = "blur", l = Tn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Tn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Cn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = wn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = In;
							break;
						case Fr:
						case Ir:
						case Lr:
							l = En;
							break;
						case Vr:
							l = Ln;
							break;
						case "scroll":
						case "scrollend":
							l = vn;
							break;
						case "wheel":
							l = Rn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Dn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Fn;
							break;
						case "toggle":
						case "beforetoggle": l = zn;
					}
					var d = !!(t & 4), f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = nn(m, p), g != null && d.push(Td(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), s.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Yt && (u = n.relatedTarget || n.fromElement) && (_t(u) || u[ut])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? _t(u) : null, u !== null && (f = o(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Cn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Fn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : yt(l), h = u == null ? c : yt(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, _t(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Dd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Od(s, c, l, d, !1), u !== null && f !== null && Od(s, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? yt(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = ar;
					else if ($n(c)) {
						if (or) v = hr;
						else {
							v = pr;
							var y = fr;
						}
					} else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Wt(r.elementType) && (v = ar) : v = mr;
					if (v &&= v(e, r)) {
						er(s, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && Lt(c, "number", c.value);
				}
				switch (y = r ? yt(r) : window, e) {
					case "focusin":
						($n(y) || y.contentEditable === "true") && (Tr = y, Er = r, Dr = null);
						break;
					case "focusout":
						Dr = Er = Tr = null;
						break;
					case "mousedown":
						Or = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Or = !1, kr(s, n, i);
						break;
					case "selectionchange": if (wr) break;
					case "keydown":
					case "keyup": kr(s, n, i);
				}
				var b;
				if (Vn) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else Yn ? qn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Wn && n.locale !== "ko" && (Yn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Yn && (b = un()) : (sn = i, cn = "value" in sn ? sn.value : sn.textContent, Yn = !0)), y = Ed(r, x), 0 < y.length && (x = new On(x, e, null, n, i), s.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Jn(n), b !== null && (x.data = b)))), (b = Un ? Xn(e, n) : Zn(e, n)) && (x = Ed(r, "onBeforeInput"), 0 < x.length && (y = new On("onBeforeInput", "beforeinput", null, n, i), s.push({
					event: y,
					listeners: x
				}), y.data = b)), md(s, e, r, n, i);
			}
			yd(s, t);
		});
	}
	function Td(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Ed(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = nn(e, n), i != null && r.unshift(Td(e, i, a)), i = nn(e, t), i != null && r.push(Td(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Dd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Od(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = nn(n, a), l != null && o.unshift(Td(n, l, c))) : i || (l = nn(n, a), l != null && o.push(Td(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var kd = /\r\n?/g, Ad = /\u0000|\uFFFD/g;
	function jd(e) {
		return (typeof e == "string" ? e : "" + e).replace(kd, "\n").replace(Ad, "");
	}
	function Md(e, t) {
		return t = jd(t), jd(e) === t;
	}
	function $(e, t, n, r, a, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Vt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Vt(e, "" + r);
				break;
			case "className":
				z(e, "class", r);
				break;
			case "tabIndex":
				z(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				z(e, n, r);
				break;
			case "style":
				U(e, r, o);
				break;
			case "data": if (t !== "object") {
				z(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href") || r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = qt("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				}
				if (typeof o == "function" && (n === "formAction" ? (t !== "input" && $(e, t, "name", a.name, a, null), $(e, t, "formEncType", a.formEncType, a, null), $(e, t, "formMethod", a.formMethod, a, null), $(e, t, "formTarget", a.formTarget, a, null)) : ($(e, t, "encType", a.encType, a, null), $(e, t, "method", a.method, a, null), $(e, t, "target", a.target, a, null))), r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = qt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = qt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), Ot(e, "popover", r);
				break;
			case "xlinkActuate":
				B(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				B(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				B(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				B(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				B(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				B(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				B(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				B(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				B(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ot(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Gt.get(n) || n, Ot(e, n, r));
		}
	}
	function Nd(e, t, n, r, a, o) {
		switch (n) {
			case "style":
				U(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(i(61));
					if (n = r.__html, n != null) {
						if (a.children != null) throw Error(i(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Vt(e, r) : (typeof r == "number" || typeof r == "bigint") && Vt(e, "" + r);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!Ct.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (a = n.endsWith("Capture"), t = n.slice(2, a ? n.length - 7 : void 0), o = e[lt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, a), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, a);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ot(e, n, r);
			}
		}
	}
	function Pd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, a = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							a = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(i(137, t));
						default: $(e, t, o, s, n, null);
					}
				}
				a && $(e, t, "srcSet", n.srcSet, n, null), r && $(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = a = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							a = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(i(137, t));
							break;
						default: $(e, t, r, d, n, null);
					}
				}
				It(e, o, c, l, u, s, a, !1);
				return;
			case "select":
				for (a in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(a) && (c = n[a], c != null)) switch (a) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: $(e, t, a, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Rt(e, !!r, n, !0) : Rt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = a = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						a = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(i(91));
						break;
					default: $(e, t, s, c, n, null);
				}
				Bt(e, r, a, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: $(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < _d.length; r++) Q(_d[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(i(137, t));
					default: $(e, t, u, r, n, null);
				}
				return;
			default: if (Wt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && $(e, t, c, r, n, null));
	}
	function Fd(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var a = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || $(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							a = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(i(137, t));
							break;
						default: m !== f && $(e, t, p, m, r, f);
					}
				}
				Ft(e, s, c, l, u, d, o, a);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || $(e, t, o, null, r, l);
				}
				for (a in r) if (o = r[a], l = n[a], r.hasOwnProperty(a) && (o != null || l != null)) switch (a) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && $(e, t, a, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Rt(e, !!n, n ? [] : "", !1) : Rt(e, !!n, t, !0)) : Rt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (a = n[c], n.hasOwnProperty(c) && a != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: $(e, t, c, null, r, a);
				}
				for (s in r) if (a = r[s], o = n[s], r.hasOwnProperty(s) && (a != null || o != null)) switch (s) {
					case "value":
						p = a;
						break;
					case "defaultValue":
						m = a;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (a != null) throw Error(i(91));
						break;
					default: a !== o && $(e, t, s, a, r, o);
				}
				zt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: $(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: $(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && $(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(i(137, t));
						break;
					default: $(e, t, u, p, r, m);
				}
				return;
			default: if (Wt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && $(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || $(e, t, f, p, r, m);
	}
	function Id(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Ld() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Id(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Id(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var Rd = null, zd = null;
	function Bd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Vd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Hd(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Ud(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Wd = null;
	function Gd() {
		var e = window.event;
		return e && e.type === "popstate" ? e !== Wd && (Wd = e, !0) : (Wd = null, !1);
	}
	var Kd = typeof setTimeout == "function" ? setTimeout : void 0, qd = typeof clearTimeout == "function" ? clearTimeout : void 0, Jd = typeof Promise == "function" ? Promise : void 0, Yd = typeof queueMicrotask == "function" ? queueMicrotask : Jd === void 0 ? Kd : function(e) {
		return Jd.resolve(null).then(e).catch(Xd);
	};
	function Xd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Zd(e) {
		return e === "head";
	}
	function Qd(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) {
				if (n = i.data, n === "/$" || n === "/&") {
					if (r === 0) {
						e.removeChild(i), Np(t);
						return;
					}
					r--;
				} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
				else if (n === "html") pf(e.ownerDocument.documentElement);
				else if (n === "head") {
					n = e.ownerDocument.head, pf(n);
					for (var a = n.firstChild; a;) {
						var o = a.nextSibling, s = a.nodeName;
						a[ht] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
					}
				} else n === "body" && pf(e.ownerDocument.body);
			}
			n = i;
		} while (n);
		Np(t);
	}
	function $d(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) {
				if (n = r.data, n === "/$") {
					if (e === 0) break;
					e--;
				} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			}
			n = r;
		} while (n);
	}
	function ef(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					ef(n), gt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function tf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) {
				if (t === "input" && e.type === "hidden") {
					var a = i.name == null ? null : "" + i.name;
					if (i.type === "hidden" && e.getAttribute("name") === a) return e;
				} else return e;
			} else if (!e[ht]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = cf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function nf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function rf(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function of(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function sf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function cf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var lf = null;
	function uf(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return cf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function df(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function ff(e, t, n) {
		switch (t = Bd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(i(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(i(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(i(454));
				return e;
			default: throw Error(i(451));
		}
	}
	function pf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		gt(e);
	}
	var mf = /* @__PURE__ */ new Map(), hf = /* @__PURE__ */ new Set();
	function gf(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var _f = M.d;
	M.d = {
		f: vf,
		r: yf,
		D: Sf,
		C: Cf,
		L: wf,
		m: Tf,
		X: Df,
		S: Ef,
		M: Of
	};
	function vf() {
		var e = _f.f(), t = bu();
		return e || t;
	}
	function yf(e) {
		var t = vt(e);
		t !== null && t.tag === 5 && t.type === "form" ? Cs(t) : _f.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Pt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), hf.has(i) || (hf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Pd(t, "link", e), xt(t), r.head.appendChild(t)));
		}
	}
	function Sf(e) {
		_f.D(e), xf("dns-prefetch", e, null);
	}
	function Cf(e, t) {
		_f.C(e, t), xf("preconnect", e, t);
	}
	function wf(e, t, n) {
		_f.L(e, t, n);
		var r = bf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Pt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Pt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Pt(n.imageSizes) + "\"]")) : i += "[href=\"" + Pt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			mf.has(a) || (e = f({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), mf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Pd(t, "link", e), xt(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		_f.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Pt(r) + "\"][href=\"" + Pt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!mf.has(a) && (e = f({
				rel: "modulepreload",
				href: e
			}, t), mf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Pd(r, "link", e), xt(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		_f.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = bt(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = f({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = mf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					xt(c), Pd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Df(e, t) {
		_f.X(e, t);
		var n = bf;
		if (n && e) {
			var r = bt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), xt(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Of(e, t) {
		_f.M(e, t);
		var n = bf;
		if (n && e) {
			var r = bt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = f({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = mf.get(i)) && zf(e, t), a = n.createElement("script"), xt(a), Pd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var a = (a = fe.current) ? gf(a) : null;
		if (!a) throw Error(i(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = bt(a).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var o = bt(a).hoistableStyles, s = o.get(e);
					if (s || (a = a.ownerDocument || a, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = a.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), mf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, mf.set(e, n), o || Nf(a, e, n, s.state))), t && r === null) throw Error(i(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(i(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = bt(a).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(i(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + Pt(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return f({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Pd(t, "link", n), xt(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Pt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Pt(n.href) + "\"]");
				if (r) return t.instance = r, xt(r), r;
				var a = f({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), xt(r), Pd(r, "style", a), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				a = Af(n.href);
				var o = e.querySelector(jf(a));
				if (o) return t.state.loading |= 4, t.instance = o, xt(o), o;
				r = Mf(n), (a = mf.get(a)) && Rf(r, a), o = (e.ownerDocument || e).createElement("link"), xt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Pd(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (a = e.querySelector(Ff(o))) ? (t.instance = a, xt(a), a) : (r = n, (a = mf.get(o)) && (r = f({}, n), zf(r, a)), e = e.ownerDocument || e, a = e.createElement("script"), xt(a), Pd(a, "link", r), e.head.appendChild(a), t.instance = a);
			case "void": return null;
			default: throw Error(i(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Rf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Bf = null;
	function Vf(e, t, n) {
		if (Bf === null) {
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[ht] || a[ct] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, xt(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement("link"), xt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Pd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Kf = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Kf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: C,
		Provider: null,
		Consumer: null,
		_currentValue: ae,
		_currentValue2: ae,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ze(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ze(0), this.hiddenUpdates = Ze(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ri(3, null, null, t), e.current = a, a.stateNode = e, t = ra(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ia(a), e;
	}
	function tp(e) {
		return e ? (e = ti, e) : ti;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ra(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = za(e, r, t), n !== null && (hu(n, e, t), Ba(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Qr(e, 67108864);
			t !== null && hu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = pu();
			t = rt(t);
			var n = Qr(e, t);
			n !== null && hu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 2, up(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = j.T;
		j.T = null;
		var a = M.p;
		try {
			M.p = 8, up(e, t, n, r);
		} finally {
			M.p = a, j.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) wd(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = vt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = Ke(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - ze(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									rd(a), !(q & 6) && (tu = P() + 500, id(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Qr(a, 2), s !== null && hu(s, a, 2), bu(), ip(a, 2);
					}
					if (a = dp(r), a === null && wd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else wd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = Xt(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = _t(e), e !== null) {
			var t = o(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = s(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
		switch (e) {
			case "beforetoggle":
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
			case "toggle":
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
			case "selectstart": return 2;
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
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ae()) {
				case F: return 2;
				case je: return 8;
				case I:
				case Me: return 32;
				case Ne: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = vt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = _t(e.target);
		if (t !== null) {
			var n = o(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = s(n), t !== null) {
						e.blockedOn = t, ot(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, ot(e.priority, function() {
							op(n);
						});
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
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Yt = r, n.target.dispatchEvent(r), Yt = null;
			} else return t = vt(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, n) {
		e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = vt(n);
				a !== null && (e.splice(t, 3), t -= 3, xs(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[lt] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[lt] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(i(409));
		var n = t.current;
		np(n, pu(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), bu(), t[ut] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = at();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = n.version;
	if (Lp !== "19.2.9") throw Error(i(527, Lp, "19.2.9"));
	M.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
		return e = u(t), e = e === null ? null : d(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.9",
		rendererPackageName: "react-dom",
		currentDispatcherRef: j,
		reconcilerVersion: "19.2.9"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Ie = zp.inject(Rp), Le = zp;
		} catch {}
	}
	e.createRoot = function(e, t) {
		if (!a(e)) throw Error(i(299));
		var n = !1, r = "", o = Ws, s = Gs, c = Ks;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (o = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, o, s, c, Pp), e[ut] = t.current, Sd(e), new Fp(t);
	};
})), x = /* @__PURE__ */ o(((e, t) => {
	function n() {
		if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == "function") try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = b();
})), S = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), C = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), w = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), T = (e) => {
	let t = w(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, E = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, D = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, O = (0, h.createContext)({}), ee = () => (0, h.useContext)(O), te = (0, h.forwardRef)(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: a, iconNode: o, ...s }, c) => {
	let { size: l = 24, strokeWidth: u = 2, absoluteStrokeWidth: d = !1, color: f = "currentColor", className: p = "" } = ee() ?? {}, m = r ?? d ? Number(n ?? u) * 24 / Number(t ?? l) : n ?? u;
	return (0, h.createElement)("svg", {
		ref: c,
		...E,
		width: t ?? l ?? E.width,
		height: t ?? l ?? E.height,
		stroke: e ?? f,
		strokeWidth: m,
		className: S("lucide", p, i),
		...!a && !D(s) && { "aria-hidden": "true" },
		...s
	}, [...o.map(([e, t]) => (0, h.createElement)(e, t)), ...Array.isArray(a) ? a : [a]]);
}), k = (e, t) => {
	let n = (0, h.forwardRef)(({ className: n, ...r }, i) => (0, h.createElement)(te, {
		ref: i,
		iconNode: t,
		className: S(`lucide-${C(T(e))}`, `lucide-${e}`, n),
		...r
	}));
	return n.displayName = T(e), n;
}, ne = k("activity", [["path", {
	d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
	key: "169zse"
}]]), A = k("ban", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M4.929 4.929 19.07 19.071",
	key: "196cmz"
}]]), re = k("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), ie = k("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), j = k("clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}]]), M = k("cloud-rain", [
	["path", {
		d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
		key: "1pljnt"
	}],
	["path", {
		d: "M16 14v6",
		key: "1j4efv"
	}],
	["path", {
		d: "M8 14v6",
		key: "17c4r9"
	}],
	["path", {
		d: "M12 16v6",
		key: "c8a4gj"
	}]
]), ae = k("crosshair", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "22",
		x2: "18",
		y1: "12",
		y2: "12",
		key: "l9bcsi"
	}],
	["line", {
		x1: "6",
		x2: "2",
		y1: "12",
		y2: "12",
		key: "13hhkx"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "6",
		y2: "2",
		key: "10w3f3"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "22",
		y2: "18",
		key: "15g9kq"
	}]
]), oe = k("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]), se = k("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]), ce = k("funnel", [["path", {
	d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
	key: "sc7q7i"
}]]), le = k("key-round", [["path", {
	d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
	key: "1s6t7t"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "w0ekpg"
}]]), N = k("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), ue = k("message-square", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}]]), de = k("plug-zap", [
	["path", {
		d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z",
		key: "goz73y"
	}],
	["path", {
		d: "m2 22 3-3",
		key: "19mgm9"
	}],
	["path", {
		d: "M7.5 13.5 10 11",
		key: "7xgeeb"
	}],
	["path", {
		d: "M10.5 16.5 13 14",
		key: "10btkg"
	}],
	["path", {
		d: "m18 3-4 4h6l-4 4",
		key: "16psg9"
	}]
]), fe = k("puzzle", [["path", {
	d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
	key: "w46dr5"
}]]), pe = k("radio", [
	["path", {
		d: "M16.247 7.761a6 6 0 0 1 0 8.478",
		key: "1fwjs5"
	}],
	["path", {
		d: "M19.075 4.933a10 10 0 0 1 0 14.134",
		key: "ehdyv1"
	}],
	["path", {
		d: "M4.925 19.067a10 10 0 0 1 0-14.134",
		key: "1q22gi"
	}],
	["path", {
		d: "M7.753 16.239a6 6 0 0 1 0-8.478",
		key: "r2q7qm"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]), me = k("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]), he = k("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]), ge = k("scroll-text", [
	["path", {
		d: "M15 12h-5",
		key: "r7krc0"
	}],
	["path", {
		d: "M15 8h-5",
		key: "1khuty"
	}],
	["path", {
		d: "M19 17V5a2 2 0 0 0-2-2H4",
		key: "zz82l3"
	}],
	["path", {
		d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3",
		key: "1ph1d7"
	}]
]), _e = k("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]), ve = k("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]), ye = k("server", [
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "2",
		rx: "2",
		ry: "2",
		key: "ngkwjq"
	}],
	["rect", {
		width: "20",
		height: "8",
		x: "2",
		y: "14",
		rx: "2",
		ry: "2",
		key: "iecqi9"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "6",
		y2: "6",
		key: "16zg32"
	}],
	["line", {
		x1: "6",
		x2: "6.01",
		y1: "18",
		y2: "18",
		key: "nzw8ys"
	}]
]), be = k("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]), xe = k("shield-alert", [
	["path", {
		d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
		key: "oel41y"
	}],
	["path", {
		d: "M12 8v4",
		key: "1got3b"
	}],
	["path", {
		d: "M12 16h.01",
		key: "1drbdi"
	}]
]), Se = k("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), Ce = k("shield", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}]]), we = k("terminal", [["path", {
	d: "M12 19h8",
	key: "baeox8"
}], ["path", {
	d: "m4 17 6-6-6-6",
	key: "1yngyt"
}]]), Te = k("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]), Ee = k("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]), De = k("users", [
	["path", {
		d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
		key: "1yyitq"
	}],
	["path", {
		d: "M16 3.128a4 4 0 0 1 0 7.744",
		key: "16gr8j"
	}],
	["path", {
		d: "M22 21v-2a4 4 0 0 0-3-3.87",
		key: "kshegd"
	}],
	["circle", {
		cx: "9",
		cy: "7",
		r: "4",
		key: "nufk8"
	}]
]), Oe = k("wrench", [["path", {
	d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
	key: "1ngwbx"
}]]), ke = k("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), P = x(), Ae = "rust-admin", F = f(Ae);
async function je(e) {
	let t = await e;
	if (t && typeof t == "object" && "success" in t && t.success === !1) throw Error(t.error || "Ошибка запроса");
	return t;
}
var I = (e) => `/servers/${encodeURIComponent(e)}`;
async function Me(e) {
	let t = await je(e);
	return {
		sent: String(t.sent ?? ""),
		transport: String(t.transport ?? "rcon"),
		output: String(t.output ?? "")
	};
}
async function Ne(e) {
	return je(F.get(`${I(e)}/info`));
}
async function Pe(e, t) {
	return (await je(F.put(`${I(e)}/settings`, t))).settings;
}
async function Fe(e) {
	return (await je(F.get(`${I(e)}/transport`))).transport;
}
async function Ie(e) {
	let t = await je(F.post(`${I(e)}/rcon-test`, {}));
	return {
		host: String(t.host ?? ""),
		port: Number(t.port ?? 0),
		source: String(t.source ?? ""),
		sourceLabel: String(t.sourceLabel ?? t.source ?? ""),
		latencyMs: Number(t.latencyMs ?? 0),
		output: String(t.output ?? ""),
		serverInfo: t.serverInfo ?? null
	};
}
async function Le(e) {
	let t = await je(F.post(`${I(e)}/rcon/connect`, {}));
	return {
		available: !!t.available,
		reason: t.reason ?? null,
		connection: t.connection,
		transport: t.transport
	};
}
async function Re(e) {
	return (await je(F.post(`${I(e)}/rcon/disconnect`, {}))).connection;
}
async function ze(e) {
	let t = await je(F.get(`${I(e)}/console/history`));
	return {
		lines: Array.isArray(t.lines) ? t.lines : [],
		chats: Array.isArray(t.chats) ? t.chats : [],
		connection: t.connection
	};
}
async function Be(e) {
	let t = await je(F.get(`${I(e)}/serverinfo`));
	return {
		info: t.info,
		oxide: t.oxide === void 0 ? null : t.oxide,
		oxideVersion: t.oxideVersion ?? null,
		connection: t.connection,
		fetchedAt: String(t.fetchedAt ?? (/* @__PURE__ */ new Date()).toISOString())
	};
}
async function Ve(e) {
	let t = await je(F.get(`${I(e)}/players`));
	return Array.isArray(t.players) ? t.players : [];
}
async function He(e, t) {
	let n = await je(F.post(`${I(e)}/players/enrichment`, { players: t })), r = n && typeof n.players == "object" && n.players ? n.players : {}, i = {};
	for (let [e, t] of Object.entries(r)) {
		let n = t?.ban, r = n?.status === "banned" || n?.status === "clean" ? n.status : "unknown", a = Array.isArray(n?.items) ? n.items.filter((e) => e && typeof e == "object").map((e) => ({
			project: String(e.project ?? ""),
			reason: String(e.reason ?? "Причина не указана"),
			status: "active",
			date: String(e.date ?? "")
		})) : [];
		i[e] = {
			geo: t?.geo && typeof t.geo == "object" ? t.geo : null,
			ban: {
				status: r,
				items: a
			}
		};
	}
	return {
		players: i,
		pending: Math.max(0, Number(n?.pending) || 0),
		error: n?.error ?? null,
		banError: n?.banError ?? null,
		checkedAt: String(n?.checkedAt ?? (/* @__PURE__ */ new Date()).toISOString())
	};
}
async function Ue(e, t = {}) {
	let n = await je(F.post(`${I(e)}/refresh-players`, t.silent ? { silent: !0 } : {}));
	return {
		players: Array.isArray(n.players) ? n.players : [],
		count: Number(n.count ?? 0)
	};
}
async function We(e) {
	let t = await je(F.get(`${I(e)}/bans`));
	return Array.isArray(t.bans) ? t.bans : [];
}
async function Ge(e, t) {
	return Me(F.post(`${I(e)}/command`, { command: t }));
}
async function Ke(e, t) {
	return Me(F.post(`${I(e)}/say`, { message: t }));
}
async function qe(e, t) {
	return Me(F.post(`${I(e)}/kick`, t));
}
async function Je(e, t) {
	return Me(F.post(`${I(e)}/ban`, t));
}
async function Ye(e, t) {
	return Me(F.post(`${I(e)}/tempban`, t));
}
async function Xe(e, t) {
	return Me(F.post(`${I(e)}/unban`, { steamId: t }));
}
async function Ze(e, t, n) {
	let r = await je(F.post(`${I(e)}/mute`, {
		steamId: t,
		muted: n
	}));
	return {
		sent: String(r.sent ?? ""),
		transport: String(r.transport ?? "rcon"),
		output: String(r.output ?? ""),
		muted: !!r.muted
	};
}
async function Qe(e) {
	return Me(F.post(`${I(e)}/save`, {}));
}
async function $e(e) {
	return Me(F.post(`${I(e)}/writecfg`, {}));
}
async function et(e, t) {
	let n = await je(F.post(`${I(e)}/restart`, { seconds: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		seconds: Number(n.seconds ?? t)
	};
}
async function tt(e, t, n) {
	let r = { time: t };
	return n != null && (r.progress = n), Me(F.post(`${I(e)}/time`, r));
}
async function nt(e, t, n) {
	return Me(F.post(`${I(e)}/weather`, {
		type: t,
		value: n
	}));
}
async function rt(e, t, n) {
	return Me(F.post(`${I(e)}/cvar`, {
		cvar: t,
		value: String(n)
	}));
}
async function it(e) {
	let t = await je(F.get(`${I(e)}/oxide/plugins`));
	return {
		oxide: !!t.oxide,
		plugins: Array.isArray(t.plugins) ? t.plugins : [],
		raw: t.raw ?? null
	};
}
async function at(e) {
	let t = await je(F.get(`${I(e)}/oxide/permissions`));
	return {
		oxide: !!t.oxide,
		groups: Array.isArray(t.groups) ? t.groups : [],
		permissions: Array.isArray(t.permissions) ? t.permissions : [],
		raw: t.raw ?? null
	};
}
async function ot(e, t) {
	let n = await je(F.post(`${I(e)}/oxide/reload`, { name: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		name: String(n.name ?? t)
	};
}
async function st(e, t) {
	let n = await je(F.post(`${I(e)}/oxide/load`, { name: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		name: String(n.name ?? t)
	};
}
async function ct(e, t) {
	let n = await je(F.post(`${I(e)}/oxide/unload`, { name: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		name: String(n.name ?? t)
	};
}
async function lt(e, t) {
	return Me(F.post(`${I(e)}/oxide/permission`, t));
}
async function ut(e, t, n) {
	return Me(F.post(`${I(e)}/oxide/group`, {
		op: t,
		name: n
	}));
}
async function dt(e, t) {
	return Me(F.post(`${I(e)}/oxide/usergroup`, t));
}
function ft(e, t) {
	let n = (e) => String(e ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
	return `${n(e)}|${n(t)}`;
}
function pt(e, t) {
	let n = (e) => {
		let [t] = String(e ?? "").trim().replace(/^v/i, "").split("+"), [n, ...r] = t.split("-");
		return {
			nums: (n || "").split(/[._ ]+/).filter(Boolean).map((e) => {
				let t = e.match(/^(\d+)/);
				return t ? Number.parseInt(t[1], 10) : 0;
			}),
			pre: r.join("-").toLowerCase()
		};
	}, r = n(e), i = n(t), a = Math.max(r.nums.length, i.nums.length);
	for (let e = 0; e < a; e += 1) {
		let t = r.nums[e] ?? 0, n = i.nums[e] ?? 0;
		if (t !== n) return t > n ? 1 : -1;
	}
	return r.pre === i.pre ? 0 : r.pre ? i.pre && r.pre > i.pre ? 1 : -1 : 1;
}
function mt(e, t) {
	let n = String(e ?? "").trim(), r = String(t ?? "").trim();
	return !n || !r || !/\d/.test(n) || !/\d/.test(r) ? !1 : pt(n, r) > 0;
}
function ht(e) {
	let t = e?.progress;
	return {
		configured: !!e?.configured,
		checkedAt: e?.checkedAt ?? null,
		stale: !!e?.stale,
		running: !!e?.running,
		progress: t && typeof t == "object" ? {
			done: Math.max(0, Number(t.done) || 0),
			total: Math.max(0, Number(t.total) || 0)
		} : null,
		error: e?.error ?? null,
		entries: Array.isArray(e?.entries) ? e.entries : []
	};
}
async function gt(e) {
	return ht(await je(F.get(`${I(e)}/oxide/updates`)));
}
async function _t(e) {
	return ht(await je(F.post(`${I(e)}/oxide/check-updates`, {})));
}
function vt(e, t) {
	let n = new URLSearchParams();
	return e.user && n.set("user", e.user), e.action && n.set("action", e.action), e.search && n.set("search", e.search), e.from && n.set("from", e.from), e.to && n.set("to", e.to), t && (n.set("page", String(e.page ?? 1)), n.set("pageSize", String(e.pageSize ?? 20))), n;
}
async function yt(e, t = {}) {
	let n = vt(t, !0).toString(), r = await je(F.get(`${I(e)}/actions?${n}`));
	return {
		actions: Array.isArray(r.actions) ? r.actions : [],
		total: Number(r.total ?? 0),
		page: Number(r.page ?? 1),
		pageSize: Number(r.pageSize ?? 20),
		users: Array.isArray(r.users) ? r.users : []
	};
}
function bt(e, t = {}) {
	let n = vt(t, !1).toString();
	return `/api/plugins/${Ae}${I(e)}/actions.csv?${n}`;
}
var xt = `plugin:${Ae}:`;
function St(e, t) {
	switch (e) {
		case "changed": return {
			type: "changed",
			kinds: Array.isArray(t?.kinds) ? t.kinds.map(String) : []
		};
		case "console": {
			let e = String(t?.ts ?? (/* @__PURE__ */ new Date()).toISOString());
			return {
				type: "console",
				lines: (Array.isArray(t?.lines) ? t.lines : t?.line == null ? [] : [{
					line: t.line,
					ts: e
				}]).map((t) => ({
					line: String(t?.line ?? ""),
					ts: String(t?.ts ?? e)
				})).filter((e) => e.line.length > 0)
			};
		}
		case "chat": return {
			type: "chat",
			chat: {
				channel: Number(t?.chat?.channel ?? 0),
				message: String(t?.chat?.message ?? ""),
				userId: String(t?.chat?.userId ?? ""),
				username: String(t?.chat?.username ?? ""),
				color: t?.chat?.color == null ? null : String(t.chat.color),
				time: t?.chat?.time == null ? null : Number(t.chat.time),
				ts: t?.chat?.ts ?? t?.ts ?? (/* @__PURE__ */ new Date()).toISOString()
			}
		};
		case "connection": return {
			type: "connection",
			connection: {
				connected: !!t?.connection?.connected,
				connecting: !!t?.connection?.connecting,
				host: t?.connection?.host ?? null,
				port: t?.connection?.port ?? null,
				source: t?.connection?.source ?? null,
				lastError: t?.connection?.lastError ?? null
			}
		};
		case "command-sent": return {
			type: "command-sent",
			command: String(t?.command ?? "")
		};
		case "player-kicked": return {
			type: "player-kicked",
			steamId: String(t?.steamId ?? "")
		};
		case "player-banned": return {
			type: "player-banned",
			steamId: String(t?.steamId ?? ""),
			days: t?.days == null ? null : Number(t.days)
		};
		case "player-unbanned": return {
			type: "player-unbanned",
			steamId: String(t?.steamId ?? "")
		};
		case "player-muted": return {
			type: "player-muted",
			steamId: String(t?.steamId ?? ""),
			muted: !!t?.muted
		};
		case "server-action": return {
			type: "server-action",
			action: String(t?.action ?? "")
		};
		default: return {
			type: "other",
			event: e,
			data: t
		};
	}
}
function Ct(e, t, n) {
	let r = !1, i = null, a = null, o = 0, s = () => {
		if (r) return;
		try {
			i?.close();
		} catch {}
		i = null;
		let e = Math.min(3e4, 1e3 * 1.6 ** Math.min(o, 8));
		o += 1, a && clearTimeout(a), a = setTimeout(c, e);
	}, c = () => {
		if (r) return;
		let a;
		try {
			a = `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}/ws`;
		} catch {
			return;
		}
		let c;
		try {
			c = new WebSocket(a);
		} catch {
			s();
			return;
		}
		i = c, c.onopen = () => {
			r || i !== c || (o = 0, n?.(!0));
		}, c.onmessage = (n) => {
			if (!(r || i !== c)) try {
				let r = JSON.parse(String(n.data)), i = typeof r?.type == "string" ? r.type : "";
				if (!i.startsWith(xt)) return;
				let a = r.data ?? {};
				if (a.serverId && String(a.serverId) !== e || !a.serverId) return;
				t(St(i.slice(xt.length), a));
			} catch {}
		};
		let l = () => {
			r || i !== c || (n?.(!1), s());
		};
		c.onclose = l, c.onerror = l;
	};
	return c(), () => {
		r = !0, a && clearTimeout(a), a = null;
		try {
			i?.close();
		} catch {}
		i = null;
	};
}
// ../node_modules/react/cjs/react-jsx-runtime.production.js
var wt = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), L = (/* @__PURE__ */ o(((e, t) => {
	t.exports = wt();
})))(), Tt = "text-muted-foreground", Et = (...e) => e.filter(Boolean).join(" ");
function R({ variant: e = "default", size: t = "default", className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ (0, L.jsx)("button", {
		type: r,
		className: Et("inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring whitespace-nowrap", {
			default: "h-9 px-4 py-2 text-sm",
			sm: "h-7 rounded-md px-2.5 text-xs",
			xs: "h-6 rounded px-2 text-[11px]"
		}[t], {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			outline: "border border-border bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			danger: "border border-red-800/60 bg-red-950/40 text-red-300 hover:bg-red-900/40"
		}[e], n),
		...i
	});
}
function Dt({ className: e, children: t }) {
	return /* @__PURE__ */ (0, L.jsx)("div", {
		className: Et("rounded-lg border border-border bg-card p-4", e),
		children: t
	});
}
function Ot({ children: e }) {
	return /* @__PURE__ */ (0, L.jsx)("h3", {
		className: "text-sm font-semibold mb-3",
		children: e
	});
}
function z({ tone: e = "zinc", title: t, children: n }) {
	return /* @__PURE__ */ (0, L.jsx)("span", {
		title: t,
		className: Et("inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium", {
			zinc: "border-zinc-700/60 bg-zinc-800/60 text-zinc-300",
			green: "border-emerald-700/50 bg-emerald-950/40 text-emerald-300",
			red: "border-red-700/50 bg-red-950/40 text-red-300",
			amber: "border-amber-700/50 bg-amber-950/40 text-amber-300",
			blue: "border-sky-700/50 bg-sky-950/40 text-sky-300",
			purple: "border-purple-700/50 bg-purple-950/40 text-purple-300"
		}[e]),
		children: n
	});
}
function B(e) {
	return /* @__PURE__ */ (0, L.jsx)("input", {
		...e,
		className: Et("flex h-9 w-full rounded-md border border-border bg-transparent px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50", e.className)
	});
}
function kt({ value: e, onValueChange: t, placeholder: n, children: r, className: i, disabled: a }) {
	return /* @__PURE__ */ (0, L.jsxs)("select", {
		disabled: a,
		className: Et("flex h-9 w-full items-center rounded-md border border-border bg-transparent px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50", i),
		value: e || "",
		onChange: (e) => t(e.target.value),
		children: [/* @__PURE__ */ (0, L.jsx)("option", {
			value: "",
			disabled: !0,
			children: n ?? "Выберите…"
		}), r]
	});
}
function At({ value: e, children: t }) {
	return /* @__PURE__ */ (0, L.jsx)("option", {
		value: e,
		className: "bg-popover text-popover-foreground",
		children: t
	});
}
function jt({ className: e }) {
	return /* @__PURE__ */ (0, L.jsx)("div", { className: Et("animate-pulse rounded-md bg-muted", e) });
}
function Mt({ label: e, value: t, sub: n }) {
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "rounded-lg border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, L.jsx)("div", {
				className: Et("text-xs font-medium uppercase tracking-wide", Tt),
				children: e
			}),
			/* @__PURE__ */ (0, L.jsx)("div", {
				className: "mt-1 text-2xl font-bold font-mono",
				children: t
			}),
			n ? /* @__PURE__ */ (0, L.jsx)("div", {
				className: Et("mt-0.5 text-xs", Tt),
				children: n
			}) : null
		]
	});
}
function V({ className: e }) {
	return /* @__PURE__ */ (0, L.jsx)(N, { className: Et("h-4 w-4 animate-spin", e) });
}
// frontend/format.ts
function H(e, t = "Неизвестная ошибка") {
	if (e && typeof e == "object" && "message" in e) {
		let t = String(e.message ?? "").trim();
		if (t) return t;
	}
	return typeof e == "string" && e.trim() ? e.trim() : t;
}
function Nt(e, t = Date.now()) {
	if (!e) return "—";
	let n = Date.parse(e);
	if (!Number.isFinite(n)) return "—";
	let r = Math.max(0, Math.floor((t - n) / 1e3));
	if (r < 5) return "только что";
	if (r < 60) return `${r} с назад`;
	let i = Math.floor(r / 60);
	if (i < 60) return `${i} мин назад`;
	let a = Math.floor(i / 60);
	if (a < 24) return `${a} ч назад`;
	let o = Math.floor(a / 24);
	return o < 30 ? `${o} дн назад` : new Date(n).toLocaleDateString("ru-RU");
}
function Pt(e) {
	if (!e) return "—";
	let t = Date.parse(e);
	return Number.isFinite(t) ? new Date(t).toLocaleString("ru-RU", {
		day: "2-digit",
		month: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}) : String(e);
}
function Ft(e) {
	let t = e ? Date.parse(e) : Date.now();
	return Number.isFinite(t) ? new Date(t).toLocaleTimeString("ru-RU", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}) : "";
}
function It(e) {
	if (!Number.isFinite(e) || e <= 0) return "—";
	let t = Math.floor(e), n = Math.floor(t / 86400), r = Math.floor(t % 86400 / 3600), i = Math.floor(t % 3600 / 60);
	return n > 0 ? `${n} д ${r} ч ${i} мин` : r > 0 ? `${r} ч ${i} мин` : i > 0 ? `${i} мин ${t % 60} с` : `${t} с`;
}
function Lt(e) {
	if (!Number.isFinite(e) || e < 0) return "—";
	let t = Math.floor(e), n = Math.floor(t / 3600), r = Math.floor(t % 3600 / 60), i = t % 60, a = (e) => String(e).padStart(2, "0");
	return `${a(n)}:${a(r)}:${a(i)}`;
}
function Rt(e) {
	return Number.isFinite(e) ? Math.round(e).toLocaleString("ru-RU") : "—";
}
function zt(e) {
	return !Number.isFinite(e) || e <= 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} ГБ` : `${Math.round(e)} МБ`;
}
var Bt = {
	command: "команда",
	say: "сообщение в чат",
	kick: "кик",
	ban: "бан",
	tempban: "временный бан",
	unban: "разбан",
	mute: "мут",
	unmute: "снятие мута",
	save: "сохранение мира",
	writecfg: "запись конфига",
	restart: "перезапуск",
	time: "время сервера",
	weather: "погода",
	cvar: "параметр сервера",
	oxide_reload: "перезагрузка плагина",
	oxide_load: "загрузка плагина",
	oxide_unload: "выгрузка плагина",
	oxide_grant: "выдача права",
	oxide_revoke: "отзыв права",
	oxide_show: "просмотр Oxide",
	oxide_group: "группа Oxide",
	oxide_usergroup: "группа игрока",
	"refresh-players": "обновление игроков",
	settings: "настройки",
	"rcon-test": "проверка RCON",
	connect: "подключение"
}, Vt = [
	"command",
	"say",
	"kick",
	"ban",
	"tempban",
	"unban",
	"mute",
	"unmute",
	"save",
	"writecfg",
	"restart",
	"time",
	"weather",
	"cvar",
	"oxide_reload",
	"oxide_load",
	"oxide_unload",
	"oxide_grant",
	"oxide_revoke",
	"oxide_group",
	"oxide_usergroup",
	"refresh-players",
	"settings",
	"rcon-test"
];
function Ht(e) {
	return Bt[e] ?? e;
}
var Ut = [
	{
		value: "rain",
		label: "Дождь (weather.rain)"
	},
	{
		value: "fog",
		label: "Туман (weather.fog)"
	},
	{
		value: "clouds",
		label: "Облака (weather.clouds)"
	},
	{
		value: "wind",
		label: "Ветер (weather.wind)"
	},
	{
		value: "thunder",
		label: "Гроза (weather.thunder)"
	}
], U = (e, t, n = !1) => ({
	placeholder: e,
	note: t,
	optional: n
}), Wt = (e, t) => ({
	options: e,
	note: t
}), Gt = (e) => ({
	options: ["true", "false"],
	note: e
}), Kt = U("<SteamID64>", "SteamID64 игрока — 17 цифр"), qt = [
	{
		name: "serverinfo",
		usage: "serverinfo",
		note: "Сводка о сервере: игроки, FPS, сущности, аптайм, память, карта (JSON)",
		args: []
	},
	{
		name: "playerlist",
		usage: "playerlist",
		note: "Список игроков онлайн: имена, SteamID, пинг, здоровье (JSON)",
		args: []
	},
	{
		name: "banlistex",
		usage: "banlistex",
		note: "Список активных банов: имя, SteamID, причина, срок",
		args: []
	},
	{
		name: "banlist",
		usage: "banlist",
		note: "Список банов в упрощённом формате",
		args: []
	},
	{
		name: "status",
		usage: "status",
		note: "Краткий статус сервера: версия, карта, число игроков",
		args: []
	},
	{
		name: "say",
		usage: "say \"<Текст>\"",
		note: "Отправить сообщение всем игрокам в чат (до 256 символов)",
		args: [U("\"<Текст>\"", "Текст сообщения; кавычки заменяются на одинарные")]
	},
	{
		name: "kick",
		usage: "kick <SteamID64|\"Имя\"> [\"<Причина>\"]",
		note: "Кикнуть игрока с сервера",
		args: [U("<SteamID64|\"Имя\">", "SteamID64 (17 цифр) или имя игрока в двойных кавычках"), U("\"<Причина>\"", "Причина кика; по умолчанию «Кикнут администратором»", !0)]
	},
	{
		name: "kickall",
		usage: "kickall [\"<Причина>\"]",
		note: "Кикнуть всех игроков с сервера",
		args: [U("\"<Причина>\"", "Причина для всех игроков (необязательно)", !0)]
	},
	{
		name: "banid",
		usage: "banid <SteamID64> \"<Имя>\" \"<Причина>\" [7d]",
		note: "Забанить игрока по SteamID; срок в днях — необязательный аргумент вида 7d",
		args: [
			Kt,
			U("\"<Имя>\"", "Имя (ник) игрока для списка банов"),
			U("\"<Причина>\"", "Причина бана"),
			U("[7d]", "Срок бана в днях, например 7d; без него бан бессрочный", !0)
		]
	},
	{
		name: "ban",
		usage: "ban <Игрок> \"<Причина>\" [7d]",
		note: "Забанить игрока по имени или SteamID (то же, что banid, но игрок ищется по имени)",
		args: [
			U("<Игрок>", "Имя игрока или SteamID64"),
			U("\"<Причина>\"", "Причина бана"),
			U("[7d]", "Срок бана в днях, например 7d; без него бан бессрочный", !0)
		]
	},
	{
		name: "unban",
		usage: "unban <SteamID64>",
		note: "Разбанить игрока по SteamID",
		args: [Kt]
	},
	{
		name: "mute",
		usage: "mute <SteamID64>",
		note: "Запретить игроку писать в текстовый чат",
		args: [Kt]
	},
	{
		name: "unmute",
		usage: "unmute <SteamID64>",
		note: "Снять мут с игрока — снова разрешить писать в чат",
		args: [Kt]
	},
	{
		name: "server.save",
		usage: "server.save",
		note: "Сохранить мир сервера",
		args: []
	},
	{
		name: "save",
		usage: "save",
		note: "То же, что server.save — сохранить мир",
		args: []
	},
	{
		name: "server.writecfg",
		usage: "server.writecfg",
		note: "Записать текущие настройки и баны в server.cfg",
		args: []
	},
	{
		name: "restart",
		usage: "restart [<Секунды>]",
		note: "Перезапустить сервер с задержкой (сообщение игрокам и обратный отсчёт)",
		args: [U("<Секунды>", "Задержка перед перезапуском, 0–3600 секунд (по умолчанию 10)", !0)]
	},
	{
		name: "shutdown",
		usage: "shutdown [<Секунды>]",
		note: "Выключить сервер (без автоматического перезапуска)",
		args: [U("<Секунды>", "Задержка перед выключением", !0)]
	},
	{
		name: "quit",
		usage: "quit",
		note: "Немедленно остановить сервер",
		args: []
	},
	{
		name: "env.time",
		usage: "env.time <0–24>",
		note: "Установить время суток на сервере",
		args: [U("<0–24>", "Час суток, например 14.5 — это 14:30")]
	},
	{
		name: "env.progresstime",
		usage: "env.progresstime <true|false>",
		note: "Включить или выключить течение времени суток",
		args: [Gt("true — время идёт, false — время замирает")]
	},
	{
		name: "weather.rain",
		usage: "weather.rain <0…1|-1>",
		note: "Интенсивность дождя: 0 — выключен, 1 — максимум, -1 — автоматически",
		args: [U("<0…1|-1>", "Значение от 0 до 1 или -1 (авто)")]
	},
	{
		name: "weather.fog",
		usage: "weather.fog <0…1|-1>",
		note: "Интенсивность тумана: 0 — выключен, 1 — максимум, -1 — автоматически",
		args: [U("<0…1|-1>", "Значение от 0 до 1 или -1 (авто)")]
	},
	{
		name: "weather.clouds",
		usage: "weather.clouds <0…1|-1>",
		note: "Облачность: 0 — ясно, 1 — максимум, -1 — автоматически",
		args: [U("<0…1|-1>", "Значение от 0 до 1 или -1 (авто)")]
	},
	{
		name: "weather.wind",
		usage: "weather.wind <0…1|-1>",
		note: "Сила ветра: 0 — штиль, 1 — максимум, -1 — автоматически",
		args: [U("<0…1|-1>", "Значение от 0 до 1 или -1 (авто)")]
	},
	{
		name: "weather.thunder",
		usage: "weather.thunder <0…1|-1>",
		note: "Гроза: 0 — выключена, 1 — максимум, -1 — автоматически",
		args: [U("<0…1|-1>", "Значение от 0 до 1 или -1 (авто)")]
	},
	{
		name: "server.pve",
		usage: "server.pve <true|false>",
		note: "Режим PvE: true — игроки не могут атаковать друг друга, false — PvP",
		args: [Gt("true — PvE (без PvP), false — обычный PvP")]
	},
	{
		name: "server.radiation",
		usage: "server.radiation <true|false>",
		note: "Радиация на сервере: true — включена, false — выключена",
		args: [Gt("true — радиация включена, false — выключена")]
	},
	{
		name: "server.stability",
		usage: "server.stability <true|false>",
		note: "Устойчивость построек вне зоны шкафа: true — постройки рушатся без опоры",
		args: [Gt("true — устойчивость включена, false — отключена")]
	},
	{
		name: "server.hostname",
		usage: "server.hostname \"<Название>\"",
		note: "Название сервера в списке серверов Rust",
		args: [U("\"<Название>\"", "Новое название сервера (до 64 символов)")]
	},
	{
		name: "server.description",
		usage: "server.description \"<Описание>\"",
		note: "Описание сервера в списке серверов Rust",
		args: [U("\"<Описание>\"", "Новое описание сервера (до 128 символов)")]
	},
	{
		name: "server.maxplayers",
		usage: "server.maxplayers <Число>",
		note: "Максимум игроков на сервере (1–1000)",
		args: [U("<Число>", "Целое число от 1 до 1000")]
	},
	{
		name: "server.saveinterval",
		usage: "server.saveinterval <Секунды>",
		note: "Интервал автосохранения мира (10–3600 секунд)",
		args: [U("<Секунды>", "Целое число от 10 до 3600")]
	},
	{
		name: "server.tickrate",
		usage: "server.tickrate <10–100>",
		note: "Частота тиков сервера (Tickrate)",
		args: [U("<10–100>", "Целое число от 10 до 100")]
	},
	{
		name: "decay.scale",
		usage: "decay.scale <Множитель>",
		note: "Скорость гниения построек: 0 — не гниют, 1 — обычная, больше 1 — быстрее",
		args: [U("<Множитель>", "Число от 0 до 100")]
	},
	{
		name: "decay.upkeep",
		usage: "decay.upkeep <true|false>",
		note: "Обслуживание построек: true — требует ресурсы, false — не требует",
		args: [Gt("true — обслуживание включено, false — выключено")]
	},
	{
		name: "decay.upkeep_period_minutes",
		usage: "decay.upkeep_period_minutes <Минуты>",
		note: "Период списания ресурсов за обслуживание построек (1–10080 минут)",
		args: [U("<Минуты>", "Целое число минут от 1 до 10080 (1440 = раз в сутки)")]
	},
	{
		name: "hackablelockedcrate.requiredhackseconds",
		usage: "hackablelockedcrate.requiredhackseconds <Секунды>",
		note: "Сколько секунд нужно взламывать запертые ящики (1–3600)",
		args: [U("<Секунды>", "Целое число от 1 до 3600 (по умолчанию 900)")]
	},
	{
		name: "oxide.version",
		usage: "oxide.version",
		note: "Версия Oxide/uMod (на ванильном сервере — «command not found»)",
		args: []
	},
	{
		name: "oxide.plugins",
		usage: "oxide.plugins",
		note: "Список плагинов Oxide/uMod с версиями и авторами",
		args: []
	},
	{
		name: "oxide.reload",
		usage: "oxide.reload <Плагин|*>",
		note: "Перезагрузить плагин Oxide/uMod; * — перезагрузить все плагины",
		args: [U("<Плагин|*>", "Имя плагина без .cs (например, Kits) или * для всех")]
	},
	{
		name: "oxide.load",
		usage: "oxide.load <Плагин>",
		note: "Загрузить плагин из папки oxide/plugins",
		args: [U("<Плагин>", "Имя файла плагина без .cs (латинские буквы, цифры, _)")]
	},
	{
		name: "oxide.unload",
		usage: "oxide.unload <Плагин>",
		note: "Выгрузить работающий плагин Oxide/uMod",
		args: [U("<Плагин>", "Имя плагина без .cs")]
	},
	{
		name: "oxide.grant",
		usage: "oxide.grant <user|group> <Имя|SteamID64> <Право>",
		note: "Выдать право Oxide/uMod игроку или группе",
		args: [
			Wt(["user", "group"], "Кому выдаём право: user — игроку, group — группе"),
			U("<Имя|SteamID64>", "SteamID64 или имя игрока (для группы — имя группы)"),
			U("<Право>", "Право, например kits.use или tp.use")
		]
	},
	{
		name: "oxide.revoke",
		usage: "oxide.revoke <user|group> <Имя|SteamID64> <Право>",
		note: "Отозвать право Oxide/uMod у игрока или группы",
		args: [
			Wt(["user", "group"], "У кого отзываем право: user — у игрока, group — у группы"),
			U("<Имя|SteamID64>", "SteamID64 или имя игрока (для группы — имя группы)"),
			U("<Право>", "Право, например kits.use")
		]
	},
	{
		name: "oxide.show",
		usage: "oxide.show <groups|perms>",
		note: "Показать список групп или зарегистрированных прав Oxide/uMod",
		args: [Wt(["groups", "perms"], "groups — список групп, perms — список прав")]
	},
	{
		name: "oxide.group",
		usage: "oxide.group <add|remove> <Группа> [Название] [Ранг]",
		note: "Создать или удалить группу Oxide/uMod",
		args: [
			Wt(["add", "remove"], "add — создать группу, remove — удалить"),
			U("<Группа>", "Имя группы (латинские буквы, цифры, _ . -)"),
			U("[Название]", "Отображаемое название группы (только для add, необязательно)", !0),
			U("[Ранг]", "Ранг группы, целое число (только для add, необязательно)", !0)
		]
	},
	{
		name: "oxide.usergroup",
		usage: "oxide.usergroup <add|remove> <SteamID64|Имя> <Группа>",
		note: "Добавить игрока в группу Oxide/uMod или убрать из неё",
		args: [
			Wt(["add", "remove"], "add — добавить игрока в группу, remove — убрать"),
			U("<SteamID64|Имя>", "SteamID64 или имя игрока"),
			U("<Группа>", "Имя группы")
		]
	}
], Jt = new Map(qt.map((e) => [e.name.toLowerCase(), e]));
function Yt(e) {
	let t = String(e ?? "").trim().toLowerCase();
	return t ? Jt.get(t) : void 0;
}
function Xt(e) {
	return `Синтаксис: ${e.usage} — ${e.note}`;
}
function Zt(e, t) {
	let n = String(e ?? ""), r = t === void 0 || !Number.isFinite(t) ? n.length : t, i = Math.max(0, Math.min(r, n.length)), a = i;
	for (; a > 0 && !/\s/.test(n[a - 1]);) --a;
	let o = i;
	for (; o < n.length && !/\s/.test(n[o]);) o += 1;
	let s = n.slice(a, o), c = n.slice(0, a).trim().split(/\s+/).filter(Boolean), l = c.length;
	if (l === 0) {
		let e = s.toLowerCase(), t = qt.filter((t) => t.name.toLowerCase().startsWith(e)).map((e) => ({
			kind: "command",
			label: e.name,
			insert: e.args.length > 0 ? `${e.name} ` : e.name,
			usage: e.usage,
			note: e.note
		})), n = Yt(e) ?? (e && t.length > 0 ? Yt(t[0].label) : void 0);
		return {
			items: t,
			hint: n ? Xt(n) : null,
			argHint: null,
			argIndex: 0
		};
	}
	let u = Yt(c[0]);
	if (!u) return {
		items: [],
		hint: null,
		argHint: null,
		argIndex: l
	};
	let d = l - 1, f = Xt(u), p = u.args[d];
	if (!p) return {
		items: [],
		hint: f,
		argHint: null,
		argIndex: d
	};
	if (p.options) {
		let e = s.toLowerCase(), t = d + 1 < u.args.length;
		return {
			items: p.options.filter((t) => t.toLowerCase().startsWith(e)).map((e) => ({
				kind: "option",
				label: e,
				insert: t ? `${e} ` : e,
				usage: u.usage,
				note: p.note
			})),
			hint: f,
			argHint: `${p.options.join(" | ")} — ${p.note}`,
			argIndex: d
		};
	}
	let m = p.placeholder ?? "<значение>";
	return {
		items: [{
			kind: "placeholder",
			label: m,
			insert: m,
			usage: u.usage,
			note: p.note
		}],
		hint: f,
		argHint: `${m} — ${p.note}`,
		argIndex: d
	};
}
// frontend/panels/ConsolePanel.tsx
var Qt = [
	{
		label: "serverinfo",
		command: "serverinfo",
		hint: "Сводка о сервере (JSON)"
	},
	{
		label: "playerlist",
		command: "playerlist",
		hint: "Список игроков (JSON)"
	},
	{
		label: "banlistex",
		command: "banlistex",
		hint: "Список активных банов"
	},
	{
		label: "server.save",
		command: "server.save",
		hint: "Сохранить мир"
	},
	{
		label: "server.writecfg",
		command: "server.writecfg",
		hint: "Записать конфиг"
	},
	{
		label: "oxide.version",
		command: "oxide.version",
		hint: "Версия Oxide/uMod"
	},
	{
		label: "oxide.plugins",
		command: "oxide.plugins",
		hint: "Список плагинов Oxide"
	},
	{
		label: "oxide.reload *",
		command: "oxide.reload *",
		hint: "Перезагрузить все плагины Oxide"
	}
], $t = 120, en = "flex h-9 w-full rounded-md border border-border bg-transparent px-3 py-1 font-mono text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50";
function tn({ serverId: e, lines: t, connected: n, onAppend: r, onClear: i, onChanged: a }) {
	let [o, s] = (0, h.useState)(""), [c, l] = (0, h.useState)(0), [u, d] = (0, h.useState)(!1), [f, p] = (0, h.useState)(null), [m, g] = (0, h.useState)(!0), [_, v] = (0, h.useState)(!1), [y, b] = (0, h.useState)(!1), [x, S] = (0, h.useState)(0), C = (0, h.useRef)(null), w = (0, h.useRef)(null);
	(0, h.useEffect)(() => {
		if (!m) return;
		let e = C.current;
		e && (e.scrollTop = e.scrollHeight);
	}, [t, m]);
	let T = (0, h.useMemo)(() => Zt(o, c), [o, c]), E = T.items, D = E.length > 0 ? Math.min(Math.max(x, 0), E.length - 1) : -1, O = _ && !y && E.length > 0, ee = (e, t) => {
		window.setTimeout(() => {
			let n = w.current;
			if (!n) return;
			n.focus();
			let r = t === void 0 ? e : t;
			try {
				n.setSelectionRange(e, r);
			} catch {}
		}, 0);
	}, te = (0, h.useCallback)((e) => {
		let t = o, n = Math.max(0, Math.min(c, t.length)), r = n;
		for (; r > 0 && !/\s/.test(t[r - 1]);) --r;
		let i = n;
		for (; i < t.length && !/\s/.test(t[i]);) i += 1;
		let a = t.slice(0, r) + e.insert + t.slice(i), u = r + e.insert.length;
		s(a), l(u), S(0), b(!e.insert.endsWith(" ")), e.kind === "placeholder" ? ee(r, u) : ee(u);
	}, [o, c]), k = (0, h.useCallback)(async () => {
		let t = o.trim();
		if (t && !u) {
			d(!0), p(null), b(!0), r([{
				line: `> ${t}`,
				kind: "in"
			}]);
			try {
				let n = (await Ge(e, t)).output.split(/\r?\n/).filter((e) => e.length > 0);
				n.length === 0 ? r([{
					line: "(команда выполнена, ответ пуст)",
					kind: "sys"
				}]) : n.length > $t ? r([{
					line: `(показаны последние ${$t} из ${n.length} строк ответа)`,
					kind: "sys"
				}, ...n.slice(-120).map((e) => ({
					line: e,
					kind: "out"
				}))]) : r(n.map((e) => ({
					line: e,
					kind: "out"
				}))), s(""), l(0), a();
			} catch (e) {
				let t = H(e, "Не удалось выполнить команду");
				p(t), r([{
					line: `Ошибка: ${t}`,
					kind: "err"
				}]);
			} finally {
				d(!1);
			}
		}
	}, [
		o,
		u,
		e,
		r,
		a
	]), ne = (e) => {
		e.key === "Tab" && !e.shiftKey && E.length > 0 ? (e.preventDefault(), te(E[Math.max(0, D)])) : e.key === "ArrowDown" && E.length > 0 ? (e.preventDefault(), b(!1), S((e) => Math.min(E.length - 1, e + 1))) : e.key === "ArrowUp" && E.length > 0 ? (e.preventDefault(), b(!1), S((e) => Math.max(0, e - 1))) : e.key === "Escape" ? (O && e.preventDefault(), b(!0)) : e.key === "Enter" && (e.preventDefault(), k());
	}, A = (e) => {
		let t = e.currentTarget;
		l(t.selectionStart ?? t.value.length);
	}, re = (e) => {
		s(e), l(e.length), b(!0), S(0), ee(e.length);
	};
	return /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
		/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2 mb-3",
			children: [/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
				className: "flex items-center gap-2 mb-0",
				children: [
					/* @__PURE__ */ (0, L.jsx)(we, { className: "h-4 w-4" }),
					" Живая консоль",
					/* @__PURE__ */ (0, L.jsx)(z, {
						tone: n ? "green" : "zinc",
						children: n ? "RCON подключён" : "RCON отключён"
					})
				]
			}) }), /* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, L.jsxs)("label", {
					className: "flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer select-none",
					children: [/* @__PURE__ */ (0, L.jsx)("input", {
						type: "checkbox",
						className: "accent-current",
						checked: m,
						onChange: (e) => g(e.target.checked)
					}), "Автопрокрутка"]
				}), /* @__PURE__ */ (0, L.jsxs)(R, {
					size: "xs",
					variant: "ghost",
					onClick: () => i ? i() : r([{
						line: "— консоль очищена —",
						kind: "sys"
					}]),
					title: "Очистить буфер консоли на экране (история на сервере не затрагивается)",
					children: [/* @__PURE__ */ (0, L.jsx)(Te, { className: "h-3 w-3" }), " Очистить"]
				})]
			})]
		}),
		/* @__PURE__ */ (0, L.jsx)("div", {
			ref: C,
			className: "h-[420px] overflow-y-auto rounded-md border border-border bg-black/40 p-3 font-mono text-[12px] leading-relaxed",
			children: t.length === 0 ? /* @__PURE__ */ (0, L.jsxs)("p", {
				className: "text-xs font-sans text-muted-foreground p-2",
				children: [
					"Вывод сервера и ответы на команды появятся здесь. Введите команду ниже или нажмите одну из быстрых кнопок. Разрешены только проверенные команды Rust и Oxide/uMod. При вводе доступны подсказки по всем командам и их аргументам: ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "Tab"
					}),
					" — подставить, ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "↑"
					}),
					"/",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "↓"
					}),
					" — выбрать."
				]
			}) : t.map((e) => /* @__PURE__ */ (0, L.jsxs)("div", {
				className: Et("whitespace-pre-wrap break-words", e.kind === "in" && "text-sky-300 font-semibold", e.kind === "err" && "text-red-300", e.kind === "sys" && "text-amber-300/90", e.kind === "out" && "text-zinc-200"),
				children: [/* @__PURE__ */ (0, L.jsx)("span", {
					className: "text-zinc-500 select-none mr-2",
					children: Ft(e.ts)
				}), e.line]
			}, e.key))
		}),
		/* @__PURE__ */ (0, L.jsx)("div", {
			className: "flex flex-wrap gap-1.5 mt-3",
			children: Qt.map((e) => /* @__PURE__ */ (0, L.jsx)(R, {
				size: "xs",
				variant: "outline",
				title: e.hint,
				disabled: u,
				onClick: () => re(e.command),
				children: e.label
			}, e.command))
		}),
		/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "flex gap-2 mt-3 items-start",
			children: [/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "relative flex-1 min-w-0",
				children: [/* @__PURE__ */ (0, L.jsx)("input", {
					ref: w,
					className: en,
					placeholder: "Команда: начните вводить (например, unb) — Tab подставит команду и шаблон аргументов",
					value: o,
					onChange: (e) => {
						let t = e.target.value;
						s(t), l(e.target.selectionStart ?? t.length), b(!1), S(0);
					},
					onClick: A,
					onKeyUp: A,
					onKeyDown: ne,
					onFocus: () => {
						v(!0), b(!1), S(0);
					},
					onBlur: () => v(!1),
					maxLength: 1024,
					spellCheck: !1,
					autoComplete: "off",
					role: "combobox",
					"aria-expanded": O,
					"aria-controls": "rust-admin-console-suggest",
					"aria-autocomplete": "list"
				}), O ? /* @__PURE__ */ (0, L.jsx)("div", {
					id: "rust-admin-console-suggest",
					role: "listbox",
					className: "absolute left-0 right-0 top-full z-50 mt-1 max-h-72 overflow-y-auto rounded-md border border-border bg-popover text-popover-foreground shadow-lg",
					children: E.map((e, t) => /* @__PURE__ */ (0, L.jsxs)("button", {
						type: "button",
						role: "option",
						"aria-selected": t === D,
						onMouseDown: (t) => {
							t.preventDefault(), te(e);
						},
						onMouseEnter: () => S(t),
						className: Et("block w-full border-b border-border/40 px-3 py-1.5 text-left last:border-b-0", t === D ? "bg-accent text-accent-foreground" : "hover:bg-accent/50"),
						children: [/* @__PURE__ */ (0, L.jsxs)("span", {
							className: "flex flex-wrap items-baseline gap-x-2 gap-y-0.5",
							children: [
								/* @__PURE__ */ (0, L.jsx)("span", {
									className: "font-mono text-xs font-semibold",
									children: e.label
								}),
								e.kind === "command" ? /* @__PURE__ */ (0, L.jsx)("span", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: e.usage
								}) : null,
								e.kind === "option" ? /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "blue",
									children: "вариант"
								}) : null,
								e.kind === "placeholder" ? /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "amber",
									children: "Tab — подставить"
								}) : null
							]
						}), /* @__PURE__ */ (0, L.jsx)("span", {
							className: "mt-0.5 block text-[11px] leading-snug text-muted-foreground",
							children: e.note
						})]
					}, `${e.kind}-${e.label}-${t}`))
				}) : null]
			}), /* @__PURE__ */ (0, L.jsxs)(R, {
				onClick: () => void k(),
				disabled: u || !o.trim(),
				children: [u ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(ve, { className: "h-3.5 w-3.5" }), " Отправить"]
			})]
		}),
		T.hint || T.argHint ? /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "mt-2 rounded-md border border-border bg-black/20 px-2.5 py-1.5 text-[11px] leading-relaxed",
			children: [
				T.hint ? /* @__PURE__ */ (0, L.jsx)("div", {
					className: "text-muted-foreground",
					children: T.hint
				}) : null,
				T.argHint ? /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "text-muted-foreground",
					children: [
						"Аргумент ",
						T.argIndex,
						": ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: T.argHint
						})
					]
				}) : null,
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "mt-0.5 text-muted-foreground/80",
					children: [
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "Tab"
						}),
						" — подставить · ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "↑"
						}),
						"/",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "↓"
						}),
						" — выбрать · ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "Esc"
						}),
						" — скрыть подсказки"
					]
				})
			]
		}) : null,
		f ? /* @__PURE__ */ (0, L.jsx)("p", {
			className: "mt-2 text-xs text-red-300",
			children: f
		}) : null,
		/* @__PURE__ */ (0, L.jsxs)("p", {
			className: "mt-2 text-[11px] text-muted-foreground",
			children: [
				"Команды выполняются от имени администратора через WebRCON и записываются в журнал действий. Ответ сервера возвращается прямо в консоль. Подсказки и автодополнение работают для всех разрешённых команд (нажмите",
				" ",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "Tab"
				}),
				" в пустом поле, чтобы увидеть список с примечаниями)."
			]
		})
	] });
}
// frontend/panels/PlayersPanel.tsx
function nn({ serverId: e, players: t, playersAt: n, connected: r, liveError: i, onRefresh: a, onChanged: o, now: s }) {
	let [c, l] = (0, h.useState)(""), [u, d] = (0, h.useState)(""), [f, p] = (0, h.useState)(""), [m, g] = (0, h.useState)(null), [_, v] = (0, h.useState)(!1), [y, b] = (0, h.useState)(null), [x, S] = (0, h.useState)({}), [C, w] = (0, h.useState)(!1), [T, E] = (0, h.useState)(null), D = s ?? Date.now(), O = n ? Date.parse(n) : NaN, ee = Number.isFinite(O) ? Math.max(0, Math.floor((D - O) / 1e3)) : 0, te = (0, h.useMemo)(() => {
		let e = c.trim().toLowerCase();
		return e ? t.filter((t) => t.name.toLowerCase().includes(e) || t.steamId.toLowerCase().includes(e) || t.address.toLowerCase().includes(e)) : t;
	}, [t, c]), k = (0, h.useMemo)(() => t.map((e) => `${e.steamId}:${e.address}`).join("|"), [t]);
	(0, h.useEffect)(() => {
		let n = !1;
		if (t.length === 0) {
			S({}), w(!1);
			return;
		}
		let r = t.map((e) => ({
			steamId: e.steamId,
			address: e.address
		}));
		return w(!0), (async () => {
			for (let t = 0; t < 8 && !n; t += 1) {
				try {
					let t = await He(e, r);
					if (n) return;
					if (S((e) => ({
						...e,
						...t.players
					})), E(t.banError ?? null), t.pending <= 0) break;
				} catch {
					break;
				}
				await new Promise((e) => setTimeout(e, 1500));
			}
			n || w(!1);
		})(), () => {
			n = !0;
		};
	}, [
		e,
		k,
		n
	]);
	let ne = async (e, t) => {
		g(e), b(null);
		try {
			let e = await t(), n = e.output.split(/\r?\n/).map((e) => e.trim()).filter(Boolean)[0];
			b({
				tone: "ok",
				text: `Команда отправлена: ${e.sent}${n ? ` → ${n.slice(0, 200)}` : ""}`
			}), await Promise.resolve(a()), o();
		} catch (e) {
			b({
				tone: "err",
				text: H(e, "Не удалось выполнить действие")
			});
		} finally {
			g(null);
		}
	}, A = (t) => ne(`kick-${t.steamId}`, () => qe(e, {
		steamId: t.steamId,
		reason: u.trim() || void 0
	})), re = (t) => {
		let n = f.trim();
		if (n !== "") {
			let r = Number(n);
			if (!Number.isInteger(r) || r < 1 || r > 3650) {
				b({
					tone: "err",
					text: "Срок бана должен быть целым числом от 1 до 3650 дней (или оставьте поле пустым для бессрочного бана)"
				});
				return;
			}
			return ne(`ban-${t.steamId}`, () => Ye(e, {
				steamId: t.steamId,
				name: t.name,
				reason: u.trim() || void 0,
				days: r
			}));
		}
		return ne(`ban-${t.steamId}`, () => Je(e, {
			steamId: t.steamId,
			name: t.name,
			reason: u.trim() || void 0
		}));
	}, ie = (t, n) => ne(`mute-${t.steamId}`, () => Ze(e, t.steamId, n)), j = async () => {
		v(!0);
		try {
			await Promise.resolve(a());
		} finally {
			v(!1);
		}
	};
	return /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
		/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2 mb-3",
			children: [/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
				className: "flex items-center gap-2 mb-0",
				children: [
					/* @__PURE__ */ (0, L.jsx)(De, { className: "h-4 w-4" }),
					" Игроки онлайн (",
					te.length,
					te.length === t.length ? "" : ` из ${t.length}`,
					")",
					n ? /* @__PURE__ */ (0, L.jsxs)("span", {
						className: "font-normal text-xs text-muted-foreground",
						children: ["· обновлено ", Nt(n, D)]
					}) : null
				]
			}) }), /* @__PURE__ */ (0, L.jsxs)(R, {
				size: "sm",
				variant: "outline",
				onClick: () => void j(),
				disabled: _,
				children: [_ ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Обновить список"]
			})]
		}),
		/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "grid grid-cols-1 md:grid-cols-[1fr_1fr_180px] gap-2 mb-3",
			children: [
				/* @__PURE__ */ (0, L.jsx)(B, {
					placeholder: "Фильтр по имени, SteamID или IP…",
					value: c,
					onChange: (e) => l(e.target.value)
				}),
				/* @__PURE__ */ (0, L.jsx)(B, {
					placeholder: "Причина кика или бана (необязательно)",
					value: u,
					onChange: (e) => d(e.target.value),
					maxLength: 128
				}),
				/* @__PURE__ */ (0, L.jsx)(B, {
					placeholder: "Срок бана, дней (пусто = навсегда)",
					value: f,
					onChange: (e) => p(e.target.value),
					inputMode: "numeric"
				})
			]
		}),
		!r && t.length === 0 ? /* @__PURE__ */ (0, L.jsx)("p", {
			className: "text-sm text-muted-foreground mb-3",
			children: "RCON не подключён. Как только соединение установится, список игроков загрузится автоматически."
		}) : null,
		i ? /* @__PURE__ */ (0, L.jsxs)("p", {
			className: "mb-3 text-xs text-amber-300",
			children: ["Не удалось обновить данные: ", i]
		}) : null,
		t.length === 0 ? r ? /* @__PURE__ */ (0, L.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "На сервере сейчас нет игроков — или данные ещё не получены. Нажмите «Обновить список»."
		}) : null : te.length === 0 ? /* @__PURE__ */ (0, L.jsxs)("p", {
			className: "text-sm text-muted-foreground",
			children: [
				"Нет игроков, подходящих под фильтр «",
				c,
				"»."
			]
		}) : /* @__PURE__ */ (0, L.jsx)("div", {
			className: "overflow-x-auto rounded-md border border-border",
			children: /* @__PURE__ */ (0, L.jsxs)("table", {
				className: "w-full text-sm",
				children: [/* @__PURE__ */ (0, L.jsx)("thead", { children: /* @__PURE__ */ (0, L.jsxs)("tr", {
					className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, L.jsx)("th", {
							className: "px-3 py-2",
							children: "Игрок"
						}),
						/* @__PURE__ */ (0, L.jsx)("th", {
							className: "px-3 py-2",
							children: "Страна"
						}),
						/* @__PURE__ */ (0, L.jsx)("th", {
							className: "px-3 py-2",
							children: "Бан-лист"
						}),
						/* @__PURE__ */ (0, L.jsx)("th", {
							className: "px-3 py-2",
							children: "SteamID"
						}),
						/* @__PURE__ */ (0, L.jsx)("th", {
							className: "px-3 py-2 hidden md:table-cell",
							children: "Пинг"
						}),
						/* @__PURE__ */ (0, L.jsx)("th", {
							className: "px-3 py-2 hidden md:table-cell",
							children: "Здоровье"
						}),
						/* @__PURE__ */ (0, L.jsx)("th", {
							className: "px-3 py-2 text-right",
							children: "Действия"
						})
					]
				}) }), /* @__PURE__ */ (0, L.jsx)("tbody", { children: te.map((e) => {
					let t = e.steamId, n = x[e.steamId], r = n?.geo ?? null, i = n?.ban ?? null, a = `https://rust-admin.ru/ban-list?q=${encodeURIComponent(e.steamId)}&status=active`;
					return /* @__PURE__ */ (0, L.jsxs)("tr", {
						className: "border-t border-border align-top",
						children: [
							/* @__PURE__ */ (0, L.jsxs)("td", {
								className: "px-3 py-2",
								children: [
									/* @__PURE__ */ (0, L.jsx)("div", {
										className: "font-medium",
										children: e.name || /* @__PURE__ */ (0, L.jsx)("span", {
											className: "text-muted-foreground",
											children: "Без имени"
										})
									}),
									e.address ? /* @__PURE__ */ (0, L.jsx)("div", {
										className: "font-mono text-[11px] text-muted-foreground",
										children: e.address
									}) : null,
									/* @__PURE__ */ (0, L.jsxs)("div", {
										className: "mt-0.5 font-mono text-[11px] tabular-nums text-muted-foreground",
										title: "Время игрока на сервере: часы:минуты:секунды",
										children: ["В игре: ", Lt(e.connectedSeconds + ee)]
									})
								]
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 whitespace-nowrap",
								"data-player-country": e.steamId,
								children: r ? /* @__PURE__ */ (0, L.jsxs)("span", {
									className: "inline-flex max-w-[11rem] items-center gap-1.5",
									title: `${r.country} (${r.countryCode})`,
									"data-country-code": r.countryCode,
									children: [r.flagUrl ? /* @__PURE__ */ (0, L.jsx)("img", {
										src: r.flagUrl,
										alt: r.countryCode,
										width: 18,
										height: 13,
										loading: "lazy",
										className: "h-[13px] w-[18px] shrink-0 rounded-sm object-cover"
									}) : /* @__PURE__ */ (0, L.jsx)("span", {
										"aria-hidden": "true",
										children: r.flag || r.countryCode
									}), /* @__PURE__ */ (0, L.jsx)("span", {
										className: "truncate",
										children: r.country
									})]
								}) : /* @__PURE__ */ (0, L.jsx)("span", {
									className: "text-muted-foreground",
									title: n ? "Страна не определена (локальный IP или нет данных)" : "Определяется…",
									children: !n && C ? "…" : "—"
								})
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 align-top",
								"data-player-ban": e.steamId,
								"data-ban-status": i?.status ?? "unknown",
								children: /* @__PURE__ */ (0, L.jsxs)("div", {
									className: "flex min-w-[10rem] max-w-[17rem] flex-col gap-1",
									children: [/* @__PURE__ */ (0, L.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [i?.status === "banned" ? /* @__PURE__ */ (0, L.jsxs)("span", {
											className: "inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium",
											style: {
												borderColor: "hsl(0 84% 60% / 0.8)",
												backgroundColor: "hsl(0 84% 60% / 0.14)",
												color: "hsl(0 93% 82%)"
											},
											title: `Активных банов на других проектах: ${i.items.length}`,
											children: ["Забанен", i.items.length > 1 ? ` (${i.items.length})` : ""]
										}) : i?.status === "clean" ? /* @__PURE__ */ (0, L.jsx)("span", {
											className: "inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium",
											style: {
												borderColor: "hsl(160 84% 39% / 0.7)",
												backgroundColor: "hsl(160 84% 39% / 0.12)",
												color: "hsl(152 76% 80%)"
											},
											children: "Нет банов"
										}) : /* @__PURE__ */ (0, L.jsx)("span", {
											className: "inline-flex items-center rounded border border-border px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground",
											title: T || "Проверка в бан-листе ещё не завершена",
											children: !n && C ? "Проверка…" : "Нет данных"
										}), /* @__PURE__ */ (0, L.jsxs)("a", {
											href: a,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 text-[11px] text-sky-300 hover:underline",
											title: "Открыть игрока в бан-листе rust-admin.ru",
											children: ["бан-лист ", /* @__PURE__ */ (0, L.jsx)(se, { className: "h-3 w-3" })]
										})]
									}), i?.status === "banned" && i.items.length > 0 ? /* @__PURE__ */ (0, L.jsxs)("ul", {
										className: "space-y-0.5 text-[11px] text-muted-foreground",
										children: [i.items.slice(0, 2).map((e, t) => /* @__PURE__ */ (0, L.jsxs)("li", {
											className: "truncate",
											title: `${e.project ? `${e.project}: ` : ""}${e.reason}${e.date ? ` (${e.date})` : ""}`,
											children: [/* @__PURE__ */ (0, L.jsx)("span", {
												className: "text-red-300",
												children: e.reason || "Причина не указана"
											}), e.project ? /* @__PURE__ */ (0, L.jsxs)("span", { children: [" · ", e.project] }) : null]
										}, `${e.project}-${t}`)), i.items.length > 2 ? /* @__PURE__ */ (0, L.jsxs)("li", { children: [
											"ещё ",
											i.items.length - 2,
											"…"
										] }) : null]
									}) : null]
								})
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 font-mono text-xs",
								children: e.steamId
							}),
							/* @__PURE__ */ (0, L.jsxs)("td", {
								className: "px-3 py-2 hidden md:table-cell font-mono text-xs",
								children: [e.ping, " мс"]
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 hidden md:table-cell font-mono text-xs",
								children: e.health > 0 ? Math.round(e.health) : "—"
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2",
								children: /* @__PURE__ */ (0, L.jsxs)("div", {
									className: "flex flex-wrap justify-end gap-1.5",
									children: [
										/* @__PURE__ */ (0, L.jsxs)(R, {
											size: "xs",
											variant: "outline",
											disabled: m != null,
											onClick: () => void A(e),
											title: "Кикнуть игрока с сервера (kick)",
											children: [m === `kick-${e.steamId}` ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null, " Кик"]
										}),
										/* @__PURE__ */ (0, L.jsxs)(R, {
											size: "xs",
											variant: "danger",
											disabled: m != null,
											onClick: () => void re(e),
											title: f.trim() ? `Забанить на ${f.trim()} дн.` : "Забанить навсегда",
											children: [
												m === `ban-${e.steamId}` ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null,
												" ",
												f.trim() ? "Бан на срок" : "Бан"
											]
										}),
										/* @__PURE__ */ (0, L.jsxs)(R, {
											size: "xs",
											variant: "outline",
											disabled: m != null,
											onClick: () => void ie(e, !0),
											title: "Запретить игроку писать в чат (mute)",
											children: [m === `mute-${e.steamId}` ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null, " Мут"]
										}),
										/* @__PURE__ */ (0, L.jsx)(R, {
											size: "xs",
											variant: "ghost",
											disabled: m != null,
											onClick: () => void ie(e, !1),
											title: "Разрешить игроку снова писать в чат (unmute)",
											children: "Размут"
										})
									]
								})
							})
						]
					}, t);
				}) })]
			})
		}),
		y ? /* @__PURE__ */ (0, L.jsx)("p", {
			className: `mt-3 text-xs ${y.tone === "ok" ? "text-emerald-300" : "text-red-300"}`,
			children: y.text
		}) : null,
		/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "mt-3 text-[11px] text-muted-foreground space-y-1",
			children: [/* @__PURE__ */ (0, L.jsxs)("p", { children: [
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "Кик"
				}),
				" — ",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "kick <SteamID> \"причина\""
				}),
				".",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "ml-2 font-mono",
					children: "Бан"
				}),
				" — ",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "banid <SteamID> \"имя\" \"причина\""
				}),
				f.trim() ? " с указанием срока в днях" : "",
				"; после бана игрок кикается и конфигурация сохраняется (",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "server.writecfg"
				}),
				")."
			] }), /* @__PURE__ */ (0, L.jsxs)("p", { children: [
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "Мут / Размут"
				}),
				" — ",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "mute"
				}),
				" /",
				" ",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "unmute"
				}),
				" (встроенное ограничение текстового чата Rust). Поле «Срок бана» применяется к кнопке бана, поле «Причина» — к кику и бану."
			] })]
		})
	] });
}
// frontend/panels/ChatPanel.tsx
function rn({ serverId: e, chat: t, onChanged: n }) {
	let [r, i] = (0, h.useState)(""), [a, o] = (0, h.useState)(""), [s, c] = (0, h.useState)(!1), [l, u] = (0, h.useState)(null), [d, f] = (0, h.useState)(null), [p, m] = (0, h.useState)(!0), g = (0, h.useRef)(null);
	(0, h.useEffect)(() => {
		if (!p) return;
		let e = g.current;
		e && (e.scrollTop = e.scrollHeight);
	}, [t.length, p]);
	let _ = (0, h.useMemo)(() => {
		let e = a.trim().toLowerCase();
		return (e ? t.filter((t) => t.username.toLowerCase().includes(e) || t.message.toLowerCase().includes(e) || t.userId.toLowerCase().includes(e)) : t).slice(-150);
	}, [t, a]), v = async () => {
		let t = r.trim();
		if (t && !s) {
			c(!0), u(null), f(null);
			try {
				await Ke(e, t), i(""), f("Сообщение отправлено в игровой чат."), n();
			} catch (e) {
				u(H(e, "Не удалось отправить сообщение"));
			} finally {
				c(!1);
			}
		}
	};
	return /* @__PURE__ */ (0, L.jsxs)(Dt, {
		className: "flex flex-col",
		children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [
						/* @__PURE__ */ (0, L.jsx)(ue, { className: "h-4 w-4" }),
						" Чат сервера (",
						t.length,
						")"
					]
				}) }), /* @__PURE__ */ (0, L.jsxs)("label", {
					className: "flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer select-none",
					children: [/* @__PURE__ */ (0, L.jsx)("input", {
						type: "checkbox",
						className: "accent-current",
						checked: p,
						onChange: (e) => m(e.target.checked)
					}), "Автопрокрутка"]
				})]
			}),
			/* @__PURE__ */ (0, L.jsx)("div", {
				className: "flex gap-2 mb-2",
				children: /* @__PURE__ */ (0, L.jsx)(B, {
					placeholder: "Фильтр по нику, SteamID или тексту…",
					value: a,
					onChange: (e) => o(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, L.jsx)("div", {
				ref: g,
				className: "min-h-[280px] max-h-[440px] overflow-y-auto rounded-md border border-border bg-black/30 p-3 space-y-1.5",
				children: _.length === 0 ? /* @__PURE__ */ (0, L.jsx)("p", {
					className: "text-xs text-muted-foreground p-1",
					children: t.length === 0 ? "Сообщений пока нет. Игровой чат появляется здесь в реальном времени, пока открыто подключение WebRCON." : "Нет сообщений, подходящих под фильтр."
				}) : _.map((e) => /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "text-[13px] leading-snug",
					children: [
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono text-[11px] text-muted-foreground mr-1.5",
							children: Ft(e.ts)
						}),
						/* @__PURE__ */ (0, L.jsx)(z, {
							tone: e.channel === 1 ? "purple" : "zinc",
							children: e.channel === 1 ? "Команда" : "Общий"
						}),
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-semibold ml-1.5",
							children: e.username || "Неизвестный"
						}),
						e.userId ? /* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono text-[11px] text-muted-foreground ml-1",
							children: e.userId
						}) : null,
						/* @__PURE__ */ (0, L.jsxs)("span", { children: [": ", e.message] })
					]
				}, e.key))
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex gap-2 mt-3",
				children: [/* @__PURE__ */ (0, L.jsx)(B, {
					placeholder: "Сообщение всем игрокам (say)…",
					value: r,
					onChange: (e) => i(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && v();
					},
					maxLength: 256
				}), /* @__PURE__ */ (0, L.jsxs)(R, {
					onClick: () => void v(),
					disabled: s || !r.trim(),
					children: [s ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(ve, { className: "h-3.5 w-3.5" }), " Отправить"]
				})]
			}),
			l ? /* @__PURE__ */ (0, L.jsx)("p", {
				className: "mt-2 text-xs text-red-300",
				children: l
			}) : null,
			d ? /* @__PURE__ */ (0, L.jsx)("p", {
				className: "mt-2 text-xs text-emerald-300",
				children: d
			}) : null,
			/* @__PURE__ */ (0, L.jsxs)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: [
					"Сообщение отправляется командой ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "say \"текст\""
					}),
					" и видно всем игрокам. Канал определяется сервером: «Общий» — общий чат, «Команда» — командный."
				]
			})
		]
	});
}
// frontend/panels/ServerPanel.tsx
var an = [
	{
		cvar: "server.pve",
		label: "PvE-режим (без PvP)",
		kind: "bool",
		defaultValue: "false"
	},
	{
		cvar: "server.radiation",
		label: "Радиация",
		kind: "bool",
		defaultValue: "true"
	},
	{
		cvar: "server.stability",
		label: "Устойчивость построек вне зоны шкафа",
		kind: "bool",
		defaultValue: "true"
	},
	{
		cvar: "decay.scale",
		label: "Скорость гниения (множитель)",
		kind: "number",
		min: 0,
		max: 100,
		defaultValue: "1"
	},
	{
		cvar: "decay.upkeep",
		label: "Обслуживание построек",
		hint: "true — постройки требуют ресурсов, false — не требуют",
		kind: "bool",
		defaultValue: "true"
	},
	{
		cvar: "decay.upkeep_period_minutes",
		label: "Период обслуживания, минут",
		kind: "int",
		min: 1,
		max: 10080,
		defaultValue: "1440"
	},
	{
		cvar: "server.saveinterval",
		label: "Интервал автосохранения, секунд",
		kind: "int",
		min: 10,
		max: 3600,
		defaultValue: "300"
	},
	{
		cvar: "server.tickrate",
		label: "Частота тиков (Tickrate)",
		kind: "int",
		min: 10,
		max: 100,
		defaultValue: "30"
	},
	{
		cvar: "hackablelockedcrate.requiredhackseconds",
		label: "Взлом запертых ящиков, секунд",
		kind: "int",
		min: 1,
		max: 3600,
		defaultValue: "900"
	},
	{
		cvar: "server.maxplayers",
		label: "Максимум игроков",
		kind: "int",
		min: 1,
		max: 1e3,
		defaultValue: "100"
	},
	{
		cvar: "server.hostname",
		label: "Название сервера",
		kind: "string",
		maxLength: 64,
		defaultValue: ""
	},
	{
		cvar: "server.description",
		label: "Описание сервера",
		kind: "string",
		maxLength: 128,
		defaultValue: ""
	}
];
function on(e) {
	return e.split(/\r?\n/).map((e) => e.trim()).filter(Boolean).slice(0, 2).join(" ");
}
function sn({ serverId: e, onChanged: t }) {
	let [n, r] = (0, h.useState)(null), [i, a] = (0, h.useState)(null), [o, s] = (0, h.useState)("10"), [c, l] = (0, h.useState)("12"), [u, d] = (0, h.useState)(""), [f, p] = (0, h.useState)("rain"), [m, g] = (0, h.useState)("0.5"), [_, v] = (0, h.useState)(() => {
		let e = {};
		for (let t of an) e[t.cvar] = t.defaultValue;
		return e;
	}), y = async (e, n, i, o) => {
		if (!o || typeof window > "u" || window.confirm(o)) {
			r(e), a(null);
			try {
				let e = await n(), r = on(e.output);
				a({
					tone: "ok",
					text: `${i(e)}${r ? ` → ${r.slice(0, 200)}` : ""}`
				}), t();
			} catch (e) {
				a({
					tone: "err",
					text: H(e, "Команда не выполнена")
				});
			} finally {
				r(null);
			}
		}
	}, b = () => {
		let t = Number(o.trim().replace(",", "."));
		if (!Number.isFinite(t) || t < 0 || t > 3600) {
			a({
				tone: "err",
				text: "Задержка перезапуска должна быть числом от 0 до 3600 секунд"
			});
			return;
		}
		let n = Math.floor(t);
		y("restart", () => et(e, n), () => `Перезапуск запланирован через ${n} с`, `Перезапустить сервер через ${n} с? Игроки будут отключены.`);
	}, x = () => {
		let t = Number(c.trim().replace(",", "."));
		if (!Number.isFinite(t) || t < 0 || t > 24) {
			a({
				tone: "err",
				text: "Время сервера должно быть числом от 0 до 24 (например, 14.5 — 14:30)"
			});
			return;
		}
		let n = u === "" ? null : u === "true";
		y("time", () => tt(e, t, n), () => `Время сервера установлено на ${t}` + (n === null ? "" : n ? " (течение времени включено)" : " (течение времени выключено)"));
	}, S = () => {
		let t = Number(m.trim().replace(",", "."));
		if (!Number.isFinite(t) || t !== -1 && (t < 0 || t > 1)) {
			a({
				tone: "err",
				text: "Значение погоды должно быть числом от 0 до 1 (или -1 — автоматически)"
			});
			return;
		}
		let n = Ut.find((e) => e.value === f)?.label ?? f;
		y("weather", () => nt(e, f, t), () => `Погода «${n}» = ${t}`);
	}, C = async (n) => {
		let i = (_[n.cvar] ?? "").trim(), o = n.kind === "bool" || n.kind === "string" ? i : i.replace(",", ".");
		if (n.kind === "string" && !o) a({
			tone: "err",
			text: `${n.label}: укажите значение`
		});
		else if (o === "") a({
			tone: "err",
			text: `${n.label}: укажите значение`
		});
		else {
			if (n.kind === "number" || n.kind === "int") {
				let e = Number(o);
				if (!Number.isFinite(e) || n.kind === "int" && !Number.isInteger(e) || n.min !== void 0 && e < n.min || n.max !== void 0 && e > n.max) {
					let e = `${n.min ?? "—"}…${n.max ?? "—"}`;
					a({
						tone: "err",
						text: `${n.label}: ожидается ${n.kind === "int" ? "целое число" : "число"} в диапазоне ${e}`
					});
					return;
				}
			}
			r(`cvar-${n.cvar}`), a(null);
			try {
				let r = on((await rt(e, n.cvar, o)).output);
				a({
					tone: "ok",
					text: `${n.cvar} = ${o} — отправлено${r ? ` → ${r.slice(0, 200)}` : ""}`
				}), t();
			} catch (e) {
				a({
					tone: "err",
					text: H(e, "Не удалось изменить параметр")
				});
			} finally {
				r(null);
			}
		}
	};
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "grid grid-cols-1 xl:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
					/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, L.jsx)(he, { className: "h-4 w-4" }), " Управление сервером"]
					}) }),
					/* @__PURE__ */ (0, L.jsx)("p", {
						className: "text-xs text-muted-foreground mb-3",
						children: "Сохранение мира и запись конфигурации безопасны для игроков. Перезапуск отключает всех игроков через указанное число секунд."
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "flex flex-wrap gap-2 mb-3",
						children: [/* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: n != null,
							onClick: () => void y("save", () => Qe(e), () => "Мир сохранён (server.save)"),
							children: [n === "save" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(he, { className: "h-3.5 w-3.5" }), " Сохранить мир"]
						}), /* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: n != null,
							onClick: () => void y("writecfg", () => $e(e), () => "Конфигурация записана (server.writecfg)"),
							children: [n === "writecfg" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(he, { className: "h-3.5 w-3.5" }), " Записать конфиг"]
						})]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "flex flex-wrap gap-2 items-center",
						children: [
							/* @__PURE__ */ (0, L.jsx)(B, {
								value: o,
								onChange: (e) => s(e.target.value),
								inputMode: "numeric",
								className: "w-28 font-mono",
								"aria-label": "Задержка перезапуска в секундах"
							}),
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "секунд до перезапуска"
							}),
							/* @__PURE__ */ (0, L.jsxs)(R, {
								size: "sm",
								variant: "danger",
								disabled: n != null,
								onClick: () => b(),
								children: [n === "restart" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Перезапустить сервер"]
							})
						]
					})
				] }), /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
					/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, L.jsx)(j, { className: "h-4 w-4" }), " Время и погода"]
					}) }),
					/* @__PURE__ */ (0, L.jsx)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5",
						children: "Время сервера"
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-[120px_1fr_auto] gap-2 mb-3",
						children: [
							/* @__PURE__ */ (0, L.jsx)(B, {
								value: c,
								onChange: (e) => l(e.target.value),
								inputMode: "decimal",
								className: "font-mono",
								"aria-label": "Время сервера (0–24)",
								placeholder: "0–24"
							}),
							/* @__PURE__ */ (0, L.jsxs)(kt, {
								value: u,
								onValueChange: d,
								placeholder: "Течение времени — не менять",
								children: [/* @__PURE__ */ (0, L.jsx)(At, {
									value: "true",
									children: "Включить течение времени (env.progresstime true)"
								}), /* @__PURE__ */ (0, L.jsx)(At, {
									value: "false",
									children: "Выключить течение времени (env.progresstime false)"
								})]
							}),
							/* @__PURE__ */ (0, L.jsxs)(R, {
								size: "sm",
								disabled: n != null,
								onClick: () => x(),
								children: [n === "time" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(j, { className: "h-3.5 w-3.5" }), " Установить"]
							})
						]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5",
						children: [/* @__PURE__ */ (0, L.jsx)(M, { className: "inline h-3.5 w-3.5 mr-1" }), " Погода"]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-[1fr_120px_auto] gap-2",
						children: [
							/* @__PURE__ */ (0, L.jsx)(kt, {
								value: f,
								onValueChange: p,
								placeholder: "Тип погоды",
								children: Ut.map((e) => /* @__PURE__ */ (0, L.jsx)(At, {
									value: e.value,
									children: e.label
								}, e.value))
							}),
							/* @__PURE__ */ (0, L.jsx)(B, {
								value: m,
								onChange: (e) => g(e.target.value),
								inputMode: "decimal",
								className: "font-mono",
								"aria-label": "Значение погоды от 0 до 1 или -1",
								placeholder: "0…1 или -1"
							}),
							/* @__PURE__ */ (0, L.jsxs)(R, {
								size: "sm",
								disabled: n != null,
								onClick: () => S(),
								children: [n === "weather" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(M, { className: "h-3.5 w-3.5" }), " Применить"]
							})
						]
					}),
					/* @__PURE__ */ (0, L.jsxs)("p", {
						className: "mt-2 text-[11px] text-muted-foreground",
						children: [
							"Время: ",
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: "font-mono",
								children: "env.time <0–24>"
							}),
							" (например, 14.5 = 14:30). Погода:",
							" ",
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: "font-mono",
								children: "0"
							}),
							" — выключено, ",
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: "font-mono",
								children: "1"
							}),
							" — максимум,",
							" ",
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: "font-mono",
								children: "-1"
							}),
							" — автоматически."
						]
					})
				] })]
			}),
			i ? /* @__PURE__ */ (0, L.jsx)("div", {
				className: `rounded-md border px-3 py-2 text-xs ${i.tone === "ok" ? "border-emerald-700/40 bg-emerald-950/30 text-emerald-300" : "border-red-700/40 bg-red-950/30 text-red-300"}`,
				children: i.text
			}) : null,
			/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
				/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, L.jsx)(Oe, { className: "h-4 w-4" }), " Множители и параметры сервера (cvars)"]
				}) }),
				/* @__PURE__ */ (0, L.jsxs)("p", {
					className: "text-xs text-muted-foreground mb-3",
					children: [
						"Значения применяются командой ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "cvar value"
						}),
						" и сохраняются после",
						" ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "server.writecfg"
						}),
						". Доступны только проверенные параметры Rust."
					]
				}),
				/* @__PURE__ */ (0, L.jsx)("div", {
					className: "space-y-2",
					children: an.map((e) => {
						let t = _[e.cvar] ?? "", r = n === `cvar-${e.cvar}`;
						return /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-3 border-t border-border pt-2 first:border-t-0 first:pt-0",
							children: [/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "lg:w-80 shrink-0",
								children: [/* @__PURE__ */ (0, L.jsx)("div", {
									className: "text-sm font-medium",
									children: e.label
								}), /* @__PURE__ */ (0, L.jsxs)("div", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: [e.cvar, e.hint ? /* @__PURE__ */ (0, L.jsxs)("span", {
										className: "font-sans",
										children: [" · ", e.hint]
									}) : null]
								})]
							}), /* @__PURE__ */ (0, L.jsxs)("div", {
								className: "flex-1 flex gap-1.5",
								children: [e.kind === "bool" ? /* @__PURE__ */ (0, L.jsxs)(kt, {
									value: t,
									onValueChange: (t) => v((n) => ({
										...n,
										[e.cvar]: t
									})),
									placeholder: "значение",
									className: "max-w-56 font-mono",
									children: [/* @__PURE__ */ (0, L.jsx)(At, {
										value: "true",
										children: "true — включено"
									}), /* @__PURE__ */ (0, L.jsx)(At, {
										value: "false",
										children: "false — выключено"
									})]
								}) : /* @__PURE__ */ (0, L.jsx)(B, {
									value: t,
									onChange: (t) => v((n) => ({
										...n,
										[e.cvar]: t.target.value
									})),
									inputMode: e.kind === "string" ? "text" : e.kind === "int" ? "numeric" : "decimal",
									maxLength: e.maxLength,
									className: e.kind === "string" ? "" : "max-w-56 font-mono",
									placeholder: e.kind === "string" ? e.cvar === "server.hostname" ? "Название сервера в списке" : "Описание сервера" : (e.kind, `${e.min}…${e.max}`),
									"aria-label": e.label
								}), /* @__PURE__ */ (0, L.jsxs)(R, {
									size: "sm",
									variant: "outline",
									disabled: n != null,
									onClick: () => void C(e),
									children: [r ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Задать"]
								})]
							})]
						}, e.cvar);
					})
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-1.5",
					children: [
						/* @__PURE__ */ (0, L.jsx)(z, {
							tone: "zinc",
							children: "bool: true / false"
						}),
						/* @__PURE__ */ (0, L.jsx)(z, {
							tone: "zinc",
							children: "int: целое число"
						}),
						/* @__PURE__ */ (0, L.jsx)(z, {
							tone: "zinc",
							children: "number: дробное число"
						}),
						/* @__PURE__ */ (0, L.jsx)(z, {
							tone: "zinc",
							children: "string: текст"
						})
					]
				})
			] })
		]
	});
}
// frontend/panels/OxidePanel.tsx
var cn = /^[A-Za-z0-9_]{1,64}$/, ln = [
	{
		id: "all",
		label: "Все"
	},
	{
		id: "loaded",
		label: "Запущенные"
	},
	{
		id: "disabled",
		label: "Отключённые"
	},
	{
		id: "update",
		label: "Обновление"
	}
], un = {
	neutral: "border-border bg-transparent",
	update: "border-amber-400/70 bg-amber-950/15",
	uptodate: "border-emerald-500/60 bg-emerald-950/15",
	error: "border-red-500/70 bg-red-950/20"
}, dn = {
	neutral: {
		borderColor: "hsl(var(--border))",
		backgroundColor: "transparent"
	},
	update: {
		borderColor: "hsl(43 96% 56% / 0.85)",
		backgroundColor: "hsl(43 96% 56% / 0.08)"
	},
	uptodate: {
		borderColor: "hsl(160 84% 39% / 0.8)",
		backgroundColor: "hsl(160 84% 39% / 0.08)"
	},
	error: {
		borderColor: "hsl(0 84% 60% / 0.85)",
		backgroundColor: "hsl(0 84% 60% / 0.10)"
	}
};
function fn(e, t, n) {
	return e === "error" ? "error" : e === "loaded" ? t ? "update" : n ? "uptodate" : "neutral" : "neutral";
}
function pn({ serverId: e, available: t, version: n, refreshKey: r, onDetected: i, onChanged: a }) {
	let [o, s] = (0, h.useState)([]), [c, l] = (0, h.useState)([]), [u, d] = (0, h.useState)([]), [f, p] = (0, h.useState)(!1), [m, g] = (0, h.useState)(!1), [_, v] = (0, h.useState)(null), [y, b] = (0, h.useState)(null), [x, S] = (0, h.useState)(null), [C, w] = (0, h.useState)(null), [T, E] = (0, h.useState)(null), [D, O] = (0, h.useState)(!1), [ee, te] = (0, h.useState)(""), [k, ne] = (0, h.useState)(""), [A, re] = (0, h.useState)("all"), [ie, j] = (0, h.useState)("grant"), [M, ae] = (0, h.useState)("user"), [oe, ce] = (0, h.useState)(""), [N, ue] = (0, h.useState)(""), [de, pe] = (0, h.useState)(""), [he, ge] = (0, h.useState)(""), [ve, ye] = (0, h.useState)(""), be = (0, h.useCallback)(async (n = !1) => {
		if (n || t !== !1) {
			p(!0), v(null);
			try {
				let t = await it(e);
				if (!t.oxide) {
					i(!1), s([]), l([]), d([]), g(!0);
					return;
				}
				i(!0), s(t.plugins);
				try {
					let t = await at(e);
					t.oxide ? (l(t.groups), d(t.permissions)) : (i(!1), l([]), d([]));
				} catch {
					l([]), d([]);
				}
				g(!0);
			} catch (e) {
				v(H(e, "Не удалось получить данные Oxide/uMod"));
			} finally {
				p(!1);
			}
		}
	}, [
		e,
		t,
		i
	]);
	(0, h.useEffect)(() => {
		t !== !1 && be();
	}, [
		e,
		r,
		t,
		be
	]), (0, h.useEffect)(() => {
		s([]), l([]), d([]), g(!1), S(null), v(null), ne(""), re("all");
	}, [e]);
	let xe = (0, h.useCallback)(async () => {
		if (t !== !1) try {
			let t = await gt(e);
			w(t), E(null);
		} catch (e) {
			E(H(e, "Не удалось получить данные oxidemod.com"));
		}
	}, [e, t]);
	(0, h.useEffect)(() => {
		t !== !1 && xe();
	}, [
		t,
		r,
		xe
	]), (0, h.useEffect)(() => {
		if (!C?.running) return;
		let e = setInterval(() => {
			(typeof document > "u" || document.visibilityState !== "hidden") && xe();
		}, 1500);
		return () => clearInterval(e);
	}, [C?.running, xe]), (0, h.useEffect)(() => {
		w(null), E(null), O(!1);
	}, [e]);
	let Se = async () => {
		O(!0), E(null);
		try {
			let t = await _t(e);
			w(t);
		} catch (e) {
			E(H(e, "Не удалось запустить проверку обновлений"));
		} finally {
			O(!1);
		}
	}, we = (0, h.useMemo)(() => {
		let e = /* @__PURE__ */ new Map();
		for (let t of C?.entries ?? []) e.set(t.key, t);
		return e;
	}, [C]), Te = (0, h.useMemo)(() => o.map((e) => {
		let t = e.status ?? "loaded", n = we.get(ft(e.name, e.author)), r = !!(n && mt(n.latestVersion, e.version)), i = !!(n && n.latestVersion && e.version && !r);
		return {
			p: e,
			status: t,
			upd: n,
			hasUpdate: r,
			upToDate: i,
			tone: fn(t, r, i)
		};
	}), [o, we]), Oe = (0, h.useMemo)(() => ({
		all: Te.length,
		loaded: Te.filter((e) => e.status === "loaded").length,
		disabled: Te.filter((e) => e.status !== "loaded").length,
		update: Te.filter((e) => e.hasUpdate).length
	}), [Te]), P = (0, h.useMemo)(() => {
		let e = k.trim().toLowerCase();
		return Te.filter((t) => A === "loaded" && t.status !== "loaded" || A === "disabled" && t.status === "loaded" || A === "update" && !t.hasUpdate ? !1 : !e || [
			t.p.name,
			t.p.title,
			t.p.author,
			t.p.version,
			t.p.file,
			t.p.error ?? ""
		].some((t) => String(t ?? "").toLowerCase().includes(e)));
	}, [
		Te,
		A,
		k
	]), Ae = C?.running && C.progress && C.progress.total > 0 ? {
		done: Math.min(C.progress.done, C.progress.total),
		total: C.progress.total
	} : null, F = async (e, t, n, r = {}) => {
		if (r.confirmText && typeof window < "u" && !window.confirm(r.confirmText)) return !1;
		b(e), S(null);
		try {
			let e = await t(), i = e.output.split(/\r?\n/).map((e) => e.trim()).filter(Boolean).slice(0, 2).join(" ");
			return S({
				tone: "ok",
				text: `${n(e)}${i ? ` → ${i.slice(0, 220)}` : ""}`
			}), a(), r.reload !== !1 && await be(!0), !0;
		} catch (e) {
			let t = H(e, "Команда Oxide не выполнена");
			return /Oxide\/uMod не обнаружен/i.test(t) && i(!1), S({
				tone: "err",
				text: t
			}), !1;
		} finally {
			b(null);
		}
	}, je = (t) => F(`reload-${t}`, () => ot(e, t), () => `Плагин ${t} перезагружается`), I = (t) => F(`start-${t}`, () => st(e, t), () => `Плагин ${t} запускается`), Me = () => F("reload-all", () => ot(e, "*"), () => "Перезагрузка всех плагинов запущена", { confirmText: "Перезагрузить все плагины Oxide (oxide.reload *)?" }), Ne = async () => {
		let t = ee.trim().replace(/\.cs$/i, "");
		t ? cn.test(t) ? await F(`load-${t}`, () => st(e, t), () => `Плагин ${t} загружается`) && te("") : S({
			tone: "err",
			text: "Имя плагина: латинские буквы, цифры и _, до 64 символов (без пробелов и пути)"
		}) : S({
			tone: "err",
			text: "Укажите имя файла плагина без .cs (например, Kits)"
		});
	}, Pe = (t) => F(`unload-${t}`, () => ct(e, t), () => `Плагин ${t} выгружается`, { confirmText: `Выгрузить плагин ${t}? Его команды перестанут работать до следующей загрузки.` }), Fe = () => {
		let t = oe.trim(), n = N.trim();
		!t || !n ? S({
			tone: "err",
			text: "Укажите цель (SteamID или имя группы) и право (например, kits.use)"
		}) : F("permission", () => lt(e, {
			op: ie,
			kind: M,
			target: t,
			permission: n
		}), () => ie === "grant" ? `Право ${n} выдано (${M === "group" ? "группа" : "игрок"} ${t})` : `Право ${n} отозвано (${M === "group" ? "группа" : "игрок"} ${t})`);
	}, Ie = (t) => {
		let n = de.trim();
		n ? F(`group-${t}`, () => ut(e, t, n), () => t === "add" ? `Группа ${n} создана` : `Группа ${n} удалена`, t === "remove" ? { confirmText: `Удалить группу ${n}?` } : {}) : S({
			tone: "err",
			text: "Укажите имя группы (латинские буквы, цифры, _ . -)"
		});
	}, Le = (t) => {
		let n = he.trim(), r = ve.trim();
		!n || !r ? S({
			tone: "err",
			text: "Укажите SteamID (или имя) игрока и группу"
		}) : F(`usergroup-${t}`, () => dt(e, {
			op: t,
			userId: n,
			group: r
		}), () => t === "add" ? `Игрок ${n} добавлен в группу ${r}` : `Игрок ${n} убран из группы ${r}`);
	};
	return t === !1 ? /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
		/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, L.jsx)(Ee, { className: "h-4 w-4 text-amber-300" }), " Oxide / uMod не обнаружен на этом сервере"]
		}) }),
		/* @__PURE__ */ (0, L.jsxs)("p", {
			className: "text-sm text-muted-foreground mb-2",
			children: [
				"Сервер работает на ванильном Rust (или на неподдерживаемом Carbon), поэтому управление плагинами и правами Oxide/uMod недоступно: команды ",
				/* @__PURE__ */ (0, L.jsx)("span", {
					className: "font-mono",
					children: "oxide.*"
				}),
				" на нём не выполняются."
			]
		}),
		/* @__PURE__ */ (0, L.jsx)("p", {
			className: "text-sm text-muted-foreground mb-3",
			children: "Остальные разделы вкладки (консоль, игроки, чат, сервер, баны, журнал) продолжают работать как обычно. Если вы только что установили Oxide/uMod — перезапустите сервер и проверьте снова."
		}),
		/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, L.jsxs)(R, {
				size: "sm",
				variant: "outline",
				disabled: f,
				onClick: () => void be(!0),
				children: [f ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Проверить снова"]
			}), f ? /* @__PURE__ */ (0, L.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: "Опрос сервера…"
			}) : null]
		}),
		_ ? /* @__PURE__ */ (0, L.jsx)("p", {
			className: "mt-2 text-xs text-red-300",
			children: _
		}) : null
	] }) : f && !m ? /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-8 w-72" }),
			/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-64 w-full" }),
			/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-48 w-full" })
		]
	}) : _ && !m ? /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [/* @__PURE__ */ (0, L.jsxs)("div", {
		className: "flex items-center gap-2 text-sm text-red-300",
		children: [
			/* @__PURE__ */ (0, L.jsx)(Ee, { className: "h-4 w-4 shrink-0" }),
			" ",
			_
		]
	}), /* @__PURE__ */ (0, L.jsxs)(R, {
		size: "sm",
		variant: "outline",
		className: "mt-3",
		disabled: f,
		onClick: () => void be(!0),
		children: [f ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Повторить"]
	})] }) : /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, L.jsxs)(z, {
							tone: "blue",
							children: ["Oxide / uMod", n ? ` ${n}` : ""]
						}),
						/* @__PURE__ */ (0, L.jsxs)(z, {
							tone: "zinc",
							children: ["плагинов: ", o.length]
						}),
						/* @__PURE__ */ (0, L.jsxs)(z, {
							tone: "zinc",
							children: ["групп: ", c.length]
						}),
						/* @__PURE__ */ (0, L.jsxs)(z, {
							tone: "zinc",
							children: ["прав: ", u.length]
						}),
						f ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3.5 w-3.5 text-muted-foreground" }) : null
					]
				}), /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, L.jsxs)(R, {
						size: "sm",
						variant: "outline",
						disabled: y != null || f,
						onClick: () => void be(!0),
						children: [/* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Обновить"]
					}), /* @__PURE__ */ (0, L.jsxs)(R, {
						size: "sm",
						variant: "outline",
						disabled: y != null,
						onClick: () => void Me(),
						children: [y === "reload-all" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Перезагрузить все"]
					})]
				})]
			}),
			x ? /* @__PURE__ */ (0, L.jsx)("div", {
				className: `rounded-md border px-3 py-2 text-xs ${x.tone === "ok" ? "border-emerald-700/40 bg-emerald-950/30 text-emerald-300" : "border-red-700/40 bg-red-950/30 text-red-300"}`,
				children: x.text
			}) : null,
			/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
				/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, L.jsx)(fe, { className: "h-4 w-4" }),
						" Плагины Oxide (",
						o.length,
						")"
					]
				}) }),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "mb-3 rounded-md border border-border bg-black/20 px-3 py-2",
					children: [
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, L.jsx)("div", {
								className: "text-xs text-muted-foreground",
								children: T ? /* @__PURE__ */ (0, L.jsx)("span", {
									className: "text-amber-300",
									children: T
								}) : C ? C.configured ? C.running || D ? "Проверка обновлений на oxidemod.com…" : C.checkedAt ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
									"Обновления oxidemod.com: проверено ",
									Pt(C.checkedAt),
									" (",
									Nt(C.checkedAt),
									")",
									C.error ? /* @__PURE__ */ (0, L.jsxs)("span", {
										className: "text-amber-300",
										children: [" · ", C.error]
									}) : null
								] }) : C.error ? /* @__PURE__ */ (0, L.jsx)("span", {
									className: "text-amber-300",
									children: C.error
								}) : "Обновления oxidemod.com ещё не проверялись" : /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
									"Ссылки на oxidemod.com и проверка обновлений отключены: укажите API-ключ",
									" ",
									/* @__PURE__ */ (0, L.jsx)("span", {
										className: "font-mono",
										children: "oxidemodApiKey"
									}),
									" в настройках плагина (получить:",
									" ",
									/* @__PURE__ */ (0, L.jsx)("a", {
										href: "https://oxidemod.com/account/api-keys",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "underline hover:text-foreground",
										children: "oxidemod.com/account/api-keys"
									}),
									")."
								] }) : "Загрузка данных oxidemod.com…"
							}), /* @__PURE__ */ (0, L.jsxs)(R, {
								size: "sm",
								variant: "outline",
								onClick: () => void Se(),
								disabled: !C?.configured || C?.running || D,
								title: "Одна общая проверка обновлений всех плагинов на oxidemod.com: в API запрашиваются только новые и устаревшие (старше 24 ч) плагины",
								children: [C?.running || D ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Проверить обновления"]
							})]
						}),
						Ae ? /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "mt-2 flex items-center gap-2",
							"data-oxide-progress": `${Ae.done}/${Ae.total}`,
							children: [/* @__PURE__ */ (0, L.jsx)("div", {
								className: "h-1.5 min-w-24 flex-1 overflow-hidden rounded-full",
								style: { backgroundColor: "rgba(255,255,255,0.10)" },
								children: /* @__PURE__ */ (0, L.jsx)("div", {
									className: "h-full rounded-full transition-all",
									style: {
										width: `${Math.round(Ae.done / Ae.total * 100)}%`,
										backgroundColor: "#38bdf8"
									}
								})
							}), /* @__PURE__ */ (0, L.jsxs)("span", {
								className: "text-[11px] tabular-nums text-muted-foreground",
								children: [
									"проверено ",
									Ae.done,
									"/",
									Ae.total,
									" плагинов"
								]
							})]
						}) : null,
						/* @__PURE__ */ (0, L.jsx)("p", {
							className: "mt-1.5 text-[11px] text-muted-foreground",
							children: "Плагины сверяются с каталогом oxidemod.com по названию и автору: для найденных показываются ссылка на страницу и доступность обновления, остальные не отмечаются. База плагинов общая для всех серверов: в API запрашиваются только плагины, которых в ней нет или которые проверялись больше 24 часов назад."
						})
					]
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-col sm:flex-row gap-2 mb-3",
					children: [/* @__PURE__ */ (0, L.jsx)(B, {
						placeholder: "Загрузить плагин из файла: имя без .cs (например, Kits)",
						value: ee,
						onChange: (e) => te(e.target.value),
						onKeyDown: (e) => {
							e.key === "Enter" && Ne();
						},
						className: "font-mono sm:max-w-96",
						maxLength: 64,
						spellCheck: !1,
						autoComplete: "off"
					}), /* @__PURE__ */ (0, L.jsxs)(R, {
						size: "sm",
						variant: "outline",
						disabled: y != null || !ee.trim(),
						onClick: () => void Ne(),
						children: [y?.startsWith("load-") ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Загрузить плагин"]
					})]
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-col gap-2 mb-3",
					children: [/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, L.jsx)(_e, { className: "pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
							/* @__PURE__ */ (0, L.jsx)(B, {
								value: k,
								onChange: (e) => ne(e.target.value),
								placeholder: "Поиск плагинов: название, автор, файл…",
								className: "pl-8 pr-8",
								maxLength: 80,
								spellCheck: !1,
								autoComplete: "off",
								"aria-label": "Поиск плагинов"
							}),
							k ? /* @__PURE__ */ (0, L.jsx)("button", {
								type: "button",
								onClick: () => ne(""),
								className: "absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:text-foreground",
								title: "Очистить поиск",
								"aria-label": "Очистить поиск",
								children: /* @__PURE__ */ (0, L.jsx)(ke, { className: "h-3.5 w-3.5" })
							}) : null
						]
					}), /* @__PURE__ */ (0, L.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, L.jsx)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							role: "group",
							"aria-label": "Фильтр плагинов",
							children: ln.map((e) => {
								let t = A === e.id;
								return /* @__PURE__ */ (0, L.jsxs)("button", {
									type: "button",
									"aria-pressed": t,
									"data-plugin-filter": e.id,
									onClick: () => re(e.id),
									className: `inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${t ? "border-sky-500/60 bg-sky-500/15 text-sky-200" : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"}`,
									style: t ? {
										borderColor: "hsl(199 89% 48% / 0.65)",
										backgroundColor: "hsl(199 89% 48% / 0.15)",
										color: "hsl(201 94% 86%)"
									} : void 0,
									children: [e.label, /* @__PURE__ */ (0, L.jsx)("span", {
										className: `tabular-nums text-[11px] ${t ? "text-sky-300/80" : "opacity-70"}`,
										children: Oe[e.id]
									})]
								}, e.id);
							})
						}), k.trim() || A !== "all" ? /* @__PURE__ */ (0, L.jsxs)("span", {
							className: "text-[11px] text-muted-foreground",
							"data-plugin-count": "shown",
							children: [
								"Показано ",
								P.length,
								" из ",
								o.length
							]
						}) : null]
					})]
				}),
				o.length === 0 ? /* @__PURE__ */ (0, L.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Плагинов нет — или список не получен. Файлы плагинов должны лежать в",
						" ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "oxide/plugins"
						}),
						" на сервере."
					]
				}) : P.length === 0 ? /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2 rounded-md border border-border px-3 py-3 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, L.jsx)("span", { children: "Плагины не найдены по заданным условиям." }), /* @__PURE__ */ (0, L.jsx)(R, {
						size: "xs",
						variant: "outline",
						onClick: () => {
							ne(""), re("all");
						},
						children: "Сбросить поиск и фильтр"
					})]
				}) : /* @__PURE__ */ (0, L.jsx)("div", {
					className: "flex flex-col gap-2",
					children: P.map(({ p: e, status: t, upd: n, hasUpdate: r, upToDate: i, tone: a }) => /* @__PURE__ */ (0, L.jsx)("div", {
						"data-plugin": e.name,
						"data-plugin-status": t,
						"data-plugin-tone": a,
						className: `rounded-md border px-3 py-2.5 transition-colors ${un[a]}`,
						style: dn[a],
						children: /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "flex flex-col sm:flex-row sm:items-start gap-2",
							children: [/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, L.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, L.jsx)("span", {
												className: "font-medium break-words",
												children: e.name
											}),
											e.title && e.title !== e.name ? /* @__PURE__ */ (0, L.jsx)("span", {
												className: "text-[11px] text-muted-foreground break-words",
												children: e.title
											}) : null,
											t === "unloaded" ? /* @__PURE__ */ (0, L.jsx)(z, {
												tone: "zinc",
												title: "Плагин выгружен (oxide.unload) — не запущен",
												children: "отключён"
											}) : null,
											t === "error" ? /* @__PURE__ */ (0, L.jsx)(z, {
												tone: "red",
												title: "Плагин есть на диске, но не запустился из-за ошибки",
												children: "ошибка запуска"
											}) : null,
											n && r ? /* @__PURE__ */ (0, L.jsxs)(z, {
												tone: "amber",
												title: `Установлена версия ${e.version || "—"}, на oxidemod.com — ${n.latestVersion}`,
												children: ["доступно обновление: ", n.latestVersion]
											}) : null,
											n && !r && i ? /* @__PURE__ */ (0, L.jsx)(z, {
												tone: "green",
												title: `На oxidemod.com та же версия (${n.latestVersion})`,
												children: "актуально"
											}) : null
										]
									}),
									/* @__PURE__ */ (0, L.jsxs)("div", {
										className: "mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, L.jsxs)("span", { children: ["Версия: ", /* @__PURE__ */ (0, L.jsx)("span", {
												className: "font-mono",
												children: e.version || "—"
											})] }),
											/* @__PURE__ */ (0, L.jsxs)("span", { children: ["Автор: ", e.author || "—"] }),
											/* @__PURE__ */ (0, L.jsxs)("span", {
												className: "font-mono",
												children: [e.file, e.durationSeconds == null ? "" : ` · ${e.durationSeconds.toFixed(2)} с`]
											}),
											n ? /* @__PURE__ */ (0, L.jsxs)("a", {
												href: n.url,
												target: "_blank",
												rel: "noopener noreferrer",
												className: "inline-flex items-center gap-1 text-sky-300 hover:underline",
												title: `Страница плагина на oxidemod.com: ${n.name} — ${n.author}`,
												children: [/* @__PURE__ */ (0, L.jsx)(se, { className: "h-3 w-3" }), " oxidemod.com"]
											}) : null
										]
									}),
									t === "error" && e.error ? /* @__PURE__ */ (0, L.jsx)("pre", {
										className: "mt-1.5 max-h-40 overflow-auto whitespace-pre-wrap break-words rounded bg-black/25 px-2 py-1.5 font-mono text-[11px] leading-snug text-red-300",
										children: e.error
									}) : null
								]
							}), /* @__PURE__ */ (0, L.jsx)("div", {
								className: "flex flex-wrap justify-end gap-1.5 shrink-0",
								children: t === "loaded" ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsxs)(R, {
									size: "xs",
									variant: "outline",
									disabled: y != null,
									onClick: () => void je(e.name),
									title: "oxide.reload <плагин>",
									children: [y === `reload-${e.name}` ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null, " Перезагрузить"]
								}), /* @__PURE__ */ (0, L.jsxs)(R, {
									size: "xs",
									variant: "danger",
									disabled: y != null,
									onClick: () => void Pe(e.name),
									title: "oxide.unload <плагин>",
									children: [y === `unload-${e.name}` ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null, " Выгрузить"]
								})] }) : /* @__PURE__ */ (0, L.jsxs)(R, {
									size: "xs",
									variant: "outline",
									disabled: y != null,
									onClick: () => void I(e.name),
									title: "oxide.load <плагин>",
									children: [y === `start-${e.name}` ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null, " Запустить"]
								})
							})]
						})
					}, `${e.index}-${e.file}`))
				}),
				/* @__PURE__ */ (0, L.jsxs)("p", {
					className: "mt-2 text-[11px] text-muted-foreground",
					children: [
						"«Загрузить плагин» выполняет ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "oxide.load <имя>"
						}),
						" для файла из",
						" ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "oxide/plugins"
						}),
						". «Перезагрузить» и «Выгрузить» действуют на запущенные плагины; «Запустить» загружает отключённый или не запустившийся плагин (",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "oxide.load <имя>"
						}),
						")."
					]
				})
			] }),
			/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
				/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, L.jsx)(le, { className: "h-4 w-4" }), " Права и группы Oxide"]
				}) }),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4",
					children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, L.jsx)(De, { className: "h-3.5 w-3.5" }),
							" Группы (",
							c.length,
							")"
						]
					}), c.length === 0 ? /* @__PURE__ */ (0, L.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Группы не получены."
					}) : /* @__PURE__ */ (0, L.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: c.map((e) => /* @__PURE__ */ (0, L.jsx)(z, {
							tone: "purple",
							children: e
						}, e))
					})] }), /* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, L.jsx)(Ce, { className: "h-3.5 w-3.5" }),
							" Зарегистрированные права (",
							u.length,
							")"
						]
					}), u.length === 0 ? /* @__PURE__ */ (0, L.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Список прав пуст или не получен."
					}) : /* @__PURE__ */ (0, L.jsx)("div", {
						className: "max-h-40 overflow-y-auto rounded-md border border-border p-2 flex flex-wrap gap-1",
						children: u.map((e) => /* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono text-[11px] rounded bg-black/30 px-1.5 py-0.5",
							children: e
						}, e))
					})] })]
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "grid grid-cols-1 xl:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "rounded-md border border-border p-3",
						children: [
							/* @__PURE__ */ (0, L.jsx)("div", {
								className: "text-sm font-medium mb-2",
								children: "Выдать или отозвать право"
							}),
							/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 mb-2",
								children: [/* @__PURE__ */ (0, L.jsxs)(kt, {
									value: ie,
									onValueChange: (e) => j(e === "revoke" ? "revoke" : "grant"),
									placeholder: "Операция",
									children: [/* @__PURE__ */ (0, L.jsx)(At, {
										value: "grant",
										children: "Выдать (grant)"
									}), /* @__PURE__ */ (0, L.jsx)(At, {
										value: "revoke",
										children: "Отозвать (revoke)"
									})]
								}), /* @__PURE__ */ (0, L.jsxs)(kt, {
									value: M,
									onValueChange: (e) => ae(e === "group" ? "group" : "user"),
									placeholder: "Кому",
									children: [/* @__PURE__ */ (0, L.jsx)(At, {
										value: "user",
										children: "Игроку (user)"
									}), /* @__PURE__ */ (0, L.jsx)(At, {
										value: "group",
										children: "Группе (group)"
									})]
								})]
							}),
							/* @__PURE__ */ (0, L.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2",
								children: [/* @__PURE__ */ (0, L.jsx)(B, {
									placeholder: M === "group" ? "Имя группы (например, admin)" : "SteamID игрока (17 цифр)",
									value: oe,
									onChange: (e) => ce(e.target.value),
									className: "font-mono",
									spellCheck: !1,
									autoComplete: "off"
								}), /* @__PURE__ */ (0, L.jsx)(B, {
									placeholder: "Право (например, kits.use)",
									value: N,
									onChange: (e) => ue(e.target.value),
									className: "font-mono",
									spellCheck: !1,
									autoComplete: "off"
								})]
							}),
							/* @__PURE__ */ (0, L.jsxs)(R, {
								size: "sm",
								disabled: y != null,
								onClick: () => Fe(),
								children: [
									y === "permission" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(le, { className: "h-3.5 w-3.5" }),
									" ",
									ie === "grant" ? "Выдать право" : "Отозвать право"
								]
							}),
							/* @__PURE__ */ (0, L.jsxs)("p", {
								className: "mt-2 text-[11px] text-muted-foreground font-mono",
								children: [
									"oxide.",
									ie,
									" ",
									M,
									" <цель> <право>"
								]
							})
						]
					}), /* @__PURE__ */ (0, L.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "rounded-md border border-border p-3",
							children: [
								/* @__PURE__ */ (0, L.jsx)("div", {
									className: "text-sm font-medium mb-2",
									children: "Группы"
								}),
								/* @__PURE__ */ (0, L.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-2",
									children: [
										/* @__PURE__ */ (0, L.jsx)(B, {
											placeholder: "Имя группы (например, vip)",
											value: de,
											onChange: (e) => pe(e.target.value),
											className: "font-mono",
											maxLength: 64,
											spellCheck: !1,
											autoComplete: "off"
										}),
										/* @__PURE__ */ (0, L.jsxs)(R, {
											size: "sm",
											variant: "outline",
											disabled: y != null,
											onClick: () => Ie("add"),
											children: [y === "group-add" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Создать"]
										}),
										/* @__PURE__ */ (0, L.jsxs)(R, {
											size: "sm",
											variant: "danger",
											disabled: y != null,
											onClick: () => Ie("remove"),
											children: [y === "group-remove" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Удалить"]
										})
									]
								}),
								/* @__PURE__ */ (0, L.jsx)("p", {
									className: "mt-2 text-[11px] text-muted-foreground font-mono",
									children: "oxide.group add|remove <группа>"
								})
							]
						}), /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "rounded-md border border-border p-3",
							children: [
								/* @__PURE__ */ (0, L.jsx)("div", {
									className: "text-sm font-medium mb-2",
									children: "Группа игрока"
								}),
								/* @__PURE__ */ (0, L.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-2 mb-2",
									children: [/* @__PURE__ */ (0, L.jsx)(B, {
										placeholder: "SteamID или имя игрока",
										value: he,
										onChange: (e) => ge(e.target.value),
										className: "font-mono",
										spellCheck: !1,
										autoComplete: "off"
									}), /* @__PURE__ */ (0, L.jsx)(B, {
										placeholder: "Группа",
										value: ve,
										onChange: (e) => ye(e.target.value),
										className: "font-mono",
										maxLength: 64,
										spellCheck: !1,
										autoComplete: "off"
									})]
								}),
								/* @__PURE__ */ (0, L.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, L.jsxs)(R, {
										size: "sm",
										variant: "outline",
										disabled: y != null,
										onClick: () => Le("add"),
										children: [y === "usergroup-add" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Добавить в группу"]
									}), /* @__PURE__ */ (0, L.jsxs)(R, {
										size: "sm",
										variant: "danger",
										disabled: y != null,
										onClick: () => Le("remove"),
										children: [y === "usergroup-remove" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Убрать из группы"]
									})]
								}),
								/* @__PURE__ */ (0, L.jsx)("p", {
									className: "mt-2 text-[11px] text-muted-foreground font-mono",
									children: "oxide.usergroup add|remove <игрок> <группа>"
								})
							]
						})]
					})]
				}),
				_ ? /* @__PURE__ */ (0, L.jsx)("p", {
					className: "mt-3 text-xs text-red-300",
					children: _
				}) : null,
				/* @__PURE__ */ (0, L.jsxs)("p", {
					className: "mt-3 text-[11px] text-muted-foreground",
					children: [
						"Списки групп и прав читаются командами ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "oxide.show groups"
						}),
						" и",
						" ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "oxide.show perms"
						}),
						". Поддерживаются только Oxide и uMod; плагины Carbon не управляются."
					]
				})
			] })
		]
	});
}
// frontend/panels/BansPanel.tsx
var mn = /^\d{17}$/;
function hn({ serverId: e, refreshKey: t, onChanged: n }) {
	let [r, i] = (0, h.useState)([]), [a, o] = (0, h.useState)(!0), [s, c] = (0, h.useState)(null), [l, u] = (0, h.useState)(0), [d, f] = (0, h.useState)(null), [p, m] = (0, h.useState)(null), [g, _] = (0, h.useState)(""), [v, y] = (0, h.useState)(""), [b, x] = (0, h.useState)(""), [S, C] = (0, h.useState)(""), [w, T] = (0, h.useState)("");
	(0, h.useEffect)(() => {
		let t = !1;
		return o(!0), We(e).then((e) => {
			t || (i(e), c(null));
		}).catch((e) => {
			t || c(H(e, "Не удалось получить список банов"));
		}).finally(() => {
			t || o(!1);
		}), () => {
			t = !0;
		};
	}, [
		e,
		t,
		l
	]), (0, h.useEffect)(() => {
		i([]), m(null), c(null);
	}, [e]);
	let E = async () => {
		let t = g.trim();
		if (!mn.test(t)) {
			m({
				tone: "err",
				text: "SteamID должен состоять из 17 цифр (например, 76561198011112222)"
			});
			return;
		}
		let r;
		if (S.trim() !== "") {
			let e = Number(S.trim());
			if (!Number.isInteger(e) || e < 1 || e > 3650) {
				m({
					tone: "err",
					text: "Срок бана должен быть целым числом от 1 до 3650 дней (пусто — бессрочно)"
				});
				return;
			}
			r = e;
		}
		f("ban"), m(null);
		try {
			let i = {
				steamId: t,
				name: v.trim() || void 0,
				reason: b.trim() || void 0,
				days: r
			}, a = r ? await Ye(e, {
				...i,
				days: r
			}) : await Je(e, i), o = a.output.split(/\r?\n/).map((e) => e.trim()).filter(Boolean)[0];
			m({
				tone: "ok",
				text: `Бан выдан: ${a.sent}${o ? ` → ${o.slice(0, 200)}` : ""}`
			}), _(""), x(""), C(""), u((e) => e + 1), n();
		} catch (e) {
			m({
				tone: "err",
				text: H(e, "Не удалось выдать бан")
			});
		} finally {
			f(null);
		}
	}, D = async (t) => {
		let r = t.trim();
		if (!mn.test(r)) m({
			tone: "err",
			text: "SteamID должен состоять из 17 цифр"
		});
		else {
			f(`unban-${r}`), m(null);
			try {
				await Xe(e, r), m({
					tone: "ok",
					text: `Игрок ${r} разбанен (unban + server.writecfg)`
				}), T(""), u((e) => e + 1), n();
			} catch (e) {
				m({
					tone: "err",
					text: H(e, "Не удалось разбанить игрока")
				});
			} finally {
				f(null);
			}
		}
	};
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
			/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, L.jsx)(xe, { className: "h-4 w-4" }), " Забанить игрока"]
			}) }),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_150px_auto] gap-2 mb-3",
				children: [
					/* @__PURE__ */ (0, L.jsx)(B, {
						placeholder: "SteamID (17 цифр)",
						value: g,
						onChange: (e) => _(e.target.value),
						className: "font-mono",
						inputMode: "numeric",
						maxLength: 17,
						spellCheck: !1,
						autoComplete: "off"
					}),
					/* @__PURE__ */ (0, L.jsx)(B, {
						placeholder: "Имя игрока (необязательно)",
						value: v,
						onChange: (e) => y(e.target.value),
						maxLength: 64
					}),
					/* @__PURE__ */ (0, L.jsx)(B, {
						placeholder: "Причина (необязательно)",
						value: b,
						onChange: (e) => x(e.target.value),
						maxLength: 128
					}),
					/* @__PURE__ */ (0, L.jsx)(B, {
						placeholder: "Дней (пусто = навсегда)",
						value: S,
						onChange: (e) => C(e.target.value),
						inputMode: "numeric"
					}),
					/* @__PURE__ */ (0, L.jsxs)(R, {
						size: "sm",
						variant: "danger",
						disabled: d != null || !g.trim(),
						onClick: () => void E(),
						children: [d === "ban" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(A, { className: "h-3.5 w-3.5" }), " Забанить"]
					})
				]
			}),
			/* @__PURE__ */ (0, L.jsxs)("p", {
				className: "text-[11px] text-muted-foreground",
				children: [
					"Выполняется ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "banid <SteamID> \"имя\" \"причина\""
					}),
					" (для срочного бана добавляется срок в днях), затем кик игрока и",
					" ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "server.writecfg"
					}),
					", чтобы бан сохранился после перезапуска."
				]
			})
		] }), /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [
						/* @__PURE__ */ (0, L.jsx)(A, { className: "h-4 w-4" }),
						" Активные баны (",
						r.length,
						")",
						a ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3.5 w-3.5 text-muted-foreground" }) : null
					]
				}) }), /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, L.jsx)(B, {
							placeholder: "Разбанить по SteamID…",
							value: w,
							onChange: (e) => T(e.target.value),
							onKeyDown: (e) => {
								e.key === "Enter" && D(w);
							},
							className: "w-56 font-mono",
							maxLength: 17,
							spellCheck: !1,
							autoComplete: "off"
						}),
						/* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: d != null || !w.trim(),
							onClick: () => void D(w),
							children: [d && d.startsWith("unban-") ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Разбанить"]
						}),
						/* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: a,
							onClick: () => u((e) => e + 1),
							children: [/* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Обновить"]
						})
					]
				})]
			}),
			s ? /* @__PURE__ */ (0, L.jsxs)("div", {
				className: "mb-3 rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
				children: ["Не удалось получить список банов: ", s]
			}) : null,
			a && r.length === 0 ? /* @__PURE__ */ (0, L.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Загрузка списка банов…"
			}) : r.length === 0 ? /* @__PURE__ */ (0, L.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: s ? "Список банов недоступен." : "Забаненных игроков нет — команда banlistex вернула пустой список."
			}) : /* @__PURE__ */ (0, L.jsx)("div", {
				className: "max-h-[420px] overflow-y-auto rounded-md border border-border",
				children: /* @__PURE__ */ (0, L.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, L.jsx)("thead", { children: /* @__PURE__ */ (0, L.jsxs)("tr", {
						className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2",
								children: "Игрок"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2 hidden md:table-cell",
								children: "Причина"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2",
								children: "Срок"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2 text-right",
								children: "Действия"
							})
						]
					}) }), /* @__PURE__ */ (0, L.jsx)("tbody", { children: r.map((e) => /* @__PURE__ */ (0, L.jsxs)("tr", {
						className: "border-t border-border",
						children: [
							/* @__PURE__ */ (0, L.jsxs)("td", {
								className: "px-3 py-2",
								children: [/* @__PURE__ */ (0, L.jsx)("div", {
									className: "font-medium",
									children: e.name || "—"
								}), /* @__PURE__ */ (0, L.jsx)("div", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: e.steamId
								})]
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 hidden md:table-cell text-xs text-muted-foreground",
								children: e.reason || "—"
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 text-xs",
								children: e.permanent ? /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "red",
									children: "бессрочно"
								}) : /* @__PURE__ */ (0, L.jsxs)("span", {
									className: "text-muted-foreground",
									children: ["до ", Pt(e.expiresAt)]
								})
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 text-right",
								children: /* @__PURE__ */ (0, L.jsxs)(R, {
									size: "xs",
									variant: "outline",
									disabled: d != null,
									onClick: () => void D(e.steamId),
									children: [d === `unban-${e.steamId}` ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null, " Разбанить"]
								})
							})
						]
					}, `${e.steamId}-${e.expiresAt ?? "perm"}`)) })]
				})
			}),
			p ? /* @__PURE__ */ (0, L.jsx)("p", {
				className: `mt-3 text-xs ${p.tone === "ok" ? "text-emerald-300" : "text-red-300"}`,
				children: p.text
			}) : null,
			/* @__PURE__ */ (0, L.jsxs)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: [
					"Список читается командой ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "banlistex"
					}),
					". Разбан работает для любого бана на сервере, в том числе выданного вне панели: ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "unban <SteamID>"
					}),
					" +",
					" ",
					/* @__PURE__ */ (0, L.jsx)("span", {
						className: "font-mono",
						children: "server.writecfg"
					}),
					"."
				]
			})
		] })]
	});
}
// frontend/panels/AuditPanel.tsx
var gn = [
	20,
	50,
	100
], _n = {
	actions: [],
	total: 0,
	page: 1,
	pageSize: 20,
	users: []
}, vn = {
	user: "",
	action: "",
	search: "",
	from: "",
	to: "",
	pageSize: 20
};
function yn({ serverId: e, refreshKey: t }) {
	let [n, r] = (0, h.useState)(vn), [i, a] = (0, h.useState)(vn), [o, s] = (0, h.useState)(1), [c, l] = (0, h.useState)(_n), [u, d] = (0, h.useState)(!0), [f, p] = (0, h.useState)(null), [m, g] = (0, h.useState)(0);
	(0, h.useEffect)(() => {
		r(vn), a(vn), s(1), l(_n);
	}, [e]);
	let _ = (0, h.useMemo)(() => ({
		user: i.user || void 0,
		action: i.action || void 0,
		search: i.search.trim() || void 0,
		from: i.from || void 0,
		to: i.to || void 0,
		page: o,
		pageSize: i.pageSize
	}), [i, o]), v = (0, h.useCallback)(async () => {
		d(!0), p(null);
		try {
			let t = await yt(e, _);
			l(t);
			let n = Math.max(1, Math.ceil(t.total / t.pageSize));
			t.page > n && s(n);
		} catch (e) {
			p(H(e, "Не удалось загрузить журнал действий"));
		} finally {
			d(!1);
		}
	}, [e, _]);
	(0, h.useEffect)(() => {
		v();
	}, [
		v,
		t,
		m
	]);
	let y = Math.max(1, Math.ceil(c.total / Math.max(1, c.pageSize))), b = !!(i.user || i.action || i.search || i.from || i.to), x = () => {
		let e = (e) => e === "__all__" ? "" : e;
		s(1), a({
			...n,
			user: e(n.user),
			action: e(n.action),
			search: n.search.trim()
		});
	}, S = () => {
		r(vn), a(vn), s(1);
	}, C = bt(e, {
		user: i.user || void 0,
		action: i.action || void 0,
		search: i.search.trim() || void 0,
		from: i.from || void 0,
		to: i.to || void 0
	});
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [/* @__PURE__ */ (0, L.jsx)(ce, { className: "h-4 w-4" }), " Фильтры журнала"]
				}) }), /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, L.jsxs)(R, {
						size: "sm",
						variant: "outline",
						disabled: u,
						onClick: () => g((e) => e + 1),
						children: [/* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Обновить"]
					}), /* @__PURE__ */ (0, L.jsxs)("a", {
						href: C,
						download: !0,
						className: "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-border bg-transparent h-7 px-2.5 text-xs font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground",
						title: "Скачать отфильтрованный журнал в CSV (Excel)",
						children: [/* @__PURE__ */ (0, L.jsx)(oe, { className: "h-3.5 w-3.5" }), " Экспорт CSV"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_150px_150px_120px] gap-2 mb-3",
				children: [
					/* @__PURE__ */ (0, L.jsxs)(kt, {
						value: n.user,
						onValueChange: (e) => r((t) => ({
							...t,
							user: e
						})),
						placeholder: "Все администраторы",
						children: [/* @__PURE__ */ (0, L.jsx)(At, {
							value: "__all__",
							children: "Все администраторы"
						}), c.users.map((e) => /* @__PURE__ */ (0, L.jsx)(At, {
							value: e.id,
							children: e.name || e.id
						}, e.id))]
					}),
					/* @__PURE__ */ (0, L.jsxs)(kt, {
						value: n.action,
						onValueChange: (e) => r((t) => ({
							...t,
							action: e
						})),
						placeholder: "Все действия",
						children: [/* @__PURE__ */ (0, L.jsx)(At, {
							value: "__all__",
							children: "Все действия"
						}), Vt.map((e) => /* @__PURE__ */ (0, L.jsxs)(At, {
							value: e,
							children: [
								Ht(e),
								" (",
								e,
								")"
							]
						}, e))]
					}),
					/* @__PURE__ */ (0, L.jsx)(B, {
						placeholder: "Поиск по команде, цели, деталям…",
						value: n.search,
						onChange: (e) => r((t) => ({
							...t,
							search: e.target.value
						})),
						onKeyDown: (e) => {
							e.key === "Enter" && x();
						}
					}),
					/* @__PURE__ */ (0, L.jsx)(B, {
						type: "date",
						value: n.from,
						onChange: (e) => r((t) => ({
							...t,
							from: e.target.value
						})),
						"aria-label": "Дата с",
						title: "Дата с (включительно)"
					}),
					/* @__PURE__ */ (0, L.jsx)(B, {
						type: "date",
						value: n.to,
						onChange: (e) => r((t) => ({
							...t,
							to: e.target.value
						})),
						"aria-label": "Дата по",
						title: "Дата по (включительно)"
					}),
					/* @__PURE__ */ (0, L.jsx)(kt, {
						value: String(n.pageSize),
						onValueChange: (e) => r((t) => ({
							...t,
							pageSize: Number(e) || 20
						})),
						placeholder: "На странице",
						children: gn.map((e) => /* @__PURE__ */ (0, L.jsxs)(At, {
							value: String(e),
							children: ["По ", e]
						}, e))
					})
				]
			}),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, L.jsx)(R, {
						size: "sm",
						disabled: u,
						onClick: x,
						children: "Применить фильтры"
					}),
					/* @__PURE__ */ (0, L.jsxs)(R, {
						size: "sm",
						variant: "ghost",
						disabled: u,
						onClick: S,
						children: [/* @__PURE__ */ (0, L.jsx)(ke, { className: "h-3.5 w-3.5" }), " Сбросить"]
					}),
					/* @__PURE__ */ (0, L.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [
							"Найдено записей: ",
							/* @__PURE__ */ (0, L.jsx)("span", {
								className: "font-mono",
								children: c.total
							}),
							b ? " (с учётом фильтров)" : ""
						]
					})
				]
			})
		] }), /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [
						/* @__PURE__ */ (0, L.jsx)(ge, { className: "h-4 w-4" }),
						" Журнал действий",
						u ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3.5 w-3.5 text-muted-foreground" }) : null
					]
				}) }), /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex items-center gap-2 text-xs",
					children: [
						/* @__PURE__ */ (0, L.jsxs)(R, {
							size: "xs",
							variant: "outline",
							disabled: u || o <= 1,
							onClick: () => s((e) => Math.max(1, e - 1)),
							children: [/* @__PURE__ */ (0, L.jsx)(re, { className: "h-3 w-3" }), " Назад"]
						}),
						/* @__PURE__ */ (0, L.jsxs)("span", {
							className: "text-muted-foreground",
							children: [
								"Стр. ",
								/* @__PURE__ */ (0, L.jsx)("span", {
									className: "font-mono",
									children: Math.min(o, y)
								}),
								" из",
								" ",
								/* @__PURE__ */ (0, L.jsx)("span", {
									className: "font-mono",
									children: y
								})
							]
						}),
						/* @__PURE__ */ (0, L.jsxs)(R, {
							size: "xs",
							variant: "outline",
							disabled: u || o >= y,
							onClick: () => s((e) => Math.min(y, e + 1)),
							children: ["Вперёд ", /* @__PURE__ */ (0, L.jsx)(ie, { className: "h-3 w-3" })]
						})
					]
				})]
			}),
			f ? /* @__PURE__ */ (0, L.jsx)("div", {
				className: "mb-3 rounded-md border border-red-700/40 bg-red-950/30 px-3 py-2 text-xs text-red-300",
				children: f
			}) : null,
			!u && c.actions.length === 0 && !f ? /* @__PURE__ */ (0, L.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: b ? "По выбранным фильтрам записей нет. Попробуйте сбросить фильтры или изменить период." : "Журнал пока пуст: действия администраторов (команды, кики, баны, настройки) появятся здесь."
			}) : null,
			c.actions.length > 0 ? /* @__PURE__ */ (0, L.jsx)("div", {
				className: "overflow-x-auto rounded-md border border-border",
				children: /* @__PURE__ */ (0, L.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, L.jsx)("thead", { children: /* @__PURE__ */ (0, L.jsxs)("tr", {
						className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2 whitespace-nowrap",
								children: "Время"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2",
								children: "Администратор"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2",
								children: "Действие"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2",
								children: "Команда"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2 hidden lg:table-cell",
								children: "Цель"
							}),
							/* @__PURE__ */ (0, L.jsx)("th", {
								className: "px-3 py-2 hidden xl:table-cell",
								children: "Детали"
							})
						]
					}) }), /* @__PURE__ */ (0, L.jsx)("tbody", { children: c.actions.map((e, t) => /* @__PURE__ */ (0, L.jsxs)("tr", {
						className: "border-t border-border align-top",
						children: [
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 whitespace-nowrap font-mono text-[11px] text-muted-foreground",
								children: Pt(e.createdAt)
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 text-xs",
								children: e.createdByName || e.createdBy || /* @__PURE__ */ (0, L.jsx)("span", {
									className: "text-muted-foreground",
									children: "система"
								})
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2",
								children: /* @__PURE__ */ (0, L.jsx)(z, {
									tone: bn(e.action),
									title: e.action,
									children: Ht(e.action)
								})
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 font-mono text-[12px] break-all max-w-[420px]",
								children: e.command || "—"
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 hidden lg:table-cell font-mono text-[11px] break-all max-w-[220px]",
								children: e.target || "—"
							}),
							/* @__PURE__ */ (0, L.jsx)("td", {
								className: "px-3 py-2 hidden xl:table-cell text-xs text-muted-foreground break-words max-w-[320px]",
								children: e.detail || "—"
							})
						]
					}, e.id ?? e._id ?? `${e.createdAt ?? ""}-${t}`)) })]
				})
			}) : null,
			/* @__PURE__ */ (0, L.jsx)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: "Журнал хранит последние действия администраторов (до 1000 записей на сервер). Экспорт CSV учитывает выбранные фильтры и открывается в Excel; время указано в локальном формате."
			})
		] })]
	});
}
function bn(e) {
	return [
		"kick",
		"ban",
		"tempban",
		"restart",
		"unban"
	].includes(e) ? "red" : [
		"mute",
		"unmute",
		"settings",
		"oxide_unload"
	].includes(e) ? "amber" : e.startsWith("oxide") ? "purple" : [
		"save",
		"writecfg",
		"say",
		"time",
		"weather",
		"cvar"
	].includes(e) ? "green" : [
		"command",
		"refresh-players",
		"rcon-test"
	].includes(e) ? "blue" : "zinc";
}
// frontend/panels/SettingsPanel.tsx
function xn({ serverId: e, settings: t, transport: n, connection: r, onUpdated: i, onTransport: a, onConnection: o, onChanged: s }) {
	let [c, l] = (0, h.useState)(t.enabled), [u, d] = (0, h.useState)(t.rconHost), [f, p] = (0, h.useState)(t.rconPort ? String(t.rconPort) : ""), [m, g] = (0, h.useState)(""), [_, v] = (0, h.useState)(null), [y, b] = (0, h.useState)(null), [x, S] = (0, h.useState)(null), [C, w] = (0, h.useState)(!1);
	(0, h.useEffect)(() => {
		l(t.enabled), d(t.rconHost), p(t.rconPort ? String(t.rconPort) : ""), g("");
	}, [
		t.serverId,
		t.enabled,
		t.rconHost,
		t.rconPort,
		t.rconConfigured
	]), (0, h.useEffect)(() => {
		S(null), b(null), g("");
	}, [e]);
	let T = async () => {
		w(!0);
		try {
			a(await Fe(e));
		} catch (e) {
			b({
				tone: "err",
				text: H(e, "Не удалось определить параметры RCON")
			});
		} finally {
			w(!1);
		}
	}, E = async (t, n) => {
		let r = f.trim(), a = 0;
		if (r !== "") {
			let e = Number(r);
			if (!Number.isInteger(e) || e < 1 || e > 65535) return b({
				tone: "err",
				text: "Порт RCON должен быть целым числом от 1 до 65535 (пусто — автоопределение)"
			}), !1;
			a = e;
		}
		let o = u.trim();
		if (o.length > 253 || /[\s/?#@]/.test(o)) return b({
			tone: "err",
			text: "Некорректный адрес RCON: укажите IP или домен без протокола, пути и пробелов (пусто — основной IP сервера)"
		}), !1;
		v(t), b(null);
		try {
			let t = {
				enabled: c,
				rconHost: o,
				rconPort: a
			};
			return n && m && (t.rconPassword = m), i(await Pe(e, t)), g(""), s(), !0;
		} catch (e) {
			return b({
				tone: "err",
				text: H(e, "Не удалось сохранить настройки")
			}), !1;
		} finally {
			v(null);
		}
	}, D = async () => {
		await E("save", !0) && (b({
			tone: "ok",
			text: "Настройки сохранены"
		}), await T(), c && !r.connected && await te());
	}, O = async () => {
		if (typeof window > "u" || window.confirm("Удалить сохранённый вручную пароль RCON для этого сервера?")) {
			v("clear-pass"), b(null);
			try {
				i(await Pe(e, { rconPassword: "" })), s(), b({
					tone: "ok",
					text: "Сохранённый пароль RCON удалён — используется автоопределение"
				});
			} catch (e) {
				b({
					tone: "err",
					text: H(e, "Не удалось удалить пароль")
				});
			} finally {
				v(null);
			}
		}
	}, ee = async () => {
		if (S(null), await E("test", !0)) {
			v("test"), b(null);
			try {
				let t = await Ie(e);
				S(t), b({
					tone: "ok",
					text: `RCON доступен: ${t.host}:${t.port} · ${t.sourceLabel || t.source} · ответ ${t.latencyMs} мс`
				}), await T(), s();
			} catch (e) {
				b({
					tone: "err",
					text: H(e, "Не удалось подключиться к RCON")
				});
			} finally {
				v(null);
			}
		}
	}, te = async () => {
		v("connect"), b(null);
		try {
			let t = await Le(e);
			o(t.connection), t.transport && a(t.transport), t.available ? b({
				tone: "ok",
				text: "Подключение к RCON установлено — консоль и чат обновляются в реальном времени"
			}) : b({
				tone: "err",
				text: t.reason || "RCON недоступен"
			});
		} catch (e) {
			b({
				tone: "err",
				text: H(e, "Не удалось подключиться к RCON")
			});
		} finally {
			v(null);
		}
	}, k = async () => {
		v("disconnect"), b(null);
		try {
			o(await Re(e)), b({
				tone: "ok",
				text: "Соединение RCON закрыто"
			});
		} catch (e) {
			b({
				tone: "err",
				text: H(e, "Не удалось отключиться")
			});
		} finally {
			v(null);
		}
	}, A = n;
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [t.enabled ? null : /* @__PURE__ */ (0, L.jsx)("div", {
			className: "rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
			children: "Rust Admin выключен для этого сервера: консоль, игроки, чат, баны и Oxide недоступны до включения. Включите его ниже и сохраните настройки."
		}), /* @__PURE__ */ (0, L.jsxs)("div", {
			className: "grid grid-cols-1 xl:grid-cols-2 gap-4",
			children: [/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
				/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, L.jsx)(be, { className: "h-4 w-4" }), " Включение и доступ"]
				}) }),
				/* @__PURE__ */ (0, L.jsxs)("label", {
					className: "flex items-start gap-2.5 cursor-pointer select-none mb-3",
					children: [/* @__PURE__ */ (0, L.jsx)("input", {
						type: "checkbox",
						className: "mt-0.5 accent-current",
						checked: c,
						onChange: (e) => l(e.target.checked)
					}), /* @__PURE__ */ (0, L.jsxs)("span", { children: [/* @__PURE__ */ (0, L.jsx)("span", {
						className: "block text-sm font-medium",
						children: "Rust Admin включён для этого сервера"
					}), /* @__PURE__ */ (0, L.jsx)("span", {
						className: "block text-xs text-muted-foreground mt-0.5",
						children: "Пока флажок снят, вкладка не отправляет команды на сервер и не открывает WebRCON. Включение требует права на изменение сервера (server.write / console.write / admin.write)."
					})] })]
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							disabled: _ != null,
							onClick: () => void D(),
							children: [_ === "save" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(he, { className: "h-3.5 w-3.5" }), " Сохранить настройки"]
						}),
						/* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: _ != null,
							onClick: () => void ee(),
							children: [_ === "test" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(Se, { className: "h-3.5 w-3.5" }), " Проверить RCON"]
						}),
						r.connected || r.connecting ? /* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: _ != null,
							onClick: () => void k(),
							children: [_ === "disconnect" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : null, " Отключиться"]
						}) : /* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: _ != null || !t.enabled,
							onClick: () => void te(),
							children: [_ === "connect" ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(de, { className: "h-3.5 w-3.5" }), " Подключиться"]
						})
					]
				}),
				/* @__PURE__ */ (0, L.jsxs)("p", {
					className: "mt-2 text-[11px] text-muted-foreground",
					children: [
						"«Проверить RCON» отправляет безвредную команду ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "serverinfo"
						}),
						" на отдельном соединении, а затем оставляет постоянное подключение для консоли и чата. Результат проверки записывается в журнал."
					]
				}),
				y ? /* @__PURE__ */ (0, L.jsx)("div", {
					className: `mt-3 rounded-md border px-3 py-2 text-xs ${y.tone === "ok" ? "border-emerald-700/40 bg-emerald-950/30 text-emerald-300" : "border-red-700/40 bg-red-950/30 text-red-300"}`,
					children: y.text
				}) : null,
				x ? /* @__PURE__ */ (0, L.jsxs)("div", {
					className: "mt-3 rounded-md border border-border bg-black/20 px-3 py-2 text-xs space-y-1",
					children: [/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, L.jsx)(z, {
								tone: "green",
								children: "RCON OK"
							}),
							/* @__PURE__ */ (0, L.jsxs)("span", {
								className: "font-mono",
								children: [
									x.host,
									":",
									x.port
								]
							}),
							/* @__PURE__ */ (0, L.jsx)(z, {
								tone: "blue",
								children: x.sourceLabel || x.source
							}),
							/* @__PURE__ */ (0, L.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									"ответ ",
									x.latencyMs,
									" мс"
								]
							})
						]
					}), x.output ? /* @__PURE__ */ (0, L.jsx)("div", {
						className: "font-mono text-[11px] text-muted-foreground break-words",
						children: x.output
					}) : null]
				}) : null
			] }), /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 mb-3",
					children: [/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
						className: "flex items-center gap-2 mb-0",
						children: [/* @__PURE__ */ (0, L.jsx)(ne, { className: "h-4 w-4" }), " Параметры подключения"]
					}) }), /* @__PURE__ */ (0, L.jsxs)(R, {
						size: "xs",
						variant: "outline",
						disabled: C,
						onClick: () => void T(),
						children: [C ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, L.jsx)(me, { className: "h-3 w-3" }), " Определить заново"]
					})]
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "mb-4 rounded-md border border-border p-3 space-y-1.5 text-xs",
					children: [
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, L.jsx)(z, {
									tone: A?.available ? "green" : A ? "amber" : "zinc",
									children: A ? A.available ? "WebRCON доступен" : "WebRCON недоступен" : "Проверка…"
								}),
								/* @__PURE__ */ (0, L.jsx)(z, {
									tone: r.connected ? "green" : r.connecting ? "amber" : "zinc",
									children: r.connected ? "Подключён" : r.connecting ? "Подключение…" : "Отключён"
								}),
								A?.sourceLabel ? /* @__PURE__ */ (0, L.jsxs)(z, {
									tone: "blue",
									children: ["источник: ", A.sourceLabel]
								}) : null
							]
						}),
						A?.available ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
							/* @__PURE__ */ (0, L.jsxs)("div", { children: [
								"Адрес: ",
								/* @__PURE__ */ (0, L.jsxs)("span", {
									className: "font-mono",
									children: [
										A.host,
										":",
										A.port
									]
								}),
								A.portSourceLabel ? /* @__PURE__ */ (0, L.jsxs)("span", {
									className: "text-muted-foreground",
									children: [" · порт: ", A.portSourceLabel]
								}) : null
							] }),
							A.cfgPath ? /* @__PURE__ */ (0, L.jsxs)("div", {
								className: "text-muted-foreground",
								children: ["Конфиг: ", /* @__PURE__ */ (0, L.jsx)("span", {
									className: "font-mono break-all",
									children: A.cfgPath
								})]
							}) : null,
							A.envKeys && A.envKeys.length > 0 ? /* @__PURE__ */ (0, L.jsxs)("div", {
								className: "text-muted-foreground",
								title: "Имена переменных окружения сервера (значения не показываются)",
								children: ["Переменные окружения RCON: ", /* @__PURE__ */ (0, L.jsx)("span", {
									className: "font-mono",
									children: A.envKeys.join(", ")
								})]
							}) : /* @__PURE__ */ (0, L.jsx)("div", {
								className: "text-muted-foreground",
								children: "В окружении сервера нет переменных с RCON в названии (ожидаются RCON_PASS и RCON_PORT)."
							})
						] }) : A?.reason ? /* @__PURE__ */ (0, L.jsx)("div", {
							className: "text-amber-300",
							children: A.reason
						}) : null,
						A && A.envKeys && A.envKeys.length > 0 && !A.available ? /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "text-muted-foreground",
							children: ["Переменные окружения RCON: ", /* @__PURE__ */ (0, L.jsx)("span", {
								className: "font-mono",
								children: A.envKeys.join(", ")
							})]
						}) : null,
						r.lastError ? /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "text-red-300 break-words",
							children: ["Последняя ошибка соединения: ", r.lastError]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("label", {
							className: "block text-xs font-medium text-muted-foreground mb-1",
							htmlFor: "rust-rcon-host",
							children: "Адрес RCON (необязательно)"
						}), /* @__PURE__ */ (0, L.jsx)(B, {
							id: "rust-rcon-host",
							value: u,
							onChange: (e) => d(e.target.value),
							placeholder: "Пусто — основной IP сервера из панели",
							className: "font-mono",
							maxLength: 253,
							spellCheck: !1,
							autoComplete: "off"
						})] }),
						/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("label", {
								className: "block text-xs font-medium text-muted-foreground mb-1",
								htmlFor: "rust-rcon-port",
								children: "Порт RCON (необязательно)"
							}), /* @__PURE__ */ (0, L.jsx)(B, {
								id: "rust-rcon-port",
								value: f,
								onChange: (e) => p(e.target.value),
								placeholder: "Пусто — автоопределение (28016)",
								inputMode: "numeric",
								className: "font-mono",
								maxLength: 5,
								spellCheck: !1,
								autoComplete: "off"
							})] }), /* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsxs)("label", {
								className: "block text-xs font-medium text-muted-foreground mb-1",
								htmlFor: "rust-rcon-pass",
								children: [
									/* @__PURE__ */ (0, L.jsx)(le, { className: "inline h-3 w-3 mr-1" }),
									"Пароль RCON ",
									t.rconConfigured ? /* @__PURE__ */ (0, L.jsx)(z, {
										tone: "green",
										children: "сохранён"
									}) : /* @__PURE__ */ (0, L.jsx)(z, {
										tone: "zinc",
										children: "не задан"
									})
								]
							}), /* @__PURE__ */ (0, L.jsx)(B, {
								id: "rust-rcon-pass",
								type: "password",
								value: m,
								onChange: (e) => g(e.target.value),
								placeholder: t.rconConfigured ? "Оставьте пустым, чтобы не менять" : "Пусто — из server.cfg / +rcon.password",
								className: "font-mono",
								maxLength: 128,
								spellCheck: !1,
								autoComplete: "new-password"
							})] })]
						}),
						t.rconConfigured ? /* @__PURE__ */ (0, L.jsxs)(R, {
							size: "xs",
							variant: "ghost",
							disabled: _ != null,
							onClick: () => void O(),
							children: [_ === "clear-pass" ? /* @__PURE__ */ (0, L.jsx)(V, { className: "h-3 w-3" }) : null, " Удалить сохранённый пароль"]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, L.jsxs)("p", {
					className: "mt-3 text-[11px] text-muted-foreground",
					children: [
						"Пароль RCON хранится на сервере панели только для записи и никогда не возвращается в ответах API — вкладка знает лишь, задан ли он. Ручные значения имеют приоритет над автоопределением. Источники автоопределения: команда запуска (",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "+rcon.port"
						}),
						", ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "+rcon.password"
						}),
						",",
						" ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "+rcon.web true"
						}),
						", ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "+server.identity"
						}),
						"), переменные окружения (",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "RCON_PORT"
						}),
						", ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "RCON_PASS"
						}),
						" /",
						" ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "RCON_PASSWORD"
						}),
						") и конфиг сервера",
						" ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "server/<identity>/cfg/server.cfg"
						}),
						" / ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "rustserver.cfg"
						}),
						"."
					]
				})
			] })]
		})]
	});
}
// frontend/components.tsx
var Sn = {
	connected: !1,
	connecting: !1,
	host: null,
	port: null,
	source: null,
	lastError: null
}, Cn = [
	{
		id: "console",
		label: "Консоль",
		icon: we
	},
	{
		id: "players",
		label: "Игроки",
		icon: De
	},
	{
		id: "chat",
		label: "Чат",
		icon: ue
	},
	{
		id: "server",
		label: "Сервер",
		icon: ye
	},
	{
		id: "oxide",
		label: "Oxide/uMod",
		icon: fe
	},
	{
		id: "bans",
		label: "Баны",
		icon: A
	},
	{
		id: "audit",
		label: "Журнал",
		icon: ge
	},
	{
		id: "settings",
		label: "Настройки",
		icon: be
	}
], wn = 600, Tn = 400;
function En(e) {
	return {
		key: `${e.ts ?? ""}-${e.userId}-${e.time ?? ""}-${Math.random().toString(36).slice(2, 8)}`,
		ts: e.ts ?? (/* @__PURE__ */ new Date()).toISOString(),
		channel: Number(e.channel ?? 0),
		username: e.username || "Неизвестный",
		message: e.message ?? "",
		userId: e.userId ?? ""
	};
}
function Dn({ serverId: e }) {
	let [t, n] = (0, h.useState)("console"), [r, i] = (0, h.useState)(0), [a, o] = (0, h.useState)(null), [s, c] = (0, h.useState)(null), [l, u] = (0, h.useState)(Sn), [d, f] = (0, h.useState)(!0), [p, m] = (0, h.useState)(null), [g, _] = (0, h.useState)(!1), [v, y] = (0, h.useState)(null), [b, x] = (0, h.useState)(null), [S, C] = (0, h.useState)([]), [w, T] = (0, h.useState)(null), [E, D] = (0, h.useState)(null), [O, ee] = (0, h.useState)(null), [te, k] = (0, h.useState)(null), [ne, A] = (0, h.useState)([]), [re, ie] = (0, h.useState)([]), [j, M] = (0, h.useState)(!1), [oe, se] = (0, h.useState)(0), [ce, le] = (0, h.useState)(() => Date.now()), N = (0, h.useRef)(0), ue = (0, h.useRef)(!1), de = (0, h.useRef)(!1), fe = (0, h.useRef)(l);
	fe.current = l;
	let he = (0, h.useRef)(e);
	he.current = e;
	let ge = () => `${Date.now()}-${++N.current}`, _e = (0, h.useCallback)(() => se((e) => e + 1), []), ve = (0, h.useCallback)((e) => {
		e.length && A((t) => {
			let n = e.map((e) => ({
				key: ge(),
				ts: e.ts ?? (/* @__PURE__ */ new Date()).toISOString(),
				line: e.line,
				kind: e.kind ?? "out"
			})), r = [...t, ...n];
			return r.length > wn ? r.slice(-600) : r;
		});
	}, []), ye = (0, h.useCallback)(() => A([]), []), xe = (0, h.useCallback)(async (e = !1) => {
		let t = he.current;
		try {
			let e = await Be(t);
			if (he.current !== t) return;
			y(e), x(e.fetchedAt), e.oxide !== null && e.oxide !== void 0 && (ee(e.oxide), k(e.oxideVersion)), e.connection && u(e.connection), D(null);
		} catch (n) {
			!e && he.current === t && D(H(n, "Не удалось получить serverinfo"));
		}
	}, []), Se = (0, h.useCallback)(async (e = !1) => {
		let t = he.current;
		try {
			let n = await Ve(t);
			if (he.current !== t) return;
			C(n), T((/* @__PURE__ */ new Date()).toISOString()), e || D(null);
		} catch (n) {
			!e && he.current === t && D(H(n, "Не удалось получить playerlist"));
		}
	}, []), Ce = (0, h.useCallback)(async () => {
		let e = he.current;
		try {
			let t = await Ue(e);
			if (he.current !== e) return;
			C(t.players), T((/* @__PURE__ */ new Date()).toISOString()), D(null), _e();
		} catch (e) {
			try {
				await Se(!1);
			} catch {
				D(H(e, "Не удалось обновить список игроков"));
			}
		}
	}, [_e, Se]);
	(0, h.useEffect)(() => {
		let t = !1;
		return de.current = !1, ue.current = !1, n("console"), o(null), c(null), u(Sn), f(!0), m(null), y(null), x(null), C([]), T(null), D(null), ee(null), k(null), A([]), ie([]), se(0), (async () => {
			try {
				let [n, r] = await Promise.all([Ne(e), Fe(e).catch(() => null)]);
				if (t) return;
				if (o(n), u(n.connection), de.current = n.settings.enabled, r && c(r), f(!1), n.settings.enabled) try {
					let n = await Le(e);
					if (t) return;
					u(n.connection), n.transport && c(n.transport), n.available ? (xe(!1), Se(!1)) : n.reason && D(n.reason);
				} catch (e) {
					t || D(H(e, "Не удалось подключиться к RCON"));
				}
			} catch (e) {
				if (t) return;
				m(H(e, "Не удалось загрузить данные Rust Admin")), f(!1);
			}
		})(), () => {
			t = !0;
		};
	}, [
		e,
		r,
		xe,
		Se
	]), (0, h.useEffect)(() => {
		let t = Ct(e, (t) => {
			if (he.current === e) switch (t.type) {
				case "console":
					t.lines.length > 0 && ve(t.lines.map((e) => ({
						line: e.line,
						kind: "out",
						ts: e.ts
					})));
					break;
				case "chat":
					ie((e) => {
						let n = [...e, En(t.chat)];
						return n.length > Tn ? n.slice(-400) : n;
					});
					break;
				case "connection":
					u(t.connection);
					break;
				case "changed": se((e) => e + 1);
			}
		}, (t) => {
			he.current === e && M(t);
		});
		return () => {
			t(), M(!1);
		};
	}, [e, ve]), (0, h.useEffect)(() => {
		if (!l.connected || ue.current) return;
		ue.current = !0;
		let t = e, n = !1;
		return ze(t).then((e) => {
			n || he.current !== t || (e.lines.length > 0 && A((t) => t.length > 0 ? t : e.lines.slice(-600).map((e) => ({
				key: ge(),
				ts: e.ts,
				line: e.line,
				kind: "out"
			}))), e.chats.length > 0 && ie((t) => t.length > 0 ? t : e.chats.slice(-200).map(En)), e.connection && u(e.connection));
		}).catch(() => {
			ue.current = !1;
		}), () => {
			n = !0;
		};
	}, [l.connected, e]), (0, h.useEffect)(() => {
		l.connected && de.current && (xe(!1), Se(!1));
	}, [
		l.connected,
		xe,
		Se
	]), (0, h.useEffect)(() => {
		if (!a?.settings.enabled) return;
		let t = !1, n = async () => {
			if (!t && (typeof document > "u" || document.visibilityState !== "hidden")) {
				if (fe.current.connected) xe(!0), Se(!0);
				else try {
					let n = await Le(e);
					if (t) return;
					n.transport && c(n.transport), u(n.connection), !n.available && n.reason && D(n.reason), n.available && D(null);
				} catch {}
			}
		}, r = setInterval(() => void n(), 15e3), i = () => {
			typeof document < "u" && document.visibilityState === "visible" && n();
		};
		return typeof document < "u" && document.addEventListener("visibilitychange", i), () => {
			t = !0, clearInterval(r), typeof document < "u" && document.removeEventListener("visibilitychange", i);
		};
	}, [
		e,
		a?.settings.enabled,
		xe,
		Se
	]), (0, h.useEffect)(() => {
		let e = setInterval(() => le(Date.now()), 1e4);
		return () => clearInterval(e);
	}, []);
	let we = async () => {
		_(!0);
		try {
			let [t, n] = await Promise.all([Ne(e).catch(() => null), Fe(e).catch(() => null)]);
			if (t && (o(t), u(t.connection), de.current = t.settings.enabled), n && c(n), de.current) {
				if (l.connected) await Promise.all([xe(!1), Se(!1)]);
				else try {
					let t = await Le(e);
					u(t.connection), t.transport && c(t.transport), t.available ? await Promise.all([xe(!1), Se(!1)]) : t.reason && D(t.reason);
				} catch (e) {
					D(H(e, "Не удалось подключиться к RCON"));
				}
				se((e) => e + 1);
			}
		} finally {
			_(!1);
		}
	}, Te = (0, h.useCallback)((e) => {
		de.current = e.enabled, o((t) => t && {
			...t,
			settings: e
		}), e.enabled || (y(null), x(null), C([]), T(null), D(null), ue.current = !1);
	}, []), De = (0, h.useCallback)((e) => u(e), []), Oe = (0, h.useCallback)((e) => {
		ee(e), e || k(null);
	}, []);
	if (d && !a) return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-24 w-full" }),
			/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-9 w-full max-w-3xl" }),
			/* @__PURE__ */ (0, L.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-24 w-full" }),
					/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-24 w-full" }),
					/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-24 w-full" }),
					/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-24 w-full" })
				]
			}),
			/* @__PURE__ */ (0, L.jsx)(jt, { className: "h-96 w-full" })
		]
	});
	if (p && !a) return /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [/* @__PURE__ */ (0, L.jsxs)("div", {
		className: "flex items-start gap-2 text-sm text-red-300",
		children: [/* @__PURE__ */ (0, L.jsx)(Ee, { className: "h-4 w-4 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("div", {
			className: "font-medium",
			children: "Не удалось открыть Rust Admin"
		}), /* @__PURE__ */ (0, L.jsx)("div", {
			className: "text-xs mt-1 text-muted-foreground",
			children: p
		})] })]
	}), /* @__PURE__ */ (0, L.jsxs)(R, {
		size: "sm",
		variant: "outline",
		className: "mt-3",
		onClick: () => i((e) => e + 1),
		children: [/* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Повторить"]
	})] });
	if (!a) return null;
	let ke = a.settings.enabled, P = v?.info ?? null;
	return E && l.connected, /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
				/* @__PURE__ */ (0, L.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, L.jsx)(ae, { className: "h-5 w-5 text-primary shrink-0" }),
								/* @__PURE__ */ (0, L.jsx)("h2", {
									className: "text-lg font-semibold",
									children: "Rust Admin"
								}),
								a.server.name ? /* @__PURE__ */ (0, L.jsxs)("span", {
									className: "text-sm text-muted-foreground truncate",
									children: ["· ", a.server.name]
								}) : null,
								a.server.status ? /* @__PURE__ */ (0, L.jsxs)(z, {
									tone: "zinc",
									children: ["сервер: ", a.server.status]
								}) : null
							]
						}), /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-1.5",
							children: [
								ke ? l.connected ? /* @__PURE__ */ (0, L.jsxs)(z, {
									tone: "green",
									title: l.host ? `${l.host}:${l.port}` : void 0,
									children: ["RCON подключён", l.port ? ` :${l.port}` : ""]
								}) : l.connecting ? /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "amber",
									children: "RCON: подключение…"
								}) : /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "red",
									title: l.lastError ?? void 0,
									children: "RCON отключён"
								}) : /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "amber",
									children: "не включён"
								}),
								O === !0 ? /* @__PURE__ */ (0, L.jsxs)(z, {
									tone: "purple",
									children: ["Oxide/uMod", te ? ` ${te}` : ""]
								}) : O === !1 ? /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "zinc",
									title: "Команды oxide.* на этом сервере недоступны",
									children: "Oxide/uMod не обнаружен"
								}) : /* @__PURE__ */ (0, L.jsx)(z, {
									tone: "zinc",
									children: "Oxide/uMod: неизвестно"
								}),
								/* @__PURE__ */ (0, L.jsxs)(z, {
									tone: j ? "blue" : "zinc",
									title: "Живые обновления вкладки через WebSocket панели",
									children: [
										/* @__PURE__ */ (0, L.jsx)(pe, { className: "h-3 w-3 mr-1" }),
										" ",
										j ? "живые события" : "WS переподключается"
									]
								}),
								/* @__PURE__ */ (0, L.jsxs)(z, {
									tone: "zinc",
									children: ["записей в журнале: ", a.actionCount]
								})
							]
						})]
					}), /* @__PURE__ */ (0, L.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [b ? /* @__PURE__ */ (0, L.jsxs)("span", {
							className: "text-[11px] text-muted-foreground hidden sm:inline",
							title: Pt(b),
							children: ["обновлено ", Nt(b, ce)]
						}) : null, /* @__PURE__ */ (0, L.jsxs)(R, {
							size: "sm",
							variant: "outline",
							disabled: g,
							onClick: () => void we(),
							children: [g ? /* @__PURE__ */ (0, L.jsx)(V, {}) : /* @__PURE__ */ (0, L.jsx)(me, { className: "h-3.5 w-3.5" }), " Обновить"]
						})]
					})]
				}),
				ke ? null : /* @__PURE__ */ (0, L.jsx)("div", {
					className: "mt-3 rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
					children: "Rust Admin выключен для этого сервера. Откройте раздел «Настройки», включите вкладку и сохраните — после этого станут доступны консоль, игроки, чат, баны и Oxide/uMod."
				}),
				ke && E && t !== "players" ? /* @__PURE__ */ (0, L.jsx)("div", {
					className: "mt-3 rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
					children: E
				}) : null
			] }),
			ke ? /* @__PURE__ */ (0, L.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, L.jsx)(Mt, {
						label: "Игроки",
						value: P ? `${P.players}/${P.maxPlayers}` : "—",
						sub: P ? P.queued > 0 ? `в очереди: ${P.queued}` : P.joining > 0 ? `подключаются: ${P.joining}` : b ? `обновлено ${Ft(b)}` : void 0 : l.connected ? "загрузка…" : "нет соединения RCON"
					}),
					/* @__PURE__ */ (0, L.jsx)(Mt, {
						label: "FPS",
						value: P ? Rt(P.framerate) : "—",
						sub: P ? `память: ${zt(P.memory)}` : void 0
					}),
					/* @__PURE__ */ (0, L.jsx)(Mt, {
						label: "Сущности",
						value: P ? Rt(P.entityCount) : "—",
						sub: P ? `коллекций: ${Rt(P.collections)}` : void 0
					}),
					/* @__PURE__ */ (0, L.jsx)(Mt, {
						label: "Аптайм",
						value: P ? It(P.uptime) : "—",
						sub: P ? `карта: ${P.map || "—"}${P.gameTime ? ` · ${P.gameTime}` : ""}` : void 0
					})
				]
			}) : null,
			/* @__PURE__ */ (0, L.jsx)("div", {
				className: "flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1",
				role: "tablist",
				"aria-label": "Разделы Rust Admin",
				children: Cn.map((e) => {
					let r = e.icon, i = t === e.id;
					return /* @__PURE__ */ (0, L.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": i,
						onClick: () => n(e.id),
						className: Et("inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors", i ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"),
						children: [
							/* @__PURE__ */ (0, L.jsx)(r, { className: "h-3.5 w-3.5" }),
							e.label,
							e.id === "players" && S.length > 0 ? /* @__PURE__ */ (0, L.jsx)("span", {
								className: Et("rounded px-1 text-[10px] font-mono", i ? "bg-black/20" : "bg-muted"),
								children: S.length
							}) : null,
							e.id === "chat" && re.length > 0 ? /* @__PURE__ */ (0, L.jsx)("span", {
								className: Et("rounded px-1 text-[10px] font-mono", i ? "bg-black/20" : "bg-muted"),
								children: re.length
							}) : null
						]
					}, e.id);
				})
			}),
			!ke && t !== "settings" ? /* @__PURE__ */ (0, L.jsxs)(Dt, { children: [
				/* @__PURE__ */ (0, L.jsx)(Ot, { children: /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, L.jsx)(ae, { className: "h-4 w-4" }), " Включите Rust Admin для этого сервера"]
				}) }),
				/* @__PURE__ */ (0, L.jsxs)("p", {
					className: "text-sm text-muted-foreground mb-3",
					children: [
						"Вкладка работает по принципу явного согласия: пока Rust Admin не включён в настройках, плагин не отправляет команды на сервер, не открывает WebRCON и не читает конфигурацию. Параметры RCON определяются автоматически из команды запуска, окружения или ",
						/* @__PURE__ */ (0, L.jsx)("span", {
							className: "font-mono",
							children: "server.cfg"
						}),
						"; при необходимости их можно задать вручную."
					]
				}),
				/* @__PURE__ */ (0, L.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: /* @__PURE__ */ (0, L.jsxs)(R, {
						size: "sm",
						onClick: () => n("settings"),
						children: [/* @__PURE__ */ (0, L.jsx)(be, { className: "h-3.5 w-3.5" }), " Перейти в настройки"]
					})
				})
			] }) : t === "console" ? /* @__PURE__ */ (0, L.jsx)(tn, {
				serverId: e,
				lines: ne,
				connected: l.connected,
				onAppend: ve,
				onClear: ye,
				onChanged: _e
			}) : t === "players" ? /* @__PURE__ */ (0, L.jsx)("div", {
				className: "space-y-4",
				children: /* @__PURE__ */ (0, L.jsx)(nn, {
					serverId: e,
					players: S,
					playersAt: w,
					connected: l.connected,
					liveError: E,
					onRefresh: Ce,
					onChanged: _e,
					now: ce
				})
			}) : t === "chat" ? /* @__PURE__ */ (0, L.jsx)(rn, {
				serverId: e,
				chat: re,
				onChanged: _e
			}) : t === "server" ? /* @__PURE__ */ (0, L.jsx)(sn, {
				serverId: e,
				onChanged: _e
			}) : t === "oxide" ? /* @__PURE__ */ (0, L.jsx)(pn, {
				serverId: e,
				available: O,
				version: te,
				refreshKey: oe,
				onDetected: Oe,
				onChanged: _e
			}) : t === "bans" ? /* @__PURE__ */ (0, L.jsx)(hn, {
				serverId: e,
				refreshKey: oe,
				onChanged: _e
			}) : t === "audit" ? /* @__PURE__ */ (0, L.jsx)(yn, {
				serverId: e,
				refreshKey: oe
			}) : /* @__PURE__ */ (0, L.jsx)(xn, {
				serverId: e,
				settings: a.settings,
				transport: s,
				connection: l,
				onUpdated: Te,
				onTransport: c,
				onConnection: De,
				onChanged: _e
			})
		]
	});
}
// frontend/mount.tsx
var On = {
	border: "1px solid rgba(248, 113, 113, 0.4)",
	background: "rgba(127, 29, 29, 0.25)",
	borderRadius: 8,
	padding: "14px 16px",
	color: "#fca5a5",
	fontSize: 13,
	lineHeight: 1.5
}, kn = {
	marginTop: 10,
	border: "1px solid rgba(248, 113, 113, 0.5)",
	background: "transparent",
	borderRadius: 6,
	padding: "4px 10px",
	color: "inherit",
	fontSize: 12,
	cursor: "pointer"
}, An = class extends h.Component {
	state = { error: null };
	static getDerivedStateFromError(e) {
		return { error: e };
	}
	componentDidCatch(e, t) {
		try {
			console.error("[rust-admin] UI error:", e, t?.componentStack);
		} catch {}
	}
	render() {
		let { error: e } = this.state;
		return e ? /* @__PURE__ */ (0, L.jsxs)("div", {
			style: On,
			role: "alert",
			children: [
				/* @__PURE__ */ (0, L.jsx)("div", {
					style: {
						fontWeight: 600,
						marginBottom: 4
					},
					children: "Не удалось отобразить вкладку Rust Admin"
				}),
				/* @__PURE__ */ (0, L.jsx)("div", {
					style: { wordBreak: "break-word" },
					children: String(e.message || e)
				}),
				/* @__PURE__ */ (0, L.jsx)("button", {
					type: "button",
					style: kn,
					onClick: () => this.setState({ error: null }),
					children: "Повторить"
				})
			]
		}) : this.props.children;
	}
}, jn = l({
	manifest: {
		name: "rust-admin",
		version: "1.5.0",
		displayName: "Rust Admin — панель администрирования Rust-серверов",
		description: "Администрирование Rust-серверов через WebRCON: живая консоль и чат, игроки, баны, время и погода, множители, Oxide/uMod со ссылками и проверкой обновлений на oxidemod.com и журнал действий",
		author: "Rust Admin"
	},
	tabs: [{
		id: "rust-admin",
		label: "Rust Admin",
		icon: "Crosshair",
		component: class extends h.Component {
			container = null;
			root = null;
			didMount = !1;
			attach = (e) => {
				this.container = e, e && this.didMount && !this.root && this.mountRoot();
			};
			componentDidMount() {
				this.didMount = !0, this.container && !this.root && this.mountRoot();
			}
			componentDidUpdate(e) {
				this.root ? e.serverId !== this.props.serverId && this.root.render(this.tree()) : this.container && this.mountRoot();
			}
			componentWillUnmount() {
				this.didMount = !1;
				let e = this.root;
				if (this.root = null, e) try {
					e.unmount();
				} catch (e) {
					try {
						console.error("[rust-admin] root unmount failed:", e);
					} catch {}
				}
			}
			tree() {
				return /* @__PURE__ */ (0, L.jsx)(An, { children: /* @__PURE__ */ (0, L.jsx)(Dn, { serverId: this.props.serverId }) });
			}
			mountRoot() {
				if (!this.container) return;
				let e = (0, P.createRoot)(this.container);
				this.root = e, e.render(this.tree());
			}
			render() {
				return /* @__PURE__ */ (0, L.jsx)("div", {
					ref: this.attach,
					style: { display: "contents" }
				});
			}
		},
		location: "server",
		order: 20,
		requiredPermissions: ["server.read"],
		templateFilter: { namePattern: "rust" }
	}]
});
export { jn as default };
