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
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.consumer"), r = Symbol.for("react.context"), i = Symbol.for("react.forward_ref"), a = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, o = Object.assign, s = {};
	function c(e, t, n) {
		this.props = e, this.context = t, this.refs = s, this.updater = n || a;
	}
	c.prototype.isReactComponent = {}, c.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, c.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function l() {}
	l.prototype = c.prototype;
	function u(e, t, n) {
		this.props = e, this.context = t, this.refs = s, this.updater = n || a;
	}
	var d = u.prototype = new l();
	d.constructor = u, o(d, c.prototype), d.isPureReactComponent = !0, Array.isArray;
	var f = {
		H: null,
		A: null,
		T: null,
		S: null
	}, p = Object.prototype.hasOwnProperty;
	function m(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	e.Component = c, e.createContext = function(e) {
		return e = {
			$$typeof: r,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: n,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) p.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return m(e, a, i);
	}, e.forwardRef = function(e) {
		return {
			$$typeof: i,
			render: e
		};
	}, e.useCallback = function(e, t) {
		return f.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return f.H.useContext(e);
	}, e.useEffect = function(e, t) {
		return f.H.useEffect(e, t);
	}, e.useMemo = function(e, t) {
		return f.H.useMemo(e, t);
	}, e.useRef = function(e) {
		return f.H.useRef(e);
	}, e.useState = function(e) {
		return f.H.useState(e);
	};
})), m = /* @__PURE__ */ c((/* @__PURE__ */ o(((e, t) => {
	t.exports = p();
})))(), 1);
m.Component;
// ../node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var h = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), g = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), _ = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), v = (e) => {
	let t = _(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, y = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, b = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, x = (0, m.createContext)({}), S = () => (0, m.useContext)(x), C = (0, m.forwardRef)(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: a, iconNode: o, ...s }, c) => {
	let { size: l = 24, strokeWidth: u = 2, absoluteStrokeWidth: d = !1, color: f = "currentColor", className: p = "" } = S() ?? {}, g = r ?? d ? Number(n ?? u) * 24 / Number(t ?? l) : n ?? u;
	return (0, m.createElement)("svg", {
		ref: c,
		...y,
		width: t ?? l ?? y.width,
		height: t ?? l ?? y.height,
		stroke: e ?? f,
		strokeWidth: g,
		className: h("lucide", p, i),
		...!a && !b(s) && { "aria-hidden": "true" },
		...s
	}, [...o.map(([e, t]) => (0, m.createElement)(e, t)), ...Array.isArray(a) ? a : [a]]);
}), w = (e, t) => {
	let n = (0, m.forwardRef)(({ className: n, ...r }, i) => (0, m.createElement)(C, {
		ref: i,
		iconNode: t,
		className: h(`lucide-${g(v(e))}`, `lucide-${e}`, n),
		...r
	}));
	return n.displayName = v(e), n;
}, T = w("activity", [["path", {
	d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
	key: "169zse"
}]]), E = w("ban", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M4.929 4.929 19.07 19.071",
	key: "196cmz"
}]]), D = w("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), O = w("chevron-right", [["path", {
	d: "m9 18 6-6-6-6",
	key: "mthhwq"
}]]), ee = w("clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}]]), te = w("cloud-rain", [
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
]), ne = w("crosshair", [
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
]), re = w("download", [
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
]), k = w("funnel", [["path", {
	d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
	key: "sc7q7i"
}]]), ie = w("key-round", [["path", {
	d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
	key: "1s6t7t"
}], ["circle", {
	cx: "16.5",
	cy: "7.5",
	r: ".5",
	fill: "currentColor",
	key: "w0ekpg"
}]]), ae = w("list-checks", [
	["path", {
		d: "M13 5h8",
		key: "a7qcls"
	}],
	["path", {
		d: "M13 12h8",
		key: "h98zly"
	}],
	["path", {
		d: "M13 19h8",
		key: "c3s6r1"
	}],
	["path", {
		d: "m3 17 2 2 4-4",
		key: "1jhpwq"
	}],
	["path", {
		d: "m3 7 2 2 4-4",
		key: "1obspn"
	}]
]), oe = w("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), se = w("message-square", [["path", {
	d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
	key: "18887p"
}]]), ce = w("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]), le = w("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]), A = w("plug-zap", [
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
]), j = w("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), ue = w("puzzle", [["path", {
	d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",
	key: "w46dr5"
}]]), de = w("radio", [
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
]), M = w("refresh-cw", [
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
]), fe = w("save", [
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
]), pe = w("scroll-text", [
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
]), me = w("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]), he = w("server", [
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
]), ge = w("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]), N = w("shield-alert", [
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
]), _e = w("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), P = w("shield", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}]]), ve = w("terminal", [["path", {
	d: "M12 19h8",
	key: "baeox8"
}], ["path", {
	d: "m4 17 6-6-6-6",
	key: "1yngyt"
}]]), ye = w("trash-2", [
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
]), be = w("triangle-alert", [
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
]), F = w("users", [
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
]), I = w("wrench", [["path", {
	d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",
	key: "1ngwbx"
}]]), xe = w("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), Se = "rust-admin", L = f(Se);
async function R(e) {
	let t = await e;
	if (t && typeof t == "object" && "success" in t && t.success === !1) throw Error(t.error || "Ошибка запроса");
	return t;
}
var z = (e) => `/servers/${encodeURIComponent(e)}`;
async function B(e) {
	let t = await R(e);
	return {
		sent: String(t.sent ?? ""),
		transport: String(t.transport ?? "rcon"),
		output: String(t.output ?? "")
	};
}
async function Ce(e) {
	return R(L.get(`${z(e)}/info`));
}
async function V(e, t) {
	return (await R(L.put(`${z(e)}/settings`, t))).settings;
}
async function we(e) {
	return (await R(L.get(`${z(e)}/transport`))).transport;
}
async function Te(e) {
	let t = await R(L.post(`${z(e)}/rcon-test`, {}));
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
async function Ee(e) {
	let t = await R(L.post(`${z(e)}/rcon/connect`, {}));
	return {
		available: !!t.available,
		reason: t.reason ?? null,
		connection: t.connection,
		transport: t.transport
	};
}
async function De(e) {
	return (await R(L.post(`${z(e)}/rcon/disconnect`, {}))).connection;
}
async function Oe(e) {
	let t = await R(L.get(`${z(e)}/console/history`));
	return {
		lines: Array.isArray(t.lines) ? t.lines : [],
		chats: Array.isArray(t.chats) ? t.chats : [],
		connection: t.connection
	};
}
async function ke(e) {
	let t = await R(L.get(`${z(e)}/serverinfo`));
	return {
		info: t.info,
		oxide: t.oxide === void 0 ? null : t.oxide,
		oxideVersion: t.oxideVersion ?? null,
		connection: t.connection,
		fetchedAt: String(t.fetchedAt ?? (/* @__PURE__ */ new Date()).toISOString())
	};
}
async function Ae(e) {
	let t = await R(L.get(`${z(e)}/players`));
	return Array.isArray(t.players) ? t.players : [];
}
async function je(e, t = {}) {
	let n = await R(L.post(`${z(e)}/refresh-players`, t.silent ? { silent: !0 } : {}));
	return {
		players: Array.isArray(n.players) ? n.players : [],
		count: Number(n.count ?? 0)
	};
}
async function Me(e) {
	let t = await R(L.get(`${z(e)}/bans`));
	return Array.isArray(t.bans) ? t.bans : [];
}
async function Ne(e, t) {
	return B(L.post(`${z(e)}/command`, { command: t }));
}
async function Pe(e, t) {
	return B(L.post(`${z(e)}/say`, { message: t }));
}
async function Fe(e, t) {
	return B(L.post(`${z(e)}/kick`, t));
}
async function Ie(e, t) {
	return B(L.post(`${z(e)}/ban`, t));
}
async function Le(e, t) {
	return B(L.post(`${z(e)}/tempban`, t));
}
async function Re(e, t) {
	return B(L.post(`${z(e)}/unban`, { steamId: t }));
}
async function ze(e, t, n) {
	let r = await R(L.post(`${z(e)}/mute`, {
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
async function Be(e) {
	return B(L.post(`${z(e)}/save`, {}));
}
async function Ve(e) {
	return B(L.post(`${z(e)}/writecfg`, {}));
}
async function He(e, t) {
	let n = await R(L.post(`${z(e)}/restart`, { seconds: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		seconds: Number(n.seconds ?? t)
	};
}
async function Ue(e, t, n) {
	let r = { time: t };
	return n != null && (r.progress = n), B(L.post(`${z(e)}/time`, r));
}
async function We(e, t, n) {
	return B(L.post(`${z(e)}/weather`, {
		type: t,
		value: n
	}));
}
async function Ge(e, t, n) {
	return B(L.post(`${z(e)}/cvar`, {
		cvar: t,
		value: String(n)
	}));
}
async function Ke(e) {
	let t = await R(L.get(`${z(e)}/oxide/plugins`));
	return {
		oxide: !!t.oxide,
		plugins: Array.isArray(t.plugins) ? t.plugins : [],
		raw: t.raw ?? null
	};
}
async function qe(e) {
	let t = await R(L.get(`${z(e)}/oxide/permissions`));
	return {
		oxide: !!t.oxide,
		groups: Array.isArray(t.groups) ? t.groups : [],
		permissions: Array.isArray(t.permissions) ? t.permissions : [],
		raw: t.raw ?? null
	};
}
async function Je(e, t) {
	let n = await R(L.post(`${z(e)}/oxide/reload`, { name: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		name: String(n.name ?? t)
	};
}
async function Ye(e, t) {
	let n = await R(L.post(`${z(e)}/oxide/load`, { name: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		name: String(n.name ?? t)
	};
}
async function Xe(e, t) {
	let n = await R(L.post(`${z(e)}/oxide/unload`, { name: t }));
	return {
		sent: String(n.sent ?? ""),
		transport: String(n.transport ?? "rcon"),
		output: String(n.output ?? ""),
		name: String(n.name ?? t)
	};
}
async function Ze(e, t) {
	return B(L.post(`${z(e)}/oxide/permission`, t));
}
async function Qe(e, t, n) {
	return B(L.post(`${z(e)}/oxide/group`, {
		op: t,
		name: n
	}));
}
async function $e(e, t) {
	return B(L.post(`${z(e)}/oxide/usergroup`, t));
}
function et(e, t) {
	let n = new URLSearchParams();
	return e.user && n.set("user", e.user), e.action && n.set("action", e.action), e.search && n.set("search", e.search), e.from && n.set("from", e.from), e.to && n.set("to", e.to), t && (n.set("page", String(e.page ?? 1)), n.set("pageSize", String(e.pageSize ?? 20))), n;
}
async function tt(e, t = {}) {
	let n = et(t, !0).toString(), r = await R(L.get(`${z(e)}/actions?${n}`));
	return {
		actions: Array.isArray(r.actions) ? r.actions : [],
		total: Number(r.total ?? 0),
		page: Number(r.page ?? 1),
		pageSize: Number(r.pageSize ?? 20),
		users: Array.isArray(r.users) ? r.users : []
	};
}
function nt(e, t = {}) {
	let n = et(t, !1).toString();
	return `/api/plugins/${Se}${z(e)}/actions.csv?${n}`;
}
async function rt(e) {
	let t = await R(L.get(`${z(e)}/tasks`));
	return Array.isArray(t.tasks) ? t.tasks : [];
}
async function it(e, t) {
	return (await R(L.post(`${z(e)}/tasks`, t))).task;
}
async function at(e, t, n) {
	return (await R(L.put(`${z(e)}/tasks/${encodeURIComponent(t)}`, n))).task;
}
async function ot(e, t) {
	await R(L.del(`${z(e)}/tasks/${encodeURIComponent(t)}`));
}
async function st(e, t) {
	let n = await R(L.post(`${z(e)}/tasks/${encodeURIComponent(t)}/run`, {}));
	return {
		sent: String(n.sent ?? ""),
		output: String(n.output ?? ""),
		summary: String(n.summary ?? ""),
		ranAt: String(n.ranAt ?? ""),
		startedAt: String(n.startedAt ?? "")
	};
}
var ct = `plugin:${Se}:`;
function lt(e, t) {
	switch (e) {
		case "changed": return {
			type: "changed",
			kinds: Array.isArray(t?.kinds) ? t.kinds.map(String) : []
		};
		case "console": return {
			type: "console",
			line: String(t?.line ?? ""),
			ts: String(t?.ts ?? (/* @__PURE__ */ new Date()).toISOString())
		};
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
function ut(e, t, n) {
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
				if (!i.startsWith(ct)) return;
				let a = r.data ?? {};
				if (a.serverId && String(a.serverId) !== e || !a.serverId) return;
				t(lt(i.slice(ct.length), a));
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
var dt = /* @__PURE__ */ o(((e) => {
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
})), H = (/* @__PURE__ */ o(((e, t) => {
	t.exports = dt();
})))(), ft = "text-muted-foreground", U = (...e) => e.filter(Boolean).join(" ");
function W({ variant: e = "default", size: t = "default", className: n, type: r = "button", ...i }) {
	return /* @__PURE__ */ (0, H.jsx)("button", {
		type: r,
		className: U("inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring whitespace-nowrap", {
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
function G({ className: e, children: t }) {
	return /* @__PURE__ */ (0, H.jsx)("div", {
		className: U("rounded-lg border border-border bg-card p-4", e),
		children: t
	});
}
function K({ children: e }) {
	return /* @__PURE__ */ (0, H.jsx)("h3", {
		className: "text-sm font-semibold mb-3",
		children: e
	});
}
function q({ tone: e = "zinc", title: t, children: n }) {
	return /* @__PURE__ */ (0, H.jsx)("span", {
		title: t,
		className: U("inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium", {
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
function J(e) {
	return /* @__PURE__ */ (0, H.jsx)("input", {
		...e,
		className: U("flex h-9 w-full rounded-md border border-border bg-transparent px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50", e.className)
	});
}
function Y({ value: e, onValueChange: t, placeholder: n, children: r, className: i, disabled: a }) {
	return /* @__PURE__ */ (0, H.jsxs)("select", {
		disabled: a,
		className: U("flex h-9 w-full items-center rounded-md border border-border bg-transparent px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring disabled:opacity-50", i),
		value: e || "",
		onChange: (e) => t(e.target.value),
		children: [/* @__PURE__ */ (0, H.jsx)("option", {
			value: "",
			disabled: !0,
			children: n ?? "Выберите…"
		}), r]
	});
}
function X({ value: e, children: t }) {
	return /* @__PURE__ */ (0, H.jsx)("option", {
		value: e,
		className: "bg-popover text-popover-foreground",
		children: t
	});
}
function Z({ className: e }) {
	return /* @__PURE__ */ (0, H.jsx)("div", { className: U("animate-pulse rounded-md bg-muted", e) });
}
function pt({ label: e, value: t, sub: n }) {
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "rounded-lg border border-border bg-card p-4",
		children: [
			/* @__PURE__ */ (0, H.jsx)("div", {
				className: U("text-xs font-medium uppercase tracking-wide", ft),
				children: e
			}),
			/* @__PURE__ */ (0, H.jsx)("div", {
				className: "mt-1 text-2xl font-bold font-mono",
				children: t
			}),
			n ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: U("mt-0.5 text-xs", ft),
				children: n
			}) : null
		]
	});
}
function Q({ className: e }) {
	return /* @__PURE__ */ (0, H.jsx)(oe, { className: U("h-4 w-4 animate-spin", e) });
}
// frontend/format.ts
function $(e, t = "Неизвестная ошибка") {
	if (e && typeof e == "object" && "message" in e) {
		let t = String(e.message ?? "").trim();
		if (t) return t;
	}
	return typeof e == "string" && e.trim() ? e.trim() : t;
}
function mt(e, t = Date.now()) {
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
function ht(e) {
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
function gt(e) {
	let t = e ? Date.parse(e) : Date.now();
	return Number.isFinite(t) ? new Date(t).toLocaleTimeString("ru-RU", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}) : "";
}
function _t(e) {
	if (!Number.isFinite(e) || e <= 0) return "—";
	let t = Math.floor(e), n = Math.floor(t / 86400), r = Math.floor(t % 86400 / 3600), i = Math.floor(t % 3600 / 60);
	return n > 0 ? `${n} д ${r} ч ${i} мин` : r > 0 ? `${r} ч ${i} мин` : i > 0 ? `${i} мин ${t % 60} с` : `${t} с`;
}
function vt(e) {
	if (!Number.isFinite(e) || e < 0) return "—";
	let t = Math.floor(e);
	return t < 60 ? `${t} с` : t < 3600 ? `${Math.floor(t / 60)} мин` : t < 86400 ? `${Math.floor(t / 3600)} ч ${String(Math.floor(t % 3600 / 60)).padStart(2, "0")} мин` : `${Math.floor(t / 86400)} дн ${Math.floor(t % 86400 / 3600)} ч`;
}
function yt(e) {
	return Number.isFinite(e) ? Math.round(e).toLocaleString("ru-RU") : "—";
}
function bt(e) {
	return !Number.isFinite(e) || e <= 0 ? "—" : e >= 1024 ? `${(e / 1024).toFixed(1)} ГБ` : `${Math.round(e)} МБ`;
}
var xt = {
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
	connect: "подключение",
	"task-create": "создание задачи",
	"task-update": "изменение задачи",
	"task-delete": "удаление задачи",
	"task-run": "выполнение задачи"
}, St = /* @__PURE__ */ "command.say.kick.ban.tempban.unban.mute.unmute.save.writecfg.restart.time.weather.cvar.oxide_reload.oxide_load.oxide_unload.oxide_grant.oxide_revoke.oxide_group.oxide_usergroup.refresh-players.settings.rcon-test.task-create.task-update.task-delete.task-run".split(".");
function Ct(e) {
	return xt[e] ?? e;
}
var wt = [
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
], Tt = [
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
], Et = 120;
function Dt({ serverId: e, lines: t, connected: n, onAppend: r, onClear: i, onChanged: a }) {
	let [o, s] = (0, m.useState)(""), [c, l] = (0, m.useState)(!1), [u, d] = (0, m.useState)(null), [f, p] = (0, m.useState)(!0), h = (0, m.useRef)(null);
	(0, m.useEffect)(() => {
		if (!f) return;
		let e = h.current;
		e && (e.scrollTop = e.scrollHeight);
	}, [t, f]);
	let g = (0, m.useCallback)(async () => {
		let t = o.trim();
		if (t && !c) {
			l(!0), d(null), r([{
				line: `> ${t}`,
				kind: "in"
			}]);
			try {
				let n = (await Ne(e, t)).output.split(/\r?\n/).filter((e) => e.length > 0);
				n.length === 0 ? r([{
					line: "(команда выполнена, ответ пуст)",
					kind: "sys"
				}]) : n.length > Et ? r([{
					line: `(показаны последние ${Et} из ${n.length} строк ответа)`,
					kind: "sys"
				}, ...n.slice(-120).map((e) => ({
					line: e,
					kind: "out"
				}))]) : r(n.map((e) => ({
					line: e,
					kind: "out"
				}))), s(""), a();
			} catch (e) {
				let t = $(e, "Не удалось выполнить команду");
				d(t), r([{
					line: `Ошибка: ${t}`,
					kind: "err"
				}]);
			} finally {
				l(!1);
			}
		}
	}, [
		o,
		c,
		e,
		r,
		a
	]);
	return /* @__PURE__ */ (0, H.jsxs)(G, { children: [
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2 mb-3",
			children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
				className: "flex items-center gap-2 mb-0",
				children: [
					/* @__PURE__ */ (0, H.jsx)(ve, { className: "h-4 w-4" }),
					" Живая консоль",
					/* @__PURE__ */ (0, H.jsx)(q, {
						tone: n ? "green" : "zinc",
						children: n ? "RCON подключён" : "RCON отключён"
					})
				]
			}) }), /* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, H.jsxs)("label", {
					className: "flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer select-none",
					children: [/* @__PURE__ */ (0, H.jsx)("input", {
						type: "checkbox",
						className: "accent-current",
						checked: f,
						onChange: (e) => p(e.target.checked)
					}), "Автопрокрутка"]
				}), /* @__PURE__ */ (0, H.jsxs)(W, {
					size: "xs",
					variant: "ghost",
					onClick: () => i ? i() : r([{
						line: "— консоль очищена —",
						kind: "sys"
					}]),
					title: "Очистить буфер консоли на экране (история на сервере не затрагивается)",
					children: [/* @__PURE__ */ (0, H.jsx)(ye, { className: "h-3 w-3" }), " Очистить"]
				})]
			})]
		}),
		/* @__PURE__ */ (0, H.jsx)("div", {
			ref: h,
			className: "h-[420px] overflow-y-auto rounded-md border border-border bg-black/40 p-3 font-mono text-[12px] leading-relaxed",
			children: t.length === 0 ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: "text-xs font-sans text-muted-foreground p-2",
				children: "Вывод сервера и ответы на команды появятся здесь. Введите команду ниже или нажмите одну из быстрых кнопок. Разрешены только проверенные команды Rust и Oxide/uMod."
			}) : t.map((e) => /* @__PURE__ */ (0, H.jsxs)("div", {
				className: U("whitespace-pre-wrap break-words", e.kind === "in" && "text-sky-300 font-semibold", e.kind === "err" && "text-red-300", e.kind === "sys" && "text-amber-300/90", e.kind === "out" && "text-zinc-200"),
				children: [/* @__PURE__ */ (0, H.jsx)("span", {
					className: "text-zinc-500 select-none mr-2",
					children: gt(e.ts)
				}), e.line]
			}, e.key))
		}),
		/* @__PURE__ */ (0, H.jsx)("div", {
			className: "flex flex-wrap gap-1.5 mt-3",
			children: Tt.map((e) => /* @__PURE__ */ (0, H.jsx)(W, {
				size: "xs",
				variant: "outline",
				title: e.hint,
				disabled: c,
				onClick: () => s(e.command),
				children: e.label
			}, e.command))
		}),
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "flex gap-2 mt-3",
			children: [/* @__PURE__ */ (0, H.jsx)(J, {
				placeholder: "Команда: serverinfo, say Привет, kick 76561198011112222 \"причина\", oxide.reload Kits",
				value: o,
				onChange: (e) => s(e.target.value),
				onKeyDown: (e) => {
					e.key === "Enter" && g();
				},
				className: "font-mono",
				maxLength: 1024,
				spellCheck: !1,
				autoComplete: "off"
			}), /* @__PURE__ */ (0, H.jsxs)(W, {
				onClick: () => void g(),
				disabled: c || !o.trim(),
				children: [c ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(me, { className: "h-3.5 w-3.5" }), " Отправить"]
			})]
		}),
		u ? /* @__PURE__ */ (0, H.jsx)("p", {
			className: "mt-2 text-xs text-red-300",
			children: u
		}) : null,
		/* @__PURE__ */ (0, H.jsx)("p", {
			className: "mt-2 text-[11px] text-muted-foreground",
			children: "Команды выполняются от имени администратора через WebRCON и записываются в журнал действий. Ответ сервера возвращается прямо в консоль."
		})
	] });
}
// frontend/panels/PlayersPanel.tsx
function Ot({ serverId: e, players: t, playersAt: n, connected: r, liveError: i, onRefresh: a, onChanged: o }) {
	let [s, c] = (0, m.useState)(""), [l, u] = (0, m.useState)(""), [d, f] = (0, m.useState)(""), [p, h] = (0, m.useState)(null), [g, _] = (0, m.useState)(!1), [v, y] = (0, m.useState)(null), b = (0, m.useMemo)(() => {
		let e = s.trim().toLowerCase();
		return e ? t.filter((t) => t.name.toLowerCase().includes(e) || t.steamId.toLowerCase().includes(e) || t.address.toLowerCase().includes(e)) : t;
	}, [t, s]), x = async (e, t) => {
		h(e), y(null);
		try {
			let e = await t(), n = e.output.split(/\r?\n/).map((e) => e.trim()).filter(Boolean)[0];
			y({
				tone: "ok",
				text: `Команда отправлена: ${e.sent}${n ? ` → ${n.slice(0, 200)}` : ""}`
			}), await Promise.resolve(a()), o();
		} catch (e) {
			y({
				tone: "err",
				text: $(e, "Не удалось выполнить действие")
			});
		} finally {
			h(null);
		}
	}, S = (t) => x(`kick-${t.steamId}`, () => Fe(e, {
		steamId: t.steamId,
		reason: l.trim() || void 0
	})), C = (t) => {
		let n = d.trim();
		if (n !== "") {
			let r = Number(n);
			if (!Number.isInteger(r) || r < 1 || r > 3650) {
				y({
					tone: "err",
					text: "Срок бана должен быть целым числом от 1 до 3650 дней (или оставьте поле пустым для бессрочного бана)"
				});
				return;
			}
			return x(`ban-${t.steamId}`, () => Le(e, {
				steamId: t.steamId,
				name: t.name,
				reason: l.trim() || void 0,
				days: r
			}));
		}
		return x(`ban-${t.steamId}`, () => Ie(e, {
			steamId: t.steamId,
			name: t.name,
			reason: l.trim() || void 0
		}));
	}, w = (t, n) => x(`mute-${t.steamId}`, () => ze(e, t.steamId, n)), T = async () => {
		_(!0);
		try {
			await Promise.resolve(a());
		} finally {
			_(!1);
		}
	};
	return /* @__PURE__ */ (0, H.jsxs)(G, { children: [
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2 mb-3",
			children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
				className: "flex items-center gap-2 mb-0",
				children: [
					/* @__PURE__ */ (0, H.jsx)(F, { className: "h-4 w-4" }),
					" Игроки онлайн (",
					b.length,
					b.length === t.length ? "" : ` из ${t.length}`,
					")",
					n ? /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "font-normal text-xs text-muted-foreground",
						children: ["· обновлено ", mt(n)]
					}) : null
				]
			}) }), /* @__PURE__ */ (0, H.jsxs)(W, {
				size: "sm",
				variant: "outline",
				onClick: () => void T(),
				disabled: g,
				children: [g ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Обновить список"]
			})]
		}),
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "grid grid-cols-1 md:grid-cols-[1fr_1fr_180px] gap-2 mb-3",
			children: [
				/* @__PURE__ */ (0, H.jsx)(J, {
					placeholder: "Фильтр по имени, SteamID или IP…",
					value: s,
					onChange: (e) => c(e.target.value)
				}),
				/* @__PURE__ */ (0, H.jsx)(J, {
					placeholder: "Причина кика или бана (необязательно)",
					value: l,
					onChange: (e) => u(e.target.value),
					maxLength: 128
				}),
				/* @__PURE__ */ (0, H.jsx)(J, {
					placeholder: "Срок бана, дней (пусто = навсегда)",
					value: d,
					onChange: (e) => f(e.target.value),
					inputMode: "numeric"
				})
			]
		}),
		!r && t.length === 0 ? /* @__PURE__ */ (0, H.jsx)("p", {
			className: "text-sm text-muted-foreground mb-3",
			children: "RCON не подключён. Как только соединение установится, список игроков загрузится автоматически."
		}) : null,
		i ? /* @__PURE__ */ (0, H.jsxs)("p", {
			className: "mb-3 text-xs text-amber-300",
			children: ["Не удалось обновить данные: ", i]
		}) : null,
		t.length === 0 ? r ? /* @__PURE__ */ (0, H.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "На сервере сейчас нет игроков — или данные ещё не получены. Нажмите «Обновить список»."
		}) : null : b.length === 0 ? /* @__PURE__ */ (0, H.jsxs)("p", {
			className: "text-sm text-muted-foreground",
			children: [
				"Нет игроков, подходящих под фильтр «",
				s,
				"»."
			]
		}) : /* @__PURE__ */ (0, H.jsx)("div", {
			className: "overflow-x-auto rounded-md border border-border",
			children: /* @__PURE__ */ (0, H.jsxs)("table", {
				className: "w-full text-sm",
				children: [/* @__PURE__ */ (0, H.jsx)("thead", { children: /* @__PURE__ */ (0, H.jsxs)("tr", {
					className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, H.jsx)("th", {
							className: "px-3 py-2",
							children: "Игрок"
						}),
						/* @__PURE__ */ (0, H.jsx)("th", {
							className: "px-3 py-2",
							children: "SteamID"
						}),
						/* @__PURE__ */ (0, H.jsx)("th", {
							className: "px-3 py-2 hidden md:table-cell",
							children: "Пинг"
						}),
						/* @__PURE__ */ (0, H.jsx)("th", {
							className: "px-3 py-2 hidden md:table-cell",
							children: "Здоровье"
						}),
						/* @__PURE__ */ (0, H.jsx)("th", {
							className: "px-3 py-2 hidden lg:table-cell",
							children: "В игре"
						}),
						/* @__PURE__ */ (0, H.jsx)("th", {
							className: "px-3 py-2 text-right",
							children: "Действия"
						})
					]
				}) }), /* @__PURE__ */ (0, H.jsx)("tbody", { children: b.map((e) => {
					let t = e.steamId;
					return /* @__PURE__ */ (0, H.jsxs)("tr", {
						className: "border-t border-border align-top",
						children: [
							/* @__PURE__ */ (0, H.jsxs)("td", {
								className: "px-3 py-2",
								children: [/* @__PURE__ */ (0, H.jsx)("div", {
									className: "font-medium",
									children: e.name || /* @__PURE__ */ (0, H.jsx)("span", {
										className: "text-muted-foreground",
										children: "Без имени"
									})
								}), e.address ? /* @__PURE__ */ (0, H.jsx)("div", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: e.address
								}) : null]
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 font-mono text-xs",
								children: e.steamId
							}),
							/* @__PURE__ */ (0, H.jsxs)("td", {
								className: "px-3 py-2 hidden md:table-cell font-mono text-xs",
								children: [e.ping, " мс"]
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 hidden md:table-cell font-mono text-xs",
								children: e.health > 0 ? Math.round(e.health) : "—"
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 hidden lg:table-cell text-xs text-muted-foreground",
								children: vt(e.connectedSeconds)
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2",
								children: /* @__PURE__ */ (0, H.jsxs)("div", {
									className: "flex flex-wrap justify-end gap-1.5",
									children: [
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "outline",
											disabled: p != null,
											onClick: () => void S(e),
											title: "Кикнуть игрока с сервера (kick)",
											children: [p === `kick-${e.steamId}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null, " Кик"]
										}),
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "danger",
											disabled: p != null,
											onClick: () => void C(e),
											title: d.trim() ? `Забанить на ${d.trim()} дн.` : "Забанить навсегда",
											children: [
												p === `ban-${e.steamId}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null,
												" ",
												d.trim() ? "Бан на срок" : "Бан"
											]
										}),
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "outline",
											disabled: p != null,
											onClick: () => void w(e, !0),
											title: "Запретить игроку писать в чат (mute)",
											children: [p === `mute-${e.steamId}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null, " Мут"]
										}),
										/* @__PURE__ */ (0, H.jsx)(W, {
											size: "xs",
											variant: "ghost",
											disabled: p != null,
											onClick: () => void w(e, !1),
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
		v ? /* @__PURE__ */ (0, H.jsx)("p", {
			className: `mt-3 text-xs ${v.tone === "ok" ? "text-emerald-300" : "text-red-300"}`,
			children: v.text
		}) : null,
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "mt-3 text-[11px] text-muted-foreground space-y-1",
			children: [/* @__PURE__ */ (0, H.jsxs)("p", { children: [
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "Кик"
				}),
				" — ",
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "kick <SteamID> \"причина\""
				}),
				".",
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "ml-2 font-mono",
					children: "Бан"
				}),
				" — ",
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "banid <SteamID> \"имя\" \"причина\""
				}),
				d.trim() ? " с указанием срока в днях" : "",
				"; после бана игрок кикается и конфигурация сохраняется (",
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "server.writecfg"
				}),
				")."
			] }), /* @__PURE__ */ (0, H.jsxs)("p", { children: [
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "Мут / Размут"
				}),
				" — ",
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "mute"
				}),
				" /",
				" ",
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "unmute"
				}),
				" (встроенное ограничение текстового чата Rust). Поле «Срок бана» применяется к кнопке бана, поле «Причина» — к кику и бану."
			] })]
		})
	] });
}
// frontend/panels/ChatPanel.tsx
function kt({ serverId: e, chat: t, onChanged: n }) {
	let [r, i] = (0, m.useState)(""), [a, o] = (0, m.useState)(""), [s, c] = (0, m.useState)(!1), [l, u] = (0, m.useState)(null), [d, f] = (0, m.useState)(null), [p, h] = (0, m.useState)(!0), g = (0, m.useRef)(null);
	(0, m.useEffect)(() => {
		if (!p) return;
		let e = g.current;
		e && (e.scrollTop = e.scrollHeight);
	}, [t.length, p]);
	let _ = (0, m.useMemo)(() => {
		let e = a.trim().toLowerCase();
		return (e ? t.filter((t) => t.username.toLowerCase().includes(e) || t.message.toLowerCase().includes(e) || t.userId.toLowerCase().includes(e)) : t).slice(-150);
	}, [t, a]), v = async () => {
		let t = r.trim();
		if (t && !s) {
			c(!0), u(null), f(null);
			try {
				await Pe(e, t), i(""), f("Сообщение отправлено в игровой чат."), n();
			} catch (e) {
				u($(e, "Не удалось отправить сообщение"));
			} finally {
				c(!1);
			}
		}
	};
	return /* @__PURE__ */ (0, H.jsxs)(G, {
		className: "flex flex-col",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [
						/* @__PURE__ */ (0, H.jsx)(se, { className: "h-4 w-4" }),
						" Чат сервера (",
						t.length,
						")"
					]
				}) }), /* @__PURE__ */ (0, H.jsxs)("label", {
					className: "flex items-center gap-1.5 text-xs text-muted-foreground cursor-pointer select-none",
					children: [/* @__PURE__ */ (0, H.jsx)("input", {
						type: "checkbox",
						className: "accent-current",
						checked: p,
						onChange: (e) => h(e.target.checked)
					}), "Автопрокрутка"]
				})]
			}),
			/* @__PURE__ */ (0, H.jsx)("div", {
				className: "flex gap-2 mb-2",
				children: /* @__PURE__ */ (0, H.jsx)(J, {
					placeholder: "Фильтр по нику, SteamID или тексту…",
					value: a,
					onChange: (e) => o(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, H.jsx)("div", {
				ref: g,
				className: "min-h-[280px] max-h-[440px] overflow-y-auto rounded-md border border-border bg-black/30 p-3 space-y-1.5",
				children: _.length === 0 ? /* @__PURE__ */ (0, H.jsx)("p", {
					className: "text-xs text-muted-foreground p-1",
					children: t.length === 0 ? "Сообщений пока нет. Игровой чат появляется здесь в реальном времени, пока открыто подключение WebRCON." : "Нет сообщений, подходящих под фильтр."
				}) : _.map((e) => /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "text-[13px] leading-snug",
					children: [
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono text-[11px] text-muted-foreground mr-1.5",
							children: gt(e.ts)
						}),
						/* @__PURE__ */ (0, H.jsx)(q, {
							tone: e.channel === 1 ? "purple" : "zinc",
							children: e.channel === 1 ? "Команда" : "Общий"
						}),
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-semibold ml-1.5",
							children: e.username || "Неизвестный"
						}),
						e.userId ? /* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono text-[11px] text-muted-foreground ml-1",
							children: e.userId
						}) : null,
						/* @__PURE__ */ (0, H.jsxs)("span", { children: [": ", e.message] })
					]
				}, e.key))
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex gap-2 mt-3",
				children: [/* @__PURE__ */ (0, H.jsx)(J, {
					placeholder: "Сообщение всем игрокам (say)…",
					value: r,
					onChange: (e) => i(e.target.value),
					onKeyDown: (e) => {
						e.key === "Enter" && v();
					},
					maxLength: 256
				}), /* @__PURE__ */ (0, H.jsxs)(W, {
					onClick: () => void v(),
					disabled: s || !r.trim(),
					children: [s ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(me, { className: "h-3.5 w-3.5" }), " Отправить"]
				})]
			}),
			l ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: "mt-2 text-xs text-red-300",
				children: l
			}) : null,
			d ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: "mt-2 text-xs text-emerald-300",
				children: d
			}) : null,
			/* @__PURE__ */ (0, H.jsxs)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: [
					"Сообщение отправляется командой ",
					/* @__PURE__ */ (0, H.jsx)("span", {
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
var At = [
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
function jt(e) {
	return e.split(/\r?\n/).map((e) => e.trim()).filter(Boolean).slice(0, 2).join(" ");
}
function Mt({ serverId: e, onChanged: t }) {
	let [n, r] = (0, m.useState)(null), [i, a] = (0, m.useState)(null), [o, s] = (0, m.useState)("10"), [c, l] = (0, m.useState)("12"), [u, d] = (0, m.useState)(""), [f, p] = (0, m.useState)("rain"), [h, g] = (0, m.useState)("0.5"), [_, v] = (0, m.useState)(() => {
		let e = {};
		for (let t of At) e[t.cvar] = t.defaultValue;
		return e;
	}), y = async (e, n, i, o) => {
		if (!o || typeof window > "u" || window.confirm(o)) {
			r(e), a(null);
			try {
				let e = await n(), r = jt(e.output);
				a({
					tone: "ok",
					text: `${i(e)}${r ? ` → ${r.slice(0, 200)}` : ""}`
				}), t();
			} catch (e) {
				a({
					tone: "err",
					text: $(e, "Команда не выполнена")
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
		y("restart", () => He(e, n), () => `Перезапуск запланирован через ${n} с`, `Перезапустить сервер через ${n} с? Игроки будут отключены.`);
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
		y("time", () => Ue(e, t, n), () => `Время сервера установлено на ${t}` + (n === null ? "" : n ? " (течение времени включено)" : " (течение времени выключено)"));
	}, S = () => {
		let t = Number(h.trim().replace(",", "."));
		if (!Number.isFinite(t) || t !== -1 && (t < 0 || t > 1)) {
			a({
				tone: "err",
				text: "Значение погоды должно быть числом от 0 до 1 (или -1 — автоматически)"
			});
			return;
		}
		let n = wt.find((e) => e.value === f)?.label ?? f;
		y("weather", () => We(e, f, t), () => `Погода «${n}» = ${t}`);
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
				let r = jt((await Ge(e, n.cvar, o)).output);
				a({
					tone: "ok",
					text: `${n.cvar} = ${o} — отправлено${r ? ` → ${r.slice(0, 200)}` : ""}`
				}), t();
			} catch (e) {
				a({
					tone: "err",
					text: $(e, "Не удалось изменить параметр")
				});
			} finally {
				r(null);
			}
		}
	};
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "grid grid-cols-1 xl:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, H.jsxs)(G, { children: [
					/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, H.jsx)(fe, { className: "h-4 w-4" }), " Управление сервером"]
					}) }),
					/* @__PURE__ */ (0, H.jsx)("p", {
						className: "text-xs text-muted-foreground mb-3",
						children: "Сохранение мира и запись конфигурации безопасны для игроков. Перезапуск отключает всех игроков через указанное число секунд."
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "flex flex-wrap gap-2 mb-3",
						children: [/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: n != null,
							onClick: () => void y("save", () => Be(e), () => "Мир сохранён (server.save)"),
							children: [n === "save" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(fe, { className: "h-3.5 w-3.5" }), " Сохранить мир"]
						}), /* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: n != null,
							onClick: () => void y("writecfg", () => Ve(e), () => "Конфигурация записана (server.writecfg)"),
							children: [n === "writecfg" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(fe, { className: "h-3.5 w-3.5" }), " Записать конфиг"]
						})]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "flex flex-wrap gap-2 items-center",
						children: [
							/* @__PURE__ */ (0, H.jsx)(J, {
								value: o,
								onChange: (e) => s(e.target.value),
								inputMode: "numeric",
								className: "w-28 font-mono",
								"aria-label": "Задержка перезапуска в секундах"
							}),
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "секунд до перезапуска"
							}),
							/* @__PURE__ */ (0, H.jsxs)(W, {
								size: "sm",
								variant: "danger",
								disabled: n != null,
								onClick: () => b(),
								children: [n === "restart" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Перезапустить сервер"]
							})
						]
					})
				] }), /* @__PURE__ */ (0, H.jsxs)(G, { children: [
					/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, H.jsx)(ee, { className: "h-4 w-4" }), " Время и погода"]
					}) }),
					/* @__PURE__ */ (0, H.jsx)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5",
						children: "Время сервера"
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-[120px_1fr_auto] gap-2 mb-3",
						children: [
							/* @__PURE__ */ (0, H.jsx)(J, {
								value: c,
								onChange: (e) => l(e.target.value),
								inputMode: "decimal",
								className: "font-mono",
								"aria-label": "Время сервера (0–24)",
								placeholder: "0–24"
							}),
							/* @__PURE__ */ (0, H.jsxs)(Y, {
								value: u,
								onValueChange: d,
								placeholder: "Течение времени — не менять",
								children: [/* @__PURE__ */ (0, H.jsx)(X, {
									value: "true",
									children: "Включить течение времени (env.progresstime true)"
								}), /* @__PURE__ */ (0, H.jsx)(X, {
									value: "false",
									children: "Выключить течение времени (env.progresstime false)"
								})]
							}),
							/* @__PURE__ */ (0, H.jsxs)(W, {
								size: "sm",
								disabled: n != null,
								onClick: () => x(),
								children: [n === "time" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(ee, { className: "h-3.5 w-3.5" }), " Установить"]
							})
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5",
						children: [/* @__PURE__ */ (0, H.jsx)(te, { className: "inline h-3.5 w-3.5 mr-1" }), " Погода"]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "grid grid-cols-1 sm:grid-cols-[1fr_120px_auto] gap-2",
						children: [
							/* @__PURE__ */ (0, H.jsx)(Y, {
								value: f,
								onValueChange: p,
								placeholder: "Тип погоды",
								children: wt.map((e) => /* @__PURE__ */ (0, H.jsx)(X, {
									value: e.value,
									children: e.label
								}, e.value))
							}),
							/* @__PURE__ */ (0, H.jsx)(J, {
								value: h,
								onChange: (e) => g(e.target.value),
								inputMode: "decimal",
								className: "font-mono",
								"aria-label": "Значение погоды от 0 до 1 или -1",
								placeholder: "0…1 или -1"
							}),
							/* @__PURE__ */ (0, H.jsxs)(W, {
								size: "sm",
								disabled: n != null,
								onClick: () => S(),
								children: [n === "weather" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(te, { className: "h-3.5 w-3.5" }), " Применить"]
							})
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("p", {
						className: "mt-2 text-[11px] text-muted-foreground",
						children: [
							"Время: ",
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono",
								children: "env.time <0–24>"
							}),
							" (например, 14.5 = 14:30). Погода:",
							" ",
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono",
								children: "0"
							}),
							" — выключено, ",
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono",
								children: "1"
							}),
							" — максимум,",
							" ",
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono",
								children: "-1"
							}),
							" — автоматически."
						]
					})
				] })]
			}),
			i ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: `rounded-md border px-3 py-2 text-xs ${i.tone === "ok" ? "border-emerald-700/40 bg-emerald-950/30 text-emerald-300" : "border-red-700/40 bg-red-950/30 text-red-300"}`,
				children: i.text
			}) : null,
			/* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, H.jsx)(I, { className: "h-4 w-4" }), " Множители и параметры сервера (cvars)"]
				}) }),
				/* @__PURE__ */ (0, H.jsxs)("p", {
					className: "text-xs text-muted-foreground mb-3",
					children: [
						"Значения применяются командой ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "cvar value"
						}),
						" и сохраняются после",
						" ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "server.writecfg"
						}),
						". Доступны только проверенные параметры Rust."
					]
				}),
				/* @__PURE__ */ (0, H.jsx)("div", {
					className: "space-y-2",
					children: At.map((e) => {
						let t = _[e.cvar] ?? "", r = n === `cvar-${e.cvar}`;
						return /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "flex flex-col lg:flex-row lg:items-center gap-1.5 lg:gap-3 border-t border-border pt-2 first:border-t-0 first:pt-0",
							children: [/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "lg:w-80 shrink-0",
								children: [/* @__PURE__ */ (0, H.jsx)("div", {
									className: "text-sm font-medium",
									children: e.label
								}), /* @__PURE__ */ (0, H.jsxs)("div", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: [e.cvar, e.hint ? /* @__PURE__ */ (0, H.jsxs)("span", {
										className: "font-sans",
										children: [" · ", e.hint]
									}) : null]
								})]
							}), /* @__PURE__ */ (0, H.jsxs)("div", {
								className: "flex-1 flex gap-1.5",
								children: [e.kind === "bool" ? /* @__PURE__ */ (0, H.jsxs)(Y, {
									value: t,
									onValueChange: (t) => v((n) => ({
										...n,
										[e.cvar]: t
									})),
									placeholder: "значение",
									className: "max-w-56 font-mono",
									children: [/* @__PURE__ */ (0, H.jsx)(X, {
										value: "true",
										children: "true — включено"
									}), /* @__PURE__ */ (0, H.jsx)(X, {
										value: "false",
										children: "false — выключено"
									})]
								}) : /* @__PURE__ */ (0, H.jsx)(J, {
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
								}), /* @__PURE__ */ (0, H.jsxs)(W, {
									size: "sm",
									variant: "outline",
									disabled: n != null,
									onClick: () => void C(e),
									children: [r ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Задать"]
								})]
							})]
						}, e.cvar);
					})
				}),
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "mt-3 flex flex-wrap gap-1.5",
					children: [
						/* @__PURE__ */ (0, H.jsx)(q, {
							tone: "zinc",
							children: "bool: true / false"
						}),
						/* @__PURE__ */ (0, H.jsx)(q, {
							tone: "zinc",
							children: "int: целое число"
						}),
						/* @__PURE__ */ (0, H.jsx)(q, {
							tone: "zinc",
							children: "number: дробное число"
						}),
						/* @__PURE__ */ (0, H.jsx)(q, {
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
var Nt = /^[A-Za-z0-9_]{1,64}$/;
function Pt({ serverId: e, available: t, version: n, refreshKey: r, onDetected: i, onChanged: a }) {
	let [o, s] = (0, m.useState)([]), [c, l] = (0, m.useState)([]), [u, d] = (0, m.useState)([]), [f, p] = (0, m.useState)(!1), [h, g] = (0, m.useState)(!1), [_, v] = (0, m.useState)(null), [y, b] = (0, m.useState)(null), [x, S] = (0, m.useState)(null), [C, w] = (0, m.useState)(""), [T, E] = (0, m.useState)("grant"), [D, O] = (0, m.useState)("user"), [ee, te] = (0, m.useState)(""), [ne, re] = (0, m.useState)(""), [k, ae] = (0, m.useState)(""), [oe, se] = (0, m.useState)(""), [ce, le] = (0, m.useState)(""), A = (0, m.useCallback)(async (n = !1) => {
		if (n || t !== !1) {
			p(!0), v(null);
			try {
				let t = await Ke(e);
				if (!t.oxide) {
					i(!1), s([]), l([]), d([]), g(!0);
					return;
				}
				i(!0), s(t.plugins);
				try {
					let t = await qe(e);
					t.oxide ? (l(t.groups), d(t.permissions)) : (i(!1), l([]), d([]));
				} catch {
					l([]), d([]);
				}
				g(!0);
			} catch (e) {
				v($(e, "Не удалось получить данные Oxide/uMod"));
			} finally {
				p(!1);
			}
		}
	}, [
		e,
		t,
		i
	]);
	(0, m.useEffect)(() => {
		t !== !1 && A();
	}, [
		e,
		r,
		t,
		A
	]), (0, m.useEffect)(() => {
		s([]), l([]), d([]), g(!1), S(null), v(null);
	}, [e]);
	let j = async (e, t, n, r = {}) => {
		if (r.confirmText && typeof window < "u" && !window.confirm(r.confirmText)) return !1;
		b(e), S(null);
		try {
			let e = await t(), i = e.output.split(/\r?\n/).map((e) => e.trim()).filter(Boolean).slice(0, 2).join(" ");
			return S({
				tone: "ok",
				text: `${n(e)}${i ? ` → ${i.slice(0, 220)}` : ""}`
			}), a(), r.reload !== !1 && await A(!0), !0;
		} catch (e) {
			let t = $(e, "Команда Oxide не выполнена");
			return /Oxide\/uMod не обнаружен/i.test(t) && i(!1), S({
				tone: "err",
				text: t
			}), !1;
		} finally {
			b(null);
		}
	}, de = (t) => j(`reload-${t}`, () => Je(e, t), () => `Плагин ${t} перезагружается`), fe = () => j("reload-all", () => Je(e, "*"), () => "Перезагрузка всех плагинов запущена", { confirmText: "Перезагрузить все плагины Oxide (oxide.reload *)?" }), pe = async () => {
		let t = C.trim().replace(/\.cs$/i, "");
		t ? Nt.test(t) ? await j(`load-${t}`, () => Ye(e, t), () => `Плагин ${t} загружается`) && w("") : S({
			tone: "err",
			text: "Имя плагина: латинские буквы, цифры и _, до 64 символов (без пробелов и пути)"
		}) : S({
			tone: "err",
			text: "Укажите имя файла плагина без .cs (например, Kits)"
		});
	}, me = (t) => j(`unload-${t}`, () => Xe(e, t), () => `Плагин ${t} выгружается`, { confirmText: `Выгрузить плагин ${t}? Его команды перестанут работать до следующей загрузки.` }), he = () => {
		let t = ee.trim(), n = ne.trim();
		!t || !n ? S({
			tone: "err",
			text: "Укажите цель (SteamID или имя группы) и право (например, kits.use)"
		}) : j("permission", () => Ze(e, {
			op: T,
			kind: D,
			target: t,
			permission: n
		}), () => T === "grant" ? `Право ${n} выдано (${D === "group" ? "группа" : "игрок"} ${t})` : `Право ${n} отозвано (${D === "group" ? "группа" : "игрок"} ${t})`);
	}, ge = (t) => {
		let n = k.trim();
		n ? j(`group-${t}`, () => Qe(e, t, n), () => t === "add" ? `Группа ${n} создана` : `Группа ${n} удалена`, t === "remove" ? { confirmText: `Удалить группу ${n}?` } : {}) : S({
			tone: "err",
			text: "Укажите имя группы (латинские буквы, цифры, _ . -)"
		});
	}, N = (t) => {
		let n = oe.trim(), r = ce.trim();
		!n || !r ? S({
			tone: "err",
			text: "Укажите SteamID (или имя) игрока и группу"
		}) : j(`usergroup-${t}`, () => $e(e, {
			op: t,
			userId: n,
			group: r
		}), () => t === "add" ? `Игрок ${n} добавлен в группу ${r}` : `Игрок ${n} убран из группы ${r}`);
	};
	return t === !1 ? /* @__PURE__ */ (0, H.jsxs)(G, { children: [
		/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, H.jsx)(be, { className: "h-4 w-4 text-amber-300" }), " Oxide / uMod не обнаружен на этом сервере"]
		}) }),
		/* @__PURE__ */ (0, H.jsxs)("p", {
			className: "text-sm text-muted-foreground mb-2",
			children: [
				"Сервер работает на ванильном Rust (или на неподдерживаемом Carbon), поэтому управление плагинами и правами Oxide/uMod недоступно: команды ",
				/* @__PURE__ */ (0, H.jsx)("span", {
					className: "font-mono",
					children: "oxide.*"
				}),
				" на нём не выполняются."
			]
		}),
		/* @__PURE__ */ (0, H.jsx)("p", {
			className: "text-sm text-muted-foreground mb-3",
			children: "Остальные разделы вкладки (консоль, игроки, чат, сервер, баны, журнал) продолжают работать как обычно. Если вы только что установили Oxide/uMod — перезапустите сервер и проверьте снова."
		}),
		/* @__PURE__ */ (0, H.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, H.jsxs)(W, {
				size: "sm",
				variant: "outline",
				disabled: f,
				onClick: () => void A(!0),
				children: [f ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Проверить снова"]
			}), f ? /* @__PURE__ */ (0, H.jsx)("span", {
				className: "text-xs text-muted-foreground",
				children: "Опрос сервера…"
			}) : null]
		}),
		_ ? /* @__PURE__ */ (0, H.jsx)("p", {
			className: "mt-2 text-xs text-red-300",
			children: _
		}) : null
	] }) : f && !h ? /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-8 w-72" }),
			/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-64 w-full" }),
			/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-48 w-full" })
		]
	}) : _ && !h ? /* @__PURE__ */ (0, H.jsxs)(G, { children: [/* @__PURE__ */ (0, H.jsxs)("div", {
		className: "flex items-center gap-2 text-sm text-red-300",
		children: [
			/* @__PURE__ */ (0, H.jsx)(be, { className: "h-4 w-4 shrink-0" }),
			" ",
			_
		]
	}), /* @__PURE__ */ (0, H.jsxs)(W, {
		size: "sm",
		variant: "outline",
		className: "mt-3",
		disabled: f,
		onClick: () => void A(!0),
		children: [f ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Повторить"]
	})] }) : /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, H.jsxs)(q, {
							tone: "blue",
							children: ["Oxide / uMod", n ? ` ${n}` : ""]
						}),
						/* @__PURE__ */ (0, H.jsxs)(q, {
							tone: "zinc",
							children: ["плагинов: ", o.length]
						}),
						/* @__PURE__ */ (0, H.jsxs)(q, {
							tone: "zinc",
							children: ["групп: ", c.length]
						}),
						/* @__PURE__ */ (0, H.jsxs)(q, {
							tone: "zinc",
							children: ["прав: ", u.length]
						}),
						f ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3.5 w-3.5 text-muted-foreground" }) : null
					]
				}), /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						variant: "outline",
						disabled: y != null || f,
						onClick: () => void A(!0),
						children: [/* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Обновить"]
					}), /* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						variant: "outline",
						disabled: y != null,
						onClick: () => void fe(),
						children: [y === "reload-all" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Перезагрузить все"]
					})]
				})]
			}),
			x ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: `rounded-md border px-3 py-2 text-xs ${x.tone === "ok" ? "border-emerald-700/40 bg-emerald-950/30 text-emerald-300" : "border-red-700/40 bg-red-950/30 text-red-300"}`,
				children: x.text
			}) : null,
			/* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, H.jsx)(ue, { className: "h-4 w-4" }),
						" Плагины Oxide (",
						o.length,
						")"
					]
				}) }),
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-col sm:flex-row gap-2 mb-3",
					children: [/* @__PURE__ */ (0, H.jsx)(J, {
						placeholder: "Загрузить плагин из файла: имя без .cs (например, Kits)",
						value: C,
						onChange: (e) => w(e.target.value),
						onKeyDown: (e) => {
							e.key === "Enter" && pe();
						},
						className: "font-mono sm:max-w-96",
						maxLength: 64,
						spellCheck: !1,
						autoComplete: "off"
					}), /* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						variant: "outline",
						disabled: y != null || !C.trim(),
						onClick: () => void pe(),
						children: [y?.startsWith("load-") ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Загрузить плагин"]
					})]
				}),
				o.length === 0 ? /* @__PURE__ */ (0, H.jsxs)("p", {
					className: "text-sm text-muted-foreground",
					children: [
						"Плагинов нет — или список не получен. Файлы плагинов должны лежать в",
						" ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "oxide/plugins"
						}),
						" на сервере."
					]
				}) : /* @__PURE__ */ (0, H.jsx)("div", {
					className: "overflow-x-auto rounded-md border border-border",
					children: /* @__PURE__ */ (0, H.jsxs)("table", {
						className: "w-full text-sm",
						children: [/* @__PURE__ */ (0, H.jsx)("thead", { children: /* @__PURE__ */ (0, H.jsxs)("tr", {
							className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, H.jsx)("th", {
									className: "px-3 py-2",
									children: "Плагин"
								}),
								/* @__PURE__ */ (0, H.jsx)("th", {
									className: "px-3 py-2 hidden sm:table-cell",
									children: "Версия"
								}),
								/* @__PURE__ */ (0, H.jsx)("th", {
									className: "px-3 py-2 hidden md:table-cell",
									children: "Автор"
								}),
								/* @__PURE__ */ (0, H.jsx)("th", {
									className: "px-3 py-2 hidden lg:table-cell",
									children: "Файл"
								}),
								/* @__PURE__ */ (0, H.jsx)("th", {
									className: "px-3 py-2 text-right",
									children: "Действия"
								})
							]
						}) }), /* @__PURE__ */ (0, H.jsx)("tbody", { children: o.map((e) => /* @__PURE__ */ (0, H.jsxs)("tr", {
							className: "border-t border-border align-top",
							children: [
								/* @__PURE__ */ (0, H.jsxs)("td", {
									className: "px-3 py-2",
									children: [/* @__PURE__ */ (0, H.jsx)("div", {
										className: "font-medium",
										children: e.name
									}), e.title && e.title !== e.name ? /* @__PURE__ */ (0, H.jsx)("div", {
										className: "text-[11px] text-muted-foreground",
										children: e.title
									}) : null]
								}),
								/* @__PURE__ */ (0, H.jsx)("td", {
									className: "px-3 py-2 hidden sm:table-cell font-mono text-xs",
									children: e.version || "—"
								}),
								/* @__PURE__ */ (0, H.jsx)("td", {
									className: "px-3 py-2 hidden md:table-cell text-xs text-muted-foreground",
									children: e.author || "—"
								}),
								/* @__PURE__ */ (0, H.jsxs)("td", {
									className: "px-3 py-2 hidden lg:table-cell font-mono text-[11px] text-muted-foreground",
									children: [e.file, e.durationSeconds == null ? "" : ` · ${e.durationSeconds.toFixed(2)} с`]
								}),
								/* @__PURE__ */ (0, H.jsx)("td", {
									className: "px-3 py-2",
									children: /* @__PURE__ */ (0, H.jsxs)("div", {
										className: "flex justify-end gap-1.5",
										children: [/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "outline",
											disabled: y != null,
											onClick: () => void de(e.name),
											title: "oxide.reload <плагин>",
											children: [y === `reload-${e.name}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null, " Перезагрузить"]
										}), /* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "danger",
											disabled: y != null,
											onClick: () => void me(e.name),
											title: "oxide.unload <плагин>",
											children: [y === `unload-${e.name}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null, " Выгрузить"]
										})]
									})
								})
							]
						}, `${e.index}-${e.file}`)) })]
					})
				}),
				/* @__PURE__ */ (0, H.jsxs)("p", {
					className: "mt-2 text-[11px] text-muted-foreground",
					children: [
						"«Загрузить плагин» выполняет ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "oxide.load <имя>"
						}),
						" для файла из",
						" ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "oxide/plugins"
						}),
						". Перезагрузка и выгрузка действуют на уже работающие плагины."
					]
				})
			] }),
			/* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, H.jsx)(ie, { className: "h-4 w-4" }), " Права и группы Oxide"]
				}) }),
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4",
					children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, H.jsx)(F, { className: "h-3.5 w-3.5" }),
							" Группы (",
							c.length,
							")"
						]
					}), c.length === 0 ? /* @__PURE__ */ (0, H.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Группы не получены."
					}) : /* @__PURE__ */ (0, H.jsx)("div", {
						className: "flex flex-wrap gap-1.5",
						children: c.map((e) => /* @__PURE__ */ (0, H.jsx)(q, {
							tone: "purple",
							children: e
						}, e))
					})] }), /* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 flex items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, H.jsx)(P, { className: "h-3.5 w-3.5" }),
							" Зарегистрированные права (",
							u.length,
							")"
						]
					}), u.length === 0 ? /* @__PURE__ */ (0, H.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: "Список прав пуст или не получен."
					}) : /* @__PURE__ */ (0, H.jsx)("div", {
						className: "max-h-40 overflow-y-auto rounded-md border border-border p-2 flex flex-wrap gap-1",
						children: u.map((e) => /* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono text-[11px] rounded bg-black/30 px-1.5 py-0.5",
							children: e
						}, e))
					})] })]
				}),
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "grid grid-cols-1 xl:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "rounded-md border border-border p-3",
						children: [
							/* @__PURE__ */ (0, H.jsx)("div", {
								className: "text-sm font-medium mb-2",
								children: "Выдать или отозвать право"
							}),
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "grid grid-cols-2 gap-2 mb-2",
								children: [/* @__PURE__ */ (0, H.jsxs)(Y, {
									value: T,
									onValueChange: (e) => E(e === "revoke" ? "revoke" : "grant"),
									placeholder: "Операция",
									children: [/* @__PURE__ */ (0, H.jsx)(X, {
										value: "grant",
										children: "Выдать (grant)"
									}), /* @__PURE__ */ (0, H.jsx)(X, {
										value: "revoke",
										children: "Отозвать (revoke)"
									})]
								}), /* @__PURE__ */ (0, H.jsxs)(Y, {
									value: D,
									onValueChange: (e) => O(e === "group" ? "group" : "user"),
									placeholder: "Кому",
									children: [/* @__PURE__ */ (0, H.jsx)(X, {
										value: "user",
										children: "Игроку (user)"
									}), /* @__PURE__ */ (0, H.jsx)(X, {
										value: "group",
										children: "Группе (group)"
									})]
								})]
							}),
							/* @__PURE__ */ (0, H.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2",
								children: [/* @__PURE__ */ (0, H.jsx)(J, {
									placeholder: D === "group" ? "Имя группы (например, admin)" : "SteamID игрока (17 цифр)",
									value: ee,
									onChange: (e) => te(e.target.value),
									className: "font-mono",
									spellCheck: !1,
									autoComplete: "off"
								}), /* @__PURE__ */ (0, H.jsx)(J, {
									placeholder: "Право (например, kits.use)",
									value: ne,
									onChange: (e) => re(e.target.value),
									className: "font-mono",
									spellCheck: !1,
									autoComplete: "off"
								})]
							}),
							/* @__PURE__ */ (0, H.jsxs)(W, {
								size: "sm",
								disabled: y != null,
								onClick: () => he(),
								children: [
									y === "permission" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(ie, { className: "h-3.5 w-3.5" }),
									" ",
									T === "grant" ? "Выдать право" : "Отозвать право"
								]
							}),
							/* @__PURE__ */ (0, H.jsxs)("p", {
								className: "mt-2 text-[11px] text-muted-foreground font-mono",
								children: [
									"oxide.",
									T,
									" ",
									D,
									" <цель> <право>"
								]
							})
						]
					}), /* @__PURE__ */ (0, H.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "rounded-md border border-border p-3",
							children: [
								/* @__PURE__ */ (0, H.jsx)("div", {
									className: "text-sm font-medium mb-2",
									children: "Группы"
								}),
								/* @__PURE__ */ (0, H.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-2",
									children: [
										/* @__PURE__ */ (0, H.jsx)(J, {
											placeholder: "Имя группы (например, vip)",
											value: k,
											onChange: (e) => ae(e.target.value),
											className: "font-mono",
											maxLength: 64,
											spellCheck: !1,
											autoComplete: "off"
										}),
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "sm",
											variant: "outline",
											disabled: y != null,
											onClick: () => ge("add"),
											children: [y === "group-add" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Создать"]
										}),
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "sm",
											variant: "danger",
											disabled: y != null,
											onClick: () => ge("remove"),
											children: [y === "group-remove" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Удалить"]
										})
									]
								}),
								/* @__PURE__ */ (0, H.jsx)("p", {
									className: "mt-2 text-[11px] text-muted-foreground font-mono",
									children: "oxide.group add|remove <группа>"
								})
							]
						}), /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "rounded-md border border-border p-3",
							children: [
								/* @__PURE__ */ (0, H.jsx)("div", {
									className: "text-sm font-medium mb-2",
									children: "Группа игрока"
								}),
								/* @__PURE__ */ (0, H.jsxs)("div", {
									className: "flex flex-col sm:flex-row gap-2 mb-2",
									children: [/* @__PURE__ */ (0, H.jsx)(J, {
										placeholder: "SteamID или имя игрока",
										value: oe,
										onChange: (e) => se(e.target.value),
										className: "font-mono",
										spellCheck: !1,
										autoComplete: "off"
									}), /* @__PURE__ */ (0, H.jsx)(J, {
										placeholder: "Группа",
										value: ce,
										onChange: (e) => le(e.target.value),
										className: "font-mono",
										maxLength: 64,
										spellCheck: !1,
										autoComplete: "off"
									})]
								}),
								/* @__PURE__ */ (0, H.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, H.jsxs)(W, {
										size: "sm",
										variant: "outline",
										disabled: y != null,
										onClick: () => N("add"),
										children: [y === "usergroup-add" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Добавить в группу"]
									}), /* @__PURE__ */ (0, H.jsxs)(W, {
										size: "sm",
										variant: "danger",
										disabled: y != null,
										onClick: () => N("remove"),
										children: [y === "usergroup-remove" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Убрать из группы"]
									})]
								}),
								/* @__PURE__ */ (0, H.jsx)("p", {
									className: "mt-2 text-[11px] text-muted-foreground font-mono",
									children: "oxide.usergroup add|remove <игрок> <группа>"
								})
							]
						})]
					})]
				}),
				_ ? /* @__PURE__ */ (0, H.jsx)("p", {
					className: "mt-3 text-xs text-red-300",
					children: _
				}) : null,
				/* @__PURE__ */ (0, H.jsxs)("p", {
					className: "mt-3 text-[11px] text-muted-foreground",
					children: [
						"Списки групп и прав читаются командами ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "oxide.show groups"
						}),
						" и",
						" ",
						/* @__PURE__ */ (0, H.jsx)("span", {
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
var Ft = /^\d{17}$/;
function It({ serverId: e, refreshKey: t, onChanged: n }) {
	let [r, i] = (0, m.useState)([]), [a, o] = (0, m.useState)(!0), [s, c] = (0, m.useState)(null), [l, u] = (0, m.useState)(0), [d, f] = (0, m.useState)(null), [p, h] = (0, m.useState)(null), [g, _] = (0, m.useState)(""), [v, y] = (0, m.useState)(""), [b, x] = (0, m.useState)(""), [S, C] = (0, m.useState)(""), [w, T] = (0, m.useState)("");
	(0, m.useEffect)(() => {
		let t = !1;
		return o(!0), Me(e).then((e) => {
			t || (i(e), c(null));
		}).catch((e) => {
			t || c($(e, "Не удалось получить список банов"));
		}).finally(() => {
			t || o(!1);
		}), () => {
			t = !0;
		};
	}, [
		e,
		t,
		l
	]), (0, m.useEffect)(() => {
		i([]), h(null), c(null);
	}, [e]);
	let D = async () => {
		let t = g.trim();
		if (!Ft.test(t)) {
			h({
				tone: "err",
				text: "SteamID должен состоять из 17 цифр (например, 76561198011112222)"
			});
			return;
		}
		let r;
		if (S.trim() !== "") {
			let e = Number(S.trim());
			if (!Number.isInteger(e) || e < 1 || e > 3650) {
				h({
					tone: "err",
					text: "Срок бана должен быть целым числом от 1 до 3650 дней (пусто — бессрочно)"
				});
				return;
			}
			r = e;
		}
		f("ban"), h(null);
		try {
			let i = {
				steamId: t,
				name: v.trim() || void 0,
				reason: b.trim() || void 0,
				days: r
			}, a = r ? await Le(e, {
				...i,
				days: r
			}) : await Ie(e, i), o = a.output.split(/\r?\n/).map((e) => e.trim()).filter(Boolean)[0];
			h({
				tone: "ok",
				text: `Бан выдан: ${a.sent}${o ? ` → ${o.slice(0, 200)}` : ""}`
			}), _(""), x(""), C(""), u((e) => e + 1), n();
		} catch (e) {
			h({
				tone: "err",
				text: $(e, "Не удалось выдать бан")
			});
		} finally {
			f(null);
		}
	}, O = async (t) => {
		let r = t.trim();
		if (!Ft.test(r)) h({
			tone: "err",
			text: "SteamID должен состоять из 17 цифр"
		});
		else {
			f(`unban-${r}`), h(null);
			try {
				await Re(e, r), h({
					tone: "ok",
					text: `Игрок ${r} разбанен (unban + server.writecfg)`
				}), T(""), u((e) => e + 1), n();
			} catch (e) {
				h({
					tone: "err",
					text: $(e, "Не удалось разбанить игрока")
				});
			} finally {
				f(null);
			}
		}
	};
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, H.jsxs)(G, { children: [
			/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, H.jsx)(N, { className: "h-4 w-4" }), " Забанить игрока"]
			}) }),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_150px_auto] gap-2 mb-3",
				children: [
					/* @__PURE__ */ (0, H.jsx)(J, {
						placeholder: "SteamID (17 цифр)",
						value: g,
						onChange: (e) => _(e.target.value),
						className: "font-mono",
						inputMode: "numeric",
						maxLength: 17,
						spellCheck: !1,
						autoComplete: "off"
					}),
					/* @__PURE__ */ (0, H.jsx)(J, {
						placeholder: "Имя игрока (необязательно)",
						value: v,
						onChange: (e) => y(e.target.value),
						maxLength: 64
					}),
					/* @__PURE__ */ (0, H.jsx)(J, {
						placeholder: "Причина (необязательно)",
						value: b,
						onChange: (e) => x(e.target.value),
						maxLength: 128
					}),
					/* @__PURE__ */ (0, H.jsx)(J, {
						placeholder: "Дней (пусто = навсегда)",
						value: S,
						onChange: (e) => C(e.target.value),
						inputMode: "numeric"
					}),
					/* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						variant: "danger",
						disabled: d != null || !g.trim(),
						onClick: () => void D(),
						children: [d === "ban" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(E, { className: "h-3.5 w-3.5" }), " Забанить"]
					})
				]
			}),
			/* @__PURE__ */ (0, H.jsxs)("p", {
				className: "text-[11px] text-muted-foreground",
				children: [
					"Выполняется ",
					/* @__PURE__ */ (0, H.jsx)("span", {
						className: "font-mono",
						children: "banid <SteamID> \"имя\" \"причина\""
					}),
					" (для срочного бана добавляется срок в днях), затем кик игрока и",
					" ",
					/* @__PURE__ */ (0, H.jsx)("span", {
						className: "font-mono",
						children: "server.writecfg"
					}),
					", чтобы бан сохранился после перезапуска."
				]
			})
		] }), /* @__PURE__ */ (0, H.jsxs)(G, { children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [
						/* @__PURE__ */ (0, H.jsx)(E, { className: "h-4 w-4" }),
						" Активные баны (",
						r.length,
						")",
						a ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3.5 w-3.5 text-muted-foreground" }) : null
					]
				}) }), /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, H.jsx)(J, {
							placeholder: "Разбанить по SteamID…",
							value: w,
							onChange: (e) => T(e.target.value),
							onKeyDown: (e) => {
								e.key === "Enter" && O(w);
							},
							className: "w-56 font-mono",
							maxLength: 17,
							spellCheck: !1,
							autoComplete: "off"
						}),
						/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: d != null || !w.trim(),
							onClick: () => void O(w),
							children: [d && d.startsWith("unban-") ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Разбанить"]
						}),
						/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: a,
							onClick: () => u((e) => e + 1),
							children: [/* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Обновить"]
						})
					]
				})]
			}),
			s ? /* @__PURE__ */ (0, H.jsxs)("div", {
				className: "mb-3 rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
				children: ["Не удалось получить список банов: ", s]
			}) : null,
			a && r.length === 0 ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: "Загрузка списка банов…"
			}) : r.length === 0 ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: s ? "Список банов недоступен." : "Забаненных игроков нет — команда banlistex вернула пустой список."
			}) : /* @__PURE__ */ (0, H.jsx)("div", {
				className: "max-h-[420px] overflow-y-auto rounded-md border border-border",
				children: /* @__PURE__ */ (0, H.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, H.jsx)("thead", { children: /* @__PURE__ */ (0, H.jsxs)("tr", {
						className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2",
								children: "Игрок"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2 hidden md:table-cell",
								children: "Причина"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2",
								children: "Срок"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2 text-right",
								children: "Действия"
							})
						]
					}) }), /* @__PURE__ */ (0, H.jsx)("tbody", { children: r.map((e) => /* @__PURE__ */ (0, H.jsxs)("tr", {
						className: "border-t border-border",
						children: [
							/* @__PURE__ */ (0, H.jsxs)("td", {
								className: "px-3 py-2",
								children: [/* @__PURE__ */ (0, H.jsx)("div", {
									className: "font-medium",
									children: e.name || "—"
								}), /* @__PURE__ */ (0, H.jsx)("div", {
									className: "font-mono text-[11px] text-muted-foreground",
									children: e.steamId
								})]
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 hidden md:table-cell text-xs text-muted-foreground",
								children: e.reason || "—"
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 text-xs",
								children: e.permanent ? /* @__PURE__ */ (0, H.jsx)(q, {
									tone: "red",
									children: "бессрочно"
								}) : /* @__PURE__ */ (0, H.jsxs)("span", {
									className: "text-muted-foreground",
									children: ["до ", ht(e.expiresAt)]
								})
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 text-right",
								children: /* @__PURE__ */ (0, H.jsxs)(W, {
									size: "xs",
									variant: "outline",
									disabled: d != null,
									onClick: () => void O(e.steamId),
									children: [d === `unban-${e.steamId}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null, " Разбанить"]
								})
							})
						]
					}, `${e.steamId}-${e.expiresAt ?? "perm"}`)) })]
				})
			}),
			p ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: `mt-3 text-xs ${p.tone === "ok" ? "text-emerald-300" : "text-red-300"}`,
				children: p.text
			}) : null,
			/* @__PURE__ */ (0, H.jsxs)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: [
					"Список читается командой ",
					/* @__PURE__ */ (0, H.jsx)("span", {
						className: "font-mono",
						children: "banlistex"
					}),
					". Разбан работает для любого бана на сервере, в том числе выданного вне панели: ",
					/* @__PURE__ */ (0, H.jsx)("span", {
						className: "font-mono",
						children: "unban <SteamID>"
					}),
					" +",
					" ",
					/* @__PURE__ */ (0, H.jsx)("span", {
						className: "font-mono",
						children: "server.writecfg"
					}),
					"."
				]
			})
		] })]
	});
}
// frontend/panels/TasksPanel.tsx
var Lt = {
	say: "Сообщение в чат (say)",
	save: "Сохранить мир (server.save)",
	writecfg: "Записать конфиг (server.writecfg)",
	restart: "Перезапуск сервера (restart)",
	oxide_reload: "Перезагрузить плагины Oxide (oxide.reload *)"
}, Rt = [
	"say",
	"save",
	"writecfg",
	"restart",
	"oxide_reload"
], zt = {
	name: "",
	cron: "*/5 * * * *",
	action: "say",
	message: "",
	seconds: "10",
	enabled: !0
}, Bt = [
	{
		cron: "*/5 * * * *",
		label: "каждые 5 минут"
	},
	{
		cron: "0 * * * *",
		label: "каждый час"
	},
	{
		cron: "0 4 * * *",
		label: "ежедневно в 04:00"
	},
	{
		cron: "0 */6 * * *",
		label: "каждые 6 часов"
	}
];
function Vt({ serverId: e, refreshKey: t, onChanged: n }) {
	let [r, i] = (0, m.useState)([]), [a, o] = (0, m.useState)(!0), [s, c] = (0, m.useState)(null), [l, u] = (0, m.useState)(null), [d, f] = (0, m.useState)(null), [p, h] = (0, m.useState)(zt), [g, _] = (0, m.useState)(null), v = (0, m.useRef)(null), y = (0, m.useCallback)(async () => {
		o(!0), c(null);
		try {
			i(await rt(e));
		} catch (e) {
			c($(e, "Не удалось загрузить задачи"));
		} finally {
			o(!1);
		}
	}, [e]);
	(0, m.useEffect)(() => {
		y();
	}, [y, t]), (0, m.useEffect)(() => {
		i([]), _(null), h(zt), f(null);
	}, [e]);
	let b = (e) => h((t) => ({
		...t,
		...e
	})), x = () => {
		h(zt), _(null);
	}, S = (e) => {
		_(e.id), h({
			name: e.name,
			cron: e.cron,
			action: Rt.includes(e.action) ? e.action : "say",
			message: e.message ?? "",
			seconds: e.seconds == null ? "10" : String(e.seconds),
			enabled: e.enabled
		}), f(null);
		try {
			v.current?.scrollIntoView({
				behavior: "smooth",
				block: "nearest"
			});
		} catch {}
	}, C = async () => {
		let t = p.name.trim();
		if (!t) {
			f({
				tone: "err",
				text: "Укажите название задачи"
			});
			return;
		}
		let r = p.cron.trim();
		if (!r) {
			f({
				tone: "err",
				text: "Укажите cron-выражение, например */5 * * * *"
			});
			return;
		}
		let i = {
			name: t,
			cron: r,
			action: p.action,
			enabled: p.enabled
		};
		if (p.action === "say") {
			let e = p.message.trim();
			if (!e) {
				f({
					tone: "err",
					text: "Укажите текст сообщения для отправки в чат"
				});
				return;
			}
			i.message = e;
		}
		if (p.action === "restart") {
			let e = Number(p.seconds.trim().replace(",", "."));
			if (!Number.isFinite(e) || e < 0 || e > 3600) {
				f({
					tone: "err",
					text: "Задержка перезапуска должна быть числом от 0 до 3600 секунд"
				});
				return;
			}
			i.seconds = Math.floor(e);
		}
		u("save"), f(null);
		try {
			g ? (await at(e, g, i), f({
				tone: "ok",
				text: `Задача «${t}» обновлена`
			})) : (await it(e, i), f({
				tone: "ok",
				text: `Задача «${t}» создана`
			})), x(), await y(), n();
		} catch (e) {
			f({
				tone: "err",
				text: $(e, "Не удалось сохранить задачу")
			});
		} finally {
			u(null);
		}
	}, w = async (t) => {
		u(`toggle-${t.id}`), f(null);
		try {
			await at(e, t.id, { enabled: !t.enabled }), await y(), n();
		} catch (e) {
			f({
				tone: "err",
				text: $(e, "Не удалось изменить задачу")
			});
		} finally {
			u(null);
		}
	}, T = async (t) => {
		if (typeof window > "u" || window.confirm(`Удалить задачу «${t.name}»?`)) {
			u(`delete-${t.id}`), f(null);
			try {
				await ot(e, t.id), f({
					tone: "ok",
					text: `Задача «${t.name}» удалена`
				}), g === t.id && x(), await y(), n();
			} catch (e) {
				f({
					tone: "err",
					text: $(e, "Не удалось удалить задачу")
				});
			} finally {
				u(null);
			}
		}
	}, E = async (t) => {
		u(`run-${t.id}`), f(null);
		try {
			let r = await st(e, t.id);
			f({
				tone: "ok",
				text: `Задача «${t.name}» выполнена: ${r.summary || r.sent}`
			}), await y(), n();
		} catch (e) {
			f({
				tone: "err",
				text: $(e, "Не удалось выполнить задачу")
			}), await y().catch(() => void 0);
		} finally {
			u(null);
		}
	};
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, H.jsx)("div", {
				ref: v,
				children: /* @__PURE__ */ (0, H.jsxs)(G, { children: [
					/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [g ? /* @__PURE__ */ (0, H.jsx)(ce, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, H.jsx)(j, { className: "h-4 w-4" }), g ? "Изменение задачи" : "Новая задача по расписанию"]
					}) }),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-3 gap-2 mb-2",
						children: [
							/* @__PURE__ */ (0, H.jsx)(J, {
								placeholder: "Название, например: Анонс перезапуска",
								value: p.name,
								onChange: (e) => b({ name: e.target.value }),
								maxLength: 64
							}),
							/* @__PURE__ */ (0, H.jsx)(J, {
								placeholder: "Cron-выражение, например */5 * * * *",
								value: p.cron,
								onChange: (e) => b({ cron: e.target.value }),
								className: "font-mono",
								maxLength: 100,
								spellCheck: !1,
								autoComplete: "off"
							}),
							/* @__PURE__ */ (0, H.jsx)(Y, {
								value: p.action,
								onValueChange: (e) => b({ action: Rt.includes(e) ? e : "say" }),
								placeholder: "Действие",
								children: Rt.map((e) => /* @__PURE__ */ (0, H.jsx)(X, {
									value: e,
									children: Lt[e]
								}, e))
							})
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "grid grid-cols-1 lg:grid-cols-3 gap-2 mb-2",
						children: [
							p.action === "say" ? /* @__PURE__ */ (0, H.jsx)(J, {
								placeholder: "Текст сообщения в чат (say)",
								value: p.message,
								onChange: (e) => b({ message: e.target.value }),
								maxLength: 256,
								className: "lg:col-span-2"
							}) : null,
							p.action === "restart" ? /* @__PURE__ */ (0, H.jsx)(J, {
								placeholder: "Через сколько секунд перезапустить (0–3600)",
								value: p.seconds,
								onChange: (e) => b({ seconds: e.target.value }),
								inputMode: "numeric",
								className: "font-mono lg:col-span-2"
							}) : null,
							/* @__PURE__ */ (0, H.jsxs)("label", {
								className: "flex items-center gap-2 text-sm cursor-pointer select-none lg:col-span-1",
								children: [/* @__PURE__ */ (0, H.jsx)("input", {
									type: "checkbox",
									className: "accent-current",
									checked: p.enabled,
									onChange: (e) => b({ enabled: e.target.checked })
								}), "Задача включена"]
							})
						]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							disabled: l != null,
							onClick: () => void C(),
							children: [
								l === "save" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : g ? /* @__PURE__ */ (0, H.jsx)(ce, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, H.jsx)(j, { className: "h-3.5 w-3.5" }),
								" ",
								g ? "Сохранить изменения" : "Создать задачу"
							]
						}), g ? /* @__PURE__ */ (0, H.jsx)(W, {
							size: "sm",
							variant: "ghost",
							disabled: l != null,
							onClick: x,
							children: "Отмена"
						}) : null]
					}),
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center gap-1.5",
						children: [/* @__PURE__ */ (0, H.jsx)("span", {
							className: "text-[11px] text-muted-foreground",
							children: "Примеры cron:"
						}), Bt.map((e) => /* @__PURE__ */ (0, H.jsxs)(W, {
							size: "xs",
							variant: "outline",
							title: e.label,
							onClick: () => b({ cron: e.cron }),
							children: [/* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono",
								children: e.cron
							}), /* @__PURE__ */ (0, H.jsxs)("span", {
								className: "text-muted-foreground",
								children: [" — ", e.label]
							})]
						}, e.cron))]
					}),
					/* @__PURE__ */ (0, H.jsxs)("p", {
						className: "mt-2 text-[11px] text-muted-foreground",
						children: [
							"Cron-выражение из 5 полей: минуты (0–59), часы (0–23), день месяца (1–31), месяц (1–12), день недели (0–7). Например, ",
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono",
								children: "*/5 * * * *"
							}),
							" — каждые 5 минут. Задачи выполняются планировщиком панели, пока плагин включён."
						]
					})
				] })
			}),
			d ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: `rounded-md border px-3 py-2 text-xs ${d.tone === "ok" ? "border-emerald-700/40 bg-emerald-950/30 text-emerald-300" : "border-red-700/40 bg-red-950/30 text-red-300"}`,
				children: d.text
			}) : null,
			/* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 mb-3",
					children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "flex items-center gap-2 mb-0",
						children: [
							/* @__PURE__ */ (0, H.jsx)(ae, { className: "h-4 w-4" }),
							" Задачи сервера (",
							r.length,
							")",
							a ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3.5 w-3.5 text-muted-foreground" }) : null
						]
					}) }), /* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						variant: "outline",
						disabled: a || l != null,
						onClick: () => void y(),
						children: [/* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Обновить"]
					})]
				}),
				s ? /* @__PURE__ */ (0, H.jsx)("p", {
					className: "mb-3 text-xs text-red-300",
					children: s
				}) : null,
				!a && r.length === 0 && !s ? /* @__PURE__ */ (0, H.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "Задач пока нет. Создайте первую задачу в форме выше — например, регулярное сообщение в чат или перезапуск сервера по ночам."
				}) : null,
				/* @__PURE__ */ (0, H.jsx)("div", {
					className: "space-y-2",
					children: r.map((e) => {
						let t = l != null, n = e.action === "say" ? e.message ?? "" : e.action === "restart" ? `задержка ${e.seconds ?? 10} с` : e.action === "oxide_reload" ? "все плагины Oxide (требуется Oxide/uMod)" : "";
						return /* @__PURE__ */ (0, H.jsx)("div", {
							className: `rounded-md border border-border p-3 ${g === e.id ? "bg-accent/30" : ""}`,
							children: /* @__PURE__ */ (0, H.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, H.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, H.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: [
												/* @__PURE__ */ (0, H.jsx)("span", {
													className: "font-semibold text-sm",
													children: e.name
												}),
												/* @__PURE__ */ (0, H.jsx)(q, {
													tone: e.enabled ? "green" : "zinc",
													children: e.enabled ? "включена" : "выключена"
												}),
												/* @__PURE__ */ (0, H.jsx)(q, {
													tone: "blue",
													children: /* @__PURE__ */ (0, H.jsx)("span", {
														className: "font-mono",
														children: e.cron
													})
												}),
												/* @__PURE__ */ (0, H.jsx)(q, {
													tone: "purple",
													children: Lt[e.action] ?? e.action
												})
											]
										}),
										n ? /* @__PURE__ */ (0, H.jsx)("div", {
											className: "mt-1 text-xs text-muted-foreground break-words",
											children: n
										}) : null,
										/* @__PURE__ */ (0, H.jsx)("div", {
											className: "mt-1 text-[11px] text-muted-foreground",
											children: e.lastRunAt ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
												"Последний запуск: ",
												ht(e.lastRunAt),
												" (",
												mt(e.lastRunAt),
												")",
												e.lastStatus ? /* @__PURE__ */ (0, H.jsx)(q, {
													tone: e.lastStatus === "ok" ? "green" : "red",
													children: e.lastStatus === "ok" ? "успешно" : "ошибка"
												}) : /* @__PURE__ */ (0, H.jsx)(q, {
													tone: "zinc",
													children: "нет данных"
												})
											] }) : "Ещё не запускалась"
										}),
										e.lastRunAt && e.lastResult ? /* @__PURE__ */ (0, H.jsx)("div", {
											className: "mt-1 font-mono text-[11px] text-muted-foreground break-words",
											children: e.lastResult
										}) : null
									]
								}), /* @__PURE__ */ (0, H.jsxs)("div", {
									className: "flex flex-wrap gap-1.5 justify-end",
									children: [
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "outline",
											disabled: t,
											onClick: () => void E(e),
											title: "Выполнить задачу сейчас",
											children: [l === `run-${e.id}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, H.jsx)(le, { className: "h-3 w-3" }), " Выполнить"]
										}),
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "outline",
											disabled: t,
											onClick: () => void w(e),
											children: [
												l === `toggle-${e.id}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null,
												" ",
												e.enabled ? "Выключить" : "Включить"
											]
										}),
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "outline",
											disabled: t,
											onClick: () => S(e),
											children: [/* @__PURE__ */ (0, H.jsx)(ce, { className: "h-3 w-3" }), " Изменить"]
										}),
										/* @__PURE__ */ (0, H.jsxs)(W, {
											size: "xs",
											variant: "danger",
											disabled: t,
											onClick: () => void T(e),
											children: [l === `delete-${e.id}` ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, H.jsx)(ye, { className: "h-3 w-3" }), " Удалить"]
										})
									]
								})]
							})
						}, e.id);
					})
				}),
				/* @__PURE__ */ (0, H.jsxs)("p", {
					className: "mt-3 text-[11px] text-muted-foreground",
					children: [
						"Время последнего запуска и результат сохраняются в задаче; каждое выполнение (по расписанию или вручную) записывается в журнал действий как ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "task-run"
						}),
						"."
					]
				})
			] })
		]
	});
}
// frontend/panels/AuditPanel.tsx
var Ht = [
	20,
	50,
	100
], Ut = {
	actions: [],
	total: 0,
	page: 1,
	pageSize: 20,
	users: []
}, Wt = {
	user: "",
	action: "",
	search: "",
	from: "",
	to: "",
	pageSize: 20
};
function Gt({ serverId: e, refreshKey: t }) {
	let [n, r] = (0, m.useState)(Wt), [i, a] = (0, m.useState)(Wt), [o, s] = (0, m.useState)(1), [c, l] = (0, m.useState)(Ut), [u, d] = (0, m.useState)(!0), [f, p] = (0, m.useState)(null), [h, g] = (0, m.useState)(0);
	(0, m.useEffect)(() => {
		r(Wt), a(Wt), s(1), l(Ut);
	}, [e]);
	let _ = (0, m.useMemo)(() => ({
		user: i.user || void 0,
		action: i.action || void 0,
		search: i.search.trim() || void 0,
		from: i.from || void 0,
		to: i.to || void 0,
		page: o,
		pageSize: i.pageSize
	}), [i, o]), v = (0, m.useCallback)(async () => {
		d(!0), p(null);
		try {
			let t = await tt(e, _);
			l(t);
			let n = Math.max(1, Math.ceil(t.total / t.pageSize));
			t.page > n && s(n);
		} catch (e) {
			p($(e, "Не удалось загрузить журнал действий"));
		} finally {
			d(!1);
		}
	}, [e, _]);
	(0, m.useEffect)(() => {
		v();
	}, [
		v,
		t,
		h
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
		r(Wt), a(Wt), s(1);
	}, C = nt(e, {
		user: i.user || void 0,
		action: i.action || void 0,
		search: i.search.trim() || void 0,
		from: i.from || void 0,
		to: i.to || void 0
	});
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, H.jsxs)(G, { children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [/* @__PURE__ */ (0, H.jsx)(k, { className: "h-4 w-4" }), " Фильтры журнала"]
				}) }), /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						variant: "outline",
						disabled: u,
						onClick: () => g((e) => e + 1),
						children: [/* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Обновить"]
					}), /* @__PURE__ */ (0, H.jsxs)("a", {
						href: C,
						download: !0,
						className: "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-border bg-transparent h-7 px-2.5 text-xs font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground",
						title: "Скачать отфильтрованный журнал в CSV (Excel)",
						children: [/* @__PURE__ */ (0, H.jsx)(re, { className: "h-3.5 w-3.5" }), " Экспорт CSV"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_150px_150px_120px] gap-2 mb-3",
				children: [
					/* @__PURE__ */ (0, H.jsxs)(Y, {
						value: n.user,
						onValueChange: (e) => r((t) => ({
							...t,
							user: e
						})),
						placeholder: "Все администраторы",
						children: [/* @__PURE__ */ (0, H.jsx)(X, {
							value: "__all__",
							children: "Все администраторы"
						}), c.users.map((e) => /* @__PURE__ */ (0, H.jsx)(X, {
							value: e.id,
							children: e.name || e.id
						}, e.id))]
					}),
					/* @__PURE__ */ (0, H.jsxs)(Y, {
						value: n.action,
						onValueChange: (e) => r((t) => ({
							...t,
							action: e
						})),
						placeholder: "Все действия",
						children: [/* @__PURE__ */ (0, H.jsx)(X, {
							value: "__all__",
							children: "Все действия"
						}), St.map((e) => /* @__PURE__ */ (0, H.jsxs)(X, {
							value: e,
							children: [
								Ct(e),
								" (",
								e,
								")"
							]
						}, e))]
					}),
					/* @__PURE__ */ (0, H.jsx)(J, {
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
					/* @__PURE__ */ (0, H.jsx)(J, {
						type: "date",
						value: n.from,
						onChange: (e) => r((t) => ({
							...t,
							from: e.target.value
						})),
						"aria-label": "Дата с",
						title: "Дата с (включительно)"
					}),
					/* @__PURE__ */ (0, H.jsx)(J, {
						type: "date",
						value: n.to,
						onChange: (e) => r((t) => ({
							...t,
							to: e.target.value
						})),
						"aria-label": "Дата по",
						title: "Дата по (включительно)"
					}),
					/* @__PURE__ */ (0, H.jsx)(Y, {
						value: String(n.pageSize),
						onValueChange: (e) => r((t) => ({
							...t,
							pageSize: Number(e) || 20
						})),
						placeholder: "На странице",
						children: Ht.map((e) => /* @__PURE__ */ (0, H.jsxs)(X, {
							value: String(e),
							children: ["По ", e]
						}, e))
					})
				]
			}),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					/* @__PURE__ */ (0, H.jsx)(W, {
						size: "sm",
						disabled: u,
						onClick: x,
						children: "Применить фильтры"
					}),
					/* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						variant: "ghost",
						disabled: u,
						onClick: S,
						children: [/* @__PURE__ */ (0, H.jsx)(xe, { className: "h-3.5 w-3.5" }), " Сбросить"]
					}),
					/* @__PURE__ */ (0, H.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [
							"Найдено записей: ",
							/* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono",
								children: c.total
							}),
							b ? " (с учётом фильтров)" : ""
						]
					})
				]
			})
		] }), /* @__PURE__ */ (0, H.jsxs)(G, { children: [
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2 mb-3",
				children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2 mb-0",
					children: [
						/* @__PURE__ */ (0, H.jsx)(pe, { className: "h-4 w-4" }),
						" Журнал действий",
						u ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3.5 w-3.5 text-muted-foreground" }) : null
					]
				}) }), /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex items-center gap-2 text-xs",
					children: [
						/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "xs",
							variant: "outline",
							disabled: u || o <= 1,
							onClick: () => s((e) => Math.max(1, e - 1)),
							children: [/* @__PURE__ */ (0, H.jsx)(D, { className: "h-3 w-3" }), " Назад"]
						}),
						/* @__PURE__ */ (0, H.jsxs)("span", {
							className: "text-muted-foreground",
							children: [
								"Стр. ",
								/* @__PURE__ */ (0, H.jsx)("span", {
									className: "font-mono",
									children: Math.min(o, y)
								}),
								" из",
								" ",
								/* @__PURE__ */ (0, H.jsx)("span", {
									className: "font-mono",
									children: y
								})
							]
						}),
						/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "xs",
							variant: "outline",
							disabled: u || o >= y,
							onClick: () => s((e) => Math.min(y, e + 1)),
							children: ["Вперёд ", /* @__PURE__ */ (0, H.jsx)(O, { className: "h-3 w-3" })]
						})
					]
				})]
			}),
			f ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "mb-3 rounded-md border border-red-700/40 bg-red-950/30 px-3 py-2 text-xs text-red-300",
				children: f
			}) : null,
			!u && c.actions.length === 0 && !f ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: b ? "По выбранным фильтрам записей нет. Попробуйте сбросить фильтры или изменить период." : "Журнал пока пуст: действия администраторов (команды, кики, баны, настройки, задачи) появятся здесь."
			}) : null,
			c.actions.length > 0 ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "overflow-x-auto rounded-md border border-border",
				children: /* @__PURE__ */ (0, H.jsxs)("table", {
					className: "w-full text-sm",
					children: [/* @__PURE__ */ (0, H.jsx)("thead", { children: /* @__PURE__ */ (0, H.jsxs)("tr", {
						className: "text-left text-xs uppercase tracking-wide text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2 whitespace-nowrap",
								children: "Время"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2",
								children: "Администратор"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2",
								children: "Действие"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2",
								children: "Команда"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2 hidden lg:table-cell",
								children: "Цель"
							}),
							/* @__PURE__ */ (0, H.jsx)("th", {
								className: "px-3 py-2 hidden xl:table-cell",
								children: "Детали"
							})
						]
					}) }), /* @__PURE__ */ (0, H.jsx)("tbody", { children: c.actions.map((e, t) => /* @__PURE__ */ (0, H.jsxs)("tr", {
						className: "border-t border-border align-top",
						children: [
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 whitespace-nowrap font-mono text-[11px] text-muted-foreground",
								children: ht(e.createdAt)
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 text-xs",
								children: e.createdByName || e.createdBy || /* @__PURE__ */ (0, H.jsx)("span", {
									className: "text-muted-foreground",
									children: "система"
								})
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2",
								children: /* @__PURE__ */ (0, H.jsx)(q, {
									tone: Kt(e.action),
									title: e.action,
									children: Ct(e.action)
								})
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 font-mono text-[12px] break-all max-w-[420px]",
								children: e.command || "—"
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 hidden lg:table-cell font-mono text-[11px] break-all max-w-[220px]",
								children: e.target || "—"
							}),
							/* @__PURE__ */ (0, H.jsx)("td", {
								className: "px-3 py-2 hidden xl:table-cell text-xs text-muted-foreground break-words max-w-[320px]",
								children: e.detail || "—"
							})
						]
					}, e.id ?? e._id ?? `${e.createdAt ?? ""}-${t}`)) })]
				})
			}) : null,
			/* @__PURE__ */ (0, H.jsx)("p", {
				className: "mt-2 text-[11px] text-muted-foreground",
				children: "Журнал хранит последние действия администраторов (до 1000 записей на сервер). Экспорт CSV учитывает выбранные фильтры и открывается в Excel; время указано в локальном формате."
			})
		] })]
	});
}
function Kt(e) {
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
		"task-delete",
		"oxide_unload"
	].includes(e) ? "amber" : e.startsWith("oxide") ? "purple" : [
		"save",
		"writecfg",
		"say",
		"time",
		"weather",
		"cvar"
	].includes(e) ? "green" : [
		"task-create",
		"task-update",
		"task-run",
		"command",
		"refresh-players",
		"rcon-test"
	].includes(e) ? "blue" : "zinc";
}
// frontend/panels/SettingsPanel.tsx
function qt({ serverId: e, settings: t, transport: n, connection: r, onUpdated: i, onTransport: a, onConnection: o, onChanged: s }) {
	let [c, l] = (0, m.useState)(t.enabled), [u, d] = (0, m.useState)(t.rconHost), [f, p] = (0, m.useState)(t.rconPort ? String(t.rconPort) : ""), [h, g] = (0, m.useState)(""), [_, v] = (0, m.useState)(null), [y, b] = (0, m.useState)(null), [x, S] = (0, m.useState)(null), [C, w] = (0, m.useState)(!1);
	(0, m.useEffect)(() => {
		l(t.enabled), d(t.rconHost), p(t.rconPort ? String(t.rconPort) : ""), g("");
	}, [
		t.serverId,
		t.enabled,
		t.rconHost,
		t.rconPort,
		t.rconConfigured
	]), (0, m.useEffect)(() => {
		S(null), b(null), g("");
	}, [e]);
	let E = async () => {
		w(!0);
		try {
			a(await we(e));
		} catch (e) {
			b({
				tone: "err",
				text: $(e, "Не удалось определить параметры RCON")
			});
		} finally {
			w(!1);
		}
	}, D = async (t, n) => {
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
			return n && h && (t.rconPassword = h), i(await V(e, t)), g(""), s(), !0;
		} catch (e) {
			return b({
				tone: "err",
				text: $(e, "Не удалось сохранить настройки")
			}), !1;
		} finally {
			v(null);
		}
	}, O = async () => {
		await D("save", !0) && (b({
			tone: "ok",
			text: "Настройки сохранены"
		}), await E(), c && !r.connected && await ne());
	}, ee = async () => {
		if (typeof window > "u" || window.confirm("Удалить сохранённый вручную пароль RCON для этого сервера?")) {
			v("clear-pass"), b(null);
			try {
				i(await V(e, { rconPassword: "" })), s(), b({
					tone: "ok",
					text: "Сохранённый пароль RCON удалён — используется автоопределение"
				});
			} catch (e) {
				b({
					tone: "err",
					text: $(e, "Не удалось удалить пароль")
				});
			} finally {
				v(null);
			}
		}
	}, te = async () => {
		if (S(null), await D("test", !0)) {
			v("test"), b(null);
			try {
				let t = await Te(e);
				S(t), b({
					tone: "ok",
					text: `RCON доступен: ${t.host}:${t.port} · ${t.sourceLabel || t.source} · ответ ${t.latencyMs} мс`
				}), await E(), s();
			} catch (e) {
				b({
					tone: "err",
					text: $(e, "Не удалось подключиться к RCON")
				});
			} finally {
				v(null);
			}
		}
	}, ne = async () => {
		v("connect"), b(null);
		try {
			let t = await Ee(e);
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
				text: $(e, "Не удалось подключиться к RCON")
			});
		} finally {
			v(null);
		}
	}, re = async () => {
		v("disconnect"), b(null);
		try {
			o(await De(e)), b({
				tone: "ok",
				text: "Соединение RCON закрыто"
			});
		} catch (e) {
			b({
				tone: "err",
				text: $(e, "Не удалось отключиться")
			});
		} finally {
			v(null);
		}
	}, k = n;
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [t.enabled ? null : /* @__PURE__ */ (0, H.jsx)("div", {
			className: "rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
			children: "Rust Admin выключен для этого сервера: консоль, игроки, чат, баны, задачи и Oxide недоступны до включения. Включите его ниже и сохраните настройки."
		}), /* @__PURE__ */ (0, H.jsxs)("div", {
			className: "grid grid-cols-1 xl:grid-cols-2 gap-4",
			children: [/* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, H.jsx)(ge, { className: "h-4 w-4" }), " Включение и доступ"]
				}) }),
				/* @__PURE__ */ (0, H.jsxs)("label", {
					className: "flex items-start gap-2.5 cursor-pointer select-none mb-3",
					children: [/* @__PURE__ */ (0, H.jsx)("input", {
						type: "checkbox",
						className: "mt-0.5 accent-current",
						checked: c,
						onChange: (e) => l(e.target.checked)
					}), /* @__PURE__ */ (0, H.jsxs)("span", { children: [/* @__PURE__ */ (0, H.jsx)("span", {
						className: "block text-sm font-medium",
						children: "Rust Admin включён для этого сервера"
					}), /* @__PURE__ */ (0, H.jsx)("span", {
						className: "block text-xs text-muted-foreground mt-0.5",
						children: "Пока флажок снят, вкладка не отправляет команды на сервер и не открывает WebRCON. Включение требует права на изменение сервера (server.write / console.write / admin.write)."
					})] })]
				}),
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [
						/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							disabled: _ != null,
							onClick: () => void O(),
							children: [_ === "save" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(fe, { className: "h-3.5 w-3.5" }), " Сохранить настройки"]
						}),
						/* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: _ != null,
							onClick: () => void te(),
							children: [_ === "test" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(_e, { className: "h-3.5 w-3.5" }), " Проверить RCON"]
						}),
						r.connected || r.connecting ? /* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: _ != null,
							onClick: () => void re(),
							children: [_ === "disconnect" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : null, " Отключиться"]
						}) : /* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: _ != null || !t.enabled,
							onClick: () => void ne(),
							children: [_ === "connect" ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(A, { className: "h-3.5 w-3.5" }), " Подключиться"]
						})
					]
				}),
				/* @__PURE__ */ (0, H.jsxs)("p", {
					className: "mt-2 text-[11px] text-muted-foreground",
					children: [
						"«Проверить RCON» отправляет безвредную команду ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "serverinfo"
						}),
						" на отдельном соединении, а затем оставляет постоянное подключение для консоли и чата. Результат проверки записывается в журнал."
					]
				}),
				y ? /* @__PURE__ */ (0, H.jsx)("div", {
					className: `mt-3 rounded-md border px-3 py-2 text-xs ${y.tone === "ok" ? "border-emerald-700/40 bg-emerald-950/30 text-emerald-300" : "border-red-700/40 bg-red-950/30 text-red-300"}`,
					children: y.text
				}) : null,
				x ? /* @__PURE__ */ (0, H.jsxs)("div", {
					className: "mt-3 rounded-md border border-border bg-black/20 px-3 py-2 text-xs space-y-1",
					children: [/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, H.jsx)(q, {
								tone: "green",
								children: "RCON OK"
							}),
							/* @__PURE__ */ (0, H.jsxs)("span", {
								className: "font-mono",
								children: [
									x.host,
									":",
									x.port
								]
							}),
							/* @__PURE__ */ (0, H.jsx)(q, {
								tone: "blue",
								children: x.sourceLabel || x.source
							}),
							/* @__PURE__ */ (0, H.jsxs)("span", {
								className: "text-muted-foreground",
								children: [
									"ответ ",
									x.latencyMs,
									" мс"
								]
							})
						]
					}), x.output ? /* @__PURE__ */ (0, H.jsx)("div", {
						className: "font-mono text-[11px] text-muted-foreground break-words",
						children: x.output
					}) : null]
				}) : null
			] }), /* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 mb-3",
					children: [/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "flex items-center gap-2 mb-0",
						children: [/* @__PURE__ */ (0, H.jsx)(T, { className: "h-4 w-4" }), " Параметры подключения"]
					}) }), /* @__PURE__ */ (0, H.jsxs)(W, {
						size: "xs",
						variant: "outline",
						disabled: C,
						onClick: () => void E(),
						children: [C ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, H.jsx)(M, { className: "h-3 w-3" }), " Определить заново"]
					})]
				}),
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "mb-4 rounded-md border border-border p-3 space-y-1.5 text-xs",
					children: [
						/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, H.jsx)(q, {
									tone: k?.available ? "green" : k ? "amber" : "zinc",
									children: k ? k.available ? "WebRCON доступен" : "WebRCON недоступен" : "Проверка…"
								}),
								/* @__PURE__ */ (0, H.jsx)(q, {
									tone: r.connected ? "green" : r.connecting ? "amber" : "zinc",
									children: r.connected ? "Подключён" : r.connecting ? "Подключение…" : "Отключён"
								}),
								k?.sourceLabel ? /* @__PURE__ */ (0, H.jsxs)(q, {
									tone: "blue",
									children: ["источник: ", k.sourceLabel]
								}) : null
							]
						}),
						k?.available ? /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [
							"Адрес: ",
							/* @__PURE__ */ (0, H.jsxs)("span", {
								className: "font-mono",
								children: [
									k.host,
									":",
									k.port
								]
							}),
							k.portSourceLabel ? /* @__PURE__ */ (0, H.jsxs)("span", {
								className: "text-muted-foreground",
								children: [" · порт: ", k.portSourceLabel]
							}) : null
						] }), k.cfgPath ? /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "text-muted-foreground",
							children: ["Конфиг: ", /* @__PURE__ */ (0, H.jsx)("span", {
								className: "font-mono break-all",
								children: k.cfgPath
							})]
						}) : null] }) : k?.reason ? /* @__PURE__ */ (0, H.jsx)("div", {
							className: "text-amber-300",
							children: k.reason
						}) : null,
						r.lastError ? /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "text-red-300 break-words",
							children: ["Последняя ошибка соединения: ", r.lastError]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("label", {
							className: "block text-xs font-medium text-muted-foreground mb-1",
							htmlFor: "rust-rcon-host",
							children: "Адрес RCON (необязательно)"
						}), /* @__PURE__ */ (0, H.jsx)(J, {
							id: "rust-rcon-host",
							value: u,
							onChange: (e) => d(e.target.value),
							placeholder: "Пусто — основной IP сервера из панели",
							className: "font-mono",
							maxLength: 253,
							spellCheck: !1,
							autoComplete: "off"
						})] }),
						/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-2",
							children: [/* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("label", {
								className: "block text-xs font-medium text-muted-foreground mb-1",
								htmlFor: "rust-rcon-port",
								children: "Порт RCON (необязательно)"
							}), /* @__PURE__ */ (0, H.jsx)(J, {
								id: "rust-rcon-port",
								value: f,
								onChange: (e) => p(e.target.value),
								placeholder: "Пусто — автоопределение (28016)",
								inputMode: "numeric",
								className: "font-mono",
								maxLength: 5,
								spellCheck: !1,
								autoComplete: "off"
							})] }), /* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsxs)("label", {
								className: "block text-xs font-medium text-muted-foreground mb-1",
								htmlFor: "rust-rcon-pass",
								children: [
									/* @__PURE__ */ (0, H.jsx)(ie, { className: "inline h-3 w-3 mr-1" }),
									"Пароль RCON ",
									t.rconConfigured ? /* @__PURE__ */ (0, H.jsx)(q, {
										tone: "green",
										children: "сохранён"
									}) : /* @__PURE__ */ (0, H.jsx)(q, {
										tone: "zinc",
										children: "не задан"
									})
								]
							}), /* @__PURE__ */ (0, H.jsx)(J, {
								id: "rust-rcon-pass",
								type: "password",
								value: h,
								onChange: (e) => g(e.target.value),
								placeholder: t.rconConfigured ? "Оставьте пустым, чтобы не менять" : "Пусто — из server.cfg / +rcon.password",
								className: "font-mono",
								maxLength: 128,
								spellCheck: !1,
								autoComplete: "new-password"
							})] })]
						}),
						t.rconConfigured ? /* @__PURE__ */ (0, H.jsxs)(W, {
							size: "xs",
							variant: "ghost",
							disabled: _ != null,
							onClick: () => void ee(),
							children: [_ === "clear-pass" ? /* @__PURE__ */ (0, H.jsx)(Q, { className: "h-3 w-3" }) : null, " Удалить сохранённый пароль"]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, H.jsxs)("p", {
					className: "mt-3 text-[11px] text-muted-foreground",
					children: [
						"Пароль RCON хранится на сервере панели только для записи и никогда не возвращается в ответах API — вкладка знает лишь, задан ли он. Ручные значения имеют приоритет над автоопределением. Источники автоопределения: команда запуска (",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "+rcon.port"
						}),
						", ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "+rcon.password"
						}),
						",",
						" ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "+rcon.web true"
						}),
						", ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "+server.identity"
						}),
						"), переменные окружения (",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "RCON_PORT"
						}),
						", ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "RCON_PASS"
						}),
						" /",
						" ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "RCON_PASSWORD"
						}),
						") и конфиг сервера",
						" ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "server/<identity>/cfg/server.cfg"
						}),
						" / ",
						/* @__PURE__ */ (0, H.jsx)("span", {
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
var Jt = {
	connected: !1,
	connecting: !1,
	host: null,
	port: null,
	source: null,
	lastError: null
}, Yt = [
	{
		id: "console",
		label: "Консоль",
		icon: ve
	},
	{
		id: "players",
		label: "Игроки",
		icon: F
	},
	{
		id: "chat",
		label: "Чат",
		icon: se
	},
	{
		id: "server",
		label: "Сервер",
		icon: he
	},
	{
		id: "oxide",
		label: "Oxide/uMod",
		icon: ue
	},
	{
		id: "bans",
		label: "Баны",
		icon: E
	},
	{
		id: "tasks",
		label: "Задачи",
		icon: ae
	},
	{
		id: "audit",
		label: "Журнал",
		icon: pe
	},
	{
		id: "settings",
		label: "Настройки",
		icon: ge
	}
], Xt = 600, Zt = 400;
function Qt(e) {
	return {
		key: `${e.ts ?? ""}-${e.userId}-${e.time ?? ""}-${Math.random().toString(36).slice(2, 8)}`,
		ts: e.ts ?? (/* @__PURE__ */ new Date()).toISOString(),
		channel: Number(e.channel ?? 0),
		username: e.username || "Неизвестный",
		message: e.message ?? "",
		userId: e.userId ?? ""
	};
}
function $t({ serverId: e }) {
	let [t, n] = (0, m.useState)("console"), [r, i] = (0, m.useState)(0), [a, o] = (0, m.useState)(null), [s, c] = (0, m.useState)(null), [l, u] = (0, m.useState)(Jt), [d, f] = (0, m.useState)(!0), [p, h] = (0, m.useState)(null), [g, _] = (0, m.useState)(!1), [v, y] = (0, m.useState)(null), [b, x] = (0, m.useState)(null), [S, C] = (0, m.useState)([]), [w, T] = (0, m.useState)(null), [E, D] = (0, m.useState)(null), [O, ee] = (0, m.useState)(null), [te, re] = (0, m.useState)(null), [k, ie] = (0, m.useState)([]), [ae, oe] = (0, m.useState)([]), [se, ce] = (0, m.useState)(!1), [le, A] = (0, m.useState)(0), [j, ue] = (0, m.useState)(() => Date.now()), fe = (0, m.useRef)(0), pe = (0, m.useRef)(!1), me = (0, m.useRef)(!1), he = (0, m.useRef)(l);
	he.current = l;
	let N = (0, m.useRef)(e);
	N.current = e;
	let _e = () => `${Date.now()}-${++fe.current}`, P = (0, m.useCallback)(() => A((e) => e + 1), []), ve = (0, m.useCallback)((e) => {
		e.length && ie((t) => {
			let n = e.map((e) => ({
				key: _e(),
				ts: e.ts ?? (/* @__PURE__ */ new Date()).toISOString(),
				line: e.line,
				kind: e.kind ?? "out"
			})), r = [...t, ...n];
			return r.length > Xt ? r.slice(-600) : r;
		});
	}, []), ye = (0, m.useCallback)(() => ie([]), []), F = (0, m.useCallback)(async (e = !1) => {
		let t = N.current;
		try {
			let e = await ke(t);
			if (N.current !== t) return;
			y(e), x(e.fetchedAt), e.oxide !== null && e.oxide !== void 0 && (ee(e.oxide), re(e.oxideVersion)), e.connection && u(e.connection), D(null);
		} catch (n) {
			!e && N.current === t && D($(n, "Не удалось получить serverinfo"));
		}
	}, []), I = (0, m.useCallback)(async (e = !1) => {
		let t = N.current;
		try {
			let n = await Ae(t);
			if (N.current !== t) return;
			C(n), T((/* @__PURE__ */ new Date()).toISOString()), e || D(null);
		} catch (n) {
			!e && N.current === t && D($(n, "Не удалось получить playerlist"));
		}
	}, []), xe = (0, m.useCallback)(async () => {
		let e = N.current;
		try {
			let t = await je(e);
			if (N.current !== e) return;
			C(t.players), T((/* @__PURE__ */ new Date()).toISOString()), D(null), P();
		} catch (e) {
			try {
				await I(!1);
			} catch {
				D($(e, "Не удалось обновить список игроков"));
			}
		}
	}, [P, I]);
	(0, m.useEffect)(() => {
		let t = !1;
		return me.current = !1, pe.current = !1, n("console"), o(null), c(null), u(Jt), f(!0), h(null), y(null), x(null), C([]), T(null), D(null), ee(null), re(null), ie([]), oe([]), A(0), (async () => {
			try {
				let [n, r] = await Promise.all([Ce(e), we(e).catch(() => null)]);
				if (t) return;
				if (o(n), u(n.connection), me.current = n.settings.enabled, r && c(r), f(!1), n.settings.enabled) try {
					let n = await Ee(e);
					if (t) return;
					u(n.connection), n.transport && c(n.transport), n.available ? (F(!1), I(!1)) : n.reason && D(n.reason);
				} catch (e) {
					t || D($(e, "Не удалось подключиться к RCON"));
				}
			} catch (e) {
				if (t) return;
				h($(e, "Не удалось загрузить данные Rust Admin")), f(!1);
			}
		})(), () => {
			t = !0;
		};
	}, [
		e,
		r,
		F,
		I
	]), (0, m.useEffect)(() => {
		let t = ut(e, (t) => {
			if (N.current === e) switch (t.type) {
				case "console":
					ve([{
						line: t.line,
						kind: "out",
						ts: t.ts
					}]);
					break;
				case "chat":
					oe((e) => {
						let n = [...e, Qt(t.chat)];
						return n.length > Zt ? n.slice(-400) : n;
					});
					break;
				case "connection":
					u(t.connection);
					break;
				case "changed": A((e) => e + 1);
			}
		}, (t) => {
			N.current === e && ce(t);
		});
		return () => {
			t(), ce(!1);
		};
	}, [e, ve]), (0, m.useEffect)(() => {
		if (!l.connected || pe.current) return;
		pe.current = !0;
		let t = e, n = !1;
		return Oe(t).then((e) => {
			n || N.current !== t || (e.lines.length > 0 && ie((t) => t.length > 0 ? t : e.lines.slice(-600).map((e) => ({
				key: _e(),
				ts: e.ts,
				line: e.line,
				kind: "out"
			}))), e.chats.length > 0 && oe((t) => t.length > 0 ? t : e.chats.slice(-200).map(Qt)), e.connection && u(e.connection));
		}).catch(() => {
			pe.current = !1;
		}), () => {
			n = !0;
		};
	}, [l.connected, e]), (0, m.useEffect)(() => {
		l.connected && me.current && (F(!1), I(!1));
	}, [
		l.connected,
		F,
		I
	]), (0, m.useEffect)(() => {
		if (!a?.settings.enabled) return;
		let t = !1, n = async () => {
			if (!t && (typeof document > "u" || document.visibilityState !== "hidden")) {
				if (he.current.connected) F(!0), I(!0);
				else try {
					let n = await we(e);
					if (t) return;
					c(n), u(n.connection);
				} catch {}
			}
		}, r = setInterval(() => void n(), 15e3);
		return () => {
			t = !0, clearInterval(r);
		};
	}, [
		e,
		a?.settings.enabled,
		F,
		I
	]), (0, m.useEffect)(() => {
		let e = setInterval(() => ue(Date.now()), 2e4);
		return () => clearInterval(e);
	}, []);
	let Se = async () => {
		_(!0);
		try {
			let [t, n] = await Promise.all([Ce(e).catch(() => null), we(e).catch(() => null)]);
			if (t && (o(t), u(t.connection), me.current = t.settings.enabled), n && c(n), me.current) {
				if (l.connected) await Promise.all([F(!1), I(!1)]);
				else try {
					let t = await Ee(e);
					u(t.connection), t.transport && c(t.transport), t.available ? await Promise.all([F(!1), I(!1)]) : t.reason && D(t.reason);
				} catch (e) {
					D($(e, "Не удалось подключиться к RCON"));
				}
				A((e) => e + 1);
			}
		} finally {
			_(!1);
		}
	}, L = (0, m.useCallback)((e) => {
		me.current = e.enabled, o((t) => t && {
			...t,
			settings: e
		}), e.enabled || (y(null), x(null), C([]), T(null), D(null), pe.current = !1);
	}, []), R = (0, m.useCallback)((e) => u(e), []), z = (0, m.useCallback)((e) => {
		ee(e), e || re(null);
	}, []);
	if (d && !a) return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-24 w-full" }),
			/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-9 w-full max-w-3xl" }),
			/* @__PURE__ */ (0, H.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-24 w-full" }),
					/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-24 w-full" }),
					/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-24 w-full" }),
					/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-24 w-full" })
				]
			}),
			/* @__PURE__ */ (0, H.jsx)(Z, { className: "h-96 w-full" })
		]
	});
	if (p && !a) return /* @__PURE__ */ (0, H.jsxs)(G, { children: [/* @__PURE__ */ (0, H.jsxs)("div", {
		className: "flex items-start gap-2 text-sm text-red-300",
		children: [/* @__PURE__ */ (0, H.jsx)(be, { className: "h-4 w-4 mt-0.5 shrink-0" }), /* @__PURE__ */ (0, H.jsxs)("div", { children: [/* @__PURE__ */ (0, H.jsx)("div", {
			className: "font-medium",
			children: "Не удалось открыть Rust Admin"
		}), /* @__PURE__ */ (0, H.jsx)("div", {
			className: "text-xs mt-1 text-muted-foreground",
			children: p
		})] })]
	}), /* @__PURE__ */ (0, H.jsxs)(W, {
		size: "sm",
		variant: "outline",
		className: "mt-3",
		onClick: () => i((e) => e + 1),
		children: [/* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Повторить"]
	})] });
	if (!a) return null;
	let B = a.settings.enabled, V = v?.info ?? null;
	return E && l.connected, /* @__PURE__ */ (0, H.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, H.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, H.jsx)(ne, { className: "h-5 w-5 text-primary shrink-0" }),
								/* @__PURE__ */ (0, H.jsx)("h2", {
									className: "text-lg font-semibold",
									children: "Rust Admin"
								}),
								a.server.name ? /* @__PURE__ */ (0, H.jsxs)("span", {
									className: "text-sm text-muted-foreground truncate",
									children: ["· ", a.server.name]
								}) : null,
								a.server.status ? /* @__PURE__ */ (0, H.jsxs)(q, {
									tone: "zinc",
									children: ["сервер: ", a.server.status]
								}) : null
							]
						}), /* @__PURE__ */ (0, H.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-1.5",
							children: [
								B ? l.connected ? /* @__PURE__ */ (0, H.jsxs)(q, {
									tone: "green",
									title: l.host ? `${l.host}:${l.port}` : void 0,
									children: ["RCON подключён", l.port ? ` :${l.port}` : ""]
								}) : l.connecting ? /* @__PURE__ */ (0, H.jsx)(q, {
									tone: "amber",
									children: "RCON: подключение…"
								}) : /* @__PURE__ */ (0, H.jsx)(q, {
									tone: "red",
									title: l.lastError ?? void 0,
									children: "RCON отключён"
								}) : /* @__PURE__ */ (0, H.jsx)(q, {
									tone: "amber",
									children: "не включён"
								}),
								O === !0 ? /* @__PURE__ */ (0, H.jsxs)(q, {
									tone: "purple",
									children: ["Oxide/uMod", te ? ` ${te}` : ""]
								}) : O === !1 ? /* @__PURE__ */ (0, H.jsx)(q, {
									tone: "zinc",
									title: "Команды oxide.* на этом сервере недоступны",
									children: "Oxide/uMod не обнаружен"
								}) : /* @__PURE__ */ (0, H.jsx)(q, {
									tone: "zinc",
									children: "Oxide/uMod: неизвестно"
								}),
								/* @__PURE__ */ (0, H.jsxs)(q, {
									tone: se ? "blue" : "zinc",
									title: "Живые обновления вкладки через WebSocket панели",
									children: [
										/* @__PURE__ */ (0, H.jsx)(de, { className: "h-3 w-3 mr-1" }),
										" ",
										se ? "живые события" : "WS переподключается"
									]
								}),
								/* @__PURE__ */ (0, H.jsxs)(q, {
									tone: "zinc",
									children: ["записей в журнале: ", a.actionCount]
								}),
								/* @__PURE__ */ (0, H.jsxs)(q, {
									tone: "zinc",
									children: ["задач: ", a.taskCount]
								})
							]
						})]
					}), /* @__PURE__ */ (0, H.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [b ? /* @__PURE__ */ (0, H.jsxs)("span", {
							className: "text-[11px] text-muted-foreground hidden sm:inline",
							title: ht(b),
							children: ["обновлено ", mt(b, j)]
						}) : null, /* @__PURE__ */ (0, H.jsxs)(W, {
							size: "sm",
							variant: "outline",
							disabled: g,
							onClick: () => void Se(),
							children: [g ? /* @__PURE__ */ (0, H.jsx)(Q, {}) : /* @__PURE__ */ (0, H.jsx)(M, { className: "h-3.5 w-3.5" }), " Обновить"]
						})]
					})]
				}),
				B ? null : /* @__PURE__ */ (0, H.jsx)("div", {
					className: "mt-3 rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
					children: "Rust Admin выключен для этого сервера. Откройте раздел «Настройки», включите вкладку и сохраните — после этого станут доступны консоль, игроки, чат, баны, задачи и Oxide/uMod."
				}),
				B && E && t !== "players" ? /* @__PURE__ */ (0, H.jsx)("div", {
					className: "mt-3 rounded-md border border-amber-700/40 bg-amber-950/30 px-3 py-2 text-xs text-amber-300",
					children: E
				}) : null
			] }),
			B ? /* @__PURE__ */ (0, H.jsxs)("div", {
				className: "grid grid-cols-2 lg:grid-cols-4 gap-3",
				children: [
					/* @__PURE__ */ (0, H.jsx)(pt, {
						label: "Игроки",
						value: V ? `${V.players}/${V.maxPlayers}` : "—",
						sub: V ? V.queued > 0 ? `в очереди: ${V.queued}` : V.joining > 0 ? `подключаются: ${V.joining}` : b ? `обновлено ${gt(b)}` : void 0 : l.connected ? "загрузка…" : "нет соединения RCON"
					}),
					/* @__PURE__ */ (0, H.jsx)(pt, {
						label: "FPS",
						value: V ? yt(V.framerate) : "—",
						sub: V ? `память: ${bt(V.memory)}` : void 0
					}),
					/* @__PURE__ */ (0, H.jsx)(pt, {
						label: "Сущности",
						value: V ? yt(V.entityCount) : "—",
						sub: V ? `коллекций: ${yt(V.collections)}` : void 0
					}),
					/* @__PURE__ */ (0, H.jsx)(pt, {
						label: "Аптайм",
						value: V ? _t(V.uptime) : "—",
						sub: V ? `карта: ${V.map || "—"}${V.gameTime ? ` · ${V.gameTime}` : ""}` : void 0
					})
				]
			}) : null,
			/* @__PURE__ */ (0, H.jsx)("div", {
				className: "flex flex-wrap gap-1 rounded-lg border border-border bg-card p-1",
				role: "tablist",
				"aria-label": "Разделы Rust Admin",
				children: Yt.map((e) => {
					let r = e.icon, i = t === e.id;
					return /* @__PURE__ */ (0, H.jsxs)("button", {
						type: "button",
						role: "tab",
						"aria-selected": i,
						onClick: () => n(e.id),
						className: U("inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors", i ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"),
						children: [
							/* @__PURE__ */ (0, H.jsx)(r, { className: "h-3.5 w-3.5" }),
							e.label,
							e.id === "players" && S.length > 0 ? /* @__PURE__ */ (0, H.jsx)("span", {
								className: U("rounded px-1 text-[10px] font-mono", i ? "bg-black/20" : "bg-muted"),
								children: S.length
							}) : null,
							e.id === "chat" && ae.length > 0 ? /* @__PURE__ */ (0, H.jsx)("span", {
								className: U("rounded px-1 text-[10px] font-mono", i ? "bg-black/20" : "bg-muted"),
								children: ae.length
							}) : null
						]
					}, e.id);
				})
			}),
			!B && t !== "settings" ? /* @__PURE__ */ (0, H.jsxs)(G, { children: [
				/* @__PURE__ */ (0, H.jsx)(K, { children: /* @__PURE__ */ (0, H.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, H.jsx)(ne, { className: "h-4 w-4" }), " Включите Rust Admin для этого сервера"]
				}) }),
				/* @__PURE__ */ (0, H.jsxs)("p", {
					className: "text-sm text-muted-foreground mb-3",
					children: [
						"Вкладка работает по принципу явного согласия: пока Rust Admin не включён в настройках, плагин не отправляет команды на сервер, не открывает WebRCON и не читает конфигурацию. Параметры RCON определяются автоматически из команды запуска, окружения или ",
						/* @__PURE__ */ (0, H.jsx)("span", {
							className: "font-mono",
							children: "server.cfg"
						}),
						"; при необходимости их можно задать вручную."
					]
				}),
				/* @__PURE__ */ (0, H.jsx)("div", {
					className: "flex flex-wrap gap-2",
					children: /* @__PURE__ */ (0, H.jsxs)(W, {
						size: "sm",
						onClick: () => n("settings"),
						children: [/* @__PURE__ */ (0, H.jsx)(ge, { className: "h-3.5 w-3.5" }), " Перейти в настройки"]
					})
				})
			] }) : t === "console" ? /* @__PURE__ */ (0, H.jsx)(Dt, {
				serverId: e,
				lines: k,
				connected: l.connected,
				onAppend: ve,
				onClear: ye,
				onChanged: P
			}) : t === "players" ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "space-y-4",
				children: /* @__PURE__ */ (0, H.jsx)(Ot, {
					serverId: e,
					players: S,
					playersAt: w,
					connected: l.connected,
					liveError: E,
					onRefresh: xe,
					onChanged: P
				})
			}) : t === "chat" ? /* @__PURE__ */ (0, H.jsx)(kt, {
				serverId: e,
				chat: ae,
				onChanged: P
			}) : t === "server" ? /* @__PURE__ */ (0, H.jsx)(Mt, {
				serverId: e,
				onChanged: P
			}) : t === "oxide" ? /* @__PURE__ */ (0, H.jsx)(Pt, {
				serverId: e,
				available: O,
				version: te,
				refreshKey: le,
				onDetected: z,
				onChanged: P
			}) : t === "bans" ? /* @__PURE__ */ (0, H.jsx)(It, {
				serverId: e,
				refreshKey: le,
				onChanged: P
			}) : t === "tasks" ? /* @__PURE__ */ (0, H.jsx)(Vt, {
				serverId: e,
				refreshKey: le,
				onChanged: P
			}) : t === "audit" ? /* @__PURE__ */ (0, H.jsx)(Gt, {
				serverId: e,
				refreshKey: le
			}) : /* @__PURE__ */ (0, H.jsx)(qt, {
				serverId: e,
				settings: a.settings,
				transport: s,
				connection: l,
				onUpdated: L,
				onTransport: c,
				onConnection: R,
				onChanged: P
			})
		]
	});
}
var en = l({
	manifest: {
		name: "rust-admin",
		version: "1.0.0",
		displayName: "Rust Admin — панель администрирования Rust-серверов",
		description: "Администрирование Rust-серверов через WebRCON: живая консоль и чат, игроки, баны, время и погода, множители, Oxide/uMod, журнал и задачи по расписанию",
		author: "Rust Admin"
	},
	tabs: [{
		id: "rust-admin",
		label: "Rust Admin",
		icon: "Crosshair",
		component: $t,
		location: "server",
		order: 20,
		requiredPermissions: ["server.read"],
		templateFilter: { namePattern: "rust" }
	}]
});
export { en as default };
