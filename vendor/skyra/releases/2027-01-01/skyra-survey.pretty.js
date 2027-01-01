var skyraSurvey = (function (yt) {
	"use strict";
	var _M = Object.defineProperty;
	var SM = (yt, rt, pe) =>
		rt in yt
			? _M(yt, rt, {
					enumerable: !0,
					configurable: !0,
					writable: !0,
					value: pe,
				})
			: (yt[rt] = pe);
	var K = (yt, rt, pe) => SM(yt, typeof rt != "symbol" ? rt + "" : rt, pe);
	var Fw, Rc, Ca, $a, Oc, Mc, Lc, Nc, Dc, jc, Bc, Ia, za, Uc, Fc, Hw, Vw;
	var rt,
		pe,
		Hc,
		Vc,
		Or,
		Zc,
		qc,
		Wc,
		Kc,
		Ea,
		Aa,
		Pa,
		Jc,
		xo = {},
		Gc = [],
		Ww = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
		Hi = Array.isArray;
	function zt(e, t) {
		for (var r in t) e[r] = t[r];
		return e;
	}
	function Ra(e) {
		e && e.parentNode && e.parentNode.removeChild(e);
	}
	function Mr(e, t, r) {
		var n,
			o,
			i,
			s = {};
		for (i in t)
			i == "key" ? (n = t[i]) : i == "ref" ? (o = t[i]) : (s[i] = t[i]);
		if (
			(arguments.length > 2 &&
				(s.children = arguments.length > 3 ? rt.call(arguments, 2) : r),
			typeof e == "function" && e.defaultProps != null)
		)
			for (i in e.defaultProps) s[i] === void 0 && (s[i] = e.defaultProps[i]);
		return Co(e, s, n, o, null);
	}
	function Co(e, t, r, n, o) {
		var i = {
			type: e,
			props: t,
			key: r,
			ref: n,
			__k: null,
			__: null,
			__b: 0,
			__e: null,
			__c: null,
			constructor: void 0,
			__v: o ?? ++Hc,
			__i: -1,
			__u: 0,
		};
		return o == null && pe.vnode != null && pe.vnode(i), i;
	}
	function Tt(e) {
		return e.children;
	}
	function $o(e, t) {
		(this.props = e), (this.context = t);
	}
	function xn(e, t) {
		if (t == null) return e.__ ? xn(e.__, e.__i + 1) : null;
		for (var r; t < e.__k.length; t++)
			if ((r = e.__k[t]) != null && r.__e != null) return r.__e;
		return typeof e.type == "function" ? xn(e) : null;
	}
	function Yc(e) {
		var t, r;
		if ((e = e.__) != null && e.__c != null) {
			for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++)
				if ((r = e.__k[t]) != null && r.__e != null) {
					e.__e = e.__c.base = r.__e;
					break;
				}
			return Yc(e);
		}
	}
	function Oa(e) {
		((!e.__d && (e.__d = !0) && Or.push(e) && !Vi.__r++) ||
			Zc != pe.debounceRendering) &&
			((Zc = pe.debounceRendering) || qc)(Vi);
	}
	function Vi() {
		for (var e, t, r, n, o, i, s, a = 1; Or.length; )
			Or.length > a && Or.sort(Wc),
				(e = Or.shift()),
				(a = Or.length),
				e.__d &&
					((r = void 0),
					(n = void 0),
					(o = (n = (t = e).__v).__e),
					(i = []),
					(s = []),
					t.__P &&
						(((r = zt({}, n)).__v = n.__v + 1),
						pe.vnode && pe.vnode(r),
						Ma(
							t.__P,
							r,
							n,
							t.__n,
							t.__P.namespaceURI,
							32 & n.__u ? [o] : null,
							i,
							o ?? xn(n),
							!!(32 & n.__u),
							s,
						),
						(r.__v = n.__v),
						(r.__.__k[r.__i] = r),
						rd(i, r, s),
						(n.__e = n.__ = null),
						r.__e != o && Yc(r)));
		Vi.__r = 0;
	}
	function Xc(e, t, r, n, o, i, s, a, l, u, d) {
		var c,
			f,
			p,
			h,
			m,
			g,
			y,
			b = (n && n.__k) || Gc,
			w = t.length;
		for (l = Kw(r, t, b, l, w), c = 0; c < w; c++)
			(p = r.__k[c]) != null &&
				((f = p.__i == -1 ? xo : b[p.__i] || xo),
				(p.__i = c),
				(g = Ma(e, p, f, o, i, s, a, l, u, d)),
				(h = p.__e),
				p.ref &&
					f.ref != p.ref &&
					(f.ref && Na(f.ref, null, p), d.push(p.ref, p.__c || h, p)),
				m == null && h != null && (m = h),
				(y = !!(4 & p.__u)) || f.__k === p.__k
					? (l = Qc(p, l, e, y))
					: typeof p.type == "function" && g !== void 0
						? (l = g)
						: h && (l = h.nextSibling),
				(p.__u &= -7));
		return (r.__e = m), l;
	}
	function Kw(e, t, r, n, o) {
		var i,
			s,
			a,
			l,
			u,
			d = r.length,
			c = d,
			f = 0;
		for (e.__k = new Array(o), i = 0; i < o; i++)
			(s = t[i]) != null && typeof s != "boolean" && typeof s != "function"
				? (typeof s == "string" ||
					typeof s == "number" ||
					typeof s == "bigint" ||
					s.constructor == String
						? (s = e.__k[i] = Co(null, s, null, null, null))
						: Hi(s)
							? (s = e.__k[i] = Co(Tt, { children: s }, null, null, null))
							: s.constructor === void 0 && s.__b > 0
								? (s = e.__k[i] =
										Co(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v))
								: (e.__k[i] = s),
					(l = i + f),
					(s.__ = e),
					(s.__b = e.__b + 1),
					(a = null),
					(u = s.__i = Jw(s, r, l, c)) != -1 &&
						(c--, (a = r[u]) && (a.__u |= 2)),
					a == null || a.__v == null
						? (u == -1 && (o > d ? f-- : o < d && f++),
							typeof s.type != "function" && (s.__u |= 4))
						: u != l &&
							(u == l - 1
								? f--
								: u == l + 1
									? f++
									: (u > l ? f-- : f++, (s.__u |= 4))))
				: (e.__k[i] = null);
		if (c)
			for (i = 0; i < d; i++)
				(a = r[i]) != null &&
					(2 & a.__u) == 0 &&
					(a.__e == n && (n = xn(a)), od(a, a));
		return n;
	}
	function Qc(e, t, r, n) {
		var o, i;
		if (typeof e.type == "function") {
			for (o = e.__k, i = 0; o && i < o.length; i++)
				o[i] && ((o[i].__ = e), (t = Qc(o[i], t, r, n)));
			return t;
		}
		e.__e != t &&
			(n &&
				(t && e.type && !t.parentNode && (t = xn(e)),
				r.insertBefore(e.__e, t || null)),
			(t = e.__e));
		do t = t && t.nextSibling;
		while (t != null && t.nodeType == 8);
		return t;
	}
	function Jw(e, t, r, n) {
		var o,
			i,
			s,
			a = e.key,
			l = e.type,
			u = t[r],
			d = u != null && (2 & u.__u) == 0;
		if ((u === null && a == null) || (d && a == u.key && l == u.type)) return r;
		if (n > (d ? 1 : 0)) {
			for (o = r - 1, i = r + 1; o >= 0 || i < t.length; )
				if (
					(u = t[(s = o >= 0 ? o-- : i++)]) != null &&
					(2 & u.__u) == 0 &&
					a == u.key &&
					l == u.type
				)
					return s;
		}
		return -1;
	}
	function ed(e, t, r) {
		t[0] == "-"
			? e.setProperty(t, r ?? "")
			: (e[t] =
					r == null ? "" : typeof r != "number" || Ww.test(t) ? r : r + "px");
	}
	function Zi(e, t, r, n, o) {
		var i, s;
		e: if (t == "style")
			if (typeof r == "string") e.style.cssText = r;
			else {
				if ((typeof n == "string" && (e.style.cssText = n = ""), n))
					for (t in n) (r && t in r) || ed(e.style, t, "");
				if (r) for (t in r) (n && r[t] == n[t]) || ed(e.style, t, r[t]);
			}
		else if (t[0] == "o" && t[1] == "n")
			(i = t != (t = t.replace(Kc, "$1"))),
				(s = t.toLowerCase()),
				(t =
					s in e || t == "onFocusOut" || t == "onFocusIn"
						? s.slice(2)
						: t.slice(2)),
				e.l || (e.l = {}),
				(e.l[t + i] = r),
				r
					? n
						? (r.u = n.u)
						: ((r.u = Ea), e.addEventListener(t, i ? Pa : Aa, i))
					: e.removeEventListener(t, i ? Pa : Aa, i);
		else {
			if (o == "http://www.w3.org/2000/svg")
				t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
			else if (
				t != "width" &&
				t != "height" &&
				t != "href" &&
				t != "list" &&
				t != "form" &&
				t != "tabIndex" &&
				t != "download" &&
				t != "rowSpan" &&
				t != "colSpan" &&
				t != "role" &&
				t != "popover" &&
				t in e
			)
				try {
					e[t] = r ?? "";
					break e;
				} catch {}
			typeof r == "function" ||
				(r == null || (r === !1 && t[4] != "-")
					? e.removeAttribute(t)
					: e.setAttribute(t, t == "popover" && r == 1 ? "" : r));
		}
	}
	function td(e) {
		return function (t) {
			if (this.l) {
				var r = this.l[t.type + e];
				if (t.t == null) t.t = Ea++;
				else if (t.t < r.u) return;
				return r(pe.event ? pe.event(t) : t);
			}
		};
	}
	function Ma(e, t, r, n, o, i, s, a, l, u) {
		var d,
			c,
			f,
			p,
			h,
			m,
			g,
			y,
			b,
			w,
			k,
			x,
			L,
			A,
			N,
			C,
			$,
			S = t.type;
		if (t.constructor !== void 0) return null;
		128 & r.__u && ((l = !!(32 & r.__u)), (i = [(a = t.__e = r.__e)])),
			(d = pe.__b) && d(t);
		e: if (typeof S == "function")
			try {
				if (
					((y = t.props),
					(b = "prototype" in S && S.prototype.render),
					(w = (d = S.contextType) && n[d.__c]),
					(k = d ? (w ? w.props.value : d.__) : n),
					r.__c
						? (g = (c = t.__c = r.__c).__ = c.__E)
						: (b
								? (t.__c = c = new S(y, k))
								: ((t.__c = c = new $o(y, k)),
									(c.constructor = S),
									(c.render = Yw)),
							w && w.sub(c),
							c.state || (c.state = {}),
							(c.__n = n),
							(f = c.__d = !0),
							(c.__h = []),
							(c._sb = [])),
					b && c.__s == null && (c.__s = c.state),
					b &&
						S.getDerivedStateFromProps != null &&
						(c.__s == c.state && (c.__s = zt({}, c.__s)),
						zt(c.__s, S.getDerivedStateFromProps(y, c.__s))),
					(p = c.props),
					(h = c.state),
					(c.__v = t),
					f)
				)
					b &&
						S.getDerivedStateFromProps == null &&
						c.componentWillMount != null &&
						c.componentWillMount(),
						b && c.componentDidMount != null && c.__h.push(c.componentDidMount);
				else {
					if (
						(b &&
							S.getDerivedStateFromProps == null &&
							y !== p &&
							c.componentWillReceiveProps != null &&
							c.componentWillReceiveProps(y, k),
						t.__v == r.__v ||
							(!c.__e &&
								c.shouldComponentUpdate != null &&
								c.shouldComponentUpdate(y, c.__s, k) === !1))
					) {
						for (
							t.__v != r.__v &&
								((c.props = y), (c.state = c.__s), (c.__d = !1)),
								t.__e = r.__e,
								t.__k = r.__k,
								t.__k.some(function (z) {
									z && (z.__ = t);
								}),
								x = 0;
							x < c._sb.length;
							x++
						)
							c.__h.push(c._sb[x]);
						(c._sb = []), c.__h.length && s.push(c);
						break e;
					}
					c.componentWillUpdate != null && c.componentWillUpdate(y, c.__s, k),
						b &&
							c.componentDidUpdate != null &&
							c.__h.push(function () {
								c.componentDidUpdate(p, h, m);
							});
				}
				if (
					((c.context = k),
					(c.props = y),
					(c.__P = e),
					(c.__e = !1),
					(L = pe.__r),
					(A = 0),
					b)
				) {
					for (
						c.state = c.__s,
							c.__d = !1,
							L && L(t),
							d = c.render(c.props, c.state, c.context),
							N = 0;
						N < c._sb.length;
						N++
					)
						c.__h.push(c._sb[N]);
					c._sb = [];
				} else
					do
						(c.__d = !1),
							L && L(t),
							(d = c.render(c.props, c.state, c.context)),
							(c.state = c.__s);
					while (c.__d && ++A < 25);
				(c.state = c.__s),
					c.getChildContext != null && (n = zt(zt({}, n), c.getChildContext())),
					b &&
						!f &&
						c.getSnapshotBeforeUpdate != null &&
						(m = c.getSnapshotBeforeUpdate(p, h)),
					(C = d),
					d != null &&
						d.type === Tt &&
						d.key == null &&
						(C = nd(d.props.children)),
					(a = Xc(e, Hi(C) ? C : [C], t, r, n, o, i, s, a, l, u)),
					(c.base = t.__e),
					(t.__u &= -161),
					c.__h.length && s.push(c),
					g && (c.__E = c.__ = null);
			} catch (z) {
				if (((t.__v = null), l || i != null))
					if (z.then) {
						for (
							t.__u |= l ? 160 : 128;
							a && a.nodeType == 8 && a.nextSibling;
						)
							a = a.nextSibling;
						(i[i.indexOf(a)] = null), (t.__e = a);
					} else {
						for ($ = i.length; $--; ) Ra(i[$]);
						La(t);
					}
				else (t.__e = r.__e), (t.__k = r.__k), z.then || La(t);
				pe.__e(z, t, r);
			}
		else
			i == null && t.__v == r.__v
				? ((t.__k = r.__k), (t.__e = r.__e))
				: (a = t.__e = Gw(r.__e, t, r, n, o, i, s, l, u));
		return (d = pe.diffed) && d(t), 128 & t.__u ? void 0 : a;
	}
	function La(e) {
		e && e.__c && (e.__c.__e = !0), e && e.__k && e.__k.forEach(La);
	}
	function rd(e, t, r) {
		for (var n = 0; n < r.length; n++) Na(r[n], r[++n], r[++n]);
		pe.__c && pe.__c(t, e),
			e.some(function (o) {
				try {
					(e = o.__h),
						(o.__h = []),
						e.some(function (i) {
							i.call(o);
						});
				} catch (i) {
					pe.__e(i, o.__v);
				}
			});
	}
	function nd(e) {
		return typeof e != "object" || e == null || (e.__b && e.__b > 0)
			? e
			: Hi(e)
				? e.map(nd)
				: zt({}, e);
	}
	function Gw(e, t, r, n, o, i, s, a, l) {
		var u,
			d,
			c,
			f,
			p,
			h,
			m,
			g = r.props || xo,
			y = t.props,
			b = t.type;
		if (
			(b == "svg"
				? (o = "http://www.w3.org/2000/svg")
				: b == "math"
					? (o = "http://www.w3.org/1998/Math/MathML")
					: o || (o = "http://www.w3.org/1999/xhtml"),
			i != null)
		) {
			for (u = 0; u < i.length; u++)
				if (
					(p = i[u]) &&
					"setAttribute" in p == !!b &&
					(b ? p.localName == b : p.nodeType == 3)
				) {
					(e = p), (i[u] = null);
					break;
				}
		}
		if (e == null) {
			if (b == null) return document.createTextNode(y);
			(e = document.createElementNS(o, b, y.is && y)),
				a && (pe.__m && pe.__m(t, i), (a = !1)),
				(i = null);
		}
		if (b == null) g === y || (a && e.data == y) || (e.data = y);
		else {
			if (((i = i && rt.call(e.childNodes)), !a && i != null))
				for (g = {}, u = 0; u < e.attributes.length; u++)
					g[(p = e.attributes[u]).name] = p.value;
			for (u in g)
				if (((p = g[u]), u != "children")) {
					if (u == "dangerouslySetInnerHTML") c = p;
					else if (!(u in y)) {
						if (
							(u == "value" && "defaultValue" in y) ||
							(u == "checked" && "defaultChecked" in y)
						)
							continue;
						Zi(e, u, null, p, o);
					}
				}
			for (u in y)
				(p = y[u]),
					u == "children"
						? (f = p)
						: u == "dangerouslySetInnerHTML"
							? (d = p)
							: u == "value"
								? (h = p)
								: u == "checked"
									? (m = p)
									: (a && typeof p != "function") ||
										g[u] === p ||
										Zi(e, u, p, g[u], o);
			if (d)
				a ||
					(c && (d.__html == c.__html || d.__html == e.innerHTML)) ||
					(e.innerHTML = d.__html),
					(t.__k = []);
			else if (
				(c && (e.innerHTML = ""),
				Xc(
					t.type == "template" ? e.content : e,
					Hi(f) ? f : [f],
					t,
					r,
					n,
					b == "foreignObject" ? "http://www.w3.org/1999/xhtml" : o,
					i,
					s,
					i ? i[0] : r.__k && xn(r, 0),
					a,
					l,
				),
				i != null)
			)
				for (u = i.length; u--; ) Ra(i[u]);
			a ||
				((u = "value"),
				b == "progress" && h == null
					? e.removeAttribute("value")
					: h != null &&
						(h !== e[u] ||
							(b == "progress" && !h) ||
							(b == "option" && h != g[u])) &&
						Zi(e, u, h, g[u], o),
				(u = "checked"),
				m != null && m != e[u] && Zi(e, u, m, g[u], o));
		}
		return e;
	}
	function Na(e, t, r) {
		try {
			if (typeof e == "function") {
				var n = typeof e.__u == "function";
				n && e.__u(), (n && t == null) || (e.__u = e(t));
			} else e.current = t;
		} catch (o) {
			pe.__e(o, r);
		}
	}
	function od(e, t, r) {
		var n, o;
		if (
			(pe.unmount && pe.unmount(e),
			(n = e.ref) && ((n.current && n.current != e.__e) || Na(n, null, t)),
			(n = e.__c) != null)
		) {
			if (n.componentWillUnmount)
				try {
					n.componentWillUnmount();
				} catch (i) {
					pe.__e(i, t);
				}
			n.base = n.__P = null;
		}
		if ((n = e.__k))
			for (o = 0; o < n.length; o++)
				n[o] && od(n[o], t, r || typeof e.type != "function");
		r || Ra(e.__e), (e.__c = e.__ = e.__e = void 0);
	}
	function Yw(e, t, r) {
		return this.constructor(e, r);
	}
	function Cn(e, t, r) {
		var n, o, i, s;
		t == document && (t = document.documentElement),
			pe.__ && pe.__(e, t),
			(o = (n = typeof r == "function") ? null : (r && r.__k) || t.__k),
			(i = []),
			(s = []),
			Ma(
				t,
				(e = ((!n && r) || t).__k = Mr(Tt, null, [e])),
				o || xo,
				xo,
				t.namespaceURI,
				!n && r ? [r] : o ? null : t.firstChild ? rt.call(t.childNodes) : null,
				i,
				!n && r ? r : o ? o.__e : t.firstChild,
				n,
				s,
			),
			rd(i, e, s);
	}
	function id(e, t) {
		Cn(e, t, id);
	}
	function sd(e, t, r) {
		var n,
			o,
			i,
			s,
			a = zt({}, e.props);
		for (i in (e.type && e.type.defaultProps && (s = e.type.defaultProps), t))
			i == "key"
				? (n = t[i])
				: i == "ref"
					? (o = t[i])
					: (a[i] = t[i] === void 0 && s != null ? s[i] : t[i]);
		return (
			arguments.length > 2 &&
				(a.children = arguments.length > 3 ? rt.call(arguments, 2) : r),
			Co(e.type, a, n || e.key, o || e.ref, null)
		);
	}
	function Xw(e) {
		function t(r) {
			var n, o;
			return (
				this.getChildContext ||
					((n = new Set()),
					((o = {})[t.__c] = this),
					(this.getChildContext = function () {
						return o;
					}),
					(this.componentWillUnmount = function () {
						n = null;
					}),
					(this.shouldComponentUpdate = function (i) {
						this.props.value != i.value &&
							n.forEach(function (s) {
								(s.__e = !0), Oa(s);
							});
					}),
					(this.sub = function (i) {
						n.add(i);
						var s = i.componentWillUnmount;
						i.componentWillUnmount = function () {
							n && n.delete(i), s && s.call(i);
						};
					})),
				r.children
			);
		}
		return (
			(t.__c = "__cC" + Jc++),
			(t.__ = e),
			(t.Provider =
				t.__l =
				(t.Consumer = function (r, n) {
					return r.children(n);
				}).contextType =
					t),
			t
		);
	}
	(rt = Gc.slice),
		(pe = {
			__e: function (e, t, r, n) {
				for (var o, i, s; (t = t.__); )
					if ((o = t.__c) && !o.__)
						try {
							if (
								((i = o.constructor) &&
									i.getDerivedStateFromError != null &&
									(o.setState(i.getDerivedStateFromError(e)), (s = o.__d)),
								o.componentDidCatch != null &&
									(o.componentDidCatch(e, n || {}), (s = o.__d)),
								s)
							)
								return (o.__E = o);
						} catch (a) {
							e = a;
						}
				throw e;
			},
		}),
		(Hc = 0),
		(Vc = function (e) {
			return e != null && e.constructor === void 0;
		}),
		($o.prototype.setState = function (e, t) {
			var r;
			(r =
				this.__s != null && this.__s != this.state
					? this.__s
					: (this.__s = zt({}, this.state))),
				typeof e == "function" && (e = e(zt({}, r), this.props)),
				e && zt(r, e),
				e != null && this.__v && (t && this._sb.push(t), Oa(this));
		}),
		($o.prototype.forceUpdate = function (e) {
			this.__v && ((this.__e = !0), e && this.__h.push(e), Oa(this));
		}),
		($o.prototype.render = Tt),
		(Or = []),
		(qc =
			typeof Promise == "function"
				? Promise.prototype.then.bind(Promise.resolve())
				: setTimeout),
		(Wc = function (e, t) {
			return e.__v.__b - t.__v.__b;
		}),
		(Vi.__r = 0),
		(Kc = /(PointerCapture)$|Capture$/i),
		(Ea = 0),
		(Aa = td(!1)),
		(Pa = td(!0)),
		(Jc = 0);
	var Lr,
		xe,
		Da,
		ad,
		Io = 0,
		ld = [],
		Ae = pe,
		ud = Ae.__b,
		cd = Ae.__r,
		dd = Ae.diffed,
		pd = Ae.__c,
		fd = Ae.unmount,
		hd = Ae.__;
	function zo(e, t) {
		Ae.__h && Ae.__h(xe, e, Io || t), (Io = 0);
		var r = xe.__H || (xe.__H = { __: [], __h: [] });
		return e >= r.__.length && r.__.push({}), r.__[e];
	}
	function De(e) {
		return (Io = 1), md(vd, e);
	}
	function md(e, t, r) {
		var n = zo(Lr++, 2);
		if (
			((n.t = e),
			!n.__c &&
				((n.__ = [
					vd(void 0, t),
					function (a) {
						var l = n.__N ? n.__N[0] : n.__[0],
							u = n.t(l, a);
						l !== u && ((n.__N = [u, n.__[1]]), n.__c.setState({}));
					},
				]),
				(n.__c = xe),
				!xe.__f))
		) {
			var o = function (a, l, u) {
				if (!n.__c.__H) return !0;
				var d = n.__c.__H.__.filter(function (f) {
					return !!f.__c;
				});
				if (
					d.every(function (f) {
						return !f.__N;
					})
				)
					return !i || i.call(this, a, l, u);
				var c = n.__c.props !== a;
				return (
					d.forEach(function (f) {
						if (f.__N) {
							var p = f.__[0];
							(f.__ = f.__N), (f.__N = void 0), p !== f.__[0] && (c = !0);
						}
					}),
					(i && i.call(this, a, l, u)) || c
				);
			};
			xe.__f = !0;
			var i = xe.shouldComponentUpdate,
				s = xe.componentWillUpdate;
			(xe.componentWillUpdate = function (a, l, u) {
				if (this.__e) {
					var d = i;
					(i = void 0), o(a, l, u), (i = d);
				}
				s && s.call(this, a, l, u);
			}),
				(xe.shouldComponentUpdate = o);
		}
		return n.__N || n.__;
	}
	function Te(e, t) {
		var r = zo(Lr++, 3);
		!Ae.__s && Ba(r.__H, t) && ((r.__ = e), (r.u = t), xe.__H.__h.push(r));
	}
	function Qw(e, t) {
		var r = zo(Lr++, 4);
		!Ae.__s && Ba(r.__H, t) && ((r.__ = e), (r.u = t), xe.__h.push(r));
	}
	function ke(e) {
		return (
			(Io = 5),
			Nr(function () {
				return { current: e };
			}, [])
		);
	}
	function Nr(e, t) {
		var r = zo(Lr++, 7);
		return Ba(r.__H, t) && ((r.__ = e()), (r.__H = t), (r.__h = e)), r.__;
	}
	function gd(e, t) {
		return (
			(Io = 8),
			Nr(function () {
				return e;
			}, t)
		);
	}
	function qi(e) {
		var t = xe.context[e.__c],
			r = zo(Lr++, 9);
		return (
			(r.c = e),
			t ? (r.__ == null && ((r.__ = !0), t.sub(xe)), t.props.value) : e.__
		);
	}
	function ek() {
		for (var e; (e = ld.shift()); )
			if (e.__P && e.__H)
				try {
					e.__H.__h.forEach(Wi), e.__H.__h.forEach(ja), (e.__H.__h = []);
				} catch (t) {
					(e.__H.__h = []), Ae.__e(t, e.__v);
				}
	}
	(Ae.__b = function (e) {
		(xe = null), ud && ud(e);
	}),
		(Ae.__ = function (e, t) {
			e && t.__k && t.__k.__m && (e.__m = t.__k.__m), hd && hd(e, t);
		}),
		(Ae.__r = function (e) {
			cd && cd(e), (Lr = 0);
			var t = (xe = e.__c).__H;
			t &&
				(Da === xe
					? ((t.__h = []),
						(xe.__h = []),
						t.__.forEach(function (r) {
							r.__N && (r.__ = r.__N), (r.u = r.__N = void 0);
						}))
					: (t.__h.forEach(Wi), t.__h.forEach(ja), (t.__h = []), (Lr = 0))),
				(Da = xe);
		}),
		(Ae.diffed = function (e) {
			dd && dd(e);
			var t = e.__c;
			t &&
				t.__H &&
				(t.__H.__h.length &&
					((ld.push(t) !== 1 && ad === Ae.requestAnimationFrame) ||
						((ad = Ae.requestAnimationFrame) || tk)(ek)),
				t.__H.__.forEach(function (r) {
					r.u && (r.__H = r.u), (r.u = void 0);
				})),
				(Da = xe = null);
		}),
		(Ae.__c = function (e, t) {
			t.some(function (r) {
				try {
					r.__h.forEach(Wi),
						(r.__h = r.__h.filter(function (n) {
							return !n.__ || ja(n);
						}));
				} catch (n) {
					t.some(function (o) {
						o.__h && (o.__h = []);
					}),
						(t = []),
						Ae.__e(n, r.__v);
				}
			}),
				pd && pd(e, t);
		}),
		(Ae.unmount = function (e) {
			fd && fd(e);
			var t,
				r = e.__c;
			r &&
				r.__H &&
				(r.__H.__.forEach(function (n) {
					try {
						Wi(n);
					} catch (o) {
						t = o;
					}
				}),
				(r.__H = void 0),
				t && Ae.__e(t, r.__v));
		});
	var yd = typeof requestAnimationFrame == "function";
	function tk(e) {
		var t,
			r = function () {
				clearTimeout(n), yd && cancelAnimationFrame(t), setTimeout(e);
			},
			n = setTimeout(r, 35);
		yd && (t = requestAnimationFrame(r));
	}
	function Wi(e) {
		var t = xe,
			r = e.__c;
		typeof r == "function" && ((e.__c = void 0), r()), (xe = t);
	}
	function ja(e) {
		var t = xe;
		(e.__c = e.__()), (xe = t);
	}
	function Ba(e, t) {
		return (
			!e ||
			e.length !== t.length ||
			t.some(function (r, n) {
				return r !== e[n];
			})
		);
	}
	function vd(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Ki() {
		return (
			(Ki = Object.assign
				? Object.assign.bind()
				: function (e) {
						for (var t = 1; t < arguments.length; t++) {
							var r = arguments[t];
							for (var n in r)
								Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
						}
						return e;
					}),
			Ki.apply(this, arguments)
		);
	}
	function bd(e, t) {
		if (e == null) return {};
		var r,
			n,
			o = {},
			i = Object.keys(e);
		for (n = 0; n < i.length; n++) t.indexOf((r = i[n])) >= 0 || (o[r] = e[r]);
		return o;
	}
	var rk = ["context", "children"],
		nk = ["useFragment"];
	function wd(e, t, r, n) {
		function o() {
			var i,
				s = Reflect.construct(HTMLElement, [], o);
			return (
				(s._vdomComponent = e),
				n && n.shadow
					? ((s._root = s.attachShadow({
							mode: n.mode || "open",
							serializable: (i = n.serializable) != null && i,
						})),
						n.adoptedStyleSheets &&
							(s._root.adoptedStyleSheets = n.adoptedStyleSheets))
					: (s._root = s),
				s
			);
		}
		return (
			((o.prototype = Object.create(HTMLElement.prototype)).constructor = o),
			(o.prototype.connectedCallback = function () {
				ik.call(this, n);
			}),
			(o.prototype.attributeChangedCallback = sk),
			(o.prototype.disconnectedCallback = ak),
			(r = r || e.observedAttributes || Object.keys(e.propTypes || {})),
			(o.observedAttributes = r),
			e.formAssociated && (o.formAssociated = !0),
			r.forEach(function (i) {
				Object.defineProperty(o.prototype, i, {
					get: function () {
						return this._vdom ? this._vdom.props[i] : this._props[i];
					},
					set: function (s) {
						this._vdom
							? this.attributeChangedCallback(i, null, s)
							: (this._props || (this._props = {}), (this._props[i] = s));
						var a = typeof s;
						(s != null &&
							a !== "string" &&
							a !== "boolean" &&
							a !== "number") ||
							this.setAttribute(i, s);
					},
				});
			}),
			customElements.define(t || e.tagName || e.displayName || e.name, o),
			o
		);
	}
	function ok(e) {
		this.getChildContext = function () {
			return e.context;
		};
		var t = e.children,
			r = bd(e, rk);
		return sd(t, r);
	}
	function ik(e) {
		var t = new CustomEvent("_preact", {
			detail: {},
			bubbles: !0,
			cancelable: !0,
		});
		this.dispatchEvent(t),
			(this._vdom = Mr(
				ok,
				Ki({}, this._props, { context: t.detail.context }),
				Sd(this, this._vdomComponent, e),
			)),
			(this.hasAttribute("hydrate") ? id : Cn)(this._vdom, this._root);
	}
	function kd(e) {
		return e.replace(/-(\w)/g, function (t, r) {
			return r ? r.toUpperCase() : "";
		});
	}
	function sk(e, t, r) {
		if (this._vdom) {
			var n = {};
			(n[e] = r = r ?? void 0),
				(n[kd(e)] = r),
				(this._vdom = sd(this._vdom, n)),
				Cn(this._vdom, this._root);
		}
	}
	function ak() {
		Cn((this._vdom = null), this._root);
	}
	function _d(e, t) {
		var r = this,
			n = e.useFragment,
			o = bd(e, nk);
		return Mr(
			n ? Tt : "slot",
			Ki({}, o, {
				ref: function (i) {
					i
						? ((r.ref = i),
							r._listener ||
								((r._listener = function (s) {
									s.stopPropagation(), (s.detail.context = t);
								}),
								i.addEventListener("_preact", r._listener)))
						: r.ref.removeEventListener("_preact", r._listener);
				},
			}),
		);
	}
	function Sd(e, t, r) {
		if (e.nodeType === 3) return e.data;
		if (e.nodeType !== 1) return null;
		var n = [],
			o = {},
			i = 0,
			s = e.attributes,
			a = e.childNodes;
		for (i = s.length; i--; )
			s[i].name !== "slot" &&
				((o[s[i].name] = s[i].value), (o[kd(s[i].name)] = s[i].value));
		for (i = a.length; i--; ) {
			var l = Sd(a[i], null, r),
				u = a[i].slot;
			u ? (o[u] = Mr(_d, { name: u }, l)) : (n[i] = l);
		}
		var d = !(!r || !r.shadow),
			c = t ? Mr(_d, { useFragment: !d }, n) : n;
		return (
			!d && t && (e.innerHTML = ""), Mr(t || e.nodeName.toLowerCase(), o, c)
		);
	}
	function lk(e) {
		return {
			all: (e = e || new Map()),
			on: function (t, r) {
				var n = e.get(t);
				n ? n.push(r) : e.set(t, [r]);
			},
			off: function (t, r) {
				var n = e.get(t);
				n && (r ? n.splice(n.indexOf(r) >>> 0, 1) : e.set(t, []));
			},
			emit: function (t, r) {
				var n = e.get(t);
				n &&
					n.slice().map(function (o) {
						o(r);
					}),
					(n = e.get("*")) &&
						n.slice().map(function (o) {
							o(t, r);
						});
			},
		};
	}
	function uk() {
		if (typeof globalThis < "u") return globalThis;
		if (typeof self < "u") return self;
		if (typeof window < "u") return window;
		if (typeof global < "u") return global;
	}
	function ck() {
		const e = uk();
		if (e.__xstate__) return e.__xstate__;
	}
	const dk = (e) => {
		if (typeof window > "u") return;
		const t = ck();
		t && t.register(e);
	};
	class xd {
		constructor(t) {
			(this._process = t),
				(this._active = !1),
				(this._current = null),
				(this._last = null);
		}
		start() {
			(this._active = !0), this.flush();
		}
		clear() {
			this._current &&
				((this._current.next = null), (this._last = this._current));
		}
		enqueue(t) {
			const r = { value: t, next: null };
			if (this._current) {
				(this._last.next = r), (this._last = r);
				return;
			}
			(this._current = r), (this._last = r), this._active && this.flush();
		}
		flush() {
			for (; this._current; ) {
				const t = this._current;
				this._process(t.value), (this._current = t.next);
			}
			this._last = null;
		}
	}
	const Cd = ".",
		pk = "",
		$d = "",
		fk = "#",
		hk = "*",
		Id = "xstate.init",
		mk = "xstate.error",
		Dr = "xstate.stop";
	function gk(e, t) {
		return { type: `xstate.after.${e}.${t}` };
	}
	function Ua(e, t) {
		return { type: `xstate.done.state.${e}`, output: t };
	}
	function yk(e, t) {
		return { type: `xstate.done.actor.${e}`, output: t, actorId: e };
	}
	function zd(e, t) {
		return { type: `xstate.error.actor.${e}`, error: t, actorId: e };
	}
	function Fa(e) {
		return { type: Id, input: e };
	}
	function Et(e) {
		setTimeout(() => {
			throw e;
		});
	}
	const vk =
		(typeof Symbol == "function" && Symbol.observable) || "@@observable";
	function Ha(e, t) {
		const r = Td(e),
			n = Td(t);
		return typeof n == "string"
			? typeof r == "string"
				? n === r
				: !1
			: typeof r == "string"
				? r in n
				: Object.keys(r).every((o) => (o in n ? Ha(r[o], n[o]) : !1));
	}
	function Va(e) {
		if (Rd(e)) return e;
		const t = [];
		let r = "";
		for (let n = 0; n < e.length; n++) {
			switch (e.charCodeAt(n)) {
				case 92:
					(r += e[n + 1]), n++;
					continue;
				case 46:
					t.push(r), (r = "");
					continue;
			}
			r += e[n];
		}
		return t.push(r), t;
	}
	function Td(e) {
		if (Qd(e)) return e.value;
		if (typeof e != "string") return e;
		const t = Va(e);
		return Ed(t);
	}
	function Ed(e) {
		if (e.length === 1) return e[0];
		const t = {};
		let r = t;
		for (let n = 0; n < e.length - 1; n++)
			if (n === e.length - 2) r[e[n]] = e[n + 1];
			else {
				const o = r;
				(r = {}), (o[e[n]] = r);
			}
		return t;
	}
	function Ad(e, t) {
		const r = {},
			n = Object.keys(e);
		for (let o = 0; o < n.length; o++) {
			const i = n[o];
			r[i] = t(e[i], i, e, o);
		}
		return r;
	}
	function Pd(e) {
		return Rd(e) ? e : [e];
	}
	function Ut(e) {
		return e === void 0 ? [] : Pd(e);
	}
	function Za(e, t, r, n) {
		return typeof e == "function" ? e({ context: t, event: r, self: n }) : e;
	}
	function Rd(e) {
		return Array.isArray(e);
	}
	function bk(e) {
		return e.type.startsWith("xstate.error.actor");
	}
	function $n(e) {
		return Pd(e).map((t) =>
			typeof t > "u" || typeof t == "string" ? { target: t } : t,
		);
	}
	function Od(e) {
		if (!(e === void 0 || e === pk)) return Ut(e);
	}
	function To(e, t, r) {
		var i, s, a;
		const n = typeof e == "object",
			o = n ? e : void 0;
		return {
			next: (i = n ? e.next : e) == null ? void 0 : i.bind(o),
			error: (s = n ? e.error : t) == null ? void 0 : s.bind(o),
			complete: (a = n ? e.complete : r) == null ? void 0 : a.bind(o),
		};
	}
	function Md(e, t) {
		return `${t}.${e}`;
	}
	function qa(e, t) {
		const r = t.match(/^xstate\.invoke\.(\d+)\.(.*)/);
		if (!r) return e.implementations.actors[t];
		const [, n, o] = r,
			s = e.getStateNodeById(o).config.invoke;
		return (Array.isArray(s) ? s[n] : s).src;
	}
	function wk(e) {
		return [...new Set([...e._nodes.flatMap((t) => t.ownEvents)])];
	}
	function Ld(e, t) {
		if (t === e || t === hk) return !0;
		if (!t.endsWith(".*")) return !1;
		const r = t.split("."),
			n = e.split(".");
		for (let o = 0; o < r.length; o++) {
			const i = r[o],
				s = n[o];
			if (i === "*") return o === r.length - 1;
			if (i !== s) return !1;
		}
		return !0;
	}
	function Nd(e, t) {
		return `${e.sessionId}.${t}`;
	}
	let kk = 0;
	function Dd(e, t) {
		const r = new Map(),
			n = new Map(),
			o = new WeakMap(),
			i = new Set(),
			s = {},
			{ clock: a, logger: l } = t,
			u = {
				schedule: (f, p, h, m, g = Math.random().toString(36).slice(2)) => {
					const y = {
							source: f,
							target: p,
							event: h,
							delay: m,
							id: g,
							startedAt: Date.now(),
						},
						b = Nd(f, g);
					c._snapshot._scheduledEvents[b] = y;
					const w = a.setTimeout(() => {
						delete s[b],
							delete c._snapshot._scheduledEvents[b],
							c._relay(f, p, h);
					}, m);
					s[b] = w;
				},
				cancel: (f, p) => {
					const h = Nd(f, p),
						m = s[h];
					delete s[h],
						delete c._snapshot._scheduledEvents[h],
						m !== void 0 && a.clearTimeout(m);
				},
				cancelAll: (f) => {
					for (const p in c._snapshot._scheduledEvents) {
						const h = c._snapshot._scheduledEvents[p];
						h.source === f && u.cancel(f, h.id);
					}
				},
			},
			d = (f) => {
				if (!i.size) return;
				const p = { ...f, rootId: e.sessionId };
				i.forEach((h) => {
					var m;
					return (m = h.next) == null ? void 0 : m.call(h, p);
				});
			},
			c = {
				_snapshot: {
					_scheduledEvents:
						((t == null ? void 0 : t.snapshot) && t.snapshot.scheduler) ?? {},
				},
				_bookId: () => `x:${kk++}`,
				_register: (f, p) => (r.set(f, p), f),
				_unregister: (f) => {
					r.delete(f.sessionId);
					const p = o.get(f);
					p !== void 0 && (n.delete(p), o.delete(f));
				},
				get: (f) => n.get(f),
				getAll: () => Object.fromEntries(n.entries()),
				_set: (f, p) => {
					const h = n.get(f);
					if (h && h !== p)
						throw new Error(`Actor with system ID '${f}' already exists.`);
					n.set(f, p), o.set(p, f);
				},
				inspect: (f) => {
					const p = To(f);
					return (
						i.add(p),
						{
							unsubscribe() {
								i.delete(p);
							},
						}
					);
				},
				_sendInspectionEvent: d,
				_relay: (f, p, h) => {
					c._sendInspectionEvent({
						type: "@xstate.event",
						sourceRef: f,
						actorRef: p,
						event: h,
					}),
						p._send(h);
				},
				scheduler: u,
				getSnapshot: () => ({
					_scheduledEvents: { ...c._snapshot._scheduledEvents },
				}),
				start: () => {
					const f = c._snapshot._scheduledEvents;
					c._snapshot._scheduledEvents = {};
					for (const p in f) {
						const { source: h, target: m, event: g, delay: y, id: b } = f[p];
						u.schedule(h, m, g, y, b);
					}
				},
				_clock: a,
				_logger: l,
			};
		return c;
	}
	let Wa = !1;
	const Ka = 1;
	let Ge = (function (e) {
		return (
			(e[(e.NotStarted = 0)] = "NotStarted"),
			(e[(e.Running = 1)] = "Running"),
			(e[(e.Stopped = 2)] = "Stopped"),
			e
		);
	})({});
	const _k = {
		clock: {
			setTimeout: (e, t) => setTimeout(e, t),
			clearTimeout: (e) => clearTimeout(e),
		},
		logger: console.log.bind(console),
		devTools: !1,
	};
	class jd {
		constructor(t, r) {
			(this.logic = t),
				(this._snapshot = void 0),
				(this.clock = void 0),
				(this.options = void 0),
				(this.id = void 0),
				(this.mailbox = new xd(this._process.bind(this))),
				(this.observers = new Set()),
				(this.eventListeners = new Map()),
				(this.logger = void 0),
				(this._processingStatus = Ge.NotStarted),
				(this._parent = void 0),
				(this._syncSnapshot = void 0),
				(this.ref = void 0),
				(this._actorScope = void 0),
				(this.systemId = void 0),
				(this.sessionId = void 0),
				(this.system = void 0),
				(this._doneEvent = void 0),
				(this.src = void 0),
				(this._deferred = []);
			const n = { ..._k, ...r },
				{
					clock: o,
					logger: i,
					parent: s,
					syncSnapshot: a,
					id: l,
					systemId: u,
					inspect: d,
				} = n;
			(this.system = s ? s.system : Dd(this, { clock: o, logger: i })),
				d && !s && this.system.inspect(To(d)),
				(this.sessionId = this.system._bookId()),
				(this.id = l ?? this.sessionId),
				(this.logger = (r == null ? void 0 : r.logger) ?? this.system._logger),
				(this.clock = (r == null ? void 0 : r.clock) ?? this.system._clock),
				(this._parent = s),
				(this._syncSnapshot = a),
				(this.options = n),
				(this.src = n.src ?? t),
				(this.ref = this),
				(this._actorScope = {
					self: this,
					id: this.id,
					sessionId: this.sessionId,
					logger: this.logger,
					defer: (c) => {
						this._deferred.push(c);
					},
					system: this.system,
					stopChild: (c) => {
						if (c._parent !== this)
							throw new Error(
								`Cannot stop child actor ${c.id} of ${this.id} because it is not a child`,
							);
						c._stop();
					},
					emit: (c) => {
						const f = this.eventListeners.get(c.type),
							p = this.eventListeners.get("*");
						if (!f && !p) return;
						const h = [...(f ? f.values() : []), ...(p ? p.values() : [])];
						for (const m of h)
							try {
								m(c);
							} catch (g) {
								Et(g);
							}
					},
					actionExecutor: (c) => {
						const f = () => {
							if (
								(this._actorScope.system._sendInspectionEvent({
									type: "@xstate.action",
									actorRef: this,
									action: { type: c.type, params: c.params },
								}),
								!c.exec)
							)
								return;
							const p = Wa;
							try {
								(Wa = !0), c.exec(c.info, c.params);
							} finally {
								Wa = p;
							}
						};
						this._processingStatus === Ge.Running
							? f()
							: this._deferred.push(f);
					},
				}),
				(this.send = this.send.bind(this)),
				this.system._sendInspectionEvent({
					type: "@xstate.actor",
					actorRef: this,
				}),
				u && ((this.systemId = u), this.system._set(u, this)),
				this._initState(
					(r == null ? void 0 : r.snapshot) ?? (r == null ? void 0 : r.state),
				),
				u &&
					this._snapshot.status !== "active" &&
					this.system._unregister(this);
		}
		_initState(t) {
			var r;
			try {
				this._snapshot = t
					? this.logic.restoreSnapshot
						? this.logic.restoreSnapshot(t, this._actorScope)
						: t
					: this.logic.getInitialSnapshot(
							this._actorScope,
							(r = this.options) == null ? void 0 : r.input,
						);
			} catch (n) {
				this._snapshot = { status: "error", output: void 0, error: n };
			}
		}
		update(t, r) {
			var o, i;
			this._snapshot = t;
			let n;
			for (; (n = this._deferred.shift()); )
				try {
					n();
				} catch (s) {
					(this._deferred.length = 0),
						(this._snapshot = { ...t, status: "error", error: s });
				}
			switch (this._snapshot.status) {
				case "active":
					for (const s of this.observers)
						try {
							(o = s.next) == null || o.call(s, t);
						} catch (a) {
							Et(a);
						}
					break;
				case "done":
					for (const s of this.observers)
						try {
							(i = s.next) == null || i.call(s, t);
						} catch (a) {
							Et(a);
						}
					this._stopProcedure(),
						this._complete(),
						(this._doneEvent = yk(this.id, this._snapshot.output)),
						this._parent &&
							this.system._relay(this, this._parent, this._doneEvent);
					break;
				case "error":
					this._error(this._snapshot.error);
					break;
			}
			this.system._sendInspectionEvent({
				type: "@xstate.snapshot",
				actorRef: this,
				event: r,
				snapshot: t,
			});
		}
		subscribe(t, r, n) {
			var i;
			const o = To(t, r, n);
			if (this._processingStatus !== Ge.Stopped) this.observers.add(o);
			else
				switch (this._snapshot.status) {
					case "done":
						try {
							(i = o.complete) == null || i.call(o);
						} catch (s) {
							Et(s);
						}
						break;
					case "error": {
						const s = this._snapshot.error;
						if (!o.error) Et(s);
						else
							try {
								o.error(s);
							} catch (a) {
								Et(a);
							}
						break;
					}
				}
			return {
				unsubscribe: () => {
					this.observers.delete(o);
				},
			};
		}
		on(t, r) {
			let n = this.eventListeners.get(t);
			n || ((n = new Set()), this.eventListeners.set(t, n));
			const o = r.bind(void 0);
			return (
				n.add(o),
				{
					unsubscribe: () => {
						n.delete(o);
					},
				}
			);
		}
		select(t, r = Object.is) {
			return {
				subscribe: (n) => {
					const o = To(n),
						i = this.getSnapshot();
					let s = t(i);
					return this.subscribe((a) => {
						var u;
						const l = t(a);
						r(s, l) || ((s = l), (u = o.next) == null || u.call(o, l));
					});
				},
				get: () => t(this.getSnapshot()),
			};
		}
		start() {
			if (this._processingStatus === Ge.Running) return this;
			this._syncSnapshot &&
				this.subscribe({
					next: (n) => {
						n.status === "active" &&
							this.system._relay(this, this._parent, {
								type: `xstate.snapshot.${this.id}`,
								snapshot: n,
							});
					},
					error: () => {},
				}),
				this.system._register(this.sessionId, this),
				this.systemId && this.system._set(this.systemId, this),
				(this._processingStatus = Ge.Running);
			const t = Fa(this.options.input);
			switch (
				(this.system._sendInspectionEvent({
					type: "@xstate.event",
					sourceRef: this._parent,
					actorRef: this,
					event: t,
				}),
				this._snapshot.status)
			) {
				case "done":
					return this.update(this._snapshot, t), this;
				case "error":
					return this._error(this._snapshot.error), this;
			}
			if ((this._parent || this.system.start(), this.logic.start))
				try {
					this.logic.start(this._snapshot, this._actorScope);
				} catch (n) {
					return (
						(this._snapshot = { ...this._snapshot, status: "error", error: n }),
						this._error(n),
						this
					);
				}
			return (
				this.update(this._snapshot, t),
				this.options.devTools && this.attachDevTools(),
				this.mailbox.start(),
				this
			);
		}
		_process(t) {
			let r, n;
			try {
				r = this.logic.transition(this._snapshot, t, this._actorScope);
			} catch (o) {
				n = { err: o };
			}
			if (n) {
				const { err: o } = n;
				(this._snapshot = { ...this._snapshot, status: "error", error: o }),
					this._error(o);
				return;
			}
			this.update(r, t),
				t.type === Dr && (this._stopProcedure(), this._complete());
		}
		_stop() {
			return this._processingStatus === Ge.Stopped
				? this
				: (this.mailbox.clear(),
					this._processingStatus === Ge.NotStarted
						? ((this._processingStatus = Ge.Stopped), this)
						: (this.mailbox.enqueue({ type: Dr }), this));
		}
		stop() {
			if (this._parent)
				throw new Error("A non-root actor cannot be stopped directly.");
			return this._stop();
		}
		_complete() {
			var t;
			for (const r of this.observers)
				try {
					(t = r.complete) == null || t.call(r);
				} catch (n) {
					Et(n);
				}
			this.observers.clear(), this.eventListeners.clear();
		}
		_reportError(t) {
			if (!this.observers.size) {
				this._parent || Et(t), this.eventListeners.clear();
				return;
			}
			let r = !1;
			for (const n of this.observers) {
				const o = n.error;
				r || (r = !o);
				try {
					o == null || o(t);
				} catch (i) {
					Et(i);
				}
			}
			this.observers.clear(), this.eventListeners.clear(), r && Et(t);
		}
		_error(t) {
			this._stopProcedure(),
				this._reportError(t),
				this._parent && this.system._relay(this, this._parent, zd(this.id, t));
		}
		_stopProcedure() {
			return this._processingStatus !== Ge.Running
				? this
				: (this.system.scheduler.cancelAll(this),
					this.mailbox.clear(),
					(this.mailbox = new xd(this._process.bind(this))),
					(this._processingStatus = Ge.Stopped),
					this.system._unregister(this),
					this);
		}
		_send(t) {
			this._processingStatus !== Ge.Stopped && this.mailbox.enqueue(t);
		}
		send(t) {
			this.system._relay(void 0, this, t);
		}
		attachDevTools() {
			const { devTools: t } = this.options;
			t && (typeof t == "function" ? t : dk)(this);
		}
		toJSON() {
			return { xstate$$type: Ka, id: this.id };
		}
		getPersistedSnapshot(t) {
			return this.logic.getPersistedSnapshot(this._snapshot, t);
		}
		[vk]() {
			return this;
		}
		getSnapshot() {
			return this._snapshot;
		}
	}
	function vt(e, ...[t]) {
		return new jd(e, t);
	}
	const Sk = vt;
	function xk(e, t, r, n, { sendId: o }) {
		const i = typeof o == "function" ? o(r, n) : o;
		return [t, { sendId: i }, void 0];
	}
	function Ck(e, t) {
		e.defer(() => {
			e.system.scheduler.cancel(e.self, t.sendId);
		});
	}
	function Ji(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.cancel"),
			(t.sendId = e),
			(t.resolve = xk),
			(t.execute = Ck),
			t
		);
	}
	function $k(
		e,
		t,
		r,
		n,
		{ id: o, systemId: i, src: s, input: a, syncSnapshot: l },
	) {
		const u = typeof s == "string" ? qa(t.machine, s) : s,
			d = typeof o == "function" ? o(r) : o;
		let c, f;
		return (
			u &&
				((f =
					typeof a == "function"
						? a({ context: t.context, event: r.event, self: e.self })
						: a),
				(c = vt(u, {
					id: d,
					src: s,
					parent: e.self,
					syncSnapshot: l,
					systemId: i,
					input: f,
				}))),
			[
				nr(t, { children: { ...t.children, [d]: c } }),
				{ id: o, systemId: i, actorRef: c, src: s, input: f },
				void 0,
			]
		);
	}
	function Ik(e, { actorRef: t }) {
		t &&
			e.defer(() => {
				t._processingStatus !== Ge.Stopped && t.start();
			});
	}
	function Gi(
		...[e, { id: t, systemId: r, input: n, syncSnapshot: o = !1 } = {}]
	) {
		function i(s, a) {}
		return (
			(i.type = "xstate.spawnChild"),
			(i.id = t),
			(i.systemId = r),
			(i.src = e),
			(i.input = n),
			(i.syncSnapshot = o),
			(i.resolve = $k),
			(i.execute = Ik),
			i
		);
	}
	function zk(e, t, r, n, { actorRef: o }) {
		const i = typeof o == "function" ? o(r, n) : o,
			s = typeof i == "string" ? t.children[i] : i;
		let a = t.children;
		return (
			s && ((a = { ...a }), delete a[s.id]), [nr(t, { children: a }), s, void 0]
		);
	}
	function Bd(e, t) {
		const r = t.getSnapshot();
		if (r && "children" in r)
			for (const n of Object.values(r.children)) Bd(e, n);
		e.system._unregister(t);
	}
	function Tk(e, t) {
		if (t) {
			if ((Bd(e, t), t._processingStatus !== Ge.Running)) {
				e.stopChild(t);
				return;
			}
			e.defer(() => {
				e.stopChild(t);
			});
		}
	}
	function Me(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.stopChild"),
			(t.actorRef = e),
			(t.resolve = zk),
			(t.execute = Tk),
			t
		);
	}
	const Ek = Me;
	function Ak(e, t, { stateValue: r }) {
		if (typeof r == "string" && Ao(r)) {
			const n = e.machine.getStateNodeById(r);
			return e._nodes.some((o) => o === n);
		}
		return e.matches(r);
	}
	function Pk(e) {
		function t() {
			return !1;
		}
		return (t.check = Ak), (t.stateValue = e), t;
	}
	function Rk(e, { context: t, event: r }, { guards: n }) {
		return !Br(n[0], t, r, e);
	}
	function jr(e) {
		function t(r, n) {
			return !1;
		}
		return (t.check = Rk), (t.guards = [e]), t;
	}
	function Ok(e, { context: t, event: r }, { guards: n }) {
		return n.every((o) => Br(o, t, r, e));
	}
	function bt(e) {
		function t(r, n) {
			return !1;
		}
		return (t.check = Ok), (t.guards = e), t;
	}
	function Mk(e, { context: t, event: r }, { guards: n }) {
		return n.some((o) => Br(o, t, r, e));
	}
	function Lk(e) {
		function t(r, n) {
			return !1;
		}
		return (t.check = Mk), (t.guards = e), t;
	}
	function Br(e, t, r, n) {
		const { machine: o } = n,
			i = typeof e == "function",
			s = i ? e : o.implementations.guards[typeof e == "string" ? e : e.type];
		if (!i && !s)
			throw new Error(
				`Guard '${typeof e == "string" ? e : e.type}' is not implemented.'.`,
			);
		if (typeof s != "function") return Br(s, t, r, n);
		const a = { context: t, event: r },
			l =
				i || typeof e == "string"
					? void 0
					: "params" in e
						? typeof e.params == "function"
							? e.params({ context: t, event: r })
							: e.params
						: void 0;
		return "check" in s ? s.check(n, a, s) : s(a, l);
	}
	function Eo(e) {
		return e.type === "atomic" || e.type === "final";
	}
	function In(e) {
		return Object.values(e.states).filter((t) => t.type !== "history");
	}
	function zn(e, t) {
		const r = [];
		if (t === e) return r;
		let n = e.parent;
		for (; n && n !== t; ) r.push(n), (n = n.parent);
		return r;
	}
	function Yi(e) {
		const t = new Set(e),
			r = Fd(t);
		for (const n of t)
			if (n.type === "compound" && (!r.get(n) || !r.get(n).length))
				Zd(n).forEach((o) => t.add(o));
			else if (n.type === "parallel") {
				for (const o of In(n))
					if (o.type !== "history" && !t.has(o)) {
						const i = Zd(o);
						for (const s of i) t.add(s);
					}
			}
		for (const n of t) {
			let o = n.parent;
			for (; o; ) t.add(o), (o = o.parent);
		}
		return t;
	}
	function Ud(e, t) {
		const r = t.get(e);
		if (!r) return {};
		if (e.type === "compound") {
			const o = r[0];
			if (o) {
				if (Eo(o)) return o.key;
			} else return {};
		}
		const n = {};
		for (const o of r) n[o.key] = Ud(o, t);
		return n;
	}
	function Fd(e) {
		const t = new Map();
		for (const r of e)
			t.has(r) || t.set(r, []),
				r.parent &&
					(t.has(r.parent) || t.set(r.parent, []), t.get(r.parent).push(r));
		return t;
	}
	function Hd(e, t) {
		const r = Yi(t);
		return Ud(e, Fd(r));
	}
	function Ja(e, t) {
		return t.type === "compound"
			? In(t).some((r) => r.type === "final" && e.has(r))
			: t.type === "parallel"
				? In(t).every((r) => Ja(e, r))
				: t.type === "final";
	}
	const Ao = (e) => e[0] === fk;
	function Nk(e, t) {
		const r = e.transitions.get(t),
			n = [...e.transitions.keys()]
				.filter((o) => o !== t && Ld(t, o))
				.sort((o, i) => i.length - o.length)
				.flatMap((o) => e.transitions.get(o));
		return r ? [...r, ...n] : n;
	}
	function Dk(e) {
		const t = e.config.after;
		if (!t) return [];
		const r = (o) => {
			const i = gk(o, e.id),
				s = i.type;
			return e.entry.push(Fr(i, { id: s, delay: o })), e.exit.push(Ji(s)), s;
		};
		return Object.keys(t)
			.flatMap((o) => {
				const i = t[o],
					s = typeof i == "string" ? { target: i } : i,
					a = Number.isNaN(+o) ? o : +o,
					l = r(a);
				return Ut(s).map((u) => ({ ...u, event: l, delay: a }));
			})
			.map((o) => {
				const { delay: i } = o;
				return { ...tr(e, o.event, o), delay: i };
			});
	}
	function tr(e, t, r) {
		const n = Od(r.target),
			o = r.reenter ?? !1,
			i = Fk(e, n),
			s = {
				...r,
				actions: Ut(r.actions),
				guard: r.guard,
				target: i,
				source: e,
				reenter: o,
				eventType: t,
				toJSON: () => ({
					...s,
					source: `#${e.id}`,
					target: i ? i.map((a) => `#${a.id}`) : void 0,
				}),
			};
		return s;
	}
	function jk(e) {
		const t = new Map();
		if (e.config.on)
			for (const r of Object.keys(e.config.on)) {
				if (r === $d)
					throw new Error(
						'Null events ("") cannot be specified as a transition key. Use `always: { ... }` instead.',
					);
				const n = e.config.on[r];
				t.set(
					r,
					$n(n).map((o) => tr(e, r, o)),
				);
			}
		if (e.config.onDone) {
			const r = `xstate.done.state.${e.id}`;
			t.set(
				r,
				$n(e.config.onDone).map((n) => tr(e, r, n)),
			);
		}
		for (const r of e.invoke) {
			if (r.onDone) {
				const n = `xstate.done.actor.${r.id}`;
				t.set(
					n,
					$n(r.onDone).map((o) => tr(e, n, o)),
				);
			}
			if (r.onError) {
				const n = `xstate.error.actor.${r.id}`;
				t.set(
					n,
					$n(r.onError).map((o) => tr(e, n, o)),
				);
			}
			if (r.onSnapshot) {
				const n = `xstate.snapshot.${r.id}`;
				t.set(
					n,
					$n(r.onSnapshot).map((o) => tr(e, n, o)),
				);
			}
		}
		for (const r of e.after) {
			let n = t.get(r.eventType);
			n || ((n = []), t.set(r.eventType, n)), n.push(r);
		}
		return t;
	}
	function Bk(e) {
		const t = [],
			r = (n) => {
				Object.values(n).forEach((o) => {
					if (o.config.route && o.config.id) {
						const i = o.config.id,
							s = o.config.route.guard,
							a = ({ event: u }) => u.to === `#${i}`,
							l = {
								...o.config.route,
								guard: s ? bt([a, s]) : a,
								target: `#${i}`,
							};
						t.push(tr(e, "xstate.route", l));
					}
					o.states && r(o.states);
				});
			};
		r(e.states), t.length > 0 && e.transitions.set("xstate.route", t);
	}
	function Uk(e, t) {
		const r =
			typeof t == "string" ? e.states[t] : t ? e.states[t.target] : void 0;
		if (!r && t)
			throw new Error(
				`Initial state node "${t}" not found on parent state node #${e.id}`,
			);
		const n = {
			source: e,
			actions: !t || typeof t == "string" ? [] : Ut(t.actions),
			eventType: null,
			reenter: !1,
			target: r ? [r] : [],
			meta: typeof t == "object" ? t.meta : void 0,
			description: typeof t == "object" ? t.description : void 0,
			toJSON: () => ({
				...n,
				source: `#${e.id}`,
				target: r ? [`#${r.id}`] : [],
			}),
		};
		return n;
	}
	function Fk(e, t) {
		if (t !== void 0)
			return t.map((r) => {
				if (typeof r != "string") return r;
				if (Ao(r)) return e.machine.getStateNodeById(r);
				const n = r[0] === Cd;
				if (n && !e.parent) return Xi(e, r.slice(1));
				const o = n ? e.key + r : r;
				if (e.parent)
					try {
						return Xi(e.parent, o);
					} catch (i) {
						throw new Error(`Invalid transition definition for state node '${e.id}':
${i.message}`);
					}
				else
					throw new Error(
						`Invalid target: "${r}" is not a valid target from the root node. Did you mean ".${r}"?`,
					);
			});
	}
	function Vd(e) {
		const t = Od(e.config.target);
		return t
			? { target: t.map((r) => (typeof r == "string" ? Xi(e.parent, r) : r)) }
			: e.parent.type === "parallel"
				? { target: [e.parent] }
				: e.parent.initial;
	}
	function Ur(e) {
		return e.type === "history";
	}
	function Zd(e) {
		const t = qd(e);
		for (const r of t) for (const n of zn(r, e)) t.add(n);
		return t;
	}
	function qd(e) {
		const t = new Set();
		function r(n) {
			if (!t.has(n)) {
				if ((t.add(n), n.type === "compound")) r(n.initial.target[0]);
				else if (n.type === "parallel") for (const o of In(n)) r(o);
			}
		}
		return r(e), t;
	}
	function Tn(e, t) {
		if (Ao(t)) return e.machine.getStateNodeById(t);
		if (!e.states)
			throw new Error(
				`Unable to retrieve child state '${t}' from '${e.id}'; no child states exist.`,
			);
		const r = e.states[t];
		if (!r) throw new Error(`Child state '${t}' does not exist on '${e.id}'`);
		return r;
	}
	function Xi(e, t) {
		if (typeof t == "string" && Ao(t))
			try {
				return e.machine.getStateNodeById(t);
			} catch {}
		const r = Va(t).slice();
		let n = e;
		for (; r.length; ) {
			const o = r.shift();
			if (!o.length) break;
			n = Tn(n, o);
		}
		return n;
	}
	function Po(e, t) {
		if (typeof t == "string") {
			const o = e.states[t];
			if (!o) throw new Error(`State '${t}' does not exist on '${e.id}'`);
			return [e, o];
		}
		const r = Object.keys(t),
			n = r.map((o) => Tn(e, o)).filter(Boolean);
		return [e.machine.root, e].concat(
			n,
			r.reduce((o, i) => {
				const s = Tn(e, i);
				if (!s) return o;
				const a = Po(s, t[i]);
				return o.concat(a);
			}, []),
		);
	}
	function Hk(e, t, r, n) {
		const i = Tn(e, t).next(r, n);
		return !i || !i.length ? e.next(r, n) : i;
	}
	function Vk(e, t, r, n) {
		const o = Object.keys(t),
			i = Tn(e, o[0]),
			s = Ga(i, t[o[0]], r, n);
		return !s || !s.length ? e.next(r, n) : s;
	}
	function Zk(e, t, r, n) {
		const o = [];
		for (const i of Object.keys(t)) {
			const s = t[i];
			if (!s) continue;
			const a = Tn(e, i),
				l = Ga(a, s, r, n);
			l && o.push(...l);
		}
		return o.length ? o : e.next(r, n);
	}
	function Ga(e, t, r, n) {
		return typeof t == "string"
			? Hk(e, t, r, n)
			: Object.keys(t).length === 1
				? Vk(e, t, r, n)
				: Zk(e, t, r, n);
	}
	function qk(e) {
		return Object.keys(e.states)
			.map((t) => e.states[t])
			.filter((t) => t.type === "history");
	}
	function rr(e, t) {
		let r = e;
		for (; r.parent && r.parent !== t; ) r = r.parent;
		return r.parent === t;
	}
	function Wk(e, t) {
		const r = new Set(e),
			n = new Set(t);
		for (const o of r) if (n.has(o)) return !0;
		for (const o of n) if (r.has(o)) return !0;
		return !1;
	}
	function Wd(e, t, r) {
		const n = new Set();
		for (const o of e) {
			let i = !1;
			const s = new Set();
			for (const a of n)
				if (Wk(Xa([o], t, r), Xa([a], t, r)))
					if (rr(o.source, a.source)) s.add(a);
					else {
						i = !0;
						break;
					}
			if (!i) {
				for (const a of s) n.delete(a);
				n.add(o);
			}
		}
		return Array.from(n);
	}
	function Kk(e) {
		const [t, ...r] = e;
		for (const n of zn(t, void 0)) if (r.every((o) => rr(o, n))) return n;
	}
	function Ya(e, t) {
		if (!e.target) return [];
		const r = new Set();
		for (const n of e.target)
			if (Ur(n))
				if (t[n.id]) for (const o of t[n.id]) r.add(o);
				else for (const o of Ya(Vd(n), t)) r.add(o);
			else r.add(n);
		return [...r];
	}
	function Kd(e, t) {
		const r = Ya(e, t);
		if (!r) return;
		if (!e.reenter && r.every((o) => o === e.source || rr(o, e.source)))
			return e.source;
		const n = Kk(r.concat(e.source));
		if (n) return n;
		if (!e.reenter) return e.source.machine.root;
	}
	function Xa(e, t, r) {
		var o;
		const n = new Set();
		for (const i of e)
			if ((o = i.target) != null && o.length) {
				const s = Kd(i, r);
				i.reenter && i.source === s && n.add(s);
				for (const a of t) rr(a, s) && n.add(a);
			}
		return [...n];
	}
	function Jk(e, t) {
		if (e.length !== t.size) return !1;
		for (const r of e) if (!t.has(r)) return !1;
		return !0;
	}
	function Jd(e, t, r, n, o) {
		return Qa(
			[
				{
					target: [...qd(e)],
					source: e,
					reenter: !0,
					actions: [],
					eventType: null,
					toJSON: null,
				},
			],
			t,
			r,
			n,
			!0,
			o,
		);
	}
	function Qa(e, t, r, n, o, i) {
		const s = [];
		if (!e.length) return [t, s];
		const a = r.actionExecutor;
		r.actionExecutor = (l) => {
			s.push(l), a(l);
		};
		try {
			const l = new Set(t._nodes);
			let u = t.historyValue;
			const d = Wd(e, l, u);
			let c = t;
			o || ([c, u] = Qk(c, n, r, d, l, u, i, r.actionExecutor)),
				(c = An(
					c,
					n,
					r,
					d.flatMap((p) => p.actions),
					i,
					void 0,
				)),
				(c = Yk(c, n, r, d, l, i, u, o));
			const f = [...l];
			c.status === "done" &&
				(c = An(
					c,
					n,
					r,
					f.sort((p, h) => h.order - p.order).flatMap((p) => p.exit),
					i,
					void 0,
				));
			try {
				return u === t.historyValue && Jk(t._nodes, l)
					? [c, s]
					: [nr(c, { _nodes: f, historyValue: u }), s];
			} catch (p) {
				throw p;
			}
		} finally {
			r.actionExecutor = a;
		}
	}
	function Gk(e, t, r, n, o) {
		if (n.output === void 0) return;
		const i = Ua(
			o.id,
			o.output !== void 0 && o.parent
				? Za(o.output, e.context, t, r.self)
				: void 0,
		);
		return Za(n.output, e.context, i, r.self);
	}
	function Yk(e, t, r, n, o, i, s, a) {
		let l = e;
		const u = new Set(),
			d = new Set();
		Xk(n, s, d, u), a && d.add(e.machine.root);
		const c = new Set();
		for (const f of [...u].sort((p, h) => p.order - h.order)) {
			o.add(f);
			const p = [];
			p.push(...f.entry);
			for (const h of f.invoke)
				p.push(Gi(h.src, { ...h, syncSnapshot: !!h.onSnapshot }));
			if (d.has(f)) {
				const h = f.initial.actions;
				p.push(...h);
			}
			if (
				((l = An(
					l,
					t,
					r,
					p,
					i,
					f.invoke.map((h) => h.id),
				)),
				f.type === "final")
			) {
				const h = f.parent;
				let m =
						(h == null ? void 0 : h.type) === "parallel"
							? h
							: h == null
								? void 0
								: h.parent,
					g = m || f;
				for (
					(h == null ? void 0 : h.type) === "compound" &&
					i.push(
						Ua(
							h.id,
							f.output !== void 0 ? Za(f.output, l.context, t, r.self) : void 0,
						),
					);
					(m == null ? void 0 : m.type) === "parallel" && !c.has(m) && Ja(o, m);
				)
					c.add(m), i.push(Ua(m.id)), (g = m), (m = m.parent);
				if (m) continue;
				l = nr(l, { status: "done", output: Gk(l, t, r, l.machine.root, g) });
			}
		}
		return l;
	}
	function Xk(e, t, r, n) {
		for (const o of e) {
			const i = Kd(o, t);
			for (const a of o.target || [])
				!Ur(a) &&
					(o.source !== a || o.source !== i || o.reenter) &&
					(n.add(a), r.add(a)),
					En(a, t, r, n);
			const s = Ya(o, t);
			for (const a of s) {
				const l = zn(a, i);
				(i == null ? void 0 : i.type) === "parallel" && l.push(i),
					Gd(n, t, r, l, !o.source.parent && o.reenter ? void 0 : i);
			}
		}
	}
	function En(e, t, r, n) {
		var o;
		if (Ur(e))
			if (t[e.id]) {
				const i = t[e.id];
				for (const s of i) n.add(s), En(s, t, r, n);
				for (const s of i) el(s, e.parent, n, t, r);
			} else {
				const i = Vd(e);
				for (const s of i.target)
					n.add(s),
						i === ((o = e.parent) == null ? void 0 : o.initial) &&
							r.add(e.parent),
						En(s, t, r, n);
				for (const s of i.target) el(s, e.parent, n, t, r);
			}
		else if (e.type === "compound") {
			const [i] = e.initial.target;
			Ur(i) || (n.add(i), r.add(i)), En(i, t, r, n), el(i, e, n, t, r);
		} else if (e.type === "parallel")
			for (const i of In(e).filter((s) => !Ur(s)))
				[...n].some((s) => rr(s, i)) ||
					(Ur(i) || (n.add(i), r.add(i)), En(i, t, r, n));
	}
	function Gd(e, t, r, n, o) {
		for (const i of n)
			if (((!o || rr(i, o)) && e.add(i), i.type === "parallel"))
				for (const s of In(i).filter((a) => !Ur(a)))
					[...e].some((a) => rr(a, s)) || (e.add(s), En(s, t, r, e));
	}
	function el(e, t, r, n, o) {
		Gd(r, n, o, zn(e, t));
	}
	function Qk(e, t, r, n, o, i, s, a) {
		let l = e;
		const u = Xa(n, o, i);
		u.sort((c, f) => f.order - c.order);
		let d;
		for (const c of u)
			for (const f of qk(c)) {
				let p;
				f.history === "deep"
					? (p = (h) => Eo(h) && rr(h, c))
					: (p = (h) => h.parent === c),
					d ?? (d = { ...i }),
					(d[f.id] = Array.from(o).filter(p));
			}
		for (const c of u)
			(l = An(
				l,
				t,
				r,
				[...c.exit, ...c.invoke.map((f) => Me(f.id))],
				s,
				void 0,
			)),
				o.delete(c);
		return [l, d || i];
	}
	function e0(e, t) {
		return e.implementations.actions[t];
	}
	function Yd(e, t, r, n, o, i) {
		const { machine: s } = e;
		let a = e;
		for (const l of n) {
			const u = typeof l == "function",
				d = u ? l : e0(s, typeof l == "string" ? l : l.type),
				c = { context: a.context, event: t, self: r.self, system: r.system },
				f =
					u || typeof l == "string"
						? void 0
						: "params" in l
							? typeof l.params == "function"
								? l.params({ context: a.context, event: t })
								: l.params
							: void 0;
			if (!d || !("resolve" in d)) {
				r.actionExecutor({
					type:
						typeof l == "string"
							? l
							: typeof l == "object"
								? l.type
								: l.name || "(anonymous)",
					info: c,
					params: f,
					exec: d,
				});
				continue;
			}
			const p = d,
				[h, m, g] = p.resolve(r, a, c, f, d, o);
			(a = h),
				"retryResolve" in p && (i == null || i.push([p, m])),
				"execute" in p &&
					r.actionExecutor({
						type: p.type,
						info: c,
						params: m,
						exec: p.execute.bind(null, r, m),
					}),
				g && (a = Yd(a, t, r, g, o, i));
		}
		return a;
	}
	function An(e, t, r, n, o, i) {
		const s = i ? [] : void 0,
			a = Yd(e, t, r, n, { internalQueue: o, deferredActorIds: i }, s);
		return (
			s == null ||
				s.forEach(([l, u]) => {
					l.retryResolve(r, a, u);
				}),
			a
		);
	}
	function Ro(e, t, r, n) {
		var c;
		let o = e;
		const i = [];
		function s(f, p, h) {
			r.system._sendInspectionEvent({
				type: "@xstate.microstep",
				actorRef: r.self,
				event: p,
				snapshot: f[0],
				_transitions: h,
			}),
				i.push(f);
		}
		if (t.type === Dr)
			return (
				(o = nr(tl(o, t, r), { status: "stopped" })),
				s([o, []], t, []),
				{ snapshot: o, microsteps: i }
			);
		let a = t;
		if (a.type !== Id) {
			const f = a,
				p = bk(f),
				h = Xd(f, o);
			if (p && !h.length)
				return (
					(o = nr(tl(o, f, r), { status: "error", error: f.error })),
					s([o, []], f, []),
					{ snapshot: o, microsteps: i }
				);
			const m = Qa(h, e, r, a, !1, n);
			(o = m[0]), s(m, f, h);
		}
		let l = !0;
		const u =
			((c = e.machine.options) == null ? void 0 : c.maxIterations) ?? 1 / 0;
		let d = 0;
		for (; o.status === "active"; ) {
			if ((d++, d > u))
				throw new Error(
					`Infinite loop detected: the machine has processed more than ${u} microsteps without reaching a stable state. This usually happens when there's a cycle of transitions (e.g., eventless transitions or raised events causing state A -> B -> C -> A).`,
				);
			let f = l ? t0(o, a) : [];
			const p = f.length ? o : void 0;
			if (!f.length) {
				if (!n.length) break;
				(a = n.shift()), (f = Xd(a, o));
			}
			const h = Qa(f, o, r, a, !1, n);
			(o = h[0]), (l = o !== p), s(h, a, f);
		}
		return o.status !== "active" && tl(o, a, r), { snapshot: o, microsteps: i };
	}
	function tl(e, t, r) {
		return An(
			e,
			t,
			r,
			Object.values(e.children).map((n) => Me(n)),
			[],
			void 0,
		);
	}
	function Xd(e, t) {
		return t.machine.getTransitionData(t, e);
	}
	function t0(e, t) {
		const r = new Set(),
			n = e._nodes.filter(Eo);
		for (const o of n)
			e: for (const i of [o].concat(zn(o, void 0)))
				if (i.always) {
					for (const s of i.always)
						if (s.guard === void 0 || Br(s.guard, e.context, t, e)) {
							r.add(s);
							break e;
						}
				}
		return Wd(Array.from(r), new Set(e._nodes), e.historyValue);
	}
	function r0(e, t) {
		const r = Yi(Po(e, t));
		return Hd(e, [...r]);
	}
	function Qd(e) {
		return !!e && typeof e == "object" && "machine" in e && "value" in e;
	}
	const n0 = function (t) {
			return Ha(t, this.value);
		},
		o0 = function (t) {
			return this.tags.has(t);
		},
		i0 = function (t) {
			const r = this.machine.getTransitionData(this, t);
			return (
				!!(r != null && r.length) &&
				r.some((n) => n.target !== void 0 || n.actions.length)
			);
		},
		s0 = function () {
			const {
				_nodes: t,
				tags: r,
				machine: n,
				getMeta: o,
				toJSON: i,
				can: s,
				hasTag: a,
				matches: l,
				...u
			} = this;
			return { ...u, tags: Array.from(r) };
		},
		a0 = function () {
			return this._nodes.reduce(
				(t, r) => (r.meta !== void 0 && (t[r.id] = r.meta), t),
				{},
			);
		};
	function Oo(e, t) {
		return {
			status: e.status,
			output: e.output,
			error: e.error,
			machine: t,
			context: e.context,
			_nodes: e._nodes,
			value: Hd(t.root, e._nodes),
			tags: new Set(e._nodes.flatMap((r) => r.tags)),
			children: e.children,
			historyValue: e.historyValue || {},
			matches: n0,
			hasTag: o0,
			can: i0,
			getMeta: a0,
			toJSON: s0,
		};
	}
	function nr(e, t = {}) {
		return Oo({ ...e, ...t }, e.machine);
	}
	function l0(e) {
		if (typeof e != "object" || e === null) return {};
		const t = {};
		for (const r in e) {
			const n = e[r];
			Array.isArray(n) && (t[r] = n.map((o) => ({ id: o.id })));
		}
		return t;
	}
	function u0(e, t) {
		const {
				_nodes: r,
				tags: n,
				machine: o,
				children: i,
				context: s,
				can: a,
				hasTag: l,
				matches: u,
				getMeta: d,
				toJSON: c,
				...f
			} = e,
			p = {};
		for (const m in i) {
			const g = i[m];
			p[m] = {
				snapshot: g.getPersistedSnapshot(t),
				src: g.src,
				systemId: g.systemId,
				syncSnapshot: g._syncSnapshot,
			};
		}
		return {
			...f,
			context: ep(s),
			children: p,
			historyValue: l0(f.historyValue),
		};
	}
	function ep(e) {
		let t;
		for (const r in e) {
			const n = e[r];
			if (n && typeof n == "object")
				if ("sessionId" in n && "send" in n && "ref" in n)
					t ?? (t = Array.isArray(e) ? e.slice() : { ...e }),
						(t[r] = { xstate$$type: Ka, id: n.id });
				else {
					const o = ep(n);
					o !== n &&
						(t ?? (t = Array.isArray(e) ? e.slice() : { ...e }), (t[r] = o));
				}
		}
		return t ?? e;
	}
	function c0(e, t, r, n, { event: o, id: i, delay: s }, { internalQueue: a }) {
		const l = t.machine.implementations.delays;
		if (typeof o == "string")
			throw new Error(
				`Only event objects may be used with raise; use raise({ type: "${o}" }) instead`,
			);
		const u = typeof o == "function" ? o(r, n) : o;
		let d;
		if (typeof s == "string") {
			const c = l && l[s];
			d = typeof c == "function" ? c(r, n) : c;
		} else d = typeof s == "function" ? s(r, n) : s;
		return (
			typeof d != "number" && a.push(u),
			[t, { event: u, id: i, delay: d }, void 0]
		);
	}
	function d0(e, t) {
		const { event: r, delay: n, id: o } = t;
		if (typeof n == "number") {
			e.defer(() => {
				const i = e.self;
				e.system.scheduler.schedule(i, i, r, n, o);
			});
			return;
		}
	}
	function Fr(e, t) {
		function r(n, o) {}
		return (
			(r.type = "xstate.raise"),
			(r.event = e),
			(r.id = t == null ? void 0 : t.id),
			(r.delay = t == null ? void 0 : t.delay),
			(r.resolve = c0),
			(r.execute = d0),
			r
		);
	}
	function tp(e, t) {
		return {
			config: e,
			transition: (r, n, o) => ({ ...r, context: e(r.context, n, o) }),
			getInitialSnapshot: (r, n) => ({
				status: "active",
				output: void 0,
				error: void 0,
				context: typeof t == "function" ? t({ input: n }) : t,
			}),
			getPersistedSnapshot: (r) => r,
			restoreSnapshot: (r) => r,
		};
	}
	const rl = new WeakMap();
	function nl(e) {
		return {
			config: e,
			start: (r, n) => {
				const { self: o, system: i, emit: s } = n,
					a = { receivers: void 0, dispose: void 0 };
				rl.set(o, a),
					(a.dispose = e({
						input: r.input,
						system: i,
						self: o,
						sendBack: (l) => {
							o.getSnapshot().status !== "stopped" &&
								o._parent &&
								i._relay(o, o._parent, l);
						},
						receive: (l) => {
							a.receivers ?? (a.receivers = new Set()), a.receivers.add(l);
						},
						emit: s,
					}));
			},
			transition: (r, n, o) => {
				var s, a, l;
				const i = rl.get(o.self);
				return n.type === Dr
					? ((r = { ...r, status: "stopped", error: void 0 }),
						rl.delete(o.self),
						(s = i.receivers) == null || s.clear(),
						(a = i.dispose) == null || a.call(i),
						r)
					: ((l = i.receivers) == null || l.forEach((u) => u(n)), r);
			},
			getInitialSnapshot: (r, n) => ({
				status: "active",
				output: void 0,
				error: void 0,
				input: n,
			}),
			getPersistedSnapshot: (r) => r,
			restoreSnapshot: (r) => r,
		};
	}
	const rp = "xstate.observable.next",
		Qi = "xstate.observable.error",
		es = "xstate.observable.complete";
	function p0(e) {
		return {
			config: e,
			transition: (r, n) => {
				if (r.status !== "active") return r;
				switch (n.type) {
					case rp:
						return { ...r, context: n.data };
					case Qi:
						return {
							...r,
							status: "error",
							error: n.data,
							input: void 0,
							_subscription: void 0,
						};
					case es:
						return {
							...r,
							status: "done",
							input: void 0,
							_subscription: void 0,
						};
					case Dr:
						return (
							r._subscription.unsubscribe(),
							{ ...r, status: "stopped", input: void 0, _subscription: void 0 }
						);
					default:
						return r;
				}
			},
			getInitialSnapshot: (r, n) => ({
				status: "active",
				output: void 0,
				error: void 0,
				context: void 0,
				input: n,
				_subscription: void 0,
			}),
			start: (r, { self: n, system: o, emit: i }) => {
				r.status !== "done" &&
					(r._subscription = e({
						input: r.input,
						system: o,
						self: n,
						emit: i,
					}).subscribe({
						next: (s) => {
							o._relay(n, n, { type: rp, data: s });
						},
						error: (s) => {
							o._relay(n, n, { type: Qi, data: s });
						},
						complete: () => {
							o._relay(n, n, { type: es });
						},
					}));
			},
			getPersistedSnapshot: ({ _subscription: r, ...n }) => n,
			restoreSnapshot: (r) => ({ ...r, _subscription: void 0 }),
		};
	}
	function f0(e) {
		return {
			config: e,
			transition: (r, n) => {
				if (r.status !== "active") return r;
				switch (n.type) {
					case Qi:
						return {
							...r,
							status: "error",
							error: n.data,
							input: void 0,
							_subscription: void 0,
						};
					case es:
						return {
							...r,
							status: "done",
							input: void 0,
							_subscription: void 0,
						};
					case Dr:
						return (
							r._subscription.unsubscribe(),
							{ ...r, status: "stopped", input: void 0, _subscription: void 0 }
						);
					default:
						return r;
				}
			},
			getInitialSnapshot: (r, n) => ({
				status: "active",
				output: void 0,
				error: void 0,
				context: void 0,
				input: n,
				_subscription: void 0,
			}),
			start: (r, { self: n, system: o, emit: i }) => {
				r.status !== "done" &&
					(r._subscription = e({
						input: r.input,
						system: o,
						self: n,
						emit: i,
					}).subscribe({
						next: (s) => {
							n._parent && o._relay(n, n._parent, s);
						},
						error: (s) => {
							o._relay(n, n, { type: Qi, data: s });
						},
						complete: () => {
							o._relay(n, n, { type: es });
						},
					}));
			},
			getPersistedSnapshot: ({ _subscription: r, ...n }) => n,
			restoreSnapshot: (r) => ({ ...r, _subscription: void 0 }),
		};
	}
	const np = "xstate.promise.resolve",
		op = "xstate.promise.reject",
		Mo = new WeakMap();
	function Le(e) {
		return {
			config: e,
			transition: (r, n, o) => {
				var i;
				if (r.status !== "active") return r;
				switch (n.type) {
					case np: {
						const s = n.data;
						return { ...r, status: "done", output: s, input: void 0 };
					}
					case op:
						return { ...r, status: "error", error: n.data, input: void 0 };
					case Dr:
						return (
							(i = Mo.get(o.self)) == null || i.abort(),
							Mo.delete(o.self),
							{ ...r, status: "stopped", input: void 0 }
						);
					default:
						return r;
				}
			},
			start: (r, { self: n, system: o, emit: i }) => {
				if (r.status !== "active") return;
				const s = new AbortController();
				Mo.set(n, s),
					Promise.resolve(
						e({
							input: r.input,
							system: o,
							self: n,
							signal: s.signal,
							emit: i,
						}),
					).then(
						(l) => {
							n.getSnapshot().status === "active" &&
								(Mo.delete(n), o._relay(n, n, { type: np, data: l }));
						},
						(l) => {
							n.getSnapshot().status === "active" &&
								(Mo.delete(n), o._relay(n, n, { type: op, data: l }));
						},
					);
			},
			getInitialSnapshot: (r, n) => ({
				status: "active",
				output: void 0,
				error: void 0,
				input: n,
			}),
			getPersistedSnapshot: (r) => r,
			restoreSnapshot: (r) => r,
		};
	}
	const h0 = tp((e) => {}, void 0);
	function m0() {
		return vt(h0);
	}
	function g0(e, { machine: t, context: r }, n, o) {
		const i = (s, a) => {
			if (typeof s == "string") {
				const l = qa(t, s);
				if (!l)
					throw new Error(
						`Actor logic '${s}' not implemented in machine '${t.id}'`,
					);
				const u = vt(l, {
					id: a == null ? void 0 : a.id,
					parent: e.self,
					syncSnapshot: a == null ? void 0 : a.syncSnapshot,
					input:
						typeof (a == null ? void 0 : a.input) == "function"
							? a.input({ context: r, event: n, self: e.self })
							: a == null
								? void 0
								: a.input,
					src: s,
					systemId: a == null ? void 0 : a.systemId,
				});
				return (o[u.id] = u), u;
			} else
				return vt(s, {
					id: a == null ? void 0 : a.id,
					parent: e.self,
					syncSnapshot: a == null ? void 0 : a.syncSnapshot,
					input: a == null ? void 0 : a.input,
					src: s,
					systemId: a == null ? void 0 : a.systemId,
				});
		};
		return (s, a) => {
			const l = i(s, a);
			return (
				(o[l.id] = l),
				e.defer(() => {
					l._processingStatus !== Ge.Stopped && l.start();
				}),
				l
			);
		};
	}
	function y0(e, t, r, n, { assignment: o }) {
		if (!t.context)
			throw new Error(
				"Cannot assign to undefined `context`. Ensure that `context` is defined in the machine config.",
			);
		const i = {},
			s = {
				context: t.context,
				event: r.event,
				spawn: g0(e, t, r.event, i),
				self: e.self,
				system: e.system,
			};
		let a = {};
		if (typeof o == "function") a = o(s, n);
		else
			for (const u of Object.keys(o)) {
				const d = o[u];
				a[u] = typeof d == "function" ? d(s, n) : d;
			}
		const l = Object.assign({}, t.context, a);
		return [
			nr(t, {
				context: l,
				children: Object.keys(i).length ? { ...t.children, ...i } : t.children,
			}),
			void 0,
			void 0,
		];
	}
	function M(e) {
		function t(r, n) {}
		return (t.type = "xstate.assign"), (t.assignment = e), (t.resolve = y0), t;
	}
	const ip = new WeakMap();
	function Pn(e, t, r) {
		let n = ip.get(e);
		return (
			n ? t in n || (n[t] = r()) : ((n = { [t]: r() }), ip.set(e, n)), n[t]
		);
	}
	const v0 = {},
		Lo = (e) =>
			typeof e == "string"
				? { type: e }
				: typeof e == "function"
					? "resolve" in e
						? { type: e.type }
						: { type: e.name }
					: e;
	class No {
		constructor(t, r) {
			if (
				((this.config = t),
				(this.key = void 0),
				(this.id = void 0),
				(this.type = void 0),
				(this.path = void 0),
				(this.states = void 0),
				(this.history = void 0),
				(this.entry = void 0),
				(this.exit = void 0),
				(this.parent = void 0),
				(this.machine = void 0),
				(this.meta = void 0),
				(this.output = void 0),
				(this.order = -1),
				(this.description = void 0),
				(this.tags = []),
				(this.transitions = void 0),
				(this.always = void 0),
				(this.parent = r._parent),
				(this.key = r._key),
				(this.machine = r._machine),
				(this.path = this.parent ? this.parent.path.concat(this.key) : []),
				(this.id = this.config.id || [this.machine.id, ...this.path].join(Cd)),
				(this.type =
					this.config.type ||
					(this.config.states && Object.keys(this.config.states).length
						? "compound"
						: this.config.history
							? "history"
							: "atomic")),
				(this.description = this.config.description),
				(this.order = this.machine.idMap.size),
				this.machine.idMap.set(this.id, this),
				(this.states = this.config.states
					? Ad(
							this.config.states,
							(n, o) =>
								new No(n, { _parent: this, _key: o, _machine: this.machine }),
						)
					: v0),
				this.type === "compound" && !this.config.initial)
			)
				throw new Error(
					`No initial state specified for compound state node "#${this.id}". Try adding { initial: "${Object.keys(this.states)[0]}" } to the state config.`,
				);
			(this.history =
				this.config.history === !0 ? "shallow" : this.config.history || !1),
				(this.entry = Ut(this.config.entry).slice()),
				(this.exit = Ut(this.config.exit).slice()),
				(this.meta = this.config.meta),
				(this.output =
					this.type === "final" || !this.parent ? this.config.output : void 0),
				(this.tags = Ut(t.tags).slice());
		}
		_initialize() {
			(this.transitions = jk(this)),
				this.config.always &&
					(this.always = $n(this.config.always).map((t) => tr(this, $d, t))),
				Object.keys(this.states).forEach((t) => {
					this.states[t]._initialize();
				});
		}
		get definition() {
			return {
				id: this.id,
				key: this.key,
				version: this.machine.version,
				type: this.type,
				initial: this.initial
					? {
							target: this.initial.target,
							source: this,
							actions: this.initial.actions.map(Lo),
							eventType: null,
							reenter: !1,
							meta: this.initial.meta,
							description: this.initial.description,
							toJSON: () => ({
								target: this.initial.target.map((t) => `#${t.id}`),
								source: `#${this.id}`,
								actions: this.initial.actions.map(Lo),
								eventType: null,
								meta: this.initial.meta,
								description: this.initial.description,
							}),
						}
					: void 0,
				history: this.history,
				states: Ad(this.states, (t) => t.definition),
				on: this.on,
				transitions: [...this.transitions.values()]
					.flat()
					.map((t) => ({ ...t, actions: t.actions.map(Lo) })),
				entry: this.entry.map(Lo),
				exit: this.exit.map(Lo),
				meta: this.meta,
				order: this.order || -1,
				output: this.output,
				invoke: this.invoke,
				description: this.description,
				tags: this.tags,
			};
		}
		toJSON() {
			return this.definition;
		}
		get invoke() {
			return Pn(this, "invoke", () =>
				Ut(this.config.invoke).map((t, r) => {
					const { src: n, systemId: o } = t,
						i = t.id ?? Md(this.id, r),
						s = typeof n == "string" ? n : `xstate.invoke.${Md(this.id, r)}`;
					return {
						...t,
						src: s,
						id: i,
						systemId: o,
						toJSON() {
							const { onDone: a, onError: l, ...u } = t;
							return { ...u, type: "xstate.invoke", src: s, id: i };
						},
					};
				}),
			);
		}
		get on() {
			return Pn(this, "on", () =>
				[...this.transitions]
					.flatMap(([r, n]) => n.map((o) => [r, o]))
					.reduce((r, [n, o]) => ((r[n] = r[n] || []), r[n].push(o), r), {}),
			);
		}
		get after() {
			return Pn(this, "delayedTransitions", () => Dk(this));
		}
		get initial() {
			return Pn(this, "initial", () => Uk(this, this.config.initial));
		}
		next(t, r) {
			const n = r.type,
				o = [];
			let i;
			const s = Pn(this, `candidates-${n}`, () => Nk(this, n));
			for (const a of s) {
				const { guard: l } = a,
					u = t.context;
				let d = !1;
				try {
					d = !l || Br(l, u, r, t);
				} catch (c) {
					const f =
						typeof l == "string" ? l : typeof l == "object" ? l.type : void 0;
					throw new Error(`Unable to evaluate guard ${f ? `'${f}' ` : ""}in transition for event '${n}' in state node '${this.id}':
${c.message}`);
				}
				if (d) {
					o.push(...a.actions), (i = a);
					break;
				}
			}
			return i ? [i] : void 0;
		}
		get events() {
			return Pn(this, "events", () => {
				const { states: t } = this,
					r = new Set(this.ownEvents);
				if (t)
					for (const n of Object.keys(t)) {
						const o = t[n];
						if (o.states) for (const i of o.events) r.add(`${i}`);
					}
				return Array.from(r);
			});
		}
		get ownEvents() {
			const t = Object.keys(Object.fromEntries(this.transitions)),
				r = new Set(
					t.filter((n) =>
						this.transitions
							.get(n)
							.some((o) => !(!o.target && !o.actions.length && !o.reenter)),
					),
				);
			return Array.from(r);
		}
	}
	const b0 = "#";
	class ts {
		constructor(t, r) {
			(this.config = t),
				(this.version = void 0),
				(this.schemas = void 0),
				(this.implementations = void 0),
				(this.options = void 0),
				(this.__xstatenode = !0),
				(this.idMap = new Map()),
				(this.root = void 0),
				(this.id = void 0),
				(this.states = void 0),
				(this.events = void 0),
				(this.id = t.id || "(machine)"),
				(this.implementations = {
					actors: (r == null ? void 0 : r.actors) ?? {},
					actions: (r == null ? void 0 : r.actions) ?? {},
					delays: (r == null ? void 0 : r.delays) ?? {},
					guards: (r == null ? void 0 : r.guards) ?? {},
				}),
				(this.version = this.config.version),
				(this.schemas = this.config.schemas),
				(this.options = { maxIterations: 1 / 0, ...this.config.options }),
				(this.transition = this.transition.bind(this)),
				(this.getInitialSnapshot = this.getInitialSnapshot.bind(this)),
				(this.getPersistedSnapshot = this.getPersistedSnapshot.bind(this)),
				(this.restoreSnapshot = this.restoreSnapshot.bind(this)),
				(this.start = this.start.bind(this)),
				(this.root = new No(t, { _key: this.id, _machine: this })),
				this.root._initialize(),
				Bk(this.root),
				(this.states = this.root.states),
				(this.events = this.root.events);
		}
		provide(t) {
			const {
				actions: r,
				guards: n,
				actors: o,
				delays: i,
			} = this.implementations;
			return new ts(this.config, {
				actions: { ...r, ...t.actions },
				guards: { ...n, ...t.guards },
				actors: { ...o, ...t.actors },
				delays: { ...i, ...t.delays },
			});
		}
		resolveState(t) {
			const r = r0(this.root, t.value),
				n = Yi(Po(this.root, r));
			return Oo(
				{
					_nodes: [...n],
					context: t.context || {},
					children: {},
					status: Ja(n, this.root) ? "done" : t.status || "active",
					output: t.output,
					error: t.error,
					historyValue: t.historyValue,
				},
				this,
			);
		}
		transition(t, r, n) {
			return Ro(t, r, n, []).snapshot;
		}
		microstep(t, r, n) {
			return Ro(t, r, n, []).microsteps.map(([o]) => o);
		}
		getTransitionData(t, r) {
			return Ga(this.root, t.value, t, r) || [];
		}
		_getPreInitialState(t, r, n) {
			const { context: o } = this.config,
				i = Oo(
					{
						context: typeof o != "function" && o ? o : {},
						_nodes: [this.root],
						children: {},
						status: "active",
					},
					this,
				);
			return typeof o == "function"
				? An(
						i,
						r,
						t,
						[
							M(({ spawn: a, event: l, self: u }) =>
								o({ spawn: a, input: l.input, self: u }),
							),
						],
						n,
						void 0,
					)
				: i;
		}
		getInitialSnapshot(t, r) {
			const n = Fa(r),
				o = [];
			let i = Oo(
				{
					context:
						typeof this.config.context != "function" && this.config.context
							? this.config.context
							: {},
					_nodes: [this.root],
					children: {},
					status: "active",
				},
				this,
			);
			try {
				i = this._getPreInitialState(t, n, o);
				const [s] = Jd(this.root, i, t, n, o),
					{ snapshot: a } = Ro(s, n, t, o);
				return a;
			} catch (s) {
				return nr(i, { status: "error", error: s });
			}
		}
		start(t) {
			Object.values(t.children).forEach((r) => {
				r.getSnapshot().status === "active" && r.start();
			});
		}
		getStateNodeById(t) {
			const r = Va(t),
				n = r.slice(1),
				o = Ao(r[0]) ? r[0].slice(b0.length) : r[0],
				i = this.idMap.get(o);
			if (!i)
				throw new Error(
					`Child state node '#${o}' does not exist on machine '${this.id}'`,
				);
			return Xi(i, n);
		}
		get definition() {
			return this.root.definition;
		}
		toJSON() {
			return this.definition;
		}
		getPersistedSnapshot(t, r) {
			return u0(t, r);
		}
		restoreSnapshot(t, r) {
			const n = {},
				o = t.children;
			Object.keys(o).forEach((c) => {
				const f = o[c],
					p = f.snapshot,
					h = f.src,
					m = typeof h == "string" ? qa(this, h) : h;
				if (!m) return;
				const g = vt(m, {
					id: c,
					parent: r.self,
					syncSnapshot: f.syncSnapshot,
					snapshot: p,
					src: h,
					systemId: f.systemId,
				});
				n[c] = g;
			});
			function i(c, f) {
				if (f instanceof No) return f;
				try {
					return c.machine.getStateNodeById(f.id);
				} catch {}
			}
			function s(c, f) {
				if (!f || typeof f != "object") return {};
				const p = {};
				for (const h in f) {
					const m = f[h];
					for (const g of m) {
						const y = i(c, g);
						y && (p[h] ?? (p[h] = []), p[h].push(y));
					}
				}
				return p;
			}
			const a = s(this.root, t.historyValue),
				l = Oo(
					{
						...t,
						children: n,
						_nodes: Array.from(Yi(Po(this.root, t.value))),
						historyValue: a,
					},
					this,
				),
				u = new Set();
			function d(c, f) {
				if (!u.has(c)) {
					u.add(c);
					for (const p in c) {
						const h = c[p];
						if (h && typeof h == "object") {
							if ("xstate$$type" in h && h.xstate$$type === Ka) {
								c[p] = f[h.id];
								continue;
							}
							d(h, f);
						}
					}
				}
			}
			return d(l.context, n), l;
		}
	}
	function w0(e, t, r, n, { event: o }) {
		const i = typeof o == "function" ? o(r, n) : o;
		return [t, { event: i }, void 0];
	}
	function k0(e, { event: t }) {
		e.defer(() => e.emit(t));
	}
	function Oe(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.emit"),
			(t.event = e),
			(t.resolve = w0),
			(t.execute = k0),
			t
		);
	}
	let rs = (function (e) {
		return (e.Parent = "#_parent"), (e.Internal = "#_internal"), e;
	})({});
	function _0(e, t, r, n, { to: o, event: i, id: s, delay: a }, l) {
		var h;
		const u = t.machine.implementations.delays;
		if (typeof i == "string")
			throw new Error(
				`Only event objects may be used with sendTo; use sendTo({ type: "${i}" }) instead`,
			);
		const d = typeof i == "function" ? i(r, n) : i;
		let c;
		if (typeof a == "string") {
			const m = u && u[a];
			c = typeof m == "function" ? m(r, n) : m;
		} else c = typeof a == "function" ? a(r, n) : a;
		const f = typeof o == "function" ? o(r, n) : o;
		let p;
		if (typeof f == "string") {
			if (
				(f === rs.Parent
					? (p = e.self._parent)
					: f === rs.Internal
						? (p = e.self)
						: f.startsWith("#_")
							? (p = t.children[f.slice(2)])
							: (p =
									(h = l.deferredActorIds) != null && h.includes(f)
										? f
										: t.children[f]),
				!p)
			)
				throw new Error(
					`Unable to send event to actor '${f}' from machine '${t.machine.id}'.`,
				);
		} else p = f || e.self;
		return [
			t,
			{
				to: p,
				targetId: typeof f == "string" ? f : void 0,
				event: d,
				id: s,
				delay: c,
			},
			void 0,
		];
	}
	function S0(e, t, r) {
		typeof r.to == "string" && (r.to = t.children[r.to]);
	}
	function x0(e, t) {
		e.defer(() => {
			const { to: r, event: n, delay: o, id: i } = t;
			if (typeof o == "number") {
				e.system.scheduler.schedule(e.self, r, n, o, i);
				return;
			}
			e.system._relay(e.self, r, n.type === mk ? zd(e.self.id, n.data) : n);
		});
	}
	function Rn(e, t, r) {
		function n(o, i) {}
		return (
			(n.type = "xstate.sendTo"),
			(n.to = e),
			(n.event = t),
			(n.id = r == null ? void 0 : r.id),
			(n.delay = r == null ? void 0 : r.delay),
			(n.resolve = _0),
			(n.retryResolve = S0),
			(n.execute = x0),
			n
		);
	}
	function ol(e, t) {
		return Rn(rs.Parent, e, t);
	}
	function C0(e, t) {
		return Rn(e, ({ event: r }) => r, t);
	}
	function $0(e, t, r, n, { collect: o }) {
		const i = [],
			s = function (l) {
				i.push(l);
			};
		return (
			(s.assign = (...a) => {
				i.push(M(...a));
			}),
			(s.cancel = (...a) => {
				i.push(Ji(...a));
			}),
			(s.raise = (...a) => {
				i.push(Fr(...a));
			}),
			(s.sendTo = (...a) => {
				i.push(Rn(...a));
			}),
			(s.sendParent = (...a) => {
				i.push(ol(...a));
			}),
			(s.spawnChild = (...a) => {
				i.push(Gi(...a));
			}),
			(s.stopChild = (...a) => {
				i.push(Me(...a));
			}),
			(s.emit = (...a) => {
				i.push(Oe(...a));
			}),
			o(
				{
					context: r.context,
					event: r.event,
					enqueue: s,
					check: (a) => Br(a, t.context, r.event, t),
					self: e.self,
					system: e.system,
				},
				n,
			),
			[t, void 0, i]
		);
	}
	function On(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.enqueueActions"), (t.collect = e), (t.resolve = $0), t
		);
	}
	function I0(e, t, r, n, { value: o, label: i }) {
		return [
			t,
			{ value: typeof o == "function" ? o(r, n) : o, label: i },
			void 0,
		];
	}
	function z0({ logger: e }, { value: t, label: r }) {
		r ? e(r, t) : e(t);
	}
	function sp(e = ({ context: r, event: n }) => ({ context: r, event: n }), t) {
		function r(n, o) {}
		return (
			(r.type = "xstate.log"),
			(r.value = e),
			(r.label = t),
			(r.resolve = I0),
			(r.execute = z0),
			r
		);
	}
	function Ft(e, t) {
		const r = Ut(t);
		if (!r.some((o) => Ld(e.type, o))) {
			const o =
				r.length === 1
					? `type matching "${r[0]}"`
					: `one of types matching "${r.join('", "')}"`;
			throw new Error(`Expected event ${JSON.stringify(e)} to have ${o}`);
		}
	}
	function ap(e, t) {
		return new ts(e, t);
	}
	function T0(e, t) {
		const r = [],
			n = (i, s) => {
				let a = i;
				for (const l of s) {
					if (!(a != null && a.states)) return;
					const u = a.states;
					if (!(l in u)) return;
					a = u[l];
				}
				return a;
			},
			o = new Set();
		for (const i of e._nodes.filter(Eo)) {
			let s = i;
			for (; s && !o.has(s); ) {
				o.add(s);
				const a = n(t, s.path);
				a != null && a.map && r.push({ stateNode: s, result: a.map(e) }),
					(s = s.parent);
			}
		}
		return r;
	}
	function Mn(e) {
		const t = vt(e),
			r = Dd(t, { clock: t.system._clock, logger: t.system._logger });
		return (
			(t.system = r),
			{
				self: t,
				defer: () => {},
				id: "",
				logger: () => {},
				sessionId: "",
				stopChild: () => {},
				system: r,
				emit: () => {},
				actionExecutor: () => {},
			}
		);
	}
	function E0(e, ...[t]) {
		const r = Mn(e);
		return e.getInitialSnapshot(r, t);
	}
	function A0(e, t, r) {
		const n = Mn(e);
		return (n.self._snapshot = t), e.transition(t, r, n);
	}
	function Hr({ schemas: e, actors: t, actions: r, guards: n, delays: o }) {
		return {
			assign: M,
			sendTo: Rn,
			raise: Fr,
			log: sp,
			cancel: Ji,
			stopChild: Me,
			enqueueActions: On,
			emit: Oe,
			spawnChild: Gi,
			createStateConfig: (i) => i,
			createAction: (i) => i,
			createMachine: (i) =>
				ap(
					{ ...i, schemas: e },
					{ actors: t, actions: r, guards: n, delays: o },
				),
			extend: (i) =>
				Hr({
					schemas: e,
					actors: t,
					actions: { ...r, ...i.actions },
					guards: { ...n, ...i.guards },
					delays: { ...o, ...i.delays },
				}),
		};
	}
	class P0 {
		constructor() {
			(this.timeouts = new Map()),
				(this._now = 0),
				(this._id = 0),
				(this._flushing = !1),
				(this._flushingInvalidated = !1);
		}
		now() {
			return this._now;
		}
		getId() {
			return this._id++;
		}
		setTimeout(t, r) {
			this._flushingInvalidated = this._flushing;
			const n = this.getId();
			return this.timeouts.set(n, { start: this.now(), timeout: r, fn: t }), n;
		}
		clearTimeout(t) {
			(this._flushingInvalidated = this._flushing), this.timeouts.delete(t);
		}
		set(t) {
			if (this._now > t) throw new Error("Unable to travel back in time");
			(this._now = t), this.flushTimeouts();
		}
		flushTimeouts() {
			if (this._flushing) {
				this._flushingInvalidated = !0;
				return;
			}
			this._flushing = !0;
			const t = [...this.timeouts].sort(([r, n], [o, i]) => {
				const s = n.start + n.timeout;
				return i.start + i.timeout > s ? -1 : 1;
			});
			for (const [r, n] of t) {
				if (this._flushingInvalidated) {
					(this._flushingInvalidated = !1),
						(this._flushing = !1),
						this.flushTimeouts();
					return;
				}
				this.now() - n.start >= n.timeout &&
					(this.timeouts.delete(r), n.fn.call(null));
			}
			this._flushing = !1;
		}
		increment(t) {
			(this._now += t), this.flushTimeouts();
		}
	}
	function R0(e) {
		return new Promise((t, r) => {
			e.subscribe({
				complete: () => {
					t(e.getSnapshot().output);
				},
				error: r,
			});
		});
	}
	function O0(e, t, r) {
		const n = [],
			o = Mn(e);
		return (
			(o.actionExecutor = (s) => {
				n.push(s);
			}),
			[e.transition(t, r, o), n]
		);
	}
	function M0(e, ...[t]) {
		const r = [],
			n = Mn(e);
		return (
			(n.actionExecutor = (i) => {
				r.push(i);
			}),
			[e.getInitialSnapshot(n, t), r]
		);
	}
	function L0(e, t, r) {
		const n = Mn(e),
			{ microsteps: o } = Ro(t, r, n, []);
		return o;
	}
	function N0(e, ...[t]) {
		const r = Mn(e),
			n = Fa(t),
			o = [],
			i = e._getPreInitialState(r, n, o),
			s = Jd(e.root, i, r, n, o),
			{ microsteps: a } = Ro(s[0], n, r, o);
		return [s, ...a];
	}
	function D0(e) {
		const t = [],
			r = e._nodes.filter(Eo),
			n = new Set();
		for (const o of r)
			for (const i of [o].concat(zn(o, void 0)))
				if (!n.has(i.id)) {
					n.add(i.id);
					for (const [, s] of i.transitions) t.push(...s);
					i.always && t.push(...i.always);
				}
		return t;
	}
	const j0 = { timeout: 1 / 0 };
	function lp(e, t, r) {
		const n = { ...j0, ...r };
		return new Promise((o, i) => {
			const { signal: s } = n;
			if (s != null && s.aborted) {
				i(s.reason);
				return;
			}
			let a = !1;
			const l =
					n.timeout === 1 / 0
						? void 0
						: setTimeout(() => {
								u(), i(new Error(`Timeout of ${n.timeout} ms exceeded`));
							}, n.timeout),
				u = () => {
					clearTimeout(l),
						(a = !0),
						f == null || f.unsubscribe(),
						c && s.removeEventListener("abort", c);
				};
			function d(p) {
				t(p) && (u(), o(p));
			}
			let c, f;
			d(e.getSnapshot()),
				!a &&
					(s &&
						((c = () => {
							u(), i(s.reason);
						}),
						s.addEventListener("abort", c)),
					(f = e.subscribe({
						next: d,
						error: (p) => {
							u(), i(p);
						},
						complete: () => {
							u(),
								i(new Error("Actor terminated without satisfying predicate"));
						},
					})),
					a && f.unsubscribe());
		});
	}
	const B0 = Object.freeze(
			Object.defineProperty(
				{
					__proto__: null,
					Actor: jd,
					SimulatedClock: P0,
					SpecialTargets: rs,
					StateMachine: ts,
					StateNode: No,
					__unsafe_getAllOwnEventDescriptors: wk,
					and: bt,
					assertEvent: Ft,
					assign: M,
					cancel: Ji,
					createActor: vt,
					createEmptyActor: m0,
					createMachine: ap,
					emit: Oe,
					enqueueActions: On,
					forwardTo: C0,
					fromCallback: nl,
					fromEventObservable: f0,
					fromObservable: p0,
					fromPromise: Le,
					fromTransition: tp,
					getInitialMicrosteps: N0,
					getInitialSnapshot: E0,
					getMicrosteps: L0,
					getNextSnapshot: A0,
					getNextTransitions: D0,
					getStateNodes: Po,
					initialTransition: M0,
					interpret: Sk,
					isMachineSnapshot: Qd,
					log: sp,
					mapState: T0,
					matchesState: Ha,
					not: jr,
					or: Lk,
					pathToStateValue: Ed,
					raise: Fr,
					sendParent: ol,
					sendTo: Rn,
					setup: Hr,
					spawnChild: Gi,
					stateIn: Pk,
					stop: Ek,
					stopChild: Me,
					toObserver: To,
					toPromise: R0,
					transition: O0,
					waitFor: lp,
				},
				Symbol.toStringTag,
				{ value: "Module" },
			),
		),
		Ln = { device: "desktop", traits: {} };
	function up(e) {
		return e === "or" ? "or" : "and";
	}
	function Nn(e) {
		const t = e == null ? void 0 : e.trim().toLowerCase();
		return t || null;
	}
	function ns(e) {
		return (
			(e == null
				? void 0
				: e.map((t) => t.trim().toLowerCase()).filter(Boolean)) ?? []
		);
	}
	function U0(e, t) {
		return e[t] ?? !0;
	}
	function cp(e, t) {
		return U0(e, t);
	}
	function F0(e, t) {
		const r = ns(e.languages),
			n = ns(e.locales),
			o = Nn(t.language),
			i = Nn(t.locale),
			s = r.length === 0 || (o != null && r.includes(o)),
			a = n.length === 0 || (i != null && n.includes(i));
		return s && a;
	}
	function H0(e) {
		if (typeof e != "object" || e == null) return !1;
		const t = e;
		return (
			typeof t.traitId == "string" &&
			typeof t.traitSlug == "string" &&
			(t.valueType === "string" || t.valueType === "number") &&
			typeof t.operator == "string" &&
			Array.isArray(t.values) &&
			t.values.every((r) => typeof r == "string")
		);
	}
	function V0(e) {
		return Array.isArray(e.traitConditions) ? e.traitConditions.filter(H0) : [];
	}
	function os(e) {
		return typeof e == "string" && e.trim().length > 0;
	}
	function il(e) {
		if (!os(e)) return null;
		const t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	function Z0(e, t) {
		const r = il(t);
		if (r == null) return !1;
		if (e.operator === "in")
			return e.values.some((o) => {
				const i = il(o);
				return i != null && r === i;
			});
		const n = il(e.values[0]);
		if (n == null) return !1;
		switch (e.operator) {
			case "equals":
				return r === n;
			case "notEquals":
				return r !== n;
			case "greaterThan":
				return r > n;
			case "greaterThanOrEqual":
				return r >= n;
			case "lessThan":
				return r < n;
			case "lessThanOrEqual":
				return r <= n;
			default:
				return !1;
		}
	}
	function q0(e, t) {
		switch (e.operator) {
			case "equals":
				return t === e.values[0];
			case "notEquals":
				return t !== e.values[0];
			case "in":
				return e.values.includes(t);
			case "contains":
				return t.includes(e.values[0] ?? "");
			default:
				return !1;
		}
	}
	function W0(e, t) {
		const r = t[e.traitSlug];
		return e.operator === "exists"
			? os(r)
			: e.operator === "notExists"
				? !os(r)
				: os(r)
					? e.valueType === "number"
						? Z0(e, r)
						: q0(e, r)
					: !1;
	}
	function dp(e, t) {
		return V0(e).every((n) => W0(n, t));
	}
	function pp(e, t) {
		const r = [],
			n = ns(e.languages),
			o = ns(e.locales);
		return (
			cp(e, t.device) || r.push("blocked_by_device"),
			((n.length > 0 && !Nn(t.language)) ||
				(n.length > 0 && !n.includes(Nn(t.language) ?? ""))) &&
				r.push("blocked_by_language"),
			((o.length > 0 && !Nn(t.locale)) ||
				(o.length > 0 && !o.includes(Nn(t.locale) ?? ""))) &&
				r.push("blocked_by_locale"),
			dp(e, t.traits) || r.push("blocked_by_trait"),
			r
		);
	}
	function fp(e) {
		return [...new Set(e)];
	}
	function Dn(e, t) {
		return cp(e, t.device) && F0(e, t) && dp(e, t.traits);
	}
	function sl(e, t = Ln, r = "and") {
		if (!e || e.length === 0) return !0;
		const n = { ...Ln, ...t, traits: t.traits ?? Ln.traits },
			o = e.filter((s) => s.type !== "Exclude");
		return e.filter((s) => s.type === "Exclude").some((s) => Dn(s, n))
			? !1
			: o.length === 0
				? !0
				: up(r) === "or"
					? o.some((s) => Dn(s, n))
					: o.every((s) => Dn(s, n));
	}
	function hp(e, t = Ln, r = "and") {
		if (!e || e.length === 0) return [];
		const n = { ...Ln, ...t, traits: t.traits ?? Ln.traits },
			o = e.filter((s) => s.type !== "Exclude");
		return e.filter((s) => s.type === "Exclude").some((s) => Dn(s, n))
			? ["blocked_by_audience_rule"]
			: o.length === 0
				? []
				: up(r) === "or"
					? o.some((s) => Dn(s, n))
						? []
						: fp(o.flatMap((s) => pp(s, n)))
					: fp(o.flatMap((s) => pp(s, n)));
	}
	function al(e, t) {
		return e === t;
	}
	function K0(e) {
		return e === "or" ? "or" : "and";
	}
	function ll(e, t, r) {
		var p;
		const n = e.completion == null || e.completion === t.completion,
			o = e.recruited == null || e.recruited === t.recruited,
			i = t.taskIds ?? (t.task != null ? [t.task] : []),
			s = e.taskSourceCards ?? [],
			a =
				s.length > 0
					? s.some((h) =>
							h.selectedTaskIds.some((m) =>
								(t.taskAnswers ?? []).some(
									(g) => r(h.id, g.cardId) && r(m, g.taskId),
								),
							),
						)
					: e.tasks.length === 0 ||
						e.tasks.some((h) => i.some((m) => r(h.id, m))),
			l =
				(p = e.segmentSourceCards) != null && p.length
					? e.segmentSourceCards.some((h) => {
							var m;
							return (m = t.segmentAnswers) == null
								? void 0
								: m.some(
										(g) =>
											r(h.id, g.cardId) &&
											h.selectedSegmentValueIds.some((y) =>
												r(y, g.segmentValueId),
											),
									);
						})
					: e.segmentValues.length === 0 ||
						e.segmentValues.some((h) => t.segments.some((m) => r(h.id, m))),
			u =
				e.singleSelectItems.length === 0 ||
				e.singleSelectItems.some((h) => t.singleSelect.some((m) => r(h.id, m))),
			d =
				e.multiSelectItems.length === 0 ||
				e.multiSelectItems.some((h) => t.multiSelect.some((m) => r(h.id, m))),
			c =
				e.likertSourceCards.length === 0 ||
				e.likertSourceCards.some((h) =>
					h.selectedItemIds.some((m) =>
						t.likertAnswers.some((g) => r(h.id, g.cardId) && r(m, g.itemId)),
					),
				),
			f = Dn(e, t);
		return n && o && a && l && u && d && c && f;
	}
	function J0(e, t, r = al, n = "and") {
		if (e.length === 0) return !0;
		const o = typeof r == "function" ? r : al,
			i = K0(typeof r == "string" ? r : n),
			s = e.filter((u) => u.type === "Include");
		return e.filter((u) => u.type === "Exclude").some((u) => ll(u, t, o))
			? !1
			: s.length === 0
				? !0
				: i === "or"
					? s.some((u) => ll(u, t, o))
					: s.every((u) => ll(u, t, o));
	}
	function G0(e, t, r = al) {
		var o;
		const n =
			e.id == null || (o = t.sourceContextByCard) == null
				? void 0
				: o.get(e.id);
		return J0(e.rules ?? [], n ? { ...t, ...n } : t, r, e.ruleMode ?? "and");
	}
	const Y0 = {
		completion: null,
		recruited: null,
		task: null,
		device: "desktop",
		traits: {},
		segments: [],
		singleSelect: [],
		multiSelect: [],
		likertAnswers: [],
	};
	function ul(e) {
		const t = Object.values(e).filter((n) => typeof n == "number");
		return Object.entries(e)
			.filter(([n, o]) => t.indexOf(+n) === -1)
			.map(([n, o]) => o);
	}
	function mp(e, t = "|") {
		return e.map((r) => kp(r)).join(t);
	}
	function cl(e, t) {
		return typeof t == "bigint" ? t.toString() : t;
	}
	class X0 {
		constructor(t) {
			(this._getter = t), (this._value = void 0);
		}
		get value() {
			const t = this._getter;
			return (
				t !== void 0 && ((this._value = t()), (this._getter = void 0)),
				this._value
			);
		}
	}
	function is(e) {
		return new X0(e);
	}
	function Q0(e) {
		return e == null;
	}
	function Vr(e) {
		const t = e.startsWith("^") ? 1 : 0,
			r = e.endsWith("$") ? e.length - 1 : e.length;
		return e.slice(t, r);
	}
	function e_(e, t) {
		const r = e / t,
			n = Math.round(r),
			o = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
		return Math.abs(r - n) < o ? 0 : r - n;
	}
	const gp = Symbol("evaluating");
	function t_(e, t, r) {
		let n;
		Object.defineProperty(e, t, {
			get() {
				if (n !== gp) return n === void 0 && ((n = gp), (n = r())), n;
			},
			set(o) {
				Object.defineProperty(e, t, { value: o });
			},
			configurable: !0,
		});
	}
	function Ht(e, t, r) {
		Object.defineProperty(e, t, {
			value: r,
			writable: !0,
			enumerable: !0,
			configurable: !0,
		});
	}
	function dl(e) {
		const t = Object.getOwnPropertyDescriptor(e, "shape");
		return t != null && t.get ? t.get.raw : t == null ? void 0 : t.value;
	}
	function Vt(e) {
		return dl(e._zod.def) ?? e._zod.def.shape;
	}
	function yp(e, t, r) {
		Object.defineProperty(e, t, {
			get() {
				const n = r();
				return Ht(this, t, n), n;
			},
			enumerable: !0,
			configurable: !0,
		});
	}
	function vp(e, t, r) {
		t in e ? Ht(e, t, r) : (e[t] = r);
	}
	function Zr(e, t, r, n) {
		const o = Vt(t);
		for (const i of r) {
			const s = Object.getOwnPropertyDescriptor(o, i);
			s.enumerable &&
				(s.get
					? yp(e, i, () => {
							const a = t._zod.def.shape[i];
							return n ? n(a, i) : a;
						})
					: vp(e, i, n ? n(s.value, i) : s.value));
		}
	}
	function r_(e, t) {
		for (const r of Reflect.ownKeys(t)) {
			const n = Object.getOwnPropertyDescriptor(t, r);
			n.enumerable && (n.get ? yp(e, r, () => t[r]) : vp(e, r, n.value));
		}
	}
	function nt(...e) {
		const t = {};
		for (const r of e) {
			const n = Object.getOwnPropertyDescriptors(r);
			Object.assign(t, n);
		}
		return Object.defineProperties({}, t);
	}
	function n_(e) {
		return JSON.stringify(e);
	}
	function o_(e) {
		return e
			.toLowerCase()
			.trim()
			.replace(/[^\w\s-]/g, "")
			.replace(/[\s_-]+/g, "-")
			.replace(/^-+|-+$/g, "");
	}
	const bp =
		"captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
	function Do(e) {
		return typeof e == "object" && e !== null && !Array.isArray(e);
	}
	const i_ = is(() => {
		var e;
		if (
			ct.jitless ||
			(typeof navigator < "u" &&
				(e = navigator == null ? void 0 : navigator.userAgent) != null &&
				e.includes("Cloudflare"))
		)
			return !1;
		try {
			const t = Function;
			return new t(""), !0;
		} catch {
			return !1;
		}
	});
	function jn(e) {
		if (Do(e) === !1) return !1;
		const t = e.constructor;
		if (t === void 0 || typeof t != "function") return !0;
		const r = t.prototype;
		return !(
			Do(r) === !1 ||
			Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1
		);
	}
	function wp(e) {
		return jn(e)
			? { ...e }
			: Array.isArray(e)
				? [...e]
				: e instanceof Map
					? new Map(e)
					: e instanceof Set
						? new Set(e)
						: e;
	}
	const s_ = new Set(["string", "number", "symbol"]),
		a_ = new Set([
			"string",
			"number",
			"bigint",
			"boolean",
			"symbol",
			"undefined",
		]);
	function qr(e) {
		return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function or(e, t, r) {
		const n = new e._zod.constr(t ?? e._zod.def);
		return (!t || (r != null && r.parent)) && (n._zod.parent = e), n;
	}
	function q(e) {
		const t = e;
		if (!t) return {};
		if (typeof t == "string") return { error: () => t };
		if ((t == null ? void 0 : t.message) !== void 0) {
			if ((t == null ? void 0 : t.error) !== void 0)
				throw new Error("Cannot specify both `message` and `error` params");
			t.error = t.message;
		}
		return (
			delete t.message,
			typeof t.error == "string" ? { ...t, error: () => t.error } : t
		);
	}
	function kp(e) {
		return typeof e == "bigint"
			? e.toString() + "n"
			: typeof e == "string"
				? `"${e}"`
				: `${e}`;
	}
	function l_(e) {
		return Object.keys(e).filter(
			(t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional",
		);
	}
	const _p = {
			safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
			int32: [-2147483648, 2147483647],
			uint32: [0, 4294967295],
			float32: [-34028234663852886e22, 34028234663852886e22],
			float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
		},
		u_ = {
			int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
			uint64: [BigInt(0), BigInt("18446744073709551615")],
		};
	function c_(e, t) {
		const r = e._zod.def,
			n = r.checks;
		if (n && n.length > 0)
			throw new Error(
				".pick() cannot be used on object schemas containing refinements",
			);
		const i = {};
		return Zr(i, e, ss(e, t)), or(e, nt(r, { shape: i, checks: [] }));
	}
	function ss(e, t) {
		var o;
		const r = Vt(e),
			n = [];
		for (const i of Reflect.ownKeys(t)) {
			if (
				!((o = Object.getOwnPropertyDescriptor(r, i)) != null && o.enumerable)
			)
				throw new Error(`Unrecognized key: "${String(i)}"`);
			t[i] && n.push(i);
		}
		return n;
	}
	function d_(e, t) {
		const r = e._zod.def,
			n = r.checks;
		if (n && n.length > 0)
			throw new Error(
				".omit() cannot be used on object schemas containing refinements",
			);
		const i = new Set(ss(e, t)),
			s = {};
		return (
			Zr(
				s,
				e,
				Reflect.ownKeys(Vt(e)).filter((a) => !i.has(a)),
			),
			or(e, nt(r, { shape: s, checks: [] }))
		);
	}
	function p_(e, t) {
		if (!jn(t))
			throw new Error("Invalid input to extend: expected a plain object");
		const r = e._zod.def.checks;
		if (r && r.length > 0) {
			const o = Vt(e);
			for (const i of Reflect.ownKeys(t))
				if (Object.getOwnPropertyDescriptor(o, i) !== void 0)
					throw new Error(
						"Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
					);
		}
		return or(e, nt(e._zod.def, { shape: Sp(e, t) }));
	}
	function Sp(e, t) {
		const r = {};
		return Zr(r, e, Reflect.ownKeys(Vt(e))), r_(r, t), r;
	}
	function f_(e, t) {
		if (!jn(t))
			throw new Error("Invalid input to safeExtend: expected a plain object");
		return or(e, nt(e._zod.def, { shape: Sp(e, t) }));
	}
	function h_(e, t) {
		var o, i;
		if (!((o = t == null ? void 0 : t._zod) != null && o.def))
			throw new Error(
				"Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.",
			);
		if ((i = e._zod.def.checks) != null && i.length)
			throw new Error(
				".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.",
			);
		const r = {};
		Zr(r, e, Reflect.ownKeys(Vt(e))), Zr(r, t, Reflect.ownKeys(Vt(t)));
		const n = nt(e._zod.def, {
			shape: r,
			get catchall() {
				return t._zod.def.catchall;
			},
			checks: t._zod.def.checks ?? [],
		});
		return or(e, n);
	}
	function xp(e, t, r, n = "partial") {
		const i = t._zod.def.checks;
		if (i && i.length > 0)
			throw new Error(
				`.${n}() cannot be used on object schemas containing refinements`,
			);
		const a = r ? new Set(ss(t, r)) : void 0,
			l = {};
		return (
			Zr(
				l,
				t,
				Reflect.ownKeys(Vt(t)),
				e &&
					((u, d) =>
						a && !a.has(d) ? u : new e({ type: "optional", innerType: u })),
			),
			or(t, nt(t._zod.def, { shape: l, checks: [] }))
		);
	}
	function m_(e, t, r) {
		const n = r ? new Set(ss(t, r)) : void 0,
			o = {};
		return (
			Zr(o, t, Reflect.ownKeys(Vt(t)), (i, s) =>
				n && !n.has(s) ? i : new e({ type: "nonoptional", innerType: i }),
			),
			or(t, nt(t._zod.def, { shape: o }))
		);
	}
	function wt(e, t = 0) {
		var r;
		if (e.aborted === !0) return !0;
		for (let n = t; n < e.issues.length; n++)
			if (((r = e.issues[n]) == null ? void 0 : r.continue) !== !0) return !0;
		return !1;
	}
	function g_(e, t = 0) {
		var r;
		if (e.aborted === !0) return !0;
		for (let n = t; n < e.issues.length; n++)
			if (((r = e.issues[n]) == null ? void 0 : r.continue) === !1) return !0;
		return !1;
	}
	function ir(e, t) {
		return t.map((r) => {
			var n;
			return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
		});
	}
	function jo(e) {
		return typeof e == "string" ? e : e == null ? void 0 : e.message;
	}
	function Cp(e) {
		const t = [];
		for (const r of e ?? []) {
			const n = r._zod.def;
			if (!/_(length|size)$|_equals$/.test(n.check)) break;
			const o = n.maximum ?? n.length ?? n.size;
			o >= 0 && t.push([o, r]);
		}
		return t;
	}
	function pl(e, t, r) {
		var n;
		for (let o = t; o < e.length; o++) (n = e[o]).schema ?? (n.schema = r);
	}
	function sr(e, t, r) {
		var l, u, d, c, f, p, h, m, g, y;
		var n;
		const o =
			(u = (l = e.inst) == null ? void 0 : l._zod) == null ? void 0 : u.traits;
		o != null &&
			o.has("$ZodType") &&
			(o.has("$ZodCheck")
				? ((n = e).schema ?? (n.schema = e.inst))
				: (e.schema = e.inst));
		const i =
				e.schema !== e.inst
					? (c = (d = e.schema) == null ? void 0 : d._zod.def) == null
						? void 0
						: c.error
					: void 0,
			s = e.message
				? e.message
				: (jo(
						(h =
							(p = (f = e.inst) == null ? void 0 : f._zod.def) == null
								? void 0
								: p.error) == null
							? void 0
							: h.call(p, e),
					) ??
					jo(i == null ? void 0 : i(e)) ??
					jo(
						(m = t == null ? void 0 : t.error) == null ? void 0 : m.call(t, e),
					) ??
					jo((g = r.customError) == null ? void 0 : g.call(r, e)) ??
					jo((y = r.localeError) == null ? void 0 : y.call(r, e)) ??
					"Invalid input"),
			a = {};
		for (const b of Object.keys(e))
			b === "inst" ||
				b === "schema" ||
				b === "continue" ||
				b === "input" ||
				b === "__proto__" ||
				(a[b] = e[b]);
		return (
			a.path ?? (a.path = []),
			(a.message = s),
			t != null && t.reportInput && (a.input = e.input),
			a
		);
	}
	const y_ = /[\uD800-\uDBFF]/;
	function fl(e) {
		const t = e.length;
		if (!y_.test(e)) return t;
		let r = t;
		for (let n = 0; n < t - 1; n++)
			(e.charCodeAt(n) & 64512) === 55296 &&
				(e.charCodeAt(n + 1) & 64512) === 56320 &&
				(r--, n++);
		return r;
	}
	function hl(e) {
		return Array.isArray(e)
			? "array"
			: typeof e == "string"
				? "string"
				: "unknown";
	}
	function v_(e) {
		const t = typeof e;
		switch (t) {
			case "number":
				return Number.isNaN(e) ? "nan" : "number";
			case "object": {
				if (e === null) return "null";
				if (Array.isArray(e)) return "array";
				const r = e;
				if (
					r &&
					Object.getPrototypeOf(r) !== Object.prototype &&
					"constructor" in r &&
					r.constructor
				)
					return r.constructor.name;
			}
		}
		return t;
	}
	function Bo(...e) {
		const [t, r, n] = e;
		return typeof t == "string"
			? { message: t, code: "custom", input: r, inst: n }
			: { ...t };
	}
	function b_(e, t) {
		for (const r in t) {
			const n = Object.getOwnPropertyDescriptor(t, r);
			n.get
				? Object.defineProperty(e, r, { ...n, enumerable: !1 })
				: w_(e, r, n.value);
		}
	}
	function ar(e, t, r, n = !0) {
		return (
			Object.defineProperty(e, t, {
				configurable: !0,
				writable: !0,
				enumerable: n,
				value: r,
			}),
			r
		);
	}
	function $p(e, t, r) {
		return ar(e, t, r, !1);
	}
	function ml(e, t) {
		for (const r in e) {
			const n = e[r];
			Object.defineProperty(t, r, {
				configurable: !0,
				enumerable: !0,
				get() {
					return ar(this, r, n(this));
				},
				set(o) {
					ar(this, r, o);
				},
			});
		}
		return t;
	}
	function w_(e, t, r) {
		Object.defineProperty(e, t, {
			configurable: !0,
			get() {
				return this == null ? r : ar(this, t, r.bind(this));
			},
			set(n) {
				ar(this, t, n);
			},
		});
	}
	function k_(e, t) {
		const r = Object.getPrototypeOf(e);
		return t in r ? void 0 : r;
	}
	let gl,
		lr = !1;
	const __ = {
		configurable: !0,
		get() {
			lr = !0;
		},
	};
	function ce(e, t, r) {
		const n = Object.getPrototypeOf(e._zod);
		if (t in n && gl !== e._zod) {
			gl = void 0;
			return;
		}
		(gl = e._zod),
			Object.defineProperty(n, t, {
				configurable: !0,
				get() {
					Object.defineProperty(this, t, __);
					const o = lr;
					lr = !1;
					try {
						const i = r(this);
						return (
							lr
								? delete this[t]
								: Object.defineProperty(this, t, {
										configurable: !0,
										writable: !0,
										value: i,
									}),
							(lr = lr || o),
							i
						);
					} catch (i) {
						throw (delete this[t], (lr = lr || o), i);
					}
				},
				set(o) {
					Object.defineProperty(this, t, {
						configurable: !0,
						writable: !0,
						value: o,
					});
				},
			});
	}
	function S_(e, t, r, n) {
		const o = k_(e, t);
		o &&
			Object.defineProperty(o, t, {
				configurable: !0,
				get() {
					const i = {
						configurable: !0,
						writable: !0,
						enumerable: n,
						value: void 0,
					};
					return (
						Object.defineProperty(this, t, i),
						(i.value = r(this)),
						Object.defineProperty(this, t, i),
						i.value
					);
				},
				set(i) {
					Object.defineProperty(this, t, {
						configurable: !0,
						writable: !0,
						enumerable: n,
						value: i,
					});
				},
			});
	}
	const x_ = "~constantCatch";
	function C_(e) {
		const t = () => e;
		return (t[x_] = !0), t;
	}
	var Ip;
	const zp = Object.freeze({ status: "aborted" }),
		yl = { value: void 0, enumerable: !1 };
	let Tp = "captureStackTrace" in Error ? Error : null;
	function $_(e) {
		const t = Tp;
		if (t) {
			const r = t.stackTraceLimit;
			if (typeof r == "number") {
				try {
					t.stackTraceLimit = 0;
				} catch {
					return (Tp = null), new e();
				}
				try {
					return new e();
				} finally {
					t.stackTraceLimit = r;
				}
			}
		}
		return new e();
	}
	function T(e, t, r, n) {
		const o = {};
		function i(f) {
			(this.def = f), (this.constr = c), (this.traits = new Set());
		}
		i.prototype = o;
		const s = r,
			a = s && new WeakSet();
		function l(f, p) {
			if (f._zod) {
				if (f._zod.traits.has(e)) return;
			} else {
				yl.value = new i(p);
				try {
					Object.defineProperty(f, "_zod", yl);
				} finally {
					yl.value = void 0;
				}
			}
			if ((f._zod.traits.add(e), t(f, p), a)) {
				const m = Object.getPrototypeOf(f),
					g = f._zod.constr.prototype;
				let y = m;
				for (; y && y !== g; ) y = Object.getPrototypeOf(y);
				const b = y ?? m;
				a.has(b) || (a.add(b), b_(b, s));
			}
			const h = c.prototype;
			for (const m in h)
				Object.prototype.hasOwnProperty.call(h, m) &&
					(m in f || (f[m] = h[m].bind(f)));
		}
		const u = (n == null ? void 0 : n.Parent) ?? Object;
		class d extends u {}
		Object.defineProperty(d, "name", { value: e });
		function c(f) {
			var g;
			const p = n != null && n.Parent ? $_(d) : this;
			l(p, f);
			const h = p._zod.deferred;
			if (h) {
				for (const y of h) y();
				p._zod.deferred = void 0;
			}
			const m =
				(g = globalThis.__zod_globalConfig) == null ? void 0 : g.postProcessor;
			return m && m(p), p;
		}
		return (
			Object.defineProperty(c, "init", { value: l }),
			Object.defineProperty(c, Symbol.hasInstance, {
				value: (f) => {
					var p, h;
					return n != null && n.Parent && f instanceof n.Parent
						? !0
						: (h =
									(p = f == null ? void 0 : f._zod) == null
										? void 0
										: p.traits) == null
							? void 0
							: h.has(e);
				},
			}),
			Object.defineProperty(c, "name", { value: e }),
			c
		);
	}
	class Wr extends Error {
		constructor() {
			super(
				"Encountered Promise during synchronous parse. Use .parseAsync() instead.",
			);
		}
	}
	class Ep extends Error {
		constructor(t) {
			super(`Encountered unidirectional transform during encode: ${t}`),
				(this.name = "ZodEncodeError");
		}
	}
	(Ip = globalThis).__zod_globalConfig ?? (Ip.__zod_globalConfig = {});
	const ct = globalThis.__zod_globalConfig;
	function At(e) {
		return e && Object.assign(ct, e), ct;
	}
	function I_() {
		const e = this._zod;
		return e.message ?? (e.message = JSON.stringify(e.def, cl, 2)), e.message;
	}
	function z_(e) {
		this._zod.message = e;
	}
	const T_ = { get: I_, set: z_, enumerable: !0, configurable: !0 },
		vl = { value: void 0, enumerable: !1 },
		Ap = new WeakSet([Object.prototype, Error.prototype]),
		E_ = T("$ZodError", (e, t) => {
			(e.name = "$ZodError"),
				(vl.value = t),
				Object.defineProperty(e, "issues", vl),
				(vl.value = void 0),
				Object.defineProperty(e, "message", T_);
			const r = Object.getPrototypeOf(e);
			Ap.has(r) ||
				(Ap.add(r),
				Object.defineProperty(r, "toString", {
					configurable: !0,
					enumerable: !1,
					get() {
						const n = () => this.message;
						return (
							Object.defineProperty(this, "toString", {
								value: n,
								configurable: !0,
								writable: !0,
							}),
							n
						);
					},
					set(n) {
						Object.defineProperty(this, "toString", {
							value: n,
							configurable: !0,
							writable: !0,
						});
					},
				}));
		});
	function A_(e, t, r) {
		return (
			Object.prototype.hasOwnProperty.call(e, t) ||
				(t === "__proto__"
					? Object.defineProperty(e, t, {
							value: r(),
							writable: !0,
							enumerable: !0,
							configurable: !0,
						})
					: (e[t] = r())),
			e[t]
		);
	}
	function P_(e, t = (r) => r.message) {
		const r = {},
			n = [];
		for (const o of e.issues)
			o.path.length > 0 ? A_(r, o.path[0], () => []).push(t(o)) : n.push(t(o));
		return { formErrors: n, fieldErrors: r };
	}
	function R_(e, t = (r) => r.message) {
		const r = { _errors: [] },
			n = (o, i = []) => {
				for (const s of o.issues)
					if (s.code === "invalid_union" && s.errors.length)
						s.errors.map((a) => n({ issues: a }, [...i, ...s.path]));
					else if (s.code === "invalid_key")
						n({ issues: s.issues }, [...i, ...s.path]);
					else if (s.code === "invalid_element")
						n({ issues: s.issues }, [...i, ...s.path]);
					else {
						const a = [...i, ...s.path];
						if (a.length === 0) r._errors.push(t(s));
						else {
							let l = r,
								u = 0;
							for (; u < a.length; ) {
								const d = a[u],
									c = u === a.length - 1;
								if (d === "_errors") {
									c && l._errors.push(t(s)), u++;
									continue;
								}
								Object.prototype.hasOwnProperty.call(l, d) ||
									Object.defineProperty(l, d, {
										value: { _errors: [] },
										enumerable: !0,
										writable: !0,
										configurable: !0,
									});
								const f = l[d];
								c && f._errors.push(t(s)), (l = f), u++;
							}
						}
					}
			};
		return n(e), r;
	}
	function as(e, t) {
		return {
			callee: (t == null ? void 0 : t.callee) ?? e,
			Err: t == null ? void 0 : t.Err,
		};
	}
	const bl = (e) => {
			const t = (r, n, o, i) => {
				const s = o ? { ...o, async: !1 } : { async: !1 },
					a = r._zod.run({ value: n, issues: [] }, s);
				if (a instanceof Promise) throw new Wr();
				if (a.issues.length) {
					const l = new ((i == null ? void 0 : i.Err) ?? e)(
						a.issues.map((u) => sr(u, s, At())),
					);
					throw (bp(l, (i == null ? void 0 : i.callee) ?? t), l);
				}
				return a.value;
			};
			return t;
		},
		wl = (e) => {
			const t = async (r, n, o, i) => {
				const s = o ? { ...o, async: !0 } : { async: !0 };
				let a = r._zod.run({ value: n, issues: [] }, s);
				if ((a instanceof Promise && (a = await a), a.issues.length)) {
					const l = new ((i == null ? void 0 : i.Err) ?? e)(
						a.issues.map((u) => sr(u, s, At())),
					);
					throw (bp(l, (i == null ? void 0 : i.callee) ?? t), l);
				}
				return a.value;
			};
			return t;
		},
		kl = (e) => (t, r, n) => {
			const o = n ? { ...n, async: !1 } : { async: !1 },
				i = t._zod.run({ value: r, issues: [] }, o);
			if (i instanceof Promise) throw new Wr();
			return i.issues.length
				? Pp(e, i.issues, o)
				: { success: !0, data: i.value };
		};
	function Pp(e, t, r) {
		let n;
		return {
			success: !1,
			get error() {
				return (
					n ||
						((n = new e(t.map((o) => sr(o, r, At())))),
						(t = void 0),
						(r = void 0)),
					n
				);
			},
			set error(o) {
				(n = o), (t = void 0), (r = void 0);
			},
		};
	}
	const _l = (e) => async (t, r, n) => {
			const o = n ? { ...n, async: !0 } : { async: !0 };
			let i = t._zod.run({ value: r, issues: [] }, o);
			return (
				i instanceof Promise && (i = await i),
				i.issues.length ? Pp(e, i.issues, o) : { success: !0, data: i.value }
			);
		},
		O_ = Symbol.for("zod.compile.invalid"),
		M_ = Symbol.for("zod.compile.fallback"),
		L_ = (e, t, r) => {
			const n = e._zod.bag.validator;
			if (n !== void 0) {
				if (n(t) !== O_) return !0;
				if (n.definite === !0 && r === void 0) return !1;
			}
			return N_(e, t, r);
		};
	function N_(e, t, r) {
		const n = r
				? { ...r, async: !1, abortEarly: !0 }
				: { async: !1, abortEarly: !0 },
			o = e._zod.bag.fallbackRun;
		let i;
		if (
			(o
				? ((n[M_] = !0), (i = o({ value: t, issues: [] }, n)))
				: (i = e._zod.run({ value: t, issues: [] }, n)),
			i instanceof Promise)
		)
			throw new Wr();
		return i.issues.length === 0;
	}
	const D_ = async (e, t, r) => {
			const n = r
				? { ...r, async: !0, abortEarly: !0 }
				: { async: !0, abortEarly: !0 };
			let o = e._zod.run({ value: t, issues: [] }, n);
			return o instanceof Promise && (o = await o), o.issues.length === 0;
		},
		j_ = (e) => {
			const t = bl(e),
				r = (n, o, i, s) => {
					const a = i
						? { ...i, direction: "backward" }
						: { direction: "backward" };
					return t(n, o, a, as(r, s));
				};
			return r;
		},
		B_ = (e) => {
			const t = bl(e),
				r = (n, o, i, s) => t(n, o, i, as(r, s));
			return r;
		},
		U_ = (e) => {
			const t = wl(e),
				r = async (n, o, i, s) => {
					const a = i
						? { ...i, direction: "backward" }
						: { direction: "backward" };
					return await t(n, o, a, as(r, s));
				};
			return r;
		},
		F_ = (e) => {
			const t = wl(e),
				r = async (n, o, i, s) => await t(n, o, i, as(r, s));
			return r;
		},
		H_ = (e) => (t, r, n) => {
			const o = n ? { ...n, direction: "backward" } : { direction: "backward" };
			return kl(e)(t, r, o);
		},
		V_ = (e) => (t, r, n) => kl(e)(t, r, n),
		Z_ = (e) => async (t, r, n) => {
			const o = n ? { ...n, direction: "backward" } : { direction: "backward" };
			return _l(e)(t, r, o);
		},
		q_ = (e) => async (t, r, n) => _l(e)(t, r, n),
		W_ = /^[cC][0-9a-z]{6,}$/,
		K_ = /^[0-9a-z]+$/,
		J_ = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
		G_ = /^[0-9a-vA-V]{20}$/,
		Y_ = /^[A-Za-z0-9]{27}$/,
		X_ = /^[a-zA-Z0-9_-]{21}$/;
	function Q_(e) {
		return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
	}
	const eS =
			/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
		tS =
			/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
		Rp = (e) =>
			e
				? new RegExp(
						`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
					)
				: /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
		rS =
			/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
		nS =
			"^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
	function oS() {
		return new RegExp(nS, "u");
	}
	const iS =
			/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
		sS =
			/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
		aS =
			/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
		lS =
			/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
		uS =
			/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
		cS = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
		dS = /^https?$/,
		pS = /^\+[1-9]\d{6,14}$/,
		Op =
			"(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
	function fS(e) {
		return new RegExp(`^${e}$`);
	}
	const hS = fS(Op);
	function Sl(e) {
		const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
		return typeof e.precision == "number"
			? e.precision === -1
				? `${t}`
				: e.precision === 0
					? `${t}:[0-5]\\d`
					: `${t}:[0-5]\\d\\.\\d{${e.precision}}`
			: e.seconds
				? `${t}:[0-5]\\d(?:\\.\\d+)?`
				: `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
	}
	function mS(e) {
		return new RegExp(`^${Sl(e)}$`);
	}
	function gS(e) {
		const t = ["Z"];
		e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
		const r = `${Sl({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`,
			n = e.local ? `${r}|${Sl({ precision: e.precision })}` : r;
		return new RegExp(`^${Op}T(?:${n})$`);
	}
	const yS = /^[\s\S]{0,}$/,
		vS = (e) => {
			const t = e
				? `[\\s\\S]{${(e == null ? void 0 : e.minimum) ?? 0},${(e == null ? void 0 : e.maximum) ?? ""}}`
				: "[\\s\\S]*";
			return new RegExp(`^${t}$`);
		},
		Mp = /^-?\d+$/,
		ls = /^-?\d+(?:\.\d+)?$/,
		bS = /^(?:true|false)$/i,
		wS = /^null$/i,
		kS = /^[^A-Z]*$/,
		_S = /^[^a-z]*$/,
		Ye = T("$ZodCheck", (e, t) => {
			var r;
			e._zod ?? (e._zod = {}),
				(e._zod.def = t),
				(r = e._zod).onattach ?? (r.onattach = []);
		}),
		xl = (e) => {
			const t = e.value;
			return !Q0(t) && t.length !== void 0;
		},
		us = { number: "number", bigint: "bigint", object: "date" },
		Lp = T("$ZodCheckLessThan", (e, t) => {
			Ye.init(e, t);
			const r = us[typeof t.value];
			e._zod.check = (n) => {
				(t.inclusive ? n.value <= t.value : n.value < t.value) ||
					n.issues.push({
						origin: us[typeof n.value] ?? r,
						code: "too_big",
						maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
						input: n.value,
						inclusive: t.inclusive,
						inst: e,
						continue: !t.abort,
					});
			};
		}),
		Np = T("$ZodCheckGreaterThan", (e, t) => {
			Ye.init(e, t);
			const r = us[typeof t.value];
			e._zod.check = (n) => {
				(t.inclusive ? n.value >= t.value : n.value > t.value) ||
					n.issues.push({
						origin: us[typeof n.value] ?? r,
						code: "too_small",
						minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
						input: n.value,
						inclusive: t.inclusive,
						inst: e,
						continue: !t.abort,
					});
			};
		}),
		SS = T("$ZodCheckMultipleOf", (e, t) => {
			Ye.init(e, t),
				(e._zod.check = (r) => {
					if (typeof r.value != typeof t.value)
						throw new Error(
							"Cannot mix number and bigint in multiple_of check.",
						);
					(typeof r.value == "bigint"
						? t.value !== BigInt(0) && r.value % t.value === BigInt(0)
						: e_(r.value, t.value) === 0) ||
						r.issues.push({
							origin: typeof r.value,
							code: "not_multiple_of",
							divisor: t.value,
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		xS = T("$ZodCheckNumberFormat", (e, t) => {
			var s;
			Ye.init(e, t), (t.format = t.format || "float64");
			const r = (s = t.format) == null ? void 0 : s.includes("int"),
				n = r ? "int" : "number",
				[o, i] = _p[t.format];
			e._zod.check = (a) => {
				const l = a.value;
				if (r) {
					if (!Number.isInteger(l)) {
						a.issues.push({
							expected: n,
							format: t.format,
							code: "invalid_type",
							continue: !1,
							input: l,
							inst: e,
						});
						return;
					}
					if (!Number.isSafeInteger(l)) {
						l > 0
							? a.issues.push({
									input: l,
									code: "too_big",
									maximum: Number.MAX_SAFE_INTEGER,
									note: "Integers must be within the safe integer range.",
									inst: e,
									origin: n,
									inclusive: !0,
									continue: !t.abort,
								})
							: a.issues.push({
									input: l,
									code: "too_small",
									minimum: Number.MIN_SAFE_INTEGER,
									note: "Integers must be within the safe integer range.",
									inst: e,
									origin: n,
									inclusive: !0,
									continue: !t.abort,
								});
						return;
					}
				}
				l < o &&
					a.issues.push({
						origin: "number",
						input: l,
						code: "too_small",
						minimum: o,
						inclusive: !0,
						inst: e,
						continue: !t.abort,
					}),
					l > i &&
						a.issues.push({
							origin: "number",
							input: l,
							code: "too_big",
							maximum: i,
							inclusive: !0,
							inst: e,
							continue: !t.abort,
						});
			};
		}),
		CS = T("$ZodCheckMaxLength", (e, t) => {
			var r;
			Ye.init(e, t),
				(r = e._zod.def).when ?? (r.when = xl),
				(e._zod.check = (n) => {
					const o = n.value,
						i = o.length;
					if ((typeof o == "string" && i > t.maximum ? fl(o) : i) <= t.maximum)
						return;
					const a = hl(o);
					n.issues.push({
						origin: a,
						code: "too_big",
						maximum: t.maximum,
						inclusive: !0,
						input: o,
						inst: e,
						continue: !t.abort,
					});
				});
		}),
		$S = T("$ZodCheckMinLength", (e, t) => {
			var r;
			Ye.init(e, t),
				(r = e._zod.def).when ?? (r.when = xl),
				(e._zod.check = (n) => {
					const o = n.value,
						i = o.length;
					if (
						(typeof o == "string" && i >= t.minimum && i < t.minimum * 2
							? fl(o)
							: i) >= t.minimum
					)
						return;
					const a = hl(o);
					n.issues.push({
						origin: a,
						code: "too_small",
						minimum: t.minimum,
						inclusive: !0,
						input: o,
						inst: e,
						continue: !t.abort,
					});
				});
		}),
		IS = T("$ZodCheckLengthEquals", (e, t) => {
			var r;
			Ye.init(e, t),
				(r = e._zod.def).when ?? (r.when = xl),
				(e._zod.check = (n) => {
					const o = n.value,
						i = o.length,
						s =
							typeof o == "string" && i >= t.length && i <= t.length * 2
								? fl(o)
								: i;
					if (s === t.length) return;
					const a = hl(o),
						l = s > t.length;
					n.issues.push({
						origin: a,
						...(l
							? { code: "too_big", maximum: t.length }
							: { code: "too_small", minimum: t.length }),
						inclusive: !0,
						exact: !0,
						input: n.value,
						inst: e,
						continue: !t.abort,
					});
				});
		}),
		cs = T("$ZodCheckStringFormat", (e, t) => {
			var r, n;
			Ye.init(e, t),
				t.pattern
					? ((r = e._zod).check ??
						(r.check = (o) => {
							(t.pattern.lastIndex = 0),
								!t.pattern.test(o.value) &&
									o.issues.push({
										origin: "string",
										code: "invalid_format",
										format: t.format,
										input: o.value,
										...(t.pattern ? { pattern: t.pattern.toString() } : {}),
										inst: e,
										continue: !t.abort,
									});
						}))
					: ((n = e._zod).check ?? (n.check = () => {}));
		}),
		zS = T("$ZodCheckRegex", (e, t) => {
			cs.init(e, t),
				(e._zod.check = (r) => {
					(t.pattern.lastIndex = 0),
						!t.pattern.test(r.value) &&
							r.issues.push({
								origin: "string",
								code: "invalid_format",
								format: "regex",
								input: r.value,
								pattern: t.pattern.toString(),
								inst: e,
								continue: !t.abort,
							});
				});
		}),
		TS = T("$ZodCheckLowerCase", (e, t) => {
			t.pattern ?? (t.pattern = kS), cs.init(e, t);
		}),
		ES = T("$ZodCheckUpperCase", (e, t) => {
			t.pattern ?? (t.pattern = _S), cs.init(e, t);
		}),
		AS = T("$ZodCheckIncludes", (e, t) => {
			Ye.init(e, t);
			const r = qr(t.includes),
				n = new RegExp(
					typeof t.position == "number" ? `^.{${t.position},}${r}` : r,
				);
			(t.pattern = n),
				(e._zod.check = (o) => {
					o.value.includes(t.includes, t.position) ||
						o.issues.push({
							origin: "string",
							code: "invalid_format",
							format: "includes",
							includes: t.includes,
							input: o.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		PS = T("$ZodCheckStartsWith", (e, t) => {
			Ye.init(e, t);
			const r = new RegExp(`^${qr(t.prefix)}.*`);
			t.pattern ?? (t.pattern = r),
				(e._zod.check = (n) => {
					n.value.startsWith(t.prefix) ||
						n.issues.push({
							origin: "string",
							code: "invalid_format",
							format: "starts_with",
							prefix: t.prefix,
							input: n.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		RS = T("$ZodCheckEndsWith", (e, t) => {
			Ye.init(e, t);
			const r = new RegExp(`.*${qr(t.suffix)}$`);
			t.pattern ?? (t.pattern = r),
				(e._zod.check = (n) => {
					n.value.endsWith(t.suffix) ||
						n.issues.push({
							origin: "string",
							code: "invalid_format",
							format: "ends_with",
							suffix: t.suffix,
							input: n.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		OS = T("$ZodCheckOverwrite", (e, t) => {
			Ye.init(e, t),
				(e._zod.check = (r) => {
					r.value = t.tx(r.value);
				});
		});
	class MS {
		constructor(t = [], r = {}) {
			(this.content = []),
				(this.indent = 0),
				(this.args = t),
				(this.closed = r);
		}
		indented(t) {
			this.indent += 1;
			try {
				t(this);
			} finally {
				this.indent -= 1;
			}
		}
		write(t) {
			if (typeof t == "function") {
				t(this, { execution: "sync" }), t(this, { execution: "async" });
				return;
			}
			const n = t
					.split(`
`)
					.filter((s) => s),
				o = Math.min(...n.map((s) => s.length - s.trimStart().length)),
				i = n
					.map((s) => s.slice(o))
					.map((s) => " ".repeat(this.indent * 2) + s);
			for (const s of i) this.content.push(s);
		}
		compile() {
			const t = Function,
				r = (this == null ? void 0 : this.content) ?? [""];
			return new t(
				...Object.keys(this.closed),
				`return function (${this.args.join(", ")}) {
${r.join(`
`)}
};`,
			)(...Object.values(this.closed));
		}
	}
	const LS = { major: 4, minor: 6, patch: 7 },
		ge = T(
			"$ZodType",
			(e, t) => {
				var i;
				var r;
				e ?? (e = {}),
					(e._zod.def = t),
					(e._zod.bag = e._zod.bag || {}),
					(e._zod.version = LS);
				const n = e._zod.def.checks,
					o = e._zod.traits.has("$ZodCheck")
						? [e, ...(n ?? [])]
						: n != null && n.length
							? [...n]
							: [];
				for (const s of o) for (const a of s._zod.onattach) a(e);
				if (o.length === 0)
					(r = e._zod).deferred ?? (r.deferred = []),
						(i = e._zod.deferred) == null ||
							i.push(() => {
								e._zod.run = e._zod.parse;
							});
				else {
					const s = (l, u, d) => {
							if (l.memo) return l;
							let c = wt(l),
								f;
							for (const p of u) {
								if (p._zod.def.when) {
									if (g_(l) || !p._zod.def.when(l)) continue;
								} else if (c) continue;
								const h = l.issues.length,
									m = p._zod.check(l);
								if (
									m instanceof Promise &&
									(d == null ? void 0 : d.async) === !1
								)
									throw new Wr();
								if (f || m instanceof Promise)
									f = (f ?? Promise.resolve()).then(async () => {
										await m,
											l.issues.length !== h &&
												(pl(l.issues, h, e), c || (c = wt(l, h)));
									});
								else {
									if (l.issues.length === h) continue;
									pl(l.issues, h, e), c || (c = wt(l, h));
								}
							}
							return f ? f.then(() => l) : l;
						},
						a = (l, u, d) => {
							if (wt(l)) return (l.aborted = !0), l;
							const c = s(u, o, d);
							if (c instanceof Promise) {
								if (d.async === !1) throw new Wr();
								return c.then((f) => e._zod.parse(f, d));
							}
							return e._zod.parse(c, d);
						};
					e._zod.run = (l, u) => {
						if (u.skipChecks) return e._zod.parse(l, u);
						if (u.direction === "backward") {
							const c = e._zod.parse(
								{ value: l.value, issues: [] },
								{ ...u, skipChecks: !0 },
							);
							return c instanceof Promise
								? c.then((f) => a(f, l, u))
								: a(c, l, u);
						}
						const d = e._zod.parse(l, u);
						if (d instanceof Promise) {
							if (u.async === !1) throw new Wr();
							return d.then((c) => s(c, o, u));
						}
						return s(d, o, u);
					};
				}
			},
			{
				get "~standard"() {
					return $p(this, "~standard", jp(this));
				},
				set "~standard"(e) {
					ar(this, "~standard", e);
				},
			},
		),
		Dp = (e, t) =>
			e.issues.length
				? { issues: e.issues.map((r) => sr(r, t, At())) }
				: { value: e.value };
	async function NS(e, t) {
		const r = { async: !0 };
		return Dp(await e._zod.run({ value: t, issues: [] }, r), r);
	}
	function jp(e) {
		return {
			validate: (t) => {
				const r = { async: !1 };
				try {
					const n = e._zod.run({ value: t, issues: [] }, r);
					if (!(n instanceof Promise)) return Dp(n, r);
				} catch {}
				return NS(e, t);
			},
			vendor: "zod",
			version: 1,
		};
	}
	const ds = T("$ZodString", (e, t) => {
			ge.init(e, t),
				(e._zod.pattern = t.pattern ?? yS),
				(e._zod.parse = (r, n) => {
					if (t.coerce)
						try {
							r.value = String(r.value);
						} catch {}
					return (
						typeof r.value == "string" ||
							r.issues.push({
								expected: "string",
								code: "invalid_type",
								input: r.value,
								inst: e,
							}),
						r
					);
				});
		}),
		Ce = T("$ZodStringFormat", (e, t) => {
			cs.init(e, t), ds.init(e, t);
		}),
		DS = T("$ZodGUID", (e, t) => {
			t.pattern ?? (t.pattern = tS), Ce.init(e, t);
		}),
		jS = T("$ZodUUID", (e, t) => {
			if (t.version) {
				const n = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
					t.version
				];
				if (n === void 0)
					throw new Error(`Invalid UUID version: "${t.version}"`);
				t.pattern ?? (t.pattern = Rp(n));
			} else t.pattern ?? (t.pattern = Rp());
			Ce.init(e, t);
		}),
		BS = T("$ZodEmail", (e, t) => {
			t.pattern ?? (t.pattern = rS), Ce.init(e, t);
		}),
		Bp = 1,
		ps = 2;
	function Up(e) {
		try {
			return typeof URL < "u" && typeof URL.canParse == "function"
				? URL.canParse(e)
				: (new URL(e), !0);
		} catch {
			return !1;
		}
	}
	function US(e, t) {
		return !("normalize" in t) && !("hostname" in t) && !("protocol" in t)
			? Up(e) || ps
			: FS(e, t);
	}
	function FS(e, t) {
		var r;
		if (
			!t.normalize &&
			((r = t.protocol) == null ? void 0 : r.source) === dS.source &&
			!/^https?:\/\//i.test(e)
		)
			return Bp;
		try {
			if (typeof URL < "u") {
				const n = URL;
				if (typeof n.parse == "function") return n.parse(e) ?? ps;
			}
			return new URL(e);
		} catch {
			return ps;
		}
	}
	const HS = /[\t\n\r]/g;
	function Fp(e) {
		return e.replace(HS, "");
	}
	function VS(e, t) {
		return (t.lastIndex = 0), t.test(e.hostname);
	}
	function ZS(e, t) {
		return (
			(t.lastIndex = 0),
			t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol)
		);
	}
	const qS = T("$ZodURL", (e, t) => {
			Ce.init(e, t),
				(e._zod.check = (r) => {
					try {
						const n = r.value.trim(),
							o = US(n, t);
						if (o === Bp) {
							r.issues.push({
								code: "invalid_format",
								format: "url",
								note: "Invalid URL format",
								input: r.value,
								inst: e,
								continue: !t.abort,
							});
							return;
						}
						if (o === ps) {
							r.issues.push({
								code: "invalid_format",
								format: "url",
								input: r.value,
								inst: e,
								continue: !t.abort,
							});
							return;
						}
						if (o === !0) {
							r.value = Fp(n);
							return;
						}
						t.hostname &&
							!VS(o, t.hostname) &&
							r.issues.push({
								code: "invalid_format",
								format: "url",
								note: "Invalid hostname",
								pattern: t.hostname.source,
								input: r.value,
								inst: e,
								continue: !t.abort,
							}),
							t.protocol &&
								!ZS(o, t.protocol) &&
								r.issues.push({
									code: "invalid_format",
									format: "url",
									note: "Invalid protocol",
									pattern: t.protocol.source,
									input: r.value,
									inst: e,
									continue: !t.abort,
								}),
							(r.value = t.normalize ? o.href : Fp(n));
						return;
					} catch {
						r.issues.push({
							code: "invalid_format",
							format: "url",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
					}
				});
		}),
		WS = T("$ZodEmoji", (e, t) => {
			t.pattern ?? (t.pattern = oS()), Ce.init(e, t);
		}),
		KS = T("$ZodNanoID", (e, t) => {
			if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
				throw new Error(`Invalid nanoid length: ${t.length}`);
			t.pattern ?? (t.pattern = t.length === void 0 ? X_ : Q_(t.length)),
				Ce.init(e, t);
		}),
		JS = T("$ZodCUID", (e, t) => {
			t.pattern ?? (t.pattern = W_), Ce.init(e, t);
		}),
		GS = T("$ZodCUID2", (e, t) => {
			t.pattern ?? (t.pattern = K_), Ce.init(e, t);
		}),
		YS = T("$ZodULID", (e, t) => {
			t.pattern ?? (t.pattern = J_), Ce.init(e, t);
		}),
		XS = T("$ZodXID", (e, t) => {
			t.pattern ?? (t.pattern = G_), Ce.init(e, t);
		}),
		QS = T("$ZodKSUID", (e, t) => {
			t.pattern ?? (t.pattern = Y_), Ce.init(e, t);
		}),
		ex = T("$ZodISODateTime", (e, t) => {
			t.pattern ?? (t.pattern = gS(t)), Ce.init(e, t);
		}),
		tx = T("$ZodISODate", (e, t) => {
			t.pattern ?? (t.pattern = hS), Ce.init(e, t);
		}),
		rx = T("$ZodISOTime", (e, t) => {
			t.pattern ?? (t.pattern = mS(t)), Ce.init(e, t);
		}),
		nx = T("$ZodISODuration", (e, t) => {
			t.pattern ?? (t.pattern = eS), Ce.init(e, t);
		}),
		ox = T("$ZodIPv4", (e, t) => {
			t.pattern ?? (t.pattern = iS), Ce.init(e, t);
		}),
		ix = /^[0-9a-fA-F:.]+$/;
	function Hp(e) {
		return ix.test(e) ? Up(`http://[${e}]`) : !1;
	}
	const sx = T("$ZodIPv6", (e, t) => {
			t.pattern ?? (t.pattern = sS),
				Ce.init(e, t),
				(e._zod.check = (r) => {
					Hp(r.value) ||
						r.issues.push({
							code: "invalid_format",
							format: "ipv6",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		ax = T("$ZodCIDRv4", (e, t) => {
			t.pattern ?? (t.pattern = aS), Ce.init(e, t);
		});
	function lx(e) {
		const t = e.split("/");
		if (t.length !== 2) return !1;
		const [r, n] = t;
		if (!n) return !1;
		const o = Number(n);
		return `${o}` !== n || o < 0 || o > 128 ? !1 : Hp(r);
	}
	const ux = T("$ZodCIDRv6", (e, t) => {
		t.pattern ?? (t.pattern = lS),
			Ce.init(e, t),
			(e._zod.check = (r) => {
				lx(r.value) ||
					r.issues.push({
						code: "invalid_format",
						format: "cidrv6",
						input: r.value,
						inst: e,
						continue: !t.abort,
					});
			});
	});
	function Vp(e) {
		if (e === "") return !0;
		if (/\s/.test(e) || e.length % 4 !== 0) return !1;
		try {
			return atob(e), !0;
		} catch {
			return !1;
		}
	}
	const Zp = /^[0-9a-zA-Z+/]*={0,2}$/,
		cx = T("$ZodBase64", (e, t) => {
			t.pattern ?? (t.pattern = Zp),
				Ce.init(e, t),
				(e._zod.check = (r) => {
					Vp(r.value) ||
						r.issues.push({
							code: "invalid_format",
							format: "base64",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		Cl = /^[A-Za-z0-9_-]*$/;
	function dx(e) {
		if (!Cl.test(e)) return !1;
		const t = e.replace(/[-_]/g, (n) => (n === "-" ? "+" : "/")),
			r = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
		return Vp(r);
	}
	const px = T("$ZodBase64URL", (e, t) => {
			t.pattern ?? (t.pattern = Cl),
				Ce.init(e, t),
				(e._zod.check = (r) => {
					dx(r.value) ||
						r.issues.push({
							code: "invalid_format",
							format: "base64url",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		fx = T("$ZodE164", (e, t) => {
			t.pattern ?? (t.pattern = pS), Ce.init(e, t);
		});
	function hx(e, t = null) {
		try {
			const r = e.split(".");
			if (r.length !== 3) return !1;
			const [n] = r;
			if (!n) return !1;
			const o = JSON.parse(atob(n));
			return !(
				("typ" in o && (o == null ? void 0 : o.typ) !== "JWT") ||
				!o.alg ||
				(t && (!("alg" in o) || o.alg !== t))
			);
		} catch {
			return !1;
		}
	}
	const mx = T("$ZodJWT", (e, t) => {
			Ce.init(e, t),
				(e._zod.check = (r) => {
					hx(r.value, t.alg) ||
						r.issues.push({
							code: "invalid_format",
							format: "jwt",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		qp = T("$ZodNumber", (e, t) => {
			ge.init(e, t),
				(e._zod.pattern = ls),
				(e._zod.parse = (r, n) => {
					if (t.coerce)
						try {
							r.value = Number(r.value);
						} catch {}
					const o = r.value;
					if (typeof o == "number" && !Number.isNaN(o) && Number.isFinite(o))
						return r;
					const i =
						typeof o == "number"
							? Number.isNaN(o)
								? "NaN"
								: Number.isFinite(o)
									? void 0
									: String(o)
							: void 0;
					return (
						r.issues.push({
							expected: "number",
							code: "invalid_type",
							input: o,
							inst: e,
							...(i ? { received: i } : {}),
						}),
						r
					);
				});
		}),
		gx = T("$ZodNumberFormat", (e, t) => {
			xS.init(e, t), qp.init(e, t);
		}),
		Wp = T("$ZodBoolean", (e, t) => {
			ge.init(e, t),
				(e._zod.pattern = bS),
				(e._zod.parse = (r, n) => {
					if (t.coerce)
						try {
							r.value = !!r.value;
						} catch {}
					const o = r.value;
					return (
						typeof o == "boolean" ||
							r.issues.push({
								expected: "boolean",
								code: "invalid_type",
								input: o,
								inst: e,
							}),
						r
					);
				});
		}),
		yx = T("$ZodNull", (e, t) => {
			ge.init(e, t),
				(e._zod.pattern = wS),
				(e._zod.values = new Set([null])),
				(e._zod.parse = (r, n) => {
					const o = r.value;
					return (
						o === null ||
							r.issues.push({
								expected: "null",
								code: "invalid_type",
								input: o,
								inst: e,
							}),
						r
					);
				});
		}),
		vx = T("$ZodAny", (e, t) => {
			ge.init(e, t), (e._zod.parse = (r) => r);
		}),
		bx = T("$ZodUnknown", (e, t) => {
			ge.init(e, t), (e._zod.parse = (r) => r);
		}),
		wx = T("$ZodNever", (e, t) => {
			ge.init(e, t),
				(e._zod.parse = (r, n) => (
					r.issues.push({
						expected: "never",
						code: "invalid_type",
						input: r.value,
						inst: e,
					}),
					r
				));
		}),
		kx = T("$ZodDate", (e, t) => {
			ge.init(e, t),
				(e._zod.parse = (r, n) => {
					if (t.coerce)
						try {
							r.value = new Date(r.value);
						} catch {}
					const o = r.value,
						i = o instanceof Date;
					return (
						(i && !Number.isNaN(o.getTime())) ||
							r.issues.push({
								expected: "date",
								code: "invalid_type",
								input: o,
								...(i ? { received: "Invalid Date" } : {}),
								inst: e,
							}),
						r
					);
				});
		});
	function _x(e, t) {
		const r = Cp(e._zod.def.checks);
		if (!r.length) return;
		const n = Math.min(...r.map((i) => i[0])),
			o = e._zod.parse;
		e._zod.parse = (i, s) => {
			const a = t(i.value);
			if (
				a > n &&
				!(s != null && s.skipChecks) &&
				(s == null ? void 0 : s.direction) !== "backward"
			) {
				for (const [l, u] of Cp(e._zod.def.checks))
					if (a > l && u._zod.def.when(i)) {
						const d = i.issues.length;
						return (
							u._zod.check(i),
							(i.issues[d].continue = !1),
							pl(i.issues, d, e),
							i
						);
					}
			}
			return o(i, s);
		};
	}
	const Sx = (e) => (Array.isArray(e) ? e.length : -1);
	function Kp(e, t, r) {
		e.issues.length && t.issues.push(...ir(r, e.issues)),
			(t.value[r] = e.value);
	}
	const xx = T("$ZodArray", (e, t) => {
		ge.init(e, t);
		const r = ct.memoizer;
		r == null || r.attach(e),
			(e._zod.parse = (n, o) => {
				const i = n.value;
				if (!Array.isArray(i))
					return (
						n.issues.push({
							expected: "array",
							code: "invalid_type",
							input: i,
							inst: e,
						}),
						n
					);
				n.value = r ? r.alloc(e, n, Array(i.length), o) : Array(i.length);
				const s = [],
					a = o == null ? void 0 : o.abortEarly;
				for (let l = 0; l < i.length; l++) {
					const u = i[l],
						d = t.element._zod.run({ value: u, issues: [] }, o);
					if (d instanceof Promise) s.push(d.then((c) => Kp(c, n, l)));
					else if ((Kp(d, n, l), a && d.issues.length !== 0 && wt(d))) break;
				}
				return s.length ? Promise.all(s).then(() => n) : n;
			}),
			_x(e, Sx);
	});
	function fs(e, t, r, n, o, i) {
		const s = r in n,
			a = i === "optional";
		if (!(!s && a && o === "optional")) {
			if (e.issues.length) {
				if (o !== void 0 && a && !s) return;
				t.issues.push(...ir(r, e.issues));
			}
			if (!s && o === void 0) {
				e.issues.length ||
					t.issues.push({
						code: "invalid_type",
						expected: "nonoptional",
						input: void 0,
						path: [r],
					});
				return;
			}
			e.value === void 0
				? (s || (o === "defaulted" && !a)) && (t.value[r] = void 0)
				: (t.value[r] = e.value);
		}
	}
	const Cx = [];
	function Jp(e) {
		var s, a, l, u;
		const t = Object.keys(e.shape),
			r = Object.getOwnPropertySymbols(e.shape),
			n = r.length ? r : Cx,
			o = n.length ? [...t, ...n] : t;
		for (const d of o)
			if (
				!(
					(u =
						(l =
							(a = (s = e.shape) == null ? void 0 : s[d]) == null
								? void 0
								: a._zod) == null
							? void 0
							: l.traits) != null && u.has("$ZodType")
				)
			)
				throw new Error(
					`Invalid element at key "${String(d)}": expected a Zod schema`,
				);
		const i = l_(e.shape);
		return {
			...e,
			allKeys: o,
			symbolKeys: n,
			keySet: new Set(t),
			numKeys: t.length,
			optionalKeys: new Set(i),
		};
	}
	function Gp(e, t, r, n, o, i, s) {
		const a = [],
			l = o.keySet,
			u = o.catchall._zod,
			d = u.def.type,
			c = u.optin,
			f = u.optout;
		let p = 0;
		for (const h in t) {
			if (s && r.issues.length !== p) {
				if (wt(r, p)) break;
				p = r.issues.length;
			}
			if (l.has(h)) continue;
			if (h === "__proto__") {
				d === "never" && a.push(h);
				continue;
			}
			if (d === "never") {
				a.push(h);
				continue;
			}
			const m = u.run({ value: t[h], issues: [] }, n);
			m instanceof Promise
				? e.push(m.then((g) => fs(g, r, h, t, c, f)))
				: fs(m, r, h, t, c, f);
		}
		return (
			a.length &&
				r.issues.push({
					code: "unrecognized_keys",
					keys: a,
					input: t,
					inst: i,
					continue: !0,
				}),
			e.length ? Promise.all(e).then(() => r) : r
		);
	}
	const $x = T("$ZodObject", (e, t) => {
			ge.init(e, t);
			const r = Object.getOwnPropertyDescriptor(t, "shape"),
				n = r != null && r.get ? r.get.raw : (t.shape ?? {});
			if (n) {
				const u = () => {
					const d = { ...n };
					return (
						Object.defineProperty(t, "shape", { value: d }), (u.raw = d), d
					);
				};
				(u.raw = n), Object.defineProperty(t, "shape", { get: u });
			}
			const o = is(() => Jp(t));
			ce(e, "propValues", (u) => {
				const d = u.def.shape,
					c = {};
				for (const f in d) {
					const p = d[f]._zod;
					if (p.values) {
						Object.prototype.hasOwnProperty.call(c, f) || Ht(c, f, new Set());
						for (const h of p.values) c[f].add(h);
						p.optin !== void 0 && c[f].add(void 0);
					}
				}
				return c;
			});
			const i = Do,
				s = t.catchall;
			let a;
			const l = ct.memoizer;
			l == null || l.attach(e),
				(e._zod.parse = (u, d) => {
					a ?? (a = o.value);
					const c = u.value;
					if (!i(c))
						return (
							u.issues.push({
								expected: "object",
								code: "invalid_type",
								input: c,
								inst: e,
							}),
							u
						);
					u.value = l ? l.alloc(e, u, {}, d) : {};
					const f = [],
						p = a.shape,
						h = d == null ? void 0 : d.abortEarly;
					let m = u.issues.length;
					for (const g of a.allKeys) {
						if (h && u.issues.length !== m) {
							if (wt(u, m)) break;
							m = u.issues.length;
						}
						if (g === "__proto__") continue;
						const y = p[g],
							b = y._zod.optin,
							w = y._zod.optout,
							k = y._zod.run({ value: c[g], issues: [] }, d);
						k instanceof Promise
							? f.push(k.then((x) => fs(x, u, g, c, b, w)))
							: fs(k, u, g, c, b, w);
					}
					return s
						? Gp(f, c, u, d, o.value, e, h === !0)
						: f.length
							? Promise.all(f).then(() => u)
							: u;
				});
		}),
		Ix = T("$ZodObjectJIT", (e, t) => {
			$x.init(e, t);
			const r = e._zod.parse,
				n = is(() => Jp(t)),
				o = ct.memoizer,
				i = (p) => {
					var x, L;
					const h = n.value,
						m = h.symbolKeys,
						g = new MS(["payload", "ctx"], {
							shape: p,
							inst: e,
							memo: o,
							syms: m,
						}),
						y = (A) =>
							`shape[${A}]._zod.run({ value: input[${A}], issues: [] }, ctx)`,
						b = (A, N) => `
          let ${A}_ab = false;
          for (let i = 0; i < ${A}.issues.length; i++) {
            const iss = ${A}.issues[i];
            iss.path = iss.path ? [${N}, ...iss.path] : [${N}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${A}_ab = true;
          }
          if (${A}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
					g.write("const input = payload.value;");
					const w = Object.create(null);
					let k = 0;
					for (const A of h.allKeys) w[A] = `key_${k++}`;
					g.write(
						o
							? "const newResult = memo.alloc(inst, payload, {}, ctx);"
							: "const newResult = {};",
					);
					for (const A of h.allKeys) {
						if (A === "__proto__") continue;
						const N = w[A],
							C = typeof A == "symbol" ? `syms[${m.indexOf(A)}]` : n_(A),
							$ = `${C} in input`,
							S = p[A],
							z = (x = S == null ? void 0 : S._zod) == null ? void 0 : x.optin,
							j = z !== void 0,
							te =
								((L = S == null ? void 0 : S._zod) == null
									? void 0
									: L.optout) === "optional";
						if ((g.write(`const ${N} = ${y(C)};`), j && te)) {
							const re =
								z === "optional"
									? `${N}_present`
									: `${N}.value !== undefined || ${N}_present`;
							g.write(`
        const ${N}_present = ${$};
        if (!${N}.issues.length || ${N}_present) {
          if (${N}.issues.length) {${b(N, C)}
          }

          if (${re}) {
            newResult[${C}] = ${N}.value;
          }
        }

      `);
						} else
							j
								? (g.write(`
        if (${N}.issues.length) {${b(N, C)}
        }
      `),
									z === "defaulted"
										? g.write(`newResult[${C}] = ${N}.value;`)
										: g.write(`
        if (${N}.value !== undefined || ${$}) {
          newResult[${C}] = ${N}.value;
        }
      `))
								: g.write(`
        const ${N}_present = ${$};
        if (${N}.issues.length) {${b(N, C)}
        }
        if (!${N}_present && !${N}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${C}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${N}_present) {
          newResult[${C}] = ${N}.value;
        }

      `);
					}
					return (
						g.write("payload.value = newResult;"),
						g.write("return payload;"),
						g.compile()
					);
				};
			let s;
			const a = Do,
				l = !ct.jitless,
				d = l && i_.value,
				c = t.catchall;
			let f;
			e._zod.parse = (p, h) => {
				f ?? (f = n.value);
				const m = p.value;
				return a(m)
					? l && d && (h == null ? void 0 : h.async) === !1 && h.jitless !== !0
						? (s || (s = i(t.shape)),
							(p = s(p, h)),
							c
								? Gp(
										[],
										m,
										p,
										h,
										f,
										e,
										(h == null ? void 0 : h.abortEarly) === !0,
									)
								: p)
						: r(p, h)
					: (p.issues.push({
							expected: "object",
							code: "invalid_type",
							input: m,
							inst: e,
						}),
						p);
			};
		});
	function Yp(e, t, r, n) {
		for (const i of e) if (i.issues.length === 0) return (t.value = i.value), t;
		const o = e.filter((i) => !wt(i));
		return o.length === 1
			? ((t.value = o[0].value), o[0])
			: (t.issues.push({
					code: "invalid_union",
					input: t.value,
					inst: r,
					errors: e.map((i) => i.issues.map((s) => sr(s, n, At()))),
				}),
				t);
	}
	const Xp = T("$ZodUnion", (e, t) => {
		ge.init(e, t),
			ce(e, "optin", (n) =>
				n.def.options.some((o) => o._zod.optin === "defaulted")
					? "defaulted"
					: n.def.options.some((o) => o._zod.optin !== void 0)
						? "optional"
						: void 0,
			),
			ce(e, "optout", (n) =>
				n.def.options.some((o) => o._zod.optout === "optional")
					? "optional"
					: void 0,
			),
			ce(e, "values", (n) => {
				if (n.def.options.every((o) => o._zod.values))
					return new Set(
						n.def.options.flatMap((o) => Array.from(o._zod.values)),
					);
			}),
			ce(e, "pattern", (n) => {
				if (n.def.options.every((o) => o._zod.pattern)) {
					const o = n.def.options.map((i) => i._zod.pattern);
					return new RegExp(`^(${o.map((i) => Vr(i.source)).join("|")})$`);
				}
			});
		const r = t.options.length === 1 ? t.options[0]._zod.run : null;
		e._zod.parse = (n, o) => {
			if (r) return r(n, o);
			let i = !1;
			const s = [];
			for (const a of t.options) {
				const l = a._zod.run({ value: n.value, issues: [] }, o);
				if (l instanceof Promise) s.push(l), (i = !0);
				else {
					if (l.issues.length === 0) return l;
					s.push(l);
				}
			}
			return i ? Promise.all(s).then((a) => Yp(a, n, e, o)) : Yp(s, n, e, o);
		};
	});
	function zx(e) {
		var r;
		const t = new Map();
		for (const n of e.options) {
			const o = (r = n._zod.propValues) == null ? void 0 : r[e.discriminator];
			if (!o || o.size === 0)
				throw new Error(
					`Invalid discriminated union option at index "${e.options.indexOf(n)}"`,
				);
			for (const i of o)
				if (t.has(i)) {
					if (i !== void 0)
						throw new Error(`Duplicate discriminator value "${String(i)}"`);
					t.set(i, null);
				} else t.set(i, n);
		}
		return t;
	}
	const Tx = T("$ZodDiscriminatedUnion", (e, t) => {
			(t.inclusive = !1), Xp.init(e, t);
			const r = e._zod.parse;
			ce(e, "propValues", (o) => {
				var a, l;
				const i = {};
				let s = 0;
				for (const u of o.def.options) {
					const d = u._zod.propValues;
					if (!d || Object.keys(d).length === 0)
						throw new Error(
							`Invalid discriminated union option at index "${o.def.options.indexOf(u)}"`,
						);
					(a = d[o.def.discriminator]) != null && a.has(void 0) && s++;
					for (const [c, f] of Object.entries(d)) {
						Object.prototype.hasOwnProperty.call(i, c) || Ht(i, c, new Set());
						for (const p of f) i[c].add(p);
					}
				}
				return (
					!o.def.unionFallback &&
						s > 1 &&
						((l = i[o.def.discriminator]) == null || l.delete(void 0)),
					i
				);
			}),
				t.options.forEach((o, i) => {
					const s = dl(o._zod.def);
					if (s && !Object.prototype.hasOwnProperty.call(s, t.discriminator))
						throw new Error(
							`Invalid discriminated union option at index "${i}"`,
						);
				});
			const n = is(() => zx(t));
			e._zod.parse = (o, i) => {
				const s = o.value;
				if (!Do(s))
					return (
						o.issues.push({
							code: "invalid_type",
							expected: "object",
							input: s,
							inst: e,
						}),
						o
					);
				const a = s == null ? void 0 : s[t.discriminator],
					l = n.value.get(a);
				return l && (a !== void 0 || i.direction !== "backward")
					? l._zod.run(o, i)
					: t.unionFallback || i.direction === "backward"
						? r(o, i)
						: (o.issues.push({
								code: "invalid_union",
								errors: [],
								note: "No matching discriminator",
								discriminator: t.discriminator,
								options: Array.from(n.value.keys()).filter(
									(u) => n.value.get(u) !== null,
								),
								input: s,
								path: [t.discriminator],
								inst: e,
							}),
							o);
			};
		}),
		Ex = T("$ZodIntersection", (e, t) => {
			ge.init(e, t),
				(e._zod.parse = (r, n) => {
					const o = r.value,
						i = t.left._zod.run({ value: o, issues: [] }, n),
						s = t.right._zod.run({ value: o, issues: [] }, n);
					return i instanceof Promise || s instanceof Promise
						? Promise.all([i, s]).then(([l, u]) => Qp(r, l, u))
						: Qp(r, i, s);
				});
		});
	function $l(e, t) {
		if (e === t) return { valid: !0, data: e };
		if (e instanceof Date && t instanceof Date && +e == +t)
			return { valid: !0, data: e };
		if (jn(e) && jn(t)) {
			const r = Object.keys(t),
				n = Object.keys(e).filter((i) => r.indexOf(i) !== -1),
				o = { ...e, ...t };
			Object.prototype.hasOwnProperty.call(o, "__proto__") &&
				delete o.__proto__;
			for (const i of n) {
				if (i === "__proto__") continue;
				const s = $l(e[i], t[i]);
				if (!s.valid)
					return { valid: !1, mergeErrorPath: [i, ...s.mergeErrorPath] };
				o[i] = s.data;
			}
			return { valid: !0, data: o };
		}
		if (Array.isArray(e) && Array.isArray(t)) {
			if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
			const r = [];
			for (let n = 0; n < e.length; n++) {
				const o = e[n],
					i = t[n],
					s = $l(o, i);
				if (!s.valid)
					return { valid: !1, mergeErrorPath: [n, ...s.mergeErrorPath] };
				r.push(s.data);
			}
			return { valid: !0, data: r };
		}
		return { valid: !1, mergeErrorPath: [] };
	}
	function Qp(e, t, r) {
		const n = new Map();
		let o;
		const i = new Map(),
			s = (u, d) => {
				var f, p;
				let c;
				if (
					u.code === "unrecognized_keys" &&
					!((f = u.path) != null && f.length)
				)
					o ?? (o = u), (c = u.keys);
				else if (
					u.code === "invalid_key" &&
					u.origin === "record" &&
					((p = u.path) == null ? void 0 : p.length) === 1
				) {
					const h = String(u.path[0]);
					i.has(h) || i.set(h, u), (c = [h]);
				} else return !1;
				for (const h of c) n.has(h) || n.set(h, {}), (n.get(h)[d] = !0);
				return !0;
			};
		for (const u of t.issues) s(u, "l") || e.issues.push(u);
		for (const u of r.issues) s(u, "r") || e.issues.push(u);
		const a = [...n].filter(([, u]) => u.l && u.r).map(([u]) => u);
		if (a.length) {
			const u = o ? a.filter((d) => o.keys.includes(d)) : [];
			u.length && e.issues.push({ ...o, keys: u });
			for (const d of a) !u.includes(d) && i.has(d) && e.issues.push(i.get(d));
		}
		const l = $l(t.value, r.value);
		if (!l.valid) {
			if (wt(e)) return e;
			throw new Error(
				`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`,
			);
		}
		return (e.value = l.data), e;
	}
	const Ax = T("$ZodTuple", (e, t) => {
		ge.init(e, t);
		const r = t.items,
			n = ct.memoizer;
		n == null || n.attach(e),
			(e._zod.parse = (o, i) => {
				const s = o.value;
				if (!Array.isArray(s))
					return (
						o.issues.push({
							input: s,
							inst: e,
							expected: "tuple",
							code: "invalid_type",
						}),
						o
					);
				o.value = n ? n.alloc(e, o, [], i) : [];
				const a = [],
					l = ef(r, "optin"),
					u = ef(r, "optout");
				if (!t.rest) {
					if (s.length < l)
						return (
							o.issues.push({
								code: "too_small",
								minimum: l,
								inclusive: !0,
								input: s,
								inst: e,
								origin: "array",
							}),
							o
						);
					s.length > r.length &&
						o.issues.push({
							code: "too_big",
							maximum: r.length,
							inclusive: !0,
							input: s,
							inst: e,
							origin: "array",
						});
				}
				const d = new Array(r.length),
					c = t.rest ? (i == null ? void 0 : i.abortEarly) : void 0;
				let f = !1;
				for (let p = 0; p < r.length; p++) {
					const h = r[p]._zod.run({ value: s[p], issues: [] }, i);
					h instanceof Promise
						? a.push(
								h.then((m) => {
									d[p] = m;
								}),
							)
						: ((d[p] = h), c && !f && h.issues.length && (f = wt(h)));
				}
				if (t.rest && !f) {
					let p = r.length - 1;
					const h = s.slice(r.length);
					let m = o.issues.length;
					for (const g of h) {
						if (c && o.issues.length !== m) {
							if (wt(o, m)) break;
							m = o.issues.length;
						}
						p++;
						const y = t.rest._zod.run({ value: g, issues: [] }, i);
						y instanceof Promise
							? a.push(y.then((b) => tf(b, o, p)))
							: tf(y, o, p);
					}
				}
				return a.length
					? Promise.all(a).then(() => rf(d, o, r, s, u))
					: rf(d, o, r, s, u);
			});
	});
	function ef(e, t) {
		for (let r = e.length - 1; r >= 0; r--)
			if (
				!(t === "optin"
					? e[r]._zod.optin !== void 0
					: e[r]._zod.optout === "optional")
			)
				return r + 1;
		return 0;
	}
	function tf(e, t, r) {
		e.issues.length && t.issues.push(...ir(r, e.issues)),
			(t.value[r] = e.value);
	}
	function rf(e, t, r, n, o) {
		for (let i = 0; i < r.length; i++) {
			const s = e[i],
				a = i < n.length;
			if (!a && i >= o && r[i]._zod.optin === "optional") {
				t.value.length = i;
				break;
			}
			if (s.issues.length) {
				if (!a && i >= o) {
					t.value.length = i;
					break;
				}
				t.issues.push(...ir(i, s.issues));
			}
			t.value[i] = s.value;
		}
		for (
			let i = t.value.length - 1;
			i >= n.length && r[i]._zod.optout === "optional" && t.value[i] === void 0;
			i--
		)
			t.value.length = i;
		return t;
	}
	const Px = T("$ZodRecord", (e, t) => {
			ge.init(e, t);
			const r = ct.memoizer;
			r == null || r.attach(e),
				(e._zod.parse = (n, o) => {
					const i = n.value;
					if (!jn(i))
						return (
							n.issues.push({
								expected: "record",
								code: "invalid_type",
								input: i,
								inst: e,
							}),
							n
						);
					const s = [],
						a = t.keyType._zod.values;
					if (a && !t.partial) {
						n.value = r ? r.alloc(e, n, {}, o) : {};
						const l = new Set();
						for (const d of a)
							if (
								typeof d == "string" ||
								typeof d == "number" ||
								typeof d == "symbol"
							) {
								if (
									(l.add(typeof d == "number" ? d.toString() : d),
									d === "__proto__")
								)
									continue;
								const c = t.keyType._zod.run({ value: d, issues: [] }, o);
								if (c instanceof Promise)
									throw new Error(
										"Async schemas not supported in object keys currently",
									);
								if (c.issues.length) {
									n.issues.push({
										code: "invalid_key",
										origin: "record",
										issues: c.issues.map((h) => sr(h, o, At())),
										input: d,
										path: [d],
										inst: e,
									});
									continue;
								}
								const f = c.value;
								if (f === "__proto__") continue;
								const p = t.valueType._zod.run({ value: i[d], issues: [] }, o);
								p instanceof Promise
									? s.push(
											p.then((h) => {
												h.issues.length && n.issues.push(...ir(d, h.issues)),
													(n.value[f] = h.value);
											}),
										)
									: (p.issues.length && n.issues.push(...ir(d, p.issues)),
										(n.value[f] = p.value));
							}
						let u;
						for (const d in i)
							if (!l.has(d))
								if (t.mode === "loose") {
									if (d === "__proto__") continue;
									n.value[d] = i[d];
								} else (u = u ?? []), u.push(d);
						u &&
							u.length > 0 &&
							n.issues.push({
								code: "unrecognized_keys",
								input: i,
								inst: e,
								keys: u,
								continue: !0,
							});
					} else {
						n.value = r ? r.alloc(e, n, {}, o) : {};
						let l;
						for (const u of Reflect.ownKeys(i)) {
							if (
								u === "__proto__" ||
								!Object.prototype.propertyIsEnumerable.call(i, u)
							)
								continue;
							let d = t.keyType._zod.run({ value: u, issues: [] }, o);
							if (d instanceof Promise)
								throw new Error(
									"Async schemas not supported in object keys currently",
								);
							if (typeof u == "string" && ls.test(u) && d.issues.length) {
								const h = t.keyType._zod.run(
									{ value: Number(u), issues: [] },
									o,
								);
								if (h instanceof Promise)
									throw new Error(
										"Async schemas not supported in object keys currently",
									);
								h.issues.length === 0 && (d = h);
							}
							if (d.issues.length) {
								t.mode === "loose"
									? (n.value[u] = i[u])
									: a
										? ((l = l ?? []), l.push(u))
										: n.issues.push({
												code: "invalid_key",
												origin: "record",
												issues: d.issues.map((h) => sr(h, o, At())),
												input: u,
												path: [u],
												inst: e,
											});
								continue;
							}
							const f = d.value;
							if (f === "__proto__") continue;
							const p = t.valueType._zod.run({ value: i[u], issues: [] }, o);
							p instanceof Promise
								? s.push(
										p.then((h) => {
											h.issues.length && n.issues.push(...ir(u, h.issues)),
												(n.value[f] = h.value);
										}),
									)
								: (p.issues.length && n.issues.push(...ir(u, p.issues)),
									(n.value[f] = p.value));
						}
						l &&
							l.length > 0 &&
							n.issues.push({
								code: "unrecognized_keys",
								input: i,
								inst: e,
								keys: l,
								continue: !0,
							});
					}
					return s.length ? Promise.all(s).then(() => n) : n;
				});
		}),
		Rx = T("$ZodEnum", (e, t) => {
			ge.init(e, t);
			const r = ul(t.entries),
				n = new Set(r);
			(e._zod.values = n),
				ce(e, "pattern", (o) => {
					const i = ul(o.def.entries).filter((s) => s_.has(typeof s));
					return new RegExp(
						i.length
							? `^(${i.map((s) => qr(s.toString())).join("|")})$`
							: "^[^\\s\\S]$",
					);
				}),
				(e._zod.parse = (o, i) => {
					const s = o.value;
					return (
						n.has(s) ||
							o.issues.push({
								code: "invalid_value",
								values: r,
								input: s,
								inst: e,
							}),
						o
					);
				});
		}),
		Ox = T("$ZodLiteral", (e, t) => {
			ge.init(e, t);
			const r = new Set(t.values);
			(e._zod.values = r),
				ce(e, "pattern", (n) => {
					const o = n.def.values;
					return new RegExp(
						o.length
							? `^(${o.map((i) => (typeof i == "string" ? qr(i) : i ? qr(i.toString()) : String(i))).join("|")})$`
							: "^[^\\s\\S]$",
					);
				}),
				(e._zod.parse = (n, o) => {
					const i = n.value;
					return (
						r.has(i) ||
							n.issues.push({
								code: "invalid_value",
								values: t.values,
								input: i,
								inst: e,
							}),
						n
					);
				});
		}),
		Mx = T("$ZodTransform", (e, t) => {
			var r;
			ge.init(e, t),
				(e._zod.optin = "optional"),
				(r = ct.memoizer) == null || r.guard(e),
				(e._zod.parse = (n, o) => {
					if (o.direction === "backward") throw new Ep(e.constructor.name);
					const i = t.transform(n.value, n);
					if (o.async)
						return (i instanceof Promise ? i : Promise.resolve(i)).then(
							(a) => ((n.value = a), n),
						);
					if (i instanceof Promise) throw new Wr();
					return (n.value = i), n;
				});
		});
	function nf(e, t) {
		return (e.value = t.issues.length ? void 0 : t.value), e;
	}
	const of = T("$ZodOptional", (e, t) => {
			ge.init(e, t),
				ce(e, "optin", (r) =>
					r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional",
				),
				(e._zod.optout = "optional"),
				ce(e, "values", (r) => {
					const n = r.def.innerType._zod.values;
					return n ? new Set([...n, void 0]) : void 0;
				}),
				ce(e, "pattern", (r) => {
					const n = r.def.innerType._zod.pattern;
					return n ? new RegExp(`^(${Vr(n.source)})?$`) : void 0;
				}),
				(e._zod.parse = (r, n) => {
					if (r.value === void 0) {
						if (t.innerType._zod.optin !== "defaulted") return r;
						const o = t.innerType._zod.run({ value: r.value, issues: [] }, n);
						return o instanceof Promise ? o.then((i) => nf(r, i)) : nf(r, o);
					}
					return t.innerType._zod.run(r, n);
				});
		}),
		Lx = T("$ZodExactOptional", (e, t) => {
			of.init(e, t),
				ce(e, "values", (r) => r.def.innerType._zod.values),
				ce(e, "pattern", (r) => r.def.innerType._zod.pattern),
				(e._zod.parse = (r, n) => t.innerType._zod.run(r, n));
		}),
		Nx = T("$ZodNullable", (e, t) => {
			ge.init(e, t),
				ce(e, "optin", (r) => r.def.innerType._zod.optin),
				ce(e, "optout", (r) => r.def.innerType._zod.optout),
				ce(e, "pattern", (r) => {
					const n = r.def.innerType._zod.pattern;
					return n ? new RegExp(`^(${Vr(n.source)}|null)$`) : void 0;
				}),
				ce(e, "values", (r) =>
					r.def.innerType._zod.values
						? new Set([...r.def.innerType._zod.values, null])
						: void 0,
				),
				(e._zod.parse = (r, n) =>
					r.value === null ? r : t.innerType._zod.run(r, n));
		}),
		Dx = T("$ZodDefault", (e, t) => {
			ge.init(e, t),
				(e._zod.optin = "defaulted"),
				ce(e, "values", (r) => r.def.innerType._zod.values),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") return t.innerType._zod.run(r, n);
					if (r.value === void 0) return (r.value = t.defaultValue), r;
					const o = t.innerType._zod.run(r, n);
					return o instanceof Promise ? o.then((i) => sf(i, t)) : sf(o, t);
				});
		});
	function sf(e, t) {
		return e.value === void 0 && (e.value = t.defaultValue), e;
	}
	const jx = T("$ZodPrefault", (e, t) => {
			ge.init(e, t),
				(e._zod.optin = "defaulted"),
				ce(e, "values", (r) => r.def.innerType._zod.values),
				(e._zod.parse = (r, n) => (
					n.direction === "backward" ||
						(r.value === void 0 && (r.value = t.defaultValue)),
					t.innerType._zod.run(r, n)
				));
		}),
		Bx = T("$ZodNonOptional", (e, t) => {
			ge.init(e, t),
				ce(e, "values", (r) => {
					const n = r.def.innerType._zod.values;
					return n ? new Set([...n].filter((o) => o !== void 0)) : void 0;
				}),
				(e._zod.parse = (r, n) => {
					const o = t.innerType._zod.run(r, n);
					return o instanceof Promise ? o.then((i) => af(i, e)) : af(o, e);
				});
		});
	function af(e, t) {
		return (
			!e.issues.length &&
				e.value === void 0 &&
				e.issues.push({
					code: "invalid_type",
					expected: "nonoptional",
					input: e.value,
					inst: t,
				}),
			e
		);
	}
	function lf(e, t, r, n) {
		return t.issues.length
			? ((e.value = r.catchValue({
					...t,
					value: e.value,
					error: { issues: t.issues.map((o) => sr(o, n, At())) },
					input: e.value,
				})),
				e)
			: ((e.value = t.value), t.memo && (e.memo = !0), e);
	}
	const Ux = T("$ZodCatch", (e, t) => {
			ge.init(e, t),
				ce(e, "optin", (r) =>
					r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional",
				),
				ce(e, "optout", (r) => r.def.innerType._zod.optout),
				ce(e, "values", (r) => r.def.innerType._zod.values),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") return t.innerType._zod.run(r, n);
					const o = t.innerType._zod.run({ value: r.value, issues: [] }, n);
					return o instanceof Promise
						? o.then((i) => lf(r, i, t, n))
						: lf(r, o, t, n);
				});
		}),
		uf = T("$ZodPipe", (e, t) => {
			ge.init(e, t),
				ce(e, "values", (r) => r.def.in._zod.values),
				ce(e, "optin", (r) => r.def.in._zod.optin),
				ce(e, "optout", (r) => r.def.out._zod.optout),
				ce(e, "propValues", (r) => r.def.in._zod.propValues),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") {
						const i = t.out._zod.run(r, n);
						return i instanceof Promise
							? i.then((s) => hs(s, t.in, n))
							: hs(i, t.in, n);
					}
					const o = t.in._zod.run(r, n);
					return o instanceof Promise
						? o.then((i) => hs(i, t.out, n))
						: hs(o, t.out, n);
				});
		});
	function hs(e, t, r) {
		return e.issues.some((n) => n.code !== "unrecognized_keys")
			? ((e.aborted = !0), e)
			: t._zod.run({ value: e.value, issues: e.issues }, r);
	}
	const cf = T("$ZodCodec", (e, t) => {
		ge.init(e, t),
			ce(e, "values", (r) => r.def.in._zod.values),
			ce(e, "optin", (r) => r.def.in._zod.optin),
			ce(e, "optout", (r) => r.def.out._zod.optout),
			ce(e, "propValues", (r) => r.def.in._zod.propValues),
			(e._zod.parse = (r, n) => {
				if ((n.direction || "forward") === "forward") {
					const i = t.in._zod.run(r, n);
					return i instanceof Promise
						? i.then((s) => ms(s, t, n))
						: ms(i, t, n);
				} else {
					const i = t.out._zod.run(r, n);
					return i instanceof Promise
						? i.then((s) => ms(s, t, n))
						: ms(i, t, n);
				}
			});
	});
	function ms(e, t, r) {
		if (e.issues.length) return (e.aborted = !0), e;
		if ((r.direction || "forward") === "forward") {
			const o = t.transform(e.value, e);
			return o instanceof Promise
				? o.then((i) => gs(e, i, t.out, r))
				: gs(e, o, t.out, r);
		} else {
			const o = t.reverseTransform(e.value, e);
			return o instanceof Promise
				? o.then((i) => gs(e, i, t.in, r))
				: gs(e, o, t.in, r);
		}
	}
	function gs(e, t, r, n) {
		return e.issues.length
			? ((e.aborted = !0), e)
			: r._zod.run({ value: t, issues: e.issues }, n);
	}
	const Fx = T("$ZodPreprocess", (e, t) => {
			uf.init(e, t);
		}),
		Hx = T("$ZodReadonly", (e, t) => {
			ge.init(e, t),
				ce(e, "propValues", (r) => r.def.innerType._zod.propValues),
				ce(e, "values", (r) => r.def.innerType._zod.values),
				ce(e, "optin", (r) => {
					var n, o;
					return (o = (n = r.def.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.optin;
				}),
				ce(e, "optout", (r) => {
					var n, o;
					return (o = (n = r.def.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.optout;
				}),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") return t.innerType._zod.run(r, n);
					const o = t.innerType._zod.run(r, n);
					return o instanceof Promise ? o.then(df) : df(o);
				});
		});
	function df(e) {
		return e.memo || (e.value = Object.freeze(e.value)), e;
	}
	function Vx(e) {
		var a, l, u;
		const t = e._zod.def;
		let r = t.pattern,
			n = !!((a = t.format) != null && a.includes("int")),
			o,
			i;
		for (const d of t.checks ?? []) {
			const c = d._zod.def;
			c.pattern && (r = c.pattern),
				n || (n = !!((l = c.format) != null && l.includes("int")));
			const f = c.minimum ?? c.length,
				p = c.maximum ?? c.length;
			f !== void 0 && (o === void 0 || f > o) && (o = f),
				p !== void 0 && (i === void 0 || p < i) && (i = p);
		}
		if (r) return r.source;
		if (o !== void 0 && i !== void 0 && o > i) return "(?!)";
		if (o !== void 0 || i !== void 0)
			return vS({ minimum: o, maximum: i }).source;
		const s = e._zod.pattern;
		return (u = n && s === ls ? Mp : s) == null ? void 0 : u.source;
	}
	function Il(e) {
		var o, i;
		const t = e._zod.def,
			r = (o = e._zod.pattern) == null ? void 0 : o.source,
			n = t.innerType ?? e._zod.innerType;
		if (n) {
			const s = (i = n._zod.pattern) == null ? void 0 : i.source,
				a = Il(n);
			return r && s && a && a !== s ? r.replace(Vr(s), () => Vr(a)) : r;
		}
		if (t.options) {
			const s = t.options.map(Il);
			if (s.every(Boolean)) return `^(${s.map((a) => Vr(a)).join("|")})$`;
		}
		return Vx(e);
	}
	const Zx = T("$ZodTemplateLiteral", (e, t) => {
			ge.init(e, t);
			const r = [];
			for (const n of t.parts)
				if (typeof n == "object" && n !== null) {
					const o = Il(n);
					if (!o)
						throw new Error(
							`Invalid template literal part, no pattern found: ${[...n._zod.traits].shift()}`,
						);
					r.push(Vr(o));
				} else if (n === null || a_.has(typeof n)) r.push(qr(`${n}`));
				else throw new Error(`Invalid template literal part: ${n}`);
			(e._zod.pattern = new RegExp(`^${r.join("")}$`)),
				(e._zod.parse = (n, o) =>
					typeof n.value != "string"
						? (n.issues.push({
								input: n.value,
								inst: e,
								expected: "string",
								code: "invalid_type",
							}),
							n)
						: ((e._zod.pattern.lastIndex = 0),
							e._zod.pattern.test(n.value) ||
								n.issues.push({
									input: n.value,
									inst: e,
									code: "invalid_format",
									format: t.format ?? "template_literal",
									pattern: e._zod.pattern.source,
								}),
							n));
		}),
		qx = T("$ZodLazy", (e, t) => {
			ge.init(e, t),
				t_(e._zod, "innerType", () => {
					const r = t;
					return (
						r._cachedInner || (r._cachedInner = t.getter()), r._cachedInner
					);
				}),
				ce(e, "pattern", (r) => {
					var n, o;
					return (o = (n = r.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.pattern;
				}),
				ce(e, "propValues", (r) => {
					var n, o;
					return (o = (n = r.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.propValues;
				}),
				ce(e, "optin", (r) => {
					var n, o;
					return (
						((o = (n = r.innerType) == null ? void 0 : n._zod) == null
							? void 0
							: o.optin) ?? void 0
					);
				}),
				ce(e, "optout", (r) => {
					var n, o;
					return (
						((o = (n = r.innerType) == null ? void 0 : n._zod) == null
							? void 0
							: o.optout) ?? void 0
					);
				}),
				(e._zod.parse = (r, n) => e._zod.innerType._zod.run(r, n));
		}),
		Wx = T("$ZodCustom", (e, t) => {
			Ye.init(e, t),
				ge.init(e, t),
				(e._zod.parse = (r, n) => r),
				(e._zod.check = (r) => {
					const n = r.value,
						o = t.fn(n);
					if (o instanceof Promise) return o.then((i) => pf(i, r, n, e));
					pf(o, r, n, e);
				});
		});
	function pf(e, t, r, n) {
		if (!e) {
			const o = {
				code: "custom",
				input: r,
				inst: n,
				path: [...(n._zod.def.path ?? [])],
				continue: !n._zod.def.abort,
			};
			n._zod.def.params && (o.params = n._zod.def.params), t.issues.push(Bo(o));
		}
	}
	class Kx extends Error {
		constructor() {
			super("Cannot parse a reference cycle that closes through a transform"),
				(this.name = "ZodCyclicError");
		}
	}
	const zl = "~memo",
		ff = [];
	function hf(e) {
		return e !== null && typeof e == "object";
	}
	function Tl(e) {
		return e.map((t) => (t.path ? { ...t, path: t.path.slice() } : { ...t }));
	}
	const mf = new WeakMap(),
		Uo = 0,
		ys = 1,
		Fo = 2;
	function vs(e, t, r) {
		const n = mf.get(e);
		if (n !== void 0) return n ? Fo : Uo;
		if (t.has(e)) return Fo;
		t.add(e);
		let o = Uo;
		const i = (d) => {
				if (o !== Fo && d != null && d._zod) {
					const c = vs(d, t);
					c > o && (o = c);
				}
			},
			s = (d, c) => {
				var p;
				let f = Uo;
				for (const h of Reflect.ownKeys(d)) {
					const m = Object.getOwnPropertyDescriptor(d, h);
					if (!m.enumerable) continue;
					const g = m.get
						? ys
						: (p = m.value) != null && p._zod
							? vs(m.value, t)
							: Uo;
					g > f && (f = g);
				}
				return f;
			},
			a = (d) => {
				d > o && (o = d);
			},
			l = e._zod.def;
		switch (l.type) {
			case "object": {
				const d = dl(l);
				a(d ? s(d) : ys), i(l.catchall);
				break;
			}
			case "array":
				i(l.element);
				break;
			case "tuple":
				for (const d of l.items) i(d);
				i(l.rest);
				break;
			case "record":
			case "map":
				i(l.keyType), i(l.valueType);
				break;
			case "set":
				i(l.valueType);
				break;
			case "union":
				for (const d of l.options) i(d);
				break;
			case "intersection":
				i(l.left), i(l.right);
				break;
			case "optional":
			case "nullable":
			case "default":
			case "prefault":
			case "catch":
			case "readonly":
			case "nonoptional":
			case "promise":
			case "success":
				i(l.innerType);
				break;
			case "pipe":
				i(l.in), i(l.out);
				break;
			case "function":
				i(l.input), i(l.output);
				break;
			case "lazy": {
				const d = l._cachedInner ?? void 0;
				a(d ? vs(d, t) : ys);
				break;
			}
			case "template_literal":
			case "string":
			case "number":
			case "int":
			case "boolean":
			case "bigint":
			case "symbol":
			case "undefined":
			case "null":
			case "void":
			case "never":
			case "any":
			case "unknown":
			case "date":
			case "nan":
			case "enum":
			case "literal":
			case "file":
			case "transform":
			case "custom":
				break;
			default:
				for (const d in l) {
					const c = Object.getOwnPropertyDescriptor(l, d);
					if (!c || c.get) continue;
					const f = c.value;
					if (!(!f || typeof f != "object")) {
						if (f._zod) i(f);
						else if (Array.isArray(f)) for (const p of f) i(p);
					}
				}
		}
		return t.delete(e), Jx(e, o);
	}
	function Jx(e, t) {
		return t !== ys && mf.set(e, t === Fo), t;
	}
	function Gx(e, t) {
		let r = e.buckets.get(t);
		return r || ((r = new WeakMap()), e.buckets.set(t, r)), r;
	}
	let bs;
	const ws = [],
		Yx = {
			alloc(e, t, r) {
				const n = bs;
				if (!n) return r;
				bs = void 0;
				const o = { value: r, issues: null };
				return n.set(t.value, o), ws.push(o), r;
			},
			guard(e) {
				var t;
				(t = e._zod).deferred ?? (t.deferred = []),
					e._zod.deferred.push(() => {
						const r = e._zod.parse,
							n = (o, i) => {
								if (i.direction !== "backward" && Qx(i, o.value))
									throw new Kx();
								return r(o, i);
							};
						(e._zod.parse = n), e._zod.run === r && (e._zod.run = n);
					});
			},
			attach(e) {
				var t;
				let r,
					n = !1,
					o,
					i;
				(t = e._zod).deferred ?? (t.deferred = []),
					e._zod.deferred.push(() => {
						const s = e._zod.parse,
							a = (l, u) => {
								if (r === void 0) {
									const y = vs(e, new Set());
									if (y === Uo)
										return (
											(e._zod.parse = s),
											e._zod.run === a && (e._zod.run = s),
											s(l, u)
										);
									y === Fo || n ? (r = !0) : (n = !0);
								}
								const d = l.value;
								if (!hf(d)) return s(l, u);
								let c = u[zl];
								c ||
									((c = { buckets: new WeakMap(), backEdges: void 0 }),
									(u[zl] = c));
								let f;
								o === u ? (f = i) : ((f = Gx(c, e)), (o = u), (i = f));
								const p = f.get(d);
								if (p)
									return (
										(l.value = p.value),
										p.issues
											? p.issues.length && l.issues.push(...Tl(p.issues))
											: ((l.memo = !0),
												c.backEdges ?? (c.backEdges = new WeakSet()),
												c.backEdges.add(p.value)),
										l
									);
								bs = f;
								const h = ws.length,
									m = s(l, u);
								bs = void 0;
								const g = ws.length > h ? ws.pop() : void 0;
								return m instanceof Promise
									? m.then(
											(y) => (
												g && (g.issues = y.issues.length ? Tl(y.issues) : ff), y
											),
										)
									: (g && (g.issues = m.issues.length ? Tl(m.issues) : ff), m);
							};
						(e._zod.parse = a), e._zod.run === s && (e._zod.run = a);
					});
			},
		};
	function Xx() {
		return Yx;
	}
	function Qx(e, t) {
		var n;
		const r = (n = e[zl]) == null ? void 0 : n.backEdges;
		return r !== void 0 && hf(t) && r.has(t);
	}
	const e1 = () => {
		const e = {
			string: { unit: "characters", verb: "to have" },
			file: { unit: "bytes", verb: "to have" },
			array: { unit: "items", verb: "to have" },
			set: { unit: "items", verb: "to have" },
			map: { unit: "entries", verb: "to have" },
		};
		function t(i) {
			return e[i] ?? null;
		}
		const r = {
				regex: "input",
				email: "email address",
				url: "URL",
				emoji: "emoji",
				uuid: "UUID",
				uuidv4: "UUIDv4",
				uuidv6: "UUIDv6",
				nanoid: "nanoid",
				guid: "GUID",
				cuid: "cuid",
				cuid2: "cuid2",
				ulid: "ULID",
				xid: "XID",
				ksuid: "KSUID",
				datetime: "ISO datetime",
				date: "ISO date",
				time: "ISO time",
				duration: "ISO duration",
				ipv4: "IPv4 address",
				ipv6: "IPv6 address",
				mac: "MAC address",
				cidrv4: "IPv4 range",
				cidrv6: "IPv6 range",
				base64: "base64-encoded string",
				base64url: "base64url-encoded string",
				json_string: "JSON string",
				e164: "E.164 number",
				currency_code: "currency code",
				credit_card: "credit card number",
				iban: "IBAN",
				jwt: "JWT",
				template_literal: "input",
			},
			n = { nan: "NaN" };
		function o(i, s) {
			return i === "number" && typeof s == "number" && !Number.isFinite(s)
				? String(s)
				: (n[i] ?? i);
		}
		return (i) => {
			switch (i.code) {
				case "invalid_type": {
					const s = o(i.expected),
						a = v_(i.input),
						l = o(a, i.input);
					return `Invalid input: expected ${s}, received ${l}`;
				}
				case "invalid_value":
					return i.values.length === 1
						? `Invalid input: expected ${kp(i.values[0])}`
						: `Invalid option: expected one of ${mp(i.values, "|")}`;
				case "too_big": {
					const s = i.exact ? "exactly " : i.inclusive ? "<=" : "<",
						a = t(i.origin);
					return a
						? `Too big: expected ${i.origin ?? "value"} to have ${s}${i.maximum.toString()} ${a.unit ?? "elements"}`
						: `Too big: expected ${i.origin ?? "value"} to be ${s}${i.maximum.toString()}`;
				}
				case "too_small": {
					const s = i.exact ? "exactly " : i.inclusive ? ">=" : ">",
						a = t(i.origin);
					return a
						? `Too small: expected ${i.origin} to have ${s}${i.minimum.toString()} ${a.unit}`
						: `Too small: expected ${i.origin} to be ${s}${i.minimum.toString()}`;
				}
				case "invalid_format": {
					const s = i;
					return s.format === "starts_with"
						? `Invalid string: must start with "${s.prefix}"`
						: s.format === "ends_with"
							? `Invalid string: must end with "${s.suffix}"`
							: s.format === "includes"
								? `Invalid string: must include "${s.includes}"`
								: s.format === "regex"
									? `Invalid string: must match pattern ${s.pattern}`
									: `Invalid ${r[s.format] ?? i.format}`;
				}
				case "not_multiple_of":
					return `Invalid number: must be a multiple of ${i.divisor}`;
				case "unrecognized_keys":
					return `Unrecognized key${i.keys.length > 1 ? "s" : ""}: ${mp(i.keys, ", ")}`;
				case "invalid_key":
					return `Invalid key in ${i.origin}`;
				case "invalid_union":
					return i.options && Array.isArray(i.options) && i.options.length > 0
						? `Invalid discriminator value. Expected ${i.options.map((a) => `'${a}'`).join(" | ")}`
						: i.inclusive === !1
							? "Invalid input: more than one option matched"
							: "Invalid input";
				case "invalid_element":
					return `Invalid value in ${i.origin}`;
				default:
					return "Invalid input";
			}
		};
	};
	function t1() {
		return { localeError: e1() };
	}
	var gf;
	class r1 {
		constructor() {
			(this._map = new WeakMap()), (this._idmap = new Map());
		}
		add(t, ...r) {
			const n = r[0];
			return (
				this._map.set(t, n),
				n && typeof n == "object" && "id" in n && this._idmap.set(n.id, t),
				this
			);
		}
		clear() {
			return (this._map = new WeakMap()), (this._idmap = new Map()), this;
		}
		remove(t) {
			const r = this._map.get(t);
			return (
				r && typeof r == "object" && "id" in r && this._idmap.delete(r.id),
				this._map.delete(t),
				this
			);
		}
		get(t) {
			const r = t._zod.parent;
			if (r) {
				const n = { ...(this.get(r) ?? {}) };
				delete n.id;
				const o = { ...n, ...this._map.get(t) };
				return Object.keys(o).length ? o : void 0;
			}
			return this._map.get(t);
		}
		has(t) {
			return this._map.has(t);
		}
	}
	function yf() {
		return new r1();
	}
	(gf = globalThis).__zod_globalRegistry ?? (gf.__zod_globalRegistry = yf());
	const Ho = globalThis.__zod_globalRegistry;
	function El(e) {
		return e.checks && (e.checks = [...e.checks]), e;
	}
	function n1(e, t) {
		return new e(El({ type: "string", ...q(t) }));
	}
	function vf(e, t) {
		return new e({
			type: "string",
			format: "email",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function o1(e, t) {
		return new e({
			type: "string",
			format: "guid",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function bf(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function i1(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			version: "v4",
			...q(t),
		});
	}
	function s1(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			version: "v6",
			...q(t),
		});
	}
	function a1(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			version: "v7",
			...q(t),
		});
	}
	function wf(e, t) {
		return new e({
			type: "string",
			format: "url",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function l1(e, t) {
		return new e({
			type: "string",
			format: "emoji",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function u1(e, t) {
		return new e({
			type: "string",
			format: "nanoid",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function c1(e, t) {
		return new e({
			type: "string",
			format: "cuid",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function d1(e, t) {
		return new e({
			type: "string",
			format: "cuid2",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function kf(e, t) {
		return new e({
			type: "string",
			format: "ulid",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function p1(e, t) {
		return new e({
			type: "string",
			format: "xid",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function f1(e, t) {
		return new e({
			type: "string",
			format: "ksuid",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function h1(e, t) {
		return new e({
			type: "string",
			format: "ipv4",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function m1(e, t) {
		return new e({
			type: "string",
			format: "ipv6",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function g1(e, t) {
		return new e({
			type: "string",
			format: "cidrv4",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function y1(e, t) {
		return new e({
			type: "string",
			format: "cidrv6",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function v1(e, t) {
		return new e({
			type: "string",
			format: "base64",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function b1(e, t) {
		return new e({
			type: "string",
			format: "base64url",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function w1(e, t) {
		return new e({
			type: "string",
			format: "e164",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function k1(e, t) {
		return new e({
			type: "string",
			format: "jwt",
			check: "string_format",
			abort: !1,
			...q(t),
		});
	}
	function _1(e, t) {
		return new e({
			type: "string",
			format: "datetime",
			check: "string_format",
			offset: !1,
			local: !1,
			precision: null,
			...q(t),
		});
	}
	function S1(e, t) {
		return new e({
			type: "string",
			format: "date",
			check: "string_format",
			...q(t),
		});
	}
	function x1(e, t) {
		return new e({
			type: "string",
			format: "time",
			check: "string_format",
			precision: null,
			...q(t),
		});
	}
	function C1(e, t) {
		return new e({
			type: "string",
			format: "duration",
			check: "string_format",
			...q(t),
		});
	}
	function $1(e, t) {
		return new e(El({ type: "number", checks: [], ...q(t) }));
	}
	function I1(e, t) {
		return new e(El({ type: "number", coerce: !0, checks: [], ...q(t) }));
	}
	function z1(e, t) {
		return new e({
			type: "number",
			check: "number_format",
			abort: !1,
			format: "safeint",
			...q(t),
		});
	}
	function T1(e, t) {
		return new e({
			type: "number",
			check: "number_format",
			abort: !1,
			format: "int32",
			...q(t),
		});
	}
	function E1(e, t) {
		return new e({ type: "boolean", ...q(t) });
	}
	function A1(e, t) {
		return new e({ type: "boolean", coerce: !0, ...q(t) });
	}
	function P1(e, t) {
		return new e({ type: "null", ...q(t) });
	}
	function R1(e) {
		return new e({ type: "any" });
	}
	function O1(e) {
		return new e({ type: "unknown" });
	}
	function M1(e, t) {
		return new e({ type: "never", ...q(t) });
	}
	function L1(e, t) {
		return new e({ type: "date", ...q(t) });
	}
	function N1(e, t) {
		return new e({ type: "date", coerce: !0, ...q(t) });
	}
	function _f(e, t) {
		return new Lp({ check: "less_than", ...q(t), value: e, inclusive: !1 });
	}
	function ks(e, t) {
		return new Lp({ check: "less_than", ...q(t), value: e, inclusive: !0 });
	}
	function Sf(e, t) {
		return new Np({ check: "greater_than", ...q(t), value: e, inclusive: !1 });
	}
	function _s(e, t) {
		return new Np({ check: "greater_than", ...q(t), value: e, inclusive: !0 });
	}
	function xf(e, t) {
		return new SS({ check: "multiple_of", ...q(t), value: e });
	}
	function Cf(e, t) {
		return new CS({ check: "max_length", ...q(t), maximum: e });
	}
	function Ss(e, t) {
		return new $S({ check: "min_length", ...q(t), minimum: e });
	}
	function $f(e, t) {
		return new IS({ check: "length_equals", ...q(t), length: e });
	}
	function D1(e, t) {
		return new zS({
			check: "string_format",
			format: "regex",
			...q(t),
			pattern: e,
		});
	}
	function j1(e) {
		return new TS({ check: "string_format", format: "lowercase", ...q(e) });
	}
	function B1(e) {
		return new ES({ check: "string_format", format: "uppercase", ...q(e) });
	}
	function U1(e, t) {
		return new AS({
			check: "string_format",
			format: "includes",
			...q(t),
			includes: e,
		});
	}
	function F1(e, t) {
		return new PS({
			check: "string_format",
			format: "starts_with",
			...q(t),
			prefix: e,
		});
	}
	function H1(e, t) {
		return new RS({
			check: "string_format",
			format: "ends_with",
			...q(t),
			suffix: e,
		});
	}
	function Bn(e) {
		return new OS({ check: "overwrite", tx: e });
	}
	function V1(e) {
		return Bn((t) => t.normalize(e));
	}
	function Z1() {
		return Bn((e) => e.trim());
	}
	function q1() {
		return Bn((e) => e.toLowerCase());
	}
	function W1() {
		return Bn((e) => e.toUpperCase());
	}
	function K1() {
		return Bn((e) => o_(e));
	}
	function J1(e, t, r) {
		return new e({ type: "array", element: t, ...q(r) });
	}
	function G1(e, t, r) {
		return new e({ type: "custom", check: "custom", fn: t, ...q(r) });
	}
	function Y1(e, t) {
		const r = X1(
			(n) => (
				(n.addIssue = (o) => {
					if (typeof o == "string") n.issues.push(Bo(o, n.value, r._zod.def));
					else {
						const i = o;
						i.fatal && (i.continue = !1),
							i.code ?? (i.code = "custom"),
							"input" in i || (i.input = n.value),
							i.inst ?? (i.inst = r),
							i.continue ?? (i.continue = !r._zod.def.abort),
							n.issues.push(Bo(i));
					}
				}),
				e(n.value, n)
			),
			t,
		);
		return r;
	}
	function X1(e, t) {
		const r = new Ye({ check: "custom", ...q(t) });
		return (r._zod.check = e), r;
	}
	function Q1(e, t) {
		const r = q(t);
		let n = r.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
			o = r.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
		r.case !== "sensitive" &&
			((n = n.map((p) => (typeof p == "string" ? p.toLowerCase() : p))),
			(o = o.map((p) => (typeof p == "string" ? p.toLowerCase() : p))));
		const i = new Set(n),
			s = new Set(o),
			a = e.Codec ?? cf,
			l = e.Boolean ?? Wp,
			u = e.String ?? ds,
			d = new u({ type: "string", error: r.error }),
			c = new l({ type: "boolean", error: r.error }),
			f = new a({
				type: "pipe",
				in: d,
				out: c,
				transform: (p, h) => {
					let m = p;
					return (
						r.case !== "sensitive" && (m = m.toLowerCase()),
						i.has(m)
							? !0
							: s.has(m)
								? !1
								: (h.issues.push({
										code: "invalid_value",
										expected: "stringbool",
										values: [...i, ...s],
										input: h.value,
										inst: f,
										continue: !1,
									}),
									{})
					);
				},
				reverseTransform: (p, h) =>
					p === !0 ? n[0] || "true" : o[0] || "false",
				error: r.error,
			});
		return (
			(f._zod.bag.truthy = n),
			(f._zod.bag.falsy = o),
			(f._zod.bag.case = r.case ?? "insensitive"),
			f
		);
	}
	function Vo(e, ...t) {
		for (const r of t)
			for (const n of Reflect.ownKeys(r))
				Object.prototype.propertyIsEnumerable.call(r, n) && Ht(e, n, r[n]);
		return e;
	}
	function If(e) {
		let t = (e == null ? void 0 : e.target) ?? "draft-2020-12";
		return (
			t === "draft-4" && (t = "draft-04"),
			t === "draft-7" && (t = "draft-07"),
			{
				processors: e.processors ?? {},
				metadataRegistry: (e == null ? void 0 : e.metadata) ?? Ho,
				target: t,
				unrepresentable: (e == null ? void 0 : e.unrepresentable) ?? "throw",
				override: (e == null ? void 0 : e.override) ?? (() => {}),
				io: (e == null ? void 0 : e.io) ?? "output",
				counter: 0,
				seen: new Map(),
				sharedDefsExtractedFor: void 0,
				sharedEmitDoneFor: void 0,
				cycles: (e == null ? void 0 : e.cycles) ?? "ref",
				reused: (e == null ? void 0 : e.reused) ?? "inline",
				intersections: [],
				deferred: [],
				external: (e == null ? void 0 : e.external) ?? void 0,
			}
		);
	}
	function Zt(e, t, r, n, o) {
		const i =
			typeof t.unrepresentable == "function"
				? t.unrepresentable({ zodSchema: e, path: n.path, message: o })
				: t.unrepresentable;
		if (i === "any") return !1;
		if (i === void 0 || i === "throw") throw new Error(o);
		return Object.assign(r, i), !0;
	}
	function $e(e, t, r = { path: [], schemaPath: [] }) {
		var d, c;
		var n;
		const o = e._zod.def,
			i = t.seen.get(e);
		if (i)
			return (
				i.count++, r.schemaPath.includes(e) && (i.cycle = r.path), i.schema
			);
		const s = { schema: {}, count: 1, cycle: void 0, path: r.path };
		t.seen.set(e, s),
			(t.sharedDefsExtractedFor = void 0),
			(t.sharedEmitDoneFor = void 0);
		const a = (c = (d = e._zod).toJSONSchema) == null ? void 0 : c.call(d);
		if (a) s.schema = a;
		else {
			const f = { ...r, schemaPath: [...r.schemaPath, e], path: r.path };
			if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, s.schema, f);
			else {
				const h = s.schema,
					m = t.processors[o.type];
				if (!m)
					throw new Error(
						`[toJSONSchema]: Non-representable type encountered: ${o.type}`,
					);
				m(e, t, h, f);
			}
			const p = e._zod.parent;
			p && (s.ref || (s.ref = p), $e(p, t, f), (t.seen.get(p).isParent = !0));
		}
		const l = t.metadataRegistry.get(e);
		return (
			l && Vo(s.schema, l),
			t.io === "input" &&
				qe(e) &&
				(delete s.schema.examples, delete s.schema.default),
			t.io === "input" &&
				"_prefault" in s.schema &&
				((n = s.schema).default ?? (n.default = s.schema._prefault)),
			delete s.schema._prefault,
			t.seen.get(e).schema
		);
	}
	function zf(e) {
		return e.replace(/~/g, "~0").replace(/\//g, "~1");
	}
	function Tf(e, t) {
		var s, a, l, u;
		const r = e.seen.get(t);
		if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
		if (e.external && e.sharedDefsExtractedFor === e.external) return;
		const n = new Map();
		for (const d of e.seen.entries()) {
			const c = (s = e.metadataRegistry.get(d[0])) == null ? void 0 : s.id;
			if (c) {
				const f = n.get(c);
				if (f && f !== d[0])
					throw new Error(
						`Duplicate schema id "${c}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
					);
				n.set(c, d[0]);
			}
		}
		const o = (d) => {
				var m;
				const c = e.target === "draft-2020-12" ? "$defs" : "definitions";
				if (e.external) {
					const g = (m = e.external.registry.get(d[0])) == null ? void 0 : m.id,
						y = e.external.uri ?? ((w) => w);
					if (g) return { ref: y(g) };
					const b = d[1].defId ?? d[1].schema.id ?? `schema${e.counter++}`;
					return (
						(d[1].defId = b),
						{ defId: b, ref: `${y("__shared")}#/${c}/${zf(b)}` }
					);
				}
				const f = "#",
					p = `${f}/${c}/`;
				if (d[1] === r && !d[1].schema.id) return { ref: f };
				const h = d[1].schema.id ?? `__schema${e.counter++}`;
				return { defId: h, ref: p + zf(h) };
			},
			i = (d) => {
				if (d[1].schema.$ref) return;
				const c = d[1],
					{ ref: f, defId: p } = o(d);
				(c.def = { ...c.schema }), p && (c.defId = p);
				const h = c.schema;
				for (const m in h) delete h[m];
				h.$ref = f;
			};
		if (e.cycles === "throw")
			for (const d of e.seen.entries()) {
				const c = d[1];
				if (c.cycle)
					throw new Error(`Cycle detected: #/${((a = c.cycle)) == null ? void 0 : a.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
			}
		for (const d of e.seen.entries()) {
			const c = d[1];
			if (t === d[0]) {
				i(d);
				continue;
			}
			if (e.external) {
				const p = (l = e.external.registry.get(d[0])) == null ? void 0 : l.id;
				if (t !== d[0] && p) {
					i(d);
					continue;
				}
			}
			if ((u = e.metadataRegistry.get(d[0])) == null ? void 0 : u.id) {
				i(d);
				continue;
			}
			if (c.cycle) {
				i(d);
				continue;
			}
			c.count > 1 && e.reused === "ref" && i(d);
		}
		e.external && (e.sharedDefsExtractedFor = e.external);
	}
	function Ef(e) {
		const t = e.anyOf;
		if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
		const r = [];
		for (const n of t) {
			if (!n || typeof n != "object") return;
			Ef(n);
			const o = Object.keys(n);
			if (o.length !== 1 || o[0] !== "type") return;
			const i = n.type;
			for (const s of Array.isArray(i) ? i : [i]) {
				if (typeof s != "string") return;
				r.includes(s) || r.push(s);
			}
		}
		delete e.anyOf, (e.type = r.length === 1 ? r[0] : r);
	}
	const Af = new Set([
			"type",
			"properties",
			"required",
			"additionalProperties",
		]),
		Pf = ["oneOf", "anyOf"];
	function Rf(e) {
		const t = e.additionalProperties;
		return t === void 0 || t === !1 || typeof t != "object" || t === null
			? null
			: Object.keys(t).length
				? t
				: null;
	}
	function Al(e) {
		var i;
		const t = [];
		for (const s of e) {
			if (typeof s != "object" || s.type !== "object") return null;
			for (const a in s) if (!Af.has(a)) return null;
			t.push(s);
		}
		const r = {},
			n = new Set();
		for (const s of t) {
			for (const a in s.properties) {
				if (Object.prototype.hasOwnProperty.call(r, a)) continue;
				const l = [];
				for (const d of t) {
					const c = ((i = d.properties) == null ? void 0 : i[a]) ?? Rf(d);
					c != null &&
						(l.some((f) => JSON.stringify(f) === JSON.stringify(c)) ||
							l.push(c));
				}
				const u = l.length === 1 ? l[0] : (Al(l) ?? { allOf: l });
				Ht(r, a, u);
			}
			for (const a of s.required ?? []) n.add(a);
		}
		const o = { type: "object", properties: r };
		if (
			(n.size && (o.required = [...n]),
			t.every((s) => s.additionalProperties === !1))
		)
			o.additionalProperties = !1;
		else {
			const s = [];
			for (const a of t) {
				const l = Rf(a);
				l &&
					!s.some((u) => JSON.stringify(u) === JSON.stringify(l)) &&
					s.push(l);
			}
			s.length === 1
				? (o.additionalProperties = s[0])
				: s.length > 1 && (o.additionalProperties = { allOf: s });
		}
		return o;
	}
	function eC(e) {
		const t = e.allOf;
		if (!Array.isArray(t) || t.length < 2) return;
		for (const o of Af) if (o in e) return;
		const r = t.filter((o) => Pf.some((i) => Array.isArray(o[i])));
		let n = null;
		if (!r.length) n = Al(t);
		else {
			const o = r[0],
				i = Pf.find((l) => Array.isArray(o[l]));
			if (Object.keys(o).length !== 1) return;
			const s = t.filter((l) => l !== o),
				a = o[i].map((l) => Al([...s, l]));
			if (a.some((l) => !l)) return;
			n = { [i]: a };
		}
		n && (delete e.allOf, Vo(e, n));
	}
	function Of(e, t) {
		var a, l, u, d;
		const r = e.seen.get(t);
		if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
		const n = (c) => {
			const f = e.seen.get(c);
			if (f.ref === null) return;
			const p = f.def ?? f.schema,
				h = { ...p },
				m = f.ref;
			if (((f.ref = null), m)) {
				n(m);
				const y = e.seen.get(m),
					b = y.schema;
				if (
					(b.$ref &&
					(e.target === "draft-07" ||
						e.target === "draft-04" ||
						e.target === "openapi-3.0")
						? ((p.allOf = p.allOf ?? []), p.allOf.push(b))
						: Vo(p, b),
					Vo(p, h),
					c._zod.parent === m)
				)
					for (const k in p)
						k === "$ref" || k === "allOf" || k in h || delete p[k];
				if (b.$ref && y.def)
					for (const k in p)
						k === "$ref" ||
							k === "allOf" ||
							(k in y.def &&
								JSON.stringify(p[k]) === JSON.stringify(y.def[k]) &&
								delete p[k]);
			}
			const g = c._zod.parent;
			if (g && g !== m) {
				n(g);
				const y = e.seen.get(g);
				if (y != null && y.schema.$ref && ((p.$ref = y.schema.$ref), y.def))
					for (const b in p)
						b === "$ref" ||
							b === "allOf" ||
							(b in y.def &&
								JSON.stringify(p[b]) === JSON.stringify(y.def[b]) &&
								delete p[b]);
			}
			e.override({ zodSchema: c, jsonSchema: p, path: f.path ?? [] });
		};
		if (!e.external || e.sharedEmitDoneFor !== e.external) {
			for (const c of [...e.seen.entries()].reverse()) n(c[0]);
			if (e.target !== "openapi-3.0")
				for (const c of e.seen.entries()) Ef(c[1].def ?? c[1].schema);
			for (const c of e.deferred) c();
			if (e.intersections.length) {
				const c = new Map();
				for (const f of e.seen.values())
					for (const p of [f.schema, f.def]) {
						const h = p == null ? void 0 : p.allOf;
						if (!Array.isArray(h)) continue;
						const m = c.get(h);
						m ? m.push(p) : c.set(h, [p]);
					}
				for (const f of e.intersections) for (const p of c.get(f) ?? []) eC(p);
			}
		}
		const o = {};
		if (
			(e.target === "draft-2020-12"
				? (o.$schema = "https://json-schema.org/draft/2020-12/schema")
				: e.target === "draft-07"
					? (o.$schema = "http://json-schema.org/draft-07/schema#")
					: e.target === "draft-04"
						? (o.$schema = "http://json-schema.org/draft-04/schema#")
						: e.target,
			(a = e.external) != null && a.uri)
		) {
			const c = (l = e.external.registry.get(t)) == null ? void 0 : l.id;
			if (!c) throw new Error("Schema is missing an `id` property");
			o.$id = e.external.uri(c);
		}
		Vo(o, r.defId ? r.schema : (r.def ?? r.schema));
		const i = (u = e.metadataRegistry.get(t)) == null ? void 0 : u.id;
		i !== void 0 && o.id === i && delete o.id;
		const s = ((d = e.external) == null ? void 0 : d.defs) ?? {};
		if (!e.external || e.sharedEmitDoneFor !== e.external)
			for (const c of e.seen.entries()) {
				const f = c[1];
				f.def &&
					f.defId &&
					(f.def.id === f.defId && delete f.def.id, Ht(s, f.defId, f.def));
			}
		e.external && (e.sharedEmitDoneFor = e.external),
			e.external ||
				(Object.keys(s).length > 0 &&
					(e.target === "draft-2020-12" ? (o.$defs = s) : (o.definitions = s)));
		try {
			const c = JSON.parse(JSON.stringify(o));
			return (
				Object.defineProperty(c, "~standard", {
					value: {
						...t["~standard"],
						jsonSchema: {
							input: xs(t, "input", e.processors),
							output: xs(t, "output", e.processors),
						},
					},
					enumerable: !1,
					writable: !1,
				}),
				c
			);
		} catch {
			throw new Error("Error converting schema to JSON.");
		}
	}
	function qe(e, t) {
		const r = t ?? { seen: new Set() };
		if (r.seen.has(e)) return !1;
		r.seen.add(e);
		const n = e._zod.def;
		if (n.type === "transform") return !0;
		if (n.type === "array") return qe(n.element, r);
		if (n.type === "set") return qe(n.valueType, r);
		if (n.type === "lazy") return qe(n.getter(), r);
		if (
			n.type === "promise" ||
			n.type === "optional" ||
			n.type === "nonoptional" ||
			n.type === "nullable" ||
			n.type === "readonly" ||
			n.type === "default" ||
			n.type === "prefault" ||
			n.type === "catch"
		)
			return qe(n.innerType, r);
		if (n.type === "intersection") return qe(n.left, r) || qe(n.right, r);
		if (n.type === "record" || n.type === "map")
			return qe(n.keyType, r) || qe(n.valueType, r);
		if (n.type === "pipe")
			return e._zod.traits.has("$ZodCodec") ? !0 : qe(n.in, r) || qe(n.out, r);
		if (n.type === "object") {
			for (const o in n.shape) if (qe(n.shape[o], r)) return !0;
			return !1;
		}
		if (n.type === "union") {
			for (const o of n.options) if (qe(o, r)) return !0;
			return !1;
		}
		if (n.type === "tuple") {
			for (const o of n.items) if (qe(o, r)) return !0;
			return !!(n.rest && qe(n.rest, r));
		}
		return !1;
	}
	const tC =
			(e, t = {}) =>
			(r) => {
				const n = If({ ...r, processors: t });
				return $e(e, n), Tf(n, e), Of(n, e);
			},
		xs =
			(e, t, r = {}) =>
			(n) => {
				const { libraryOptions: o, target: i } = n ?? {},
					s = If({ ...(o ?? {}), target: i, io: t, processors: r });
				return $e(e, s), Tf(s, e), Of(s, e);
			},
		Un = (e, t, r) => {
			(e[t] === void 0 || r > e[t]) && (e[t] = r);
		},
		Fn = (e, t, r) => {
			(e[t] === void 0 || r < e[t]) && (e[t] = r);
		},
		Mf = (e, t) => {
			Un(e, "minimum", t), Fn(e, "maximum", t);
		},
		Lf = (e, t) => {
			e.multipleOf ?? (e.multipleOf = []),
				e.multipleOf.includes(t) || e.multipleOf.push(t);
		},
		Nf = (e, t) => {
			e.patterns ?? (e.patterns = new Set()), e.patterns.add(t);
		},
		Df = (e, t) => {
			e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
		},
		jf = (e, t) => {
			(e.format = t), t.includes("int") && (e.isInt = !0);
		},
		Bf = (e, t) => Un(e, "minimum", t.minimum),
		Uf = (e, t) => Fn(e, "maximum", t.maximum),
		Ff = (e) => (t, r) => {
			jf(t, r.format);
			const [n, o] = e[r.format];
			Un(t, "minimum", n), Fn(t, "maximum", o);
		},
		Pl = {
			greater_than: (e, t) =>
				Un(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
			less_than: (e, t) =>
				Fn(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
			multiple_of: (e, t) => Lf(e, t.value),
			number_format: Ff(_p),
			bigint_format: Ff(u_),
			min_length: Bf,
			max_length: Uf,
			length_equals: (e, t) => Mf(e, t.length),
			min_size: Bf,
			max_size: Uf,
			size_equals: (e, t) => Mf(e, t.size),
			string_format: (e, t) => {
				jf(e, t.format),
					t.pattern && Nf(e, t.pattern),
					(t.format === "base64" || t.format === "base64url") &&
						(e.contentEncoding = t.format),
					(t.local || t.precision === -1) && (e.laxFormat = !0);
			},
			mime_type: (e, t) => Df(e, t.mime),
		};
	function Xe(e) {
		var i;
		const t = {},
			r = e._zod.def,
			n = e._zod.traits.has("$ZodCheck")
				? [e, ...(r.checks ?? [])]
				: (r.checks ?? []);
		for (const s of n)
			(i = Pl[s._zod.def.check]) == null || i.call(Pl, t, s._zod.def);
		const o = e._zod.bag;
		o.minimum !== void 0 && Un(t, "minimum", o.minimum),
			o.exclusiveMinimum !== void 0 &&
				Un(t, "exclusiveMinimum", o.exclusiveMinimum),
			o.maximum !== void 0 && Fn(t, "maximum", o.maximum),
			o.exclusiveMaximum !== void 0 &&
				Fn(t, "exclusiveMaximum", o.exclusiveMaximum),
			o.multipleOf !== void 0 && Lf(t, o.multipleOf),
			o.format !== void 0 &&
				(t.format ?? (t.format = o.format),
				o.format.includes("int") && (t.isInt = !0)),
			o.mime && Df(t, o.mime);
		for (const s of o.patterns ?? []) Nf(t, s);
		return t;
	}
	const rC = {
			guid: "uuid",
			url: "uri",
			datetime: "date-time",
			json_string: "json-string",
			regex: "",
		},
		nC = new Map([
			[Zp, uS],
			[Cl, cS],
		]),
		Hf = (e) => nC.get(e) ?? e,
		oC = (e, t, r, n) => {
			const o = r;
			o.type = "string";
			const {
				minimum: i,
				maximum: s,
				format: a,
				patterns: l,
				contentEncoding: u,
				laxFormat: d,
			} = Xe(e);
			if (
				(typeof i == "number" && (o.minLength = i),
				typeof s == "number" && (o.maxLength = s),
				a &&
					((o.format = rC[a] ?? a),
					o.format === "" && delete o.format,
					(a === "time" || d) && delete o.format),
				u && (o.contentEncoding = u),
				l && l.size > 0)
			) {
				const c = [...l].map(Hf);
				c.length === 1
					? (o.pattern = c[0].source)
					: c.length > 1 &&
						(o.allOf = [
							...c.map((f) => ({
								...(t.target === "draft-07" ||
								t.target === "draft-04" ||
								t.target === "openapi-3.0"
									? { type: "string" }
									: {}),
								pattern: f.source,
							})),
						]);
			}
		},
		iC = (e, t, r, n) => {
			const o = r,
				{
					minimum: i,
					maximum: s,
					multipleOf: a,
					exclusiveMaximum: l,
					exclusiveMinimum: u,
					isInt: d,
				} = Xe(e);
			o.type = d ? "integer" : "number";
			const c = typeof u == "number" && u >= (i ?? Number.NEGATIVE_INFINITY),
				f = typeof l == "number" && l <= (s ?? Number.POSITIVE_INFINITY),
				p = t.target === "draft-04" || t.target === "openapi-3.0";
			if (
				(c
					? p
						? ((o.minimum = u), (o.exclusiveMinimum = !0))
						: (o.exclusiveMinimum = u)
					: typeof i == "number" && (o.minimum = i),
				f
					? p
						? ((o.maximum = l), (o.exclusiveMaximum = !0))
						: (o.exclusiveMaximum = l)
					: typeof s == "number" && (o.maximum = s),
				a)
			) {
				const h = new Set();
				for (const y of a)
					Number.isFinite(y) && y !== 0
						? h.add(Math.abs(y))
						: Zt(
								e,
								t,
								o,
								n,
								`A multipleOf divisor of ${y} cannot be represented in JSON Schema`,
							);
				const [m, ...g] = h;
				m !== void 0 && (o.multipleOf = m),
					g.length &&
						(o.allOf = [
							...(o.allOf ?? []),
							...g.map((y) => ({ multipleOf: y })),
						]);
			}
		},
		sC = (e, t, r, n) => {
			r.type = "boolean";
		},
		aC = (e, t, r, n) => {
			t.target === "openapi-3.0"
				? ((r.type = "string"), (r.nullable = !0), (r.enum = [null]))
				: (r.type = "null");
		},
		lC = (e, t, r, n) => {
			r.not = {};
		},
		uC = (e, t, r, n) => {},
		cC = (e, t, r, n) => {},
		dC = (e, t, r, n) => {
			Zt(e, t, r, n, "Date cannot be represented in JSON Schema");
		},
		pC = (e, t, r, n) => {
			const o = e._zod.def,
				i = ul(o.entries);
			if (i.length === 0) {
				r.not = {};
				return;
			}
			i.every((s) => typeof s == "number") && (r.type = "number"),
				i.every((s) => typeof s == "string") && (r.type = "string"),
				(r.enum = i);
		},
		fC = (e, t, r, n) => {
			const o = e._zod.def;
			if (o.values.length === 0) {
				r.not = {};
				return;
			}
			const i = [];
			for (const s of o.values)
				if (s === void 0) {
					if (
						Zt(
							e,
							t,
							r,
							n,
							"Literal `undefined` cannot be represented in JSON Schema",
						)
					)
						return;
				} else if (typeof s == "bigint") {
					if (
						Zt(
							e,
							t,
							r,
							n,
							"BigInt literals cannot be represented in JSON Schema",
						)
					)
						return;
					i.push(Number(s));
				} else i.push(s);
			if (i.length !== 0)
				if (i.length === 1) {
					const s = i[0];
					(r.type = s === null ? "null" : typeof s),
						t.target === "draft-04" || t.target === "openapi-3.0"
							? (r.enum = [s])
							: (r.const = s);
				} else
					i.every((s) => typeof s == "number") && (r.type = "number"),
						i.every((s) => typeof s == "string") && (r.type = "string"),
						i.every((s) => typeof s == "boolean") && (r.type = "boolean"),
						i.every((s) => s === null) && (r.type = "null"),
						(r.enum = i);
		},
		hC = (e, t, r, n) => {
			const o = r,
				i = e._zod.pattern;
			if (!i) throw new Error("Pattern not found in template literal");
			(o.type = "string"), (o.pattern = i.source);
		},
		mC = (e, t, r, n) => {
			Zt(e, t, r, n, "Custom types cannot be represented in JSON Schema");
		},
		gC = (e, t, r, n) => {
			Zt(e, t, r, n, "Transforms cannot be represented in JSON Schema");
		},
		yC = (e, t, r, n) => {
			const o = r,
				i = e._zod.def,
				{ minimum: s, maximum: a } = Xe(e);
			typeof s == "number" && (o.minItems = s),
				typeof a == "number" && (o.maxItems = a),
				(o.type = "array"),
				(o.items = $e(i.element, t, { ...n, path: [...n.path, "items"] }));
		};
	function Zo(e) {
		const t = e._zod.def;
		return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform")
			? Zo(t.out)
			: t.type === "catch"
				? Zo(t.innerType)
				: e._zod.optin;
	}
	const vC = (e, t, r, n) => {
			var u;
			const o = r,
				i = e._zod.def,
				s = i.shape;
			if (
				Object.getOwnPropertySymbols(s).length &&
				Zt(e, t, o, n, "Symbol keys cannot be represented in JSON Schema")
			)
				return;
			(o.type = "object"), (o.properties = {});
			for (const d in s)
				Ht(
					o.properties,
					d,
					$e(s[d], t, { ...n, path: [...n.path, "properties", d] }),
				);
			const l = [];
			for (const d of Object.keys(s)) {
				const c = i.shape[d];
				(t.io === "input" ? Zo(c) === void 0 : c._zod.optout === void 0) &&
					l.push(d);
			}
			l.length > 0 && (o.required = l),
				((u = i.catchall) == null ? void 0 : u._zod.def.type) === "never"
					? (o.additionalProperties = !1)
					: i.catchall
						? i.catchall &&
							(o.additionalProperties = $e(i.catchall, t, {
								...n,
								path: [...n.path, "additionalProperties"],
							}))
						: t.io === "output" && (o.additionalProperties = !1);
		},
		bC = (e, t, r, n) => {
			const o = e._zod.def,
				i = o.inclusive === !1,
				s = o.options.map((a, l) =>
					$e(a, t, { ...n, path: [...n.path, i ? "oneOf" : "anyOf", l] }),
				);
			i ? (r.oneOf = s) : (r.anyOf = s);
		},
		wC = (e, t, r, n) => {
			const o = e._zod.def,
				i = $e(o.left, t, { ...n, path: [...n.path, "allOf", 0] }),
				s = $e(o.right, t, { ...n, path: [...n.path, "allOf", 1] }),
				a = (u) => "allOf" in u && Object.keys(u).length === 1,
				l = [...(a(i) ? i.allOf : [i]), ...(a(s) ? s.allOf : [s])];
			(r.allOf = l), t.intersections.push(l);
		},
		kC = (e, t, r, n) => {
			const o = r,
				i = e._zod.def;
			o.type = "array";
			const s = t.target === "draft-2020-12" ? "prefixItems" : "items",
				a =
					t.target === "draft-2020-12" || t.target === "openapi-3.0"
						? "items"
						: "additionalItems",
				l = i.items.map((m, g) => $e(m, t, { ...n, path: [...n.path, s, g] })),
				u = i.rest
					? $e(i.rest, t, {
							...n,
							path: [
								...n.path,
								a,
								...(t.target === "openapi-3.0" ? [i.items.length] : []),
							],
						})
					: null;
			let d = i.items.length;
			for (; d > 0; ) {
				const m = i.items[d - 1];
				if (
					!(t.io === "input" ? Zo(m) !== void 0 : m._zod.optout === "optional")
				)
					break;
				d--;
			}
			const c = i.items.length,
				f = !i.rest;
			t.target === "draft-2020-12"
				? ((o.prefixItems = l),
					f ? (o.items = !1) : u && (o.items = u),
					d > 0 && (o.minItems = d),
					f && (o.maxItems = c))
				: t.target === "openapi-3.0"
					? ((o.items = { anyOf: l }),
						u && o.items.anyOf.push(u),
						d > 0 && (o.minItems = d),
						f && (o.maxItems = c))
					: ((o.items = l),
						f ? (o.additionalItems = !1) : u && (o.additionalItems = u),
						d > 0 && (o.minItems = d),
						f && (o.maxItems = c));
			const { minimum: p, maximum: h } = Xe(e);
			typeof p == "number" && (o.minItems = p),
				typeof h == "number" && (o.maxItems = h);
		};
	function Rl(e, t, r) {
		var h;
		if (t.$ref) {
			if (r.has(t)) return t;
			r.add(t);
			const m = (h = e.get(t)) == null ? void 0 : h.def;
			if (!m) return t;
			const g = Rl(e, m, r);
			return g === m ? t : g;
		}
		for (const m of ["anyOf", "oneOf"]) {
			const g = t[m];
			if (!Array.isArray(g)) continue;
			const y = g.map((b) => Rl(e, b, r));
			y.some((b, w) => b !== g[w]) && (t = { ...t, [m]: y });
		}
		const n = Array.isArray(t.type) ? t.type : [t.type],
			o =
				!n.includes("string") &&
				n.some((m) => m === "number" || m === "integer"),
			i = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
		if (!o && !(i != null && i.some((m) => typeof m == "number"))) return t;
		const {
			minimum: s,
			maximum: a,
			exclusiveMinimum: l,
			exclusiveMaximum: u,
			multipleOf: d,
			format: c,
			id: f,
			...p
		} = t;
		return (
			p.enum
				? (p.enum = p.enum.map((m) => (typeof m == "number" ? String(m) : m)))
				: typeof p.const == "number" && (p.const = String(p.const)),
			o &&
				((p.type = "string"),
				i || (p.pattern = (n.includes("number") ? ls : Mp).source)),
			p
		);
	}
	const Ol = new WeakMap();
	function _C(e) {
		var n;
		const t = new Map();
		for (const o of e.seen.values())
			o.def && !t.has(o.schema) && t.set(o.schema, o);
		const r = new Map();
		for (const o of Ol.get(e) ?? []) {
			const i = e.seen.get(o),
				s =
					(n =
						(i == null ? void 0 : i.def) ?? (i == null ? void 0 : i.schema)) ==
					null
						? void 0
						: n.propertyNames;
			if (!s || s === !0 || r.has(s)) continue;
			const a = Rl(t, s, new Set());
			a !== s && r.set(s, a);
		}
		if (r.size)
			for (const o of e.seen.values())
				for (const i of [o.schema, o.def]) {
					const s = i && r.get(i.propertyNames);
					s && (i.propertyNames = s);
				}
	}
	const SC = (e, t, r, n) => {
			const o = r,
				i = e._zod.def;
			o.type = "object";
			const s = i.keyType,
				a = Xe(s).patterns;
			if (i.mode === "loose" && a && a.size > 0) {
				const d = $e(i.valueType, t, {
					...n,
					path: [...n.path, "patternProperties", "*"],
				});
				o.patternProperties = {};
				for (const c of a) Ht(o.patternProperties, Hf(c).source, d);
			} else {
				if (t.target === "draft-07" || t.target === "draft-2020-12") {
					o.propertyNames = $e(i.keyType, t, {
						...n,
						path: [...n.path, "propertyNames"],
					});
					let d = Ol.get(t);
					d || ((d = []), Ol.set(t, d), t.deferred.push(() => _C(t))),
						d.push(e);
				}
				o.additionalProperties = $e(i.valueType, t, {
					...n,
					path: [...n.path, "additionalProperties"],
				});
			}
			const l = s._zod.values,
				u = t.io === "input" && Zo(i.valueType) !== void 0;
			if (l && !i.partial && !u) {
				const d = [...l].filter(
					(c) => typeof c == "string" || typeof c == "number",
				);
				d.length > 0 && (o.required = d.map(String));
			}
		},
		xC = (e, t, r, n) => {
			const o = e._zod.def,
				i = $e(o.innerType, t, n),
				s = t.seen.get(e);
			t.target === "openapi-3.0"
				? ((s.ref = o.innerType), (r.nullable = !0))
				: (r.anyOf = [i, { type: "null" }]);
		},
		CC = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
		},
		Ml = Symbol();
	function Vf(e, t, r, n, o) {
		let i = !1;
		const s = JSON.stringify(e, (a, l) =>
			typeof l != "bigint" ? l : ((i = !0), null),
		);
		return i
			? (Zt(t, r, n, o, "BigInt defaults cannot be represented in JSON Schema"),
				Ml)
			: JSON.parse(s);
	}
	const $C = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
			const s = Vf(o.defaultValue, e, t, r, n);
			s !== Ml && (r.default = s);
		},
		IC = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			if (((i.ref = o.innerType), t.io !== "input")) return;
			const s = Vf(o.defaultValue, e, t, r, n);
			s !== Ml && (r._prefault = s);
		},
		zC = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
			let s;
			try {
				s = o.catchValue(void 0);
			} catch {
				Zt(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
				return;
			}
			r.default = s;
		},
		TC = (e, t, r, n) => {
			const o = e._zod.def,
				i = o.in._zod.traits.has("$ZodTransform"),
				s = t.io === "input" ? (i ? o.out : o.in) : o.out;
			$e(s, t, n);
			const a = t.seen.get(e);
			a.ref = s;
		},
		EC = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			(i.ref = o.innerType), (r.readOnly = !0);
		},
		Zf = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
		},
		AC = (e, t, r, n) => {
			const o = e._zod.innerType;
			$e(o, t, n);
			const i = t.seen.get(e);
			i.ref = o;
		},
		qf = new WeakSet([Object.prototype, Error.prototype]);
	function Cs(e, t, r) {
		Object.defineProperty(e, t, {
			configurable: !0,
			enumerable: !1,
			get() {
				const n = r(this);
				return (
					Object.defineProperty(this, t, {
						value: n,
						configurable: !0,
						writable: !0,
					}),
					n
				);
			},
			set(n) {
				Object.defineProperty(this, t, {
					value: n,
					configurable: !0,
					writable: !0,
				});
			},
		});
	}
	const Wf = (e, t) => {
			E_.init(e, t), (e.name = "ZodError");
			const r = Object.getPrototypeOf(e);
			qf.has(r) ||
				(qf.add(r),
				Cs(r, "format", (n) => (o) => R_(n, o)),
				Cs(r, "flatten", (n) => (o) => P_(n, o)),
				Cs(r, "addIssue", (n) => (o) => {
					n.issues.push(o), (n.message = JSON.stringify(n.issues, cl, 2));
				}),
				Cs(r, "addIssues", (n) => (o) => {
					n.issues.push(...o), (n.message = JSON.stringify(n.issues, cl, 2));
				}),
				Object.defineProperty(r, "isEmpty", {
					configurable: !0,
					enumerable: !1,
					get() {
						return this.issues.length === 0;
					},
				}));
		},
		PC = T("ZodError", Wf),
		dt = T("ZodError", Wf, void 0, { Parent: Error }),
		RC = bl(dt),
		OC = wl(dt),
		MC = kl(dt),
		LC = _l(dt),
		NC = j_(dt),
		DC = B_(dt),
		jC = U_(dt),
		BC = F_(dt),
		UC = H_(dt),
		FC = V_(dt),
		HC = Z_(dt),
		VC = q_(dt);
	function ZC() {
		ct.localeError || At(t1());
	}
	function qo() {
		ct.memoizer || At({ memoizer: Xx() });
	}
	const we = T(
			"ZodType",
			(e, t) => (ZC(), ge.init(e, t), (e.def = t), (e.type = t.type), e),
			{
				check(...e) {
					const t = this.def;
					return this.clone(
						nt(t, {
							checks: [
								...(t.checks ?? []),
								...e.map((r) =>
									typeof r == "function"
										? {
												_zod: {
													check: r,
													def: { check: "custom" },
													onattach: [],
												},
											}
										: r,
								),
							],
						}),
						{ parent: !0 },
					);
				},
				with(...e) {
					return this.check(...e);
				},
				clone(e, t) {
					return or(this, e, t);
				},
				brand() {
					return this;
				},
				register(e, t) {
					return e.add(this, t), this;
				},
				refine(e, t) {
					return this.check(V$(e, t));
				},
				superRefine(e, t) {
					return this.check(Z$(e, t));
				},
				overwrite(e) {
					return this.check(Bn(e));
				},
				optional() {
					return lh(this);
				},
				exactOptional() {
					return $$(this);
				},
				nullable() {
					return ch(this);
				},
				nullish() {
					return lh(ch(this));
				},
				nonoptional(e) {
					return P$(this, e);
				},
				array() {
					return F(this);
				},
				or(e) {
					return _e([this, e]);
				},
				and(e) {
					return k$(this, e);
				},
				transform(e) {
					return ph(this, ah(e));
				},
				default(e) {
					return T$(this, e);
				},
				prefault(e) {
					return A$(this, e);
				},
				catch(e) {
					return O$(this, e);
				},
				pipe(e) {
					return ph(this, e);
				},
				readonly() {
					return D$(this);
				},
				describe(e) {
					const t = this.clone();
					return Ho.add(t, { description: e }), t;
				},
				meta(...e) {
					if (e.length === 0) return Ho.get(this);
					const t = this.clone();
					return Ho.add(t, e[0]), t;
				},
				isOptional() {
					return this.safeParse(void 0).success;
				},
				isNullable() {
					return this.safeParse(null).success;
				},
				apply(e, ...t) {
					return t.length === 0 ? e(this) : e(this, ...t);
				},
				get "~standard"() {
					return $p(this, "~standard", {
						...jp(this),
						jsonSchema: {
							input: xs(this, "input"),
							output: xs(this, "output"),
						},
					});
				},
				set "~standard"(e) {
					ar(this, "~standard", e);
				},
				parse: function e(t, r) {
					return RC(this, t, r, { callee: e });
				},
				parseAsync: async function e(t, r) {
					return await OC(this, t, r, { callee: e });
				},
				safeParse(e, t) {
					return MC(this, e, t);
				},
				async safeParseAsync(e, t) {
					return LC(this, e, t);
				},
				get spa() {
					return this == null ? void 0 : this.safeParseAsync;
				},
				set spa(e) {
					ar(this, "spa", e);
				},
				validate(e, t) {
					return L_(this, e, t);
				},
				validateAsync(e, t) {
					return D_(this, e, t);
				},
				encode: function e(t, r) {
					return NC(this, t, r, { callee: e });
				},
				decode: function e(t, r) {
					return DC(this, t, r, { callee: e });
				},
				encodeAsync: async function e(t, r) {
					return await jC(this, t, r, { callee: e });
				},
				decodeAsync: async function e(t, r) {
					return await BC(this, t, r, { callee: e });
				},
				safeEncode(e, t) {
					return UC(this, e, t);
				},
				safeDecode(e, t) {
					return FC(this, e, t);
				},
				async safeEncodeAsync(e, t) {
					return HC(this, e, t);
				},
				async safeDecodeAsync(e, t) {
					return VC(this, e, t);
				},
				toJSONSchema(e) {
					return tC(this, {})(e);
				},
				get description() {
					var e;
					return (e = Ho.get(this)) == null ? void 0 : e.description;
				},
				get _def() {
					return this._zod.def;
				},
			},
		),
		Kf = T(
			"_ZodString",
			(e, t) => {
				ds.init(e, t),
					we.init(e, t),
					(e._zod.processJSONSchema = (r, n, o) => oC(e, r, n));
			},
			ml(
				{
					format: (e) => Xe(e).format ?? null,
					minLength: (e) => Xe(e).minimum ?? null,
					maxLength: (e) => Xe(e).maximum ?? null,
				},
				{
					regex(...e) {
						return this.check(D1(...e));
					},
					includes(...e) {
						return this.check(U1(...e));
					},
					startsWith(...e) {
						return this.check(F1(...e));
					},
					endsWith(...e) {
						return this.check(H1(...e));
					},
					min(...e) {
						return this.check(Ss(...e));
					},
					max(...e) {
						return this.check(Cf(...e));
					},
					length(...e) {
						return this.check($f(...e));
					},
					nonempty(...e) {
						return this.check(Ss(1, ...e));
					},
					lowercase(e) {
						return this.check(j1(e));
					},
					uppercase(e) {
						return this.check(B1(e));
					},
					trim() {
						return this.check(Z1());
					},
					normalize(...e) {
						return this.check(V1(...e));
					},
					toLowerCase() {
						return this.check(q1());
					},
					toUpperCase() {
						return this.check(W1());
					},
					slugify() {
						return this.check(K1());
					},
				},
			),
		),
		Jf = T(
			"ZodString",
			(e, t) => {
				ds.init(e, t), Kf.init(e, t);
			},
			{
				email(e) {
					return this.check(vf(Gf, e));
				},
				url(e) {
					return this.check(wf(Xf, e));
				},
				jwt(e) {
					return this.check(k1(d$, e));
				},
				emoji(e) {
					return this.check(l1(XC, e));
				},
				guid(e) {
					return this.check(o1(GC, e));
				},
				uuid(e) {
					return this.check(bf(Wo, e));
				},
				uuidv4(e) {
					return this.check(i1(Wo, e));
				},
				uuidv6(e) {
					return this.check(s1(Wo, e));
				},
				uuidv7(e) {
					return this.check(a1(Wo, e));
				},
				nanoid(e) {
					return this.check(u1(QC, e));
				},
				cuid(e) {
					return this.check(c1(e$, e));
				},
				cuid2(e) {
					return this.check(d1(t$, e));
				},
				ulid(e) {
					return this.check(kf(Qf, e));
				},
				base64(e) {
					return this.check(v1(l$, e));
				},
				base64url(e) {
					return this.check(b1(u$, e));
				},
				xid(e) {
					return this.check(p1(r$, e));
				},
				ksuid(e) {
					return this.check(f1(n$, e));
				},
				ipv4(e) {
					return this.check(h1(o$, e));
				},
				ipv6(e) {
					return this.check(m1(i$, e));
				},
				cidrv4(e) {
					return this.check(g1(s$, e));
				},
				cidrv6(e) {
					return this.check(y1(a$, e));
				},
				e164(e) {
					return this.check(w1(c$, e));
				},
				datetime(e) {
					return this.check(_1(qC, e));
				},
				date(e) {
					return this.check(S1(WC, e));
				},
				time(e) {
					return this.check(x1(KC, e));
				},
				duration(e) {
					return this.check(C1(JC, e));
				},
			},
		);
	function v(e) {
		return n1(Jf, e);
	}
	const Ie = T("ZodStringFormat", (e, t) => {
			Ce.init(e, t), Kf.init(e, t);
		}),
		qC = T("ZodISODateTime", (e, t) => {
			ex.init(e, t), Ie.init(e, t);
		}),
		WC = T("ZodISODate", (e, t) => {
			tx.init(e, t), Ie.init(e, t);
		}),
		KC = T("ZodISOTime", (e, t) => {
			rx.init(e, t), Ie.init(e, t);
		}),
		JC = T("ZodISODuration", (e, t) => {
			nx.init(e, t), Ie.init(e, t);
		}),
		Gf = T("ZodEmail", (e, t) => {
			BS.init(e, t), Ie.init(e, t);
		});
	function Yf(e) {
		return vf(Gf, e);
	}
	const GC = T("ZodGUID", (e, t) => {
			DS.init(e, t), Ie.init(e, t);
		}),
		Wo = T("ZodUUID", (e, t) => {
			jS.init(e, t), Ie.init(e, t);
		});
	function D(e) {
		return bf(Wo, e);
	}
	const Xf = T("ZodURL", (e, t) => {
		qS.init(e, t), Ie.init(e, t);
	});
	function YC(e) {
		return wf(Xf, e);
	}
	const XC = T("ZodEmoji", (e, t) => {
			WS.init(e, t), Ie.init(e, t);
		}),
		QC = T("ZodNanoID", (e, t) => {
			KS.init(e, t), Ie.init(e, t);
		}),
		e$ = T("ZodCUID", (e, t) => {
			JS.init(e, t), Ie.init(e, t);
		}),
		t$ = T("ZodCUID2", (e, t) => {
			GS.init(e, t), Ie.init(e, t);
		}),
		Qf = T("ZodULID", (e, t) => {
			YS.init(e, t), Ie.init(e, t);
		});
	function Hn(e) {
		return kf(Qf, e);
	}
	const r$ = T("ZodXID", (e, t) => {
			XS.init(e, t), Ie.init(e, t);
		}),
		n$ = T("ZodKSUID", (e, t) => {
			QS.init(e, t), Ie.init(e, t);
		}),
		o$ = T("ZodIPv4", (e, t) => {
			ox.init(e, t), Ie.init(e, t);
		}),
		i$ = T("ZodIPv6", (e, t) => {
			sx.init(e, t), Ie.init(e, t);
		}),
		s$ = T("ZodCIDRv4", (e, t) => {
			ax.init(e, t), Ie.init(e, t);
		}),
		a$ = T("ZodCIDRv6", (e, t) => {
			ux.init(e, t), Ie.init(e, t);
		}),
		l$ = T("ZodBase64", (e, t) => {
			cx.init(e, t), Ie.init(e, t);
		}),
		u$ = T("ZodBase64URL", (e, t) => {
			px.init(e, t), Ie.init(e, t);
		}),
		c$ = T("ZodE164", (e, t) => {
			fx.init(e, t), Ie.init(e, t);
		}),
		d$ = T("ZodJWT", (e, t) => {
			mx.init(e, t), Ie.init(e, t);
		}),
		Ll = T(
			"ZodNumber",
			(e, t) => {
				qp.init(e, t),
					we.init(e, t),
					(e._zod.processJSONSchema = (r, n, o) => iC(e, r, n, o)),
					(e.isFinite = !0);
			},
			ml(
				{
					minValue: (e) => {
						const { minimum: t, exclusiveMinimum: r } = Xe(e);
						return Math.max(
							t ?? Number.NEGATIVE_INFINITY,
							r ?? Number.NEGATIVE_INFINITY,
						);
					},
					maxValue: (e) => {
						const { maximum: t, exclusiveMaximum: r } = Xe(e);
						return Math.min(
							t ?? Number.POSITIVE_INFINITY,
							r ?? Number.POSITIVE_INFINITY,
						);
					},
					isInt: (e) => {
						const { isInt: t, multipleOf: r } = Xe(e);
						return !!t || !!(r != null && r.some(Number.isSafeInteger));
					},
					format: (e) => Xe(e).format ?? null,
				},
				{
					gt(e, t) {
						return this.check(Sf(e, t));
					},
					gte(e, t) {
						return this.check(_s(e, t));
					},
					min(e, t) {
						return this.check(_s(e, t));
					},
					lt(e, t) {
						return this.check(_f(e, t));
					},
					lte(e, t) {
						return this.check(ks(e, t));
					},
					max(e, t) {
						return this.check(ks(e, t));
					},
					int(e) {
						return this.check(th(e));
					},
					safe(e) {
						return this.check(th(e));
					},
					positive(e) {
						return this.check(Sf(0, e));
					},
					nonnegative(e) {
						return this.check(_s(0, e));
					},
					negative(e) {
						return this.check(_f(0, e));
					},
					nonpositive(e) {
						return this.check(ks(0, e));
					},
					multipleOf(e, t) {
						return this.check(xf(e, t));
					},
					step(e, t) {
						return this.check(xf(e, t));
					},
					finite() {
						return this;
					},
				},
			),
		);
	function ae(e) {
		return $1(Ll, e);
	}
	const eh = T("ZodNumberFormat", (e, t) => {
		gx.init(e, t), Ll.init(e, t);
	});
	function th(e) {
		return z1(eh, e);
	}
	function $s(e) {
		return T1(eh, e);
	}
	const Nl = T("ZodBoolean", (e, t) => {
		Wp.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => sC(e, r, n));
	});
	function B(e) {
		return E1(Nl, e);
	}
	const p$ = T("ZodNull", (e, t) => {
		yx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => aC(e, r, n));
	});
	function f$(e) {
		return P1(p$, e);
	}
	const h$ = T("ZodAny", (e, t) => {
		vx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => uC());
	});
	function Ko() {
		return R1(h$);
	}
	const m$ = T("ZodUnknown", (e, t) => {
		bx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => cC());
	});
	function Is() {
		return O1(m$);
	}
	const g$ = T("ZodNever", (e, t) => {
		wx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => lC(e, r, n));
	});
	function rh(e) {
		return M1(g$, e);
	}
	const nh = T(
		"ZodDate",
		(e, t) => {
			kx.init(e, t),
				we.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => dC(e, r, n, o)),
				(e.min = (r, n) => e.check(_s(r, n))),
				(e.max = (r, n) => e.check(ks(r, n)));
		},
		ml(
			{
				minDate: (e) => {
					const { minimum: t } = Xe(e);
					return t ? new Date(t) : null;
				},
				maxDate: (e) => {
					const { maximum: t } = Xe(e);
					return t ? new Date(t) : null;
				},
			},
			{},
		),
	);
	function y$(e) {
		return L1(nh, e);
	}
	const v$ = T(
		"ZodArray",
		(e, t) => {
			qo(),
				xx.init(e, t),
				we.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => yC(e, r, n, o)),
				(e.element = t.element);
		},
		{
			min(e, t) {
				return this.check(Ss(e, t));
			},
			nonempty(e) {
				return this.check(Ss(1, e));
			},
			max(e, t) {
				return this.check(Cf(e, t));
			},
			length(e, t) {
				return this.check($f(e, t));
			},
			unwrap() {
				return this.element;
			},
		},
	);
	function F(e, t) {
		return J1(v$, e, t);
	}
	const oh = T(
		"ZodObject",
		(e, t) => {
			qo(),
				Ix.init(e, t),
				we.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => vC(e, r, n, o)),
				S_(e, "shape", (r) => r._zod.def.shape, !1);
		},
		{
			keyof() {
				return Y(Object.keys(this._zod.def.shape));
			},
			catchall(e) {
				return this.clone(nt(this._zod.def, { catchall: e }));
			},
			passthrough() {
				return this.clone(nt(this._zod.def, { catchall: Is() }));
			},
			loose() {
				return this.clone(nt(this._zod.def, { catchall: Is() }));
			},
			strict() {
				return this.clone(nt(this._zod.def, { catchall: rh() }));
			},
			strip() {
				return this.clone(nt(this._zod.def, { catchall: void 0 }));
			},
			extend(e) {
				return p_(this, e);
			},
			safeExtend(e) {
				return f_(this, e);
			},
			merge(e) {
				return h_(this, e);
			},
			pick(e) {
				return c_(this, e);
			},
			omit(e) {
				return d_(this, e);
			},
			partial(...e) {
				return xp(jl, this, e[0]);
			},
			exactPartial(...e) {
				return xp(uh, this, e[0], "exactPartial");
			},
			required(...e) {
				return m_(dh, this, e[0]);
			},
		},
	);
	function I(e, t) {
		const r = { type: "object", shape: e ?? {}, ...q(t) };
		return new oh(r);
	}
	function Jo(e, t) {
		return new oh({ type: "object", shape: e, catchall: rh(), ...q(t) });
	}
	const ih = T("ZodUnion", (e, t) => {
		Xp.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => bC(e, r, n, o)),
			(e.options = t.options);
	});
	function _e(e, t) {
		return new ih({ type: "union", options: e, ...q(t) });
	}
	const b$ = T("ZodDiscriminatedUnion", (e, t) => {
		ih.init(e, t), Tx.init(e, t);
	});
	function qt(e, t, r) {
		return new b$({ type: "union", options: t, discriminator: e, ...q(r) });
	}
	const w$ = T("ZodIntersection", (e, t) => {
		Ex.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => wC(e, r, n, o));
	});
	function k$(e, t) {
		return new w$({ type: "intersection", left: e, right: t });
	}
	const _$ = T(
		"ZodTuple",
		(e, t) => {
			qo(),
				Ax.init(e, t),
				we.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => kC(e, r, n, o));
		},
		{
			rest(e) {
				return this.clone({ ...this._zod.def, rest: e });
			},
			partial() {
				var t;
				const e = this._zod.def;
				if ((t = e.checks) != null && t.length)
					throw new Error(
						".partial() cannot be used on tuple schemas containing refinements",
					);
				return this.clone({
					...e,
					items: e.items.map((r) => new jl({ type: "optional", innerType: r })),
				});
			},
		},
	);
	function S$(e, t, r) {
		const n = t instanceof ge,
			o = n ? r : t,
			i = n ? t : null;
		return new _$({ type: "tuple", items: e, rest: i, ...q(o) });
	}
	const sh = T("ZodRecord", (e, t) => {
		qo(),
			Px.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => SC(e, r, n, o)),
			(e.keyType = t.keyType),
			(e.valueType = t.valueType);
	});
	function ye(e, t, r) {
		return !t || !t._zod
			? new sh({ type: "record", keyType: v(), valueType: e, ...q(t) })
			: new sh({ type: "record", keyType: e, valueType: t, ...q(r) });
	}
	const Dl = T("ZodEnum", (e, t) => {
		Rx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (n, o, i) => pC(e, n, o)),
			(e.enum = t.entries),
			(e.options = [...e._zod.values]);
		const r = new Set(Object.keys(t.entries));
		(e.extract = (n, o) => {
			const i = {};
			for (const s of n)
				if (r.has(s)) i[s] = t.entries[s];
				else throw new Error(`Key ${s} not found in enum`);
			return new Dl({ ...t, checks: [], ...q(o), entries: i });
		}),
			(e.exclude = (n, o) => {
				const i = { ...t.entries };
				for (const s of n)
					if (r.has(s)) delete i[s];
					else throw new Error(`Key ${s} not found in enum`);
				return new Dl({ ...t, checks: [], ...q(o), entries: i });
			});
	});
	function Y(e, t) {
		const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
		return new Dl({ type: "enum", entries: r, ...q(t) });
	}
	const x$ = T("ZodLiteral", (e, t) => {
		Ox.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => fC(e, r, n, o)),
			(e.values = new Set(t.values)),
			Object.defineProperty(e, "value", {
				get() {
					if (t.values.length > 1)
						throw new Error(
							"This schema contains multiple valid literal values. Use `.values` instead.",
						);
					return t.values[0];
				},
			});
	});
	function U(e, t) {
		return new x$({
			type: "literal",
			values: Array.isArray(e) ? e : [e],
			...q(t),
		});
	}
	const C$ = T("ZodTransform", (e, t) => {
		qo(),
			Mx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => gC(e, r, n, o)),
			(e._zod.parse = (r, n) => {
				if (n.direction === "backward") throw new Ep(e.constructor.name);
				r.addIssue = (i) => {
					if (typeof i == "string") r.issues.push(Bo(i, r.value, t));
					else {
						const s = i;
						s.fatal && (s.continue = !1),
							s.code ?? (s.code = "custom"),
							"input" in s || (s.input = r.value),
							s.inst ?? (s.inst = e),
							r.issues.push(Bo(s));
					}
				};
				const o = t.transform(r.value, r);
				return o instanceof Promise
					? o.then((i) => ((r.value = i), r))
					: ((r.value = o), r);
			});
	});
	function ah(e) {
		return new C$({ type: "transform", transform: e });
	}
	const jl = T("ZodOptional", (e, t) => {
		of.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => Zf(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function lh(e) {
		return new jl({ type: "optional", innerType: e });
	}
	const uh = T("ZodExactOptional", (e, t) => {
		Lx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => Zf(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function $$(e) {
		return new uh({ type: "optional", innerType: e });
	}
	const I$ = T("ZodNullable", (e, t) => {
		Nx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => xC(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function ch(e) {
		return new I$({ type: "nullable", innerType: e });
	}
	const z$ = T("ZodDefault", (e, t) => {
		Dx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => $C(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType),
			(e.removeDefault = e.unwrap);
	});
	function T$(e, t) {
		return new z$({
			type: "default",
			innerType: e,
			get defaultValue() {
				return typeof t == "function" ? t() : wp(t);
			},
		});
	}
	const E$ = T("ZodPrefault", (e, t) => {
		jx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => IC(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function A$(e, t) {
		return new E$({
			type: "prefault",
			innerType: e,
			get defaultValue() {
				return typeof t == "function" ? t() : wp(t);
			},
		});
	}
	const dh = T("ZodNonOptional", (e, t) => {
		Bx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => CC(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function P$(e, t) {
		return new dh({ type: "nonoptional", innerType: e, ...q(t) });
	}
	const R$ = T("ZodCatch", (e, t) => {
		Ux.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => zC(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType),
			(e.removeCatch = e.unwrap);
	});
	function O$(e, t) {
		return new R$({
			type: "catch",
			innerType: e,
			catchValue: typeof t == "function" ? t : C_(t),
		});
	}
	const Bl = T("ZodPipe", (e, t) => {
		uf.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => TC(e, r, n, o)),
			(e.in = t.in),
			(e.out = t.out);
	});
	function ph(e, t) {
		return new Bl({ type: "pipe", in: e, out: t });
	}
	const M$ = T("ZodCodec", (e, t) => {
			Bl.init(e, t), cf.init(e, t);
		}),
		L$ = T("ZodPreprocess", (e, t) => {
			Bl.init(e, t), Fx.init(e, t);
		}),
		N$ = T("ZodReadonly", (e, t) => {
			Hx.init(e, t),
				we.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => EC(e, r, n, o)),
				(e.unwrap = () => e._zod.def.innerType);
		});
	function D$(e) {
		return new N$({ type: "readonly", innerType: e });
	}
	const j$ = T("ZodTemplateLiteral", (e, t) => {
		Zx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => hC(e, r, n));
	});
	function B$(e, t) {
		return new j$({ type: "template_literal", parts: e, ...q(t) });
	}
	const U$ = T("ZodLazy", (e, t) => {
		qx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => AC(e, r, n, o)),
			(e.unwrap = () => e._zod.def.getter());
	});
	function F$(e) {
		return new U$({ type: "lazy", getter: e });
	}
	const H$ = T("ZodCustom", (e, t) => {
		Wx.init(e, t),
			we.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => mC(e, r, n, o));
	});
	function V$(e, t = {}) {
		return G1(H$, e, t);
	}
	function Z$(e, t) {
		return Y1(e, t);
	}
	const ur = (...e) => Q1({ Codec: M$, Boolean: Nl, String: Jf }, ...e);
	function fh(e, t) {
		return new L$({ type: "pipe", in: ah(e), out: t });
	}
	function Kr(e) {
		return I1(Ll, e);
	}
	function je(e) {
		return A1(Nl, e);
	}
	function Be(e) {
		return N1(nh, e);
	}
	const q$ = v().trim().min(1, "Enter a label"),
		Ul = I({ id: D().optional(), label: q$ }),
		hh = Ul.extend({ isUnsure: B().default(!1) });
	I({
		shuffleItems: B().default(!0),
		items: F(Ul).min(2).max(20),
		categories: F(hh).min(2).max(6),
	}).superRefine(({ items: e, categories: t }, r) => {
		for (const [n, o] of [
			["items", e],
			["categories", t],
		]) {
			const i = new Set(),
				s = new Set();
			o.forEach(({ id: a, label: l }, u) => {
				const d = l.toLowerCase();
				s.has(d) &&
					r.addIssue({
						code: "custom",
						path: [n, u, "label"],
						message: "Use a unique label",
					}),
					s.add(d),
					a &&
						i.has(a) &&
						r.addIssue({
							code: "custom",
							path: [n, u, "id"],
							message: "Duplicate ID",
						}),
					a && i.add(a);
			});
		}
		t.filter((n) => n.isUnsure).length > 1 &&
			r.addIssue({
				code: "custom",
				path: ["categories"],
				message: "Use at most one Unsure category",
			});
	});
	const W$ = I({
			id: D(),
			shuffleItems: B(),
			items: F(Ul.required({ id: !0 }))
				.min(2)
				.max(20),
			categories: F(hh.required({ id: !0 }))
				.min(2)
				.max(6),
		}),
		Go = Jo({
			definitionId: D(),
			placements: ye(D(), D()).refine((e) => Object.keys(e).length <= 20),
			categoryOrder: ye(D(), F(D()).min(1).max(20)).optional(),
		});
	function mh(e, t, r = !1) {
		const { placements: n, categoryOrder: o } = t,
			i = new Set(e.categories.map((l) => l.id));
		if (t.definitionId !== e.id) return !1;
		const s = Object.keys(n).length;
		if (!s) return r && !Object.keys(o ?? {}).length;
		if (s !== e.items.length || !e.items.every((l) => i.has(n[l.id])))
			return !1;
		if (!o) return !0;
		const a = new Set();
		for (const [l, u] of Object.entries(o)) {
			if (!i.has(l)) return !1;
			for (const d of u) {
				if (a.has(d) || n[d] !== l) return !1;
				a.add(d);
			}
		}
		return a.size === s;
	}
	const K$ = {
			body: "Choose a category for each item.",
			unplaced: "Unplaced",
			nextItem: "Item to place",
			moveTo: "Move to",
			review: "Review placements",
			reset: "Reset sort",
			unplace: "Remove from category",
			dropHere: "Drop here",
			moveEarlier: "Move earlier",
			moveLater: "Move later",
			progress: (e, t) => `${e} of ${t} placed`,
			incomplete: "Place every item in a category.",
		},
		Fl = {
			no: {
				body: "Velg en kategori for hvert element.",
				unplaced: "Ikke plassert",
				nextItem: "Element som skal plasseres",
				moveTo: "Flytt til",
				review: "Se plasseringene",
				reset: "Nullstill sorteringen",
				unplace: "Fjern fra kategorien",
				dropHere: "Slipp her",
				moveEarlier: "Flytt opp",
				moveLater: "Flytt ned",
				progress: (e, t) => `${e} av ${t} plassert`,
				incomplete: "Plasser alle elementene i en kategori.",
			},
			nn: {
				body: "Vel ein kategori for kvart element.",
				unplaced: "Ikkje plassert",
				nextItem: "Element som skal plasserast",
				moveTo: "Flytt til",
				review: "Sjå plasseringane",
				reset: "Nullstill sorteringa",
				unplace: "Fjern frå kategorien",
				dropHere: "Slepp her",
				moveEarlier: "Flytt opp",
				moveLater: "Flytt ned",
				progress: (e, t) => `${e} av ${t} plasserte`,
				incomplete: "Plasser alle elementa i ein kategori.",
			},
			sv: {
				body: "Välj en kategori för varje objekt.",
				unplaced: "Ej placerade",
				nextItem: "Objekt att placera",
				moveTo: "Flytta till",
				review: "Granska placeringarna",
				reset: "Återställ sorteringen",
				unplace: "Ta bort från kategorin",
				dropHere: "Släpp här",
				moveEarlier: "Flytta upp",
				moveLater: "Flytta ned",
				progress: (e, t) => `${e} av ${t} placerade`,
				incomplete: "Placera alla objekt i en kategori.",
			},
			de: {
				body: "Wählen Sie für jedes Element eine Kategorie aus.",
				unplaced: "Nicht zugeordnet",
				nextItem: "Element zum Zuordnen",
				moveTo: "Verschieben nach",
				review: "Zuordnungen prüfen",
				reset: "Sortierung zurücksetzen",
				unplace: "Aus Kategorie entfernen",
				dropHere: "Hier ablegen",
				moveEarlier: "Nach oben verschieben",
				moveLater: "Nach unten verschieben",
				progress: (e, t) => `${e} von ${t} zugeordnet`,
				incomplete: "Ordnen Sie jedes Element einer Kategorie zu.",
			},
			pl: {
				body: "Wybierz kategorię dla każdego elementu.",
				unplaced: "Nieprzypisane",
				nextItem: "Element do przypisania",
				moveTo: "Przenieś do",
				review: "Sprawdź przypisania",
				reset: "Zresetuj sortowanie",
				unplace: "Usuń z kategorii",
				dropHere: "Upuść tutaj",
				moveEarlier: "Przenieś wyżej",
				moveLater: "Przenieś niżej",
				progress: (e, t) => `Przypisano ${e} z ${t}`,
				incomplete: "Przypisz każdy element do kategorii.",
			},
			pt: {
				body: "Escolha uma categoria para cada item.",
				unplaced: "Sem categoria",
				nextItem: "Item a classificar",
				moveTo: "Mover para",
				review: "Rever categorias",
				reset: "Reiniciar classificação",
				unplace: "Remover da categoria",
				dropHere: "Largue aqui",
				moveEarlier: "Mover para cima",
				moveLater: "Mover para baixo",
				progress: (e, t) => `${e} de ${t} classificados`,
				incomplete: "Coloque cada item numa categoria.",
			},
		};
	function J$(e) {
		const t = e == null ? void 0 : e.toLowerCase().split(/[-_]/)[0];
		return t === "nb"
			? Fl.no
			: ((t && Object.hasOwn(Fl, t) ? Fl[t] : void 0) ?? K$);
	}
	function gh(e, t, r, n) {
		if (e === 1) return t;
		const o = e % 10,
			i = e % 100;
		return o >= 2 && o <= 4 && (i < 12 || i > 14) ? r : n;
	}
	const Hl = (e) => gh(e, "znak", "znaki", "znaków"),
		Yo = (e) => gh(e, "opcję", "opcje", "opcji"),
		yh = {
			en: {
				minLength: (e) => `At least ${e} character${e > 1 ? "s" : ""}`,
				inputLengthMaximum: (e) => `Up to ${e} character${e > 1 ? "s" : ""}`,
				inputLengthRange: (e, t) => `At least ${e}, max ${t} characters`,
				maxLength: (e) => `Text exceeds ${e} character limit`,
				selectionMin: (e) =>
					`Please select at least ${e} option${e > 1 ? "s" : ""}`,
				selectionMax: (e) =>
					`Please select no more than ${e} option${e > 1 ? "s" : ""}`,
				selectionRange: (e, t) =>
					`Select at least ${e} option${e > 1 ? "s" : ""}, max ${t}`,
				selectionBetween: (e, t) => `Select ${e} to ${t} options`,
				selectionAtLeast: (e) => `Select at least ${e}`,
				selectionUpTo: (e) => `Select max ${e}`,
				optionRequired: "Please select an option",
				invalidEmail: "Invalid email address",
				consentRequired: "Please provide consent to store your information",
				contactInfoRequired: "Please provide your contact information",
				emailRequired: "Please provide your email address",
			},
			pt: {
				minLength: (e) => `Mínimo ${e} caractere${e > 1 ? "s" : ""}`,
				inputLengthMaximum: (e) => `Máximo ${e} caractere${e > 1 ? "s" : ""}`,
				inputLengthRange: (e, t) => `Mínimo ${e}, máximo ${t} caracteres`,
				maxLength: (e) => `Texto excede o limite de ${e} caracteres`,
				selectionMin: (e) =>
					`Selecione pelo menos ${e} opç${e > 1 ? "ões" : "ão"}`,
				selectionMax: (e) =>
					`Selecione no máximo ${e} opç${e > 1 ? "ões" : "ão"}`,
				selectionRange: (e, t) =>
					`Selecione pelo menos ${e} opç${e > 1 ? "ões" : "ão"}, no máximo ${t}`,
				selectionBetween: (e, t) => `Selecione entre ${e} e ${t} opções`,
				selectionAtLeast: (e) =>
					`Selecione pelo menos ${e} opç${e > 1 ? "ões" : "ão"}`,
				selectionUpTo: (e) => `Selecione até ${e} opç${e > 1 ? "ões" : "ão"}`,
				optionRequired: "Selecione uma opção",
				invalidEmail: "Endereço de email inválido",
				consentRequired:
					"Forneça consentimento para armazenar suas informações",
				contactInfoRequired: "Forneça suas informações de contato",
				emailRequired: "Forneça seu endereço de email",
			},
			de: {
				minLength: (e) => `Mindestens ${e} Zeichen`,
				inputLengthMaximum: (e) => `Höchstens ${e} Zeichen`,
				inputLengthRange: (e, t) => `Mindestens ${e}, höchstens ${t} Zeichen`,
				maxLength: (e) => `Text überschreitet das Limit von ${e} Zeichen`,
				selectionMin: (e) =>
					`Bitte wählen Sie mindestens ${e} Option${e > 1 ? "en" : ""}`,
				selectionMax: (e) =>
					`Bitte wählen Sie höchstens ${e} Option${e > 1 ? "en" : ""}`,
				selectionRange: (e, t) =>
					`Wählen Sie mindestens ${e} Option${e > 1 ? "en" : ""}, maximal ${t}`,
				selectionBetween: (e, t) =>
					`Wählen Sie zwischen ${e} und ${t} Optionen`,
				selectionAtLeast: (e) =>
					`Wählen Sie mindestens ${e} Option${e > 1 ? "en" : ""}`,
				selectionUpTo: (e) =>
					`Wählen Sie bis zu ${e} Option${e > 1 ? "en" : ""}`,
				optionRequired: "Bitte wählen Sie eine Option",
				invalidEmail: "Ungültige E-Mail-Adresse",
				consentRequired:
					"Bitte geben Sie Ihre Einwilligung zur Speicherung Ihrer Daten",
				contactInfoRequired: "Bitte geben Sie Ihre Kontaktinformationen an",
				emailRequired: "Bitte geben Sie Ihre E-Mail-Adresse an",
			},
			no: {
				minLength: (e) => `Minst ${e} tegn`,
				inputLengthMaximum: (e) => `Maks ${e} tegn`,
				inputLengthRange: (e, t) => `Minst ${e}, maks ${t} tegn`,
				maxLength: (e) => `Tekst overskrider ${e} tegn`,
				selectionMin: (e) => `Velg minst ${e} alternativ${e > 1 ? "er" : ""}`,
				selectionMax: (e) =>
					`Velg maksimalt ${e} alternativ${e > 1 ? "er" : ""}`,
				selectionRange: (e, t) =>
					`Velg minst ${e} alternativ${e > 1 ? "er" : ""}, maks ${t}`,
				selectionBetween: (e, t) => `Velg mellom ${e} og ${t} alternativer`,
				selectionAtLeast: (e) =>
					`Velg minst ${e} alternativ${e > 1 ? "er" : ""}`,
				selectionUpTo: (e) => `Velg opptil ${e} alternativ${e > 1 ? "er" : ""}`,
				optionRequired: "Velg et alternativ",
				invalidEmail: "Ugyldig e-postadresse",
				consentRequired: "Gi samtykke til å lagre informasjonen din",
				contactInfoRequired: "Oppgi kontaktinformasjonen din",
				emailRequired: "Oppgi e-postadressen din",
			},
			nn: {
				minLength: (e) => `Minst ${e} teikn`,
				inputLengthMaximum: (e) => `Maks ${e} teikn`,
				inputLengthRange: (e, t) => `Minst ${e}, maks ${t} teikn`,
				maxLength: (e) => `Teksten er lengre enn grensa på ${e} teikn`,
				selectionMin: (e) => `Vel minst ${e} alternativ`,
				selectionMax: (e) => `Vel maksimalt ${e} alternativ`,
				selectionRange: (e, t) => `Vel minst ${e} alternativ, maks ${t}`,
				selectionBetween: (e, t) => `Vel mellom ${e} og ${t} alternativ`,
				selectionAtLeast: (e) => `Vel minst ${e} alternativ`,
				selectionUpTo: (e) => `Vel opptil ${e} alternativ`,
				optionRequired: "Vel eit alternativ",
				invalidEmail: "Ugyldig e-postadresse",
				consentRequired: "Samtykk til at vi lagrar informasjonen din",
				contactInfoRequired: "Oppgi kontaktinformasjonen din",
				emailRequired: "Oppgi e-postadressa di",
			},
			sv: {
				minLength: (e) => `Minst ${e} tecken`,
				inputLengthMaximum: (e) => `Högst ${e} tecken`,
				inputLengthRange: (e, t) => `Minst ${e}, högst ${t} tecken`,
				maxLength: (e) => `Text överskrider ${e} tecken`,
				selectionMin: (e) => `Välj minst ${e} alternativ`,
				selectionMax: (e) => `Välj högst ${e} alternativ`,
				selectionRange: (e, t) => `Välj minst ${e} alternativ, max ${t}`,
				selectionBetween: (e, t) => `Välj mellan ${e} och ${t} alternativ`,
				selectionAtLeast: (e) => `Välj minst ${e} alternativ`,
				selectionUpTo: (e) => `Välj upp till ${e} alternativ`,
				optionRequired: "Välj ett alternativ",
				invalidEmail: "Ogiltig e-postadress",
				consentRequired: "Ge samtycke för att lagra din information",
				contactInfoRequired: "Ange din kontaktinformation",
				emailRequired: "Ange din e-postadress",
			},
			pl: {
				minLength: (e) => `Co najmniej ${e} ${Hl(e)}`,
				inputLengthMaximum: (e) => `Maksymalnie ${e} ${Hl(e)}`,
				inputLengthRange: (e, t) =>
					`Co najmniej ${e}, maksymalnie ${t} ${Hl(t)}`,
				maxLength: (e) => `Tekst przekracza limit ${e} znaków`,
				selectionMin: (e) => `Wybierz co najmniej ${e} ${Yo(e)}`,
				selectionMax: (e) => `Wybierz maksymalnie ${e} ${Yo(e)}`,
				selectionRange: (e, t) =>
					`Wybierz co najmniej ${e} ${Yo(e)}, maksymalnie ${t}`,
				selectionBetween: (e, t) => `Wybierz od ${e} do ${t} opcji`,
				selectionAtLeast: (e) => `Wybierz co najmniej ${e} ${Yo(e)}`,
				selectionUpTo: (e) => `Wybierz maksymalnie ${e} ${Yo(e)}`,
				optionRequired: "Wybierz opcję",
				invalidEmail: "Nieprawidłowy adres e-mail",
				consentRequired: "Wyraź zgodę na przechowywanie swoich danych",
				contactInfoRequired: "Podaj swoje dane kontaktowe",
				emailRequired: "Podaj swój adres e-mail",
			},
		};
	function Vn(e) {
		return yh[e || "no"] || yh.no;
	}
	function vh(e) {
		const {
			dirty: t,
			minValid: r,
			maxValid: n,
			min: o,
			max: i,
			language: s,
		} = e;
		if (!t) return null;
		const a = Vn(s);
		return (!r || !n) && o && i
			? a.selectionRange(o, i)
			: !r && o
				? a.selectionMin(o)
				: !n && i
					? a.selectionMax(i)
					: null;
	}
	function G$(e, t) {
		if (!(t === void 0 || t <= 0)) {
			if (e > t) return "error";
			if (e >= t * 0.9) return "warning";
		}
	}
	function bh(e) {
		const { min: t = 0, max: r, language: n } = e,
			o = t > 0,
			i = typeof r == "number" && r > 0;
		if (!(o || i)) return null;
		const s = Vn(n);
		return o && i
			? s.inputLengthRange(t, r)
			: o
				? s.minLength(t)
				: s.inputLengthMaximum(r ?? 0);
	}
	function wh(e) {
		return Vn(e.language).selectionMax(e.max);
	}
	function kh(e) {
		const { min: t = 0, max: r, totalOptions: n, language: o } = e,
			i = t > 0,
			s = r !== void 0 && r < n;
		if (!(i || s)) return null;
		const a = Vn(o);
		return i && s
			? a.selectionBetween(t, r)
			: i
				? a.selectionAtLeast(t)
				: a.selectionUpTo(r ?? n);
	}
	function _h(e, t) {
		var n;
		if (!t) return;
		const r =
			(n = e == null ? void 0 : e.find((o) => o.code === t)) == null
				? void 0
				: n["@errMessage"];
		return r != null && r.trim() ? r : void 0;
	}
	function Y$(e, t) {
		const r = e.validation;
		return (
			_h(e.tr, t) ??
			((r == null ? void 0 : r.type) === "OrgValidationRegex"
				? _h(r.tr, t)
				: void 0) ??
			e.errMessage ??
			(r == null ? void 0 : r.errMessage) ??
			"Pattern validation failed"
		);
	}
	function Sh(e) {
		const { content: t, card: r, hasBeenTouched: n, language: o } = e,
			{ minLength: i = 0, maxLength: s, validations: a } = r,
			l = Vn(o);
		for (const u of a) {
			const d = u.validation;
			let c = !0;
			if (
				(d.type === "ValidationRegex" || d.type === "OrgValidationRegex") &&
				((c = new RegExp(d.regex ?? "").test(t)), !(d.negate !== c))
			)
				return {
					status: "validation-regex-failed",
					valid: !1,
					color: "error",
					shouldAnnounce: !1,
					errorMessage: Y$(u, o),
				};
		}
		if (i > 0 && t.length < i)
			return {
				status: "under-minimum",
				valid: !1,
				color: n ? "error" : "warning",
				shouldAnnounce: !1,
				errorMessage: l.minLength(i),
			};
		if (s && s > 10) {
			if (t.length > s)
				return {
					status: "over-limit",
					valid: !1,
					color: "error",
					shouldAnnounce: !0,
					errorMessage: l.maxLength(s),
				};
			if (t.length >= s * 0.9)
				return {
					status: "approaching-limit",
					valid: !0,
					color: "warning",
					shouldAnnounce: !0,
					errorMessage: null,
				};
		}
		return {
			status: "valid",
			valid: !0,
			color: void 0,
			shouldAnnounce: !1,
			errorMessage: null,
		};
	}
	function zs(e) {
		const { selectedCount: t, card: r, hasBeenSubmitted: n, language: o } = e,
			{ min: i = 0, max: s } = r;
		return s && t > s
			? {
					status: "over-max",
					valid: !1,
					color: "error",
					shouldAnnounce: !0,
					errorMessage:
						vh({
							dirty: !0,
							minValid: !0,
							maxValid: !1,
							min: i,
							max: s,
							language: o,
						}) || `Please select no more than ${s} option${s > 1 ? "s" : ""}`,
				}
			: n && i > 0 && t < i
				? {
						status: "under-minimum",
						valid: !1,
						color: "error",
						shouldAnnounce: !1,
						errorMessage:
							vh({
								dirty: !0,
								minValid: !1,
								maxValid: !0,
								min: i,
								max: s,
								language: o,
							}) || `Please select at least ${i} option${i > 1 ? "s" : ""}`,
					}
				: {
						status: "valid",
						valid: !0,
						color: void 0,
						shouldAnnounce: !1,
						errorMessage: null,
					};
	}
	function Ts(e) {
		const {
			email: t,
			name: r,
			phone: n,
			consented: o,
			consentEnable: i,
			isRequired: s,
			hasBeenSubmitted: a,
			language: l,
		} = e;
		if (!a)
			return {
				status: "valid",
				valid: !0,
				color: void 0,
				shouldAnnounce: !1,
				errorMessage: null,
			};
		const u = Vn(l),
			d = t.value.trim() || r.value.trim() || n.value.trim();
		return !s && !d
			? {
					status: "valid",
					valid: !0,
					color: void 0,
					shouldAnnounce: !1,
					errorMessage: null,
				}
			: t.value && !t.valid
				? {
						status: "email-invalid",
						valid: !1,
						color: "error",
						shouldAnnounce: !1,
						errorMessage: u.invalidEmail,
					}
				: i && !o && d
					? {
							status: "consent-required",
							valid: !1,
							color: "error",
							shouldAnnounce: !1,
							errorMessage: u.consentRequired,
						}
					: i && o && !t.value
						? {
								status: "email-required",
								valid: !1,
								color: "error",
								shouldAnnounce: !1,
								errorMessage: u.emailRequired,
							}
						: s && !t.value
							? {
									status: "email-required",
									valid: !1,
									color: "error",
									shouldAnnounce: !1,
									errorMessage: u.emailRequired,
								}
							: s && i && !o
								? {
										status: "consent-required",
										valid: !1,
										color: "error",
										shouldAnnounce: !1,
										errorMessage: u.consentRequired,
									}
								: {
										status: "valid",
										valid: !0,
										color: void 0,
										shouldAnnounce: !1,
										errorMessage: null,
									};
	}
	function xh(e, t, r, n) {
		const o = !e.valid && (t || e.status === "validation-regex-failed"),
			i = o && e.status === "under-minimum";
		return {
			invalid: o,
			instructionInvalid: i,
			error: o && !i ? e.errorMessage : null,
			counterTone: G$(r, n),
		};
	}
	const Ch = { nb: "no" };
	function $h(e) {
		return e.trim().toLowerCase().split(/[-_]/)[0] ?? "";
	}
	function Ih(e, t) {
		if (!e) return null;
		const r = $h(e);
		if (!r) return null;
		const n = t.find((i) => i === r);
		if (n) return n;
		const o = Ch[r] ?? r;
		return t.find((i) => (Ch[i] ?? i) === o) ?? null;
	}
	Uint8Array.from([
		128, 183, 48, 81, 178, 139, 67, 77, 204, 177, 134, 229, 90, 100, 189, 21,
	]);
	const kt = {
		en: {
			textClose: "Close",
			textNext: "Next",
			textPrev: "Back",
			textMinimized: "Continue survey",
			textLauncher: "Give feedback",
			textHide: "Hide",
			textReplyLater: "Reply later",
		},
		no: {
			textClose: "Lukk",
			textNext: "Neste",
			textPrev: "Tilbake",
			textMinimized: "Fortsett undersøkelsen",
			textLauncher: "Gi tilbakemelding",
			textHide: "Skjul",
			textReplyLater: "Svar senere",
		},
		nn: {
			textClose: "Lukk",
			textNext: "Neste",
			textPrev: "Tilbake",
			textMinimized: "Hald fram med undersøkinga",
			textLauncher: "Gi tilbakemelding",
			textHide: "Gøym",
			textReplyLater: "Svar seinare",
		},
		pt: {
			textClose: "Fechar",
			textNext: "Próximo",
			textPrev: "Anterior",
			textMinimized: "Continuar pesquisa",
			textLauncher: "Enviar feedback",
			textHide: "Esconder",
			textReplyLater: "Responder mais tarde",
		},
		de: {
			textClose: "Schließen",
			textNext: "Weiter",
			textPrev: "Zurück",
			textMinimized: "Umfrage fortsetzen",
			textLauncher: "Feedback geben",
			textHide: "Verbergen",
			textReplyLater: "Später antworten",
		},
		sv: {
			textClose: "Stäng",
			textNext: "Nästa",
			textPrev: "Tillbaka",
			textMinimized: "Fortsätt undersökningen",
			textLauncher: "Ge feedback",
			textHide: "Dölj",
			textReplyLater: "Svara senare",
		},
		pl: {
			textClose: "Zamknij",
			textNext: "Dalej",
			textPrev: "Wstecz",
			textMinimized: "Kontynuuj ankietę",
			textLauncher: "Przekaż opinię",
			textHide: "Ukryj",
			textReplyLater: "Odpowiedz później",
		},
	};
	function Zn(e) {
		if (!(typeof e == "object" && e !== null && "name" in e)) return !1;
		const t = e.name;
		return typeof t == "string" || t === null;
	}
	function Vl(e, t) {
		return e == null ? void 0 : e.find((r) => r.code === t);
	}
	function ue(e, t, r, n) {
		const o = Vl(t, r),
			i = o == null ? void 0 : o[n];
		return i == null || i === "" ? e : i;
	}
	function cr(e, t, r, n, o, i) {
		const s = Vl(t, r),
			a = s == null ? void 0 : s[n],
			l = n.slice(1);
		return a != null && a !== ""
			? a
			: i && (e == null || e === (o == null ? void 0 : o[l]))
				? i[l]
				: e;
	}
	function X$(e, t) {
		var o, i;
		if (((o = e.language) == null ? void 0 : o.code) === t) return e;
		if (e.generalType === "App" || e.renderType === "App")
			return {
				...e,
				textNext: ue(e.textNext, e.tr, t, "@textNext"),
				textPrev: ue(e.textPrev, e.tr, t, "@textPrev"),
				textClose: ue(e.textClose, e.tr, t, "@textClose"),
				textHide: ue(e.textHide, e.tr, t, "@textHide"),
				textMinimized: ue(e.textMinimized, e.tr, t, "@textMinimized"),
				textReplyLater: ue(e.textReplyLater, e.tr, t, "@textReplyLater"),
			};
		const r = (i = e.language) != null && i.code ? kt[e.language.code] : void 0,
			n = kt[t];
		return {
			...e,
			textNext: cr(e.textNext, e.tr, t, "@textNext", r, n),
			textPrev: cr(e.textPrev, e.tr, t, "@textPrev", r, n),
			textClose: cr(e.textClose, e.tr, t, "@textClose", r, n),
			textHide: cr(e.textHide, e.tr, t, "@textHide", r, n),
			textMinimized: cr(e.textMinimized, e.tr, t, "@textMinimized", r, n),
			textReplyLater: cr(e.textReplyLater, e.tr, t, "@textReplyLater", r, n),
		};
	}
	function Pt(e, t) {
		const r = e.tr,
			n = Vl(r, t),
			o = (n == null ? void 0 : n["@bodyJson"]) != null;
		return {
			...e,
			name: ue(e.name, r, t, "@name"),
			body: o && n["@body"] != null ? n["@body"] : ue(e.body, r, t, "@body"),
			bodyHtml:
				o && n["@bodyHtml"] != null
					? n["@bodyHtml"]
					: ue(e.bodyHtml, r, t, "@bodyHtml"),
			bodyJson: ue(e.bodyJson, r, t, "@bodyJson"),
			textNext: ue(e.textNext, r, t, "@textNext"),
			textPrev: ue(e.textPrev, r, t, "@textPrev"),
			textClose: ue(e.textClose, r, t, "@textClose"),
			textHide: ue(e.textHide, r, t, "@textHide"),
			textMinimized: ue(e.textMinimized, r, t, "@textMinimized"),
			textReplyLater: ue(e.textReplyLater, r, t, "@textReplyLater"),
		};
	}
	function Q$(e, t) {
		const r = Pt(e, t),
			n = e.tr;
		return {
			...r,
			label: ue(e.label, n, t, "@label"),
			placeholder: ue(e.placeholder, n, t, "@placeholder"),
		};
	}
	function eI(e, t) {
		const r = Pt(e, t),
			n = e.tr;
		return {
			...r,
			positive: ue(e.positive, n, t, "@positive"),
			negative: ue(e.negative, n, t, "@negative"),
		};
	}
	function tI(e, t) {
		const r = Pt(e, t),
			n = e.tr;
		return {
			...r,
			positive: ue(e.positive, n, t, "@positive"),
			negative: ue(e.negative, n, t, "@negative"),
		};
	}
	function rI(e, t) {
		const r = Pt(e, t),
			n = e.tr;
		return {
			...r,
			email_label: ue(e.email_label, n, t, "@email_label"),
			email_placeholder: ue(e.email_placeholder, n, t, "@email_placeholder"),
			phone_label: ue(e.phone_label, n, t, "@phone_label"),
			phone_placeholder: ue(e.phone_placeholder, n, t, "@phone_placeholder"),
			nameLabel: ue(e.nameLabel, n, t, "@nameLabel"),
			namePlaceholder: ue(e.namePlaceholder, n, t, "@namePlaceholder"),
			consentTermsUrl: ue(e.consentTermsUrl, n, t, "@consentTermsUrl"),
			consentTermsTitle: ue(e.consentTermsTitle, n, t, "@consentTermsTitle"),
			consentTermsText: ue(e.consentTermsText, n, t, "@consentTermsText"),
			consentTermsLabel: ue(e.consentTermsLabel, n, t, "@consentTermsLabel"),
		};
	}
	function nI(e, t) {
		return {
			...Pt(e, t),
			selectItems: e.selectItems.map((n) => ({
				...n,
				label: ue(n.label, n.tr, t, "@label"),
			})),
		};
	}
	function oI(e, t) {
		return {
			...Pt(e, t),
			selectItems: e.selectItems.map((n) => ({
				...n,
				label: ue(n.label, n.tr, t, "@label"),
			})),
		};
	}
	function iI(e, t) {
		var i;
		const r = Pt(e, t),
			n =
				((i = e.LikertCard) == null ? void 0 : i.likertScale) ?? e.likertScale;
		if (!n) return r;
		const o = {
			...n,
			likertItems: n.likertItems.map((s) => ({
				...s,
				label: ue(s.label, s.tr, t, "@label"),
			})),
		};
		return {
			...r,
			likertScale: o,
			...(e.LikertCard
				? { LikertCard: { ...e.LikertCard, likertScale: o } }
				: {}),
		};
	}
	function sI(e, t, r) {
		const n = Pt(e, t);
		return e.taskItems
			? {
					...n,
					taskItems: e.taskItems.map((o) => {
						var f;
						const i = o.task.id,
							s =
								typeof i == "string"
									? (f = r == null ? void 0 : r.tasksById) == null
										? void 0
										: f.get(i)
									: void 0,
							a = s ? { ...o.task, ...s } : o.task,
							l = Zn(a) ? a.name : "",
							u = Zn(a) ? ue(a.name, a.tr, t, "@name") : l,
							d = Zn(a) ? { ...a, name: u } : a,
							c = ue(o.label, "tr" in o ? o.tr : void 0, t, "@label");
						return {
							...o,
							label:
								o.labelIsInherited === !0
									? ue(u, o.tr, t, "@label") || o.label
									: c || u || o.label || l,
							task: d,
						};
					}),
				}
			: n;
	}
	function aI(e, t, r) {
		return {
			...Pt(e, t),
			segment: Zn(e.segment)
				? { ...e.segment, name: ue(e.segment.name, e.segment.tr, t, "@name") }
				: e.segment,
			items: e.items.map((o) => {
				var c;
				const i = o.value.id,
					s =
						typeof i == "string"
							? (c = r == null ? void 0 : r.segmentValuesById) == null
								? void 0
								: c.get(i)
							: void 0,
					a = s ? { ...o.value, ...s } : o.value,
					l = Zn(a) ? { ...a, name: ue(a.name, a.tr, t, "@name") } : a,
					u = ue(o.label, "tr" in o ? o.tr : void 0, t, "@label"),
					d = Zn(l) ? l.name : void 0;
				return {
					...o,
					label:
						o.labelIsInherited === !0
							? ue(d, o.tr, t, "@label") || o.label
							: u || d || o.label,
					value: l,
				};
			}),
		};
	}
	function zh(e, t, r) {
		switch (e.type) {
			case "InputCard":
				return Q$(e, t);
			case "RecruitmentCard":
				return rI(e, t);
			case "CompletionCard":
				return eI(e, t);
			case "FindabilityCard":
				return tI(e, t);
			case "SingleSelectCard":
				return nI(e, t);
			case "MultiSelectCard":
				return oI(e, t);
			case "LikertCard":
				return iI(e, t);
			case "TopTaskCard":
				return sI(e, t, r);
			case "SegmentCard":
				return aI(e, t, r);
			default:
				return Pt(e, t);
		}
	}
	function lI(e, t, r) {
		var s, a, l;
		const n = X$(e, t),
			o = (s = e.language) != null && s.code ? kt[e.language.code] : void 0,
			i = kt[t];
		return {
			...n,
			cards:
				((a = n.cards) == null ? void 0 : a.map((u) => zh(u, t, r))) ?? n.cards,
			pages:
				(l = n.pages) == null
					? void 0
					: l.map((u) => {
							var d;
							return {
								...u,
								title: ue(u.title, u.tr, t, "@title"),
								textNext: cr(
									u.textNext,
									u.tr,
									t,
									"@textNext",
									o,
									u.textNext == null ? void 0 : i,
								),
								textPrev: cr(
									u.textPrev,
									u.tr,
									t,
									"@textPrev",
									o,
									u.textPrev == null ? void 0 : i,
								),
								cards:
									((d = u.cards) == null
										? void 0
										: d.map((c) => zh(c, t, r))) ?? u.cards,
							};
						}),
		};
	}
	function Th(e) {
		const { selectedValues: t, value: r, max: n } = e;
		return t.includes(r)
			? { values: t.filter((o) => o !== r), changed: !0, limitReached: !1 }
			: n && t.length >= n
				? { values: [...t], changed: !1, limitReached: !0 }
				: { values: [...t, r], changed: !0, limitReached: !1 };
	}
	const uI = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
	function Xo(e, t) {
		const n = t
				.substring(20)
				.split("")
				.reduce((a, l) => {
					const u = uI.indexOf(l);
					return a * (u || 1);
				}, 1),
			o = e.filter((a) => a.orderLocked !== !0),
			i = cI([...o], n),
			s = [];
		for (let a = 0; a < e.length; a++)
			if (e[a].orderLocked) s.push(e[a]);
			else {
				const l = i.shift();
				l && s.push(l);
			}
		return s;
	}
	function cI(e, t) {
		let r = e.length,
			n,
			o;
		for (; r; )
			(o = Math.floor(dI(t) * r--)), (n = e[r]), (e[r] = e[o]), (e[o] = n), t++;
		return e;
	}
	function dI(e) {
		const t = Math.sin(e++) * 1e4;
		return t - Math.floor(t);
	}
	function pI(e, t, r) {
		switch (t.type) {
			case "CompletionCard":
			case "FindabilityCard":
				typeof r == "boolean" && (e.completion = r);
				break;
			case "TopTaskCard":
				typeof r == "string" &&
					r !== "" &&
					((e.task = r),
					(e.taskAnswers ?? (e.taskAnswers = [])).push({
						cardId: t.id,
						taskId: r,
					}));
				break;
			case "SegmentCard":
				typeof r == "string" &&
					(e.segments.push(r),
					(e.segmentAnswers ?? (e.segmentAnswers = [])).push({
						cardId: t.id,
						segmentValueId: r,
					}));
				break;
			case "SingleSelectCard":
				typeof r == "string" && e.singleSelect.push(r);
				break;
			case "MultiSelectCard":
				Array.isArray(r) && e.multiSelect.push(...r);
				break;
			case "LikertCard":
				typeof r == "string" &&
					e.likertAnswers.push({ cardId: t.id, itemId: r });
				break;
		}
	}
	function fI(e = {}) {
		const t = {
				...Y0,
				segments: [],
				singleSelect: [],
				multiSelect: [],
				likertAnswers: [],
				...e,
			},
			r = new Map();
		function n(o, i, s) {
			if (o.type !== "FindabilityCard") {
				if (o.type === "SegmentCard" && s && typeof i == "string") {
					const a = r.get(s);
					if (a !== void 0) {
						(t.segments[a] = i),
							t.segmentAnswers.push({ cardId: o.id, segmentValueId: i });
						return;
					}
					r.set(s, t.segments.length);
				}
				pI(t, o, i);
			}
		}
		return { state: t, append: n };
	}
	const Eh = {
		en: "Send",
		no: "Send",
		nn: "Send",
		pt: "Enviar",
		de: "Absenden",
		sv: "Skicka",
		pl: "Wyślij",
	};
	function hI(e) {
		const t = Ih(e, Object.keys(Eh));
		return Eh[t ?? "en"] ?? "Send";
	}
	function mI(e, t) {
		const r = e[t];
		return (
			!!r &&
			r.type !== "MessageCard" &&
			e.slice(t + 1).every((n) => n.type === "MessageCard")
		);
	}
	function gI(e, t, { finalCard: r = !1, lastQuestion: n, languageCode: o }) {
		return t.textNext
			? t.textNext
			: n || (r && t.type !== "MessageCard")
				? t.textClose || hI(o)
				: (r ? e.textClose : null) || e.textNext || (r ? "Close" : "Next");
	}
	function yI(e) {
		if (e.length >= 255) throw new TypeError("Alphabet too long");
		const t = new Uint8Array(256);
		for (let u = 0; u < t.length; u++) t[u] = 255;
		for (let u = 0; u < e.length; u++) {
			const d = e.charAt(u),
				c = d.charCodeAt(0);
			if (t[c] !== 255) throw new TypeError(d + " is ambiguous");
			t[c] = u;
		}
		const r = e.length,
			n = e.charAt(0),
			o = Math.log(r) / Math.log(256),
			i = Math.log(256) / Math.log(r);
		function s(u) {
			if (
				(u instanceof Uint8Array ||
					(ArrayBuffer.isView(u)
						? (u = new Uint8Array(u.buffer, u.byteOffset, u.byteLength))
						: Array.isArray(u) && (u = Uint8Array.from(u))),
				!(u instanceof Uint8Array))
			)
				throw new TypeError("Expected Uint8Array");
			if (u.length === 0) return "";
			let d = 0,
				c = 0,
				f = 0;
			const p = u.length;
			for (; f !== p && u[f] === 0; ) f++, d++;
			const h = ((p - f) * i + 1) >>> 0,
				m = new Uint8Array(h);
			for (; f !== p; ) {
				let b = u[f],
					w = 0;
				for (let k = h - 1; (b !== 0 || w < c) && k !== -1; k--, w++)
					(b += (256 * m[k]) >>> 0),
						(m[k] = (b % r) >>> 0),
						(b = (b / r) >>> 0);
				if (b !== 0) throw new Error("Non-zero carry");
				(c = w), f++;
			}
			let g = h - c;
			for (; g !== h && m[g] === 0; ) g++;
			let y = n.repeat(d);
			for (; g < h; ++g) y += e.charAt(m[g]);
			return y;
		}
		function a(u) {
			if (typeof u != "string") throw new TypeError("Expected String");
			if (u.length === 0) return new Uint8Array();
			let d = 0,
				c = 0,
				f = 0;
			for (; u[d] === n; ) c++, d++;
			const p = ((u.length - d) * o + 1) >>> 0,
				h = new Uint8Array(p);
			for (; d < u.length; ) {
				const b = u.charCodeAt(d);
				if (b > 255) return;
				let w = t[b];
				if (w === 255) return;
				let k = 0;
				for (let x = p - 1; (w !== 0 || k < f) && x !== -1; x--, k++)
					(w += (r * h[x]) >>> 0),
						(h[x] = (w % 256) >>> 0),
						(w = (w / 256) >>> 0);
				if (w !== 0) throw new Error("Non-zero carry");
				(f = k), d++;
			}
			let m = p - f;
			for (; m !== p && h[m] === 0; ) m++;
			const g = new Uint8Array(c + (p - m));
			let y = c;
			for (; m !== p; ) g[y++] = h[m++];
			return g;
		}
		function l(u) {
			const d = a(u);
			if (d) return d;
			throw new Error("Non-base" + r + " character");
		}
		return { encode: s, decodeUnsafe: a, decode: l };
	}
	const vI = yI(
		"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
	);
	function he(e) {
		const t = e.replace(/-/g, "").match(/.{2}/g);
		if (!t) return e;
		const r = t.map((o) => Number.parseInt(o, 16)),
			n = new Uint8Array(r);
		return vI.encode(n);
	}
	function bI(e, t) {
		const r = t.length === 36 ? he(t) : t;
		return (e.length === 36 ? he(e) : e) === r;
	}
	const Ah = 420;
	function wI(e) {
		var t;
		return e.type === "LikertCard" &&
			e.optionsLayout === "horizontal" &&
			(((t = e.likertScale) == null ? void 0 : t.likertItems.length) ?? 0) >= 5
			? 500
			: 400;
	}
	const kI = "data-skyra-variable",
		Ph = (e) => typeof e == "string" && /^[a-z][A-Za-z0-9]{0,63}$/.test(e);
	function _I(e) {
		if (typeof e == "string")
			try {
				e = JSON.parse(e);
			} catch {
				return {};
			}
		return !e || typeof e != "object" || Array.isArray(e)
			? {}
			: Object.fromEntries(
					Object.entries(e).filter(([t, r]) => Ph(t) && typeof r == "string"),
				);
	}
	function SI(e) {
		return e.replace(
			/[&<>"']/g,
			(t) =>
				({
					"&": "&amp;",
					"<": "&lt;",
					">": "&gt;",
					'"': "&quot;",
					"'": "&#39;",
				})[t],
		);
	}
	const xI = /<span\b((?:[^<>"']|"[^"]*"|'[^']*')*)>([^<]*)<\/span\s*>/gi,
		CI = /(?:^|\s)data-skyra-variable\s*=\s*(?:"([^"]*)"|'([^']*)')(?=\s|$)/i;
	function Rh(e, t = {}) {
		return !e || !e.includes(kI)
			? (e ?? "")
			: e.replace(xI, (r, n, o) => {
					const i = CI.exec(n);
					if (!i) return r;
					const s = i[1] ?? i[2],
						a = Ph(s) && Object.hasOwn(t, s) ? t[s] : void 0;
					return typeof a == "string" && a.trim() ? SI(a) : o;
				});
	}
	function $I(e, t = {}) {
		return {
			...e,
			...(e.bodyHtml ? { bodyHtml: Rh(e.bodyHtml, t) } : {}),
			...(Array.isArray(e.tr)
				? {
						tr: e.tr.map((r) => {
							if (!r || typeof r != "object" || Array.isArray(r)) return r;
							const n = r;
							return {
								...n,
								...(typeof n["@bodyHtml"] == "string"
									? { "@bodyHtml": Rh(n["@bodyHtml"], t) }
									: {}),
							};
						}),
					}
				: {}),
		};
	}
	function Jr(e) {
		const t = new Error(e);
		return (t.source = "ulid"), t;
	}
	const Es = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
		qn = Es.length,
		Zl = Math.pow(2, 48) - 1,
		ql = 10,
		Oh = 16;
	function II(e) {
		let t = Math.floor(e() * qn);
		return t === qn && (t = qn - 1), Es.charAt(t);
	}
	function zI(e, t) {
		if (isNaN(e)) throw new Error(e + " must be a number");
		if (e > Zl) throw Jr("cannot encode time greater than " + Zl);
		if (e < 0) throw Jr("time must be positive");
		if (Number.isInteger(Number(e)) === !1) throw Jr("time must be an integer");
		let r,
			n = "";
		for (; t > 0; t--) (r = e % qn), (n = Es.charAt(r) + n), (e = (e - r) / qn);
		return n;
	}
	function TI(e, t) {
		let r = "";
		for (; e > 0; e--) r = II(t) + r;
		return r;
	}
	function EI(e) {
		if (e.length !== ql + Oh) throw Jr("malformed ulid");
		var t = e
			.substr(0, ql)
			.split("")
			.reverse()
			.reduce((r, n, o) => {
				const i = Es.indexOf(n);
				if (i === -1) throw Jr("invalid character found: " + n);
				return (r += i * Math.pow(qn, o));
			}, 0);
		if (t > Zl) throw Jr("malformed ulid, timestamp too large");
		return t;
	}
	function AI(e = !1, t) {
		t || (t = typeof window < "u" ? window : null);
		const r = t && (t.crypto || t.msCrypto);
		if (r)
			return () => {
				const n = new Uint8Array(1);
				return r.getRandomValues(n), n[0] / 255;
			};
		try {
			const n = require("crypto");
			return () => n.randomBytes(1).readUInt8() / 255;
		} catch {}
		if (e) {
			try {
				console.error(
					"secure crypto unusable, falling back to insecure Math.random()!",
				);
			} catch {}
			return () => Math.random();
		}
		throw Jr("secure crypto unusable, insecure Math.random not allowed");
	}
	function PI(e) {
		return (
			e || (e = AI()),
			function (r) {
				return isNaN(r) && (r = Date.now()), zI(r, ql) + TI(Oh, e);
			}
		);
	}
	const Pe = PI(),
		Qo = "20261221-d32104f829be-50725315430-1";
	function RI() {
		const e = typeof document < "u" && document.currentScript;
		if (!e || !("src" in e) || !e.src) return "unknown";
		let t;
		try {
			t = new URL(e.src);
		} catch {
			return "unknown";
		}
		return ["https:", "http:"].includes(t.protocol)
			? t.origin === "https://survey.skyra.no" ||
				t.origin === "https://survey.staging.skyra.no"
				? "skyra"
				: "self"
			: "unknown";
	}
	const OI = RI();
	function Wl(e) {
		return e
			? new URLSearchParams({ mode: "test" })
			: new URLSearchParams({ widget: Qo, hosting: OI });
	}
	const As = Kr().int().min(-2147483648).max(2147483647),
		ot = Kr().int().min(0).max(2147483647);
	function Kl(e) {
		return typeof e == "boolean"
			? e
			: e === "false" || e === "0" || e === "" || e === null
				? !1
				: !!e;
	}
	const Gr = Y(["Draft", "Published", "Paused", "Archived", "Deleted"]);
	Y(["Published", "Archived"]);
	const MI = Y(["Draft", "Published", "Paused", "Archived"]);
	I({ id: D(), status: Gr });
	const Yr = I({ id: D() }),
		Ps = I({ id: D(), name: v().optional() }),
		Wn = I({ id: v(), name: v(), native: v() }),
		LI = I({ id: D(), code: v().optional(), name: v().optional() });
	function He(e, t) {
		const n = Object.fromEntries((t ?? []).map((i) => [i, v().nullish()])),
			o = LI.extend({ ...e, ...n });
		return F(o).optional().nullable().default([]);
	}
	const NI = v().meta({ title: "Email label" }),
		DI = v().meta({
			title: "Email placeholder",
			description:
				"The placeholder to show in the input field before user writes anything",
		}),
		Se = _e([B(), v()]).optional().transform(Kl),
		Mh = Y([
			"LikertScaleThree",
			"LikertScaleFive",
			"LikertScaleSix",
			"LikertScaleSeven",
		]),
		Lh = Y([
			"Average",
			"Median",
			"Mode",
			"PositivePercentage",
			"NegativePercentage",
		]),
		Nh = I({
			id: D(),
			label: v(),
			value: Kr(),
			emoji: Wn.optional().nullable().default(null),
			tr: He({}, ["@label"]),
		}),
		Dh = I({
			id: D(),
			name: v(),
			type: _e([Mh, U("LikertScaleCustom")]),
			aggregationMethod: Lh,
			status: Gr.optional(),
			description: v().optional().nullable(),
			likertItems: F(Nh),
			defaultCardTitle: v().optional().nullable(),
			defaultLanguage: I({ id: D(), code: v(), name: v() })
				.optional()
				.nullable(),
			showInDashboard: B().or(v()).optional().transform(Kl),
		}),
		jI = Dh.omit({
			name: !0,
			status: !0,
			description: !0,
			defaultCardTitle: !0,
		});
	I({
		name: v(),
		type: Mh,
		status: Gr.optional(),
		description: v().optional().nullable(),
		aggregationMethod: Lh.optional().nullable().default("Average"),
		likertItems: F(Nh.omit({ id: !0, tr: !0 })),
		defaultCardTitle: v().optional().nullable(),
		showInDashboard: B().or(v()).optional().transform(Kl),
	});
	const BI = He({ "@errMessage": v().nullish() }, []),
		jh = ye(v(), v()).optional(),
		Bh = _e([B(), v()]).transform((e) =>
			typeof e == "boolean" ? e : e === "true" || e === "1",
		),
		Jl = I({
			id: D(),
			type: v(),
			name: v(),
			errMessage: v(),
			negate: B(),
			enabled: B().nullish(),
			tr: BI,
		}),
		Uh = Jl.extend({
			name: v(),
			description: v(),
			applyToAllInputCards: B(),
			enabled: B(),
			isOrgSpecific: B(),
			createdAt: Be(),
			updatedAt: Be().nullable(),
			cardCount: ae(),
			cards: F(
				I({
					id: D(),
					name: v(),
					survey: I({ id: D(), name: v(), slug: v() }).nullable(),
				}),
			),
		}),
		UI = I({
			id: D(),
			name: v(),
			description: v().optional(),
			errMessage: v(),
			negate: je(),
			applyToAllInputCards: Bh.optional().default(!1),
			translations: jh,
		});
	I({
		type: U("OrgValidationRegex"),
		name: v(),
		description: v().optional(),
		errMessage: v(),
		negate: je(),
		applyToAllInputCards: Bh.optional().default(!1),
		regex: v(),
		translations: jh,
	});
	const FI = Jl.extend({ regex: v().nullable(), type: U("ValidationRegex") }),
		HI = Jl.extend({ regex: v().nullable(), type: U("OrgValidationRegex") }),
		VI = qt("type", [FI, HI]),
		ZI = Uh.extend({ regex: v().nullable(), type: U("ValidationRegex") }),
		qI = Uh.extend({ regex: v().nullable(), type: U("OrgValidationRegex") }),
		WI = qt("type", [ZI, qI]);
	UI.extend({
		regex: v(),
		type: U("OrgValidationRegex"),
		enabled: je().optional(),
	});
	const KI = Y(["Include", "Exclude"]),
		Fh = Y(["and", "or"]),
		JI = Y(["string", "number"]),
		GI = Y([
			"exists",
			"notExists",
			"equals",
			"notEquals",
			"in",
			"contains",
			"greaterThan",
			"greaterThanOrEqual",
			"lessThan",
			"lessThanOrEqual",
		]),
		YI = new Set([
			"greaterThan",
			"greaterThanOrEqual",
			"lessThan",
			"lessThanOrEqual",
		]),
		XI = new Set([
			"equals",
			"notEquals",
			"contains",
			"greaterThan",
			"greaterThanOrEqual",
			"lessThan",
			"lessThanOrEqual",
		]),
		QI = I({
			traitId: D(),
			traitSlug: v().min(1),
			valueType: JI,
			operator: GI,
			values: F(v()),
		}).superRefine((e, t) => {
			if (
				(e.valueType === "string" &&
					YI.has(e.operator) &&
					t.addIssue({
						code: "custom",
						path: ["operator"],
						message: "String traits cannot use numeric operators",
					}),
				e.valueType === "number" &&
					e.operator === "contains" &&
					t.addIssue({
						code: "custom",
						path: ["operator"],
						message: "Numeric traits cannot use contains",
					}),
				e.operator === "exists" || e.operator === "notExists")
			) {
				e.values.length !== 0 &&
					t.addIssue({
						code: "custom",
						path: ["values"],
						message: "Exists operators must not include values",
					});
				return;
			}
			if (
				(e.operator === "in"
					? e.values.length === 0 &&
						t.addIssue({
							code: "custom",
							path: ["values"],
							message: "In operator must include at least one value",
						})
					: XI.has(e.operator) &&
						e.values.length !== 1 &&
						t.addIssue({
							code: "custom",
							path: ["values"],
							message: "Scalar operators must include exactly one value",
						}),
				e.valueType === "number")
			) {
				for (const r of e.values)
					if (!Number.isFinite(Number(r))) {
						t.addIssue({
							code: "custom",
							path: ["values"],
							message: "Numeric trait values must be finite numbers",
						});
						return;
					}
			}
		}),
		ez = fh((e) => {
			if (typeof e != "string") return e;
			try {
				return JSON.parse(e);
			} catch {
				return e;
			}
		}, F(QI)),
		Hh = I({
			desktop: B()
				.nullish()
				.transform((e) => e ?? !0),
			mobile: B()
				.nullish()
				.transform((e) => e ?? !0),
			tablet: B()
				.nullish()
				.transform((e) => e ?? !0),
			languages: F(v())
				.nullish()
				.transform((e) => e ?? []),
			locales: F(v())
				.nullish()
				.transform((e) => e ?? []),
			traitConditions: ez.optional().default([]),
		}),
		Vh = Hh.extend({ id: D(), type: KI }),
		Gl = Y([
			"TopTaskCard",
			"MessageCard",
			"CompletionCard",
			"FindabilityCard",
			"InputCard",
			"RecruitmentCard",
			"SegmentCard",
			"MultiSelectCard",
			"SingleSelectCard",
			"LikertCard",
			"CardSortingCard",
		]),
		tz =
			/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;
	function rz(e) {
		return typeof e == "string" && tz.test(e);
	}
	const Zh = Y(["Viewer", "Curator", "Editor", "Admin"]);
	Y(["Viewer", "Admin"]),
		I({
			id: D(),
			name: v().optional().nullable(),
			image: v().optional().nullable(),
		});
	const Yl = I({
			id: D(),
			name: v().optional().nullable(),
			email: Yf(),
			image: v().optional().nullable(),
			superAdmin: B().optional().nullable(),
		}),
		nz = Y(["Minimal", "Regular", "Large"]),
		oz = Gr.or(U("Paused")),
		qh = Date.parse("2026-01-27T14:29:10Z");
	function iz({ optionsLayout: e, createdAt: t, updatedAt: r }) {
		if (e !== "vertical" || !t) return e;
		const n = r ?? t;
		return t.getTime() < qh && n.getTime() < qh ? "horizontal" : e;
	}
	const Wh = I({
		id: D(),
		errMessage: v().optional().nullable(),
		validation: VI,
		tr: He({ "@errMessage": v().nullish() }, []).optional().nullable(),
	});
	I({
		id: D(),
		errMessage: v().optional().nullable(),
		validation: WI,
		tr: He({ "@errMessage": v().nullish() }, []).optional().nullable(),
	});
	const sz = _e([v(), ae(), B(), f$()]),
		Xl = F$(() => _e([sz, F(Xl), ye(v(), Xl)])),
		Kh = Xl.optional()
			.nullable()
			.transform((e) => (typeof e == "string" ? JSON.parse(e) : e));
	I({ id: D(), errMessage: v().optional().nullable(), cardId: D() }),
		Wh.extend({ card: Yr, validation: Yr }).omit({ id: !0 });
	function Wt(e) {
		return typeof e == "string" && e.length === 0 ? null : e;
	}
	const Ql = I({ id: D(), name: v().optional() }),
		az = Hh.extend({
			id: D().optional(),
			card: Yr,
			type: Y(["Include", "Exclude"]),
			segmentValues: F(Ps),
			segmentSourceCards: F(
				Ql.extend({ selectedSegmentValueIds: F(D()) }),
			).optional(),
			tasks: F(Ps),
			taskSourceCards: F(Ql.extend({ selectedTaskIds: F(D()) })).optional(),
			multiSelectItems: F(Ps).optional().default([]),
			singleSelectItems: F(Ps).optional().default([]),
			likertSourceCards: F(Ql.extend({ selectedItemIds: F(D()) }))
				.optional()
				.default([]),
			completion: B().optional().nullable(),
			recruited: B().optional().nullable(),
		}),
		lz = Y(["and", "or"]),
		ei = {
			"@name": v().nullish(),
			"@body": v().nullish(),
			"@bodyHtml": v().nullish(),
			"@bodyJson": Kh,
			"@textNext": v().nullish(),
			"@textPrev": v().nullish(),
			"@textClose": v().nullish(),
			"@textHide": v().nullish(),
			"@textMinimized": v().nullish(),
			"@textReplyLater": v().nullish(),
		},
		eu = He(ei, []),
		pt = I({
			id: D(),
			revision: Kr().default(0),
			name: v().min(3, "Heading must be at least 3 characters"),
			icon: v().optional().nullable(),
			order: As,
			textNext: v().optional().nullable().transform(Wt),
			textPrev: v().optional().nullable().transform(Wt),
			textHide: v().optional().nullable().transform(Wt),
			textMinimized: v().optional().nullable().transform(Wt),
			textReplyLater: v().optional().nullable().transform(Wt),
			textClose: v().optional().nullable().transform(Wt),
			tr: eu.optional().nullable(),
			field: _e([v(), I({ id: D() })])
				.optional()
				.nullable()
				.transform((e) =>
					typeof e == "string" ? (rz(e) ? e : null) : e == null ? void 0 : e.id,
				),
			page: Yr.optional().nullable(),
			createdAt: Be().optional(),
			createdBy: Yl.optional().nullable(),
			updatedAt: Be().optional().nullable(),
			updatedBy: Yl.optional().nullable(),
			firstResponse: Be().optional().nullish(),
			lastResponse: Be().optional().nullish(),
			status: oz,
			statusSetAt: Be().optional().nullable(),
			statusSetBy: Yl.optional().nullable(),
			body: v().optional().nullable(),
			bodyHtml: v().optional().nullable(),
			bodyJson: Kh,
			type: v(),
			size: nz.optional(),
			description: v().optional().nullable(),
			optionsLayout: Y(["vertical", "horizontal"])
				.optional()
				.nullable()
				.transform((e) => e ?? "vertical"),
			ruleMode: lz.optional().default("and"),
			rules: F(az).optional().default([]),
			validations: F(Wh).optional().default([]),
			isRequired: je()
				.optional()
				.nullable()
				.transform((e) => e ?? void 0),
		});
	pt.omit({
		id: !0,
		revision: !0,
		tr: !0,
		createdAt: !0,
		createdBy: !0,
		updatedAt: !0,
		updatedBy: !0,
		statusSetAt: !0,
		statusSetBy: !0,
	}).extend({ status: Gr.optional().nullable() });
	const uz = I({
			id: D(),
			name: v(),
			tr: He({ "@name": v().nullish(), "@description": v().nullish() }, [])
				.optional()
				.nullable(),
		}),
		cz = He({ "@label": v().nullish() }, []),
		Jh = I({
			id: D().optional(),
			label: v().optional().nullable().transform(Wt),
			labelIsInherited: B().optional(),
			order: As,
			orderLocked: Se.default(!1),
			task: _e([uz, Yr]),
			tr: cz.optional().nullable(),
		}),
		dz = pt.extend({
			type: U("TopTaskCard"),
			TopTaskCard: I({
				tr: eu,
				randomize: je().optional().default(!1),
				taskItems: _e([
					F(Jh),
					ye(v(), Jh).transform((e) => Object.values(e)),
				]).nullable(),
			}),
		}),
		pz = pt.extend({
			type: U("LikertCard"),
			LikertCard: I({
				tr: eu,
				likertScale: _e([Dh, jI]),
				showEmoji: Se.default(!1),
			}),
		}),
		fz = pt.extend({ type: U("MessageCard") }),
		hz = pt.extend({
			type: U("CardSortingCard"),
			CardSortingCard: I({ sorting: W$ }),
		}),
		mz = pt.extend({
			type: U("CompletionCard"),
			CompletionCard: I({
				tr: He(ei, ["@positive", "@negative"]),
				positive: v()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was completed" }),
				negative: v()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was failed" }),
			}),
		}),
		gz = pt.extend({
			type: U("FindabilityCard"),
			FindabilityCard: I({
				tr: He(ei, ["@positive", "@negative"]),
				positive: v()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was completed" }),
				negative: v()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was failed" }),
			}),
		}),
		yz = pt.extend({
			type: U("InputCard"),
			InputCard: I({
				label: v().nullable().optional(),
				placeholder: v()
					.optional()
					.meta({
						description: "Dimmed text in the input field before user writes",
					}),
				maxLength: ot
					.optional()
					.nullable()
					.overwrite((e) => (!e || e <= 0 ? null : e))
					.meta({ description: "Maximum number of characters allowed" }),
				minLength: ot
					.optional()
					.nullable()
					.default(0)
					.meta({ description: "Minimum number of characters allowed" }),
				multiline: Se.meta({ description: "Allow multiline text input" }),
				tr: He(ei, ["@label", "@placeholder"]),
			}),
		}),
		Gh = F(I({ id: D(), name: v(), type: v() })),
		vz = pt.extend({
			type: U("RecruitmentCard"),
			relatedCards: Gh.optional(),
			RecruitmentCard: I({
				maxLeads: fh(
					(e) => (e === "" ? null : e),
					ot.positive().optional().nullable(),
				),
				email: Se.nullable(),
				email_label: NI.optional().nullable(),
				email_placeholder: DI.optional().nullable(),
				phone: Se.nullable(),
				phone_label: v().optional().nullable(),
				phone_placeholder: v().optional().nullable(),
				nameEnable: Se.nullable(),
				nameLabel: v().optional().nullable(),
				namePlaceholder: v().optional().nullable(),
				consentEnable: Se.nullable(),
				consentTermsUrl: v().optional().nullable(),
				consentTermsTitle: v().optional().nullable(),
				consentTermsText: v().optional().nullable(),
				consentTermsLabel: v().optional().nullable(),
				autoEmail: Se.default(!0),
				relatedCards: Gh.optional().default([]),
				tr: He(ei, [
					"@email_label",
					"@email_placeholder",
					"@phone_label",
					"@phone_placeholder",
					"@nameLabel",
					"@namePlaceholder",
					"@consentTermsUrl",
					"@consentTermsTitle",
					"@consentTermsText",
					"@consentTermsLabel",
				]),
			}),
		}),
		bz = I({
			id: D(),
			name: v(),
			tr: He({ name: v().nullish(), description: v().nullish() }, [])
				.optional()
				.nullable(),
		}),
		wz = I({
			id: D(),
			name: v(),
			tr: He({ "@name": v().nullish(), "@description": v().nullish() }, [])
				.optional()
				.nullable(),
		}),
		Yh = I({
			id: D().optional(),
			name: v().optional(),
			label: v().optional().nullable().transform(Wt),
			labelIsInherited: B().optional(),
			tr: He({ "@label": v().nullish() }, []),
			order: As,
			orderLocked: Se.default(!1),
			value: _e([wz, Yr]),
		}),
		kz = pt.extend({
			type: U("SegmentCard"),
			SegmentCard: I({
				randomize: je().optional().nullable().default(!1),
				segment: _e([bz, Yr]),
				items: _e([F(Yh), ye(v(), Yh).transform((e) => Object.values(e))]),
			}),
		}),
		Xh = I({
			id: D(),
			createdAt: Be().default(() => new Date()),
			label: v(),
			order: As,
			orderLocked: Se.default(!1),
			tr: He({ "@label": v().nullish() }, []).optional().nullable(),
		}),
		Qh = _e([F(Xh), ye(v(), Xh).transform((e) => Object.values(e))]),
		_z = pt.extend({
			type: U("SingleSelectCard"),
			SingleSelectCard: I({
				randomize: je().optional().nullable().default(!1),
				selectItems: Qh,
			}),
		}),
		Sz = pt.extend({
			type: U("MultiSelectCard"),
			MultiSelectCard: I({
				randomize: je().optional().nullable().default(!1),
				min: _e([ae(), v()])
					.optional()
					.nullable()
					.transform((e) => (e === "" || e == null ? null : Number(e)))
					.pipe($s().min(0).nullable()),
				max: _e([ae(), v()])
					.optional()
					.nullable()
					.transform((e) =>
						e === "" || e == null ? null : e === 0 || e === "0" ? 1 : Number(e),
					)
					.pipe($s().min(1).nullable()),
				selectItems: Qh,
			}),
		});
	I({
		id: D(),
		name: v(),
		label: v().optional().nullable().transform(Wt),
		orderLocked: Se.default(!1),
		card: I({ id: D() }),
		value: I({ id: D() }),
	});
	const em = _e([
			hz.transform((e) => ({ ...e, ...e.CardSortingCard })),
			vz.transform((e) => ({
				...e,
				...e.RecruitmentCard,
				relatedCards: e.relatedCards ?? e.RecruitmentCard.relatedCards,
			})),
			dz.transform((e) => ({ ...e, ...e.TopTaskCard })),
			fz,
			mz.transform((e) => ({
				...e,
				...e.CompletionCard,
				optionsLayout: iz(e),
			})),
			gz.transform((e) => ({ ...e, ...e.FindabilityCard })),
			yz.transform((e) => ({ ...e, ...e.InputCard })),
			kz.transform((e) => ({ ...e, ...e.SegmentCard })),
			Sz.transform((e) => ({ ...e, ...e.MultiSelectCard })),
			_z.transform((e) => ({ ...e, ...e.SingleSelectCard })),
			pz.transform((e) => ({ ...e, ...e.LikertCard })),
		]),
		tm = v().trim().max(64),
		rm = 2e3,
		Rs = I({
			style: Y(["button", "icon", "tab"]),
			side: Y(["left", "right"]),
			icon: Y(["message", "pencil", "none"]),
			mobile: Y(["same", "icon", "hidden"]),
			offsetX: ae().int().min(0).max(rm),
			offsetY: ae().int().min(0).max(rm),
		}).strict(),
		xz = {
			style: "button",
			side: "right",
			icon: "message",
			mobile: "icon",
			offsetX: 20,
			offsetY: 20,
		},
		Cz = qt("type", [
			Jo({ type: U("Automatic") }),
			Jo({ type: U("Manual") }),
			Jo({ type: U("Managed"), config: Rs }),
		]),
		$z = /^[0-9a-fA-F]{3}$/,
		Iz = /^[0-9a-fA-F]{6}$/,
		nm = (e, t, r) => Math.min(r, Math.max(t, e));
	function zz(e) {
		const t = e.trim();
		if (!t.startsWith("#")) return null;
		const r = t.slice(1);
		return $z.test(r)
			? `#${r
					.split("")
					.map((n) => `${n}${n}`)
					.join("")}`.toLowerCase()
			: Iz.test(r)
				? `#${r.toLowerCase()}`
				: null;
	}
	function Tz(e) {
		const t = e.map((r) => ({
			color: zz(r.color) ?? "#000000",
			alpha: nm(r.alpha, 0, 1),
			position: nm(r.position, 0, 100),
		}));
		return t.length < 2
			? [
					{ color: "#1d4ed8", alpha: 1, position: 0 },
					{ color: "#7c3aed", alpha: 1, position: 100 },
				]
			: t.sort((r, n) => r.position - n.position);
	}
	function Ez() {
		return {
			repeating: !1,
			type: "linear",
			angle: 180,
			conicFrom: 0,
			centerX: 50,
			centerY: 50,
			radialShape: "ellipse",
			radialSize: "farthest-corner",
			stops: [
				{ color: "#f5f7fa", alpha: 1, position: 0 },
				{ color: "#dde7f7", alpha: 1, position: 100 },
			],
		};
	}
	function dr(e, t) {
		return { ...Ez(), ...e, stops: Tz(t) };
	}
	dr({ type: "linear", angle: 180 }, [
		{ color: "#f8fafc", alpha: 1, position: 0 },
		{ color: "#e2e8f0", alpha: 1, position: 100 },
	]),
		dr({ type: "linear", angle: 125 }, [
			{ color: "#0ea5e9", alpha: 0.25, position: 0 },
			{ color: "#22c55e", alpha: 0.22, position: 45 },
			{ color: "#a855f7", alpha: 0.24, position: 100 },
		]),
		dr(
			{
				type: "radial",
				radialShape: "circle",
				radialSize: "farthest-corner",
				centerX: 50,
				centerY: 20,
			},
			[
				{ color: "#ffffff", alpha: 0.82, position: 0 },
				{ color: "#e2e8f0", alpha: 0.34, position: 38 },
				{ color: "#0f172a", alpha: 0.08, position: 100 },
			],
		),
		dr({ type: "conic", conicFrom: 120 }, [
			{ color: "#1d4ed8", alpha: 0.3, position: 0 },
			{ color: "#0ea5e9", alpha: 0.22, position: 40 },
			{ color: "#7c3aed", alpha: 0.28, position: 100 },
		]),
		dr({ type: "linear", repeating: !0, angle: 135 }, [
			{ color: "#0f172a", alpha: 0.06, position: 0 },
			{ color: "#0f172a", alpha: 0.06, position: 8 },
			{ color: "#ffffff", alpha: 0, position: 8 },
			{ color: "#ffffff", alpha: 0, position: 16 },
		]),
		dr({ type: "linear", angle: 160 }, [
			{ color: "#7c2d12", alpha: 0.32, position: 0 },
			{ color: "#ea580c", alpha: 0.28, position: 42 },
			{ color: "#fde68a", alpha: 0.22, position: 100 },
		]),
		dr({ type: "conic", conicFrom: 210 }, [
			{ color: "#082f49", alpha: 0.34, position: 0 },
			{ color: "#155e75", alpha: 0.3, position: 34 },
			{ color: "#67e8f9", alpha: 0.18, position: 72 },
			{ color: "#0f172a", alpha: 0.3, position: 100 },
		]),
		dr(
			{
				type: "radial",
				radialShape: "circle",
				radialSize: "farthest-corner",
				centerX: 52,
				centerY: 18,
			},
			[
				{ color: "#fff7ed", alpha: 0.88, position: 0 },
				{ color: "#fb923c", alpha: 0.3, position: 33 },
				{ color: "#020617", alpha: 0.12, position: 100 },
			],
		);
	const Os = [
			{
				id: "skyra/library/skyra",
				version: "1.0.0",
				name: "Skyra",
				slug: "skyra",
				description:
					"Airy gradients and cool contrast for modern product experiences.",
				tags: ["gradient", "modern", "cool"],
				fontSize: "16px",
				fontBody:
					"system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
				fontHeading:
					"system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
				border: {
					borderStyle: "solid",
					borderWidth: "1px",
					radiusSm: "4px",
					radiusMd: "4px",
					radiusLg: "8px",
					radiusPill: "999px",
				},
				focus: {
					focusRingStyle: "solid",
					focusRingWidth: "2px",
					focusRingOffset: "2px",
				},
				lightShadow: {
					shadowSm:
						"0 2px 8px rgba(15, 23, 42, 0.06), 0 8px 24px -6px rgba(76, 132, 255, 0.08)",
					shadowMd:
						"0 3px 8px rgba(15, 18, 114, 0.12), 0 0 32px rgba(36, 204, 255, 0.1), 0 0 80px rgba(154, 154, 154, 0.18)",
					shadowLg:
						"0 10px 24px rgba(15, 18, 114, 0.16), 0 0 42px rgba(36, 204, 255, 0.12), 0 0 96px rgba(154, 154, 154, 0.2)",
				},
				darkShadow: {
					shadowSm: "0 2px 8px rgba(0, 0, 0, 0.2)",
					shadowMd: "0 0 80px rgba(5, 155, 255, 0.21)",
					shadowLg:
						"0 18px 42px rgba(0, 0, 0, 0.44), 0 0 54px rgba(84, 181, 255, 0.16)",
				},
				light: {
					bgColor:
						"radial-gradient(circle at 0% 0%, #d9f0ff 0%, #f5fbff 45%, #eef8ff 100%)",
					textColor: "#012a53",
					interfaceColor: "#25acb1",
					borderColor: "#315386",
					actionColor: "#081f4f",
					actionTextColor: "#ffffff",
					secondaryColor: "#ffffff",
					linkColor: "#012a53",
					errorColor: "#b42318",
					warningColor: "#b45309",
					successColor: "#166534",
					mutedTextColor: "#315386",
					focusColor: "#081f4f",
				},
				dark: {
					bgColor: "#0a1222",
					textColor: "#e5eaf2",
					interfaceColor: "#4e9aff",
					borderColor: "rgba(0, 96, 180, 0.45)",
					actionColor: "#e8edf4",
					actionTextColor: "#101827",
					secondaryColor: "#0a1222",
					linkColor: "#adc7e8",
					errorColor: "#ff9494",
					warningColor: "#f3c779",
					successColor: "#8cdcb5",
					mutedTextColor: "#9eacc0",
					focusColor: "#69abff",
				},
				lightMinimized: {
					minimizedBgColor: "#081f4f",
					minimizedTextColor: "#ffffff",
					minimizedBorderColor: "#081f4f",
					minimizedShadow:
						"inset 0 2px 0 rgba(255, 255, 255, 0.08), 0 6px 16px rgba(0, 95, 243, 0.15), 0 4px 10px rgba(3, 24, 74, 0.1), 0 0 24px rgba(0, 95, 243, 0.15)",
				},
				darkMinimized: {
					minimizedBgColor: "#0a1222",
					minimizedTextColor: "#e5eaf2",
					minimizedBorderColor: "#2e69b8",
					minimizedShadow: "0 0 80px rgba(5, 155, 255, 0.21)",
				},
			},
			{
				id: "skyra/library/linen-editorial",
				version: "1.0.0",
				name: "Linen Editorial",
				slug: "linen-editorial",
				description:
					"Warm neutral tones and serif-forward typography for content-heavy surveys.",
				tags: ["editorial", "warm", "serif"],
				fontSize: "17px",
				fontBody: "Arial, Helvetica, sans-serif",
				fontHeading: "Georgia, serif",
				border: {
					borderStyle: "solid",
					borderWidth: "1px",
					radiusSm: "6px",
					radiusMd: "10px",
					radiusLg: "12px",
					radiusPill: "999px",
				},
				focus: {
					focusRingStyle: "solid",
					focusRingWidth: "2px",
					focusRingOffset: "2px",
				},
				lightShadow: {
					shadowSm: "0 4px 12px rgba(60, 40, 20, 0.08)",
					shadowMd: "0 8px 20px rgba(60, 40, 20, 0.14)",
					shadowLg: "0 14px 28px rgba(60, 40, 20, 0.2)",
				},
				darkShadow: {
					shadowSm: "0 4px 12px rgba(60, 40, 20, 0.08)",
					shadowMd: "0 8px 20px rgba(60, 40, 20, 0.14)",
					shadowLg: "0 14px 28px rgba(60, 40, 20, 0.2)",
				},
				light: {
					bgColor: "linear-gradient(180deg, #faf6ee 0%, #f3e9d8 100%)",
					textColor: "#2b1f12",
					interfaceColor: "#7a5f44",
					borderColor: "#dac8ad",
					actionColor: "#8a5a2b",
					actionTextColor: "#fff9f1",
					secondaryColor: "#efe2cd",
					linkColor: "#6f4722",
					errorColor: "#b33a25",
					warningColor: "#9a6117",
					successColor: "#3f6c2a",
					mutedTextColor: "#7d6248",
					focusColor: "#a1682f",
				},
				dark: {
					bgColor: "linear-gradient(170deg, #20160f 0%, #2f2117 100%)",
					textColor: "#f2e5d2",
					interfaceColor: "#b89473",
					borderColor: "#5a4331",
					actionColor: "#d29a67",
					actionTextColor: "#2b1c10",
					secondaryColor: "#4a3423",
					linkColor: "#f1be89",
					errorColor: "#f87171",
					warningColor: "#fbbf24",
					successColor: "#86efac",
					mutedTextColor: "#c9ae92",
					focusColor: "#e7b684",
				},
				lightMinimized: {
					minimizedBgColor: "#fffdf8",
					minimizedTextColor: "#2b1f12",
					minimizedBorderColor: "#dac8ad",
					minimizedShadow: "0 8px 18px rgba(60, 40, 20, 0.18)",
				},
				darkMinimized: {
					minimizedBgColor: "#2d2016",
					minimizedTextColor: "#f2e5d2",
					minimizedBorderColor: "#5a4331",
					minimizedShadow: "0 10px 22px rgba(0, 0, 0, 0.34)",
				},
			},
			{
				id: "skyra/library/night-operator",
				version: "1.0.0",
				name: "Night Operator",
				slug: "night-operator",
				description:
					"Dark command-center styling with electric accents for high-focus workflows.",
				tags: ["dark", "high-contrast", "operations"],
				fontSize: "15px",
				fontBody: "'Courier New', Courier, monospace",
				fontHeading: "Tahoma, Geneva, sans-serif",
				border: {
					borderStyle: "solid",
					borderWidth: "1px",
					radiusSm: "4px",
					radiusMd: "8px",
					radiusLg: "12px",
					radiusPill: "999px",
				},
				focus: {
					focusRingStyle: "solid",
					focusRingWidth: "2px",
					focusRingOffset: "2px",
				},
				lightShadow: {
					shadowSm: "0 4px 12px rgba(0, 0, 0, 0.4)",
					shadowMd: "0 10px 24px rgba(0, 0, 0, 0.5)",
					shadowLg: "0 16px 38px rgba(0, 0, 0, 0.6)",
				},
				darkShadow: {
					shadowSm: "0 4px 12px rgba(0, 0, 0, 0.4)",
					shadowMd: "0 10px 24px rgba(0, 0, 0, 0.5)",
					shadowLg: "0 16px 38px rgba(0, 0, 0, 0.6)",
				},
				light: {
					bgColor: "linear-gradient(160deg, #f4f8fb 0%, #e6edf3 100%)",
					textColor: "#0d1b2a",
					interfaceColor: "#5a738d",
					borderColor: "#b7c8d8",
					actionColor: "#0a84ff",
					actionTextColor: "#000000",
					secondaryColor: "#dce8f2",
					linkColor: "#0468c8",
					errorColor: "#d14343",
					warningColor: "#b7721f",
					successColor: "#2d8f5a",
					mutedTextColor: "#4b6177",
					focusColor: "#0a84ff",
				},
				dark: {
					bgColor:
						"radial-gradient(circle at 15% 0%, #102033 0%, #0a0f17 55%, #070b12 100%)",
					textColor: "#d9e7f5",
					interfaceColor: "#7f9dbb",
					borderColor: "#2a394c",
					actionColor: "#2bd4ff",
					actionTextColor: "#05131f",
					secondaryColor: "#182536",
					linkColor: "#66e3ff",
					errorColor: "#ff6b6b",
					warningColor: "#ffd166",
					successColor: "#48e5a5",
					mutedTextColor: "#8ba4bf",
					focusColor: "#6ce6ff",
				},
				lightMinimized: {
					minimizedBgColor: "#ffffff",
					minimizedTextColor: "#0d1b2a",
					minimizedBorderColor: "#b7c8d8",
					minimizedShadow: "0 8px 20px rgba(2, 12, 27, 0.22)",
				},
				darkMinimized: {
					minimizedBgColor: "#121a26",
					minimizedTextColor: "#d9e7f5",
					minimizedBorderColor: "#2a394c",
					minimizedShadow: "0 12px 24px rgba(0, 0, 0, 0.45)",
				},
			},
			{
				id: "skyra/library/citrus-pop",
				version: "1.0.0",
				name: "Citrus Pop",
				slug: "citrus-pop",
				description:
					"Energetic citrus accents and crisp neutrals for upbeat customer touchpoints.",
				tags: ["vibrant", "friendly", "consumer"],
				fontSize: "16px",
				fontBody: "'Trebuchet MS', Helvetica, sans-serif",
				fontHeading: "'Trebuchet MS', Helvetica, sans-serif",
				border: {
					borderStyle: "solid",
					borderWidth: "1px",
					radiusSm: "10px",
					radiusMd: "14px",
					radiusLg: "18px",
					radiusPill: "999px",
				},
				focus: {
					focusRingStyle: "solid",
					focusRingWidth: "2px",
					focusRingOffset: "2px",
				},
				lightShadow: {
					shadowSm: "0 6px 14px rgba(67, 31, 5, 0.08)",
					shadowMd: "0 10px 22px rgba(67, 31, 5, 0.14)",
					shadowLg: "0 14px 30px rgba(67, 31, 5, 0.2)",
				},
				darkShadow: {
					shadowSm: "0 6px 14px rgba(67, 31, 5, 0.08)",
					shadowMd: "0 10px 22px rgba(67, 31, 5, 0.14)",
					shadowLg: "0 14px 30px rgba(67, 31, 5, 0.2)",
				},
				light: {
					bgColor: "linear-gradient(165deg, #fffef7 0%, #fff7d6 100%)",
					textColor: "#2f220b",
					interfaceColor: "#8c6b2e",
					borderColor: "#f0d79d",
					actionColor: "#ea7b13",
					actionTextColor: "#000000",
					secondaryColor: "#ffe9b8",
					linkColor: "#c76207",
					errorColor: "#c53030",
					warningColor: "#b7791f",
					successColor: "#2f855a",
					mutedTextColor: "#7b603a",
					focusColor: "#f08a1f",
				},
				dark: {
					bgColor: "linear-gradient(150deg, #1d1408 0%, #2f1e0b 100%)",
					textColor: "#ffecc9",
					interfaceColor: "#d3a96e",
					borderColor: "#6a4923",
					actionColor: "#ffb13b",
					actionTextColor: "#2a1704",
					secondaryColor: "#4e3315",
					linkColor: "#ffd08a",
					errorColor: "#fc8181",
					warningColor: "#f6ad55",
					successColor: "#68d391",
					mutedTextColor: "#d8b98d",
					focusColor: "#ffc56a",
				},
				lightMinimized: {
					minimizedBgColor: "#ffffff",
					minimizedTextColor: "#2f220b",
					minimizedBorderColor: "#f0d79d",
					minimizedShadow: "0 8px 20px rgba(67, 31, 5, 0.2)",
				},
				darkMinimized: {
					minimizedBgColor: "#33220f",
					minimizedTextColor: "#ffecc9",
					minimizedBorderColor: "#6a4923",
					minimizedShadow: "0 12px 24px rgba(0, 0, 0, 0.4)",
				},
			},
			{
				id: "skyra/library/island-carnival",
				version: "1.0.0",
				name: "Island Carnival",
				slug: "island-carnival",
				description:
					"Summer party energy with tropical gradients, bright accents, and readable contrast.",
				tags: ["summer", "tropical", "vibrant", "party"],
				fontSize: "16px",
				fontBody: "Verdana, Geneva, sans-serif",
				fontHeading: "'Trebuchet MS', Helvetica, sans-serif",
				border: {
					borderStyle: "solid",
					borderWidth: "1px",
					radiusSm: "10px",
					radiusMd: "14px",
					radiusLg: "18px",
					radiusPill: "999px",
				},
				focus: {
					focusRingStyle: "solid",
					focusRingWidth: "2px",
					focusRingOffset: "2px",
				},
				lightShadow: {
					shadowSm: "0 8px 18px rgba(82, 18, 10, 0.12)",
					shadowMd: "0 14px 30px rgba(82, 18, 10, 0.2)",
					shadowLg: "0 22px 44px rgba(82, 18, 10, 0.28)",
				},
				darkShadow: {
					shadowSm: "0 8px 18px rgba(82, 18, 10, 0.12)",
					shadowMd: "0 14px 30px rgba(82, 18, 10, 0.2)",
					shadowLg: "0 22px 44px rgba(82, 18, 10, 0.28)",
				},
				light: {
					bgColor:
						"linear-gradient(140deg, #ffe47a 0%, #ffa13d 32%, #ff5f6d 66%, #2bc0e4 100%)",
					textColor: "#2f1a0f",
					interfaceColor: "#7d4c2a",
					borderColor: "#efc77d",
					actionColor: "#008d8a",
					actionTextColor: "#000000",
					secondaryColor: "#ffe4ad",
					linkColor: "#00706e",
					errorColor: "#b52b2b",
					warningColor: "#9d5a00",
					successColor: "#1f7f42",
					mutedTextColor: "#6d4d3b",
					focusColor: "#00a7a3",
				},
				dark: {
					bgColor:
						"linear-gradient(145deg, #1a0e12 0%, #3a1422 28%, #55201e 62%, #103244 100%)",
					textColor: "#ffeed1",
					interfaceColor: "#c9988e",
					borderColor: "#70413f",
					actionColor: "#35d6c0",
					actionTextColor: "#05211f",
					secondaryColor: "#4b2529",
					linkColor: "#7eeff0",
					errorColor: "#ff7b7b",
					warningColor: "#ffd166",
					successColor: "#6be6a3",
					mutedTextColor: "#d8b7a1",
					focusColor: "#67ece8",
				},
				lightMinimized: {
					minimizedBgColor: "#fffaf1",
					minimizedTextColor: "#2f1a0f",
					minimizedBorderColor: "#efc77d",
					minimizedShadow: "0 10px 22px rgba(96, 33, 13, 0.24)",
				},
				darkMinimized: {
					minimizedBgColor: "#2a161a",
					minimizedTextColor: "#ffeed1",
					minimizedBorderColor: "#70413f",
					minimizedShadow: "0 12px 26px rgba(0, 0, 0, 0.4)",
				},
			},
			{
				id: "skyra/library/slate-enterprise",
				version: "1.0.0",
				name: "Slate Enterprise",
				slug: "slate-enterprise",
				description:
					"Professional blue-slate system optimized for dashboards and B2B workflows.",
				tags: ["enterprise", "neutral", "b2b"],
				fontSize: "16px",
				fontBody: "Arial, Helvetica, sans-serif",
				fontHeading: "Verdana, Geneva, sans-serif",
				border: {
					borderStyle: "solid",
					borderWidth: "1px",
					radiusSm: "6px",
					radiusMd: "8px",
					radiusLg: "12px",
					radiusPill: "999px",
				},
				focus: {
					focusRingStyle: "solid",
					focusRingWidth: "2px",
					focusRingOffset: "1px",
				},
				lightShadow: {
					shadowSm: "0 2px 8px rgba(15, 23, 42, 0.06)",
					shadowMd: "0 6px 18px rgba(15, 23, 42, 0.12)",
					shadowLg: "0 10px 28px rgba(15, 23, 42, 0.16)",
				},
				darkShadow: {
					shadowSm: "0 2px 8px rgba(15, 23, 42, 0.06)",
					shadowMd: "0 6px 18px rgba(15, 23, 42, 0.12)",
					shadowLg: "0 10px 28px rgba(15, 23, 42, 0.16)",
				},
				light: {
					bgColor: "linear-gradient(180deg, #f7f9fc 0%, #edf2f8 100%)",
					textColor: "#13243b",
					interfaceColor: "#5e7694",
					borderColor: "#c7d5e8",
					actionColor: "#1f5fbf",
					actionTextColor: "#ffffff",
					secondaryColor: "#dfe8f5",
					linkColor: "#164ea0",
					errorColor: "#c93b3b",
					warningColor: "#b7791f",
					successColor: "#2f855a",
					mutedTextColor: "#4e637f",
					focusColor: "#246ad1",
				},
				dark: {
					bgColor: "linear-gradient(165deg, #0f1724 0%, #152237 100%)",
					textColor: "#dbe7f7",
					interfaceColor: "#94acc9",
					borderColor: "#334861",
					actionColor: "#7db1ff",
					actionTextColor: "#0f1d31",
					secondaryColor: "#25364e",
					linkColor: "#a6c9ff",
					errorColor: "#f87171",
					warningColor: "#f6ad55",
					successColor: "#68d391",
					mutedTextColor: "#9fb4ce",
					focusColor: "#9cc3ff",
				},
				lightMinimized: {
					minimizedBgColor: "#ffffff",
					minimizedTextColor: "#13243b",
					minimizedBorderColor: "#c7d5e8",
					minimizedShadow: "0 8px 18px rgba(15, 23, 42, 0.16)",
				},
				darkMinimized: {
					minimizedBgColor: "#1a273a",
					minimizedTextColor: "#dbe7f7",
					minimizedBorderColor: "#334861",
					minimizedShadow: "0 10px 22px rgba(0, 0, 0, 0.36)",
				},
			},
		],
		Xr = [
			"bgColor",
			"textColor",
			"interfaceColor",
			"borderColor",
			"actionColor",
			"actionTextColor",
			"secondaryColor",
			"linkColor",
			"errorColor",
			"warningColor",
			"successColor",
			"mutedTextColor",
			"focusColor",
		],
		Qr = [
			"minimizedBgColor",
			"minimizedTextColor",
			"minimizedBorderColor",
			"minimizedShadow",
		],
		en = ["shadowSm", "shadowMd", "shadowLg"],
		Ms = [
			"borderStyle",
			"borderWidth",
			"radiusSm",
			"radiusMd",
			"radiusLg",
			"radiusPill",
		],
		Ls = ["focusRingStyle", "focusRingWidth", "focusRingOffset"];
	function Re(e, t) {
		return `${e}${t[0].toUpperCase()}${t.slice(1)}`;
	}
	const Az = Xr.map((e) => Re("light", e)),
		Pz = Xr.map((e) => Re("dark", e)),
		Rz = Qr.map((e) => Re("light", e)),
		Oz = Qr.map((e) => Re("dark", e)),
		Mz = en.map((e) => Re("light", e)),
		Lz = en.map((e) => Re("dark", e)),
		Nz = [...Az, ...Rz, ...Mz],
		Dz = [...Pz, ...Oz, ...Lz],
		jz = [...Nz, ...Dz],
		Bz = [
			["palette", Xr],
			["minimized", Qr],
			["shadow", en],
			["border", Ms],
			["focus", Ls],
		],
		Uz = {
			minimizedBgColor: ["--skyra-minimized-bg"],
			minimizedTextColor: ["--skyra-minimized-text"],
			minimizedBorderColor: ["--skyra-minimized-border"],
			shadowMd: ["--skyra-shadow-md", "--skyra-shadow"],
		};
	function me(e, t, r, n, o, i) {
		var a;
		const s =
			((a = Bz.find(([, l]) => l.includes(e))) == null ? void 0 : a[0]) ??
			"root";
		return {
			scope: ["palette", "minimized", "shadow"].includes(s)
				? "appearance"
				: "shared",
			storageGroup: s,
			cssVars: Uz[e] ?? [
				`--skyra-${e.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}`,
			],
			elements: t,
			support: { fullPage: r, classicWidget: n, betaWidget: o, hostedApp: i },
		};
	}
	const Kt = {
		bgColor: me("bgColor", ["surface"], "used", "used", "used", "used"),
		textColor: me(
			"textColor",
			["heading", "body", "answer", "input"],
			"used",
			"used",
			"used",
			"used",
		),
		interfaceColor: me(
			"interfaceColor",
			["answer", "progressTrack"],
			"partial",
			"partial",
			"partial",
			"partial",
		),
		borderColor: me(
			"borderColor",
			["container", "answer", "input", "coverImage", "passwordGate"],
			"partial",
			"partial",
			"partial",
			"partial",
		),
		actionColor: me(
			"actionColor",
			["primaryButton", "selectedAnswer", "progressFill", "effects"],
			"used",
			"used",
			"used",
			"used",
		),
		actionTextColor: me(
			"actionTextColor",
			["primaryButton", "selectedAnswer"],
			"used",
			"used",
			"used",
			"used",
		),
		secondaryColor: me(
			"secondaryColor",
			["input", "secondarySurface", "effects"],
			"used",
			"used",
			"used",
			"used",
		),
		linkColor: me(
			"linkColor",
			["link", "effects"],
			"used",
			"used",
			"used",
			"used",
		),
		errorColor: me(
			"errorColor",
			["error", "input"],
			"used",
			"used",
			"used",
			"used",
		),
		warningColor: me(
			"warningColor",
			["warning"],
			"used",
			"used",
			"used",
			"used",
		),
		successColor: me(
			"successColor",
			[],
			"unused",
			"unused",
			"unused",
			"unused",
		),
		mutedTextColor: me(
			"mutedTextColor",
			["helperText"],
			"used",
			"used",
			"used",
			"used",
		),
		focusColor: me("focusColor", ["focus"], "used", "used", "used", "used"),
		minimizedBgColor: me(
			"minimizedBgColor",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		minimizedTextColor: me(
			"minimizedTextColor",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		minimizedBorderColor: me(
			"minimizedBorderColor",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		minimizedShadow: me(
			"minimizedShadow",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		fontSize: me(
			"fontSize",
			[
				"heading",
				"body",
				"helperText",
				"answer",
				"input",
				"primaryButton",
				"link",
				"minimized",
			],
			"partial",
			"used",
			"partial",
			"partial",
		),
		fontBody: me(
			"fontBody",
			[
				"body",
				"helperText",
				"answer",
				"input",
				"primaryButton",
				"link",
				"minimized",
			],
			"used",
			"used",
			"used",
			"used",
		),
		fontHeading: me("fontHeading", ["heading"], "used", "used", "used", "used"),
		borderStyle: me(
			"borderStyle",
			[
				"container",
				"answer",
				"input",
				"minimized",
				"coverImage",
				"passwordGate",
			],
			"partial",
			"partial",
			"partial",
			"partial",
		),
		borderWidth: me(
			"borderWidth",
			[
				"container",
				"answer",
				"input",
				"minimized",
				"coverImage",
				"passwordGate",
			],
			"partial",
			"partial",
			"partial",
			"partial",
		),
		radiusSm: me(
			"radiusSm",
			["minimized", "answer"],
			"partial",
			"used",
			"partial",
			"partial",
		),
		radiusMd: me(
			"radiusMd",
			["answer", "selectedAnswer", "primaryButton", "input"],
			"used",
			"used",
			"used",
			"used",
		),
		radiusLg: me(
			"radiusLg",
			["container", "coverImage", "passwordGate"],
			"used",
			"used",
			"used",
			"used",
		),
		radiusPill: me(
			"radiusPill",
			["pillControl"],
			"unused",
			"partial",
			"unused",
			"partial",
		),
		focusRingStyle: me(
			"focusRingStyle",
			["focus"],
			"used",
			"used",
			"used",
			"used",
		),
		focusRingWidth: me(
			"focusRingWidth",
			["focus"],
			"used",
			"used",
			"used",
			"used",
		),
		focusRingOffset: me(
			"focusRingOffset",
			["focus"],
			"used",
			"used",
			"used",
			"used",
		),
		shadowSm: me("shadowSm", ["primaryButton"], "used", "used", "used", "used"),
		shadowMd: me(
			"shadowMd",
			["container", "passwordGate"],
			"used",
			"used",
			"used",
			"used",
		),
		shadowLg: me("shadowLg", [], "unused", "unused", "unused", "unused"),
	};
	function Fz(e, t) {
		return Kt[e].scope === "appearance" ? Re(t, e) : e;
	}
	function Hz(e) {
		const t = Object.values(Kt[e].support).filter(
			(r) => r !== "not-applicable",
		);
		return t.every((r) => r === "unused")
			? "unused"
			: t.every((r) => r === "used")
				? "used"
				: "partial";
	}
	const om = ["fontSize", "fontBody", "fontHeading", ...Ms, ...Ls],
		Ns = [...Xr, ...Qr, ...en, ...om],
		Vz = {
			bgColor: {
				key: "bgColor",
				label: "Background",
				category: "surface",
				valueKind: "background",
				description: "Primary background value for rendered survey surfaces.",
				semanticUsage: {
					fullPage:
						"Page background; authored fills replace built-in decoration.",
					survey:
						"Classic and beta outer surfaces in both appearances. Inline surfaces are transparent until a background is set, with inner padding for authored fills.",
				},
				helpText:
					"The background behind your survey content. Use a solid color or gradient.",
			},
			textColor: {
				key: "textColor",
				label: "Text",
				category: "content",
				valueKind: "color",
				description: "Primary readable text color for content and labels.",
				semanticUsage: {
					fullPage: "Body copy and labels in both appearances.",
					survey: "Classic and beta content text in both appearances.",
				},
				helpText: "Question headings, body text, and unselected answer labels.",
			},
			interfaceColor: {
				key: "interfaceColor",
				label: "Neutral accents",
				category: "content",
				valueKind: "color",
				description:
					"Neutral answer shading, hover accents, and progress-track tint.",
				semanticUsage: {
					fullPage:
						"Neutral answer shading, hover accents, and progress-track tint.",
					survey: "Neutral answer shading and hover accents.",
				},
				helpText:
					"Neutral answer shading and hover accents. Full-page surveys also use this for progress-bar tracks when shown. Selected answers use Action.",
				notes:
					"Untouched designs retain their existing tints; explicit Border and Muted text settings own outlines and helper copy independently.",
			},
			borderColor: {
				key: "borderColor",
				label: "Border",
				category: "surface",
				valueKind: "color",
				description: "Default border color for survey containers and controls.",
				semanticUsage: {
					fullPage:
						"Supported control outlines and image dividers; password-entry borders retain their own styling.",
					survey:
						"Container, answer, and input outlines; selected-state borders use Action.",
				},
				helpText:
					"Ordinary outlines around containers, answers, and inputs. Selected-state emphasis uses Action.",
			},
			actionColor: {
				key: "actionColor",
				label: "Action",
				category: "interaction",
				valueKind: "color",
				description:
					"Primary interactive accent for actions and selected states.",
				semanticUsage: {
					fullPage:
						"Buttons, active controls, focus accents, and visual effects.",
					survey: "Buttons, selected options, hover/focus accents, and rings.",
				},
				helpText:
					"Primary button fills and selected-answer highlights. Full-page surveys also use this for progress-bar fills and color-based page effects when enabled.",
			},
			actionTextColor: {
				key: "actionTextColor",
				label: "Action text",
				category: "interaction",
				valueKind: "color",
				description:
					"Foreground text color shown on action-colored backgrounds.",
				semanticUsage: {
					fullPage: "Button and selected-control text foreground.",
					survey: "Primary action label foreground text.",
				},
				helpText:
					"Text and selection marks on solid Action backgrounds, including buttons and selected answers.",
			},
			secondaryColor: {
				key: "secondaryColor",
				label: "Secondary background",
				category: "surface",
				valueKind: "color",
				description:
					"Secondary surface or accent tone for non-primary emphasis.",
				semanticUsage: {
					fullPage:
						"Input and secondary-button backgrounds and visual-effect palette; not the progress track.",
					survey:
						"Input fields, beta inner panels, and secondary-button backgrounds.",
				},
				helpText:
					"Background for text inputs and secondary buttons, plus Beta popup and app inner panels. Also contributes to color-based full-page effects when enabled.",
			},
			linkColor: {
				key: "linkColor",
				label: "Link",
				category: "content",
				valueKind: "color",
				description: "Hyperlink foreground color.",
				semanticUsage: {
					fullPage: "Anchor/link text and effect palette input.",
					survey: "Classic link controls and links in beta body copy.",
				},
				helpText:
					"Color for links and link-style controls. Also contributes to color-based full-page effects when enabled.",
			},
			errorColor: {
				key: "errorColor",
				label: "Error",
				category: "feedback",
				valueKind: "color",
				description: "Negative/error feedback color.",
				semanticUsage: {
					fullPage: "Validation errors, required markers, and invalid states.",
					survey: "Validation text, error borders, and invalid control states.",
				},
				helpText: "Color for errors and invalid state feedback.",
			},
			warningColor: {
				key: "warningColor",
				label: "Warning",
				category: "feedback",
				valueKind: "color",
				description: "Warning or caution feedback color.",
				semanticUsage: {
					fullPage: "Soft validation warnings such as nearing limits.",
					survey: "Approaching-limit input feedback.",
				},
				helpText: "Color for warning and caution states.",
			},
			successColor: {
				key: "successColor",
				label: "Success",
				category: "feedback",
				valueKind: "color",
				description: "Success or positive feedback color.",
				semanticUsage: {
					fullPage: "Defined token, currently not consumed by renderer styles.",
					survey: "Not currently consumed by renderer styles.",
				},
				helpText: "Reserved for success feedback states.",
				notes:
					"Defined in theme model but currently not active in renderer styling.",
			},
			mutedTextColor: {
				key: "mutedTextColor",
				label: "Muted text",
				category: "content",
				valueKind: "color",
				description: "Secondary/de-emphasized text color.",
				semanticUsage: {
					fullPage: "Input counters and selection-limit instructions.",
					survey: "Input feedback and selection-limit helper text.",
				},
				helpText:
					"Helper text such as input counters and selection-limit messages, where shown.",
			},
			focusColor: {
				key: "focusColor",
				label: "Focus",
				category: "focus",
				valueKind: "color",
				description:
					"Focus indicator color token for accessible keyboard focus.",
				semanticUsage: {
					fullPage: "Used by explicit focus ring/outline tokenized styles.",
					survey: "Keyboard focus outlines on controls and answer groups.",
				},
				helpText: "Color used by focus outlines and rings when applicable.",
			},
			minimizedBgColor: {
				key: "minimizedBgColor",
				label: "Minimized background",
				category: "minimized",
				valueKind: "color",
				description: "Surface color for minimized widget state.",
				semanticUsage: {
					fullPage: "Not used.",
					survey: "Background color for minimized/collapsed widget container.",
				},
				helpText: "Background for minimized widget state.",
			},
			minimizedTextColor: {
				key: "minimizedTextColor",
				label: "Minimized text",
				category: "minimized",
				valueKind: "color",
				description: "Foreground text color for minimized widget state.",
				semanticUsage: {
					fullPage: "Not used.",
					survey: "Text/icon color for minimized widget state.",
				},
				helpText: "Foreground text color for minimized widget state.",
			},
			minimizedBorderColor: {
				key: "minimizedBorderColor",
				label: "Minimized border",
				category: "minimized",
				valueKind: "color",
				description: "Border color for minimized widget state.",
				semanticUsage: {
					fullPage: "Not used.",
					survey: "Border color for minimized widget container.",
				},
				helpText: "Border color for minimized widget state.",
			},
			minimizedShadow: {
				key: "minimizedShadow",
				label: "Minimized shadow",
				category: "minimized",
				valueKind: "shadow",
				description: "Shadow/elevation for minimized widget state.",
				semanticUsage: {
					fullPage: "Not used.",
					survey: "Shadow for minimized widget container.",
				},
				helpText: "Shadow used by minimized widget state.",
			},
			fontSize: {
				key: "fontSize",
				label: "Font size",
				category: "typography",
				valueKind: "length",
				description: "Global base font size applied across renderers.",
				semanticUsage: {
					fullPage:
						"Base font sizing for survey content and controls; some small labels and icons retain fixed sizes.",
					survey:
						"Classic typography and beta content/control sizes scale with the base size.",
				},
				helpText: "Base font size for survey text.",
			},
			fontBody: {
				key: "fontBody",
				label: "Body font",
				category: "typography",
				valueKind: "font",
				description: "Body/content font family token.",
				semanticUsage: {
					fullPage: "Primary font family for body copy.",
					survey: "Primary font family for widget body copy.",
				},
				helpText: "Font family for body content.",
			},
			fontHeading: {
				key: "fontHeading",
				label: "Heading font",
				category: "typography",
				valueKind: "font",
				description: "Heading/title font family token.",
				semanticUsage: {
					fullPage: "Font family for headings and emphasized labels.",
					survey: "Font family for headings and emphasized labels.",
				},
				helpText: "Font family for headings.",
			},
			borderStyle: {
				key: "borderStyle",
				label: "Border style",
				category: "border",
				valueKind: "select",
				description: "Global border style for tokenized controls and surfaces.",
				semanticUsage: {
					fullPage:
						"Line style for supported control borders and image dividers; not password-entry borders.",
					survey: "Border style for widget controls and containers.",
				},
				helpText: "Style used for borders (solid, dashed, etc.).",
			},
			borderWidth: {
				key: "borderWidth",
				label: "Border width",
				category: "border",
				valueKind: "length",
				description: "Global border thickness token.",
				semanticUsage: {
					fullPage:
						"Thickness of supported control borders and image dividers; not password-entry borders.",
					survey: "Border thickness across widget controls and containers.",
				},
				helpText: "Thickness used for borders.",
			},
			radiusSm: {
				key: "radiusSm",
				label: "Small corners",
				category: "border",
				valueKind: "length",
				description: "Small corner radius token.",
				semanticUsage: {
					fullPage:
						"Checkbox squares, language selector, and validation-message backgrounds.",
					survey:
						"Checkbox squares, minimized surveys, and Beta or hosted App header buttons. Some Classic answer rows use it until control corners are authored.",
				},
				helpText:
					"Rounding for small controls such as checkbox squares and, where available, minimized surveys. Some Classic answer rows use it until control corners are authored.",
			},
			radiusMd: {
				key: "radiusMd",
				label: "Control corners",
				category: "border",
				valueKind: "length",
				description: "Medium corner radius token.",
				semanticUsage: {
					fullPage:
						"Answer options, text inputs, navigation buttons, and password-entry controls. Language selectors and checkbox squares use small corners.",
					survey:
						"Standard Classic and Beta buttons, answer rows, and text inputs. Small header controls and radio circles have separate rounding.",
				},
				helpText: "Corners of buttons, answer options, and text inputs.",
			},
			radiusLg: {
				key: "radiusLg",
				label: "Container corners",
				category: "border",
				valueKind: "length",
				description: "Large corner radius token.",
				semanticUsage: {
					fullPage:
						"Desktop cover images above or below the title, and the password-entry box. Mobile, banner, and split images retain square corners.",
					survey:
						"Outer corners of expanded popups, inline surveys, and hosted App survey cards.",
				},
				helpText:
					"Outer survey corners for popup, inline, and app formats. Full-page surveys use this for desktop cover images above or below the title and the password-entry box.",
			},
			radiusPill: {
				key: "radiusPill",
				label: "Pill corners",
				category: "border",
				valueKind: "length",
				description: "Pill corner radius token for rounded controls.",
				semanticUsage: {
					fullPage: "Not consumed by the main survey flow.",
					survey: "Classic rounded/radio controls; not beta controls.",
				},
				helpText: "Full rounded radius for pill-shaped controls.",
			},
			focusRingStyle: {
				key: "focusRingStyle",
				label: "Focus ring style",
				category: "focus",
				valueKind: "select",
				description: "Style of keyboard focus ring.",
				semanticUsage: {
					fullPage: "Determines focus outline style.",
					survey:
						"Determines widget focus ring style where tokenized focus is used.",
				},
				helpText: "Style used by keyboard focus ring.",
			},
			focusRingWidth: {
				key: "focusRingWidth",
				label: "Focus ring width",
				category: "focus",
				valueKind: "length",
				description: "Thickness of keyboard focus ring.",
				semanticUsage: {
					fullPage: "Controls focus outline thickness.",
					survey: "Controls tokenized focus ring thickness.",
				},
				helpText: "Thickness of focus ring.",
			},
			focusRingOffset: {
				key: "focusRingOffset",
				label: "Focus ring offset",
				category: "focus",
				valueKind: "length",
				description: "Offset between element edge and focus ring.",
				semanticUsage: {
					fullPage: "Controls focus outline offset distance.",
					survey: "Controls tokenized focus ring offset.",
				},
				helpText: "Distance between component and focus ring.",
			},
			shadowSm: {
				key: "shadowSm",
				label: "Button shadow",
				category: "shadow",
				valueKind: "shadow",
				description: "Shadow around primary and secondary action buttons.",
				semanticUsage: {
					fullPage: "Controls navigation button shadows.",
					survey: "Controls primary and secondary action button shadows.",
				},
				helpText:
					"Shadow around primary and secondary action buttons where supported. Set to none to remove their shadow or glow.",
			},
			shadowMd: {
				key: "shadowMd",
				label: "Container shadow",
				category: "shadow",
				valueKind: "shadow",
				description: "Medium elevation shadow token.",
				semanticUsage: {
					fullPage:
						"Password-gate container only; not primary buttons or progress.",
					survey:
						"Expanded Classic and Beta popup, inline, and hosted App containers in both appearances.",
				},
				helpText:
					"Shadow around popup, inline, and app survey containers. For full-page surveys, only the password-entry box uses this shadow. Button shadows are separate.",
			},
			shadowLg: {
				key: "shadowLg",
				label: "Shadow lg",
				category: "shadow",
				valueKind: "shadow",
				description: "High-emphasis elevation shadow token for future use.",
				semanticUsage: {
					fullPage: "Reserved for future high-emphasis surfaces.",
					survey: "Reserved for future high-emphasis surfaces.",
				},
				helpText: "High-emphasis shadow reserved for future use cases.",
			},
		},
		Zz = Object.fromEntries(
			Ns.map((e) => [e, { ...Vz[e], ...Kt[e], status: Hz(e) }]),
		);
	function tu(e) {
		return Zz[e];
	}
	function pr(e) {
		if (typeof e != "string") return;
		const t = e.trim();
		return t && t.toLowerCase() !== "inherit" ? t : void 0;
	}
	function im(e) {
		if (!e || typeof e != "object" || Array.isArray(e)) return {};
		const t = e,
			r = {};
		for (const [n, o] of Object.entries(t)) {
			const i = pr(o);
			i !== void 0 && (r[n] = i);
		}
		for (const n of Ns) {
			if (Kt[n].scope !== "shared") continue;
			const o = Re("light", n),
				i = Re("dark", n),
				s = Object.hasOwn(t, n) ? pr(t[n]) : (pr(t[o]) ?? pr(t[i]));
			delete r[o], delete r[i], s === void 0 ? delete r[n] : (r[n] = s);
		}
		return r;
	}
	function Ds(e, t, r) {
		const n = e[t];
		return n && typeof n == "object" && !Array.isArray(n) ? pr(n[r]) : void 0;
	}
	function sm(e) {
		const { storageGroup: t } = Kt[e];
		return t === "minimized" ? "Minimized" : t === "shadow" ? "Shadow" : "";
	}
	function qz(e) {
		const t = Os[0] ?? {};
		return Ds(t, `dark${sm(e)}`, e);
	}
	function Wz(e) {
		if (!e) return {};
		const t = {},
			r = [
				"light",
				"dark",
				"border",
				"focus",
				"lightMinimized",
				"darkMinimized",
				"lightShadow",
				"darkShadow",
			].some((i) => Object.hasOwn(e, i));
		for (const i of Ns) {
			const { scope: s, storageGroup: a } = Kt[i];
			if (s === "shared") {
				const c =
					r && (a === "border" || a === "focus") ? Ds(e, a, i) : pr(e[i]);
				c !== void 0 && (t[i] = c);
				continue;
			}
			const l = sm(i),
				u = r ? Ds(e, `light${l}`, i) : pr(e[Re("light", i)]),
				d =
					(r ? Ds(e, `dark${l}`, i) : pr(e[Re("dark", i)])) ??
					(u === void 0 ? void 0 : qz(i));
			u !== void 0 && (t[Re("light", i)] = u),
				d !== void 0 && (t[Re("dark", i)] = d);
		}
		const n = t.fontBody ?? t.fontHeading,
			o = t.fontHeading ?? t.fontBody;
		return n && (t.fontBody = n), o && (t.fontHeading = o), t;
	}
	function am(e, t) {
		return Object.fromEntries(Ns.map((r) => [r, e[Fz(r, t)]]));
	}
	function lm(e) {
		const t = Wz(e);
		return { light: am(t, "light"), dark: am(t, "dark") };
	}
	const Kn = [...Xr, ...om, ...en, ...Qr].flatMap((e) =>
		Kt[e].cssVars.map((t) => ({ key: e, cssVar: t })),
	);
	function js(e, t, r = !0) {
		if (!t) return null;
		const n = [];
		for (const { key: o, cssVar: i } of Kn) {
			const s = t[o];
			typeof s != "string" ||
				!s ||
				(n.push(`${i}: ${s};`), r && n.push(`${nu(i)}: var(${i});`));
		}
		return n.length === 0
			? null
			: (r && Kn.some(({ key: o }) => Yz(o) && t[o]) && n.push(...ou),
				r && t.bgColor && n.push(dm(t.bgColor)),
				r && Kn.some(({ key: o }) => Xz(o) && t[o]) && n.push(cm),
				`${e} {
  ${n.join(`
  `)}
}`);
	}
	function Kz(e) {
		return lm(e);
	}
	function um(e) {
		return Jz(
			{
				lightErrorColor: "#ca0a15",
				lightWarningColor: "#92400e",
				lightSuccessColor: "#166534",
				lightMutedTextColor: "var(--skyra-text-color)",
				lightFocusColor: "var(--skyra-action-color)",
				darkErrorColor: "#ff5555",
				darkWarningColor: "#feb570",
				darkSuccessColor: "#86efac",
				darkMutedTextColor: "var(--skyra-text-color)",
				darkFocusColor: "var(--skyra-action-color)",
			},
			{ ...e, authored: !1 },
		);
	}
	function ru(e, t) {
		const { themeMode: r, selector: n = ":host", authored: o = !0 } = t ?? {},
			{ light: i, dark: s } = Kz(e),
			a = js(n, i, o),
			l = js(n, s, o);
		return r === "Dark"
			? l
			: r === "Auto"
				? [
						a,
						l &&
							`@media (prefers-color-scheme: dark) {
${l}
}`,
					]
						.filter(Boolean)
						.join(`
`) || null
				: a;
	}
	function Jz(e, t) {
		const { themeMode: r, selector: n = ":host", authored: o = !0 } = t ?? {},
			{ light: i, dark: s } = lm(e),
			a = js(n, i, o),
			l = js(n, s, o);
		return r === "Dark"
			? l
			: r === "Auto"
				? [
						a,
						l &&
							`@media (prefers-color-scheme: dark) {
${l}
}`,
					]
						.filter(Boolean)
						.join(`
`) || null
				: a;
	}
	const Gz = /[;{}<>]/;
	function nu(e) {
		return e.replace("--skyra-", "--skyra-authored-");
	}
	const ou = [
			"--skyra-authored-focus-outline: var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-focus-color, var(--skyra-action-color));",
			"--skyra-authored-focus-shadow: none;",
		],
		cm =
			"--skyra-authored-container-border: var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-border-color, currentColor);";
	function dm(e) {
		return `--skyra-authored-inline-padding: ${e.trim().toLowerCase() === "transparent" ? "0px" : "24px"};`;
	}
	[
		...new Set([
			...Kn.map(({ cssVar: e }) => nu(e)),
			...ou.map((e) => e.slice(0, e.indexOf(":"))),
			"--skyra-authored-inline-padding",
			"--skyra-authored-container-border",
		]),
	];
	function Yz(e) {
		return e === "focusColor" || e.startsWith("focusRing");
	}
	function Xz(e) {
		return e === "borderColor" || e === "borderStyle" || e === "borderWidth";
	}
	function pm(e) {
		const t = e.find((n) => n.startsWith("--skyra-bg-color: ")),
			r = e.map((n) => n.slice(0, n.indexOf(":")));
		e.push(...r.map((n) => `${nu(n)}: var(${n});`)),
			r.some((n) => n.startsWith("--skyra-focus-")) && e.push(...ou),
			t && e.push(dm(t.slice(18, -1))),
			r.some((n) => /^--skyra-border-(color|style|width)$/.test(n)) &&
				e.push(cm);
	}
	function iu(e) {
		if (!e) return "";
		const t = e.trim();
		return Gz.test(t) ? "" : t;
	}
	const Qz = Kn.filter(({ key: e }) => Kt[e].scope === "shared").map(
		({ key: e, cssVar: t }) => ({ overrideKey: e, cssVar: t }),
	);
	function eT(e, t) {
		const r = [],
			n = [];
		for (const o of Kn)
			Kt[o.key].scope === "appearance" && tT(e, o.key, o.cssVar, r, n);
		for (const { overrideKey: o, cssVar: i } of Qz) {
			const s = iu(e[o]);
			s && (r.push(`${i}: ${s};`), n.push(`${i}: ${s};`));
		}
		return t && (pm(r), pm(n)), { lightVars: r, darkVars: n };
	}
	function tT(e, t, r, n, o) {
		const i = iu(e[Re("light", t)]);
		i && n.push(`${r}: ${i};`);
		const s = iu(e[Re("dark", t)]);
		s && o.push(`${r}: ${s};`);
	}
	function rT(e, t, r, n) {
		if (t.length === 0 && r.length === 0) return null;
		const o = t.length
				? `${e} {
  ${t.join(`
  `)}
}`
				: null,
			i = r.length
				? `${e} {
  ${r.join(`
  `)}
}`
				: null;
		return n === "Dark"
			? i
			: n === "Auto"
				? [
						o &&
							`@media (prefers-color-scheme: light) {
${o}
}`,
						i &&
							`@media (prefers-color-scheme: dark) {
${i}
}`,
					]
						.filter(Boolean)
						.join(`
`) || null
				: o;
	}
	function su(e, t) {
		if (!e) return null;
		const { themeMode: r, selector: n = ":root", authored: o = !0 } = t ?? {},
			i = im(e),
			{ lightVars: s, darkVars: a } = eT(i, o);
		return rT(n, s, a, r);
	}
	const Jn = {};
	for (const e of Xr)
		(Jn[Re("light", e)] = { group: "light", field: e }),
			(Jn[Re("dark", e)] = { group: "dark", field: e });
	for (const e of Qr)
		(Jn[Re("light", e)] = { group: "lightMinimized", field: e }),
			(Jn[Re("dark", e)] = { group: "darkMinimized", field: e });
	for (const e of en)
		(Jn[Re("light", e)] = { group: "lightShadow", field: e }),
			(Jn[Re("dark", e)] = { group: "darkShadow", field: e });
	const nT = yf();
	function it(e) {
		const t = tu(e);
		return v()
			.nullable()
			.optional()
			.register(nT, t)
			.meta({ title: t.label, description: t.helpText });
	}
	function ti(e) {
		const t = Object.fromEntries(e.map((r) => [r, it(r)]));
		return I(t);
	}
	const oT = Ms,
		iT = Ls,
		sT = en,
		ft = ["fontSize", "fontBody", "fontHeading"];
	function aT(e) {
		return typeof e == "boolean"
			? e
			: e === "false" || e === "0" || e === "" || e === null
				? !1
				: !!e;
	}
	const au = _e([B(), v()]).optional().transform(aT),
		Gn = Y(["Auto", "Light", "Dark"]),
		Yn = ti(Xr),
		Xn = ti(Qr),
		lu = ti(oT),
		uu = ti(iT),
		Qn = ti(sT),
		fm = I({
			name: v().min(1).max(120),
			slug: v().min(1).max(120),
			description: v().max(4e3).nullable().optional(),
			archived: au.optional(),
			sourceId: v().max(200).nullable().optional(),
			sourceVersion: v().max(64).nullable().optional(),
			installedFrom: v().max(32).nullable().optional(),
			fontSize: it(ft[0]),
			fontBody: it(ft[1]),
			fontHeading: it(ft[2]),
			border: lu.partial().optional(),
			focus: uu.partial().optional(),
			lightShadow: Qn.partial().optional(),
			darkShadow: Qn.partial().optional(),
			light: Yn.partial().optional(),
			dark: Yn.partial().optional(),
			lightMinimized: Xn.partial().optional(),
			darkMinimized: Xn.partial().optional(),
		});
	fm.extend({
		slug: v().min(1).max(120).optional(),
		archived: au.optional().default(!1),
		installedFrom: Y(["catalog", "import", "manual"]).nullable().optional(),
	}),
		fm
			.partial()
			.extend({
				id: v().uuid().optional(),
				archived: au.optional(),
				installedFrom: Y(["catalog", "import", "manual"]).nullable().optional(),
			}),
		I({
			id: v().min(1).max(200),
			version: v().min(1).max(64),
			name: v().min(1).max(120),
			slug: v().min(1).max(120),
			description: v().max(4e3).nullable().optional(),
			tags: F(v().min(1).max(40)).max(30).optional(),
			fontSize: it(ft[0]),
			fontBody: it(ft[1]),
			fontHeading: it(ft[2]),
			border: lu.partial().optional(),
			focus: uu.partial().optional(),
			lightShadow: Qn.partial().optional(),
			darkShadow: Qn.partial().optional(),
			light: Yn.partial().optional(),
			dark: Yn.partial().optional(),
			lightMinimized: Xn.partial().optional(),
			darkMinimized: Xn.partial().optional(),
		});
	const lT = I({
			id: v().uuid(),
			name: v(),
			slug: v(),
			description: v().nullable().optional(),
			archived: B().optional(),
			sourceId: v().nullable().optional(),
			sourceVersion: v().nullable().optional(),
			installedFrom: v().nullable().optional(),
			fontSize: it(ft[0]),
			fontBody: it(ft[1]),
			fontHeading: it(ft[2]),
			border: lu.partial().optional(),
			focus: uu.partial().optional(),
			lightShadow: Qn.partial().optional(),
			darkShadow: Qn.partial().optional(),
			light: Yn.partial().optional(),
			dark: Yn.partial().optional(),
			lightMinimized: Xn.partial().optional(),
			darkMinimized: Xn.partial().optional(),
		}),
		uT = Object.fromEntries(jz.map((e) => [e, v().nullable().optional()])),
		cT = Object.fromEntries(
			[...Ms, ...Ls].map((e) => [e, v().nullable().optional()]),
		),
		dT = I({
			id: v().uuid(),
			name: v(),
			slug: v(),
			description: v().nullable().optional(),
			archived: B().optional(),
			sourceId: v().nullable().optional(),
			sourceVersion: v().nullable().optional(),
			installedFrom: v().nullable().optional(),
			fontSize: it(ft[0]),
			fontBody: it(ft[1]),
			fontHeading: it(ft[2]),
			...cT,
			...uT,
		}),
		ri = ye(v(), v()).transform(im).nullable().optional();
	function Ee(e, t, r, n, o, i = tu(t[0]).label) {
		const s = t.map(tu),
			a = new Set(s.map((l) => l.scope));
		return {
			id: e,
			tokens: t,
			editor: r,
			group: n,
			label: i,
			description: s.map((l) => l.helpText).join(" "),
			searchAliases: o,
			scope: a.size > 1 ? "mixed" : s[0].scope,
			elements: [...new Set(s.flatMap((l) => l.elements))],
		};
	}
	const pT = [
		Ee("background", ["bgColor"], "fill", "surfaces", [
			"background",
			"fill",
			"gradient",
		]),
		Ee("text", ["textColor"], "color", "content", ["foreground", "copy"]),
		Ee("mutedText", ["mutedTextColor"], "color", "content", [
			"helper",
			"hint",
			"de-emphasized",
		]),
		Ee(
			"font",
			["fontSize", "fontBody", "fontHeading"],
			"font",
			"content",
			["typeface", "typography", "size"],
			"Font",
		),
		Ee("action", ["actionColor"], "color", "interaction", [
			"accent",
			"button",
			"selected",
			"progress",
		]),
		Ee("actionText", ["actionTextColor"], "color", "interaction", [
			"button label",
			"selected text",
			"checkmark",
		]),
		Ee("link", ["linkColor"], "color", "content", ["anchor", "hyperlink"]),
		Ee("interface", ["interfaceColor"], "color", "interaction", [
			"interface",
			"neutral",
			"shading",
			"hover",
			"track",
		]),
		Ee("secondary", ["secondaryColor"], "color", "surfaces", [
			"secondary",
			"input background",
			"content background",
			"effects",
		]),
		Ee("error", ["errorColor"], "color", "feedback", ["validation", "invalid"]),
		Ee("warning", ["warningColor"], "color", "feedback", ["limit", "caution"]),
		Ee("radiusWidget", ["radiusLg"], "radius", "shape", [
			"widget",
			"container",
			"cover",
			"rounded",
		]),
		Ee("radiusButtons", ["radiusMd"], "radius", "shape", [
			"buttons",
			"answers",
			"inputs",
			"rounded",
		]),
		Ee("radiusMinimized", ["radiusSm"], "radius", "shape", [
			"minimized",
			"small controls",
			"rounded",
		]),
		Ee(
			"border",
			["borderStyle", "borderWidth", "borderColor"],
			"border",
			"shape",
			["outline", "stroke", "thickness"],
			"Border",
		),
		Ee(
			"focus",
			["focusRingStyle", "focusRingWidth", "focusRingOffset", "focusColor"],
			"focus",
			"feedback",
			["keyboard", "outline", "ring"],
			"Focus ring",
		),
		Ee("shadow", ["shadowMd"], "shadow", "shape", [
			"elevation",
			"container glow",
		]),
		Ee("buttonShadow", ["shadowSm"], "shadow", "shape", [
			"button glow",
			"small shadow",
		]),
		Ee("minimizedBg", ["minimizedBgColor"], "color", "minimized", [
			"collapsed background",
		]),
		Ee("minimizedText", ["minimizedTextColor"], "color", "minimized", [
			"collapsed text",
		]),
		Ee("minimizedBorder", ["minimizedBorderColor"], "color", "minimized", [
			"collapsed outline",
		]),
		Ee("minimizedShadow", ["minimizedShadow"], "shadow", "minimized", [
			"collapsed shadow",
			"collapsed glow",
		]),
	];
	new Map(pT.flatMap((e) => e.tokens.map((t) => [t, e])));
	function fT(e, t) {
		const r = e.getBoundingClientRect();
		return { x: r.left + r.width / 2 - 0, y: r.top + r.height / 2 - 0 };
	}
	function hT(e, t) {
		var l, u;
		const r = e.ownerDocument.defaultView;
		if (
			!e.animate ||
			((l = r == null ? void 0 : r.matchMedia) != null &&
				l.call(r, "(prefers-reduced-motion: reduce)").matches)
		)
			return;
		const n = e.querySelector(
			".beta-transition-content, .survey-content-enter, .preview-card-content",
		);
		for (const d of ((u = n == null ? void 0 : n.getAnimations) == null
			? void 0
			: u.call(n)) ?? [])
			"animationName" in d &&
				[
					"beta-content-enter",
					"content-enter",
					"preview-content-enter",
				].includes(String(d.animationName)) &&
				d.finish();
		const o = e.getBoundingClientRect(),
			i = (d) => Math.max(-28, Math.min(28, d * 0.055)),
			s = i(t.x - o.left - o.width / 2),
			a = i(t.y - o.top - o.height / 2);
		e.animate(
			[
				{ transform: `translate(${s}px, ${a}px) scale(.945)`, opacity: 0 },
				{ transform: "none", opacity: 1 },
			],
			{ duration: 240, easing: "cubic-bezier(.2, .9, .25, 1)" },
		);
	}
	function mT(e, t, r, n, o = 0) {
		return {
			x:
				e.style === "tab" && !(t && e.mobile === "icon")
					? 0
					: Math.min(e.offsetX, Math.max(0, r)),
			y: Math.min(Math.max(e.offsetY, o), Math.max(0, n)),
		};
	}
	function hm(e, t, r, n, o, i = !1) {
		const s = r && e.mobile === "icon" ? "icon" : e.style,
			a = s === "tab",
			l = s === "icon",
			u = document.createElement("div");
		u.className = "skyra-ui-host";
		const d = u.attachShadow({ mode: "open" }),
			c = document.createElement("button");
		if (
			((c.type = "button"),
			c.setAttribute("aria-label", n),
			l && (c.title = n),
			l || e.icon !== "none")
		) {
			const m = document.createElementNS("http://www.w3.org/2000/svg", "svg");
			m.setAttribute("viewBox", "0 0 24 24"),
				m.setAttribute("aria-hidden", "true");
			const g = document.createElementNS(m.namespaceURI, "path");
			g.setAttribute(
				"d",
				e.icon === "pencil"
					? "M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4"
					: "M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4zM8 9h8M8 13h5",
			),
				m.append(g),
				c.append(m);
		}
		l || c.append(n);
		const f = document.createElement("style"),
			p = { selector: ":host", themeMode: t.themeMode ?? "Auto" },
			h = "var(--skyra-radius-sm,6px)";
		return (
			(f.textContent = `
    :host { all:initial; }
    ${o}
    :host(.skyra-ui-host) { position:${i ? "relative" : "fixed"}; width:max-content;
      font-family:var(--skyra-font-body,system-ui,sans-serif);
      --skyra-app-font-unit:calc(var(--skyra-font-size,16px) / 16);
      --skyra-ui-action:#002052; --skyra-ui-action-text:white; --skyra-ui-border:#106eff;
      --skyra-ui-focus:var(--skyra-focus-color,#1570ef);
      ${i ? "" : "z-index:2147483000;"} }
    ${ru(t.theme ?? Os[0], { ...p, authored: !!t.theme }) ?? ""}
    ${su(t.themeOverrides, p) ?? ""}
    :host(.skyra-ui-host) button { justify-content:center; gap:8px; min-height:44px; min-width:44px;
      padding:${l ? "0" : "12px 18px"}; writing-mode:${a ? "vertical-rl" : "horizontal-tb"};
      max-inline-size:${a ? (i ? "70cqh" : "70vh") : i ? "80cqw" : "80vw"}; overflow-wrap:anywhere;
      border-radius:${l ? "50%" : a ? (e.side === "right" ? `${h} 0 0 ${h}` : `0 ${h} ${h} 0`) : h} }
    button:hover { filter:brightness(1.1) }
    @media (prefers-reduced-motion: no-preference) {
      button { transition: transform 140ms ease-out }
      button:active { transform:scale(.96); transition-duration:70ms }
    }
    svg { width:20px; height:20px; flex:none; stroke:currentColor; fill:none; stroke-width:1.8; stroke-linejoin:round }`),
			d.append(f, c),
			{ host: u, button: c }
		);
	}
	const cu = _e([lT, dT]),
		Bs = Y(["AllAtOnce", "OneAtATime"]),
		ni = Y(["Public", "InvitationOnly", "Password"]),
		gT = Y(["Visible", "Hidden", "Published"]).transform((e) =>
			e === "Published" ? "Visible" : e,
		),
		yT = Y([
			"Pending",
			"Sent",
			"Opened",
			"Started",
			"Completed",
			"Bounced",
			"Expired",
		]),
		Us = Y(["Bar", "Percentage", "Fraction", "None"]),
		fr = Y(["End", "Restart", "Redirect"]),
		hr = Y([
			"below-title",
			"above-title",
			"split-left",
			"split-right",
			"split-top",
			"background",
		]),
		Fs = Y(["cover", "contain"]),
		du = I({
			imageLayout: hr.nullable().optional(),
			imageLayoutMobile: hr.nullable().optional(),
			imageBrightness: ae().min(0).max(1).nullable().optional(),
			imageFit: Fs.nullable().optional(),
		}),
		mm = Y([
			"confetti",
			"fireworks",
			"emojis",
			"balloons",
			"sparkles",
			"snow",
			"bubbles",
			"stars",
		]),
		gm = Y(["low", "medium", "high"]),
		ym = Y(["burst", "continuous", "burst-then-ambient"]),
		vm = I({
			pageEffect: mm.nullable().optional(),
			pageEffectIntensity: gm.nullable().optional(),
			pageEffectBehavior: ym.nullable().optional(),
			pageEffectEmojis: F(v()).min(1).max(10).nullable().optional(),
		}),
		Qe = I({
			id: v().uuid(),
			key: v(),
			filename: v(),
			mimeType: v(),
			width: ae().int().nullable().optional(),
			height: ae().int().nullable().optional(),
			altText: v().nullable().optional(),
			focalX: ae().min(0).max(1).nullable().optional(),
			focalY: ae().min(0).max(1).nullable().optional(),
		})
			.nullable()
			.optional(),
		et = I({ id: v().uuid() }).nullable().optional();
	I({
		displayMode: Bs.nullable().optional(),
		themeId: v().uuid().nullable().optional(),
		themeMode: Gn.nullable().optional(),
		showProgressBar: Se.nullable().optional(),
		progressBarStyle: Us.nullable().optional(),
		showQuestionNumbers: Se.nullable().optional(),
		allowBackNavigation: Se.nullable().optional(),
		completionBehavior: fr.nullable().optional(),
		completionRedirectUrl: v().nullable().optional(),
		completionRedirectDelay: ot.nullable().optional(),
		ogTitle: v().nullable().optional(),
		ogDescription: v().nullable().optional(),
		ogImage: et,
		logo: et,
		logoDark: et,
		headerImage: et,
		backgroundImage: et,
		favicon: et,
		...du.shape,
	});
	const vT = I({
			displayMode: Bs.nullable().optional(),
			theme: Y(["Light", "Dark"]).nullable().optional(),
			bgColor: v().nullable().optional(),
			textColor: v().nullable().optional(),
			interfaceColor: v().nullable().optional(),
			actionColor: v().nullable().optional(),
			actionTextColor: v().nullable().optional(),
			secondaryColor: v().nullable().optional(),
			linkColor: v().nullable().optional(),
			errorColor: v().nullable().optional(),
			warningColor: v().nullable().optional(),
			fontSize: v().nullable().optional(),
			fontBody: v().nullable().optional(),
			fontHeading: v().nullable().optional(),
			logo: et,
			logoDark: et,
			headerImage: et,
			backgroundImage: et,
			favicon: et,
			showProgressBar: Se.nullable().optional(),
			progressBarStyle: Us.nullable().optional(),
			showQuestionNumbers: Se.nullable().optional(),
			allowBackNavigation: Se.nullable().optional(),
			completionBehavior: fr.nullable().optional(),
			completionRedirectUrl: v().nullable().optional(),
			completionRedirectDelay: ot.nullable().optional(),
			ogTitle: v().nullable().optional(),
			ogDescription: v().nullable().optional(),
			ogImage: et,
		}),
		bm = I({
			id: v().uuid().optional(),
			displayMode: Bs.nullable().optional(),
			theme: Y(["Light", "Dark"]).nullable().optional(),
			bgColor: v().nullable().optional(),
			textColor: v().nullable().optional(),
			interfaceColor: v().nullable().optional(),
			actionColor: v().nullable().optional(),
			actionTextColor: v().nullable().optional(),
			secondaryColor: v().nullable().optional(),
			linkColor: v().nullable().optional(),
			errorColor: v().nullable().optional(),
			warningColor: v().nullable().optional(),
			fontSize: v().nullable().optional(),
			fontBody: v().nullable().optional(),
			fontHeading: v().nullable().optional(),
			logo: Qe,
			logoDark: Qe,
			headerImage: Qe,
			backgroundImage: Qe,
			favicon: Qe,
			showProgressBar: B().nullable().optional(),
			progressBarStyle: Us.nullable().optional(),
			showQuestionNumbers: B().nullable().optional(),
			allowBackNavigation: B().nullable().optional(),
			completionBehavior: fr.nullable().optional(),
			completionRedirectUrl: v().nullable().optional(),
			completionRedirectDelay: $s().min(0).nullable().optional(),
			ogTitle: v().nullable().optional(),
			ogDescription: v().nullable().optional(),
			ogImage: Qe,
		});
	I({
		themeId: v().uuid().nullable().optional(),
		themeMode: Gn.nullable().optional(),
		textNext: v().nullable().optional(),
		textPrev: v().nullable().optional(),
		headerImage: et,
		...du.shape,
		...vm.shape,
		themeOverrides: ri,
	});
	const bT = I({
			theme: cu.nullable().optional(),
			themeMode: Gn.nullable().optional(),
			textNext: v().nullable().optional(),
			textPrev: v().nullable().optional(),
			headerImage: Qe,
			...du.shape,
			...vm.shape,
			themeOverrides: ri,
		}),
		wT = He(
			{
				"@title": v().nullish(),
				"@description": v().nullish(),
				"@textNext": v().nullish(),
				"@textPrev": v().nullish(),
			},
			[],
		),
		kT = I({
			id: v().uuid(),
			name: v(),
			title: v().nullable().optional(),
			description: v().nullable().optional(),
			tr: wT.optional().nullable(),
			order: $s(),
			pageStatus: gT.nullable().optional(),
			presentation: bT.nullable().optional(),
			config: bm.nullable().optional(),
			theme: cu.nullable().optional(),
			themeMode: Gn.nullable().optional(),
			textNext: v().nullable().optional(),
			textPrev: v().nullable().optional(),
			headerImage: Qe,
			imageLayout: hr.nullable().optional(),
			imageLayoutMobile: hr.nullable().optional(),
			imageBrightness: ae().nullable().optional(),
			imageFit: Fs.nullable().optional(),
			themeOverrides: ri,
			pageEffect: mm.nullable().optional(),
			pageEffectIntensity: gm.nullable().optional(),
			pageEffectBehavior: ym.nullable().optional(),
			pageEffectEmojis: F(v()).nullable().optional(),
		});
	I({
		id: v().uuid(),
		surveyId: v().uuid(),
		code: v(),
		email: v().email().nullable().optional(),
		phone: v().nullable().optional(),
		recipientName: v().nullable().optional(),
		status: yT.nullable().optional(),
		sentAt: Be().nullable().optional(),
		openedAt: Be().nullable().optional(),
		startedAt: Be().nullable().optional(),
		completedAt: Be().nullable().optional(),
		maxResponses: ae().int().nullable().optional(),
		expiresAt: Be().nullable().optional(),
		responseCount: ae().int().nullable().optional(),
	});
	const _T = /^\d{8}-[a-f0-9]{12}-\d{1,20}-\d{1,6}$/,
		ST = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
		Hs = v()
			.min(1)
			.refine((e) => !ST.test(e), "Session IDs must not be UUID-shaped")
			.brand();
	D().brand(), F(Hs).readonly();
	const xT = I({ eventId: D(), sessionId: Hs, surveyId: D() }).readonly();
	F(xT).readonly(), F(Gl).min(1).readonly();
	const mr = I({
			submissionId: v().ulid().optional(),
			event: v(),
			survey: v(),
			session: Hs,
			url: v().optional(),
			visitor: v().ulid(),
		}),
		CT = mr.extend({ event: U("CardView"), type: Gl }),
		$T = mr.extend({ event: U("PageView"), value: v() }),
		Rt = mr.extend({
			event: U("CardValue"),
			card: v(),
			type: Gl,
			value: _e([v(), B(), ye(v(), Is()), F(v())]),
			languageCode: v().optional(),
			cardOrder: ae().int().nonnegative().optional(),
			surveyRevision: ae().int().positive().safe().optional(),
		}),
		IT = Rt.extend({ type: U("InputCard") }),
		zT = Rt.extend({ type: U("TopTaskCard") }),
		TT = Rt.extend({ type: U("CompletionCard") }),
		ET = Rt.extend({ type: U("SegmentCard") }),
		AT = Rt.extend({ type: U("LikertCard") }),
		PT = Rt.extend({
			type: U("RecruitmentCard"),
			value: I({
				email: v().optional().nullable(),
				phone: v().optional().nullable(),
				name: v().optional().nullable(),
				consented: B().optional(),
				autoEmail: B().optional(),
				optedOut: B().optional(),
			}),
		}),
		RT = Rt.extend({ type: U("MultiSelectCard"), value: F(D()) }),
		OT = Rt.extend({ type: U("SingleSelectCard"), value: D() }),
		MT = Rt.extend({ type: U("FindabilityCard") }),
		LT = mr.extend({ event: U("Value"), value: _e([v(), B()]) }),
		wm = mr.extend({
			event: U("SessionInit"),
			widgetVersion: v()
				.regex(_T)
				.optional()
				.catch(void 0),
			launchMode: U("Manual").optional(),
			ua: v(),
			screenSize: S$([ae(), ae()]),
			pixelRatio: ae(),
			connection: v(),
			traits: ye(v(), v()).optional(),
			languageCode: v().optional(),
		}),
		km = mr.extend({ event: U("ManualSessionComplete"), survey: D() }),
		NT = mr.extend({ event: U("Custom"), key: v(), value: v() }),
		DT = mr.extend({ event: U("SessionTraits"), traits: ye(v(), v()) }),
		Vs = qt("type", [
			Rt.extend({ type: U("CardSortingCard"), value: Go }),
			IT,
			PT,
			ET,
			zT,
			TT,
			MT,
			AT,
			RT,
			OT,
		]);
	_e([Vs, CT, $T, LT, NT, wm, km, DT]);
	const tn = v().nullable(),
		_m = I({
			textClose: tn,
			textHide: tn,
			textNext: tn,
			textPrev: tn,
			textMinimized: tn,
			textLauncher: tn.optional(),
			textReplyLater: tn,
		}),
		Sm = {
			en: {
				survey: kt.en,
				cards: {
					CompletionCard: { positive: "Yes", negative: "No" },
					RecruitmentCard: {
						nameLabel: "Name",
						namePlaceholder: "Your name",
						phoneLabel: "Phone",
						phonePlaceholder: "Your phone",
						emailLabel: "Email",
						emailPlaceholder: "Your email",
						consentTermsTitle: "Terms and conditions",
						consentTermsLabel: "I agree to the terms",
						consentTermsText:
							"We will only use your email to contact you within 1 year, after that we will delete it.",
					},
				},
			},
			no: {
				survey: kt.no,
				cards: {
					CompletionCard: { positive: "Ja", negative: "Nei" },
					RecruitmentCard: {
						nameLabel: "Navn",
						namePlaceholder: "Ditt navn",
						phoneLabel: "Telefon",
						phonePlaceholder: "Ditt telefonnummer",
						emailLabel: "E-post",
						emailPlaceholder: "Din e-postadresse",
						consentTermsTitle: "Les personvernserklæringen",
						consentTermsLabel: "Jeg samtykker til vilkårene",
						consentTermsText:
							"Vi vil kun bruke eposten til å kontakte deg i løpet av 1 år, etter det vil vi slette den.",
					},
				},
			},
			nn: {
				survey: kt.nn,
				cards: {
					CompletionCard: { positive: "Ja", negative: "Nei" },
					RecruitmentCard: {
						nameLabel: "Namn",
						namePlaceholder: "Namnet ditt",
						phoneLabel: "Telefon",
						phonePlaceholder: "Telefonnummeret ditt",
						emailLabel: "E-post",
						emailPlaceholder: "E-postadressa di",
						consentTermsTitle: "Les personvernerklæringa",
						consentTermsLabel: "Eg samtykkjer til vilkåra",
						consentTermsText:
							"Vi vil berre bruke e-postadressa di til å kontakte deg innan eitt år. Etter det slettar vi henne.",
					},
				},
			},
			pt: {
				survey: kt.pt,
				cards: {
					CompletionCard: { positive: "Sim", negative: "Não" },
					RecruitmentCard: {
						nameLabel: "Nome",
						namePlaceholder: "Seu nome",
						phoneLabel: "Telefone",
						phonePlaceholder: "Seu telefone",
						emailLabel: "Email",
						emailPlaceholder: "Seu email",
						consentTermsTitle: "Termos e condições",
						consentTermsLabel: "Concordo com os termos",
						consentTermsText:
							"Usaremos seu email apenas para entrar em contato com você dentro de 1 ano, depois disso, o excluiremos.",
					},
				},
			},
			de: {
				survey: kt.de,
				cards: {
					CompletionCard: { positive: "Ja", negative: "Nein" },
					RecruitmentCard: {
						nameLabel: "Name",
						namePlaceholder: "Ihr Name",
						phoneLabel: "Telefon",
						phonePlaceholder: "Ihr Telefon",
						emailLabel: "Email",
						emailPlaceholder: "Ihre Email",
						consentTermsTitle: "Nutzungsbedingungen",
						consentTermsLabel: "Ich stimme den Bedingungen zu",
						consentTermsText:
							"Wir verwenden Ihre E-Mail-Adresse nur, um Sie innerhalb von 1 Jahr zu kontaktieren, danach löschen wir sie.",
					},
				},
			},
			sv: {
				survey: kt.sv,
				cards: {
					CompletionCard: { positive: "Ja", negative: "Nej" },
					RecruitmentCard: {
						nameLabel: "Namn",
						namePlaceholder: "Ditt namn",
						phoneLabel: "Telefon",
						phonePlaceholder: "Ditt telefonnummer",
						emailLabel: "E-post",
						emailPlaceholder: "Din e-postadress",
						consentTermsTitle: "Villkor",
						consentTermsLabel: "Jag godkänner villkoren",
						consentTermsText:
							"Vi använder bara din e-postadress för att kontakta dig inom ett år. Därefter raderar vi den.",
					},
				},
			},
			pl: {
				survey: kt.pl,
				cards: {
					CompletionCard: { positive: "Tak", negative: "Nie" },
					RecruitmentCard: {
						nameLabel: "Imię i nazwisko",
						namePlaceholder: "Twoje imię i nazwisko",
						phoneLabel: "Telefon",
						phonePlaceholder: "Twój numer telefonu",
						emailLabel: "E-mail",
						emailPlaceholder: "Twój adres e-mail",
						consentTermsTitle: "Warunki",
						consentTermsLabel: "Akceptuję warunki",
						consentTermsText:
							"Użyjemy Twojego adresu e-mail wyłącznie do kontaktu z Tobą w ciągu roku. Potem go usuniemy.",
					},
				},
			},
		},
		xm = /[\\*+{}[\]()|^$]/;
	function jT(e) {
		var u;
		const t = e.trim();
		if (!t) throw new Error("Enter a website address");
		if (/\s/.test(t))
			throw new Error("Website addresses cannot contain spaces");
		if (xm.test(t))
			throw new Error("Wildcards and regular expressions are not supported");
		if (t.includes("?") || t.includes("#"))
			throw new Error("Query strings and fragments are not supported");
		const r = /^([a-z][a-z\d+.-]*):/i.exec(t),
			n = /^[a-z][a-z\d+.-]*:\/\//i.test(t);
		if (r && !n) {
			const d = (u = r[1]) == null ? void 0 : u.toLowerCase();
			if (d === "http" || d === "https")
				throw new Error("Enter a valid website address");
		}
		if (/^https?\/\//i.test(t) || /^https?:\/\/\//i.test(t))
			throw new Error("Enter a valid website address");
		let o;
		try {
			o = new URL(n ? t : `https://${t}`);
		} catch {
			throw new Error("Enter a valid website address");
		}
		if (!["http:", "https:"].includes(o.protocol))
			throw new Error("Only HTTP and HTTPS website addresses are supported");
		if (o.username || o.password)
			throw new Error("Credentials are not supported");
		const i = o.hostname.toLowerCase().replace(/\.$/, "");
		if (!i || i.includes("*")) throw new Error("Enter a valid website domain");
		let s;
		try {
			s = decodeURIComponent(o.pathname);
		} catch {
			throw new Error("Enter a valid website path");
		}
		if (xm.test(s))
			throw new Error("Wildcards and regular expressions are not supported");
		if (/\s/.test(s))
			throw new Error("Website addresses cannot contain spaces");
		const a = s
			.replace(/\/{2,}/g, "/")
			.replace(/\/$/, "")
			.split("/")
			.map((d) => encodeURIComponent(d))
			.join("/");
		return { domain: i, pathPrefix: a === "/" ? "" : a };
	}
	const BT = v().transform((e, t) => {
			try {
				return jT(e);
			} catch (r) {
				return (
					t.addIssue({
						code: "custom",
						message:
							r instanceof Error ? r.message : "Enter a valid website address",
					}),
					zp
				);
			}
		}),
		UT = I({
			id: D(),
			domain: v().min(1),
			pathPrefix: v(),
			allowSurveyFollowOutside: B(),
		});
	I({ websiteAddress: BT, allowSurveyFollowOutside: B() });
	function pu(e, t) {
		if (e === t) return !0;
		const r = (n) => (n.startsWith("www.") ? n.slice(4) : n);
		return r(e) === r(t);
	}
	I({
		name: v().min(1),
		slug: v().min(1),
		description: v().optional(),
		canCreateTasks: Se,
		canCreateSegments: Se,
		canCreateScales: Se,
		canCreateLabels: Se,
	}),
		I({
			id: D(),
			name: v().min(1),
			slug: v()
				.min(1)
				.optional()
				.transform((e) => e || ""),
			canCreateTasks: Se,
			canCreateSegments: Se,
			canCreateScales: Se,
			canCreateLabels: Se,
			description: v().optional(),
		});
	const FT = I({
			id: D(),
			user: I({
				id: D(),
				name: v().nullable().optional(),
				email: Yf().optional(),
			}),
			role: Zh,
		}),
		Cm = _e([U("View"), U("Edit")]),
		HT = I({ id: D(), survey: I({ id: D(), name: v().optional() }), role: Cm });
	I({ team: D(), survey: D(), role: Cm }),
		I({ team: D(), survey: D() }),
		I({ team: D(), user: D(), role: Zh }),
		I({ team: D(), user: D() }),
		I({
			id: D(),
			name: v().min(1),
			slug: v().min(1),
			description: v().nullable(),
			emoji: Wn.nullable().optional(),
			createdAt: Be(),
			updatedAt: Be().nullable(),
			members: F(FT),
			surveys: F(HT),
			websiteAreas: F(UT),
			canCreateTasks: B().optional().default(!1),
			canCreateSegments: B().optional().default(!1),
			canCreateScales: B().optional().default(!1),
			canCreateLabels: B().optional().default(!0),
		});
	const VT = 100,
		oi = new Map();
	function fu(e) {
		try {
			return new RegExp(e);
		} catch {
			return null;
		}
	}
	function ZT(e) {
		return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function $m(e) {
		const t = e.indexOf("?");
		return t >= 0 ? e.slice(0, t) : e;
	}
	function qT(e, t) {
		return fu(e) ? fu(`^(?:${e})${t ? "(?:\\/.*)?" : ""}$`) : null;
	}
	function WT(e, t) {
		try {
			const r =
				e
					.split("/")
					.filter(Boolean)
					.reduce((n, o) => `${n}\\/${fu(o) ? `(${o})` : ZT(o)}`, "^") +
				(t ? "(\\/.*)?" : "") +
				"$";
			return new RegExp(r);
		} catch {
			return null;
		}
	}
	function hu(e, t, r, n, o = "segments") {
		if (!t) return !1;
		if (n) {
			const l = o === "standard",
				u = `${l ? "standard" : "segments"}:${r}:${t}`,
				d = oi.get(u);
			if (d) return d.test(e);
			const c = l ? qT(t, r) : WT(t, r);
			if (!c) return !1;
			if (oi.size >= VT) {
				const f = oi.keys().next().value;
				f && oi.delete(f);
			}
			return oi.set(u, c), c.test(e);
		}
		const i = (l) => (l.length > 1 && l.endsWith("/") ? l.slice(0, -1) : l),
			s = i(e),
			a = i($m(t));
		return r
			? a === "/"
				? s.startsWith("/")
				: s === a || s.startsWith(`${a}/`)
			: s === a;
	}
	function Im(e, t) {
		try {
			const r = new URL(t),
				n = e.domain ? pu(e.domain.name, r.hostname) : !0,
				o =
					e.path &&
					hu(
						decodeURI(r.pathname),
						decodeURI(e.path),
						e.applyBelow,
						e.isRegex ?? !1,
						e.regexSyntax,
					);
			return !!(n && o);
		} catch {
			return !1;
		}
	}
	const rn = v().nullable(),
		Zs = v().min(3),
		mu = v()
			.min(3)
			.regex(/^[a-z0-9-.]+$/),
		zm = Y(["Popup", "Inline", "Headless", "FullPage", "App"]),
		gu = Y(["Survey", "Discovery", "TopTask", "Findability"]),
		Tm = Y(["BottomRight", "BottomLeft", "TopRight", "TopLeft"]),
		qs = Y([...Tm.options, "BottomCenter", "CenteredModal"]),
		Em = Y(["Automatic", "Manual"]),
		Am = Em.or(U("Managed")).optional(),
		KT = Y(["default", "floating-controls"]),
		yu = B().or(ur()).optional(),
		vu = Kr().int().min(0).max(100),
		eo = ot,
		bu = ot,
		wu = Kr()
			.int()
			.min(0)
			.max(3600 * 1e3)
			.optional()
			.default(0),
		ku = ot.optional(),
		JT = Y(
			[
				"TriggerPathIs",
				"TriggerPathBeginsWith",
				"FollowPathIs",
				"FollowPathBeginsWith",
				"PathBeginsWith",
				"PathIs",
			],
			{ error: () => "Please select a rule type" },
		),
		GT = I({
			id: D(),
			isRegexp: B().default(!1),
			negate: B().default(!1),
			type: JT,
			value: v(),
			domains: F(I({ id: D(), name: v() })),
		}),
		_u = I({
			id: D(),
			ruleType: Y(["Show", "Hide", "FollowOnly"]),
			path: v().optional(),
			desktop: B(),
			mobile: B(),
			tablet: B(),
			applyBelow: B(),
			follow: B(),
			isRegex: B().optional().default(!1),
			regexSyntax: Y(["segments", "standard"]).optional(),
			domain: I({ id: D(), name: v() }).optional().nullable(),
		}),
		Jt = _m.partial().extend({
			mode: U("create"),
			name: Zs,
			slug: mu,
			description: v().optional().nullable(),
			emoji: Wn.optional(),
			active: je().optional(),
			status: Gr.optional(),
			surveyType: gu.optional(),
			capturePercent: vu.optional(),
			minTimeForRetake: eo.optional(),
			minTimeForRetrigger: bu.optional(),
			allowedOrigins: F(v()).optional(),
			initialDelay: wu,
			autoCloseAfter: ku,
			path: v()
				.optional()
				.overwrite((e) => (e === "" ? void 0 : e)),
			domain: v().optional(),
			applyBelow: je().optional().default(!1),
			follow: je().optional().default(!1),
			language: D(),
			editTeams: ye(D(), B().or(ur())).default({}),
			visibleToAllTeams: B().or(ur()).optional().default(!1),
		}),
		Ws = v()
			.min(1, "Enter a password to protect this survey")
			.max(256, "Password must be 256 characters or fewer"),
		Su = qt("generalType", [
			Jt.extend({ generalType: U("App"), renderType: U("App") }).strict(),
			Jt.extend({
				generalType: U("Popup"),
				renderType: U("Popup"),
				popupTrigger: Am,
				surveyPosition: Tm.optional(),
				showCloseButton: yu,
			}).strict(),
			Jt.extend({ generalType: U("Inline"), renderType: U("Inline") }).strict(),
			Jt.extend({
				generalType: U("Headless"),
				renderType: U("Headless"),
			}).strict(),
			Jt.extend({
				generalType: U("FullPage"),
				renderType: U("FullPage"),
				accessMode: ni.optional().nullable(),
				password: Ws.optional().nullable(),
				completionBehavior: fr.optional(),
				completionRedirectUrl: v().optional().nullable(),
				completionRedirectDelay: ot.optional().nullable(),
			}).strict(),
		]),
		YT = qt("generalType", [
			Jt.extend({ generalType: U("App"), renderType: U("App") }),
			Su.options[1].strip(),
			Jt.extend({ generalType: U("Inline"), renderType: U("Inline") }),
			Jt.extend({ generalType: U("Headless"), renderType: U("Headless") }),
			Jt.extend({
				generalType: U("FullPage"),
				renderType: U("FullPage"),
				accessMode: ni.optional().nullable(),
				password: Ws.optional().nullable(),
				completionBehavior: fr.optional(),
				completionRedirectUrl: v().optional().nullable(),
				completionRedirectDelay: ot.optional().nullable(),
			}),
		]).transform((e, t) => {
			const r = Su.safeParse(e);
			if (r.success) return r.data;
			const [n] = r.error.issues;
			return (
				t.addIssue({
					code: "custom",
					message:
						(n == null ? void 0 : n.message) ?? "Invalid survey create payload",
					path: n == null ? void 0 : n.path,
				}),
				zp
			);
		}),
		Pm = I({
			mode: U("copy"),
			name: Zs,
			slug: mu,
			emoji: Wn.optional(),
			copySurvey: D(),
			keepRules: B().or(ur()).optional().default(!0),
			cards: ye(D(), B().or(ur())).optional(),
			editTeams: ye(D(), B().or(ur())).default({}),
			visibleToAllTeams: B().or(ur()).optional().default(!1),
			description: v().optional().nullable(),
			accessMode: ni.optional().nullable(),
			password: Ws.optional().nullable(),
			completionBehavior: fr.optional(),
			minTimeForRetake: eo.optional(),
			completionRedirectUrl: v().optional().nullable(),
			completionRedirectDelay: ot.optional().nullable(),
		});
	qt("mode", [Su, Pm]), _e([YT, Pm]);
	const XT = I({
			name: Zs.optional(),
			emoji: Wn.nullable().optional(),
			description: v().optional().nullable(),
			language: D().optional(),
			timezone: v().optional(),
			surveyType: gu.optional(),
		}),
		QT = I({
			accessMode: ni.optional().nullable(),
			password: Ws.optional().nullable(),
			completionBehavior: fr.optional(),
			minTimeForRetake: eo.int().max(2147483647).optional(),
			completionRedirectUrl: v().optional().nullable(),
			completionRedirectDelay: ot.optional().nullable(),
		}),
		ii = I({ id: D(), visibleToAllTeams: B().or(ur()).optional() }).merge(XT),
		Rm = ii.extend({
			generalType: U("Popup"),
			popupTrigger: Am,
			renderType: U("Popup").optional(),
			surveyPosition: qs.optional(),
			showCloseButton: yu,
		}),
		Om = ii.extend({
			generalType: U("Inline"),
			renderType: U("Inline").optional(),
		}),
		Mm = ii.extend({
			generalType: U("Headless"),
			renderType: U("Headless").optional(),
		}),
		Lm = ii.extend({ generalType: U("App"), renderType: U("App").optional() }),
		Nm = ii
			.extend({
				generalType: U("FullPage"),
				renderType: U("FullPage").optional(),
			})
			.merge(QT);
	qt("generalType", [Rm, Om, Mm, Lm, Nm]),
		qt("generalType", [
			Rm.strict(),
			Om.strict(),
			Mm.strict(),
			Lm.strict(),
			Nm.strict(),
		]);
	const Dm = Y(["web", "app"]),
		eE = I({
			channel: Dm.optional(),
			capturePercent: vu.int().optional(),
			minTimeForRetake: eo.int().max(2147483647).optional(),
			minTimeForRetrigger: bu.int().max(2147483647).optional(),
			allowedOrigins: F(v()).optional(),
			initialDelay: wu.removeDefault().unwrap().int().optional(),
			autoCloseAfter: ku.unwrap().int().max(2147483647).optional(),
		});
	I({ id: D() }).merge(eE).strict();
	const tE = I({
		ogTitle: v().optional().nullable(),
		ogDescription: v().optional().nullable(),
		ogImage: et,
	});
	I({ id: D() }).merge(tE).strict();
	const rE = I({
		popupTriggerConfig: Rs.optional(),
		textLauncher: tm.nullish(),
		surveyPosition: qs.optional(),
		showCloseButton: yu,
		themeId: D().optional().nullable(),
		themeMode: Gn.optional().nullable(),
		themeOverrides: ri,
		fullPageConfig: vT.strict().optional(),
		imageLayout: hr.optional().nullable(),
		imageLayoutMobile: hr.optional().nullable(),
		imageBrightness: ae().min(0).max(1).optional().nullable(),
		imageFit: Fs.optional().nullable(),
	});
	I({ id: D() }).merge(rE).strict();
	const nE = I({ language: D().optional(), languages: F(D()).optional() });
	I({ id: D() }).merge(nE).strict();
	const oE = _m.partial().extend({ textLauncher: tm.nullish() });
	I({ id: D() }).merge(oE).strict(),
		I({
			publishingState: Y(["Draft", "Published", "Paused"]),
			publishStartAt: Be().nullable(),
			publishEndAt: Be().nullable(),
			minTimeForRetake: eo.int().max(2147483647).optional(),
		});
	const iE = D().brand(),
		xu = I({
			id: iE,
			revision: Kr().default(0),
			archived: B().default(!1),
			name: Zs,
			slug: mu,
			fullSlug: v(),
			status: Gr.nullable().optional(),
			publishingState: MI.optional(),
			isLive: B().optional(),
			description: v().optional().nullable(),
			renderType: zm,
			channel: Dm.optional(),
			accessMode: ni.optional().nullable(),
			displayMode: Bs.optional().nullable(),
			themeMode: Gn.optional().nullable(),
			themeOverrides: ri,
			showProgressBar: je().optional().nullable(),
			progressBarStyle: Us.optional().nullable(),
			showQuestionNumbers: je().optional().nullable(),
			allowBackNavigation: je().optional().nullable(),
			completionBehavior: fr.optional().nullable(),
			completionRedirectUrl: v().optional().nullable(),
			completionRedirectDelay: ot.optional().nullable(),
			ogTitle: v().optional().nullable(),
			ogDescription: v().optional().nullable(),
			ogImage: Qe,
			logo: Qe,
			logoDark: Qe,
			headerImage: Qe,
			backgroundImage: Qe,
			favicon: Qe,
			imageLayout: hr.optional().nullable(),
			imageLayoutMobile: hr.optional().nullable(),
			imageBrightness: ae().optional().nullable(),
			imageFit: Fs.optional().nullable(),
			theme: cu.optional().nullable(),
			fullPageConfig: bm.optional().nullable(),
			surveyType: gu,
			surveyPosition: qs,
			popupTrigger: Em.optional(),
			showCloseButton: B(),
			popupLayout: KT,
			capturePercent: vu,
			minTimeForRetake: eo,
			minTimeForRetrigger: bu,
			initialDelay: wu,
			autoCloseAfter: ku,
			allowedOrigins: F(v()).optional(),
			trackPageViews: je().optional().nullable(),
			debugEnabled: je().optional().nullable(),
			urlRules: F(GT),
			showRules: F(_u).default([]),
			followRules: F(_u).default([]),
			hideRules: F(_u).default([]),
			audienceRuleMode: Fh.optional().default("and"),
			audienceRules: F(Vh).optional().default([]),
			language: I({ id: D(), name: v(), code: v() }).nullable(),
			languages: F(I({ id: D(), name: v(), code: v() }))
				.optional()
				.nullable(),
			tr: F(
				I({
					code: v().nullish(),
					name: v().nullish(),
					"@textNext": v().nullish(),
					"@textPrev": v().nullish(),
					"@textClose": v().nullish(),
					"@textHide": v().nullish(),
					"@textMinimized": v().nullish(),
					"@textLauncher": v().nullish(),
					"@textReplyLater": v().nullish(),
				}),
			)
				.optional()
				.nullable(),
			ipBlacklist: F(I({ id: D(), ip: v() })).optional(),
			textClose: rn.optional(),
			textHide: rn.optional(),
			textNext: rn.optional(),
			textPrev: rn.optional(),
			textMinimized: rn.optional(),
			textLauncher: rn.optional(),
			textReplyLater: rn.optional(),
			pages: F(kT).optional().nullable(),
		});
	xu.extend({ popupTrigger: Cz.optional() }),
		I({
			autoClose: B().optional().default(!0),
			constrainHeight: B().optional().default(!0),
			testMode: B().optional().default(!1),
			apiHost: v().optional(),
		}),
		Jo({ archived: B() });
	const sE = v()
			.min(3)
			.regex(/^[a-z0-9-\.]+$/),
		aE = Y(["Task", "Category"]);
	I({
		name: v().min(3),
		slug: sE.optional(),
		emoji: Wn.optional().nullable(),
		description: v().optional().nullable(),
		parentTask: D().optional().nullable(),
		autoIncludeInCards: je().optional(),
		type: aE.optional().default("Task"),
	}).extend({ id: D() }),
		I({ id: v(), organisation: D() });
	async function to(e, t = {}) {
		const r = (t == null ? void 0 : t.apiHost) ?? "https://ingest.skyra.no";
		return fetch(`${r}/response`, {
			method: "POST",
			body: JSON.stringify(e),
			headers: { "Content-Type": "application/json" },
		});
	}
	function lE(e, t = {}) {
		const r = (t == null ? void 0 : t.apiHost) ?? "https://ingest.skyra.no";
		fetch(`${r}/diagnostics`, {
			method: "POST",
			body: JSON.stringify(e),
			credentials: "omit",
			headers: { "Content-Type": "application/json" },
			keepalive: !0,
		}).catch(() => {});
	}
	const uE = I({ id: v(), code: v(), name: v() }),
		cE = I({
			code: v().nullish(),
			name: v().nullish(),
			"@textNext": v().nullish(),
			"@textPrev": v().nullish(),
			"@textClose": v().nullish(),
			"@textHide": v().nullish(),
			"@textMinimized": v().nullish(),
			"@textLauncher": v().nullish(),
			"@textReplyLater": v().nullish(),
		}),
		ro = xu.extend({
			cards: F(em),
			confineToDomain: B().optional().default(!1),
			rendererVariant: Y(["classic", "beta"]).optional(),
			languages: F(uE).optional().nullable(),
			tr: F(cE).optional().nullable(),
		});
	ro.array();
	const dE = v().brand("VisitorId");
	Y(["open", "minimized", "closed", "loading", "hidden"]),
		Y(["init", "capture", "completed", "closed", "blocked", "noconsent"]);
	const Cu = Y(["legacy", "scoped"]),
		jm = I({
			taskRuleMode: Cu.default("scoped"),
			task: v().nullable().default(null),
			tasks: ye(v(), v()).nullable().default({}),
			segments: ye(v(), v()).nullable().default({}),
			segmentsByCard: ye(v(), v()).optional(),
			completion: B().nullable().default(null),
			scales: ye(v(), v()).nullable().default({}),
			traits: ye(v(), v()).nullable().default({}),
			multiSelect: ye(v(), F(v())).nullable().default({}),
			singleSelect: ye(v(), v()).nullable().default({}),
			recruited: B().nullable().default(null),
		}),
		Gt = I({
			values: ye(
				v(),
				v()
					.or(B())
					.or(ye(v(), v().or(B())))
					.or(Go),
			).default({}),
			variables: jm.partial().default({ taskRuleMode: "scoped" }),
			history: F(ae().int()).default([]),
			currentCard: ae().min(0).optional(),
			path: v().optional(),
			state: v().optional(),
			lastSync: ae().optional(),
		}),
		$u = Gt.extend({
			variables: jm
				.extend({ taskRuleMode: Cu.default("legacy") })
				.partial()
				.default({ taskRuleMode: "legacy" }),
		});
	I({ i: dE, c: ae() });
	function Yt(...e) {
		var t;
		(t = window.skyra) != null && t._debugEnabled && console.log(...e);
	}
	const pE = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
	function Ks(e, t) {
		const n = t
				.substring(20)
				.split("")
				.reduce((a, l) => {
					const u = pE.indexOf(l);
					return a * u;
				}, 1),
			o = e.filter((a) => a.orderLocked !== !0),
			i = fE(o, n);
		let s = [];
		for (let a = 0; a < e.length; a++)
			if (e[a].orderLocked) s.push(e[a]);
			else {
				const l = i.shift();
				l && s.push(l);
			}
		return s;
	}
	function fE(e, t) {
		let r = e.length,
			n,
			o;
		for (; r; )
			(o = Math.floor(hE(t) * r--)), (n = e[r]), (e[r] = e[o]), (e[o] = n), t++;
		return e;
	}
	function hE(e) {
		let t = Math.sin(e++) * 1e4;
		return t - Math.floor(t);
	}
	function Bm(e, t, { firstCard: r, finalCard: n }) {
		var s;
		const o = (s = t.textClose) == null ? void 0 : s.trim(),
			i = e.renderType !== "Inline" && e.surveyType !== "Findability";
		return r && !n && i && o ? o : null;
	}
	function _t(e, t, r = {}) {
		var i;
		const n = e.cards ?? [];
		return {
			next: gI(e, t, {
				finalCard: r.finalCard ?? !1,
				lastQuestion: mI(
					n,
					n.findIndex((s) => s.id === t.id),
				),
				languageCode:
					r.language ?? ((i = e.language) == null ? void 0 : i.code),
			}),
			back: t.textPrev ?? e.textPrev ?? "Back",
			minimized: t.textMinimized ?? e.textMinimized ?? "Continue",
			hide: t.textHide ?? e.textHide ?? "Hide",
			close: t.textClose ?? e.textClose ?? "Close",
			replyLater: t.textReplyLater ?? e.textReplyLater ?? "Reply later",
		};
	}
	const mE = v(),
		gE = v(),
		yE = v(),
		vE = v(),
		bE = v(),
		wE = B(),
		kE = zm,
		_E = v(),
		SE = ae(),
		xE = ae().nullable(),
		CE = ae().nullable(),
		$E = _e([v(), y$()]).transform((e) =>
			e instanceof Date ? e : new Date(e),
		),
		IE = I({ name: v(), code: v() }).nullable(),
		zE = F(I({ id: v(), name: v(), code: v() }))
			.optional()
			.nullable(),
		TE = F(Ko()).optional(),
		EE = F(Ko()).optional(),
		AE = F(Ko()).optional(),
		PE = F(Ko()).optional(),
		RE = Fh.optional().default("and"),
		OE = F(Vh).optional().default([]),
		ME = F(v()).optional(),
		LE = ae().gte(0).lte(1).default(1),
		NE = ae(),
		Um = I({
			id: mE,
			fullSlug: gE,
			name: yE,
			status: vE,
			publishingState: bE,
			isLive: wE,
			urlRules: TE,
			showRules: EE,
			followRules: AE,
			hideRules: PE,
			audienceRuleMode: RE,
			audienceRules: OE,
			renderType: kE,
			surveyType: _E,
			capturePercent: SE,
			minTimeForRetake: xE,
			minTimeForRetrigger: CE,
			updatedAt: $E,
			language: IE,
			languages: zE,
			blockedIps: ME,
			priorityScore: LE,
			numCards: NE,
		});
	I({ survey: ro });
	const DE = F(Um),
		jE = F(ro),
		BE = I({
			id: v(),
			slug: v(),
			valueType: Y(["string", "number"]).optional().nullable(),
		}),
		UE = xu
			.pick({
				showRules: !0,
				hideRules: !0,
				theme: !0,
				themeOverrides: !0,
				themeMode: !0,
			})
			.extend({
				feedbackButton: Rs,
				fullSlug: B$([v(), "/", v()]),
				expires: ae().optional(),
				language: v(),
				textLauncher: v().nullish(),
				tr: F(I({ code: v(), "@textLauncher": v().nullish() })),
			}),
		Fm = I({
			surveys: F(Um),
			traits: F(BE).optional().default([]),
			organisation: I({
				completionTimeout: ae().optional().nullable(),
				rejectionTimeout: ae().optional().nullable(),
				decisionApi: B().optional(),
				widgetStore: B().optional(),
				feedbackButtons: F(UE).optional().catch([]),
			}).optional(),
		});
	function Hm(e, t) {
		return t && e.minTimeForRetake != null
			? Date.now() - t >= e.minTimeForRetake * 1e3
			: !1;
	}
	function Iu(e, t) {
		return t && e.minTimeForRetrigger != null
			? Date.now() - t >= e.minTimeForRetrigger * 1e3
			: !1;
	}
	const FE = I({ _owner: I({ visitorId: v(), sessionId: v() }) });
	function HE(e, t, r) {
		const n = `skyra.${t.replace(/\//g, ".")}`,
			o = e.getItem(n);
		if (!o) return Gt.parse({});
		const i = JSON.parse(o);
		if (r && i && Object.hasOwn(i, "_owner")) {
			const a = FE.safeParse(i);
			if (
				!a.success ||
				a.data._owner.visitorId !== r.visitorId ||
				a.data._owner.sessionId !== r.sessionId
			)
				return Gt.parse({});
		}
		const s = $u.safeParse(i);
		return s.success ? s.data : Gt.parse({});
	}
	const VE = Le(async ({ input: e }) => {
			const t = Wl(e.testMode);
			Yt("Load survey summaries", { ...e });
			const n = await (
					await fetch(`${e.apiHost}/survey/${e.orgSlug}?` + t.toString())
				).json(),
				o = Fm.safeParse(n);
			if (o.success)
				return o.data.surveys.filter((s) => s.renderType !== "App");
			const i = DE.safeParse(n);
			if (!i.success) {
				const s = new Error("Invalid response");
				throw ((s.cause = i.error), s);
			}
			return i.data.filter((s) => s.renderType !== "App");
		}),
		ZE = Le(async ({ input: e }) => {
			const t = Wl(e.testMode);
			Yt("Load org with surveys", { ...e });
			const n = await (
					await fetch(`${e.apiHost}/survey/${e.orgSlug}?` + t.toString())
				).json(),
				o = Fm.safeParse(n);
			if (!o.success) {
				const i = new Error("Invalid response");
				throw ((i.cause = o.error), i);
			}
			return {
				...o.data,
				surveys: o.data.surveys.filter((i) => i.renderType !== "App"),
			};
		}),
		zu = Le(async ({ input: e }) => {
			if (e.slugs.length === 0) return [];
			const t = new URLSearchParams({ positions: "extended" });
			for (const s of e.slugs) t.append("slug", s.split("/")[1]);
			e.testMode && t.append("mode", "test");
			const r = `${e.apiHost}/survey/${e.orgSlug}/fullSurveys?`,
				o = await (await fetch(r + t.toString())).json(),
				i = jE.safeParse(o);
			if (!i.success)
				throw (
					(console.error("Invalid survey response", i.error, o),
					new Error("Invalid survey response"))
				);
			return i.data;
		});
	function Vm(e) {
		return !!e && Object.keys(e).length > 0;
	}
	function Tu(e) {
		return Promise.all(
			e.map(async (t) => {
				var s;
				if (t.sessionId) {
					if (Vm(t.traits))
						try {
							await to(
								{
									submissionId: Pe(),
									event: "SessionTraits",
									survey: t.surveyId,
									visitor: t.visitorId,
									session: t.sessionId,
									traits: t.traits,
								},
								{ apiHost: t.apiHost },
							);
						} catch (a) {
							Yt(
								"[sessionInit] Failed to sync SessionTraits for reused session",
								{ sessionId: t.sessionId, surveyId: t.surveyId, error: a },
							);
						}
					return { sessionId: t.sessionId, slug: t.slug };
				}
				let r = "unknown";
				"connection" in navigator &&
					(r =
						(s = navigator == null ? void 0 : navigator.connection) == null
							? void 0
							: s.effectiveType);
				const n = Pe(),
					o = await to(
						{
							submissionId: Pe(),
							event: "SessionInit",
							widgetVersion: Qo,
							survey: t.surveyId,
							visitor: t.visitorId,
							session: n,
							ua: t.ua,
							screenSize: t.screenSize,
							pixelRatio: t.pixelRatio,
							traits: t.traits,
							connection: r,
							languageCode: t.languageCode,
						},
						{ apiHost: t.apiHost },
					),
					i = await o.json().catch(() => null);
				if (!o.ok || !I({ success: U(!0) }).safeParse(i).success)
					throw new Error("Survey session initialization was not accepted");
				return { sessionId: n, slug: t.slug };
			}),
		);
	}
	const qE = Le(({ input: e }) => Tu(e));
	function Zm(e) {
		const t = e.survey.fullSlug,
			r = e.customElementName ?? "skyra-survey";
		return document.querySelector(e.selector)
			? document.querySelector(`${r}[slug="${t}"]`)
				? "existing_element"
				: null
			: "missing_container";
	}
	const WE = Le(async ({ input: e }) => {
			let t = Zm(e);
			return (
				t === "missing_container" &&
					e.retryDelayMs !== 0 &&
					(await new Promise((r) => setTimeout(r, e.retryDelayMs ?? 100)),
					(t = Zm(e))),
				t ? { canRender: !1, reason: t } : { canRender: !0 }
			);
		}),
		qm = Le(({ input: e }) => {
			const t = e.survey.fullSlug,
				r = document.querySelector(e.selector),
				n = e.customElementName ?? "skyra-survey",
				o = e.replace ?? !1;
			r ||
				console.error(
					`[Skyra] Could not find DOM element with selector "${e.selector}"`,
				);
			const i = document.querySelector(`${n}[slug="${t}"]`);
			if (i) {
				if (o) {
					const a = document.createElement(n);
					return (
						a.setAttribute("slug", t),
						i.replaceWith(a),
						Promise.resolve({ survey: e.survey, selector: e.selector })
					);
				}
				return (
					console.warn(
						`[Skyra] Survey with slug "${t}" already exists as a custom element. Please check your implementation.`,
					),
					Promise.resolve(!1)
				);
			}
			const s = document.createElement(n);
			return (
				s.setAttribute("slug", t),
				r == null || r.appendChild(s),
				Promise.resolve({ survey: e.survey, selector: e.selector })
			);
		});
	function Wm(e) {
		nn({
			apiHost: e.apiHost,
			event: "popup_render_preflight_failed",
			org: e.org,
			slug: e.slug,
			surveyId: e.surveyId,
			visitorId: e.visitorId,
			sessionId: e.sessionId,
			reason: e.reason,
			url: e.url,
		});
	}
	function nn(e) {
		lE(
			{
				event: e.event,
				org: e.org,
				slug: e.slug,
				survey: e.surveyId,
				visitor: e.visitorId,
				session: e.sessionId,
				cardId: e.cardId,
				reason: e.reason,
				url: e.url,
				metadata: e.metadata,
			},
			{ apiHost: e.apiHost },
		);
	}
	const KE = Le(({ input: e }) => {
		if (!e.consent) return Promise.reject(new Error("Cookies not supported"));
		const t = "skyra._test";
		return (
			(document.cookie = `${t}=1`),
			new Promise((r, n) => {
				setTimeout(() => {
					try {
						const o = document.cookie.indexOf(`${t}=`) !== -1;
						(document.cookie = `${t}=; expires=Thu, 01 Jan 1970 00:00:00 GMT`),
							o ? r(o) : n(new Error("Cookies not supported"));
					} catch {
						n(new Error("Cookies not supported"));
					}
				}, 5);
			})
		);
	});
	function JE(e) {
		const t = `skyra.${e.slug.replace(/\//g, ".")}`;
		e.storage.removeItem(t, { path: e.path ?? "/" });
	}
	async function Km(e) {
		let t = e.path ?? "/",
			r = e.expires ?? 3600 * 2;
		switch (e.renderType) {
			case "Inline":
				(r = 0), (t = window.location.pathname);
				break;
			case "Popup":
				r = 7200;
				break;
		}
		const n = `skyra.${e.slug.replace(/\//g, ".")}`;
		e.state.lastSync = Date.now();
		const { values: o, ...i } = e.state,
			s = JSON.stringify({ ...i, ...(e.owner && { _owner: e.owner }) }),
			a = e.confineToDomain
				? { domain: void 0, expires: r, path: t }
				: { expires: r, path: t };
		return e.storage.setItem(n, s, a), e.state;
	}
	const si = I({
			state: Y([
				"Completed",
				"Capture",
				"Selected",
				"Rejected",
				"NotSelected",
			]).or(ye(v(), Ko())),
			sessionId: v().optional(),
			lastSync: ae().optional(),
		}),
		gr = I({ _id: v(), _l: v().optional() }).catchall(si.optional());
	function GE(e) {
		let t;
		try {
			t = EI(e._id);
		} catch {
			return e;
		}
		let r = null;
		for (const [n, o] of Object.entries(e))
			n === "_id" ||
				n === "_l" ||
				!o ||
				typeof o != "object" ||
				o.lastSync ||
				(o.state !== "Completed" &&
					o.state !== "Rejected" &&
					o.state !== "NotSelected") ||
				(r ?? (r = { ...e }), (r[n] = { ...o, lastSync: t }));
		return r ?? e;
	}
	function Eu(e, t) {
		var n;
		const r = e == null ? void 0 : e._owner;
		return r && (r.visitorId !== t.visitorId || r.sessionId !== t.sessionId)
			? !1
			: !!((n = e == null ? void 0 : e.variables) != null && n.task) &&
					e.variables.taskRuleMode !== "scoped";
	}
	const no = "skyra.state",
		Jm = "skyra.",
		Au = (e) => `${Jm}${e.replace(/\//g, ".")}`;
	function Pu(e) {
		return {
			loadSkyraState() {
				const t = e.getItem(no);
				return t ? JSON.parse(t) : null;
			},
			saveSkyraState: (t) => e.setItem(no, JSON.stringify(t)),
			clearSkyraState: () => e.removeItem(no),
			loadProgress: (t) => QE(e.getItem(Au(t)) ?? ""),
			saveProgress: (t, r, n) => e.setItem(Au(t), JSON.stringify(r), n),
			clearProgress: (t, r) => e.removeItem(Au(t), r),
		};
	}
	const YE = [
			"state.read",
			"state.write",
			"state.clear",
			"progress.read",
			"progress.write",
			"progress.clear",
		],
		Gm = (e) => typeof (e == null ? void 0 : e.then) == "function",
		Ym = new WeakMap(),
		Ru = (e) => (e && typeof e == "object" ? JSON.parse(JSON.stringify(e)) : e),
		Xm = {
			loadSkyraState: () => null,
			saveSkyraState() {},
			clearSkyraState() {},
			loadProgress: () => null,
			saveProgress() {},
			clearProgress() {},
		},
		XE = Le(async ({ input: e }) => {
			const t = Qm(e);
			return await t.ready, t;
		});
	function Qm(e) {
		const t = e && typeof e == "object" ? Ym.get(e) : void 0;
		if (t) return t;
		const r = (k, x) => console.error(`[Skyra] store ${k}`, x ?? ""),
			n = (k) => {
				var N;
				const [x, L] = k.split("."),
					A = (N = e == null ? void 0 : e[x]) == null ? void 0 : N[L];
				return typeof A == "function" ? A.bind(e[x]) : void 0;
			},
			o = YE.filter((k) => !n(k));
		o.length && r(`is missing ${o.join(", ")}. Nothing is kept for those.`);
		const i = (k, ...x) => {
				var L;
				try {
					return ((L = n(k)) == null ? void 0 : L(...x)) ?? null;
				} catch (A) {
					return r(`${k} threw.`, A), null;
				}
			},
			s = (k) => {
				if (k == null) return null;
				const x =
					typeof k == "object"
						? eg(gr.safeParse(k))
						: `it returned a ${typeof k}`;
				return x
					? (r(
							`state.read must return the object state.write was given, unchanged, or null: ${x}. The visitor is treated as new.`,
						),
						null)
					: Ru(k);
			},
			a = (k, x) => {
				if (x == null) return null;
				const L =
					typeof x != "object" || Array.isArray(x)
						? `it returned ${Array.isArray(x) ? "an array" : `a ${typeof x}`}`
						: eg($u.safeParse(x));
				return L
					? (r(
							`progress.read('${k}') must return the object progress.write was given, unchanged, or null: ${L}. The survey starts from its first card.`,
						),
						null)
					: Ru(x);
			};
		let l = null;
		const u = new Map(),
			d = new Map(),
			c = new Map(),
			f = new Map(),
			p = (k) => {
				if (f.has(k)) return f.get(k);
				const x = k ? "progress.read" : "state.read",
					L = (S) => {
						k ? u.set(k, a(k, S)) : (l = s(S));
					},
					A = !!c.get(k),
					N = d.get(k),
					C = k ? i(x, k) : i(x);
				if (!Gm(C)) return A ? void 0 : void L(C);
				const $ = Promise.resolve(C)
					.then(
						(S) => {
							!A && d.get(k) === N && L(S);
						},
						(S) => r(`${x} failed.`, S),
					)
					.catch((S) => r(`${x} could not be used.`, S))
					.then(() => {
						f.delete(k);
					});
				return f.set(k, $), $;
			},
			h = (k, x, ...L) => {
				d.set(k, (d.get(k) ?? 0) + 1);
				const A = i(x, ...L.map(Ru));
				Gm(A) &&
					(c.set(k, (c.get(k) ?? 0) + 1),
					Promise.resolve(A)
						.then(void 0, (N) => r(`${x} failed.`, N))
						.then(() => c.set(k, (c.get(k) ?? 1) - 1)));
			},
			m = (k) => {
				const x = k.filter(Boolean);
				return x.length ? Promise.all(x).then(() => {}) : void 0;
			},
			g = () =>
				m(
					Object.keys(l ?? {})
						.filter((k) => !k.startsWith("_"))
						.map(p),
				),
			y = {
				loadSkyraState() {
					return p(""), l;
				},
				saveSkyraState(k) {
					(l = k), h("", "state.write", k);
				},
				clearSkyraState() {
					(l = null), h("", "state.clear");
				},
				loadProgress(k) {
					return p(k), u.get(k) ?? null;
				},
				saveProgress(k, x) {
					u.set(k, x), h(k, "progress.write", k, x);
				},
				clearProgress(k) {
					u.set(k, null), h(k, "progress.clear", k);
				},
				prepare: async (k) => {
					await y.ready, await p(k);
				},
			},
			b = p(""),
			w = b ? b.then(g) : g();
		return (
			w &&
				(y.ready = w.then(() => {
					y.ready = void 0;
				})),
			e && typeof e == "object" && Ym.set(e, y),
			y
		);
	}
	function eg(e) {
		return e.success
			? ""
			: e.error.issues
					.map((t) => `${t.path.join(".") || "value"}: ${t.message}`)
					.join("; ");
	}
	function QE(e) {
		try {
			const t = JSON.parse(e);
			return t && typeof t == "object" && !Array.isArray(t) ? t : null;
		} catch {
			return null;
		}
	}
	function e2(e, t, r) {
		var o;
		const n = (o = e.loadProgress(t)) == null ? void 0 : o._owner;
		return (n == null ? void 0 : n.visitorId) === r ? n.sessionId : void 0;
	}
	const t2 = Le(async () => !0);
	function tg(e) {
		const t = (r) => r.slice(Jm.length).replace(".", "/");
		return {
			getItem(r) {
				const n = e.loadProgress(t(r));
				return n ? JSON.stringify(n) : null;
			},
			setItem: (r, n, o) => e.saveProgress(t(r), JSON.parse(n), o),
			removeItem: (r, n) => e.clearProgress(t(r), n),
		};
	}
	function r2(e) {
		const t = tg(e);
		return {
			getItem(r, n) {
				if (r !== no) return t.getItem(r, n);
				const o = e.loadSkyraState();
				return o ? JSON.stringify(o) : null;
			},
			setItem(r, n, o) {
				if (r !== no) return t.setItem(r, n, o);
				e.saveSkyraState(JSON.parse(n));
			},
			removeItem: (r, n) =>
				r === no ? e.clearSkyraState() : t.removeItem(r, n),
		};
	}
	function n2(e, t) {
		const r = new Map();
		return {
			invalidate(n) {
				for (const [o, i] of r) n(i.input) && r.delete(o);
			},
			initialize(n) {
				const o = JSON.stringify([
						n.surveyId,
						n.visitorId,
						n.slug,
						n.sessionId,
					]),
					i = r.get(o);
				if (i) return i.request;
				const s = t(),
					a = s && Eu(s.loadProgress(n.slug), n),
					l = Tu([a ? { ...n, sessionId: void 0 } : n])
						.then(([u]) => {
							var d;
							if (((d = r.get(o)) == null ? void 0 : d.request) !== l)
								throw new Error("Popup initialization superseded");
							if (
								!e({
									...u,
									visitorId: n.visitorId,
									requestedSessionId: n.sessionId,
								})
							)
								throw new Error("Popup initialization superseded");
							return (
								a &&
									Eu(s.loadProgress(n.slug), n) &&
									s.clearProgress(n.slug, { path: "/" }),
								u
							);
						})
						.finally(() => {
							var u;
							((u = r.get(o)) == null ? void 0 : u.request) === l &&
								r.delete(o);
						});
				return r.set(o, { input: n, request: l }), l;
			},
		};
	}
	const o2 = Le(({ input: e }) =>
			Promise.all(
				e.map(({ sessionRegistry: t, ...r }) =>
					t ? t.initialize(r) : Tu([r]).then(([n]) => n),
				),
			),
		),
		rg = I({ slug: v(), language: v() }),
		i2 = I({
			version: U(1),
			popup: rg.nullable(),
			inline: F(rg),
			rulesVersion: ae(),
		});
	async function s2({
		decisionHost: e,
		request: t,
		timeoutMs: r = 1500,
		fetch: n = globalThis.fetch,
		signal: o,
	}) {
		if (o != null && o.aborted) return { ok: !1, reason: "aborted" };
		const i = new AbortController();
		let s = () => {};
		const a = new Promise((c) => {
				s = c;
			}),
			l = (c) => {
				i.abort(), s({ ok: !1, reason: c });
			},
			u = () => l("aborted"),
			d = setTimeout(() => l("timeout"), r);
		o == null || o.addEventListener("abort", u, { once: !0 });
		try {
			return await Promise.race([a2(n, e, t, i.signal), a]);
		} finally {
			clearTimeout(d), o == null || o.removeEventListener("abort", u);
		}
	}
	async function a2(e, t, r, n) {
		let o;
		try {
			o = await e(`${t.replace(/\/+$/, "")}/v1/decide`, {
				method: "POST",
				headers: { "Content-Type": "text/plain" },
				body: JSON.stringify(r),
				signal: n,
			});
		} catch {
			return { ok: !1, reason: "network" };
		}
		if (o.status !== 200) return { ok: !1, reason: `status_${o.status}` };
		let i;
		try {
			i = await o.json();
		} catch {
			return { ok: !1, reason: "invalid_json" };
		}
		const s = i2.safeParse(i);
		return s.success
			? { ok: !0, response: s.data }
			: { ok: !1, reason: "invalid_response" };
	}
	const l2 = (e) =>
		JSON.stringify([
			e.url,
			Object.entries(e.traits).sort(([t], [r]) => (t < r ? -1 : t > r ? 1 : 0)),
		]);
	function ng(e = s2) {
		let t = new AbortController(),
			r = new Map();
		return {
			answer({ decisionHost: n, request: o }) {
				const i = l2(o);
				let s = r.get(i);
				return (
					s ||
						((s = e({ decisionHost: n, request: o, signal: t.signal })),
						r.set(i, s)),
					s
				);
			},
			next() {
				t.abort(), (t = new AbortController()), (r = new Map());
			},
		};
	}
	function u2(e, t) {
		const r = Ih(e, t);
		return r || (e && $h(e) === "nn" && t.includes("no") ? "no" : null);
	}
	function yr(e) {
		const t = [
			e.explicitLanguage,
			e.savedLanguage,
			e.htmlLang,
			e.browserLanguage,
		];
		for (const r of t) {
			const n = u2(r, e.enabledLanguages);
			if (n) return n;
		}
		return e.surveyDefault;
	}
	function ai(e) {
		var n, o;
		const t = (n = e.language) == null ? void 0 : n.code,
			r = ((o = e.languages) == null ? void 0 : o.map((i) => i.code)) || [];
		return t ? [t, ...r] : r;
	}
	function og(e) {
		const t = [];
		return (
			e.language && t.push(e.language), e.languages && t.push(...e.languages), t
		);
	}
	function ht() {
		return typeof window > "u"
			? "desktop"
			: window.innerWidth < 768
				? "mobile"
				: window.innerWidth < 1024
					? "tablet"
					: "desktop";
	}
	function on() {
		return typeof navigator < "u" ? navigator.language : void 0;
	}
	function li(e) {
		return {
			device: ht(),
			traits: e.traits ?? {},
			language: e.language,
			locale: e.locale ?? on(),
		};
	}
	const c2 = /^(Trigger|Path)/;
	I({
		id: D().optional(),
		ruleType: Y(["Show", "Hide", "FollowOnly"]),
		desktop: B().default(!1),
		mobile: B().default(!1),
		tablet: B().default(!1),
		path: v().nullable().optional(),
		follow: B().default(!1),
		applyBelow: B().default(!1),
		isRegex: B().default(!1).optional(),
		regexSyntax: Y(["segments", "standard"]).optional(),
		domain: I({ id: D(), name: v() }).optional().nullable(),
	});
	function Ou(e) {
		return [e.showRules, e.followRules, e.hideRules].some(
			(t) => t && t.length > 0,
		);
	}
	function ig(e, t, r, n) {
		const o = new URL(t),
			i = o.hostname,
			s = o.pathname,
			a = e.domain ? pu(e.domain.name, i) : !0,
			l =
				e.path &&
				hu(
					decodeURI(s),
					decodeURI(e.path),
					e.applyBelow,
					e.isRegex ?? !1,
					e.regexSyntax,
				),
			u = r && e.follow;
		return [e[n], a, l || u].every(Boolean);
	}
	function d2(e, t, r, n) {
		return e.follow && r ? !1 : Im(e, t) && e[n];
	}
	function ui({
		urlString: e,
		surveyStarted: t,
		showRules: r,
		followRules: n = [],
		hideRules: o,
		device: i,
		isInline: s,
	}) {
		const a = r.some((c) => ig(c, e, t, i)),
			l = n.some((c) => {
				const f = new URL(e),
					p = f.hostname,
					h = f.pathname,
					m = c.domain ? pu(c.domain.name, p) : !0,
					g =
						c.path &&
						hu(
							decodeURI(h),
							decodeURI(c.path),
							c.applyBelow,
							c.isRegex ?? !1,
							c.regexSyntax,
						);
				return c[i] && m && g;
			});
		return o.some((c) => d2(c, e, t, i))
			? !1
			: a
				? !0
				: l
					? t
					: !!(r.length === 0 && n.length === 0 && o.length === 0 && s);
	}
	function Js(e, t, r, n) {
		if (r) return new RegExp(t).test(e);
		const o = t.at(-1) === "/" && t.length > 1 ? t.slice(0, -1) : t,
			i = e.at(-1) === "/" && e.length > 1 ? e.slice(0, -1) : e;
		return n ? i === o : i.startsWith(o);
	}
	function Mu(e, t, r) {
		if (e.domains.length > 0 && !e.domains.some((n) => r.hostname === n.name))
			return !1;
		if (t === "Trigger") {
			if (["PathBeginsWith", "TriggerPathBeginsWith"].includes(e.type))
				return Js(r.pathname, e.value, e.isRegexp, !1);
			if (["PathIs", "TriggerPathIs"].includes(e.type))
				return Js(r.pathname, e.value, e.isRegexp, !0);
		} else if (t === "Follow")
			return e.type === "FollowPathBeginsWith"
				? Js(r.pathname, e.value, e.isRegexp, !1)
				: e.type === "FollowPathIs"
					? Js(r.pathname, e.value, e.isRegexp, !0)
					: !1;
		return !1;
	}
	function Lu(e, t, r) {
		if (r.length === 0) return !0;
		const n = new URL(e);
		for (const i of r) if (i.negate && Mu(i, t, n)) return !1;
		const o = r.filter((i) => !i.negate);
		if (o.length === 0) return !0;
		if (t === "Trigger") {
			const i = o.filter((s) => s.type.match(c2));
			for (const s of i) if (Mu(s, t, n)) return !0;
		} else if (t === "Follow") {
			const i = o.filter((s) => s.type.startsWith("Follow"));
			if (i.length === 0) return !0;
			for (const s of i) if (Mu(s, t, n)) return !0;
			return !1;
		}
		return !1;
	}
	function Gs(e, t) {
		const r = e[t.slug];
		return (
			e._id === t.visitorId &&
			(r == null ? void 0 : r.sessionId) === t.sessionId &&
			(r == null ? void 0 : r.state) !== "Completed" &&
			(r == null ? void 0 : r.state) !== "Rejected" &&
			(r == null ? void 0 : r.state) !== "NotSelected"
		);
	}
	const p2 = 6e4;
	function f2(e, t) {
		if (
			typeof document > "u" ||
			Array.from(document.querySelectorAll("skyra-survey")).some(
				(i) => i.getAttribute("slug") === e,
			)
		)
			return;
		const n = document.querySelector(t);
		if (!n) return;
		const o = document.createElement("skyra-survey");
		o.setAttribute("slug", e), n.appendChild(o);
	}
	function Ys(e) {
		if (!(typeof document > "u"))
			for (const t of document.querySelectorAll("skyra-survey"))
				t.getAttribute("slug") === e && t.remove();
	}
	function h2(e, t, r) {
		if (e._id !== t._id) return !0;
		const n = e[r],
			o = t[r];
		return (n == null ? void 0 : n.sessionId) !==
			(o == null ? void 0 : o.sessionId)
			? !0
			: ((o == null ? void 0 : o.state) === "Completed" ||
					(o == null ? void 0 : o.state) === "Rejected" ||
					(o == null ? void 0 : o.state) === "NotSelected") &&
					((n == null ? void 0 : n.state) !== o.state ||
						(n == null ? void 0 : n.lastSync) !== o.lastSync);
	}
	function m2(e) {
		var n, o, i;
		let t;
		typeof document < "u" &&
			document.documentElement &&
			((t = document.documentElement.lang),
			!t &&
				typeof document.documentElement.getAttribute == "function" &&
				(t = document.documentElement.getAttribute("lang") || void 0));
		const r = [
			(n = e.language) == null ? void 0 : n.code,
			...(((o = e.languages) == null ? void 0 : o.map((s) => s.code)) || []),
		].filter(Boolean);
		return yr({
			explicitLanguage: void 0,
			savedLanguage: void 0,
			htmlLang: t,
			browserLanguage: typeof navigator < "u" ? navigator.language : void 0,
			surveyDefault: ((i = e.language) == null ? void 0 : i.code) || "en",
			enabledLanguages: r,
		});
	}
	function g2(e) {
		var o;
		if (e.state._l) return e.state._l;
		let t;
		typeof document < "u" &&
			document.documentElement &&
			((t = document.documentElement.lang),
			!t &&
				typeof document.documentElement.getAttribute == "function" &&
				(t = document.documentElement.getAttribute("lang") || void 0));
		const r = e.surveys[0];
		if (!r) return "en";
		const n = Array.from(
			new Set(
				e.surveys.flatMap((i) => {
					var s, a;
					return [
						(s = i.language) == null ? void 0 : s.code,
						...(((a = i.languages) == null ? void 0 : a.map((l) => l.code)) ||
							[]),
					];
				}),
			),
		).filter(Boolean);
		return yr({
			explicitLanguage: void 0,
			savedLanguage: void 0,
			htmlLang: t,
			browserLanguage: typeof navigator < "u" ? navigator.language : void 0,
			surveyDefault: ((o = r.language) == null ? void 0 : o.code) || "en",
			enabledLanguages: n,
		});
	}
	function Xs(e, t) {
		try {
			const r = e.loadSkyraState();
			return r ? GE(gr.parse(r)) : gr.parse({ _id: Pe() });
		} catch (r) {
			return (
				t &&
					nn({
						apiHost: t.apiHost,
						event: "cookie_state_parse_failed",
						reason:
							r instanceof SyntaxError ? "invalid_json" : "invalid_schema",
						org: t.org,
						url: t.url,
					}),
				gr.parse({ _id: Pe() })
			);
		}
	}
	function sg(e) {
		if (!e.consent) return null;
		try {
			if (!e.stateAdapter.loadSkyraState()) return null;
		} catch {}
		return Xs(e.stateAdapter, e);
	}
	function y2(e, t) {
		const r = sg(e) ?? e.state;
		if (
			t.visitorId !== e.visitorId ||
			!Gs(r, {
				slug: t.slug,
				visitorId: t.visitorId,
				sessionId: t.requestedSessionId,
			})
		)
			return null;
		const n = r[t.slug];
		return {
			...r,
			[t.slug]: {
				...n,
				state:
					(n == null ? void 0 : n.state) === "Capture" ? "Capture" : "Selected",
				sessionId: t.sessionId,
			},
		};
	}
	function ag(e, t) {
		const r = Ou(e),
			n = e.urlRules && e.urlRules.length > 0;
		if (!r && n && !Lu(t, "Follow", e.urlRules)) return !1;
		const o = ht(),
			i = (e.hideRules || []).filter((s) => s[o] && Im(s, t));
		return i.some((s) => !s.follow)
			? !1
			: r
				? ui({
						urlString: t,
						surveyStarted: !0,
						showRules: e.showRules || [],
						followRules: e.followRules || [],
						hideRules: e.hideRules || [],
						device: o,
						isInline: !1,
					}) || i.some((s) => s.follow)
				: !!n;
	}
	function ci(e) {
		var r, n, o;
		if (e.popupCapture)
			return (
				e.activePopupSurvey ??
				((r = e.popupCapture.getSnapshot().context) == null
					? void 0
					: r.survey) ??
				null
			);
		const t =
			(o =
				(n = e.popupCoordinator) == null ? void 0 : n.getSnapshot().context) ==
			null
				? void 0
				: o.selectedSurvey;
		return t ? (e.surveys.find((i) => i.fullSlug === t) ?? null) : null;
	}
	function oo(e, t) {
		return e.renderType && e.renderType !== "Popup"
			? !1
			: t
				? !(
						t.renderType !== "Popup" ||
						(e.id && e.id !== t.id) ||
						(e.slug && e.slug !== t.fullSlug)
					)
				: !(e.id || e.slug);
	}
	function io(e) {
		return !e.id && !e.slug && (!e.renderType || e.renderType === "Popup");
	}
	function v2(e, t) {
		return e.id === t.id || e.fullSlug === t.fullSlug;
	}
	function Nu(e, t) {
		return t.some((r) => v2(e, r));
	}
	function b2(e) {
		return e.popupHidden || e.manualActive
			? []
			: e.hiddenPopupSurveys.length === 0
				? e.popupSurveys
				: e.popupSurveys.filter((t) => !Nu(t, e.hiddenPopupSurveys));
	}
	function Du(e) {
		return e.popupCapture
			? e.popupHidden
				? !0
				: e.activePopupSurvey
					? Nu(e.activePopupSurvey, e.hiddenPopupSurveys)
					: !1
			: !1;
	}
	function w2(e, t) {
		return io(t) ? [] : e.filter((r) => oo(t, r) === !1);
	}
	function lg(e, t, r) {
		return r === "replace" ? t : { ...e, ...t };
	}
	const k2 = 8e3,
		_2 = 3,
		S2 = I({
			success: U(!0),
			degraded: B().optional(),
			recruitmentAccepted: B().optional(),
		});
	class sn extends Error {
		constructor(t, r) {
			super(t), (this.code = t), (this.retryable = r);
		}
	}
	async function x2(e, t) {
		if (!Vs.safeParse(JSON.parse(e.body)).success)
			throw new sn("invalid_answer", !1);
		const n = new AbortController(),
			o = () => n.abort();
		t.throwIfAborted(), t.addEventListener("abort", o, { once: !0 });
		const i = setTimeout(o, k2);
		try {
			const s = await fetch(`${e.apiHost}/response`, {
				method: "POST",
				body: e.body,
				headers: { "Content-Type": "application/json" },
				credentials: "omit",
				signal: n.signal,
			});
			if (!s.ok)
				throw new sn(
					"answer_rejected",
					s.status === 408 || s.status === 429 || s.status >= 500,
				);
			const a = await s.json().catch(() => null);
			if (!S2.safeParse(a).success) throw new sn("invalid_acceptance", !1);
			t.throwIfAborted();
		} catch (s) {
			throw t.aborted || s instanceof sn
				? s
				: new sn(n.signal.aborted ? "save_timeout" : "network_error", !0);
		} finally {
			clearTimeout(i), t.removeEventListener("abort", o);
		}
	}
	function ju(e, t, r, n) {
		var u, d, c, f;
		const o = t.taskRuleMode === "legacy" ? void 0 : t.tasks,
			i = { ...t.segments },
			s = new Map();
		for (const p of e) {
			if (!p.SegmentCard) continue;
			const h = he(p.SegmentCard.segment.id);
			s.set(h, (s.get(h) ?? 0) + 1),
				(u = t.segmentsByCard) != null && u[he(p.id)] && delete i[h];
		}
		for (const [p, h] of s) h === 1 && delete i[p];
		const { state: a, append: l } = fI({
			...r,
			recruited: t.recruited,
			completion: e.some((p) => p.type === "CompletionCard")
				? null
				: t.completion,
			task: o && Object.keys(o).length ? null : t.task,
			segments: Object.values(i),
			singleSelect: e.some((p) => p.type === "SingleSelectCard")
				? []
				: Object.values(t.singleSelect ?? {}),
			multiSelect: e.some((p) => p.type === "MultiSelectCard")
				? []
				: Object.values(t.multiSelect ?? {}).flat(),
			likertAnswers: e.some((p) => p.type === "LikertCard")
				? []
				: Object.entries(t.scales ?? {}).map(([p, h]) => ({
						cardId: p,
						itemId: h,
					})),
		});
		for (const p of e) {
			const h = p.status !== "Deleted" && G0(p, a, bI);
			if (n(p, h, s)) return p;
			if (!h || !p.type) continue;
			const m = { id: p.id, type: p.type };
			switch (p.type) {
				case "CompletionCard":
					t.completion != null && l(m, t.completion);
					break;
				case "SegmentCard": {
					const g = he(p.SegmentCard.segment.id),
						y = (d = t.segmentsByCard) == null ? void 0 : d[he(p.id)],
						b = (c = t.segments) == null ? void 0 : c[g];
					y && b
						? l(m, y, g)
						: y
							? (a.segmentAnswers ?? (a.segmentAnswers = [])).push({
									cardId: p.id,
									segmentValueId: y,
								})
							: b && s.get(g) === 1 && a.segments.push(b);
					break;
				}
				case "TopTaskCard":
				case "SingleSelectCard":
				case "MultiSelectCard":
				case "LikertCard": {
					const y =
						(f = {
							TopTaskCard: o,
							SingleSelectCard: t.singleSelect,
							MultiSelectCard: t.multiSelect,
							LikertCard: t.scales,
						}[p.type]) == null
							? void 0
							: f[he(p.id)];
					y != null && l(m, y);
				}
			}
		}
		return null;
	}
	function ug(e, t, r) {
		if (
			!e.some((a) => {
				var l;
				return (l = a.rules) == null ? void 0 : l.length;
			})
		)
			return !1;
		const n = t.variables,
			o = new Set(),
			i = new Map();
		let s = null;
		if (
			(ju(e, n, r, (a, l, u) => {
				var f, p, h, m, g, y, b, w, k;
				const d = a.SegmentCard && he(a.SegmentCard.segment.id);
				if (l && !d && a.type !== "TopTaskCard") return !1;
				const c = he(a.id);
				if (l) {
					(f = n.tasks) != null && f[c] && (s = n.tasks[c]);
					const x = (p = n.segmentsByCard) == null ? void 0 : p[c];
					return d && x && (h = n.segments) != null && h[d] && i.set(d, x), !1;
				}
				return (
					o.add(a.order),
					a.type === "RecruitmentCard" ||
						(delete t.values[a.id],
						a.type === "CompletionCard" && (n.completion = null),
						(m = n.tasks) != null && m[c] && (delete n.tasks[c], (n.task = s)),
						d &&
							n.segments &&
							(((g = n.segmentsByCard) != null && g[c]) || u.get(d) === 1) &&
							(i.has(d) || i.set(d, "")),
						(y = n.segmentsByCard) == null || delete y[c],
						(b = n.scales) == null || delete b[c],
						(w = n.singleSelect) == null || delete w[c],
						(k = n.multiSelect) == null || delete k[c]),
					!1
				);
			}),
			o.size && ((t.history = t.history.filter((a) => !o.has(a))), n.segments))
		)
			for (const [a, l] of i) l ? (n.segments[a] = l) : delete n.segments[a];
		return t.currentCard !== void 0 && o.has(t.currentCard);
	}
	function an(e, t, r) {
		const n = e.find((i) => i.order === t.currentCard);
		let o = !n;
		return ju(e, t.variables, r, (i, s) => (o ? s : (i === n && (o = !0), !1)));
	}
	function Bu(e, t, r) {
		return ju(e, t.variables, r, (n, o) => o);
	}
	function cg(e, t, r, n, o, i) {
		const s = e.find((a) => a.order === t.currentCard);
		if (!s) return t;
		if (s.type === "TopTaskCard")
			(t.variables.task = he(o)),
				t.variables.taskRuleMode !== "legacy" &&
					(t.variables.tasks = { ...t.variables.tasks, [he(s.id)]: he(o) });
		else if (s.type === "SegmentCard") {
			const a = he(n ?? s.SegmentCard.segment.id),
				l = { ...t.variables.segments },
				u = typeof o == "string" && o ? he(o) : void 0;
			if (
				(u ? (l[a] = u) : delete l[a],
				(t.variables.segments = l),
				e.some((d) => {
					var c;
					return (
						((c = d.rules) == null
							? void 0
							: c.some((f) => {
									var p;
									return (p = f.segmentSourceCards) == null ? void 0 : p.length;
								})) ||
						(d.type === "SegmentCard" &&
							d.id !== s.id &&
							d.SegmentCard.segment.id === s.SegmentCard.segment.id)
					);
				}))
			) {
				const d = { ...t.variables.segmentsByCard },
					c = he(s.id);
				u ? (d[c] = u) : delete d[c], (t.variables.segmentsByCard = d);
			}
		} else if (s.type === "CompletionCard") t.variables.completion = o;
		else if (s.type === "LikertCard" && "likertItems" in s.likertScale) {
			if (s.likertScale.likertItems.find((l) => l.id === o)) {
				const l = he(s.id),
					u = he(o);
				t.variables.scales = { ...t.variables.scales, [l]: u };
			}
		} else if (s.type === "MultiSelectCard") {
			const a = he(s.id),
				l = o.map(he);
			t.variables.multiSelect = { ...t.variables.multiSelect, [a]: l };
		} else if (s.type === "CardSortingCard") {
			const a = Go.safeParse(o);
			a.success && (t.values[s.id] = a.data);
		} else if (s.type === "InputCard") t.values[s.id] = o;
		else if (s.type === "RecruitmentCard") {
			const a = o;
			(t.variables.recruited = a !== void 0),
				a !== void 0 && (t.values[s.id] = a);
		} else if (s.type === "SingleSelectCard") {
			const a = he(s.id),
				l = he(o);
			t.variables.singleSelect = { ...t.variables.singleSelect, [a]: l };
		}
		return ug(e, t, i), t;
	}
	function C2(e, t, r) {
		const n = an(e, t, r);
		return t.currentCard !== void 0 && n
			? {
					...t,
					history: [...t.history, t.currentCard],
					currentCard: (n == null ? void 0 : n.order) ?? t.currentCard,
				}
			: t;
	}
	function $2(e) {
		if (e.history.length === 0) return e;
		const [t, ...r] = [...e.history].reverse();
		return { ...e, currentCard: t, history: r.reverse() };
	}
	function I2(e, t, r) {
		return !!an(e, t, r);
	}
	function z2(e, t, r) {
		const n = an(e, t, r);
		if (!n) return !1;
		const o = e.find((i) => i.order === n.order);
		return (o == null ? void 0 : o.size) === "Minimal";
	}
	function T2(e, t, r) {
		return !an(e, t, r);
	}
	function E2(e, t) {
		const r = t.currentCard,
			n = e.find((o) => o.order === r);
		return (n == null ? void 0 : n.type) === "MessageCard";
	}
	function A2(e) {
		var y, b, w, k, x, L, A, N, C;
		const t = (y = e.state) == null ? void 0 : y.state;
		let r = t;
		if (typeof t == "string") {
			const $ = t.toLowerCase();
			$ === "minimized"
				? (r = "Minimized")
				: $ === "showcard" && (r = "ShowCard");
		}
		const n =
				e.language ||
				((b = e.survey.language) == null ? void 0 : b.code) ||
				"en",
			o = {
				device: e.device ?? "desktop",
				traits: e.traits ?? {},
				language: n,
				locale: e.locale,
			},
			i = ((w = e.survey.cards[0]) == null ? void 0 : w.order) ?? 0,
			s = ((k = e.state) == null ? void 0 : k.currentCard) ?? i,
			a = window.location.pathname,
			l = e.survey.renderType === "Inline",
			u = a === ((x = e.state) == null ? void 0 : x.path),
			d =
				((L = e.state) == null ? void 0 : L.currentCard) === void 0 ||
				(l && !u),
			c = Gt.parse(
				!l || u ? { ...e.state, state: r, currentCard: s } : { currentCard: i },
			),
			f = c.variables.taskRuleMode === "legacy" && c.variables.task;
		e.state &&
			!f &&
			ug(e.survey.cards, c, o) &&
			(c.currentCard =
				((A = an(e.survey.cards, c, o)) == null ? void 0 : A.order) ??
				c.history.pop() ??
				((N = Bu(e.survey.cards, c, o)) == null ? void 0 : N.order) ??
				i);
		const p = d
				? Gt.parse({
						...c,
						currentCard:
							((C = Bu(e.survey.cards, c, o)) == null ? void 0 : C.order) ?? i,
					})
				: c,
			h = e.survey.cards.find(($) => $.order === p.currentCard),
			m =
				e.survey.renderType !== "App" &&
				r === void 0 &&
				(h == null ? void 0 : h.size) === "Minimal",
			g = Gt.parse({ ...p, state: m ? "Minimized" : p.state, path: a });
		return {
			url: e.url,
			survey: e.survey,
			language: n,
			apiHost: e.apiHost,
			sessionId: e.sessionId,
			visitorId: e.visitorId,
			parentRef: e.parentRef,
			cookieStorage: e.cookieStorage,
			cookieConsent: (e == null ? void 0 : e.cookieConsent) ?? !0,
			output: {},
			saveAttempts: 0,
			state: g,
			audienceContext: o,
		};
	}
	const P2 = Le(({ input: e }) => {
		const t = Vs.parse({
			submissionId: Pe(),
			event: "CardValue",
			survey: e.surveyId,
			surveyRevision: e.surveyRevision || void 0,
			visitor: e.visitorId,
			session: e.sessionId,
			card: e.cardId,
			type: e.cardType,
			url: window.skyra.getUrl(),
			value: e.value,
			languageCode: e.languageCode,
			cardOrder: e.cardOrder,
		});
		return to(t, { apiHost: e.apiHost }), Promise.resolve();
	});
	function R2(e, t) {
		var s, a;
		const r = e.survey.cards.find((l) => l.order === e.state.currentCard),
			n = em.parse(r);
		if (!r) throw new Error("Card found");
		const o = {
				type: "cardSaved",
				sessionId: e.sessionId,
				visitorId: e.visitorId,
				surveyId: e.survey.id,
				surveyName: e.survey.name,
				cardId: t.cardId,
			},
			i = t.value;
		if (n.type === "TopTaskCard") {
			const l =
				(s = n.taskItems) == null ? void 0 : s.find((u) => u.task.id === i);
			return {
				...o,
				cardType: "TopTaskCard",
				value: {
					id: i,
					name: l && "name" in l.task ? l.task.name : "Unknown",
					label: l == null ? void 0 : l.label,
				},
			};
		}
		if (n.type === "RecruitmentCard")
			return { ...o, cardType: n.type, value: t.value };
		if (n.type === "LikertCard") {
			const l = r.likertScale.likertItems.find((u) => u.id === i);
			return {
				...o,
				cardType: "LikertCard",
				value: {
					id: i,
					name: (l == null ? void 0 : l.label) ?? "Unknown",
					emoji: (a = l == null ? void 0 : l.emoji) == null ? void 0 : a.native,
				},
			};
		}
		if (n.type === "SegmentCard") {
			const l = r.items.find((u) => u.value.id === i);
			return {
				...o,
				cardType: "SegmentCard",
				value: {
					id: i,
					name: (l == null ? void 0 : l.name) ?? "Unknown",
					label: l == null ? void 0 : l.label,
				},
			};
		}
		if (n.type === "SingleSelectCard") {
			const l = r.selectItems.find((u) => u.id === i);
			return {
				...o,
				cardType: "SingleSelectCard",
				value: { id: i, label: l == null ? void 0 : l.label },
			};
		}
		return { ...o, cardType: n.type, value: t.value };
	}
	function O2(e, t) {
		const r = e.survey.cards.find((o) => o.order === e.state.currentCard),
			n = structuredClone(t);
		return {
			saveAttempts: 0,
			saveError: void 0,
			pendingAnswer: {
				event: n,
				apiHost: e.apiHost,
				body: JSON.stringify({
					submissionId: Pe(),
					event: "CardValue",
					survey: e.survey.id,
					session: e.sessionId,
					surveyRevision: e.survey.revision || void 0,
					visitor: e.visitorId,
					card: r.id,
					type: r.type,
					cardOrder: r.order,
					value: n.value,
					languageCode: e.language,
					url: e.url,
				}),
			},
		};
	}
	function M2(e) {
		return typeof e == "string"
			? e.trim() === ""
			: Array.isArray(e)
				? e.length === 0
				: e === void 0;
	}
	function L2(e, t, r) {
		const n = e.find((o) => o.id === t);
		return (
			((n == null ? void 0 : n.type) === "MultiSelectCard" &&
				Array.isArray(r) &&
				r.length === 0) ||
			((n == null ? void 0 : n.type) === "InputCard" &&
				typeof r == "string" &&
				r.trim() === "")
		);
	}
	const Qs = Hr({
			actors: {
				postCardValue: P2,
				postAcceptedAnswer: Le(({ input: e, signal: t }) => x2(e, t)),
			},
			delays: {
				initial: 0,
				autoClose: ({ context: e }) => e.survey.autoCloseAfter ?? 0,
				saveRetry: ({ context: e }) => e.saveAttempts * 500,
			},
			actions: {
				prepareAnswer: M(
					({ context: e, event: t }) => (Ft(t, "submit"), O2(e, t)),
				),
				acceptAnswer: M(({ context: e }) => {
					const t = e.pendingAnswer.event;
					return {
						state: cg(
							e.survey.cards,
							structuredClone(e.state),
							t.cardId,
							t.key,
							t.value,
							e.audienceContext,
						),
					};
				}),
				setNextCards: M({
					state: ({ context: e }) =>
						C2(e.survey.cards, e.state, e.audienceContext),
				}),
				setPrevCard: M({ state: ({ context: e }) => $2(e.state) }),
				clearCookieState: ({ context: e }) => {
					const t = e.survey.renderType === "Popup";
					JE({
						storage: e.cookieStorage,
						path: t ? void 0 : window.location.pathname,
						slug: e.survey.fullSlug,
					});
				},
				setMinimized: M({
					state: ({ context: e }) => ({ ...e.state, state: "Minimized" }),
				}),
				setShowCard: M({
					state: ({ context: e }) => ({ ...e.state, state: "ShowCard" }),
				}),
				storeCookieState: ({ context: e }) => {
					const { survey: t, cookieConsent: r } = e;
					r &&
						t.renderType === "Popup" &&
						Km({
							storage: e.cookieStorage,
							state: e.state,
							owner: { visitorId: e.visitorId, sessionId: e.sessionId },
							slug: e.survey.fullSlug,
							surveyType: e.survey.surveyType,
							renderType: e.survey.renderType,
							confineToDomain: e.survey.confineToDomain,
						});
				},
				setCardValue: M({
					state: ({ context: e, event: t }) => (
						Ft(t, "submit"),
						cg(
							e.survey.cards,
							e.state,
							t.cardId,
							t.key,
							t.value,
							e.audienceContext,
						)
					),
				}),
				diagnoseCurrentCardMissing: ({ context: e, event: t }) => {
					Ft(t, "submit"),
						nn({
							apiHost: e.apiHost,
							event: "current_card_missing",
							slug: e.survey.fullSlug,
							surveyId: e.survey.id,
							sessionId: e.sessionId,
							visitorId: e.visitorId,
							cardId: t.cardId,
							url: e.url,
						});
				},
				diagnoseExplicitReject: ({ context: e }) => {
					nn({
						apiHost: e.apiHost,
						event: "survey_rejected_explicit_click",
						slug: e.survey.fullSlug,
						surveyId: e.survey.id,
						sessionId: e.sessionId,
						visitorId: e.visitorId,
						url: e.url,
					});
				},
			},
			guards: {
				usesAcceptedAnswers: ({ context: e }) =>
					e.survey.renderType === "App" ||
					e.survey.renderType === "Headless" ||
					e.survey.popupTrigger === "Manual",
				submittedCurrentCard: ({ context: e, event: t }) => {
					var r;
					return (
						Ft(t, "submit"),
						((r = e.survey.cards.find(
							(n) => n.order === e.state.currentCard,
						)) == null
							? void 0
							: r.id) === t.cardId
					);
				},
				submittedCardExists: ({ context: e, event: t }) => (
					Ft(t, "submit"), e.survey.cards.some((r) => r.id === t.cardId)
				),
				hasEmptyValue: ({ event: e }) => (Ft(e, "submit"), M2(e.value)),
				isExplicitOrdinaryClear: ({ context: e, event: t }) => (
					Ft(t, "submit"), L2(e.survey.cards, t.cardId, t.value)
				),
				hasNextCard: ({ context: e }) =>
					I2(e.survey.cards, e.state, e.audienceContext),
				nextCardStartsMinimized: ({ context: e }) =>
					z2(e.survey.cards, e.state, e.audienceContext),
				isLastCard: ({ context: e }) =>
					T2(e.survey.cards, e.state, e.audienceContext),
				isMessageCard: ({ context: e }) => E2(e.survey.cards, e.state),
				isPopup: ({ context: e }) => e.survey.renderType === "Popup",
				isInline: ({ context: e }) => e.survey.renderType === "Inline",
				isMinimized: ({ context: e }) => e.state.state === "Minimized",
				wasPreviouslyVisible: ({ context: e }) => e.state.state === "ShowCard",
				cookieConsented: ({ context: e }) => e.cookieConsent,
			},
		}).createMachine({
			id: "Capture",
			context: ({ input: e }) => A2(e),
			on: {
				setConsent: [
					{
						target: "#Done",
						actions: [M({ cookieConsent: ({ event: e }) => e.value })],
						guard: bt(["isPopup", ({ event: e }) => e.value === !1]),
					},
					{ actions: M({ cookieConsent: ({ event: e }) => e.value }) },
				],
				setUrl: { actions: M({ url: ({ event: e }) => e.url }) },
				updateSurvey: { actions: M({ survey: ({ event: e }) => e.survey }) },
				setLanguage: {
					actions: [
						M({
							language: ({ event: e }) => e.language,
							audienceContext: ({ context: e, event: t }) => ({
								...e.audienceContext,
								language: t.language,
							}),
						}),
						On(({ context: e, event: t, enqueue: r }) => {
							e.survey.renderType !== "App" &&
								e.survey.popupTrigger !== "Manual" &&
								r(ol({ type: "setLanguage", language: t.language }));
						}),
					],
				},
				setTraits: {
					actions: M({
						audienceContext: ({ context: e, event: t }) => ({
							...e.audienceContext,
							traits:
								t.mode === "replace"
									? t.traits
									: { ...e.audienceContext.traits, ...t.traits },
						}),
					}),
				},
				reject: { target: "#Rejected", actions: "diagnoseExplicitReject" },
			},
			initial: "Validating",
			states: {
				Entry: {
					on: {
						setConsent: [{ target: "Validating", guard: "cookieConsented" }],
					},
					always: [{ target: "Validating", guard: "cookieConsented" }],
				},
				Validating: {
					always: [
						{ target: "#Minimized", guard: "isMinimized" },
						{ target: "Running", guard: "wasPreviouslyVisible" },
						{ target: "Running" },
					],
				},
				Running: {
					initial: "ShowCard",
					states: {
						ShowCard: {
							entry: ["setShowCard", "storeCookieState"],
							always: {
								guard: bt([
									"usesAcceptedAnswers",
									"isLastCard",
									"isMessageCard",
									({ context: e }) => e.state.history.length > 0,
								]),
								target: "Confirming",
							},
							after: {
								500: {
									guard: bt(["isInline", "isLastCard", "isMessageCard"]),
									actions: "clearCookieState",
								},
								autoClose: {
									guard: bt([
										({ context: e }) =>
											e.survey.renderType === "Popup" ||
											e.survey.renderType === "App",
										"isLastCard",
										"isMessageCard",
										({ context: e }) =>
											typeof e.survey.autoCloseAfter == "number" &&
											e.survey.autoCloseAfter > 0,
									]),
									target: "#Done",
								},
							},
							on: {
								minimize: {
									target: "Minimized",
									actions: ["setMinimized", "storeCookieState"],
								},
								goBack: { target: "GoBack" },
								completeSurvey: {
									target: "#Done",
									guard: jr("usesAcceptedAnswers"),
								},
								submit: [
									{
										guard: bt([
											"usesAcceptedAnswers",
											jr("submittedCurrentCard"),
										]),
										actions: "diagnoseCurrentCardMissing",
									},
									{
										guard: bt([
											"usesAcceptedAnswers",
											"hasEmptyValue",
											({ context: e }) => {
												var t;
												return (
													((t = e.survey.cards.find(
														(r) => r.order === e.state.currentCard,
													)) == null
														? void 0
														: t.isRequired) === !0
												);
											},
										]),
									},
									{ target: "GoToNextCard", guard: "isMessageCard" },
									{
										target: "GoToNextCard",
										guard: bt([
											"usesAcceptedAnswers",
											"hasEmptyValue",
											jr("isExplicitOrdinaryClear"),
										]),
									},
									{
										target: "GoToNextCard",
										guard: bt(["hasEmptyValue", jr("isExplicitOrdinaryClear")]),
										actions: ["setCardValue", "storeCookieState"],
									},
									{
										target: "GoToNextCard",
										guard: jr("submittedCardExists"),
										actions: "diagnoseCurrentCardMissing",
									},
									{
										target: "SaveAppAnswer",
										guard: "usesAcceptedAnswers",
										actions: "prepareAnswer",
									},
									{
										target: "SubmitCard",
										actions: [
											"setCardValue",
											"storeCookieState",
											Oe(({ event: e, context: t }) => R2(t, e)),
										],
									},
								],
							},
						},
						Confirming: {
							tags: ["acceptedCompletion"],
							after: {
								autoClose: {
									guard: ({ context: e }) =>
										typeof e.survey.autoCloseAfter == "number" &&
										e.survey.autoCloseAfter > 0,
									target: "#Done",
								},
							},
							on: {
								reject: { target: "#Done" },
								completeSurvey: { target: "#Done" },
								submit: { guard: "submittedCurrentCard", target: "#Done" },
								goBack: {},
							},
						},
						GoToNextCard: {
							always: [
								{
									guard: bt([
										jr("usesAcceptedAnswers"),
										"nextCardStartsMinimized",
									]),
									target: "Minimized",
									actions: ["setNextCards", "setMinimized", "storeCookieState"],
								},
								{
									guard: "hasNextCard",
									target: "ShowCard",
									actions: ["setNextCards", "storeCookieState"],
								},
								{ target: "#Done" },
							],
						},
						GoBack: {
							entry: ["setPrevCard", "storeCookieState"],
							always: { target: "ShowCard" },
						},
						SaveAppAnswer: {
							tags: ["saving"],
							on: { setLanguage: {} },
							entry: M({
								saveAttempts: ({ context: e }) => e.saveAttempts + 1,
							}),
							invoke: {
								src: "postAcceptedAnswer",
								input: ({ context: e }) => e.pendingAnswer,
								onDone: {
									target: "GoToNextCard",
									actions: [
										"acceptAnswer",
										Oe(({ context: e }) => ({
											type: "answerAccepted",
											cardId: e.pendingAnswer.event.cardId,
										})),
										M({ pendingAnswer: void 0, saveError: void 0 }),
									],
								},
								onError: [
									{
										guard: ({ context: e, event: t }) =>
											t.error instanceof sn &&
											t.error.retryable &&
											e.saveAttempts < _2,
										target: "WaitToRetryAnswer",
									},
									{
										target: "SaveFailed",
										actions: M({
											saveError: ({ event: e }) =>
												e.error instanceof sn ? e.error.code : "save_failed",
										}),
									},
								],
							},
						},
						WaitToRetryAnswer: {
							tags: ["saving"],
							on: { setLanguage: {} },
							after: { saveRetry: { target: "SaveAppAnswer" } },
						},
						SaveFailed: {
							tags: ["saveFailed"],
							on: {
								setLanguage: {},
								retrySave: {
									target: "SaveAppAnswer",
									actions: M({ saveAttempts: 0, saveError: void 0 }),
								},
							},
						},
						SubmitCard: {
							invoke: {
								src: "postCardValue",
								input: ({ context: e, event: t }) => {
									Ft(t, "submit");
									const r = e.survey.cards.find((n) => n.id === t.cardId);
									if (!r)
										throw (
											(nn({
												apiHost: e.apiHost,
												event: "current_card_missing",
												slug: e.survey.fullSlug,
												surveyId: e.survey.id,
												sessionId: e.sessionId,
												visitorId: e.visitorId,
												cardId: t.cardId,
												url: e.url,
											}),
											new Error("No card found"))
										);
									return {
										surveyId: e.survey.id,
										sessionId: e.sessionId,
										visitorId: e.visitorId,
										apiHost: e.apiHost,
										cardId: t.cardId,
										cardType: r.type,
										cardOrder: r.order,
										surveyRevision: e.survey.revision,
										languageCode: e.language,
										value: t.value,
									};
								},
								onError: { target: "GoToNextCard" },
								onDone: { target: "GoToNextCard" },
							},
						},
						Minimized: {
							id: "Minimized",
							on: { maximize: { target: "ShowCard" } },
						},
					},
				},
				Rejected: {
					id: "Rejected",
					type: "final",
					entry: ["clearCookieState", M({ output: { type: "rejected" } })],
				},
				Done: {
					id: "Done",
					type: "final",
					entry: ["clearCookieState", M({ output: { type: "completed" } })],
				},
			},
			output: ({ context: e }) => e.output,
		}),
		dg = (e) => {
			var t, r, n;
			return e.surveyAlreadyCaptured ||
				(e.testMode &&
					e.selectedSurvey &&
					(r =
						(t = e.surveyOverrides) == null ? void 0 : t[e.selectedSurvey]) !=
						null &&
					r.only)
				? 0
				: (((n = e.fullSurvey) == null ? void 0 : n.initialDelay) ?? 0);
		},
		vr = (e, t, r) => {
			var n;
			return yr({
				savedLanguage: t,
				browserLanguage: r,
				surveyDefault: ((n = e.language) == null ? void 0 : n.code) || "en",
				enabledLanguages: ai(e),
			});
		};
	function N2(e, t) {
		return (t ? e : $m(e)).split("/").filter(Boolean).length;
	}
	function pg(e, t) {
		return !e || !t
			? +!!e - +!!t
			: Number(e.exact) - Number(t.exact) ||
					e.depth - t.depth ||
					Number(e.literal) - Number(t.literal);
	}
	function D2(e, t, r) {
		let n = null;
		for (const o of t) {
			if (!o.path || !ig(o, e, !1, r)) continue;
			const i = !o.isRegex,
				s = {
					exact: i && !o.applyBelow,
					depth: o.isRegex && o.regexSyntax === "standard" ? 0 : N2(o.path, !i),
					literal: i,
				};
			pg(s, n) > 0 && (n = s);
		}
		return n;
	}
	const j2 = ["Selected", "Capture", "Completed", "Rejected", "NotSelected"];
	function B2(e) {
		const t = {
			version: 1,
			org: e.org,
			url: e.url,
			device: e.device,
			traits: { ...e.traits },
			skyraState: { visitorId: e.cookieState._id, surveys: F2(e.cookieState) },
		};
		return (
			e.htmlLang && (t.language = e.htmlLang),
			e.locale && (t.locale = e.locale),
			e.timeZone && (t.timeZone = e.timeZone),
			e.referrer && (t.referrer = e.referrer),
			e.clientNow && (t.clientNow = e.clientNow),
			t
		);
	}
	function U2(e) {
		return typeof e == "string" && j2.includes(e);
	}
	function F2(e) {
		const t = {};
		for (const [r, n] of Object.entries(e))
			r === "_id" ||
				r === "_l" ||
				!n ||
				typeof n != "object" ||
				!U2(n.state) ||
				(t[r] = {
					state: n.state,
					...(n.lastSync && { lastSync: n.lastSync }),
					...(n.sessionId && { sessionId: n.sessionId }),
				});
		return t;
	}
	const so = (e) => (e == null ? void 0 : e.channel) === "app",
		ln = (e) => {
			var t;
			return (
				((t = e.organisation) == null ? void 0 : t.decisionApi) === !0 &&
				!!e.decisionHost &&
				!e.testMode &&
				!Object.values(e.surveyOverrides ?? {}).some((r) =>
					r == null ? void 0 : r.only,
				)
			);
		},
		ea = (e) =>
			B2({
				org: e.org,
				url: so(e.traits) ? null : e.url,
				device: ht(),
				htmlLang:
					typeof document > "u" ? void 0 : document.documentElement.lang,
				locale: e.locale,
				timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
				referrer: typeof document > "u" ? void 0 : document.referrer,
				traits: e.traits,
				cookieState: e.cookieState,
				clientNow: Date.now(),
			}),
		fg = (e, t) => {
			var n;
			const r = (n = t.popup) == null ? void 0 : n.slug;
			return r ? e.surveys.find((o) => o.fullSlug === r) : void 0;
		},
		H2 = 3600 * 1e3,
		V2 = (e, t, r = Date.now()) => {
			var i;
			const n = (i = t.popup) == null ? void 0 : i.slug,
				o = n ? e.cookieState[n] : void 0;
			return (o == null ? void 0 : o.state) === "Capture"
				? !0
				: (o == null ? void 0 : o.state) !== "Selected"
					? !1
					: !o.lastSync || r - o.lastSync < H2;
		},
		hg = (e, t) => {
			var n, o;
			const r = fg(e, t);
			return r
				? {
						selectedSurvey: r.fullSlug,
						surveyAlreadyCaptured:
							((n = e.cookieState[r.fullSlug]) == null ? void 0 : n.state) ===
							"Capture",
						resolvedLanguage:
							((o = t.popup) == null ? void 0 : o.language) ?? null,
						eligibleSurveys: e.eligibleSurveys.includes(r)
							? e.eligibleSurveys
							: [...e.eligibleSurveys, r],
						requestedSurvey: void 0,
					}
				: {};
		},
		Z2 = 2166136261,
		mg = 16777619,
		q2 = new TextEncoder();
	function W2(...e) {
		let t = Z2;
		return (
			e.forEach((r, n) => {
				n > 0 && (t = Math.imul(t, mg));
				for (const o of q2.encode(r)) t = Math.imul(t ^ o, mg);
			}),
			(t ^= t >>> 16),
			(t = Math.imul(t, 2246822507)),
			(t ^= t >>> 13),
			(t = Math.imul(t, 3266489909)),
			(t ^= t >>> 16),
			t >>> 0
		);
	}
	const gg = new Set(),
		K2 = (e) => W2(e, "decision-diagnostics") % 10 === 0;
	function ao(e, t) {
		gg.has(t) ||
			!K2(e.visitorId) ||
			(gg.add(t),
			nn({
				apiHost: e.apiHost,
				event: "decision_fallback",
				reason: t,
				org: e.org,
				visitorId: e.visitorId,
				url: e.url,
			}));
	}
	const J2 = (e) =>
			e.selectedSurvey ? e.cookieState[e.selectedSurvey] : void 0,
		di = (e, t) => {
			if (t.type === "reconcile" && t.interactionChanged) return !0;
			const r = J2(e);
			return (
				!!e.sessionId &&
				!!r &&
				(r.state === "Completed" ||
					r.state === "Rejected" ||
					r.state === "NotSelected")
			);
		},
		G2 = (e) => e.eligibleSurveys.some((t) => t.fullSlug === e.selectedSurvey),
		yg = (e, t) => {
			var n;
			const r = (n = e.rejectedDraws) == null ? void 0 : n[t.fullSlug];
			return r !== void 0 && ((t.minTimeForRetrigger ?? 0) <= 0 || !Iu(t, r));
		},
		Y2 = Hr({
			actors: {
				checkCookieSupport: KE,
				loadFullSurveys: zu,
				sessionInit: o2,
				renderSurvey: qm,
				canRenderSurvey: WE,
				sleepActor: Le(
					({ input: e }) => new Promise((t) => setTimeout(t, e.delay)),
				),
				requestDecision: Le(({ input: e }) => e.round.answer(e)),
				selectionDecision: nl(({ input: e, sendBack: t }) => {
					let r = !0;
					return (
						e.round.answer(e).then((n) => {
							r && t({ type: "selectionDecided", result: n });
						}),
						() => {
							r = !1;
						}
					);
				}),
				checkCaptureRate: Le(
					({ input: e }) =>
						new Promise((t) => {
							const r = e.rate > 0 ? e.rate / 100 : 0,
								n = e.capture || Math.random() < r;
							t({ selected: n });
						}),
				),
			},
			guards: {
				usesDecisionApi: ({ context: e }) => ln(e),
				decisionHostMissing: ({ context: e }) => {
					var t;
					return (
						((t = e.organisation) == null ? void 0 : t.decisionApi) === !0 &&
						!e.decisionHost
					);
				},
				selectedDrawLostForVisit: ({ context: e }) => {
					const t = e.eligibleSurveys.find(
						(r) => r.fullSlug === e.selectedSurvey,
					);
					return !!t && yg(e, t);
				},
				selectedInteractionContinues: ({ context: e, event: t }) =>
					di(e, t)
						? !1
						: ln(e)
							? t.type !== "reconcile" && !e.selectionCheckPending
							: G2(e),
				selectionAwaitsDecision: ({ context: e, event: t }) =>
					ln(e) && !di(e, t),
				selectionCheckSettled: ({ context: e, event: t }) =>
					!e.selectionCheckPending || di(e, t),
				selectionDecisionAborted: ({ context: e, event: t }) =>
					t.type === "selectionDecided" &&
					!t.result.ok &&
					t.result.reason === "aborted" &&
					!di(e, t),
				decisionKeepsSelection: ({ context: e, event: t }) => {
					var r;
					return t.type !== "selectionDecided" || di(e, t)
						? !1
						: t.result.ok &&
								((r = t.result.response.popup) == null ? void 0 : r.slug) ===
									e.selectedSurvey;
				},
			},
			actions: {
				updateReloadContext: M(({ context: e, event: t }) => {
					if (t.type !== "reload") return {};
					const r = t.language ?? e.language,
						n =
							e.fullSurvey ??
							e.surveys.find((o) => o.fullSlug === e.selectedSurvey);
					return {
						url: t.url,
						cookieState: t.cookieState ?? e.cookieState,
						rejectedDraws:
							t.rejectedDraws ??
							(new URL(e.url).pathname === new URL(t.url).pathname
								? e.rejectedDraws
								: {}),
						language: r,
						resolvedLanguage: n ? vr(n, r, e.locale) : null,
					};
				}),
				clearSelection: M({
					selectedSurvey: null,
					surveyAlreadyCaptured: !1,
					fullSurvey: null,
					sessionId: null,
					resolvedLanguage: null,
					error: void 0,
				}),
				removePendingElement: ({ context: e }) => {
					e.selectedSurvey && Ys(e.selectedSurvey);
				},
				rememberInitializedSession: M(({ context: e }) => {
					if (!e.selectedSurvey || !e.sessionId) return {};
					const t = e.cookieState[e.selectedSurvey];
					return (t == null ? void 0 : t.state) === "Completed" ||
						(t == null ? void 0 : t.state) === "Rejected" ||
						(t == null ? void 0 : t.state) === "NotSelected"
						? {}
						: {
								cookieState: {
									...e.cookieState,
									[e.selectedSurvey]: {
										...t,
										state:
											(t == null ? void 0 : t.state) === "Capture"
												? "Capture"
												: "Selected",
										sessionId: e.sessionId,
									},
								},
							};
				}),
				updateTraits: M(({ context: e, event: t }) =>
					t.type !== "setTraits"
						? {}
						: {
								traits:
									t.mode === "replace"
										? t.traits
										: { ...e.traits, ...t.traits },
							},
				),
				filterEligibleSurveys: M(({ context: e }) => {
					var n;
					const t =
						(n = Object.entries(e.surveyOverrides || {}).find(([, o]) =>
							o == null ? void 0 : o.only,
						)) == null
							? void 0
							: n[0];
					if (t) {
						const o = e.surveys.find((i) => i.fullSlug === t);
						return { eligibleSurveys: o ? [o] : [] };
					}
					return {
						eligibleSurveys: e.surveys.filter((o) => {
							var u;
							const i = (u = e.cookieState) == null ? void 0 : u[o.fullSlug],
								s = li({
									traits: e.traits,
									language: vr(o, e.language, e.locale),
									locale: e.locale,
								}),
								a = o.urlRules && o.urlRules.length > 0,
								l = Ou(o);
							if (!a && !l) return !1;
							if (!l && a && o.urlRules) {
								const d =
									(i == null ? void 0 : i.state) === "Capture"
										? "Follow"
										: "Trigger";
								if (!Lu(e.url, d, o.urlRules)) return !1;
							}
							return (l &&
								!ui({
									urlString: e.url,
									surveyStarted: (i == null ? void 0 : i.state) === "Capture",
									showRules: o.showRules || [],
									followRules: o.followRules || [],
									hideRules: o.hideRules || [],
									device: ht(),
									isInline: !1,
								})) ||
								!sl(o.audienceRules, s, o.audienceRuleMode)
								? !1
								: i
									? i.state === "Completed"
										? Hm(o, i.lastSync)
										: i.state === "Rejected" || i.state === "NotSelected"
											? Iu(o, i.lastSync)
											: i.state === "Capture" || i.state === "Selected"
									: !0;
						}),
					};
				}),
				selectFirstEligibleSurvey: M(({ context: e }) => {
					var s;
					const t = e.eligibleSurveys.find((a) => {
						var u;
						const l = (u = e.cookieState) == null ? void 0 : u[a.fullSlug];
						return (l == null ? void 0 : l.state) === "Capture";
					});
					if (t)
						return {
							selectedSurvey: t.fullSlug,
							resolvedLanguage: vr(t, e.language, e.locale),
							surveyAlreadyCaptured: !0,
						};
					let r = !1;
					if (e.requestedSurvey) {
						const a = e.eligibleSurveys.find(
							(l) => l.fullSlug === e.requestedSurvey,
						);
						if (a)
							return {
								selectedSurvey: a.fullSlug,
								resolvedLanguage: vr(a, e.language, e.locale),
								requestedSurvey: void 0,
							};
						r = !0;
					}
					const n = ht(),
						o = e.eligibleSurveys
							.filter((a) => !yg(e, a))
							.map((a) => ({
								survey: a,
								specificity: D2(e.url, a.showRules || [], n),
							}));
					o.sort(
						(a, l) =>
							l.survey.priorityScore - a.survey.priorityScore ||
							pg(l.specificity, a.specificity) ||
							+l.survey.updatedAt - +a.survey.updatedAt,
					);
					const i = (s = o[0]) == null ? void 0 : s.survey;
					return {
						selectedSurvey: (i == null ? void 0 : i.fullSlug) || null,
						resolvedLanguage: i ? vr(i, e.language, e.locale) : null,
						...(r && { requestedSurvey: void 0 }),
					};
				}),
				rememberSelection: M(({ context: e }) =>
					e.selectedSurvey
						? {
								cookieState: {
									...e.cookieState,
									[e.selectedSurvey]: {
										state: "Selected",
										lastSync: Date.now(),
									},
								},
							}
						: {},
				),
				rememberLostDraw: M(({ context: e }) => ({
					rejectedDraws: e.selectedSurvey
						? { ...e.rejectedDraws, [e.selectedSurvey]: Date.now() }
						: e.rejectedDraws,
				})),
				checkSelectionWithDecision: On(({ context: e, enqueue: t }) => {
					t.stopChild("selectionDecision"),
						t.spawnChild("selectionDecision", {
							id: "selectionDecision",
							input: {
								round: e.decisionRound,
								decisionHost: e.decisionHost ?? "",
								request: ea(e),
							},
						}),
						t.assign({ selectionCheckPending: !0 });
				}),
				stopSelectionCheck: On(({ context: e, enqueue: t }) => {
					e.selectionCheckPending &&
						(t.stopChild("selectionDecision"),
						t.assign({ selectionCheckPending: !1 }));
				}),
				reportSelectionDecisionFailure: ({ context: e, event: t }) => {
					t.type === "selectionDecided" &&
						!t.result.ok &&
						t.result.reason !== "aborted" &&
						ao(e, t.result.reason);
				},
				postDecisionFallbackDiagnostic: ({ context: e }, t) => {
					ao(e, t.reason);
				},
				emitSurveySelected: Oe(({ context: e }) => {
					if (!e.selectedSurvey) throw new Error("No survey selected");
					return { type: "surveySelected", slug: e.selectedSurvey };
				}),
				postPreflightDiagnostic: ({ context: e, event: t }) => {
					if (!("output" in t)) return;
					const r = t.output;
					if (r.canRender) return;
					const n = e.selectedSurvey;
					if (!n) return;
					const o = e.surveys.find((i) => i.fullSlug === n);
					Wm({
						apiHost: e.apiHost,
						org: e.org,
						slug: n,
						surveyId: o == null ? void 0 : o.id,
						visitorId: e.visitorId,
						reason: r.reason,
						url: e.url,
					});
				},
				postRenderReturnedFalseDiagnostic: ({ context: e }) => {
					var r;
					const t = e.selectedSurvey;
					t &&
						Wm({
							apiHost: e.apiHost,
							org: e.org,
							slug: t,
							surveyId: (r = e.fullSurvey) == null ? void 0 : r.id,
							visitorId: e.visitorId,
							sessionId: e.sessionId ?? void 0,
							reason: "render_returned_false",
							url: e.url,
						});
				},
				postMissingFullSurveyDiagnostic: ({ context: e }) => {
					const t = e.selectedSurvey;
					if (!t) return;
					const r = e.surveys.find((n) => n.fullSlug === t);
					nn({
						apiHost: e.apiHost,
						event: "selected_survey_missing_full_survey",
						org: e.org,
						slug: t,
						surveyId: r == null ? void 0 : r.id,
						visitorId: e.visitorId,
						url: e.url,
					});
				},
			},
		});
	function X2(e) {
		var c, f, p;
		if (e.eligibleSurveys.length === 0) return !1;
		const t = Date.now(),
			r = e.eligibleSurveys.filter((h) => {
				var g;
				const m = (g = e.cookieState) == null ? void 0 : g[h.fullSlug];
				return !m || m.state === "Capture" || m.state === "Selected";
			}),
			n = r
				.map((h) => h.minTimeForRetake)
				.filter((h) => h !== null)
				.map((h) => h * 1e3),
			o =
				(((c = e.organisation) == null ? void 0 : c.completionTimeout) ??
					14400) * 1e3,
			i =
				(((f = e.organisation) == null ? void 0 : f.rejectionTimeout) ??
					28800) * 1e3,
			s = n.length > 0 ? Math.min(...n, o) : o,
			a = r
				.map((h) => h.minTimeForRetrigger)
				.filter((h) => h !== null)
				.map((h) => h * 1e3),
			l = a.length > 0 ? Math.min(...a, i) : i;
		let u = null,
			d = null;
		for (const h of e.surveys) {
			const m = (p = e.cookieState) == null ? void 0 : p[h.fullSlug];
			m &&
				m.lastSync &&
				h.renderType !== "Inline" &&
				(m.state === "Completed" && (u = Math.max(u ?? 0, m.lastSync)),
				m.state === "Rejected" && (d = Math.max(d ?? 0, m.lastSync)));
		}
		return !((u && t - u < s) || (d && t - d < l));
	}
	const vg = Y2.createMachine({
		id: "popupCoordinator",
		context: ({ input: e }) => ({
			...e,
			surveys: e.surveys.filter((t) => t.renderType === "Popup"),
			eligibleSurveys: [],
			selectedSurvey: null,
			surveyAlreadyCaptured: !1,
			fullSurvey: null,
			resolvedLanguage: null,
			sessionId: null,
			decisionRound: e.decisionRound ?? ng(),
			selectionCheckPending: !1,
		}),
		initial: "Init",
		on: {
			reload: {
				actions: [
					Fr(({ context: e, event: t }) => ({
						type: "reconcile",
						interactionChanged:
							!!e.selectedSurvey &&
							!!t.cookieState &&
							h2(e.cookieState, t.cookieState, e.selectedSurvey),
					})),
					"updateReloadContext",
					"filterEligibleSurveys",
				],
			},
			syncCookieState: {
				actions: M({
					cookieState: ({ event: e }) => e.cookieState,
					rejectedDraws: ({ context: e, event: t }) =>
						t.rejectedDraws ?? e.rejectedDraws,
				}),
			},
			reconcile: { target: ".FilterEligible", actions: "clearSelection" },
			startSurvey: {
				actions: M({ requestedSurvey: ({ event: e }) => e.slug }),
			},
			setTraits: { actions: "updateTraits" },
			setConsent: [
				{
					target: ".NoConsent",
					guard: ({ event: e }) => e.value === !1,
					actions: M({ consent: ({ event: e }) => e.value }),
				},
				{ actions: M({ consent: ({ event: e }) => e.value }) },
			],
		},
		states: {
			Init: {
				description: "Check if we have consent",
				always: [
					{
						target: "CheckCookieSupport",
						guard: ({ context: e }) => e.consent,
					},
					{ target: "NoConsent" },
				],
			},
			NoConsent: {
				description: "Waiting for cookie consent",
				on: {
					reconcile: {},
					setConsent: {
						target: "CheckCookieSupport",
						guard: ({ event: e }) => e.value === !0,
						actions: M({ consent: ({ event: e }) => e.value }),
					},
				},
			},
			CheckCookieSupport: {
				description: "Verify cookies work",
				on: { reconcile: {} },
				invoke: {
					src: "checkCookieSupport",
					input: ({ context: e }) => ({ consent: e.consent }),
					onDone: { target: "FilterEligible" },
					onError: {
						target: "Failed",
						actions: M({ error: ({ event: e }) => e.error }),
					},
				},
			},
			FilterEligible: {
				description: "Apply retake/retrigger/spam rules",
				entry: ["stopSelectionCheck", "filterEligibleSurveys"],
				always: [
					{ guard: "usesDecisionApi", target: "RemoteDecision" },
					{
						guard: "decisionHostMissing",
						target: "LocalDecision",
						actions: {
							type: "postDecisionFallbackDiagnostic",
							params: { reason: "no_host" },
						},
					},
					{ target: "LocalDecision" },
				],
			},
			RemoteDecision: {
				description:
					"Ask the decision service which surveys to show; show nothing when it cannot answer",
				on: {
					setTraits: { target: "FilterEligible", actions: "updateTraits" },
				},
				invoke: {
					src: "requestDecision",
					input: ({ context: e }) => ({
						round: e.decisionRound,
						decisionHost: e.decisionHost ?? "",
						request: ea(e),
					}),
					onDone: [
						{
							guard: ({ event: e }) =>
								!e.output.ok && e.output.reason === "aborted",
							target: "FilterEligible",
						},
						{
							guard: ({ event: e }) => !e.output.ok,
							target: "Idle",
							actions: [
								({ context: e, event: t }) => {
									t.output.ok || ao(e, t.output.reason);
								},
								M({ requestedSurvey: void 0 }),
							],
						},
						{
							guard: ({ event: e }) => e.output.ok && !e.output.response.popup,
							target: "Idle",
							actions: M({ requestedSurvey: void 0 }),
						},
						{
							guard: ({ context: e, event: t }) =>
								t.output.ok &&
								!!t.output.response.popup &&
								!fg(e, t.output.response),
							target: "Idle",
							actions: [
								{
									type: "postDecisionFallbackDiagnostic",
									params: { reason: "unknown_survey" },
								},
								M({ requestedSurvey: void 0 }),
							],
						},
						{
							guard: ({ context: e, event: t }) =>
								t.output.ok && V2(e, t.output.response),
							target: "LoadAndInit",
							actions: M(({ context: e, event: t }) =>
								t.output.ok ? hg(e, t.output.response) : {},
							),
						},
						{
							target: "LoadAndInit",
							actions: [
								M(({ context: e, event: t }) =>
									t.output.ok ? hg(e, t.output.response) : {},
								),
								"rememberSelection",
								"emitSurveySelected",
							],
						},
					],
					onError: {
						target: "Idle",
						actions: {
							type: "postDecisionFallbackDiagnostic",
							params: { reason: "actor_error" },
						},
					},
				},
			},
			LocalDecision: {
				description:
					"Decide in the browser: pause after a recent answer, otherwise pick a survey",
				always: [
					{ target: "SelectSurvey", guard: ({ context: e }) => X2(e) },
					{ target: "Idle" },
				],
			},
			SelectSurvey: {
				description: "Pick active/requested/first eligible",
				entry: ["selectFirstEligibleSurvey"],
				always: [
					{
						target: "LoadAndInit",
						guard: ({ context: e }) => {
							var t;
							return (
								e.selectedSurvey !== null &&
								(e.surveyAlreadyCaptured ||
									((t = e.cookieState[e.selectedSurvey]) == null
										? void 0
										: t.state) === "Selected")
							);
						},
					},
					{ guard: "selectedDrawLostForVisit", target: "Idle" },
					{
						target: "CheckCaptureRate",
						guard: ({ context: e }) => e.selectedSurvey !== null,
					},
					{ target: "Idle" },
				],
			},
			CheckCaptureRate: {
				description: "Random selection based on capturePercent",
				on: {
					reconcile: [
						{ guard: "selectedInteractionContinues" },
						{
							guard: "selectionAwaitsDecision",
							actions: "checkSelectionWithDecision",
						},
						{ target: "FilterEligible", actions: "clearSelection" },
					],
					selectionDecided: [
						{
							guard: "selectionDecisionAborted",
							actions: "checkSelectionWithDecision",
						},
						{
							guard: "decisionKeepsSelection",
							actions: ["reportSelectionDecisionFailure", "stopSelectionCheck"],
						},
						{
							target: "FilterEligible",
							actions: ["reportSelectionDecisionFailure", "clearSelection"],
						},
					],
				},
				invoke: {
					src: "checkCaptureRate",
					input: ({ context: e }) => {
						const t = e.selectedSurvey,
							r = e.surveys.find((n) => n.fullSlug === t);
						if (!r) throw new Error("No survey selected");
						return { capture: e.testMode, rate: r.capturePercent };
					},
					onDone: [
						{
							target: "LoadAndInit",
							guard: ({ event: e }) => e.output.selected === !0,
							actions: ["rememberSelection", "emitSurveySelected"],
						},
						{
							target: "SelectSurvey",
							actions: [
								"rememberLostDraw",
								Oe(({ context: e }) => {
									const t = e.selectedSurvey;
									if (!t)
										throw new Error(
											"Invalid state: selectedSurvey is required for surveyNotSelected event",
										);
									return { type: "surveyNotSelected", slug: t };
								}),
							],
						},
					],
				},
			},
			LoadAndInit: {
				description: "Load full survey + initialize session",
				on: {
					reconcile: [
						{ guard: "selectedInteractionContinues" },
						{
							guard: "selectionAwaitsDecision",
							actions: "checkSelectionWithDecision",
						},
						{ target: "FilterEligible", actions: "clearSelection" },
					],
					selectionDecided: [
						{
							guard: "selectionDecisionAborted",
							actions: "checkSelectionWithDecision",
						},
						{
							guard: "decisionKeepsSelection",
							actions: ["reportSelectionDecisionFailure", "stopSelectionCheck"],
						},
						{
							target: "FilterEligible",
							actions: ["reportSelectionDecisionFailure", "clearSelection"],
						},
					],
				},
				initial: "LoadFullSurvey",
				states: {
					LoadFullSurvey: {
						description: "Fetch full survey definition",
						invoke: {
							src: "loadFullSurveys",
							input: ({ context: e }) => {
								const t = e.selectedSurvey;
								if (!t)
									throw new Error(
										"Invalid state: selectedSurvey is required for LoadFullSurvey",
									);
								return {
									orgSlug: e.org,
									slugs: [t],
									apiHost: e.apiHost,
									testMode: e.testMode,
								};
							},
							onDone: [
								{
									target: "CheckRenderTarget",
									guard: ({ event: e }) => !!e.output[0],
									actions: M({
										fullSurvey: ({ event: e }) => e.output[0] || null,
										resolvedLanguage: ({ context: e, event: t }) => {
											const r = t.output[0];
											return r ? vr(r, e.language, e.locale) : null;
										},
									}),
								},
								{
									target: "#popupCoordinator.Idle",
									actions: "postMissingFullSurveyDiagnostic",
								},
							],
							onError: {
								target: "#popupCoordinator.Idle",
								actions: M({ error: ({ event: e }) => e.error }),
							},
						},
					},
					CheckRenderTarget: {
						description:
							"Check that the popup can be injected before recording an impression",
						invoke: {
							src: "canRenderSurvey",
							input: ({ context: e }) => {
								const t = e.selectedSurvey;
								if (!t)
									throw new Error(
										"Invalid state: selectedSurvey is required for CheckRenderTarget",
									);
								const r = e.surveys.find((n) => n.fullSlug === t);
								if (!r) throw new Error("No survey found for slug: " + t);
								return { survey: r, selector: e.selector };
							},
							onDone: [
								{
									target: "InitialDelay",
									guard: ({ event: e }) => e.output.canRender,
								},
								{
									target: "#popupCoordinator.Idle",
									actions: "postPreflightDiagnostic",
								},
							],
							onError: {
								target: "#popupCoordinator.Idle",
								actions: M({ error: ({ event: e }) => e.error }),
							},
						},
					},
					InitialDelay: {
						description:
							"Wait until the popup is allowed to appear before recording an impression",
						always: {
							target: "SessionInit",
							guard: ({ context: e }) => dg(e) <= 0,
						},
						invoke: {
							src: "sleepActor",
							input: ({ context: e }) => ({ delay: dg(e) }),
							onDone: { target: "SessionInit" },
						},
					},
					SessionInit: {
						description: "Initialize session with API",
						invoke: {
							src: "sessionInit",
							input: ({ context: e }) => {
								var o;
								const t = e.selectedSurvey;
								if (!t)
									throw new Error(
										"Invalid state: selectedSurvey is required for SessionInit",
									);
								const r = e.surveys.find((i) => i.fullSlug === t);
								if (!r) throw new Error("No survey found for slug: " + t);
								const n = (o = e.cookieState) == null ? void 0 : o[r.fullSlug];
								return [
									{
										apiHost: e.apiHost,
										surveyId: r.id,
										visitorId: e.visitorId,
										sessionId: n == null ? void 0 : n.sessionId,
										slug: r.fullSlug,
										traits: e.traits,
										ua:
											typeof navigator < "u"
												? navigator.userAgent
												: "test-agent",
										screenSize:
											typeof window < "u"
												? [window.screen.width, window.screen.height]
												: [1920, 1080],
										pixelRatio:
											typeof window < "u" ? window.devicePixelRatio : 1,
										languageCode: e.resolvedLanguage ?? void 0,
										sessionRegistry: e.sessionRegistry,
									},
								];
							},
							onDone: {
								target: "SessionInitialized",
								actions: [
									M({
										sessionId: ({ event: e }) => {
											var t;
											return (
												((t = e.output[0]) == null ? void 0 : t.sessionId) ||
												null
											);
										},
									}),
									"rememberInitializedSession",
								],
							},
							onError: {
								target: "#popupCoordinator.Idle",
								actions: M({ error: ({ event: e }) => e.error }),
							},
						},
					},
					Done: { type: "final" },
					SessionInitialized: {
						always: [
							{ guard: "selectedInteractionContinues", target: "Done" },
							{
								guard: "selectionCheckSettled",
								target: "#popupCoordinator.FilterEligible",
								actions: "clearSelection",
							},
						],
					},
				},
				onDone: "Render",
			},
			Render: {
				description: "Inject survey DOM element",
				on: {
					reconcile: [
						{ guard: "selectedInteractionContinues" },
						{
							guard: "selectionAwaitsDecision",
							actions: "checkSelectionWithDecision",
						},
						{
							target: "FilterEligible",
							actions: ["removePendingElement", "clearSelection"],
						},
					],
					selectionDecided: [
						{
							guard: "selectionDecisionAborted",
							actions: "checkSelectionWithDecision",
						},
						{
							guard: "decisionKeepsSelection",
							actions: ["reportSelectionDecisionFailure", "stopSelectionCheck"],
						},
						{
							target: "FilterEligible",
							actions: [
								"reportSelectionDecisionFailure",
								"removePendingElement",
								"clearSelection",
							],
						},
					],
				},
				invoke: {
					src: "renderSurvey",
					input: ({ context: e }) => {
						const t = e.selectedSurvey;
						if (!t)
							throw new Error(
								"Invalid state: selectedSurvey is required for Render",
							);
						const r = e.surveys.find((n) => n.fullSlug === t);
						if (!r) throw new Error("No survey found for slug: " + t);
						return { survey: r, selector: e.selector };
					},
					onDone: [
						{ target: "Done", guard: ({ event: e }) => e.output !== !1 },
						{ target: "Idle", actions: "postRenderReturnedFalseDiagnostic" },
					],
					onError: {
						target: "Failed",
						actions: M({ error: ({ event: e }) => e.error }),
					},
				},
			},
			Done: {
				description: "Survey ready, emit to controller",
				entry: [
					Oe(({ context: e }) => {
						const t = e.selectedSurvey,
							r = e.fullSurvey,
							n = e.sessionId;
						if (!(t && r && n))
							throw new Error(
								"Invalid state: selectedSurvey, fullSurvey, and sessionId are required for readyToCapture",
							);
						return {
							type: "readyToCapture",
							slug: t,
							survey: r,
							sessionId: n,
							language: e.resolvedLanguage ?? vr(r, e.language, e.locale),
						};
					}),
				],
				type: "final",
			},
			Idle: {
				description: "No survey to show",
				on: {
					reconcile: { target: "FilterEligible", actions: "clearSelection" },
					setTraits: { target: "FilterEligible", actions: "updateTraits" },
					startSurvey: [
						{
							guard: "usesDecisionApi",
							target: "FilterEligible",
							actions: M({ requestedSurvey: ({ event: e }) => e.slug }),
						},
						{
							target: "SelectSurvey",
							actions: M({ requestedSurvey: ({ event: e }) => e.slug }),
						},
					],
				},
			},
			Failed: { description: "Error occurred", type: "final" },
		},
	});
	function bg(e) {
		if (!e.decision) throw new Error("No decision round");
		return {
			...e.decision,
			request: { ...e.decision.request, traits: { ...e.traits } },
		};
	}
	function wg(e, t) {
		return e instanceof Error ? e.message : t;
	}
	function kg(e, t) {
		var o, i, s;
		const r =
				typeof window < "u"
					? (i = (o = window.skyra) == null ? void 0 : o.getExplicitLanguage) ==
						null
						? void 0
						: i.call(o, t)
					: void 0,
			n =
				(typeof document < "u" &&
					(document.documentElement.lang ||
						document.documentElement.getAttribute("lang"))) ||
				void 0;
		return yr({
			explicitLanguage: r,
			htmlLang: n,
			browserLanguage: on(),
			surveyDefault: ((s = e.language) == null ? void 0 : s.code) || "en",
			enabledLanguages: ai(e),
		});
	}
	function Q2(e, t, r) {
		var n, o;
		return yr({
			explicitLanguage:
				typeof window < "u"
					? (o = (n = window.skyra) == null ? void 0 : n.getExplicitLanguage) ==
						null
						? void 0
						: o.call(n, t)
					: void 0,
			surveyDefault: r,
			enabledLanguages: ai(e),
		});
	}
	const eA = Hr({
			actors: {
				loadFullSurveys: zu,
				sessionInit: qE,
				answerDecision: Le(({ input: e }) => e.round.answer(e)),
			},
			actions: {
				askDecisionEarly: ({ context: e }) => {
					e.decision && e.decision.round.answer(bg(e));
				},
				emitNoDecision: Oe(({ context: e }) => ({
					type: "inlineInitializationFailed",
					slug: e.slug,
					...(e.instanceId ? { instanceId: e.instanceId } : {}),
					code: "not_eligible",
					message: `Inline survey "${e.slug}" is not shown: the decision service did not answer.`,
				})),
			},
		}).createMachine({
			id: "surveySessionInitializer",
			context: ({ input: e }) => ({
				...e,
				kind: e.kind ?? "inline",
				fullSurvey: null,
				language: null,
				sessionId: null,
			}),
			initial: "LoadFullSurvey",
			entry: "askDecisionEarly",
			on: {
				setTraits: {
					actions: M({
						traits: ({ context: e, event: t }) =>
							t.mode === "replace" ? t.traits : { ...e.traits, ...t.traits },
					}),
				},
			},
			states: {
				LoadFullSurvey: {
					invoke: {
						src: "loadFullSurveys",
						input: ({ context: e }) => ({
							slugs: [e.slug],
							orgSlug: e.org,
							apiHost: e.apiHost,
							testMode: e.testMode,
						}),
						onDone: {
							actions: M({
								fullSurvey: ({ event: e }) => e.output[0],
								language: ({ context: e, event: t }) => {
									const r = t.output[0];
									return r ? kg(r, e.slug) : null;
								},
							}),
							target: "CheckEligibility",
						},
						onError: {
							target: "Failed",
							actions: Oe(({ context: e, event: t }) => ({
								type:
									e.kind === "headless"
										? "headlessInitializationFailed"
										: "inlineInitializationFailed",
								slug: e.slug,
								...(e.instanceId ? { instanceId: e.instanceId } : {}),
								code: "load_failed",
								message: wg(t.error, `Failed to load ${e.kind} survey.`),
								cause: t.error,
							})),
						},
					},
				},
				RemoteDecision: {
					invoke: {
						src: "answerDecision",
						input: ({ context: e }) => bg(e),
						onDone: [
							{
								guard: ({ event: e }) =>
									!e.output.ok && e.output.reason === "aborted",
								target: "RemoteDecision",
								reenter: !0,
							},
							{
								guard: ({ event: e }) => e.output.ok,
								target: "CheckEligibility",
								actions: M(({ context: e, event: t }) => {
									if (!t.output.ok) return {};
									const r = t.output.response.inline,
										n = r.find((o) => o.slug === e.slug);
									return {
										remoteInline: r,
										language:
											n && e.fullSurvey
												? Q2(e.fullSurvey, e.slug, n.language)
												: e.language,
									};
								}),
							},
							{
								target: "Failed",
								actions: [
									({ context: e, event: t }) => {
										t.output.ok || ao(e, t.output.reason);
									},
									"emitNoDecision",
								],
							},
						],
						onError: {
							target: "Failed",
							actions: [
								({ context: e }) => ao(e, "actor_error"),
								"emitNoDecision",
							],
						},
					},
				},
				CheckEligibility: {
					always: [
						{
							guard: ({ context: e }) => {
								var t;
								return (
									!!e.decision &&
									e.remoteInline === void 0 &&
									((t = e.fullSurvey) == null ? void 0 : t.renderType) ===
										"Inline"
								);
							},
							target: "RemoteDecision",
						},
						{
							guard: ({ context: e }) => {
								if (!e.fullSurvey) return !1;
								const t = e.fullSurvey.renderType;
								return t !== "Inline" && t !== "Headless"
									? !1
									: t === "Headless"
										? sl(
												e.fullSurvey.audienceRules,
												li({
													traits: e.traits,
													language: e.language ?? void 0,
												}),
												e.fullSurvey.audienceRuleMode,
											)
										: t === "Inline"
											? e.testMode && e.selectedForTest
												? !0
												: e.remoteInline
													? e.remoteInline.some((n) => n.slug === e.slug)
													: ui({
																urlString: e.url,
																surveyStarted: !1,
																showRules: e.fullSurvey.showRules,
																followRules: e.fullSurvey.followRules || [],
																hideRules: e.fullSurvey.hideRules,
																device: ht(),
																isInline: !0,
															})
														? sl(
																e.fullSurvey.audienceRules,
																li({
																	traits: e.traits,
																	language: e.language ?? void 0,
																}),
																e.fullSurvey.audienceRuleMode,
															)
														: !1
											: !1;
							},
							target: "SessionInit",
						},
						{
							target: "Failed",
							actions: Oe(({ context: e }) => ({
								type:
									e.kind === "headless"
										? "headlessInitializationFailed"
										: "inlineInitializationFailed",
								slug: e.slug,
								...(e.instanceId ? { instanceId: e.instanceId } : {}),
								code: "not_eligible",
								message: `${e.kind === "headless" ? "Headless" : "Inline"} survey "${e.slug}" is not eligible.`,
							})),
						},
					],
				},
				SessionInit: {
					invoke: {
						src: "sessionInit",
						input: ({ context: e }) => {
							if (!e.fullSurvey) throw new Error("No full survey loaded");
							return [
								{
									apiHost: e.apiHost,
									surveyId: e.fullSurvey.id,
									visitorId: e.visitorId,
									sessionId: e.resumeSessionId,
									slug: e.slug,
									traits: e.traits,
									url: e.url,
									ua: typeof navigator < "u" ? navigator.userAgent : "",
									screenSize:
										typeof window < "u"
											? [window.innerWidth, window.innerHeight]
											: [0, 0],
									pixelRatio: typeof window < "u" ? window.devicePixelRatio : 1,
									languageCode: e.language ?? void 0,
								},
							];
						},
						onDone: {
							actions: [
								M({ sessionId: ({ event: e }) => e.output[0].sessionId }),
								Oe(({ context: e, event: t }) => {
									var o, i;
									const r =
											typeof window < "u"
												? (i =
														(o = window.skyra) == null
															? void 0
															: o.getExplicitLanguage) == null
													? void 0
													: i.call(o, e.slug)
												: void 0,
										n = e.fullSurvey;
									if (!n)
										throw new Error(
											"Invalid state: fullSurvey is required for readyToCapture",
										);
									return {
										type: "readyToCapture",
										slug: e.slug,
										...(e.kind === "headless" || e.instanceId
											? { traits: e.traits, url: e.url }
											: {}),
										...(e.instanceId
											? {
													instanceId: e.instanceId,
													cookieStorage: e.cookieStorage,
												}
											: {}),
										survey: n,
										sessionId: t.output[0].sessionId,
										language: e.language ?? kg(n, e.slug),
										explicitLanguage: r,
									};
								}),
							],
							target: "Done",
						},
						onError: {
							target: "Failed",
							actions: Oe(({ context: e, event: t }) => ({
								type:
									e.kind === "headless"
										? "headlessInitializationFailed"
										: "inlineInitializationFailed",
								slug: e.slug,
								...(e.instanceId ? { instanceId: e.instanceId } : {}),
								code: "session_init_failed",
								message: wg(
									t.error,
									`Failed to initialize ${e.kind} survey session.`,
								),
								cause: t.error,
							})),
						},
					},
				},
				Done: { type: "final" },
				Failed: { type: "final" },
			},
		}),
		tA = ({ context: e }) => {
			e.consent && e.stateAdapter.saveSkyraState(e.state);
		},
		rA = ({ context: e }) => ({ visitorId: e.state._id }),
		nA = ({ context: e }) => ({ state: gr.parse({ ...e.state, _l: g2(e) }) }),
		oA = ({ context: e }) => {
			const t = sg(e);
			if (!t) return {};
			const r = t._id;
			return (
				e.popupSessionRegistry.invalidate((n) => !Gs(t, n)),
				{
					state: t,
					visitorId: r,
					suspendedPopupProgress: Object.fromEntries(
						Object.entries(e.suspendedPopupProgress).filter(([n, o]) =>
							Gs(t, {
								slug: n,
								visitorId: e.visitorId,
								sessionId: o.sessionId,
							}),
						),
					),
					...(r !== e.visitorId
						? { suspendedPopupProgress: {}, rejectedPopupDraws: {} }
						: {}),
				}
			);
		},
		iA = ({ context: e, event: t }) => {
			if (t.type !== "readyToCapture") return {};
			const { slug: r, sessionId: n } = t;
			return {
				state: {
					...e.state,
					[r]: { state: "Capture", sessionId: n, lastSync: Date.now() },
				},
			};
		},
		sA = ({ context: e, event: t }) => {
			var s;
			if (
				t.type !== "surveyDone" &&
				t.type !== "surveyRejected" &&
				t.type !== "surveyAnswered"
			)
				return {};
			const r = t.slug;
			if (e.inlineSurveys.some((a) => a.fullSlug === r) && !e.cookieless)
				return {};
			e.popupSessionRegistry.invalidate((a) => a.slug === r);
			const o = (s = e.state[r]) == null ? void 0 : s.sessionId;
			return (
				o ||
					console.warn(
						`[Skyra V2] Survey ${t.type} event received without sessionId in state for ${r}. This indicates a bug in the coordinator flow.`,
					),
				{
					state: {
						...e.state,
						[r]: {
							state: t.type === "surveyRejected" ? "Rejected" : "Completed",
							lastSync: Date.now(),
							...(o && { sessionId: o }),
						},
					},
				}
			);
		},
		aA = ({ context: e, event: t }) =>
			t.type !== "surveySelected"
				? {}
				: {
						state: {
							...e.state,
							[t.slug]: { state: "Selected", lastSync: Date.now() },
						},
					},
		lA = ({ context: e, event: t }) => {
			if (t.type !== "surveyNotSelected") return {};
			const r = t.slug;
			return (
				e.popupSessionRegistry.invalidate((o) => o.slug === r),
				{
					state: {
						...e.state,
						[r]: { state: "NotSelected", lastSync: Date.now() },
					},
					rejectedPopupDraws: { ...e.rejectedPopupDraws, [r]: Date.now() },
				}
			);
		};
	function uA(e, t) {
		if (!e.cookieless || (t != null && t.widgetStore)) return {};
		console.warn(
			"[Skyra] `store` is not switched on for this organisation. Cookies are used instead.",
		);
		const r = Pu(e.cookieStorage),
			n = Xs(r, e);
		return {
			stateAdapter: r,
			cookieless: !1,
			consent: e.cookieConsent,
			state: n,
			visitorId: n._id,
		};
	}
	const cA = I({ traits: ye(v(), v()), url: YC().optional() }).strict(),
		ta = (e) => `inline-instance-${e}`,
		pi = (e) => e.startsWith("inline-instance-");
	function dA() {
		const e = new Map();
		return {
			getItem: (t) => e.get(t) ?? null,
			setItem: (t, r) => {
				e.set(t, r);
			},
			removeItem: (t) => {
				e.delete(t);
			},
		};
	}
	const pA = vg.provide({ actors: { checkCookieSupport: t2 } }),
		fA = Qs.provide({
			actions: {
				storeCookieState: ({ context: e }) => {
					const { survey: t } = e;
					(t.renderType !== "Popup" && t.renderType !== "Inline") ||
						Km({
							storage: e.cookieStorage,
							state: e.state,
							owner: { visitorId: e.visitorId, sessionId: e.sessionId },
							slug: t.fullSlug,
							surveyType: t.surveyType,
							renderType: t.renderType,
							confineToDomain: t.confineToDomain,
						});
				},
			},
		}),
		hA = ({ context: e, spawn: t, self: r }) => {
			if (so(e.traits)) return {};
			const n = b2(e);
			if (n.length === 0) return {};
			if (e.popupCoordinator) return {};
			const o = t(
				e.cookieless ? "cookielessPopupCoordinator" : "popupCoordinator",
				{
					id: "popup-coordinator",
					input: {
						surveys: n,
						url: e.url,
						org: e.org,
						apiHost: e.apiHost,
						decisionHost: e.decisionHost,
						decisionRound: e.decisionRound,
						visitorId: e.visitorId,
						cookieStorage: e.cookieStorage,
						cookieState: e.state,
						traits: e.traits,
						language: e.state._l,
						locale: on(),
						testMode: e.testMode,
						surveyOverrides: e.surveyOverrides,
						selector: e.selector,
						requestedSurvey: e.requestedSurvey,
						consent: e.consent,
						organisation: e.organisation,
						sessionRegistry: e.popupSessionRegistry,
						rejectedDraws: e.rejectedPopupDraws,
					},
					systemId: "popup-coordinator",
				},
			);
			return (
				o.on("*", (i) => {
					r.send(i);
				}),
				{ popupCoordinator: o }
			);
		},
		mA = ({ context: e, event: t, spawn: r, self: n }) => {
			var l, u, d, c;
			if (t.type !== "surveyMounted") return {};
			if (
				!(t.sessionContext
					? e.surveys.some(
							(f) => f.fullSlug === t.slug && f.renderType === "Inline",
						)
					: e.inlineSurveys.some((f) => f.fullSlug === t.slug))
			)
				return {};
			const i = `inline-${t.slug}-${t.instanceId}`,
				s =
					ln(e) && !t.sessionContext && e.decisionHost
						? {
								round: e.decisionRound,
								decisionHost: e.decisionHost,
								request: ea({
									org: e.org,
									url: e.url,
									traits: e.traits,
									cookieState: e.state,
									locale: on(),
								}),
							}
						: void 0;
			if (e.surveySessionInitializers[i]) return {};
			const a = r("surveySessionInitializer", {
				id: i,
				input: {
					kind: "inline",
					slug: t.slug,
					...(t.sessionContext ? { instanceId: t.instanceId } : {}),
					...(s ? { decision: s } : {}),
					selectedForTest: !!(
						(u = (l = e.surveyOverrides) == null ? void 0 : l[t.slug]) !=
							null && u.only
					),
					org: e.org,
					apiHost: e.apiHost,
					visitorId: e.visitorId,
					cookieStorage: t.sessionContext ? dA() : e.cookieStorage,
					...(e.cookieless && !t.sessionContext
						? { resumeSessionId: e2(e.stateAdapter, t.slug, e.visitorId) }
						: {}),
					traits:
						((d = t.sessionContext) == null ? void 0 : d.traits) ?? e.traits,
					url: ((c = t.sessionContext) == null ? void 0 : c.url) ?? e.url,
					testMode: e.testMode,
				},
				systemId: i,
			});
			return (
				a.on("*", (f) => {
					n.send(f);
				}),
				{
					inlineFailures: Object.fromEntries(
						Object.entries(e.inlineFailures).filter(
							([f]) => f !== (t.sessionContext ? t.instanceId : t.slug),
						),
					),
					surveySessionInitializers: { ...e.surveySessionInitializers, [i]: a },
				}
			);
		},
		gA = ({ context: e, event: t, spawn: r, self: n }) => {
			if (t.type !== "headlessSessionRequested") return {};
			if (
				!e.headlessSurveys.some((a) => a.fullSlug === t.slug) ||
				e.headlessCaptures[t.slug]
			)
				return {};
			const i = `headless-${t.slug}`;
			if (e.surveySessionInitializers[i]) return {};
			const s = r("surveySessionInitializer", {
				id: i,
				input: {
					kind: "headless",
					slug: t.slug,
					org: e.org,
					apiHost: e.apiHost,
					visitorId: e.visitorId,
					cookieStorage: e.cookieStorage,
					traits: { ...e.traits, ...t.traits },
					url: t.url ?? e.url,
					testMode: e.testMode,
				},
				systemId: i,
			});
			return (
				s.on("*", (a) => {
					n.send(a);
				}),
				{
					headlessFailures: Object.fromEntries(
						Object.entries(e.headlessFailures).filter(([a]) => a !== t.slug),
					),
					surveySessionInitializers: { ...e.surveySessionInitializers, [i]: s },
				}
			);
		};
	function _g(e, t) {
		var r;
		return (
			t.cards.some((n) => n.type === "CardSortingCard") &&
			(t.rendererVariant !== "beta" ||
				((r = e.resolveRendererVariant) == null
					? void 0
					: r.call(e, t.fullSlug, "beta")) === "classic")
		);
	}
	const yA = ({ context: e, event: t, spawn: r, self: n }) => {
			if (t.type !== "readyToCapture") return {};
			const {
					slug: o,
					survey: i,
					sessionId: s,
					language: a,
					explicitLanguage: l,
				} = t,
				u = _g(e, i),
				d = u
					? { ...i, cards: i.cards.filter((C) => C.type !== "CardSortingCard") }
					: i,
				c = t.instanceId ? ta(t.instanceId) : `capture-${o}-${s}`,
				f = t.cookieStorage ?? tg(e.stateAdapter),
				p = e.suspendedPopupProgress[o],
				h =
					(p == null ? void 0 : p.sessionId) === s
						? p.state
						: HE(
								f,
								o,
								d.renderType === "Popup" || e.cookieless
									? { visitorId: e.visitorId, sessionId: s }
									: void 0,
							);
			let m = h;
			!e.cookieless &&
				!t.cookieStorage &&
				!p &&
				(Eu(h, { visitorId: e.visitorId, sessionId: s })
					? (m = void 0)
					: h.variables.taskRuleMode === "legacy" &&
						(m = {
							...h,
							variables: { ...h.variables, taskRuleMode: "scoped" },
						}));
			const g =
					m && u
						? {
								...m,
								currentCard: d.cards.some((C) => C.order === m.currentCard)
									? m.currentCard
									: void 0,
								history: m.history.filter((C) =>
									d.cards.some(($) => $.order === C),
								),
							}
						: m,
				y = d.renderType === "Inline" || d.renderType === "Headless",
				b = a ?? (y ? l || m2(d) : e.state._l),
				w = r(e.cookieless ? "cookielessCaptureMachine" : "captureMachine", {
					id: c,
					input: {
						url: t.url ?? e.url,
						survey: d,
						state: g,
						sessionId: s,
						visitorId: e.visitorId,
						parentRef: n,
						cookieStorage: f,
						cookieConsent: e.consent,
						apiHost: e.apiHost,
						language: b,
						traits: t.traits ?? e.traits,
						device: ht(),
						locale: on(),
					},
					systemId: c,
				});
			w.subscribe({
				complete() {
					const $ = w.getSnapshot().output;
					($ == null ? void 0 : $.type) === "rejected"
						? n.send({ type: "surveyRejected", slug: o, captureId: c })
						: ($ == null ? void 0 : $.type) === "completed" &&
							n.send({ type: "surveyDone", slug: o, captureId: c });
				},
			}),
				w.on("cardSaved", (C) => {
					n.send(C);
				});
			const k = d.cards.at(-1);
			if (
				d.renderType === "Inline" &&
				(k == null ? void 0 : k.type) === "MessageCard" &&
				so(t.traits ?? e.traits)
			) {
				let C = !1;
				w.subscribe(($) => {
					const { currentCard: S, history: z } = $.context.state;
					C ||
						S !== k.order ||
						z.length === 0 ||
						((C = !0),
						n.send({ type: "surveyAnswered", slug: o, captureId: c }));
				});
			}
			const x = d.renderType === "Inline",
				L = d.renderType === "Headless",
				{ [o]: A, ...N } = e.suspendedPopupProgress;
			return {
				popupCapture: x || L ? e.popupCapture : w,
				suspendedPopupProgress: x || L ? e.suspendedPopupProgress : N,
				activePopupSurvey: x || L ? e.activePopupSurvey : d,
				inlineCaptures: x ? { ...e.inlineCaptures, [c]: w } : e.inlineCaptures,
				headlessCaptures: L
					? { ...e.headlessCaptures, [o]: w }
					: e.headlessCaptures,
			};
		},
		vA = ({ context: e, event: t }) => {
			var a;
			if (t.type !== "surveyDone" && t.type !== "surveyRejected") return {};
			const r = t.captureId,
				n = t.slug;
			let o = e.popupCapture;
			const i = { ...e.inlineCaptures },
				s = { ...e.headlessCaptures };
			if (r) {
				((a = e.popupCapture) == null ? void 0 : a.id) === r && (o = null),
					r in i && delete i[r];
				for (const [l, u] of Object.entries(s)) u.id === r && delete s[l];
			} else {
				for (const [l, u] of Object.entries(e.inlineCaptures))
					l.startsWith(`capture-${n}-`) && delete i[l];
				e.popupCapture &&
					e.popupCapture.id.startsWith(`capture-${n}-`) &&
					(o = null),
					delete s[n];
			}
			return (
				e.popupCapture && !o && Ys(n),
				{
					popupCapture: o,
					activePopupSurvey: o ? e.activePopupSurvey : null,
					inlineCaptures: i,
					headlessCaptures: s,
				}
			);
		},
		Sg = "active-popup-decision",
		ra = (e, t) =>
			t.type === "activePopupDecided" &&
			e.popupCapture &&
			t.captureId === e.popupCapture.id
				? e.popupCapture.getSnapshot().context.survey
				: null,
		bA = Hr({
			actors: {
				loadSurveys: ZE,
				popupCoordinator: vg,
				cookielessPopupCoordinator: pA,
				surveySessionInitializer: eA,
				captureMachine: Qs,
				cookielessCaptureMachine: fA,
				waitForStore: XE,
				activePopupDecision: nl(({ input: e, sendBack: t }) => {
					let r = !0;
					return (
						e.round.answer(e).then((n) => {
							r &&
								t({
									type: "activePopupDecided",
									captureId: e.captureId,
									result: n,
								});
						}),
						() => {
							r = !1;
						}
					);
				}),
			},
			guards: {
				popupOwnerChangedOnReload: ({ context: e, event: t }) => {
					var n;
					if (t.type !== "reconcileReload") return !1;
					if (t.previousState._id !== e.visitorId) return !0;
					const r =
						(n = e.popupCapture) == null ? void 0 : n.getSnapshot().context;
					return (
						!!r &&
						!Gs(e.state, {
							slug: r.survey.fullSlug,
							visitorId: r.visitorId,
							sessionId: r.sessionId,
						})
					);
				},
				hasRunningPopupCoordinator: ({ context: e }) => {
					var t;
					return (
						((t = e.popupCoordinator) == null
							? void 0
							: t.getSnapshot().status) === "active"
					);
				},
				configurationNeedsRefresh: ({ context: e }) => {
					var n;
					const t = (n = e.popupCoordinator) == null ? void 0 : n.getSnapshot();
					return (
						!(
							(t == null ? void 0 : t.status) === "active" &&
							!t.matches("Idle") &&
							!t.matches("NoConsent")
						) && Date.now() - e.surveysLoadedAt >= p2
					);
				},
				activePopupBlockedOnReload: ({ context: e, event: t }) => {
					if (t.type !== "reconcileReload" || !e.popupCapture) return !1;
					if (Du(e)) return !0;
					if (ln(e)) return !1;
					const r = e.popupCapture.getSnapshot().context.survey;
					return !ag(r, e.url);
				},
				activePopupAllowedOnReload: ({ context: e, event: t }) => {
					if (t.type !== "reconcileReload" || !e.popupCapture || Du(e) || ln(e))
						return !1;
					const r = e.popupCapture.getSnapshot().context.survey;
					return ag(r, e.url);
				},
				activePopupAwaitsDecisionOnReload: ({ context: e, event: t }) =>
					t.type === "reconcileReload" && !!e.popupCapture && ln(e),
				activePopupDecisionAborted: ({ context: e, event: t }) =>
					!!ra(e, t) &&
					t.type === "activePopupDecided" &&
					!t.result.ok &&
					t.result.reason === "aborted",
				activePopupDecisionFailed: ({ context: e, event: t }) =>
					!!ra(e, t) && t.type === "activePopupDecided" && !t.result.ok,
				activePopupDecisionKeepsIt: ({ context: e, event: t }) => {
					var n;
					const r = ra(e, t);
					return !r || Du(e) || t.type !== "activePopupDecided"
						? !1
						: t.result.ok &&
								((n = t.result.response.popup) == null ? void 0 : n.slug) ===
									r.fullSlug;
				},
				activePopupDecisionRemovesIt: ({ context: e, event: t }) => !!ra(e, t),
				hideTargetsPopup: ({ context: e, event: t }) =>
					t.type !== "hideSurveys" ? !1 : oo(t, ci(e)),
				showTargetsPopup: ({ context: e, event: t }) =>
					t.type !== "showSurveys"
						? !1
						: io(t) || e.hiddenPopupSurveys.some((r) => oo(t, r))
							? !0
							: oo(t, ci(e)),
				noActivePopupCapture: ({ context: e }) => !e.popupCapture,
				removeSurveyTargetsActiveOrPendingPopup: ({ context: e, event: t }) => {
					if (t.type !== "removeSurvey" || !t.slug) return !1;
					const r = ci(e);
					return (r == null ? void 0 : r.fullSlug) === t.slug;
				},
				removeSurveyTargetsKnownPopup: ({ context: e, event: t }) => {
					if (t.type !== "removeSurvey" || !t.slug) return !1;
					const r = e.surveys.find((n) => n.fullSlug === t.slug);
					return (r == null ? void 0 : r.renderType) === "Popup";
				},
			},
			actions: {
				writeCookieState: tA,
				initializeContext: M(rA),
				readCookieState: M(oA),
				separateSurveysByRenderType: M(({ context: e }) => {
					const t = e.surveys.filter((o) => o.renderType === "Popup"),
						r = e.surveys.filter((o) => o.renderType === "Inline"),
						n = e.surveys.filter((o) => o.renderType === "Headless");
					return { popupSurveys: t, inlineSurveys: r, headlessSurveys: n };
				}),
				detectAndSetLanguage: M(nA),
				spawnPopupCoordinator: M(hA),
				spawnInlineInitializer: M(mA),
				spawnHeadlessInitializer: M(gA),
				clearHeadlessInitializer: M(({ context: e, event: t }) => {
					if (t.type !== "readyToCapture" || t.survey.renderType !== "Headless")
						return {};
					const r = `headless-${t.slug}`;
					return {
						surveySessionInitializers: Object.fromEntries(
							Object.entries(e.surveySessionInitializers).filter(
								([n]) => n !== r,
							),
						),
					};
				}),
				storeInlineFailure: M(({ context: e, event: t }) =>
					t.type !== "inlineInitializationFailed"
						? {}
						: {
								inlineFailures: {
									...e.inlineFailures,
									[t.instanceId ?? t.slug]: {
										slug: t.slug,
										code: t.code,
										message: t.message,
										cause: t.cause,
									},
								},
							},
				),
				storeHeadlessFailure: M(({ context: e, event: t }) =>
					t.type !== "headlessInitializationFailed"
						? {}
						: {
								headlessFailures: {
									...e.headlessFailures,
									[t.slug]: {
										slug: t.slug,
										code: t.code,
										message: t.message,
										cause: t.cause,
									},
								},
								surveySessionInitializers: Object.fromEntries(
									Object.entries(e.surveySessionInitializers).filter(
										([r]) => r !== `headless-${t.slug}`,
									),
								),
							},
				),
				saveCaptureStateToContext: M(iA),
				spawnCaptureMachine: M(yA),
				updateCookieState: M(sA),
				updateCookieStateSelected: M(aA),
				updateCookieStateNotSelected: M(lA),
				removeCompletedCaptureMachine: M(vA),
				updateUrl: M(({ context: e, event: t }) =>
					t.type !== "reload"
						? {}
						: {
								url: t.url,
								rejectedPopupDraws:
									new URL(e.url).pathname === new URL(t.url).pathname
										? e.rejectedPopupDraws
										: {},
							},
				),
				updateActivePopupUrlOnReload: ({ context: e }) => {
					var t;
					(t = e.popupCapture) == null ||
						t.send({ type: "setUrl", url: e.url });
				},
				restoreActivePopupElement: ({ context: e }) => {
					var r;
					const t =
						(r = e.popupCapture) == null
							? void 0
							: r.getSnapshot().context.survey;
					t && f2(t.fullSlug, e.selector);
				},
				reconcilePopupCoordinator: ({ context: e }) => {
					var t;
					(t = e.popupCoordinator) == null ||
						t.send({
							type: "reload",
							url: e.url,
							cookieState: e.state,
							language: e.state._l,
							rejectedDraws: e.rejectedPopupDraws,
						});
				},
				syncPopupCookieState: ({ context: e, event: t }) => {
					var r;
					if (
						!(
							t.type !== "popupSessionAccepted" &&
							t.type !== "surveySelected" &&
							t.type !== "surveyNotSelected"
						) &&
						((r = e.popupCoordinator) == null
							? void 0
							: r.getSnapshot().status) === "active"
					) {
						const n = {
							...e.popupCoordinator.getSnapshot().context.cookieState,
							[t.slug]: e.state[t.slug],
						};
						e.popupCoordinator.send({
							type: "syncCookieState",
							cookieState: n,
							rejectedDraws: e.rejectedPopupDraws,
						});
					}
				},
				discardPopupInteraction: M(({ context: e }) => {
					var r;
					const t = (r = ci(e)) == null ? void 0 : r.fullSlug;
					return t && Ys(t), { popupCapture: null, activePopupSurvey: null };
				}),
				removeBlockedActivePopupOnReload: M(({ context: e, event: t }) => {
					if (t.type !== "reconcileReload" && t.type !== "activePopupDecided")
						return {};
					if (!e.popupCapture) return {};
					const r = e.popupCapture.getSnapshot(),
						n = r.context.survey;
					if (typeof document < "u") {
						const o = document.querySelector(
							`skyra-survey[slug="${n.fullSlug}"]`,
						);
						o == null || o.remove();
					}
					return {
						popupCapture: null,
						activePopupSurvey: null,
						suspendedPopupProgress: {
							...e.suspendedPopupProgress,
							[n.fullSlug]: {
								sessionId: r.context.sessionId,
								state: structuredClone(r.context.state),
							},
						},
					};
				}),
				hideActivePopupForDecision: ({ context: e }) => {
					var r;
					const t =
						(r = e.popupCapture) == null
							? void 0
							: r.getSnapshot().context.survey;
					t && Ys(t.fullSlug);
				},
				askActivePopupDecision: On(({ context: e, enqueue: t }) => {
					t.stopChild(Sg),
						e.popupCapture &&
							t.spawnChild("activePopupDecision", {
								id: Sg,
								input: {
									round: e.decisionRound,
									decisionHost: e.decisionHost ?? "",
									request: ea({
										org: e.org,
										url: e.url,
										traits: e.traits,
										cookieState: e.state,
										locale: on(),
									}),
									captureId: e.popupCapture.id,
								},
							});
				}),
				reportActivePopupDecisionFailure: ({ context: e, event: t }) => {
					t.type === "activePopupDecided" &&
						!t.result.ok &&
						ao(e, t.result.reason);
				},
				updateConsent: M(({ context: e, event: t }) =>
					t.type !== "setConsent"
						? {}
						: { consent: t.value || e.cookieless, cookieConsent: t.value },
				),
				updateTraits: M(({ context: e, event: t }) =>
					t.type !== "setTraits"
						? {}
						: { traits: lg(e.traits, t.traits, t.mode) },
				),
				clearPopupCoordinator: M(() => ({ popupCoordinator: null })),
				hidePopupSurveys: M(({ context: e, event: t }) => {
					var o;
					if (t.type !== "hideSurveys") return {};
					const r = ci(e);
					return (
						(o = e.popupCapture) == null || o.send({ type: "minimize" }),
						io(t)
							? { popupHidden: !0, hiddenPopupSurveys: [] }
							: {
									hiddenPopupSurveys:
										r && !Nu(r, e.hiddenPopupSurveys)
											? [...e.hiddenPopupSurveys, r]
											: e.hiddenPopupSurveys,
								}
					);
				}),
				showPopupSurveys: M(({ context: e, event: t }) => {
					var n;
					if (t.type !== "showSurveys") return {};
					const r = e.popupCapture ? e.activePopupSurvey : null;
					return (
						r &&
							(io(t) || oo(t, r)) &&
							((n = e.popupCapture) == null || n.send({ type: "maximize" })),
						{
							popupHidden: io(t) ? !1 : e.popupHidden,
							hiddenPopupSurveys: w2(e.hiddenPopupSurveys, t),
						}
					);
				}),
				removePopupSurveyElement: ({ event: e }) => {
					if (e.type !== "removeSurvey") return;
					const t = e.slug;
					if (t && typeof document < "u") {
						const r = document.querySelector(`skyra-survey[slug="${t}"]`);
						r == null || r.remove();
					}
				},
				forwardConsentToChildren: ({ context: e, event: t }) => {
					var r;
					if (t.type === "setConsent" && !e.cookieless) {
						e.popupCapture &&
							e.popupCapture.send({ type: "setConsent", value: t.value });
						for (const n of Object.values(e.inlineCaptures))
							n.send({ type: "setConsent", value: t.value });
						for (const n of Object.values(e.headlessCaptures))
							n.send({ type: "setConsent", value: t.value });
						((r = e.popupCoordinator) == null
							? void 0
							: r.getSnapshot().status) === "active" &&
							e.popupCoordinator.send({ type: "setConsent", value: t.value });
					}
				},
				forwardTraitsToChildren: ({ context: e, event: t }) => {
					var r, n;
					if (t.type === "setTraits") {
						(r = e.popupCoordinator) == null || r.send(t),
							(n = e.popupCapture) == null || n.send(t);
						for (const o of Object.values(e.inlineCaptures))
							pi(o.id) || o.send(t);
						for (const o of Object.values(e.headlessCaptures)) o.send(t);
						for (const o of Object.values(e.surveySessionInitializers))
							o.getSnapshot().context.instanceId || o.send(t);
					}
				},
				syncTraitsForActiveCaptures: ({ context: e, event: t }) => {
					if (t.type !== "setTraits") return;
					const r = lg(e.traits, t.traits, t.mode);
					if (!Vm(r)) return;
					const n = [
						...(e.popupCapture ? [e.popupCapture] : []),
						...Object.values(e.inlineCaptures),
						...Object.values(e.headlessCaptures),
					];
					for (const o of n) {
						if (pi(o.id)) continue;
						const i = o.getSnapshot().context;
						to(
							{
								submissionId: Pe(),
								event: "SessionTraits",
								survey: i.survey.id,
								visitor: i.visitorId,
								session: i.sessionId,
								traits: r,
							},
							{ apiHost: e.apiHost },
						).catch((s) => {
							console.warn("[Skyra] Failed to sync updated traits", s);
						});
					}
				},
				startDecisionRound: ({ context: e }) => {
					e.decisionRound.next();
				},
				updateTestMode: M(({ event: e }) =>
					e.type !== "setTestMode" ? {} : { testMode: e.value },
				),
				emitReady: Oe({ type: "ready" }),
				emitSurveyStarted: Oe(({ event: e }) =>
					e.type !== "readyToCapture"
						? { type: "ready" }
						: { type: "surveyStarted", slug: e.slug },
				),
				emitSurveyCompleted: Oe(({ event: e }) =>
					e.type !== "surveyDone"
						? { type: "ready" }
						: { type: "surveyCompleted", slug: e.slug },
				),
				emitSurveyRejected: Oe(({ event: e }) => {
					if (e.type !== "surveyRejected")
						throw new Error("Unexpected event type");
					return { type: "surveyRejected", slug: e.slug };
				}),
				emitSurveyNotSelected: Oe(({ event: e }) => {
					if (e.type !== "surveyNotSelected")
						throw new Error("Unexpected event type");
					return { type: "surveyNotSelected", slug: e.slug };
				}),
			},
		}),
		xg = (e) => (e.store ? Xm : Pu(e.cookieStorage)),
		wA = bA.createMachine({
			id: "controllerV2",
			context: ({ input: e, self: t }) => ({
				url: e.url,
				org: e.org,
				cookieStorage: e.cookieStorage,
				stateAdapter: xg(e),
				cookieless: !!e.store,
				store: e.store,
				consent: !!e.store || (e.consent ?? e.cookieConsent ?? !0),
				cookieConsent: e.consent ?? e.cookieConsent ?? !0,
				apiHost: e.apiHost,
				decisionHost: e.decisionHost,
				testMode: e.testMode ?? !1,
				traits: e.traits,
				state:
					e.state || Xs(xg(e), { apiHost: e.apiHost, org: e.org, url: e.url }),
				visitorId: "",
				surveys: [],
				popupSurveys: [],
				inlineSurveys: [],
				headlessSurveys: [],
				requestedSurvey: void 0,
				surveyOverrides: e.surveyOverrides,
				resolveRendererVariant: e.resolveRendererVariant,
				selector: e.cssSelector || "#skyra-widget",
				ready: !1,
				surveysLoadedAt: 0,
				popupCoordinator: null,
				popupSessionRegistry: n2(
					(r) => {
						const n = t.getSnapshot();
						if (n.status !== "active") return !1;
						const o = y2(n.context, r);
						return o
							? (t.send({
									type: "popupSessionAccepted",
									slug: r.slug,
									state: o,
								}),
								!0)
							: !1;
					},
					() => {
						const {
							consent: r,
							cookieless: n,
							stateAdapter: o,
						} = t.getSnapshot().context;
						return r && !n ? o : void 0;
					},
				),
				rejectedPopupDraws: {},
				decisionRound: ng(),
				surveySessionInitializers: {},
				inlineFailures: {},
				headlessFailures: {},
				popupCapture: null,
				suspendedPopupProgress: {},
				activePopupSurvey: null,
				inlineCaptures: {},
				headlessCaptures: {},
				popupHidden: !1,
				hiddenPopupSurveys: [],
			}),
			initial: "Startup",
			on: {
				cardSaved: { actions: Oe(({ event: e }) => e) },
				manualVisibility: {
					actions: M({ manualActive: ({ event: e }) => e.active }),
				},
				popupSessionAccepted: {
					actions: [
						M({ state: ({ event: e }) => e.state }),
						"writeCookieState",
						"syncPopupCookieState",
					],
				},
				reload: {
					actions: [
						Fr(({ context: e }) => ({
							type: "reconcileReload",
							previousState: e.state,
						})),
						"updateUrl",
						"readCookieState",
						"startDecisionRound",
					],
				},
				reconcileReload: [
					{
						guard: "popupOwnerChangedOnReload",
						actions: [
							Me(({ context: e }) => {
								var t;
								return ((t = e.popupCapture) == null ? void 0 : t.id) ?? "";
							}),
							"discardPopupInteraction",
							Me("popup-coordinator"),
							"clearPopupCoordinator",
							"detectAndSetLanguage",
							"spawnPopupCoordinator",
						],
					},
					{
						guard: "activePopupBlockedOnReload",
						actions: [
							Me(({ context: e }) => {
								var t;
								return ((t = e.popupCapture) == null ? void 0 : t.id) ?? "";
							}),
							"removeBlockedActivePopupOnReload",
							Me("popup-coordinator"),
							"clearPopupCoordinator",
							"detectAndSetLanguage",
							"spawnPopupCoordinator",
						],
					},
					{
						guard: "activePopupAwaitsDecisionOnReload",
						actions: [
							"updateActivePopupUrlOnReload",
							"hideActivePopupForDecision",
							"askActivePopupDecision",
						],
					},
					{
						guard: "activePopupAllowedOnReload",
						actions: [
							"updateActivePopupUrlOnReload",
							"restoreActivePopupElement",
						],
					},
					{
						guard: "configurationNeedsRefresh",
						actions: [Me("popup-coordinator"), "clearPopupCoordinator"],
						target: ".Startup",
					},
					{
						guard: "hasRunningPopupCoordinator",
						actions: ["detectAndSetLanguage", "reconcilePopupCoordinator"],
					},
					{
						actions: [
							"detectAndSetLanguage",
							Me("popup-coordinator"),
							"clearPopupCoordinator",
							"spawnPopupCoordinator",
						],
					},
				],
				activePopupDecided: [
					{
						guard: "activePopupDecisionAborted",
						actions: "askActivePopupDecision",
					},
					{
						guard: "activePopupDecisionFailed",
						actions: "reportActivePopupDecisionFailure",
					},
					{
						guard: "activePopupDecisionKeepsIt",
						actions: "restoreActivePopupElement",
					},
					{
						guard: "activePopupDecisionRemovesIt",
						actions: [
							Me(({ context: e }) => {
								var t;
								return ((t = e.popupCapture) == null ? void 0 : t.id) ?? "";
							}),
							"removeBlockedActivePopupOnReload",
							Me("popup-coordinator"),
							"clearPopupCoordinator",
							"detectAndSetLanguage",
							"spawnPopupCoordinator",
						],
					},
				],
				setConsent: { actions: ["updateConsent", "forwardConsentToChildren"] },
				setTraits: {
					actions: [
						"syncTraitsForActiveCaptures",
						"updateTraits",
						"startDecisionRound",
						"forwardTraitsToChildren",
					],
				},
			},
			states: {
				Startup: {
					on: { reload: { actions: ["updateUrl", "readCookieState"] } },
					initial: "Init",
					states: {
						Init: { entry: ["initializeContext"], always: "LoadSurveys" },
						LoadSurveys: {
							invoke: {
								src: "loadSurveys",
								input: ({ context: e }) => ({
									orgSlug: e.org,
									apiHost: e.apiHost,
									testMode: e.testMode,
								}),
								onDone: [
									{
										guard: ({ context: e, event: t }) => {
											var r;
											return (
												e.stateAdapter === Xm &&
												!!((r = t.output.organisation) != null && r.widgetStore)
											);
										},
										target: "WaitForStore",
										actions: M(({ event: e }) => ({
											surveys: e.output.surveys,
											organisation: e.output.organisation,
											surveysLoadedAt: Date.now(),
										})),
									},
									{
										target: "FilterSurveys",
										actions: M(({ context: e, event: t }) => ({
											surveys: t.output.surveys,
											organisation: t.output.organisation,
											surveysLoadedAt: Date.now(),
											...uA(e, t.output.organisation),
										})),
									},
								],
								onError: {
									target: "#controllerV2.Failed",
									actions: M({ error: ({ event: e }) => e.error }),
								},
							},
						},
						WaitForStore: {
							invoke: {
								src: "waitForStore",
								input: ({ context: e }) => e.store,
								onDone: {
									target: "FilterSurveys",
									actions: M(({ context: e, event: t }) => {
										const r = Xs(t.output, e);
										return {
											stateAdapter: t.output,
											state: r,
											visitorId: r._id,
										};
									}),
								},
								onError: {
									target: "#controllerV2.Failed",
									actions: M({ error: ({ event: e }) => e.error }),
								},
							},
						},
						FilterSurveys: {
							entry: ["separateSurveysByRenderType"],
							always: "#controllerV2.Ready",
						},
					},
				},
				Ready: {
					entry: ["detectAndSetLanguage", "spawnPopupCoordinator", "emitReady"],
					on: {
						setConsent: {
							guard: ({ context: e, event: t }) => t.value && !e.consent,
							actions: [
								"updateConsent",
								"forwardConsentToChildren",
								Fr(({ context: e }) => ({ type: "reload", url: e.url })),
							],
						},
						surveyMounted: { actions: ["spawnInlineInitializer"] },
						surveyUnmounted: {
							actions: [
								Me(({ event: e }) => `inline-${e.slug}-${e.instanceId}`),
								Me(({ event: e }) => ta(e.instanceId)),
								M(({ context: e, event: t }) => ({
									surveySessionInitializers: Object.fromEntries(
										Object.entries(e.surveySessionInitializers).filter(
											([r]) => r !== `inline-${t.slug}-${t.instanceId}`,
										),
									),
									inlineCaptures: Object.fromEntries(
										Object.entries(e.inlineCaptures).filter(
											([r]) => r !== ta(t.instanceId),
										),
									),
									inlineFailures: Object.fromEntries(
										Object.entries(e.inlineFailures).filter(
											([r]) => r !== t.instanceId,
										),
									),
								})),
							],
						},
						headlessSessionRequested: { actions: ["spawnHeadlessInitializer"] },
						inlineInitializationFailed: { actions: ["storeInlineFailure"] },
						headlessInitializationFailed: { actions: ["storeHeadlessFailure"] },
						readyToCapture: [
							{
								guard: ({ context: e, event: t }) =>
									t.survey.cards.every((r) => r.type === "CardSortingCard") &&
									_g(e, t.survey),
								actions: [
									"clearHeadlessInitializer",
									({ self: e, event: t }) => {
										const { slug: r, instanceId: n, survey: o } = t;
										o.renderType !== "Popup" &&
											e.send({
												type:
													o.renderType === "Headless"
														? "headlessInitializationFailed"
														: "inlineInitializationFailed",
												slug: r,
												instanceId: n,
												code: "not_eligible",
												message:
													"This survey has no cards for the current renderer",
											});
									},
								],
							},
							{
								guard: ({ event: e }) => !!e.instanceId,
								actions: ["spawnCaptureMachine", "emitSurveyStarted"],
							},
							{
								actions: [
									"saveCaptureStateToContext",
									"writeCookieState",
									"spawnCaptureMachine",
									"clearHeadlessInitializer",
									"emitSurveyStarted",
								],
							},
						],
						startSurvey: {
							actions: Rn("popup-coordinator", ({ event: e }) => ({
								type: "startSurvey",
								slug: e.slug,
							})),
						},
						surveyDone: [
							{
								guard: ({ event: e }) => !!e.captureId && pi(e.captureId),
								actions: [
									"emitSurveyCompleted",
									"removeCompletedCaptureMachine",
								],
							},
							{
								actions: [
									"updateCookieState",
									"writeCookieState",
									"emitSurveyCompleted",
									"removeCompletedCaptureMachine",
								],
							},
						],
						surveyAnswered: [
							{ guard: ({ event: e }) => !!e.captureId && pi(e.captureId) },
							{ actions: ["updateCookieState", "writeCookieState"] },
						],
						surveyRejected: [
							{
								guard: ({ event: e }) => !!e.captureId && pi(e.captureId),
								actions: [
									"emitSurveyRejected",
									"removeCompletedCaptureMachine",
								],
							},
							{
								actions: [
									"updateCookieState",
									"writeCookieState",
									"emitSurveyRejected",
									"removeCompletedCaptureMachine",
								],
							},
						],
						surveySelected: {
							actions: [
								"updateCookieStateSelected",
								"writeCookieState",
								"syncPopupCookieState",
							],
						},
						surveyNotSelected: {
							actions: [
								"updateCookieStateNotSelected",
								"writeCookieState",
								"syncPopupCookieState",
								"emitSurveyNotSelected",
							],
						},
						setLanguage: {
							actions: [
								M({
									state: ({ event: e, context: t }) =>
										gr.parse({ ...t.state, _l: e.language }),
								}),
								"writeCookieState",
							],
						},
						manualVisibility: [
							{
								guard: ({ event: e }) => e.active,
								actions: [
									M({ manualActive: !0 }),
									Me("popup-coordinator"),
									"clearPopupCoordinator",
								],
							},
							{ actions: [M({ manualActive: !1 }), "spawnPopupCoordinator"] },
						],
						hideSurveys: {
							guard: "hideTargetsPopup",
							actions: [
								"hidePopupSurveys",
								Me("popup-coordinator"),
								"clearPopupCoordinator",
							],
						},
						showSurveys: [
							{
								guard: ({ context: e, event: t }) =>
									t.type === "showSurveys" &&
									!e.popupCapture &&
									(io(t) || e.hiddenPopupSurveys.some((r) => oo(t, r))),
								actions: "showPopupSurveys",
								target: "Startup",
							},
							{ guard: "showTargetsPopup", actions: "showPopupSurveys" },
						],
						removeSurvey: [
							{
								guard: "removeSurveyTargetsActiveOrPendingPopup",
								actions: [
									"removePopupSurveyElement",
									Me("popup-coordinator"),
									"clearPopupCoordinator",
								],
							},
							{
								guard: "removeSurveyTargetsKnownPopup",
								actions: "removePopupSurveyElement",
							},
						],
						setTestMode: { actions: ["updateTestMode"], target: "Startup" },
					},
				},
				Failed: {
					on: {
						reload: {
							target: "Startup",
							actions: ["updateUrl", "readCookieState"],
						},
					},
				},
			},
		});
	function kA(e, t, r) {
		var s;
		const n = [],
			o = !!((s = e.urlRules) != null && s.length),
			i = Ou(e);
		return (
			!o && !i
				? n.push("No popup URL target is configured")
				: i
					? ui({
							urlString: t,
							surveyStarted: (r == null ? void 0 : r.state) === "Capture",
							showRules: e.showRules || [],
							followRules: e.followRules || [],
							hideRules: e.hideRules || [],
							device: ht(),
							isInline: !1,
						}) || n.push("URL targeting does not match this page or device")
					: e.urlRules &&
						!Lu(
							t,
							(r == null ? void 0 : r.state) === "Capture"
								? "Follow"
								: "Trigger",
							e.urlRules,
						) &&
						n.push("URL targeting does not match this page"),
			(r == null ? void 0 : r.state) === "Completed" && !Hm(e, r.lastSync)
				? n.push("Retake window has not elapsed")
				: ((r == null ? void 0 : r.state) === "Rejected" ||
							(r == null ? void 0 : r.state) === "NotSelected") &&
						!Iu(e, r.lastSync)
					? n.push("Retrigger window has not elapsed")
					: r &&
						![
							"Completed",
							"Rejected",
							"NotSelected",
							"Capture",
							"Selected",
						].includes(r.state) &&
						n.push("Visitor state is not eligible for this popup"),
			n
		);
	}
	class _A {
		constructor(t, r, n) {
			this.eventHandlers = new Map();
			const o = {
				org: t.org,
				url: t.url,
				cookieStorage: t.cookieStorage,
				store: t.store,
				apiHost: t.apiHost,
				decisionHost: t.decisionHost,
				traits: t.traits,
				testMode: t.testMode,
				surveyOverrides: t.surveyOverrides,
				resolveRendererVariant: t.resolveRendererVariant,
				cssSelector: t.selector || t.cssSelector || "body",
				cookieConsent: t.consent ?? t.cookieConsent ?? !0,
			};
			(this.actor = vt(n || wA, { input: o, inspect: r })),
				this.actor.on("*", (i) => {
					const s = this.eventHandlers.get(i.type);
					s && s.forEach((l) => l(i));
					const a = this.eventHandlers.get("*");
					a && a.forEach((l) => l(i));
				});
		}
		start() {
			this.actor.start();
		}
		stop() {
			this.actor.stop();
		}
		send(t) {
			this.actor.send(t);
		}
		getSnapshot() {
			const t = this.actor.getSnapshot();
			return {
				value: t.value,
				context: {
					...t.context,
					selector: t.context.selector || "body",
					consent: t.context.consent ?? !0,
					url: t.context.url,
					orgSlug: t.context.org,
					testMode: t.context.testMode,
					traits: t.context.traits,
				},
				status: t.status,
			};
		}
		on(t, r) {
			var n;
			this.eventHandlers.has(t) || this.eventHandlers.set(t, new Set()),
				(n = this.eventHandlers.get(t)) == null || n.add(r);
		}
		off(t, r) {
			const n = this.eventHandlers.get(t);
			n && n.delete(r);
		}
		findCaptureBySlug(t) {
			const r = this.actor.getSnapshot();
			if (
				r.context.popupCapture &&
				r.context.popupCapture.id.startsWith(`capture-${t}-`)
			)
				return r.context.popupCapture;
			for (const [n, o] of Object.entries(r.context.inlineCaptures))
				if (n.startsWith(`capture-${t}-`)) return o;
			if (r.context.headlessCaptures[t]) return r.context.headlessCaptures[t];
		}
		getActor() {
			return this.actor;
		}
		getVersion() {
			return "v2";
		}
		getDebugInfo(t, r) {
			var f, p;
			const n = this.actor.getSnapshot(),
				o = n.context,
				i = n.value,
				s = typeof i == "string" ? i : JSON.stringify(i),
				a = [
					...(o.popupCapture ? [o.popupCapture] : []),
					...Object.values(o.inlineCaptures),
					...Object.values(o.headlessCaptures),
				],
				l = (f = o.popupCoordinator) == null ? void 0 : f.getSnapshot(),
				u = (l == null ? void 0 : l.context.eligibleSurveys) ?? [],
				d =
					!!l &&
					!["Init", "NoConsent", "CheckCookieSupport", "Failed"].includes(
						String(l.value),
					),
				c =
					(l == null ? void 0 : l.value) === "Idle"
						? null
						: l == null
							? void 0
							: l.context.selectedSurvey;
			return {
				config: {
					org: o.org,
					cookieConsent: o.consent ?? !0,
					testMode: o.testMode,
					cssSelector: o.selector || "body",
					traits: o.traits,
				},
				runtime: {
					currentUrl: o.url,
					visitorId: o.visitorId,
					language: (p = o.state) == null ? void 0 : p._l,
					currentState: s,
					cookieSupport: !!t.getItem("skyra.state"),
				},
				details: o.surveys
					.filter((h) => !r || h.fullSlug === r)
					.map((h) => {
						var S, z, j, te, re, E, V, J, ie;
						const m = (S = o.state) == null ? void 0 : S[h.fullSlug],
							g =
								(z = l == null ? void 0 : l.context.cookieState) == null
									? void 0
									: z[h.fullSlug],
							y =
								g && typeof g.state == "string"
									? { state: g.state, lastSync: g.lastSync }
									: void 0,
							b = li({
								traits: o.traits,
								language: (j = o.state) == null ? void 0 : j._l,
								locale: (te = o.state) == null ? void 0 : te._l,
							}),
							w = hp(h.audienceRules, b, h.audienceRuleMode),
							k = a.find((W) => W.id.startsWith(`capture-${h.fullSlug}-`));
						let x = null;
						if (k) {
							const W = k.getSnapshot();
							x = {
								id: k.id,
								state:
									typeof W.value == "string"
										? W.value
										: JSON.stringify(W.value),
								status: W.status,
								currentCard:
									(E = (re = W.context) == null ? void 0 : re.state) == null
										? void 0
										: E.currentCard,
								totalCards:
									(ie =
										(J = (V = W.context) == null ? void 0 : V.survey) == null
											? void 0
											: J.cards) == null
										? void 0
										: ie.length,
							};
						}
						const L = u.some((W) => W.fullSlug === h.fullSlug),
							A = o.inlineSurveys.some((W) => W.fullSlug === h.fullSlug),
							N =
								h.renderType === "Popup" && d
									? L
										? "eligible"
										: "ineligible"
									: "not-evaluated",
							C = h.renderType === "Popup" && c === h.fullSlug,
							$ =
								h.renderType === "Popup" && l
									? [
											...kA(h, l.context.url, y),
											...hp(
												h.audienceRules,
												li({
													traits: l.context.traits,
													language: vr(h, l.context.language, l.context.locale),
													locale: l.context.locale,
												}),
												h.audienceRuleMode,
											),
										]
									: w;
						return (
							h.renderType === "Popup" &&
								!o.consent &&
								$.unshift("Waiting for cookie consent"),
							h.renderType === "Popup" &&
								(o.popupHidden ||
									o.hiddenPopupSurveys.some(
										(W) => W.id === h.id || W.fullSlug === h.fullSlug,
									)) &&
								$.unshift("Popup hidden by the host page"),
							h.renderType === "Popup" &&
								L &&
								!C &&
								c &&
								$.push("Another popup is the current candidate"),
							{
								slug: h.fullSlug,
								id: h.id,
								name: h.name,
								renderType: h.renderType,
								isLive: h.isLive,
								publishingState: h.publishingState,
								numCards: h.numCards,
								eligible: L || A,
								eligibility: N,
								popupCandidate: C,
								capturePercent: h.capturePercent,
								priorityScore: h.priorityScore,
								reasons: $,
								state: m
									? {
											state: String(m.state),
											sessionId: m.sessionId,
											lastSync: m.lastSync
												? new Date(m.lastSync).toISOString()
												: void 0,
										}
									: null,
								captureMachine: x,
							}
						);
					}),
			};
		}
		surveyById(t) {
			var n;
			return (n = this.actor.getSnapshot().context.surveys) == null
				? void 0
				: n.find((o) => o.id === t);
		}
		surveyIdBySlug(t) {
			var n, o;
			return (o =
				(n = this.actor.getSnapshot().context.surveys) == null
					? void 0
					: n.find((i) => i.fullSlug === t)) == null
				? void 0
				: o.id;
		}
	}
	function SA(e, t) {
		return new _A(e, t);
	}
	const Cg = Qs.provide({
			actions: {
				storeCookieState: () => {},
				clearCookieState: () => {},
				diagnoseExplicitReject: () => {},
				diagnoseCurrentCardMissing: () => {},
			},
			actors: {
				postCardValue: Le(async () => {}),
				postAcceptedAnswer: Le(async () => {}),
			},
		}),
		xA = Hr({
			actors: {
				captureMachine: Cg,
				loadSurveys: VE,
				loadFullSurveys: zu,
				renderSurvey: qm,
			},
			actions: {
				removeSurvey: (e, t) => {
					const r = t.slug;
					if (!r) return !1;
					const n = document.querySelector(`skyra-preview[slug="${r}"]`);
					return n ? (n.remove(), !0) : !1;
				},
			},
		}).createMachine({
			context: ({ input: e }) => ({
				url: e.url,
				org: e.org,
				selector: "body",
				surveys: [],
				fullSurveys: {},
				cookieStorage: e.cookieStorage,
				visitorId: Pe(),
				apiHost: e.apiHost ?? "https://ingest.skyra.no",
				ready: !1,
				previewTarget: e.previewTarget,
				captureMachines: [],
			}),
			id: "Controller machine",
			on: {
				setOrg: {
					target: "#Startup",
					actions: M({ org: ({ event: e }) => e.org }),
				},
				previewSurvey: [
					{
						target: "#PreviewSurvey",
						actions: [
							M({
								previewSlug: ({ event: e }) => e.slug,
								previewTarget: ({ event: e }) => e.target ?? void 0,
							}),
						],
						guard: ({ context: e, event: t }) =>
							!!e.surveys.find((n) => n.fullSlug === t.slug),
					},
					{
						target: "#Startup",
						actions: [
							M({
								previewSlug: ({ event: e }) => e.slug,
								previewTarget: ({ event: e }) => e.target ?? void 0,
							}),
						],
					},
				],
			},
			initial: "Startup",
			states: {
				Startup: {
					id: "Startup",
					description: "Load all org surveys from the API",
					invoke: {
						src: "loadSurveys",
						input: ({ context: e }) => ({
							apiHost: e.apiHost,
							orgSlug: e.org,
							testMode: !0,
						}),
						onDone: [
							{
								target: "#PreviewSurvey",
								actions: M({ surveys: ({ event: e }) => e.output }),
								guard: ({ context: e }) => !!e.previewSlug,
							},
							{
								target: "#Ready",
								actions: M({ surveys: ({ event: e }) => e.output }),
							},
						],
						onError: {
							target: "#Idle",
							actions: M({ surveys: [], error: ({ event: e }) => e.error }),
						},
					},
				},
				Ready: {
					id: "Ready",
					initial: "Idle",
					on: {
						removeSurvey: {
							actions: {
								type: "removeSurvey",
								params: ({ event: e }) => ({ slug: e.slug }),
							},
						},
					},
					states: {
						Idle: { id: "Idle" },
						PreviewSurvey: {
							id: "PreviewSurvey",
							initial: "prepare",
							states: {
								prepare: {
									invoke: {
										src: "loadFullSurveys",
										input: ({ context: e }) => {
											const t = e.previewSlug;
											if (!t) throw new Error("No preview slug");
											return {
												orgSlug: e.org,
												slugs: [t],
												apiHost: e.apiHost,
												testMode: !0,
											};
										},
										onError: {
											target: "#Idle",
											actions: ({ event: e }) => {
												console.error(e);
											},
										},
										onDone: {
											target: "run",
											actions: M({
												fullSurveys: ({ event: e, context: t }) => {
													const r = t.fullSurveys;
													for (const n of e.output) r[n.fullSlug] = n;
													return r;
												},
											}),
										},
									},
								},
								run: {
									entry: [
										M(({ self: e, context: t, spawn: r }) => {
											const n = t.previewSlug;
											if (!n) return {};
											const o = t.fullSurveys[n];
											if (!o) return { machine: void 0 };
											const i = r("captureMachine", {
												id: n,
												input: {
													url: t.url,
													survey: o,
													parentRef: e,
													cookieStorage: t.cookieStorage,
													cookieConsent: !0,
													apiHost: t.apiHost,
													visitorId: Pe(),
													sessionId: Pe(),
												},
											});
											return (
												i.subscribe({
													complete() {
														const a = i.getSnapshot().output;
														(a == null ? void 0 : a.type) === "rejected"
															? e.send({ type: "removeSurvey", slug: i.id })
															: (a == null ? void 0 : a.type) === "completed" &&
																e.send({ type: "removeSurvey", slug: i.id });
													},
												}),
												{ machine: i }
											);
										}),
									],
									invoke: {
										src: "renderSurvey",
										input: ({ context: e }) => {
											const t = e.machine;
											if (!t) throw new Error("Preview machine not found");
											const r = e.surveys.find((n) => n.fullSlug === t.id);
											if (!r)
												throw new Error(`Survey summary not found [${t.id}]`);
											return {
												survey: r,
												selector:
													(e == null ? void 0 : e.previewTarget) ?? "body",
												customElementName: "skyra-preview",
												replace: !0,
											};
										},
										onError: { target: "#Idle" },
										onDone: {
											target: "#Idle",
											actions: [
												Oe(({ event: e }) => {
													if (!e.output) throw new Error("No survey selected");
													return {
														type: "surveyStarted",
														slug: e.output.survey.fullSlug,
													};
												}),
											],
										},
									},
								},
							},
						},
					},
				},
			},
		});
	function CA(e, t) {
		return t === "classic" || t === "beta" ? t : "classic";
	}
	function $g(e, t, r = "classic") {
		var o, i;
		const n = t
			? (i = (o = e.surveyOverrides) == null ? void 0 : o[t]) == null
				? void 0
				: i.rendererVariant
			: void 0;
		return n === "classic" || n === "beta"
			? n
			: e.rendererVariantExplicit
				? e.rendererVariant
				: r;
	}
	function Ig(e, t) {
		const r = { ...e, ...t },
			n = r.org || "";
		if (!n)
			throw new Error(
				'[Skyra] No organization specified. Set it via window.SKYRA_CONFIG = { org: "your-org" } or pass as parameter to start().',
			);
		return {
			org: n,
			selector: r.cssSelector || "body",
			consent: r.cookieConsent ?? r.consent ?? !0,
			testMode: r.testMode ?? !1,
			rendererVariant: CA(n, r.rendererVariant),
			rendererVariantExplicit: r.rendererVariant !== void 0,
			traits: r.traits,
			surveyOverrides: r.surveyOverrides,
			store: r.store,
		};
	}
	function Uu(e) {
		return e.split("/")[0];
	}
	const $A = [
		"fhs.no",
		"folkebibl.no",
		"fylkesbibl.no",
		"idrett.no",
		"museum.no",
		"priv.no",
		"vgs.no",
		"dep.no",
		"herad.no",
		"kommune.no",
		"mil.no",
		"stat.no",
		"aa.no",
		"ah.no",
		"bu.no",
		"fm.no",
		"hl.no",
		"hm.no",
		"jan-mayen.no",
		"mr.no",
		"nl.no",
		"nt.no",
		"of.no",
		"ol.no",
		"oslo.no",
		"rl.no",
		"sf.no",
		"st.no",
		"svalbard.no",
		"tm.no",
		"tr.no",
		"va.no",
		"vf.no",
		"gs.aa.no",
		"gs.ah.no",
		"gs.bu.no",
		"gs.fm.no",
		"gs.hl.no",
		"gs.hm.no",
		"gs.jan-mayen.no",
		"gs.mr.no",
		"gs.nl.no",
		"gs.nt.no",
		"gs.of.no",
		"gs.ol.no",
		"gs.oslo.no",
		"gs.rl.no",
		"gs.sf.no",
		"gs.st.no",
		"gs.svalbard.no",
		"gs.tm.no",
		"gs.tr.no",
		"gs.va.no",
		"gs.vf.no",
		"akrehamn.no",
		"åkrehamn.no",
		"algard.no",
		"ålgård.no",
		"arna.no",
		"bronnoysund.no",
		"brønnøysund.no",
		"brumunddal.no",
		"bryne.no",
		"drobak.no",
		"drøbak.no",
		"egersund.no",
		"fetsund.no",
		"floro.no",
		"florø.no",
		"fredrikstad.no",
		"hokksund.no",
		"honefoss.no",
		"hønefoss.no",
		"jessheim.no",
		"jorpeland.no",
		"jørpeland.no",
		"kirkenes.no",
		"kopervik.no",
		"krokstadelva.no",
		"langevag.no",
		"langevåg.no",
		"leirvik.no",
		"mjondalen.no",
		"mjøndalen.no",
		"mo-i-rana.no",
		"mosjoen.no",
		"mosjøen.no",
		"nesoddtangen.no",
		"orkanger.no",
		"osoyro.no",
		"osøyro.no",
		"raholt.no",
		"råholt.no",
		"sandnessjoen.no",
		"sandnessjøen.no",
		"skedsmokorset.no",
		"slattum.no",
		"spjelkavik.no",
		"stathelle.no",
		"stavern.no",
		"stjordalshalsen.no",
		"stjørdalshalsen.no",
		"tananger.no",
		"tranby.no",
		"vossevangen.no",
	];
	function IA(e) {
		const t = e.split(".");
		if (t.length === 1) return t[0];
		if (t.length === 2) return t.join(".");
		if (t.length > 2)
			return $A.includes(t.slice(-2).join(".")) ||
				["com", "net", "org", "gov", "edu", "mil", "co"].includes(t.at(-2))
				? t.slice(-3).join(".")
				: t.slice(-2).join(".");
		console.error("Invalid hostname:", e);
	}
	class zA {
		constructor(t) {
			(this.api = t),
				(this.supportsSessionTraits = !0),
				(this.supportsAcceptedAnswers = !0);
		}
		async isAvailable({ survey: t }) {
			var n;
			const r = this.api.controller;
			return r
				? (await this.waitForReady(r),
					((n = r.getSnapshot().context.surveys) == null
						? void 0
						: n.some((o) => o.fullSlug === t && o.renderType === "Headless")) ??
						!1)
				: !1;
		}
		async init(t) {
			var l, u;
			const r = t.survey,
				n = r.split("/");
			if (n.length !== 2 || n.some((d) => !d))
				throw new Error(
					'Invalid survey slug format. Expected "org/survey-name"',
				);
			const o = this.api.controller;
			if (!o)
				throw new Error(
					"Skyra not initialized. Call skyra.start() before using headless API.",
				);
			await this.waitForReady(o, 5e3);
			const i =
				(l = o.getSnapshot().context.surveys) == null
					? void 0
					: l.find((d) => d.fullSlug === r);
			if (!i) throw new Error(`Survey "${r}" was not found`);
			if (i.renderType !== "Headless")
				throw new Error(`Survey "${r}" is not a headless survey`);
			const s = o.findCaptureBySlug(r);
			if (s) {
				if (t.traits)
					throw new Error(
						"A headless session is already open; close it before attaching new context",
					);
				return this.wrapCaptureMachine(s);
			}
			if (
				t.traits &&
				(u = o.getSnapshot().context.surveySessionInitializers) != null &&
				u[`headless-${r}`]
			)
				throw new Error(
					"A headless session is already initializing; wait before attaching new context",
				);
			o.send({
				type: "headlessSessionRequested",
				slug: r,
				...(t.traits ? { traits: t.traits } : {}),
				...(t.url ? { url: t.url } : {}),
			});
			const a = await this.waitForCaptureMachine(o, r, 5e3);
			return this.wrapCaptureMachine(a);
		}
		getController(t) {
			const r = t.survey,
				n = this.api.controller;
			if (!n) return null;
			const o = n.findCaptureBySlug(r);
			return o ? this.wrapCaptureMachine(o) : null;
		}
		wrapCaptureMachine(t) {
			return {
				getCurrentCard: () => {
					const r = t.getSnapshot();
					if (r.status === "done") return;
					const n = r.context.state.currentCard;
					return r.context.survey.cards.find((i) => i.order === n);
				},
				getNextCard: () => {
					const r = t.getSnapshot(),
						n = r.context.survey,
						o = an(n.cards, r.context.state, r.context.audienceContext);
					return (
						n.cards.find((i) => i.id === (o == null ? void 0 : o.id)) ?? null
					);
				},
				postValue: (r) =>
					new Promise((n, o) => {
						const i = t.getSnapshot();
						if (i.status === "done") {
							o(new Error("Cannot submit a value after the survey has ended"));
							return;
						}
						const s = i.context.state.currentCard;
						if (i.hasTag("saveFailed")) {
							o(
								new Error(
									"Close the failed session before starting another submission",
								),
							);
							return;
						}
						const a = i.context.survey.cards.find((u) => u.order === s);
						if ((a == null ? void 0 : a.id) !== r.cardId) {
							o(new Error(`Card "${r.cardId}" is not the current card`));
							return;
						}
						if (a.type === "CardSortingCard") {
							const u = Go.safeParse(r.value);
							if (!u.success || !mh(a.sorting, u.data, !a.isRequired)) {
								o(
									new Error(
										"Place every item in a category before submitting the sort",
									),
								);
								return;
							}
						}
						const l = t.subscribe((u) => {
							if (u.hasTag("saveFailed")) {
								l.unsubscribe(),
									o(new Error(u.context.saveError ?? "Could not save answer"));
								return;
							}
							(u.status === "done" || u.context.state.currentCard !== s) &&
								(l.unsubscribe(), n());
						});
						t.send({ type: "submit", cardId: r.cardId, value: r.value });
					}),
				getSnapshot: () => t.getSnapshot(),
				goBack: () => {
					t.getSnapshot().context.state.history.length !== 0 &&
						t.send({ type: "goBack" });
				},
				reject: () => {
					t.send({ type: "reject" });
				},
			};
		}
		waitForReady(t, r = 5e3) {
			return new Promise((n, o) => {
				const i = t.getSnapshot();
				if (
					i.value === "Ready" ||
					(typeof i.value == "object" && "Ready" in i.value)
				) {
					n();
					return;
				}
				const s = Date.now(),
					a = setInterval(() => {
						const l = t.getSnapshot();
						if (
							l.value === "Ready" ||
							(typeof l.value == "object" && "Ready" in l.value)
						) {
							clearInterval(a), n();
							return;
						}
						Date.now() - s > r &&
							(clearInterval(a),
							o(new Error("Timeout waiting for controller to be ready")));
					}, 50);
			});
		}
		waitForCaptureMachine(t, r, n = 5e3) {
			return new Promise((o, i) => {
				const s = t.findCaptureBySlug(r);
				if (s) {
					o(s);
					return;
				}
				const a = Date.now(),
					l = setInterval(() => {
						var c;
						const u =
							(c = t.getSnapshot().context.headlessFailures) == null
								? void 0
								: c[r];
						if (u) {
							clearInterval(l), i(new Error(u.message));
							return;
						}
						const d = t.findCaptureBySlug(r);
						if (d) {
							clearInterval(l), o(d);
							return;
						}
						Date.now() - a > n &&
							(clearInterval(l),
							i(
								new Error(
									`Timeout waiting for capture machine for survey ${r}`,
								),
							));
					}, 50);
			});
		}
	}
	class TA {
		constructor(t = {}) {
			(this.config = {}), this.configure(t);
		}
		configure(t) {
			return (this.config = { ...this.config, ...t }), this.config;
		}
		getItem(t) {
			const n = decodeURIComponent(document.cookie).split(";");
			for (const o of n) {
				const [i, s] = o.trim().split("=");
				if (i === t) return s;
			}
			return null;
		}
		setItem(t, r, n) {
			const o = encodeURIComponent(t),
				i = encodeURIComponent(r),
				s = { ...this.config, ...n };
			let a = `${o}=${i}`;
			if (s.expires) {
				const l = new Date(Date.now() + s.expires * 1e3);
				a += `; Expires=${l.toUTCString()}`;
			}
			s.path && (a += `; Path=${s.path}`),
				s.domain && (a += `; Domain=${s.domain}`),
				Yt(`Cookie size: ${a.length} bytes`),
				Yt(r),
				(document.cookie = a);
		}
		removeItem(t, r) {
			this.setItem(t, "", { ...r, expires: -1 });
		}
	}
	function EA(e) {
		const t = window.navigation;
		if (!t) return () => {};
		let r = window.location.pathname;
		const n = () => {
			const o = window.location.pathname;
			o !== r && ((r = o), e());
		};
		return (
			t.addEventListener("currententrychange", n),
			() => t.removeEventListener("currententrychange", n)
		);
	}
	async function AA(e, t, r, n) {
		var a;
		if (!t || !e) return r;
		await lp(e.getActor(), (l) => !l.matches("Startup"));
		const { value: o, context: i } = e.getSnapshot();
		if (o === "Failed")
			throw new Error(
				"[Skyra] The widget could not start, so nothing was saved.",
			);
		if (!((a = i.organisation) != null && a.widgetStore)) return r;
		const s = Qm(t);
		return await s.prepare(n), r2(s);
	}
	async function Fu(e, t) {
		const n = await (await fetch(`${e.apiHost}/survey/${t}`)).json();
		return ro.parse(n.survey);
	}
	async function PA(e, t) {
		var p;
		const r = t.survey,
			[n, o] = r.split("/");
		if (!n || !o)
			throw new Error('Invalid survey slug format. Expected "org/survey-name"');
		const i = `skyra.${r.replace(/\//g, ".")}`,
			s = e.cookieStorage.getItem(i);
		if (s)
			try {
				const h = si.parse(JSON.parse(s));
				if (h.sessionId) {
					const m = await Fu(e, r);
					return { sessionId: h.sessionId, surveyId: m.id };
				}
			} catch {}
		const a = e.cookieStorage.getItem("skyra.state");
		let l;
		if (a)
			try {
				l = gr.parse(JSON.parse(a))._id || Pe();
			} catch {
				l = Pe();
			}
		else
			(l = Pe()),
				e.cookieStorage.setItem("skyra.state", JSON.stringify({ _id: l }));
		const u = await Fu(e, r),
			d = Pe();
		let c = "unknown";
		"connection" in navigator &&
			(c =
				(p = navigator == null ? void 0 : navigator.connection) == null
					? void 0
					: p.effectiveType),
			await to(
				{
					submissionId: Pe(),
					event: "SessionInit",
					widgetVersion: Qo,
					survey: u.id,
					visitor: l,
					session: d,
					ua: navigator.userAgent,
					screenSize: [window.screen.width, window.screen.height],
					pixelRatio: window.devicePixelRatio,
					connection: c,
					languageCode: e.getLanguage(),
				},
				{ apiHost: e.apiHost },
			);
		const f = si.parse({
			sessionId: d,
			state: "Capture",
			lastSync: Date.now(),
		});
		return (
			e.cookieStorage.setItem(i, JSON.stringify(f)),
			{ sessionId: d, surveyId: u.id }
		);
	}
	async function RA(e, t) {
		const { survey: r, card: n, value: o, complete: i } = t,
			[s, a] = r.split("/");
		if (!s || !a)
			throw new Error('Invalid survey slug format. Expected "org/survey-name"');
		const l = `skyra.${r.replace(/\//g, ".")}`,
			u = e.cookieStorage.getItem(l);
		if (!u)
			throw new Error("No session found. Call unstable_sessionInit first.");
		let d;
		try {
			if (((d = si.parse(JSON.parse(u)).sessionId ?? ""), !d))
				throw new Error("Invalid session state");
		} catch {
			throw new Error(
				"Invalid session state. Call unstable_sessionInit first.",
			);
		}
		const c = e.cookieStorage.getItem("skyra.state");
		if (!c) throw new Error("No visitor ID found");
		const { _id: f } = gr.parse(JSON.parse(c)),
			p = await Fu(e, r),
			h = p.cards.find((y) => y.id === n);
		if (!h) throw new Error(`Card ${n} not found in survey ${r}`);
		const { type: m, order: g } = h;
		if (!m) throw new Error(`Card ${n} is missing type information`);
		try {
			const y = {
					submissionId: Pe(),
					event: "CardValue",
					survey: p.id,
					visitor: f,
					session: d,
					card: n,
					type: m,
					url: e.getUrl(),
					value: o,
					languageCode: e.getLanguage(),
					cardOrder: g,
					surveyRevision: p.revision || void 0,
				},
				b = Vs.parse(y);
			await to(b, { apiHost: e.apiHost });
			const w = si.parse({
				sessionId: d,
				state: "Capture",
				lastSync: Date.now(),
			});
			e.cookieStorage.setItem(l, JSON.stringify(w)),
				i && e.cookieStorage.removeItem(l);
		} catch (y) {
			if (y instanceof PC) {
				const b = y.issues.map((w) => w.message).join(", ");
				throw new Error(`Invalid card value: ${b}`);
			}
			throw y;
		}
	}
	var OA = Symbol.for("preact-signals");
	function na() {
		if (br > 1) br--;
		else {
			for (var e, t = !1; fi !== void 0; ) {
				var r = fi;
				for (fi = void 0, Hu++; r !== void 0; ) {
					var n = r.o;
					if (((r.o = void 0), (r.f &= -3), !(8 & r.f) && Pg(r)))
						try {
							r.c();
						} catch (o) {
							t || ((e = o), (t = !0));
						}
					r = n;
				}
			}
			if (((Hu = 0), br--, t)) throw e;
		}
	}
	function zg(e) {
		if (br > 0) return e();
		br++;
		try {
			return e();
		} finally {
			na();
		}
	}
	var ve = void 0;
	function Tg(e) {
		var t = ve;
		ve = void 0;
		try {
			return e();
		} finally {
			ve = t;
		}
	}
	var fi = void 0,
		br = 0,
		Hu = 0,
		oa = 0;
	function Eg(e) {
		if (ve !== void 0) {
			var t = e.n;
			if (t === void 0 || t.t !== ve)
				return (
					(t = {
						i: 0,
						S: e,
						p: ve.s,
						n: void 0,
						t: ve,
						e: void 0,
						x: void 0,
						r: t,
					}),
					ve.s !== void 0 && (ve.s.n = t),
					(ve.s = t),
					(e.n = t),
					32 & ve.f && e.S(t),
					t
				);
			if (t.i === -1)
				return (
					(t.i = 0),
					t.n !== void 0 &&
						((t.n.p = t.p),
						t.p !== void 0 && (t.p.n = t.n),
						(t.p = ve.s),
						(t.n = void 0),
						(ve.s.n = t),
						(ve.s = t)),
					t
				);
		}
	}
	function Ue(e, t) {
		(this.v = e),
			(this.i = 0),
			(this.n = void 0),
			(this.t = void 0),
			(this.W = t == null ? void 0 : t.watched),
			(this.Z = t == null ? void 0 : t.unwatched),
			(this.name = t == null ? void 0 : t.name);
	}
	(Ue.prototype.brand = OA),
		(Ue.prototype.h = function () {
			return !0;
		}),
		(Ue.prototype.S = function (e) {
			var t = this,
				r = this.t;
			r !== e &&
				e.e === void 0 &&
				((e.x = r),
				(this.t = e),
				r !== void 0
					? (r.e = e)
					: Tg(function () {
							var n;
							(n = t.W) == null || n.call(t);
						}));
		}),
		(Ue.prototype.U = function (e) {
			var t = this;
			if (this.t !== void 0) {
				var r = e.e,
					n = e.x;
				r !== void 0 && ((r.x = n), (e.e = void 0)),
					n !== void 0 && ((n.e = r), (e.x = void 0)),
					e === this.t &&
						((this.t = n),
						n === void 0 &&
							Tg(function () {
								var o;
								(o = t.Z) == null || o.call(t);
							}));
			}
		}),
		(Ue.prototype.subscribe = function (e) {
			var t = this;
			return uo(
				function () {
					var r = t.value,
						n = ve;
					ve = void 0;
					try {
						e(r);
					} finally {
						ve = n;
					}
				},
				{ name: "sub" },
			);
		}),
		(Ue.prototype.valueOf = function () {
			return this.value;
		}),
		(Ue.prototype.toString = function () {
			return this.value + "";
		}),
		(Ue.prototype.toJSON = function () {
			return this.value;
		}),
		(Ue.prototype.peek = function () {
			var e = ve;
			ve = void 0;
			try {
				return this.value;
			} finally {
				ve = e;
			}
		}),
		Object.defineProperty(Ue.prototype, "value", {
			get: function () {
				var e = Eg(this);
				return e !== void 0 && (e.i = this.i), this.v;
			},
			set: function (e) {
				if (e !== this.v) {
					if (Hu > 100) throw new Error("Cycle detected");
					(this.v = e), this.i++, oa++, br++;
					try {
						for (var t = this.t; t !== void 0; t = t.x) t.t.N();
					} finally {
						na();
					}
				}
			},
		});
	function Ag(e, t) {
		return new Ue(e, t);
	}
	function Pg(e) {
		for (var t = e.s; t !== void 0; t = t.n)
			if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
		return !1;
	}
	function Rg(e) {
		for (var t = e.s; t !== void 0; t = t.n) {
			var r = t.S.n;
			if (
				(r !== void 0 && (t.r = r), (t.S.n = t), (t.i = -1), t.n === void 0)
			) {
				e.s = t;
				break;
			}
		}
	}
	function Og(e) {
		for (var t = e.s, r = void 0; t !== void 0; ) {
			var n = t.p;
			t.i === -1
				? (t.S.U(t), n !== void 0 && (n.n = t.n), t.n !== void 0 && (t.n.p = n))
				: (r = t),
				(t.S.n = t.r),
				t.r !== void 0 && (t.r = void 0),
				(t = n);
		}
		e.s = r;
	}
	function un(e, t) {
		Ue.call(this, void 0),
			(this.x = e),
			(this.s = void 0),
			(this.g = oa - 1),
			(this.f = 4),
			(this.W = t == null ? void 0 : t.watched),
			(this.Z = t == null ? void 0 : t.unwatched),
			(this.name = t == null ? void 0 : t.name);
	}
	(un.prototype = new Ue()),
		(un.prototype.h = function () {
			if (((this.f &= -3), 1 & this.f)) return !1;
			if ((36 & this.f) == 32 || ((this.f &= -5), this.g === oa)) return !0;
			if (((this.g = oa), (this.f |= 1), this.i > 0 && !Pg(this)))
				return (this.f &= -2), !0;
			var e = ve;
			try {
				Rg(this), (ve = this);
				var t = this.x();
				(16 & this.f || this.v !== t || this.i === 0) &&
					((this.v = t), (this.f &= -17), this.i++);
			} catch (r) {
				(this.v = r), (this.f |= 16), this.i++;
			}
			return (ve = e), Og(this), (this.f &= -2), !0;
		}),
		(un.prototype.S = function (e) {
			if (this.t === void 0) {
				this.f |= 36;
				for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
			}
			Ue.prototype.S.call(this, e);
		}),
		(un.prototype.U = function (e) {
			if (
				this.t !== void 0 &&
				(Ue.prototype.U.call(this, e), this.t === void 0)
			) {
				this.f &= -33;
				for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
			}
		}),
		(un.prototype.N = function () {
			if (!(2 & this.f)) {
				this.f |= 6;
				for (var e = this.t; e !== void 0; e = e.x) e.t.N();
			}
		}),
		Object.defineProperty(un.prototype, "value", {
			get: function () {
				if (1 & this.f) throw new Error("Cycle detected");
				var e = Eg(this);
				if ((this.h(), e !== void 0 && (e.i = this.i), 16 & this.f))
					throw this.v;
				return this.v;
			},
		});
	function Mg(e, t) {
		return new un(e, t);
	}
	function Lg(e) {
		var t = e.u;
		if (((e.u = void 0), typeof t == "function")) {
			br++;
			var r = ve;
			ve = void 0;
			try {
				t();
			} catch (n) {
				throw ((e.f &= -2), (e.f |= 8), Vu(e), n);
			} finally {
				(ve = r), na();
			}
		}
	}
	function Vu(e) {
		for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
		(e.x = void 0), (e.s = void 0), Lg(e);
	}
	function MA(e) {
		if (ve !== this) throw new Error("Out-of-order effect");
		Og(this), (ve = e), (this.f &= -2), 8 & this.f && Vu(this), na();
	}
	function lo(e, t) {
		(this.x = e),
			(this.u = void 0),
			(this.s = void 0),
			(this.o = void 0),
			(this.f = 32),
			(this.name = t == null ? void 0 : t.name);
	}
	(lo.prototype.c = function () {
		var e = this.S();
		try {
			if (8 & this.f || this.x === void 0) return;
			var t = this.x();
			typeof t == "function" && (this.u = t);
		} finally {
			e();
		}
	}),
		(lo.prototype.S = function () {
			if (1 & this.f) throw new Error("Cycle detected");
			(this.f |= 1), (this.f &= -9), Lg(this), Rg(this), br++;
			var e = ve;
			return (ve = this), MA.bind(this, e);
		}),
		(lo.prototype.N = function () {
			2 & this.f || ((this.f |= 2), (this.o = fi), (fi = this));
		}),
		(lo.prototype.d = function () {
			(this.f |= 8), 1 & this.f || Vu(this);
		}),
		(lo.prototype.dispose = function () {
			this.d();
		});
	function uo(e, t) {
		var r = new lo(e, t);
		try {
			r.c();
		} catch (o) {
			throw (r.d(), o);
		}
		var n = r.d.bind(r);
		return (n[Symbol.dispose] = n), n;
	}
	var Zu,
		ia,
		LA = typeof window < "u" && !!window.__PREACT_SIGNALS_DEVTOOLS__,
		Ng = [],
		Dg = [];
	uo(function () {
		Zu = this.N;
	})();
	function co(e, t) {
		pe[e] = t.bind(null, pe[e] || function () {});
	}
	function sa(e) {
		if (ia) {
			var t = ia;
			(ia = void 0), t();
		}
		ia = e && e.S();
	}
	function jg(e) {
		var t = this,
			r = e.data,
			n = Ot(r);
		n.value = r;
		var o = Nr(function () {
				for (var a = t, l = t.__v; (l = l.__); )
					if (l.__c) {
						l.__c.__$f |= 4;
						break;
					}
				var u = Mg(function () {
						var p = n.value.value;
						return p === 0 ? 0 : p === !0 ? "" : p || "";
					}),
					d = Mg(function () {
						return !Array.isArray(u.value) && !Vc(u.value);
					}),
					c = uo(function () {
						if (((this.N = Bg), d.value)) {
							var p = u.value;
							a.__v &&
								a.__v.__e &&
								a.__v.__e.nodeType === 3 &&
								(a.__v.__e.data = p);
						}
					}),
					f = t.__$u.d;
				return (
					(t.__$u.d = function () {
						c(), f.call(this);
					}),
					[d, u]
				);
			}, []),
			i = o[0],
			s = o[1];
		return i.value ? s.peek() : s.value;
	}
	(jg.displayName = "ReactiveTextNode"),
		Object.defineProperties(Ue.prototype, {
			constructor: { configurable: !0, value: void 0 },
			type: { configurable: !0, value: jg },
			props: {
				configurable: !0,
				get: function () {
					return { data: this };
				},
			},
			__b: { configurable: !0, value: 1 },
		}),
		co("__b", function (e, t) {
			if (typeof t.type == "string") {
				var r,
					n = t.props;
				for (var o in n)
					if (o !== "children") {
						var i = n[o];
						i instanceof Ue &&
							(r || (t.__np = r = {}), (r[o] = i), (n[o] = i.peek()));
					}
			}
			e(t);
		}),
		co("__r", function (e, t) {
			if ((e(t), t.type !== Tt)) {
				sa();
				var r,
					n = t.__c;
				n &&
					((n.__$f &= -2),
					(r = n.__$u) === void 0 &&
						(n.__$u = r =
							(function (o, i) {
								var s;
								return (
									uo(
										function () {
											s = this;
										},
										{ name: i },
									),
									(s.c = o),
									s
								);
							})(
								function () {
									var o;
									LA && ((o = r.y) == null || o.call(r)),
										(n.__$f |= 1),
										n.setState({});
								},
								typeof t.type == "function"
									? t.type.displayName || t.type.name
									: "",
							))),
					sa(r);
			}
		}),
		co("__e", function (e, t, r, n) {
			sa(), e(t, r, n);
		}),
		co("diffed", function (e, t) {
			sa();
			var r;
			if (typeof t.type == "string" && (r = t.__e)) {
				var n = t.__np,
					o = t.props;
				if (n) {
					var i = r.U;
					if (i)
						for (var s in i) {
							var a = i[s];
							a !== void 0 && !(s in n) && (a.d(), (i[s] = void 0));
						}
					else (i = {}), (r.U = i);
					for (var l in n) {
						var u = i[l],
							d = n[l];
						u === void 0 ? ((u = NA(r, l, d, o)), (i[l] = u)) : u.o(d, o);
					}
				}
			}
			e(t);
		});
	function NA(e, t, r, n) {
		var o = t in e && e.ownerSVGElement === void 0,
			i = Ag(r);
		return {
			o: function (s, a) {
				(i.value = s), (n = a);
			},
			d: uo(function () {
				this.N = Bg;
				var s = i.value.value;
				n[t] !== s &&
					((n[t] = s),
					o
						? (e[t] = s)
						: s != null && (s !== !1 || t[4] === "-")
							? e.setAttribute(t, s)
							: e.removeAttribute(t));
			}),
		};
	}
	co("unmount", function (e, t) {
		if (typeof t.type == "string") {
			var r = t.__e;
			if (r) {
				var n = r.U;
				if (n) {
					r.U = void 0;
					for (var o in n) {
						var i = n[o];
						i && i.d();
					}
				}
			}
		} else {
			var s = t.__c;
			if (s) {
				var a = s.__$u;
				a && ((s.__$u = void 0), a.d());
			}
		}
		e(t);
	}),
		co("__h", function (e, t, r, n) {
			(n < 3 || n === 9) && (t.__$f |= 2), e(t, r, n);
		}),
		($o.prototype.shouldComponentUpdate = function (e, t) {
			if (this.__R) return !0;
			var r = this.__$u,
				n = r && r.s !== void 0;
			for (var o in t) return !0;
			if (this.__f || (typeof this.u == "boolean" && this.u === !0)) {
				var i = 2 & this.__$f;
				if (!(n || i || 4 & this.__$f) || 1 & this.__$f) return !0;
			} else if (!(n || 4 & this.__$f) || 3 & this.__$f) return !0;
			for (var s in e)
				if (s !== "__source" && e[s] !== this.props[s]) return !0;
			for (var a in this.props) if (!(a in e)) return !0;
			return !1;
		});
	function Ot(e, t) {
		return Nr(function () {
			return Ag(e, t);
		}, []);
	}
	var DA =
			typeof requestAnimationFrame > "u"
				? setTimeout
				: function (e) {
						var t = function () {
								clearTimeout(r), cancelAnimationFrame(n), e();
							},
							r = setTimeout(t, 35),
							n = requestAnimationFrame(t);
					},
		jA = function (e) {
			queueMicrotask(function () {
				queueMicrotask(e);
			});
		};
	function BA() {
		zg(function () {
			for (var e; (e = Ng.shift()); ) Zu.call(e);
		});
	}
	function UA() {
		Ng.push(this) === 1 && (pe.requestAnimationFrame || DA)(BA);
	}
	function FA() {
		zg(function () {
			for (var e; (e = Dg.shift()); ) Zu.call(e);
		});
	}
	function Bg() {
		Dg.push(this) === 1 && (pe.requestAnimationFrame || jA)(FA);
	}
	function Ug(e, t) {
		var r = ke(e);
		(r.current = e),
			Te(function () {
				return uo(function () {
					return (this.N = UA), r.current();
				}, t);
			}, []);
	}
	function HA(e, t) {
		return e === t;
	}
	function Ve(e, t, r = HA) {
		const n = ke(t),
			o = ke(r);
		(n.current = t), (o.current = r);
		const [i, s] = De(() => (e ? t(e.getSnapshot()) : void 0));
		return (
			Te(() => {
				if (!e) return;
				const a = () => {
					const u = n.current(e.getSnapshot());
					s((d) => (o.current(d, u) ? d : u));
				};
				a();
				const { unsubscribe: l } = e.subscribe(a);
				return l;
			}, [e]),
			i
		);
	}
	var VA = 0;
	function _(e, t, r, n, o, i) {
		t || (t = {});
		var s,
			a,
			l = t;
		if ("ref" in l)
			for (a in ((l = {}), t)) a == "ref" ? (s = t[a]) : (l[a] = t[a]);
		var u = {
			type: e,
			props: l,
			key: r,
			ref: s,
			__k: null,
			__: null,
			__b: 0,
			__e: null,
			__c: null,
			constructor: void 0,
			__v: --VA,
			__i: -1,
			__u: 0,
			__source: o,
			__self: i,
		};
		if (typeof e == "function" && (s = e.defaultProps))
			for (a in s) l[a] === void 0 && (l[a] = s[a]);
		return pe.vnode && pe.vnode(u), u;
	}
	const hi = Xw(void 0),
		ZA = ({
			survey: e,
			state: t,
			children: r,
			api: n,
			captureMachine: o,
			variables: i,
		}) => {
			const s = Ot(!0);
			Ug(() => {
				if (s.value === !1) {
					const u = setTimeout(() => {
						s.value = !0;
					}, 500);
					return () => clearTimeout(u);
				}
			});
			const a = Ve(o, (u) => u.context.language),
				l = Nr(() => {
					const u = lI(e, a);
					return { ...u, cards: u.cards.map((d) => $I(d, i)) };
				}, [e, a, i]);
			return _(hi.Provider, {
				value: {
					api: n,
					survey: l,
					state: t,
					captureMachine: o,
					cardValidState: s,
				},
				children: r,
			});
		};
	function aa() {
		const e = qi(hi);
		if (!e) throw new Error("useSurvey must be used within a SkyraProvider");
		return e.survey;
	}
	function qA() {
		const e = qi(hi);
		if (!e)
			throw new Error("useSessionState must be used within a SkyraProvider");
		return e.state;
	}
	function qu() {
		const e = qi(hi);
		if (!e)
			throw new Error("useCaptureMachine must be used within a SkyraProvider");
		return e.captureMachine;
	}
	function wr() {
		const e = qi(hi);
		if (!e)
			throw new Error("useCardValidState must be used within a SkyraProvider");
		return e.cardValidState;
	}
	function cn() {
		const e = qu();
		return Ve(e, (r) => r.context.language);
	}
	const Mt =
			':host(.skyra-ui-host){box-sizing:border-box;color-scheme:inherit;--skyra-app-font-unit: calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1) / 16);--skyra-app-base-font-size: var(--skyra-font-size, 16px);--skyra-ui-surface: var(--skyra-bg-color, #f2fafc);--skyra-ui-default-text: var(--skyra-text-color, light-dark(#151515, #e5eaf2));--skyra-ui-text: var(--skyra-authored-text-color, var(--skyra-ui-default-text));--skyra-ui-muted: var(--skyra-muted-text-color, var(--skyra-interface-color, #4a4a4a));--skyra-ui-interface: var(--skyra-interface-color, var(--skyra-ui-muted));--skyra-ui-border: var(--skyra-border-color, var(--skyra-interface-color, #151515));--skyra-ui-action: var(--skyra-action-color, #151515);--skyra-ui-action-text: var(--skyra-action-text-color, #ffffff);--skyra-ui-secondary: var(--skyra-secondary-color, #ffffff);--skyra-ui-focus: var(--skyra-focus-color, var(--skyra-action-color, #151515));--skyra-ui-error: var(--skyra-error-color, #b42318);--skyra-ui-warning: var(--skyra-warning-color, #b54708);--skyra-ui-default-card-border: var(--skyra-app-border, light-dark(rgba(255, 255, 255, .4), rgba(0, 96, 180, .45)));--skyra-ui-default-card-background: var(--skyra-app-surface, linear-gradient(to bottom right, light-dark(#ffffff, #101827) 0%, light-dark(#f2fafc, #0d1421) 100%));--skyra-ui-default-content-background: var(--skyra-app-surface, linear-gradient(119deg, light-dark(rgba(255, 255, 255, 0), rgba(10, 18, 34, 0)) 0%, light-dark(rgba(0, 120, 198, .03), rgba(10, 18, 34, 0)) 100%), var(--skyra-ui-secondary));--skyra-ui-default-content-divider: light-dark(rgba(202, 217, 246, .4), rgba(99, 123, 157, .16));--skyra-ui-default-button-border: light-dark(rgba(13, 71, 161, .1), transparent);--skyra-ui-default-button-background: var(--skyra-app-secondary, linear-gradient(to bottom right, light-dark(#ffffff, rgba(0, 96, 180, .4)), light-dark(#f6f9ff, rgba(0, 96, 180, .4))));--skyra-ui-button-shadow: inset 0 1px 0 light-dark(rgba(255, 255, 255, .7), transparent), 0 2px 8px light-dark(rgba(15, 23, 42, .06), transparent), 0 8px 24px -6px light-dark(rgba(76, 132, 255, .08), transparent);--skyra-ui-primary-button-shadow: inset 0 2px 0 light-dark(rgba(255, 255, 255, .08), rgba(255, 255, 255, .4)), 0 6px 16px light-dark(rgba(0, 95, 243, .15), rgba(0, 0, 0, .2)), 0 4px 10px light-dark(rgba(3, 24, 74, .1), rgba(0, 0, 0, .15)), 0 0 24px light-dark(rgba(0, 95, 243, .15), rgba(87, 120, 168, .04));--skyra-ui-default-soft-border: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 7%, transparent), rgba(0, 96, 180, .45));--skyra-ui-default-soft-interface: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 5%, transparent), transparent);--skyra-ui-default-selected-interface: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 20%, transparent), #080f1b);--skyra-ui-language-highlight: light-dark(var(--skyra-ui-selected-interface), rgba(26, 83, 158, .7));--skyra-ui-default-option-background: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 6%, transparent), transparent);--skyra-ui-default-control-background: light-dark(var(--skyra-ui-secondary), #0c1523);--skyra-ui-default-control-border: light-dark(#9bbbdb, var(--skyra-ui-card-border));--skyra-ui-default-control-focus: light-dark(#4082c5, #69abff);--skyra-ui-control-placeholder: light-dark(color-mix(in srgb, var(--skyra-ui-text) 55%, transparent), #6b86a6);--skyra-ui-consent-background: #ffffff;--skyra-ui-kbd-border: light-dark(var(--skyra-ui-border), #315f9e);--skyra-ui-kbd-background: light-dark(#f0f7fe, #121d2d);--skyra-ui-kbd-text: var(--skyra-ui-text);--skyra-ui-kbd-shadow: 2px 2px 0 color-mix(in srgb, var(--skyra-ui-border) 24%, transparent);--skyra-ui-checkbox-border: light-dark(var(--skyra-ui-action), #548bce);--skyra-ui-checkbox-background: light-dark(transparent, #0c1523);--skyra-ui-checkbox-selected-background: var(--skyra-ui-action);--skyra-ui-checkbox-selected-text: var(--skyra-ui-action-text);--skyra-ui-default-option-scroll-fade: var(--skyra-ui-secondary);--skyra-ui-default-shadow: var(--skyra-shadow-md, 0 3px 8px rgba(15, 18, 114, .12), 0 0 32px rgba(36, 204, 255, .1), 0 0 80px rgba(154, 154, 154, .18));--skyra-ui-card-border: var(--skyra-authored-border-color, var(--skyra-ui-default-card-border));--skyra-ui-card-background: var(--skyra-authored-bg-color, var(--skyra-ui-default-card-background));--skyra-ui-content-background: var(--skyra-authored-secondary-color, var(--skyra-ui-default-content-background));--skyra-ui-content-divider: var(--skyra-authored-border-color, var(--skyra-ui-default-content-divider));--skyra-ui-button-border: var(--skyra-authored-border-color, var(--skyra-ui-default-button-border));--skyra-ui-button-background: var(--skyra-authored-secondary-color, var(--skyra-ui-default-button-background));--skyra-ui-soft-border: var(--skyra-authored-border-color, var(--skyra-ui-default-soft-border));--skyra-ui-soft-interface: var(--skyra-ui-default-soft-interface);--skyra-ui-selected-interface: var(--skyra-ui-default-selected-interface);--skyra-ui-soft-action: var(--skyra-ui-default-selected-interface);--skyra-ui-option-background: var(--skyra-ui-default-option-background);--skyra-ui-control-background: var(--skyra-authored-secondary-color, var(--skyra-ui-default-control-background));--skyra-ui-control-border: var(--skyra-authored-border-color, var(--skyra-ui-default-control-border));--skyra-ui-control-focus: var(--skyra-ui-default-control-focus);--skyra-ui-option-scroll-fade: var(--skyra-authored-secondary-color, var(--skyra-ui-default-option-scroll-fade));--skyra-ui-shadow: var(--skyra-authored-shadow-md, var(--skyra-ui-default-shadow));font-family:var(--skyra-font-body, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);font-size:calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color:var(--skyra-ui-text)}:host(.skyra-ui-host),:host(.skyra-ui-host) *,:host(.skyra-ui-host) *:before,:host(.skyra-ui-host) *:after{box-sizing:inherit}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}:host(.skyra-ui-host)[hidden]{display:none}',
		WA = `${Mt}
:host(.skyra-ui-host){display:flex;justify-content:space-between;gap:8px}:host(.skyra-ui-host[align="end"]){justify-content:flex-end}:host(.skyra-ui-host[stacked]){flex-direction:column}:host(.skyra-ui-host[stacked]) skyra-survey-button{width:100%}`,
		KA = `${Mt}
:host(.skyra-ui-host){display:inline-block}:host(.skyra-ui-host) button{box-sizing:border-box;height:auto;min-height:32px;min-width:75px;padding:6px 14px;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-button-border);border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-button-background, var(--skyra-ui-secondary));box-shadow:var(--skyra-authored-shadow-sm, var(--skyra-ui-button-shadow));color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 13);line-height:1.2;overflow-wrap:anywhere;cursor:pointer}:host([variant="primary"]) button{border-color:var(--skyra-ui-action);background:var(--skyra-authored-action-color, radial-gradient(circle at 50% 0%, light-dark(rgba(255, 255, 255, .16), rgba(255, 255, 255, 0)), rgba(255, 255, 255, 0) 100%), var(--skyra-ui-action));box-shadow:var(--skyra-authored-shadow-sm, var(--skyra-ui-primary-button-shadow));color:var(--skyra-ui-action-text);text-shadow:0 1px 0 light-dark(rgba(0,0,0,.15),transparent)}:host([variant="chrome"]) button{display:inline-grid;width:24px;height:24px;min-width:24px;min-height:24px;padding:0;place-items:center;border:0;background:transparent;box-shadow:none;color:var(--skyra-ui-text);text-shadow:none}:host([variant="chrome"]) slot::slotted(svg){width:15px;height:15px;color:var(--skyra-ui-text);fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}:host([variant="chrome"][label="Hide"]) slot::slotted(svg),:host([variant="chrome"]) slot::slotted(.workbench-icon-minimize){transform:translateY(3px)}:host([variant="chrome"][label="Close"]) slot::slotted(svg){stroke-width:2.5}:host([disabled]) button{cursor:not-allowed;opacity:.45}:host button:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:var(--skyra-focus-ring-offset, 2px)}`,
		JA = `${Mt}
:host(.skyra-ui-host){display:block;width:100%}:host(.skyra-ui-host) .card{position:relative;box-sizing:border-box;display:grid;gap:0;width:100%;overflow:hidden;padding:0;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-card-border);border-radius:var(--skyra-card-radius, var(--skyra-radius-lg, 10px));background:var(--skyra-ui-card-background);box-shadow:var(--skyra-card-shadow, var(--skyra-ui-shadow))}::slotted(.chrome){display:flex;align-items:center;justify-content:space-between;gap:12px;height:var(--skyra-app-chrome-height, 39px);min-height:var(--skyra-app-control-size, 39px);padding:0 6px 0 24px}:host([mode="inline"]:not([has-language-picker])) ::slotted(.chrome){position:var(--skyra-app-chrome-position, absolute);top:0;right:0;z-index:1;width:auto}:host(.skyra-ui-host) .content{display:grid;gap:0;padding:var(--skyra-card-padding, 24px);background:var(--skyra-ui-content-background);box-shadow:0 -1px 0 var(--skyra-ui-content-divider)}:host([mode="inline"]:not([has-language-picker])) .content{box-shadow:none}:host([mode="popup"]) .card{background:var(--skyra-ui-content-background)}:host([mode="popup"]) .content{background:transparent}:host([mode="popup"]:not([has-language-picker])) .content{margin-top:-15px;padding-top:0;box-shadow:none}:host(.skyra-ui-host) .content>::slotted(skyra-survey-body){margin-bottom:20px}:host([mode="inline"]) .card{overflow:visible;padding:var(--skyra-authored-inline-padding, 0);border:var(--skyra-authored-container-border, 0 solid transparent);background:var(--skyra-authored-bg-color, transparent);box-shadow:var(--skyra-authored-shadow-md, none)}:host([mode="inline"]) .content{padding:0;background:transparent;box-shadow:none}:host([mode="inline"]) ::slotted(.chrome){padding-inline:0}:host([mode="inline"][has-chrome]:not([has-language-picker])) .content{margin-top:-15px;padding-top:0}:host([mode="link"]) .card{max-width:var(--skyra-link-card-max-width, 672px);margin:0 auto;box-shadow:var(--skyra-link-card-shadow, none)}:host([highlight~="surface"]) .card{outline:2px dashed color-mix(in srgb,var(--skyra-ui-action) 65%,transparent);outline-offset:4px}`,
		GA = `${Mt}
:host(.skyra-ui-host){display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%}:host(.skyra-ui-host) .actions{display:flex;align-items:center;justify-content:flex-end;gap:2px;margin-left:auto}:host(.skyra-ui-host) button{display:inline-grid;width:var(--skyra-app-control-size, 24px);height:var(--skyra-app-control-size, 24px);border-radius:var(--skyra-radius-sm, 4px);padding:0;place-items:center;border:0;background:transparent;color:var(--skyra-ui-text);cursor:pointer}:host(.skyra-ui-host) button svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}:host(.skyra-ui-host) .minimize svg{transform:translateY(3px)}:host(.skyra-ui-host) .close svg{stroke-width:2.5}:host(.skyra-ui-host) button:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:var(--skyra-focus-ring-offset, 2px)}`,
		Wu = `${Mt}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) input,:host(.skyra-ui-host) textarea,:host(.skyra-ui-host) select{box-sizing:border-box;width:100%;min-height:36px;padding:7px 12px;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-control-border);border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-control-background);color:var(--skyra-ui-text);font:inherit;font-size:max(var(--skyra-control-min-font-size, 0px),calc(var(--skyra-app-font-unit, 1px) * 13))}:host(.skyra-ui-host) input::-moz-placeholder,:host(.skyra-ui-host) textarea::-moz-placeholder{color:var(--skyra-ui-control-placeholder)}:host(.skyra-ui-host) input::placeholder,:host(.skyra-ui-host) textarea::placeholder{color:var(--skyra-ui-control-placeholder)}:host(.skyra-ui-host) textarea{height:72px;min-height:72px;resize:vertical}:host(.skyra-ui-host) input{height:36px}:host(.skyra-ui-host) input,:host(.skyra-ui-host) textarea{font-weight:400;line-height:normal;letter-spacing:0}:host(.skyra-ui-host) input:focus-visible,:host(.skyra-ui-host) textarea:focus-visible,:host(.skyra-ui-host) select:focus-visible{outline:var(--skyra-authored-focus-outline, none);outline-offset:var(--skyra-focus-ring-offset, 2px);border-color:var(--skyra-ui-control-focus);background:var(--skyra-ui-control-background)}:host([invalid]) input,:host([invalid]) textarea,:host([invalid]) select{border-color:var(--skyra-ui-error)}:host(.skyra-ui-host) label{position:relative;display:inline-flex;align-items:center}:host(.skyra-ui-host) label select{max-width:160px;min-height:24px;padding:0 18px 0 0;-webkit-appearance:none;-moz-appearance:none;appearance:none;border:0;background:transparent;color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 12);line-height:1}:host(.skyra-ui-host) .chevron{position:absolute;right:0;width:12px;height:12px;color:var(--skyra-ui-text);stroke-linecap:round;stroke-linejoin:round;pointer-events:none;stroke-width:1.5}`,
		YA = `${Mt}
:host(.skyra-ui-host){display:block;color:var(--skyra-ui-error);font-size:calc(var(--skyra-app-font-unit, 1px) * 13);line-height:1.35}:host([tone="warning"]){color:var(--skyra-ui-warning)}`,
		XA = `${Mt}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) button{box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;min-height:var(--skyra-app-control-size, 24px);padding:5px 10px;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-soft-border);border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-option-background);color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 13);font-weight:400;line-height:1.2;text-align:left;cursor:pointer}:host([variant="single"][layout="horizontal"]) button,:host([variant="multi"][layout="horizontal"]) button{width:auto;max-width:100%;white-space:var(--skyra-app-option-white-space, nowrap)}:host([variant="likert"][layout="horizontal"]) button{flex-direction:column;justify-content:flex-start;height:100%;min-width:0;min-height:64px;padding:8px 3px;background:var(--skyra-ui-soft-interface);text-align:center}:host([variant="likert"][layout="horizontal"][has-emoji]) button{min-height:84px}:host([variant="likert"][layout="horizontal"][compact]) button{justify-content:center;min-height:max(44px,var(--skyra-app-control-size, 44px));padding:4px 0}:host([variant="multi"]) button{gap:7px;background:var(--skyra-ui-soft-interface)}:host([variant="multi"]) button:hover{background:var(--skyra-ui-selected-interface)}:host(.skyra-ui-host) button:hover{border-color:var(--skyra-ui-soft-border);background:var(--skyra-ui-soft-action)}:host([selected]) button,:host([selected]) button:hover{border-color:var(--skyra-ui-action);background:var(--skyra-ui-action);color:var(--skyra-ui-action-text)}:host([variant="single"][selected]) button,:host([variant="single"][selected]) button:hover{border-color:light-dark(var(--skyra-ui-soft-border),var(--skyra-ui-interface));background:var(--skyra-ui-selected-interface);color:var(--skyra-ui-text)}:host([variant="multi"][selected]) button,:host([variant="multi"][selected]) button:hover{border-color:light-dark(var(--skyra-ui-soft-border),var(--skyra-ui-interface));background:var(--skyra-ui-selected-interface);color:var(--skyra-ui-text)}:host([variant="likert"][selected]) button,:host([variant="likert"][selected]) button:hover{border-color:light-dark(var(--skyra-ui-soft-border),var(--skyra-ui-interface));background:var(--skyra-ui-selected-interface);color:var(--skyra-ui-text)}:host([disabled]) button{cursor:not-allowed;opacity:.45}:host([blocked]) button{cursor:not-allowed}:host(.skyra-ui-host) button:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:var(--skyra-focus-ring-offset, 2px)}:host(.skyra-ui-host) .indicator{width:16px;height:16px;margin-left:auto;color:inherit;opacity:0}:host([selected]) .indicator{opacity:1}:host(.skyra-ui-host) .checkbox{display:inline-grid;width:14px;height:14px;flex:0 0 auto;place-items:center;border:var(--skyra-authored-border-width, 1.5px) var(--skyra-border-style, solid) var(--skyra-authored-border-color, var(--skyra-ui-checkbox-border));border-radius:var(--skyra-authored-radius-sm, 3px);background:var(--skyra-ui-checkbox-background)}:host(.skyra-ui-host) .checkbox[data-checked=true]{border-color:var(--skyra-ui-action);background:var(--skyra-ui-checkbox-selected-background)}:host(.skyra-ui-host) .checkbox-check{width:11px;height:11px;color:var(--skyra-ui-checkbox-selected-text);fill:transparent;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:3}:host(.skyra-ui-host) .radio-mark{box-sizing:border-box;display:inline-grid;width:16px;height:16px;flex:0 0 auto;place-items:center;border:1px solid currentColor;border-radius:999px}:host(.skyra-ui-host) .radio-mark:after{width:6px;height:6px;border-radius:999px;background:currentColor;content:"";opacity:0}:host([selected]) .radio-mark:after{opacity:1}:host(.skyra-ui-host) .shortcut{display:inline-grid;width:18px;height:18px;margin-left:auto;place-items:center;border:1px solid var(--skyra-ui-kbd-border);border-radius:3px;background:var(--skyra-ui-kbd-background);box-shadow:var(--skyra-ui-kbd-shadow);color:var(--skyra-ui-kbd-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 11);font-weight:600;line-height:1}:host([variant="likert"]) .likert-label{min-width:0;overflow-wrap:anywhere}:host([variant="likert"][layout="horizontal"]) .likert-label{min-height:calc(12px * 1.2 * 3);font-size:calc(var(--skyra-app-font-unit, 1px) * 12);font-weight:600;line-height:1.2}:host([variant="likert"][layout="horizontal"][compact]) .likert-label{min-height:0;font-size:calc(var(--skyra-app-font-unit, 1px) * 14);font-variant-numeric:tabular-nums;white-space:nowrap}:host([variant="likert"][layout="vertical"]) .likert-label{font-size:inherit;font-weight:inherit;line-height:inherit}:host(.skyra-ui-host) .emoji{display:block;font-size:calc(var(--skyra-app-font-unit, 1px) * 24);line-height:1}:host([variant="likert"][layout="horizontal"]) .emoji{font-size:calc(var(--skyra-app-font-unit, 1px) * 34)}`,
		Ku = `
:host(.skyra-ui-host) {
  box-sizing: border-box;
  display: block;
}

:host(.skyra-ui-host) button {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  height: auto;
  min-width: 75px;
  min-height: var(--skyra-app-control-size, 0px);
  padding: 8px 14px;
  border: var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-minimized-border, var(--skyra-ui-border));
  border-radius: var(--skyra-radius-sm, 6px);
  background: var(--skyra-authored-minimized-bg,
    radial-gradient(circle at 50% 0%, light-dark(rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0)), rgba(255, 255, 255, 0) 100%),
    var(--skyra-minimized-bg, var(--skyra-ui-action)));
  color: var(--skyra-minimized-text, var(--skyra-ui-action-text));
  box-shadow: var(--skyra-minimized-shadow, var(--skyra-ui-primary-button-shadow));
  font: inherit;
  font-size: calc(var(--skyra-app-font-unit, 1px) * 14);
  line-height: 1.4;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.15);
  cursor: pointer;
}

:host(.skyra-ui-host) .icon {
  width: 18px;
  height: 18px;
  flex: 0 0 auto;
}

:host(.skyra-ui-host) .icon-stroke {
  fill: transparent;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 2;
}

:host(.skyra-ui-host) button:focus-visible {
  outline: var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);
  outline-offset: var(--skyra-focus-ring-offset, 2px);
}
`,
		QA = `${Mt}
${Ku}`,
		eP = `${Mt}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) .fields{display:grid;gap:10px}:host(.skyra-ui-host) .field{display:grid;gap:5px}:host(.skyra-ui-host) .label,:host(.skyra-ui-host) .consent,:host(.skyra-ui-host) .terms{color:var(--skyra-ui-text);font-size:calc(13px * var(--skyra-app-text-scale, 1));line-height:1.35}:host(.skyra-ui-host) .label,:host(.skyra-ui-host) .consent{font-weight:500}:host(.skyra-ui-host) .consent-section{display:grid;gap:8px;padding-top:2px}:host(.skyra-ui-host) .terms{margin:0}:host(.skyra-ui-host) .terms a{color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px}:host(.skyra-ui-host) .consent{display:inline-flex;align-items:center;gap:8px}:host(.skyra-ui-host) .consent input{width:16px;height:16px;flex:0 0 auto;color-scheme:light;accent-color:var(--skyra-ui-consent-background);background-color:var(--skyra-ui-consent-background)}`,
		Fg = `${Mt}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) .heading{margin:0 0 10px;font-family:var(--skyra-font-heading, inherit);font-size:calc(var(--skyra-heading-size, calc(var(--skyra-app-base-font-size, 16px) * 1.25)) * var(--skyra-app-text-scale, 1));line-height:1.3;font-weight:600;letter-spacing:normal;color:var(--skyra-ui-text);text-wrap:balance}:host(.skyra-ui-host) .body{margin:0;color:var(--skyra-ui-text);font-size:calc(var(--skyra-body-size, calc(var(--skyra-app-base-font-size, 16px) * .875)) * var(--skyra-app-text-scale, 1));font-weight:400;line-height:1.5;letter-spacing:0;text-wrap:pretty}:host(.skyra-ui-host) .body a{color:var(--skyra-link-color, inherit)}:host(.skyra-ui-host) .body ::slotted(:first-child){margin-top:0}:host(.skyra-ui-host) .body ::slotted(:last-child){margin-bottom:0}`; /**
	 * @license
	 * Copyright 2019 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const la = globalThis,
		Ju =
			la.ShadowRoot &&
			(la.ShadyCSS === void 0 || la.ShadyCSS.nativeShadow) &&
			"adoptedStyleSheets" in Document.prototype &&
			"replace" in CSSStyleSheet.prototype,
		Hg = Symbol(),
		Vg = new WeakMap();
	let tP = class {
		constructor(t, r, n) {
			if (((this._$cssResult$ = !0), n !== Hg))
				throw Error(
					"CSSResult is not constructable. Use `unsafeCSS` or `css` instead.",
				);
			(this.cssText = t), (this.t = r);
		}
		get styleSheet() {
			let t = this.o;
			const r = this.t;
			if (Ju && t === void 0) {
				const n = r !== void 0 && r.length === 1;
				n && (t = Vg.get(r)),
					t === void 0 &&
						((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText),
						n && Vg.set(r, t));
			}
			return t;
		}
		toString() {
			return this.cssText;
		}
	};
	const Fe = (e) => new tP(typeof e == "string" ? e : e + "", void 0, Hg),
		rP = (e, t) => {
			if (Ju)
				e.adoptedStyleSheets = t.map((r) =>
					r instanceof CSSStyleSheet ? r : r.styleSheet,
				);
			else
				for (const r of t) {
					const n = document.createElement("style"),
						o = la.litNonce;
					o !== void 0 && n.setAttribute("nonce", o),
						(n.textContent = r.cssText),
						e.appendChild(n);
				}
		},
		Zg = Ju
			? (e) => e
			: (e) =>
					e instanceof CSSStyleSheet
						? ((t) => {
								let r = "";
								for (const n of t.cssRules) r += n.cssText;
								return Fe(r);
							})(e)
						: e; /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const {
			is: nP,
			defineProperty: oP,
			getOwnPropertyDescriptor: iP,
			getOwnPropertyNames: sP,
			getOwnPropertySymbols: aP,
			getPrototypeOf: lP,
		} = Object,
		kr = globalThis,
		qg = kr.trustedTypes,
		uP = qg ? qg.emptyScript : "",
		Gu = kr.reactiveElementPolyfillSupport,
		mi = (e, t) => e,
		ua = {
			toAttribute(e, t) {
				switch (t) {
					case Boolean:
						e = e ? uP : null;
						break;
					case Object:
					case Array:
						e = e == null ? e : JSON.stringify(e);
				}
				return e;
			},
			fromAttribute(e, t) {
				let r = e;
				switch (t) {
					case Boolean:
						r = e !== null;
						break;
					case Number:
						r = e === null ? null : Number(e);
						break;
					case Object:
					case Array:
						try {
							r = JSON.parse(e);
						} catch {
							r = null;
						}
				}
				return r;
			},
		},
		Yu = (e, t) => !nP(e, t),
		Wg = {
			attribute: !0,
			type: String,
			converter: ua,
			reflect: !1,
			useDefault: !1,
			hasChanged: Yu,
		};
	Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")),
		kr.litPropertyMetadata ?? (kr.litPropertyMetadata = new WeakMap());
	let po = class extends HTMLElement {
		static addInitializer(t) {
			this._$Ei(), (this.l ?? (this.l = [])).push(t);
		}
		static get observedAttributes() {
			return this.finalize(), this._$Eh && [...this._$Eh.keys()];
		}
		static createProperty(t, r = Wg) {
			if (
				(r.state && (r.attribute = !1),
				this._$Ei(),
				this.prototype.hasOwnProperty(t) &&
					((r = Object.create(r)).wrapped = !0),
				this.elementProperties.set(t, r),
				!r.noAccessor)
			) {
				const n = Symbol(),
					o = this.getPropertyDescriptor(t, n, r);
				o !== void 0 && oP(this.prototype, t, o);
			}
		}
		static getPropertyDescriptor(t, r, n) {
			const { get: o, set: i } = iP(this.prototype, t) ?? {
				get() {
					return this[r];
				},
				set(s) {
					this[r] = s;
				},
			};
			return {
				get: o,
				set(s) {
					const a = o == null ? void 0 : o.call(this);
					i == null || i.call(this, s), this.requestUpdate(t, a, n);
				},
				configurable: !0,
				enumerable: !0,
			};
		}
		static getPropertyOptions(t) {
			return this.elementProperties.get(t) ?? Wg;
		}
		static _$Ei() {
			if (this.hasOwnProperty(mi("elementProperties"))) return;
			const t = lP(this);
			t.finalize(),
				t.l !== void 0 && (this.l = [...t.l]),
				(this.elementProperties = new Map(t.elementProperties));
		}
		static finalize() {
			if (this.hasOwnProperty(mi("finalized"))) return;
			if (
				((this.finalized = !0),
				this._$Ei(),
				this.hasOwnProperty(mi("properties")))
			) {
				const r = this.properties,
					n = [...sP(r), ...aP(r)];
				for (const o of n) this.createProperty(o, r[o]);
			}
			const t = this[Symbol.metadata];
			if (t !== null) {
				const r = litPropertyMetadata.get(t);
				if (r !== void 0)
					for (const [n, o] of r) this.elementProperties.set(n, o);
			}
			this._$Eh = new Map();
			for (const [r, n] of this.elementProperties) {
				const o = this._$Eu(r, n);
				o !== void 0 && this._$Eh.set(o, r);
			}
			this.elementStyles = this.finalizeStyles(this.styles);
		}
		static finalizeStyles(t) {
			const r = [];
			if (Array.isArray(t)) {
				const n = new Set(t.flat(1 / 0).reverse());
				for (const o of n) r.unshift(Zg(o));
			} else t !== void 0 && r.push(Zg(t));
			return r;
		}
		static _$Eu(t, r) {
			const n = r.attribute;
			return n === !1
				? void 0
				: typeof n == "string"
					? n
					: typeof t == "string"
						? t.toLowerCase()
						: void 0;
		}
		constructor() {
			super(),
				(this._$Ep = void 0),
				(this.isUpdatePending = !1),
				(this.hasUpdated = !1),
				(this._$Em = null),
				this._$Ev();
		}
		_$Ev() {
			var t;
			(this._$ES = new Promise((r) => (this.enableUpdating = r))),
				(this._$AL = new Map()),
				this._$E_(),
				this.requestUpdate(),
				(t = this.constructor.l) == null || t.forEach((r) => r(this));
		}
		addController(t) {
			var r;
			(this._$EO ?? (this._$EO = new Set())).add(t),
				this.renderRoot !== void 0 &&
					this.isConnected &&
					((r = t.hostConnected) == null || r.call(t));
		}
		removeController(t) {
			var r;
			(r = this._$EO) == null || r.delete(t);
		}
		_$E_() {
			const t = new Map(),
				r = this.constructor.elementProperties;
			for (const n of r.keys())
				this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
			t.size > 0 && (this._$Ep = t);
		}
		createRenderRoot() {
			const t =
				this.shadowRoot ??
				this.attachShadow(this.constructor.shadowRootOptions);
			return rP(t, this.constructor.elementStyles), t;
		}
		connectedCallback() {
			var t;
			this.renderRoot ?? (this.renderRoot = this.createRenderRoot()),
				this.enableUpdating(!0),
				(t = this._$EO) == null ||
					t.forEach((r) => {
						var n;
						return (n = r.hostConnected) == null ? void 0 : n.call(r);
					});
		}
		enableUpdating(t) {}
		disconnectedCallback() {
			var t;
			(t = this._$EO) == null ||
				t.forEach((r) => {
					var n;
					return (n = r.hostDisconnected) == null ? void 0 : n.call(r);
				});
		}
		attributeChangedCallback(t, r, n) {
			this._$AK(t, n);
		}
		_$ET(t, r) {
			var i;
			const n = this.constructor.elementProperties.get(t),
				o = this.constructor._$Eu(t, n);
			if (o !== void 0 && n.reflect === !0) {
				const s = (
					((i = n.converter) == null ? void 0 : i.toAttribute) !== void 0
						? n.converter
						: ua
				).toAttribute(r, n.type);
				(this._$Em = t),
					s == null ? this.removeAttribute(o) : this.setAttribute(o, s),
					(this._$Em = null);
			}
		}
		_$AK(t, r) {
			var i, s;
			const n = this.constructor,
				o = n._$Eh.get(t);
			if (o !== void 0 && this._$Em !== o) {
				const a = n.getPropertyOptions(o),
					l =
						typeof a.converter == "function"
							? { fromAttribute: a.converter }
							: ((i = a.converter) == null ? void 0 : i.fromAttribute) !==
									void 0
								? a.converter
								: ua;
				this._$Em = o;
				const u = l.fromAttribute(r, a.type);
				(this[o] = u ?? ((s = this._$Ej) == null ? void 0 : s.get(o)) ?? u),
					(this._$Em = null);
			}
		}
		requestUpdate(t, r, n, o = !1, i) {
			var s;
			if (t !== void 0) {
				const a = this.constructor;
				if (
					(o === !1 && (i = this[t]),
					n ?? (n = a.getPropertyOptions(t)),
					!(
						(n.hasChanged ?? Yu)(i, r) ||
						(n.useDefault &&
							n.reflect &&
							i === ((s = this._$Ej) == null ? void 0 : s.get(t)) &&
							!this.hasAttribute(a._$Eu(t, n)))
					))
				)
					return;
				this.C(t, r, n);
			}
			this.isUpdatePending === !1 && (this._$ES = this._$EP());
		}
		C(t, r, { useDefault: n, reflect: o, wrapped: i }, s) {
			(n &&
				!(this._$Ej ?? (this._$Ej = new Map())).has(t) &&
				(this._$Ej.set(t, s ?? r ?? this[t]), i !== !0 || s !== void 0)) ||
				(this._$AL.has(t) ||
					(this.hasUpdated || n || (r = void 0), this._$AL.set(t, r)),
				o === !0 &&
					this._$Em !== t &&
					(this._$Eq ?? (this._$Eq = new Set())).add(t));
		}
		async _$EP() {
			this.isUpdatePending = !0;
			try {
				await this._$ES;
			} catch (r) {
				Promise.reject(r);
			}
			const t = this.scheduleUpdate();
			return t != null && (await t), !this.isUpdatePending;
		}
		scheduleUpdate() {
			return this.performUpdate();
		}
		performUpdate() {
			var n;
			if (!this.isUpdatePending) return;
			if (!this.hasUpdated) {
				if (
					(this.renderRoot ?? (this.renderRoot = this.createRenderRoot()),
					this._$Ep)
				) {
					for (const [i, s] of this._$Ep) this[i] = s;
					this._$Ep = void 0;
				}
				const o = this.constructor.elementProperties;
				if (o.size > 0)
					for (const [i, s] of o) {
						const { wrapped: a } = s,
							l = this[i];
						a !== !0 ||
							this._$AL.has(i) ||
							l === void 0 ||
							this.C(i, void 0, s, l);
					}
			}
			let t = !1;
			const r = this._$AL;
			try {
				(t = this.shouldUpdate(r)),
					t
						? (this.willUpdate(r),
							(n = this._$EO) == null ||
								n.forEach((o) => {
									var i;
									return (i = o.hostUpdate) == null ? void 0 : i.call(o);
								}),
							this.update(r))
						: this._$EM();
			} catch (o) {
				throw ((t = !1), this._$EM(), o);
			}
			t && this._$AE(r);
		}
		willUpdate(t) {}
		_$AE(t) {
			var r;
			(r = this._$EO) == null ||
				r.forEach((n) => {
					var o;
					return (o = n.hostUpdated) == null ? void 0 : o.call(n);
				}),
				this.hasUpdated || ((this.hasUpdated = !0), this.firstUpdated(t)),
				this.updated(t);
		}
		_$EM() {
			(this._$AL = new Map()), (this.isUpdatePending = !1);
		}
		get updateComplete() {
			return this.getUpdateComplete();
		}
		getUpdateComplete() {
			return this._$ES;
		}
		shouldUpdate(t) {
			return !0;
		}
		update(t) {
			this._$Eq &&
				(this._$Eq = this._$Eq.forEach((r) => this._$ET(r, this[r]))),
				this._$EM();
		}
		updated(t) {}
		firstUpdated(t) {}
	};
	(po.elementStyles = []),
		(po.shadowRootOptions = { mode: "open" }),
		(po[mi("elementProperties")] = new Map()),
		(po[mi("finalized")] = new Map()),
		Gu == null || Gu({ ReactiveElement: po }),
		(kr.reactiveElementVersions ?? (kr.reactiveElementVersions = [])).push(
			"2.1.2",
		); /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const gi = globalThis,
		Kg = (e) => e,
		ca = gi.trustedTypes,
		Jg = ca ? ca.createPolicy("lit-html", { createHTML: (e) => e }) : void 0,
		Gg = "$lit$",
		_r = `lit$${Math.random().toFixed(9).slice(2)}$`,
		Yg = "?" + _r,
		cP = `<${Yg}>`,
		dn = document,
		yi = () => dn.createComment(""),
		vi = (e) => e === null || (typeof e != "object" && typeof e != "function"),
		Xu = Array.isArray,
		dP = (e) =>
			Xu(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function",
		Qu = `[ 	
\f\r]`,
		bi = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
		Xg = /-->/g,
		Qg = />/g,
		pn = RegExp(
			`>|${Qu}(?:([^\\s"'>=/]+)(${Qu}*=${Qu}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,
			"g",
		),
		ey = /'/g,
		ty = /"/g,
		ry = /^(?:script|style|textarea|title)$/i,
		pP =
			(e) =>
			(t, ...r) => ({ _$litType$: e, strings: t, values: r }),
		Z = pP(1),
		Sr = Symbol.for("lit-noChange"),
		X = Symbol.for("lit-nothing"),
		ny = new WeakMap(),
		fn = dn.createTreeWalker(dn, 129);
	function oy(e, t) {
		if (!Xu(e) || !e.hasOwnProperty("raw"))
			throw Error("invalid template strings array");
		return Jg !== void 0 ? Jg.createHTML(t) : t;
	}
	const fP = (e, t) => {
		const r = e.length - 1,
			n = [];
		let o,
			i = t === 2 ? "<svg>" : t === 3 ? "<math>" : "",
			s = bi;
		for (let a = 0; a < r; a++) {
			const l = e[a];
			let u,
				d,
				c = -1,
				f = 0;
			for (; f < l.length && ((s.lastIndex = f), (d = s.exec(l)), d !== null); )
				(f = s.lastIndex),
					s === bi
						? d[1] === "!--"
							? (s = Xg)
							: d[1] !== void 0
								? (s = Qg)
								: d[2] !== void 0
									? (ry.test(d[2]) && (o = RegExp("</" + d[2], "g")), (s = pn))
									: d[3] !== void 0 && (s = pn)
						: s === pn
							? d[0] === ">"
								? ((s = o ?? bi), (c = -1))
								: d[1] === void 0
									? (c = -2)
									: ((c = s.lastIndex - d[2].length),
										(u = d[1]),
										(s = d[3] === void 0 ? pn : d[3] === '"' ? ty : ey))
							: s === ty || s === ey
								? (s = pn)
								: s === Xg || s === Qg
									? (s = bi)
									: ((s = pn), (o = void 0));
			const p = s === pn && e[a + 1].startsWith("/>") ? " " : "";
			i +=
				s === bi
					? l + cP
					: c >= 0
						? (n.push(u), l.slice(0, c) + Gg + l.slice(c) + _r + p)
						: l + _r + (c === -2 ? a : p);
		}
		return [
			oy(
				e,
				i + (e[r] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : ""),
			),
			n,
		];
	};
	class wi {
		constructor({ strings: t, _$litType$: r }, n) {
			let o;
			this.parts = [];
			let i = 0,
				s = 0;
			const a = t.length - 1,
				l = this.parts,
				[u, d] = fP(t, r);
			if (
				((this.el = wi.createElement(u, n)),
				(fn.currentNode = this.el.content),
				r === 2 || r === 3)
			) {
				const c = this.el.content.firstChild;
				c.replaceWith(...c.childNodes);
			}
			for (; (o = fn.nextNode()) !== null && l.length < a; ) {
				if (o.nodeType === 1) {
					if (o.hasAttributes())
						for (const c of o.getAttributeNames())
							if (c.endsWith(Gg)) {
								const f = d[s++],
									p = o.getAttribute(c).split(_r),
									h = /([.?@])?(.*)/.exec(f);
								l.push({
									type: 1,
									index: i,
									name: h[2],
									strings: p,
									ctor:
										h[1] === "."
											? mP
											: h[1] === "?"
												? gP
												: h[1] === "@"
													? yP
													: da,
								}),
									o.removeAttribute(c);
							} else
								c.startsWith(_r) &&
									(l.push({ type: 6, index: i }), o.removeAttribute(c));
					if (ry.test(o.tagName)) {
						const c = o.textContent.split(_r),
							f = c.length - 1;
						if (f > 0) {
							o.textContent = ca ? ca.emptyScript : "";
							for (let p = 0; p < f; p++)
								o.append(c[p], yi()),
									fn.nextNode(),
									l.push({ type: 2, index: ++i });
							o.append(c[f], yi());
						}
					}
				} else if (o.nodeType === 8)
					if (o.data === Yg) l.push({ type: 2, index: i });
					else {
						let c = -1;
						for (; (c = o.data.indexOf(_r, c + 1)) !== -1; )
							l.push({ type: 7, index: i }), (c += _r.length - 1);
					}
				i++;
			}
		}
		static createElement(t, r) {
			const n = dn.createElement("template");
			return (n.innerHTML = t), n;
		}
	}
	function fo(e, t, r = e, n) {
		var s, a;
		if (t === Sr) return t;
		let o = n !== void 0 ? ((s = r._$Co) == null ? void 0 : s[n]) : r._$Cl;
		const i = vi(t) ? void 0 : t._$litDirective$;
		return (
			(o == null ? void 0 : o.constructor) !== i &&
				((a = o == null ? void 0 : o._$AO) == null || a.call(o, !1),
				i === void 0 ? (o = void 0) : ((o = new i(e)), o._$AT(e, r, n)),
				n !== void 0 ? ((r._$Co ?? (r._$Co = []))[n] = o) : (r._$Cl = o)),
			o !== void 0 && (t = fo(e, o._$AS(e, t.values), o, n)),
			t
		);
	}
	class hP {
		constructor(t, r) {
			(this._$AV = []), (this._$AN = void 0), (this._$AD = t), (this._$AM = r);
		}
		get parentNode() {
			return this._$AM.parentNode;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		u(t) {
			const {
					el: { content: r },
					parts: n,
				} = this._$AD,
				o = ((t == null ? void 0 : t.creationScope) ?? dn).importNode(r, !0);
			fn.currentNode = o;
			let i = fn.nextNode(),
				s = 0,
				a = 0,
				l = n[0];
			for (; l !== void 0; ) {
				if (s === l.index) {
					let u;
					l.type === 2
						? (u = new ho(i, i.nextSibling, this, t))
						: l.type === 1
							? (u = new l.ctor(i, l.name, l.strings, this, t))
							: l.type === 6 && (u = new vP(i, this, t)),
						this._$AV.push(u),
						(l = n[++a]);
				}
				s !== (l == null ? void 0 : l.index) && ((i = fn.nextNode()), s++);
			}
			return (fn.currentNode = dn), o;
		}
		p(t) {
			let r = 0;
			for (const n of this._$AV)
				n !== void 0 &&
					(n.strings !== void 0
						? (n._$AI(t, n, r), (r += n.strings.length - 2))
						: n._$AI(t[r])),
					r++;
		}
	}
	class ho {
		get _$AU() {
			var t;
			return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
		}
		constructor(t, r, n, o) {
			(this.type = 2),
				(this._$AH = X),
				(this._$AN = void 0),
				(this._$AA = t),
				(this._$AB = r),
				(this._$AM = n),
				(this.options = o),
				(this._$Cv = (o == null ? void 0 : o.isConnected) ?? !0);
		}
		get parentNode() {
			let t = this._$AA.parentNode;
			const r = this._$AM;
			return (
				r !== void 0 &&
					(t == null ? void 0 : t.nodeType) === 11 &&
					(t = r.parentNode),
				t
			);
		}
		get startNode() {
			return this._$AA;
		}
		get endNode() {
			return this._$AB;
		}
		_$AI(t, r = this) {
			(t = fo(this, t, r)),
				vi(t)
					? t === X || t == null || t === ""
						? (this._$AH !== X && this._$AR(), (this._$AH = X))
						: t !== this._$AH && t !== Sr && this._(t)
					: t._$litType$ !== void 0
						? this.$(t)
						: t.nodeType !== void 0
							? this.T(t)
							: dP(t)
								? this.k(t)
								: this._(t);
		}
		O(t) {
			return this._$AA.parentNode.insertBefore(t, this._$AB);
		}
		T(t) {
			this._$AH !== t && (this._$AR(), (this._$AH = this.O(t)));
		}
		_(t) {
			this._$AH !== X && vi(this._$AH)
				? (this._$AA.nextSibling.data = t)
				: this.T(dn.createTextNode(t)),
				(this._$AH = t);
		}
		$(t) {
			var i;
			const { values: r, _$litType$: n } = t,
				o =
					typeof n == "number"
						? this._$AC(t)
						: (n.el === void 0 &&
								(n.el = wi.createElement(oy(n.h, n.h[0]), this.options)),
							n);
			if (((i = this._$AH) == null ? void 0 : i._$AD) === o) this._$AH.p(r);
			else {
				const s = new hP(o, this),
					a = s.u(this.options);
				s.p(r), this.T(a), (this._$AH = s);
			}
		}
		_$AC(t) {
			let r = ny.get(t.strings);
			return r === void 0 && ny.set(t.strings, (r = new wi(t))), r;
		}
		k(t) {
			Xu(this._$AH) || ((this._$AH = []), this._$AR());
			const r = this._$AH;
			let n,
				o = 0;
			for (const i of t)
				o === r.length
					? r.push((n = new ho(this.O(yi()), this.O(yi()), this, this.options)))
					: (n = r[o]),
					n._$AI(i),
					o++;
			o < r.length && (this._$AR(n && n._$AB.nextSibling, o), (r.length = o));
		}
		_$AR(t = this._$AA.nextSibling, r) {
			var n;
			for (
				(n = this._$AP) == null ? void 0 : n.call(this, !1, !0, r);
				t !== this._$AB;
			) {
				const o = Kg(t).nextSibling;
				Kg(t).remove(), (t = o);
			}
		}
		setConnected(t) {
			var r;
			this._$AM === void 0 &&
				((this._$Cv = t), (r = this._$AP) == null || r.call(this, t));
		}
	}
	class da {
		get tagName() {
			return this.element.tagName;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		constructor(t, r, n, o, i) {
			(this.type = 1),
				(this._$AH = X),
				(this._$AN = void 0),
				(this.element = t),
				(this.name = r),
				(this._$AM = o),
				(this.options = i),
				n.length > 2 || n[0] !== "" || n[1] !== ""
					? ((this._$AH = Array(n.length - 1).fill(new String())),
						(this.strings = n))
					: (this._$AH = X);
		}
		_$AI(t, r = this, n, o) {
			const i = this.strings;
			let s = !1;
			if (i === void 0)
				(t = fo(this, t, r, 0)),
					(s = !vi(t) || (t !== this._$AH && t !== Sr)),
					s && (this._$AH = t);
			else {
				const a = t;
				let l, u;
				for (t = i[0], l = 0; l < i.length - 1; l++)
					(u = fo(this, a[n + l], r, l)),
						u === Sr && (u = this._$AH[l]),
						s || (s = !vi(u) || u !== this._$AH[l]),
						u === X ? (t = X) : t !== X && (t += (u ?? "") + i[l + 1]),
						(this._$AH[l] = u);
			}
			s && !o && this.j(t);
		}
		j(t) {
			t === X
				? this.element.removeAttribute(this.name)
				: this.element.setAttribute(this.name, t ?? "");
		}
	}
	class mP extends da {
		constructor() {
			super(...arguments), (this.type = 3);
		}
		j(t) {
			this.element[this.name] = t === X ? void 0 : t;
		}
	}
	class gP extends da {
		constructor() {
			super(...arguments), (this.type = 4);
		}
		j(t) {
			this.element.toggleAttribute(this.name, !!t && t !== X);
		}
	}
	class yP extends da {
		constructor(t, r, n, o, i) {
			super(t, r, n, o, i), (this.type = 5);
		}
		_$AI(t, r = this) {
			if ((t = fo(this, t, r, 0) ?? X) === Sr) return;
			const n = this._$AH,
				o =
					(t === X && n !== X) ||
					t.capture !== n.capture ||
					t.once !== n.once ||
					t.passive !== n.passive,
				i = t !== X && (n === X || o);
			o && this.element.removeEventListener(this.name, this, n),
				i && this.element.addEventListener(this.name, this, t),
				(this._$AH = t);
		}
		handleEvent(t) {
			var r;
			typeof this._$AH == "function"
				? this._$AH.call(
						((r = this.options) == null ? void 0 : r.host) ?? this.element,
						t,
					)
				: this._$AH.handleEvent(t);
		}
	}
	class vP {
		constructor(t, r, n) {
			(this.element = t),
				(this.type = 6),
				(this._$AN = void 0),
				(this._$AM = r),
				(this.options = n);
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		_$AI(t) {
			fo(this, t);
		}
	}
	const bP = { I: ho },
		ec = gi.litHtmlPolyfillSupport;
	ec == null || ec(wi, ho),
		(gi.litHtmlVersions ?? (gi.litHtmlVersions = [])).push("3.3.3");
	const wP = (e, t, r) => {
		const n = (r == null ? void 0 : r.renderBefore) ?? t;
		let o = n._$litPart$;
		if (o === void 0) {
			const i = (r == null ? void 0 : r.renderBefore) ?? null;
			n._$litPart$ = o = new ho(t.insertBefore(yi(), i), i, void 0, r ?? {});
		}
		return o._$AI(e), o;
	}; /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const hn = globalThis;
	let ze = class extends po {
		constructor() {
			super(...arguments),
				(this.renderOptions = { host: this }),
				(this._$Do = void 0);
		}
		createRenderRoot() {
			var r;
			const t = super.createRenderRoot();
			return (
				(r = this.renderOptions).renderBefore ??
					(r.renderBefore = t.firstChild),
				t
			);
		}
		update(t) {
			const r = this.render();
			this.hasUpdated || (this.renderOptions.isConnected = this.isConnected),
				super.update(t),
				(this._$Do = wP(r, this.renderRoot, this.renderOptions));
		}
		connectedCallback() {
			var t;
			super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
		}
		disconnectedCallback() {
			var t;
			super.disconnectedCallback(),
				(t = this._$Do) == null || t.setConnected(!1);
		}
		render() {
			return Sr;
		}
	};
	(ze._$litElement$ = !0),
		(ze.finalized = !0),
		(Fw = hn.litElementHydrateSupport) == null ||
			Fw.call(hn, { LitElement: ze });
	const tc = hn.litElementPolyfillSupport;
	tc == null || tc({ LitElement: ze }),
		(hn.litElementVersions ?? (hn.litElementVersions = [])).push("4.2.2");
	class iy extends ze {
		render() {
			return Z`<p class="body" part="body"><slot></slot></p>`;
		}
	}
	K(iy, "styles", Fe(Fg)); /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const kP = {
			attribute: !0,
			type: String,
			converter: ua,
			reflect: !1,
			hasChanged: Yu,
		},
		_P = (e = kP, t, r) => {
			const { kind: n, metadata: o } = r;
			let i = globalThis.litPropertyMetadata.get(o);
			if (
				(i === void 0 && globalThis.litPropertyMetadata.set(o, (i = new Map())),
				n === "setter" && ((e = Object.create(e)).wrapped = !0),
				i.set(r.name, e),
				n === "accessor")
			) {
				const { name: s } = r;
				return {
					set(a) {
						const l = t.get.call(this);
						t.set.call(this, a), this.requestUpdate(s, l, e, !0, a);
					},
					init(a) {
						return a !== void 0 && this.C(s, void 0, e, a), a;
					},
				};
			}
			if (n === "setter") {
				const { name: s } = r;
				return function (a) {
					const l = this[s];
					t.call(this, a), this.requestUpdate(s, l, e, !0, a);
				};
			}
			throw Error("Unsupported decorator location: " + n);
		};
	function R(e) {
		return (t, r) =>
			typeof r == "object"
				? _P(e, t, r)
				: ((n, o, i) => {
						const s = o.hasOwnProperty(i);
						return (
							o.constructor.createProperty(i, n),
							s ? Object.getOwnPropertyDescriptor(o, i) : void 0
						);
					})(e, t, r);
	} /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	function mo(e) {
		return R({ ...e, state: !0, attribute: !1 });
	}
	var sy, ay, pa;
	function ly(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let SP =
		((sy = R({ reflect: !0 })),
		(ay = R({ type: Boolean, reflect: !0 })),
		(pa =
			((Rc = class extends ze {
				constructor() {
					super(), (this.align = "between"), (this.stacked = !1);
				}
				render() {
					return Z`<slot></slot>`;
				}
			}),
			K(Rc, "styles", Fe(WA)),
			Rc)),
		ly(pa.prototype, "align", [sy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ly(pa.prototype, "stacked", [ay], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		pa);
	var uy, cy, dy, ki;
	function rc(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let xP =
		((uy = R({ type: Boolean, reflect: !0 })),
		(cy = R({ reflect: !0 })),
		(dy = R({ reflect: !0 })),
		(ki =
			((Ca = class extends ze {
				constructor() {
					super(), (this.disabled = !1), (this.variant = ""), (this.label = "");
				}
				render() {
					return Z`<button part="button" type="button" aria-label=${this.label || X} ?disabled=${this.disabled}>
      <slot></slot>
    </button>`;
				}
			}),
			K(Ca, "styles", Fe(KA)),
			K(Ca, "shadowRootOptions", {
				...ze.shadowRootOptions,
				delegatesFocus: !0,
			}),
			Ca)),
		rc(ki.prototype, "disabled", [uy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		rc(ki.prototype, "variant", [cy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		rc(ki.prototype, "label", [dy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ki);
	var py, fy, fa;
	function hy(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let CP =
		((py = R({ reflect: !0 })),
		(fy = R({ reflect: !0 })),
		(fa =
			(($a = class extends ze {
				constructor() {
					super(), (this.mode = "popup"), (this.highlight = "");
				}
				render() {
					return Z`<article class="card" part="card" data-render-region="surface">
      <slot name="chrome"></slot>
      <div class="content" part="content"><slot></slot></div>
    </article>`;
				}
			}),
			K($a, "styles", Fe(JA)),
			K($a, "shadowRootOptions", {
				...ze.shadowRootOptions,
				delegatesFocus: !0,
			}),
			$a)),
		hy(fa.prototype, "mode", [py], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		hy(fa.prototype, "highlight", [fy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		fa); /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const my = { CHILD: 2 },
		gy =
			(e) =>
			(...t) => ({ _$litDirective$: e, values: t });
	let yy = class {
		constructor(t) {}
		get _$AU() {
			return this._$AM._$AU;
		}
		_$AT(t, r, n) {
			(this._$Ct = t), (this._$AM = r), (this._$Ci = n);
		}
		_$AS(t, r) {
			return this.update(t, r);
		}
		update(t, r) {
			return this.render(...r);
		}
	}; /**
	 * @license
	 * Copyright 2020 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const { I: $P } = bP,
		vy = (e) => e,
		by = () => document.createComment(""),
		_i = (e, t, r) => {
			var i;
			const n = e._$AA.parentNode,
				o = t === void 0 ? e._$AB : t._$AA;
			if (r === void 0) {
				const s = n.insertBefore(by(), o),
					a = n.insertBefore(by(), o);
				r = new $P(s, a, e, e.options);
			} else {
				const s = r._$AB.nextSibling,
					a = r._$AM,
					l = a !== e;
				if (l) {
					let u;
					(i = r._$AQ) == null || i.call(r, e),
						(r._$AM = e),
						r._$AP !== void 0 && (u = e._$AU) !== a._$AU && r._$AP(u);
				}
				if (s !== o || l) {
					let u = r._$AA;
					for (; u !== s; ) {
						const d = vy(u).nextSibling;
						vy(n).insertBefore(u, o), (u = d);
					}
				}
			}
			return r;
		},
		mn = (e, t, r = e) => (e._$AI(t, r), e),
		IP = {},
		zP = (e, t = IP) => (e._$AH = t),
		TP = (e) => e._$AH,
		nc = (e) => {
			e._$AR(), e._$AA.remove();
		}; /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const wy = (e, t, r) => {
			const n = new Map();
			for (let o = t; o <= r; o++) n.set(e[o], o);
			return n;
		},
		oc = gy(
			class extends yy {
				constructor(e) {
					if ((super(e), e.type !== my.CHILD))
						throw Error("repeat() can only be used in text expressions");
				}
				dt(e, t, r) {
					let n;
					r === void 0 ? (r = t) : t !== void 0 && (n = t);
					const o = [],
						i = [];
					let s = 0;
					for (const a of e) (o[s] = n ? n(a, s) : s), (i[s] = r(a, s)), s++;
					return { values: i, keys: o };
				}
				render(e, t, r) {
					return this.dt(e, t, r).values;
				}
				update(e, [t, r, n]) {
					const o = TP(e),
						{ values: i, keys: s } = this.dt(t, r, n);
					if (!Array.isArray(o)) return (this.ut = s), i;
					const a = this.ut ?? (this.ut = []),
						l = [];
					let u,
						d,
						c = 0,
						f = o.length - 1,
						p = 0,
						h = i.length - 1;
					for (; c <= f && p <= h; )
						if (o[c] === null) c++;
						else if (o[f] === null) f--;
						else if (a[c] === s[p]) (l[p] = mn(o[c], i[p])), c++, p++;
						else if (a[f] === s[h]) (l[h] = mn(o[f], i[h])), f--, h--;
						else if (a[c] === s[h])
							(l[h] = mn(o[c], i[h])), _i(e, l[h + 1], o[c]), c++, h--;
						else if (a[f] === s[p])
							(l[p] = mn(o[f], i[p])), _i(e, o[c], o[f]), f--, p++;
						else if (
							(u === void 0 && ((u = wy(s, p, h)), (d = wy(a, c, f))),
							u.has(a[c]))
						)
							if (u.has(a[f])) {
								const m = d.get(s[p]),
									g = m !== void 0 ? o[m] : null;
								if (g === null) {
									const y = _i(e, o[c]);
									mn(y, i[p]), (l[p] = y);
								} else (l[p] = mn(g, i[p])), _i(e, o[c], g), (o[m] = null);
								p++;
							} else nc(o[f]), f--;
						else nc(o[c]), c++;
					for (; p <= h; ) {
						const m = _i(e, l[h + 1]);
						mn(m, i[p]), (l[p++] = m);
					}
					for (; c <= f; ) {
						const m = o[c++];
						m !== null && nc(m);
					}
					return (this.ut = s), zP(e, l), Sr;
				}
			},
		);
	function Ne(e, t, r) {
		e.dispatchEvent(
			new CustomEvent(t, { bubbles: !0, composed: !0, detail: r }),
		);
	} /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	class ic extends yy {
		constructor(t) {
			if ((super(t), (this.it = X), t.type !== my.CHILD))
				throw Error(
					this.constructor.directiveName +
						"() can only be used in child bindings",
				);
		}
		render(t) {
			if (t === X || t == null) return (this._t = void 0), (this.it = t);
			if (t === Sr) return t;
			if (typeof t != "string")
				throw Error(
					this.constructor.directiveName + "() called with a non-string value",
				);
			if (t === this.it) return this._t;
			this.it = t;
			const r = [t];
			return (
				(r.raw = r),
				(this._t = {
					_$litType$: this.constructor.resultType,
					strings: r,
					values: [],
				})
			);
		}
	}
	(ic.directiveName = "unsafeHTML"), (ic.resultType = 1);
	const EP = gy(ic),
		sc =
			':host(.skyra-ui-host){display:grid;gap:0;container-type:inline-size}:host(.skyra-ui-host) .content-header{display:block;margin-bottom:24px}:host(.skyra-ui-host) .content-header>skyra-survey-heading:last-child::part(heading){margin-bottom:0}:host(.skyra-ui-host) .content-body{display:grid;gap:8px;padding-bottom:var(--skyra-content-body-padding-bottom, 30px)}:host(.skyra-ui-host) .input-feedback{display:flex;padding-inline:5px;align-items:baseline;justify-content:space-between;gap:8px;color:var(--skyra-authored-muted-text-color, inherit);font-size:calc((var(--skyra-font-size-small, 14px) - 2px) * var(--skyra-app-text-scale, 1));line-height:1.4}:host(.skyra-ui-host) .input-instruction{color:inherit}:host(.skyra-ui-host[instruction-invalid]) .input-instruction{color:var(--skyra-ui-error)}:host(.skyra-ui-host) .character-count{margin-left:auto;white-space:nowrap}:host([character-count-tone="warning"]) .character-count{color:var(--skyra-ui-warning)}:host([character-count-tone="error"]) .character-count{color:var(--skyra-ui-error)}:host(.skyra-ui-host) .options{display:grid;gap:8px}:host(.skyra-ui-host) .options[data-layout=horizontal]{display:flex;flex-wrap:wrap;align-items:stretch}:host(.skyra-ui-host) .options[data-layout=horizontal] skyra-survey-option{flex:0 0 auto;width:-moz-fit-content;width:fit-content;max-width:100%}:host(skyra-survey-choice-content) .options[data-layout=vertical]{justify-items:var(--skyra-choice-option-align, start)}:host(skyra-survey-choice-content) .options[data-layout=vertical] skyra-survey-option{max-width:100%}:host(.skyra-ui-host) .selection-limits{display:flex;justify-content:flex-start;gap:8px;color:var(--skyra-ui-muted, currentColor);font-size:calc((var(--skyra-font-size-small, 14px) - 2px) * var(--skyra-app-text-scale, 1));line-height:1.4}:host([invalid]) .selection-limits{color:var(--skyra-ui-error)}:host(.skyra-ui-host) .likert-options[data-layout=horizontal]{display:grid;grid-template-columns:var(--skyra-app-likert-columns, repeat(auto-fit, minmax(min(100%, 68px), 1fr)));align-items:stretch;gap:4px}:host(.skyra-ui-host) .likert-options[data-layout=horizontal] skyra-survey-option{width:100%}:host(.skyra-ui-host) .likert-options[data-layout=horizontal] skyra-survey-option:focus-within{z-index:1}@supports (grid-template-columns: repeat(round(up,2.5,1),1fr)){@container (width < 500px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal]:not([data-numeric]){--skyra-likert-column-cap: 6;--skyra-likert-rows: round(up, calc(var(--skyra-likert-count) / var(--skyra-likert-column-cap)), 1);--skyra-likert-columns: round(up, calc(var(--skyra-likert-count) / var(--skyra-likert-rows)), 1);grid-template-columns:var(--skyra-app-likert-columns, repeat(var(--skyra-likert-columns), minmax(0, 1fr)))}}@container (width < 428px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal]:not([data-numeric]){--skyra-likert-column-cap: 5}}@container (width < 356px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal]:not([data-numeric]){--skyra-likert-column-cap: 4}}@container (width < 284px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal]:not([data-numeric]){--skyra-likert-column-cap: 3}}@container (width < 212px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal]:not([data-numeric]){--skyra-likert-column-cap: 2}}@container (width < 140px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal]:not([data-numeric]){--skyra-likert-column-cap: 1}}}:host(.skyra-ui-host) .likert-options[data-layout=horizontal][data-numeric]{grid-template-columns:repeat(auto-fit,minmax(min(100%,max(24px,1.5em)),1fr));gap:2px}@container (width < 260px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal][data-numeric]{gap:0}}:host(.skyra-ui-host) .likert-anchors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;color:var(--skyra-ui-muted, currentColor);font-size:var(--skyra-font-size-small, 14px);overflow-wrap:anywhere}:host(.skyra-ui-host) .likert-anchors>:last-child{text-align:end}:host(.skyra-ui-host) .completion-actions{display:flex;align-items:center;gap:8px;padding-top:10px}:host(.skyra-ui-host) .completion-secondary-actions{display:flex;flex:1 1 auto;align-items:center;gap:8px;min-width:0}:host(.skyra-ui-host) .completion-reply-later{margin-left:auto}:host(.skyra-ui-host) .completion-actions[data-layout=vertical]{align-items:flex-start;flex-direction:column}:host(.skyra-ui-host) .completion-actions[data-layout=vertical] .completion-secondary-actions{width:100%;align-items:flex-start;flex-direction:column}:host(.skyra-ui-host) .completion-actions[data-layout=vertical] .completion-reply-later{margin-left:0}:host(.skyra-ui-host[variant="findability"]) .completion-actions{flex-wrap:wrap;gap:16px}';
	var ky, _y, Sy, xy, Cy, $y, xr;
	function go(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let Cr =
		((ky = R()),
		(_y = R()),
		(Sy = R({ attribute: "body-html" })),
		(xy = R({ attribute: "hide-header", type: Boolean })),
		(Cy = R({ type: Boolean, reflect: !0 })),
		($y = R()),
		(xr =
			((Oc = class extends ze {
				constructor() {
					super(),
						(this.heading = ""),
						(this.body = ""),
						(this.bodyHtml = ""),
						(this.hideHeader = !1),
						(this.invalid = !1),
						(this.error = "");
				}
				renderHeader() {
					var o;
					const t = document.createElement("template");
					t.innerHTML = this.bodyHtml;
					const r = !!(
							((o = t.content.textContent) != null &&
								o.replace(/[\s\u200b]/g, "")) ||
							t.content.querySelector(
								"img, video, audio, iframe, svg, canvas, hr, table",
							)
						),
						n = !!this.body.trim();
					return this.hideHeader || (!this.heading && !n && !r)
						? X
						: Z`<header class="content-header" part="header">
      ${this.heading ? Z`<skyra-survey-heading id="content-heading" part="heading" exportparts="heading:widget-heading">${this.heading}</skyra-survey-heading>` : X}
      ${r ? Z`<skyra-survey-body id="content-body" part="body" exportparts="body:bodyHtml">${EP(this.bodyHtml)}</skyra-survey-body>` : n ? Z`<skyra-survey-body id="content-body" part="body" exportparts="body:description">${this.body}</skyra-survey-body>` : X}
    </header>`;
				}
				renderError() {
					return this.error
						? Z`<skyra-survey-error part="error">${this.error}</skyra-survey-error>`
						: X;
				}
			}),
			K(Oc, "styles", Fe(sc)),
			Oc)),
		go(xr.prototype, "heading", [ky], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		go(xr.prototype, "body", [_y], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		go(xr.prototype, "bodyHtml", [Sy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		go(xr.prototype, "hideHeader", [xy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		go(xr.prototype, "invalid", [Cy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		go(xr.prototype, "error", [$y], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		xr);
	const AP =
		':host(.skyra-ui-host) .sorting-board{display:var(--skyra-sorting-board-display, grid);grid-template-columns:min(29%,168px) minmax(0,1fr);align-items:start;gap:16px}:host(.skyra-ui-host) h3{margin:0;font-size:var(--skyra-font-size-small, 14px)}:host(.skyra-ui-host) .category-count{color:var(--skyra-ui-muted)}:host(.skyra-ui-host) .categories,:host(.skyra-ui-host) .sorting-items,:host(.skyra-ui-host) .current-item{display:grid;gap:6px}:host(.skyra-ui-host) .categories{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}:host(.skyra-ui-host) .category{min-inline-size:0;padding:6px;border:var(--skyra-border-width, 1px) solid var(--skyra-ui-border);border-radius:var(--skyra-radius-md, 6px)}:host(.skyra-ui-host) .category[data-empty]{border-style:dashed}:host(.skyra-ui-host) .category[data-drop]{background:var(--skyra-ui-selected-interface)}:host(.skyra-ui-host) .current-item{min-inline-size:0;padding:8px;border:var(--skyra-border-width, 1px) solid var(--skyra-ui-soft-border);border-radius:var(--skyra-radius-md, 6px);background:var(--skyra-ui-soft-interface)}:host(.skyra-ui-host) .current-item{margin-block-end:6px}:host(.skyra-ui-host) .unplaced h3{display:flex;align-items:center;min-block-size:44px}:host(.skyra-ui-host) .sorting-board .sorting-items{gap:0}:host(.skyra-ui-host) button{box-sizing:border-box;min-block-size:44px;padding:5px 8px;border:var(--skyra-border-width, 1px) solid var(--skyra-ui-soft-border);border-radius:var(--skyra-radius-md, 6px);background:var(--skyra-ui-option-background);color:var(--skyra-ui-text);font:inherit;font-size:var(--skyra-font-size-small, 14px);text-align:start;overflow-wrap:anywhere}:host(.skyra-ui-host) button:enabled{cursor:pointer}:host(.skyra-ui-host) button:enabled:hover,:host(.skyra-ui-host) button[aria-pressed=true]{background:var(--skyra-ui-selected-interface)}:host(.skyra-ui-host) :is(button,summary):focus-visible,:host(.skyra-ui-host) [data-drop]{outline:var(--skyra-focus-ring-width, 2px) solid var(--skyra-ui-focus);outline-offset:1px}:host(.skyra-ui-host) .sorting-item,:host(.skyra-ui-host) .destination,:host(.skyra-ui-host) .sorting-status,:host(.skyra-ui-host) .sorting-actions{display:flex;align-items:center;gap:6px}:host(.skyra-ui-host) .destination,:host(.skyra-ui-host) .sorting-status{justify-content:space-between}:host(.skyra-ui-host) .sorting-item{position:relative;inline-size:100%;border:0;background:transparent}:host(.skyra-ui-host) .sorting-item[draggable=true]{cursor:grab}:host(.skyra-ui-host) .sorting-item[data-dragging]{opacity:.38}:host(.skyra-ui-host) .sorting-item[data-insert]:after{position:absolute;inset-inline:0;block-size:2px;border-radius:var(--skyra-radius-pill);background:var(--skyra-ui-focus);content:"";pointer-events:none}:host(.skyra-ui-host) .sorting-item[data-insert=before]:after{inset-block-start:0}:host(.skyra-ui-host) .sorting-item[data-insert=after]:after{inset-block-end:0}:host(.skyra-ui-host) .drag-preview{position:fixed;z-index:1;border-radius:var(--skyra-radius-md, 6px);background:var(--skyra-ui-surface);box-shadow:var(--skyra-shadow-md);color:var(--skyra-ui-text);font-size:var(--skyra-font-size-small, 14px);overflow-wrap:anywhere;pointer-events:none}@media(prefers-reduced-motion:no-preference){:host(.skyra-ui-host) .drag-preview{transform:rotate(-5deg)}:host(.skyra-ui-host) .sorting-item[data-landed]{animation:sorting-item-land .22s ease-out}}@keyframes sorting-item-land{0%{transform:translateY(-5px) scale(1.04)}60%{transform:translateY(1px) scale(.99)}to{transform:none}}:host(.skyra-ui-host) .destination{inline-size:100%;font-weight:600}:host(.skyra-ui-host) .category .destination{display:grid;grid-template-columns:minmax(0,1fr) auto;padding-inline:5px;border:0;background:transparent}:host(.skyra-ui-host) .category[data-empty] .destination{min-block-size:84px;align-content:space-between;align-items:start}:host(.skyra-ui-host) .drop-hint{grid-column:1 / -1;padding-block:8px;color:var(--skyra-ui-muted);font-weight:400;text-align:start}:host(.skyra-ui-host) .categories[data-item-selected] .category:hover{border-color:var(--skyra-ui-focus)}:host(.skyra-ui-host) .category .destination:enabled:hover{text-decoration:underline}@container (width >= 580px){:host(.skyra-ui-host) .categories[data-three-columns]{grid-template-columns:repeat(3,minmax(0,1fr))}}:host(.skyra-ui-host) .sorting-status{flex-wrap:wrap;font-size:var(--skyra-font-size-small, 14px)}:host(.skyra-ui-host) .sorting-compact{display:var(--skyra-sorting-compact-display, none)}:host(.skyra-ui-host) .wide-unplace{display:var(--skyra-sorting-board-display, inline)}:host(.skyra-ui-host) details{margin-block-start:8px}:host(.skyra-ui-host) summary{padding-block:8px;min-block-size:44px;cursor:pointer}:host(.skyra-ui-host) .review-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:4px}:host(.skyra-ui-host) .order-button{min-inline-size:44px;text-align:center}:host(.skyra-ui-host) .order-button:disabled{opacity:.55}@container (width < 465px){:host(.skyra-ui-host) .sorting-board,:host(.skyra-ui-host) .wide-unplace{display:var(--skyra-sorting-board-display, none)}:host(.skyra-ui-host) .sorting-compact{display:var(--skyra-sorting-compact-display, block)}}';
	var Iy, zy, Ty, Ey, Ay, Py, Ry, Oy, My, Ly, Ny, st;
	function St(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let PP =
		((Iy = R({ attribute: !1 })),
		(zy = R({ attribute: !1 })),
		(Ty = R({ attribute: !1 })),
		(Ey = R({ attribute: !1 })),
		(Ay = R({ type: Boolean })),
		(Py = R({ attribute: !1 })),
		(Ry = mo()),
		(Oy = mo()),
		(My = mo()),
		(Ly = mo()),
		(Ny = mo()),
		(st =
			((Mc = class extends Cr {
				constructor() {
					super(),
						(this.items = []),
						(this.categories = []),
						(this.placements = {}),
						(this.categoryOrder = {}),
						(this.disabled = !1),
						(this.labels = {
							unplaced: "Unplaced",
							nextItem: "Item to place",
							moveTo: "Move to",
							review: "Review placements",
							reset: "Reset sort",
							unplace: "Remove from category",
							dropHere: "Drop here",
							moveEarlier: "Move earlier",
							moveLater: "Move later",
							progress: (t, r) => `${t} of ${r} placed`,
						});
				}
				render() {
					const t = this.items.filter((o) => !this.placements[o.id]),
						r = this.items.length - t.length,
						n = this.items.find((o) => o.id === this.selectedId) ?? t[0];
					return Z`${this.renderHeader()}
      <div class="content-body">
        <div class="sorting-board">
          <section class="unplaced" aria-label=${this.labels.unplaced} @dragover=${this.allowDrop}
            @drop=${(o) => this.drop(o)}>
            <h3>${this.labels.unplaced} (${t.length})</h3>
            <div class="sorting-items">${oc(
							t,
							(o) => o.id,
							(o) => this.renderItem(o),
						)}</div>
          </section>
          <div class="categories" ?data-three-columns=${this.categories.length === 3 || this.categories.length >= 5}
            ?data-item-selected=${!!this.selectedId}>
            ${this.categories.map((o) => {
							const i = this.assignedItems(o.id);
							return Z`<section class="category" ?data-empty=${i.length === 0} ?data-drop=${this.dragTarget === o.id}
                @dragover=${(s) => this.allowDrop(s, o.id)}
                @dragleave=${this.leaveLane} @drop=${(s) => this.drop(s, o.id)}>
                ${this.renderDestination(o, i.length, this.selectedId, i.length === 0)}
                ${
									i.length
										? Z`<div class="sorting-items">${oc(
												i,
												(s) => s.id,
												(s) => this.renderItem(s),
											)}</div>`
										: X
								}
              </section>`;
						})}
          </div>
        </div>
        <div class="sorting-compact">
          ${
						n
							? Z`<div class="current-item">
            <span>${this.labels.nextItem}</span><strong>${n.label}</strong>
          </div>
          <div class="sorting-items" role="group" aria-label=${this.labels.moveTo}>
            ${this.categories.map((o) => this.renderDestination(o, this.items.filter((i) => this.placements[i.id] === o.id).length, n.id))}
            ${this.placements[n.id] ? this.renderUnplace(n.id) : X}
          </div>`
							: X
					}
          ${
						r
							? Z`<details><summary>${this.labels.review} (${r})</summary>
            ${this.categories.map((o) => {
							const i = this.assignedItems(o.id);
							return i.length
								? Z`<h3>${o.label}</h3>
                <div class="sorting-items">${oc(
									i,
									(s) => s.id,
									(s, a) => Z`
                  <div class="review-row">
                    ${this.renderItem(s, !0)}
                    <button class="order-button" type="button" ?disabled=${this.disabled || a === 0}
                      aria-label=${`${this.labels.moveEarlier}: ${s.label}`} @click=${() => this.moveBy(s.id, -1, !0)}>↑</button>
                    <button class="order-button" type="button" ?disabled=${this.disabled || a === i.length - 1}
                      aria-label=${`${this.labels.moveLater}: ${s.label}`} @click=${() => this.moveBy(s.id, 1, !0)}>↓</button>
                  </div>`,
								)}</div>`
								: X;
						})}
          </details>`
							: X
					}
        </div>
        <div class="sorting-status">
          <span role="status">${this.labels.progress(r, this.items.length)}</span>
          <div class="sorting-actions">
            ${this.selectedId && this.placements[this.selectedId] ? Z`<span class="wide-unplace">${this.renderUnplace(this.selectedId)}</span>` : X}
            <skyra-survey-button ?disabled=${this.disabled || r === 0} @click=${this.reset}>${this.labels.reset}</skyra-survey-button>
          </div>
        </div>
        ${this.renderError()}
      </div>`;
				}
				renderItem(t, r = !1) {
					var n;
					return Z`<button class="sorting-item" type="button" draggable=${!r && !this.disabled}
      data-item-id=${t.id} data-insert=${!r && ((n = this.insertion) == null ? void 0 : n.itemId) === t.id ? this.insertion.side : X}
      aria-keyshortcuts=${this.placements[t.id] ? "Alt+ArrowUp Alt+ArrowDown" : X}
      aria-pressed=${this.selectedId === t.id ? "true" : "false"} ?disabled=${this.disabled}
      ?data-dragging=${this.draggedId === t.id} ?data-landed=${this.landedId === t.id}
      @animationend=${() => {
				this.landedId === t.id && (this.landedId = void 0);
			}}
      @dragstart=${(o) => this.startDrag(o, t)}
      @dragend=${this.endDrag}
      @keydown=${(o) => {
				!o.altKey ||
					!["ArrowUp", "ArrowDown"].includes(o.key) ||
					!this.placements[t.id] ||
					(o.preventDefault(),
					this.moveBy(t.id, o.key === "ArrowUp" ? -1 : 1, r));
			}}
      @click=${() => this.select(t.id)}>
      ${r ? X : Z`<span aria-hidden="true">⠿</span>`}${t.label}
    </button>`;
				}
				renderDestination(t, r, n, o = !1) {
					return Z`<button class="destination" type="button" ?disabled=${this.disabled || !n}
      @click=${() => n && this.move(n, t.id)}>
      <span>${t.label}</span><span class="category-count">(${r})</span>
      ${o ? Z`<span class="drop-hint" aria-hidden="true">${this.labels.dropHere}</span>` : X}
    </button>`;
				}
				renderUnplace(t) {
					return Z`<skyra-survey-button ?disabled=${this.disabled} @click=${() => this.move(t)}>${this.labels.unplace}</skyra-survey-button>`;
				}
				async select(t) {
					(this.selectedId = this.selectedId === t ? void 0 : t),
						this.selectedId &&
							(await this.updateComplete, this.focusDestination());
				}
				focusDestination() {
					this.focusVisible(".destination:not(:disabled)");
				}
				focusVisible(t) {
					const r = Array.from(this.renderRoot.querySelectorAll(t)).find(
						(n) => n.getClientRects().length > 0,
					);
					return r == null || r.focus(), !!r;
				}
				startDrag(t, r) {
					if (
						this.disabled ||
						!t.dataTransfer ||
						!(t.currentTarget instanceof HTMLElement)
					)
						return;
					const n = t.currentTarget.getBoundingClientRect(),
						o = t.currentTarget.cloneNode(!0);
					o.classList.add("drag-preview"),
						o.removeAttribute("data-insert"),
						o.removeAttribute("data-landed"),
						o.removeAttribute("data-dragging"),
						o.removeAttribute("aria-pressed"),
						o.setAttribute("tabindex", "-1"),
						o.setAttribute("aria-hidden", "true"),
						(o.style.left = `${n.left}px`),
						(o.style.top = `${n.top}px`),
						(o.style.inlineSize = `${n.width}px`),
						(o.style.blockSize = `${n.height}px`);
					const i = Math.max(0, Math.min(n.width, t.clientX - n.left)),
						s = Math.max(0, Math.min(n.height, t.clientY - n.top));
					(o.style.transformOrigin = `${i}px ${s}px`),
						this.renderRoot.appendChild(o),
						(t.dataTransfer.effectAllowed = "move"),
						t.dataTransfer.setData("application/x-skyra-sorting-item", r.id),
						t.dataTransfer.setDragImage(o, i, s),
						(this.draggedId = r.id),
						requestAnimationFrame(() => o.remove());
				}
				endDrag() {
					(this.draggedId = void 0), this.leaveDrop();
				}
				allowDrop(t, r) {
					var o;
					if (
						this.disabled ||
						!this.draggedId ||
						!(
							(o = t.dataTransfer) != null &&
							o.types.includes("application/x-skyra-sorting-item")
						) ||
						(!r && !this.placements[this.draggedId])
					)
						return;
					t.preventDefault(),
						(t.dataTransfer.dropEffect = "move"),
						(this.dragTarget = r);
					const n = r ? this.insertionAt(t) : void 0;
					this.insertion =
						(n == null ? void 0 : n.itemId) === this.draggedId ? void 0 : n;
				}
				insertionAt(t) {
					const r = t
						.composedPath()
						.find(
							(o) => o instanceof HTMLElement && o.dataset.itemId !== void 0,
						);
					if (!(r != null && r.dataset.itemId)) return;
					const n = r.getBoundingClientRect();
					return {
						itemId: r.dataset.itemId,
						side: t.clientY < n.top + n.height / 2 ? "before" : "after",
					};
				}
				leaveDrop() {
					(this.dragTarget = void 0), (this.insertion = void 0);
				}
				leaveLane(t) {
					(t.currentTarget instanceof HTMLElement &&
						t.relatedTarget instanceof Node &&
						t.currentTarget.contains(t.relatedTarget)) ||
						this.leaveDrop();
				}
				drop(t, r) {
					var l;
					const n =
						(l = t.dataTransfer) == null
							? void 0
							: l.getData("application/x-skyra-sorting-item");
					if (this.disabled || !n || n !== this.draggedId) return;
					t.preventDefault();
					const o = r ? this.insertionAt(t) : void 0;
					if ((this.endDrag(), (o == null ? void 0 : o.itemId) === n)) return;
					const i = r ? this.assignedItems(r).filter((u) => u.id !== n) : [],
						s = o ? i.findIndex((u) => u.id === o.itemId) : -1,
						a =
							s < 0
								? i.length
								: s + ((o == null ? void 0 : o.side) === "after" ? 1 : 0);
					this.move(n, r, { position: a, dropped: !0 });
				}
				async move(t, r, n) {
					var i;
					const o = this.placements[t];
					(this.selectedId = void 0),
						!(
							o === r &&
							(!r ||
								n === void 0 ||
								((i = this.assignedItems(r)[n.position]) == null
									? void 0
									: i.id) === t)
						) &&
							(this.setPlacement(t, r, n == null ? void 0 : n.position),
							(this.landedId = n != null && n.dropped ? t : void 0),
							await this.updateComplete,
							this.focusVisible(
								".unplaced button, .sorting-compact .destination:not(:disabled), .sorting-compact summary",
							) || this.focusVisible(".category .sorting-item"));
				}
				async reset() {
					(this.selectedId = void 0),
						(this.placements = {}),
						(this.categoryOrder = {}),
						this.emit(),
						await this.updateComplete,
						this.focusVisible(
							".unplaced button, .sorting-compact .destination:not(:disabled)",
						);
				}
				assignedItems(t) {
					const r = this.items.filter((i) => this.placements[i.id] === t),
						n = new Map(r.map((i) => [i.id, i]));
					return [
						...(this.categoryOrder[t] ?? []).flatMap((i) => {
							const s = n.get(i);
							return n.delete(i), s ? [s] : [];
						}),
						...n.values(),
					];
				}
				async moveBy(t, r, n) {
					const o = this.placements[t];
					if (!o || this.disabled) return;
					const i = this.assignedItems(o),
						s = i.findIndex((a) => a.id === t) + r;
					s < 0 ||
						s >= i.length ||
						(this.setPlacement(t, o, s),
						await this.updateComplete,
						this.focusVisible(
							`${n ? ".sorting-compact" : ".sorting-board"} [data-item-id="${CSS.escape(t)}"]`,
						));
				}
				setPlacement(t, r, n) {
					const o = {};
					for (const s of this.categories) {
						const a = this.assignedItems(s.id)
							.filter((l) => l.id !== t)
							.map((l) => l.id);
						s.id === r && a.splice(n ?? a.length, 0, t),
							a.length && (o[s.id] = a);
					}
					const i = { ...this.placements };
					r ? (i[t] = r) : delete i[t],
						(this.placements = i),
						(this.categoryOrder = o),
						this.emit();
				}
				emit() {
					Ne(this, "skyra-card-sorting-change", {
						placements: this.placements,
						categoryOrder: this.categoryOrder,
					});
				}
			}),
			K(
				Mc,
				"styles",
				Fe(`${sc}
${AP}`),
			),
			Mc)),
		St(st.prototype, "items", [Iy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "categories", [zy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "placements", [Ty], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "categoryOrder", [Ey], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "disabled", [Ay], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "labels", [Py], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "selectedId", [Ry], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "draggedId", [Oy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "landedId", [My], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "dragTarget", [Ly], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		St(st.prototype, "insertion", [Ny], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		st);
	var Dy, jy, By, Uy, Fy, Hy, Vy, Zy, Lt;
	function $r(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let RP =
		((Dy = R({ attribute: !1 })),
		(jy = R({ reflect: !0 })),
		(By = R({ attribute: "minimize-label", reflect: !0 })),
		(Uy = R({ attribute: "close-label", reflect: !0 })),
		(Fy = R({ attribute: "language-label", reflect: !0 })),
		(Hy = R({ attribute: "show-minimize", type: Boolean, reflect: !0 })),
		(Vy = R({ attribute: "show-close", type: Boolean, reflect: !0 })),
		(Zy = R({ attribute: "actions-disabled", type: Boolean, reflect: !0 })),
		(Lt =
			((Lc = class extends ze {
				constructor() {
					super(),
						(this.languages = []),
						(this.value = ""),
						(this.minimizeLabel = "Hide"),
						(this.closeLabel = "Close"),
						(this.languageLabel = "Language"),
						(this.showMinimize = !1),
						(this.showClose = !1),
						(this.actionsDisabled = !1);
				}
				render() {
					const t = this.languages
							.map(({ code: n, name: o }) => `${n}:${o}`)
							.join(","),
						r = this.languages.length > 1;
					return Z`
      ${
				r
					? Z`<skyra-survey-language-select
            .languages=${t}
            .value=${this.value}
            label=${this.languageLabel}
            @skyra-language-change=${this.changeLanguage}
          ></skyra-survey-language-select>`
					: X
			}
      ${
				this.showMinimize || this.showClose
					? Z`<div class="actions">
            ${
							this.showMinimize
								? Z`<button part="action" class="minimize" type="button" aria-label=${this.minimizeLabel} ?disabled=${this.actionsDisabled} @click=${this.minimize}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18" /></svg>
                </button>`
								: X
						}
            ${
							this.showClose
								? Z`<button part="action" class="close" type="button" aria-label=${this.closeLabel} ?disabled=${this.actionsDisabled} @click=${this.close}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>`
								: X
						}
          </div>`
					: X
			}
    `;
				}
				changeLanguage(t) {
					(this.value = t.detail.language),
						Ne(this, "skyra-language-change", t.detail);
				}
				minimize() {
					this.actionsDisabled || Ne(this, "skyra-minimize", void 0);
				}
				close() {
					this.actionsDisabled || Ne(this, "skyra-close", void 0);
				}
			}),
			K(Lc, "styles", Fe(GA)),
			Lc)),
		$r(Lt.prototype, "languages", [Dy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		$r(Lt.prototype, "value", [jy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		$r(Lt.prototype, "minimizeLabel", [By], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		$r(Lt.prototype, "closeLabel", [Uy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		$r(Lt.prototype, "languageLabel", [Fy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		$r(Lt.prototype, "showMinimize", [Hy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		$r(Lt.prototype, "showClose", [Vy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		$r(Lt.prototype, "actionsDisabled", [Zy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Lt);
	var qy, Wy, Ky, Jy, Gy, Yy, Xy, Xt;
	function gn(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let OP =
		((qy = R({ attribute: !1 })),
		(Wy = R({ attribute: "selected-value", reflect: !0 })),
		(Ky = R({ reflect: !0 })),
		(Jy = R({ type: Boolean, reflect: !0 })),
		(Gy = R({ type: Boolean, reflect: !0 })),
		(Yy = R({ attribute: "scroll-up-label" })),
		(Xy = R({ attribute: "scroll-down-label" })),
		(Xt = class extends Cr {
			constructor() {
				super(),
					(this.options = []),
					(this.selectedValue = ""),
					(this.layout = "vertical"),
					(this.disabled = !1),
					(this.inline = !1),
					(this.scrollUpLabel = "Scroll up"),
					(this.scrollDownLabel = "Scroll down");
			}
			render() {
				return Z`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <skyra-survey-options-scroller ?inline=${this.inline} up-label=${this.scrollUpLabel} down-label=${this.scrollDownLabel}>
        <div class="options" data-layout=${this.layout} part="options" role="radiogroup" aria-label=${this.heading}>
          ${this.options.map(
						(t) => Z`<skyra-survey-option
            value=${t.id}
            variant="single"
            exportparts="option:button-chip"
            layout=${this.layout}
            ?selected=${this.selectedValue === t.id}
            ?disabled=${this.disabled || !!t.disabled}
            @skyra-option-select=${this.selectOption}
          >${t.label}</skyra-survey-option>`,
					)}
        </div>
        </skyra-survey-options-scroller>
        ${this.renderError()}
      </div>`;
			}
			selectOption(t) {
				t.detail.value &&
					Ne(this, "skyra-choice-select", { value: t.detail.value });
			}
		}),
		gn(Xt.prototype, "options", [qy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		gn(Xt.prototype, "selectedValue", [Wy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		gn(Xt.prototype, "layout", [Ky], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		gn(Xt.prototype, "disabled", [Jy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		gn(Xt.prototype, "inline", [Gy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		gn(Xt.prototype, "scrollUpLabel", [Yy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		gn(Xt.prototype, "scrollDownLabel", [Xy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Xt);
	var Qy, ev, tv, rv, nv, ov, Ir;
	function yo(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let MP =
		((Qy = R({ reflect: !0 })),
		(ev = R({ attribute: "positive-label" })),
		(tv = R({ attribute: "negative-label" })),
		(rv = R({ attribute: "reply-later-label" })),
		(nv = R({ reflect: !0 })),
		(ov = R({ type: Boolean, reflect: !0 })),
		(Ir = class extends Cr {
			constructor() {
				super(),
					(this.variant = "completion"),
					(this.positiveLabel = "Yes"),
					(this.negativeLabel = "No"),
					(this.replyLaterLabel = ""),
					(this.layout = "horizontal"),
					(this.disabled = !1);
			}
			render() {
				return Z`${this.renderHeader()}
      <div
        class="completion-actions"
        data-layout=${this.variant === "findability" ? "horizontal" : this.layout}
        part="actions"
        role="group"
        aria-labelledby="content-heading"
        aria-describedby=${this.body || this.bodyHtml ? "content-body" : X}
      >
        <skyra-survey-button
          variant="primary"
          exportparts="button:button-primary"
          ?disabled=${this.disabled}
          @click=${() => this.selectCompletion(!0)}
        >${this.positiveLabel}</skyra-survey-button>
        <div class="completion-secondary-actions">
          <skyra-survey-button
            variant="primary"
            exportparts="button:button-primary"
            ?disabled=${this.disabled}
            @click=${() => this.selectCompletion(!1)}
          >${this.negativeLabel}</skyra-survey-button>
          ${
						this.replyLaterLabel
							? Z`<skyra-survey-button
                class="completion-reply-later"
                variant="primary"
                exportparts="button:button-link"
                ?disabled=${this.disabled}
                @click=${this.replyLater}
              >${this.replyLaterLabel}</skyra-survey-button>`
							: X
					}
        </div>
      </div>
      ${this.renderError()}`;
			}
			selectCompletion(t) {
				Ne(this, "skyra-completion-select", { value: t });
			}
			replyLater() {
				Ne(this, "skyra-completion-reply-later", {});
			}
		}),
		yo(Ir.prototype, "variant", [Qy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		yo(Ir.prototype, "positiveLabel", [ev], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		yo(Ir.prototype, "negativeLabel", [tv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		yo(Ir.prototype, "replyLaterLabel", [rv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		yo(Ir.prototype, "layout", [nv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		yo(Ir.prototype, "disabled", [ov], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Ir);
	var iv, sv, av, lv, uv, cv, dv, pv, fv, hv, mv, gv, yv, We;
	function at(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let LP =
		((iv = R()),
		(sv = R({ reflect: !0 })),
		(av = R()),
		(lv = R({ reflect: !0 })),
		(uv = R()),
		(cv = R()),
		(dv = R()),
		(pv = R({ attribute: "instruction-invalid", type: Boolean, reflect: !0 })),
		(fv = R({ attribute: "character-count" })),
		(hv = R({ attribute: "character-count-tone", reflect: !0 })),
		(mv = R({ attribute: "max-length", type: Number })),
		(gv = R({ type: Boolean, reflect: !0 })),
		(yv = R({ type: Boolean, reflect: !0 })),
		(We = class extends Cr {
			constructor() {
				super(),
					(this.value = ""),
					(this.label = ""),
					(this.placeholder = ""),
					(this.type = "text"),
					(this.name = ""),
					(this.autocomplete = ""),
					(this.instruction = ""),
					(this.instructionInvalid = !1),
					(this.characterCount = ""),
					(this.characterCountTone = ""),
					(this.maxLength = void 0),
					(this.disabled = !1),
					(this.multiline = !1);
			}
			render() {
				return Z`${this.renderHeader()}
      <div class="content-body" part="body-region">
        ${
					this.multiline
						? Z`<skyra-survey-textarea
              value=${this.value}
              placeholder=${this.placeholder}
              name=${this.name}
              label=${this.label || this.heading}
              autocomplete=${this.autocomplete}
              .maxLength=${this.maxLength}
              ?invalid=${this.invalid}
              ?disabled=${this.disabled}
              @skyra-input=${this.changeInput}
            ></skyra-survey-textarea>`
						: Z`<skyra-survey-input
          value=${this.value}
          placeholder=${this.placeholder}
          type=${this.type}
          name=${this.name}
          label=${this.label || this.heading}
          autocomplete=${this.autocomplete}
          .maxLength=${this.maxLength}
          ?invalid=${this.invalid}
          ?disabled=${this.disabled}
          @skyra-input=${this.changeInput}
        ></skyra-survey-input>`
				}
        ${
					this.instruction || this.characterCount
						? Z`<div class="input-feedback" part="feedback">
              ${
								this.instruction
									? Z`<span
                    class="input-instruction"
                    part="instruction"
                    role=${this.instructionInvalid ? "alert" : X}
                    aria-live=${this.instructionInvalid ? "polite" : X}
                    >${this.instruction}</span
                  >`
									: X
							}
              ${
								this.characterCount
									? Z`<span class="character-count" part="character-count"
                    >${this.characterCount}</span
                  >`
									: X
							}
            </div>`
						: X
				}
        ${this.renderError()}
      </div>`;
			}
			changeInput(t) {
				(this.value = t.detail.value),
					Ne(this, "skyra-input-change", { value: t.detail.value });
			}
		}),
		at(We.prototype, "label", [iv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "value", [sv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "placeholder", [av], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "type", [lv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "name", [uv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "autocomplete", [cv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "instruction", [dv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "instructionInvalid", [pv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "characterCount", [fv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "characterCountTone", [hv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "maxLength", [mv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "disabled", [gv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		at(We.prototype, "multiline", [yv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		We);
	var vv, bv, wv, kv, _v, yn;
	function Si(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	function NP(e) {
		const t = e.map((r, n) => {
			if (r.emoji) return null;
			const o = n === 0 || n === e.length - 1,
				i = r.label
					.trim()
					.match(
						o ? /^([+−-]?\d{1,2})(?:\s+[-–—]\s+(.+))?$/ : /^([+−-]?\d{1,2})$/,
					);
			return i ? { number: i[1], anchor: i[2] } : null;
		});
		return t.length > 0 && t.every((r) => r !== null) ? t : null;
	}
	let DP =
		((vv = R({ attribute: !1 })),
		(bv = R({ attribute: "selected-value", reflect: !0 })),
		(wv = R({ reflect: !0 })),
		(kv = R({ type: Boolean, reflect: !0 })),
		(_v = R({ state: !0 })),
		(yn = class extends Cr {
			constructor() {
				super(),
					(this.choices = []),
					(this.selectedValue = ""),
					(this.layout = "vertical"),
					(this.disabled = !1),
					(this.focusedValue = "");
			}
			render() {
				var s;
				const t = this.layout === "horizontal" ? NP(this.choices) : null,
					r = t == null ? void 0 : t[0].anchor,
					n = (s = t == null ? void 0 : t.at(-1)) == null ? void 0 : s.anchor,
					o = this.disabled ? [] : this.choices.filter((a) => !a.disabled),
					i =
						o.find((a) => a.id === this.focusedValue) ??
						o.find((a) => a.id === this.selectedValue) ??
						o[0];
				return Z`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <div
          class="options likert-options"
          data-layout=${this.layout}
          ?data-numeric=${!!t}
          style=${`--skyra-likert-count: ${Math.max(1, this.choices.length)}`}
          part="options"
          role="radiogroup"
          aria-label=${this.heading}
          @keydown=${this.navigateOptions}
          @focusin=${this.rememberFocus}
        >
          ${this.choices.map(
						(a, l) => Z`<skyra-survey-option
            value=${a.id}
            variant="likert"
            exportparts="option:list-item"
            layout=${this.layout}
            ?compact=${!!t}
            .accessibleLabel=${t != null && t[l].anchor ? a.label : ""}
            .buttonTabIndex=${a === i ? 0 : -1}
            emoji=${a.emoji ?? ""}
            ?has-emoji=${!!a.emoji}
            ?selected=${this.selectedValue === a.id}
            ?disabled=${this.disabled || !!a.disabled}
            @skyra-option-select=${this.selectChoice}
          >${(t == null ? void 0 : t[l].number) ?? a.label}</skyra-survey-option>`,
					)}
        </div>
        ${
					r || n
						? Z`<div class="likert-anchors" aria-hidden="true">
          <span>${r ?? ""}</span>
          <span>${n ?? ""}</span>
        </div>`
						: X
				}
        ${this.renderError()}
      </div>`;
			}
			rememberFocus(t) {
				const r = t.target;
				this.focusedValue = r.value;
			}
			navigateOptions(t) {
				if (
					t.defaultPrevented ||
					t.altKey ||
					t.ctrlKey ||
					t.metaKey ||
					t.shiftKey
				)
					return;
				const n = [
						...t.currentTarget.querySelectorAll(
							"skyra-survey-option:not([disabled])",
						),
					],
					o = n.indexOf(t.target);
				if (o < 0) return;
				let i;
				switch (t.key) {
					case "ArrowLeft":
					case "ArrowUp":
						i = (o - 1 + n.length) % n.length;
						break;
					case "ArrowRight":
					case "ArrowDown":
						i = (o + 1) % n.length;
						break;
					case "Home":
						i = 0;
						break;
					case "End":
						i = n.length - 1;
						break;
					default:
						return;
				}
				t.preventDefault(), n[i].focus();
			}
			selectChoice(t) {
				t.detail.value &&
					Ne(this, "skyra-likert-select", { value: t.detail.value });
			}
		}),
		Si(yn.prototype, "choices", [vv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Si(yn.prototype, "selectedValue", [bv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Si(yn.prototype, "layout", [wv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Si(yn.prototype, "disabled", [kv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Si(yn.prototype, "focusedValue", [_v], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		yn);
	class jP extends Cr {
		render() {
			return Z`${this.renderHeader()}${this.renderError()}`;
		}
	}
	var Sv, xv, Cv, $v, Iv, zv, Tv, Ev, Av, Pv, Rv, Ov, Mv, Ke;
	function lt(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let BP =
		((Sv = R({ attribute: !1 })),
		(xv = R({ attribute: !1 })),
		(Cv = R({ reflect: !0 })),
		($v = R({ type: Boolean, reflect: !0 })),
		(Iv = R({ type: Boolean, reflect: !0 })),
		(zv = R({ type: Number })),
		(Tv = R({ type: Number })),
		(Ev = R()),
		(Av = R({ attribute: "minimum-label" })),
		(Pv = R({ attribute: "maximum-label" })),
		(Rv = R({ attribute: "maximum-only-label" })),
		(Ov = R({ attribute: "scroll-up-label" })),
		(Mv = R({ attribute: "scroll-down-label" })),
		(Ke = class extends Cr {
			constructor() {
				super(),
					(this.options = []),
					(this.selectedValues = []),
					(this.layout = "vertical"),
					(this.disabled = !1),
					(this.inline = !1),
					(this.min = 0),
					(this.max = 0),
					(this.instruction = ""),
					(this.minimumLabel = "Minimum"),
					(this.maximumLabel = "Maximum"),
					(this.maximumOnlyLabel = "Maximum"),
					(this.scrollUpLabel = "Scroll up"),
					(this.scrollDownLabel = "Scroll down");
			}
			render() {
				const t = this.max > 0 && this.selectedValues.length >= this.max,
					r =
						this.instruction ||
						(this.min && this.max
							? `${this.minimumLabel} ${this.min}, ${this.maximumLabel} ${this.max}`
							: this.min
								? `${this.minimumLabel} ${this.min}`
								: this.max
									? `${this.maximumOnlyLabel} ${this.max}`
									: ""),
					n = this.error || r;
				return Z`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <skyra-survey-options-scroller ?inline=${this.inline} up-label=${this.scrollUpLabel} down-label=${this.scrollDownLabel}>
        <div
          class="options"
          data-layout=${this.layout}
          part="options"
          role="group"
          aria-label=${this.heading}
          aria-invalid=${this.invalid ? "true" : "false"}
          aria-describedby=${n ? "skyra-selection-limits" : X}
        >
          ${this.options.map((o) => {
						const i = this.selectedValues.includes(o.id);
						return Z`<skyra-survey-option
              value=${o.id}
              variant="multi"
              exportparts="option:list-item"
              layout=${this.layout}
              shortcut=${o.shortcut ?? ""}
              ?selected=${i}
              ?disabled=${this.disabled || !!o.disabled}
              ?blocked=${t && !i}
              @skyra-option-select=${this.toggleOption}
              @skyra-option-blocked=${this.limitReached}
            >${o.label}</skyra-survey-option>`;
					})}
        </div>
        </skyra-survey-options-scroller>
        ${
					n
						? Z`<div
              id="skyra-selection-limits"
              class="selection-limits"
              part="selection-limits"
              role=${this.invalid || this.error ? "alert" : X}
              aria-live="polite"
              aria-atomic="true"
            >
              <span>${n}</span>
            </div>`
						: null
				}
      </div>`;
			}
			toggleOption(t) {
				const r = t.detail.value;
				if (!r) return;
				const n = !this.selectedValues.includes(r),
					o = n
						? [...this.selectedValues, r]
						: this.selectedValues.filter((i) => i !== r);
				Ne(this, "skyra-multiselect-toggle", { value: r, selected: n }),
					Ne(this, "skyra-multiselect-change", { values: o });
			}
			limitReached() {
				Ne(this, "skyra-multiselect-limit-reached", void 0);
			}
		}),
		lt(Ke.prototype, "options", [Sv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "selectedValues", [xv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "layout", [Cv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "disabled", [$v], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "inline", [Iv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "min", [zv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "max", [Tv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "instruction", [Ev], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "minimumLabel", [Av], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "maximumLabel", [Pv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "maximumOnlyLabel", [Rv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "scrollUpLabel", [Ov], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lt(Ke.prototype, "scrollDownLabel", [Mv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Ke);
	var Lv, ac;
	function UP(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let FP =
		((Lv = R({ reflect: !0 })),
		(ac =
			((Nc = class extends ze {
				constructor() {
					super(), (this.tone = "");
				}
				render() {
					return Z`<div part="message" role="alert" aria-live="polite"><slot></slot></div>`;
				}
			}),
			K(Nc, "styles", Fe(YA)),
			Nc)),
		UP(ac.prototype, "tone", [Lv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ac);
	var Nv, lc;
	function HP(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let VP =
		((Nv = R()),
		(lc =
			((Dc = class extends ze {
				constructor() {
					super(), (this.level = "2");
				}
				render() {
					switch (this.level) {
						case "1":
							return Z`<h1 class="heading" part="heading"><slot></slot></h1>`;
						case "3":
							return Z`<h3 class="heading" part="heading"><slot></slot></h3>`;
						case "4":
							return Z`<h4 class="heading" part="heading"><slot></slot></h4>`;
						case "5":
							return Z`<h5 class="heading" part="heading"><slot></slot></h5>`;
						case "6":
							return Z`<h6 class="heading" part="heading"><slot></slot></h6>`;
						default:
							return Z`<h2 class="heading" part="heading"><slot></slot></h2>`;
					}
				}
			}),
			K(Dc, "styles", Fe(Fg)),
			Dc)),
		HP(lc.prototype, "level", [Nv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		lc); /**
	 * @license
	 * Copyright 2018 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const Dv = (e) => e ?? X;
	var jv, Bv, Uv, Fv, Hv, Vv, Zv, qv, Nt;
	function zr(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let Wv =
		((jv = R({ reflect: !0 })),
		(Bv = R()),
		(Uv = R()),
		(Fv = R()),
		(Hv = R()),
		(Vv = R({ attribute: "max-length", type: Number })),
		(Zv = R({ type: Boolean, reflect: !0 })),
		(qv = R({ type: Boolean, reflect: !0 })),
		(Nt =
			((jc = class extends ze {
				constructor() {
					super(),
						(this.value = ""),
						(this.placeholder = ""),
						(this.name = ""),
						(this.autocomplete = ""),
						(this.label = ""),
						(this.maxLength = void 0),
						(this.disabled = !1),
						(this.invalid = !1);
				}
				emitInput(t) {
					(this.value = t), Ne(this, "skyra-input", { value: t });
				}
			}),
			K(jc, "shadowRootOptions", {
				...ze.shadowRootOptions,
				delegatesFocus: !0,
			}),
			jc)),
		zr(Nt.prototype, "value", [jv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zr(Nt.prototype, "placeholder", [Bv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zr(Nt.prototype, "name", [Uv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zr(Nt.prototype, "autocomplete", [Fv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zr(Nt.prototype, "label", [Hv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zr(Nt.prototype, "maxLength", [Vv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zr(Nt.prototype, "disabled", [Zv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zr(Nt.prototype, "invalid", [qv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Nt);
	var Kv, uc;
	function ZP(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let qP =
		((Kv = R({ reflect: !0 })),
		(uc =
			((Bc = class extends Wv {
				constructor() {
					super(), (this.type = "text");
				}
				render() {
					return Z`<input
      part="input"
      type=${this.type}
      name=${this.name}
      autocomplete=${this.autocomplete}
      maxlength=${Dv(this.maxLength)}
      .value=${this.value}
      placeholder=${this.placeholder}
      aria-label=${this.label || this.placeholder}
      ?disabled=${this.disabled}
      aria-invalid=${this.invalid ? "true" : "false"}
      @input=${(t) => this.emitInput(t.currentTarget.value)}
    />`;
				}
			}),
			K(Bc, "styles", Fe(Wu)),
			Bc)),
		ZP(uc.prototype, "type", [Kv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		uc);
	const WP =
		":host(.skyra-ui-host) .language-trigger{display:inline-flex;align-items:center;gap:4px;max-width:160px;min-height:24px;padding:0;border:0;background:transparent;color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 12);cursor:pointer}:host(.skyra-ui-host) .language-trigger span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:host(.skyra-ui-host) .language-chevron{width:12px;height:12px;flex:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.5}:host(.skyra-ui-host) .language-menu{position:fixed;inset:auto;box-sizing:border-box;margin:0;padding:0;overflow-y:auto;overscroll-behavior:contain;border:1px solid light-dark(color-mix(in srgb,var(--skyra-ui-text) 16%,var(--skyra-ui-secondary)),color-mix(in srgb,var(--skyra-ui-interface) 70%,var(--skyra-ui-secondary)));border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-secondary);box-shadow:var(--skyra-authored-shadow-sm, 0 2px 4px light-dark(rgb(0 0 0 / 8%), rgb(0 0 0 / 35%)), 0 8px 20px light-dark(rgb(0 0 0 / 14%), rgb(0 0 0 / 60%)));color:var(--skyra-ui-text)}:host(.skyra-ui-host) .language-option{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:30px;padding:6px 12px;border:0;border-bottom:1px solid color-mix(in srgb,var(--skyra-ui-text) 10%,transparent);border-radius:0;background:transparent;color:inherit;font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 12);line-height:1.4;text-align:left;cursor:pointer}:host(.skyra-ui-host) .language-option:last-child{border-bottom:0}:host(.skyra-ui-host) .language-name{overflow-wrap:anywhere;text-align:start}:host(.skyra-ui-host) .language-option:hover,:host(.skyra-ui-host) .language-option[aria-selected=true]{background:var(--skyra-ui-language-highlight)}:host(.skyra-ui-host) .language-check{width:12px;height:12px;flex:none;visibility:hidden;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}:host(.skyra-ui-host) .language-option[aria-selected=true] .language-check{visibility:visible}:host(.skyra-ui-host) .language-trigger:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:2px}:host(.skyra-ui-host) .language-option:focus-visible{outline:none;background:var(--skyra-ui-action);color:var(--skyra-ui-action-text)}@media(forced-colors:active){:host(.skyra-ui-host) .language-option:focus-visible{outline:2px solid Highlight;outline-offset:-2px}}";
	var Jv, Gv, Yv, Xv, Qv, vn;
	function xi(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let KP =
		((Jv = R({ type: Boolean, reflect: !0 })),
		(Gv = R()),
		(Yv = R({ reflect: !0 })),
		(Xv = R()),
		(Qv = mo()),
		(vn =
			((Ia = class extends ze {
				constructor() {
					super();
					K(this, "positionMenu", (r) => {
						var w;
						const n = this.menu,
							o = this.trigger;
						if (
							!n ||
							!o ||
							!n.matches(":popover-open") ||
							(r != null && r.composedPath().includes(n))
						)
							return;
						const i = o.getBoundingClientRect(),
							s = 8,
							a = Math.max(0, window.innerWidth - s * 2),
							l = Math.max(0, window.innerHeight - s * 2);
						(n.style.maxWidth = `${a}px`),
							(n.style.maxHeight = `${l}px`),
							(n.style.width = "max-content");
						const u = Math.min(Math.max(168, i.width, n.offsetWidth), a);
						(n.style.width = `${u}px`),
							(n.style.left = "0px"),
							(n.style.top = "0px"),
							(n.scrollTop = 0);
						const d = n.querySelector('[aria-selected="true"]'),
							c = d == null ? void 0 : d.querySelector(".language-name"),
							f =
								((w = o.querySelector("span")) == null
									? void 0
									: w.getBoundingClientRect()) ?? i,
							p = n.getBoundingClientRect(),
							h = (c == null ? void 0 : c.getBoundingClientRect()) ?? p,
							m = f.top + f.height / 2,
							g = h.top + h.height / 2 - p.top,
							y = Math.max(
								s,
								Math.min(m - g, window.innerHeight - p.height - s),
							),
							b = f.left - (h.left - p.left);
						(n.style.left = `${Math.max(s, Math.min(b, window.innerWidth - u - s))}px`),
							(n.style.top = `${y}px`),
							(n.scrollTop = Math.max(0, g - (m - y)));
					});
					(this.disabled = !1),
						(this.languages = ""),
						(this.value = ""),
						(this.label = "Language"),
						(this.open = !1);
				}
				render() {
					const r = JP(this.languages),
						n = r.find((o) => o.code === this.value) ?? r[0];
					return Z`<button class="language-trigger" part="select" type="button"
      aria-label=${`${this.label}: ${(n == null ? void 0 : n.name) ?? ""}`} aria-haspopup="listbox"
      aria-expanded=${this.open ? "true" : "false"} aria-controls="language-options" popovertarget="language-options" ?disabled=${this.disabled}
      @click=${this.toggleMenu} @keydown=${this.triggerKeydown} @keyup=${this.stopAnswerShortcut}>
      <span>${(n == null ? void 0 : n.name) ?? ""}</span>
      <svg class="language-chevron" part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div id="language-options" class="language-menu" part="menu" popover="auto" role="listbox" aria-label=${this.label}
      @toggle=${this.menuToggle} @keydown=${this.menuKeydown} @keyup=${this.stopAnswerShortcut}>
      ${r.map(
				(o) => Z`<button type="button" class="language-option" role="option"
        aria-selected=${o.code === (n == null ? void 0 : n.code) ? "true" : "false"} tabindex="-1"
        data-code=${o.code} @click=${this.chooseLanguage}>
        <span class="language-name">${o.name}</span>
        <svg class="language-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m3 8 3 3 7-7" /></svg>
      </button>`,
			)}
    </div>`;
				}
				get menu() {
					return this.renderRoot.querySelector(".language-menu");
				}
				get trigger() {
					return this.renderRoot.querySelector(".language-trigger");
				}
				connectedCallback() {
					super.connectedCallback(),
						window.addEventListener("resize", this.positionMenu),
						window.addEventListener("scroll", this.positionMenu, !0);
				}
				disconnectedCallback() {
					window.removeEventListener("resize", this.positionMenu),
						window.removeEventListener("scroll", this.positionMenu, !0),
						super.disconnectedCallback();
				}
				toggleMenu(r) {
					var n;
					r.preventDefault(),
						(n = this.menu) != null && n.matches(":popover-open")
							? this.closeMenu(!0)
							: this.openMenu();
				}
				openMenu(r = !1) {
					if (this.disabled || !this.menu || this.menu.matches(":popover-open"))
						return;
					this.menu.showPopover(), this.positionMenu();
					const n = this.options(),
						i =
							n.find((s) => s.dataset.code === this.value) ??
							(r ? n.at(-1) : n[0]);
					i == null || i.focus({ preventScroll: !0 });
				}
				closeMenu(r) {
					var n, o;
					(n = this.menu) != null &&
						n.matches(":popover-open") &&
						this.menu.hidePopover(),
						r && ((o = this.trigger) == null || o.focus());
				}
				menuToggle() {
					var r;
					this.open = !!((r = this.menu) != null && r.matches(":popover-open"));
				}
				options() {
					return Array.from(
						this.renderRoot.querySelectorAll(".language-option"),
					);
				}
				triggerKeydown(r) {
					(r.key === "ArrowDown" || r.key === "ArrowUp") &&
						(r.preventDefault(), this.openMenu(r.key === "ArrowUp"));
				}
				stopAnswerShortcut(r) {
					r.stopPropagation();
				}
				menuKeydown(r) {
					var s, a;
					if (r.key === "Escape") {
						r.preventDefault(), this.closeMenu(!0);
						return;
					}
					if (r.key === "Tab") {
						this.closeMenu(!0);
						return;
					}
					const n = this.options(),
						o = n.indexOf(
							(s = this.shadowRoot) == null ? void 0 : s.activeElement,
						);
					let i = o;
					if (r.key === "ArrowDown") i = (o + 1) % n.length;
					else if (r.key === "ArrowUp") i = (o - 1 + n.length) % n.length;
					else if (r.key === "Home") i = 0;
					else if (r.key === "End") i = n.length - 1;
					else if (
						r.key.length === 1 &&
						!r.ctrlKey &&
						!r.metaKey &&
						!r.altKey &&
						r.key !== " "
					) {
						const l = r.key.toLocaleLowerCase();
						i = n.findIndex((u) => {
							var d;
							return (d = u.textContent) == null
								? void 0
								: d.trim().toLocaleLowerCase().startsWith(l);
						});
					} else return;
					r.preventDefault(), (a = n[i]) == null || a.focus();
				}
				chooseLanguage(r) {
					const n = r.currentTarget.dataset.code;
					n &&
						(this.closeMenu(!0),
						n !== this.value &&
							((this.value = n),
							Ne(this, "skyra-language-change", { language: n })));
				}
			}),
			K(
				Ia,
				"styles",
				Fe(`${Wu}
${WP}`),
			),
			K(Ia, "shadowRootOptions", {
				...ze.shadowRootOptions,
				delegatesFocus: !0,
			}),
			Ia)),
		xi(vn.prototype, "disabled", [Jv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		xi(vn.prototype, "languages", [Gv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		xi(vn.prototype, "value", [Yv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		xi(vn.prototype, "label", [Xv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		xi(vn.prototype, "open", [Qv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		vn);
	function JP(e) {
		return e
			? e.split(",").flatMap((t) => {
					const [r, n] = t.split(":");
					return !r || !n ? [] : [{ code: r.trim(), name: n.trim() }];
				})
			: [
					{ code: "en", name: "English" },
					{ code: "no", name: "Norsk bokmål" },
					{ code: "nn", name: "Norsk nynorsk" },
				];
	}
	var eb, tb, rb, nb, ob, ib, sb, ab, lb, ub, cb, db, tt;
	function mt(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let GP =
		((eb = R()),
		(tb = R({ reflect: !0 })),
		(rb = R({ reflect: !0 })),
		(nb = R()),
		(ob = R()),
		(ib = R({ attribute: "has-emoji", type: Boolean, reflect: !0 })),
		(sb = R({ type: Boolean, reflect: !0 })),
		(ab = R({ type: Boolean, reflect: !0 })),
		(lb = R({ type: Boolean, reflect: !0 })),
		(ub = R({ attribute: "button-tab-index", type: Number })),
		(cb = R({ type: Boolean, reflect: !0 })),
		(db = R({ attribute: !1 })),
		(tt =
			((za = class extends ze {
				constructor() {
					super(),
						(this.value = ""),
						(this.variant = "single"),
						(this.layout = "vertical"),
						(this.shortcut = ""),
						(this.emoji = ""),
						(this.hasEmoji = !1),
						(this.selected = !1),
						(this.disabled = !1),
						(this.blocked = !1),
						(this.buttonTabIndex = 0),
						(this.compact = !1),
						(this.accessibleLabel = "");
				}
				render() {
					return Z`<button
      part="option"
      type="button"
      tabindex=${this.buttonTabIndex}
      data-render-region="option"
      role=${this.variant === "multi" ? "checkbox" : "radio"}
      aria-label=${this.accessibleLabel || X}
      aria-checked=${this.selected ? "true" : "false"}
      aria-disabled=${this.blocked ? "true" : X}
      aria-keyshortcuts=${this.shortcut || X}
      ?disabled=${this.disabled}
      @click=${this.select}
    >
      ${this.renderPrefix()}
      <span class=${this.variant === "likert" ? "likert-label" : ""} part="label"><slot></slot></span>
      ${this.shortcut ? Z`<kbd class="shortcut" part="shortcut">${this.shortcut}</kbd>` : null}
    </button>`;
				}
				renderPrefix() {
					return this.variant === "multi"
						? Z`<span class="checkbox" part="checkbox" data-checked=${this.selected ? "true" : "false"}>
        ${this.selected ? Z`<svg class="checkbox-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12 4 4 8-9" /></svg>` : null}
      </span>`
						: this.variant === "likert"
							? Z`${this.emoji ? Z`<span class="emoji" part="emoji" aria-hidden="true">${this.emoji}</span>` : null}${!this.emoji && !this.compact ? Z`<span class="radio-mark" part="radio" aria-hidden="true"></span>` : null}`
							: null;
				}
				select() {
					if (!this.disabled) {
						if (this.blocked) {
							Ne(this, "skyra-option-blocked", { value: this.value || null });
							return;
						}
						Ne(this, "skyra-option-select", {
							value: this.value || null,
							selected: this.selected,
						});
					}
				}
			}),
			K(za, "styles", Fe(XA)),
			K(za, "shadowRootOptions", {
				...ze.shadowRootOptions,
				delegatesFocus: !0,
			}),
			za)),
		mt(tt.prototype, "value", [eb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "variant", [tb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "layout", [rb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "shortcut", [nb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "emoji", [ob], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "hasEmoji", [ib], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "selected", [sb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "disabled", [ab], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "blocked", [lb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "buttonTabIndex", [ub], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "compact", [cb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mt(tt.prototype, "accessibleLabel", [db], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		tt);
	function pb(e, t, r, n) {
		const o = e.getBoundingClientRect().top + e.clientTop,
			i = o + r,
			s = o + e.clientHeight - r,
			a = Math.max(1, s - i),
			l = t === 1,
			u = Array.from(n ?? []);
		l || u.reverse();
		let d = t * a;
		for (const c of u) {
			const { top: f, bottom: p, height: h } = c.getBoundingClientRect();
			if (h === 0 || (l ? p <= s + 1 : f >= i - 1)) continue;
			const m = l ? f - i : p - s;
			t * m > 1 && (d = m);
			break;
		}
		e.scrollBy({ top: d, behavior: "smooth" });
	}
	const YP =
		":host(.skyra-ui-host){display:block;position:relative}:host(.skyra-ui-host) .scroll-content{max-height:var(--skyra-app-scroll-height, min(var(--skyra-option-list-max-height, 400px), 35vh));overflow-y:auto;scrollbar-color:var(--skyra-ui-soft-border) transparent;scrollbar-width:thin}:host([inline]) .scroll-content{max-height:none;overflow:visible}:host(.skyra-ui-host) .scroll-control{position:absolute;z-index:1;display:grid;width:100%;height:28px;place-items:center;border:0;color:var(--skyra-ui-text);cursor:pointer}:host(.skyra-ui-host) .scroll-control svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}:host(.skyra-ui-host) .scroll-up{top:0;background:linear-gradient(to bottom,var(--skyra-ui-option-scroll-fade) 42%,transparent)}:host(.skyra-ui-host) .scroll-down{right:0;bottom:0;background:linear-gradient(to top,var(--skyra-ui-option-scroll-fade) 42%,transparent)}:host([inline]) .scroll-control,:host(:not([data-scrollable])) .scroll-control,:host([data-at-top]) .scroll-up,:host([data-at-bottom]) .scroll-down{display:none}:host(.skyra-ui-host) .scroll-control:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:-2px}@media(min-width:1024px){:host(.skyra-ui-host) .scroll-content{max-height:var(--skyra-app-scroll-height, clamp(20vh, var(--skyra-option-list-max-height, 400px), 35vh))}}";
	var fb, hb, mb, gb, yb, vb, Tr;
	function vo(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let XP =
		((fb = R({ type: Boolean, reflect: !0 })),
		(hb = R({ type: Boolean, reflect: !0, attribute: "data-scrollable" })),
		(mb = R({ type: Boolean, reflect: !0, attribute: "data-at-top" })),
		(gb = R({ type: Boolean, reflect: !0, attribute: "data-at-bottom" })),
		(yb = R({ attribute: "up-label" })),
		(vb = R({ attribute: "down-label" })),
		(Tr =
			((Uc = class extends ze {
				constructor() {
					super();
					K(this, "resizeObserver");
					K(this, "updateScrollState", () => {
						const r = this.viewport;
						if (!r || this.inline) {
							(this.scrollable = !1), (this.atTop = !0), (this.atBottom = !0);
							return;
						}
						(this.scrollable = r.scrollHeight > r.clientHeight + 1),
							(this.atTop = r.scrollTop <= 1),
							(this.atBottom =
								r.scrollTop + r.clientHeight >= r.scrollHeight - 1);
					});
					(this.inline = !1),
						(this.scrollable = !1),
						(this.atTop = !0),
						(this.atBottom = !0),
						(this.upLabel = "Scroll up"),
						(this.downLabel = "Scroll down");
				}
				firstUpdated() {
					const r = this.viewport;
					r &&
						(r.addEventListener("scroll", this.updateScrollState, {
							passive: !0,
						}),
						(this.resizeObserver = new ResizeObserver(this.updateScrollState)),
						this.resizeObserver.observe(r),
						this.updateScrollState());
				}
				disconnectedCallback() {
					var r, n;
					(r = this.resizeObserver) == null || r.disconnect(),
						(n = this.viewport) == null ||
							n.removeEventListener("scroll", this.updateScrollState),
						super.disconnectedCallback();
				}
				render() {
					return Z`
      <button part="scroll-control" class="scroll-control scroll-up" type="button" aria-label=${this.upLabel} @click=${this.scrollUp}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6" /></svg>
      </button>
      <div class="scroll-content"><slot @slotchange=${this.updateScrollState}></slot></div>
      <button part="scroll-control" class="scroll-control scroll-down" type="button" aria-label=${this.downLabel} @click=${this.scrollDown}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 10 6 6 6-6" /></svg>
      </button>
    `;
				}
				get viewport() {
					return this.renderRoot.querySelector(".scroll-content");
				}
				scrollUp(r) {
					this.scrollOptionsBy(-1, r);
				}
				scrollDown(r) {
					this.scrollOptionsBy(1, r);
				}
				scrollOptionsBy(r, n) {
					const o = this.viewport,
						i = n.currentTarget,
						s = this.querySelector('[part~="options"]');
					o && pb(o, r, i.offsetHeight, s == null ? void 0 : s.children);
				}
			}),
			K(Uc, "styles", Fe(YP)),
			Uc)),
		vo(Tr.prototype, "inline", [fb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		vo(Tr.prototype, "scrollable", [hb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		vo(Tr.prototype, "atTop", [mb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		vo(Tr.prototype, "atBottom", [gb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		vo(Tr.prototype, "upLabel", [yb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		vo(Tr.prototype, "downLabel", [vb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Tr);
	class cc extends ze {
		render() {
			return Z`<button part="pill" type="button">
      <span part="label"><slot></slot></span>
      <svg part="icon" class="icon" width="18" height="18" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M15.084 3.5H21.084V9.5" class="icon-stroke" />
        <path d="M9.08398 21.5H3.08398V15.5" class="icon-stroke" />
        <path d="M21.084 3.5L14.084 10.5" class="icon-stroke" />
        <path d="M3.08398 21.5L10.084 14.5" class="icon-stroke" />
      </svg>
    </button>`;
		}
	}
	K(cc, "styles", Fe(QA)),
		K(cc, "shadowRootOptions", { ...ze.shadowRootOptions, delegatesFocus: !0 });
	class bb extends Wv {
		render() {
			return Z`<textarea
      part="textarea"
      name=${this.name}
      autocomplete=${this.autocomplete}
      maxlength=${Dv(this.maxLength)}
      .value=${this.value}
      placeholder=${this.placeholder}
      aria-label=${this.label || this.placeholder}
      ?disabled=${this.disabled}
      aria-invalid=${this.invalid ? "true" : "false"}
      @input=${(t) => this.emitInput(t.currentTarget.value)}
    ></textarea>`;
		}
	}
	K(bb, "styles", Fe(Wu));
	var wb, kb, _b, Ci;
	function dc(e, t, r, n, o) {
		var i = {};
		return (
			Object.keys(n).forEach(function (s) {
				i[s] = n[s];
			}),
			(i.enumerable = !!i.enumerable),
			(i.configurable = !!i.configurable),
			("value" in i || i.initializer) && (i.writable = !0),
			(i = r
				.slice()
				.reverse()
				.reduce(function (s, a) {
					return a(e, t, s) || s;
				}, i)),
			i.initializer === void 0 ? (Object.defineProperty(e, t, i), null) : i
		);
	}
	let QP =
		((wb = R({ attribute: !1 })),
		(kb = R({ attribute: !1 })),
		(_b = R({ type: Boolean, reflect: !0 })),
		(Ci =
			((Fc = class extends Cr {
				constructor() {
					super(), (this.fields = {}), (this.value = {}), (this.disabled = !1);
				}
				render() {
					const { fields: t, value: r } = this;
					return Z`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <div class="fields">
          ${t.name ? this.renderInput("name", t.nameLabel ?? "Name", t.namePlaceholder, "text", "name") : X}
          ${t.email ? this.renderInput("email", t.emailLabel ?? "Email", t.emailPlaceholder, "email", "email") : X}
          ${t.phone ? this.renderInput("phone", t.phoneLabel ?? "Phone", t.phonePlaceholder, "tel", "tel") : X}
          ${t.consent ? this.renderConsent(r.consented ?? !1) : X}
          ${this.renderError()}
        </div>
      </div>`;
				}
				renderInput(t, r, n, o, i) {
					return Z`<label class="field">
      <span class="label">${r}</span>
      <skyra-survey-input ?disabled=${this.disabled} name=${t} label=${r} type=${o} autocomplete=${i} placeholder=${n ?? ""} value=${this.value[t] ?? ""} ?invalid=${this.invalid && t === "email"} @skyra-input=${(s) => this.changeValue(t, s.detail.value)}></skyra-survey-input>
    </label>`;
				}
				renderConsent(t) {
					const { fields: r } = this;
					return Z`<div class="consent-section">
      ${r.consentTermsText || r.consentTermsUrl ? Z`<p class="terms">${r.consentTermsText ?? ""}${r.consentTermsUrl ? Z` <a href=${r.consentTermsUrl} target="_blank" rel="noopener noreferrer">${r.consentTermsTitle ?? r.consentTermsUrl}</a>` : X}</p>` : X}
      <label class="consent"><input type="checkbox" ?disabled=${this.disabled} .checked=${t} @change=${this.changeConsent} /><span>${r.consentLabel ?? "I agree to be contacted"}</span></label>
    </div>`;
				}
				changeValue(t, r) {
					this.disabled ||
						((this.value = { ...this.value, [t]: r }),
						Ne(this, "skyra-recruitment-change", { value: this.value }));
				}
				changeConsent(t) {
					this.disabled ||
						((this.value = {
							...this.value,
							consented: t.currentTarget.checked,
						}),
						Ne(this, "skyra-recruitment-change", { value: this.value }));
				}
			}),
			K(
				Fc,
				"styles",
				Fe(`${sc}
${eP}`),
			),
			Fc)),
		dc(Ci.prototype, "fields", [wb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		dc(Ci.prototype, "value", [kb], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		dc(Ci.prototype, "disabled", [_b], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Ci);
	const eR = [
		["skyra-survey-actions", SP],
		["skyra-survey-card", CP],
		["skyra-survey-card-sorting-content", PP],
		["skyra-survey-chrome", RP],
		["skyra-survey-heading", VP],
		["skyra-survey-body", iy],
		["skyra-survey-option", GP],
		["skyra-survey-options-scroller", XP],
		["skyra-survey-button", xP],
		["skyra-survey-input", qP],
		["skyra-survey-textarea", bb],
		["skyra-survey-error", FP],
		["skyra-survey-pill", cc],
		["skyra-survey-language-select", KP],
		["skyra-survey-message-content", jP],
		["skyra-survey-input-content", LP],
		["skyra-survey-choice-content", OP],
		["skyra-survey-multiselect-content", BP],
		["skyra-survey-likert-content", DP],
		["skyra-survey-completion-content", MP],
		["skyra-survey-recruitment-content", QP],
	];
	function Sb(e = customElements) {
		for (const [t, r] of eR)
			if (!e.get(t)) {
				const n = r.prototype.connectedCallback;
				e.define(
					t,
					class extends r {
						connectedCallback() {
							n == null || n.call(this), this.classList.add("skyra-ui-host");
						}
					},
				);
			}
	}
	Sb();
	const xt = "widget-heading:heading, description, bodyHtml",
		xb = {
			en: { up: "Scroll up", down: "Scroll down" },
			no: { up: "Rull opp", down: "Rull ned" },
			nn: { up: "Rull opp", down: "Rull ned" },
			sv: { up: "Rulla upp", down: "Rulla ned" },
			de: { up: "Nach oben scrollen", down: "Nach unten scrollen" },
			pt: { up: "Rolar para cima", down: "Rolar para baixo" },
			pl: { up: "Przewiń w górę", down: "Przewiń w dół" },
		};
	function ha(e) {
		return xb[e ?? "en"] ?? xb.en;
	}
	function gt(e, t, r) {
		Te(() => {
			const n = e.current;
			if (!n) return;
			const o = (i) => r(i.detail);
			return n.addEventListener(t, o), () => n.removeEventListener(t, o);
		}, [r, t, e]);
	}
	function ut(e, t, r) {
		Qw(() => {
			const n = e.current;
			n && (n[t] = r);
		}, [t, e, r]);
	}
	Sb();
	function Ct({
		card: e,
		children: t,
		chrome: r,
		showHeader: n = !0,
		inline: o = !1,
	}) {
		const i = ke(null),
			s = ke(null);
		return (
			Te(() => {
				var c, f;
				(c = i.current) == null ||
					c.toggleAttribute(
						"has-language-picker",
						!o && r.enabledLanguages.length > 1,
					),
					(f = i.current) == null ||
						f.toggleAttribute("has-chrome", o && r.showCloseButton);
				const a = s.current;
				if (!a) return;
				(a.languages = o
					? []
					: r.enabledLanguages.map(({ code: p, name: h }) => ({
							code: p,
							name: h,
						}))),
					(a.showMinimize = r.showMinimizeButton),
					(a.showClose = r.showCloseButton);
				const l = (p) => r.onLanguageChange(p.detail.language),
					u = () => r.onMinimize(),
					d = () => r.onClose();
				return (
					a.addEventListener("skyra-language-change", l),
					a.addEventListener("skyra-minimize", u),
					a.addEventListener("skyra-close", d),
					() => {
						a.removeEventListener("skyra-language-change", l),
							a.removeEventListener("skyra-minimize", u),
							a.removeEventListener("skyra-close", d);
					}
				);
			}, [r, o]),
			_("skyra-survey-card", {
				ref: i,
				mode: o ? "inline" : "popup",
				children: [
					(!o || r.showCloseButton) &&
						_("skyra-survey-chrome", {
							ref: s,
							className: "chrome",
							slot: "chrome",
							value: r.currentLanguage,
							"language-label": r.languageLabel,
							"minimize-label": r.minimizeLabel,
							"close-label": r.closeLabel,
						}),
					n
						? _("skyra-survey-message-content", {
								exportparts: xt,
								heading: e.name,
								body: e.body ?? "",
								"body-html": e.bodyHtml ?? "",
							})
						: null,
					t,
				],
			})
		);
	}
	function tR({ card: e, chrome: t, next: r, survey: n, texts: o }) {
		const i = ke(null);
		return (
			gt(i, "skyra-completion-select", ({ value: s }) => r(s)),
			gt(i, "skyra-completion-reply-later", () => t.onMinimize()),
			_(Ct, {
				card: e,
				chrome: t,
				inline: n.renderType === "Inline",
				showHeader: !1,
				children: _("skyra-survey-completion-content", {
					ref: i,
					exportparts: `${xt}, button-primary, button-link`,
					heading: e.name,
					body: e.body ?? "",
					"body-html": e.bodyHtml ?? "",
					"positive-label": e.positive,
					"negative-label": e.negative,
					"reply-later-label":
						n.renderType === "Inline" || n.popupTrigger === "Manual"
							? void 0
							: o.replyLater,
					layout: e.optionsLayout === "vertical" ? "vertical" : "horizontal",
				}),
			})
		);
	}
	function rR({
		card: e,
		chrome: t,
		firstCard: r,
		next: n,
		prev: o,
		sessionId: i,
		storedValue: s,
		survey: a,
		texts: l,
	}) {
		const { sorting: u } = e,
			d = Go.safeParse(s),
			[c, f] = De(
				d.success && d.data.definitionId === u.id ? d.data : { placements: {} },
			),
			p = ke(null),
			h = { ...c, definitionId: u.id },
			m = mh(u, h, !e.isRequired),
			g = u.shuffleItems
				? Xo(
						u.items.map((y) => ({ ...y, orderLocked: !1 })),
						i,
					)
				: u.items;
		return (
			ut(p, "items", g),
			ut(p, "categories", u.categories),
			ut(p, "placements", c.placements),
			ut(p, "categoryOrder", c.categoryOrder ?? {}),
			ut(p, "labels", J$(t.currentLanguage)),
			gt(p, "skyra-card-sorting-change", f),
			_(Ct, {
				card: e,
				chrome: t,
				inline: a.renderType === "Inline",
				showHeader: !1,
				children: [
					Mr("skyra-survey-card-sorting-content", {
						ref: p,
						heading: e.name,
						body: e.body ?? "",
						"body-html": e.bodyHtml ?? "",
						exportparts: xt,
					}),
					_("skyra-survey-actions", {
						align: r ? "end" : "between",
						children: [
							!r &&
								_("skyra-survey-button", {
									onClick: o,
									exportparts: "button:button-link",
									children: l.back,
								}),
							_("skyra-survey-button", {
								variant: "primary",
								exportparts: "button:button-primary",
								disabled: !m,
								onClick: () => {
									m && n(h);
								},
								children: l.next,
							}),
						],
					}),
				],
			})
		);
	}
	function nR({ card: e, chrome: t, next: r, survey: n }) {
		const o = ke(null);
		return (
			gt(o, "skyra-completion-select", ({ value: i }) => r(i)),
			_(Ct, {
				card: e,
				chrome: t,
				inline: n.renderType === "Inline",
				showHeader: !1,
				children: _("skyra-survey-completion-content", {
					ref: o,
					exportparts: `${xt}, button-primary`,
					variant: "findability",
					heading: e.name,
					body: e.body ?? "",
					"body-html": e.bodyHtml ?? "",
					"positive-label": e.positive,
					"negative-label": e.negative,
				}),
			})
		);
	}
	function Cb(e) {
		var t,
			r,
			n = "";
		if (typeof e == "string" || typeof e == "number") n += e;
		else if (typeof e == "object")
			if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++)
					e[t] && (r = Cb(e[t])) && (n && (n += " "), (n += r));
			} else for (r in e) e[r] && (n && (n += " "), (n += r));
		return n;
	}
	function oR() {
		for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++)
			(e = arguments[r]) && (t = Cb(e)) && (n && (n += " "), (n += t));
		return n;
	}
	const $b = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
		Ib = oR,
		ma = (e, t) => (r) => {
			var n;
			if ((t == null ? void 0 : t.variants) == null)
				return Ib(
					e,
					r == null ? void 0 : r.class,
					r == null ? void 0 : r.className,
				);
			const { variants: o, defaultVariants: i } = t,
				s = Object.keys(o).map((u) => {
					const d = r == null ? void 0 : r[u],
						c = i == null ? void 0 : i[u];
					if (d === null) return null;
					const f = $b(d) || $b(c);
					return o[u][f];
				}),
				a =
					r &&
					Object.entries(r).reduce((u, d) => {
						let [c, f] = d;
						return f === void 0 || (u[c] = f), u;
					}, {}),
				l =
					t == null || (n = t.compoundVariants) === null || n === void 0
						? void 0
						: n.reduce((u, d) => {
								let { class: c, className: f, ...p } = d;
								return Object.entries(p).every((h) => {
									let [m, g] = h;
									return Array.isArray(g)
										? g.includes({ ...i, ...a }[m])
										: { ...i, ...a }[m] === g;
								})
									? [...u, c, f]
									: u;
							}, []);
			return Ib(
				e,
				s,
				l,
				r == null ? void 0 : r.class,
				r == null ? void 0 : r.className,
			);
		};
	function zb({ label: e, placeholder: t, heading: r, usePlaceholder: n }) {
		return (
			(n ? (t == null ? void 0 : t.trim()) : e == null ? void 0 : e.trim()) ||
			(e == null ? void 0 : e.trim()) ||
			r
		);
	}
	const Tb = ma(
		`
  skyra-input rounded-sm
  border-2 border-interface
  p-2
  bg-bg
  text-base md:text-sm

  transition-colors

  placeholder:text-text/60

  focus-visible:outline-action
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus:ring-none

  hover:border-action/80
  focus-visible:bg-action/10

  aria-[invalid=true]:border-error
  aria-[invalid=true]:hover:border-error/50
  aria-[invalid=true]:focus-visible:ring-error/20
  `,
		{ variants: {} },
	);
	function Eb(e) {
		return e
			? {
					onKeyDown: (t) => {
						t.key === "Enter" && t.metaKey && e && e();
					},
				}
			: {};
	}
	function ga({
		label: e,
		labelHidden: t = !1,
		className: r,
		metaEnter: n,
		style: o,
		...i
	}) {
		return _("label", {
			class: "flex flex-col gap-1",
			children: [
				_("span", {
					className: t ? "sr-only" : "font-bold text-xs",
					children: e,
				}),
				_("input", {
					className: Tb({ className: r }),
					style: {
						borderRadius: "var(--skyra-radius-md, var(--skyra-radius-lg, 4px))",
						...(typeof o == "object" ? o : {}),
					},
					...Eb(n),
					...i,
				}),
			],
		});
	}
	const iR = ({
		label: e,
		labelHidden: t = !1,
		className: r,
		metaEnter: n,
		style: o,
		...i
	}) =>
		_("label", {
			class: "flex flex-col gap-1",
			children: [
				_("span", {
					className: t ? "sr-only" : "font-bold text-xs",
					children: e,
				}),
				_("textarea", {
					className: Tb({ className: r }),
					style: {
						borderRadius: "var(--skyra-radius-md, var(--skyra-radius-lg, 4px))",
						...(typeof o == "object" ? o : {}),
					},
					...Eb(n),
					...i,
				}),
			],
		});
	function sR({
		card: e,
		chrome: t,
		firstCard: r,
		next: n,
		prev: o,
		storedValue: i,
		survey: s,
		texts: a,
	}) {
		const [l, u] = De(typeof i == "string" ? i : ""),
			[d, c] = De(!1),
			f = wr(),
			p = cn(),
			h = ke(null);
		gt(h, "skyra-input-change", ({ value: x }) => u(x));
		const m = Sh({
				content: l,
				card: {
					minLength: e.minLength ?? 0,
					maxLength: e.maxLength ?? void 0,
					validations: e.validations ?? [],
				},
				hasBeenTouched: d,
				language: p,
			}),
			g = e.maxLength ?? void 0,
			y =
				(e.minLength ?? 0) > 0
					? bh({ min: e.minLength ?? 0, max: g, language: p })
					: null,
			b = xh(m, d, l.length, g);
		function w() {
			c(!0), (f.value = m.valid), m.valid && n(l);
		}
		function k(x) {
			if (x.defaultPrevented || x.isComposing || x.key !== "Enter") return;
			const L = x.composedPath()[0];
			(L instanceof HTMLInputElement ||
				(L instanceof HTMLTextAreaElement && (x.metaKey || x.ctrlKey))) &&
				(x.preventDefault(), x.repeat || w());
		}
		return _(Ct, {
			card: e,
			chrome: t,
			inline: s.renderType === "Inline",
			showHeader: !1,
			children: [
				_("skyra-survey-input-content", {
					ref: h,
					exportparts: xt,
					onKeyDown: k,
					heading: e.name,
					label: zb({
						label: e.label,
						placeholder: e.placeholder,
						heading: e.name,
						usePlaceholder: s.surveyType === "Findability",
					}),
					body: e.body ?? "",
					"body-html": e.bodyHtml ?? "",
					name: "value",
					placeholder: e.placeholder ?? "",
					value: l,
					multiline: !!e.multiline,
					invalid: b.invalid,
					instruction: y ?? "",
					"instruction-invalid": b.instructionInvalid,
					"character-count": typeof g == "number" ? `${l.length}/${g}` : "",
					"character-count-tone": b.counterTone ?? "",
					"max-length": g,
					error: b.error ?? "",
				}),
				_("skyra-survey-actions", {
					align: r ? "end" : "between",
					children: [
						!r &&
							_("skyra-survey-button", {
								exportparts: "button:button-link",
								onClick: o,
								children: a.back,
							}),
						_("skyra-survey-button", {
							variant: "primary",
							exportparts: "button:button-primary",
							onClick: w,
							children: a.next,
						}),
					],
				}),
			],
		});
	}
	function aR({
		card: e,
		chrome: t,
		firstCard: r,
		prev: n,
		storedValue: o,
		survey: i,
		texts: s,
		next: a,
	}) {
		var p;
		const l = "likertItems" in e.likertScale ? e.likertScale.likertItems : [],
			u =
				typeof o == "string"
					? (p = l.find((h) => h.id === o || he(h.id) === o)) == null
						? void 0
						: p.id
					: void 0,
			[d, c] = De(u),
			f = ke(null);
		return (
			ut(
				f,
				"choices",
				l.map((h) => {
					var m;
					return {
						id: h.id,
						label: h.label,
						emoji: e.showEmoji
							? (((m = h.emoji) == null ? void 0 : m.native) ?? void 0)
							: void 0,
					};
				}),
			),
			gt(f, "skyra-likert-select", ({ value: h }) => {
				c(h), a(h, e.id);
			}),
			Te(() => c(u), [u]),
			_(Ct, {
				card: e,
				chrome: t,
				inline: i.renderType === "Inline",
				showHeader: !1,
				children: [
					_("skyra-survey-likert-content", {
						ref: f,
						exportparts: `${xt}, options, list-item`,
						heading: e.name,
						body: e.body ?? "",
						"body-html": e.bodyHtml ?? "",
						"selected-value": d ?? "",
						layout:
							e.optionsLayout === "horizontal" ? "horizontal" : "vertical",
					}),
					!r &&
						_("skyra-survey-actions", {
							children: _("skyra-survey-button", {
								exportparts: "button:button-link",
								onClick: n,
								children: s.back,
							}),
						}),
				],
			})
		);
	}
	function lR({
		card: e,
		chrome: t,
		finalCard: r,
		firstCard: n,
		next: o,
		prev: i,
		survey: s,
		texts: a,
	}) {
		const l = Bm(s, e, { firstCard: n, finalCard: r }),
			u = !l && !n;
		return _(Ct, {
			card: e,
			chrome: t,
			inline: s.renderType === "Inline",
			children: _("skyra-survey-actions", {
				align: l || u ? "between" : "end",
				children: [
					l
						? _("skyra-survey-button", {
								exportparts: "button:button-secondary",
								onClick: t.onClose,
								children: l,
							})
						: u
							? _("skyra-survey-button", {
									exportparts: "button:button-link",
									onClick: i,
									children: a.back,
								})
							: null,
					_("skyra-survey-button", {
						variant: "primary",
						exportparts: "button:button-primary",
						onClick: () => o(),
						children: a.next,
					}),
				],
			}),
		});
	}
	const Ab = "ABCDEFGHJKMNPQRSTVWXYZ".split(""),
		Pb = {
			en: { min: "Select at least", max: "max", maxOnly: "Max" },
			pt: { min: "Selecione pelo menos", max: "máx.", maxOnly: "Máx." },
			de: { min: "Wählen Sie mindestens", max: "max.", maxOnly: "Max." },
			no: { min: "Velg minst", max: "maks", maxOnly: "Maks" },
			nn: { min: "Vel minst", max: "maks", maxOnly: "Maks" },
			sv: { min: "Välj minst", max: "max", maxOnly: "Max" },
			pl: { min: "Wybierz co najmniej", max: "maks.", maxOnly: "Maks." },
		};
	function uR({
		card: e,
		chrome: t,
		firstCard: r,
		next: n,
		prev: o,
		sessionId: i,
		storedValue: s,
		survey: a,
		texts: l,
	}) {
		const u = e.randomize ? Xo(e.selectItems, i) : e.selectItems,
			[d, c] = De(
				Array.isArray(s)
					? s
							.filter((S) => typeof S == "string")
							.map((S) => {
								var z;
								return (z = u.find((j) => j.id === S || he(j.id) === S)) == null
									? void 0
									: z.id;
							})
							.filter((S) => !!S)
					: [],
			),
			[f, p] = De(!1),
			[h, m] = De(!1),
			g = wr(),
			y = cn(),
			b = Pb[y ?? "en"] ?? Pb.en,
			w = ha(y),
			k = ke(null);
		ut(
			k,
			"options",
			u.map((S, z) => ({ id: S.id, label: S.label, shortcut: Ab[z] })),
		),
			ut(k, "selectedValues", d),
			gt(k, "skyra-multiselect-change", ({ values: S }) => {
				m(!1), c(S);
			}),
			gt(k, "skyra-multiselect-limit-reached", () => {
				m(!0);
			});
		const x = zs({
				selectedCount: d.length,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: f,
				language: y,
			}),
			L = h || x.status === "over-max" || (f && !x.valid),
			A = kh({
				min: e.min ?? void 0,
				max: e.max ?? void 0,
				totalOptions: u.length,
				language: y,
			}),
			N =
				h && e.max
					? wh({ max: e.max, language: y })
					: L
						? x.errorMessage
						: null,
			C = gd(
				(S) => {
					if (S.defaultPrevented || S.altKey || S.ctrlKey || S.metaKey) return;
					const z = S.target;
					if (
						z instanceof HTMLInputElement ||
						z instanceof HTMLTextAreaElement ||
						z instanceof HTMLSelectElement
					)
						return;
					const j = Ab.indexOf(S.key.toUpperCase());
					if (j < 0 || j >= u.length) return;
					const te = u[j].id,
						re = Th({ selectedValues: d, value: te, max: e.max ?? void 0 });
					if (re.limitReached) {
						m(!0);
						return;
					}
					m(!1), c(re.values);
				},
				[e.max, u, d],
			);
		Te(() => {
			var z;
			const S = (z = k.current) == null ? void 0 : z.closest(".beta-wrapper");
			if (S)
				return (
					S.addEventListener("keyup", C),
					() => S.removeEventListener("keyup", C)
				);
		}, [C]);
		function $() {
			const S = zs({
				selectedCount: d.length,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: !0,
				language: y,
			});
			p(!0), (g.value = S.valid), S.valid && n(d);
		}
		return _(Ct, {
			card: e,
			chrome: t,
			inline: a.renderType === "Inline",
			showHeader: !1,
			children: [
				_("skyra-survey-multiselect-content", {
					ref: k,
					exportparts: `${xt}, options, list-item`,
					heading: e.name,
					body: e.body ?? "",
					"body-html": e.bodyHtml ?? "",
					layout: e.optionsLayout === "horizontal" ? "horizontal" : "vertical",
					inline: a.renderType === "Inline",
					min: e.min ?? 0,
					max: e.max ?? 0,
					instruction: A ?? "",
					"minimum-label": b.min,
					"maximum-label": b.max,
					"maximum-only-label": b.maxOnly,
					"scroll-up-label": w.up,
					"scroll-down-label": w.down,
					invalid: L,
					error: N ?? "",
				}),
				_("skyra-survey-actions", {
					align: r ? "end" : "between",
					children: [
						!r &&
							_("skyra-survey-button", {
								exportparts: "button:button-link",
								onClick: o,
								children: l.back,
							}),
						_("skyra-survey-button", {
							variant: "primary",
							exportparts: "button:button-primary",
							onClick: $,
							children: l.next,
						}),
					],
				}),
			],
		});
	}
	function cR({
		card: e,
		chrome: t,
		firstCard: r,
		next: n,
		prev: o,
		storedValue: i,
		survey: s,
		texts: a,
	}) {
		const l = typeof i == "object" && i !== null ? i : void 0,
			[u, d] = De(l ?? {}),
			[c, f] = De(!1),
			p = wr(),
			h = cn(),
			m = ke(null),
			g = u.email ?? "",
			y = g ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(g) : !1,
			b = !!(u.email || u.phone || u.name),
			w = Ts({
				email: { value: g, valid: y },
				name: { value: u.name ?? "" },
				phone: { value: u.phone ?? "" },
				consented: !!u.consented,
				consentEnable: !!e.consentEnable,
				isRequired: !!e.isRequired,
				hasBeenSubmitted: c,
				language: h,
			});
		ut(m, "fields", {
			name: !!e.nameEnable,
			nameLabel: e.nameLabel ?? "Name",
			namePlaceholder: e.namePlaceholder ?? "",
			email: !!e.email,
			emailLabel: e.email_label ?? "Email",
			emailPlaceholder: e.email_placeholder ?? "",
			phone: !!e.phone,
			phoneLabel: e.phone_label ?? "Phone",
			phonePlaceholder: e.phone_placeholder ?? "",
			consent: !!e.consentEnable,
			consentLabel: e.consentTermsLabel ?? "I agree to be contacted",
			consentTermsText: e.consentTermsText ?? "",
			consentTermsTitle: e.consentTermsTitle ?? "",
			consentTermsUrl: e.consentTermsUrl ?? "",
		}),
			ut(m, "value", u),
			gt(m, "skyra-recruitment-change", ({ value: x }) => d(x));
		function k() {
			const x = Ts({
				email: { value: g, valid: y },
				name: { value: u.name ?? "" },
				phone: { value: u.phone ?? "" },
				consented: !!u.consented,
				consentEnable: !!e.consentEnable,
				isRequired: !!e.isRequired,
				hasBeenSubmitted: !0,
				language: h,
			});
			f(!0), (p.value = x.valid), x.valid && n(b ? u : void 0);
		}
		return _(Ct, {
			card: e,
			chrome: t,
			inline: s.renderType === "Inline",
			showHeader: !1,
			children: [
				_("skyra-survey-recruitment-content", {
					ref: m,
					exportparts: xt,
					heading: e.name,
					body: e.body ?? "",
					"body-html": e.bodyHtml ?? "",
					invalid: w.status === "email-invalid",
					error:
						w.status === "email-invalid" ||
						w.status === "consent-required" ||
						w.status === "email-required"
							? w.errorMessage
							: "",
				}),
				_("skyra-survey-actions", {
					align: r ? "end" : "between",
					children: [
						!r &&
							_("skyra-survey-button", {
								exportparts: "button:button-link",
								onClick: o,
								children: a.back,
							}),
						_("skyra-survey-button", {
							variant: "primary",
							exportparts: "button:button-primary",
							onClick: k,
							children: a.next,
						}),
					],
				}),
			],
		});
	}
	function dR({
		card: e,
		chrome: t,
		firstCard: r,
		prev: n,
		sessionId: o,
		storedValue: i,
		survey: s,
		texts: a,
		next: l,
	}) {
		var p, h;
		const u = ke(null),
			d = e.randomize ? Xo(e.items, o) : e.items,
			c = ha((p = s.language) == null ? void 0 : p.code),
			f =
				typeof i == "string"
					? (((h = d.find((m) => m.value.id === i || he(m.value.id) === i)) ==
						null
							? void 0
							: h.value.id) ?? "")
					: "";
		return (
			ut(
				u,
				"options",
				d.map((m) => ({ id: m.value.id, label: m.label })),
			),
			gt(u, "skyra-choice-select", ({ value: m }) => l(m, e.segment.id)),
			_(Ct, {
				card: e,
				chrome: t,
				inline: s.renderType === "Inline",
				showHeader: !1,
				children: [
					_("skyra-survey-choice-content", {
						ref: u,
						exportparts: `${xt}, options, button-chip`,
						heading: e.name,
						body: e.body ?? "",
						"body-html": e.bodyHtml ?? "",
						layout:
							e.optionsLayout === "horizontal" ? "horizontal" : "vertical",
						inline: s.renderType === "Inline",
						"scroll-up-label": c.up,
						"scroll-down-label": c.down,
						"selected-value": f,
					}),
					!r &&
						_("skyra-survey-actions", {
							children: _("skyra-survey-button", {
								exportparts: "button:button-link",
								onClick: n,
								children: a.back,
							}),
						}),
				],
			})
		);
	}
	function pR({
		card: e,
		chrome: t,
		firstCard: r,
		prev: n,
		sessionId: o,
		storedValue: i,
		survey: s,
		texts: a,
		next: l,
	}) {
		var p, h;
		const u = ke(null),
			d = e.randomize ? Xo(e.selectItems, o) : e.selectItems,
			c = ha((p = s.language) == null ? void 0 : p.code),
			f =
				typeof i == "string"
					? (((h = d.find((m) => m.id === i || he(m.id) === i)) == null
							? void 0
							: h.id) ?? "")
					: "";
		return (
			ut(
				u,
				"options",
				d.map((m) => ({ id: m.id, label: m.label })),
			),
			gt(u, "skyra-choice-select", ({ value: m }) => l(m)),
			_(Ct, {
				card: e,
				chrome: t,
				inline: s.renderType === "Inline",
				showHeader: !1,
				children: [
					_("skyra-survey-choice-content", {
						ref: u,
						exportparts: `${xt}, options, button-chip`,
						heading: e.name,
						body: e.body ?? "",
						"body-html": e.bodyHtml ?? "",
						layout:
							e.optionsLayout === "horizontal" ? "horizontal" : "vertical",
						"selected-value": f,
						inline: s.renderType === "Inline",
						"scroll-up-label": c.up,
						"scroll-down-label": c.down,
					}),
					!r &&
						_("skyra-survey-actions", {
							children: _("skyra-survey-button", {
								exportparts: "button:button-link",
								onClick: n,
								children: a.back,
							}),
						}),
				],
			})
		);
	}
	function fR({
		card: e,
		chrome: t,
		firstCard: r,
		prev: n,
		sessionId: o,
		storedValue: i,
		survey: s,
		texts: a,
		next: l,
	}) {
		var p, h;
		const u = ke(null),
			d = e.randomize ? Xo(e.taskItems ?? [], o) : (e.taskItems ?? []),
			c = ha((p = s.language) == null ? void 0 : p.code),
			f =
				typeof i == "string"
					? (((h = d.find((m) => m.task.id === i || he(m.task.id) === i)) ==
						null
							? void 0
							: h.task.id) ?? "")
					: "";
		return (
			ut(
				u,
				"options",
				d.map((m) => ({ id: m.task.id, label: m.label })),
			),
			gt(u, "skyra-choice-select", ({ value: m }) => l(m)),
			_(Ct, {
				card: e,
				chrome: t,
				inline: s.renderType === "Inline",
				showHeader: !1,
				children: [
					_("skyra-survey-choice-content", {
						ref: u,
						exportparts: `${xt}, options, button-chip`,
						heading: e.name,
						body: e.body ?? "",
						"body-html": e.bodyHtml ?? "",
						layout:
							e.optionsLayout === "horizontal" ? "horizontal" : "vertical",
						inline: s.renderType === "Inline",
						"selected-value": f,
						"scroll-up-label": c.up,
						"scroll-down-label": c.down,
					}),
					!r &&
						_("skyra-survey-actions", {
							children: _("skyra-survey-button", {
								exportparts: "button:button-link",
								onClick: n,
								children: a.back,
							}),
						}),
				],
			})
		);
	}
	const Rb = {
		en: "Language",
		no: "Språk",
		nn: "Språk",
		sv: "Språk",
		de: "Sprache",
		pt: "Idioma",
		pl: "Język",
	};
	function hR({
		card: e,
		currentLanguage: t,
		enabledLanguages: r,
		finalCard: n,
		firstCard: o,
		minimized: i,
		next: s,
		onClose: a,
		onLanguageChange: l,
		onMaximize: u,
		onMinimize: d,
		prev: c,
		showCloseButton: f,
		showMinimizeButton: p,
		sessionId: h,
		storedValue: m,
		survey: g,
	}) {
		const y = _t(g, e, { finalCard: n, language: t }),
			w = {
				chrome: {
					closeLabel: y.close,
					currentLanguage: t,
					enabledLanguages: r,
					languageLabel: Rb[t] ?? Rb.en,
					minimizeLabel: y.hide,
					onClose: a,
					onLanguageChange: l,
					onMinimize: d,
					showCloseButton: f,
					showMinimizeButton: p,
				},
				finalCard: n,
				firstCard: o,
				next: s,
				prev: c,
				storedValue: m,
				survey: g,
				sessionId: h,
				texts: y,
			};
		let k;
		switch (e.type) {
			case "CardSortingCard":
				k = _(rR, { card: e, ...w });
				break;
			case "CompletionCard":
				k = _(tR, { card: e, ...w });
				break;
			case "FindabilityCard":
				k = _(nR, { card: e, ...w });
				break;
			case "InputCard":
				k = _(sR, { card: e, ...w });
				break;
			case "LikertCard":
				k = _(aR, { card: e, ...w });
				break;
			case "MessageCard":
				k = _(lR, { card: e, ...w });
				break;
			case "MultiSelectCard":
				k = _(uR, { card: e, ...w });
				break;
			case "RecruitmentCard":
				k = _(cR, { card: e, ...w });
				break;
			case "SegmentCard":
				k = _(dR, { card: e, ...w });
				break;
			case "SingleSelectCard":
				k = _(pR, { card: e, ...w });
				break;
			case "TopTaskCard":
				k = _(fR, { card: e, ...w });
				break;
			default:
				return null;
		}
		return g.renderType === "Inline"
			? k
			: _("div", {
					className: "beta-transition-container",
					"data-minimized": i ? "true" : "false",
					children: [
						_("div", { className: "beta-transition-content", children: k }),
						_("skyra-survey-pill", {
							className: "beta-transition-pill",
							onClick: u,
							children: y.minimized,
						}),
					],
				});
	}
	const mR =
			':host{color-scheme:light dark}.beta-wrapper{box-sizing:border-box;color:var(--skyra-text-color, #151515);font-family:var(--skyra-font-body, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);font-size:var(--skyra-font-size, 16px);outline:none;color-scheme:light dark}.beta-wrapper[data-theme-mode=light]{color-scheme:light}.beta-wrapper[data-theme-mode=dark]{color-scheme:dark}.beta-wrapper[data-inline=false]{position:fixed;right:0;bottom:0;left:0;display:flex;align-items:flex-end;justify-content:flex-end;margin:8px;z-index:2147483647;pointer-events:none}.beta-wrapper[data-inline=false][data-position=BottomLeft]{justify-content:flex-start}.beta-wrapper[data-inline=false][data-position=BottomCenter]{bottom:env(safe-area-inset-bottom);justify-content:center}.beta-wrapper[data-inline=false][data-position=TopLeft]{top:0;bottom:auto;align-items:flex-start;justify-content:flex-start}.beta-wrapper[data-inline=false][data-position=TopRight]{top:0;bottom:auto;align-items:flex-start}@media(min-width:768px){.beta-wrapper[data-inline=false]{margin:16px}}.beta-wrapper[data-inline=true]{width:100%}@keyframes beta-enter-up{0%{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@keyframes beta-enter-down{0%{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}.beta-wrapper.beta-enter-up{animation:beta-enter-up var(--duration, .3s) ease-out both}.beta-wrapper.beta-enter-down{animation:beta-enter-down var(--duration, .3s) ease-out both}@keyframes beta-content-enter{0%{opacity:0}to{opacity:1}}.beta-transition-content{animation:beta-content-enter var(--duration, .3s) ease-out both}.beta-transition-container{width:min(var(--skyra-popup-width, 420px),100%);pointer-events:auto}.beta-wrapper[data-wide=true][data-inline=false]:not([data-flow]) .beta-transition-content{max-block-size:calc(100dvh - 32px);overflow:auto}.beta-transition-pill{display:none;flex:0 1 auto;inline-size:-moz-fit-content;inline-size:fit-content;max-inline-size:100%;min-inline-size:0}.beta-transition-container[data-minimized=true]{display:flex;justify-content:flex-end}.beta-transition-container[data-minimized=true] .beta-transition-content{display:none}.beta-transition-container[data-minimized=true] .beta-transition-pill{display:block;animation:beta-content-enter var(--duration, .3s) ease-out both}.beta-transition-pill::part(label){min-inline-size:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@keyframes beta-shake{0%{transform:translate(0)}25%{transform:translate(-6px)}50%{transform:translate(6px)}75%{transform:translate(-6px)}to{transform:translate(0)}}.beta-wrapper.survey-shake{animation:beta-shake var(--duration, .3s) ease-in-out}@media(prefers-reduced-motion:reduce){.beta-wrapper.survey-shake,.beta-wrapper.beta-enter-up,.beta-wrapper.beta-enter-down,.beta-wrapper[data-inline=false],.beta-transition-content,.beta-transition-pill{animation:none}}',
		Ob =
			":host{background:transparent}[data-flow]{--duration: .25s;--duration-fast: .25s;--skyra-app-font-unit: calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1) / 16);--skyra-app-base-font-size: var(--skyra-font-size, 16px);--skyra-app-surface: var(--skyra-bg-color);--skyra-app-secondary: var(--skyra-secondary-color, var(--skyra-bg-color));--skyra-app-border: var(--skyra-border-color, var(--skyra-interface-color));--skyra-app-chrome-position: static;--skyra-app-chrome-height: auto;--skyra-app-control-size: 44px;--skyra-app-scroll-height: none;--skyra-app-option-white-space: normal;--skyra-app-likert-columns: repeat(auto-fit, minmax(min(100%, 5em), 1fr));font-size:calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1));min-width:0;width:100%}.beta-wrapper[data-flow]{position:static;display:block;margin:0}[data-flow] .survey-container,[data-flow] .beta-transition-container{width:100%;max-width:100%}[data-flow] .survey-container:not([data-minimized=true]){grid-template-columns:minmax(0,1fr);border-radius:var(--skyra-card-radius, var(--skyra-radius-lg, 10px));box-shadow:var(--skyra-card-shadow, var(--skyra-shadow-md, var(--skyra-shadow, none)))}[data-flow] .survey-container[data-minimized=true],[data-flow] .beta-transition-container[data-minimized=true]{box-sizing:border-box;width:-moz-min-content;width:min-content;min-width:75px;max-width:320px}[data-flow] .survey-container[data-minimized=true]{display:block}[data-flow] .beta-transition-pill{flex-shrink:0;inline-size:-moz-min-content;inline-size:min-content;max-inline-size:320px}[data-flow] .beta-transition-pill::part(pill){width:-moz-max-content;width:max-content;max-width:320px}[data-flow] .survey-container[data-minimized=true] .survey-pill{width:-moz-max-content;width:max-content;max-width:100%}[data-flow] .survey-content{min-width:0;width:100%}[data-flow] .survey-container[data-minimized=true] .survey-content{display:none}[data-flow] .survey-container:not([data-minimized=true]) .survey-pill{display:none}[data-flow] .survey-content header{position:relative;min-height:44px}[data-flow] header button{min-width:44px;min-height:44px;border-radius:var(--skyra-radius-sm, 4px)}[data-flow] [data-icon-control]{font-size:20px;line-height:1}[data-flow] [data-card-focus-target]{padding:var(--skyra-card-padding, 22px);animation:survey-content-enter .25s ease-out both}[data-flow] .survey-pill{min-width:0;min-height:44px;font:inherit}[data-flow] .survey-pill svg{flex-shrink:0}[data-flow] .survey-pill span,[data-flow] .beta-transition-pill::part(label){min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}[data-flow] [role=radiogroup].grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,5em),1fr))}[data-flow] .scroll-area{max-height:none}[data-flow] fieldset{min-inline-size:0}[data-flow] input:not([type=checkbox],[type=radio],[type=range]),[data-flow] textarea{min-width:0;width:100%;max-width:100%;font-size:max(16px,calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1)));line-height:1.5}[data-flow] [data-survey-actions]{flex-wrap:wrap}[data-flow] [data-survey-actions]>button{flex-shrink:0;max-width:100%;white-space:normal}[data-flow] [data-input-feedback]{flex-wrap:wrap;align-items:flex-start;gap:4px 8px}[data-flow] [data-input-feedback]>*{min-width:0;max-width:100%}[data-flow] [data-input-feedback]>:first-child{flex:1 1 auto}[data-flow] [data-input-counter]{flex-shrink:0;margin-inline-start:auto}[data-flow] [role=radiogroup] label{min-width:0;min-height:44px;overflow-wrap:anywhere}@media(prefers-reduced-motion:reduce){[data-flow] [data-card-focus-target]{animation:none}}";
	function Mb(e, t, r = !1) {
		const n = ke(null),
			o = ke(r ? void 0 : e);
		return (
			Te(() => {
				if (o.current === e) return;
				o.current = e;
				const i = requestAnimationFrame(() => {
					var a;
					const s = t
						? (a = n.current) == null
							? void 0
							: a.querySelector(t)
						: n.current;
					s == null || s.focus({ preventScroll: !0 });
				});
				return () => cancelAnimationFrame(i);
			}, [e, t]),
			n
		);
	}
	function gR({
		cardKey: e,
		children: t,
		label: r,
		inline: n = !1,
		flow: o = !1,
		inApp: i = !1,
		position: s,
		themeOverrides: a,
		theme: l,
		themeMode: u,
		minimized: d = !1,
		popupWidth: c = Ah,
	}) {
		const f = wr(),
			p = Mb(e, void 0, o),
			h = ke(d),
			[m, g] = De(!0),
			y = (u ?? "Auto").toLowerCase(),
			b = ru(l ?? Os[0], {
				authored: !!l,
				themeMode: u ?? "Auto",
				selector: ":host",
			}),
			w =
				s === "TopLeft" || s === "TopRight"
					? " beta-enter-down"
					: " beta-enter-up";
		return (
			Te(() => {
				g(!1);
			}, []),
			Te(() => {
				if (h.current === d || ((h.current = d), n)) return;
				const k = requestAnimationFrame(() => {
					var x, L, A;
					d
						? (L =
								(x = p.current) == null
									? void 0
									: x.querySelector("skyra-survey-pill")) == null ||
							L.focus({ preventScroll: !0 })
						: (A = p.current) == null || A.focus({ preventScroll: !0 });
				});
				return () => cancelAnimationFrame(k);
			}, [n, d]),
			_(Tt, {
				children: [
					_("style", { "data-beta-styles": !0, children: mR }),
					_("style", { children: um({ themeMode: u ?? "Auto" }) }),
					b && _("style", { children: b }),
					_("style", {
						children: su(a, { selector: ":host", themeMode: u ?? "Auto" }),
					}),
					o && _("style", { children: Ob }),
					i &&
						_("style", {
							children:
								":host { --skyra-control-min-font-size: 16px; --skyra-app-chrome-position: static; }",
						}),
					_("aside", {
						ref: p,
						part: "wrapper",
						style: { "--skyra-popup-width": `${c}px` },
						className: `beta-wrapper${f.value ? "" : " survey-shake"}${m && !n ? w : ""}`,
						"data-inline": n ? "true" : "false",
						"data-wide": c > Ah || void 0,
						"data-flow": o || void 0,
						"data-minimized": d ? "true" : "false",
						"data-position": s,
						"data-theme-mode": y,
						role: n ? void 0 : "dialog",
						"aria-label": r,
						tabIndex: -1,
						children: t,
					}),
				],
			})
		);
	}
	function yR({
		card: e,
		capture: t,
		finalCard: r,
		firstCard: n,
		sessionId: o,
		storedValue: i,
		survey: s,
	}) {
		const a = Ve(t, (g) => g.context.language),
			l = Ve(t, (g) => g.matches({ Running: "Minimized" })),
			u = og(s),
			d = s.renderType === "Inline" || s.surveyType === "Findability",
			c = s.popupTrigger === "Manual",
			f = (r && e.type === "MessageCard") || d || c,
			p = Ve(t, (g) => so(g.context.audienceContext.traits)),
			m =
				!(r && e.type === "MessageCard" && s.renderType !== "App") &&
				(c || (s.showCloseButton !== !1 && (!d || p)));
		return _(gR, {
			cardKey: e.id,
			popupWidth: e.type === "CardSortingCard" ? 720 : void 0,
			label: e.name,
			inline: s.renderType === "Inline",
			flow: s.renderType === "App",
			inApp: p,
			position: s.surveyPosition,
			themeOverrides: s.themeOverrides,
			theme: s.theme,
			themeMode: s.themeMode,
			minimized: l,
			children: _(
				hR,
				{
					card: e,
					currentLanguage: a,
					enabledLanguages: u,
					finalCard: r,
					firstCard: n,
					onClose: () => t.send({ type: "reject" }),
					onLanguageChange: (g) => t.send({ type: "setLanguage", language: g }),
					onMaximize: () => t.send({ type: "maximize" }),
					onMinimize: () => t.send({ type: "minimize" }),
					next: (g, y) => {
						t.send({ type: "submit", cardId: e.id, key: y, value: g });
					},
					prev: () => t.send({ type: "goBack" }),
					minimized: l,
					showCloseButton: m,
					showMinimizeButton: !f,
					sessionId: o,
					storedValue: i,
					survey: s,
				},
				`${e.id}-${a}`,
			),
		});
	}
	const Lb = ma(
		`cursor-pointer
        focus-visible:outline-action
        focus-visible:outline-2
        focus-visible:outline-offset-2
  px-2 py-1
  `,
		{
			variants: {
				variant: {
					primary: `
          bg-action text-action-text
          hover:bg-action/80
        `,
					secondary: `
          bg-transparent text-text
          border border-current
          hover:bg-action/10
        `,
					link: `
          bg-transparent
          underline underline-offset-4

          px-0 md:px-0
          text-link hover:text-link/80
              focus-visible:outline-current
              focus-visible:no-underline

          border border-transparent
        `,
					chip: `
          bg-bg
          text-text
          border border-current
          text-left

          hover:bg-action
          hover:text-action-text
          
          data-[selected=true]:bg-action
          data-[selected=true]:text-action-text
          data-[selected=true]:border-action
          data-[selected=true]:font-semibold
        `,
				},
				size: { small: "text-sm", default: "text", large: "text-md" },
				rounded: { none: "", small: "rounded-sm", full: "rounded-full" },
				disabled: { true: "opacity-50 cursor-not-allowed", false: "" },
			},
			defaultVariants: { size: "small", variant: "primary", rounded: "small" },
		},
	);
	function bn({
		className: e,
		variant: t,
		size: r,
		rounded: n,
		disabled: o,
		style: i,
		...s
	}) {
		let a = "var(--skyra-radius-md, var(--skyra-radius-lg, 4px))";
		return (
			n === "none"
				? (a = "0")
				: n === "full" && (a = "var(--skyra-radius-pill, 999px)"),
			_("button", {
				part: `button-${t ?? "primary"}`,
				className: Lb({
					variant: t,
					size: r,
					rounded: n,
					disabled: o,
					className: e,
				}),
				style: {
					minWidth: "36px",
					borderRadius: a,
					...(typeof i == "object" ? i : {}),
				},
				disabled: o,
				...s,
			})
		);
	}
	function ya({ className: e, children: t }) {
		const n = aa().renderType === "Inline",
			o = ke(null),
			[i, s] = De(null);
		Te(() => {
			if (n) return;
			const l = o.current;
			if (!l) return;
			const u = () => {
				const c = l.scrollHeight > l.clientHeight;
				s(c);
			};
			u();
			const d = new ResizeObserver(u);
			return d.observe(l), () => d.disconnect();
		}, [n]),
			Te(() => {
				if (n) return;
				const l = o.current;
				if (!(l && i)) return;
				if (!CSS.supports("animation-timeline: scroll()")) {
					const d = () => {
						const { scrollTop: c, scrollHeight: f, clientHeight: p } = l,
							h = c <= 5,
							m = c + p >= f - 5;
						l.setAttribute("data-at-top", h.toString()),
							l.setAttribute("data-at-bottom", m.toString());
					};
					return (
						d(),
						l.addEventListener("scroll", d, { passive: !0 }),
						() => l.removeEventListener("scroll", d)
					);
				}
			}, [n, i]);
		const a = (l, u) => {
			const d = o.current;
			if (!d) return;
			const c = d.querySelector('[part~="options"]');
			pb(d, l, u, c == null ? void 0 : c.children);
		};
		return n
			? _("div", { className: e, children: t })
			: _("div", {
					ref: o,
					className: `scroll-area ${e || ""}`,
					"data-scrollable": i === null ? "unknown" : i.toString(),
					children: [
						_("button", {
							className: "scroll-area-up",
							onClick: (l) => a(-1, l.currentTarget.offsetHeight),
							"aria-label": "Scroll up",
							type: "button",
							children: _("svg", {
								xmlns: "http://www.w3.org/2000/svg",
								fill: "none",
								viewBox: "0 0 24 24",
								"stroke-width": "1.5",
								stroke: "currentColor",
								width: "20",
								role: "img",
								"aria-hidden": "true",
								children: _("path", {
									"stroke-linecap": "round",
									"stroke-linejoin": "round",
									d: "M4.5 15.75l7.5-7.5 7.5 7.5",
								}),
							}),
						}),
						t,
						_("button", {
							className: "scroll-area-down",
							onClick: (l) => a(1, l.currentTarget.offsetHeight),
							"aria-label": "Scroll down",
							type: "button",
							children: _("svg", {
								xmlns: "http://www.w3.org/2000/svg",
								fill: "none",
								viewBox: "0 0 24 24",
								"stroke-width": "1.5",
								stroke: "currentColor",
								width: "20",
								role: "img",
								"aria-hidden": "true",
								children: _("path", {
									"stroke-linecap": "round",
									"stroke-linejoin": "round",
									d: "M19.5 8.25l-7.5 7.5-7.5-7.5",
								}),
							}),
						}),
					],
				});
	}
	const vR = ({ className: e, ...t }) =>
			_("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 25 25",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				role: "img",
				...t,
				children: [
					_("title", { children: "Maximize" }),
					_("path", { d: "M15.084 3.5H21.084V9.5", className: e }),
					_("path", { d: "M9.08398 21.5H3.08398V15.5", className: e }),
					_("path", { d: "M21.084 3.5L14.084 10.5", className: e }),
					_("path", { d: "M3.08398 21.5L10.084 14.5", className: e }),
				],
			}),
		bR = ({ className: e }) =>
			_("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 16 17",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				focusable: "false",
				className: e,
				children: _("path", {
					d: "M4 6.5L8 10.5L12 6.5",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
				}),
			}),
		pc = ({ className: e, ...t }) =>
			_("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 16 16",
				fill: "currentColor",
				className: `size-4 inline-block ${e ?? ""}`,
				"aria-hidden": "true",
				...t,
				children: _("path", {
					fillRule: "evenodd",
					d: "M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z",
					clipRule: "evenodd",
				}),
			});
	function Nb({ onClose: e, visible: t, label: r = "Close" }) {
		return t
			? _("button", {
					type: "button",
					"aria-label": r,
					"data-icon-control": !0,
					className:
						" p-2 h-10 w-10 flex items-center justify-center text-text text-lg hover:bg-action/10 focus-visible:outline-action focus-visible:outline-2 focus-visible:outline-offset-2 ",
					onClick: e,
					children: "×",
				})
			: null;
	}
	function wR({ languages: e, currentLanguage: t, onChange: r }) {
		const [n, o] = De(!1),
			i = ke(null),
			s = ke(null),
			a = ke(null);
		Te(() => {
			if (!n) return;
			const d = (c) => {
				var f;
				i.current &&
					!i.current.contains(c.target) &&
					!((f = a.current) != null && f.contains(c.target)) &&
					o(!1);
			};
			return (
				document.addEventListener("click", d),
				() => document.removeEventListener("click", d)
			);
		}, [n]),
			Te(() => {
				if (!n) return;
				const d = (c) => {
					c.key === "Escape" && o(!1);
				};
				return (
					document.addEventListener("keydown", d),
					() => document.removeEventListener("keydown", d)
				);
			}, [n]);
		const l = e.find((d) => d.code === t),
			u = e.filter((d) => d.code !== t);
		return (
			Te(() => {
				const d = a.current,
					c = s.current;
				if (!d || !c) return;
				if (!n) {
					d.matches(":popover-open") && d.hidePopover();
					return;
				}
				d.showPopover();
				const f = () => {
					var te;
					const m = c.getBoundingClientRect(),
						g = 4,
						y = 8,
						b = m.top - g - y,
						w = window.innerHeight - m.bottom - g - y,
						k =
							(te = c.closest(".survey-content")) == null
								? void 0
								: te.getBoundingClientRect(),
						x = k ? k.bottom - m.bottom - g : 0,
						L = Math.min(d.scrollHeight, 256),
						A = x >= L,
						N = b >= L,
						C = A || (!N && w > b),
						$ = C ? Math.min(w, x || w) : b;
					(d.style.maxHeight = `${Math.max(64, $)}px`),
						(d.style.minWidth = `${m.width}px`);
					const S = d.getBoundingClientRect(),
						z = C ? m.bottom + g : m.top - S.height - g,
						j = Math.min(Math.max(y, m.left), window.innerWidth - S.width - y);
					(d.style.top = `${Math.max(y, z)}px`),
						(d.style.left = `${Math.max(y, j)}px`);
				};
				f();
				const p = requestAnimationFrame(f),
					h = new ResizeObserver(f);
				return (
					h.observe(d),
					window.addEventListener("resize", f),
					window.addEventListener("scroll", f, !0),
					() => {
						cancelAnimationFrame(p),
							h.disconnect(),
							window.removeEventListener("resize", f),
							window.removeEventListener("scroll", f, !0);
					}
				);
			}, [n]),
			e.length <= 1
				? null
				: _("div", {
						ref: i,
						className: "min-w-0 max-w-[calc(100%-5rem)] text-sm text-text",
						children: [
							_("button", {
								ref: s,
								type: "button",
								onClick: () => o((d) => !d),
								className:
									" h-8 max-w-full w-max pl-4 pr-5 flex items-center gap-2 bg-bg rounded-br-md border-b border-r hover:bg-action/10 focus-visible:outline-action focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ",
								"aria-haspopup": "menu",
								"aria-expanded": n,
								children: [
									_("span", { "aria-hidden": "true", children: "🌐" }),
									_("span", {
										className: "font-medium whitespace-nowrap truncate",
										children: (l == null ? void 0 : l.name) || t,
									}),
								],
							}),
							_("div", {
								ref: a,
								popover: "manual",
								role: "menu",
								style: { boxShadow: "0 8px 24px rgb(0 0 0 / 0.18)" },
								className:
									" fixed m-0 p-0 z-50 w-max max-w-[calc(100vw-1rem)] overflow-x-hidden overflow-y-auto text-sm text-text bg-bg rounded-md border ",
								children: u.map((d) =>
									_(
										"button",
										{
											type: "button",
											onClick: () => {
												r(d.code), o(!1);
											},
											className:
												" h-8 min-w-full px-4 flex items-center gap-2 whitespace-nowrap hover:bg-action/10 focus-visible:outline-action focus-visible:outline-2 focus-visible:outline-offset-[-2px] cursor-pointer ",
											role: "menuitem",
											children: [
												_("span", { "aria-hidden": "true", children: "🌐" }),
												_("span", { children: d.name }),
											],
										},
										d.code,
									),
								),
							}),
						],
					})
		);
	}
	const kR = ma("", {
		variants: {
			type: {
				heading: "text-md md:text-lg font-bold font-heading",
				body: "text-sm",
				small: "text-xs",
			},
			color: { error: "text-error", warning: "text-warning" },
			size: { sm: "text-xs md:text-sm", default: "" },
		},
		defaultVariants: { type: "body", size: "default" },
	});
	function Qt({ className: e, type: t, color: r, size: n, as: o = "p", ...i }) {
		return _(o, {
			className: kR({ type: t, color: r, size: n, className: e }),
			...i,
		});
	}
	const $t = ({
		heading: e,
		isForm: t = !0,
		body: r,
		bodyHtml: n,
		children: o,
		texts: i,
		actionsSpacing: s,
		actionsLayout: a,
		actions: l = [],
		closeable: u,
		onKeyUp: d,
		skipWrapperLabeling: c = !1,
		cardId: f,
		groupActionsWithContent: p = !1,
	}) => {
		var fe;
		const h = qu(),
			{ currentCard: m } = qA(),
			g = Ve(h, (Q) => Q.context.language),
			y = Ve(h, (Q) => so(Q.context.audienceContext.traits)),
			b = aa(),
			w = Ve(h, (Q) => Q.hasTag("saving") || Q.hasTag("saveFailed")),
			k = b.renderType === "App" ? "fieldset" : "div",
			x = og(b),
			L = b.renderType === "Inline",
			A = t ? "form" : "div",
			N = Ve(h, (Q) => Q.matches({ Running: "Minimized" })),
			C = b.cards.find(({ order: Q }) => Q === m);
		if (!C) return null;
		const $ = ((fe = b.cards.at(-1)) == null ? void 0 : fe.id) === C.id,
			S = b.renderType === "Inline",
			z = b.renderType === "Inline" || b.surveyType === "Findability",
			j = b.popupTrigger === "Manual",
			te = ($ && C.type === "MessageCard") || z || j,
			re = $ && C.type === "MessageCard",
			E = j
				? !re
				: b.showCloseButton !== !1 && (u ?? !0) && !N && (!z || (y && !re)),
			V = f || `skyra-card-${b.slug}`,
			J = `${V}-body`,
			W = {
				onKeyUp: d,
				tabIndex: -1,
				"data-card-focus-target": !0,
				...(!c && { "aria-labelledby": V }),
				...(t && { onSubmit: (Q) => Q.preventDefault(), name: b.name }),
			},
			ee = () => {
				h.send({ type: "minimize" });
			},
			le = () => {
				h.send({ type: "maximize" });
			},
			ne = !L && (!te || ((b.renderType === "App" || j) && E));
		return S
			? _("div", {
					className: "survey-inline-surface flex flex-col",
					children: _(A, {
						...W,
						className:
							"flex flex-col gap-2 md:gap-4 w-full text-text focus:outline-none",
						children: [
							_("div", {
								className: "flex items-start gap-2",
								children: [
									_("div", {
										className: "flex-1 min-w-0",
										children: _(Qt, {
											part: "heading",
											as: "h2",
											type: "heading",
											id: V,
											tabIndex: -1,
											children: e,
										}),
									}),
									_(Nb, {
										label: i.close,
										onClose: () => h.send({ type: "reject" }),
										visible: E,
									}),
								],
							}),
							jb(n, r, J),
							o && _(k, { disabled: w, children: o }),
							l.length > 0 &&
								_(Db, {
									spacing: s,
									layout: a,
									actions: l.map((Q) => ({ ...Q, disabled: w || Q.disabled })),
									labelledBy: p ? V : void 0,
									describedBy: p && (r || n) ? J : void 0,
								}),
						],
					}),
				})
			: _("div", {
					"data-minimized": N,
					className: "survey-container",
					style: { "--card-max-width": `${wI(C)}px` },
					children: [
						_("div", {
							className: "survey-content relative",
							children: [
								ne &&
									_("header", {
										className:
											"absolute top-0 right-0 left-0 flex justify-between items-start z-10",
										children: [
											x.length > 1 &&
												_(wR, {
													languages: x,
													currentLanguage: g,
													onChange: (Q) => {
														h.send({ type: "setLanguage", language: Q });
													},
												}),
											_("div", {
												className: "flex ml-auto",
												children: [
													!te && _(_R, { onMinimize: ee, texts: i }),
													_(Nb, {
														label: i.close,
														onClose: () => h.send({ type: "reject" }),
														visible: E,
													}),
												],
											}),
										],
									}),
								_(A, {
									...W,
									className: `flex flex-col gap-2 md:gap-4 w-full text-text px-4 md:px-6 pb-4 md:pb-6 focus:outline-none ${ne ? "pt-10" : "pt-4 md:pt-6"}`,
									children: [
										_(Qt, {
											part: "heading",
											as: "h2",
											type: "heading",
											id: V,
											tabIndex: -1,
											children: e,
										}),
										jb(n, r, J),
										o && _(k, { disabled: w, children: o }),
										l.length > 0 &&
											_(Db, {
												spacing: s,
												layout: a,
												actions: l.map((Q) => ({
													...Q,
													disabled: w || Q.disabled,
												})),
												labelledBy: p ? V : void 0,
												describedBy: p && (r || n) ? J : void 0,
											}),
									],
								}),
							],
						}),
						_("button", {
							type: "button",
							className: "survey-pill",
							onClick: le,
							children: [
								_("span", {
									className: "flex-1 text-left whitespace-nowrap",
									children: (i == null ? void 0 : i.minimized) ?? e,
								}),
								_(vR, { className: "stroke-current fill-transparent" }),
							],
						}),
					],
				});
	};
	function _R({ onMinimize: e, texts: t }) {
		return _("button", {
			type: "button",
			"aria-label": t.hide,
			"data-icon-control": !0,
			className:
				" p-2 h-10 w-10 flex items-center justify-center text-text text-lg hover:bg-action/10 focus-visible:outline-action focus-visible:outline-2 focus-visible:outline-offset-2 ",
			onClick: e,
			children: _(bR, { className: "stroke-current fill-transparent" }),
		});
	}
	function Db({
		spacing: e = "between",
		layout: t = "horizontal",
		actions: r = [],
		labelledBy: n,
		describedBy: o,
	}) {
		const i = r.filter((s) => s.if !== !1);
		return _("div", {
			"data-survey-actions": !0,
			role: n ? "group" : void 0,
			"aria-labelledby": n,
			"aria-describedby": o,
			className: `
        flex w-full items-center
        ${t === "vertical" ? "flex-col gap-2 items-start" : "flex-row"}
        ${e === "between" ? "flex-wrap gap-3" : "gap-4"}
      `,
			children: i.map((s) => {
				const a = (s.type ?? "primary") === "primary",
					l = e === "between" && t === "horizontal" && a;
				return _(
					bn,
					{
						type: "button",
						variant: s.type ?? "primary",
						disabled: s.disabled,
						onClick: s.action,
						className: `${l ? "ms-auto" : ""} ${s.className ?? ""}`.trim(),
						children: s.label,
					},
					s.key,
				);
			}),
		});
	}
	function jb(e, t, r) {
		return e
			? _("div", {
					id: r,
					part: "bodyHtml",
					className: "body-content",
					dangerouslySetInnerHTML: { __html: e },
				})
			: t
				? _(Qt, {
						id: r,
						part: "description",
						className: "body-content",
						children: t,
					})
				: null;
	}
	function SR({
		card: e,
		next: t,
		prev: r,
		sessionId: n,
		survey: o,
		storedValue: i,
		firstCard: s,
		finalCard: a,
		language: l,
	}) {
		Yt("top task card", e);
		const u = e.randomize ? Ks(e.taskItems ?? [], n) : (e.taskItems ?? []),
			d = _t(o, e, { finalCard: a, language: l }),
			c = `skyra-card-${e.id}`,
			f = typeof i == "string" ? i : void 0,
			p = (h) => {
				const m = h && h.trim() !== "" ? h : "";
				t == null || t(m);
			};
		return _(
			$t,
			{
				isForm: !1,
				heading: e.name,
				cardId: c,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: d,
				skipWrapperLabeling: !0,
				actions: [
					{
						key: "prev",
						action: r,
						label: d.back,
						type: "link",
						className: "mr-auto",
						if: !s,
					},
				],
				children: _("fieldset", {
					className: "m-0 border-0 p-0 min-w-0",
					"aria-labelledby": c,
					children: _(ya, {
						children: _("div", {
							part: "options",
							className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1" : "flex-col items-start gap-1 md:gap-2"}`,
							children: u.map((h) => {
								const g = he(h.task.id) === f;
								return _(
									bn,
									{
										type: "button",
										variant: "chip",
										"data-selected": g,
										"aria-pressed": g ? "true" : "false",
										onClick: () => {
											p(h.task.id);
										},
										children: [g && _(pc, { className: "mr-1.5" }), h.label],
									},
									h.task.id,
								);
							}),
						}),
					}),
				}),
			},
			e.id,
		);
	}
	function xR({
		card: e,
		next: t,
		prev: r,
		survey: n,
		finalCard: o,
		language: i,
		firstCard: s,
		close: a,
	}) {
		const l = _t(n, e, { finalCard: o, language: i }),
			u = Bm(n, e, { firstCard: s, finalCard: o }),
			d = n.surveyType === "Findability",
			c = u
				? { key: "decline", type: "secondary", label: u, action: a }
				: s
					? null
					: {
							key: "prev",
							type: "link",
							label: l.back,
							if: !d,
							className: "mr-auto",
							action: r,
						},
			f = [
				...(c ? [c] : []),
				{
					key: "next",
					type: "primary",
					label: l.next,
					action: () => t(),
					if: !d,
				},
			],
			p = `skyra-card-${e.id}`;
		return _(
			$t,
			{
				isForm: !1,
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: l,
				actions: f,
				cardId: p,
			},
			e.id,
		);
	}
	function CR({
		card: e,
		next: t,
		minimize: r,
		survey: n,
		finalCard: o,
		language: i,
		isInline: s,
	}) {
		const a = _t(n, e, { finalCard: o, language: i }),
			l = `skyra-card-${e.id}`,
			u = e.optionsLayout === "horizontal",
			d = !s && n.popupTrigger !== "Manual";
		return u
			? _(
					$t,
					{
						isForm: !1,
						heading: e.name,
						cardId: l,
						body: e.body,
						bodyHtml: e.bodyHtml,
						texts: a,
						actionsSpacing: "tight",
						actionsLayout: u ? "horizontal" : "vertical",
						actions: [
							{ key: "accept", action: () => t(!0), label: e.positive },
							{ key: "decline", action: () => t(!1), label: e.negative },
							{
								key: "wait",
								action: r,
								if: d,
								label: a.replyLater,
								type: "link",
								className: "ml-auto",
							},
						],
					},
					e.id,
				)
			: _(
					$t,
					{
						isForm: !1,
						heading: e.name,
						cardId: l,
						body: e.body,
						bodyHtml: e.bodyHtml,
						texts: a,
						children: _("div", {
							className: "flex w-full flex-col gap-2",
							children: [
								_(bn, {
									type: "button",
									className: "self-start",
									onClick: () => t(!0),
									children: e.positive,
								}),
								_("div", {
									className: "flex w-full items-center gap-4",
									children: [
										_(bn, {
											type: "button",
											onClick: () => t(!1),
											children: e.negative,
										}),
										d &&
											_(bn, {
												type: "button",
												variant: "link",
												onClick: r,
												className: "ml-auto",
												children: a.replyLater,
											}),
									],
								}),
							],
						}),
					},
					e.id,
				);
	}
	function fc({
		id: e,
		message: t,
		type: r = "validation",
		color: n = "error",
		className: o = "",
	}) {
		return t
			? _(Qt, {
					id: e,
					color: n,
					type: "small",
					role: "alert",
					"aria-live": "polite",
					className: o,
					children: t,
				})
			: null;
	}
	function $R(e, t) {
		return (r) => {
			(e.value = r.target.value), t == null || t(e.value);
		};
	}
	function IR({
		card: e,
		next: t,
		prev: r,
		survey: n,
		value: o,
		storedValue: i,
		firstCard: s,
		finalCard: a,
	}) {
		var re;
		const l = Ot(!1),
			u = Ot(!1),
			c = Ot(typeof i == "string" ? i : typeof o == "string" ? o : ""),
			f = c.value.length,
			p = wr(),
			h = cn(),
			m = (e == null ? void 0 : e.minLength) ?? 0,
			g = (e == null ? void 0 : e.maxLength) ?? void 0,
			y = Sh({
				content: c.value,
				card: { minLength: m, maxLength: g, validations: e.validations },
				hasBeenSubmitted: u.value,
				hasBeenTouched: l.value,
				language: h,
			}),
			b = y.valid,
			w = e.multiline ? iR : ga,
			k = _t(n, e, { finalCard: a, language: h }),
			x = `skyra-card-${e.id}`,
			L = `${x}-length-instruction`,
			A = `${x}-error`,
			N = xh(y, u.value, f, g),
			C = N.instructionInvalid,
			$ = bh({ min: m, max: g, language: h });
		function S() {
			(l.value = !0), (u.value = !0), (p.value = b), b && t(c.value);
		}
		const z = n.surveyType === "Findability",
			j = (re = e.label) == null ? void 0 : re.trim(),
			te = zb({
				label: j,
				placeholder: e.placeholder,
				heading: e.name,
				usePlaceholder: z,
			});
		return _(
			$t,
			{
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: k,
				cardId: x,
				actions: [
					{
						key: "prev",
						action: () => r(),
						type: "link",
						label: k.back,
						if: !(s || z),
					},
					{ key: "next", action: S, label: k.next },
				],
				children: [
					_(w, {
						id: e.id,
						label: te,
						labelHidden: z || !j,
						"aria-invalid": N.invalid ? "true" : void 0,
						"aria-describedby": N.error
							? A
							: $
								? L
								: typeof g == "number"
									? `${x}-char-count`
									: void 0,
						placeholder: e.placeholder,
						value: c.value,
						autoComplete: "off",
						onInput: $R(c, () => {
							l.value = !0;
						}),
						onKeyDown: (E) => {
							E.key === "Enter" &&
								(!e.multiline || E.metaKey) &&
								(E.preventDefault(), S());
						},
						required: m > 0,
						minLength: m,
						maxLength: g,
						name: "value",
						type: "text",
					}),
					_("div", {
						"data-input-feedback": !0,
						className: "flex justify-between mt-1",
						children: [
							N.error
								? _(fc, { id: A, message: N.error })
								: $
									? _(Qt, {
											id: L,
											type: "small",
											color: C ? y.color : void 0,
											role: C ? "alert" : void 0,
											"aria-live": C ? "polite" : void 0,
											children: $,
										})
									: _("span", {}),
							typeof g == "number" &&
								_(Qt, {
									id: `${x}-char-count`,
									"data-input-counter": !0,
									type: "small",
									color: N.counterTone,
									role: N.counterTone ? "status" : void 0,
									children: [f, "/", g],
								}),
						],
					}),
				],
			},
			e.id,
		);
	}
	function Bb({
		className: e,
		onCheckedChange: t,
		checked: r,
		disabled: n,
		...o
	}) {
		const [i, s] = De(!1);
		return _("input", {
			className: `
          appearance-none
          m-0
          text-current size-5
          border-2 rounded-sm
          border-current
          shrink-0

          grid place-content-center

          focus-visible:ring-transparent
          focus-visible:outline-hidden
          before:content-['']
          before:size-2.5
          before:scale-0
          before:transition-all
          before:[transition-duration:100ms]
          before:rounded-xs
          before:shadow-[inset_1em_1em_currentcolor]
          checked:before:scale-100
          before:origin-bottom-left
          before:[clip-path:polygon(14%_44%,0_65%,50%_100%,100%_16%,80%_0%,43%_62%)]
          ${e ?? ""}
        `,
			type: "checkbox",
			checked: r !== void 0 ? r : i,
			onChange: (a) => {
				const l = a.target.checked;
				s(l), t == null || t(l);
			},
			disabled: n,
			...o,
		});
	}
	function zR({
		className: e,
		size: t,
		disabled: r,
		blocked: n,
		onCheckedChange: o,
		checked: i,
		children: s,
		...a
	}) {
		return _("label", {
			part: "list-item",
			class: `
      ${n ? "cursor-not-allowed" : "cursor-pointer"}
      flex items-center gap-3
      border
      rounded-sm p-2
      border-interface

      hover:bg-action/10

      ring-offset-[3px]
      focus-within:ring-2
      focus-within:ring-offset-bg
      focus-within:ring-action
    `,
			children: [
				_(Bb, {
					onCheckedChange: o,
					checked: i,
					disabled: r,
					"aria-disabled": n || void 0,
					className: "checked:bg-action checked:border-action checked:text-bg",
					...a,
				}),
				s,
			],
		});
	}
	function hc(e = "", t = "text") {
		const r = Ot({
				value: e,
				valid: e ? TR(e, t) : null,
				touched: e.length > 0,
				dirty: !1,
			}),
			n = (i) => {
				const s = i.target,
					a = s.value;
				r.value = {
					...r.value,
					value: a,
					valid: s.checkValidity(),
					touched: r.value.touched || a.length > 0,
				};
			},
			o = (i) => {
				r.value = { ...r.value, dirty: r.value.touched };
			};
		return {
			signal: r,
			value: r.value.value,
			valid: r.value.valid,
			touched: r.value.touched,
			dirty: r.value.dirty,
			onInput: n,
			onBlur: o,
		};
	}
	function TR(e, t) {
		return t === "email"
			? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
			: t === "tel"
				? e.length > 0
				: !0;
	}
	function ER({
		card: e,
		survey: t,
		firstCard: r,
		finalCard: n,
		next: o,
		prev: i,
		close: s,
		storedValue: a,
	}) {
		const l = wr(),
			u = cn(),
			d = typeof a == "object" && a !== null ? a : void 0,
			c = hc((d == null ? void 0 : d.email) || "", "email"),
			f = hc((d == null ? void 0 : d.phone) || "", "tel"),
			p = hc((d == null ? void 0 : d.name) || "", "text"),
			h = Ot((d == null ? void 0 : d.consented) ?? !1),
			m = Ot(!1),
			g = _t(t, e, { finalCard: n, language: u }),
			y = Ts({
				email: { value: c.value, valid: c.valid ?? !1 },
				name: { value: p.value },
				phone: { value: f.value },
				consented: h.value,
				consentEnable: !!e.consentEnable,
				isRequired: !!e.isRequired,
				hasBeenSubmitted: m.value,
				language: u,
			});
		y.valid;
		const b = y.status === "email-invalid",
			w = y.status === "consent-required" || y.status === "email-required",
			k = c.value || p.value || f.value;
		function x() {
			const A = Ts({
				email: { value: c.value, valid: c.valid ?? !1 },
				name: { value: p.value },
				phone: { value: f.value },
				consented: h.value,
				consentEnable: !!e.consentEnable,
				isRequired: !!e.isRequired,
				hasBeenSubmitted: !0,
				language: u,
			});
			(m.value = !0),
				(l.value = A.valid),
				A.valid &&
					o(
						k
							? {
									email: c.value,
									phone: f.value,
									name: p.value,
									consented: h.value,
								}
							: void 0,
					);
		}
		const L = `skyra-card-${e.id}`;
		return _(
			$t,
			{
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: g,
				skipWrapperLabeling: !0,
				cardId: L,
				actions: [
					{ key: "prev", action: i, type: "link", if: !r, label: g.back },
					{ key: "next", action: x, label: g.next },
				],
				children: _("fieldset", {
					"aria-labelledby": L,
					children: [
						_("legend", {
							className: "sr-only",
							children: "Enter your contact information",
						}),
						_("div", {
							className: "flex flex-col gap-2",
							children: [
								e.nameEnable &&
									_(ga, {
										name: "name",
										autocomplete: "name",
										label: e.nameLabel ?? "Name",
										placeholder: e.namePlaceholder ?? void 0,
										value: p.value,
										onInput: p.onInput,
									}),
								e.email &&
									_(ga, {
										label: e.email_label
											? `${e.email_label} ${e.isRequired || (e.consentEnable && h.value) ? "*" : ""}`
											: `Email ${e.isRequired || (e.consentEnable && h.value) ? "*" : ""}`,
										placeholder: e.email_placeholder ?? void 0,
										value: c.value,
										"aria-invalid": b ? "true" : void 0,
										"aria-describedby": b ? `${L}-email-error` : void 0,
										onInput: c.onInput,
										onBlur: c.onBlur,
										autocomplete: "email",
										name: "email",
										type: "email",
									}),
								e.phone &&
									_(ga, {
										label: e.phone_label ?? "Phone",
										placeholder: e.phone_placeholder ?? void 0,
										value: f.value,
										onInput: f.onInput,
										autocomplete: "tel",
										name: "phone",
										type: "tel",
									}),
								b &&
									_(fc, {
										id: `${L}-email-error`,
										message: y.errorMessage,
										type: "validation",
										color: y.color,
									}),
								e.consentEnable &&
									_(Tt, {
										children: [
											_(Qt, {
												type: "small",
												className:
													"flex flex-col gap-0 items-center text-center",
												children: [
													e.consentTermsText,
													e.consentTermsUrl &&
														_("a", {
															href: e.consentTermsUrl,
															target: "_blank",
															rel: "noopener noreferrer",
															className: Lb({
																variant: "link",
																size: "default",
																className:
																	"p-0! font-bold pl-0.5 whitespace-nowrap",
															}),
															children: e.consentTermsTitle,
														}),
												],
											}),
											_(Qt, {
												as: "label",
												type: "small",
												className: `
              mt-2 mb-2 inline-flex gap-1.5 items-center self-center
              font-semibold
              rounded-sm
              has-focus-visible:outline-2
              has-focus-visible:outline-offset-4
              has-focus-visible:outline-current
            `,
												children: [
													_(Bb, {
														name: "consent",
														checked: h.value,
														onCheckedChange: (A) => {
															h.value = A;
														},
													}),
													_("span", {
														children: [
															e.consentTermsLabel,
															(e.isRequired || k) &&
																_("span", {
																	className: "text-red-600",
																	"aria-label": "required",
																	children: [" ", "*"],
																}),
														],
													}),
												],
											}),
										],
									}),
							],
						}),
						w
							? _(fc, {
									id: `${L}-error`,
									message: y.errorMessage,
									type: "validation",
									color: y.color,
								})
							: _("div", { className: "h-4" }),
					],
				}),
			},
			e.id,
		);
	}
	function AR({
		card: e,
		next: t,
		prev: r,
		sessionId: n,
		survey: o,
		storedValue: i,
		firstCard: s,
		finalCard: a,
		language: l,
	}) {
		const u = e.randomize ? Ks(e.items, n) : e.items,
			d = _t(o, e, { finalCard: a, language: l }),
			c = `skyra-card-${e.id}`,
			f = typeof i == "string" ? i : void 0,
			p = (h, m) => {
				const g = h && h.trim() !== "" ? h : "";
				t == null || t(g, m);
			};
		return _(
			$t,
			{
				isForm: !1,
				heading: e.name,
				cardId: c,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: d,
				skipWrapperLabeling: !0,
				actions: [
					{
						key: "prev",
						action: r,
						label: d.back,
						type: "link",
						className: "mr-auto",
						if: !s,
					},
				],
				children: _("fieldset", {
					className: "m-0 border-0 p-0 min-w-0",
					"aria-labelledby": c,
					children: _(ya, {
						children: _("div", {
							part: "options",
							className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1" : "flex-col items-start gap-1 md:gap-2"}`,
							children: u.map((h) => {
								const g = he(h.value.id) === f;
								return _(
									bn,
									{
										type: "button",
										variant: "chip",
										"data-selected": g,
										"aria-pressed": g ? "true" : "false",
										onClick: () => {
											p(h.value.id, e.segment.id);
										},
										children: [g && _(pc, { className: "mr-1.5" }), h.label],
									},
									h.value.id,
								);
							}),
						}),
					}),
				}),
			},
			e.id,
		);
	}
	function PR({
		className: e,
		decorative: t = !1,
		value: { name: r, native: n },
	}) {
		return _("span", {
			className: `inline ${e}`,
			role: t ? void 0 : "img",
			"aria-label": t ? void 0 : r,
			"aria-hidden": t || !r ? "true" : "false",
			children: n,
		});
	}
	const RR = ma(
		`
  appearance-none
  m-0 bg-transparent
  cursor-pointer
  font-normal

  aspect-square
  rounded-full
  border-2
  border-solid
  border-action
  text-text
  checked:border-8

  focus-visible:outline-action
  focus-visible:outline-2
  focus-visible:outline-offset-2

  disabled:cursor-not-allowed
  disabled:opacity-50

  hover:outline-action
  hover:outline-2
  hover:outline-offset-2
  `,
		{
			variants: {
				size: { small: "size-4", default: "size-6", large: "size-8" },
			},
			defaultVariants: { size: "default" },
		},
	);
	function Ub({ className: e, size: t, ...r }) {
		return _("input", {
			type: "radio",
			className: RR({ size: t, className: e }),
			...r,
		});
	}
	function OR({
		card: e,
		next: t,
		prev: r,
		survey: n,
		storedValue: o,
		firstCard: i,
		finalCard: s,
		language: a,
	}) {
		var L;
		const l = e.likertScale;
		if (!("likertItems" in l)) return null;
		const u = l.likertItems,
			d =
				(typeof o == "string" &&
					((L = u.find((A) => he(A.id) === o)) == null ? void 0 : L.id)) ||
				"",
			c = Ot(d),
			f = _t(n, e, { finalCard: s, language: a }),
			p = e.showEmoji && u.every((A) => !!A.emoji),
			h = (A) => {
				(c.value = A), t(A, e.id);
			},
			m = (A, N) => {
				var S, z;
				let C;
				switch (A.key) {
					case "ArrowLeft":
					case "ArrowUp":
						C = (N - 1 + u.length) % u.length;
						break;
					case "ArrowRight":
					case "ArrowDown":
						C = (N + 1) % u.length;
						break;
					case "Home":
						C = 0;
						break;
					case "End":
						C = u.length - 1;
						break;
					case "Enter":
						A.preventDefault(), h(u[N].id);
						return;
					default:
						return;
				}
				A.preventDefault(), (c.value = u[C].id);
				const $ =
					(S = A.currentTarget.closest('[role="radiogroup"]')) == null
						? void 0
						: S.querySelectorAll('input[type="radio"]');
				(z = $ == null ? void 0 : $[C]) == null || z.focus();
			},
			g = [
				{ key: "prev", action: () => r(), label: f.back, type: "link", if: !i },
			],
			y = e.optionsLayout === "horizontal",
			b = y ? "grid gap-1 md:gap-2" : "flex flex-col gap-1 md:gap-2",
			w = y
				? "flex flex-col items-center gap-1"
				: "flex flex-row items-center gap-2 justify-start",
			k = y ? "text-xs" : "text-sm",
			x = `skyra-card-${e.id}`;
		return _(
			$t,
			{
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: f,
				actions: g,
				skipWrapperLabeling: !0,
				cardId: x,
				children: _("fieldset", {
					"aria-labelledby": x,
					children: [
						_("legend", {
							className: "sr-only",
							children: "Select your rating",
						}),
						_("div", {
							className: b,
							style: y
								? {
										gridTemplateColumns: `repeat(${Math.max(1, Math.min(u.length, 7))}, minmax(0, 1fr))`,
									}
								: void 0,
							role: "radiogroup",
							"aria-labelledby": x,
							children: u.map((A, N) => {
								const C = A.id == c.value;
								return p
									? _(
											"label",
											{
												part: "list-item",
												className: `
                  cursor-pointer
                  ${y ? "flex flex-col items-center gap-0.5 text-center" : "flex flex-row items-center gap-2 justify-start"}
                  py-0.5
                  px-1
                  rounded-sm
                  ${C ? "bg-action text-bg" : ""}
                  hover:ring-action hover:ring-offset-2
                  hover:ring-offset-bg hover:ring-2

                  focus-within:ring-action focus-within:ring-offset-2
                  focus-within:ring-offset-bg focus-within:ring-2
                `,
												children: [
													A.emoji &&
														_(PR, {
															decorative: !0,
															value: A.emoji,
															className: y ? "text-4xl" : "text-2xl",
														}),
													y
														? _("input", {
																type: "radio",
																id: A.id,
																name: e.id,
																value: A.id,
																checked: C,
																className: "appearance-none",
																onClick: () => h(A.id),
																onKeyDown: ($) => m($, N),
															})
														: _(Ub, {
																id: A.id,
																name: e.id,
																value: A.id,
																checked: C,
																onClick: () => h(A.id),
																onKeyDown: ($) => m($, N),
															}),
													_("span", {
														className: `${k} font-semibold`,
														children: A.label,
													}),
												],
											},
											N,
										)
									: _(
											"label",
											{
												part: "list-item",
												className: `${w} cursor-pointer`,
												children: [
													_(Ub, {
														id: A.id,
														name: e.id,
														value: A.id,
														checked: C,
														onClick: () => h(A.id),
														onKeyDown: ($) => m($, N),
													}),
													_("span", {
														className: `${k} font-semibold text-center`,
														children: A.label,
													}),
												],
											},
											N,
										);
							}),
						}),
					],
				}),
			},
			e.id,
		);
	}
	function MR(e) {
		return _("kbd", {
			...e,
			class: `
        ml-auto
        shrink-0
        text-text
        bg-action/10
        text-xs
        font-medium
        rounded-xs border border-interface
        size-5 grid place-content-center
        pointer-coarse:hidden
      `,
		});
	}
	const Fb = "ABCDEFGHJKMNPQRSTVWXYZ".split("");
	function LR(e, t) {
		switch (t.type) {
			case "toggle": {
				const r = Th({
					selectedValues: Array.from(e.selected),
					value: t.id,
					max: t.max,
				});
				return {
					...e,
					selected: new Set(r.values),
					dirty: !0,
					limitAttempted: r.limitReached,
				};
			}
			case "setDirty":
				return { ...e, dirty: !0 };
			default:
				throw new Error("Invalid action type");
		}
	}
	function NR({
		card: e,
		next: t,
		prev: r,
		sessionId: n,
		survey: o,
		storedValue: i,
		firstCard: s,
		finalCard: a,
	}) {
		Yt("multiselect card", e);
		const l = wr(),
			u = cn(),
			c = (e.randomize ? Ks(e.selectItems, n) : e.selectItems).map(($, S) => ({
				...$,
				order: S,
			})),
			f = Array.isArray(i)
				? new Set(
						i
							.map(($) => {
								var S;
								return (S = c.find((z) => he(z.id) === $)) == null
									? void 0
									: S.id;
							})
							.filter(Boolean),
					)
				: new Set(),
			[p, h] = md(LR, { selected: f, dirty: !1, limitAttempted: !1 }),
			[m, g] = De(!1),
			y = gd(
				($) => {
					const S = $.currentTarget,
						z = $.target,
						j = $.key.toUpperCase();
					if (S.contains(z)) {
						const te = Fb.indexOf(j);
						if (te >= 0 && te < c.length) {
							const re = c[te];
							h({ type: "toggle", id: re.id, max: e.max ?? void 0 });
						}
					}
				},
				[e.max, c],
			),
			b = zs({
				selectedCount: p.selected.size,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: m,
				language: u,
			}),
			w = kh({
				min: e.min ?? void 0,
				max: e.max ?? void 0,
				totalOptions: c.length,
				language: u,
			}),
			k = e.max ? wh({ max: e.max, language: u }) : null,
			x = p.limitAttempted
				? k
				: b.status === "over-max" || (m && !b.valid)
					? b.errorMessage
					: w,
			L = p.limitAttempted || b.status === "over-max" || (m && !b.valid),
			A = _t(o, e, { finalCard: a, language: u }),
			N = `skyra-card-${e.id}`;
		function C() {
			const $ = zs({
				selectedCount: p.selected.size,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: !0,
				language: u,
			});
			if ((g(!0), (l.value = $.valid), $.valid)) {
				const S = p.selected.size > 0 ? Array.from(p.selected) : [];
				t(S);
			}
		}
		return _(
			$t,
			{
				onKeyUp: y,
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: A,
				skipWrapperLabeling: !0,
				cardId: N,
				actions: [
					{
						key: "prev",
						action: () => (r == null ? void 0 : r()),
						label: A.back,
						type: "link",
						if: !s,
					},
					{ key: "next", action: C, label: A.next },
				],
				children: _("fieldset", {
					"aria-labelledby": N,
					"aria-describedby": x ? `${N}-feedback` : void 0,
					"aria-invalid": L ? "true" : void 0,
					children: [
						_(ya, {
							children: _("div", {
								part: "options",
								className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1 -m-1" : "flex-col items-stretch gap-1 md:gap-2"}`,
								children: c.map(($) => {
									const S = p.selected.has($.id),
										z = !!(e.max && p.selected.size >= e.max && !S);
									return _(
										zR,
										{
											checked: S,
											blocked: z,
											onCheckedChange: () => {
												h({ type: "toggle", id: $.id, max: e.max ?? void 0 });
											},
											children: [
												_("span", { children: $.label }),
												_(MR, { children: Fb[$.order] }),
											],
										},
										$.id,
									);
								}),
							}),
						}),
						x
							? _("div", {
									"data-input-feedback": !0,
									class: "my-2 shrink-0",
									children: _(Qt, {
										type: "small",
										color: L ? "error" : void 0,
										role: L ? "alert" : void 0,
										id: `${N}-feedback`,
										children: x,
									}),
								})
							: null,
					],
				}),
			},
			e.id,
		);
	}
	function DR({ card: e, next: t, survey: r, finalCard: n, language: o }) {
		const i = `skyra-card-${e.id}`;
		return _(
			$t,
			{
				isForm: !1,
				heading: e.name,
				cardId: i,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: _t(r, e, { finalCard: n, language: o }),
				actionsSpacing: "tight",
				groupActionsWithContent: !0,
				actions: [
					{ key: "accept", action: () => t(!0), label: e.positive },
					{ key: "decline", action: () => t(!1), label: e.negative },
				],
			},
			e.id,
		);
	}
	function jR({
		card: e,
		next: t,
		prev: r,
		sessionId: n,
		survey: o,
		storedValue: i,
		firstCard: s,
		finalCard: a,
		language: l,
	}) {
		const u = e.randomize ? Ks(e.selectItems, n) : e.selectItems,
			d = _t(o, e, { finalCard: a, language: l }),
			c = `skyra-card-${e.id}`,
			f = typeof i == "string" ? i : void 0,
			p = (h) => {
				const m = h && h.trim() !== "" ? h : "";
				t == null || t(m);
			};
		return _(
			$t,
			{
				heading: e.name,
				body: e.body,
				cardId: c,
				bodyHtml: e.bodyHtml,
				texts: d,
				skipWrapperLabeling: !0,
				actions: [
					{
						key: "prev",
						action: r,
						label: d.back,
						type: "link",
						className: "mr-auto",
						if: !s,
					},
				],
				children: _("fieldset", {
					className: "m-0 border-0 p-0 min-w-0",
					"aria-labelledby": c,
					children: _(ya, {
						children: _("div", {
							part: "options",
							className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1" : "flex-col items-start gap-1 md:gap-2"}`,
							children: u.map((h) => {
								const g = he(h.id) === f;
								return _(
									bn,
									{
										type: "button",
										variant: "chip",
										"data-selected": g,
										"aria-pressed": g ? "true" : "false",
										onClick: () => {
											p(h.id);
										},
										children: [g && _(pc, { className: "mr-1.5" }), h.label],
									},
									h.id,
								);
							}),
						}),
					}),
				}),
			},
			e.id,
		);
	}
	function BR({ card: e, ...t }) {
		const r = aa(),
			n = cn(),
			o = r.renderType === "Inline",
			i = { ...t, survey: r, language: n };
		switch (e.type) {
			case "TopTaskCard":
				return _(SR, { card: e, ...i });
			case "MessageCard":
				return _(xR, { card: e, ...i });
			case "CompletionCard":
				return _(CR, { card: e, ...i, isInline: o });
			case "FindabilityCard":
				return _(DR, { card: e, ...i });
			case "RecruitmentCard":
				return _(ER, { card: e, ...i });
			case "InputCard":
				return _(IR, { card: e, ...i });
			case "SegmentCard":
				return _(AR, { card: e, ...i });
			case "LikertCard":
				return _(OR, { card: e, ...i });
			case "MultiSelectCard":
				return _(NR, { card: e, ...i });
			case "SingleSelectCard":
				return _(jR, { card: { ...e, type: "SingleSelectCard" }, ...i });
			default:
				throw new Error(`Unknown card type: ${e.type}`);
		}
	}
	const UR = `/*! tailwindcss v4.1.18 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:"";--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--spacing:4px;--container-6xl:1152px;--text-xs--line-height:calc(1/.75);--text-sm--line-height:calc(1.25/.875);--text-base:16px;--text-base--line-height: 1.5 ;--text-lg--line-height:calc(1.75/1.125);--text-xl:20px;--text-xl--line-height:calc(1.75/1.25);--text-2xl:24px;--text-2xl--line-height:calc(2/1.5);--text-3xl:30px;--text-3xl--line-height: 1.2 ;--text-4xl:36px;--text-4xl--line-height:calc(2.5/2.25);--text-5xl:48px;--text-5xl--line-height:1;--text-6xl:60px;--text-6xl--line-height:1;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--leading-tight:1.25;--ease-out:cubic-bezier(0,0,.2,1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components{:host{--skyra-bg-color:#f5f7fa;--skyra-text-color:#012a53;--skyra-interface-color:#315386;--skyra-border-color:var(--skyra-interface-color);--skyra-action-color:#002052;--skyra-action-text-color:var(--skyra-bg-color);--skyra-minimized-bg:#002052;--skyra-minimized-text:#fff;--skyra-minimized-border:#106eff;--skyra-minimized-shadow:0px 0px 20px 4px #013d9666;--skyra-secondary-color:#dde7f7;--skyra-link-color:blue;--skyra-error-color:#ca0a15;--skyra-warning-color:#92400e;--skyra-focus-color:var(--skyra-action-color);--skyra-border-style:solid;--skyra-border-width:1px;--skyra-radius-sm:4px;--skyra-radius-md:6px;--skyra-radius-lg:8px;--skyra-radius-pill:999px;--skyra-focus-ring-style:solid;--skyra-focus-ring-width:2px;--skyra-focus-ring-offset:2px;--skyra-shadow-sm:none;--skyra-shadow-md:none;--skyra-shadow-lg:none;--skyra-z-index:2147480000;--skyra-font-heading:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--skyra-font-body:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--skyra-option-list-max-height:400px;--skyra-body-max-height:none;font-size:var(--skyra-font-size,16px);background:var(--skyra-bg-color)}:host li{margin-left:24px;list-style-type:disc}:host a{color:var(--skyra-link-color);text-decoration:underline}.body-content{max-height:var(--skyra-body-max-height,none);overflow-y:auto}}@layer utilities{.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.top-0{top:calc(var(--spacing)*0)}.right-0{right:calc(var(--spacing)*0)}.right-auto{right:auto}.bottom-0{bottom:calc(var(--spacing)*0)}.bottom-\\[env\\(safe-area-inset-bottom\\)\\]{bottom:env(safe-area-inset-bottom)}.left-0{left:calc(var(--spacing)*0)}.left-auto{left:auto}.z-0{z-index:0}.z-10{z-index:10}.z-50{z-index:50}.z-wrapper{z-index:var(--skyra-z-index)}.container{width:100%}@media(min-width:40rem){.container{max-width:640px}}@media(min-width:48rem){.container{max-width:768px}}@media(min-width:64rem){.container{max-width:1024px}}@media(min-width:80rem){.container{max-width:1280px}}@media(min-width:96rem){.container{max-width:1536px}}.-m-1{margin:calc(var(--spacing)*-1)}.m-0{margin:calc(var(--spacing)*0)}.m-2{margin:calc(var(--spacing)*2)}.m-auto{margin:auto}.mx-2{margin-inline:calc(var(--spacing)*2)}.mx-auto{margin-inline:auto}.my-2{margin-block:calc(var(--spacing)*2)}.my-4{margin-block:calc(var(--spacing)*4)}.my-5{margin-block:calc(var(--spacing)*5)}.ms-auto{margin-inline-start:auto}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-8{margin-top:calc(var(--spacing)*8)}.mt-10{margin-top:calc(var(--spacing)*10)}.mt-12{margin-top:calc(var(--spacing)*12)}.mr-1\\.5{margin-right:calc(var(--spacing)*1.5)}.mr-auto{margin-right:auto}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-3{margin-bottom:calc(var(--spacing)*3)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-6{margin-bottom:calc(var(--spacing)*6)}.mb-8{margin-bottom:calc(var(--spacing)*8)}.mb-10{margin-bottom:calc(var(--spacing)*10)}.ml-0\\.5{margin-left:calc(var(--spacing)*.5)}.ml-auto{margin-left:auto}.\\!inline{display:inline!important}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.list-item{display:list-item}.table{display:table}.aspect-square{aspect-ratio:1}.size-3\\.5{width:calc(var(--spacing)*3.5);height:calc(var(--spacing)*3.5)}.size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}.size-5{width:calc(var(--spacing)*5);height:calc(var(--spacing)*5)}.size-6{width:calc(var(--spacing)*6);height:calc(var(--spacing)*6)}.size-8{width:calc(var(--spacing)*8);height:calc(var(--spacing)*8)}.size-11{width:calc(var(--spacing)*11);height:calc(var(--spacing)*11)}.h-2{height:calc(var(--spacing)*2)}.h-4{height:calc(var(--spacing)*4)}.h-5{height:calc(var(--spacing)*5)}.h-8{height:calc(var(--spacing)*8)}.h-10{height:calc(var(--spacing)*10)}.h-48{height:calc(var(--spacing)*48)}.h-\\[50px\\]{height:50px}.h-\\[100px\\]{height:100px}.h-full{height:100%}.h-screen{height:100vh}.min-h-screen{min-height:100vh}.w-5{width:calc(var(--spacing)*5)}.w-8{width:calc(var(--spacing)*8)}.w-10{width:calc(var(--spacing)*10)}.w-20{width:calc(var(--spacing)*20)}.w-32{width:calc(var(--spacing)*32)}.w-48{width:calc(var(--spacing)*48)}.w-\\[400px\\]{width:400px}.w-full{width:100%}.w-max{width:-moz-max-content;width:max-content}.w-screen{width:100vw}.max-w-6xl{max-width:var(--container-6xl)}.max-w-\\[400px\\]{max-width:400px}.max-w-\\[450px\\]{max-width:450px}.max-w-\\[calc\\(100\\%-5rem\\)\\]{max-width:calc(100% - 80px)}.max-w-\\[calc\\(100vw-1rem\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-20{min-width:calc(var(--spacing)*20)}.min-w-\\[300px\\]{min-width:300px}.min-w-full{min-width:100%}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.scale-1{--tw-scale-x:1%;--tw-scale-y:1%;--tw-scale-z:1%;scale:var(--tw-scale-x)var(--tw-scale-y)}.scale-2{--tw-scale-x:2%;--tw-scale-y:2%;--tw-scale-z:2%;scale:var(--tw-scale-x)var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.resize{resize:both}.list-inside{list-style-position:inside}.list-disc{list-style-type:disc}.appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.place-content-center{place-content:center}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-start{justify-content:flex-start}.gap-0{gap:calc(var(--spacing)*0)}.gap-0\\.5{gap:calc(var(--spacing)*.5)}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-5{gap:calc(var(--spacing)*5)}.gap-6{gap:calc(var(--spacing)*6)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*1)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*1)*calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*2)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*2)*calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*4)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*4)*calc(1 - var(--tw-space-y-reverse)))}.gap-x-3{-moz-column-gap:calc(var(--spacing)*3);column-gap:calc(var(--spacing)*3)}.gap-y-1{row-gap:calc(var(--spacing)*1)}.gap-y-1\\.5{row-gap:calc(var(--spacing)*1.5)}.self-center{align-self:center}.self-end{align-self:flex-end}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:var(--skyra-radius-md,6px)}.rounded-\\[99999px\\]{border-radius:99999px}.rounded-full{border-radius:var(--skyra-radius-pill,999px)}.rounded-lg{border-radius:var(--skyra-radius-lg,8px)}.rounded-md{border-radius:var(--skyra-radius-md,6px)}.rounded-none{border-radius:0}.rounded-sm{border-radius:var(--skyra-radius-sm,4px)}.rounded-xs{border-radius:var(--skyra-radius-sm,2px)}.rounded-br-md{border-bottom-right-radius:var(--skyra-radius-md,6px)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l-4{border-left-style:var(--tw-border-style);border-left-width:4px}.border-solid{--tw-border-style:solid;border-style:solid}.border-action{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.border-action{border-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.border-current{border-color:currentColor}.border-interface{border-color:var(--skyra-interface-color)}@supports (color:color-mix(in lab,red,red)){.border-interface{border-color:color-mix(in srgb,var(--skyra-interface-color),transparent 0%)}}.border-transparent{border-color:#0000}.bg-action{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.bg-action{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.bg-action\\/10{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.bg-action\\/10{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)10%,transparent)}}.bg-bg{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.bg-bg{background-color:color-mix(in srgb,var(--skyra-bg-color),transparent 0%)}}.bg-minimized{background-color:var(--skyra-minimized-bg)}@supports (color:color-mix(in lab,red,red)){.bg-minimized{background-color:color-mix(in srgb,var(--skyra-minimized-bg),transparent 0%)}}.bg-transparent{background-color:#0000}.fill-\\[\\#003355\\]{fill:#035}.fill-transparent{fill:#0000}.stroke-current{stroke:currentColor}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0{padding:calc(var(--spacing)*0)}.p-0\\!{padding:calc(var(--spacing)*0)!important}.p-1{padding:calc(var(--spacing)*1)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.px-0{padding-inline:calc(var(--spacing)*0)}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-4{padding-inline:calc(var(--spacing)*4)}.py-0{padding-block:calc(var(--spacing)*0)}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-2{padding-block:calc(var(--spacing)*2)}.py-6{padding-block:calc(var(--spacing)*6)}.pt-4{padding-top:calc(var(--spacing)*4)}.pt-10{padding-top:calc(var(--spacing)*10)}.pr-5{padding-right:calc(var(--spacing)*5)}.pb-4{padding-bottom:calc(var(--spacing)*4)}.pl-0\\.5{padding-left:calc(var(--spacing)*.5)}.pl-4{padding-left:calc(var(--spacing)*4)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--skyra-font-body)}.font-heading{font-family:var(--skyra-font-heading)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:1.25em;line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:.875em;line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:.75em;line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-md{font-size:1.125em}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.whitespace-nowrap{white-space:nowrap}.text-\\[\\#012A53\\]{color:#012a53}.text-action-text{color:var(--skyra-action-text-color)}@supports (color:color-mix(in lab,red,red)){.text-action-text{color:color-mix(in srgb,var(--skyra-action-text-color),transparent 0%)}}.text-bg{color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.text-bg{color:color-mix(in srgb,var(--skyra-bg-color),transparent 0%)}}.text-current{color:currentColor}.text-error{color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.text-error{color:color-mix(in srgb,var(--skyra-error-color),transparent 0%)}}.text-link{color:var(--skyra-link-color)}@supports (color:color-mix(in lab,red,red)){.text-link{color:color-mix(in srgb,var(--skyra-link-color),transparent 0%)}}.text-minimized-text{color:var(--skyra-minimized-text)}@supports (color:color-mix(in lab,red,red)){.text-minimized-text{color:color-mix(in srgb,var(--skyra-minimized-text),transparent 0%)}}.text-text{color:var(--skyra-text-color)}@supports (color:color-mix(in lab,red,red)){.text-text{color:color-mix(in srgb,var(--skyra-text-color),transparent 0%)}}.text-transparent{color:#0000}.text-warning{color:var(--skyra-warning-color)}@supports (color:color-mix(in lab,red,red)){.text-warning{color:color-mix(in srgb,var(--skyra-warning-color),transparent 0%)}}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.underline{text-decoration-line:underline}.underline-offset-4{text-underline-offset:4px}.opacity-50{opacity:.5}.opacity-85{opacity:.85}.shadow{--tw-shadow:var(--skyra-shadow,0 0 20px 4px rgb(from var(--skyra-action-color)r g b/.25));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-minimized{--tw-shadow:var(--skyra-minimized-shadow);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-offset-\\[3px\\]{--tw-ring-offset-width:3px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.blur-\\[75px\\]{--tw-blur:blur(75px);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition\\!{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,backdrop-filter,display,content-visibility,overlay,pointer-events!important;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))!important;transition-duration:var(--tw-duration,var(--default-transition-duration))!important}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.\\[background\\:linear-gradient\\(180deg\\,rgb\\(224\\,251\\,166\\)_0\\%\\,rgb\\(223\\.85\\,250\\.83\\,166\\.74\\)_11\\.79\\%\\,rgb\\(223\\.42\\,250\\.35\\,168\\.85\\)_21\\.38\\%\\,rgb\\(222\\.73\\,249\\.59\\,172\\.2\\)_29\\.12\\%\\,rgb\\(221\\.83\\,248\\.59\\,176\\.62\\)_35\\.34\\%\\,rgb\\(220\\.73\\,247\\.37\\,181\\.97\\)_40\\.37\\%\\,rgb\\(219\\.48\\,245\\.98\\,188\\.11\\)_44\\.56\\%\\,rgb\\(218\\.09\\,244\\.44\\,194\\.87\\)_48\\.24\\%\\,rgb\\(216\\.61\\,242\\.79\\,202\\.13\\)_51\\.76\\%\\,rgb\\(215\\.06\\,241\\.06\\,209\\.72\\)_55\\.44\\%\\,rgb\\(213\\.47\\,239\\.3\\,217\\.5\\)_59\\.63\\%\\,rgb\\(211\\.87\\,237\\.52\\,225\\.31\\)_64\\.66\\%\\,rgb\\(210\\.29\\,235\\.77\\,233\\.02\\)_70\\.88\\%\\,rgb\\(208\\.77\\,234\\.07\\,240\\.47\\)_78\\.62\\%\\,rgb\\(207\\.33\\,232\\.47\\,247\\.51\\)_88\\.21\\%\\,rgb\\(206\\,231\\,254\\)_100\\%\\)\\]{background:linear-gradient(#e0fba6,#e0fba7 11.79%,#dffaa9 21.38%,#dffaac 29.12%,#def9b1 35.34%,#ddf7b6 40.37%,#dbf6bc 44.56%,#daf4c3 48.24%,#d9f3ca 51.76%,#d7f1d2 55.44%,#d5efda 59.63%,#d4eee1 64.66%,#d2ece9 70.88%,#d1eaf0 78.62%,#cfe8f8 88.21%,#cee7fe)}.placeholder\\:text-text\\/60::-moz-placeholder{color:var(--skyra-text-color)}.placeholder\\:text-text\\/60::placeholder{color:var(--skyra-text-color)}@supports (color:color-mix(in lab,red,red)){.placeholder\\:text-text\\/60::-moz-placeholder{color:color-mix(in oklab,color-mix(in srgb,var(--skyra-text-color),transparent 0%)60%,transparent)}.placeholder\\:text-text\\/60::placeholder{color:color-mix(in oklab,color-mix(in srgb,var(--skyra-text-color),transparent 0%)60%,transparent)}}.before\\:size-2\\.5:before{content:var(--tw-content);width:calc(var(--spacing)*2.5);height:calc(var(--spacing)*2.5)}.before\\:origin-bottom-left:before{content:var(--tw-content);transform-origin:0 100%}.before\\:scale-0:before{content:var(--tw-content);--tw-scale-x:0%;--tw-scale-y:0%;--tw-scale-z:0%;scale:var(--tw-scale-x)var(--tw-scale-y)}.before\\:rounded-xs:before{content:var(--tw-content);border-radius:var(--skyra-radius-sm,2px)}.before\\:shadow-\\[inset_1em_1em_currentcolor\\]:before{content:var(--tw-content);--tw-shadow:inset 1em 1em var(--tw-shadow-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.before\\:transition-all:before{content:var(--tw-content);transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:\\[transition-duration\\:100ms\\]:before{content:var(--tw-content);transition-duration:.1s}.before\\:content-\\[\\'\\'\\]:before{--tw-content:"";content:var(--tw-content)}.before\\:\\[clip-path\\:polygon\\(14\\%_44\\%\\,0_65\\%\\,50\\%_100\\%\\,100\\%_16\\%\\,80\\%_0\\%\\,43\\%_62\\%\\)\\]:before{content:var(--tw-content);clip-path:polygon(14% 44%,0 65%,50% 100%,100% 16%,80% 0%,43% 62%)}.checked\\:border-8:checked{border-style:var(--tw-border-style);border-width:8px}.checked\\:border-action:checked{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.checked\\:border-action:checked{border-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.checked\\:bg-action:checked{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.checked\\:bg-action:checked{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.checked\\:text-bg:checked{color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.checked\\:text-bg:checked{color:color-mix(in srgb,var(--skyra-bg-color),transparent 0%)}}.checked\\:before\\:scale-100:checked:before{content:var(--tw-content);--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x)var(--tw-scale-y)}.focus-within\\:ring-2:focus-within{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-within\\:ring-action:focus-within{--tw-ring-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:ring-action:focus-within{--tw-ring-color:color-mix(in srgb,var(--skyra-action-color),transparent 0% )}}.focus-within\\:ring-offset-2:focus-within{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.focus-within\\:ring-offset-bg:focus-within{--tw-ring-offset-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:ring-offset-bg:focus-within{--tw-ring-offset-color:color-mix(in srgb,var(--skyra-bg-color),transparent 0% )}}@media(hover:hover){.hover\\:border-action\\/80:hover{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-action\\/80:hover{border-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)80%,transparent)}}.hover\\:bg-action:hover{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-action:hover{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.hover\\:bg-action\\/10:hover{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-action\\/10:hover{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)10%,transparent)}}.hover\\:bg-action\\/80:hover{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-action\\/80:hover{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)80%,transparent)}}.hover\\:text-action-text:hover{color:var(--skyra-action-text-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-action-text:hover{color:color-mix(in srgb,var(--skyra-action-text-color),transparent 0%)}}.hover\\:text-link\\/80:hover{color:var(--skyra-link-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-link\\/80:hover{color:color-mix(in oklab,color-mix(in srgb,var(--skyra-link-color),transparent 0%)80%,transparent)}}.hover\\:ring-2:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-action:hover{--tw-ring-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:ring-action:hover{--tw-ring-color:color-mix(in srgb,var(--skyra-action-color),transparent 0% )}}.hover\\:ring-offset-2:hover{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.hover\\:ring-offset-bg:hover{--tw-ring-offset-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:ring-offset-bg:hover{--tw-ring-offset-color:color-mix(in srgb,var(--skyra-bg-color),transparent 0% )}}.hover\\:outline-2:hover{outline-style:var(--tw-outline-style);outline-width:2px}.hover\\:outline-offset-2:hover{outline-offset:2px}.hover\\:outline-action:hover{outline-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:outline-action:hover{outline-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\\:bg-action\\/10:focus-visible{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:bg-action\\/10:focus-visible{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)10%,transparent)}}.focus-visible\\:no-underline:focus-visible{text-decoration-line:none}.focus-visible\\:ring-transparent:focus-visible{--tw-ring-color:transparent}.focus-visible\\:outline-hidden:focus-visible{--tw-outline-style:none;outline-style:none}@media(forced-colors:active){.focus-visible\\:outline-hidden:focus-visible{outline-offset:2px;outline:2px solid #0000}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-\\[-2px\\]:focus-visible{outline-offset:-2px}.focus-visible\\:outline-action:focus-visible{outline-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:outline-action:focus-visible{outline-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.focus-visible\\:outline-current:focus-visible{outline-color:currentColor}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.has-focus-visible\\:outline-2:has(:focus-visible){outline-style:var(--tw-outline-style);outline-width:2px}.has-focus-visible\\:outline-offset-4:has(:focus-visible){outline-offset:4px}.has-focus-visible\\:outline-current:has(:focus-visible){outline-color:currentColor}.aria-\\[invalid\\=true\\]\\:border-error[aria-invalid=true]{border-color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.aria-\\[invalid\\=true\\]\\:border-error[aria-invalid=true]{border-color:color-mix(in srgb,var(--skyra-error-color),transparent 0%)}}@media(hover:hover){.aria-\\[invalid\\=true\\]\\:hover\\:border-error\\/50[aria-invalid=true]:hover{border-color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.aria-\\[invalid\\=true\\]\\:hover\\:border-error\\/50[aria-invalid=true]:hover{border-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-error-color),transparent 0%)50%,transparent)}}}.aria-\\[invalid\\=true\\]\\:focus-visible\\:ring-error\\/20[aria-invalid=true]:focus-visible{--tw-ring-color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.aria-\\[invalid\\=true\\]\\:focus-visible\\:ring-error\\/20[aria-invalid=true]:focus-visible{--tw-ring-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-error-color),transparent 0% )20%,transparent)}}.data-\\[selected\\=true\\]\\:border-action[data-selected=true]{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.data-\\[selected\\=true\\]\\:border-action[data-selected=true]{border-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.data-\\[selected\\=true\\]\\:bg-action[data-selected=true]{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.data-\\[selected\\=true\\]\\:bg-action[data-selected=true]{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.data-\\[selected\\=true\\]\\:font-semibold[data-selected=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[selected\\=true\\]\\:text-action-text[data-selected=true]{color:var(--skyra-action-text-color)}@supports (color:color-mix(in lab,red,red)){.data-\\[selected\\=true\\]\\:text-action-text[data-selected=true]{color:color-mix(in srgb,var(--skyra-action-text-color),transparent 0%)}}@media(min-width:40rem){.sm\\:h-screen{height:100vh}.sm\\:w-4\\/12{width:33.3333%}.sm\\:w-8\\/12{width:66.6667%}.sm\\:p-10{padding:calc(var(--spacing)*10)}}@media(min-width:48rem){.md\\:col-span-2{grid-column:span 2/span 2}.md\\:m-4{margin:calc(var(--spacing)*4)}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:gap-2{gap:calc(var(--spacing)*2)}.md\\:gap-4{gap:calc(var(--spacing)*4)}.md\\:px-0{padding-inline:calc(var(--spacing)*0)}.md\\:px-6{padding-inline:calc(var(--spacing)*6)}.md\\:pt-6{padding-top:calc(var(--spacing)*6)}.md\\:pb-6{padding-bottom:calc(var(--spacing)*6)}.md\\:text-lg{font-size:1.25em;line-height:var(--tw-leading,var(--text-lg--line-height))}.md\\:text-sm{font-size:.875em;line-height:var(--tw-leading,var(--text-sm--line-height))}}@media(min-width:64rem){.lg\\:mt-0{margin-top:calc(var(--spacing)*0)}.lg\\:flex{display:flex}.lg\\:text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}}@media(prefers-color-scheme:dark){.dark\\:bg-\\[\\#000F0D\\]{background-color:#000f0d}.dark\\:text-\\[\\#FFFFFF\\]{color:#fff}}@media(pointer:coarse){.pointer-coarse\\:hidden{display:none}}.sr-only{clip:rect(0,0,0,0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}}:host{--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-outline-style:solid;--tw-font-weight:initial;--tw-tracking:initial;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:rotateX(0);--tw-rotate-y:rotateY(0);--tw-rotate-z:rotateZ(0);--tw-skew-x:skewX(0);--tw-skew-y:skewY(0);--tw-space-x-reverse:0;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-duration:initial;--tw-ease:initial}.scroll-area{scroll-timeline:--scroll-timeline y;scroll-timeline:--scroll-timeline vertical;max-height:min(var(--skyra-option-list-max-height,400px),35vh);position:relative;overflow-y:auto}:host{--skyra-classic-neutral-hover:var(--skyra-authored-interface-color)}@supports (color:color-mix(in lab,red,red)){:host{--skyra-classic-neutral-hover:color-mix(in srgb,var(--skyra-authored-interface-color)10%,transparent)}}:host{--skyra-classic-neutral-hover-text:var(--skyra-authored-interface-color)}@supports (color:color-mix(in lab,red,red)){:host{--skyra-classic-neutral-hover-text:color-mix(in srgb,var(--skyra-authored-interface-color)0%,var(--skyra-text-color))}}:is(button,a,input,textarea,select):focus-visible,[part=list-item]:has(input:focus-visible){outline:var(--skyra-authored-focus-outline,revert-layer);outline-offset:var(--skyra-authored-focus-ring-offset,revert-layer)}[part=list-item]:has(input:focus-visible){box-shadow:var(--skyra-authored-focus-shadow,revert-layer)}[part=button-primary],[part=button-secondary]{box-shadow:var(--skyra-authored-shadow-sm,none)}[part=button-secondary]{background:var(--skyra-authored-secondary-color,revert-layer)}[part=button-secondary]:hover,[part=button-chip]:not([data-selected=true]):hover,[part=list-item]:not(:has(input:checked)):hover{background:var(--skyra-classic-neutral-hover,revert-layer);color:var(--skyra-classic-neutral-hover-text,revert-layer)}[part=button-chip],[part=button-secondary],[part=list-item],input:not([type=radio],[type=checkbox]),textarea{border-color:var(--skyra-authored-border-color,revert-layer);border-width:var(--skyra-authored-border-width,revert-layer);border-style:var(--skyra-authored-border-style,revert-layer)}[part=list-item]{border-radius:var(--skyra-authored-radius-md,revert-layer)}[part=button-chip][data-selected=true]{background:var(--skyra-action-color);color:var(--skyra-action-text-color);border-color:var(--skyra-action-color)}[part=list-item] input:not(:checked){border-color:var(--skyra-authored-border-color,revert-layer)}[data-input-feedback]{color:var(--skyra-authored-muted-text-color,inherit)}.skyra-input{background:var(--skyra-authored-secondary-color,revert-layer)}.skyra-input:focus-visible{background:var(--skyra-authored-secondary-color,var(--skyra-classic-neutral-hover,revert-layer))}.skyra-input[aria-invalid=true]{border-color:var(--skyra-error-color)}@media(min-width:1024px){.scroll-area{max-height:clamp(20vh,var(--skyra-option-list-max-height,400px),35vh)}}.scroll-area .scroll-area-up,.scroll-area .scroll-area-down{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up,.scroll-area .scroll-area-down{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)80%,transparent)}}.scroll-area .scroll-area-up,.scroll-area .scroll-area-down{-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);cursor:pointer;border:none;justify-content:center;align-items:center;width:100%;height:1.5em;transition:background-color .2s,transform .1s,opacity .2s;display:flex;position:sticky;left:0;right:0}.scroll-area .scroll-area-up:hover,.scroll-area .scroll-area-down:hover{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up:hover,.scroll-area .scroll-area-down:hover{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)90%,transparent)}}.scroll-area .scroll-area-up:focus,.scroll-area .scroll-area-down:focus{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up:focus,.scroll-area .scroll-area-down:focus{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)90%,transparent)}}.scroll-area .scroll-area-up:focus,.scroll-area .scroll-area-down:focus{outline:var(--skyra-authored-focus-outline,2px solid var(--color-interface));outline-offset:var(--skyra-authored-focus-ring-offset,-2px)}.scroll-area .scroll-area-up:active,.scroll-area .scroll-area-down:active{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up:active,.scroll-area .scroll-area-down:active{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)95%,transparent)}}.scroll-area .scroll-area-up:active,.scroll-area .scroll-area-down:active{transform:scale(.98)}.scroll-area-up{opacity:1;pointer-events:auto;top:0}.scroll-area-down{opacity:1;pointer-events:auto;bottom:0}.scroll-area[data-scrollable=false] .scroll-area-up,.scroll-area[data-scrollable=false] .scroll-area-down,.scroll-area[data-scrollable=unknown] .scroll-area-up,.scroll-area[data-scrollable=unknown] .scroll-area-down{opacity:0!important;pointer-events:none!important;display:none!important}.scroll-area[data-at-top=true] .scroll-area-up,.scroll-area[data-at-bottom=true] .scroll-area-down{opacity:0!important;pointer-events:none!important}@supports (animation-timeline:scroll()){.scroll-area-up{opacity:1;pointer-events:auto;animation:linear reveal-top;animation-timeline:--scroll-timeline;animation-range:0 1px}.scroll-area-down{animation:linear reveal-bottom;animation-timeline:--scroll-timeline;animation-range:calc(100% - 1px) 100%}}@keyframes reveal-top{0%{opacity:0;pointer-events:none}to{opacity:1;pointer-events:auto}}@keyframes reveal-bottom{0%{opacity:1;pointer-events:auto}to{opacity:0;pointer-events:none}}:host{--ease-out:cubic-bezier(.16,1,.3,1);--ease-out-soft:cubic-bezier(.33,1,.68,1);--duration-fast:.15s;--duration:.28s;--duration-slow:.5s}@keyframes content-enter{0%{opacity:0;transform:translate(8px)}to{opacity:1;transform:translate(0)}}.survey-content-enter{animation:content-enter var(--duration-slow)var(--ease-out)both}@keyframes wrapper-enter-up{0%{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@keyframes wrapper-enter-down{0%{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}@keyframes shake{0%{transform:translate(0)}25%{transform:translate(-6px)}50%{transform:translate(6px)}75%{transform:translate(-6px)}to{transform:translate(0)}}.survey-enter-up{animation:wrapper-enter-up var(--duration)var(--ease-out)both}.survey-enter-down{animation:wrapper-enter-down var(--duration)var(--ease-out)both}.survey-shake{animation:shake var(--duration)ease-in-out}.survey-container{interpolate-size:allow-keywords;border:var(--skyra-border-width,1px)var(--skyra-border-style,solid)var(--skyra-border-color,var(--skyra-action-color));grid-template:1fr/1fr;display:grid}@supports (color:color-mix(in lab,red,red)){.survey-container{border:var(--skyra-border-width,1px)var(--skyra-border-style,solid)var(--skyra-border-color,color-mix(in srgb,var(--skyra-action-color)50%,transparent))}}.survey-container{background:var(--skyra-bg-color);border-radius:var(--skyra-radius-lg,8px);box-shadow:var(--skyra-shadow-md,var(--skyra-shadow,0 0 20px 4px rgb(from var(--skyra-action-color)r g b/.25)));transition:background-color 0s,border-color var(--duration-fast)var(--ease-out-soft),border-radius var(--duration)var(--ease-out-soft),box-shadow var(--duration-fast)var(--ease-out-soft);overflow:hidden}.survey-container[data-minimized=true]{background:var(--skyra-minimized-bg);border-color:var(--skyra-minimized-border);border-radius:var(--skyra-radius-sm,4px);box-shadow:var(--skyra-minimized-shadow);transition:background-color 0s,border-color var(--duration)var(--ease-out-soft),border-radius var(--duration)var(--ease-out-soft),box-shadow var(--duration)var(--ease-out-soft)}.survey-content,.survey-pill{grid-area:1/1}.survey-content{width:min(var(--card-max-width,400px),calc(100vw - 32px));opacity:1;visibility:visible;height:auto;transition:opacity var(--duration)var(--ease-out-soft),visibility 0s,width var(--duration-fast)var(--ease-out),height var(--duration-fast)var(--ease-out);overflow:visible}.survey-container[data-minimized=true] .survey-content{opacity:0;visibility:hidden;pointer-events:none;width:0;height:0;transition:opacity var(--duration-fast)var(--ease-out-soft),visibility 0s var(--duration-fast),width 0s,height 0s;overflow:hidden}.survey-pill{color:var(--skyra-minimized-text);cursor:pointer;white-space:nowrap;opacity:0;visibility:hidden;width:0;height:0;transition:opacity var(--duration-fast)var(--ease-out-soft),visibility 0s var(--duration-fast),width 0s var(--duration-fast),height 0s var(--duration-fast);background:0 0;border:none;align-items:center;gap:8px;padding:8px;display:flex;overflow:hidden}.survey-container[data-minimized=true] .survey-pill{opacity:1;visibility:visible;width:auto;height:auto;transition:opacity var(--duration)var(--ease-out-soft),visibility 0s,width 0s,height 0s;overflow:visible}.survey-pill:hover{background-color:#ffffff1a}.survey-pill:focus-visible{outline:var(--skyra-authored-focus-outline,2px solid var(--skyra-bg-color));outline-offset:var(--skyra-authored-focus-ring-offset,2px)}@media(prefers-reduced-motion:reduce){.survey-container,.survey-content,.survey-pill{transition-duration:.01ms!important}.survey-content-enter,.survey-enter-up,.survey-enter-down,.survey-shake{animation:none!important}}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-content{syntax:"*";inherits:false;initial-value:""}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}`,
		FR =
			":host{background:transparent;--skyra-action-text-color: #f5f7fa}.survey-inline-surface{box-sizing:border-box;background:var(--skyra-authored-bg-color, transparent);padding:var(--skyra-authored-inline-padding, 0);border:var(--skyra-authored-container-border, 0 solid transparent);border-radius:var(--skyra-radius-lg, 10px);box-shadow:var(--skyra-authored-shadow-md, none)}",
		HR =
			"@layer components{@media(prefers-color-scheme:dark){:host{--skyra-bg-color: #00173a;--skyra-text-color: white;--skyra-interface-color: white;--skyra-action-color: white;--skyra-secondary-color: #3d4e5f;--skyra-link-color: #d7f0fe;--skyra-error-color: #ff5555;--skyra-warning-color: #feb570;--skyra-z-index: 2147483647}}}";
	function VR({
		cardKey: e,
		inline: t = !1,
		flow: r = !1,
		minimized: n = !1,
		children: o,
		size: i = "Regular",
		themeOverrides: s,
		theme: a,
		themeMode: l,
		...u
	}) {
		const d = wr(),
			c = u.position ?? "BottomLeft",
			f = Ot(!0),
			p = Mb(
				r ? `${e}-${n}` : e,
				n
					? ".survey-pill"
					: r
						? '[part="heading"]'
						: "[data-card-focus-target]",
				r,
			);
		Ug(() => {
			f.value = !1;
		});
		const h = Nr(() => {
				const y = a ?? (r ? Os[0] : void 0);
				return y
					? ru(y, { themeMode: l ?? "Auto", selector: ":host", authored: !!a })
					: null;
			}, [a, l, r]),
			m = {
				TopLeft: "top-0 right-auto",
				TopRight: "top-0 left-auto items-end",
				BottomLeft: "bottom-0 right-auto",
				BottomRight: "bottom-0 left-auto items-end",
				BottomCenter: "bottom-[env(safe-area-inset-bottom)] items-center",
				CenteredModal: "",
			},
			g = {
				TopLeft: "survey-enter-down",
				TopRight: "survey-enter-down",
				BottomLeft: "survey-enter-up",
				BottomRight: "survey-enter-up",
				BottomCenter: "survey-enter-up",
				CenteredModal: "",
			};
		return _(Tt, {
			children: [
				_("style", { children: [UR, t ? FR : HR] }),
				_("style", { children: um({ themeMode: l ?? "Auto" }) }),
				h && _("style", { children: h }),
				_("style", {
					children: su(s, { selector: ":host", themeMode: l ?? "Auto" }),
				}),
				r && _("style", { children: Ob }),
				_(
					"aside",
					{
						ref: p,
						"data-nosnippet": !0,
						part: "wrapper",
						"data-position": c,
						"data-flow": r || void 0,
						className: `
          ${
						t === !1 &&
						!r &&
						`
            fixed inset-x-0 flex flex-col
            m-2 md:m-4
            z-wrapper
            ${c ? m[c] : ""}
          `
					}
          font-body
          ${d.value ? "" : "survey-shake"}
          ${f.value ? g[c] : ""}
        `,
						children: o,
					},
					"skyra-wrapper",
				),
			],
		});
	}
	function ZR({
		card: e,
		capture: t,
		finalCard: r,
		firstCard: n,
		sessionId: o,
		size: i,
		storedValue: s,
		survey: a,
	}) {
		const l = Ve(t, (d) => d.context.language),
			u = Ve(t, (d) => d.matches({ Running: "Minimized" }));
		return _(VR, {
			cardKey: e.id,
			size: i,
			inline: a.renderType === "Inline",
			flow: a.renderType === "App",
			minimized: u,
			position: a.surveyPosition,
			themeOverrides: a.themeOverrides,
			theme: a.theme,
			themeMode: a.themeMode,
			children: _(
				BR,
				{
					card: e,
					sessionId: o,
					storedValue: s,
					close: () => t.send({ type: "reject" }),
					minimize: () => t.send({ type: "minimize" }),
					maximize: () => t.send({ type: "maximize" }),
					next: (d, c) => {
						t.send({ type: "submit", cardId: e.id, key: c, value: d });
					},
					prev: () => {
						t.send({ type: "goBack" });
					},
					survey: a,
					firstCard: n,
					finalCard: r,
				},
				`${e.id}-${l}`,
			),
		});
	}
	function qR(e, t) {
		var n, o, i, s, a, l, u, d, c;
		const r = he(e.id);
		switch (e.type) {
			case "InputCard":
			case "CardSortingCard":
			case "RecruitmentCard":
				return (n = t.values) == null ? void 0 : n[e.id];
			case "LikertCard":
				return (i = (o = t.variables) == null ? void 0 : o.scales) == null
					? void 0
					: i[r];
			case "MultiSelectCard":
				return (a = (s = t.variables) == null ? void 0 : s.multiSelect) == null
					? void 0
					: a[r];
			case "SingleSelectCard":
				return (u = (l = t.variables) == null ? void 0 : l.singleSelect) == null
					? void 0
					: u[r];
			case "SegmentCard":
				return t.variables.segmentsByCard
					? t.variables.segmentsByCard[r]
					: (d = t.variables.segments) == null
						? void 0
						: d[he(e.segment.id)];
			case "TopTaskCard":
				return t.variables.tasks ? t.variables.tasks[r] : t.variables.task;
			case "CompletionCard":
				return (c = t.variables) == null ? void 0 : c.completion;
			default:
				return;
		}
	}
	function Hb({ capture: e, api: t, variables: r }) {
		const n = Ve(e, (l) => l),
			{ survey: o, sessionId: i, state: s } = n.context;
		return !n.matches("Running") || !i
			? null
			: _(ZA, {
					api: t,
					survey: o,
					variables: r,
					state: s,
					captureMachine: e,
					children: _(WR, { capture: e, api: t }),
				});
	}
	function WR({ capture: e, api: t }) {
		const r = aa(),
			n = qu(),
			{ state: o, sessionId: i } = Ve(n, (d) => d.context),
			s =
				o.currentCard === void 0
					? 0
					: r.cards.findIndex((d) => d.order === o.currentCard),
			a = r.cards[s];
		if (!a) return null;
		const l = {
			card: a,
			capture: e,
			sessionId: i,
			survey: r,
			firstCard: s === 0,
			finalCard: s === r.cards.length - 1,
			storedValue: qR(a, o),
		};
		return ((t == null
			? void 0
			: t.getRendererVariant(r.fullSlug, r.rendererVariant ?? "classic")) ??
			r.rendererVariant) === "beta"
			? _(yR, { ...l })
			: _(ZR, {
					...l,
					size:
						a.type === "LikertCard" && a.likertScale.likertItems.length >= 5
							? "Large"
							: "Regular",
				});
	}
	const KR = ae().min(1).max(3),
		Vb = Hs.max(128).regex(/^[a-zA-Z0-9_-]+$/),
		JR = v()
			.max(256)
			.regex(/^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_-]+$/),
		wn = v().regex(/^[a-zA-Z0-9]{1,22}$/),
		va = ye(wn, wn).nullable().optional(),
		GR = I({
			task: wn.nullable().optional(),
			tasks: va,
			taskRuleMode: Cu.optional(),
			segments: va,
			segmentsByCard: ye(wn, wn).optional(),
			scales: va,
			singleSelect: va,
			multiSelect: ye(wn, F(wn).max(500)).nullable().optional(),
			completion: B().nullable().optional(),
			recruited: B().nullable().optional(),
		}).strict(),
		Zb = I({
			currentCard: ae().int().min(0),
			history: F(ae().int().min(0)).max(1e3),
			variables: GR,
		}).strict();
	I({
		version: U(1),
		slug: JR,
		surveyId: D(),
		revision: ae().int().min(0),
		visitorId: Hn(),
		sessionId: Vb,
		sessionInitialized: B().optional(),
		updatedAt: ae().int().nonnegative(),
		expiresAt: ae().int().nonnegative(),
		skyraState: I({
			state: Y(["Capture", "Completed", "Rejected"]),
			language: v().max(35),
		}).strict(),
		progress: Zb,
	}).strict(),
		I({
			version: U(1),
			visitorId: Hn(),
			sessionId: Vb,
			language: v().min(2).max(35).optional(),
			device: Y(["mobile", "tablet", "desktop"]).default("mobile"),
			textScale: KR.optional(),
			traits: ye(v().max(128), v().max(512)).optional(),
			savedState: Is().optional(),
		}).strict();
	function YR(e) {
		const { traits: t, ...r } = e.variables;
		return Zb.parse({
			currentCard: e.currentCard,
			history: e.history,
			variables: r,
		});
	}
	const qb = $u.omit({ values: !0 }),
		XR = I({
			visitorId: Hn(),
			lastCompleted: I({ sessionId: Hn(), at: ae() }).optional(),
			active: I({
				surveyId: D(),
				revision: ae(),
				sessionId: Hn(),
				updatedAt: ae(),
				language: v(),
				progress: qb,
			}).optional(),
		}),
		QR = 7200 * 1e3;
	function eO(e, t) {
		const r = () => {
				var o;
				if (t())
					try {
						return Hn().safeParse(
							(o = Pu(e).loadSkyraState()) == null ? void 0 : o._id,
						).data;
					} catch {}
			},
			n = r();
		return n ? { visitorId: n, storage: e, canWrite: () => r() === n } : void 0;
	}
	function tO(e, t, r, n) {
		const o = `skyra.manual.${t.replace("/", ".")}`;
		let i = { visitorId: r };
		try {
			const a = XR.safeParse(JSON.parse(e.getItem(o) ?? "null"));
			a.success && a.data.visitorId === r && (i = a.data);
		} catch {}
		const s = () => {
			if (n())
				try {
					const a = JSON.stringify(i),
						l = encodeURIComponent(a).length + o.length <= 3800;
					e.setItem(
						o,
						l
							? a
							: JSON.stringify({
									visitorId: r,
									lastCompleted: i.lastCompleted,
								}),
					);
				} catch {}
		};
		return {
			active:
				i.active && i.active.updatedAt + QR > Date.now() ? i.active : void 0,
			save(a, l, u, d) {
				var c;
				try {
					const f = qb.parse({ ...YR(d), state: "ShowCard" });
					if (
						((c = i.active) == null ? void 0 : c.sessionId) === l &&
						i.active.language === u &&
						JSON.stringify(i.active.progress) === JSON.stringify(f)
					)
						return;
					(i.active = {
						surveyId: a.id,
						revision: a.revision,
						sessionId: l,
						updatedAt: Date.now(),
						language: u,
						progress: f,
					}),
						s();
				} catch {}
			},
			finish(a, l) {
				l && (i.lastCompleted = { sessionId: a, at: Date.now() }),
					(i.active = void 0),
					s();
			},
		};
	}
	const rO =
			"dialog:modal{box-sizing:border-box;margin:auto;width:min(704px,calc(100% - 32px));max-height:calc(100dvh - 32px);max-height:calc(100dvh - max(32px,env(safe-area-inset-top) + env(safe-area-inset-bottom)));padding:0;border:0;border-radius:var(--skyra-card-radius, 16px);background:var(--skyra-bg-color, Canvas);color:var(--skyra-text-color, CanvasText);overscroll-behavior:contain}dialog::backdrop{background:#0f191785}@media(prefers-reduced-motion:no-preference){dialog::backdrop{animation:skyra-backdrop-in .18s ease-out}}@keyframes skyra-backdrop-in{0%{opacity:0}to{opacity:1}}[data-from-button] [part=wrapper]:is(.survey-enter-up,.survey-enter-down,.beta-enter-up,.beta-enter-down){animation:none}dialog [part=wrapper][data-position=CenteredModal]{display:block;position:static;margin:0;pointer-events:auto;animation:none}dialog .survey-content,dialog .beta-transition-container{width:100%}dialog [data-wide=true] .beta-transition-content{max-block-size:none;overflow:visible}",
		mc = {
			en: [
				"Opening survey…",
				"Cancel",
				"Could not open the survey. Check your connection.",
				"Try again",
				"Survey unavailable.",
				"Close",
			],
			no: [
				"Åpner undersøkelsen…",
				"Avbryt",
				"Kunne ikke åpne undersøkelsen. Sjekk tilkoblingen.",
				"Prøv igjen",
				"Undersøkelsen er ikke tilgjengelig.",
				"Lukk",
			],
			sv: [
				"Öppnar enkäten…",
				"Avbryt",
				"Kunde inte öppna enkäten. Kontrollera anslutningen.",
				"Försök igen",
				"Enkäten är inte tillgänglig.",
				"Stäng",
			],
			da: [
				"Åbner undersøgelsen…",
				"Annuller",
				"Kunne ikke åbne undersøgelsen. Tjek forbindelsen.",
				"Prøv igen",
				"Undersøgelsen er ikke tilgængelig.",
				"Luk",
			],
		};
	function nO(e, t, r) {
		const n = (e || document.documentElement.lang || navigator.language).split(
				"-",
			)[0],
			[o, i, s, a, l, u] =
				n === "nb" || n === "nn" || n === "no"
					? mc.no
					: n === "sv" || n === "da"
						? mc[n]
						: mc.en,
			d = document.createElement("div"),
			c = d.attachShadow({ mode: "open" }),
			f = document.createElement("style");
		(f.textContent = `:host{all:initial;position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:2147483647;
    display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;box-shadow:0 3px 28px #0003;
    color:#102344;background:white;font:15px/1.4 system-ui;width:max-content;max-width:85vw;flex-wrap:wrap}
    button{font:inherit;color:inherit;background:transparent;text-decoration:underline;border:none;cursor:pointer;min-height:36px}`),
			(f.textContent += `
    .loading::before {content:'';display:inline-block;vertical-align:middle;margin-right:8px;
      width:14px;height:14px;border-radius:50%;border:2px solid;border-right-color:transparent}
    @media(prefers-reduced-motion:no-preference){.loading::before{animation:spin .8s linear infinite}}
    @keyframes spin {to {transform:rotate(360deg)}}`);
		const p = document.createElement("span");
		p.setAttribute("role", "status");
		const h = (b, w) => {
				const k = document.createElement("button");
				return (k.textContent = b), (k.onclick = w), k;
			},
			m = r == null ? void 0 : r.getAttribute("aria-busy");
		r == null || r.setAttribute("aria-busy", "true");
		const g = setTimeout(() => {
			const b = h(i, t);
			c.append(f, p, b),
				document.body.append(d),
				(p.className = "loading"),
				(p.textContent = o),
				b.focus({ preventScroll: !0 });
		}, 200);
		function y() {
			clearTimeout(g),
				d.remove(),
				m == null
					? r == null || r.removeAttribute("aria-busy")
					: r == null || r.setAttribute("aria-busy", m);
		}
		return {
			clear: y,
			error(b) {
				const w = () => {
						y(), r == null || r.focus({ preventScroll: !0 });
					},
					k = h(u, w);
				c.replaceChildren(f, p),
					(p.className = ""),
					b &&
						c.append(
							h(a, () => {
								w(), b();
							}),
						),
					c.append(k),
					document.body.append(d),
					(p.textContent = b ? s : l),
					k.focus({ preventScroll: !0 });
			},
		};
	}
	const oO = { getItem: () => null, setItem() {}, removeItem() {} },
		gc = ye(v().min(1).max(128), v().max(1024)).refine(
			(e) => Object.keys(e).length <= 100,
		),
		iO = I({ position: qs.optional(), traits: gc.optional() }),
		sO = I({ survey: ro });
	function Ze(e) {
		return Object.assign(new Error(`Skyra could not open the survey (${e}).`), {
			name: "ManualSurveyError",
			code: e,
		});
	}
	class Wb {
		open(t, r, n) {
			var p, h;
			if (!/^[a-z0-9_-]+\/[a-z0-9_-][a-z0-9_.-]*$/i.test(t))
				return Promise.reject(Ze("invalid_options"));
			if (n.automaticOpen) return Promise.reject(Ze("already_open"));
			if (this.launch)
				return this.launch.slug === t
					? this.launch.opened
					: Promise.reject(Ze("already_open"));
			const o = iO.safeParse(r ?? {});
			if (!o.success) return Promise.reject(Ze("invalid_options"));
			const i = gc.safeParse({ ...n.traits, ...o.data.traits });
			if (!i.success) return Promise.reject(Ze("invalid_options"));
			const s = new AbortController(),
				a =
					(r == null ? void 0 : r.trigger) ??
					(document.activeElement instanceof HTMLElement
						? document.activeElement
						: void 0),
				l = a && a !== document.body ? fT(a) : void 0;
			(p = this.clearError) == null || p.call(this), (this.clearError = void 0);
			const u = nO(n.language, () => this.close(), a),
				d = setTimeout(() => s.abort(Ze("load_failed")), 15e3);
			(h = n.visibility) == null || h.call(n, !0);
			const c =
					r != null && r.originOnly ? { ...n, url: window.location.origin } : n,
				f = this.present(t, o.data.position, i.data, c, a, s.signal, l)
					.finally(() => {
						clearTimeout(d), u.clear();
					})
					.catch((m) => {
						var y, b;
						const g = s.signal.aborted
							? s.signal.reason
							: m instanceof Error && m.name === "ManualSurveyError"
								? m
								: Ze("load_failed");
						throw (
							(((y = this.launch) == null ? void 0 : y.abort) === s &&
								((this.launch = void 0),
								(b = n.visibility) == null || b.call(n, !1),
								(r == null ? void 0 : r.showErrors) !== !1 &&
									g.code !== "cancelled" &&
									((a == null
										? void 0
										: a.dispatchEvent(
												new CustomEvent("skyra-open-error", {
													bubbles: !0,
													composed: !0,
													cancelable: !0,
													detail: { slug: t, code: g.code },
												}),
											)) ??
										!0) &&
									((this.clearError = u.clear),
									u.error(
										g.code === "load_failed"
											? () => {
													var k;
													(
														((k = n.retry) == null ? void 0 : k.call(n)) ??
														this.open(t, r, n)
													).catch(() => {});
												}
											: void 0,
									))),
							g.code === "cancelled" &&
								(a == null || a.focus({ preventScroll: !0 })),
							g)
						);
					});
			return (
				(this.launch = { slug: t, abort: s, opened: f, release: n.visibility }),
				f
			);
		}
		close() {
			var r, n;
			(r = this.clearError) == null || r.call(this), (this.clearError = void 0);
			const t = this.launch;
			t &&
				(t.reject
					? t.reject()
					: ((this.launch = void 0),
						t.abort.abort(Ze("cancelled")),
						(n = t.release) == null || n.call(t, !1)));
		}
		async present(t, r, n, o, i, s, a) {
			var V, J, ie, W, ee, le;
			const l = await (o.previewSurvey ?? aO(o.apiHost, t, s));
			if (
				(s.throwIfAborted(),
				l.fullSlug !== t ||
					l.renderType !== "Popup" ||
					l.popupTrigger !== "Manual" ||
					!l.cards.length)
			)
				throw Ze("unavailable");
			const u = {
					...l,
					surveyPosition: r ?? l.surveyPosition ?? "CenteredModal",
					rendererVariant: o.resolveRenderer(l.rendererVariant ?? "classic"),
				},
				d =
					o.previewSurvey || (V = o.sessionStorage) == null
						? void 0
						: V.call(o),
				c =
					(d == null ? void 0 : d.visitorId) ??
					this.visitorId ??
					(this.visitorId = Pe()),
				f = d && tO(d.storage, t, c, d.canWrite),
				p = f == null ? void 0 : f.active,
				h = on(),
				m = yr({
					explicitLanguage: o.language,
					savedLanguage: p == null ? void 0 : p.language,
					htmlLang: document.documentElement.lang,
					browserLanguage: h,
					surveyDefault: ((J = u.language) == null ? void 0 : J.code) ?? "en",
					enabledLanguages: ai(u),
				}),
				g = { traits: n, language: m, locale: h, device: ht() },
				y = u.cards,
				b = y.findIndex(
					(ne) => ne.order === (p == null ? void 0 : p.progress.currentCard),
				),
				w =
					p &&
					p.surveyId === u.id &&
					p.revision === u.revision &&
					b >= 0 &&
					((W = an(
						y,
						Gt.parse({
							...p.progress,
							currentCard: (ie = y[b - 1]) == null ? void 0 : ie.order,
						}),
						g,
					)) == null
						? void 0
						: W.order) === p.progress.currentCard
						? p
						: void 0,
				k = w ? y[b] : Bu(y, Gt.parse({}), g);
			if (!k) throw Ze("unavailable");
			const x = (w == null ? void 0 : w.sessionId) ?? Pe(),
				L = { survey: u.id, visitor: c, session: x, url: o.url };
			if (!o.previewSurvey && !w) {
				const ne = wm.parse({
					...L,
					submissionId: Pe(),
					event: "SessionInit",
					widgetVersion: Qo,
					ua: navigator.userAgent,
					screenSize: [screen.width, screen.height],
					pixelRatio: devicePixelRatio,
					connection: "unknown",
					languageCode: m,
					traits: n,
					launchMode: "Manual",
				});
				if (!(await yc(o.apiHost, ne, { signal: s }))) throw Ze("load_failed");
			} else
				!o.previewSurvey &&
					Object.keys(n).length &&
					(await yc(
						o.apiHost,
						{ ...L, event: "SessionTraits", traits: n },
						{ signal: s },
					).catch(() => !1));
			s.throwIfAborted();
			const A = vt(o.previewSurvey ? Cg : Qs, {
					input: {
						...g,
						survey: u,
						visitorId: c,
						sessionId: x,
						apiHost: o.apiHost,
						url: o.url,
						cookieConsent: !1,
						cookieStorage: oO,
						state: (w == null ? void 0 : w.progress) ?? {
							state: "ShowCard",
							currentCard: k.order,
						},
					},
				}),
				N = document.createElement("div");
			N.setAttribute("data-skyra-manual-popup", "");
			const C = N.attachShadow({ mode: "open" }),
				$ = document.createElement("style");
			$.textContent = rO;
			const S = document.createElement("div"),
				z =
					u.surveyPosition === "CenteredModal"
						? document.createElement("dialog")
						: void 0;
			z && (z.setAttribute("aria-label", u.name), z.append(S)),
				C.append($, z ?? S);
			const j = () => A.send({ type: "reject" });
			z == null ||
				z.addEventListener("cancel", (ne) => {
					ne.preventDefault(), j();
				});
			const te = () => {
				var ne, fe;
				z != null && z.open && z.close(),
					Cn(null, S),
					N.remove(),
					A.stop(),
					((ne = this.launch) == null ? void 0 : ne.abort.signal) === s &&
						((this.launch = void 0),
						(fe = o.visibility) == null || fe.call(o, !1)),
					i == null || i.focus({ preventScroll: !0 });
			};
			A.on("cardSaved", o.emit);
			let re = !1;
			const E = () => {
				if (re || ((re = !0), o.previewSurvey)) return;
				f == null || f.finish(x, !0);
				const ne = km.parse({
						...L,
						event: "ManualSessionComplete",
						submissionId: Pe(),
					}),
					fe = () => yc(o.apiHost, ne, { keepalive: !0 }).catch(() => !1);
				fe().then((Q) => {
					if (!Q) return fe();
				});
			};
			A.subscribe({
				next: (ne) => {
					var fe, Q;
					if (
						((ne.hasTag("acceptedCompletion") ||
							((fe = ne.output) == null ? void 0 : fe.type) === "completed") &&
							E(),
						!((Q = ne.output) != null && Q.type))
					) {
						re ||
							f == null ||
							f.save(u, x, ne.context.language, ne.context.state);
						return;
					}
					re || f == null || f.finish(x, !1),
						te(),
						o.emit({
							type:
								ne.output.type === "completed"
									? "surveyCompleted"
									: "surveyRejected",
							slug: t,
						});
				},
				error: te,
			});
			try {
				if ((A.start(), A.getSnapshot().status !== "active"))
					throw Ze("load_failed");
				document.body.append(N),
					Cn(_(Hb, { capture: A }), S),
					z
						? ((ee = S.querySelector('[part="wrapper"][role="dialog"]')) ==
								null || ee.setAttribute("role", "group"),
							z.showModal())
						: (le = S.querySelector(
								'[data-card-focus-target], [part="wrapper"]',
							)) == null || le.focus({ preventScroll: !0 });
				const ne =
					z ?? S.querySelector(".survey-container, .beta-transition-container");
				ne && a && (S.setAttribute("data-from-button", ""), hT(ne, a)),
					this.launch && (this.launch.reject = j),
					o.emit({ type: "surveyStarted", slug: t });
			} catch (ne) {
				throw (te(), ne);
			}
		}
	}
	async function aO(e, t, r) {
		const n = await fetch(`${e}/survey/manual/${t}?${Wl()}`, {
			credentials: "omit",
			signal: r,
		});
		if (n.status === 404 || n.status === 403) throw Ze("unavailable");
		if (!n.ok) throw Ze("load_failed");
		const o = sO.safeParse(await n.json());
		if (!o.success) throw Ze("load_failed");
		return o.data.survey;
	}
	async function yc(e, t, r) {
		const n = await fetch(`${e}/response`, {
			...r,
			method: "POST",
			headers: { "Content-Type": "application/json" },
			credentials: "omit",
			body: JSON.stringify(t),
		});
		return n.ok && I({ success: U(!0) }).safeParse(await n.json()).success;
	}
	function lO(e) {
		document.addEventListener("click", (t) => {
			if (
				t.defaultPrevented ||
				t.button !== 0 ||
				t.altKey ||
				t.ctrlKey ||
				t.metaKey ||
				t.shiftKey
			)
				return;
			const r = t
				.composedPath()
				.find(
					(a) => a instanceof HTMLElement && a.hasAttribute("data-skyra-open"),
				);
			if (!r || r.matches(':disabled, [aria-disabled="true"]')) return;
			t.preventDefault();
			const n = r.getAttribute("data-skyra-open"),
				o = (a) => {
					r.dispatchEvent(
						new CustomEvent("skyra-open-error", {
							bubbles: !0,
							composed: !0,
							detail: { slug: n, code: a.code },
						}),
					);
				};
			let i;
			try {
				const a = r.getAttribute("data-skyra-traits");
				a !== null && (i = gc.parse(JSON.parse(a)));
			} catch {
				o(Ze("invalid_options"));
				return;
			}
			const s = r.getAttribute("data-skyra-position");
			e(n, { trigger: r, position: s ?? void 0, traits: i }).catch((a) => {
				(a.code === "invalid_options" || a.code === "already_open") && o(a);
			});
		});
	}
	function uO(e, t, r) {
		if (
			(e.expires && e.expires <= Date.now()) ||
			(r === "mobile" && e.feedbackButton.mobile === "hidden")
		)
			return !1;
		try {
			return ui({
				...e,
				urlString: t,
				device: r,
				surveyStarted: !1,
				isInline: !1,
			});
		} catch {
			return !1;
		}
	}
	function Kb(e, t, r, n = 0) {
		const { x: o, y: i } = mT(
			t,
			r,
			window.innerWidth - e.offsetWidth,
			window.innerHeight - e.offsetHeight,
			n,
		);
		return (
			(e.style[t.side] = `${o}px`),
			(e.style.bottom = `calc(${i}px + env(safe-area-inset-bottom, 0px))`),
			i + e.offsetHeight + 8
		);
	}
	function cO(e, t, r) {
		const n = new Map(),
			o = new WeakSet();
		let i = ht(),
			s;
		function a() {
			const d = { left: 0, right: 0 };
			for (const [c, f] of n) {
				const { side: p } = c.feedbackButton;
				d[p] = Kb(f, c.feedbackButton, i === "mobile", d[p]);
			}
		}
		const l = typeof ResizeObserver > "u" ? void 0 : new ResizeObserver(a);
		function u() {
			var m, g, y, b, w;
			if (!document.body) return;
			const d = e();
			if (
				!(
					(g = (m = d.organisation) == null ? void 0 : m.feedbackButtons) !=
						null && g.length
				) &&
				!n.size
			)
				return;
			const c = ht(),
				p = (
					((y = d.organisation) == null ? void 0 : y.feedbackButtons) ?? []
				).filter((k) => !o.has(k) && !so(d.traits) && uO(k, d.url, c));
			clearTimeout(s);
			let h = 1 / 0;
			for (const [k, x] of n)
				(c === i && p.includes(k)) ||
					(l == null || l.unobserve(x), x.remove(), n.delete(k));
			i = c;
			for (const k of p) {
				if (((h = Math.min(h, k.expires ?? 1 / 0)), !n.has(k))) {
					const x = yr({
							explicitLanguage: r(k.fullSlug),
							htmlLang: document.documentElement.lang,
							browserLanguage: navigator.language,
							surveyDefault: k.language,
							enabledLanguages: [k.language, ...k.tr.map((C) => C.code)],
						}),
						L =
							((b = k.tr.find((C) => C.code === x)) == null
								? void 0
								: b["@textLauncher"]) ||
							k.textLauncher ||
							((w = Sm[x]) == null ? void 0 : w.survey.textLauncher) ||
							"Give feedback",
						{ host: A, button: N } = hm(
							k.feedbackButton,
							k,
							i === "mobile",
							L,
							Ku,
						);
					(N.onclick = () => {
						t(k.fullSlug, N).catch((C) => {
							C instanceof Error &&
								"code" in C &&
								C.code === "unavailable" &&
								(o.add(k), u());
						});
					}),
						n.set(k, A),
						document.body.append(A),
						l == null || l.observe(A);
				}
				n.get(k).style.display =
					d.popupCapture || d.manualActive || d.popupHidden ? "none" : "block";
			}
			a(),
				Number.isFinite(h) &&
					(s = setTimeout(
						u,
						Math.min(2147483647, Math.max(1, h - Date.now())),
					));
		}
		return (
			window.addEventListener("resize", u),
			document.addEventListener("DOMContentLoaded", u),
			{
				update: u,
				stop() {
					clearTimeout(s),
						window.removeEventListener("resize", u),
						document.removeEventListener("DOMContentLoaded", u),
						l == null || l.disconnect();
					for (const d of n.values()) d.remove();
				},
			}
		);
	}
	function dO(e, t) {
		var c, f, p, h;
		const r = ro.extend({ feedbackButton: Rs.optional() }).parse(t);
		if (r.fullSlug !== e || r.popupTrigger !== "Manual")
			throw new Error("Invalid button preview");
		const n = r.feedbackButton ?? xz,
			o = yr({
				browserLanguage: navigator.language,
				surveyDefault: ((c = r.language) == null ? void 0 : c.code) ?? "en",
				enabledLanguages: ai(r),
			}),
			i =
				((p = (f = r.tr) == null ? void 0 : f.find((m) => m.code === o)) == null
					? void 0
					: p["@textLauncher"]) ||
				r.textLauncher ||
				((h = Sm[o]) == null ? void 0 : h.survey.textLauncher) ||
				"Give feedback",
			s = new Wb();
		let a = !1,
			l,
			u;
		const d = () => {
			const m = ht() === "mobile";
			if (!l || u !== m) {
				l == null || l.host.remove(), (u = m), (l = hm(n, r, m, i, Ku));
				const { host: y, button: b } = l;
				document.body.append(y),
					(b.onclick = () => {
						s.open(
							e,
							{ trigger: b },
							{
								previewSurvey: r,
								language: o,
								apiHost: "",
								url: location.href,
								resolveRenderer: (w) => w,
								emit: () => {},
								visibility: (w) => {
									(a = w), d();
								},
							},
						).catch(() => {});
					});
			}
			const g = m && n.mobile === "hidden";
			(l.host.style.display = a || g ? "none" : "block"),
				!a && !g && Kb(l.host, n, m);
		};
		d(), window.addEventListener("resize", d);
	}
	function vc(e) {
		if (Object.prototype.hasOwnProperty.call(e, "__esModule")) return e;
		var t = e.default;
		if (typeof t == "function") {
			var r = function n() {
				return this instanceof n
					? Reflect.construct(t, arguments, this.constructor)
					: t.apply(this, arguments);
			};
			r.prototype = t.prototype;
		} else r = {};
		return (
			Object.defineProperty(r, "__esModule", { value: !0 }),
			Object.keys(e).forEach(function (n) {
				var o = Object.getOwnPropertyDescriptor(e, n);
				Object.defineProperty(
					r,
					n,
					o.get
						? o
						: {
								enumerable: !0,
								get: function () {
									return e[n];
								},
							},
				);
			}),
			r
		);
	}
	var bc, Jb;
	function pO() {
		if (Jb) return bc;
		(Jb = 1),
			(bc = i),
			(i.default = i),
			(i.stable = u),
			(i.stableStringify = u);
		var e = "[...]",
			t = "[Circular]",
			r = [],
			n = [];
		function o() {
			return {
				depthLimit: Number.MAX_SAFE_INTEGER,
				edgesLimit: Number.MAX_SAFE_INTEGER,
			};
		}
		function i(f, p, h, m) {
			typeof m > "u" && (m = o()), a(f, "", 0, [], void 0, 0, m);
			var g;
			try {
				n.length === 0
					? (g = JSON.stringify(f, p, h))
					: (g = JSON.stringify(f, c(p), h));
			} catch {
				return JSON.stringify(
					"[unable to serialize, circular reference is too complex to analyze]",
				);
			} finally {
				for (; r.length !== 0; ) {
					var y = r.pop();
					y.length === 4
						? Object.defineProperty(y[0], y[1], y[3])
						: (y[0][y[1]] = y[2]);
				}
			}
			return g;
		}
		function s(f, p, h, m) {
			var g = Object.getOwnPropertyDescriptor(m, h);
			g.get !== void 0
				? g.configurable
					? (Object.defineProperty(m, h, { value: f }), r.push([m, h, p, g]))
					: n.push([p, h, f])
				: ((m[h] = f), r.push([m, h, p]));
		}
		function a(f, p, h, m, g, y, b) {
			y += 1;
			var w;
			if (typeof f == "object" && f !== null) {
				for (w = 0; w < m.length; w++)
					if (m[w] === f) {
						s(t, f, p, g);
						return;
					}
				if (typeof b.depthLimit < "u" && y > b.depthLimit) {
					s(e, f, p, g);
					return;
				}
				if (typeof b.edgesLimit < "u" && h + 1 > b.edgesLimit) {
					s(e, f, p, g);
					return;
				}
				if ((m.push(f), Array.isArray(f)))
					for (w = 0; w < f.length; w++) a(f[w], w, w, m, f, y, b);
				else {
					var k = Object.keys(f);
					for (w = 0; w < k.length; w++) {
						var x = k[w];
						a(f[x], x, w, m, f, y, b);
					}
				}
				m.pop();
			}
		}
		function l(f, p) {
			return f < p ? -1 : f > p ? 1 : 0;
		}
		function u(f, p, h, m) {
			typeof m > "u" && (m = o());
			var g = d(f, "", 0, [], void 0, 0, m) || f,
				y;
			try {
				n.length === 0
					? (y = JSON.stringify(g, p, h))
					: (y = JSON.stringify(g, c(p), h));
			} catch {
				return JSON.stringify(
					"[unable to serialize, circular reference is too complex to analyze]",
				);
			} finally {
				for (; r.length !== 0; ) {
					var b = r.pop();
					b.length === 4
						? Object.defineProperty(b[0], b[1], b[3])
						: (b[0][b[1]] = b[2]);
				}
			}
			return y;
		}
		function d(f, p, h, m, g, y, b) {
			y += 1;
			var w;
			if (typeof f == "object" && f !== null) {
				for (w = 0; w < m.length; w++)
					if (m[w] === f) {
						s(t, f, p, g);
						return;
					}
				try {
					if (typeof f.toJSON == "function") return;
				} catch {
					return;
				}
				if (typeof b.depthLimit < "u" && y > b.depthLimit) {
					s(e, f, p, g);
					return;
				}
				if (typeof b.edgesLimit < "u" && h + 1 > b.edgesLimit) {
					s(e, f, p, g);
					return;
				}
				if ((m.push(f), Array.isArray(f)))
					for (w = 0; w < f.length; w++) d(f[w], w, w, m, f, y, b);
				else {
					var k = {},
						x = Object.keys(f).sort(l);
					for (w = 0; w < x.length; w++) {
						var L = x[w];
						d(f[L], L, w, m, f, y, b), (k[L] = f[L]);
					}
					if (typeof g < "u") r.push([g, p, f]), (g[p] = k);
					else return k;
				}
				m.pop();
			}
		}
		function c(f) {
			return (
				(f =
					typeof f < "u"
						? f
						: function (p, h) {
								return h;
							}),
				function (p, h) {
					if (n.length > 0)
						for (var m = 0; m < n.length; m++) {
							var g = n[m];
							if (g[1] === p && g[0] === h) {
								(h = g[2]), n.splice(m, 1);
								break;
							}
						}
					return f.call(this, p, h);
				}
			);
		}
		return bc;
	}
	const Gb = vc(B0);
	var ba = { exports: {} },
		Yb;
	function Xb() {
		return (
			Yb ||
				((Yb = 1),
				(function (e, t) {
					const { hasOwnProperty: r } = Object.prototype,
						n = y();
					(n.configure = y),
						(n.stringify = n),
						(n.default = n),
						(t.stringify = n),
						(t.configure = y),
						(e.exports = n);
					const o = /[\u0000-\u001f\u0022\u005c\ud800-\udfff]/;
					function i(b) {
						return b.length < 5e3 && !o.test(b) ? `"${b}"` : JSON.stringify(b);
					}
					function s(b, w) {
						if (b.length > 200 || w) return b.sort(w);
						for (let k = 1; k < b.length; k++) {
							const x = b[k];
							let L = k;
							for (; L !== 0 && b[L - 1] > x; ) (b[L] = b[L - 1]), L--;
							b[L] = x;
						}
						return b;
					}
					const a = Object.getOwnPropertyDescriptor(
						Object.getPrototypeOf(Object.getPrototypeOf(new Int8Array())),
						Symbol.toStringTag,
					).get;
					function l(b) {
						return a.call(b) !== void 0 && b.length !== 0;
					}
					function u(b, w, k) {
						b.length < k && (k = b.length);
						const x = w === "," ? "" : " ";
						let L = `"0":${x}${b[0]}`;
						for (let A = 1; A < k; A++) L += `${w}"${A}":${x}${b[A]}`;
						return L;
					}
					function d(b) {
						if (r.call(b, "circularValue")) {
							const w = b.circularValue;
							if (typeof w == "string") return `"${w}"`;
							if (w == null) return w;
							if (w === Error || w === TypeError)
								return {
									toString() {
										throw new TypeError(
											"Converting circular structure to JSON",
										);
									},
								};
							throw new TypeError(
								'The "circularValue" argument must be of type string or the value null or undefined',
							);
						}
						return '"[Circular]"';
					}
					function c(b) {
						let w;
						if (
							r.call(b, "deterministic") &&
							((w = b.deterministic),
							typeof w != "boolean" && typeof w != "function")
						)
							throw new TypeError(
								'The "deterministic" argument must be of type boolean or comparator function',
							);
						return w === void 0 ? !0 : w;
					}
					function f(b, w) {
						let k;
						if (r.call(b, w) && ((k = b[w]), typeof k != "boolean"))
							throw new TypeError(
								`The "${w}" argument must be of type boolean`,
							);
						return k === void 0 ? !0 : k;
					}
					function p(b, w) {
						let k;
						if (r.call(b, w)) {
							if (((k = b[w]), typeof k != "number"))
								throw new TypeError(
									`The "${w}" argument must be of type number`,
								);
							if (!Number.isInteger(k))
								throw new TypeError(`The "${w}" argument must be an integer`);
							if (k < 1)
								throw new RangeError(`The "${w}" argument must be >= 1`);
						}
						return k === void 0 ? 1 / 0 : k;
					}
					function h(b) {
						return b === 1 ? "1 item" : `${b} items`;
					}
					function m(b) {
						const w = new Set();
						for (const k of b)
							(typeof k == "string" || typeof k == "number") &&
								w.add(String(k));
						return w;
					}
					function g(b) {
						if (r.call(b, "strict")) {
							const w = b.strict;
							if (typeof w != "boolean")
								throw new TypeError(
									'The "strict" argument must be of type boolean',
								);
							if (w)
								return (k) => {
									let x = `Object can not safely be stringified. Received type ${typeof k}`;
									throw (
										(typeof k != "function" && (x += ` (${k.toString()})`),
										new Error(x))
									);
								};
						}
					}
					function y(b) {
						b = { ...b };
						const w = g(b);
						w &&
							(b.bigint === void 0 && (b.bigint = !1),
							"circularValue" in b || (b.circularValue = Error));
						const k = d(b),
							x = f(b, "bigint"),
							L = c(b),
							A = typeof L == "function" ? L : void 0,
							N = p(b, "maximumDepth"),
							C = p(b, "maximumBreadth");
						function $(re, E, V, J, ie, W) {
							let ee = E[re];
							switch (
								(typeof ee == "object" &&
									ee !== null &&
									typeof ee.toJSON == "function" &&
									(ee = ee.toJSON(re)),
								(ee = J.call(E, re, ee)),
								typeof ee)
							) {
								case "string":
									return i(ee);
								case "object": {
									if (ee === null) return "null";
									if (V.indexOf(ee) !== -1) return k;
									let le = "",
										ne = ",";
									const fe = W;
									if (Array.isArray(ee)) {
										if (ee.length === 0) return "[]";
										if (N < V.length + 1) return '"[Array]"';
										V.push(ee),
											ie !== "" &&
												((W += ie),
												(le += `
${W}`),
												(ne = `,
${W}`));
										const H = Math.min(ee.length, C);
										let se = 0;
										for (; se < H - 1; se++) {
											const be = $(String(se), ee, V, J, ie, W);
											(le += be !== void 0 ? be : "null"), (le += ne);
										}
										const oe = $(String(se), ee, V, J, ie, W);
										if (
											((le += oe !== void 0 ? oe : "null"), ee.length - 1 > C)
										) {
											const be = ee.length - C - 1;
											le += `${ne}"... ${h(be)} not stringified"`;
										}
										return (
											ie !== "" &&
												(le += `
${fe}`),
											V.pop(),
											`[${le}]`
										);
									}
									let Q = Object.keys(ee);
									const P = Q.length;
									if (P === 0) return "{}";
									if (N < V.length + 1) return '"[Object]"';
									let O = "",
										G = "";
									ie !== "" &&
										((W += ie),
										(ne = `,
${W}`),
										(O = " "));
									const de = Math.min(P, C);
									L && !l(ee) && (Q = s(Q, A)), V.push(ee);
									for (let H = 0; H < de; H++) {
										const se = Q[H],
											oe = $(se, ee, V, J, ie, W);
										oe !== void 0 &&
											((le += `${G}${i(se)}:${O}${oe}`), (G = ne));
									}
									if (P > C) {
										const H = P - C;
										(le += `${G}"...":${O}"${h(H)} not stringified"`), (G = ne);
									}
									return (
										ie !== "" &&
											G.length > 1 &&
											(le = `
${W}${le}
${fe}`),
										V.pop(),
										`{${le}}`
									);
								}
								case "number":
									return isFinite(ee) ? String(ee) : w ? w(ee) : "null";
								case "boolean":
									return ee === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(ee);
								default:
									return w ? w(ee) : void 0;
							}
						}
						function S(re, E, V, J, ie, W) {
							switch (
								(typeof E == "object" &&
									E !== null &&
									typeof E.toJSON == "function" &&
									(E = E.toJSON(re)),
								typeof E)
							) {
								case "string":
									return i(E);
								case "object": {
									if (E === null) return "null";
									if (V.indexOf(E) !== -1) return k;
									const ee = W;
									let le = "",
										ne = ",";
									if (Array.isArray(E)) {
										if (E.length === 0) return "[]";
										if (N < V.length + 1) return '"[Array]"';
										V.push(E),
											ie !== "" &&
												((W += ie),
												(le += `
${W}`),
												(ne = `,
${W}`));
										const P = Math.min(E.length, C);
										let O = 0;
										for (; O < P - 1; O++) {
											const de = S(String(O), E[O], V, J, ie, W);
											(le += de !== void 0 ? de : "null"), (le += ne);
										}
										const G = S(String(O), E[O], V, J, ie, W);
										if (((le += G !== void 0 ? G : "null"), E.length - 1 > C)) {
											const de = E.length - C - 1;
											le += `${ne}"... ${h(de)} not stringified"`;
										}
										return (
											ie !== "" &&
												(le += `
${ee}`),
											V.pop(),
											`[${le}]`
										);
									}
									V.push(E);
									let fe = "";
									ie !== "" &&
										((W += ie),
										(ne = `,
${W}`),
										(fe = " "));
									let Q = "";
									for (const P of J) {
										const O = S(P, E[P], V, J, ie, W);
										O !== void 0 && ((le += `${Q}${i(P)}:${fe}${O}`), (Q = ne));
									}
									return (
										ie !== "" &&
											Q.length > 1 &&
											(le = `
${W}${le}
${ee}`),
										V.pop(),
										`{${le}}`
									);
								}
								case "number":
									return isFinite(E) ? String(E) : w ? w(E) : "null";
								case "boolean":
									return E === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(E);
								default:
									return w ? w(E) : void 0;
							}
						}
						function z(re, E, V, J, ie) {
							switch (typeof E) {
								case "string":
									return i(E);
								case "object": {
									if (E === null) return "null";
									if (typeof E.toJSON == "function") {
										if (((E = E.toJSON(re)), typeof E != "object"))
											return z(re, E, V, J, ie);
										if (E === null) return "null";
									}
									if (V.indexOf(E) !== -1) return k;
									const W = ie;
									if (Array.isArray(E)) {
										if (E.length === 0) return "[]";
										if (N < V.length + 1) return '"[Array]"';
										V.push(E), (ie += J);
										let O = `
${ie}`;
										const G = `,
${ie}`,
											de = Math.min(E.length, C);
										let H = 0;
										for (; H < de - 1; H++) {
											const oe = z(String(H), E[H], V, J, ie);
											(O += oe !== void 0 ? oe : "null"), (O += G);
										}
										const se = z(String(H), E[H], V, J, ie);
										if (
											((O += se !== void 0 ? se : "null"), E.length - 1 > C)
										) {
											const oe = E.length - C - 1;
											O += `${G}"... ${h(oe)} not stringified"`;
										}
										return (
											(O += `
${W}`),
											V.pop(),
											`[${O}]`
										);
									}
									let ee = Object.keys(E);
									const le = ee.length;
									if (le === 0) return "{}";
									if (N < V.length + 1) return '"[Object]"';
									ie += J;
									const ne = `,
${ie}`;
									let fe = "",
										Q = "",
										P = Math.min(le, C);
									l(E) &&
										((fe += u(E, ne, C)),
										(ee = ee.slice(E.length)),
										(P -= E.length),
										(Q = ne)),
										L && (ee = s(ee, A)),
										V.push(E);
									for (let O = 0; O < P; O++) {
										const G = ee[O],
											de = z(G, E[G], V, J, ie);
										de !== void 0 && ((fe += `${Q}${i(G)}: ${de}`), (Q = ne));
									}
									if (le > C) {
										const O = le - C;
										(fe += `${Q}"...": "${h(O)} not stringified"`), (Q = ne);
									}
									return (
										Q !== "" &&
											(fe = `
${ie}${fe}
${W}`),
										V.pop(),
										`{${fe}}`
									);
								}
								case "number":
									return isFinite(E) ? String(E) : w ? w(E) : "null";
								case "boolean":
									return E === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(E);
								default:
									return w ? w(E) : void 0;
							}
						}
						function j(re, E, V) {
							switch (typeof E) {
								case "string":
									return i(E);
								case "object": {
									if (E === null) return "null";
									if (typeof E.toJSON == "function") {
										if (((E = E.toJSON(re)), typeof E != "object"))
											return j(re, E, V);
										if (E === null) return "null";
									}
									if (V.indexOf(E) !== -1) return k;
									let J = "";
									const ie = E.length !== void 0;
									if (ie && Array.isArray(E)) {
										if (E.length === 0) return "[]";
										if (N < V.length + 1) return '"[Array]"';
										V.push(E);
										const fe = Math.min(E.length, C);
										let Q = 0;
										for (; Q < fe - 1; Q++) {
											const O = j(String(Q), E[Q], V);
											(J += O !== void 0 ? O : "null"), (J += ",");
										}
										const P = j(String(Q), E[Q], V);
										if (((J += P !== void 0 ? P : "null"), E.length - 1 > C)) {
											const O = E.length - C - 1;
											J += `,"... ${h(O)} not stringified"`;
										}
										return V.pop(), `[${J}]`;
									}
									let W = Object.keys(E);
									const ee = W.length;
									if (ee === 0) return "{}";
									if (N < V.length + 1) return '"[Object]"';
									let le = "",
										ne = Math.min(ee, C);
									ie &&
										l(E) &&
										((J += u(E, ",", C)),
										(W = W.slice(E.length)),
										(ne -= E.length),
										(le = ",")),
										L && (W = s(W, A)),
										V.push(E);
									for (let fe = 0; fe < ne; fe++) {
										const Q = W[fe],
											P = j(Q, E[Q], V);
										P !== void 0 && ((J += `${le}${i(Q)}:${P}`), (le = ","));
									}
									if (ee > C) {
										const fe = ee - C;
										J += `${le}"...":"${h(fe)} not stringified"`;
									}
									return V.pop(), `{${J}}`;
								}
								case "number":
									return isFinite(E) ? String(E) : w ? w(E) : "null";
								case "boolean":
									return E === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(E);
								default:
									return w ? w(E) : void 0;
							}
						}
						function te(re, E, V) {
							if (arguments.length > 1) {
								let J = "";
								if (
									(typeof V == "number"
										? (J = " ".repeat(Math.min(V, 10)))
										: typeof V == "string" && (J = V.slice(0, 10)),
									E != null)
								) {
									if (typeof E == "function")
										return $("", { "": re }, [], E, J, "");
									if (Array.isArray(E)) return S("", re, [], m(E), J, "");
								}
								if (J.length !== 0) return z("", re, [], J, "");
							}
							return j("", re, []);
						}
						return te;
					}
				})(ba, ba.exports)),
			ba.exports
		);
	}
	var wc, Qb;
	function fO() {
		var N;
		if (Qb) return wc;
		Qb = 1;
		var e = Object.defineProperty,
			t = Object.getOwnPropertyDescriptor,
			r = Object.getOwnPropertyNames,
			n = Object.prototype.hasOwnProperty,
			o = (C, $) => {
				for (var S in $) e(C, S, { get: $[S], enumerable: !0 });
			},
			i = (C, $, S, z) => {
				if (($ && typeof $ == "object") || typeof $ == "function")
					for (let j of r($))
						!n.call(C, j) &&
							j !== S &&
							e(C, j, {
								get: () => $[j],
								enumerable: !(z = t($, j)) || z.enumerable,
							});
				return C;
			},
			s = (C) => i(e({}, "__esModule", { value: !0 }), C),
			a = {};
		o(a, { WebSocket: () => b, default: () => L }),
			(wc = s(a)),
			(!globalThis.EventTarget || !globalThis.Event) &&
				console.error(`
  PartySocket requires a global 'EventTarget' class to be available!
  You can polyfill this global by adding this to your code before any partysocket imports: 
  
  \`\`\`
  import 'partysocket/event-target-polyfill';
  \`\`\`
  Please file an issue at https://github.com/partykit/partykit if you're still having trouble.
`);
		var l = class extends Event {
				constructor($, S) {
					super("error", S);
					K(this, "message");
					K(this, "error");
					(this.message = $.message), (this.error = $);
				}
			},
			u = class extends Event {
				constructor($ = 1e3, S = "", z) {
					super("close", z);
					K(this, "code");
					K(this, "reason");
					K(this, "wasClean", !0);
					(this.code = $), (this.reason = S);
				}
			},
			d = { Event, ErrorEvent: l, CloseEvent: u };
		function c(C, $) {
			if (!C) throw new Error($);
		}
		function f(C) {
			return new C.constructor(C.type, C);
		}
		function p(C) {
			return "data" in C
				? new MessageEvent(C.type, C)
				: "code" in C || "reason" in C
					? new u(C.code || 1999, C.reason || "unknown reason", C)
					: "error" in C
						? new l(C.error, C)
						: new Event(C.type, C);
		}
		var h =
				typeof process < "u" &&
				typeof ((N = process.versions) == null ? void 0 : N.node) < "u" &&
				typeof document > "u",
			m = h ? p : f,
			g = {
				maxReconnectionDelay: 1e4,
				minReconnectionDelay: 1e3 + Math.random() * 4e3,
				minUptime: 5e3,
				reconnectionDelayGrowFactor: 1.3,
				connectionTimeout: 4e3,
				maxRetries: 1 / 0,
				maxEnqueuedMessages: 1 / 0,
			},
			y = !1,
			b = class Sn extends EventTarget {
				constructor(S, z, j = {}) {
					super();
					K(this, "_ws");
					K(this, "_retryCount", -1);
					K(this, "_uptimeTimeout");
					K(this, "_connectTimeout");
					K(this, "_shouldReconnect", !0);
					K(this, "_connectLock", !1);
					K(this, "_binaryType", "blob");
					K(this, "_closeCalled", !1);
					K(this, "_messageQueue", []);
					K(this, "_debugLogger", console.log.bind(console));
					K(this, "_url");
					K(this, "_protocols");
					K(this, "_options");
					K(this, "onclose", null);
					K(this, "onerror", null);
					K(this, "onmessage", null);
					K(this, "onopen", null);
					K(this, "_handleOpen", (S) => {
						this._debug("open event");
						const { minUptime: z = g.minUptime } = this._options;
						clearTimeout(this._connectTimeout),
							(this._uptimeTimeout = setTimeout(() => this._acceptOpen(), z)),
							c(this._ws, "WebSocket is not defined"),
							(this._ws.binaryType = this._binaryType),
							this._messageQueue.forEach((j) => {
								var te;
								return (te = this._ws) == null ? void 0 : te.send(j);
							}),
							(this._messageQueue = []),
							this.onopen && this.onopen(S),
							this.dispatchEvent(m(S));
					});
					K(this, "_handleMessage", (S) => {
						this._debug("message event"),
							this.onmessage && this.onmessage(S),
							this.dispatchEvent(m(S));
					});
					K(this, "_handleError", (S) => {
						this._debug("error event", S.message),
							this._disconnect(
								void 0,
								S.message === "TIMEOUT" ? "timeout" : void 0,
							),
							this.onerror && this.onerror(S),
							this._debug("exec error listeners"),
							this.dispatchEvent(m(S)),
							this._connect();
					});
					K(this, "_handleClose", (S) => {
						this._debug("close event"),
							this._clearTimeouts(),
							this._shouldReconnect && this._connect(),
							this.onclose && this.onclose(S),
							this.dispatchEvent(m(S));
					});
					(this._url = S),
						(this._protocols = z),
						(this._options = j),
						this._options.startClosed && (this._shouldReconnect = !1),
						this._options.debugLogger &&
							(this._debugLogger = this._options.debugLogger),
						this._connect();
				}
				static get CONNECTING() {
					return 0;
				}
				static get OPEN() {
					return 1;
				}
				static get CLOSING() {
					return 2;
				}
				static get CLOSED() {
					return 3;
				}
				get CONNECTING() {
					return Sn.CONNECTING;
				}
				get OPEN() {
					return Sn.OPEN;
				}
				get CLOSING() {
					return Sn.CLOSING;
				}
				get CLOSED() {
					return Sn.CLOSED;
				}
				get binaryType() {
					return this._ws ? this._ws.binaryType : this._binaryType;
				}
				set binaryType(S) {
					(this._binaryType = S), this._ws && (this._ws.binaryType = S);
				}
				get retryCount() {
					return Math.max(this._retryCount, 0);
				}
				get bufferedAmount() {
					return (
						this._messageQueue.reduce(
							(z, j) => (
								typeof j == "string"
									? (z += j.length)
									: j instanceof Blob
										? (z += j.size)
										: (z += j.byteLength),
								z
							),
							0,
						) + (this._ws ? this._ws.bufferedAmount : 0)
					);
				}
				get extensions() {
					return this._ws ? this._ws.extensions : "";
				}
				get protocol() {
					return this._ws ? this._ws.protocol : "";
				}
				get readyState() {
					return this._ws
						? this._ws.readyState
						: this._options.startClosed
							? Sn.CLOSED
							: Sn.CONNECTING;
				}
				get url() {
					return this._ws ? this._ws.url : "";
				}
				get shouldReconnect() {
					return this._shouldReconnect;
				}
				close(S = 1e3, z) {
					if (
						((this._closeCalled = !0),
						(this._shouldReconnect = !1),
						this._clearTimeouts(),
						!this._ws)
					) {
						this._debug("close enqueued: no ws instance");
						return;
					}
					if (this._ws.readyState === this.CLOSED) {
						this._debug("close: already closed");
						return;
					}
					this._ws.close(S, z);
				}
				reconnect(S, z) {
					(this._shouldReconnect = !0),
						(this._closeCalled = !1),
						(this._retryCount = -1),
						!this._ws || this._ws.readyState === this.CLOSED
							? this._connect()
							: (this._disconnect(S, z), this._connect());
				}
				send(S) {
					if (this._ws && this._ws.readyState === this.OPEN)
						this._debug("send", S), this._ws.send(S);
					else {
						const { maxEnqueuedMessages: z = g.maxEnqueuedMessages } =
							this._options;
						this._messageQueue.length < z &&
							(this._debug("enqueue", S), this._messageQueue.push(S));
					}
				}
				_debug(...S) {
					this._options.debug && this._debugLogger("RWS>", ...S);
				}
				_getNextDelay() {
					const {
						reconnectionDelayGrowFactor: S = g.reconnectionDelayGrowFactor,
						minReconnectionDelay: z = g.minReconnectionDelay,
						maxReconnectionDelay: j = g.maxReconnectionDelay,
					} = this._options;
					let te = 0;
					return (
						this._retryCount > 0 &&
							((te = z * Math.pow(S, this._retryCount - 1)),
							te > j && (te = j)),
						this._debug("next delay", te),
						te
					);
				}
				_wait() {
					return new Promise((S) => {
						setTimeout(S, this._getNextDelay());
					});
				}
				_getNextProtocols(S) {
					if (!S) return Promise.resolve(null);
					if (typeof S == "string" || Array.isArray(S))
						return Promise.resolve(S);
					if (typeof S == "function") {
						const z = S();
						if (!z) return Promise.resolve(null);
						if (typeof z == "string" || Array.isArray(z))
							return Promise.resolve(z);
						if (z.then) return z;
					}
					throw Error("Invalid protocols");
				}
				_getNextUrl(S) {
					if (typeof S == "string") return Promise.resolve(S);
					if (typeof S == "function") {
						const z = S();
						if (typeof z == "string") return Promise.resolve(z);
						if (z.then) return z;
					}
					throw Error("Invalid URL");
				}
				_connect() {
					if (this._connectLock || !this._shouldReconnect) return;
					this._connectLock = !0;
					const {
						maxRetries: S = g.maxRetries,
						connectionTimeout: z = g.connectionTimeout,
					} = this._options;
					if (this._retryCount >= S) {
						this._debug("max retries reached", this._retryCount, ">=", S);
						return;
					}
					this._retryCount++,
						this._debug("connect", this._retryCount),
						this._removeListeners(),
						this._wait()
							.then(() =>
								Promise.all([
									this._getNextUrl(this._url),
									this._getNextProtocols(this._protocols || null),
								]),
							)
							.then(([j, te]) => {
								if (this._closeCalled) {
									this._connectLock = !1;
									return;
								}
								!this._options.WebSocket &&
									typeof WebSocket > "u" &&
									!y &&
									(console.error(`‼️ No WebSocket implementation available. You should define options.WebSocket. 

For example, if you're using node.js, run \`npm install ws\`, and then in your code:

import PartySocket from 'partysocket';
import WS from 'ws';

const partysocket = new PartySocket({
  host: "127.0.0.1:1999",
  room: "test-room",
  WebSocket: WS
});

`),
									(y = !0));
								const re = this._options.WebSocket || WebSocket;
								this._debug("connect", { url: j, protocols: te }),
									(this._ws = te ? new re(j, te) : new re(j)),
									(this._ws.binaryType = this._binaryType),
									(this._connectLock = !1),
									this._addListeners(),
									(this._connectTimeout = setTimeout(
										() => this._handleTimeout(),
										z,
									));
							})
							.catch((j) => {
								(this._connectLock = !1),
									this._handleError(new d.ErrorEvent(Error(j.message), this));
							});
				}
				_handleTimeout() {
					this._debug("timeout event"),
						this._handleError(new d.ErrorEvent(Error("TIMEOUT"), this));
				}
				_disconnect(S = 1e3, z) {
					if ((this._clearTimeouts(), !!this._ws)) {
						this._removeListeners();
						try {
							this._ws.close(S, z),
								this._handleClose(new d.CloseEvent(S, z, this));
						} catch {}
					}
				}
				_acceptOpen() {
					this._debug("accept open"), (this._retryCount = 0);
				}
				_removeListeners() {
					this._ws &&
						(this._debug("removeListeners"),
						this._ws.removeEventListener("open", this._handleOpen),
						this._ws.removeEventListener("close", this._handleClose),
						this._ws.removeEventListener("message", this._handleMessage),
						this._ws.removeEventListener("error", this._handleError));
				}
				_addListeners() {
					this._ws &&
						(this._debug("addListeners"),
						this._ws.addEventListener("open", this._handleOpen),
						this._ws.addEventListener("close", this._handleClose),
						this._ws.addEventListener("message", this._handleMessage),
						this._ws.addEventListener("error", this._handleError));
				}
				_clearTimeouts() {
					clearTimeout(this._connectTimeout), clearTimeout(this._uptimeTimeout);
				}
			},
			w = (C) => C[1] !== null && C[1] !== void 0;
		function k() {
			if (typeof crypto < "u" && crypto.randomUUID) return crypto.randomUUID();
			let C = new Date().getTime(),
				$ =
					(typeof performance < "u" &&
						performance.now &&
						performance.now() * 1e3) ||
					0;
			return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
				/[xy]/g,
				function (S) {
					let z = Math.random() * 16;
					return (
						C > 0
							? ((z = ((C + z) % 16) | 0), (C = Math.floor(C / 16)))
							: ((z = (($ + z) % 16) | 0), ($ = Math.floor($ / 16))),
						(S === "x" ? z : (z & 3) | 8).toString(16)
					);
				},
			);
		}
		function x(C, $, S = {}) {
			const {
				host: z,
				path: j,
				protocol: te,
				room: re,
				party: E,
				query: V,
			} = C;
			let J = z.replace(/^(http|https|ws|wss):\/\//, "");
			if ((J.endsWith("/") && (J = J.slice(0, -1)), j && j.startsWith("/")))
				throw new Error("path must not start with a slash");
			const ie = E ?? "main",
				W = j ? `/${j}` : "",
				ee =
					te ||
					(J.startsWith("localhost:") ||
					J.startsWith("127.0.0.1:") ||
					J.startsWith("192.168.") ||
					J.startsWith("10.") ||
					(J.startsWith("172.") &&
						J.split(".")[1] >= "16" &&
						J.split(".")[1] <= "31") ||
					J.startsWith("[::ffff:7f00:1]:")
						? $
						: $ + "s"),
				le = `${ee}://${J}/${E ? `parties/${E}` : "party"}/${re}${W}`,
				ne = (Q = {}) =>
					`${le}?${new URLSearchParams([...Object.entries(S), ...Object.entries(Q).filter(w)])}`,
				fe = typeof V == "function" ? async () => ne(await V()) : ne(V);
			return {
				host: J,
				path: W,
				room: re,
				name: ie,
				protocol: ee,
				partyUrl: le,
				urlProvider: fe,
			};
		}
		var L = class extends b {
			constructor($) {
				const S = A($);
				super(S.urlProvider, S.protocols, S.socketOptions);
				K(this, "_pk");
				K(this, "_pkurl");
				K(this, "name");
				K(this, "room");
				K(this, "host");
				K(this, "path");
				(this.partySocketOptions = $), this.setWSProperties(S);
			}
			updateProperties($) {
				const S = A({
					...this.partySocketOptions,
					...$,
					host: $.host ?? this.host,
					room: $.room ?? this.room,
					path: $.path ?? this.path,
				});
				(this._url = S.urlProvider),
					(this._protocols = S.protocols),
					(this._options = S.socketOptions),
					this.setWSProperties(S);
			}
			setWSProperties($) {
				const { _pk: S, _pkurl: z, name: j, room: te, host: re, path: E } = $;
				(this._pk = S),
					(this._pkurl = z),
					(this.name = j),
					(this.room = te),
					(this.host = re),
					(this.path = E);
			}
			reconnect($, S) {
				if (!this.room || !this.host)
					throw new Error(
						"The room and host must be set before connecting, use `updateProperties` method to set them or pass them to the constructor.",
					);
				super.reconnect($, S);
			}
			get id() {
				return this._pk;
			}
			get roomUrl() {
				return this._pkurl;
			}
			static async fetch($, S) {
				const z = x($, "http"),
					j =
						typeof z.urlProvider == "string"
							? z.urlProvider
							: await z.urlProvider();
				return ($.fetch ?? fetch)(j, S);
			}
		};
		function A(C) {
			const {
					id: $,
					host: S,
					path: z,
					party: j,
					room: te,
					protocol: re,
					query: E,
					protocols: V,
					...J
				} = C,
				ie = $ || k(),
				W = x(C, "ws", { _pk: ie });
			return {
				_pk: ie,
				_pkurl: W.partyUrl,
				name: W.name,
				room: W.room,
				host: W.host,
				path: W.path,
				protocols: V,
				socketOptions: J,
				urlProvider: W.urlProvider,
			};
		} /*!
		 * Reconnecting WebSocket
		 * by Pedro Ladaria <pedro.ladaria@gmail.com>
		 * https://github.com/pladaria/reconnecting-websocket
		 * License MIT
		 */
		return wc;
	}
	var hO = (function () {
			function e() {
				(this.keyToValue = new Map()), (this.valueToKey = new Map());
			}
			return (
				(e.prototype.set = function (t, r) {
					this.keyToValue.set(t, r), this.valueToKey.set(r, t);
				}),
				(e.prototype.getByKey = function (t) {
					return this.keyToValue.get(t);
				}),
				(e.prototype.getByValue = function (t) {
					return this.valueToKey.get(t);
				}),
				(e.prototype.clear = function () {
					this.keyToValue.clear(), this.valueToKey.clear();
				}),
				e
			);
		})(),
		ew = (function () {
			function e(t) {
				(this.generateIdentifier = t), (this.kv = new hO());
			}
			return (
				(e.prototype.register = function (t, r) {
					this.kv.getByValue(t) ||
						(r || (r = this.generateIdentifier(t)), this.kv.set(r, t));
				}),
				(e.prototype.clear = function () {
					this.kv.clear();
				}),
				(e.prototype.getIdentifier = function (t) {
					return this.kv.getByValue(t);
				}),
				(e.prototype.getValue = function (t) {
					return this.kv.getByKey(t);
				}),
				e
			);
		})(),
		mO = (function () {
			var e = function (t, r) {
				return (
					(e =
						Object.setPrototypeOf ||
						({ __proto__: [] } instanceof Array &&
							function (n, o) {
								n.__proto__ = o;
							}) ||
						function (n, o) {
							for (var i in o)
								Object.prototype.hasOwnProperty.call(o, i) && (n[i] = o[i]);
						}),
					e(t, r)
				);
			};
			return function (t, r) {
				if (typeof r != "function" && r !== null)
					throw new TypeError(
						"Class extends value " +
							String(r) +
							" is not a constructor or null",
					);
				e(t, r);
				function n() {
					this.constructor = t;
				}
				t.prototype =
					r === null
						? Object.create(r)
						: ((n.prototype = r.prototype), new n());
			};
		})(),
		gO = (function (e) {
			mO(t, e);
			function t() {
				var r =
					e.call(this, function (n) {
						return n.name;
					}) || this;
				return (r.classToAllowedProps = new Map()), r;
			}
			return (
				(t.prototype.register = function (r, n) {
					typeof n == "object"
						? (n.allowProps && this.classToAllowedProps.set(r, n.allowProps),
							e.prototype.register.call(this, r, n.identifier))
						: e.prototype.register.call(this, r, n);
				}),
				(t.prototype.getAllowedProps = function (r) {
					return this.classToAllowedProps.get(r);
				}),
				t
			);
		})(ew),
		yO = function (e, t) {
			var r = typeof Symbol == "function" && e[Symbol.iterator];
			if (!r) return e;
			var n = r.call(e),
				o,
				i = [],
				s;
			try {
				for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; )
					i.push(o.value);
			} catch (a) {
				s = { error: a };
			} finally {
				try {
					o && !o.done && (r = n.return) && r.call(n);
				} finally {
					if (s) throw s.error;
				}
			}
			return i;
		};
	function vO(e) {
		if ("values" in Object) return Object.values(e);
		var t = [];
		for (var r in e) e.hasOwnProperty(r) && t.push(e[r]);
		return t;
	}
	function bO(e, t) {
		var r = vO(e);
		if ("find" in r) return r.find(t);
		for (var n = r, o = 0; o < n.length; o++) {
			var i = n[o];
			if (t(i)) return i;
		}
	}
	function bo(e, t) {
		Object.entries(e).forEach(function (r) {
			var n = yO(r, 2),
				o = n[0],
				i = n[1];
			return t(i, o);
		});
	}
	function wa(e, t) {
		return e.indexOf(t) !== -1;
	}
	function tw(e, t) {
		for (var r = 0; r < e.length; r++) {
			var n = e[r];
			if (t(n)) return n;
		}
	}
	var wO = (function () {
			function e() {
				this.transfomers = {};
			}
			return (
				(e.prototype.register = function (t) {
					this.transfomers[t.name] = t;
				}),
				(e.prototype.findApplicable = function (t) {
					return bO(this.transfomers, function (r) {
						return r.isApplicable(t);
					});
				}),
				(e.prototype.findByName = function (t) {
					return this.transfomers[t];
				}),
				e
			);
		})(),
		kO = function (e) {
			return Object.prototype.toString.call(e).slice(8, -1);
		},
		rw = function (e) {
			return typeof e > "u";
		},
		_O = function (e) {
			return e === null;
		},
		$i = function (e) {
			return typeof e != "object" || e === null || e === Object.prototype
				? !1
				: Object.getPrototypeOf(e) === null
					? !0
					: Object.getPrototypeOf(e) === Object.prototype;
		},
		kc = function (e) {
			return $i(e) && Object.keys(e).length === 0;
		},
		Er = function (e) {
			return Array.isArray(e);
		},
		SO = function (e) {
			return typeof e == "string";
		},
		xO = function (e) {
			return typeof e == "number" && !isNaN(e);
		},
		CO = function (e) {
			return typeof e == "boolean";
		},
		$O = function (e) {
			return e instanceof RegExp;
		},
		Ii = function (e) {
			return e instanceof Map;
		},
		zi = function (e) {
			return e instanceof Set;
		},
		nw = function (e) {
			return kO(e) === "Symbol";
		},
		IO = function (e) {
			return e instanceof Date && !isNaN(e.valueOf());
		},
		zO = function (e) {
			return e instanceof Error;
		},
		ow = function (e) {
			return typeof e == "number" && isNaN(e);
		},
		TO = function (e) {
			return CO(e) || _O(e) || rw(e) || xO(e) || SO(e) || nw(e);
		},
		EO = function (e) {
			return typeof e == "bigint";
		},
		AO = function (e) {
			return e === 1 / 0 || e === -1 / 0;
		},
		PO = function (e) {
			return ArrayBuffer.isView(e) && !(e instanceof DataView);
		},
		RO = function (e) {
			return e instanceof URL;
		},
		iw = function (e) {
			return e.replace(/\./g, "\\.");
		},
		_c = function (e) {
			return e.map(String).map(iw).join(".");
		},
		Ti = function (e) {
			for (var t = [], r = "", n = 0; n < e.length; n++) {
				var o = e.charAt(n),
					i = o === "\\" && e.charAt(n + 1) === ".";
				if (i) {
					(r += "."), n++;
					continue;
				}
				var s = o === ".";
				if (s) {
					t.push(r), (r = "");
					continue;
				}
				r += o;
			}
			var a = r;
			return t.push(a), t;
		},
		Sc = function () {
			return (
				(Sc =
					Object.assign ||
					function (e) {
						for (var t, r = 1, n = arguments.length; r < n; r++) {
							t = arguments[r];
							for (var o in t)
								Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
						}
						return e;
					}),
				Sc.apply(this, arguments)
			);
		},
		xc = function (e, t) {
			var r = typeof Symbol == "function" && e[Symbol.iterator];
			if (!r) return e;
			var n = r.call(e),
				o,
				i = [],
				s;
			try {
				for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; )
					i.push(o.value);
			} catch (a) {
				s = { error: a };
			} finally {
				try {
					o && !o.done && (r = n.return) && r.call(n);
				} finally {
					if (s) throw s.error;
				}
			}
			return i;
		},
		Cc = function (e, t) {
			for (var r = 0, n = t.length, o = e.length; r < n; r++, o++) e[o] = t[r];
			return e;
		};
	function Dt(e, t, r, n) {
		return { isApplicable: e, annotation: t, transform: r, untransform: n };
	}
	var sw = [
		Dt(
			rw,
			"undefined",
			function () {
				return null;
			},
			function () {},
		),
		Dt(
			EO,
			"bigint",
			function (e) {
				return e.toString();
			},
			function (e) {
				return typeof BigInt < "u"
					? BigInt(e)
					: (console.error("Please add a BigInt polyfill."), e);
			},
		),
		Dt(
			IO,
			"Date",
			function (e) {
				return e.toISOString();
			},
			function (e) {
				return new Date(e);
			},
		),
		Dt(
			zO,
			"Error",
			function (e, t) {
				var r = { name: e.name, message: e.message };
				return (
					t.allowedErrorProps.forEach(function (n) {
						r[n] = e[n];
					}),
					r
				);
			},
			function (e, t) {
				var r = new Error(e.message);
				return (
					(r.name = e.name),
					(r.stack = e.stack),
					t.allowedErrorProps.forEach(function (n) {
						r[n] = e[n];
					}),
					r
				);
			},
		),
		Dt(
			$O,
			"regexp",
			function (e) {
				return "" + e;
			},
			function (e) {
				var t = e.slice(1, e.lastIndexOf("/")),
					r = e.slice(e.lastIndexOf("/") + 1);
				return new RegExp(t, r);
			},
		),
		Dt(
			zi,
			"set",
			function (e) {
				return Cc([], xc(e.values()));
			},
			function (e) {
				return new Set(e);
			},
		),
		Dt(
			Ii,
			"map",
			function (e) {
				return Cc([], xc(e.entries()));
			},
			function (e) {
				return new Map(e);
			},
		),
		Dt(
			function (e) {
				return ow(e) || AO(e);
			},
			"number",
			function (e) {
				return ow(e) ? "NaN" : e > 0 ? "Infinity" : "-Infinity";
			},
			Number,
		),
		Dt(
			function (e) {
				return e === 0 && 1 / e === -1 / 0;
			},
			"number",
			function () {
				return "-0";
			},
			Number,
		),
		Dt(
			RO,
			"URL",
			function (e) {
				return e.toString();
			},
			function (e) {
				return new URL(e);
			},
		),
	];
	function ka(e, t, r, n) {
		return { isApplicable: e, annotation: t, transform: r, untransform: n };
	}
	var aw = ka(
			function (e, t) {
				if (nw(e)) {
					var r = !!t.symbolRegistry.getIdentifier(e);
					return r;
				}
				return !1;
			},
			function (e, t) {
				var r = t.symbolRegistry.getIdentifier(e);
				return ["symbol", r];
			},
			function (e) {
				return e.description;
			},
			function (e, t, r) {
				var n = r.symbolRegistry.getValue(t[1]);
				if (!n) throw new Error("Trying to deserialize unknown symbol");
				return n;
			},
		),
		OO = [
			Int8Array,
			Uint8Array,
			Int16Array,
			Uint16Array,
			Int32Array,
			Uint32Array,
			Float32Array,
			Float64Array,
			Uint8ClampedArray,
		].reduce(function (e, t) {
			return (e[t.name] = t), e;
		}, {}),
		lw = ka(
			PO,
			function (e) {
				return ["typed-array", e.constructor.name];
			},
			function (e) {
				return Cc([], xc(e));
			},
			function (e, t) {
				var r = OO[t[1]];
				if (!r) throw new Error("Trying to deserialize unknown typed array");
				return new r(e);
			},
		);
	function uw(e, t) {
		if (e != null && e.constructor) {
			var r = !!t.classRegistry.getIdentifier(e.constructor);
			return r;
		}
		return !1;
	}
	var cw = ka(
			uw,
			function (e, t) {
				var r = t.classRegistry.getIdentifier(e.constructor);
				return ["class", r];
			},
			function (e, t) {
				var r = t.classRegistry.getAllowedProps(e.constructor);
				if (!r) return Sc({}, e);
				var n = {};
				return (
					r.forEach(function (o) {
						n[o] = e[o];
					}),
					n
				);
			},
			function (e, t, r) {
				var n = r.classRegistry.getValue(t[1]);
				if (!n)
					throw new Error(
						"Trying to deserialize unknown class - check https://github.com/blitz-js/superjson/issues/116#issuecomment-773996564",
					);
				return Object.assign(Object.create(n.prototype), e);
			},
		),
		dw = ka(
			function (e, t) {
				return !!t.customTransformerRegistry.findApplicable(e);
			},
			function (e, t) {
				var r = t.customTransformerRegistry.findApplicable(e);
				return ["custom", r.name];
			},
			function (e, t) {
				var r = t.customTransformerRegistry.findApplicable(e);
				return r.serialize(e);
			},
			function (e, t, r) {
				var n = r.customTransformerRegistry.findByName(t[1]);
				if (!n) throw new Error("Trying to deserialize unknown custom value");
				return n.deserialize(e);
			},
		),
		MO = [cw, aw, dw, lw],
		pw = function (e, t) {
			var r = tw(MO, function (o) {
				return o.isApplicable(e, t);
			});
			if (r) return { value: r.transform(e, t), type: r.annotation(e, t) };
			var n = tw(sw, function (o) {
				return o.isApplicable(e, t);
			});
			if (n) return { value: n.transform(e, t), type: n.annotation };
		},
		fw = {};
	sw.forEach(function (e) {
		fw[e.annotation] = e;
	});
	var LO = function (e, t, r) {
			if (Er(t))
				switch (t[0]) {
					case "symbol":
						return aw.untransform(e, t, r);
					case "class":
						return cw.untransform(e, t, r);
					case "custom":
						return dw.untransform(e, t, r);
					case "typed-array":
						return lw.untransform(e, t, r);
					default:
						throw new Error("Unknown transformation: " + t);
				}
			else {
				var n = fw[t];
				if (!n) throw new Error("Unknown transformation: " + t);
				return n.untransform(e, r);
			}
		},
		wo = function (e, t) {
			for (var r = e.keys(); t > 0; ) r.next(), t--;
			return r.next().value;
		};
	function hw(e) {
		if (wa(e, "__proto__"))
			throw new Error("__proto__ is not allowed as a property");
		if (wa(e, "prototype"))
			throw new Error("prototype is not allowed as a property");
		if (wa(e, "constructor"))
			throw new Error("constructor is not allowed as a property");
	}
	var NO = function (e, t) {
			hw(t);
			for (var r = 0; r < t.length; r++) {
				var n = t[r];
				if (zi(e)) e = wo(e, +n);
				else if (Ii(e)) {
					var o = +n,
						i = +t[++r] == 0 ? "key" : "value",
						s = wo(e, o);
					switch (i) {
						case "key":
							e = s;
							break;
						case "value":
							e = e.get(s);
							break;
					}
				} else e = e[n];
			}
			return e;
		},
		$c = function (e, t, r) {
			if ((hw(t), t.length === 0)) return r(e);
			for (var n = e, o = 0; o < t.length - 1; o++) {
				var i = t[o];
				if (Er(n)) {
					var s = +i;
					n = n[s];
				} else if ($i(n)) n = n[i];
				else if (zi(n)) {
					var a = +i;
					n = wo(n, a);
				} else if (Ii(n)) {
					var l = o === t.length - 2;
					if (l) break;
					var a = +i,
						u = +t[++o] == 0 ? "key" : "value",
						d = wo(n, a);
					switch (u) {
						case "key":
							n = d;
							break;
						case "value":
							n = n.get(d);
							break;
					}
				}
			}
			var c = t[t.length - 1];
			if ((Er(n) ? (n[+c] = r(n[+c])) : $i(n) && (n[c] = r(n[c])), zi(n))) {
				var f = wo(n, +c),
					p = r(f);
				f !== p && (n.delete(f), n.add(p));
			}
			if (Ii(n)) {
				var a = +t[t.length - 2],
					h = wo(n, a),
					u = +c == 0 ? "key" : "value";
				switch (u) {
					case "key": {
						var m = r(h);
						n.set(m, n.get(h)), m !== h && n.delete(h);
						break;
					}
					case "value": {
						n.set(h, r(n.get(h)));
						break;
					}
				}
			}
			return e;
		},
		er = function (e, t) {
			var r = typeof Symbol == "function" && e[Symbol.iterator];
			if (!r) return e;
			var n = r.call(e),
				o,
				i = [],
				s;
			try {
				for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; )
					i.push(o.value);
			} catch (a) {
				s = { error: a };
			} finally {
				try {
					o && !o.done && (r = n.return) && r.call(n);
				} finally {
					if (s) throw s.error;
				}
			}
			return i;
		},
		Ar = function (e, t) {
			for (var r = 0, n = t.length, o = e.length; r < n; r++, o++) e[o] = t[r];
			return e;
		};
	function Ic(e, t, r) {
		if ((r === void 0 && (r = []), !!e)) {
			if (!Er(e)) {
				bo(e, function (s, a) {
					return Ic(s, t, Ar(Ar([], er(r)), er(Ti(a))));
				});
				return;
			}
			var n = er(e, 2),
				o = n[0],
				i = n[1];
			i &&
				bo(i, function (s, a) {
					Ic(s, t, Ar(Ar([], er(r)), er(Ti(a))));
				}),
				t(o, r);
		}
	}
	function DO(e, t, r) {
		return (
			Ic(t, function (n, o) {
				e = $c(e, o, function (i) {
					return LO(i, n, r);
				});
			}),
			e
		);
	}
	function jO(e, t) {
		function r(s, a) {
			var l = NO(e, Ti(a));
			s.map(Ti).forEach(function (u) {
				e = $c(e, u, function () {
					return l;
				});
			});
		}
		if (Er(t)) {
			var n = er(t, 2),
				o = n[0],
				i = n[1];
			o.forEach(function (s) {
				e = $c(e, Ti(s), function () {
					return e;
				});
			}),
				i && bo(i, r);
		} else bo(t, r);
		return e;
	}
	var BO = function (e, t) {
		return $i(e) || Er(e) || Ii(e) || zi(e) || uw(e, t);
	};
	function UO(e, t, r) {
		var n = r.get(e);
		n ? n.push(t) : r.set(e, [t]);
	}
	function FO(e, t) {
		var r = {},
			n = void 0;
		return (
			e.forEach(function (o) {
				if (!(o.length <= 1)) {
					t ||
						(o = o
							.map(function (l) {
								return l.map(String);
							})
							.sort(function (l, u) {
								return l.length - u.length;
							}));
					var i = er(o),
						s = i[0],
						a = i.slice(1);
					s.length === 0 ? (n = a.map(_c)) : (r[_c(s)] = a.map(_c));
				}
			}),
			n ? (kc(r) ? [n] : [n, r]) : kc(r) ? void 0 : r
		);
	}
	var mw = function (e, t, r, n, o, i, s) {
		var a;
		o === void 0 && (o = []),
			i === void 0 && (i = []),
			s === void 0 && (s = new Map());
		var l = TO(e);
		if (!l) {
			UO(e, o, t);
			var u = s.get(e);
			if (u) return n ? { transformedValue: null } : u;
		}
		if (!BO(e, r)) {
			var d = pw(e, r),
				c = d
					? { transformedValue: d.value, annotations: [d.type] }
					: { transformedValue: e };
			return l || s.set(e, c), c;
		}
		if (wa(i, e)) return { transformedValue: null };
		var f = pw(e, r),
			p = (a = f == null ? void 0 : f.value) !== null && a !== void 0 ? a : e,
			h = Er(p) ? [] : {},
			m = {};
		bo(p, function (y, b) {
			var w = mw(y, t, r, n, Ar(Ar([], er(o)), [b]), Ar(Ar([], er(i)), [e]), s);
			(h[b] = w.transformedValue),
				Er(w.annotations)
					? (m[b] = w.annotations)
					: $i(w.annotations) &&
						bo(w.annotations, function (k, x) {
							m[iw(b) + "." + x] = k;
						});
		});
		var g = kc(m)
			? { transformedValue: h, annotations: f ? [f.type] : void 0 }
			: { transformedValue: h, annotations: f ? [f.type, m] : m };
		return l || s.set(e, g), g;
	};
	function gw(e) {
		return Object.prototype.toString.call(e).slice(8, -1);
	}
	function yw(e) {
		return gw(e) === "Array";
	}
	function HO(e) {
		if (gw(e) !== "Object") return !1;
		const t = Object.getPrototypeOf(e);
		return !!t && t.constructor === Object && t === Object.prototype;
	}
	function VO(e, t, r, n, o) {
		const i = {}.propertyIsEnumerable.call(n, t)
			? "enumerable"
			: "nonenumerable";
		i === "enumerable" && (e[t] = r),
			o &&
				i === "nonenumerable" &&
				Object.defineProperty(e, t, {
					value: r,
					enumerable: !1,
					writable: !0,
					configurable: !0,
				});
	}
	function zc(e, t = {}) {
		if (yw(e)) return e.map((o) => zc(o, t));
		if (!HO(e)) return e;
		const r = Object.getOwnPropertyNames(e),
			n = Object.getOwnPropertySymbols(e);
		return [...r, ...n].reduce((o, i) => {
			if (yw(t.props) && !t.props.includes(i)) return o;
			const s = e[i],
				a = zc(s, t);
			return VO(o, i, a, e, t.nonenumerable), o;
		}, {});
	}
	var kn = function () {
			return (
				(kn =
					Object.assign ||
					function (e) {
						for (var t, r = 1, n = arguments.length; r < n; r++) {
							t = arguments[r];
							for (var o in t)
								Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
						}
						return e;
					}),
				kn.apply(this, arguments)
			);
		},
		ZO = function (e, t) {
			var r = typeof Symbol == "function" && e[Symbol.iterator];
			if (!r) return e;
			var n = r.call(e),
				o,
				i = [],
				s;
			try {
				for (; (t === void 0 || t-- > 0) && !(o = n.next()).done; )
					i.push(o.value);
			} catch (a) {
				s = { error: a };
			} finally {
				try {
					o && !o.done && (r = n.return) && r.call(n);
				} finally {
					if (s) throw s.error;
				}
			}
			return i;
		},
		qO = function (e, t) {
			for (var r = 0, n = t.length, o = e.length; r < n; r++, o++) e[o] = t[r];
			return e;
		},
		jt = (function () {
			function e(t) {
				var r = t === void 0 ? {} : t,
					n = r.dedupe,
					o = n === void 0 ? !1 : n;
				(this.classRegistry = new gO()),
					(this.symbolRegistry = new ew(function (i) {
						var s;
						return (s = i.description) !== null && s !== void 0 ? s : "";
					})),
					(this.customTransformerRegistry = new wO()),
					(this.allowedErrorProps = []),
					(this.dedupe = o);
			}
			return (
				(e.prototype.serialize = function (t) {
					var r = new Map(),
						n = mw(t, r, this, this.dedupe),
						o = { json: n.transformedValue };
					n.annotations &&
						(o.meta = kn(kn({}, o.meta), { values: n.annotations }));
					var i = FO(r, this.dedupe);
					return (
						i && (o.meta = kn(kn({}, o.meta), { referentialEqualities: i })), o
					);
				}),
				(e.prototype.deserialize = function (t) {
					var r = t.json,
						n = t.meta,
						o = zc(r);
					return (
						n != null && n.values && (o = DO(o, n.values, this)),
						n != null &&
							n.referentialEqualities &&
							(o = jO(o, n.referentialEqualities)),
						o
					);
				}),
				(e.prototype.stringify = function (t) {
					return JSON.stringify(this.serialize(t));
				}),
				(e.prototype.parse = function (t) {
					return this.deserialize(JSON.parse(t));
				}),
				(e.prototype.registerClass = function (t, r) {
					this.classRegistry.register(t, r);
				}),
				(e.prototype.registerSymbol = function (t, r) {
					this.symbolRegistry.register(t, r);
				}),
				(e.prototype.registerCustom = function (t, r) {
					this.customTransformerRegistry.register(kn({ name: r }, t));
				}),
				(e.prototype.allowErrorProps = function () {
					for (var t, r = [], n = 0; n < arguments.length; n++)
						r[n] = arguments[n];
					(t = this.allowedErrorProps).push.apply(t, qO([], ZO(r)));
				}),
				(e.defaultInstance = new e()),
				(e.serialize = e.defaultInstance.serialize.bind(e.defaultInstance)),
				(e.deserialize = e.defaultInstance.deserialize.bind(e.defaultInstance)),
				(e.stringify = e.defaultInstance.stringify.bind(e.defaultInstance)),
				(e.parse = e.defaultInstance.parse.bind(e.defaultInstance)),
				(e.registerClass = e.defaultInstance.registerClass.bind(
					e.defaultInstance,
				)),
				(e.registerSymbol = e.defaultInstance.registerSymbol.bind(
					e.defaultInstance,
				)),
				(e.registerCustom = e.defaultInstance.registerCustom.bind(
					e.defaultInstance,
				)),
				(e.allowErrorProps = e.defaultInstance.allowErrorProps.bind(
					e.defaultInstance,
				)),
				e
			);
		})(),
		WO = jt.serialize,
		KO = jt.deserialize,
		JO = jt.stringify,
		GO = jt.parse,
		YO = jt.registerClass,
		XO = jt.registerCustom,
		QO = jt.registerSymbol,
		eM = jt.allowErrorProps;
	const tM = vc(
		Object.freeze(
			Object.defineProperty(
				{
					__proto__: null,
					SuperJSON: jt,
					allowErrorProps: eM,
					default: jt,
					deserialize: KO,
					parse: GO,
					registerClass: YO,
					registerCustom: XO,
					registerSymbol: QO,
					serialize: WO,
					stringify: JO,
				},
				Symbol.toStringTag,
				{ value: "Module" },
			),
		),
	);
	var Tc = {},
		Ei = {},
		_a = {},
		vw;
	function bw() {
		if (vw) return _a;
		(vw = 1),
			Object.defineProperty(_a, "__esModule", { value: !0 }),
			(_a.default = r);
		let e;
		const t = new Uint8Array(16);
		function r() {
			if (
				!e &&
				((e =
					typeof crypto < "u" &&
					crypto.getRandomValues &&
					crypto.getRandomValues.bind(crypto)),
				!e)
			)
				throw new Error(
					"crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported",
				);
			return e(t);
		}
		return _a;
	}
	var ko = {},
		Ai = {},
		Pi = {},
		ww;
	function rM() {
		if (ww) return Pi;
		(ww = 1),
			Object.defineProperty(Pi, "__esModule", { value: !0 }),
			(Pi.default = void 0);
		var e =
			/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
		return (Pi.default = e), Pi;
	}
	var kw;
	function Sa() {
		if (kw) return Ai;
		(kw = 1),
			Object.defineProperty(Ai, "__esModule", { value: !0 }),
			(Ai.default = void 0);
		var e = t(rM());
		function t(o) {
			return o && o.__esModule ? o : { default: o };
		}
		function r(o) {
			return typeof o == "string" && e.default.test(o);
		}
		var n = r;
		return (Ai.default = n), Ai;
	}
	var _w;
	function xa() {
		if (_w) return ko;
		(_w = 1),
			Object.defineProperty(ko, "__esModule", { value: !0 }),
			(ko.default = void 0),
			(ko.unsafeStringify = n);
		var e = t(Sa());
		function t(s) {
			return s && s.__esModule ? s : { default: s };
		}
		const r = [];
		for (let s = 0; s < 256; ++s) r.push((s + 256).toString(16).slice(1));
		function n(s, a = 0) {
			return (
				r[s[a + 0]] +
				r[s[a + 1]] +
				r[s[a + 2]] +
				r[s[a + 3]] +
				"-" +
				r[s[a + 4]] +
				r[s[a + 5]] +
				"-" +
				r[s[a + 6]] +
				r[s[a + 7]] +
				"-" +
				r[s[a + 8]] +
				r[s[a + 9]] +
				"-" +
				r[s[a + 10]] +
				r[s[a + 11]] +
				r[s[a + 12]] +
				r[s[a + 13]] +
				r[s[a + 14]] +
				r[s[a + 15]]
			);
		}
		function o(s, a = 0) {
			const l = n(s, a);
			if (!(0, e.default)(l)) throw TypeError("Stringified UUID is invalid");
			return l;
		}
		var i = o;
		return (ko.default = i), ko;
	}
	var Sw;
	function nM() {
		if (Sw) return Ei;
		(Sw = 1),
			Object.defineProperty(Ei, "__esModule", { value: !0 }),
			(Ei.default = void 0);
		var e = r(bw()),
			t = xa();
		function r(u) {
			return u && u.__esModule ? u : { default: u };
		}
		let n,
			o,
			i = 0,
			s = 0;
		function a(u, d, c) {
			let f = (d && c) || 0;
			const p = d || new Array(16);
			u = u || {};
			let h = u.node || n,
				m = u.clockseq !== void 0 ? u.clockseq : o;
			if (h == null || m == null) {
				const x = u.random || (u.rng || e.default)();
				h == null && (h = n = [x[0] | 1, x[1], x[2], x[3], x[4], x[5]]),
					m == null && (m = o = ((x[6] << 8) | x[7]) & 16383);
			}
			let g = u.msecs !== void 0 ? u.msecs : Date.now(),
				y = u.nsecs !== void 0 ? u.nsecs : s + 1;
			const b = g - i + (y - s) / 1e4;
			if (
				(b < 0 && u.clockseq === void 0 && (m = (m + 1) & 16383),
				(b < 0 || g > i) && u.nsecs === void 0 && (y = 0),
				y >= 1e4)
			)
				throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
			(i = g), (s = y), (o = m), (g += 122192928e5);
			const w = ((g & 268435455) * 1e4 + y) % 4294967296;
			(p[f++] = (w >>> 24) & 255),
				(p[f++] = (w >>> 16) & 255),
				(p[f++] = (w >>> 8) & 255),
				(p[f++] = w & 255);
			const k = ((g / 4294967296) * 1e4) & 268435455;
			(p[f++] = (k >>> 8) & 255),
				(p[f++] = k & 255),
				(p[f++] = ((k >>> 24) & 15) | 16),
				(p[f++] = (k >>> 16) & 255),
				(p[f++] = (m >>> 8) | 128),
				(p[f++] = m & 255);
			for (let x = 0; x < 6; ++x) p[f + x] = h[x];
			return d || (0, t.unsafeStringify)(p);
		}
		var l = a;
		return (Ei.default = l), Ei;
	}
	var Ri = {},
		Pr = {},
		Oi = {},
		xw;
	function Cw() {
		if (xw) return Oi;
		(xw = 1),
			Object.defineProperty(Oi, "__esModule", { value: !0 }),
			(Oi.default = void 0);
		var e = t(Sa());
		function t(o) {
			return o && o.__esModule ? o : { default: o };
		}
		function r(o) {
			if (!(0, e.default)(o)) throw TypeError("Invalid UUID");
			let i;
			const s = new Uint8Array(16);
			return (
				(s[0] = (i = parseInt(o.slice(0, 8), 16)) >>> 24),
				(s[1] = (i >>> 16) & 255),
				(s[2] = (i >>> 8) & 255),
				(s[3] = i & 255),
				(s[4] = (i = parseInt(o.slice(9, 13), 16)) >>> 8),
				(s[5] = i & 255),
				(s[6] = (i = parseInt(o.slice(14, 18), 16)) >>> 8),
				(s[7] = i & 255),
				(s[8] = (i = parseInt(o.slice(19, 23), 16)) >>> 8),
				(s[9] = i & 255),
				(s[10] = ((i = parseInt(o.slice(24, 36), 16)) / 1099511627776) & 255),
				(s[11] = (i / 4294967296) & 255),
				(s[12] = (i >>> 24) & 255),
				(s[13] = (i >>> 16) & 255),
				(s[14] = (i >>> 8) & 255),
				(s[15] = i & 255),
				s
			);
		}
		var n = r;
		return (Oi.default = n), Oi;
	}
	var $w;
	function Iw() {
		if ($w) return Pr;
		($w = 1),
			Object.defineProperty(Pr, "__esModule", { value: !0 }),
			(Pr.URL = Pr.DNS = void 0),
			(Pr.default = s);
		var e = xa(),
			t = r(Cw());
		function r(a) {
			return a && a.__esModule ? a : { default: a };
		}
		function n(a) {
			a = unescape(encodeURIComponent(a));
			const l = [];
			for (let u = 0; u < a.length; ++u) l.push(a.charCodeAt(u));
			return l;
		}
		const o = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
		Pr.DNS = o;
		const i = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
		Pr.URL = i;
		function s(a, l, u) {
			function d(c, f, p, h) {
				var m;
				if (
					(typeof c == "string" && (c = n(c)),
					typeof f == "string" && (f = (0, t.default)(f)),
					((m = f) === null || m === void 0 ? void 0 : m.length) !== 16)
				)
					throw TypeError(
						"Namespace must be array-like (16 iterable integer values, 0-255)",
					);
				let g = new Uint8Array(16 + c.length);
				if (
					(g.set(f),
					g.set(c, f.length),
					(g = u(g)),
					(g[6] = (g[6] & 15) | l),
					(g[8] = (g[8] & 63) | 128),
					p)
				) {
					h = h || 0;
					for (let y = 0; y < 16; ++y) p[h + y] = g[y];
					return p;
				}
				return (0, e.unsafeStringify)(g);
			}
			try {
				d.name = a;
			} catch {}
			return (d.DNS = o), (d.URL = i), d;
		}
		return Pr;
	}
	var Mi = {},
		zw;
	function oM() {
		if (zw) return Mi;
		(zw = 1),
			Object.defineProperty(Mi, "__esModule", { value: !0 }),
			(Mi.default = void 0);
		function e(p) {
			if (typeof p == "string") {
				const h = unescape(encodeURIComponent(p));
				p = new Uint8Array(h.length);
				for (let m = 0; m < h.length; ++m) p[m] = h.charCodeAt(m);
			}
			return t(n(o(p), p.length * 8));
		}
		function t(p) {
			const h = [],
				m = p.length * 32,
				g = "0123456789abcdef";
			for (let y = 0; y < m; y += 8) {
				const b = (p[y >> 5] >>> (y % 32)) & 255,
					w = parseInt(g.charAt((b >>> 4) & 15) + g.charAt(b & 15), 16);
				h.push(w);
			}
			return h;
		}
		function r(p) {
			return (((p + 64) >>> 9) << 4) + 14 + 1;
		}
		function n(p, h) {
			(p[h >> 5] |= 128 << (h % 32)), (p[r(h) - 1] = h);
			let m = 1732584193,
				g = -271733879,
				y = -1732584194,
				b = 271733878;
			for (let w = 0; w < p.length; w += 16) {
				const k = m,
					x = g,
					L = y,
					A = b;
				(m = l(m, g, y, b, p[w], 7, -680876936)),
					(b = l(b, m, g, y, p[w + 1], 12, -389564586)),
					(y = l(y, b, m, g, p[w + 2], 17, 606105819)),
					(g = l(g, y, b, m, p[w + 3], 22, -1044525330)),
					(m = l(m, g, y, b, p[w + 4], 7, -176418897)),
					(b = l(b, m, g, y, p[w + 5], 12, 1200080426)),
					(y = l(y, b, m, g, p[w + 6], 17, -1473231341)),
					(g = l(g, y, b, m, p[w + 7], 22, -45705983)),
					(m = l(m, g, y, b, p[w + 8], 7, 1770035416)),
					(b = l(b, m, g, y, p[w + 9], 12, -1958414417)),
					(y = l(y, b, m, g, p[w + 10], 17, -42063)),
					(g = l(g, y, b, m, p[w + 11], 22, -1990404162)),
					(m = l(m, g, y, b, p[w + 12], 7, 1804603682)),
					(b = l(b, m, g, y, p[w + 13], 12, -40341101)),
					(y = l(y, b, m, g, p[w + 14], 17, -1502002290)),
					(g = l(g, y, b, m, p[w + 15], 22, 1236535329)),
					(m = u(m, g, y, b, p[w + 1], 5, -165796510)),
					(b = u(b, m, g, y, p[w + 6], 9, -1069501632)),
					(y = u(y, b, m, g, p[w + 11], 14, 643717713)),
					(g = u(g, y, b, m, p[w], 20, -373897302)),
					(m = u(m, g, y, b, p[w + 5], 5, -701558691)),
					(b = u(b, m, g, y, p[w + 10], 9, 38016083)),
					(y = u(y, b, m, g, p[w + 15], 14, -660478335)),
					(g = u(g, y, b, m, p[w + 4], 20, -405537848)),
					(m = u(m, g, y, b, p[w + 9], 5, 568446438)),
					(b = u(b, m, g, y, p[w + 14], 9, -1019803690)),
					(y = u(y, b, m, g, p[w + 3], 14, -187363961)),
					(g = u(g, y, b, m, p[w + 8], 20, 1163531501)),
					(m = u(m, g, y, b, p[w + 13], 5, -1444681467)),
					(b = u(b, m, g, y, p[w + 2], 9, -51403784)),
					(y = u(y, b, m, g, p[w + 7], 14, 1735328473)),
					(g = u(g, y, b, m, p[w + 12], 20, -1926607734)),
					(m = d(m, g, y, b, p[w + 5], 4, -378558)),
					(b = d(b, m, g, y, p[w + 8], 11, -2022574463)),
					(y = d(y, b, m, g, p[w + 11], 16, 1839030562)),
					(g = d(g, y, b, m, p[w + 14], 23, -35309556)),
					(m = d(m, g, y, b, p[w + 1], 4, -1530992060)),
					(b = d(b, m, g, y, p[w + 4], 11, 1272893353)),
					(y = d(y, b, m, g, p[w + 7], 16, -155497632)),
					(g = d(g, y, b, m, p[w + 10], 23, -1094730640)),
					(m = d(m, g, y, b, p[w + 13], 4, 681279174)),
					(b = d(b, m, g, y, p[w], 11, -358537222)),
					(y = d(y, b, m, g, p[w + 3], 16, -722521979)),
					(g = d(g, y, b, m, p[w + 6], 23, 76029189)),
					(m = d(m, g, y, b, p[w + 9], 4, -640364487)),
					(b = d(b, m, g, y, p[w + 12], 11, -421815835)),
					(y = d(y, b, m, g, p[w + 15], 16, 530742520)),
					(g = d(g, y, b, m, p[w + 2], 23, -995338651)),
					(m = c(m, g, y, b, p[w], 6, -198630844)),
					(b = c(b, m, g, y, p[w + 7], 10, 1126891415)),
					(y = c(y, b, m, g, p[w + 14], 15, -1416354905)),
					(g = c(g, y, b, m, p[w + 5], 21, -57434055)),
					(m = c(m, g, y, b, p[w + 12], 6, 1700485571)),
					(b = c(b, m, g, y, p[w + 3], 10, -1894986606)),
					(y = c(y, b, m, g, p[w + 10], 15, -1051523)),
					(g = c(g, y, b, m, p[w + 1], 21, -2054922799)),
					(m = c(m, g, y, b, p[w + 8], 6, 1873313359)),
					(b = c(b, m, g, y, p[w + 15], 10, -30611744)),
					(y = c(y, b, m, g, p[w + 6], 15, -1560198380)),
					(g = c(g, y, b, m, p[w + 13], 21, 1309151649)),
					(m = c(m, g, y, b, p[w + 4], 6, -145523070)),
					(b = c(b, m, g, y, p[w + 11], 10, -1120210379)),
					(y = c(y, b, m, g, p[w + 2], 15, 718787259)),
					(g = c(g, y, b, m, p[w + 9], 21, -343485551)),
					(m = i(m, k)),
					(g = i(g, x)),
					(y = i(y, L)),
					(b = i(b, A));
			}
			return [m, g, y, b];
		}
		function o(p) {
			if (p.length === 0) return [];
			const h = p.length * 8,
				m = new Uint32Array(r(h));
			for (let g = 0; g < h; g += 8) m[g >> 5] |= (p[g / 8] & 255) << (g % 32);
			return m;
		}
		function i(p, h) {
			const m = (p & 65535) + (h & 65535);
			return (((p >> 16) + (h >> 16) + (m >> 16)) << 16) | (m & 65535);
		}
		function s(p, h) {
			return (p << h) | (p >>> (32 - h));
		}
		function a(p, h, m, g, y, b) {
			return i(s(i(i(h, p), i(g, b)), y), m);
		}
		function l(p, h, m, g, y, b, w) {
			return a((h & m) | (~h & g), p, h, y, b, w);
		}
		function u(p, h, m, g, y, b, w) {
			return a((h & g) | (m & ~g), p, h, y, b, w);
		}
		function d(p, h, m, g, y, b, w) {
			return a(h ^ m ^ g, p, h, y, b, w);
		}
		function c(p, h, m, g, y, b, w) {
			return a(m ^ (h | ~g), p, h, y, b, w);
		}
		var f = e;
		return (Mi.default = f), Mi;
	}
	var Tw;
	function iM() {
		if (Tw) return Ri;
		(Tw = 1),
			Object.defineProperty(Ri, "__esModule", { value: !0 }),
			(Ri.default = void 0);
		var e = r(Iw()),
			t = r(oM());
		function r(i) {
			return i && i.__esModule ? i : { default: i };
		}
		var o = (0, e.default)("v3", 48, t.default);
		return (Ri.default = o), Ri;
	}
	var Li = {},
		Ni = {},
		Ew;
	function sM() {
		if (Ew) return Ni;
		(Ew = 1),
			Object.defineProperty(Ni, "__esModule", { value: !0 }),
			(Ni.default = void 0);
		var t = {
			randomUUID:
				typeof crypto < "u" &&
				crypto.randomUUID &&
				crypto.randomUUID.bind(crypto),
		};
		return (Ni.default = t), Ni;
	}
	var Aw;
	function aM() {
		if (Aw) return Li;
		(Aw = 1),
			Object.defineProperty(Li, "__esModule", { value: !0 }),
			(Li.default = void 0);
		var e = n(sM()),
			t = n(bw()),
			r = xa();
		function n(s) {
			return s && s.__esModule ? s : { default: s };
		}
		function o(s, a, l) {
			if (e.default.randomUUID && !a && !s) return e.default.randomUUID();
			s = s || {};
			const u = s.random || (s.rng || t.default)();
			if (((u[6] = (u[6] & 15) | 64), (u[8] = (u[8] & 63) | 128), a)) {
				l = l || 0;
				for (let d = 0; d < 16; ++d) a[l + d] = u[d];
				return a;
			}
			return (0, r.unsafeStringify)(u);
		}
		var i = o;
		return (Li.default = i), Li;
	}
	var Di = {},
		ji = {},
		Pw;
	function lM() {
		if (Pw) return ji;
		(Pw = 1),
			Object.defineProperty(ji, "__esModule", { value: !0 }),
			(ji.default = void 0);
		function e(o, i, s, a) {
			switch (o) {
				case 0:
					return (i & s) ^ (~i & a);
				case 1:
					return i ^ s ^ a;
				case 2:
					return (i & s) ^ (i & a) ^ (s & a);
				case 3:
					return i ^ s ^ a;
			}
		}
		function t(o, i) {
			return (o << i) | (o >>> (32 - i));
		}
		function r(o) {
			const i = [1518500249, 1859775393, 2400959708, 3395469782],
				s = [1732584193, 4023233417, 2562383102, 271733878, 3285377520];
			if (typeof o == "string") {
				const d = unescape(encodeURIComponent(o));
				o = [];
				for (let c = 0; c < d.length; ++c) o.push(d.charCodeAt(c));
			} else Array.isArray(o) || (o = Array.prototype.slice.call(o));
			o.push(128);
			const a = o.length / 4 + 2,
				l = Math.ceil(a / 16),
				u = new Array(l);
			for (let d = 0; d < l; ++d) {
				const c = new Uint32Array(16);
				for (let f = 0; f < 16; ++f)
					c[f] =
						(o[d * 64 + f * 4] << 24) |
						(o[d * 64 + f * 4 + 1] << 16) |
						(o[d * 64 + f * 4 + 2] << 8) |
						o[d * 64 + f * 4 + 3];
				u[d] = c;
			}
			(u[l - 1][14] = ((o.length - 1) * 8) / Math.pow(2, 32)),
				(u[l - 1][14] = Math.floor(u[l - 1][14])),
				(u[l - 1][15] = ((o.length - 1) * 8) & 4294967295);
			for (let d = 0; d < l; ++d) {
				const c = new Uint32Array(80);
				for (let y = 0; y < 16; ++y) c[y] = u[d][y];
				for (let y = 16; y < 80; ++y)
					c[y] = t(c[y - 3] ^ c[y - 8] ^ c[y - 14] ^ c[y - 16], 1);
				let f = s[0],
					p = s[1],
					h = s[2],
					m = s[3],
					g = s[4];
				for (let y = 0; y < 80; ++y) {
					const b = Math.floor(y / 20),
						w = (t(f, 5) + e(b, p, h, m) + g + i[b] + c[y]) >>> 0;
					(g = m), (m = h), (h = t(p, 30) >>> 0), (p = f), (f = w);
				}
				(s[0] = (s[0] + f) >>> 0),
					(s[1] = (s[1] + p) >>> 0),
					(s[2] = (s[2] + h) >>> 0),
					(s[3] = (s[3] + m) >>> 0),
					(s[4] = (s[4] + g) >>> 0);
			}
			return [
				(s[0] >> 24) & 255,
				(s[0] >> 16) & 255,
				(s[0] >> 8) & 255,
				s[0] & 255,
				(s[1] >> 24) & 255,
				(s[1] >> 16) & 255,
				(s[1] >> 8) & 255,
				s[1] & 255,
				(s[2] >> 24) & 255,
				(s[2] >> 16) & 255,
				(s[2] >> 8) & 255,
				s[2] & 255,
				(s[3] >> 24) & 255,
				(s[3] >> 16) & 255,
				(s[3] >> 8) & 255,
				s[3] & 255,
				(s[4] >> 24) & 255,
				(s[4] >> 16) & 255,
				(s[4] >> 8) & 255,
				s[4] & 255,
			];
		}
		var n = r;
		return (ji.default = n), ji;
	}
	var Rw;
	function uM() {
		if (Rw) return Di;
		(Rw = 1),
			Object.defineProperty(Di, "__esModule", { value: !0 }),
			(Di.default = void 0);
		var e = r(Iw()),
			t = r(lM());
		function r(i) {
			return i && i.__esModule ? i : { default: i };
		}
		var o = (0, e.default)("v5", 80, t.default);
		return (Di.default = o), Di;
	}
	var Bi = {},
		Ow;
	function cM() {
		if (Ow) return Bi;
		(Ow = 1),
			Object.defineProperty(Bi, "__esModule", { value: !0 }),
			(Bi.default = void 0);
		var e = "00000000-0000-0000-0000-000000000000";
		return (Bi.default = e), Bi;
	}
	var Ui = {},
		Mw;
	function dM() {
		if (Mw) return Ui;
		(Mw = 1),
			Object.defineProperty(Ui, "__esModule", { value: !0 }),
			(Ui.default = void 0);
		var e = t(Sa());
		function t(o) {
			return o && o.__esModule ? o : { default: o };
		}
		function r(o) {
			if (!(0, e.default)(o)) throw TypeError("Invalid UUID");
			return parseInt(o.slice(14, 15), 16);
		}
		var n = r;
		return (Ui.default = n), Ui;
	}
	var Lw;
	function pM() {
		return (
			Lw ||
				((Lw = 1),
				(function (e) {
					Object.defineProperty(e, "__esModule", { value: !0 }),
						Object.defineProperty(e, "NIL", {
							enumerable: !0,
							get: function () {
								return i.default;
							},
						}),
						Object.defineProperty(e, "parse", {
							enumerable: !0,
							get: function () {
								return u.default;
							},
						}),
						Object.defineProperty(e, "stringify", {
							enumerable: !0,
							get: function () {
								return l.default;
							},
						}),
						Object.defineProperty(e, "v1", {
							enumerable: !0,
							get: function () {
								return t.default;
							},
						}),
						Object.defineProperty(e, "v3", {
							enumerable: !0,
							get: function () {
								return r.default;
							},
						}),
						Object.defineProperty(e, "v4", {
							enumerable: !0,
							get: function () {
								return n.default;
							},
						}),
						Object.defineProperty(e, "v5", {
							enumerable: !0,
							get: function () {
								return o.default;
							},
						}),
						Object.defineProperty(e, "validate", {
							enumerable: !0,
							get: function () {
								return a.default;
							},
						}),
						Object.defineProperty(e, "version", {
							enumerable: !0,
							get: function () {
								return s.default;
							},
						});
					var t = d(nM()),
						r = d(iM()),
						n = d(aM()),
						o = d(uM()),
						i = d(cM()),
						s = d(dM()),
						a = d(Sa()),
						l = d(xa()),
						u = d(Cw());
					function d(c) {
						return c && c.__esModule ? c : { default: c };
					}
				})(Tc)),
			Tc
		);
	}
	var _o = null;
	typeof WebSocket < "u"
		? (_o = WebSocket)
		: typeof MozWebSocket < "u"
			? (_o = MozWebSocket)
			: typeof global < "u"
				? (_o = global.WebSocket || global.MozWebSocket)
				: typeof window < "u"
					? (_o = window.WebSocket || window.MozWebSocket)
					: typeof self < "u" && (_o = self.WebSocket || self.MozWebSocket);
	const Nw = vc(
		Object.freeze(
			Object.defineProperty(
				{ __proto__: null, default: _o },
				Symbol.toStringTag,
				{ value: "Module" },
			),
		),
	);
	var Ec, Dw;
	function fM() {
		var Q;
		if (Dw) return Ec;
		Dw = 1;
		var e = Object.create,
			t = Object.defineProperty,
			r = Object.getOwnPropertyDescriptor,
			n = Object.getOwnPropertyNames,
			o = Object.getPrototypeOf,
			i = Object.prototype.hasOwnProperty,
			s = (P, O) => {
				for (var G in O) t(P, G, { get: O[G], enumerable: !0 });
			},
			a = (P, O, G, de) => {
				if ((O && typeof O == "object") || typeof O == "function")
					for (let H of n(O))
						!i.call(P, H) &&
							H !== G &&
							t(P, H, {
								get: () => O[H],
								enumerable: !(de = r(O, H)) || de.enumerable,
							});
				return P;
			},
			l = (P, O, G) => (
				(G = P != null ? e(o(P)) : {}),
				a(
					!P || !P.__esModule
						? t(G, "default", { value: P, enumerable: !0 })
						: G,
					P,
				)
			),
			u = (P) => a(t({}, "__esModule", { value: !0 }), P),
			d = {};
		s(d, {
			createBrowserInspector: () => S,
			createBrowserReceiver: () => j,
			createInspector: () => x,
			createSkyInspector: () => J,
			createWebSocketInspector: () => ne,
			createWebSocketReceiver: () => fe,
		}),
			(Ec = u(d));
		var c = l(pO()),
			f = Gb;
		function p(P) {
			return typeof P == "string" ? { type: P } : P;
		}
		var h =
				typeof process < "u" &&
				typeof ((Q = process.versions) == null ? void 0 : Q.node) < "u" &&
				typeof document > "u",
			m = { version: "0.4.0" };
		function g(P) {
			typeof window < "u"
				? (window.requestIdleCallback || window.requestAnimationFrame)(P)
				: setTimeout(P, 0);
		}
		var y = l(Xb());
		function b(P) {
			let O = P;
			do O = O._parent;
			while (O != null && O._parent);
			return O;
		}
		function w(P) {
			var G;
			return (
				(typeof P == "string" || (G = b(P)) == null ? void 0 : G.sessionId) ??
				void 0
			);
		}
		var k = {
			filter: () => !0,
			serialize: (P) => P,
			autoStart: !0,
			maxDeferredEvents: 200,
			sanitizeEvent: (P) => P,
			sanitizeContext: (P) => P,
		};
		function x(P, O) {
			function G(H) {
				var be;
				if (O != null && O.filter && !O.filter(H)) return;
				const se =
					(O != null && O.sanitizeContext) || (O != null && O.sanitizeEvent)
						? H
						: { ...H };
				O != null &&
					O.sanitizeContext &&
					(se.type === "@xstate.actor" || se.type === "@xstate.snapshot") &&
					(se.snapshot = {
						...se.snapshot,
						context: O.sanitizeContext(se.snapshot.context),
					}),
					O != null &&
						O.sanitizeEvent &&
						(se.type === "@xstate.event" || se.type === "@xstate.snapshot") &&
						(se.event = O.sanitizeEvent(se.event));
				const oe =
					((be = O == null ? void 0 : O.serialize) == null
						? void 0
						: be.call(O, se)) ?? se;
				P.send(oe);
			}
			return {
				adapter: P,
				actor: (H, se, oe) => {
					var Zw, qw;
					const be = typeof H == "string" ? H : H.sessionId,
						Je =
							(Zw = H == null ? void 0 : H.logic) == null ? void 0 : Zw.config,
						Bt = Je ? (0, y.default)(Je) : void 0,
						Ta =
							((oe == null ? void 0 : oe.rootId) ?? typeof H == "string")
								? void 0
								: w(H),
						_n =
							((oe == null ? void 0 : oe.parentId) ?? typeof H == "string") ||
							(qw = H._parent) == null
								? void 0
								: qw.sessionId,
						Fi = Je ? Je.id : be;
					G({
						type: "@xstate.actor",
						name: Fi,
						sessionId: be,
						createdAt: Date.now().toString(),
						_version: m.version,
						rootId: Ta,
						parentId: _n,
						id: null,
						definition: Bt,
						snapshot: se ?? { status: "active" },
					});
				},
				event: (H, se, oe) => {
					const be = typeof H == "string" ? H : H.sessionId,
						Je =
							oe != null && oe.source
								? typeof oe.source == "string"
									? oe.source
									: oe.source.sessionId
								: void 0;
					G({
						type: "@xstate.event",
						sourceId: Je,
						sessionId: be,
						event: p(se),
						id: Math.random().toString(),
						createdAt: Date.now().toString(),
						rootId: "anonymous",
						_version: m.version,
					});
				},
				snapshot: (H, se, oe) => {
					const be = typeof H == "string" ? H : H.sessionId;
					G({
						type: "@xstate.snapshot",
						snapshot: { status: "active", ...se },
						event: (oe == null ? void 0 : oe.event) ?? { type: "" },
						sessionId: be,
						id: null,
						createdAt: Date.now().toString(),
						rootId: "anonymous",
						_version: m.version,
					});
				},
				inspect: {
					next: (H) => {
						g(function () {
							const oe = L(H);
							oe && G(oe);
						});
					},
				},
				start() {
					var H;
					(H = P.start) == null || H.call(P);
				},
				stop() {
					var H;
					(H = P.stop) == null || H.call(P);
				},
			};
		}
		function L(P) {
			var O, G;
			switch (P.type) {
				case "@xstate.actor": {
					const de = P.actorRef,
						H = de == null ? void 0 : de.logic,
						se = H == null ? void 0 : H.config;
					let oe = de.id;
					oe === de.sessionId && se && (oe = se.id);
					const be =
						typeof se == "object"
							? (0, y.default)(se, (Je, Bt) =>
									typeof Bt == "function" ? { type: Bt.name } : Bt,
								)
							: (0, y.default)({ id: oe });
					return {
						name: oe,
						type: "@xstate.actor",
						definition: be,
						_version: m.version,
						createdAt: Date.now().toString(),
						id: null,
						rootId: P.rootId,
						parentId: (O = P.actorRef._parent) == null ? void 0 : O.sessionId,
						sessionId: P.actorRef.sessionId,
						snapshot: P.actorRef.getSnapshot(),
					};
				}
				case "@xstate.event":
					return {
						type: "@xstate.event",
						event: P.event,
						sourceId: (G = P.sourceRef) == null ? void 0 : G.sessionId,
						sessionId: P.actorRef.sessionId,
						_version: m.version,
						createdAt: Date.now().toString(),
						id: null,
						rootId: P.rootId,
					};
				case "@xstate.snapshot":
					return {
						type: "@xstate.snapshot",
						event: P.event,
						snapshot: JSON.parse((0, y.default)(P.snapshot)),
						sessionId: P.actorRef.sessionId,
						_version: m.version,
						createdAt: Date.now().toString(),
						id: null,
						rootId: P.rootId,
					};
				default: {
					if (P.type.startsWith("@xstate.")) return;
					console.warn(`Unhandled inspection event type: ${P.type}`);
					return;
				}
			}
		}
		var A = class {
				constructor() {}
				start() {}
				stop() {}
				send(P) {}
			},
			N = "@statelyai.connected";
		function C(P) {
			return typeof P == "object" && P !== null && typeof P.type == "string";
		}
		function $(P) {
			return (
				typeof P == "object" &&
				P !== null &&
				typeof P.type == "string" &&
				typeof P._version == "string"
			);
		}
		function S(P) {
			const O =
				(P == null ? void 0 : P.window) ??
				(typeof window > "u" ? void 0 : window);
			if (!O)
				return (
					console.error("Window does not exist; inspector cannot be started."),
					new A()
				);
			const G = {
					...k,
					url: "https://stately.ai/inspect",
					filter: () => !0,
					serialize: (se) => JSON.parse((0, c.default)(se)),
					autoStart: !0,
					iframe: null,
					...P,
					window: O,
				},
				de = new te(G),
				H = x(de, G);
			return G.autoStart && H.start(), H;
		}
		var z = { replayCount: 0, window: typeof window < "u" ? window : void 0 };
		function j(P) {
			const G = { ...z, ...P }.window,
				de = G.self === G.top ? G.opener : G.parent,
				H = new Set();
			G.addEventListener("message", (oe) => {
				$(oe.data) &&
					H.forEach((be) => {
						var Je;
						return (Je = be.next) == null ? void 0 : Je.call(be, oe.data);
					});
			});
			const se = {
				subscribe(oe) {
					const be = (0, f.toObserver)(oe);
					return (
						H.add(be),
						{
							unsubscribe() {
								H.delete(be);
							},
						}
					);
				},
			};
			return de && de.postMessage({ type: N }, "*"), se;
		}
		var te = class {
				constructor(P) {
					K(this, "status", "disconnected");
					K(this, "deferredEvents", []);
					K(this, "targetWindow", null);
					this.options = P;
				}
				start() {
					var P;
					(this.targetWindow = this.options.iframe
						? null
						: this.options.window.open(
								String(this.options.url),
								"xstateinspector",
							)),
						this.options.iframe &&
							(this.options.iframe.addEventListener("load", () => {
								var O;
								this.targetWindow =
									((O = this.options.iframe) == null
										? void 0
										: O.contentWindow) ?? null;
							}),
							(P = this.options.iframe) == null ||
								P.setAttribute("src", String(this.options.url))),
						this.options.window.addEventListener("message", (O) => {
							C(O.data) &&
								O.data.type === "@statelyai.connected" &&
								((this.status = "connected"),
								this.deferredEvents.forEach((G) => {
									var H;
									const de = this.options.serialize(G);
									(H = this.targetWindow) == null || H.postMessage(de, "*");
								}));
						});
				}
				stop() {
					var P;
					(P = this.targetWindow) == null ||
						P.postMessage({ type: "@statelyai.disconnected" }, "*"),
						(this.status = "disconnected");
				}
				send(P) {
					var G;
					if (this.options.filter(P)) {
						if (this.options.send) this.options.send(P);
						else if (this.status === "connected") {
							const de = this.options.serialize(P);
							(G = this.targetWindow) == null || G.postMessage(de, "*");
						}
						this.deferredEvents.push(P),
							this.deferredEvents.length > this.options.maxDeferredEvents &&
								this.deferredEvents.shift();
					}
				}
			},
			re = l(fO()),
			E = tM,
			V = pM();
		function J(P = {}) {
			const { host: O, apiBaseURL: G } = {
					host: "stately-sky-beta.mellson.partykit.dev",
					apiBaseURL: "https://stately.ai/registry/api/sky",
				},
				de = G.replace("/api/sky", ""),
				{ apiKey: H, onerror: se, ...oe } = P,
				be = (0, V.v4)(),
				Je = `inspect-${be}`,
				Bt = new re.default({ host: O, room: Je, WebSocket: h ? Nw : void 0 }),
				Ta = `${de}/inspect/${be}`;
			return (
				(Bt.onerror = se ?? console.error),
				(Bt.onopen = () => {
					console.log("Connected to Sky, link to your live inspect session:"),
						console.log(Ta);
				}),
				h
					? x({
							...oe,
							send(_n) {
								const Fi = H ? { apiKey: H, ..._n } : _n;
								Bt.send((0, E.stringify)(Fi));
							},
						})
					: S({
							...oe,
							url: Ta,
							send(_n) {
								const Fi = H ? { apiKey: H, ..._n } : _n;
								Bt.send((0, E.stringify)(Fi));
							},
						})
			);
		}
		var ie = l(Nw),
			W = l(Xb()),
			ee = Gb,
			le = class {
				constructor(P) {
					K(this, "ws");
					K(this, "status", "closed");
					K(this, "deferredEvents", []);
					K(this, "options");
					this.options = {
						...k,
						filter: () => !0,
						serialize: (O) => JSON.parse((0, W.default)(O)),
						autoStart: !0,
						url: "ws://localhost:8080",
						...P,
					};
				}
				start() {
					const P = () => {
						(this.ws = new ie.default(this.options.url)),
							(this.ws.onopen = () => {
								console.log("websocket open"),
									(this.status = "open"),
									this.deferredEvents.forEach((O) => {
										const G = k.serialize(O),
											de = this.options.serialize(G);
										this.ws.send((0, W.default)(de));
									});
							}),
							(this.ws.onclose = () => {
								console.log("websocket closed");
							}),
							(this.ws.onerror = async (O) => {
								console.error("websocket error", O),
									await new Promise((G) => setTimeout(G, 5e3)),
									console.warn("restarting"),
									P();
							}),
							(this.ws.onmessage = (O) => {
								typeof O.data == "string" && console.log("message", O.data);
							});
					};
					P();
				}
				stop() {
					this.ws.close(), (this.status = "closed");
				}
				send(P) {
					this.status === "open"
						? this.ws.send((0, W.default)(P))
						: (this.deferredEvents.push(P),
							this.deferredEvents.length > this.options.maxDeferredEvents &&
								this.deferredEvents.shift());
				}
			};
		function ne(P) {
			const O = new le(P);
			return x(O, P);
		}
		function fe(P) {
			const O = { server: "ws://localhost:8080", ...P },
				G = new Set(),
				de = new ie.default(O.server);
			return (
				(de.onopen = () => {
					console.log("websocket open"),
						(de.onmessage = (se) => {
							if (typeof se.data != "string") return;
							console.log("message", se.data);
							const oe = JSON.parse(se.data);
							G.forEach((be) => {
								var Je;
								(Je = be.next) == null || Je.call(be, oe);
							});
						});
				}),
				{
					subscribe(se) {
						const oe = (0, ee.toObserver)(se);
						return (
							G.add(oe),
							{
								unsubscribe() {
									G.delete(oe);
								},
							}
						);
					},
				}
			);
		}
		return Ec;
	}
	fM();
	function hM(e, t, r = "REDACTED") {
		return t.reduce((n, o) => {
			var s;
			const i = new URL(n);
			if (o.type === "Path") {
				const a = i.pathname.split("/"),
					l = o.path.split("/");
				if (
					l.every((d, c) =>
						d === ":redacted" || d === ":keep" ? !0 : a[c] === d,
					)
				) {
					const d = a.map((c, f) =>
						l[f] === ":redacted" ? r : (l[f] === ":keep", c),
					);
					i.pathname = d.join("/");
				}
			} else
				o.type === "SearchParam" &&
					o.param &&
					(!((s = o.options) != null && s.path) ||
						i.pathname.startsWith(o.options.path)) &&
					i.searchParams.has(o.param) &&
					i.searchParams.set(o.param, r);
			return i.toString();
		}, e);
	}
	const mM = !1;
	let jw;
	class gM {
		constructor() {
			(this.version = Qo),
				(this.supportsInlineSessionContext = !0),
				(this.config = {}),
				(this.urlRedactions = []),
				(this.explicitLanguages = new Map()),
				(this.events = lk()),
				(this._debugEnabled = mM),
				(this.manualPopup = new Wb());
			const t = window.location.hostname,
				r = t.match(/^\d+\.\d+\.\d+\.\d+$/),
				n = window.SKYRA_CONFIG || {},
				o = (n == null ? void 0 : n.cookieDomain) ?? IA(t);
			Yt("Cookie settings:", { isIp: r, tld: o }),
				(this.cookieStorage = new TA({
					domain: r ? void 0 : o,
					expires: 31536e3,
					path: "/",
				})),
				"skyraStart" in window &&
					typeof window.skyraStart == "function" &&
					setTimeout(() => {
						window.skyraStart();
					}, 0),
				(this.unstable_headless = new zA(this));
		}
		on(t, r) {
			this.events.on(t, r);
		}
		off(t, r) {
			this.events.off(t, r);
		}
		setConfig(t) {
			this.config = t;
		}
		getRendererVariant(t, r = "classic") {
			return this.normalizedConfig
				? $g(this.normalizedConfig, t, r)
				: "classic";
		}
		setTraits(t, r) {
			const n = typeof t == "string" ? r : t;
			if (!n) {
				console.warn("[Skyra] setTraits() called without traits");
				return;
			}
			const o = this.getAdapter("setTraits");
			o && o.send({ type: "setTraits", traits: n, mode: "merge" });
		}
		hideSurveys(t) {
			const r = this.getAdapter("hideSurveys");
			r && r.send({ type: "hideSurveys", ...t });
		}
		showSurveys(t) {
			const r = this.getAdapter("showSurveys");
			r && r.send({ type: "showSurveys", ...t });
		}
		async syncTraits(t, r) {}
		setLanguage(t) {
			const r = this.getAdapter("setLanguage");
			r && r.send({ type: "setLanguage", language: t });
		}
		getLanguage() {
			const t = this.getAdapter("getLanguage");
			if (t) return t.getSnapshot().context.state._l;
		}
		getAvailableLanguages() {
			const t = this.getAdapter("getAvailableLanguages");
			if (!t) return [];
			const r = t.getSnapshot().context.surveys;
			if (r.length === 0) return [];
			const n = r[0],
				o = [];
			if ((n.language && o.push(n.language), n.languages))
				for (const i of n.languages) o.push({ code: i.code, name: i.name });
			return o;
		}
		debug(...t) {
			this._debugEnabled && console.log(...t);
		}
		surveyById(t) {
			const r = this.getAdapter("surveyById");
			return r == null ? void 0 : r.surveyById(t);
		}
		surveyIdBySlug(t) {
			const r = this.getAdapter("surveyIdBySlug");
			return r == null ? void 0 : r.surveyIdBySlug(t);
		}
		get apiHost() {
			var t;
			return (
				((t = this.config) == null ? void 0 : t.apiHost) ??
				"https://ingest.skyra.no"
			);
		}
		get decisionHost() {
			var t;
			return (
				((t = this.config) == null ? void 0 : t.decisionHost) ??
				"https://ingest.skyra.no"
			);
		}
		start(t = {}) {
			return this.startController(t);
		}
		startController(t, r) {
			if (this._adapter)
				return (
					console.error("skyra.start() was called multiple times"),
					this._adapter
				);
			const n = window.SKYRA_CONFIG || {},
				o = Ig(n, t);
			this.normalizedConfig = o;
			const i = { ...n, ...t };
			this.manualCookieConsent = i.cookieConsent ?? i.consent;
			const s = window.location.href;
			if (
				(!document.querySelector(o.selector) &&
					document.readyState !== "loading" &&
					console.error(
						`[Skyra] Could not find DOM element with selector "${o.selector}"`,
					),
				(this._adapter = SA(
					{
						org: o.org,
						url: s,
						cookieStorage: this.cookieStorage,
						store: o.store,
						apiHost: this.apiHost,
						decisionHost: this.decisionHost,
						traits: o.traits,
						testMode: o.testMode,
						surveyOverrides: o.surveyOverrides,
						resolveRendererVariant: (c, f) => this.getRendererVariant(c, f),
						selector: o.selector,
						consent: o.consent,
					},
					jw,
				)),
				this._adapter.on("*", (c) => {
					this.events.emit(c.type, c);
				}),
				r)
			) {
				const c = this._adapter,
					f = () => {
						c.off("ready", f), c.send({ type: "startSurvey", slug: r });
					};
				c.on("ready", f);
			}
			this.stopObservingNavigation = EA(() => this.reload());
			const l = this._adapter.getActor(),
				u = cO(
					() => l.getSnapshot().context,
					(c, f) => this.openSurvey(c, { trigger: f }),
					(c) => this.getExplicitLanguage(c),
				),
				d = l.subscribe(u.update);
			return (
				(this.stopButtons = () => {
					d.unsubscribe(), u.stop();
				}),
				this._adapter.start(),
				this._adapter
			);
		}
		stop() {
			var r, n;
			(r = this.stopButtons) == null || r.call(this),
				(this.stopButtons = void 0),
				this.manualPopup.close(),
				(n = this.stopObservingNavigation) == null || n.call(this),
				(this.stopObservingNavigation = void 0),
				this._adapter && (this._adapter.stop(), (this._adapter = void 0)),
				document.querySelectorAll("skyra-survey").forEach((o) => o.remove());
		}
		restart(t = {}) {
			return this.stop(), this.start(t);
		}
		reload() {
			const t = this.getAdapter("reload");
			t && t.send({ type: "reload", url: window.location.href });
		}
		setConsent(t) {
			this.manualCookieConsent = t;
			const r = this.getAdapter("setConsent");
			r && r.send({ type: "setConsent", value: t });
		}
		getAdapter(t) {
			if (!this._adapter) {
				console.warn(
					`[Skyra] ${t}() called before skyra.start(). Controller not initialized.`,
				);
				return;
			}
			return this._adapter;
		}
		get controller() {
			return this._adapter ?? null;
		}
		get previewController() {
			return this.previewMachine ?? null;
		}
		preview({ slug: t, target: r, popup: n }) {
			if (n) return dO(t, n);
			const o = Uu(t);
			(this.normalizedConfig = Ig(window.SKYRA_CONFIG || {}, { org: o })),
				this.previewMachine
					? this.previewMachine.send({ type: "setOrg", org: o })
					: ((this.previewMachine = vt(xA, {
							inspect: jw,
							input: {
								url: window.location.href,
								org: o,
								apiHost: this.apiHost,
								cookieStorage: this.cookieStorage,
								previewTarget: r,
							},
						})),
						this.previewMachine.start()),
				this.previewMachine.send({ type: "previewSurvey", slug: t, target: r });
		}
		inject(t = {}) {
			if (
				(console.warn(
					"[Skyra] inject() is deprecated. Use start() for automatic delivery or openSurvey() for a specific manual survey.",
				),
				!("slug" in t))
			)
				return this.start(t);
			const { slug: r, traits: n, selector: o, test: i, cookieConsent: s } = t;
			return this.startController(
				{
					org: Uu(r),
					...(n !== void 0 && { traits: n }),
					...(o !== void 0 && { cssSelector: o }),
					...(i !== void 0 && { testMode: i }),
					...(s !== void 0 && { cookieConsent: s }),
				},
				r,
			);
		}
		openSurvey(t, r) {
			var a, l;
			const n = window.SKYRA_CONFIG,
				o = Uu(t),
				i =
					((a = this.normalizedConfig) == null ? void 0 : a.org) === o
						? this.normalizedConfig
						: (n == null ? void 0 : n.org) === o
							? n
							: void 0,
				s = this._adapter;
			return this.manualPopup.open(t, r, {
				automaticOpen: !!(
					s != null && s.getActor().getSnapshot().context.popupCapture
				),
				retry: () => this.openSurvey(t, r),
				visibility: (u) =>
					s == null ? void 0 : s.send({ type: "manualVisibility", active: u }),
				apiHost: this.apiHost,
				url: this.getUrl(),
				language: this.getExplicitLanguage(t),
				sessionStorage: () =>
					eO(this.cookieStorage, () => {
						var u, d;
						return (
							this.manualCookieConsent === !0 &&
							!((u = this.normalizedConfig) != null && u.store) &&
							((d = this._adapter) == null
								? void 0
								: d.getSnapshot().context.orgSlug) === o
						);
					}),
				traits:
					((l = this._adapter) == null
						? void 0
						: l.getSnapshot().context.orgSlug) === o
						? (this._adapter.getSnapshot().context.traits ??
							(i == null ? void 0 : i.traits))
						: i == null
							? void 0
							: i.traits,
				resolveRenderer: (u) => {
					var d, c;
					return i && "rendererVariantExplicit" in i
						? $g(i, t, u)
						: (((c =
								(d = i == null ? void 0 : i.surveyOverrides) == null
									? void 0
									: d[t]) == null
								? void 0
								: c.rendererVariant) ??
								(i == null ? void 0 : i.rendererVariant) ??
								u);
				},
				emit: (u) => this.events.emit(u.type, u),
			});
		}
		redactPathname(t) {
			this.urlRedactions.push({ type: "Path", path: t });
		}
		redactSearchParam(t, r) {
			this.urlRedactions.push({ type: "SearchParam", param: t, options: r });
		}
		setExplicitLanguage(t, r) {
			this.explicitLanguages.set(t, r);
		}
		getExplicitLanguage(t) {
			return this.explicitLanguages.get(t);
		}
		getUrl() {
			return hM(window.location.href, this.urlRedactions);
		}
		debugInfo(t) {
			var s;
			const r = (t == null ? void 0 : t.format) ?? "console",
				n = t == null ? void 0 : t.survey,
				o = this.getAdapter("debugInfo");
			if (!o) return null;
			const i = o.getDebugInfo(this.cookieStorage, n);
			if (r === "json") return i;
			console.group("🔍 Skyra Debug Info"),
				console.group("⚙ Configuration"),
				console.table(i.config),
				console.groupEnd(),
				console.group("🏃 Runtime"),
				console.table(i.runtime),
				console.groupEnd(),
				console.group("📋 Survey Details");
			for (const a of i.details) {
				const l = a.eligible ? "✅" : "❌",
					d =
						(((s = a.issues) == null ? void 0 : s.length) ?? 0) > 0 ? "!" : "";
				(a.eligible ? console.group : console.groupCollapsed)(
					`${l} ${d} ${a.slug} (${a.renderType})`,
				);
				const f = {
					id: a.id,
					name: a.name,
					isLive: a.isLive,
					publishingState: a.publishingState,
					numCards: a.numCards,
					eligible: a.eligible,
					capturePercent: `${a.capturePercent}%`,
					priorityScore: a.priorityScore,
				};
				a.renderType === "Inline" && (f.domElement = a.domElement),
					console.table(f),
					a.state && console.log("State:", a.state),
					a.reasons &&
						(console.log("❌ Not eligible because:"),
						a.reasons.forEach((p) => console.log(`  • ${p}`))),
					a.issues &&
						(console.log("! Issues:"),
						a.issues.forEach((p) => console.log(`  • ${p}`))),
					console.groupEnd();
			}
			return console.groupEnd(), console.groupEnd(), i;
		}
		async unstable_sessionInit(t) {
			return PA(await this.unstableEventHost(t.survey), t);
		}
		async unstable_postCardValue(t) {
			return RA(await this.unstableEventHost(t.survey), t);
		}
		async unstableEventHost(t) {
			var r;
			return {
				apiHost: this.apiHost,
				cookieStorage: await AA(
					this._adapter,
					(r = this.normalizedConfig) == null ? void 0 : r.store,
					this.cookieStorage,
					t,
				),
				getLanguage: () => this.getLanguage(),
				getUrl: () => this.getUrl(),
			};
		}
	}
	function Ac(e, t, r, n) {
		if (!e) return;
		const o = new CustomEvent(t, { detail: r, bubbles: !0, composed: !0 });
		e.dispatchEvent(o), n == null || n(o);
	}
	function yM(e, t, r, n) {
		return e.ready || e.terminal
			? !1
			: (Ac(t, "skyra-ready", r, n), (e.ready = !0), !0);
	}
	function So(e, t, r, n, o) {
		return e.ready || e.terminal ? !1 : (Ac(t, r, n, o), (e.terminal = !0), !0);
	}
	function vM(e, t, r) {
		if (!t)
			return {
				slug: e,
				code: "survey_not_found",
				message: `Inline survey "${e}" was not found.`,
			};
		if (t.renderType !== "Inline")
			return {
				slug: e,
				code: "not_inline",
				message: `Survey "${e}" is not configured as an inline survey.`,
			};
		if (!r)
			return {
				slug: e,
				code: "not_eligible",
				message: `Inline survey "${e}" is not eligible on this page.`,
			};
	}
	function bM(e, t) {
		return t.code === "not_eligible"
			? {
					name: "skyra-unavailable",
					detail: { slug: e, code: "not_eligible", message: t.message },
				}
			: {
					name: "skyra-error",
					detail: { slug: e, code: t.code, message: t.message, cause: t.cause },
				};
	}
	function wM(e) {
		return {
			slug: e,
			code: "controller_unavailable",
			message:
				"Skyra controller was not available before the inline survey timed out.",
		};
	}
	function kM(e) {
		return {
			slug: e,
			code: "unsupported_controller_version",
			message: "Inline lifecycle events require the Skyra V2 controller.",
		};
	}
	function Rr(e) {
		const t = e == null ? void 0 : e.getRootNode();
		return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t.host : null;
	}
	const It = new gM();
	if (typeof window < "u") {
		window.skyra || ((window.skyra = It), lO((r, n) => It.openSurvey(r, n))),
			window.SKYRA_CONFIG ||
				(window.SKYRA_CONFIG = { autoStart: !0, org: "", testMode: !1 });
		const e =
				((Hw = window.SKYRA_CONFIG) == null ? void 0 : Hw.autoStart) !== !1,
			t = !!((Vw = window.SKYRA_CONFIG) != null && Vw.org);
		e && t
			? It.start()
			: e && !t && console.warn("Skyra: org is not specified in SKYRA_CONFIG");
	}
	function Pc({ capture: e, variables: t }) {
		return _(Hb, { capture: e, api: It, variables: t });
	}
	function Bw({
		slug: e,
		inline: t,
		cookieConsent: r,
		consent: n = !0,
		lang: o,
		"session-context": i,
		variables: s,
		onReady: a,
		onUnavailable: l,
		onError: u,
	}) {
		const [d, c] = De(0),
			[f, p] = De(),
			h = Nr(() => _I(s), [s]),
			m = 30,
			g = ke(null),
			y = ke({ ready: !1, terminal: !1 }),
			b = ke(u);
		b.current = u;
		const w = It.controller;
		Te(() => {
			o && It.setExplicitLanguage(e, o);
		}, [e, o]),
			Te(() => {
				var $;
				if (!w && It.controller) {
					c((S) => S + 1);
					return;
				}
				if (!It.controller && d < m) {
					const S = setInterval(() => {
						It.controller ? (clearInterval(S), c(0)) : c((z) => z + 1);
					}, 100);
					return () => clearInterval(S);
				}
				d >= m &&
					!It.controller &&
					((($ = window.SKYRA_CONFIG) == null ? void 0 : $.autoStart) !== !1 &&
						Yt(`Skyra survey (${e}): No controller found after ${m} attempts`),
					So(y.current, Rr(g.current), "skyra-error", wM(e), u));
			}, [e, d, w, u]),
			Te(() => {
				var te, re;
				if (!w) return;
				const $ = `${e}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
				let S;
				if (i !== void 0) {
					try {
						S = cA.parse(JSON.parse(i));
					} catch {
						So(
							y.current,
							Rr(g.current),
							"skyra-error",
							{
								slug: e,
								code: "session_init_failed",
								message: "Invalid inline session context.",
							},
							b.current,
						);
						return;
					}
					p($);
				}
				let z = !1;
				const j = () => {
					z ||
						((z = !0),
						w.send({
							type: "surveyMounted",
							slug: e,
							instanceId: $,
							...(S ? { sessionContext: S } : {}),
						}));
				};
				return (
					(te = w.on) == null || te.call(w, "ready", j),
					((re = w.getSnapshot) == null ? void 0 : re.call(w).value) ===
						"Ready" && j(),
					() => {
						var E;
						(E = w.off) == null || E.call(w, "ready", j),
							S &&
								z &&
								w.send({ type: "surveyUnmounted", slug: e, instanceId: $ });
					}
				);
			}, [e, w, i]);
		const k = (w == null ? void 0 : w.getVersion()) === "v2";
		Te(() => {
			!w ||
				k ||
				y.current.terminal ||
				So(y.current, Rr(g.current), "skyra-unavailable", kM(e), l);
		}, [w, k, e, l]);
		const x = k ? w.getActor() : void 0,
			L = Ve(x, ($) => {
				if (!(!$ || !w))
					return i !== void 0
						? f
							? $.context.inlineCaptures[ta(f)]
							: void 0
						: w.findCaptureBySlug(e);
			}),
			A = x ? L : void 0;
		Te(() => {
			if (!A) return;
			let $ = !1;
			const S = A.subscribe((z) => {
				var te;
				if ($ || z.status !== "done") return;
				const j = (te = z.output) == null ? void 0 : te.type;
				(j !== "completed" && j !== "rejected") ||
					(($ = !0),
					Ac(
						Rr(g.current),
						j === "completed" ? "skyra-complete" : "skyra-close",
						{
							slug: e,
							surveyId: z.context.survey.id,
							sessionId: z.context.sessionId,
						},
					));
			});
			return () => S.unsubscribe();
		}, [A, e]);
		const N = Ve(x, ($) => {
				var j, te, re;
				if (!$) return;
				const S =
						(j = $.context.surveys) == null
							? void 0
							: j.find((E) => E.fullSlug === e),
					z =
						i !== void 0
							? (S == null ? void 0 : S.renderType) === "Inline"
							: (te = $.context.inlineSurveys) == null
								? void 0
								: te.some((E) => E.fullSlug === e);
				return {
					ready: $.value === "Ready",
					survey: S,
					isInlineEligible: z,
					failure:
						(re = $.context.inlineFailures) == null ? void 0 : re[f ?? e],
				};
			}),
			C = x ? N : void 0;
		return (
			Te(() => {
				if (!A || y.current.ready || y.current.terminal) return;
				const $ = A.getSnapshot(),
					S = $.context.survey,
					z = $.context.sessionId;
				!S ||
					S.renderType !== "Inline" ||
					!z ||
					yM(
						y.current,
						Rr(g.current),
						{ slug: e, surveyId: S.id, sessionId: z },
						a,
					);
			}, [A, e, a]),
			Te(() => {
				if (!(C != null && C.failure) || y.current.ready || y.current.terminal)
					return;
				const $ = bM(e, C.failure);
				$.name === "skyra-unavailable"
					? So(y.current, Rr(g.current), $.name, $.detail, l)
					: So(y.current, Rr(g.current), $.name, $.detail, u);
			}, [C == null ? void 0 : C.failure, e, l, u]),
			Te(() => {
				if (
					!(C != null && C.ready) ||
					A ||
					C.failure ||
					y.current.ready ||
					y.current.terminal
				)
					return;
				const $ = window.setTimeout(() => {
					if (y.current.ready || y.current.terminal) return;
					const S = vM(e, C.survey, C.isInlineEligible);
					S && So(y.current, Rr(g.current), "skyra-unavailable", S, l);
				}, 100);
				return () => window.clearTimeout($);
			}, [A, C, e, l]),
			_(Tt, {
				children: [
					_("span", { ref: g, hidden: !0 }),
					A ? _(Pc, { capture: A, variables: h }) : null,
				],
			})
		);
	}
	function Uw({ slug: e }) {
		const t = It.previewController,
			r = Ve(t ?? void 0, (n) => (n == null ? void 0 : n.context.machine));
		return r ? _(Pc, { capture: r }) : null;
	}
	return (
		typeof customElements.get("skyra-survey") < "u" ||
			wd(
				Bw,
				"skyra-survey",
				[
					"slug",
					"inline",
					"consent",
					"cookieConsent",
					"lang",
					"session-context",
					"variables",
					"onReady",
					"onUnavailable",
					"onError",
				],
				{ shadow: !0 },
			),
		typeof customElements.get("skyra-preview") < "u" ||
			wd(Uw, "skyra-preview", ["slug"], { shadow: !0 }),
		(yt.Survey = Bw),
		(yt.SurveyPreview = Uw),
		(yt.SurveyWidget = Pc),
		Object.defineProperty(yt, Symbol.toStringTag, { value: "Module" }),
		yt
	);
})({});
