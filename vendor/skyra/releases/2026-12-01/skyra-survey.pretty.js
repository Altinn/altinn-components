var QR = Object.defineProperty;
var eP = (ct, tt, ce) =>
	tt in ct
		? QR(ct, tt, { enumerable: !0, configurable: !0, writable: !0, value: ce })
		: (ct[tt] = ce);
var W = (ct, tt, ce) => eP(ct, typeof tt != "symbol" ? tt + "" : tt, ce);
var skyraSurvey = (function (ct) {
	"use strict";
	var lb, Hu, Ys, Xs, Vu, Zu, qu, Wu, Ku, Ju, Qs, ea, Gu, Yu, ub, cb;
	var tt,
		ce,
		Xu,
		Qu,
		Sr,
		ec,
		tc,
		rc,
		nc,
		ra,
		na,
		oa,
		oc,
		Qn = {},
		ic = [],
		fb = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
		gi = Array.isArray;
	function yt(e, t) {
		for (var r in t) e[r] = t[r];
		return e;
	}
	function ia(e) {
		e && e.parentNode && e.parentNode.removeChild(e);
	}
	function rn(e, t, r) {
		var n,
			o,
			i,
			s = {};
		for (i in t)
			i == "key" ? (n = t[i]) : i == "ref" ? (o = t[i]) : (s[i] = t[i]);
		if (
			(arguments.length > 2 &&
				(s.children = arguments.length > 3 ? tt.call(arguments, 2) : r),
			typeof e == "function" && e.defaultProps != null)
		)
			for (i in e.defaultProps) s[i] === void 0 && (s[i] = e.defaultProps[i]);
		return eo(e, s, n, o, null);
	}
	function eo(e, t, r, n, o) {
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
			__v: o ?? ++Xu,
			__i: -1,
			__u: 0,
		};
		return o == null && ce.vnode != null && ce.vnode(i), i;
	}
	function vt(e) {
		return e.children;
	}
	function to(e, t) {
		(this.props = e), (this.context = t);
	}
	function nn(e, t) {
		if (t == null) return e.__ ? nn(e.__, e.__i + 1) : null;
		for (var r; t < e.__k.length; t++)
			if ((r = e.__k[t]) != null && r.__e != null) return r.__e;
		return typeof e.type == "function" ? nn(e) : null;
	}
	function sc(e) {
		var t, r;
		if ((e = e.__) != null && e.__c != null) {
			for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++)
				if ((r = e.__k[t]) != null && r.__e != null) {
					e.__e = e.__c.base = r.__e;
					break;
				}
			return sc(e);
		}
	}
	function sa(e) {
		((!e.__d && (e.__d = !0) && Sr.push(e) && !mi.__r++) ||
			ec != ce.debounceRendering) &&
			((ec = ce.debounceRendering) || tc)(mi);
	}
	function mi() {
		for (var e, t, r, n, o, i, s, a = 1; Sr.length; )
			Sr.length > a && Sr.sort(rc),
				(e = Sr.shift()),
				(a = Sr.length),
				e.__d &&
					((r = void 0),
					(n = void 0),
					(o = (n = (t = e).__v).__e),
					(i = []),
					(s = []),
					t.__P &&
						(((r = yt({}, n)).__v = n.__v + 1),
						ce.vnode && ce.vnode(r),
						aa(
							t.__P,
							r,
							n,
							t.__n,
							t.__P.namespaceURI,
							32 & n.__u ? [o] : null,
							i,
							o ?? nn(n),
							!!(32 & n.__u),
							s,
						),
						(r.__v = n.__v),
						(r.__.__k[r.__i] = r),
						dc(i, r, s),
						(n.__e = n.__ = null),
						r.__e != o && sc(r)));
		mi.__r = 0;
	}
	function ac(e, t, r, n, o, i, s, a, l, u, d) {
		var c,
			f,
			p,
			h,
			g,
			y,
			v,
			b = (n && n.__k) || ic,
			w = t.length;
		for (l = hb(r, t, b, l, w), c = 0; c < w; c++)
			(p = r.__k[c]) != null &&
				((f = p.__i == -1 ? Qn : b[p.__i] || Qn),
				(p.__i = c),
				(y = aa(e, p, f, o, i, s, a, l, u, d)),
				(h = p.__e),
				p.ref &&
					f.ref != p.ref &&
					(f.ref && ua(f.ref, null, p), d.push(p.ref, p.__c || h, p)),
				g == null && h != null && (g = h),
				(v = !!(4 & p.__u)) || f.__k === p.__k
					? (l = lc(p, l, e, v))
					: typeof p.type == "function" && y !== void 0
						? (l = y)
						: h && (l = h.nextSibling),
				(p.__u &= -7));
		return (r.__e = g), l;
	}
	function hb(e, t, r, n, o) {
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
						? (s = e.__k[i] = eo(null, s, null, null, null))
						: gi(s)
							? (s = e.__k[i] = eo(vt, { children: s }, null, null, null))
							: s.constructor === void 0 && s.__b > 0
								? (s = e.__k[i] =
										eo(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v))
								: (e.__k[i] = s),
					(l = i + f),
					(s.__ = e),
					(s.__b = e.__b + 1),
					(a = null),
					(u = s.__i = gb(s, r, l, c)) != -1 &&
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
					(a.__e == n && (n = nn(a)), fc(a, a));
		return n;
	}
	function lc(e, t, r, n) {
		var o, i;
		if (typeof e.type == "function") {
			for (o = e.__k, i = 0; o && i < o.length; i++)
				o[i] && ((o[i].__ = e), (t = lc(o[i], t, r, n)));
			return t;
		}
		e.__e != t &&
			(n &&
				(t && e.type && !t.parentNode && (t = nn(e)),
				r.insertBefore(e.__e, t || null)),
			(t = e.__e));
		do t = t && t.nextSibling;
		while (t != null && t.nodeType == 8);
		return t;
	}
	function gb(e, t, r, n) {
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
	function uc(e, t, r) {
		t[0] == "-"
			? e.setProperty(t, r ?? "")
			: (e[t] =
					r == null ? "" : typeof r != "number" || fb.test(t) ? r : r + "px");
	}
	function yi(e, t, r, n, o) {
		var i, s;
		e: if (t == "style")
			if (typeof r == "string") e.style.cssText = r;
			else {
				if ((typeof n == "string" && (e.style.cssText = n = ""), n))
					for (t in n) (r && t in r) || uc(e.style, t, "");
				if (r) for (t in r) (n && r[t] == n[t]) || uc(e.style, t, r[t]);
			}
		else if (t[0] == "o" && t[1] == "n")
			(i = t != (t = t.replace(nc, "$1"))),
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
						: ((r.u = ra), e.addEventListener(t, i ? oa : na, i))
					: e.removeEventListener(t, i ? oa : na, i);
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
	function cc(e) {
		return function (t) {
			if (this.l) {
				var r = this.l[t.type + e];
				if (t.t == null) t.t = ra++;
				else if (t.t < r.u) return;
				return r(ce.event ? ce.event(t) : t);
			}
		};
	}
	function aa(e, t, r, n, o, i, s, a, l, u) {
		var d,
			c,
			f,
			p,
			h,
			g,
			y,
			v,
			b,
			w,
			_,
			x,
			P,
			M,
			A,
			I,
			R,
			S = t.type;
		if (t.constructor !== void 0) return null;
		128 & r.__u && ((l = !!(32 & r.__u)), (i = [(a = t.__e = r.__e)])),
			(d = ce.__b) && d(t);
		e: if (typeof S == "function")
			try {
				if (
					((v = t.props),
					(b = "prototype" in S && S.prototype.render),
					(w = (d = S.contextType) && n[d.__c]),
					(_ = d ? (w ? w.props.value : d.__) : n),
					r.__c
						? (y = (c = t.__c = r.__c).__ = c.__E)
						: (b
								? (t.__c = c = new S(v, _))
								: ((t.__c = c = new to(v, _)),
									(c.constructor = S),
									(c.render = yb)),
							w && w.sub(c),
							c.state || (c.state = {}),
							(c.__n = n),
							(f = c.__d = !0),
							(c.__h = []),
							(c._sb = [])),
					b && c.__s == null && (c.__s = c.state),
					b &&
						S.getDerivedStateFromProps != null &&
						(c.__s == c.state && (c.__s = yt({}, c.__s)),
						yt(c.__s, S.getDerivedStateFromProps(v, c.__s))),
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
							v !== p &&
							c.componentWillReceiveProps != null &&
							c.componentWillReceiveProps(v, _),
						t.__v == r.__v ||
							(!c.__e &&
								c.shouldComponentUpdate != null &&
								c.shouldComponentUpdate(v, c.__s, _) === !1))
					) {
						for (
							t.__v != r.__v &&
								((c.props = v), (c.state = c.__s), (c.__d = !1)),
								t.__e = r.__e,
								t.__k = r.__k,
								t.__k.some(function (E) {
									E && (E.__ = t);
								}),
								x = 0;
							x < c._sb.length;
							x++
						)
							c.__h.push(c._sb[x]);
						(c._sb = []), c.__h.length && s.push(c);
						break e;
					}
					c.componentWillUpdate != null && c.componentWillUpdate(v, c.__s, _),
						b &&
							c.componentDidUpdate != null &&
							c.__h.push(function () {
								c.componentDidUpdate(p, h, g);
							});
				}
				if (
					((c.context = _),
					(c.props = v),
					(c.__P = e),
					(c.__e = !1),
					(P = ce.__r),
					(M = 0),
					b)
				) {
					for (
						c.state = c.__s,
							c.__d = !1,
							P && P(t),
							d = c.render(c.props, c.state, c.context),
							A = 0;
						A < c._sb.length;
						A++
					)
						c.__h.push(c._sb[A]);
					c._sb = [];
				} else
					do
						(c.__d = !1),
							P && P(t),
							(d = c.render(c.props, c.state, c.context)),
							(c.state = c.__s);
					while (c.__d && ++M < 25);
				(c.state = c.__s),
					c.getChildContext != null && (n = yt(yt({}, n), c.getChildContext())),
					b &&
						!f &&
						c.getSnapshotBeforeUpdate != null &&
						(g = c.getSnapshotBeforeUpdate(p, h)),
					(I = d),
					d != null &&
						d.type === vt &&
						d.key == null &&
						(I = pc(d.props.children)),
					(a = ac(e, gi(I) ? I : [I], t, r, n, o, i, s, a, l, u)),
					(c.base = t.__e),
					(t.__u &= -161),
					c.__h.length && s.push(c),
					y && (c.__E = c.__ = null);
			} catch (E) {
				if (((t.__v = null), l || i != null))
					if (E.then) {
						for (
							t.__u |= l ? 160 : 128;
							a && a.nodeType == 8 && a.nextSibling;
						)
							a = a.nextSibling;
						(i[i.indexOf(a)] = null), (t.__e = a);
					} else {
						for (R = i.length; R--; ) ia(i[R]);
						la(t);
					}
				else (t.__e = r.__e), (t.__k = r.__k), E.then || la(t);
				ce.__e(E, t, r);
			}
		else
			i == null && t.__v == r.__v
				? ((t.__k = r.__k), (t.__e = r.__e))
				: (a = t.__e = mb(r.__e, t, r, n, o, i, s, l, u));
		return (d = ce.diffed) && d(t), 128 & t.__u ? void 0 : a;
	}
	function la(e) {
		e && e.__c && (e.__c.__e = !0), e && e.__k && e.__k.forEach(la);
	}
	function dc(e, t, r) {
		for (var n = 0; n < r.length; n++) ua(r[n], r[++n], r[++n]);
		ce.__c && ce.__c(t, e),
			e.some(function (o) {
				try {
					(e = o.__h),
						(o.__h = []),
						e.some(function (i) {
							i.call(o);
						});
				} catch (i) {
					ce.__e(i, o.__v);
				}
			});
	}
	function pc(e) {
		return typeof e != "object" || e == null || (e.__b && e.__b > 0)
			? e
			: gi(e)
				? e.map(pc)
				: yt({}, e);
	}
	function mb(e, t, r, n, o, i, s, a, l) {
		var u,
			d,
			c,
			f,
			p,
			h,
			g,
			y = r.props || Qn,
			v = t.props,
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
			if (b == null) return document.createTextNode(v);
			(e = document.createElementNS(o, b, v.is && v)),
				a && (ce.__m && ce.__m(t, i), (a = !1)),
				(i = null);
		}
		if (b == null) y === v || (a && e.data == v) || (e.data = v);
		else {
			if (((i = i && tt.call(e.childNodes)), !a && i != null))
				for (y = {}, u = 0; u < e.attributes.length; u++)
					y[(p = e.attributes[u]).name] = p.value;
			for (u in y)
				if (((p = y[u]), u != "children")) {
					if (u == "dangerouslySetInnerHTML") c = p;
					else if (!(u in v)) {
						if (
							(u == "value" && "defaultValue" in v) ||
							(u == "checked" && "defaultChecked" in v)
						)
							continue;
						yi(e, u, null, p, o);
					}
				}
			for (u in v)
				(p = v[u]),
					u == "children"
						? (f = p)
						: u == "dangerouslySetInnerHTML"
							? (d = p)
							: u == "value"
								? (h = p)
								: u == "checked"
									? (g = p)
									: (a && typeof p != "function") ||
										y[u] === p ||
										yi(e, u, p, y[u], o);
			if (d)
				a ||
					(c && (d.__html == c.__html || d.__html == e.innerHTML)) ||
					(e.innerHTML = d.__html),
					(t.__k = []);
			else if (
				(c && (e.innerHTML = ""),
				ac(
					t.type == "template" ? e.content : e,
					gi(f) ? f : [f],
					t,
					r,
					n,
					b == "foreignObject" ? "http://www.w3.org/1999/xhtml" : o,
					i,
					s,
					i ? i[0] : r.__k && nn(r, 0),
					a,
					l,
				),
				i != null)
			)
				for (u = i.length; u--; ) ia(i[u]);
			a ||
				((u = "value"),
				b == "progress" && h == null
					? e.removeAttribute("value")
					: h != null &&
						(h !== e[u] ||
							(b == "progress" && !h) ||
							(b == "option" && h != y[u])) &&
						yi(e, u, h, y[u], o),
				(u = "checked"),
				g != null && g != e[u] && yi(e, u, g, y[u], o));
		}
		return e;
	}
	function ua(e, t, r) {
		try {
			if (typeof e == "function") {
				var n = typeof e.__u == "function";
				n && e.__u(), (n && t == null) || (e.__u = e(t));
			} else e.current = t;
		} catch (o) {
			ce.__e(o, r);
		}
	}
	function fc(e, t, r) {
		var n, o;
		if (
			(ce.unmount && ce.unmount(e),
			(n = e.ref) && ((n.current && n.current != e.__e) || ua(n, null, t)),
			(n = e.__c) != null)
		) {
			if (n.componentWillUnmount)
				try {
					n.componentWillUnmount();
				} catch (i) {
					ce.__e(i, t);
				}
			n.base = n.__P = null;
		}
		if ((n = e.__k))
			for (o = 0; o < n.length; o++)
				n[o] && fc(n[o], t, r || typeof e.type != "function");
		r || ia(e.__e), (e.__c = e.__ = e.__e = void 0);
	}
	function yb(e, t, r) {
		return this.constructor(e, r);
	}
	function vi(e, t, r) {
		var n, o, i, s;
		t == document && (t = document.documentElement),
			ce.__ && ce.__(e, t),
			(o = (n = typeof r == "function") ? null : (r && r.__k) || t.__k),
			(i = []),
			(s = []),
			aa(
				t,
				(e = ((!n && r) || t).__k = rn(vt, null, [e])),
				o || Qn,
				Qn,
				t.namespaceURI,
				!n && r ? [r] : o ? null : t.firstChild ? tt.call(t.childNodes) : null,
				i,
				!n && r ? r : o ? o.__e : t.firstChild,
				n,
				s,
			),
			dc(i, e, s);
	}
	function hc(e, t) {
		vi(e, t, hc);
	}
	function gc(e, t, r) {
		var n,
			o,
			i,
			s,
			a = yt({}, e.props);
		for (i in (e.type && e.type.defaultProps && (s = e.type.defaultProps), t))
			i == "key"
				? (n = t[i])
				: i == "ref"
					? (o = t[i])
					: (a[i] = t[i] === void 0 && s != null ? s[i] : t[i]);
		return (
			arguments.length > 2 &&
				(a.children = arguments.length > 3 ? tt.call(arguments, 2) : r),
			eo(e.type, a, n || e.key, o || e.ref, null)
		);
	}
	function vb(e) {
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
								(s.__e = !0), sa(s);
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
			(t.__c = "__cC" + oc++),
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
	(tt = ic.slice),
		(ce = {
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
		(Xu = 0),
		(Qu = function (e) {
			return e != null && e.constructor === void 0;
		}),
		(to.prototype.setState = function (e, t) {
			var r;
			(r =
				this.__s != null && this.__s != this.state
					? this.__s
					: (this.__s = yt({}, this.state))),
				typeof e == "function" && (e = e(yt({}, r), this.props)),
				e && yt(r, e),
				e != null && this.__v && (t && this._sb.push(t), sa(this));
		}),
		(to.prototype.forceUpdate = function (e) {
			this.__v && ((this.__e = !0), e && this.__h.push(e), sa(this));
		}),
		(to.prototype.render = vt),
		(Sr = []),
		(tc =
			typeof Promise == "function"
				? Promise.prototype.then.bind(Promise.resolve())
				: setTimeout),
		(rc = function (e, t) {
			return e.__v.__b - t.__v.__b;
		}),
		(mi.__r = 0),
		(nc = /(PointerCapture)$|Capture$/i),
		(ra = 0),
		(na = cc(!1)),
		(oa = cc(!0)),
		(oc = 0);
	var xr,
		be,
		ca,
		mc,
		ro = 0,
		yc = [],
		Pe = ce,
		vc = Pe.__b,
		bc = Pe.__r,
		wc = Pe.diffed,
		kc = Pe.__c,
		_c = Pe.unmount,
		Sc = Pe.__;
	function no(e, t) {
		Pe.__h && Pe.__h(be, e, ro || t), (ro = 0);
		var r = be.__H || (be.__H = { __: [], __h: [] });
		return e >= r.__.length && r.__.push({}), r.__[e];
	}
	function Fe(e) {
		return (ro = 1), xc(Ic, e);
	}
	function xc(e, t, r) {
		var n = no(xr++, 2);
		if (
			((n.t = e),
			!n.__c &&
				((n.__ = [
					Ic(void 0, t),
					function (a) {
						var l = n.__N ? n.__N[0] : n.__[0],
							u = n.t(l, a);
						l !== u && ((n.__N = [u, n.__[1]]), n.__c.setState({}));
					},
				]),
				(n.__c = be),
				!be.__f))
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
			be.__f = !0;
			var i = be.shouldComponentUpdate,
				s = be.componentWillUpdate;
			(be.componentWillUpdate = function (a, l, u) {
				if (this.__e) {
					var d = i;
					(i = void 0), o(a, l, u), (i = d);
				}
				s && s.call(this, a, l, u);
			}),
				(be.shouldComponentUpdate = o);
		}
		return n.__N || n.__;
	}
	function ze(e, t) {
		var r = no(xr++, 3);
		!Pe.__s && pa(r.__H, t) && ((r.__ = e), (r.u = t), be.__H.__h.push(r));
	}
	function bb(e, t) {
		var r = no(xr++, 4);
		!Pe.__s && pa(r.__H, t) && ((r.__ = e), (r.u = t), be.__h.push(r));
	}
	function xe(e) {
		return (
			(ro = 5),
			$r(function () {
				return { current: e };
			}, [])
		);
	}
	function $r(e, t) {
		var r = no(xr++, 7);
		return pa(r.__H, t) && ((r.__ = e()), (r.__H = t), (r.__h = e)), r.__;
	}
	function $c(e, t) {
		return (
			(ro = 8),
			$r(function () {
				return e;
			}, t)
		);
	}
	function bi(e) {
		var t = be.context[e.__c],
			r = no(xr++, 9);
		return (
			(r.c = e),
			t ? (r.__ == null && ((r.__ = !0), t.sub(be)), t.props.value) : e.__
		);
	}
	function wb() {
		for (var e; (e = yc.shift()); )
			if (e.__P && e.__H)
				try {
					e.__H.__h.forEach(wi), e.__H.__h.forEach(da), (e.__H.__h = []);
				} catch (t) {
					(e.__H.__h = []), Pe.__e(t, e.__v);
				}
	}
	(Pe.__b = function (e) {
		(be = null), vc && vc(e);
	}),
		(Pe.__ = function (e, t) {
			e && t.__k && t.__k.__m && (e.__m = t.__k.__m), Sc && Sc(e, t);
		}),
		(Pe.__r = function (e) {
			bc && bc(e), (xr = 0);
			var t = (be = e.__c).__H;
			t &&
				(ca === be
					? ((t.__h = []),
						(be.__h = []),
						t.__.forEach(function (r) {
							r.__N && (r.__ = r.__N), (r.u = r.__N = void 0);
						}))
					: (t.__h.forEach(wi), t.__h.forEach(da), (t.__h = []), (xr = 0))),
				(ca = be);
		}),
		(Pe.diffed = function (e) {
			wc && wc(e);
			var t = e.__c;
			t &&
				t.__H &&
				(t.__H.__h.length &&
					((yc.push(t) !== 1 && mc === Pe.requestAnimationFrame) ||
						((mc = Pe.requestAnimationFrame) || kb)(wb)),
				t.__H.__.forEach(function (r) {
					r.u && (r.__H = r.u), (r.u = void 0);
				})),
				(ca = be = null);
		}),
		(Pe.__c = function (e, t) {
			t.some(function (r) {
				try {
					r.__h.forEach(wi),
						(r.__h = r.__h.filter(function (n) {
							return !n.__ || da(n);
						}));
				} catch (n) {
					t.some(function (o) {
						o.__h && (o.__h = []);
					}),
						(t = []),
						Pe.__e(n, r.__v);
				}
			}),
				kc && kc(e, t);
		}),
		(Pe.unmount = function (e) {
			_c && _c(e);
			var t,
				r = e.__c;
			r &&
				r.__H &&
				(r.__H.__.forEach(function (n) {
					try {
						wi(n);
					} catch (o) {
						t = o;
					}
				}),
				(r.__H = void 0),
				t && Pe.__e(t, r.__v));
		});
	var Cc = typeof requestAnimationFrame == "function";
	function kb(e) {
		var t,
			r = function () {
				clearTimeout(n), Cc && cancelAnimationFrame(t), setTimeout(e);
			},
			n = setTimeout(r, 35);
		Cc && (t = requestAnimationFrame(r));
	}
	function wi(e) {
		var t = be,
			r = e.__c;
		typeof r == "function" && ((e.__c = void 0), r()), (be = t);
	}
	function da(e) {
		var t = be;
		(e.__c = e.__()), (be = t);
	}
	function pa(e, t) {
		return (
			!e ||
			e.length !== t.length ||
			t.some(function (r, n) {
				return r !== e[n];
			})
		);
	}
	function Ic(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function ki() {
		return (
			(ki = Object.assign
				? Object.assign.bind()
				: function (e) {
						for (var t = 1; t < arguments.length; t++) {
							var r = arguments[t];
							for (var n in r)
								Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
						}
						return e;
					}),
			ki.apply(this, arguments)
		);
	}
	function zc(e, t) {
		if (e == null) return {};
		var r,
			n,
			o = {},
			i = Object.keys(e);
		for (n = 0; n < i.length; n++) t.indexOf((r = i[n])) >= 0 || (o[r] = e[r]);
		return o;
	}
	var _b = ["context", "children"],
		Sb = ["useFragment"];
	function Tc(e, t, r, n) {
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
				$b.call(this, n);
			}),
			(o.prototype.attributeChangedCallback = Cb),
			(o.prototype.disconnectedCallback = Ib),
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
	function xb(e) {
		this.getChildContext = function () {
			return e.context;
		};
		var t = e.children,
			r = zc(e, _b);
		return gc(t, r);
	}
	function $b(e) {
		var t = new CustomEvent("_preact", {
			detail: {},
			bubbles: !0,
			cancelable: !0,
		});
		this.dispatchEvent(t),
			(this._vdom = rn(
				xb,
				ki({}, this._props, { context: t.detail.context }),
				Rc(this, this._vdomComponent, e),
			)),
			(this.hasAttribute("hydrate") ? hc : vi)(this._vdom, this._root);
	}
	function Ec(e) {
		return e.replace(/-(\w)/g, function (t, r) {
			return r ? r.toUpperCase() : "";
		});
	}
	function Cb(e, t, r) {
		if (this._vdom) {
			var n = {};
			(n[e] = r = r ?? void 0),
				(n[Ec(e)] = r),
				(this._vdom = gc(this._vdom, n)),
				vi(this._vdom, this._root);
		}
	}
	function Ib() {
		vi((this._vdom = null), this._root);
	}
	function Ac(e, t) {
		var r = this,
			n = e.useFragment,
			o = zc(e, Sb);
		return rn(
			n ? vt : "slot",
			ki({}, o, {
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
	function Rc(e, t, r) {
		if (e.nodeType === 3) return e.data;
		if (e.nodeType !== 1) return null;
		var n = [],
			o = {},
			i = 0,
			s = e.attributes,
			a = e.childNodes;
		for (i = s.length; i--; )
			s[i].name !== "slot" &&
				((o[s[i].name] = s[i].value), (o[Ec(s[i].name)] = s[i].value));
		for (i = a.length; i--; ) {
			var l = Rc(a[i], null, r),
				u = a[i].slot;
			u ? (o[u] = rn(Ac, { name: u }, l)) : (n[i] = l);
		}
		var d = !(!r || !r.shadow),
			c = t ? rn(Ac, { useFragment: !d }, n) : n;
		return (
			!d && t && (e.innerHTML = ""), rn(t || e.nodeName.toLowerCase(), o, c)
		);
	}
	function zb(e) {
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
	function Tb() {
		if (typeof globalThis < "u") return globalThis;
		if (typeof self < "u") return self;
		if (typeof window < "u") return window;
		if (typeof global < "u") return global;
	}
	function Eb() {
		const e = Tb();
		if (e.__xstate__) return e.__xstate__;
	}
	const Ab = (e) => {
		if (typeof window > "u") return;
		const t = Eb();
		t && t.register(e);
	};
	class Pc {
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
	const Oc = ".",
		Rb = "",
		Mc = "",
		Pb = "#",
		Ob = "*",
		Lc = "xstate.init",
		Mb = "xstate.error",
		Cr = "xstate.stop";
	function Lb(e, t) {
		return { type: `xstate.after.${e}.${t}` };
	}
	function fa(e, t) {
		return { type: `xstate.done.state.${e}`, output: t };
	}
	function Nb(e, t) {
		return { type: `xstate.done.actor.${e}`, output: t, actorId: e };
	}
	function Nc(e, t) {
		return { type: `xstate.error.actor.${e}`, error: t, actorId: e };
	}
	function Dc(e) {
		return { type: Lc, input: e };
	}
	function bt(e) {
		setTimeout(() => {
			throw e;
		});
	}
	const Db =
		(typeof Symbol == "function" && Symbol.observable) || "@@observable";
	function ha(e, t) {
		const r = jc(e),
			n = jc(t);
		return typeof n == "string"
			? typeof r == "string"
				? n === r
				: !1
			: typeof r == "string"
				? r in n
				: Object.keys(r).every((o) => (o in n ? ha(r[o], n[o]) : !1));
	}
	function ga(e) {
		if (Hc(e)) return e;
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
	function jc(e) {
		if (sd(e)) return e.value;
		if (typeof e != "string") return e;
		const t = ga(e);
		return Bc(t);
	}
	function Bc(e) {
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
	function Uc(e, t) {
		const r = {},
			n = Object.keys(e);
		for (let o = 0; o < n.length; o++) {
			const i = n[o];
			r[i] = t(e[i], i, e, o);
		}
		return r;
	}
	function Fc(e) {
		return Hc(e) ? e : [e];
	}
	function Pt(e) {
		return e === void 0 ? [] : Fc(e);
	}
	function ma(e, t, r, n) {
		return typeof e == "function" ? e({ context: t, event: r, self: n }) : e;
	}
	function Hc(e) {
		return Array.isArray(e);
	}
	function jb(e) {
		return e.type.startsWith("xstate.error.actor");
	}
	function on(e) {
		return Fc(e).map((t) =>
			typeof t > "u" || typeof t == "string" ? { target: t } : t,
		);
	}
	function Vc(e) {
		if (!(e === void 0 || e === Rb)) return Pt(e);
	}
	function _i(e, t, r) {
		var i, s, a;
		const n = typeof e == "object",
			o = n ? e : void 0;
		return {
			next: (i = n ? e.next : e) == null ? void 0 : i.bind(o),
			error: (s = n ? e.error : t) == null ? void 0 : s.bind(o),
			complete: (a = n ? e.complete : r) == null ? void 0 : a.bind(o),
		};
	}
	function Zc(e, t) {
		return `${t}.${e}`;
	}
	function ya(e, t) {
		const r = t.match(/^xstate\.invoke\.(\d+)\.(.*)/);
		if (!r) return e.implementations.actors[t];
		const [, n, o] = r,
			s = e.getStateNodeById(o).config.invoke;
		return (Array.isArray(s) ? s[n] : s).src;
	}
	function Bb(e) {
		return [...new Set([...e._nodes.flatMap((t) => t.ownEvents)])];
	}
	function qc(e, t) {
		return `${e.sessionId}.${t}`;
	}
	let Ub = 0;
	function Fb(e, t) {
		const r = new Map(),
			n = new Map(),
			o = new WeakMap(),
			i = new Set(),
			s = {},
			{ clock: a, logger: l } = t,
			u = {
				schedule: (f, p, h, g, y = Math.random().toString(36).slice(2)) => {
					const v = {
							source: f,
							target: p,
							event: h,
							delay: g,
							id: y,
							startedAt: Date.now(),
						},
						b = qc(f, y);
					c._snapshot._scheduledEvents[b] = v;
					const w = a.setTimeout(() => {
						delete s[b],
							delete c._snapshot._scheduledEvents[b],
							c._relay(f, p, h);
					}, g);
					s[b] = w;
				},
				cancel: (f, p) => {
					const h = qc(f, p),
						g = s[h];
					delete s[h],
						delete c._snapshot._scheduledEvents[h],
						g !== void 0 && a.clearTimeout(g);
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
					var g;
					return (g = h.next) == null ? void 0 : g.call(h, p);
				});
			},
			c = {
				_snapshot: {
					_scheduledEvents:
						((t == null ? void 0 : t.snapshot) && t.snapshot.scheduler) ?? {},
				},
				_bookId: () => `x:${Ub++}`,
				_register: (f, p) => (r.set(f, p), f),
				_unregister: (f) => {
					r.delete(f.sessionId);
					const p = o.get(f);
					p !== void 0 && (n.delete(p), o.delete(f));
				},
				get: (f) => n.get(f),
				_set: (f, p) => {
					const h = n.get(f);
					if (h && h !== p)
						throw new Error(`Actor with system ID '${f}' already exists.`);
					n.set(f, p), o.set(p, f);
				},
				inspect: (f) => {
					const p = _i(f);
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
						const { source: h, target: g, event: y, delay: v, id: b } = f[p];
						u.schedule(h, g, y, v, b);
					}
				},
				_clock: a,
				_logger: l,
			};
		return c;
	}
	let va = !1;
	const ba = 1;
	let Je = (function (e) {
		return (
			(e[(e.NotStarted = 0)] = "NotStarted"),
			(e[(e.Running = 1)] = "Running"),
			(e[(e.Stopped = 2)] = "Stopped"),
			e
		);
	})({});
	const Hb = {
		clock: {
			setTimeout: (e, t) => setTimeout(e, t),
			clearTimeout: (e) => clearTimeout(e),
		},
		logger: console.log.bind(console),
		devTools: !1,
	};
	class Wc {
		constructor(t, r) {
			(this.logic = t),
				(this._snapshot = void 0),
				(this.clock = void 0),
				(this.options = void 0),
				(this.id = void 0),
				(this.mailbox = new Pc(this._process.bind(this))),
				(this.observers = new Set()),
				(this.eventListeners = new Map()),
				(this.logger = void 0),
				(this._processingStatus = Je.NotStarted),
				(this._parent = void 0),
				(this._syncSnapshot = void 0),
				(this.ref = void 0),
				(this._actorScope = void 0),
				(this._systemId = void 0),
				(this.sessionId = void 0),
				(this.system = void 0),
				(this._doneEvent = void 0),
				(this.src = void 0),
				(this._deferred = []);
			const n = { ...Hb, ...r },
				{
					clock: o,
					logger: i,
					parent: s,
					syncSnapshot: a,
					id: l,
					systemId: u,
					inspect: d,
				} = n;
			(this.system = s ? s.system : Fb(this, { clock: o, logger: i })),
				d && !s && this.system.inspect(_i(d)),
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
						for (const g of h)
							try {
								g(c);
							} catch (y) {
								bt(y);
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
							const p = va;
							try {
								(va = !0), c.exec(c.info, c.params);
							} finally {
								va = p;
							}
						};
						this._processingStatus === Je.Running
							? f()
							: this._deferred.push(f);
					},
				}),
				(this.send = this.send.bind(this)),
				this.system._sendInspectionEvent({
					type: "@xstate.actor",
					actorRef: this,
				}),
				u && ((this._systemId = u), this.system._set(u, this)),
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
							bt(a);
						}
					break;
				case "done":
					for (const s of this.observers)
						try {
							(i = s.next) == null || i.call(s, t);
						} catch (a) {
							bt(a);
						}
					this._stopProcedure(),
						this._complete(),
						(this._doneEvent = Nb(this.id, this._snapshot.output)),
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
			const o = _i(t, r, n);
			if (this._processingStatus !== Je.Stopped) this.observers.add(o);
			else
				switch (this._snapshot.status) {
					case "done":
						try {
							(i = o.complete) == null || i.call(o);
						} catch (s) {
							bt(s);
						}
						break;
					case "error": {
						const s = this._snapshot.error;
						if (!o.error) bt(s);
						else
							try {
								o.error(s);
							} catch (a) {
								bt(a);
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
		start() {
			if (this._processingStatus === Je.Running) return this;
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
				this._systemId && this.system._set(this._systemId, this),
				(this._processingStatus = Je.Running);
			const t = Dc(this.options.input);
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
				t.type === Cr && (this._stopProcedure(), this._complete());
		}
		_stop() {
			return this._processingStatus === Je.Stopped
				? this
				: (this.mailbox.clear(),
					this._processingStatus === Je.NotStarted
						? ((this._processingStatus = Je.Stopped), this)
						: (this.mailbox.enqueue({ type: Cr }), this));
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
					bt(n);
				}
			this.observers.clear();
		}
		_reportError(t) {
			if (!this.observers.size) {
				this._parent || bt(t);
				return;
			}
			let r = !1;
			for (const n of this.observers) {
				const o = n.error;
				r || (r = !o);
				try {
					o == null || o(t);
				} catch (i) {
					bt(i);
				}
			}
			this.observers.clear(), r && bt(t);
		}
		_error(t) {
			this._stopProcedure(),
				this._reportError(t),
				this._parent && this.system._relay(this, this._parent, Nc(this.id, t));
		}
		_stopProcedure() {
			return this._processingStatus !== Je.Running
				? this
				: (this.system.scheduler.cancelAll(this),
					this.mailbox.clear(),
					(this.mailbox = new Pc(this._process.bind(this))),
					(this._processingStatus = Je.Stopped),
					this.system._unregister(this),
					this);
		}
		_send(t) {
			this._processingStatus !== Je.Stopped && this.mailbox.enqueue(t);
		}
		send(t) {
			this.system._relay(void 0, this, t);
		}
		attachDevTools() {
			const { devTools: t } = this.options;
			t && (typeof t == "function" ? t : Ab)(this);
		}
		toJSON() {
			return { xstate$$type: ba, id: this.id };
		}
		getPersistedSnapshot(t) {
			return this.logic.getPersistedSnapshot(this._snapshot, t);
		}
		[Db]() {
			return this;
		}
		getSnapshot() {
			return this._snapshot;
		}
	}
	function wt(e, ...[t]) {
		return new Wc(e, t);
	}
	const Vb = wt;
	function Zb(e, t, r, n, { sendId: o }) {
		const i = typeof o == "function" ? o(r, n) : o;
		return [t, { sendId: i }, void 0];
	}
	function qb(e, t) {
		e.defer(() => {
			e.system.scheduler.cancel(e.self, t.sendId);
		});
	}
	function wa(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.cancel"),
			(t.sendId = e),
			(t.resolve = Zb),
			(t.execute = qb),
			t
		);
	}
	function Wb(
		e,
		t,
		r,
		n,
		{ id: o, systemId: i, src: s, input: a, syncSnapshot: l },
	) {
		const u = typeof s == "string" ? ya(t.machine, s) : s,
			d = typeof o == "function" ? o(r) : o;
		let c, f;
		return (
			u &&
				((f =
					typeof a == "function"
						? a({ context: t.context, event: r.event, self: e.self })
						: a),
				(c = wt(u, {
					id: d,
					src: s,
					parent: e.self,
					syncSnapshot: l,
					systemId: i,
					input: f,
				}))),
			[
				Er(t, { children: { ...t.children, [d]: c } }),
				{ id: o, systemId: i, actorRef: c, src: s, input: f },
				void 0,
			]
		);
	}
	function Kb(e, { actorRef: t }) {
		t &&
			e.defer(() => {
				t._processingStatus !== Je.Stopped && t.start();
			});
	}
	function ka(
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
			(i.resolve = Wb),
			(i.execute = Kb),
			i
		);
	}
	function Jb(e, t, r, n, { actorRef: o }) {
		const i = typeof o == "function" ? o(r, n) : o,
			s = typeof i == "string" ? t.children[i] : i;
		let a = t.children;
		return (
			s && ((a = { ...a }), delete a[s.id]), [Er(t, { children: a }), s, void 0]
		);
	}
	function Gb(e, t) {
		if (t) {
			if ((e.system._unregister(t), t._processingStatus !== Je.Running)) {
				e.stopChild(t);
				return;
			}
			e.defer(() => {
				e.stopChild(t);
			});
		}
	}
	function De(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.stopChild"),
			(t.actorRef = e),
			(t.resolve = Jb),
			(t.execute = Gb),
			t
		);
	}
	const Yb = De;
	function Xb(e, t, { stateValue: r }) {
		if (typeof r == "string" && so(r)) {
			const n = e.machine.getStateNodeById(r);
			return e._nodes.some((o) => o === n);
		}
		return e.matches(r);
	}
	function Qb(e) {
		function t() {
			return !1;
		}
		return (t.check = Xb), (t.stateValue = e), t;
	}
	function ew(e, { context: t, event: r }, { guards: n }) {
		return !Ir(n[0], t, r, e);
	}
	function oo(e) {
		function t(r, n) {
			return !1;
		}
		return (t.check = ew), (t.guards = [e]), t;
	}
	function tw(e, { context: t, event: r }, { guards: n }) {
		return n.every((o) => Ir(o, t, r, e));
	}
	function Ot(e) {
		function t(r, n) {
			return !1;
		}
		return (t.check = tw), (t.guards = e), t;
	}
	function rw(e, { context: t, event: r }, { guards: n }) {
		return n.some((o) => Ir(o, t, r, e));
	}
	function nw(e) {
		function t(r, n) {
			return !1;
		}
		return (t.check = rw), (t.guards = e), t;
	}
	function Ir(e, t, r, n) {
		const { machine: o } = n,
			i = typeof e == "function",
			s = i ? e : o.implementations.guards[typeof e == "string" ? e : e.type];
		if (!i && !s)
			throw new Error(
				`Guard '${typeof e == "string" ? e : e.type}' is not implemented.'.`,
			);
		if (typeof s != "function") return Ir(s, t, r, n);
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
	const _a = (e) => e.type === "atomic" || e.type === "final";
	function sn(e) {
		return Object.values(e.states).filter((t) => t.type !== "history");
	}
	function io(e, t) {
		const r = [];
		if (t === e) return r;
		let n = e.parent;
		for (; n && n !== t; ) r.push(n), (n = n.parent);
		return r;
	}
	function Si(e) {
		const t = new Set(e),
			r = Jc(t);
		for (const n of t)
			if (n.type === "compound" && (!r.get(n) || !r.get(n).length))
				Xc(n).forEach((o) => t.add(o));
			else if (n.type === "parallel") {
				for (const o of sn(n))
					if (o.type !== "history" && !t.has(o)) {
						const i = Xc(o);
						for (const s of i) t.add(s);
					}
			}
		for (const n of t) {
			let o = n.parent;
			for (; o; ) t.add(o), (o = o.parent);
		}
		return t;
	}
	function Kc(e, t) {
		const r = t.get(e);
		if (!r) return {};
		if (e.type === "compound") {
			const o = r[0];
			if (o) {
				if (_a(o)) return o.key;
			} else return {};
		}
		const n = {};
		for (const o of r) n[o.key] = Kc(o, t);
		return n;
	}
	function Jc(e) {
		const t = new Map();
		for (const r of e)
			t.has(r) || t.set(r, []),
				r.parent &&
					(t.has(r.parent) || t.set(r.parent, []), t.get(r.parent).push(r));
		return t;
	}
	function Gc(e, t) {
		const r = Si(t);
		return Kc(e, Jc(r));
	}
	function Sa(e, t) {
		return t.type === "compound"
			? sn(t).some((r) => r.type === "final" && e.has(r))
			: t.type === "parallel"
				? sn(t).every((r) => Sa(e, r))
				: t.type === "final";
	}
	const so = (e) => e[0] === Pb;
	function ow(e, t) {
		return (
			e.transitions.get(t) ||
			[...e.transitions.keys()]
				.filter((n) => {
					if (n === Ob) return !0;
					if (!n.endsWith(".*")) return !1;
					const o = n.split("."),
						i = t.split(".");
					for (let s = 0; s < o.length; s++) {
						const a = o[s],
							l = i[s];
						if (a === "*") return s === o.length - 1;
						if (a !== l) return !1;
					}
					return !0;
				})
				.sort((n, o) => o.length - n.length)
				.flatMap((n) => e.transitions.get(n))
		);
	}
	function iw(e) {
		const t = e.config.after;
		if (!t) return [];
		const r = (o) => {
			const i = Lb(o, e.id),
				s = i.type;
			return e.entry.push(cn(i, { id: s, delay: o })), e.exit.push(wa(s)), s;
		};
		return Object.keys(t)
			.flatMap((o) => {
				const i = t[o],
					s = typeof i == "string" ? { target: i } : i,
					a = Number.isNaN(+o) ? o : +o,
					l = r(a);
				return Pt(s).map((u) => ({ ...u, event: l, delay: a }));
			})
			.map((o) => {
				const { delay: i } = o;
				return { ...zr(e, o.event, o), delay: i };
			});
	}
	function zr(e, t, r) {
		const n = Vc(r.target),
			o = r.reenter ?? !1,
			i = lw(e, n),
			s = {
				...r,
				actions: Pt(r.actions),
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
	function sw(e) {
		const t = new Map();
		if (e.config.on)
			for (const r of Object.keys(e.config.on)) {
				if (r === Mc)
					throw new Error(
						'Null events ("") cannot be specified as a transition key. Use `always: { ... }` instead.',
					);
				const n = e.config.on[r];
				t.set(
					r,
					on(n).map((o) => zr(e, r, o)),
				);
			}
		if (e.config.onDone) {
			const r = `xstate.done.state.${e.id}`;
			t.set(
				r,
				on(e.config.onDone).map((n) => zr(e, r, n)),
			);
		}
		for (const r of e.invoke) {
			if (r.onDone) {
				const n = `xstate.done.actor.${r.id}`;
				t.set(
					n,
					on(r.onDone).map((o) => zr(e, n, o)),
				);
			}
			if (r.onError) {
				const n = `xstate.error.actor.${r.id}`;
				t.set(
					n,
					on(r.onError).map((o) => zr(e, n, o)),
				);
			}
			if (r.onSnapshot) {
				const n = `xstate.snapshot.${r.id}`;
				t.set(
					n,
					on(r.onSnapshot).map((o) => zr(e, n, o)),
				);
			}
		}
		for (const r of e.after) {
			let n = t.get(r.eventType);
			n || ((n = []), t.set(r.eventType, n)), n.push(r);
		}
		return t;
	}
	function aw(e, t) {
		const r =
			typeof t == "string" ? e.states[t] : t ? e.states[t.target] : void 0;
		if (!r && t)
			throw new Error(
				`Initial state node "${t}" not found on parent state node #${e.id}`,
			);
		const n = {
			source: e,
			actions: !t || typeof t == "string" ? [] : Pt(t.actions),
			eventType: null,
			reenter: !1,
			target: r ? [r] : [],
			toJSON: () => ({
				...n,
				source: `#${e.id}`,
				target: r ? [`#${r.id}`] : [],
			}),
		};
		return n;
	}
	function lw(e, t) {
		if (t !== void 0)
			return t.map((r) => {
				if (typeof r != "string") return r;
				if (so(r)) return e.machine.getStateNodeById(r);
				const n = r[0] === Oc;
				if (n && !e.parent) return xi(e, r.slice(1));
				const o = n ? e.key + r : r;
				if (e.parent)
					try {
						return xi(e.parent, o);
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
	function Yc(e) {
		const t = Vc(e.config.target);
		return t
			? { target: t.map((r) => (typeof r == "string" ? xi(e.parent, r) : r)) }
			: e.parent.initial;
	}
	function Tr(e) {
		return e.type === "history";
	}
	function Xc(e) {
		const t = Qc(e);
		for (const r of t) for (const n of io(r, e)) t.add(n);
		return t;
	}
	function Qc(e) {
		const t = new Set();
		function r(n) {
			if (!t.has(n)) {
				if ((t.add(n), n.type === "compound")) r(n.initial.target[0]);
				else if (n.type === "parallel") for (const o of sn(n)) r(o);
			}
		}
		return r(e), t;
	}
	function an(e, t) {
		if (so(t)) return e.machine.getStateNodeById(t);
		if (!e.states)
			throw new Error(
				`Unable to retrieve child state '${t}' from '${e.id}'; no child states exist.`,
			);
		const r = e.states[t];
		if (!r) throw new Error(`Child state '${t}' does not exist on '${e.id}'`);
		return r;
	}
	function xi(e, t) {
		if (typeof t == "string" && so(t))
			try {
				return e.machine.getStateNodeById(t);
			} catch {}
		const r = ga(t).slice();
		let n = e;
		for (; r.length; ) {
			const o = r.shift();
			if (!o.length) break;
			n = an(n, o);
		}
		return n;
	}
	function ao(e, t) {
		if (typeof t == "string") {
			const o = e.states[t];
			if (!o) throw new Error(`State '${t}' does not exist on '${e.id}'`);
			return [e, o];
		}
		const r = Object.keys(t),
			n = r.map((o) => an(e, o)).filter(Boolean);
		return [e.machine.root, e].concat(
			n,
			r.reduce((o, i) => {
				const s = an(e, i);
				if (!s) return o;
				const a = ao(s, t[i]);
				return o.concat(a);
			}, []),
		);
	}
	function uw(e, t, r, n) {
		const i = an(e, t).next(r, n);
		return !i || !i.length ? e.next(r, n) : i;
	}
	function cw(e, t, r, n) {
		const o = Object.keys(t),
			i = an(e, o[0]),
			s = xa(i, t[o[0]], r, n);
		return !s || !s.length ? e.next(r, n) : s;
	}
	function dw(e, t, r, n) {
		const o = [];
		for (const i of Object.keys(t)) {
			const s = t[i];
			if (!s) continue;
			const a = an(e, i),
				l = xa(a, s, r, n);
			l && o.push(...l);
		}
		return o.length ? o : e.next(r, n);
	}
	function xa(e, t, r, n) {
		return typeof t == "string"
			? uw(e, t, r, n)
			: Object.keys(t).length === 1
				? cw(e, t, r, n)
				: dw(e, t, r, n);
	}
	function pw(e) {
		return Object.keys(e.states)
			.map((t) => e.states[t])
			.filter((t) => t.type === "history");
	}
	function Wt(e, t) {
		let r = e;
		for (; r.parent && r.parent !== t; ) r = r.parent;
		return r.parent === t;
	}
	function fw(e, t) {
		const r = new Set(e),
			n = new Set(t);
		for (const o of r) if (n.has(o)) return !0;
		for (const o of n) if (r.has(o)) return !0;
		return !1;
	}
	function ed(e, t, r) {
		const n = new Set();
		for (const o of e) {
			let i = !1;
			const s = new Set();
			for (const a of n)
				if (fw(Ca([o], t, r), Ca([a], t, r)))
					if (Wt(o.source, a.source)) s.add(a);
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
	function hw(e) {
		const [t, ...r] = e;
		for (const n of io(t, void 0)) if (r.every((o) => Wt(o, n))) return n;
	}
	function $a(e, t) {
		if (!e.target) return [];
		const r = new Set();
		for (const n of e.target)
			if (Tr(n))
				if (t[n.id]) for (const o of t[n.id]) r.add(o);
				else for (const o of $a(Yc(n), t)) r.add(o);
			else r.add(n);
		return [...r];
	}
	function td(e, t) {
		const r = $a(e, t);
		if (!r) return;
		if (!e.reenter && r.every((o) => o === e.source || Wt(o, e.source)))
			return e.source;
		const n = hw(r.concat(e.source));
		if (n) return n;
		if (!e.reenter) return e.source.machine.root;
	}
	function Ca(e, t, r) {
		var o;
		const n = new Set();
		for (const i of e)
			if ((o = i.target) != null && o.length) {
				const s = td(i, r);
				i.reenter && i.source === s && n.add(s);
				for (const a of t) Wt(a, s) && n.add(a);
			}
		return [...n];
	}
	function gw(e, t) {
		if (e.length !== t.size) return !1;
		for (const r of e) if (!t.has(r)) return !1;
		return !0;
	}
	function Ia(e, t, r, n, o, i) {
		if (!e.length) return t;
		const s = new Set(t._nodes);
		let a = t.historyValue;
		const l = ed(e, s, a);
		let u = t;
		o || ([u, a] = bw(u, n, r, l, s, a, i, r.actionExecutor)),
			(u = un(
				u,
				n,
				r,
				l.flatMap((c) => c.actions),
				i,
				void 0,
			)),
			(u = yw(u, n, r, l, s, i, a, o));
		const d = [...s];
		u.status === "done" &&
			(u = un(
				u,
				n,
				r,
				d.sort((c, f) => f.order - c.order).flatMap((c) => c.exit),
				i,
				void 0,
			));
		try {
			return a === t.historyValue && gw(t._nodes, s)
				? u
				: Er(u, { _nodes: d, historyValue: a });
		} catch (c) {
			throw c;
		}
	}
	function mw(e, t, r, n, o) {
		if (n.output === void 0) return;
		const i = fa(
			o.id,
			o.output !== void 0 && o.parent
				? ma(o.output, e.context, t, r.self)
				: void 0,
		);
		return ma(n.output, e.context, i, r.self);
	}
	function yw(e, t, r, n, o, i, s, a) {
		let l = e;
		const u = new Set(),
			d = new Set();
		vw(n, s, d, u), a && d.add(e.machine.root);
		const c = new Set();
		for (const f of [...u].sort((p, h) => p.order - h.order)) {
			o.add(f);
			const p = [];
			p.push(...f.entry);
			for (const h of f.invoke)
				p.push(ka(h.src, { ...h, syncSnapshot: !!h.onSnapshot }));
			if (d.has(f)) {
				const h = f.initial.actions;
				p.push(...h);
			}
			if (
				((l = un(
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
				let g =
						(h == null ? void 0 : h.type) === "parallel"
							? h
							: h == null
								? void 0
								: h.parent,
					y = g || f;
				for (
					(h == null ? void 0 : h.type) === "compound" &&
					i.push(
						fa(
							h.id,
							f.output !== void 0 ? ma(f.output, l.context, t, r.self) : void 0,
						),
					);
					(g == null ? void 0 : g.type) === "parallel" && !c.has(g) && Sa(o, g);
				)
					c.add(g), i.push(fa(g.id)), (y = g), (g = g.parent);
				if (g) continue;
				l = Er(l, { status: "done", output: mw(l, t, r, l.machine.root, y) });
			}
		}
		return l;
	}
	function vw(e, t, r, n) {
		for (const o of e) {
			const i = td(o, t);
			for (const a of o.target || [])
				!Tr(a) &&
					(o.source !== a || o.source !== i || o.reenter) &&
					(n.add(a), r.add(a)),
					ln(a, t, r, n);
			const s = $a(o, t);
			for (const a of s) {
				const l = io(a, i);
				(i == null ? void 0 : i.type) === "parallel" && l.push(i),
					rd(n, t, r, l, !o.source.parent && o.reenter ? void 0 : i);
			}
		}
	}
	function ln(e, t, r, n) {
		var o;
		if (Tr(e))
			if (t[e.id]) {
				const i = t[e.id];
				for (const s of i) n.add(s), ln(s, t, r, n);
				for (const s of i) za(s, e.parent, n, t, r);
			} else {
				const i = Yc(e);
				for (const s of i.target)
					n.add(s),
						i === ((o = e.parent) == null ? void 0 : o.initial) &&
							r.add(e.parent),
						ln(s, t, r, n);
				for (const s of i.target) za(s, e.parent, n, t, r);
			}
		else if (e.type === "compound") {
			const [i] = e.initial.target;
			Tr(i) || (n.add(i), r.add(i)), ln(i, t, r, n), za(i, e, n, t, r);
		} else if (e.type === "parallel")
			for (const i of sn(e).filter((s) => !Tr(s)))
				[...n].some((s) => Wt(s, i)) ||
					(Tr(i) || (n.add(i), r.add(i)), ln(i, t, r, n));
	}
	function rd(e, t, r, n, o) {
		for (const i of n)
			if (((!o || Wt(i, o)) && e.add(i), i.type === "parallel"))
				for (const s of sn(i).filter((a) => !Tr(a)))
					[...e].some((a) => Wt(a, s)) || (e.add(s), ln(s, t, r, e));
	}
	function za(e, t, r, n, o) {
		rd(r, n, o, io(e, t));
	}
	function bw(e, t, r, n, o, i, s, a) {
		let l = e;
		const u = Ca(n, o, i);
		u.sort((c, f) => f.order - c.order);
		let d;
		for (const c of u)
			for (const f of pw(c)) {
				let p;
				f.history === "deep"
					? (p = (h) => _a(h) && Wt(h, c))
					: (p = (h) => h.parent === c),
					d ?? (d = { ...i }),
					(d[f.id] = Array.from(o).filter(p));
			}
		for (const c of u)
			(l = un(
				l,
				t,
				r,
				[...c.exit, ...c.invoke.map((f) => De(f.id))],
				s,
				void 0,
			)),
				o.delete(c);
		return [l, d || i];
	}
	function ww(e, t) {
		return e.implementations.actions[t];
	}
	function nd(e, t, r, n, o, i) {
		const { machine: s } = e;
		let a = e;
		for (const l of n) {
			const u = typeof l == "function",
				d = u ? l : ww(s, typeof l == "string" ? l : l.type),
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
				[h, g, y] = p.resolve(r, a, c, f, d, o);
			(a = h),
				"retryResolve" in p && (i == null || i.push([p, g])),
				"execute" in p &&
					r.actionExecutor({
						type: p.type,
						info: c,
						params: g,
						exec: p.execute.bind(null, r, g),
					}),
				y && (a = nd(a, t, r, y, o, i));
		}
		return a;
	}
	function un(e, t, r, n, o, i) {
		const s = i ? [] : void 0,
			a = nd(e, t, r, n, { internalQueue: o, deferredActorIds: i }, s);
		return (
			s == null ||
				s.forEach(([l, u]) => {
					l.retryResolve(r, a, u);
				}),
			a
		);
	}
	function Ta(e, t, r, n) {
		let o = e;
		const i = [];
		function s(u, d, c) {
			r.system._sendInspectionEvent({
				type: "@xstate.microstep",
				actorRef: r.self,
				event: d,
				snapshot: u,
				_transitions: c,
			}),
				i.push(u);
		}
		if (t.type === Cr)
			return (
				(o = Er(od(o, t, r), { status: "stopped" })),
				s(o, t, []),
				{ snapshot: o, microstates: i }
			);
		let a = t;
		if (a.type !== Lc) {
			const u = a,
				d = jb(u),
				c = id(u, o);
			if (d && !c.length)
				return (
					(o = Er(e, { status: "error", error: u.error })),
					s(o, u, []),
					{ snapshot: o, microstates: i }
				);
			(o = Ia(c, e, r, a, !1, n)), s(o, u, c);
		}
		let l = !0;
		for (; o.status === "active"; ) {
			let u = l ? kw(o, a) : [];
			const d = u.length ? o : void 0;
			if (!u.length) {
				if (!n.length) break;
				(a = n.shift()), (u = id(a, o));
			}
			(o = Ia(u, o, r, a, !1, n)), (l = o !== d), s(o, a, u);
		}
		return (
			o.status !== "active" && od(o, a, r), { snapshot: o, microstates: i }
		);
	}
	function od(e, t, r) {
		return un(
			e,
			t,
			r,
			Object.values(e.children).map((n) => De(n)),
			[],
			void 0,
		);
	}
	function id(e, t) {
		return t.machine.getTransitionData(t, e);
	}
	function kw(e, t) {
		const r = new Set(),
			n = e._nodes.filter(_a);
		for (const o of n)
			e: for (const i of [o].concat(io(o, void 0)))
				if (i.always) {
					for (const s of i.always)
						if (s.guard === void 0 || Ir(s.guard, e.context, t, e)) {
							r.add(s);
							break e;
						}
				}
		return ed(Array.from(r), new Set(e._nodes), e.historyValue);
	}
	function _w(e, t) {
		const r = Si(ao(e, t));
		return Gc(e, [...r]);
	}
	function sd(e) {
		return !!e && typeof e == "object" && "machine" in e && "value" in e;
	}
	const Sw = function (t) {
			return ha(t, this.value);
		},
		xw = function (t) {
			return this.tags.has(t);
		},
		$w = function (t) {
			const r = this.machine.getTransitionData(this, t);
			return (
				!!(r != null && r.length) &&
				r.some((n) => n.target !== void 0 || n.actions.length)
			);
		},
		Cw = function () {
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
		Iw = function () {
			return this._nodes.reduce(
				(t, r) => (r.meta !== void 0 && (t[r.id] = r.meta), t),
				{},
			);
		};
	function $i(e, t) {
		return {
			status: e.status,
			output: e.output,
			error: e.error,
			machine: t,
			context: e.context,
			_nodes: e._nodes,
			value: Gc(t.root, e._nodes),
			tags: new Set(e._nodes.flatMap((r) => r.tags)),
			children: e.children,
			historyValue: e.historyValue || {},
			matches: Sw,
			hasTag: xw,
			can: $w,
			getMeta: Iw,
			toJSON: Cw,
		};
	}
	function Er(e, t = {}) {
		return $i({ ...e, ...t }, e.machine);
	}
	function zw(e) {
		if (typeof e != "object" || e === null) return {};
		const t = {};
		for (const r in e) {
			const n = e[r];
			Array.isArray(n) && (t[r] = n.map((o) => ({ id: o.id })));
		}
		return t;
	}
	function Tw(e, t) {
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
		for (const g in i) {
			const y = i[g];
			p[g] = {
				snapshot: y.getPersistedSnapshot(t),
				src: y.src,
				systemId: y._systemId,
				syncSnapshot: y._syncSnapshot,
			};
		}
		return {
			...f,
			context: ad(s),
			children: p,
			historyValue: zw(f.historyValue),
		};
	}
	function ad(e) {
		let t;
		for (const r in e) {
			const n = e[r];
			if (n && typeof n == "object")
				if ("sessionId" in n && "send" in n && "ref" in n)
					t ?? (t = Array.isArray(e) ? e.slice() : { ...e }),
						(t[r] = { xstate$$type: ba, id: n.id });
				else {
					const o = ad(n);
					o !== n &&
						(t ?? (t = Array.isArray(e) ? e.slice() : { ...e }), (t[r] = o));
				}
		}
		return t ?? e;
	}
	function Ew(e, t, r, n, { event: o, id: i, delay: s }, { internalQueue: a }) {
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
	function Aw(e, t) {
		const { event: r, delay: n, id: o } = t;
		if (typeof n == "number") {
			e.defer(() => {
				const i = e.self;
				e.system.scheduler.schedule(i, i, r, n, o);
			});
			return;
		}
	}
	function cn(e, t) {
		function r(n, o) {}
		return (
			(r.type = "xstate.raise"),
			(r.event = e),
			(r.id = t == null ? void 0 : t.id),
			(r.delay = t == null ? void 0 : t.delay),
			(r.resolve = Ew),
			(r.execute = Aw),
			r
		);
	}
	function ld(e, t) {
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
	const ud = new WeakMap();
	function Ea(e) {
		return {
			config: e,
			start: (r, n) => {
				const { self: o, system: i, emit: s } = n,
					a = { receivers: void 0, dispose: void 0 };
				ud.set(o, a),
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
				var s, a;
				const i = ud.get(o.self);
				return n.type === Cr
					? ((r = { ...r, status: "stopped", error: void 0 }),
						(s = i.dispose) == null || s.call(i),
						r)
					: ((a = i.receivers) == null || a.forEach((l) => l(n)), r);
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
	const cd = "xstate.observable.next",
		Ci = "xstate.observable.error",
		Ii = "xstate.observable.complete";
	function Rw(e) {
		return {
			config: e,
			transition: (r, n) => {
				if (r.status !== "active") return r;
				switch (n.type) {
					case cd:
						return { ...r, context: n.data };
					case Ci:
						return {
							...r,
							status: "error",
							error: n.data,
							input: void 0,
							_subscription: void 0,
						};
					case Ii:
						return {
							...r,
							status: "done",
							input: void 0,
							_subscription: void 0,
						};
					case Cr:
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
							o._relay(n, n, { type: cd, data: s });
						},
						error: (s) => {
							o._relay(n, n, { type: Ci, data: s });
						},
						complete: () => {
							o._relay(n, n, { type: Ii });
						},
					}));
			},
			getPersistedSnapshot: ({ _subscription: r, ...n }) => n,
			restoreSnapshot: (r) => ({ ...r, _subscription: void 0 }),
		};
	}
	function Pw(e) {
		return {
			config: e,
			transition: (r, n) => {
				if (r.status !== "active") return r;
				switch (n.type) {
					case Ci:
						return {
							...r,
							status: "error",
							error: n.data,
							input: void 0,
							_subscription: void 0,
						};
					case Ii:
						return {
							...r,
							status: "done",
							input: void 0,
							_subscription: void 0,
						};
					case Cr:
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
							o._relay(n, n, { type: Ci, data: s });
						},
						complete: () => {
							o._relay(n, n, { type: Ii });
						},
					}));
			},
			getPersistedSnapshot: ({ _subscription: r, ...n }) => n,
			restoreSnapshot: (r) => ({ ...r, _subscription: void 0 }),
		};
	}
	const dd = "xstate.promise.resolve",
		pd = "xstate.promise.reject",
		zi = new WeakMap();
	function Me(e) {
		return {
			config: e,
			transition: (r, n, o) => {
				var i;
				if (r.status !== "active") return r;
				switch (n.type) {
					case dd: {
						const s = n.data;
						return { ...r, status: "done", output: s, input: void 0 };
					}
					case pd:
						return { ...r, status: "error", error: n.data, input: void 0 };
					case Cr:
						return (
							(i = zi.get(o.self)) == null || i.abort(),
							{ ...r, status: "stopped", input: void 0 }
						);
					default:
						return r;
				}
			},
			start: (r, { self: n, system: o, emit: i }) => {
				if (r.status !== "active") return;
				const s = new AbortController();
				zi.set(n, s),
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
								(zi.delete(n), o._relay(n, n, { type: dd, data: l }));
						},
						(l) => {
							n.getSnapshot().status === "active" &&
								(zi.delete(n), o._relay(n, n, { type: pd, data: l }));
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
	const Ow = ld((e) => {}, void 0);
	function Mw() {
		return wt(Ow);
	}
	function Lw(e, { machine: t, context: r }, n, o) {
		const i = (s, a) => {
			if (typeof s == "string") {
				const l = ya(t, s);
				if (!l)
					throw new Error(
						`Actor logic '${s}' not implemented in machine '${t.id}'`,
					);
				const u = wt(l, {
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
				return wt(s, {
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
					l._processingStatus !== Je.Stopped && l.start();
				}),
				l
			);
		};
	}
	function Nw(e, t, r, n, { assignment: o }) {
		if (!t.context)
			throw new Error(
				"Cannot assign to undefined `context`. Ensure that `context` is defined in the machine config.",
			);
		const i = {},
			s = {
				context: t.context,
				event: r.event,
				spawn: Lw(e, t, r.event, i),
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
			Er(t, {
				context: l,
				children: Object.keys(i).length ? { ...t.children, ...i } : t.children,
			}),
			void 0,
			void 0,
		];
	}
	function N(e) {
		function t(r, n) {}
		return (t.type = "xstate.assign"), (t.assignment = e), (t.resolve = Nw), t;
	}
	const fd = new WeakMap();
	function dn(e, t, r) {
		let n = fd.get(e);
		return (
			n ? t in n || (n[t] = r()) : ((n = { [t]: r() }), fd.set(e, n)), n[t]
		);
	}
	const Dw = {},
		lo = (e) =>
			typeof e == "string"
				? { type: e }
				: typeof e == "function"
					? "resolve" in e
						? { type: e.type }
						: { type: e.name }
					: e;
	class uo {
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
				(this.id = this.config.id || [this.machine.id, ...this.path].join(Oc)),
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
					? Uc(
							this.config.states,
							(n, o) =>
								new uo(n, { _parent: this, _key: o, _machine: this.machine }),
						)
					: Dw),
				this.type === "compound" && !this.config.initial)
			)
				throw new Error(
					`No initial state specified for compound state node "#${this.id}". Try adding { initial: "${Object.keys(this.states)[0]}" } to the state config.`,
				);
			(this.history =
				this.config.history === !0 ? "shallow" : this.config.history || !1),
				(this.entry = Pt(this.config.entry).slice()),
				(this.exit = Pt(this.config.exit).slice()),
				(this.meta = this.config.meta),
				(this.output =
					this.type === "final" || !this.parent ? this.config.output : void 0),
				(this.tags = Pt(t.tags).slice());
		}
		_initialize() {
			(this.transitions = sw(this)),
				this.config.always &&
					(this.always = on(this.config.always).map((t) => zr(this, Mc, t))),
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
							actions: this.initial.actions.map(lo),
							eventType: null,
							reenter: !1,
							toJSON: () => ({
								target: this.initial.target.map((t) => `#${t.id}`),
								source: `#${this.id}`,
								actions: this.initial.actions.map(lo),
								eventType: null,
							}),
						}
					: void 0,
				history: this.history,
				states: Uc(this.states, (t) => t.definition),
				on: this.on,
				transitions: [...this.transitions.values()]
					.flat()
					.map((t) => ({ ...t, actions: t.actions.map(lo) })),
				entry: this.entry.map(lo),
				exit: this.exit.map(lo),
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
			return dn(this, "invoke", () =>
				Pt(this.config.invoke).map((t, r) => {
					const { src: n, systemId: o } = t,
						i = t.id ?? Zc(this.id, r),
						s = typeof n == "string" ? n : `xstate.invoke.${Zc(this.id, r)}`;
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
			return dn(this, "on", () =>
				[...this.transitions]
					.flatMap(([r, n]) => n.map((o) => [r, o]))
					.reduce((r, [n, o]) => ((r[n] = r[n] || []), r[n].push(o), r), {}),
			);
		}
		get after() {
			return dn(this, "delayedTransitions", () => iw(this));
		}
		get initial() {
			return dn(this, "initial", () => aw(this, this.config.initial));
		}
		next(t, r) {
			const n = r.type,
				o = [];
			let i;
			const s = dn(this, `candidates-${n}`, () => ow(this, n));
			for (const a of s) {
				const { guard: l } = a,
					u = t.context;
				let d = !1;
				try {
					d = !l || Ir(l, u, r, t);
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
			return dn(this, "events", () => {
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
			const t = new Set(
				[...this.transitions.keys()].filter((r) =>
					this.transitions
						.get(r)
						.some((n) => !(!n.target && !n.actions.length && !n.reenter)),
				),
			);
			return Array.from(t);
		}
	}
	const jw = "#";
	class Ti {
		constructor(t, r) {
			(this.config = t),
				(this.version = void 0),
				(this.schemas = void 0),
				(this.implementations = void 0),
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
				(this.transition = this.transition.bind(this)),
				(this.getInitialSnapshot = this.getInitialSnapshot.bind(this)),
				(this.getPersistedSnapshot = this.getPersistedSnapshot.bind(this)),
				(this.restoreSnapshot = this.restoreSnapshot.bind(this)),
				(this.start = this.start.bind(this)),
				(this.root = new uo(t, { _key: this.id, _machine: this })),
				this.root._initialize(),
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
			return new Ti(this.config, {
				actions: { ...r, ...t.actions },
				guards: { ...n, ...t.guards },
				actors: { ...o, ...t.actors },
				delays: { ...i, ...t.delays },
			});
		}
		resolveState(t) {
			const r = _w(this.root, t.value),
				n = Si(ao(this.root, r));
			return $i(
				{
					_nodes: [...n],
					context: t.context || {},
					children: {},
					status: Sa(n, this.root) ? "done" : t.status || "active",
					output: t.output,
					error: t.error,
					historyValue: t.historyValue,
				},
				this,
			);
		}
		transition(t, r, n) {
			return Ta(t, r, n, []).snapshot;
		}
		microstep(t, r, n) {
			return Ta(t, r, n, []).microstates;
		}
		getTransitionData(t, r) {
			return xa(this.root, t.value, t, r) || [];
		}
		getPreInitialState(t, r, n) {
			const { context: o } = this.config,
				i = $i(
					{
						context: typeof o != "function" && o ? o : {},
						_nodes: [this.root],
						children: {},
						status: "active",
					},
					this,
				);
			return typeof o == "function"
				? un(
						i,
						r,
						t,
						[
							N(({ spawn: a, event: l, self: u }) =>
								o({ spawn: a, input: l.input, self: u }),
							),
						],
						n,
						void 0,
					)
				: i;
		}
		getInitialSnapshot(t, r) {
			const n = Dc(r),
				o = [],
				i = this.getPreInitialState(t, n, o),
				s = Ia(
					[
						{
							target: [...Qc(this.root)],
							source: this.root,
							reenter: !0,
							actions: [],
							eventType: null,
							toJSON: null,
						},
					],
					i,
					t,
					n,
					!0,
					o,
				),
				{ snapshot: a } = Ta(s, n, t, o);
			return a;
		}
		start(t) {
			Object.values(t.children).forEach((r) => {
				r.getSnapshot().status === "active" && r.start();
			});
		}
		getStateNodeById(t) {
			const r = ga(t),
				n = r.slice(1),
				o = so(r[0]) ? r[0].slice(jw.length) : r[0],
				i = this.idMap.get(o);
			if (!i)
				throw new Error(
					`Child state node '#${o}' does not exist on machine '${this.id}'`,
				);
			return xi(i, n);
		}
		get definition() {
			return this.root.definition;
		}
		toJSON() {
			return this.definition;
		}
		getPersistedSnapshot(t, r) {
			return Tw(t, r);
		}
		restoreSnapshot(t, r) {
			const n = {},
				o = t.children;
			Object.keys(o).forEach((c) => {
				const f = o[c],
					p = f.snapshot,
					h = f.src,
					g = typeof h == "string" ? ya(this, h) : h;
				if (!g) return;
				const y = wt(g, {
					id: c,
					parent: r.self,
					syncSnapshot: f.syncSnapshot,
					snapshot: p,
					src: h,
					systemId: f.systemId,
				});
				n[c] = y;
			});
			function i(c, f) {
				if (f instanceof uo) return f;
				try {
					return c.machine.getStateNodeById(f.id);
				} catch {}
			}
			function s(c, f) {
				if (!f || typeof f != "object") return {};
				const p = {};
				for (const h in f) {
					const g = f[h];
					for (const y of g) {
						const v = i(c, y);
						v && (p[h] ?? (p[h] = []), p[h].push(v));
					}
				}
				return p;
			}
			const a = s(this.root, t.historyValue),
				l = $i(
					{
						...t,
						children: n,
						_nodes: Array.from(Si(ao(this.root, t.value))),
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
							if ("xstate$$type" in h && h.xstate$$type === ba) {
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
	function Bw(e, t, r, n, { event: o }) {
		const i = typeof o == "function" ? o(r, n) : o;
		return [t, { event: i }, void 0];
	}
	function Uw(e, { event: t }) {
		e.defer(() => e.emit(t));
	}
	function Le(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.emit"),
			(t.event = e),
			(t.resolve = Bw),
			(t.execute = Uw),
			t
		);
	}
	let Ei = (function (e) {
		return (e.Parent = "#_parent"), (e.Internal = "#_internal"), e;
	})({});
	function Fw(e, t, r, n, { to: o, event: i, id: s, delay: a }, l) {
		var h;
		const u = t.machine.implementations.delays;
		if (typeof i == "string")
			throw new Error(
				`Only event objects may be used with sendTo; use sendTo({ type: "${i}" }) instead`,
			);
		const d = typeof i == "function" ? i(r, n) : i;
		let c;
		if (typeof a == "string") {
			const g = u && u[a];
			c = typeof g == "function" ? g(r, n) : g;
		} else c = typeof a == "function" ? a(r, n) : a;
		const f = typeof o == "function" ? o(r, n) : o;
		let p;
		if (typeof f == "string") {
			if (
				(f === Ei.Parent
					? (p = e.self._parent)
					: f === Ei.Internal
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
	function Hw(e, t, r) {
		typeof r.to == "string" && (r.to = t.children[r.to]);
	}
	function Vw(e, t) {
		e.defer(() => {
			const { to: r, event: n, delay: o, id: i } = t;
			if (typeof o == "number") {
				e.system.scheduler.schedule(e.self, r, n, o, i);
				return;
			}
			e.system._relay(e.self, r, n.type === Mb ? Nc(e.self.id, n.data) : n);
		});
	}
	function co(e, t, r) {
		function n(o, i) {}
		return (
			(n.type = "xstate.sendTo"),
			(n.to = e),
			(n.event = t),
			(n.id = r == null ? void 0 : r.id),
			(n.delay = r == null ? void 0 : r.delay),
			(n.resolve = Fw),
			(n.retryResolve = Hw),
			(n.execute = Vw),
			n
		);
	}
	function Aa(e, t) {
		return co(Ei.Parent, e, t);
	}
	function Zw(e, t) {
		return co(e, ({ event: r }) => r, t);
	}
	function qw(e, t, r, n, { collect: o }) {
		const i = [],
			s = function (l) {
				i.push(l);
			};
		return (
			(s.assign = (...a) => {
				i.push(N(...a));
			}),
			(s.cancel = (...a) => {
				i.push(wa(...a));
			}),
			(s.raise = (...a) => {
				i.push(cn(...a));
			}),
			(s.sendTo = (...a) => {
				i.push(co(...a));
			}),
			(s.sendParent = (...a) => {
				i.push(Aa(...a));
			}),
			(s.spawnChild = (...a) => {
				i.push(ka(...a));
			}),
			(s.stopChild = (...a) => {
				i.push(De(...a));
			}),
			(s.emit = (...a) => {
				i.push(Le(...a));
			}),
			o(
				{
					context: r.context,
					event: r.event,
					enqueue: s,
					check: (a) => Ir(a, t.context, r.event, t),
					self: e.self,
					system: e.system,
				},
				n,
			),
			[t, void 0, i]
		);
	}
	function po(e) {
		function t(r, n) {}
		return (
			(t.type = "xstate.enqueueActions"), (t.collect = e), (t.resolve = qw), t
		);
	}
	function Ww(e, t, r, n, { value: o, label: i }) {
		return [
			t,
			{ value: typeof o == "function" ? o(r, n) : o, label: i },
			void 0,
		];
	}
	function Kw({ logger: e }, { value: t, label: r }) {
		r ? e(r, t) : e(t);
	}
	function Jw(e = ({ context: r, event: n }) => ({ context: r, event: n }), t) {
		function r(n, o) {}
		return (
			(r.type = "xstate.log"),
			(r.value = e),
			(r.label = t),
			(r.resolve = Ww),
			(r.execute = Kw),
			r
		);
	}
	function Kt(e, t) {
		const r = Pt(t);
		if (!r.includes(e.type)) {
			const n =
				r.length === 1 ? `type "${r[0]}"` : `one of types "${r.join('", "')}"`;
			throw new Error(`Expected event ${JSON.stringify(e)} to have ${n}`);
		}
	}
	function hd(e, t) {
		return new Ti(e, t);
	}
	function Ai(e) {
		const t = wt(e);
		return {
			self: t,
			defer: () => {},
			id: "",
			logger: () => {},
			sessionId: "",
			stopChild: () => {},
			system: t.system,
			emit: () => {},
			actionExecutor: () => {},
		};
	}
	function Gw(e, ...[t]) {
		const r = Ai(e);
		return e.getInitialSnapshot(r, t);
	}
	function Yw(e, t, r) {
		const n = Ai(e);
		return (n.self._snapshot = t), e.transition(t, r, n);
	}
	function pn({ schemas: e, actors: t, actions: r, guards: n, delays: o }) {
		return {
			createStateConfig: (i) => i,
			createMachine: (i) =>
				hd(
					{ ...i, schemas: e },
					{ actors: t, actions: r, guards: n, delays: o },
				),
		};
	}
	class Xw {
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
	function Qw(e) {
		return new Promise((t, r) => {
			e.subscribe({
				complete: () => {
					t(e.getSnapshot().output);
				},
				error: r,
			});
		});
	}
	function e0(e, t, r) {
		const n = [],
			o = Ai(e);
		return (
			(o.actionExecutor = (s) => {
				n.push(s);
			}),
			[e.transition(t, r, o), n]
		);
	}
	function t0(e, ...[t]) {
		const r = [],
			n = Ai(e);
		return (
			(n.actionExecutor = (i) => {
				r.push(i);
			}),
			[e.getInitialSnapshot(n, t), r]
		);
	}
	const r0 = { timeout: 1 / 0 };
	function gd(e, t, r) {
		const n = { ...r0, ...r };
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
	const n0 = Object.freeze(
			Object.defineProperty(
				{
					__proto__: null,
					Actor: Wc,
					SimulatedClock: Xw,
					SpecialTargets: Ei,
					StateMachine: Ti,
					StateNode: uo,
					__unsafe_getAllOwnEventDescriptors: Bb,
					and: Ot,
					assertEvent: Kt,
					assign: N,
					cancel: wa,
					createActor: wt,
					createEmptyActor: Mw,
					createMachine: hd,
					emit: Le,
					enqueueActions: po,
					forwardTo: Zw,
					fromCallback: Ea,
					fromEventObservable: Pw,
					fromObservable: Rw,
					fromPromise: Me,
					fromTransition: ld,
					getInitialSnapshot: Gw,
					getNextSnapshot: Yw,
					getStateNodes: ao,
					initialTransition: t0,
					interpret: Vb,
					isMachineSnapshot: sd,
					log: Jw,
					matchesState: ha,
					not: oo,
					or: nw,
					pathToStateValue: Bc,
					raise: cn,
					sendParent: Aa,
					sendTo: co,
					setup: pn,
					spawnChild: ka,
					stateIn: Qb,
					stop: Yb,
					stopChild: De,
					toObserver: _i,
					toPromise: Qw,
					transition: e0,
					waitFor: gd,
				},
				Symbol.toStringTag,
				{ value: "Module" },
			),
		),
		fn = { device: "desktop", traits: {} };
	function md(e) {
		return e === "or" ? "or" : "and";
	}
	function hn(e) {
		const t = e == null ? void 0 : e.trim().toLowerCase();
		return t || null;
	}
	function Ri(e) {
		return (
			(e == null
				? void 0
				: e.map((t) => t.trim().toLowerCase()).filter(Boolean)) ?? []
		);
	}
	function o0(e, t) {
		return e[t] ?? !0;
	}
	function yd(e, t) {
		return o0(e, t);
	}
	function i0(e, t) {
		const r = Ri(e.languages),
			n = Ri(e.locales),
			o = hn(t.language),
			i = hn(t.locale),
			s = r.length === 0 || (o != null && r.includes(o)),
			a = n.length === 0 || (i != null && n.includes(i));
		return s && a;
	}
	function s0(e) {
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
	function a0(e) {
		return Array.isArray(e.traitConditions) ? e.traitConditions.filter(s0) : [];
	}
	function Pi(e) {
		return typeof e == "string" && e.trim().length > 0;
	}
	function Ra(e) {
		if (!Pi(e)) return null;
		const t = Number(e);
		return Number.isFinite(t) ? t : null;
	}
	function l0(e, t) {
		const r = Ra(t);
		if (r == null) return !1;
		if (e.operator === "in")
			return e.values.some((o) => {
				const i = Ra(o);
				return i != null && r === i;
			});
		const n = Ra(e.values[0]);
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
	function u0(e, t) {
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
	function c0(e, t) {
		const r = t[e.traitSlug];
		return e.operator === "exists"
			? Pi(r)
			: e.operator === "notExists"
				? !Pi(r)
				: Pi(r)
					? e.valueType === "number"
						? l0(e, r)
						: u0(e, r)
					: !1;
	}
	function vd(e, t) {
		return a0(e).every((n) => c0(n, t));
	}
	function bd(e, t) {
		const r = [],
			n = Ri(e.languages),
			o = Ri(e.locales);
		return (
			yd(e, t.device) || r.push("blocked_by_device"),
			((n.length > 0 && !hn(t.language)) ||
				(n.length > 0 && !n.includes(hn(t.language) ?? ""))) &&
				r.push("blocked_by_language"),
			((o.length > 0 && !hn(t.locale)) ||
				(o.length > 0 && !o.includes(hn(t.locale) ?? ""))) &&
				r.push("blocked_by_locale"),
			vd(e, t.traits) || r.push("blocked_by_trait"),
			r
		);
	}
	function wd(e) {
		return [...new Set(e)];
	}
	function gn(e, t) {
		return yd(e, t.device) && i0(e, t) && vd(e, t.traits);
	}
	function Pa(e, t = fn, r = "and") {
		if (!e || e.length === 0) return !0;
		const n = { ...fn, ...t, traits: t.traits ?? fn.traits },
			o = e.filter((s) => s.type !== "Exclude");
		return e.filter((s) => s.type === "Exclude").some((s) => gn(s, n))
			? !1
			: o.length === 0
				? !0
				: md(r) === "or"
					? o.some((s) => gn(s, n))
					: o.every((s) => gn(s, n));
	}
	function kd(e, t = fn, r = "and") {
		if (!e || e.length === 0) return [];
		const n = { ...fn, ...t, traits: t.traits ?? fn.traits },
			o = e.filter((s) => s.type !== "Exclude");
		return e.filter((s) => s.type === "Exclude").some((s) => gn(s, n))
			? ["blocked_by_audience_rule"]
			: o.length === 0
				? []
				: md(r) === "or"
					? o.some((s) => gn(s, n))
						? []
						: wd(o.flatMap((s) => bd(s, n)))
					: wd(o.flatMap((s) => bd(s, n)));
	}
	function Oi(e, t) {
		return e === t;
	}
	function d0(e) {
		return e === "or" ? "or" : "and";
	}
	function Oa(e, t, r) {
		const n = e.completion == null || e.completion === t.completion,
			o = e.recruited == null || e.recruited === t.recruited,
			i = t.taskIds ?? (t.task != null ? [t.task] : []),
			s = e.taskSourceCards ?? [],
			a =
				s.length > 0
					? s.some((p) =>
							p.selectedTaskIds.some((h) =>
								(t.taskAnswers ?? []).some(
									(g) => r(p.id, g.cardId) && r(h, g.taskId),
								),
							),
						)
					: e.tasks.length === 0 ||
						e.tasks.some((p) => i.some((h) => r(p.id, h))),
			l =
				e.segmentValues.length === 0 ||
				e.segmentValues.some((p) => t.segments.some((h) => r(p.id, h))),
			u =
				e.singleSelectItems.length === 0 ||
				e.singleSelectItems.some((p) => t.singleSelect.some((h) => r(p.id, h))),
			d =
				e.multiSelectItems.length === 0 ||
				e.multiSelectItems.some((p) => t.multiSelect.some((h) => r(p.id, h))),
			c =
				e.likertSourceCards.length === 0 ||
				e.likertSourceCards.some((p) =>
					p.selectedItemIds.some((h) =>
						t.likertAnswers.some((g) => r(p.id, g.cardId) && r(h, g.itemId)),
					),
				),
			f = gn(e, t);
		return n && o && a && l && u && d && c && f;
	}
	function _d(e, t, r = Oi, n = "and") {
		if (e.length === 0) return !0;
		const o = typeof r == "function" ? r : Oi,
			i = d0(typeof r == "string" ? r : n),
			s = e.filter((u) => u.type === "Include");
		return e.filter((u) => u.type === "Exclude").some((u) => Oa(u, t, o))
			? !1
			: s.length === 0
				? !0
				: i === "or"
					? s.some((u) => Oa(u, t, o))
					: s.every((u) => Oa(u, t, o));
	}
	function Sd(e, t, r = Oi) {
		var o;
		const n =
			e.id == null || (o = t.taskContextByCard) == null ? void 0 : o.get(e.id);
		return _d(e.rules ?? [], n ? { ...t, ...n } : t, r, e.ruleMode ?? "and");
	}
	function p0(e, t, r, n = Oi) {
		var s;
		let o = [];
		const i = new Map();
		for (const a of e) {
			const l = {
				task:
					((s = o.at(-1)) == null ? void 0 : s.taskId) ??
					(t.length === 0 ? (r.task ?? null) : null),
				taskIds: r.taskIds == null ? void 0 : o.map(({ taskId: d }) => d),
				taskAnswers: o,
			};
			if ((i.set(a.id, l), a.status === "Deleted")) continue;
			const u = t.find((d) => n(a.id, d.cardId));
			u &&
				_d(a.rules ?? [], { ...r, ...l }, n, a.ruleMode ?? "and") &&
				(o = [...o, u]);
		}
		return { taskAnswers: o, taskContextByCard: i };
	}
	function xd(e, t, r, n) {
		if (e === 1) return t;
		const o = e % 10,
			i = e % 100;
		return o >= 2 && o <= 4 && (i < 12 || i > 14) ? r : n;
	}
	const Ma = (e) => xd(e, "znak", "znaki", "znaków"),
		fo = (e) => xd(e, "opcję", "opcje", "opcji"),
		$d = {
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
				minLength: (e) => `Co najmniej ${e} ${Ma(e)}`,
				inputLengthMaximum: (e) => `Maksymalnie ${e} ${Ma(e)}`,
				inputLengthRange: (e, t) =>
					`Co najmniej ${e}, maksymalnie ${t} ${Ma(t)}`,
				maxLength: (e) => `Tekst przekracza limit ${e} znaków`,
				selectionMin: (e) => `Wybierz co najmniej ${e} ${fo(e)}`,
				selectionMax: (e) => `Wybierz maksymalnie ${e} ${fo(e)}`,
				selectionRange: (e, t) =>
					`Wybierz co najmniej ${e} ${fo(e)}, maksymalnie ${t}`,
				selectionBetween: (e, t) => `Wybierz od ${e} do ${t} opcji`,
				selectionAtLeast: (e) => `Wybierz co najmniej ${e} ${fo(e)}`,
				selectionUpTo: (e) => `Wybierz maksymalnie ${e} ${fo(e)}`,
				optionRequired: "Wybierz opcję",
				invalidEmail: "Nieprawidłowy adres e-mail",
				consentRequired: "Wyraź zgodę na przechowywanie swoich danych",
				contactInfoRequired: "Podaj swoje dane kontaktowe",
				emailRequired: "Podaj swój adres e-mail",
			},
		};
	function mn(e) {
		return $d[e || "no"] || $d.no;
	}
	function Cd(e) {
		const {
			dirty: t,
			minValid: r,
			maxValid: n,
			min: o,
			max: i,
			language: s,
		} = e;
		if (!t) return null;
		const a = mn(s);
		return (!r || !n) && o && i
			? a.selectionRange(o, i)
			: !r && o
				? a.selectionMin(o)
				: !n && i
					? a.selectionMax(i)
					: null;
	}
	function La(e, t) {
		if (!(t === void 0 || t <= 0)) {
			if (e > t) return "error";
			if (e >= t * 0.9) return "warning";
		}
	}
	function Id(e) {
		const { min: t = 0, max: r, language: n } = e,
			o = t > 0,
			i = typeof r == "number" && r > 0;
		if (!(o || i)) return null;
		const s = mn(n);
		return o && i
			? s.inputLengthRange(t, r)
			: o
				? s.minLength(t)
				: s.inputLengthMaximum(r ?? 0);
	}
	function zd(e) {
		return mn(e.language).selectionMax(e.max);
	}
	function Td(e) {
		const { min: t = 0, max: r, totalOptions: n, language: o } = e,
			i = t > 0,
			s = r !== void 0 && r < n;
		if (!(i || s)) return null;
		const a = mn(o);
		return i && s
			? a.selectionBetween(t, r)
			: i
				? a.selectionAtLeast(t)
				: a.selectionUpTo(r ?? n);
	}
	function Ed(e, t) {
		var n;
		if (!t) return;
		const r =
			(n = e == null ? void 0 : e.find((o) => o.code === t)) == null
				? void 0
				: n["@errMessage"];
		return r != null && r.trim() ? r : void 0;
	}
	function f0(e, t) {
		const r = e.validation;
		return (
			Ed(e.tr, t) ??
			((r == null ? void 0 : r.type) === "OrgValidationRegex"
				? Ed(r.tr, t)
				: void 0) ??
			e.errMessage ??
			(r == null ? void 0 : r.errMessage) ??
			"Pattern validation failed"
		);
	}
	function Ad(e) {
		const { content: t, card: r, hasBeenTouched: n, language: o } = e,
			{ minLength: i = 0, maxLength: s, validations: a } = r,
			l = mn(o);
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
					errorMessage: f0(u, o),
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
	function Mi(e) {
		const { selectedCount: t, card: r, hasBeenSubmitted: n, language: o } = e,
			{ min: i = 0, max: s } = r;
		return s && t > s
			? {
					status: "over-max",
					valid: !1,
					color: "error",
					shouldAnnounce: !0,
					errorMessage:
						Cd({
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
							Cd({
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
	function Li(e) {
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
		const u = mn(l),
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
	const Rd = { nb: "no" };
	function Pd(e) {
		return e.trim().toLowerCase().split(/[-_]/)[0] ?? "";
	}
	function Od(e, t) {
		if (!e) return null;
		const r = Pd(e),
			n = t.find((i) => i === r);
		if (n) return n;
		const o = Rd[r] ?? r;
		return t.find((i) => (Rd[i] ?? i) === o) ?? null;
	}
	Uint8Array.from([
		128, 183, 48, 81, 178, 139, 67, 77, 204, 177, 134, 229, 90, 100, 189, 21,
	]);
	const Ni = {
		en: {
			textClose: "Close",
			textNext: "Next",
			textPrev: "Back",
			textMinimized: "Continue survey",
			textHide: "Hide",
			textReplyLater: "Reply later",
		},
		no: {
			textClose: "Lukk",
			textNext: "Neste",
			textPrev: "Tilbake",
			textMinimized: "Fortsett undersøkelsen",
			textHide: "Skjul",
			textReplyLater: "Svar senere",
		},
		nn: {
			textClose: "Lukk",
			textNext: "Neste",
			textPrev: "Tilbake",
			textMinimized: "Hald fram med undersøkinga",
			textHide: "Gøym",
			textReplyLater: "Svar seinare",
		},
		pt: {
			textClose: "Fechar",
			textNext: "Próximo",
			textPrev: "Anterior",
			textMinimized: "Continuar pesquisa",
			textHide: "Esconder",
			textReplyLater: "Responder mais tarde",
		},
		de: {
			textClose: "Schließen",
			textNext: "Weiter",
			textPrev: "Zurück",
			textMinimized: "Umfrage fortsetzen",
			textHide: "Verbergen",
			textReplyLater: "Später antworten",
		},
		sv: {
			textClose: "Stäng",
			textNext: "Nästa",
			textPrev: "Tillbaka",
			textMinimized: "Fortsätt undersökningen",
			textHide: "Dölj",
			textReplyLater: "Svara senare",
		},
		pl: {
			textClose: "Zamknij",
			textNext: "Dalej",
			textPrev: "Wstecz",
			textMinimized: "Kontynuuj ankietę",
			textHide: "Ukryj",
			textReplyLater: "Odpowiedz później",
		},
	};
	function yn(e) {
		if (!(typeof e == "object" && e !== null && "name" in e)) return !1;
		const t = e.name;
		return typeof t == "string" || t === null;
	}
	function Md(e, t) {
		return e == null ? void 0 : e.find((r) => r.code === t);
	}
	function ae(e, t, r, n) {
		const o = Md(t, r),
			i = o == null ? void 0 : o[n];
		return i == null || i === "" ? e : i;
	}
	function Jt(e, t, r, n, o, i) {
		const s = Md(t, r),
			a = s == null ? void 0 : s[n],
			l = n.slice(1);
		return a != null && a !== ""
			? a
			: i && (e == null || e === (o == null ? void 0 : o[l]))
				? i[l]
				: e;
	}
	function h0(e, t) {
		var o, i;
		if (((o = e.language) == null ? void 0 : o.code) === t) return e;
		if (e.generalType === "App" || e.renderType === "App")
			return {
				...e,
				textNext: ae(e.textNext, e.tr, t, "@textNext"),
				textPrev: ae(e.textPrev, e.tr, t, "@textPrev"),
				textClose: ae(e.textClose, e.tr, t, "@textClose"),
				textHide: ae(e.textHide, e.tr, t, "@textHide"),
				textMinimized: ae(e.textMinimized, e.tr, t, "@textMinimized"),
				textReplyLater: ae(e.textReplyLater, e.tr, t, "@textReplyLater"),
			};
		const r = (i = e.language) != null && i.code ? Ni[e.language.code] : void 0,
			n = Ni[t];
		return {
			...e,
			textNext: Jt(e.textNext, e.tr, t, "@textNext", r, n),
			textPrev: Jt(e.textPrev, e.tr, t, "@textPrev", r, n),
			textClose: Jt(e.textClose, e.tr, t, "@textClose", r, n),
			textHide: Jt(e.textHide, e.tr, t, "@textHide", r, n),
			textMinimized: Jt(e.textMinimized, e.tr, t, "@textMinimized", r, n),
			textReplyLater: Jt(e.textReplyLater, e.tr, t, "@textReplyLater", r, n),
		};
	}
	function kt(e, t) {
		const r = e.tr;
		return {
			...e,
			name: ae(e.name, r, t, "@name"),
			body: ae(e.body, r, t, "@body"),
			bodyHtml: ae(e.bodyHtml, r, t, "@bodyHtml"),
			bodyJson: ae(e.bodyJson, r, t, "@bodyJson"),
			textNext: ae(e.textNext, r, t, "@textNext"),
			textPrev: ae(e.textPrev, r, t, "@textPrev"),
			textClose: ae(e.textClose, r, t, "@textClose"),
			textHide: ae(e.textHide, r, t, "@textHide"),
			textMinimized: ae(e.textMinimized, r, t, "@textMinimized"),
			textReplyLater: ae(e.textReplyLater, r, t, "@textReplyLater"),
		};
	}
	function g0(e, t) {
		const r = kt(e, t),
			n = e.tr;
		return {
			...r,
			label: ae(e.label, n, t, "@label"),
			placeholder: ae(e.placeholder, n, t, "@placeholder"),
		};
	}
	function m0(e, t) {
		const r = kt(e, t),
			n = e.tr;
		return {
			...r,
			positive: ae(e.positive, n, t, "@positive"),
			negative: ae(e.negative, n, t, "@negative"),
		};
	}
	function y0(e, t) {
		const r = kt(e, t),
			n = e.tr;
		return {
			...r,
			positive: ae(e.positive, n, t, "@positive"),
			negative: ae(e.negative, n, t, "@negative"),
		};
	}
	function v0(e, t) {
		const r = kt(e, t),
			n = e.tr;
		return {
			...r,
			email_label: ae(e.email_label, n, t, "@email_label"),
			email_placeholder: ae(e.email_placeholder, n, t, "@email_placeholder"),
			phone_label: ae(e.phone_label, n, t, "@phone_label"),
			phone_placeholder: ae(e.phone_placeholder, n, t, "@phone_placeholder"),
			nameLabel: ae(e.nameLabel, n, t, "@nameLabel"),
			namePlaceholder: ae(e.namePlaceholder, n, t, "@namePlaceholder"),
			consentTermsUrl: ae(e.consentTermsUrl, n, t, "@consentTermsUrl"),
			consentTermsTitle: ae(e.consentTermsTitle, n, t, "@consentTermsTitle"),
			consentTermsText: ae(e.consentTermsText, n, t, "@consentTermsText"),
			consentTermsLabel: ae(e.consentTermsLabel, n, t, "@consentTermsLabel"),
		};
	}
	function b0(e, t) {
		return {
			...kt(e, t),
			selectItems: e.selectItems.map((n) => ({
				...n,
				label: ae(n.label, n.tr, t, "@label"),
			})),
		};
	}
	function w0(e, t) {
		return {
			...kt(e, t),
			selectItems: e.selectItems.map((n) => ({
				...n,
				label: ae(n.label, n.tr, t, "@label"),
			})),
		};
	}
	function k0(e, t) {
		var i;
		const r = kt(e, t),
			n =
				((i = e.LikertCard) == null ? void 0 : i.likertScale) ?? e.likertScale;
		if (!n) return r;
		const o = {
			...n,
			likertItems: n.likertItems.map((s) => ({
				...s,
				label: ae(s.label, s.tr, t, "@label"),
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
	function _0(e, t, r) {
		const n = kt(e, t);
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
							l = yn(a) ? a.name : "",
							u = yn(a) ? ae(a.name, a.tr, t, "@name") : l,
							d = yn(a) ? { ...a, name: u } : a,
							c = ae(o.label, "tr" in o ? o.tr : void 0, t, "@label");
						return {
							...o,
							label:
								o.labelIsInherited === !0
									? ae(u, o.tr, t, "@label") || o.label
									: c || u || o.label || l,
							task: d,
						};
					}),
				}
			: n;
	}
	function S0(e, t, r) {
		return {
			...kt(e, t),
			segment: yn(e.segment)
				? { ...e.segment, name: ae(e.segment.name, e.segment.tr, t, "@name") }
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
					l = yn(a) ? { ...a, name: ae(a.name, a.tr, t, "@name") } : a,
					u = ae(o.label, "tr" in o ? o.tr : void 0, t, "@label"),
					d = yn(l) ? l.name : void 0;
				return {
					...o,
					label:
						o.labelIsInherited === !0
							? ae(d, o.tr, t, "@label") || o.label
							: u || d || o.label,
					value: l,
				};
			}),
		};
	}
	function Ld(e, t, r) {
		switch (e.type) {
			case "InputCard":
				return g0(e, t);
			case "RecruitmentCard":
				return v0(e, t);
			case "CompletionCard":
				return m0(e, t);
			case "FindabilityCard":
				return y0(e, t);
			case "SingleSelectCard":
				return b0(e, t);
			case "MultiSelectCard":
				return w0(e, t);
			case "LikertCard":
				return k0(e, t);
			case "TopTaskCard":
				return _0(e, t, r);
			case "SegmentCard":
				return S0(e, t, r);
			default:
				return kt(e, t);
		}
	}
	function x0(e, t, r) {
		var s, a, l;
		const n = h0(e, t),
			o = (s = e.language) != null && s.code ? Ni[e.language.code] : void 0,
			i = Ni[t];
		return {
			...n,
			cards:
				((a = n.cards) == null ? void 0 : a.map((u) => Ld(u, t, r))) ?? n.cards,
			pages:
				(l = n.pages) == null
					? void 0
					: l.map((u) => {
							var d;
							return {
								...u,
								title: ae(u.title, u.tr, t, "@title"),
								textNext: Jt(
									u.textNext,
									u.tr,
									t,
									"@textNext",
									o,
									u.textNext == null ? void 0 : i,
								),
								textPrev: Jt(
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
										: d.map((c) => Ld(c, t, r))) ?? u.cards,
							};
						}),
		};
	}
	function Nd(e) {
		const { selectedValues: t, value: r, max: n } = e;
		return t.includes(r)
			? { values: t.filter((o) => o !== r), changed: !0, limitReached: !1 }
			: n && t.length >= n
				? { values: [...t], changed: !1, limitReached: !0 }
				: { values: [...t, r], changed: !0, limitReached: !1 };
	}
	const $0 = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
	function Di(e, t) {
		const n = t
				.substring(20)
				.split("")
				.reduce((a, l) => {
					const u = $0.indexOf(l);
					return a * (u || 1);
				}, 1),
			o = e.filter((a) => a.orderLocked !== !0),
			i = C0([...o], n),
			s = [];
		for (let a = 0; a < e.length; a++)
			if (e[a].orderLocked) s.push(e[a]);
			else {
				const l = i.shift();
				l && s.push(l);
			}
		return s;
	}
	function C0(e, t) {
		let r = e.length,
			n,
			o;
		for (; r; )
			(o = Math.floor(I0(t) * r--)), (n = e[r]), (e[r] = e[o]), (e[o] = n), t++;
		return e;
	}
	function I0(e) {
		const t = Math.sin(e++) * 1e4;
		return t - Math.floor(t);
	}
	const Dd = {
		en: "Send",
		no: "Send",
		nn: "Send",
		pt: "Enviar",
		de: "Absenden",
		sv: "Skicka",
		pl: "Wyślij",
	};
	function z0(e) {
		const t = Od(e, Object.keys(Dd));
		return Dd[t ?? "en"] ?? "Send";
	}
	function T0(e, t) {
		const r = e[t];
		return (
			!!r &&
			r.type !== "MessageCard" &&
			e.slice(t + 1).every((n) => n.type === "MessageCard")
		);
	}
	function E0(e, t, { finalCard: r = !1, lastQuestion: n, languageCode: o }) {
		return t.textNext
			? t.textNext
			: n || (r && t.type !== "MessageCard")
				? t.textClose || z0(o)
				: (r ? e.textClose : null) || e.textNext || (r ? "Close" : "Next");
	}
	function A0(e) {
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
				g = new Uint8Array(h);
			for (; f !== p; ) {
				let b = u[f],
					w = 0;
				for (let _ = h - 1; (b !== 0 || w < c) && _ !== -1; _--, w++)
					(b += (256 * g[_]) >>> 0),
						(g[_] = (b % r) >>> 0),
						(b = (b / r) >>> 0);
				if (b !== 0) throw new Error("Non-zero carry");
				(c = w), f++;
			}
			let y = h - c;
			for (; y !== h && g[y] === 0; ) y++;
			let v = n.repeat(d);
			for (; y < h; ++y) v += e.charAt(g[y]);
			return v;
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
				let _ = 0;
				for (let x = p - 1; (w !== 0 || _ < f) && x !== -1; x--, _++)
					(w += (r * h[x]) >>> 0),
						(h[x] = (w % 256) >>> 0),
						(w = (w / 256) >>> 0);
				if (w !== 0) throw new Error("Non-zero carry");
				(f = _), d++;
			}
			let g = p - f;
			for (; g !== p && h[g] === 0; ) g++;
			const y = new Uint8Array(c + (p - g));
			let v = c;
			for (; g !== p; ) y[v++] = h[g++];
			return y;
		}
		function l(u) {
			const d = a(u);
			if (d) return d;
			throw new Error("Non-base" + r + " character");
		}
		return { encode: s, decodeUnsafe: a, decode: l };
	}
	const R0 = A0(
		"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
	);
	function ye(e) {
		const t = e.replace(/-/g, "").match(/.{2}/g);
		if (!t) return e;
		const r = t.map((o) => Number.parseInt(o, 16)),
			n = new Uint8Array(r);
		return R0.encode(n);
	}
	function Na(e, t) {
		const r = t.length === 36 ? ye(t) : t;
		return (e.length === 36 ? ye(e) : e) === r;
	}
	const P0 = 420;
	function O0(e) {
		var t;
		return e.type === "LikertCard" &&
			e.optionsLayout === "horizontal" &&
			(((t = e.likertScale) == null ? void 0 : t.likertItems.length) ?? 0) >= 5
			? 500
			: 400;
	}
	const M0 = "data-skyra-variable",
		jd = (e) => typeof e == "string" && /^[a-z][A-Za-z0-9]{0,63}$/.test(e);
	function L0(e) {
		if (typeof e == "string")
			try {
				e = JSON.parse(e);
			} catch {
				return {};
			}
		return !e || typeof e != "object" || Array.isArray(e)
			? {}
			: Object.fromEntries(
					Object.entries(e).filter(([t, r]) => jd(t) && typeof r == "string"),
				);
	}
	function N0(e) {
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
	const D0 = /<span\b((?:[^<>"']|"[^"]*"|'[^']*')*)>([^<]*)<\/span\s*>/gi,
		j0 = /(?:^|\s)data-skyra-variable\s*=\s*(?:"([^"]*)"|'([^']*)')(?=\s|$)/i;
	function Bd(e, t = {}) {
		return !e || !e.includes(M0)
			? (e ?? "")
			: e.replace(D0, (r, n, o) => {
					const i = j0.exec(n);
					if (!i) return r;
					const s = i[1] ?? i[2],
						a = jd(s) && Object.hasOwn(t, s) ? t[s] : void 0;
					return typeof a == "string" && a.trim() ? N0(a) : o;
				});
	}
	function B0(e, t = {}) {
		return {
			...e,
			...(e.bodyHtml ? { bodyHtml: Bd(e.bodyHtml, t) } : {}),
			...(Array.isArray(e.tr)
				? {
						tr: e.tr.map((r) => {
							if (!r || typeof r != "object" || Array.isArray(r)) return r;
							const n = r;
							return {
								...n,
								...(typeof n["@bodyHtml"] == "string"
									? { "@bodyHtml": Bd(n["@bodyHtml"], t) }
									: {}),
							};
						}),
					}
				: {}),
		};
	}
	function ji(e) {
		const t = new Error(e);
		return (t.source = "ulid"), t;
	}
	const Da = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
		ho = Da.length,
		Ud = Math.pow(2, 48) - 1,
		U0 = 10,
		F0 = 16;
	function H0(e) {
		let t = Math.floor(e() * ho);
		return t === ho && (t = ho - 1), Da.charAt(t);
	}
	function V0(e, t) {
		if (isNaN(e)) throw new Error(e + " must be a number");
		if (e > Ud) throw ji("cannot encode time greater than " + Ud);
		if (e < 0) throw ji("time must be positive");
		if (Number.isInteger(Number(e)) === !1) throw ji("time must be an integer");
		let r,
			n = "";
		for (; t > 0; t--) (r = e % ho), (n = Da.charAt(r) + n), (e = (e - r) / ho);
		return n;
	}
	function Z0(e, t) {
		let r = "";
		for (; e > 0; e--) r = H0(t) + r;
		return r;
	}
	function q0(e = !1, t) {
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
		throw ji("secure crypto unusable, insecure Math.random not allowed");
	}
	function W0(e) {
		return (
			e || (e = q0()),
			function (r) {
				return isNaN(r) && (r = Date.now()), V0(r, U0) + Z0(F0, e);
			}
		);
	}
	const je = W0();
	function ja(e) {
		const t = Object.values(e).filter((n) => typeof n == "number");
		return Object.entries(e)
			.filter(([n, o]) => t.indexOf(+n) === -1)
			.map(([n, o]) => o);
	}
	function Fd(e, t = "|") {
		return e.map((r) => Kd(r)).join(t);
	}
	function Ba(e, t) {
		return typeof t == "bigint" ? t.toString() : t;
	}
	class K0 {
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
	function Bi(e) {
		return new K0(e);
	}
	function J0(e) {
		return e == null;
	}
	function Ua(e) {
		const t = e.startsWith("^") ? 1 : 0,
			r = e.endsWith("$") ? e.length - 1 : e.length;
		return e.slice(t, r);
	}
	function G0(e, t) {
		const r = e / t,
			n = Math.round(r),
			o = 4 * Number.EPSILON * Math.max(Math.abs(r), 1);
		return Math.abs(r - n) < o ? 0 : r - n;
	}
	const Hd = Symbol("evaluating");
	function Y0(e, t, r) {
		let n;
		Object.defineProperty(e, t, {
			get() {
				if (n !== Hd) return n === void 0 && ((n = Hd), (n = r())), n;
			},
			set(o) {
				Object.defineProperty(e, t, { value: o });
			},
			configurable: !0,
		});
	}
	function Mt(e, t, r) {
		Object.defineProperty(e, t, {
			value: r,
			writable: !0,
			enumerable: !0,
			configurable: !0,
		});
	}
	function Fa(e) {
		const t = Object.getOwnPropertyDescriptor(e, "shape");
		return t != null && t.get ? t.get.raw : t == null ? void 0 : t.value;
	}
	function Lt(e) {
		return Fa(e._zod.def) ?? e._zod.def.shape;
	}
	function Vd(e, t, r) {
		Object.defineProperty(e, t, {
			get() {
				const n = r();
				return Mt(this, t, n), n;
			},
			enumerable: !0,
			configurable: !0,
		});
	}
	function Zd(e, t, r) {
		t in e ? Mt(e, t, r) : (e[t] = r);
	}
	function Ar(e, t, r, n) {
		const o = Lt(t);
		for (const i of r) {
			const s = Object.getOwnPropertyDescriptor(o, i);
			s.enumerable &&
				(s.get
					? Vd(e, i, () => {
							const a = t._zod.def.shape[i];
							return n ? n(a, i) : a;
						})
					: Zd(e, i, n ? n(s.value, i) : s.value));
		}
	}
	function X0(e, t) {
		for (const r of Reflect.ownKeys(t)) {
			const n = Object.getOwnPropertyDescriptor(t, r);
			n.enumerable && (n.get ? Vd(e, r, () => t[r]) : Zd(e, r, n.value));
		}
	}
	function rt(...e) {
		const t = {};
		for (const r of e) {
			const n = Object.getOwnPropertyDescriptors(r);
			Object.assign(t, n);
		}
		return Object.defineProperties({}, t);
	}
	function Q0(e) {
		return JSON.stringify(e);
	}
	function ek(e) {
		return e
			.toLowerCase()
			.trim()
			.replace(/[^\w\s-]/g, "")
			.replace(/[\s_-]+/g, "-")
			.replace(/^-+|-+$/g, "");
	}
	const qd =
		"captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
	function go(e) {
		return typeof e == "object" && e !== null && !Array.isArray(e);
	}
	const tk = Bi(() => {
		var e;
		if (
			st.jitless ||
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
	function vn(e) {
		if (go(e) === !1) return !1;
		const t = e.constructor;
		if (t === void 0 || typeof t != "function") return !0;
		const r = t.prototype;
		return !(
			go(r) === !1 ||
			Object.prototype.hasOwnProperty.call(r, "isPrototypeOf") === !1
		);
	}
	function Wd(e) {
		return vn(e)
			? { ...e }
			: Array.isArray(e)
				? [...e]
				: e instanceof Map
					? new Map(e)
					: e instanceof Set
						? new Set(e)
						: e;
	}
	const rk = new Set(["string", "number", "symbol"]);
	function bn(e) {
		return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function Gt(e, t, r) {
		const n = new e._zod.constr(t ?? e._zod.def);
		return (!t || (r != null && r.parent)) && (n._zod.parent = e), n;
	}
	function V(e) {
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
	function Kd(e) {
		return typeof e == "bigint"
			? e.toString() + "n"
			: typeof e == "string"
				? `"${e}"`
				: `${e}`;
	}
	function nk(e) {
		return Object.keys(e).filter(
			(t) => e[t]._zod.optin !== void 0 && e[t]._zod.optout === "optional",
		);
	}
	const Jd = {
			safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
			int32: [-2147483648, 2147483647],
			uint32: [0, 4294967295],
			float32: [-34028234663852886e22, 34028234663852886e22],
			float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
		},
		ok = {
			int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
			uint64: [BigInt(0), BigInt("18446744073709551615")],
		};
	function ik(e, t) {
		const r = e._zod.def,
			n = r.checks;
		if (n && n.length > 0)
			throw new Error(
				".pick() cannot be used on object schemas containing refinements",
			);
		const i = {};
		return Ar(i, e, Ui(e, t)), Gt(e, rt(r, { shape: i, checks: [] }));
	}
	function Ui(e, t) {
		var o;
		const r = Lt(e),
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
	function sk(e, t) {
		const r = e._zod.def,
			n = r.checks;
		if (n && n.length > 0)
			throw new Error(
				".omit() cannot be used on object schemas containing refinements",
			);
		const i = new Set(Ui(e, t)),
			s = {};
		return (
			Ar(
				s,
				e,
				Reflect.ownKeys(Lt(e)).filter((a) => !i.has(a)),
			),
			Gt(e, rt(r, { shape: s, checks: [] }))
		);
	}
	function ak(e, t) {
		if (!vn(t))
			throw new Error("Invalid input to extend: expected a plain object");
		const r = e._zod.def.checks;
		if (r && r.length > 0) {
			const o = Lt(e);
			for (const i of Reflect.ownKeys(t))
				if (Object.getOwnPropertyDescriptor(o, i) !== void 0)
					throw new Error(
						"Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
					);
		}
		return Gt(e, rt(e._zod.def, { shape: Gd(e, t) }));
	}
	function Gd(e, t) {
		const r = {};
		return Ar(r, e, Reflect.ownKeys(Lt(e))), X0(r, t), r;
	}
	function lk(e, t) {
		if (!vn(t))
			throw new Error("Invalid input to safeExtend: expected a plain object");
		return Gt(e, rt(e._zod.def, { shape: Gd(e, t) }));
	}
	function uk(e, t) {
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
		Ar(r, e, Reflect.ownKeys(Lt(e))), Ar(r, t, Reflect.ownKeys(Lt(t)));
		const n = rt(e._zod.def, {
			shape: r,
			get catchall() {
				return t._zod.def.catchall;
			},
			checks: t._zod.def.checks ?? [],
		});
		return Gt(e, n);
	}
	function Yd(e, t, r, n = "partial") {
		const i = t._zod.def.checks;
		if (i && i.length > 0)
			throw new Error(
				`.${n}() cannot be used on object schemas containing refinements`,
			);
		const a = r ? new Set(Ui(t, r)) : void 0,
			l = {};
		return (
			Ar(
				l,
				t,
				Reflect.ownKeys(Lt(t)),
				e &&
					((u, d) =>
						a && !a.has(d) ? u : new e({ type: "optional", innerType: u })),
			),
			Gt(t, rt(t._zod.def, { shape: l, checks: [] }))
		);
	}
	function ck(e, t, r) {
		const n = r ? new Set(Ui(t, r)) : void 0,
			o = {};
		return (
			Ar(o, t, Reflect.ownKeys(Lt(t)), (i, s) =>
				n && !n.has(s) ? i : new e({ type: "nonoptional", innerType: i }),
			),
			Gt(t, rt(t._zod.def, { shape: o }))
		);
	}
	function dt(e, t = 0) {
		var r;
		if (e.aborted === !0) return !0;
		for (let n = t; n < e.issues.length; n++)
			if (((r = e.issues[n]) == null ? void 0 : r.continue) !== !0) return !0;
		return !1;
	}
	function dk(e, t = 0) {
		var r;
		if (e.aborted === !0) return !0;
		for (let n = t; n < e.issues.length; n++)
			if (((r = e.issues[n]) == null ? void 0 : r.continue) === !1) return !0;
		return !1;
	}
	function Yt(e, t) {
		return t.map((r) => {
			var n;
			return (n = r).path ?? (n.path = []), r.path.unshift(e), r;
		});
	}
	function mo(e) {
		return typeof e == "string" ? e : e == null ? void 0 : e.message;
	}
	function Xd(e, t, r) {
		var n;
		for (let o = t; o < e.length; o++) (n = e[o]).schema ?? (n.schema = r);
	}
	function Xt(e, t, r) {
		var l, u, d, c, f, p, h, g, y, v;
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
				: (mo(
						(h =
							(p = (f = e.inst) == null ? void 0 : f._zod.def) == null
								? void 0
								: p.error) == null
							? void 0
							: h.call(p, e),
					) ??
					mo(i == null ? void 0 : i(e)) ??
					mo(
						(g = t == null ? void 0 : t.error) == null ? void 0 : g.call(t, e),
					) ??
					mo((y = r.customError) == null ? void 0 : y.call(r, e)) ??
					mo((v = r.localeError) == null ? void 0 : v.call(r, e)) ??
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
	const pk = /[\uD800-\uDBFF]/;
	function Ha(e) {
		const t = e.length;
		if (!pk.test(e)) return t;
		let r = t;
		for (let n = 0; n < t - 1; n++)
			(e.charCodeAt(n) & 64512) === 55296 &&
				(e.charCodeAt(n + 1) & 64512) === 56320 &&
				(r--, n++);
		return r;
	}
	function Va(e) {
		return Array.isArray(e)
			? "array"
			: typeof e == "string"
				? "string"
				: "unknown";
	}
	function fk(e) {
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
	function yo(...e) {
		const [t, r, n] = e;
		return typeof t == "string"
			? { message: t, code: "custom", input: r, inst: n }
			: { ...t };
	}
	function hk(e, t) {
		for (const r in t) {
			const n = Object.getOwnPropertyDescriptor(t, r);
			n.get
				? Object.defineProperty(e, r, { ...n, enumerable: !1 })
				: ep(e, r, n.value);
		}
		for (const r of Object.getOwnPropertySymbols(t)) ep(e, r, t[r]);
	}
	function Qt(e, t, r, n = !0) {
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
	function Qd(e, t, r) {
		return Qt(e, t, r, !1);
	}
	function Za(e, t) {
		for (const r in e) {
			const n = e[r];
			Object.defineProperty(t, r, {
				configurable: !0,
				enumerable: !0,
				get() {
					return Qt(this, r, n(this));
				},
				set(o) {
					Qt(this, r, o);
				},
			});
		}
		return t;
	}
	function ep(e, t, r) {
		Object.defineProperty(e, t, {
			configurable: !0,
			get() {
				return this == null ? r : Qt(this, t, r.bind(this));
			},
			set(n) {
				Qt(this, t, n);
			},
		});
	}
	function gk(e, t) {
		const r = Object.getPrototypeOf(e);
		return t in r ? void 0 : r;
	}
	let qa,
		er = !1;
	const mk = {
		configurable: !0,
		get() {
			er = !0;
		},
	};
	function le(e, t, r) {
		const n = Object.getPrototypeOf(e._zod);
		if (t in n && qa !== e._zod) {
			qa = void 0;
			return;
		}
		(qa = e._zod),
			Object.defineProperty(n, t, {
				configurable: !0,
				get() {
					Object.defineProperty(this, t, mk);
					const o = er;
					er = !1;
					try {
						const i = r(this);
						return (
							er
								? delete this[t]
								: Object.defineProperty(this, t, {
										configurable: !0,
										writable: !0,
										value: i,
									}),
							(er = er || o),
							i
						);
					} catch (i) {
						throw (delete this[t], (er = er || o), i);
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
	function yk(e, t, r, n) {
		const o = gk(e, t);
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
	const vk = "~constantCatch";
	function bk(e) {
		const t = () => e;
		return (t[vk] = !0), t;
	}
	var tp;
	const Wa = Object.freeze({ status: "aborted" }),
		Ka = { value: void 0, enumerable: !1 };
	let rp = "captureStackTrace" in Error ? Error : null;
	function wk(e) {
		const t = rp;
		if (t) {
			const r = t.stackTraceLimit;
			if (typeof r == "number") {
				try {
					t.stackTraceLimit = 0;
				} catch {
					return (rp = null), new e();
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
	function $(e, t, r, n) {
		const o = {};
		function i(f) {
			(this.def = f), (this.constr = c), (this.traits = new Set());
		}
		i.prototype = o;
		const s = r,
			a = s && new WeakSet();
		function l(f, p) {
			if (!f._zod) {
				Ka.value = new i(p);
				try {
					Object.defineProperty(f, "_zod", Ka);
				} finally {
					Ka.value = void 0;
				}
			}
			if (f._zod.traits.has(e)) return;
			if ((f._zod.traits.add(e), t(f, p), a)) {
				const g = Object.getPrototypeOf(f),
					y = f._zod.constr.prototype;
				let v = g;
				for (; v && v !== y; ) v = Object.getPrototypeOf(v);
				const b = v ?? g;
				a.has(b) || (a.add(b), hk(b, s));
			}
			const h = c.prototype;
			for (const g in h)
				Object.prototype.hasOwnProperty.call(h, g) &&
					(g in f || (f[g] = h[g].bind(f)));
		}
		const u = (n == null ? void 0 : n.Parent) ?? Object;
		class d extends u {}
		Object.defineProperty(d, "name", { value: e });
		function c(f) {
			var y;
			const p = n != null && n.Parent ? wk(d) : this;
			l(p, f);
			const h = p._zod.deferred;
			if (h) {
				for (const v of h) v();
				p._zod.deferred = void 0;
			}
			const g =
				(y = globalThis.__zod_globalConfig) == null ? void 0 : y.postProcessor;
			return g && g(p), p;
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
	class Rr extends Error {
		constructor() {
			super(
				"Encountered Promise during synchronous parse. Use .parseAsync() instead.",
			);
		}
	}
	class np extends Error {
		constructor(t) {
			super(`Encountered unidirectional transform during encode: ${t}`),
				(this.name = "ZodEncodeError");
		}
	}
	(tp = globalThis).__zod_globalConfig ?? (tp.__zod_globalConfig = {});
	const st = globalThis.__zod_globalConfig;
	function _t(e) {
		return e && Object.assign(st, e), st;
	}
	function kk() {
		const e = this._zod;
		return e.message ?? (e.message = JSON.stringify(e.def, Ba, 2)), e.message;
	}
	function _k(e) {
		this._zod.message = e;
	}
	const Sk = { get: kk, set: _k, enumerable: !0, configurable: !0 },
		Ja = { value: void 0, enumerable: !1 },
		op = new WeakSet([Object.prototype, Error.prototype]),
		xk = $("$ZodError", (e, t) => {
			(e.name = "$ZodError"),
				(Ja.value = t),
				Object.defineProperty(e, "issues", Ja),
				(Ja.value = void 0),
				Object.defineProperty(e, "message", Sk);
			const r = Object.getPrototypeOf(e);
			op.has(r) ||
				(op.add(r),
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
	function $k(e, t, r) {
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
	function Ck(e, t = (r) => r.message) {
		const r = {},
			n = [];
		for (const o of e.issues)
			o.path.length > 0 ? $k(r, o.path[0], () => []).push(t(o)) : n.push(t(o));
		return { formErrors: n, fieldErrors: r };
	}
	function Ik(e, t = (r) => r.message) {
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
	function Fi(e, t) {
		return {
			callee: (t == null ? void 0 : t.callee) ?? e,
			Err: t == null ? void 0 : t.Err,
		};
	}
	const Ga = (e) => {
			const t = (r, n, o, i) => {
				const s = o ? { ...o, async: !1 } : { async: !1 },
					a = r._zod.run({ value: n, issues: [] }, s);
				if (a instanceof Promise) throw new Rr();
				if (a.issues.length) {
					const l = new ((i == null ? void 0 : i.Err) ?? e)(
						a.issues.map((u) => Xt(u, s, _t())),
					);
					throw (qd(l, (i == null ? void 0 : i.callee) ?? t), l);
				}
				return a.value;
			};
			return t;
		},
		Ya = (e) => {
			const t = async (r, n, o, i) => {
				const s = o ? { ...o, async: !0 } : { async: !0 };
				let a = r._zod.run({ value: n, issues: [] }, s);
				if ((a instanceof Promise && (a = await a), a.issues.length)) {
					const l = new ((i == null ? void 0 : i.Err) ?? e)(
						a.issues.map((u) => Xt(u, s, _t())),
					);
					throw (qd(l, (i == null ? void 0 : i.callee) ?? t), l);
				}
				return a.value;
			};
			return t;
		},
		Xa = (e) => (t, r, n) => {
			const o = n ? { ...n, async: !1 } : { async: !1 },
				i = t._zod.run({ value: r, issues: [] }, o);
			if (i instanceof Promise) throw new Rr();
			return i.issues.length
				? ip(e, i.issues, o)
				: { success: !0, data: i.value };
		};
	function ip(e, t, r) {
		let n;
		return {
			success: !1,
			get error() {
				return (
					n ||
						((n = new e(t.map((o) => Xt(o, r, _t())))),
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
	const Qa = (e) => async (t, r, n) => {
			const o = n ? { ...n, async: !0 } : { async: !0 };
			let i = t._zod.run({ value: r, issues: [] }, o);
			return (
				i instanceof Promise && (i = await i),
				i.issues.length ? ip(e, i.issues, o) : { success: !0, data: i.value }
			);
		},
		zk = Symbol.for("zod.compile.invalid"),
		Tk = Symbol.for("zod.compile.fallback"),
		Ek = (e, t, r) => {
			const n = e._zod.bag.validator;
			if (n !== void 0) {
				if (n(t) !== zk) return !0;
				if (n.definite === !0 && r === void 0) return !1;
			}
			return Ak(e, t, r);
		};
	function Ak(e, t, r) {
		const n = r
				? { ...r, async: !1, abortEarly: !0 }
				: { async: !1, abortEarly: !0 },
			o = e._zod.bag.fallbackRun;
		let i;
		if (
			(o
				? ((n[Tk] = !0), (i = o({ value: t, issues: [] }, n)))
				: (i = e._zod.run({ value: t, issues: [] }, n)),
			i instanceof Promise)
		)
			throw new Rr();
		return i.issues.length === 0;
	}
	const Rk = async (e, t, r) => {
			const n = r
				? { ...r, async: !0, abortEarly: !0 }
				: { async: !0, abortEarly: !0 };
			let o = e._zod.run({ value: t, issues: [] }, n);
			return o instanceof Promise && (o = await o), o.issues.length === 0;
		},
		Pk = (e) => {
			const t = Ga(e),
				r = (n, o, i, s) => {
					const a = i
						? { ...i, direction: "backward" }
						: { direction: "backward" };
					return t(n, o, a, Fi(r, s));
				};
			return r;
		},
		Ok = (e) => {
			const t = Ga(e),
				r = (n, o, i, s) => t(n, o, i, Fi(r, s));
			return r;
		},
		Mk = (e) => {
			const t = Ya(e),
				r = async (n, o, i, s) => {
					const a = i
						? { ...i, direction: "backward" }
						: { direction: "backward" };
					return await t(n, o, a, Fi(r, s));
				};
			return r;
		},
		Lk = (e) => {
			const t = Ya(e),
				r = async (n, o, i, s) => await t(n, o, i, Fi(r, s));
			return r;
		},
		Nk = (e) => (t, r, n) => {
			const o = n ? { ...n, direction: "backward" } : { direction: "backward" };
			return Xa(e)(t, r, o);
		},
		Dk = (e) => (t, r, n) => Xa(e)(t, r, n),
		jk = (e) => async (t, r, n) => {
			const o = n ? { ...n, direction: "backward" } : { direction: "backward" };
			return Qa(e)(t, r, o);
		},
		Bk = (e) => async (t, r, n) => Qa(e)(t, r, n),
		Uk = /^[cC][0-9a-z]{6,}$/,
		Fk = /^[0-9a-z]+$/,
		Hk = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/,
		Vk = /^[0-9a-vA-V]{20}$/,
		Zk = /^[A-Za-z0-9]{27}$/,
		qk = /^[a-zA-Z0-9_-]{21}$/;
	function Wk(e) {
		return new RegExp(`^[a-zA-Z0-9_-]{${e}}$`);
	}
	const Kk =
			/^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
		Jk =
			/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
		sp = (e) =>
			e
				? new RegExp(
						`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
					)
				: /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
		Gk =
			/^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
		Yk =
			"^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$";
	function Xk() {
		return new RegExp(Yk, "u");
	}
	const Qk =
			/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
		e_ =
			/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
		t_ =
			/^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
		r_ =
			/^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
		n_ =
			/^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
		o_ = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/,
		i_ = /^https?$/,
		s_ = /^\+[1-9]\d{6,14}$/,
		ap =
			"(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))";
	function a_(e) {
		return new RegExp(`^${e}$`);
	}
	const l_ = a_(ap);
	function el(e) {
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
	function u_(e) {
		return new RegExp(`^${el(e)}$`);
	}
	function c_(e) {
		const t = ["Z"];
		e.offset && t.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
		const r = `${el({ precision: e.precision, seconds: !0 })}(?:${t.join("|")})`,
			n = e.local ? `${r}|${el({ precision: e.precision })}` : r;
		return new RegExp(`^${ap}T(?:${n})$`);
	}
	const d_ = /^[\s\S]{0,}$/,
		p_ = /^-?\d+$/,
		tl = /^-?\d+(?:\.\d+)?$/,
		f_ = /^(?:true|false)$/i,
		h_ = /^null$/i,
		g_ = /^[^A-Z]*$/,
		m_ = /^[^a-z]*$/,
		Ge = $("$ZodCheck", (e, t) => {
			var r;
			e._zod ?? (e._zod = {}),
				(e._zod.def = t),
				(r = e._zod).onattach ?? (r.onattach = []);
		}),
		rl = (e) => {
			const t = e.value;
			return !J0(t) && t.length !== void 0;
		},
		Hi = { number: "number", bigint: "bigint", object: "date" },
		lp = $("$ZodCheckLessThan", (e, t) => {
			Ge.init(e, t);
			const r = Hi[typeof t.value];
			e._zod.check = (n) => {
				(t.inclusive ? n.value <= t.value : n.value < t.value) ||
					n.issues.push({
						origin: Hi[typeof n.value] ?? r,
						code: "too_big",
						maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
						input: n.value,
						inclusive: t.inclusive,
						inst: e,
						continue: !t.abort,
					});
			};
		}),
		up = $("$ZodCheckGreaterThan", (e, t) => {
			Ge.init(e, t);
			const r = Hi[typeof t.value];
			e._zod.check = (n) => {
				(t.inclusive ? n.value >= t.value : n.value > t.value) ||
					n.issues.push({
						origin: Hi[typeof n.value] ?? r,
						code: "too_small",
						minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
						input: n.value,
						inclusive: t.inclusive,
						inst: e,
						continue: !t.abort,
					});
			};
		}),
		y_ = $("$ZodCheckMultipleOf", (e, t) => {
			Ge.init(e, t),
				(e._zod.check = (r) => {
					if (typeof r.value != typeof t.value)
						throw new Error(
							"Cannot mix number and bigint in multiple_of check.",
						);
					(typeof r.value == "bigint"
						? t.value !== BigInt(0) && r.value % t.value === BigInt(0)
						: G0(r.value, t.value) === 0) ||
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
		v_ = $("$ZodCheckNumberFormat", (e, t) => {
			var s;
			Ge.init(e, t), (t.format = t.format || "float64");
			const r = (s = t.format) == null ? void 0 : s.includes("int"),
				n = r ? "int" : "number",
				[o, i] = Jd[t.format];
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
		b_ = $("$ZodCheckMaxLength", (e, t) => {
			var r;
			Ge.init(e, t),
				(r = e._zod.def).when ?? (r.when = rl),
				(e._zod.check = (n) => {
					const o = n.value,
						i = o.length;
					if ((typeof o == "string" && i > t.maximum ? Ha(o) : i) <= t.maximum)
						return;
					const a = Va(o);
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
		w_ = $("$ZodCheckMinLength", (e, t) => {
			var r;
			Ge.init(e, t),
				(r = e._zod.def).when ?? (r.when = rl),
				(e._zod.check = (n) => {
					const o = n.value,
						i = o.length;
					if (
						(typeof o == "string" && i >= t.minimum && i < t.minimum * 2
							? Ha(o)
							: i) >= t.minimum
					)
						return;
					const a = Va(o);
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
		k_ = $("$ZodCheckLengthEquals", (e, t) => {
			var r;
			Ge.init(e, t),
				(r = e._zod.def).when ?? (r.when = rl),
				(e._zod.check = (n) => {
					const o = n.value,
						i = o.length,
						s =
							typeof o == "string" && i >= t.length && i <= t.length * 2
								? Ha(o)
								: i;
					if (s === t.length) return;
					const a = Va(o),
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
		Vi = $("$ZodCheckStringFormat", (e, t) => {
			var r, n;
			Ge.init(e, t),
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
		__ = $("$ZodCheckRegex", (e, t) => {
			Vi.init(e, t),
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
		S_ = $("$ZodCheckLowerCase", (e, t) => {
			t.pattern ?? (t.pattern = g_), Vi.init(e, t);
		}),
		x_ = $("$ZodCheckUpperCase", (e, t) => {
			t.pattern ?? (t.pattern = m_), Vi.init(e, t);
		}),
		$_ = $("$ZodCheckIncludes", (e, t) => {
			Ge.init(e, t);
			const r = bn(t.includes),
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
		C_ = $("$ZodCheckStartsWith", (e, t) => {
			Ge.init(e, t);
			const r = new RegExp(`^${bn(t.prefix)}.*`);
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
		I_ = $("$ZodCheckEndsWith", (e, t) => {
			Ge.init(e, t);
			const r = new RegExp(`.*${bn(t.suffix)}$`);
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
		z_ = $("$ZodCheckOverwrite", (e, t) => {
			Ge.init(e, t),
				(e._zod.check = (r) => {
					r.value = t.tx(r.value);
				});
		});
	class T_ {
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
	const E_ = { major: 4, minor: 6, patch: 1 },
		fe = $(
			"$ZodType",
			(e, t) => {
				var i;
				var r;
				e ?? (e = {}),
					(e._zod.def = t),
					(e._zod.bag = e._zod.bag || {}),
					(e._zod.version = E_);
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
							let c = dt(l),
								f;
							for (const p of u) {
								if (p._zod.def.when) {
									if (dk(l) || !p._zod.def.when(l)) continue;
								} else if (c) continue;
								const h = l.issues.length,
									g = p._zod.check(l);
								if (
									g instanceof Promise &&
									(d == null ? void 0 : d.async) === !1
								)
									throw new Rr();
								if (f || g instanceof Promise)
									f = (f ?? Promise.resolve()).then(async () => {
										await g,
											l.issues.length !== h &&
												(Xd(l.issues, h, e), c || (c = dt(l, h)));
									});
								else {
									if (l.issues.length === h) continue;
									Xd(l.issues, h, e), c || (c = dt(l, h));
								}
							}
							return f ? f.then(() => l) : l;
						},
						a = (l, u, d) => {
							if (dt(l)) return (l.aborted = !0), l;
							const c = s(u, o, d);
							if (c instanceof Promise) {
								if (d.async === !1) throw new Rr();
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
							if (u.async === !1) throw new Rr();
							return d.then((c) => s(c, o, u));
						}
						return s(d, o, u);
					};
				}
			},
			{
				get "~standard"() {
					return Qd(this, "~standard", dp(this));
				},
				set "~standard"(e) {
					Qt(this, "~standard", e);
				},
			},
		),
		cp = (e, t) =>
			e.issues.length
				? { issues: e.issues.map((r) => Xt(r, t, _t())) }
				: { value: e.value };
	async function A_(e, t) {
		const r = { async: !0 };
		return cp(await e._zod.run({ value: t, issues: [] }, r), r);
	}
	function dp(e) {
		return {
			validate: (t) => {
				const r = { async: !1 };
				try {
					const n = e._zod.run({ value: t, issues: [] }, r);
					if (!(n instanceof Promise)) return cp(n, r);
				} catch {}
				return A_(e, t);
			},
			vendor: "zod",
			version: 1,
		};
	}
	const Zi = $("$ZodString", (e, t) => {
			fe.init(e, t),
				(e._zod.pattern = t.pattern ?? d_),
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
		we = $("$ZodStringFormat", (e, t) => {
			Vi.init(e, t), Zi.init(e, t);
		}),
		R_ = $("$ZodGUID", (e, t) => {
			t.pattern ?? (t.pattern = Jk), we.init(e, t);
		}),
		P_ = $("$ZodUUID", (e, t) => {
			if (t.version) {
				const n = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
					t.version
				];
				if (n === void 0)
					throw new Error(`Invalid UUID version: "${t.version}"`);
				t.pattern ?? (t.pattern = sp(n));
			} else t.pattern ?? (t.pattern = sp());
			we.init(e, t);
		}),
		O_ = $("$ZodEmail", (e, t) => {
			t.pattern ?? (t.pattern = Gk), we.init(e, t);
		}),
		pp = 1,
		fp = 2;
	function M_(e, t) {
		var r;
		if (
			!t.normalize &&
			((r = t.protocol) == null ? void 0 : r.source) === i_.source &&
			!/^https?:\/\//i.test(e)
		)
			return pp;
		try {
			return new URL(e);
		} catch {
			return fp;
		}
	}
	const L_ = /[\t\n\r]/g;
	function N_(e) {
		return e.replace(L_, "");
	}
	function D_(e, t) {
		return (t.lastIndex = 0), t.test(e.hostname);
	}
	function j_(e, t) {
		return (
			(t.lastIndex = 0),
			t.test(e.protocol.endsWith(":") ? e.protocol.slice(0, -1) : e.protocol)
		);
	}
	const B_ = $("$ZodURL", (e, t) => {
			we.init(e, t),
				(e._zod.check = (r) => {
					try {
						const n = r.value.trim(),
							o = M_(n, t);
						if (o === pp) {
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
						if (o === fp) {
							r.issues.push({
								code: "invalid_format",
								format: "url",
								input: r.value,
								inst: e,
								continue: !t.abort,
							});
							return;
						}
						t.hostname &&
							!D_(o, t.hostname) &&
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
								!j_(o, t.protocol) &&
								r.issues.push({
									code: "invalid_format",
									format: "url",
									note: "Invalid protocol",
									pattern: t.protocol.source,
									input: r.value,
									inst: e,
									continue: !t.abort,
								}),
							(r.value = t.normalize ? o.href : N_(n));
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
		U_ = $("$ZodEmoji", (e, t) => {
			t.pattern ?? (t.pattern = Xk()), we.init(e, t);
		}),
		F_ = $("$ZodNanoID", (e, t) => {
			if (t.length !== void 0 && (!Number.isInteger(t.length) || t.length < 1))
				throw new Error(`Invalid nanoid length: ${t.length}`);
			t.pattern ?? (t.pattern = t.length === void 0 ? qk : Wk(t.length)),
				we.init(e, t);
		}),
		H_ = $("$ZodCUID", (e, t) => {
			t.pattern ?? (t.pattern = Uk), we.init(e, t);
		}),
		V_ = $("$ZodCUID2", (e, t) => {
			t.pattern ?? (t.pattern = Fk), we.init(e, t);
		}),
		Z_ = $("$ZodULID", (e, t) => {
			t.pattern ?? (t.pattern = Hk), we.init(e, t);
		}),
		q_ = $("$ZodXID", (e, t) => {
			t.pattern ?? (t.pattern = Vk), we.init(e, t);
		}),
		W_ = $("$ZodKSUID", (e, t) => {
			t.pattern ?? (t.pattern = Zk), we.init(e, t);
		}),
		K_ = $("$ZodISODateTime", (e, t) => {
			t.pattern ?? (t.pattern = c_(t)), we.init(e, t);
		}),
		J_ = $("$ZodISODate", (e, t) => {
			t.pattern ?? (t.pattern = l_), we.init(e, t);
		}),
		G_ = $("$ZodISOTime", (e, t) => {
			t.pattern ?? (t.pattern = u_(t)), we.init(e, t);
		}),
		Y_ = $("$ZodISODuration", (e, t) => {
			t.pattern ?? (t.pattern = Kk), we.init(e, t);
		}),
		X_ = $("$ZodIPv4", (e, t) => {
			t.pattern ?? (t.pattern = Qk), we.init(e, t);
		}),
		Q_ = /^[0-9a-fA-F:.]+$/;
	function hp(e) {
		if (!Q_.test(e)) return !1;
		try {
			return new URL(`http://[${e}]`), !0;
		} catch {
			return !1;
		}
	}
	const eS = $("$ZodIPv6", (e, t) => {
			t.pattern ?? (t.pattern = e_),
				we.init(e, t),
				(e._zod.check = (r) => {
					hp(r.value) ||
						r.issues.push({
							code: "invalid_format",
							format: "ipv6",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		tS = $("$ZodCIDRv4", (e, t) => {
			t.pattern ?? (t.pattern = t_), we.init(e, t);
		});
	function rS(e) {
		const t = e.split("/");
		if (t.length !== 2) return !1;
		const [r, n] = t;
		if (!n) return !1;
		const o = Number(n);
		return `${o}` !== n || o < 0 || o > 128 ? !1 : hp(r);
	}
	const nS = $("$ZodCIDRv6", (e, t) => {
		t.pattern ?? (t.pattern = r_),
			we.init(e, t),
			(e._zod.check = (r) => {
				rS(r.value) ||
					r.issues.push({
						code: "invalid_format",
						format: "cidrv6",
						input: r.value,
						inst: e,
						continue: !t.abort,
					});
			});
	});
	function gp(e) {
		if (e === "") return !0;
		if (/\s/.test(e) || e.length % 4 !== 0) return !1;
		try {
			return atob(e), !0;
		} catch {
			return !1;
		}
	}
	const mp = /^[0-9a-zA-Z+/]*={0,2}$/,
		oS = $("$ZodBase64", (e, t) => {
			t.pattern ?? (t.pattern = mp),
				we.init(e, t),
				(e._zod.check = (r) => {
					gp(r.value) ||
						r.issues.push({
							code: "invalid_format",
							format: "base64",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		nl = /^[A-Za-z0-9_-]*$/;
	function iS(e) {
		if (!nl.test(e)) return !1;
		const t = e.replace(/[-_]/g, (n) => (n === "-" ? "+" : "/")),
			r = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
		return gp(r);
	}
	const sS = $("$ZodBase64URL", (e, t) => {
			t.pattern ?? (t.pattern = nl),
				we.init(e, t),
				(e._zod.check = (r) => {
					iS(r.value) ||
						r.issues.push({
							code: "invalid_format",
							format: "base64url",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		aS = $("$ZodE164", (e, t) => {
			t.pattern ?? (t.pattern = s_), we.init(e, t);
		});
	function lS(e, t = null) {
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
	const uS = $("$ZodJWT", (e, t) => {
			we.init(e, t),
				(e._zod.check = (r) => {
					lS(r.value, t.alg) ||
						r.issues.push({
							code: "invalid_format",
							format: "jwt",
							input: r.value,
							inst: e,
							continue: !t.abort,
						});
				});
		}),
		yp = $("$ZodNumber", (e, t) => {
			fe.init(e, t),
				(e._zod.pattern = tl),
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
		cS = $("$ZodNumberFormat", (e, t) => {
			v_.init(e, t), yp.init(e, t);
		}),
		vp = $("$ZodBoolean", (e, t) => {
			fe.init(e, t),
				(e._zod.pattern = f_),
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
		dS = $("$ZodNull", (e, t) => {
			fe.init(e, t),
				(e._zod.pattern = h_),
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
		pS = $("$ZodAny", (e, t) => {
			fe.init(e, t), (e._zod.parse = (r) => r);
		}),
		fS = $("$ZodUnknown", (e, t) => {
			fe.init(e, t), (e._zod.parse = (r) => r);
		}),
		hS = $("$ZodNever", (e, t) => {
			fe.init(e, t),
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
		gS = $("$ZodDate", (e, t) => {
			fe.init(e, t),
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
	function bp(e, t, r) {
		e.issues.length && t.issues.push(...Yt(r, e.issues)),
			(t.value[r] = e.value);
	}
	const mS = $("$ZodArray", (e, t) => {
		fe.init(e, t);
		const r = st.memoizer;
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
					if (d instanceof Promise) s.push(d.then((c) => bp(c, n, l)));
					else if ((bp(d, n, l), a && d.issues.length !== 0 && dt(d))) break;
				}
				return s.length ? Promise.all(s).then(() => n) : n;
			});
	});
	function qi(e, t, r, n, o, i) {
		const s = r in n,
			a = i === "optional";
		if (!(!s && a && o === "optional")) {
			if (e.issues.length) {
				if (o !== void 0 && a && !s) return;
				t.issues.push(...Yt(r, e.issues));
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
			e.value === void 0 ? s && (t.value[r] = void 0) : (t.value[r] = e.value);
		}
	}
	const yS = [];
	function wp(e) {
		var s, a, l, u;
		const t = Object.keys(e.shape),
			r = Object.getOwnPropertySymbols(e.shape),
			n = r.length ? r : yS,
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
		const i = nk(e.shape);
		return {
			...e,
			allKeys: o,
			symbolKeys: n,
			keySet: new Set(t),
			numKeys: t.length,
			optionalKeys: new Set(i),
		};
	}
	function kp(e, t, r, n, o, i, s) {
		const a = [],
			l = o.keySet,
			u = o.catchall._zod,
			d = u.def.type,
			c = u.optin,
			f = u.optout;
		let p = 0;
		for (const h in t) {
			if (s && r.issues.length !== p) {
				if (dt(r, p)) break;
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
			const g = u.run({ value: t[h], issues: [] }, n);
			g instanceof Promise
				? e.push(g.then((y) => qi(y, r, h, t, c, f)))
				: qi(g, r, h, t, c, f);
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
	const vS = $("$ZodObject", (e, t) => {
			fe.init(e, t);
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
			const o = Bi(() => wp(t));
			le(e, "propValues", (u) => {
				const d = u.def.shape,
					c = {};
				for (const f in d) {
					const p = d[f]._zod;
					if (p.values) {
						Object.prototype.hasOwnProperty.call(c, f) || Mt(c, f, new Set());
						for (const h of p.values) c[f].add(h);
						p.optin !== void 0 && c[f].add(void 0);
					}
				}
				return c;
			});
			const i = go,
				s = t.catchall;
			let a;
			const l = st.memoizer;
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
					let g = u.issues.length;
					for (const y of a.allKeys) {
						if (h && u.issues.length !== g) {
							if (dt(u, g)) break;
							g = u.issues.length;
						}
						if (y === "__proto__") continue;
						const v = p[y],
							b = v._zod.optin,
							w = v._zod.optout,
							_ = v._zod.run({ value: c[y], issues: [] }, d);
						_ instanceof Promise
							? f.push(_.then((x) => qi(x, u, y, c, b, w)))
							: qi(_, u, y, c, b, w);
					}
					return s
						? kp(f, c, u, d, o.value, e, h === !0)
						: f.length
							? Promise.all(f).then(() => u)
							: u;
				});
		}),
		bS = $("$ZodObjectJIT", (e, t) => {
			vS.init(e, t);
			const r = e._zod.parse,
				n = Bi(() => wp(t)),
				o = st.memoizer,
				i = (p) => {
					var x, P;
					const h = n.value,
						g = h.symbolKeys,
						y = new T_(["payload", "ctx"], {
							shape: p,
							inst: e,
							memo: o,
							syms: g,
						}),
						v = (M) =>
							`shape[${M}]._zod.run({ value: input[${M}], issues: [] }, ctx)`,
						b = (M, A) => `
          let ${M}_ab = false;
          for (let i = 0; i < ${M}.issues.length; i++) {
            const iss = ${M}.issues[i];
            iss.path = iss.path ? [${A}, ...iss.path] : [${A}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${M}_ab = true;
          }
          if (${M}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
					y.write("const input = payload.value;");
					const w = Object.create(null);
					let _ = 0;
					for (const M of h.allKeys) w[M] = `key_${_++}`;
					y.write(
						o
							? "const newResult = memo.alloc(inst, payload, {}, ctx);"
							: "const newResult = {};",
					);
					for (const M of h.allKeys) {
						if (M === "__proto__") continue;
						const A = w[M],
							I = typeof M == "symbol" ? `syms[${g.indexOf(M)}]` : Q0(M),
							R = `${I} in input`,
							S = p[M],
							E = (x = S == null ? void 0 : S._zod) == null ? void 0 : x.optin,
							H = E !== void 0,
							ne =
								((P = S == null ? void 0 : S._zod) == null
									? void 0
									: P.optout) === "optional";
						if ((y.write(`const ${A} = ${v(I)};`), H && ne)) {
							const se =
								E === "optional"
									? `${A}_present`
									: `${A}.value !== undefined || ${A}_present`;
							y.write(`
        const ${A}_present = ${R};
        if (!${A}.issues.length || ${A}_present) {
          if (${A}.issues.length) {${b(A, I)}
          }

          if (${se}) {
            newResult[${I}] = ${A}.value;
          }
        }

      `);
						} else
							H
								? y.write(`
        if (${A}.issues.length) {${b(A, I)}
        }
        
        if (${A}.value === undefined) {
          if (${R}) {
            newResult[${I}] = undefined;
          }
        } else {
          newResult[${I}] = ${A}.value;
        }

      `)
								: y.write(`
        const ${A}_present = ${R};
        if (${A}.issues.length) {${b(A, I)}
        }
        if (!${A}_present && !${A}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${I}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${A}_present) {
          newResult[${I}] = ${A}.value;
        }

      `);
					}
					return (
						y.write("payload.value = newResult;"),
						y.write("return payload;"),
						y.compile()
					);
				};
			let s;
			const a = go,
				l = !st.jitless,
				d = l && tk.value,
				c = t.catchall;
			let f;
			e._zod.parse = (p, h) => {
				f ?? (f = n.value);
				const g = p.value;
				return a(g)
					? l && d && (h == null ? void 0 : h.async) === !1 && h.jitless !== !0
						? (s || (s = i(t.shape)),
							(p = s(p, h)),
							c
								? kp(
										[],
										g,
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
							input: g,
							inst: e,
						}),
						p);
			};
		});
	function _p(e, t, r, n) {
		for (const i of e) if (i.issues.length === 0) return (t.value = i.value), t;
		const o = e.filter((i) => !dt(i));
		return o.length === 1
			? ((t.value = o[0].value), o[0])
			: (t.issues.push({
					code: "invalid_union",
					input: t.value,
					inst: r,
					errors: e.map((i) => i.issues.map((s) => Xt(s, n, _t()))),
				}),
				t);
	}
	const Sp = $("$ZodUnion", (e, t) => {
		fe.init(e, t),
			le(e, "optin", (n) =>
				n.def.options.some((o) => o._zod.optin === "defaulted")
					? "defaulted"
					: n.def.options.some((o) => o._zod.optin !== void 0)
						? "optional"
						: void 0,
			),
			le(e, "optout", (n) =>
				n.def.options.some((o) => o._zod.optout === "optional")
					? "optional"
					: void 0,
			),
			le(e, "values", (n) => {
				if (n.def.options.every((o) => o._zod.values))
					return new Set(
						n.def.options.flatMap((o) => Array.from(o._zod.values)),
					);
			}),
			le(e, "pattern", (n) => {
				if (n.def.options.every((o) => o._zod.pattern)) {
					const o = n.def.options.map((i) => i._zod.pattern);
					return new RegExp(`^(${o.map((i) => Ua(i.source)).join("|")})$`);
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
			return i ? Promise.all(s).then((a) => _p(a, n, e, o)) : _p(s, n, e, o);
		};
	});
	function wS(e) {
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
	const kS = $("$ZodDiscriminatedUnion", (e, t) => {
			(t.inclusive = !1), Sp.init(e, t);
			const r = e._zod.parse;
			le(e, "propValues", (o) => {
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
						Object.prototype.hasOwnProperty.call(i, c) || Mt(i, c, new Set());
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
					const s = Fa(o._zod.def);
					if (s && !Object.prototype.hasOwnProperty.call(s, t.discriminator))
						throw new Error(
							`Invalid discriminated union option at index "${i}"`,
						);
				});
			const n = Bi(() => wS(t));
			e._zod.parse = (o, i) => {
				const s = o.value;
				if (!go(s))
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
		_S = $("$ZodIntersection", (e, t) => {
			fe.init(e, t),
				(e._zod.parse = (r, n) => {
					const o = r.value,
						i = t.left._zod.run({ value: o, issues: [] }, n),
						s = t.right._zod.run({ value: o, issues: [] }, n);
					return i instanceof Promise || s instanceof Promise
						? Promise.all([i, s]).then(([l, u]) => xp(r, l, u))
						: xp(r, i, s);
				});
		});
	function ol(e, t) {
		if (e === t) return { valid: !0, data: e };
		if (e instanceof Date && t instanceof Date && +e == +t)
			return { valid: !0, data: e };
		if (vn(e) && vn(t)) {
			const r = Object.keys(t),
				n = Object.keys(e).filter((i) => r.indexOf(i) !== -1),
				o = { ...e, ...t };
			Object.prototype.hasOwnProperty.call(o, "__proto__") &&
				delete o.__proto__;
			for (const i of n) {
				if (i === "__proto__") continue;
				const s = ol(e[i], t[i]);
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
					s = ol(o, i);
				if (!s.valid)
					return { valid: !1, mergeErrorPath: [n, ...s.mergeErrorPath] };
				r.push(s.data);
			}
			return { valid: !0, data: r };
		}
		return { valid: !1, mergeErrorPath: [] };
	}
	function xp(e, t, r) {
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
		const l = ol(t.value, r.value);
		if (!l.valid) {
			if (dt(e)) return e;
			throw new Error(
				`Unmergable intersection. Error path: ${JSON.stringify(l.mergeErrorPath)}`,
			);
		}
		return (e.value = l.data), e;
	}
	const SS = $("$ZodTuple", (e, t) => {
		fe.init(e, t);
		const r = t.items,
			n = st.memoizer;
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
					l = $p(r, "optin"),
					u = $p(r, "optout");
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
								h.then((g) => {
									d[p] = g;
								}),
							)
						: ((d[p] = h), c && !f && h.issues.length && (f = dt(h)));
				}
				if (t.rest && !f) {
					let p = r.length - 1;
					const h = s.slice(r.length);
					let g = o.issues.length;
					for (const y of h) {
						if (c && o.issues.length !== g) {
							if (dt(o, g)) break;
							g = o.issues.length;
						}
						p++;
						const v = t.rest._zod.run({ value: y, issues: [] }, i);
						v instanceof Promise
							? a.push(v.then((b) => Cp(b, o, p)))
							: Cp(v, o, p);
					}
				}
				return a.length
					? Promise.all(a).then(() => Ip(d, o, r, s, u))
					: Ip(d, o, r, s, u);
			});
	});
	function $p(e, t) {
		for (let r = e.length - 1; r >= 0; r--)
			if (
				!(t === "optin"
					? e[r]._zod.optin !== void 0
					: e[r]._zod.optout === "optional")
			)
				return r + 1;
		return 0;
	}
	function Cp(e, t, r) {
		e.issues.length && t.issues.push(...Yt(r, e.issues)),
			(t.value[r] = e.value);
	}
	function Ip(e, t, r, n, o) {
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
				t.issues.push(...Yt(i, s.issues));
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
	const xS = $("$ZodRecord", (e, t) => {
			fe.init(e, t);
			const r = st.memoizer;
			r == null || r.attach(e),
				(e._zod.parse = (n, o) => {
					const i = n.value;
					if (!vn(i))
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
										issues: c.issues.map((h) => Xt(h, o, _t())),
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
												h.issues.length && n.issues.push(...Yt(d, h.issues)),
													(n.value[f] = h.value);
											}),
										)
									: (p.issues.length && n.issues.push(...Yt(d, p.issues)),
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
							if (typeof u == "string" && tl.test(u) && d.issues.length) {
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
												issues: d.issues.map((h) => Xt(h, o, _t())),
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
											h.issues.length && n.issues.push(...Yt(u, h.issues)),
												(n.value[f] = h.value);
										}),
									)
								: (p.issues.length && n.issues.push(...Yt(u, p.issues)),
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
		$S = $("$ZodEnum", (e, t) => {
			fe.init(e, t);
			const r = ja(t.entries),
				n = new Set(r);
			(e._zod.values = n),
				le(e, "pattern", (o) => {
					const i = ja(o.def.entries).filter((s) => rk.has(typeof s));
					return new RegExp(
						i.length
							? `^(${i.map((s) => bn(s.toString())).join("|")})$`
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
		CS = $("$ZodLiteral", (e, t) => {
			fe.init(e, t);
			const r = new Set(t.values);
			(e._zod.values = r),
				le(e, "pattern", (n) => {
					const o = n.def.values;
					return new RegExp(
						o.length
							? `^(${o.map((i) => (typeof i == "string" ? bn(i) : i ? bn(i.toString()) : String(i))).join("|")})$`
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
		IS = $("$ZodTransform", (e, t) => {
			var r;
			fe.init(e, t),
				(e._zod.optin = "optional"),
				(r = st.memoizer) == null || r.guard(e),
				(e._zod.parse = (n, o) => {
					if (o.direction === "backward") throw new np(e.constructor.name);
					const i = t.transform(n.value, n);
					if (o.async)
						return (i instanceof Promise ? i : Promise.resolve(i)).then(
							(a) => ((n.value = a), n),
						);
					if (i instanceof Promise) throw new Rr();
					return (n.value = i), n;
				});
		});
	function zp(e, t) {
		return (e.value = t.issues.length ? void 0 : t.value), e;
	}
	const Tp = $("$ZodOptional", (e, t) => {
			fe.init(e, t),
				le(e, "optin", (r) =>
					r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional",
				),
				(e._zod.optout = "optional"),
				le(e, "values", (r) => {
					const n = r.def.innerType._zod.values;
					return n ? new Set([...n, void 0]) : void 0;
				}),
				le(e, "pattern", (r) => {
					const n = r.def.innerType._zod.pattern;
					return n ? new RegExp(`^(${Ua(n.source)})?$`) : void 0;
				}),
				(e._zod.parse = (r, n) => {
					if (r.value === void 0) {
						if (t.innerType._zod.optin !== "defaulted") return r;
						const o = t.innerType._zod.run({ value: r.value, issues: [] }, n);
						return o instanceof Promise ? o.then((i) => zp(r, i)) : zp(r, o);
					}
					return t.innerType._zod.run(r, n);
				});
		}),
		zS = $("$ZodExactOptional", (e, t) => {
			Tp.init(e, t),
				le(e, "values", (r) => r.def.innerType._zod.values),
				le(e, "pattern", (r) => r.def.innerType._zod.pattern),
				(e._zod.parse = (r, n) => t.innerType._zod.run(r, n));
		}),
		TS = $("$ZodNullable", (e, t) => {
			fe.init(e, t),
				le(e, "optin", (r) => r.def.innerType._zod.optin),
				le(e, "optout", (r) => r.def.innerType._zod.optout),
				le(e, "pattern", (r) => {
					const n = r.def.innerType._zod.pattern;
					return n ? new RegExp(`^(${Ua(n.source)}|null)$`) : void 0;
				}),
				le(e, "values", (r) =>
					r.def.innerType._zod.values
						? new Set([...r.def.innerType._zod.values, null])
						: void 0,
				),
				(e._zod.parse = (r, n) =>
					r.value === null ? r : t.innerType._zod.run(r, n));
		}),
		ES = $("$ZodDefault", (e, t) => {
			fe.init(e, t),
				(e._zod.optin = "defaulted"),
				le(e, "values", (r) => r.def.innerType._zod.values),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") return t.innerType._zod.run(r, n);
					if (r.value === void 0) return (r.value = t.defaultValue), r;
					const o = t.innerType._zod.run(r, n);
					return o instanceof Promise ? o.then((i) => Ep(i, t)) : Ep(o, t);
				});
		});
	function Ep(e, t) {
		return e.value === void 0 && (e.value = t.defaultValue), e;
	}
	const AS = $("$ZodPrefault", (e, t) => {
			fe.init(e, t),
				(e._zod.optin = "defaulted"),
				le(e, "values", (r) => r.def.innerType._zod.values),
				(e._zod.parse = (r, n) => (
					n.direction === "backward" ||
						(r.value === void 0 && (r.value = t.defaultValue)),
					t.innerType._zod.run(r, n)
				));
		}),
		RS = $("$ZodNonOptional", (e, t) => {
			fe.init(e, t),
				le(e, "values", (r) => {
					const n = r.def.innerType._zod.values;
					return n ? new Set([...n].filter((o) => o !== void 0)) : void 0;
				}),
				(e._zod.parse = (r, n) => {
					const o = t.innerType._zod.run(r, n);
					return o instanceof Promise ? o.then((i) => Ap(i, e)) : Ap(o, e);
				});
		});
	function Ap(e, t) {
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
	function Rp(e, t, r, n) {
		return t.issues.length
			? ((e.value = r.catchValue({
					...t,
					value: e.value,
					error: { issues: t.issues.map((o) => Xt(o, n, _t())) },
					input: e.value,
				})),
				e)
			: ((e.value = t.value), t.memo && (e.memo = !0), e);
	}
	const PS = $("$ZodCatch", (e, t) => {
			fe.init(e, t),
				le(e, "optin", (r) =>
					r.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional",
				),
				le(e, "optout", (r) => r.def.innerType._zod.optout),
				le(e, "values", (r) => r.def.innerType._zod.values),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") return t.innerType._zod.run(r, n);
					const o = t.innerType._zod.run({ value: r.value, issues: [] }, n);
					return o instanceof Promise
						? o.then((i) => Rp(r, i, t, n))
						: Rp(r, o, t, n);
				});
		}),
		Pp = $("$ZodPipe", (e, t) => {
			fe.init(e, t),
				le(e, "values", (r) => r.def.in._zod.values),
				le(e, "optin", (r) => r.def.in._zod.optin),
				le(e, "optout", (r) => r.def.out._zod.optout),
				le(e, "propValues", (r) => r.def.in._zod.propValues),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") {
						const i = t.out._zod.run(r, n);
						return i instanceof Promise
							? i.then((s) => Wi(s, t.in, n))
							: Wi(i, t.in, n);
					}
					const o = t.in._zod.run(r, n);
					return o instanceof Promise
						? o.then((i) => Wi(i, t.out, n))
						: Wi(o, t.out, n);
				});
		});
	function Wi(e, t, r) {
		return e.issues.some((n) => n.code !== "unrecognized_keys")
			? ((e.aborted = !0), e)
			: t._zod.run({ value: e.value, issues: e.issues }, r);
	}
	const Op = $("$ZodCodec", (e, t) => {
		fe.init(e, t),
			le(e, "values", (r) => r.def.in._zod.values),
			le(e, "optin", (r) => r.def.in._zod.optin),
			le(e, "optout", (r) => r.def.out._zod.optout),
			le(e, "propValues", (r) => r.def.in._zod.propValues),
			(e._zod.parse = (r, n) => {
				if ((n.direction || "forward") === "forward") {
					const i = t.in._zod.run(r, n);
					return i instanceof Promise
						? i.then((s) => Ki(s, t, n))
						: Ki(i, t, n);
				} else {
					const i = t.out._zod.run(r, n);
					return i instanceof Promise
						? i.then((s) => Ki(s, t, n))
						: Ki(i, t, n);
				}
			});
	});
	function Ki(e, t, r) {
		if (e.issues.length) return (e.aborted = !0), e;
		if ((r.direction || "forward") === "forward") {
			const o = t.transform(e.value, e);
			return o instanceof Promise
				? o.then((i) => Ji(e, i, t.out, r))
				: Ji(e, o, t.out, r);
		} else {
			const o = t.reverseTransform(e.value, e);
			return o instanceof Promise
				? o.then((i) => Ji(e, i, t.in, r))
				: Ji(e, o, t.in, r);
		}
	}
	function Ji(e, t, r, n) {
		return e.issues.length
			? ((e.aborted = !0), e)
			: r._zod.run({ value: t, issues: e.issues }, n);
	}
	const OS = $("$ZodPreprocess", (e, t) => {
			Pp.init(e, t);
		}),
		MS = $("$ZodReadonly", (e, t) => {
			fe.init(e, t),
				le(e, "propValues", (r) => r.def.innerType._zod.propValues),
				le(e, "values", (r) => r.def.innerType._zod.values),
				le(e, "optin", (r) => {
					var n, o;
					return (o = (n = r.def.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.optin;
				}),
				le(e, "optout", (r) => {
					var n, o;
					return (o = (n = r.def.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.optout;
				}),
				(e._zod.parse = (r, n) => {
					if (n.direction === "backward") return t.innerType._zod.run(r, n);
					const o = t.innerType._zod.run(r, n);
					return o instanceof Promise ? o.then(Mp) : Mp(o);
				});
		});
	function Mp(e) {
		return e.memo || (e.value = Object.freeze(e.value)), e;
	}
	const LS = $("$ZodLazy", (e, t) => {
			fe.init(e, t),
				Y0(e._zod, "innerType", () => {
					const r = t;
					return (
						r._cachedInner || (r._cachedInner = t.getter()), r._cachedInner
					);
				}),
				le(e, "pattern", (r) => {
					var n, o;
					return (o = (n = r.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.pattern;
				}),
				le(e, "propValues", (r) => {
					var n, o;
					return (o = (n = r.innerType) == null ? void 0 : n._zod) == null
						? void 0
						: o.propValues;
				}),
				le(e, "optin", (r) => {
					var n, o;
					return (
						((o = (n = r.innerType) == null ? void 0 : n._zod) == null
							? void 0
							: o.optin) ?? void 0
					);
				}),
				le(e, "optout", (r) => {
					var n, o;
					return (
						((o = (n = r.innerType) == null ? void 0 : n._zod) == null
							? void 0
							: o.optout) ?? void 0
					);
				}),
				(e._zod.parse = (r, n) => e._zod.innerType._zod.run(r, n));
		}),
		NS = $("$ZodCustom", (e, t) => {
			Ge.init(e, t),
				fe.init(e, t),
				(e._zod.parse = (r, n) => r),
				(e._zod.check = (r) => {
					const n = r.value,
						o = t.fn(n);
					if (o instanceof Promise) return o.then((i) => Lp(i, r, n, e));
					Lp(o, r, n, e);
				});
		});
	function Lp(e, t, r, n) {
		if (!e) {
			const o = {
				code: "custom",
				input: r,
				inst: n,
				path: [...(n._zod.def.path ?? [])],
				continue: !n._zod.def.abort,
			};
			n._zod.def.params && (o.params = n._zod.def.params), t.issues.push(yo(o));
		}
	}
	class DS extends Error {
		constructor() {
			super("Cannot parse a reference cycle that closes through a transform"),
				(this.name = "ZodCyclicError");
		}
	}
	const il = "~memo",
		Np = [];
	function Dp(e) {
		return e !== null && (typeof e == "object" || typeof e == "function");
	}
	function sl(e) {
		return e.map((t) => (t.path ? { ...t, path: t.path.slice() } : { ...t }));
	}
	const jp = new WeakMap(),
		vo = 0,
		Gi = 1,
		bo = 2;
	function Yi(e, t, r) {
		const n = jp.get(e);
		if (n !== void 0) return n ? bo : vo;
		if (t.has(e)) return bo;
		t.add(e);
		let o = vo;
		const i = (d) => {
				if (o !== bo && d != null && d._zod) {
					const c = Yi(d, t);
					c > o && (o = c);
				}
			},
			s = (d, c) => {
				var p;
				let f = vo;
				for (const h of Reflect.ownKeys(d)) {
					const g = Object.getOwnPropertyDescriptor(d, h);
					if (c && !g.enumerable) continue;
					const y = g.get
						? Gi
						: (p = g.value) != null && p._zod
							? Yi(g.value, t)
							: vo;
					y > f && (f = y);
				}
				return f;
			},
			a = (d) => {
				d > o && (o = d);
			},
			l = e._zod.def;
		switch (l.type) {
			case "object": {
				const d = Fa(l);
				a(d ? s(d, !0) : Gi), i(l.catchall);
				break;
			}
			case "properties":
				a(s(l.shape, !1));
				break;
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
				a(d ? Yi(d, t) : Gi);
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
		return t.delete(e), jS(e, o);
	}
	function jS(e, t) {
		return t !== Gi && jp.set(e, t === bo), t;
	}
	function BS(e, t) {
		let r = e.buckets.get(t);
		return r || ((r = new WeakMap()), e.buckets.set(t, r)), r;
	}
	let Xi;
	const Qi = [],
		US = {
			alloc(e, t, r) {
				const n = Xi;
				if (!n) return r;
				Xi = void 0;
				const o = { value: r, issues: null };
				return n.set(t.value, o), Qi.push(o), r;
			},
			guard(e) {
				var t;
				(t = e._zod).deferred ?? (t.deferred = []),
					e._zod.deferred.push(() => {
						const r = e._zod.parse,
							n = (o, i) => {
								if (i.direction !== "backward" && HS(i, o.value))
									throw new DS();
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
									const v = Yi(e, new Set());
									if (v === vo)
										return (
											(e._zod.parse = s),
											e._zod.run === a && (e._zod.run = s),
											s(l, u)
										);
									v === bo || n ? (r = !0) : (n = !0);
								}
								const d = l.value;
								if (!Dp(d)) return s(l, u);
								let c = u[il];
								c ||
									((c = { buckets: new WeakMap(), backEdges: void 0 }),
									(u[il] = c));
								let f;
								o === u ? (f = i) : ((f = BS(c, e)), (o = u), (i = f));
								const p = f.get(d);
								if (p)
									return (
										(l.value = p.value),
										p.issues
											? p.issues.length && l.issues.push(...sl(p.issues))
											: ((l.memo = !0),
												c.backEdges ?? (c.backEdges = new WeakSet()),
												c.backEdges.add(p.value)),
										l
									);
								Xi = f;
								const h = Qi.length,
									g = s(l, u);
								Xi = void 0;
								const y = Qi.length > h ? Qi.pop() : void 0;
								return g instanceof Promise
									? g.then(
											(v) => (
												y && (y.issues = v.issues.length ? sl(v.issues) : Np), v
											),
										)
									: (y && (y.issues = g.issues.length ? sl(g.issues) : Np), g);
							};
						(e._zod.parse = a), e._zod.run === s && (e._zod.run = a);
					});
			},
		};
	function FS() {
		return US;
	}
	function HS(e, t) {
		var n;
		const r = (n = e[il]) == null ? void 0 : n.backEdges;
		return r !== void 0 && Dp(t) && r.has(t);
	}
	const VS = () => {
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
						a = fk(i.input),
						l = o(a, i.input);
					return `Invalid input: expected ${s}, received ${l}`;
				}
				case "invalid_value":
					return i.values.length === 1
						? `Invalid input: expected ${Kd(i.values[0])}`
						: `Invalid option: expected one of ${Fd(i.values, "|")}`;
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
					return `Unrecognized key${i.keys.length > 1 ? "s" : ""}: ${Fd(i.keys, ", ")}`;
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
	function ZS() {
		return { localeError: VS() };
	}
	var Bp;
	class qS {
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
	function Up() {
		return new qS();
	}
	(Bp = globalThis).__zod_globalRegistry ?? (Bp.__zod_globalRegistry = Up());
	const wo = globalThis.__zod_globalRegistry;
	function WS(e, t) {
		return new e({ type: "string", ...V(t) });
	}
	function Fp(e, t) {
		return new e({
			type: "string",
			format: "email",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function KS(e, t) {
		return new e({
			type: "string",
			format: "guid",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function Hp(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function JS(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			version: "v4",
			...V(t),
		});
	}
	function GS(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			version: "v6",
			...V(t),
		});
	}
	function YS(e, t) {
		return new e({
			type: "string",
			format: "uuid",
			check: "string_format",
			abort: !1,
			version: "v7",
			...V(t),
		});
	}
	function Vp(e, t) {
		return new e({
			type: "string",
			format: "url",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function XS(e, t) {
		return new e({
			type: "string",
			format: "emoji",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function QS(e, t) {
		return new e({
			type: "string",
			format: "nanoid",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function ex(e, t) {
		return new e({
			type: "string",
			format: "cuid",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function tx(e, t) {
		return new e({
			type: "string",
			format: "cuid2",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function rx(e, t) {
		return new e({
			type: "string",
			format: "ulid",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function nx(e, t) {
		return new e({
			type: "string",
			format: "xid",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function ox(e, t) {
		return new e({
			type: "string",
			format: "ksuid",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function ix(e, t) {
		return new e({
			type: "string",
			format: "ipv4",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function sx(e, t) {
		return new e({
			type: "string",
			format: "ipv6",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function ax(e, t) {
		return new e({
			type: "string",
			format: "cidrv4",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function lx(e, t) {
		return new e({
			type: "string",
			format: "cidrv6",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function ux(e, t) {
		return new e({
			type: "string",
			format: "base64",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function cx(e, t) {
		return new e({
			type: "string",
			format: "base64url",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function dx(e, t) {
		return new e({
			type: "string",
			format: "e164",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function px(e, t) {
		return new e({
			type: "string",
			format: "jwt",
			check: "string_format",
			abort: !1,
			...V(t),
		});
	}
	function fx(e, t) {
		return new e({
			type: "string",
			format: "datetime",
			check: "string_format",
			offset: !1,
			local: !1,
			precision: null,
			...V(t),
		});
	}
	function hx(e, t) {
		return new e({
			type: "string",
			format: "date",
			check: "string_format",
			...V(t),
		});
	}
	function gx(e, t) {
		return new e({
			type: "string",
			format: "time",
			check: "string_format",
			precision: null,
			...V(t),
		});
	}
	function mx(e, t) {
		return new e({
			type: "string",
			format: "duration",
			check: "string_format",
			...V(t),
		});
	}
	function yx(e, t) {
		return new e({ type: "number", checks: [], ...V(t) });
	}
	function vx(e, t) {
		return new e({ type: "number", coerce: !0, checks: [], ...V(t) });
	}
	function bx(e, t) {
		return new e({
			type: "number",
			check: "number_format",
			abort: !1,
			format: "safeint",
			...V(t),
		});
	}
	function wx(e, t) {
		return new e({ type: "boolean", ...V(t) });
	}
	function kx(e, t) {
		return new e({ type: "boolean", coerce: !0, ...V(t) });
	}
	function _x(e, t) {
		return new e({ type: "null", ...V(t) });
	}
	function Sx(e) {
		return new e({ type: "any" });
	}
	function xx(e) {
		return new e({ type: "unknown" });
	}
	function $x(e, t) {
		return new e({ type: "never", ...V(t) });
	}
	function Cx(e, t) {
		return new e({ type: "date", ...V(t) });
	}
	function Ix(e, t) {
		return new e({ type: "date", coerce: !0, ...V(t) });
	}
	function Zp(e, t) {
		return new lp({ check: "less_than", ...V(t), value: e, inclusive: !1 });
	}
	function es(e, t) {
		return new lp({ check: "less_than", ...V(t), value: e, inclusive: !0 });
	}
	function qp(e, t) {
		return new up({ check: "greater_than", ...V(t), value: e, inclusive: !1 });
	}
	function ts(e, t) {
		return new up({ check: "greater_than", ...V(t), value: e, inclusive: !0 });
	}
	function Wp(e, t) {
		return new y_({ check: "multiple_of", ...V(t), value: e });
	}
	function Kp(e, t) {
		return new b_({ check: "max_length", ...V(t), maximum: e });
	}
	function rs(e, t) {
		return new w_({ check: "min_length", ...V(t), minimum: e });
	}
	function Jp(e, t) {
		return new k_({ check: "length_equals", ...V(t), length: e });
	}
	function zx(e, t) {
		return new __({
			check: "string_format",
			format: "regex",
			...V(t),
			pattern: e,
		});
	}
	function Tx(e) {
		return new S_({ check: "string_format", format: "lowercase", ...V(e) });
	}
	function Ex(e) {
		return new x_({ check: "string_format", format: "uppercase", ...V(e) });
	}
	function Ax(e, t) {
		return new $_({
			check: "string_format",
			format: "includes",
			...V(t),
			includes: e,
		});
	}
	function Rx(e, t) {
		return new C_({
			check: "string_format",
			format: "starts_with",
			...V(t),
			prefix: e,
		});
	}
	function Px(e, t) {
		return new I_({
			check: "string_format",
			format: "ends_with",
			...V(t),
			suffix: e,
		});
	}
	function wn(e) {
		return new z_({ check: "overwrite", tx: e });
	}
	function Ox(e) {
		return wn((t) => t.normalize(e));
	}
	function Mx() {
		return wn((e) => e.trim());
	}
	function Lx() {
		return wn((e) => e.toLowerCase());
	}
	function Nx() {
		return wn((e) => e.toUpperCase());
	}
	function Dx() {
		return wn((e) => ek(e));
	}
	function jx(e, t, r) {
		return new e({ type: "array", element: t, ...V(r) });
	}
	function Bx(e, t, r) {
		return new e({ type: "custom", check: "custom", fn: t, ...V(r) });
	}
	function Ux(e, t) {
		const r = Fx(
			(n) => (
				(n.addIssue = (o) => {
					if (typeof o == "string") n.issues.push(yo(o, n.value, r._zod.def));
					else {
						const i = o;
						i.fatal && (i.continue = !1),
							i.code ?? (i.code = "custom"),
							"input" in i || (i.input = n.value),
							i.inst ?? (i.inst = r),
							i.continue ?? (i.continue = !r._zod.def.abort),
							n.issues.push(yo(i));
					}
				}),
				e(n.value, n)
			),
			t,
		);
		return r;
	}
	function Fx(e, t) {
		const r = new Ge({ check: "custom", ...V(t) });
		return (r._zod.check = e), r;
	}
	function Hx(e, t) {
		const r = V(t);
		let n = r.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
			o = r.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
		r.case !== "sensitive" &&
			((n = n.map((p) => (typeof p == "string" ? p.toLowerCase() : p))),
			(o = o.map((p) => (typeof p == "string" ? p.toLowerCase() : p))));
		const i = new Set(n),
			s = new Set(o),
			a = e.Codec ?? Op,
			l = e.Boolean ?? vp,
			u = e.String ?? Zi,
			d = new u({ type: "string", error: r.error }),
			c = new l({ type: "boolean", error: r.error }),
			f = new a({
				type: "pipe",
				in: d,
				out: c,
				transform: (p, h) => {
					let g = p;
					return (
						r.case !== "sensitive" && (g = g.toLowerCase()),
						i.has(g)
							? !0
							: s.has(g)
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
	function ko(e, ...t) {
		for (const r of t)
			for (const n of Reflect.ownKeys(r))
				Object.prototype.propertyIsEnumerable.call(r, n) && Mt(e, n, r[n]);
		return e;
	}
	function Gp(e) {
		let t = (e == null ? void 0 : e.target) ?? "draft-2020-12";
		return (
			t === "draft-4" && (t = "draft-04"),
			t === "draft-7" && (t = "draft-07"),
			{
				processors: e.processors ?? {},
				metadataRegistry: (e == null ? void 0 : e.metadata) ?? wo,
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
	function Nt(e, t, r, n, o) {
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
					g = t.processors[o.type];
				if (!g)
					throw new Error(
						`[toJSONSchema]: Non-representable type encountered: ${o.type}`,
					);
				g(e, t, h, f);
			}
			const p = e._zod.parent;
			p && (s.ref || (s.ref = p), $e(p, t, f), (t.seen.get(p).isParent = !0));
		}
		const l = t.metadataRegistry.get(e);
		return (
			l && ko(s.schema, l),
			t.io === "input" &&
				Ze(e) &&
				(delete s.schema.examples, delete s.schema.default),
			t.io === "input" &&
				"_prefault" in s.schema &&
				((n = s.schema).default ?? (n.default = s.schema._prefault)),
			delete s.schema._prefault,
			t.seen.get(e).schema
		);
	}
	function Yp(e) {
		return e.replace(/~/g, "~0").replace(/\//g, "~1");
	}
	function Xp(e, t) {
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
				var g;
				const c = e.target === "draft-2020-12" ? "$defs" : "definitions";
				if (e.external) {
					const y = (g = e.external.registry.get(d[0])) == null ? void 0 : g.id,
						v = e.external.uri ?? ((w) => w);
					if (y) return { ref: v(y) };
					const b = d[1].defId ?? d[1].schema.id ?? `schema${e.counter++}`;
					return (
						(d[1].defId = b),
						{ defId: b, ref: `${v("__shared")}#/${c}/${Yp(b)}` }
					);
				}
				const f = "#",
					p = `${f}/${c}/`;
				if (d[1] === r && !d[1].schema.id) return { ref: f };
				const h = d[1].schema.id ?? `__schema${e.counter++}`;
				return { defId: h, ref: p + Yp(h) };
			},
			i = (d) => {
				if (d[1].schema.$ref) return;
				const c = d[1],
					{ ref: f, defId: p } = o(d);
				(c.def = { ...c.schema }), p && (c.defId = p);
				const h = c.schema;
				for (const g in h) delete h[g];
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
	function Qp(e) {
		const t = e.anyOf;
		if (!Array.isArray(t) || t.length === 0 || e.type !== void 0) return;
		const r = [];
		for (const n of t) {
			if (!n || typeof n != "object") return;
			Qp(n);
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
	const ef = new Set([
			"type",
			"properties",
			"required",
			"additionalProperties",
		]),
		tf = ["oneOf", "anyOf"];
	function rf(e) {
		const t = e.additionalProperties;
		return t === void 0 || t === !1 || typeof t != "object" || t === null
			? null
			: Object.keys(t).length
				? t
				: null;
	}
	function al(e) {
		var i;
		const t = [];
		for (const s of e) {
			if (typeof s != "object" || s.type !== "object") return null;
			for (const a in s) if (!ef.has(a)) return null;
			t.push(s);
		}
		const r = {},
			n = new Set();
		for (const s of t) {
			for (const a in s.properties) {
				if (Object.prototype.hasOwnProperty.call(r, a)) continue;
				const l = [];
				for (const d of t) {
					const c = ((i = d.properties) == null ? void 0 : i[a]) ?? rf(d);
					c != null &&
						(l.some((f) => JSON.stringify(f) === JSON.stringify(c)) ||
							l.push(c));
				}
				const u = l.length === 1 ? l[0] : (al(l) ?? { allOf: l });
				Mt(r, a, u);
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
				const l = rf(a);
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
	function Vx(e) {
		const t = e.allOf;
		if (!Array.isArray(t) || t.length < 2) return;
		for (const o of ef) if (o in e) return;
		const r = t.filter((o) => tf.some((i) => Array.isArray(o[i])));
		let n = null;
		if (!r.length) n = al(t);
		else {
			const o = r[0],
				i = tf.find((l) => Array.isArray(o[l]));
			if (Object.keys(o).length !== 1) return;
			const s = t.filter((l) => l !== o),
				a = o[i].map((l) => al([...s, l]));
			if (a.some((l) => !l)) return;
			n = { [i]: a };
		}
		n && (delete e.allOf, ko(e, n));
	}
	function nf(e, t) {
		var a, l, u, d;
		const r = e.seen.get(t);
		if (!r) throw new Error("Unprocessed schema. This is a bug in Zod.");
		const n = (c) => {
			const f = e.seen.get(c);
			if (f.ref === null) return;
			const p = f.def ?? f.schema,
				h = { ...p },
				g = f.ref;
			if (((f.ref = null), g)) {
				n(g);
				const v = e.seen.get(g),
					b = v.schema;
				if (
					(b.$ref &&
					(e.target === "draft-07" ||
						e.target === "draft-04" ||
						e.target === "openapi-3.0")
						? ((p.allOf = p.allOf ?? []), p.allOf.push(b))
						: ko(p, b),
					ko(p, h),
					c._zod.parent === g)
				)
					for (const _ in p)
						_ === "$ref" || _ === "allOf" || _ in h || delete p[_];
				if (b.$ref && v.def)
					for (const _ in p)
						_ === "$ref" ||
							_ === "allOf" ||
							(_ in v.def &&
								JSON.stringify(p[_]) === JSON.stringify(v.def[_]) &&
								delete p[_]);
			}
			const y = c._zod.parent;
			if (y && y !== g) {
				n(y);
				const v = e.seen.get(y);
				if (v != null && v.schema.$ref && ((p.$ref = v.schema.$ref), v.def))
					for (const b in p)
						b === "$ref" ||
							b === "allOf" ||
							(b in v.def &&
								JSON.stringify(p[b]) === JSON.stringify(v.def[b]) &&
								delete p[b]);
			}
			e.override({ zodSchema: c, jsonSchema: p, path: f.path ?? [] });
		};
		if (!e.external || e.sharedEmitDoneFor !== e.external) {
			for (const c of [...e.seen.entries()].reverse()) n(c[0]);
			if (e.target !== "openapi-3.0")
				for (const c of e.seen.entries()) Qp(c[1].def ?? c[1].schema);
			for (const c of e.deferred) c();
			if (e.intersections.length) {
				const c = new Map();
				for (const f of e.seen.values())
					for (const p of [f.schema, f.def]) {
						const h = p == null ? void 0 : p.allOf;
						if (!Array.isArray(h)) continue;
						const g = c.get(h);
						g ? g.push(p) : c.set(h, [p]);
					}
				for (const f of e.intersections) for (const p of c.get(f) ?? []) Vx(p);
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
		ko(o, r.defId ? r.schema : (r.def ?? r.schema));
		const i = (u = e.metadataRegistry.get(t)) == null ? void 0 : u.id;
		i !== void 0 && o.id === i && delete o.id;
		const s = ((d = e.external) == null ? void 0 : d.defs) ?? {};
		if (!e.external || e.sharedEmitDoneFor !== e.external)
			for (const c of e.seen.entries()) {
				const f = c[1];
				f.def &&
					f.defId &&
					(f.def.id === f.defId && delete f.def.id, Mt(s, f.defId, f.def));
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
							input: ns(t, "input", e.processors),
							output: ns(t, "output", e.processors),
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
	function Ze(e, t) {
		const r = t ?? { seen: new Set() };
		if (r.seen.has(e)) return !1;
		r.seen.add(e);
		const n = e._zod.def;
		if (n.type === "transform") return !0;
		if (n.type === "array") return Ze(n.element, r);
		if (n.type === "set") return Ze(n.valueType, r);
		if (n.type === "lazy") return Ze(n.getter(), r);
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
			return Ze(n.innerType, r);
		if (n.type === "intersection") return Ze(n.left, r) || Ze(n.right, r);
		if (n.type === "record" || n.type === "map")
			return Ze(n.keyType, r) || Ze(n.valueType, r);
		if (n.type === "pipe")
			return e._zod.traits.has("$ZodCodec") ? !0 : Ze(n.in, r) || Ze(n.out, r);
		if (n.type === "object") {
			for (const o in n.shape) if (Ze(n.shape[o], r)) return !0;
			return !1;
		}
		if (n.type === "union") {
			for (const o of n.options) if (Ze(o, r)) return !0;
			return !1;
		}
		if (n.type === "tuple") {
			for (const o of n.items) if (Ze(o, r)) return !0;
			return !!(n.rest && Ze(n.rest, r));
		}
		return !1;
	}
	const Zx =
			(e, t = {}) =>
			(r) => {
				const n = Gp({ ...r, processors: t });
				return $e(e, n), Xp(n, e), nf(n, e);
			},
		ns =
			(e, t, r = {}) =>
			(n) => {
				const { libraryOptions: o, target: i } = n ?? {},
					s = Gp({ ...(o ?? {}), target: i, io: t, processors: r });
				return $e(e, s), Xp(s, e), nf(s, e);
			},
		kn = (e, t, r) => {
			(e[t] === void 0 || r > e[t]) && (e[t] = r);
		},
		_n = (e, t, r) => {
			(e[t] === void 0 || r < e[t]) && (e[t] = r);
		},
		of = (e, t) => {
			kn(e, "minimum", t), _n(e, "maximum", t);
		},
		sf = (e, t) => {
			e.multipleOf ?? (e.multipleOf = []),
				e.multipleOf.includes(t) || e.multipleOf.push(t);
		},
		af = (e, t) => {
			e.patterns ?? (e.patterns = new Set()), e.patterns.add(t);
		},
		lf = (e, t) => {
			e.mime = e.mime ? e.mime.filter((r) => t.includes(r)) : [...t];
		},
		uf = (e, t) => {
			(e.format = t), t.includes("int") && (e.isInt = !0);
		},
		cf = (e, t) => kn(e, "minimum", t.minimum),
		df = (e, t) => _n(e, "maximum", t.maximum),
		pf = (e) => (t, r) => {
			uf(t, r.format);
			const [n, o] = e[r.format];
			kn(t, "minimum", n), _n(t, "maximum", o);
		},
		ll = {
			greater_than: (e, t) =>
				kn(e, t.inclusive ? "minimum" : "exclusiveMinimum", t.value),
			less_than: (e, t) =>
				_n(e, t.inclusive ? "maximum" : "exclusiveMaximum", t.value),
			multiple_of: (e, t) => sf(e, t.value),
			number_format: pf(Jd),
			bigint_format: pf(ok),
			min_length: cf,
			max_length: df,
			length_equals: (e, t) => of(e, t.length),
			min_size: cf,
			max_size: df,
			size_equals: (e, t) => of(e, t.size),
			string_format: (e, t) => {
				uf(e, t.format),
					t.pattern && af(e, t.pattern),
					(t.format === "base64" || t.format === "base64url") &&
						(e.contentEncoding = t.format),
					(t.local || t.precision === -1) && (e.laxFormat = !0);
			},
			mime_type: (e, t) => lf(e, t.mime),
		};
	function Ye(e) {
		var i;
		const t = {},
			r = e._zod.def,
			n = e._zod.traits.has("$ZodCheck")
				? [e, ...(r.checks ?? [])]
				: (r.checks ?? []);
		for (const s of n)
			(i = ll[s._zod.def.check]) == null || i.call(ll, t, s._zod.def);
		const o = e._zod.bag;
		o.minimum !== void 0 && kn(t, "minimum", o.minimum),
			o.exclusiveMinimum !== void 0 &&
				kn(t, "exclusiveMinimum", o.exclusiveMinimum),
			o.maximum !== void 0 && _n(t, "maximum", o.maximum),
			o.exclusiveMaximum !== void 0 &&
				_n(t, "exclusiveMaximum", o.exclusiveMaximum),
			o.multipleOf !== void 0 && sf(t, o.multipleOf),
			o.format !== void 0 &&
				(t.format ?? (t.format = o.format),
				o.format.includes("int") && (t.isInt = !0)),
			o.mime && lf(t, o.mime);
		for (const s of o.patterns ?? []) af(t, s);
		return t;
	}
	const qx = {
			guid: "uuid",
			url: "uri",
			datetime: "date-time",
			json_string: "json-string",
			regex: "",
		},
		Wx = new Map([
			[mp, n_],
			[nl, o_],
		]),
		ff = (e) => Wx.get(e) ?? e,
		Kx = (e, t, r, n) => {
			const o = r;
			o.type = "string";
			const {
				minimum: i,
				maximum: s,
				format: a,
				patterns: l,
				contentEncoding: u,
				laxFormat: d,
			} = Ye(e);
			if (
				(typeof i == "number" && (o.minLength = i),
				typeof s == "number" && (o.maxLength = s),
				a &&
					((o.format = qx[a] ?? a),
					o.format === "" && delete o.format,
					(a === "time" || d) && delete o.format),
				u && (o.contentEncoding = u),
				l && l.size > 0)
			) {
				const c = [...l].map(ff);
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
		Jx = (e, t, r, n) => {
			const o = r,
				{
					minimum: i,
					maximum: s,
					multipleOf: a,
					exclusiveMaximum: l,
					exclusiveMinimum: u,
					isInt: d,
				} = Ye(e);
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
				for (const v of a)
					Number.isFinite(v) && v !== 0
						? h.add(Math.abs(v))
						: Nt(
								e,
								t,
								o,
								n,
								`A multipleOf divisor of ${v} cannot be represented in JSON Schema`,
							);
				const [g, ...y] = h;
				g !== void 0 && (o.multipleOf = g),
					y.length &&
						(o.allOf = [
							...(o.allOf ?? []),
							...y.map((v) => ({ multipleOf: v })),
						]);
			}
		},
		Gx = (e, t, r, n) => {
			r.type = "boolean";
		},
		Yx = (e, t, r, n) => {
			t.target === "openapi-3.0"
				? ((r.type = "string"), (r.nullable = !0), (r.enum = [null]))
				: (r.type = "null");
		},
		Xx = (e, t, r, n) => {
			r.not = {};
		},
		Qx = (e, t, r, n) => {},
		e1 = (e, t, r, n) => {},
		t1 = (e, t, r, n) => {
			Nt(e, t, r, n, "Date cannot be represented in JSON Schema");
		},
		r1 = (e, t, r, n) => {
			const o = e._zod.def,
				i = ja(o.entries);
			if (i.length === 0) {
				r.not = {};
				return;
			}
			i.every((s) => typeof s == "number") && (r.type = "number"),
				i.every((s) => typeof s == "string") && (r.type = "string"),
				(r.enum = i);
		},
		n1 = (e, t, r, n) => {
			const o = e._zod.def;
			if (o.values.length === 0) {
				r.not = {};
				return;
			}
			const i = [];
			for (const s of o.values)
				if (s === void 0) {
					if (
						Nt(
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
						Nt(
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
		o1 = (e, t, r, n) => {
			Nt(e, t, r, n, "Custom types cannot be represented in JSON Schema");
		},
		i1 = (e, t, r, n) => {
			Nt(e, t, r, n, "Transforms cannot be represented in JSON Schema");
		},
		s1 = (e, t, r, n) => {
			const o = r,
				i = e._zod.def,
				{ minimum: s, maximum: a } = Ye(e);
			typeof s == "number" && (o.minItems = s),
				typeof a == "number" && (o.maxItems = a),
				(o.type = "array"),
				(o.items = $e(i.element, t, { ...n, path: [...n.path, "items"] }));
		};
	function _o(e) {
		const t = e._zod.def;
		return t.type === "pipe" && t.in._zod.traits.has("$ZodTransform")
			? _o(t.out)
			: t.type === "catch"
				? _o(t.innerType)
				: e._zod.optin;
	}
	const a1 = (e, t, r, n) => {
			var d;
			const o = r,
				i = e._zod.def,
				s = i.shape;
			if (
				Object.getOwnPropertySymbols(s).length &&
				Nt(e, t, o, n, "Symbol keys cannot be represented in JSON Schema")
			)
				return;
			(o.type = "object"), (o.properties = {});
			for (const c in s)
				Mt(
					o.properties,
					c,
					$e(s[c], t, { ...n, path: [...n.path, "properties", c] }),
				);
			const l = new Set(Object.keys(s)),
				u = new Set(
					[...l].filter((c) => {
						const f = i.shape[c];
						return t.io === "input"
							? _o(f) === void 0
							: f._zod.optout === void 0;
					}),
				);
			u.size > 0 && (o.required = Array.from(u)),
				((d = i.catchall) == null ? void 0 : d._zod.def.type) === "never"
					? (o.additionalProperties = !1)
					: i.catchall
						? i.catchall &&
							(o.additionalProperties = $e(i.catchall, t, {
								...n,
								path: [...n.path, "additionalProperties"],
							}))
						: t.io === "output" && (o.additionalProperties = !1);
		},
		l1 = (e, t, r, n) => {
			const o = e._zod.def,
				i = o.inclusive === !1,
				s = o.options.map((a, l) =>
					$e(a, t, { ...n, path: [...n.path, i ? "oneOf" : "anyOf", l] }),
				);
			i ? (r.oneOf = s) : (r.anyOf = s);
		},
		u1 = (e, t, r, n) => {
			const o = e._zod.def,
				i = $e(o.left, t, { ...n, path: [...n.path, "allOf", 0] }),
				s = $e(o.right, t, { ...n, path: [...n.path, "allOf", 1] }),
				a = (u) => "allOf" in u && Object.keys(u).length === 1,
				l = [...(a(i) ? i.allOf : [i]), ...(a(s) ? s.allOf : [s])];
			(r.allOf = l), t.intersections.push(l);
		},
		c1 = (e, t, r, n) => {
			const o = r,
				i = e._zod.def;
			o.type = "array";
			const s = t.target === "draft-2020-12" ? "prefixItems" : "items",
				a =
					t.target === "draft-2020-12" || t.target === "openapi-3.0"
						? "items"
						: "additionalItems",
				l = i.items.map((g, y) => $e(g, t, { ...n, path: [...n.path, s, y] })),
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
				const g = i.items[d - 1];
				if (
					!(t.io === "input" ? _o(g) !== void 0 : g._zod.optout === "optional")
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
			const { minimum: p, maximum: h } = Ye(e);
			typeof p == "number" && (o.minItems = p),
				typeof h == "number" && (o.maxItems = h);
		};
	function ul(e, t, r) {
		var h;
		if (t.$ref) {
			if (r.has(t)) return t;
			r.add(t);
			const g = (h = e.get(t)) == null ? void 0 : h.def;
			if (!g) return t;
			const y = ul(e, g, r);
			return y === g ? t : y;
		}
		for (const g of ["anyOf", "oneOf"]) {
			const y = t[g];
			if (!Array.isArray(y)) continue;
			const v = y.map((b) => ul(e, b, r));
			v.some((b, w) => b !== y[w]) && (t = { ...t, [g]: v });
		}
		const n = Array.isArray(t.type) ? t.type : [t.type],
			o =
				!n.includes("string") &&
				n.some((g) => g === "number" || g === "integer"),
			i = t.enum ?? (t.const !== void 0 ? [t.const] : void 0);
		if (!o && !(i != null && i.some((g) => typeof g == "number"))) return t;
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
				? (p.enum = p.enum.map((g) => (typeof g == "number" ? String(g) : g)))
				: typeof p.const == "number" && (p.const = String(p.const)),
			o &&
				((p.type = "string"),
				i || (p.pattern = (n.includes("number") ? tl : p_).source)),
			p
		);
	}
	const cl = new WeakMap();
	function d1(e) {
		var n;
		const t = new Map();
		for (const o of e.seen.values())
			o.def && !t.has(o.schema) && t.set(o.schema, o);
		const r = new Map();
		for (const o of cl.get(e) ?? []) {
			const i = e.seen.get(o),
				s =
					(n =
						(i == null ? void 0 : i.def) ?? (i == null ? void 0 : i.schema)) ==
					null
						? void 0
						: n.propertyNames;
			if (!s || s === !0 || r.has(s)) continue;
			const a = ul(t, s, new Set());
			a !== s && r.set(s, a);
		}
		if (r.size)
			for (const o of e.seen.values())
				for (const i of [o.schema, o.def]) {
					const s = i && r.get(i.propertyNames);
					s && (i.propertyNames = s);
				}
	}
	const p1 = (e, t, r, n) => {
			const o = r,
				i = e._zod.def;
			o.type = "object";
			const s = i.keyType,
				a = Ye(s).patterns;
			if (i.mode === "loose" && a && a.size > 0) {
				const d = $e(i.valueType, t, {
					...n,
					path: [...n.path, "patternProperties", "*"],
				});
				o.patternProperties = {};
				for (const c of a) Mt(o.patternProperties, ff(c).source, d);
			} else {
				if (t.target === "draft-07" || t.target === "draft-2020-12") {
					o.propertyNames = $e(i.keyType, t, {
						...n,
						path: [...n.path, "propertyNames"],
					});
					let d = cl.get(t);
					d || ((d = []), cl.set(t, d), t.deferred.push(() => d1(t))),
						d.push(e);
				}
				o.additionalProperties = $e(i.valueType, t, {
					...n,
					path: [...n.path, "additionalProperties"],
				});
			}
			const l = s._zod.values,
				u = t.io === "input" && _o(i.valueType) !== void 0;
			if (l && !i.partial && !u) {
				const d = [...l].filter(
					(c) => typeof c == "string" || typeof c == "number",
				);
				d.length > 0 && (o.required = d.map(String));
			}
		},
		f1 = (e, t, r, n) => {
			const o = e._zod.def,
				i = $e(o.innerType, t, n),
				s = t.seen.get(e);
			t.target === "openapi-3.0"
				? ((s.ref = o.innerType), (r.nullable = !0))
				: (r.anyOf = [i, { type: "null" }]);
		},
		h1 = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
		},
		dl = Symbol();
	function hf(e, t, r, n, o) {
		let i = !1;
		const s = JSON.stringify(e, (a, l) =>
			typeof l != "bigint" ? l : ((i = !0), null),
		);
		return i
			? (Nt(t, r, n, o, "BigInt defaults cannot be represented in JSON Schema"),
				dl)
			: JSON.parse(s);
	}
	const g1 = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
			const s = hf(o.defaultValue, e, t, r, n);
			s !== dl && (r.default = s);
		},
		m1 = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			if (((i.ref = o.innerType), t.io !== "input")) return;
			const s = hf(o.defaultValue, e, t, r, n);
			s !== dl && (r._prefault = s);
		},
		y1 = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
			let s;
			try {
				s = o.catchValue(void 0);
			} catch {
				Nt(e, t, r, n, "Dynamic catch values are not supported in JSON Schema");
				return;
			}
			r.default = s;
		},
		v1 = (e, t, r, n) => {
			const o = e._zod.def,
				i = o.in._zod.traits.has("$ZodTransform"),
				s = t.io === "input" ? (i ? o.out : o.in) : o.out;
			$e(s, t, n);
			const a = t.seen.get(e);
			a.ref = s;
		},
		b1 = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			(i.ref = o.innerType), (r.readOnly = !0);
		},
		gf = (e, t, r, n) => {
			const o = e._zod.def;
			$e(o.innerType, t, n);
			const i = t.seen.get(e);
			i.ref = o.innerType;
		},
		w1 = (e, t, r, n) => {
			const o = e._zod.innerType;
			$e(o, t, n);
			const i = t.seen.get(e);
			i.ref = o;
		},
		mf = new WeakSet([Object.prototype, Error.prototype]);
	function os(e, t, r) {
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
	const yf = (e, t) => {
			xk.init(e, t), (e.name = "ZodError");
			const r = Object.getPrototypeOf(e);
			mf.has(r) ||
				(mf.add(r),
				os(r, "format", (n) => (o) => Ik(n, o)),
				os(r, "flatten", (n) => (o) => Ck(n, o)),
				os(r, "addIssue", (n) => (o) => {
					n.issues.push(o), (n.message = JSON.stringify(n.issues, Ba, 2));
				}),
				os(r, "addIssues", (n) => (o) => {
					n.issues.push(...o), (n.message = JSON.stringify(n.issues, Ba, 2));
				}),
				Object.defineProperty(r, "isEmpty", {
					configurable: !0,
					enumerable: !1,
					get() {
						return this.issues.length === 0;
					},
				}));
		},
		k1 = $("ZodError", yf),
		at = $("ZodError", yf, void 0, { Parent: Error }),
		_1 = Ga(at),
		S1 = Ya(at),
		x1 = Xa(at),
		$1 = Qa(at),
		C1 = Pk(at),
		I1 = Ok(at),
		z1 = Mk(at),
		T1 = Lk(at),
		E1 = Nk(at),
		A1 = Dk(at),
		R1 = jk(at),
		P1 = Bk(at);
	function O1() {
		st.localeError || _t(ZS());
	}
	function So() {
		st.memoizer || _t({ memoizer: FS() });
	}
	const me = $(
			"ZodType",
			(e, t) => (O1(), fe.init(e, t), (e.def = t), (e.type = t.type), e),
			{
				check(...e) {
					const t = this.def;
					return this.clone(
						rt(t, {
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
					return Gt(this, e, t);
				},
				brand() {
					return this;
				},
				register(e, t) {
					return e.add(this, t), this;
				},
				refine(e, t) {
					return this.check(O$(e, t));
				},
				superRefine(e, t) {
					return this.check(M$(e, t));
				},
				overwrite(e) {
					return this.check(wn(e));
				},
				optional() {
					return Ef(this);
				},
				exactOptional() {
					return v$(this);
				},
				nullable() {
					return Rf(this);
				},
				nullish() {
					return Ef(Rf(this));
				},
				nonoptional(e) {
					return x$(this, e);
				},
				array() {
					return F(this);
				},
				or(e) {
					return ke([this, e]);
				},
				and(e) {
					return f$(this, e);
				},
				transform(e) {
					return Of(this, Tf(e));
				},
				default(e) {
					return k$(this, e);
				},
				prefault(e) {
					return S$(this, e);
				},
				catch(e) {
					return C$(this, e);
				},
				pipe(e) {
					return Of(this, e);
				},
				readonly() {
					return E$(this);
				},
				describe(e) {
					const t = this.clone();
					return wo.add(t, { description: e }), t;
				},
				meta(...e) {
					if (e.length === 0) return wo.get(this);
					const t = this.clone();
					return wo.add(t, e[0]), t;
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
					return Qd(this, "~standard", {
						...dp(this),
						jsonSchema: {
							input: ns(this, "input"),
							output: ns(this, "output"),
						},
					});
				},
				set "~standard"(e) {
					Qt(this, "~standard", e);
				},
				parse: function e(t, r) {
					return _1(this, t, r, { callee: e });
				},
				parseAsync: async function e(t, r) {
					return await S1(this, t, r, { callee: e });
				},
				safeParse(e, t) {
					return x1(this, e, t);
				},
				async safeParseAsync(e, t) {
					return $1(this, e, t);
				},
				get spa() {
					return this == null ? void 0 : this.safeParseAsync;
				},
				set spa(e) {
					Qt(this, "spa", e);
				},
				validate(e, t) {
					return Ek(this, e, t);
				},
				validateAsync(e, t) {
					return Rk(this, e, t);
				},
				encode: function e(t, r) {
					return C1(this, t, r, { callee: e });
				},
				decode: function e(t, r) {
					return I1(this, t, r, { callee: e });
				},
				encodeAsync: async function e(t, r) {
					return await z1(this, t, r, { callee: e });
				},
				decodeAsync: async function e(t, r) {
					return await T1(this, t, r, { callee: e });
				},
				safeEncode(e, t) {
					return E1(this, e, t);
				},
				safeDecode(e, t) {
					return A1(this, e, t);
				},
				async safeEncodeAsync(e, t) {
					return R1(this, e, t);
				},
				async safeDecodeAsync(e, t) {
					return P1(this, e, t);
				},
				toJSONSchema(e) {
					return Zx(this, {})(e);
				},
				get description() {
					var e;
					return (e = wo.get(this)) == null ? void 0 : e.description;
				},
				get _def() {
					return this._zod.def;
				},
			},
		),
		vf = $(
			"_ZodString",
			(e, t) => {
				Zi.init(e, t),
					me.init(e, t),
					(e._zod.processJSONSchema = (r, n, o) => Kx(e, r, n));
			},
			Za(
				{
					format: (e) => Ye(e).format ?? null,
					minLength: (e) => Ye(e).minimum ?? null,
					maxLength: (e) => Ye(e).maximum ?? null,
				},
				{
					regex(...e) {
						return this.check(zx(...e));
					},
					includes(...e) {
						return this.check(Ax(...e));
					},
					startsWith(...e) {
						return this.check(Rx(...e));
					},
					endsWith(...e) {
						return this.check(Px(...e));
					},
					min(...e) {
						return this.check(rs(...e));
					},
					max(...e) {
						return this.check(Kp(...e));
					},
					length(...e) {
						return this.check(Jp(...e));
					},
					nonempty(...e) {
						return this.check(rs(1, ...e));
					},
					lowercase(e) {
						return this.check(Tx(e));
					},
					uppercase(e) {
						return this.check(Ex(e));
					},
					trim() {
						return this.check(Mx());
					},
					normalize(...e) {
						return this.check(Ox(...e));
					},
					toLowerCase() {
						return this.check(Lx());
					},
					toUpperCase() {
						return this.check(Nx());
					},
					slugify() {
						return this.check(Dx());
					},
				},
			),
		),
		bf = $(
			"ZodString",
			(e, t) => {
				Zi.init(e, t), vf.init(e, t);
			},
			{
				email(e) {
					return this.check(Fp(wf, e));
				},
				url(e) {
					return this.check(Vp(_f, e));
				},
				jwt(e) {
					return this.check(px(t$, e));
				},
				emoji(e) {
					return this.check(XS(U1, e));
				},
				guid(e) {
					return this.check(KS(j1, e));
				},
				uuid(e) {
					return this.check(Hp(xo, e));
				},
				uuidv4(e) {
					return this.check(JS(xo, e));
				},
				uuidv6(e) {
					return this.check(GS(xo, e));
				},
				uuidv7(e) {
					return this.check(YS(xo, e));
				},
				nanoid(e) {
					return this.check(QS(F1, e));
				},
				cuid(e) {
					return this.check(ex(H1, e));
				},
				cuid2(e) {
					return this.check(tx(V1, e));
				},
				ulid(e) {
					return this.check(rx(Z1, e));
				},
				base64(e) {
					return this.check(ux(X1, e));
				},
				base64url(e) {
					return this.check(cx(Q1, e));
				},
				xid(e) {
					return this.check(nx(q1, e));
				},
				ksuid(e) {
					return this.check(ox(W1, e));
				},
				ipv4(e) {
					return this.check(ix(K1, e));
				},
				ipv6(e) {
					return this.check(sx(J1, e));
				},
				cidrv4(e) {
					return this.check(ax(G1, e));
				},
				cidrv6(e) {
					return this.check(lx(Y1, e));
				},
				e164(e) {
					return this.check(dx(e$, e));
				},
				datetime(e) {
					return this.check(fx(M1, e));
				},
				date(e) {
					return this.check(hx(L1, e));
				},
				time(e) {
					return this.check(gx(N1, e));
				},
				duration(e) {
					return this.check(mx(D1, e));
				},
			},
		);
	function m(e) {
		return WS(bf, e);
	}
	const Ce = $("ZodStringFormat", (e, t) => {
			we.init(e, t), vf.init(e, t);
		}),
		M1 = $("ZodISODateTime", (e, t) => {
			K_.init(e, t), Ce.init(e, t);
		}),
		L1 = $("ZodISODate", (e, t) => {
			J_.init(e, t), Ce.init(e, t);
		}),
		N1 = $("ZodISOTime", (e, t) => {
			G_.init(e, t), Ce.init(e, t);
		}),
		D1 = $("ZodISODuration", (e, t) => {
			Y_.init(e, t), Ce.init(e, t);
		}),
		wf = $("ZodEmail", (e, t) => {
			O_.init(e, t), Ce.init(e, t);
		});
	function kf(e) {
		return Fp(wf, e);
	}
	const j1 = $("ZodGUID", (e, t) => {
			R_.init(e, t), Ce.init(e, t);
		}),
		xo = $("ZodUUID", (e, t) => {
			P_.init(e, t), Ce.init(e, t);
		});
	function D(e) {
		return Hp(xo, e);
	}
	const _f = $("ZodURL", (e, t) => {
		B_.init(e, t), Ce.init(e, t);
	});
	function B1(e) {
		return Vp(_f, e);
	}
	const U1 = $("ZodEmoji", (e, t) => {
			U_.init(e, t), Ce.init(e, t);
		}),
		F1 = $("ZodNanoID", (e, t) => {
			F_.init(e, t), Ce.init(e, t);
		}),
		H1 = $("ZodCUID", (e, t) => {
			H_.init(e, t), Ce.init(e, t);
		}),
		V1 = $("ZodCUID2", (e, t) => {
			V_.init(e, t), Ce.init(e, t);
		}),
		Z1 = $("ZodULID", (e, t) => {
			Z_.init(e, t), Ce.init(e, t);
		}),
		q1 = $("ZodXID", (e, t) => {
			q_.init(e, t), Ce.init(e, t);
		}),
		W1 = $("ZodKSUID", (e, t) => {
			W_.init(e, t), Ce.init(e, t);
		}),
		K1 = $("ZodIPv4", (e, t) => {
			X_.init(e, t), Ce.init(e, t);
		}),
		J1 = $("ZodIPv6", (e, t) => {
			eS.init(e, t), Ce.init(e, t);
		}),
		G1 = $("ZodCIDRv4", (e, t) => {
			tS.init(e, t), Ce.init(e, t);
		}),
		Y1 = $("ZodCIDRv6", (e, t) => {
			nS.init(e, t), Ce.init(e, t);
		}),
		X1 = $("ZodBase64", (e, t) => {
			oS.init(e, t), Ce.init(e, t);
		}),
		Q1 = $("ZodBase64URL", (e, t) => {
			sS.init(e, t), Ce.init(e, t);
		}),
		e$ = $("ZodE164", (e, t) => {
			aS.init(e, t), Ce.init(e, t);
		}),
		t$ = $("ZodJWT", (e, t) => {
			uS.init(e, t), Ce.init(e, t);
		}),
		pl = $(
			"ZodNumber",
			(e, t) => {
				yp.init(e, t),
					me.init(e, t),
					(e._zod.processJSONSchema = (r, n, o) => Jx(e, r, n, o)),
					(e.isFinite = !0);
			},
			Za(
				{
					minValue: (e) => {
						const { minimum: t, exclusiveMinimum: r } = Ye(e);
						return Math.max(
							t ?? Number.NEGATIVE_INFINITY,
							r ?? Number.NEGATIVE_INFINITY,
						);
					},
					maxValue: (e) => {
						const { maximum: t, exclusiveMaximum: r } = Ye(e);
						return Math.min(
							t ?? Number.POSITIVE_INFINITY,
							r ?? Number.POSITIVE_INFINITY,
						);
					},
					isInt: (e) => {
						const { isInt: t, multipleOf: r } = Ye(e);
						return !!t || !!(r != null && r.some(Number.isSafeInteger));
					},
					format: (e) => Ye(e).format ?? null,
				},
				{
					gt(e, t) {
						return this.check(qp(e, t));
					},
					gte(e, t) {
						return this.check(ts(e, t));
					},
					min(e, t) {
						return this.check(ts(e, t));
					},
					lt(e, t) {
						return this.check(Zp(e, t));
					},
					lte(e, t) {
						return this.check(es(e, t));
					},
					max(e, t) {
						return this.check(es(e, t));
					},
					int(e) {
						return this.check(Sf(e));
					},
					safe(e) {
						return this.check(Sf(e));
					},
					positive(e) {
						return this.check(qp(0, e));
					},
					nonnegative(e) {
						return this.check(ts(0, e));
					},
					negative(e) {
						return this.check(Zp(0, e));
					},
					nonpositive(e) {
						return this.check(es(0, e));
					},
					multipleOf(e, t) {
						return this.check(Wp(e, t));
					},
					step(e, t) {
						return this.check(Wp(e, t));
					},
					finite() {
						return this;
					},
				},
			),
		);
	function te(e) {
		return yx(pl, e);
	}
	const r$ = $("ZodNumberFormat", (e, t) => {
		cS.init(e, t), pl.init(e, t);
	});
	function Sf(e) {
		return bx(r$, e);
	}
	const fl = $("ZodBoolean", (e, t) => {
		vp.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => Gx(e, r, n));
	});
	function j(e) {
		return wx(fl, e);
	}
	const n$ = $("ZodNull", (e, t) => {
		dS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => Yx(e, r, n));
	});
	function o$(e) {
		return _x(n$, e);
	}
	const i$ = $("ZodAny", (e, t) => {
		pS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => Qx());
	});
	function $o() {
		return Sx(i$);
	}
	const s$ = $("ZodUnknown", (e, t) => {
		fS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => e1());
	});
	function hl() {
		return xx(s$);
	}
	const a$ = $("ZodNever", (e, t) => {
		hS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => Xx(e, r, n));
	});
	function xf(e) {
		return $x(a$, e);
	}
	const $f = $(
		"ZodDate",
		(e, t) => {
			gS.init(e, t),
				me.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => t1(e, r, n, o)),
				(e.min = (r, n) => e.check(ts(r, n))),
				(e.max = (r, n) => e.check(es(r, n)));
		},
		Za(
			{
				minDate: (e) => {
					const { minimum: t } = Ye(e);
					return t ? new Date(t) : null;
				},
				maxDate: (e) => {
					const { maximum: t } = Ye(e);
					return t ? new Date(t) : null;
				},
			},
			{},
		),
	);
	function l$(e) {
		return Cx($f, e);
	}
	const u$ = $(
		"ZodArray",
		(e, t) => {
			So(),
				mS.init(e, t),
				me.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => s1(e, r, n, o)),
				(e.element = t.element);
		},
		{
			min(e, t) {
				return this.check(rs(e, t));
			},
			nonempty(e) {
				return this.check(rs(1, e));
			},
			max(e, t) {
				return this.check(Kp(e, t));
			},
			length(e, t) {
				return this.check(Jp(e, t));
			},
			unwrap() {
				return this.element;
			},
		},
	);
	function F(e, t) {
		return jx(u$, e, t);
	}
	const Cf = $(
		"ZodObject",
		(e, t) => {
			So(),
				bS.init(e, t),
				me.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => a1(e, r, n, o)),
				yk(e, "shape", (r) => r._zod.def.shape, !1);
		},
		{
			keyof() {
				return X(Object.keys(this._zod.def.shape));
			},
			catchall(e) {
				return this.clone(rt(this._zod.def, { catchall: e }));
			},
			passthrough() {
				return this.clone(rt(this._zod.def, { catchall: hl() }));
			},
			loose() {
				return this.clone(rt(this._zod.def, { catchall: hl() }));
			},
			strict() {
				return this.clone(rt(this._zod.def, { catchall: xf() }));
			},
			strip() {
				return this.clone(rt(this._zod.def, { catchall: void 0 }));
			},
			extend(e) {
				return ak(this, e);
			},
			safeExtend(e) {
				return lk(this, e);
			},
			merge(e) {
				return uk(this, e);
			},
			pick(e) {
				return ik(this, e);
			},
			omit(e) {
				return sk(this, e);
			},
			partial(...e) {
				return Yd(ml, this, e[0]);
			},
			exactPartial(...e) {
				return Yd(Af, this, e[0], "exactPartial");
			},
			required(...e) {
				return ck(Pf, this, e[0]);
			},
		},
	);
	function C(e, t) {
		const r = { type: "object", shape: e ?? {}, ...V(t) };
		return new Cf(r);
	}
	function c$(e, t) {
		return new Cf({ type: "object", shape: e, catchall: xf(), ...V(t) });
	}
	const If = $("ZodUnion", (e, t) => {
		Sp.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => l1(e, r, n, o)),
			(e.options = t.options);
	});
	function ke(e, t) {
		return new If({ type: "union", options: e, ...V(t) });
	}
	const d$ = $("ZodDiscriminatedUnion", (e, t) => {
		If.init(e, t), kS.init(e, t);
	});
	function Dt(e, t, r) {
		return new d$({ type: "union", options: t, discriminator: e, ...V(r) });
	}
	const p$ = $("ZodIntersection", (e, t) => {
		_S.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => u1(e, r, n, o));
	});
	function f$(e, t) {
		return new p$({ type: "intersection", left: e, right: t });
	}
	const h$ = $(
		"ZodTuple",
		(e, t) => {
			So(),
				SS.init(e, t),
				me.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => c1(e, r, n, o));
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
					items: e.items.map((r) => new ml({ type: "optional", innerType: r })),
				});
			},
		},
	);
	function g$(e, t, r) {
		const n = t instanceof fe,
			o = n ? r : t,
			i = n ? t : null;
		return new h$({ type: "tuple", items: e, rest: i, ...V(o) });
	}
	const zf = $("ZodRecord", (e, t) => {
		So(),
			xS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => p1(e, r, n, o)),
			(e.keyType = t.keyType),
			(e.valueType = t.valueType);
	});
	function Te(e, t, r) {
		return !t || !t._zod
			? new zf({ type: "record", keyType: m(), valueType: e, ...V(t) })
			: new zf({ type: "record", keyType: e, valueType: t, ...V(r) });
	}
	const gl = $("ZodEnum", (e, t) => {
		$S.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (n, o, i) => r1(e, n, o)),
			(e.enum = t.entries),
			(e.options = [...e._zod.values]);
		const r = new Set(Object.keys(t.entries));
		(e.extract = (n, o) => {
			const i = {};
			for (const s of n)
				if (r.has(s)) i[s] = t.entries[s];
				else throw new Error(`Key ${s} not found in enum`);
			return new gl({ ...t, checks: [], ...V(o), entries: i });
		}),
			(e.exclude = (n, o) => {
				const i = { ...t.entries };
				for (const s of n)
					if (r.has(s)) delete i[s];
					else throw new Error(`Key ${s} not found in enum`);
				return new gl({ ...t, checks: [], ...V(o), entries: i });
			});
	});
	function X(e, t) {
		const r = Array.isArray(e) ? Object.fromEntries(e.map((n) => [n, n])) : e;
		return new gl({ type: "enum", entries: r, ...V(t) });
	}
	const m$ = $("ZodLiteral", (e, t) => {
		CS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => n1(e, r, n, o)),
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
	function B(e, t) {
		return new m$({
			type: "literal",
			values: Array.isArray(e) ? e : [e],
			...V(t),
		});
	}
	const y$ = $("ZodTransform", (e, t) => {
		So(),
			IS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => i1(e, r, n, o)),
			(e._zod.parse = (r, n) => {
				if (n.direction === "backward") throw new np(e.constructor.name);
				r.addIssue = (i) => {
					if (typeof i == "string") r.issues.push(yo(i, r.value, t));
					else {
						const s = i;
						s.fatal && (s.continue = !1),
							s.code ?? (s.code = "custom"),
							"input" in s || (s.input = r.value),
							s.inst ?? (s.inst = e),
							r.issues.push(yo(s));
					}
				};
				const o = t.transform(r.value, r);
				return o instanceof Promise
					? o.then((i) => ((r.value = i), r))
					: ((r.value = o), r);
			});
	});
	function Tf(e) {
		return new y$({ type: "transform", transform: e });
	}
	const ml = $("ZodOptional", (e, t) => {
		Tp.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => gf(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function Ef(e) {
		return new ml({ type: "optional", innerType: e });
	}
	const Af = $("ZodExactOptional", (e, t) => {
		zS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => gf(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function v$(e) {
		return new Af({ type: "optional", innerType: e });
	}
	const b$ = $("ZodNullable", (e, t) => {
		TS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => f1(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function Rf(e) {
		return new b$({ type: "nullable", innerType: e });
	}
	const w$ = $("ZodDefault", (e, t) => {
		ES.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => g1(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType),
			(e.removeDefault = e.unwrap);
	});
	function k$(e, t) {
		return new w$({
			type: "default",
			innerType: e,
			get defaultValue() {
				return typeof t == "function" ? t() : Wd(t);
			},
		});
	}
	const _$ = $("ZodPrefault", (e, t) => {
		AS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => m1(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function S$(e, t) {
		return new _$({
			type: "prefault",
			innerType: e,
			get defaultValue() {
				return typeof t == "function" ? t() : Wd(t);
			},
		});
	}
	const Pf = $("ZodNonOptional", (e, t) => {
		RS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => h1(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType);
	});
	function x$(e, t) {
		return new Pf({ type: "nonoptional", innerType: e, ...V(t) });
	}
	const $$ = $("ZodCatch", (e, t) => {
		PS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => y1(e, r, n, o)),
			(e.unwrap = () => e._zod.def.innerType),
			(e.removeCatch = e.unwrap);
	});
	function C$(e, t) {
		return new $$({
			type: "catch",
			innerType: e,
			catchValue: typeof t == "function" ? t : bk(t),
		});
	}
	const yl = $("ZodPipe", (e, t) => {
		Pp.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => v1(e, r, n, o)),
			(e.in = t.in),
			(e.out = t.out);
	});
	function Of(e, t) {
		return new yl({ type: "pipe", in: e, out: t });
	}
	const Mf = $("ZodCodec", (e, t) => {
		yl.init(e, t), Op.init(e, t);
	});
	function I$(e, t, r) {
		return new Mf({
			type: "pipe",
			in: e,
			out: t,
			transform: r.decode,
			reverseTransform: r.encode,
		});
	}
	const z$ = $("ZodPreprocess", (e, t) => {
			yl.init(e, t), OS.init(e, t);
		}),
		T$ = $("ZodReadonly", (e, t) => {
			MS.init(e, t),
				me.init(e, t),
				(e._zod.processJSONSchema = (r, n, o) => b1(e, r, n, o)),
				(e.unwrap = () => e._zod.def.innerType);
		});
	function E$(e) {
		return new T$({ type: "readonly", innerType: e });
	}
	const A$ = $("ZodLazy", (e, t) => {
		LS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => w1(e, r, n, o)),
			(e.unwrap = () => e._zod.def.getter());
	});
	function R$(e) {
		return new A$({ type: "lazy", getter: e });
	}
	const P$ = $("ZodCustom", (e, t) => {
		NS.init(e, t),
			me.init(e, t),
			(e._zod.processJSONSchema = (r, n, o) => o1(e, r, n, o));
	});
	function O$(e, t = {}) {
		return Bx(P$, e, t);
	}
	function M$(e, t) {
		return Ux(e, t);
	}
	const tr = (...e) => Hx({ Codec: Mf, Boolean: fl, String: bf }, ...e);
	function Lf(e, t) {
		return new z$({ type: "pipe", in: Tf(e), out: t });
	}
	function Ee(e) {
		return vx(pl, e);
	}
	function Ne(e) {
		return kx(fl, e);
	}
	function Ae(e) {
		return Ix($f, e);
	}
	async function Sn(e, t = {}) {
		const r = (t == null ? void 0 : t.apiHost) ?? "https://ingest.skyra.no";
		return fetch(`${r}/response`, {
			method: "POST",
			body: JSON.stringify(e),
			headers: { "Content-Type": "application/json" },
		});
	}
	function L$(e, t = {}) {
		const r = (t == null ? void 0 : t.apiHost) ?? "https://ingest.skyra.no";
		fetch(`${r}/diagnostics`, {
			method: "POST",
			body: JSON.stringify(e),
			headers: { "Content-Type": "application/json" },
			keepalive: !0,
		}).catch(() => {});
	}
	function vl(e) {
		return typeof e == "boolean"
			? e
			: e === "false" || e === "0" || e === "" || e === null
				? !1
				: !!e;
	}
	const Pr = X(["Draft", "Published", "Paused", "Archived", "Deleted"]);
	X(["Published", "Archived"]);
	const N$ = X(["Draft", "Published", "Paused", "Archived"]);
	C({ id: D(), status: Pr });
	const lt = C({ id: D() }),
		is = C({ id: D(), name: m().optional() }),
		xn = C({ id: m(), name: m(), native: m() }),
		D$ = C({ id: D(), code: m().optional(), name: m().optional() });
	function He(e, t) {
		const n = Object.fromEntries((t ?? []).map((i) => [i, m().nullish()])),
			o = D$.extend({ ...e, ...n });
		return F(o).optional().nullable().default([]);
	}
	const j$ = m().meta({ title: "Email label" }),
		B$ = m().meta({
			title: "Email placeholder",
			description:
				"The placeholder to show in the input field before user writes anything",
		}),
		_e = ke([j(), m()]).optional().transform(vl),
		Nf = X([
			"LikertScaleThree",
			"LikertScaleFive",
			"LikertScaleSix",
			"LikertScaleSeven",
		]),
		Df = X([
			"Average",
			"Median",
			"Mode",
			"PositivePercentage",
			"NegativePercentage",
		]),
		jf = C({
			id: D(),
			label: m(),
			value: Ee(),
			emoji: xn.optional().nullable().default(null),
			tr: He({}, ["@label"]),
		}),
		Bf = C({
			id: D(),
			name: m(),
			type: Nf,
			aggregationMethod: Df,
			status: Pr.optional(),
			description: m().optional().nullable(),
			likertItems: F(jf),
			defaultCardTitle: m().optional().nullable(),
			defaultLanguage: C({ id: D(), code: m(), name: m() })
				.optional()
				.nullable(),
			showInDashboard: j().or(m()).optional().transform(vl),
		}),
		U$ = Bf.omit({
			name: !0,
			status: !0,
			description: !0,
			defaultCardTitle: !0,
		});
	C({
		name: m(),
		type: Nf,
		status: Pr.optional(),
		description: m().optional().nullable(),
		aggregationMethod: Df.optional().nullable().default("Average"),
		likertItems: F(jf.omit({ id: !0, tr: !0 })),
		defaultCardTitle: m().optional().nullable(),
		showInDashboard: j().or(m()).optional().transform(vl),
	});
	const F$ = He({ "@errMessage": m().nullish() }, []),
		Uf = Te(m(), m()).optional(),
		Ff = ke([j(), m()]).transform((e) =>
			typeof e == "boolean" ? e : e === "true" || e === "1",
		),
		bl = C({
			id: D(),
			type: m(),
			name: m(),
			errMessage: m(),
			negate: j(),
			enabled: j().nullish(),
			tr: F$,
		}),
		Hf = bl.extend({
			name: m(),
			description: m(),
			applyToAllInputCards: j(),
			enabled: j(),
			isOrgSpecific: j(),
			createdAt: Ae(),
			updatedAt: Ae().nullable(),
			cardCount: te(),
			cards: F(
				C({
					id: D(),
					name: m(),
					survey: C({ id: D(), name: m(), slug: m() }).nullable(),
				}),
			),
		}),
		H$ = C({
			id: D(),
			name: m(),
			description: m().optional(),
			errMessage: m(),
			negate: Ne(),
			applyToAllInputCards: Ff.optional().default(!1),
			translations: Uf,
		});
	C({
		type: B("OrgValidationRegex"),
		name: m(),
		description: m().optional(),
		errMessage: m(),
		negate: Ne(),
		applyToAllInputCards: Ff.optional().default(!1),
		regex: m(),
		translations: Uf,
	});
	const V$ = bl.extend({ regex: m().nullable(), type: B("ValidationRegex") }),
		Z$ = bl.extend({ regex: m().nullable(), type: B("OrgValidationRegex") }),
		q$ = Dt("type", [V$, Z$]),
		W$ = Hf.extend({ regex: m().nullable(), type: B("ValidationRegex") }),
		K$ = Hf.extend({ regex: m().nullable(), type: B("OrgValidationRegex") }),
		J$ = Dt("type", [W$, K$]);
	H$.extend({
		regex: m(),
		type: B("OrgValidationRegex"),
		enabled: Ne().optional(),
	});
	const G$ = X(["Include", "Exclude"]),
		Vf = X(["and", "or"]),
		Y$ = X(["string", "number"]),
		X$ = X([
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
		Q$ = new Set([
			"greaterThan",
			"greaterThanOrEqual",
			"lessThan",
			"lessThanOrEqual",
		]),
		eC = new Set([
			"equals",
			"notEquals",
			"contains",
			"greaterThan",
			"greaterThanOrEqual",
			"lessThan",
			"lessThanOrEqual",
		]),
		tC = C({
			traitId: D(),
			traitSlug: m().min(1),
			valueType: Y$,
			operator: X$,
			values: F(m()),
		}).superRefine((e, t) => {
			if (
				(e.valueType === "string" &&
					Q$.has(e.operator) &&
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
					: eC.has(e.operator) &&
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
		rC = Lf((e) => {
			if (typeof e != "string") return e;
			try {
				return JSON.parse(e);
			} catch {
				return e;
			}
		}, F(tC)),
		Zf = C({
			desktop: j()
				.nullish()
				.transform((e) => e ?? !0),
			mobile: j()
				.nullish()
				.transform((e) => e ?? !0),
			tablet: j()
				.nullish()
				.transform((e) => e ?? !0),
			languages: F(m())
				.nullish()
				.transform((e) => e ?? []),
			locales: F(m())
				.nullish()
				.transform((e) => e ?? []),
			traitConditions: rC.optional().default([]),
		}),
		qf = Zf.extend({ id: D(), type: G$ }),
		wl = X([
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
		]),
		nC =
			/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/i;
	function oC(e) {
		return typeof e == "string" && nC.test(e);
	}
	const Wf = X(["Viewer", "Curator", "Editor", "Admin"]);
	X(["Viewer", "Admin"]),
		C({
			id: D(),
			name: m().optional().nullable(),
			image: m().optional().nullable(),
		});
	const kl = C({
			id: D(),
			name: m().optional().nullable(),
			email: kf(),
			image: m().optional().nullable(),
			superAdmin: j().optional().nullable(),
		}),
		iC = X(["Minimal", "Regular", "Large"]),
		sC = Pr.or(B("Paused")),
		Kf = Date.parse("2026-01-27T14:29:10Z");
	function aC({ optionsLayout: e, createdAt: t, updatedAt: r }) {
		if (e !== "vertical" || !t) return e;
		const n = r ?? t;
		return t.getTime() < Kf && n.getTime() < Kf ? "horizontal" : e;
	}
	const Jf = C({
		id: D(),
		errMessage: m().optional().nullable(),
		validation: q$,
		tr: He({ "@errMessage": m().nullish() }, []).optional().nullable(),
	});
	C({
		id: D(),
		errMessage: m().optional().nullable(),
		validation: J$,
		tr: He({ "@errMessage": m().nullish() }, []).optional().nullable(),
	});
	const lC = ke([m(), te(), j(), o$()]),
		_l = R$(() => ke([lC, F(_l), Te(m(), _l)])),
		Gf = _l
			.optional()
			.nullable()
			.transform((e) => (typeof e == "string" ? JSON.parse(e) : e));
	C({ id: D(), errMessage: m().optional().nullable(), cardId: D() }),
		Jf.extend({ card: lt, validation: lt }).omit({ id: !0 });
	function jt(e) {
		return typeof e == "string" && e.length === 0 ? null : e;
	}
	const uC = Zf.extend({
			id: D().optional(),
			card: lt,
			type: X(["Include", "Exclude"]),
			segmentValues: F(is),
			tasks: F(is),
			taskSourceCards: F(
				C({ id: D(), name: m().optional(), selectedTaskIds: F(D()) }),
			).optional(),
			multiSelectItems: F(is).optional().default([]),
			singleSelectItems: F(is).optional().default([]),
			likertSourceCards: F(
				C({ id: D(), name: m().optional(), selectedItemIds: F(D()) }),
			)
				.optional()
				.default([]),
			completion: j().optional().nullable(),
			recruited: j().optional().nullable(),
		}),
		cC = X(["and", "or"]),
		Co = {
			"@name": m().nullish(),
			"@body": m().nullish(),
			"@bodyHtml": m().nullish(),
			"@bodyJson": Gf,
			"@textNext": m().nullish(),
			"@textPrev": m().nullish(),
			"@textClose": m().nullish(),
			"@textHide": m().nullish(),
			"@textMinimized": m().nullish(),
			"@textReplyLater": m().nullish(),
		},
		Sl = He(Co, []),
		pt = C({
			id: D(),
			revision: Ee().default(0),
			name: m().min(3, "Heading must be at least 3 characters"),
			icon: m().optional().nullable(),
			order: Ee(),
			textNext: m().optional().nullable().transform(jt),
			textPrev: m().optional().nullable().transform(jt),
			textHide: m().optional().nullable().transform(jt),
			textMinimized: m().optional().nullable().transform(jt),
			textReplyLater: m().optional().nullable().transform(jt),
			textClose: m().optional().nullable().transform(jt),
			tr: Sl.optional().nullable(),
			field: ke([m(), C({ id: D() })])
				.optional()
				.nullable()
				.transform((e) =>
					typeof e == "string" ? (oC(e) ? e : null) : e == null ? void 0 : e.id,
				),
			page: lt.optional().nullable(),
			createdAt: Ae().optional(),
			createdBy: kl.optional().nullable(),
			updatedAt: Ae().optional().nullable(),
			updatedBy: kl.optional().nullable(),
			firstResponse: Ae().optional().nullish(),
			lastResponse: Ae().optional().nullish(),
			status: sC,
			statusSetAt: Ae().optional().nullable(),
			statusSetBy: kl.optional().nullable(),
			body: m().optional().nullable(),
			bodyHtml: m().optional().nullable(),
			bodyJson: Gf,
			type: m(),
			size: iC.optional(),
			description: m().optional().nullable(),
			optionsLayout: X(["vertical", "horizontal"])
				.optional()
				.nullable()
				.transform((e) => e ?? "vertical"),
			ruleMode: cC.optional().default("and"),
			rules: F(uC).optional().default([]),
			validations: F(Jf).optional().default([]),
			isRequired: Ne()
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
	}).extend({ status: Pr.optional().nullable() });
	const dC = C({
			id: D(),
			name: m(),
			tr: He({ "@name": m().nullish(), "@description": m().nullish() }, [])
				.optional()
				.nullable(),
		}),
		pC = He({ "@label": m().nullish() }, []),
		Yf = C({
			id: D().optional(),
			label: m().optional().nullable().transform(jt),
			labelIsInherited: j().optional(),
			order: Ee(),
			orderLocked: _e.default(!1),
			task: ke([dC, lt]),
			tr: pC.optional().nullable(),
		}),
		fC = pt.extend({
			type: B("TopTaskCard"),
			TopTaskCard: C({
				tr: Sl,
				randomize: Ne().optional().default(!1),
				taskItems: ke([
					F(Yf),
					Te(m(), Yf).transform((e) => Object.values(e)),
				]).nullable(),
			}),
		}),
		hC = pt.extend({
			type: B("LikertCard"),
			LikertCard: C({
				tr: Sl,
				likertScale: ke([Bf, U$]),
				showEmoji: _e.default(!1),
			}),
		}),
		gC = pt.extend({ type: B("MessageCard") }),
		mC = pt.extend({
			type: B("CompletionCard"),
			CompletionCard: C({
				tr: He(Co, ["@positive", "@negative"]),
				positive: m()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was completed" }),
				negative: m()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was failed" }),
			}),
		}),
		yC = pt.extend({
			type: B("FindabilityCard"),
			FindabilityCard: C({
				tr: He(Co, ["@positive", "@negative"]),
				positive: m()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was completed" }),
				negative: m()
					.optional()
					.nullable()
					.meta({ description: "Text on button to signal task was failed" }),
			}),
		}),
		vC = pt.extend({
			type: B("InputCard"),
			InputCard: C({
				label: m().nullable().optional(),
				placeholder: m()
					.optional()
					.meta({
						description: "Dimmed text in the input field before user writes",
					}),
				maxLength: Ee()
					.optional()
					.nullable()
					.overwrite((e) => (!e || e <= 0 ? null : e))
					.meta({ description: "Maximum number of characters allowed" }),
				minLength: Ee()
					.optional()
					.nullable()
					.default(0)
					.meta({ description: "Minimum number of characters allowed" }),
				multiline: _e.meta({ description: "Allow multiline text input" }),
				tr: He(Co, ["@label", "@placeholder"]),
			}),
		}),
		bC = pt.extend({
			type: B("RecruitmentCard"),
			RecruitmentCard: C({
				maxLeads: Lf(
					(e) => (e === "" ? null : e),
					Ee().int().positive().optional().nullable(),
				),
				email: _e.nullable(),
				email_label: j$.optional().nullable(),
				email_placeholder: B$.optional().nullable(),
				phone: _e.nullable(),
				phone_label: m().optional().nullable(),
				phone_placeholder: m().optional().nullable(),
				nameEnable: _e.nullable(),
				nameLabel: m().optional().nullable(),
				namePlaceholder: m().optional().nullable(),
				consentEnable: _e.nullable(),
				consentTermsUrl: m().optional().nullable(),
				consentTermsTitle: m().optional().nullable(),
				consentTermsText: m().optional().nullable(),
				consentTermsLabel: m().optional().nullable(),
				autoEmail: Ne().default(!0),
				relatedCards: F(C({ id: D(), name: m(), type: m() }))
					.optional()
					.default([]),
				tr: He(Co, [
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
		wC = C({
			id: D(),
			name: m(),
			tr: He({ name: m().nullish(), description: m().nullish() }, [])
				.optional()
				.nullable(),
		}),
		kC = C({
			id: D(),
			name: m(),
			tr: He({ "@name": m().nullish(), "@description": m().nullish() }, [])
				.optional()
				.nullable(),
		}),
		Xf = C({
			id: D().optional(),
			name: m().optional(),
			label: m().optional().nullable().transform(jt),
			labelIsInherited: j().optional(),
			tr: He({ "@label": m().nullish() }, []),
			order: Ee(),
			orderLocked: _e.default(!1),
			value: ke([kC, lt]),
		}),
		_C = pt.extend({
			type: B("SegmentCard"),
			SegmentCard: C({
				randomize: Ne().optional().nullable().default(!1),
				segment: ke([wC, lt]),
				items: ke([F(Xf), Te(m(), Xf).transform((e) => Object.values(e))]),
			}),
		}),
		Qf = C({
			id: D(),
			createdAt: Ae().default(() => new Date()),
			label: m(),
			order: Ee(),
			orderLocked: _e.default(!1),
			tr: He({ "@label": m().nullish() }, []).optional().nullable(),
		}),
		eh = ke([F(Qf), Te(m(), Qf).transform((e) => Object.values(e))]),
		SC = pt.extend({
			type: B("SingleSelectCard"),
			SingleSelectCard: C({
				randomize: Ne().optional().nullable().default(!1),
				selectItems: eh,
			}),
		}),
		xC = pt.extend({
			type: B("MultiSelectCard"),
			MultiSelectCard: C({
				randomize: Ne().optional().nullable().default(!1),
				min: ke([te(), m()])
					.optional()
					.nullable()
					.transform((e) => {
						if (typeof e > "u" || e === null) return null;
						if (typeof e == "number") return Math.max(0, e);
						const t = Number.parseInt(e, 10);
						return isNaN(t) ? null : Math.max(0, t);
					}),
				max: ke([te(), m()])
					.optional()
					.nullable()
					.transform((e) => {
						if (typeof e > "u" || e === null) return null;
						if (typeof e == "number") return Math.max(1, e);
						const t = Number.parseInt(e, 10);
						return isNaN(t) ? null : Math.max(1, t);
					}),
				selectItems: eh,
			}),
		});
	C({
		id: D(),
		name: m(),
		label: m().optional().nullable().transform(jt),
		orderLocked: _e.default(!1),
		card: C({ id: D() }),
		value: C({ id: D() }),
	});
	const th = ke([
			bC.transform((e) => ({ ...e, ...e.RecruitmentCard })),
			fC.transform((e) => ({ ...e, ...e.TopTaskCard })),
			gC,
			mC.transform((e) => ({
				...e,
				...e.CompletionCard,
				optionsLayout: aC(e),
			})),
			yC.transform((e) => ({ ...e, ...e.FindabilityCard })),
			vC.transform((e) => ({ ...e, ...e.InputCard })),
			_C.transform((e) => ({ ...e, ...e.SegmentCard })),
			xC.transform((e) => ({ ...e, ...e.MultiSelectCard })),
			SC.transform((e) => ({ ...e, ...e.SingleSelectCard })),
			hC.transform((e) => ({ ...e, ...e.LikertCard })),
		]),
		$C = /^[0-9a-fA-F]{3}$/,
		CC = /^[0-9a-fA-F]{6}$/,
		rh = (e, t, r) => Math.min(r, Math.max(t, e));
	function IC(e) {
		const t = e.trim();
		if (!t.startsWith("#")) return null;
		const r = t.slice(1);
		return $C.test(r)
			? `#${r
					.split("")
					.map((n) => `${n}${n}`)
					.join("")}`.toLowerCase()
			: CC.test(r)
				? `#${r.toLowerCase()}`
				: null;
	}
	function zC(e) {
		const t = e.map((r) => ({
			color: IC(r.color) ?? "#000000",
			alpha: rh(r.alpha, 0, 1),
			position: rh(r.position, 0, 100),
		}));
		return t.length < 2
			? [
					{ color: "#1d4ed8", alpha: 1, position: 0 },
					{ color: "#7c3aed", alpha: 1, position: 100 },
				]
			: t.sort((r, n) => r.position - n.position);
	}
	function TC() {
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
	function rr(e, t) {
		return { ...TC(), ...e, stops: zC(t) };
	}
	rr({ type: "linear", angle: 180 }, [
		{ color: "#f8fafc", alpha: 1, position: 0 },
		{ color: "#e2e8f0", alpha: 1, position: 100 },
	]),
		rr({ type: "linear", angle: 125 }, [
			{ color: "#0ea5e9", alpha: 0.25, position: 0 },
			{ color: "#22c55e", alpha: 0.22, position: 45 },
			{ color: "#a855f7", alpha: 0.24, position: 100 },
		]),
		rr(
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
		rr({ type: "conic", conicFrom: 120 }, [
			{ color: "#1d4ed8", alpha: 0.3, position: 0 },
			{ color: "#0ea5e9", alpha: 0.22, position: 40 },
			{ color: "#7c3aed", alpha: 0.28, position: 100 },
		]),
		rr({ type: "linear", repeating: !0, angle: 135 }, [
			{ color: "#0f172a", alpha: 0.06, position: 0 },
			{ color: "#0f172a", alpha: 0.06, position: 8 },
			{ color: "#ffffff", alpha: 0, position: 8 },
			{ color: "#ffffff", alpha: 0, position: 16 },
		]),
		rr({ type: "linear", angle: 160 }, [
			{ color: "#7c2d12", alpha: 0.32, position: 0 },
			{ color: "#ea580c", alpha: 0.28, position: 42 },
			{ color: "#fde68a", alpha: 0.22, position: 100 },
		]),
		rr({ type: "conic", conicFrom: 210 }, [
			{ color: "#082f49", alpha: 0.34, position: 0 },
			{ color: "#155e75", alpha: 0.3, position: 34 },
			{ color: "#67e8f9", alpha: 0.18, position: 72 },
			{ color: "#0f172a", alpha: 0.3, position: 100 },
		]),
		rr(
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
	const xl = [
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
		Or = [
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
		Mr = [
			"minimizedBgColor",
			"minimizedTextColor",
			"minimizedBorderColor",
			"minimizedShadow",
		],
		Lr = ["shadowSm", "shadowMd", "shadowLg"],
		ss = [
			"borderStyle",
			"borderWidth",
			"radiusSm",
			"radiusMd",
			"radiusLg",
			"radiusPill",
		],
		as = ["focusRingStyle", "focusRingWidth", "focusRingOffset"];
	function Oe(e, t) {
		return `${e}${t[0].toUpperCase()}${t.slice(1)}`;
	}
	const EC = Or.map((e) => Oe("light", e)),
		AC = Or.map((e) => Oe("dark", e)),
		RC = Mr.map((e) => Oe("light", e)),
		PC = Mr.map((e) => Oe("dark", e)),
		OC = Lr.map((e) => Oe("light", e)),
		MC = Lr.map((e) => Oe("dark", e)),
		LC = [...EC, ...RC, ...OC],
		NC = [...AC, ...PC, ...MC],
		DC = [...LC, ...NC],
		jC = [
			["palette", Or],
			["minimized", Mr],
			["shadow", Lr],
			["border", ss],
			["focus", as],
		],
		BC = {
			minimizedBgColor: ["--skyra-minimized-bg"],
			minimizedTextColor: ["--skyra-minimized-text"],
			minimizedBorderColor: ["--skyra-minimized-border"],
			shadowMd: ["--skyra-shadow-md", "--skyra-shadow"],
		};
	function de(e, t, r, n, o, i) {
		var a;
		const s =
			((a = jC.find(([, l]) => l.includes(e))) == null ? void 0 : a[0]) ??
			"root";
		return {
			scope: ["palette", "minimized", "shadow"].includes(s)
				? "appearance"
				: "shared",
			storageGroup: s,
			cssVars: BC[e] ?? [
				`--skyra-${e.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}`,
			],
			elements: t,
			support: { fullPage: r, classicWidget: n, betaWidget: o, hostedApp: i },
		};
	}
	const Bt = {
		bgColor: de("bgColor", ["surface"], "used", "used", "used", "used"),
		textColor: de(
			"textColor",
			["heading", "body", "answer", "input"],
			"used",
			"used",
			"used",
			"used",
		),
		interfaceColor: de(
			"interfaceColor",
			["answer", "progressTrack"],
			"partial",
			"partial",
			"partial",
			"partial",
		),
		borderColor: de(
			"borderColor",
			["container", "answer", "input", "coverImage", "passwordGate"],
			"partial",
			"partial",
			"partial",
			"partial",
		),
		actionColor: de(
			"actionColor",
			["primaryButton", "selectedAnswer", "progressFill", "effects"],
			"used",
			"used",
			"used",
			"used",
		),
		actionTextColor: de(
			"actionTextColor",
			["primaryButton", "selectedAnswer"],
			"used",
			"used",
			"used",
			"used",
		),
		secondaryColor: de(
			"secondaryColor",
			["input", "secondarySurface", "effects"],
			"used",
			"used",
			"used",
			"used",
		),
		linkColor: de(
			"linkColor",
			["link", "effects"],
			"used",
			"used",
			"used",
			"used",
		),
		errorColor: de(
			"errorColor",
			["error", "input"],
			"used",
			"used",
			"used",
			"used",
		),
		warningColor: de(
			"warningColor",
			["warning"],
			"used",
			"used",
			"used",
			"used",
		),
		successColor: de(
			"successColor",
			[],
			"unused",
			"unused",
			"unused",
			"unused",
		),
		mutedTextColor: de(
			"mutedTextColor",
			["helperText"],
			"used",
			"used",
			"used",
			"used",
		),
		focusColor: de("focusColor", ["focus"], "used", "used", "used", "used"),
		minimizedBgColor: de(
			"minimizedBgColor",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		minimizedTextColor: de(
			"minimizedTextColor",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		minimizedBorderColor: de(
			"minimizedBorderColor",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		minimizedShadow: de(
			"minimizedShadow",
			["minimized"],
			"not-applicable",
			"used",
			"used",
			"used",
		),
		fontSize: de(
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
		fontBody: de(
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
		fontHeading: de("fontHeading", ["heading"], "used", "used", "used", "used"),
		borderStyle: de(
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
		borderWidth: de(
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
		radiusSm: de(
			"radiusSm",
			["minimized", "answer"],
			"partial",
			"used",
			"partial",
			"partial",
		),
		radiusMd: de(
			"radiusMd",
			["answer", "selectedAnswer", "primaryButton", "input"],
			"used",
			"used",
			"used",
			"used",
		),
		radiusLg: de(
			"radiusLg",
			["container", "coverImage", "passwordGate"],
			"used",
			"used",
			"used",
			"used",
		),
		radiusPill: de(
			"radiusPill",
			["pillControl"],
			"unused",
			"partial",
			"unused",
			"partial",
		),
		focusRingStyle: de(
			"focusRingStyle",
			["focus"],
			"used",
			"used",
			"used",
			"used",
		),
		focusRingWidth: de(
			"focusRingWidth",
			["focus"],
			"used",
			"used",
			"used",
			"used",
		),
		focusRingOffset: de(
			"focusRingOffset",
			["focus"],
			"used",
			"used",
			"used",
			"used",
		),
		shadowSm: de("shadowSm", ["primaryButton"], "used", "used", "used", "used"),
		shadowMd: de(
			"shadowMd",
			["container", "passwordGate"],
			"used",
			"used",
			"used",
			"used",
		),
		shadowLg: de("shadowLg", [], "unused", "unused", "unused", "unused"),
	};
	function UC(e, t) {
		return Bt[e].scope === "appearance" ? Oe(t, e) : e;
	}
	function FC(e) {
		const t = Object.values(Bt[e].support).filter(
			(r) => r !== "not-applicable",
		);
		return t.every((r) => r === "unused")
			? "unused"
			: t.every((r) => r === "used")
				? "used"
				: "partial";
	}
	const nh = ["fontSize", "fontBody", "fontHeading", ...ss, ...as],
		ls = [...Or, ...Mr, ...Lr, ...nh],
		HC = {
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
		VC = Object.fromEntries(
			ls.map((e) => [e, { ...HC[e], ...Bt[e], status: FC(e) }]),
		);
	function $l(e) {
		return VC[e];
	}
	function nr(e) {
		if (typeof e != "string") return;
		const t = e.trim();
		return t && t.toLowerCase() !== "inherit" ? t : void 0;
	}
	function oh(e) {
		if (!e || typeof e != "object" || Array.isArray(e)) return {};
		const t = e,
			r = {};
		for (const [n, o] of Object.entries(t)) {
			const i = nr(o);
			i !== void 0 && (r[n] = i);
		}
		for (const n of ls) {
			if (Bt[n].scope !== "shared") continue;
			const o = Oe("light", n),
				i = Oe("dark", n),
				s = Object.hasOwn(t, n) ? nr(t[n]) : (nr(t[o]) ?? nr(t[i]));
			delete r[o], delete r[i], s === void 0 ? delete r[n] : (r[n] = s);
		}
		return r;
	}
	function us(e, t, r) {
		const n = e[t];
		return n && typeof n == "object" && !Array.isArray(n) ? nr(n[r]) : void 0;
	}
	function ih(e) {
		const { storageGroup: t } = Bt[e];
		return t === "minimized" ? "Minimized" : t === "shadow" ? "Shadow" : "";
	}
	function ZC(e) {
		const t = xl[0] ?? {};
		return us(t, `dark${ih(e)}`, e);
	}
	function qC(e) {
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
		for (const i of ls) {
			const { scope: s, storageGroup: a } = Bt[i];
			if (s === "shared") {
				const c =
					r && (a === "border" || a === "focus") ? us(e, a, i) : nr(e[i]);
				c !== void 0 && (t[i] = c);
				continue;
			}
			const l = ih(i),
				u = r ? us(e, `light${l}`, i) : nr(e[Oe("light", i)]),
				d =
					(r ? us(e, `dark${l}`, i) : nr(e[Oe("dark", i)])) ??
					(u === void 0 ? void 0 : ZC(i));
			u !== void 0 && (t[Oe("light", i)] = u),
				d !== void 0 && (t[Oe("dark", i)] = d);
		}
		const n = t.fontBody ?? t.fontHeading,
			o = t.fontHeading ?? t.fontBody;
		return n && (t.fontBody = n), o && (t.fontHeading = o), t;
	}
	function sh(e, t) {
		return Object.fromEntries(ls.map((r) => [r, e[UC(r, t)]]));
	}
	function ah(e) {
		const t = qC(e);
		return { light: sh(t, "light"), dark: sh(t, "dark") };
	}
	const $n = [...Or, ...nh, ...Lr, ...Mr].flatMap((e) =>
		Bt[e].cssVars.map((t) => ({ key: e, cssVar: t })),
	);
	function cs(e, t, r = !0) {
		if (!t) return null;
		const n = [];
		for (const { key: o, cssVar: i } of $n) {
			const s = t[o];
			typeof s != "string" ||
				!s ||
				(n.push(`${i}: ${s};`), r && n.push(`${Cl(i)}: var(${i});`));
		}
		return n.length === 0
			? null
			: (r && $n.some(({ key: o }) => GC(o) && t[o]) && n.push(...Il),
				r && t.bgColor && n.push(dh(t.bgColor)),
				r && $n.some(({ key: o }) => YC(o) && t[o]) && n.push(ch),
				`${e} {
  ${n.join(`
  `)}
}`);
	}
	function WC(e) {
		return ah(e);
	}
	function lh(e) {
		return KC(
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
	function uh(e, t) {
		const { themeMode: r, selector: n = ":host", authored: o = !0 } = t ?? {},
			{ light: i, dark: s } = WC(e),
			a = cs(n, i, o),
			l = cs(n, s, o);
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
	function KC(e, t) {
		const { themeMode: r, selector: n = ":host", authored: o = !0 } = t ?? {},
			{ light: i, dark: s } = ah(e),
			a = cs(n, i, o),
			l = cs(n, s, o);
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
	const JC = /[;{}<>]/;
	function Cl(e) {
		return e.replace("--skyra-", "--skyra-authored-");
	}
	const Il = [
			"--skyra-authored-focus-outline: var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-focus-color, var(--skyra-action-color));",
			"--skyra-authored-focus-shadow: none;",
		],
		ch =
			"--skyra-authored-container-border: var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-border-color, currentColor);";
	function dh(e) {
		return `--skyra-authored-inline-padding: ${e.trim().toLowerCase() === "transparent" ? "0px" : "24px"};`;
	}
	[
		...new Set([
			...$n.map(({ cssVar: e }) => Cl(e)),
			...Il.map((e) => e.slice(0, e.indexOf(":"))),
			"--skyra-authored-inline-padding",
			"--skyra-authored-container-border",
		]),
	];
	function GC(e) {
		return e === "focusColor" || e.startsWith("focusRing");
	}
	function YC(e) {
		return e === "borderColor" || e === "borderStyle" || e === "borderWidth";
	}
	function ph(e) {
		const t = e.find((n) => n.startsWith("--skyra-bg-color: ")),
			r = e.map((n) => n.slice(0, n.indexOf(":")));
		e.push(...r.map((n) => `${Cl(n)}: var(${n});`)),
			r.some((n) => n.startsWith("--skyra-focus-")) && e.push(...Il),
			t && e.push(dh(t.slice(18, -1))),
			r.some((n) => /^--skyra-border-(color|style|width)$/.test(n)) &&
				e.push(ch);
	}
	function zl(e) {
		if (!e) return "";
		const t = e.trim();
		return JC.test(t) ? "" : t;
	}
	const XC = $n
		.filter(({ key: e }) => Bt[e].scope === "shared")
		.map(({ key: e, cssVar: t }) => ({ overrideKey: e, cssVar: t }));
	function QC(e, t) {
		const r = [],
			n = [];
		for (const o of $n)
			Bt[o.key].scope === "appearance" && eI(e, o.key, o.cssVar, r, n);
		for (const { overrideKey: o, cssVar: i } of XC) {
			const s = zl(e[o]);
			s && (r.push(`${i}: ${s};`), n.push(`${i}: ${s};`));
		}
		return t && (ph(r), ph(n)), { lightVars: r, darkVars: n };
	}
	function eI(e, t, r, n, o) {
		const i = zl(e[Oe("light", t)]);
		i && n.push(`${r}: ${i};`);
		const s = zl(e[Oe("dark", t)]);
		s && o.push(`${r}: ${s};`);
	}
	function tI(e, t, r, n) {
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
	function fh(e, t) {
		if (!e) return null;
		const { themeMode: r, selector: n = ":root", authored: o = !0 } = t ?? {},
			i = oh(e),
			{ lightVars: s, darkVars: a } = QC(i, o);
		return tI(n, s, a, r);
	}
	const Cn = {};
	for (const e of Or)
		(Cn[Oe("light", e)] = { group: "light", field: e }),
			(Cn[Oe("dark", e)] = { group: "dark", field: e });
	for (const e of Mr)
		(Cn[Oe("light", e)] = { group: "lightMinimized", field: e }),
			(Cn[Oe("dark", e)] = { group: "darkMinimized", field: e });
	for (const e of Lr)
		(Cn[Oe("light", e)] = { group: "lightShadow", field: e }),
			(Cn[Oe("dark", e)] = { group: "darkShadow", field: e });
	const rI = Up();
	function nt(e) {
		const t = $l(e);
		return m()
			.nullable()
			.optional()
			.register(rI, t)
			.meta({ title: t.label, description: t.helpText });
	}
	function Io(e) {
		const t = Object.fromEntries(e.map((r) => [r, nt(r)]));
		return C(t);
	}
	const nI = ss,
		oI = as,
		iI = Lr,
		ut = ["fontSize", "fontBody", "fontHeading"];
	function sI(e) {
		return typeof e == "boolean"
			? e
			: e === "false" || e === "0" || e === "" || e === null
				? !1
				: !!e;
	}
	const Tl = ke([j(), m()]).optional().transform(sI),
		In = X(["Auto", "Light", "Dark"]),
		zn = Io(Or),
		Tn = Io(Mr),
		El = Io(nI),
		Al = Io(oI),
		En = Io(iI),
		hh = C({
			name: m().min(1).max(120),
			slug: m().min(1).max(120),
			description: m().max(4e3).nullable().optional(),
			archived: Tl.optional(),
			sourceId: m().max(200).nullable().optional(),
			sourceVersion: m().max(64).nullable().optional(),
			installedFrom: m().max(32).nullable().optional(),
			fontSize: nt(ut[0]),
			fontBody: nt(ut[1]),
			fontHeading: nt(ut[2]),
			border: El.partial().optional(),
			focus: Al.partial().optional(),
			lightShadow: En.partial().optional(),
			darkShadow: En.partial().optional(),
			light: zn.partial().optional(),
			dark: zn.partial().optional(),
			lightMinimized: Tn.partial().optional(),
			darkMinimized: Tn.partial().optional(),
		});
	hh.extend({
		slug: m().min(1).max(120).optional(),
		archived: Tl.optional().default(!1),
		installedFrom: X(["catalog", "import", "manual"]).nullable().optional(),
	}),
		hh
			.partial()
			.extend({
				id: m().uuid().optional(),
				archived: Tl.optional(),
				installedFrom: X(["catalog", "import", "manual"]).nullable().optional(),
			}),
		C({
			id: m().min(1).max(200),
			version: m().min(1).max(64),
			name: m().min(1).max(120),
			slug: m().min(1).max(120),
			description: m().max(4e3).nullable().optional(),
			tags: F(m().min(1).max(40)).max(30).optional(),
			fontSize: nt(ut[0]),
			fontBody: nt(ut[1]),
			fontHeading: nt(ut[2]),
			border: El.partial().optional(),
			focus: Al.partial().optional(),
			lightShadow: En.partial().optional(),
			darkShadow: En.partial().optional(),
			light: zn.partial().optional(),
			dark: zn.partial().optional(),
			lightMinimized: Tn.partial().optional(),
			darkMinimized: Tn.partial().optional(),
		});
	const aI = C({
			id: m().uuid(),
			name: m(),
			slug: m(),
			description: m().nullable().optional(),
			archived: j().optional(),
			sourceId: m().nullable().optional(),
			sourceVersion: m().nullable().optional(),
			installedFrom: m().nullable().optional(),
			fontSize: nt(ut[0]),
			fontBody: nt(ut[1]),
			fontHeading: nt(ut[2]),
			border: El.partial().optional(),
			focus: Al.partial().optional(),
			lightShadow: En.partial().optional(),
			darkShadow: En.partial().optional(),
			light: zn.partial().optional(),
			dark: zn.partial().optional(),
			lightMinimized: Tn.partial().optional(),
			darkMinimized: Tn.partial().optional(),
		}),
		lI = Object.fromEntries(DC.map((e) => [e, m().nullable().optional()])),
		uI = Object.fromEntries(
			[...ss, ...as].map((e) => [e, m().nullable().optional()]),
		),
		cI = C({
			id: m().uuid(),
			name: m(),
			slug: m(),
			description: m().nullable().optional(),
			archived: j().optional(),
			sourceId: m().nullable().optional(),
			sourceVersion: m().nullable().optional(),
			installedFrom: m().nullable().optional(),
			fontSize: nt(ut[0]),
			fontBody: nt(ut[1]),
			fontHeading: nt(ut[2]),
			...uI,
			...lI,
		}),
		zo = Te(m(), m()).transform(oh).nullable().optional();
	function Re(e, t, r, n, o, i = $l(t[0]).label) {
		const s = t.map($l),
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
	const dI = [
		Re("background", ["bgColor"], "fill", "surfaces", [
			"background",
			"fill",
			"gradient",
		]),
		Re("text", ["textColor"], "color", "content", ["foreground", "copy"]),
		Re("mutedText", ["mutedTextColor"], "color", "content", [
			"helper",
			"hint",
			"de-emphasized",
		]),
		Re(
			"font",
			["fontSize", "fontBody", "fontHeading"],
			"font",
			"content",
			["typeface", "typography", "size"],
			"Font",
		),
		Re("action", ["actionColor"], "color", "interaction", [
			"accent",
			"button",
			"selected",
			"progress",
		]),
		Re("actionText", ["actionTextColor"], "color", "interaction", [
			"button label",
			"selected text",
			"checkmark",
		]),
		Re("link", ["linkColor"], "color", "content", ["anchor", "hyperlink"]),
		Re("interface", ["interfaceColor"], "color", "interaction", [
			"interface",
			"neutral",
			"shading",
			"hover",
			"track",
		]),
		Re("secondary", ["secondaryColor"], "color", "surfaces", [
			"secondary",
			"input background",
			"content background",
			"effects",
		]),
		Re("error", ["errorColor"], "color", "feedback", ["validation", "invalid"]),
		Re("warning", ["warningColor"], "color", "feedback", ["limit", "caution"]),
		Re("radiusWidget", ["radiusLg"], "radius", "shape", [
			"widget",
			"container",
			"cover",
			"rounded",
		]),
		Re("radiusButtons", ["radiusMd"], "radius", "shape", [
			"buttons",
			"answers",
			"inputs",
			"rounded",
		]),
		Re("radiusMinimized", ["radiusSm"], "radius", "shape", [
			"minimized",
			"small controls",
			"rounded",
		]),
		Re(
			"border",
			["borderStyle", "borderWidth", "borderColor"],
			"border",
			"shape",
			["outline", "stroke", "thickness"],
			"Border",
		),
		Re(
			"focus",
			["focusRingStyle", "focusRingWidth", "focusRingOffset", "focusColor"],
			"focus",
			"feedback",
			["keyboard", "outline", "ring"],
			"Focus ring",
		),
		Re("shadow", ["shadowMd"], "shadow", "shape", [
			"elevation",
			"container glow",
		]),
		Re("buttonShadow", ["shadowSm"], "shadow", "shape", [
			"button glow",
			"small shadow",
		]),
		Re("minimizedBg", ["minimizedBgColor"], "color", "minimized", [
			"collapsed background",
		]),
		Re("minimizedText", ["minimizedTextColor"], "color", "minimized", [
			"collapsed text",
		]),
		Re("minimizedBorder", ["minimizedBorderColor"], "color", "minimized", [
			"collapsed outline",
		]),
		Re("minimizedShadow", ["minimizedShadow"], "shadow", "minimized", [
			"collapsed shadow",
			"collapsed glow",
		]),
	];
	new Map(dI.flatMap((e) => e.tokens.map((t) => [t, e])));
	const Rl = ke([aI, cI]),
		ds = X(["AllAtOnce", "OneAtATime"]),
		To = X(["Public", "InvitationOnly", "Password"]),
		pI = X(["Visible", "Hidden", "Published"]).transform((e) =>
			e === "Published" ? "Visible" : e,
		),
		fI = X([
			"Pending",
			"Sent",
			"Opened",
			"Started",
			"Completed",
			"Bounced",
			"Expired",
		]),
		ps = X(["Bar", "Percentage", "Fraction", "None"]),
		or = X(["End", "Restart", "Redirect"]),
		ir = X([
			"below-title",
			"above-title",
			"split-left",
			"split-right",
			"split-top",
			"background",
		]),
		fs = X(["cover", "contain"]),
		Pl = C({
			imageLayout: ir.nullable().optional(),
			imageLayoutMobile: ir.nullable().optional(),
			imageBrightness: te().min(0).max(1).nullable().optional(),
			imageFit: fs.nullable().optional(),
		}),
		gh = X([
			"confetti",
			"fireworks",
			"emojis",
			"balloons",
			"sparkles",
			"snow",
			"bubbles",
			"stars",
		]),
		mh = X(["low", "medium", "high"]),
		yh = X(["burst", "continuous", "burst-then-ambient"]),
		vh = C({
			pageEffect: gh.nullable().optional(),
			pageEffectIntensity: mh.nullable().optional(),
			pageEffectBehavior: yh.nullable().optional(),
			pageEffectEmojis: F(m()).min(1).max(10).nullable().optional(),
		}),
		Xe = C({
			id: m().uuid(),
			key: m(),
			filename: m(),
			mimeType: m(),
			width: te().int().nullable().optional(),
			height: te().int().nullable().optional(),
			altText: m().nullable().optional(),
			focalX: te().min(0).max(1).nullable().optional(),
			focalY: te().min(0).max(1).nullable().optional(),
		})
			.nullable()
			.optional(),
		Qe = C({ id: m().uuid() }).nullable().optional();
	C({
		displayMode: ds.nullable().optional(),
		themeId: m().uuid().nullable().optional(),
		themeMode: In.nullable().optional(),
		showProgressBar: _e.nullable().optional(),
		progressBarStyle: ps.nullable().optional(),
		showQuestionNumbers: _e.nullable().optional(),
		allowBackNavigation: _e.nullable().optional(),
		completionBehavior: or.nullable().optional(),
		completionRedirectUrl: m().nullable().optional(),
		completionRedirectDelay: Ee().int().nullable().optional(),
		ogTitle: m().nullable().optional(),
		ogDescription: m().nullable().optional(),
		ogImage: Qe,
		logo: Qe,
		logoDark: Qe,
		headerImage: Qe,
		backgroundImage: Qe,
		favicon: Qe,
		...Pl.shape,
	});
	const hI = C({
			displayMode: ds.nullable().optional(),
			theme: X(["Light", "Dark"]).nullable().optional(),
			bgColor: m().nullable().optional(),
			textColor: m().nullable().optional(),
			interfaceColor: m().nullable().optional(),
			actionColor: m().nullable().optional(),
			actionTextColor: m().nullable().optional(),
			secondaryColor: m().nullable().optional(),
			linkColor: m().nullable().optional(),
			errorColor: m().nullable().optional(),
			warningColor: m().nullable().optional(),
			fontSize: m().nullable().optional(),
			fontBody: m().nullable().optional(),
			fontHeading: m().nullable().optional(),
			logo: Qe,
			logoDark: Qe,
			headerImage: Qe,
			backgroundImage: Qe,
			favicon: Qe,
			showProgressBar: _e.nullable().optional(),
			progressBarStyle: ps.nullable().optional(),
			showQuestionNumbers: _e.nullable().optional(),
			allowBackNavigation: _e.nullable().optional(),
			completionBehavior: or.nullable().optional(),
			completionRedirectUrl: m().nullable().optional(),
			completionRedirectDelay: Ee().int().nullable().optional(),
			ogTitle: m().nullable().optional(),
			ogDescription: m().nullable().optional(),
			ogImage: Qe,
		}),
		bh = C({
			id: m().uuid().optional(),
			displayMode: ds.nullable().optional(),
			theme: X(["Light", "Dark"]).nullable().optional(),
			bgColor: m().nullable().optional(),
			textColor: m().nullable().optional(),
			interfaceColor: m().nullable().optional(),
			actionColor: m().nullable().optional(),
			actionTextColor: m().nullable().optional(),
			secondaryColor: m().nullable().optional(),
			linkColor: m().nullable().optional(),
			errorColor: m().nullable().optional(),
			warningColor: m().nullable().optional(),
			fontSize: m().nullable().optional(),
			fontBody: m().nullable().optional(),
			fontHeading: m().nullable().optional(),
			logo: Xe,
			logoDark: Xe,
			headerImage: Xe,
			backgroundImage: Xe,
			favicon: Xe,
			showProgressBar: j().nullable().optional(),
			progressBarStyle: ps.nullable().optional(),
			showQuestionNumbers: j().nullable().optional(),
			allowBackNavigation: j().nullable().optional(),
			completionBehavior: or.nullable().optional(),
			completionRedirectUrl: m().nullable().optional(),
			completionRedirectDelay: te().int().nullable().optional(),
			ogTitle: m().nullable().optional(),
			ogDescription: m().nullable().optional(),
			ogImage: Xe,
		});
	C({
		themeId: m().uuid().nullable().optional(),
		themeMode: In.nullable().optional(),
		textNext: m().nullable().optional(),
		textPrev: m().nullable().optional(),
		headerImage: Qe,
		...Pl.shape,
		...vh.shape,
		themeOverrides: zo,
	});
	const gI = C({
			theme: Rl.nullable().optional(),
			themeMode: In.nullable().optional(),
			textNext: m().nullable().optional(),
			textPrev: m().nullable().optional(),
			headerImage: Xe,
			...Pl.shape,
			...vh.shape,
			themeOverrides: zo,
		}),
		mI = He(
			{
				"@title": m().nullish(),
				"@description": m().nullish(),
				"@textNext": m().nullish(),
				"@textPrev": m().nullish(),
			},
			[],
		),
		yI = C({
			id: m().uuid(),
			name: m(),
			title: m().nullable().optional(),
			description: m().nullable().optional(),
			tr: mI.optional().nullable(),
			order: te().int(),
			pageStatus: pI.nullable().optional(),
			presentation: gI.nullable().optional(),
			config: bh.nullable().optional(),
			theme: Rl.nullable().optional(),
			themeMode: In.nullable().optional(),
			textNext: m().nullable().optional(),
			textPrev: m().nullable().optional(),
			headerImage: Xe,
			imageLayout: ir.nullable().optional(),
			imageLayoutMobile: ir.nullable().optional(),
			imageBrightness: te().nullable().optional(),
			imageFit: fs.nullable().optional(),
			themeOverrides: zo,
			pageEffect: gh.nullable().optional(),
			pageEffectIntensity: mh.nullable().optional(),
			pageEffectBehavior: yh.nullable().optional(),
			pageEffectEmojis: F(m()).nullable().optional(),
		});
	C({
		id: m().uuid(),
		surveyId: m().uuid(),
		code: m(),
		email: m().email().nullable().optional(),
		phone: m().nullable().optional(),
		recipientName: m().nullable().optional(),
		status: fI.nullable().optional(),
		sentAt: Ae().nullable().optional(),
		openedAt: Ae().nullable().optional(),
		startedAt: Ae().nullable().optional(),
		completedAt: Ae().nullable().optional(),
		maxResponses: te().int().nullable().optional(),
		expiresAt: Ae().nullable().optional(),
		responseCount: te().int().nullable().optional(),
	});
	const vI = X([
			"Queued",
			"Running",
			"Done",
			"Failed",
			"Paused",
			"Cancelled",
			"Interrupted",
		]),
		bI = C({
			stage: X(["processing", "cleanup"]).optional(),
			orphanedUrlsDeleted: te().optional(),
		}),
		wI = C({
			checkpoint: C({
				lastProcessedCreatedAt: m(),
				lastProcessedId: m(),
				processed: te(),
			}).optional(),
		}),
		wh = (e) =>
			I$(m(), e, {
				decode: (t, r) => {
					try {
						return JSON.parse(t);
					} catch (n) {
						return (
							r.issues.push({
								code: "invalid_format",
								format: "json",
								input: t,
								message: n.message,
							}),
							Wa
						);
					}
				},
				encode: (t) => JSON.stringify(t),
			}),
		kI = wh(bI).optional().nullable(),
		_I = wh(wI).optional().nullable(),
		SI = lt.extend({
			name: m(),
			type: m(),
			pattern: m().nullable(),
			format: X(["Brackets", "Curly", "Colon", "Generic"])
				.optional()
				.nullable(),
			replacer: m().optional().nullable(),
			redactGroups: F(m()).optional().nullable(),
			globalMatch: j().optional().nullable(),
			segmentOnly: j().optional().nullable(),
		}),
		Eo = C({
			id: D(),
			type: m(),
			status: vI,
			organisation: lt.extend({ slug: m().optional() }),
			createdBy: lt.optional(),
			createdAt: Ae(),
			startedAt: Ae().optional().nullable(),
			updatedAt: Ae().optional().nullable(),
			finishedAt: Ae().optional().nullable(),
			claimedBy: m().optional().nullable(),
			claimedAt: Ae().optional().nullable(),
			progress: te().optional().nullable(),
			error: m().optional().nullable(),
		}),
		xI = Eo.extend({
			type: B("DailySurveyStatsJob"),
			survey: lt.extend({ name: m().optional(), slug: m().optional() }),
		}),
		$I = Eo.extend({
			type: B("UrlRedactionJob"),
			name: m().optional().nullable(),
			totalUrls: te().optional().nullable(),
			processedUrls: te().optional().nullable(),
			matchedUrls: te().optional().nullable(),
			redactedUrls: te().optional().nullable(),
			rules: F(SI).optional().nullable(),
			metadata: kI,
		}),
		kh = lt.extend({ type: m() }),
		CI = Eo.extend({
			type: B("UrlRebalanceJob"),
			name: m().optional().nullable(),
			totalUrls: te().optional().nullable(),
			processedUrls: te().optional().nullable(),
			dependsOn: kh.optional().nullable(),
		}),
		II = Eo.extend({
			type: B("LookupUrlPopulatorJob"),
			name: m().optional().nullable(),
			totalLookups: te().optional().nullable(),
			processedLookups: te().optional().nullable(),
			dependsOn: kh.optional().nullable(),
			metadata: _I,
		});
	Dt("type", [xI, $I, CI, II]),
		Eo.pick({ id: !0, status: !0, progress: !0, error: !0 }).extend({
			processedUrls: te().optional(),
			matchedUrls: te().optional(),
			redactedUrls: te().optional(),
			processedLookups: te().optional(),
			metadata: m().optional(),
		});
	const zI = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
		Ol = m()
			.min(1)
			.refine((e) => !zI.test(e), "Session IDs must not be UUID-shaped")
			.brand();
	D().brand(), F(Ol).readonly();
	const TI = C({ eventId: D(), sessionId: Ol, surveyId: D() }).readonly();
	F(TI).readonly(), F(wl).min(1).readonly();
	const Nr = C({
			submissionId: m().ulid().optional(),
			event: m(),
			survey: m(),
			session: Ol,
			url: m().optional(),
			visitor: m().ulid(),
		}),
		EI = Nr.extend({ event: B("CardView"), type: wl }),
		AI = Nr.extend({ event: B("PageView"), value: m() }),
		Ut = Nr.extend({
			event: B("CardValue"),
			card: m(),
			type: wl,
			value: ke([m(), j(), Te(m(), hl()), F(m())]),
			languageCode: m().optional(),
			cardOrder: te().int().nonnegative().optional(),
		}),
		RI = Ut.extend({ type: B("InputCard") }),
		PI = Ut.extend({ type: B("TopTaskCard") }),
		OI = Ut.extend({ type: B("CompletionCard") }),
		MI = Ut.extend({ type: B("SegmentCard") }),
		LI = Ut.extend({ type: B("LikertCard") }),
		NI = Ut.extend({
			type: B("RecruitmentCard"),
			value: C({
				email: m().optional().nullable(),
				phone: m().optional().nullable(),
				name: m().optional().nullable(),
				consented: j().optional(),
				autoEmail: j().optional(),
				optedOut: j().optional(),
			}),
		}),
		DI = Ut.extend({ type: B("MultiSelectCard"), value: F(D()) }),
		jI = Ut.extend({ type: B("SingleSelectCard"), value: D() }),
		BI = Ut.extend({ type: B("FindabilityCard") }),
		UI = Nr.extend({ event: B("Value"), value: ke([m(), j()]) }),
		FI = Nr.extend({
			event: B("SessionInit"),
			ua: m(),
			screenSize: g$([te(), te()]),
			pixelRatio: te(),
			connection: m(),
			traits: Te(m(), m()).optional(),
			languageCode: m().optional(),
		}),
		HI = Nr.extend({ event: B("Custom"), key: m(), value: m() }),
		VI = Nr.extend({ event: B("SessionTraits"), traits: Te(m(), m()) }),
		hs = Dt("type", [RI, NI, MI, PI, OI, BI, LI, DI, jI]);
	ke([hs, EI, AI, UI, HI, FI, VI]);
	const An = m().nullable(),
		_h = C({
			textClose: An,
			textHide: An,
			textNext: An,
			textPrev: An,
			textMinimized: An,
			textReplyLater: An,
		}),
		Sh = /[\\*+{}[\]()|^$]/;
	function ZI(e) {
		var u;
		const t = e.trim();
		if (!t) throw new Error("Enter a website address");
		if (/\s/.test(t))
			throw new Error("Website addresses cannot contain spaces");
		if (Sh.test(t))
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
		if (Sh.test(s))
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
	const qI = m().transform((e, t) => {
			try {
				return ZI(e);
			} catch (r) {
				return (
					t.addIssue({
						code: "custom",
						message:
							r instanceof Error ? r.message : "Enter a valid website address",
					}),
					Wa
				);
			}
		}),
		WI = C({
			id: D(),
			domain: m().min(1),
			pathPrefix: m(),
			allowSurveyFollowOutside: j(),
		});
	C({ websiteAddress: qI, allowSurveyFollowOutside: j() });
	function Ml(e, t) {
		if (e === t) return !0;
		const r = (n) => (n.startsWith("www.") ? n.slice(4) : n);
		return r(e) === r(t);
	}
	C({
		name: m().min(1),
		slug: m().min(1),
		description: m().optional(),
		canCreateTasks: _e,
		canCreateSegments: _e,
		canCreateScales: _e,
		canCreateLabels: _e,
	}),
		C({
			id: D(),
			name: m().min(1),
			slug: m()
				.min(1)
				.optional()
				.transform((e) => e || ""),
			canCreateTasks: _e,
			canCreateSegments: _e,
			canCreateScales: _e,
			canCreateLabels: _e,
			description: m().optional(),
		});
	const KI = C({
			id: D(),
			user: C({
				id: D(),
				name: m().nullable().optional(),
				email: kf().optional(),
			}),
			role: Wf,
		}),
		xh = ke([B("View"), B("Edit")]),
		JI = C({ id: D(), survey: C({ id: D(), name: m().optional() }), role: xh });
	C({ team: D(), survey: D(), role: xh }),
		C({ team: D(), survey: D() }),
		C({ team: D(), user: D(), role: Wf }),
		C({ team: D(), user: D() }),
		C({
			id: D(),
			name: m().min(1),
			slug: m().min(1),
			description: m().nullable(),
			emoji: xn.nullable().optional(),
			createdAt: Ae(),
			updatedAt: Ae().nullable(),
			members: F(KI),
			surveys: F(JI),
			websiteAreas: F(WI),
			canCreateTasks: j().optional().default(!1),
			canCreateSegments: j().optional().default(!1),
			canCreateScales: j().optional().default(!1),
			canCreateLabels: j().optional().default(!0),
		});
	const GI = 100,
		Ao = new Map();
	function YI(e) {
		try {
			return new RegExp(e);
		} catch {
			return null;
		}
	}
	function XI(e) {
		return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
	}
	function QI(e, t) {
		try {
			const r = e.indexOf("?"),
				o =
					(r >= 0 ? e.slice(0, r) : e)
						.split("/")
						.filter(Boolean)
						.reduce((i, s) => `${i}\\/${YI(s) ? `(${s})` : XI(s)}`, "^") +
					(t ? "(\\/.*)?" : "") +
					"$";
			return new RegExp(o);
		} catch {
			return null;
		}
	}
	function Ll(e, t, r, n) {
		if (!t) return !1;
		if (n) {
			const a = `${t}:${r}`,
				l = Ao.get(a);
			if (l) return l.test(e);
			const u = QI(t, r);
			if (!u) return !1;
			if (Ao.size >= GI) {
				const d = Ao.keys().next().value;
				d && Ao.delete(d);
			}
			return Ao.set(a, u), u.test(e);
		}
		const o = (a) => (a.length > 1 && a.endsWith("/") ? a.slice(0, -1) : a),
			i = o(e),
			s = o(t);
		return r
			? s === "/"
				? i.startsWith("/")
				: i === s || i.startsWith(`${s}/`)
			: i === s;
	}
	function $h(e, t) {
		try {
			const r = new URL(t),
				n = e.domain ? Ml(e.domain.name, r.hostname) : !0,
				o =
					e.path &&
					Ll(
						decodeURI(r.pathname),
						decodeURI(e.path),
						e.applyBelow,
						e.isRegex ?? !1,
					);
			return !!(n && o);
		} catch {
			return !1;
		}
	}
	const Rn = m().nullable(),
		gs = m().min(3),
		Nl = m()
			.min(3)
			.regex(/^[a-z0-9-.]+$/),
		Ch = X(["Popup", "Inline", "Headless", "FullPage", "App"]),
		Dl = X(["Survey", "Discovery", "TopTask", "Findability"]),
		Ro = X(["BottomRight", "BottomLeft", "TopRight", "TopLeft"]),
		ez = X(["default", "floating-controls"]),
		ms = j().or(tr()).optional(),
		jl = Ee().min(0).max(100),
		Pn = Ee().min(0),
		Bl = Ee().min(0),
		Ul = Ee()
			.min(0)
			.max(3600 * 1e3)
			.optional()
			.default(0),
		Fl = Ee().min(0).optional(),
		tz = X(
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
		rz = C({
			id: D(),
			isRegexp: j().default(!1),
			negate: j().default(!1),
			type: tz,
			value: m(),
			domains: F(C({ id: D(), name: m() })),
		}),
		Hl = C({
			id: D(),
			ruleType: X(["Show", "Hide", "FollowOnly"]),
			path: m().optional(),
			desktop: j(),
			mobile: j(),
			tablet: j(),
			applyBelow: j(),
			follow: j(),
			isRegex: j().optional().default(!1),
			domain: C({ id: D(), name: m() }).optional().nullable(),
		}),
		St = _h.partial().extend({
			mode: B("create"),
			name: gs,
			slug: Nl,
			description: m().optional().nullable(),
			emoji: xn.optional(),
			active: Ne().optional(),
			status: Pr.optional(),
			surveyType: Dl.optional(),
			capturePercent: jl.optional(),
			minTimeForRetake: Pn.optional(),
			minTimeForRetrigger: Bl.optional(),
			allowedOrigins: F(m()).optional(),
			initialDelay: Ul,
			autoCloseAfter: Fl,
			path: m()
				.optional()
				.overwrite((e) => (e === "" ? void 0 : e)),
			domain: m().optional(),
			applyBelow: Ne().optional().default(!1),
			follow: Ne().optional().default(!1),
			language: D(),
			editTeams: Te(D(), j().or(tr())).default({}),
			visibleToAllTeams: j().or(tr()).optional().default(!1),
		}),
		ys = m()
			.min(1, "Enter a password to protect this survey")
			.max(256, "Password must be 256 characters or fewer"),
		Ih = Dt("generalType", [
			St.extend({ generalType: B("App"), renderType: B("App") }).strict(),
			St.extend({
				generalType: B("Popup"),
				renderType: B("Popup"),
				surveyPosition: Ro.optional(),
				showCloseButton: ms,
			}).strict(),
			St.extend({ generalType: B("Inline"), renderType: B("Inline") }).strict(),
			St.extend({
				generalType: B("Headless"),
				renderType: B("Headless"),
			}).strict(),
			St.extend({
				generalType: B("FullPage"),
				renderType: B("FullPage"),
				accessMode: To.optional().nullable(),
				password: ys.optional().nullable(),
				completionBehavior: or.optional(),
				completionRedirectUrl: m().optional().nullable(),
				completionRedirectDelay: Ee().int().optional().nullable(),
			}).strict(),
		]),
		nz = Dt("generalType", [
			St.extend({ generalType: B("App"), renderType: B("App") }),
			St.extend({
				generalType: B("Popup"),
				renderType: B("Popup"),
				surveyPosition: Ro.optional(),
				showCloseButton: ms,
			}),
			St.extend({ generalType: B("Inline"), renderType: B("Inline") }),
			St.extend({ generalType: B("Headless"), renderType: B("Headless") }),
			St.extend({
				generalType: B("FullPage"),
				renderType: B("FullPage"),
				accessMode: To.optional().nullable(),
				password: ys.optional().nullable(),
				completionBehavior: or.optional(),
				completionRedirectUrl: m().optional().nullable(),
				completionRedirectDelay: Ee().int().optional().nullable(),
			}),
		]).transform((e, t) => {
			const r = Ih.safeParse(e);
			if (r.success) return r.data;
			const [n] = r.error.issues;
			return (
				t.addIssue({
					code: "custom",
					message:
						(n == null ? void 0 : n.message) ?? "Invalid survey create payload",
					path: n == null ? void 0 : n.path,
				}),
				Wa
			);
		}),
		zh = C({
			mode: B("copy"),
			name: gs,
			slug: Nl,
			emoji: xn.optional(),
			copySurvey: D(),
			keepRules: j().or(tr()).optional().default(!0),
			cards: Te(D(), j().or(tr())).optional(),
			editTeams: Te(D(), j().or(tr())).default({}),
			visibleToAllTeams: j().or(tr()).optional().default(!1),
			description: m().optional().nullable(),
			accessMode: To.optional().nullable(),
			password: ys.optional().nullable(),
			completionBehavior: or.optional(),
			minTimeForRetake: Pn.optional(),
			completionRedirectUrl: m().optional().nullable(),
			completionRedirectDelay: Ee().int().optional().nullable(),
		});
	Dt("mode", [Ih, zh]),
		ke([nz, zh]),
		X(["Completion", "Demand"]),
		X(["Absolute", "Relative"]);
	const oz = C({
			name: gs.optional(),
			emoji: xn.nullable().optional(),
			description: m().optional().nullable(),
			language: D().optional(),
			timezone: m().optional(),
			surveyType: Dl.optional(),
		}),
		iz = C({
			accessMode: To.optional().nullable(),
			password: ys.optional().nullable(),
			completionBehavior: or.optional(),
			minTimeForRetake: Pn.optional(),
			completionRedirectUrl: m().optional().nullable(),
			completionRedirectDelay: Ee().int().optional().nullable(),
		}),
		Po = C({ id: D(), visibleToAllTeams: j().or(tr()).optional() }).merge(oz),
		Th = Po.extend({
			generalType: B("Popup"),
			renderType: B("Popup").optional(),
			surveyPosition: Ro.optional(),
			showCloseButton: ms,
		}),
		Eh = Po.extend({
			generalType: B("Inline"),
			renderType: B("Inline").optional(),
		}),
		Ah = Po.extend({
			generalType: B("Headless"),
			renderType: B("Headless").optional(),
		}),
		Rh = Po.extend({ generalType: B("App"), renderType: B("App").optional() }),
		Ph = Po.extend({
			generalType: B("FullPage"),
			renderType: B("FullPage").optional(),
		}).merge(iz);
	Dt("generalType", [Th, Eh, Ah, Rh, Ph]),
		Dt("generalType", [
			Th.strict(),
			Eh.strict(),
			Ah.strict(),
			Rh.strict(),
			Ph.strict(),
		]);
	const sz = C({
		capturePercent: jl.optional(),
		minTimeForRetake: Pn.optional(),
		minTimeForRetrigger: Bl.optional(),
		allowedOrigins: F(m()).optional(),
		initialDelay: Ul,
		autoCloseAfter: Fl,
	});
	C({ id: D() }).merge(sz).strict();
	const az = C({
		ogTitle: m().optional().nullable(),
		ogDescription: m().optional().nullable(),
		ogImage: Qe,
	});
	C({ id: D() }).merge(az).strict();
	const lz = C({
		surveyPosition: Ro.optional(),
		showCloseButton: ms,
		themeId: D().optional().nullable(),
		themeMode: In.optional().nullable(),
		themeOverrides: zo,
		fullPageConfig: hI.strict().optional(),
		imageLayout: ir.optional().nullable(),
		imageLayoutMobile: ir.optional().nullable(),
		imageBrightness: te().min(0).max(1).optional().nullable(),
		imageFit: fs.optional().nullable(),
	});
	C({ id: D() }).merge(lz).strict();
	const uz = C({ language: D().optional(), languages: F(D()).optional() });
	C({ id: D() }).merge(uz).strict();
	const cz = _h.partial();
	C({ id: D() }).merge(cz).strict(),
		C({
			publishingState: X(["Draft", "Published", "Paused"]),
			publishStartAt: Ae().nullable(),
			publishEndAt: Ae().nullable(),
			minTimeForRetake: Pn.int().max(2147483647).optional(),
		});
	const dz = D().brand(),
		pz = C({
			id: dz,
			revision: Ee().default(0),
			archived: j().default(!1),
			name: gs,
			slug: Nl,
			fullSlug: m(),
			status: Pr.nullable().optional(),
			publishingState: N$.optional(),
			isLive: j().optional(),
			description: m().optional().nullable(),
			renderType: Ch,
			accessMode: To.optional().nullable(),
			displayMode: ds.optional().nullable(),
			themeMode: In.optional().nullable(),
			themeOverrides: zo,
			showProgressBar: Ne().optional().nullable(),
			progressBarStyle: ps.optional().nullable(),
			showQuestionNumbers: Ne().optional().nullable(),
			allowBackNavigation: Ne().optional().nullable(),
			completionBehavior: or.optional().nullable(),
			completionRedirectUrl: m().optional().nullable(),
			completionRedirectDelay: Ee().int().optional().nullable(),
			ogTitle: m().optional().nullable(),
			ogDescription: m().optional().nullable(),
			ogImage: Xe,
			logo: Xe,
			logoDark: Xe,
			headerImage: Xe,
			backgroundImage: Xe,
			favicon: Xe,
			imageLayout: ir.optional().nullable(),
			imageLayoutMobile: ir.optional().nullable(),
			imageBrightness: te().optional().nullable(),
			imageFit: fs.optional().nullable(),
			theme: Rl.optional().nullable(),
			fullPageConfig: bh.optional().nullable(),
			surveyType: Dl,
			surveyPosition: Ro,
			showCloseButton: j(),
			popupLayout: ez,
			capturePercent: jl,
			minTimeForRetake: Pn,
			minTimeForRetrigger: Bl,
			initialDelay: Ul,
			autoCloseAfter: Fl,
			allowedOrigins: F(m()).optional(),
			trackPageViews: Ne().optional().nullable(),
			debugEnabled: Ne().optional().nullable(),
			urlRules: F(rz),
			showRules: F(Hl).default([]),
			followRules: F(Hl).default([]),
			hideRules: F(Hl).default([]),
			audienceRuleMode: Vf.optional().default("and"),
			audienceRules: F(qf).optional().default([]),
			language: C({ id: D(), name: m(), code: m() }).nullable(),
			languages: F(C({ id: D(), name: m(), code: m() }))
				.optional()
				.nullable(),
			tr: F(
				C({
					code: m().nullish(),
					name: m().nullish(),
					"@textNext": m().nullish(),
					"@textPrev": m().nullish(),
					"@textClose": m().nullish(),
					"@textHide": m().nullish(),
					"@textMinimized": m().nullish(),
					"@textReplyLater": m().nullish(),
				}),
			)
				.optional()
				.nullable(),
			ipBlacklist: F(C({ id: D(), ip: m() })).optional(),
			textClose: Rn.optional(),
			textHide: Rn.optional(),
			textNext: Rn.optional(),
			textPrev: Rn.optional(),
			textMinimized: Rn.optional(),
			textReplyLater: Rn.optional(),
			pages: F(yI).optional().nullable(),
		});
	C({
		autoClose: j().optional().default(!0),
		constrainHeight: j().optional().default(!0),
		testMode: j().optional().default(!1),
		apiHost: m().optional(),
	}),
		c$({ archived: j() });
	const fz = m()
			.min(3)
			.regex(/^[a-z0-9-\.]+$/),
		hz = X(["Task", "Category"]);
	C({
		name: m().min(3),
		slug: fz.optional(),
		emoji: xn.optional().nullable(),
		description: m().optional().nullable(),
		parentTask: D().optional().nullable(),
		autoIncludeInCards: Ne().optional(),
		type: hz.optional().default("Task"),
	}).extend({ id: D() }),
		C({ id: m(), organisation: D() });
	const gz = C({ id: m(), code: m(), name: m() }),
		mz = C({
			code: m().nullish(),
			name: m().nullish(),
			"@textNext": m().nullish(),
			"@textPrev": m().nullish(),
			"@textClose": m().nullish(),
			"@textHide": m().nullish(),
			"@textMinimized": m().nullish(),
			"@textReplyLater": m().nullish(),
		}),
		vs = pz.extend({
			cards: F(th),
			confineToDomain: j().optional().default(!1),
			rendererVariant: X(["classic", "beta"]).optional(),
			languages: F(gz).optional().nullable(),
			tr: F(mz).optional().nullable(),
		});
	vs.array();
	const yz = m().brand("VisitorId");
	X(["open", "minimized", "closed", "loading", "hidden"]),
		X(["init", "capture", "completed", "closed", "blocked", "noconsent"]);
	const Oh = X(["legacy", "scoped"]),
		Mh = C({
			taskRuleMode: Oh.default("scoped"),
			task: m().nullable().default(null),
			tasks: Te(m(), m()).nullable().default({}),
			segments: Te(m(), m()).nullable().default({}),
			completion: j().nullable().default(null),
			scales: Te(m(), m()).nullable().default({}),
			traits: Te(m(), m()).nullable().default({}),
			multiSelect: Te(m(), F(m())).nullable().default({}),
			singleSelect: Te(m(), m()).nullable().default({}),
			recruited: j().nullable().default(null),
		}),
		Dr = C({
			values: Te(
				m(),
				m()
					.or(j())
					.or(Te(m(), m().or(j()))),
			).default({}),
			variables: Mh.partial().default({ taskRuleMode: "scoped" }),
			history: F(te().int()).default([]),
			currentCard: te().min(0).optional(),
			path: m().optional(),
			state: m().optional(),
			lastSync: te().optional(),
		}),
		Lh = Dr.extend({
			variables: Mh.extend({ taskRuleMode: Oh.default("legacy") })
				.partial()
				.default({ taskRuleMode: "legacy" }),
		});
	C({ i: yz, c: te() });
	function Ft(...e) {
		var t;
		(t = window.skyra) != null && t._debugEnabled && console.log(...e);
	}
	const vz = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
	function bs(e, t) {
		const n = t
				.substring(20)
				.split("")
				.reduce((a, l) => {
					const u = vz.indexOf(l);
					return a * u;
				}, 1),
			o = e.filter((a) => a.orderLocked !== !0),
			i = bz(o, n);
		let s = [];
		for (let a = 0; a < e.length; a++)
			if (e[a].orderLocked) s.push(e[a]);
			else {
				const l = i.shift();
				l && s.push(l);
			}
		return s;
	}
	function bz(e, t) {
		let r = e.length,
			n,
			o;
		for (; r; )
			(o = Math.floor(wz(t) * r--)), (n = e[r]), (e[r] = e[o]), (e[o] = n), t++;
		return e;
	}
	function wz(e) {
		let t = Math.sin(e++) * 1e4;
		return t - Math.floor(t);
	}
	function Nh(e, t, { firstCard: r, finalCard: n }) {
		var s;
		const o = (s = t.textClose) == null ? void 0 : s.trim(),
			i = e.renderType !== "Inline" && e.surveyType !== "Findability";
		return r && !n && i && o ? o : null;
	}
	function ft(e, t, r = {}) {
		var i;
		const n = e.cards ?? [];
		return {
			next: E0(e, t, {
				finalCard: r.finalCard ?? !1,
				lastQuestion: T0(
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
	const kz = m(),
		_z = m(),
		Sz = m(),
		xz = m(),
		$z = m(),
		Cz = j(),
		Iz = Ch,
		zz = m(),
		Tz = te(),
		Ez = te().nullable(),
		Az = te().nullable(),
		Rz = ke([m(), l$()]).transform((e) =>
			e instanceof Date ? e : new Date(e),
		),
		Pz = C({ name: m(), code: m() }).nullable(),
		Oz = F(C({ id: m(), name: m(), code: m() }))
			.optional()
			.nullable(),
		Mz = F($o()).optional(),
		Lz = F($o()).optional(),
		Nz = F($o()).optional(),
		Dz = F($o()).optional(),
		jz = Vf.optional().default("and"),
		Bz = F(qf).optional().default([]),
		Uz = F(m()).optional(),
		Fz = te().gte(0).lte(1).default(1),
		Hz = te(),
		Dh = C({
			id: kz,
			fullSlug: _z,
			name: Sz,
			status: xz,
			publishingState: $z,
			isLive: Cz,
			urlRules: Mz,
			showRules: Lz,
			followRules: Nz,
			hideRules: Dz,
			audienceRuleMode: jz,
			audienceRules: Bz,
			renderType: Iz,
			surveyType: zz,
			capturePercent: Tz,
			minTimeForRetake: Ez,
			minTimeForRetrigger: Az,
			updatedAt: Rz,
			language: Pz,
			languages: Oz,
			blockedIps: Uz,
			priorityScore: Fz,
			numCards: Hz,
		});
	C({ survey: vs });
	const Vz = F(Dh),
		Zz = F(vs),
		qz = C({
			id: m(),
			slug: m(),
			valueType: X(["string", "number"]).optional().nullable(),
		}),
		jh = C({
			surveys: F(Dh),
			traits: F(qz).optional().default([]),
			organisation: C({
				completionTimeout: te().optional().nullable(),
				rejectionTimeout: te().optional().nullable(),
				decisionApi: j().optional(),
				widgetStore: j().optional(),
			}).optional(),
		});
	function Bh(e, t) {
		return t && e.minTimeForRetake != null
			? Date.now() - t >= e.minTimeForRetake * 1e3
			: !1;
	}
	function Vl(e, t) {
		return t && e.minTimeForRetrigger != null
			? Date.now() - t >= e.minTimeForRetrigger * 1e3
			: !1;
	}
	const Wz = C({ _owner: C({ visitorId: m(), sessionId: m() }) });
	function Kz(e, t, r) {
		const n = `skyra.${t.replace(/\//g, ".")}`,
			o = e.getItem(n);
		if (!o) return Dr.parse({});
		const i = JSON.parse(o);
		if (r && i && Object.hasOwn(i, "_owner")) {
			const a = Wz.safeParse(i);
			if (
				!a.success ||
				a.data._owner.visitorId !== r.visitorId ||
				a.data._owner.sessionId !== r.sessionId
			)
				return Dr.parse({});
		}
		const s = Lh.safeParse(i);
		return s.success ? s.data : Dr.parse({});
	}
	const Jz = Me(async ({ input: e }) => {
			const t = new URLSearchParams();
			e.testMode && t.append("mode", "test"),
				Ft("Load survey summaries", { ...e });
			const n = await (
					await fetch(`${e.apiHost}/survey/${e.orgSlug}?` + t.toString())
				).json(),
				o = jh.safeParse(n);
			if (o.success)
				return o.data.surveys.filter((s) => s.renderType !== "App");
			const i = Vz.safeParse(n);
			if (!i.success) {
				const s = new Error("Invalid response");
				throw ((s.cause = i.error), s);
			}
			return i.data.filter((s) => s.renderType !== "App");
		}),
		Gz = Me(async ({ input: e }) => {
			const t = new URLSearchParams();
			e.testMode && t.append("mode", "test"),
				Ft("Load org with surveys", { ...e });
			const n = await (
					await fetch(`${e.apiHost}/survey/${e.orgSlug}?` + t.toString())
				).json(),
				o = jh.safeParse(n);
			if (!o.success) {
				const i = new Error("Invalid response");
				throw ((i.cause = o.error), i);
			}
			return {
				...o.data,
				surveys: o.data.surveys.filter((i) => i.renderType !== "App"),
			};
		}),
		Zl = Me(async ({ input: e }) => {
			if (e.slugs.length === 0) return [];
			const t = new URLSearchParams();
			for (const s of e.slugs) t.append("slug", s.split("/")[1]);
			e.testMode && t.append("mode", "test");
			const r = `${e.apiHost}/survey/${e.orgSlug}/fullSurveys?`,
				o = await (await fetch(r + t.toString())).json(),
				i = Zz.safeParse(o);
			if (!i.success)
				throw (
					(console.error("Invalid survey response", i.error, o),
					new Error("Invalid survey response"))
				);
			return i.data;
		});
	function Uh(e) {
		return !!e && Object.keys(e).length > 0;
	}
	function ql(e) {
		return Promise.all(
			e.map(async (t) => {
				var s;
				if (t.sessionId) {
					if (Uh(t.traits))
						try {
							await Sn(
								{
									submissionId: je(),
									event: "SessionTraits",
									survey: t.surveyId,
									visitor: t.visitorId,
									session: t.sessionId,
									traits: t.traits,
								},
								{ apiHost: t.apiHost },
							);
						} catch (a) {
							Ft(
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
				const n = je(),
					o = await Sn(
						{
							submissionId: je(),
							event: "SessionInit",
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
				if (!o.ok || !C({ success: B(!0) }).safeParse(i).success)
					throw new Error("Survey session initialization was not accepted");
				return { sessionId: n, slug: t.slug };
			}),
		);
	}
	const Yz = Me(({ input: e }) => ql(e));
	function Fh(e) {
		const t = e.survey.fullSlug,
			r = e.customElementName ?? "skyra-survey";
		return document.querySelector(e.selector)
			? document.querySelector(`${r}[slug="${t}"]`)
				? "existing_element"
				: null
			: "missing_container";
	}
	const Xz = Me(async ({ input: e }) => {
			let t = Fh(e);
			return (
				t === "missing_container" &&
					e.retryDelayMs !== 0 &&
					(await new Promise((r) => setTimeout(r, e.retryDelayMs ?? 100)),
					(t = Fh(e))),
				t ? { canRender: !1, reason: t } : { canRender: !0 }
			);
		}),
		Hh = Me(({ input: e }) => {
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
	function Vh(e) {
		jr({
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
	function jr(e) {
		L$(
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
	const Qz = Me(({ input: e }) => {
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
	function eT(e) {
		const t = `skyra.${e.slug.replace(/\//g, ".")}`;
		e.storage.removeItem(t, { path: e.path ?? "/" });
	}
	async function Zh(e) {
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
	function tT(e) {
		const t = new Map();
		return {
			invalidate(r) {
				for (const [n, o] of t) r(o.input) && t.delete(n);
			},
			initialize(r) {
				const n = JSON.stringify([
						r.surveyId,
						r.visitorId,
						r.slug,
						r.sessionId,
					]),
					o = t.get(n);
				if (o) return o.request;
				const i = ql([r])
					.then(([s]) => {
						var a;
						if (((a = t.get(n)) == null ? void 0 : a.request) !== i)
							throw new Error("Popup initialization superseded");
						if (
							!e({
								...s,
								visitorId: r.visitorId,
								requestedSessionId: r.sessionId,
							})
						)
							throw new Error("Popup initialization superseded");
						return s;
					})
					.finally(() => {
						var s;
						((s = t.get(n)) == null ? void 0 : s.request) === i && t.delete(n);
					});
				return t.set(n, { input: r, request: i }), i;
			},
		};
	}
	const rT = Me(({ input: e }) =>
			Promise.all(
				e.map(({ sessionRegistry: t, ...r }) =>
					t ? t.initialize(r) : ql([r]).then(([n]) => n),
				),
			),
		),
		Wl = C({ slug: m(), language: m() }),
		nT = C({
			version: B(1),
			popup: Wl.nullable(),
			inline: F(Wl),
			app: F(Wl),
			rulesVersion: te(),
		});
	async function oT({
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
			return await Promise.race([iT(n, e, t, i.signal), a]);
		} finally {
			clearTimeout(d), o == null || o.removeEventListener("abort", u);
		}
	}
	async function iT(e, t, r, n) {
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
		const s = nT.safeParse(i);
		return s.success
			? { ok: !0, response: s.data }
			: { ok: !1, reason: "invalid_response" };
	}
	const sT = (e) =>
		JSON.stringify([
			e.url,
			Object.entries(e.traits).sort(([t], [r]) => (t < r ? -1 : t > r ? 1 : 0)),
		]);
	function qh(e = oT) {
		let t = new AbortController(),
			r = new Map();
		return {
			answer({ decisionHost: n, request: o }) {
				const i = sT(o);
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
	function aT(e, t) {
		const r = Od(e, t);
		return r || (e && Pd(e) === "nn" && t.includes("no") ? "no" : null);
	}
	function Oo(e) {
		const t = [
			e.explicitLanguage,
			e.savedLanguage,
			e.htmlLang,
			e.browserLanguage,
		];
		for (const r of t) {
			const n = aT(r, e.enabledLanguages);
			if (n) return n;
		}
		return e.surveyDefault;
	}
	function Kl(e) {
		var n, o;
		const t = (n = e.language) == null ? void 0 : n.code,
			r = ((o = e.languages) == null ? void 0 : o.map((i) => i.code)) || [];
		return t ? [t, ...r] : r;
	}
	function Wh(e) {
		const t = [];
		return (
			e.language && t.push(e.language), e.languages && t.push(...e.languages), t
		);
	}
	function sr() {
		return typeof window > "u"
			? "desktop"
			: window.innerWidth < 768
				? "mobile"
				: window.innerWidth < 1024
					? "tablet"
					: "desktop";
	}
	function On() {
		return typeof navigator < "u" ? navigator.language : void 0;
	}
	function Mo(e) {
		return {
			device: sr(),
			traits: e.traits ?? {},
			language: e.language,
			locale: e.locale ?? On(),
		};
	}
	const lT = /^(Trigger|Path)/;
	C({
		id: D().optional(),
		ruleType: X(["Show", "Hide", "FollowOnly"]),
		desktop: j().default(!1),
		mobile: j().default(!1),
		tablet: j().default(!1),
		path: m().nullable().optional(),
		follow: j().default(!1),
		applyBelow: j().default(!1),
		isRegex: j().default(!1).optional(),
		domain: C({ id: D(), name: m() }).optional().nullable(),
	});
	function Jl(e) {
		return [e.showRules, e.followRules, e.hideRules].some(
			(t) => t && t.length > 0,
		);
	}
	function Kh(e, t, r, n) {
		const o = new URL(t),
			i = o.hostname,
			s = o.pathname,
			a = e.domain ? Ml(e.domain.name, i) : !0,
			l =
				e.path &&
				Ll(decodeURI(s), decodeURI(e.path), e.applyBelow, e.isRegex ?? !1),
			u = r && e.follow;
		return [e[n], a, l || u].every(Boolean);
	}
	function uT(e, t, r, n) {
		return e.follow && r ? !1 : $h(e, t) && e[n];
	}
	function ws({
		urlString: e,
		surveyStarted: t,
		showRules: r,
		followRules: n = [],
		hideRules: o,
		device: i,
		isInline: s,
	}) {
		const a = r.some((c) => Kh(c, e, t, i)),
			l = n.some((c) => {
				const f = new URL(e),
					p = f.hostname,
					h = f.pathname,
					g = c.domain ? Ml(c.domain.name, p) : !0,
					y =
						c.path &&
						Ll(decodeURI(h), decodeURI(c.path), c.applyBelow, c.isRegex ?? !1);
				return c[i] && g && y;
			});
		return o.some((c) => uT(c, e, t, i))
			? !1
			: a
				? !0
				: l
					? t
					: !!(r.length === 0 && n.length === 0 && o.length === 0 && s);
	}
	function ks(e, t, r, n) {
		if (r) return new RegExp(t).test(e);
		const o = t.at(-1) === "/" && t.length > 1 ? t.slice(0, -1) : t,
			i = e.at(-1) === "/" && e.length > 1 ? e.slice(0, -1) : e;
		return n ? i === o : i.startsWith(o);
	}
	function Gl(e, t, r) {
		if (e.domains.length > 0 && !e.domains.some((n) => r.hostname === n.name))
			return !1;
		if (t === "Trigger") {
			if (["PathBeginsWith", "TriggerPathBeginsWith"].includes(e.type))
				return ks(r.pathname, e.value, e.isRegexp, !1);
			if (["PathIs", "TriggerPathIs"].includes(e.type))
				return ks(r.pathname, e.value, e.isRegexp, !0);
		} else if (t === "Follow")
			return e.type === "FollowPathBeginsWith"
				? ks(r.pathname, e.value, e.isRegexp, !1)
				: e.type === "FollowPathIs"
					? ks(r.pathname, e.value, e.isRegexp, !0)
					: !1;
		return !1;
	}
	function Yl(e, t, r) {
		if (r.length === 0) return !0;
		const n = new URL(e);
		for (const i of r) if (i.negate && Gl(i, t, n)) return !1;
		const o = r.filter((i) => !i.negate);
		if (o.length === 0) return !0;
		if (t === "Trigger") {
			const i = o.filter((s) => s.type.match(lT));
			for (const s of i) if (Gl(s, t, n)) return !0;
		} else if (t === "Follow") {
			const i = o.filter((s) => s.type.startsWith("Follow"));
			if (i.length === 0) return !0;
			for (const s of i) if (Gl(s, t, n)) return !0;
			return !1;
		}
		return !1;
	}
	function _s(e, t) {
		const r = e[t.slug];
		return (
			e._id === t.visitorId &&
			(r == null ? void 0 : r.sessionId) === t.sessionId &&
			(r == null ? void 0 : r.state) !== "Completed" &&
			(r == null ? void 0 : r.state) !== "Rejected" &&
			(r == null ? void 0 : r.state) !== "NotSelected"
		);
	}
	const cT = 6e4;
	function dT(e, t) {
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
	function Ss(e) {
		if (!(typeof document > "u"))
			for (const t of document.querySelectorAll("skyra-survey"))
				t.getAttribute("slug") === e && t.remove();
	}
	function pT(e, t, r) {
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
	function fT(e) {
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
		return Oo({
			explicitLanguage: void 0,
			savedLanguage: void 0,
			htmlLang: t,
			browserLanguage: typeof navigator < "u" ? navigator.language : void 0,
			surveyDefault: ((i = e.language) == null ? void 0 : i.code) || "en",
			enabledLanguages: r,
		});
	}
	function hT(e) {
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
		return Oo({
			explicitLanguage: void 0,
			savedLanguage: void 0,
			htmlLang: t,
			browserLanguage: typeof navigator < "u" ? navigator.language : void 0,
			surveyDefault: ((o = r.language) == null ? void 0 : o.code) || "en",
			enabledLanguages: n,
		});
	}
	function xs(e, t) {
		try {
			const r = e.loadSkyraState();
			return r ? lr.parse(r) : lr.parse({ _id: je() });
		} catch (r) {
			return (
				t &&
					jr({
						apiHost: t.apiHost,
						event: "cookie_state_parse_failed",
						reason:
							r instanceof SyntaxError ? "invalid_json" : "invalid_schema",
						org: t.org,
						url: t.url,
					}),
				lr.parse({ _id: je() })
			);
		}
	}
	function Jh(e) {
		if (!e.consent) return null;
		try {
			if (!e.stateAdapter.loadSkyraState()) return null;
		} catch {}
		return xs(e.stateAdapter, e);
	}
	function gT(e, t) {
		const r = Jh(e) ?? e.state;
		if (
			t.visitorId !== e.visitorId ||
			!_s(r, {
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
	function Gh(e, t) {
		const r = Jl(e),
			n = e.urlRules && e.urlRules.length > 0;
		if (!r && n && !Yl(t, "Follow", e.urlRules)) return !1;
		const o = sr(),
			i = (e.hideRules || []).filter((s) => s[o] && $h(s, t));
		return i.some((s) => !s.follow)
			? !1
			: r
				? ws({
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
	function Lo(e) {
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
	function Mn(e, t) {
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
	function Ln(e) {
		return !e.id && !e.slug && (!e.renderType || e.renderType === "Popup");
	}
	function mT(e, t) {
		return e.id === t.id || e.fullSlug === t.fullSlug;
	}
	function Xl(e, t) {
		return t.some((r) => mT(e, r));
	}
	function yT(e) {
		return e.popupHidden
			? []
			: e.hiddenPopupSurveys.length === 0
				? e.popupSurveys
				: e.popupSurveys.filter((t) => !Xl(t, e.hiddenPopupSurveys));
	}
	function Ql(e) {
		return e.popupCapture
			? e.popupHidden
				? !0
				: e.activePopupSurvey
					? Xl(e.activePopupSurvey, e.hiddenPopupSurveys)
					: !1
			: !1;
	}
	function vT(e, t) {
		return Ln(t) ? [] : e.filter((r) => Mn(t, r) === !1);
	}
	function Yh(e, t, r) {
		return r === "replace" ? t : { ...e, ...t };
	}
	const bT = 8e3,
		wT = 3,
		kT = C({
			success: B(!0),
			degraded: j().optional(),
			recruitmentAccepted: j().optional(),
		});
	class Br extends Error {
		constructor(t, r) {
			super(t), (this.code = t), (this.retryable = r);
		}
	}
	async function _T(e, t) {
		if (!hs.safeParse(JSON.parse(e.body)).success)
			throw new Br("invalid_answer", !1);
		const n = new AbortController(),
			o = () => n.abort();
		t.throwIfAborted(), t.addEventListener("abort", o, { once: !0 });
		const i = setTimeout(o, bT);
		try {
			const s = await fetch(`${e.apiHost}/response`, {
				method: "POST",
				body: e.body,
				headers: { "Content-Type": "application/json" },
				signal: n.signal,
			});
			if (!s.ok)
				throw new Br(
					"answer_rejected",
					s.status === 408 || s.status === 429 || s.status >= 500,
				);
			const a = await s.json().catch(() => null);
			if (!kT.safeParse(a).success) throw new Br("invalid_acceptance", !1);
			t.throwIfAborted();
		} catch (s) {
			throw t.aborted || s instanceof Br
				? s
				: new Br(n.signal.aborted ? "save_timeout" : "network_error", !0);
		} finally {
			clearTimeout(i), t.removeEventListener("abort", o);
		}
	}
	function Xh(e, t, r) {
		const n = {
			completion: t.completion ?? null,
			recruited: t.recruited ?? null,
			task: t.task ?? null,
			taskAnswers: Object.entries(
				t.taskRuleMode === "legacy" ? {} : (t.tasks ?? {}),
			).map(([o, i]) => ({ cardId: o, taskId: i })),
			device: (r == null ? void 0 : r.device) ?? "desktop",
			traits: (r == null ? void 0 : r.traits) ?? {},
			language: r == null ? void 0 : r.language,
			locale: r == null ? void 0 : r.locale,
			segments: Object.values((t == null ? void 0 : t.segments) ?? {}),
			singleSelect: Object.values((t == null ? void 0 : t.singleSelect) ?? {}),
			multiSelect: Object.values(
				(t == null ? void 0 : t.multiSelect) ?? {},
			).flat(),
			likertAnswers: Object.entries((t == null ? void 0 : t.scales) ?? {}).map(
				([o, i]) => ({ cardId: o, itemId: i }),
			),
		};
		return t.taskRuleMode === "legacy"
			? n
			: { ...n, ...p0(e, n.taskAnswers, n, Na) };
	}
	function No(e, t, r) {
		const n = e.findIndex((s) => s.order === t.currentCard),
			o = e.slice(n + 1),
			i = Xh(e, t.variables, r);
		for (const s of o) if (Sd(s, i, Na)) return s;
		return null;
	}
	function ST(e, t, r) {
		const n = Xh(e, t.variables, r);
		for (const o of e) if (Sd(o, n, Na)) return o;
		return null;
	}
	function Qh(e, t, r, n, o) {
		const i = e.find((s) => s.order === t.currentCard);
		if (!i) return t;
		if (i.type === "TopTaskCard")
			(t.variables.task = ye(o)),
				t.variables.taskRuleMode !== "legacy" &&
					(t.variables.tasks = { ...t.variables.tasks, [ye(i.id)]: ye(o) });
		else if (i.type === "SegmentCard" && n) {
			const s = ye(n),
				a = ye(o);
			t.variables.segments = { ...t.variables.segments, [s]: a };
		} else if (i.type === "CompletionCard") t.variables.completion = o;
		else if (i.type === "LikertCard" && "likertItems" in i.likertScale) {
			if (i.likertScale.likertItems.find((a) => a.id === o)) {
				const a = ye(i.id),
					l = ye(o);
				t.variables.scales = { ...t.variables.scales, [a]: l };
			}
		} else if (i.type === "MultiSelectCard") {
			const s = ye(i.id),
				a = o.map(ye);
			t.variables.multiSelect = { ...t.variables.multiSelect, [s]: a };
		} else if (i.type === "InputCard") t.values[i.id] = o;
		else if (i.type === "RecruitmentCard") {
			const s = o;
			(t.variables.recruited = s !== void 0),
				s !== void 0 && (t.values[i.id] = s);
		} else if (i.type === "SingleSelectCard") {
			const s = ye(i.id),
				a = ye(o);
			t.variables.singleSelect = { ...t.variables.singleSelect, [s]: a };
		}
		return t;
	}
	function xT(e, t, r) {
		const n = No(e, t, r);
		return t.currentCard !== void 0 && n
			? {
					...t,
					history: [...t.history, t.currentCard],
					currentCard: (n == null ? void 0 : n.order) ?? t.currentCard,
				}
			: t;
	}
	function $T(e) {
		if (e.history.length === 0) return e;
		const [t, ...r] = [...e.history].reverse();
		return { ...e, currentCard: t, history: r.reverse() };
	}
	function CT(e, t, r) {
		return !!No(e, t, r);
	}
	function IT(e, t, r) {
		const n = No(e, t, r);
		if (!n) return !1;
		const o = e.find((i) => i.order === n.order);
		return (o == null ? void 0 : o.size) === "Minimal";
	}
	function zT(e, t, r) {
		return !No(e, t, r);
	}
	function TT(e, t) {
		const r = t.currentCard,
			n = e.find((o) => o.order === r);
		return (n == null ? void 0 : n.type) === "MessageCard";
	}
	const ET = Me(({ input: e }) => {
		const t = hs.parse({
			submissionId: je(),
			event: "CardValue",
			survey: e.surveyId,
			visitor: e.visitorId,
			session: e.sessionId,
			card: e.cardId,
			type: e.cardType,
			url: window.skyra.getUrl(),
			value: e.value,
			languageCode: e.languageCode,
			cardOrder: e.cardOrder,
		});
		return Sn(t, { apiHost: e.apiHost }), Promise.resolve();
	});
	function AT(e, t) {
		var s, a;
		const r = e.survey.cards.find((l) => l.order === e.state.currentCard),
			n = th.parse(r);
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
	function RT(e, t) {
		const r = e.survey.cards.find((o) => o.order === e.state.currentCard),
			n = structuredClone(t);
		return {
			saveAttempts: 0,
			saveError: void 0,
			pendingAnswer: {
				event: n,
				apiHost: e.apiHost,
				body: JSON.stringify({
					submissionId: je(),
					event: "CardValue",
					survey: e.survey.id,
					session: e.sessionId,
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
	const eu = pn({
			actors: {
				postCardValue: ET,
				postAcceptedAnswer: Me(({ input: e, signal: t }) => _T(e, t)),
			},
			delays: {
				initial: 0,
				autoClose: ({ context: e }) => e.survey.autoCloseAfter ?? 0,
				saveRetry: ({ context: e }) => e.saveAttempts * 500,
			},
			actions: {
				prepareAnswer: N(
					({ context: e, event: t }) => (Kt(t, "submit"), RT(e, t)),
				),
				acceptAnswer: N(({ context: e }) => {
					const t = e.pendingAnswer.event;
					return {
						state: Qh(
							e.survey.cards,
							structuredClone(e.state),
							t.cardId,
							t.key,
							t.value,
						),
					};
				}),
				setNextCards: N({
					state: ({ context: e }) =>
						xT(e.survey.cards, e.state, e.audienceContext),
				}),
				setPrevCard: N({ state: ({ context: e }) => $T(e.state) }),
				clearCookieState: ({ context: e }) => {
					const t = e.survey.renderType === "Popup";
					eT({
						storage: e.cookieStorage,
						path: t ? void 0 : window.location.pathname,
						slug: e.survey.fullSlug,
					});
				},
				setMinimized: N({
					state: ({ context: e }) => ({ ...e.state, state: "Minimized" }),
				}),
				setShowCard: N({
					state: ({ context: e }) => ({ ...e.state, state: "ShowCard" }),
				}),
				storeCookieState: ({ context: e }) => {
					const { survey: t, cookieConsent: r } = e;
					r &&
						t.renderType === "Popup" &&
						Zh({
							storage: e.cookieStorage,
							state: e.state,
							owner: { visitorId: e.visitorId, sessionId: e.sessionId },
							slug: e.survey.fullSlug,
							surveyType: e.survey.surveyType,
							renderType: e.survey.renderType,
							confineToDomain: e.survey.confineToDomain,
						});
				},
				setCardValue: N({
					state: ({ context: e, event: t }) => (
						Kt(t, "submit"),
						Qh(e.survey.cards, e.state, t.cardId, t.key, t.value)
					),
				}),
				diagnoseCurrentCardMissing: ({ context: e, event: t }) => {
					Kt(t, "submit"),
						jr({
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
					jr({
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
					e.survey.renderType === "App" || e.survey.renderType === "Headless",
				submittedCurrentCard: ({ context: e, event: t }) => {
					var r;
					return (
						Kt(t, "submit"),
						((r = e.survey.cards.find(
							(n) => n.order === e.state.currentCard,
						)) == null
							? void 0
							: r.id) === t.cardId
					);
				},
				submittedCardExists: ({ context: e, event: t }) => (
					Kt(t, "submit"), e.survey.cards.some((r) => r.id === t.cardId)
				),
				hasEmptyValue: ({ event: e }) => {
					Kt(e, "submit");
					const t = e.value;
					return typeof t == "string"
						? t.trim() === ""
						: Array.isArray(t)
							? t.length === 0
							: t === void 0;
				},
				hasNextCard: ({ context: e }) =>
					CT(e.survey.cards, e.state, e.audienceContext),
				nextCardStartsMinimized: ({ context: e }) =>
					IT(e.survey.cards, e.state, e.audienceContext),
				isLastCard: ({ context: e }) =>
					zT(e.survey.cards, e.state, e.audienceContext),
				isMessageCard: ({ context: e }) => TT(e.survey.cards, e.state),
				isPopup: ({ context: e }) => e.survey.renderType === "Popup",
				isInline: ({ context: e }) => e.survey.renderType === "Inline",
				isMinimized: ({ context: e }) => e.state.state === "Minimized",
				wasPreviouslyVisible: ({ context: e }) => e.state.state === "ShowCard",
				cookieConsented: ({ context: e }) => e.cookieConsent,
			},
		}).createMachine({
			id: "Capture",
			context: ({ input: e }) => {
				var y, v, b, w, _, x, P;
				const t = (y = e.state) == null ? void 0 : y.state;
				let r = t;
				if (typeof t == "string") {
					const M = t.toLowerCase();
					M === "minimized"
						? (r = "Minimized")
						: M === "showcard" && (r = "ShowCard");
				}
				const n =
						e.language ||
						((v = e.survey.language) == null ? void 0 : v.code) ||
						"en",
					o = {
						device: e.device ?? "desktop",
						traits: e.traits ?? {},
						language: n,
						locale: e.locale,
					},
					i = ((b = e.survey.cards[0]) == null ? void 0 : b.order) ?? 0,
					s = ((w = e.state) == null ? void 0 : w.currentCard) ?? i,
					a = window.location.pathname,
					l = e.survey.renderType === "Inline",
					u = a === ((_ = e.state) == null ? void 0 : _.path),
					d =
						((x = e.state) == null ? void 0 : x.currentCard) === void 0 ||
						(l && !u),
					c = Dr.parse(
						!l || u
							? { ...e.state, state: r, currentCard: s }
							: { currentCard: i },
					),
					f = d
						? Dr.parse({
								...c,
								currentCard:
									((P = ST(e.survey.cards, c, o)) == null ? void 0 : P.order) ??
									i,
							})
						: c,
					p = e.survey.cards.find((M) => M.order === f.currentCard),
					h =
						e.survey.renderType !== "App" &&
						r === void 0 &&
						(p == null ? void 0 : p.size) === "Minimal",
					g = Dr.parse({ ...f, state: h ? "Minimized" : f.state, path: a });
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
			},
			on: {
				setConsent: [
					{
						target: "#Done",
						actions: [N({ cookieConsent: ({ event: e }) => e.value })],
						guard: Ot(["isPopup", ({ event: e }) => e.value === !1]),
					},
					{ actions: N({ cookieConsent: ({ event: e }) => e.value }) },
				],
				setUrl: { actions: N({ url: ({ event: e }) => e.url }) },
				updateSurvey: { actions: N({ survey: ({ event: e }) => e.survey }) },
				setLanguage: {
					actions: [
						N({
							language: ({ event: e }) => e.language,
							audienceContext: ({ context: e, event: t }) => ({
								...e.audienceContext,
								language: t.language,
							}),
						}),
						po(({ context: e, event: t, enqueue: r }) => {
							e.survey.renderType !== "App" &&
								r(Aa({ type: "setLanguage", language: t.language }));
						}),
					],
				},
				setTraits: {
					actions: N({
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
								guard: Ot([
									"usesAcceptedAnswers",
									"isLastCard",
									"isMessageCard",
									({ context: e }) => e.state.history.length > 0,
								]),
								target: "Confirming",
							},
							after: {
								500: {
									guard: Ot(["isInline", "isLastCard", "isMessageCard"]),
									actions: "clearCookieState",
								},
								autoClose: {
									guard: Ot([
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
									guard: oo("usesAcceptedAnswers"),
								},
								submit: [
									{
										guard: Ot([
											"usesAcceptedAnswers",
											oo("submittedCurrentCard"),
										]),
										actions: "diagnoseCurrentCardMissing",
									},
									{
										guard: Ot([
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
										guard: Ot(["usesAcceptedAnswers", "hasEmptyValue"]),
									},
									{
										target: "GoToNextCard",
										guard: "hasEmptyValue",
										actions: ["setCardValue", "storeCookieState"],
									},
									{
										target: "GoToNextCard",
										guard: oo("submittedCardExists"),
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
											Le(({ event: e, context: t }) => AT(t, e)),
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
									guard: Ot([
										oo("usesAcceptedAnswers"),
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
							entry: N({
								saveAttempts: ({ context: e }) => e.saveAttempts + 1,
							}),
							invoke: {
								src: "postAcceptedAnswer",
								input: ({ context: e }) => e.pendingAnswer,
								onDone: {
									target: "GoToNextCard",
									actions: [
										"acceptAnswer",
										Le(({ context: e }) => ({
											type: "answerAccepted",
											cardId: e.pendingAnswer.event.cardId,
										})),
										N({ pendingAnswer: void 0, saveError: void 0 }),
									],
								},
								onError: [
									{
										guard: ({ context: e, event: t }) =>
											t.error instanceof Br &&
											t.error.retryable &&
											e.saveAttempts < wT,
										target: "WaitToRetryAnswer",
									},
									{
										target: "SaveFailed",
										actions: N({
											saveError: ({ event: e }) =>
												e.error instanceof Br ? e.error.code : "save_failed",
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
									actions: N({ saveAttempts: 0, saveError: void 0 }),
								},
							},
						},
						SubmitCard: {
							invoke: {
								src: "postCardValue",
								input: ({ context: e, event: t }) => {
									Kt(t, "submit");
									const r = e.survey.cards.find((n) => n.id === t.cardId);
									if (!r)
										throw (
											(jr({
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
					entry: ["clearCookieState", N({ output: { type: "rejected" } })],
				},
				Done: {
					id: "Done",
					type: "final",
					entry: ["clearCookieState", N({ output: { type: "completed" } })],
				},
			},
			output: ({ context: e }) => e.output,
		}),
		eg = (e) => {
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
		ar = (e, t, r) => {
			var n;
			return Oo({
				savedLanguage: t,
				browserLanguage: r,
				surveyDefault: ((n = e.language) == null ? void 0 : n.code) || "en",
				enabledLanguages: Kl(e),
			});
		};
	function PT(e) {
		const t = e.indexOf("?");
		return (t >= 0 ? e.slice(0, t) : e).split("/").filter(Boolean).length;
	}
	function tg(e, t) {
		return !e || !t
			? +!!e - +!!t
			: Number(e.exact) - Number(t.exact) ||
					e.depth - t.depth ||
					Number(e.literal) - Number(t.literal);
	}
	function OT(e, t, r) {
		let n = null;
		for (const o of t) {
			if (!o.path || !Kh(o, e, !1, r)) continue;
			const i = !o.isRegex,
				s = { exact: i && !o.applyBelow, depth: PT(o.path), literal: i };
			tg(s, n) > 0 && (n = s);
		}
		return n;
	}
	const MT = ["Selected", "Capture", "Completed", "Rejected", "NotSelected"];
	function LT(e) {
		const t = {
			version: 1,
			org: e.org,
			url: e.url,
			device: e.device,
			traits: { ...e.traits },
			skyraState: { visitorId: e.cookieState._id, surveys: DT(e.cookieState) },
		};
		return (
			e.htmlLang && (t.language = e.htmlLang),
			e.locale && (t.locale = e.locale),
			e.timeZone && (t.timeZone = e.timeZone),
			e.referrer && (t.referrer = e.referrer),
			t
		);
	}
	function NT(e) {
		return typeof e == "string" && MT.includes(e);
	}
	function DT(e) {
		const t = {};
		for (const [r, n] of Object.entries(e))
			r === "_id" ||
				r === "_l" ||
				!n ||
				typeof n != "object" ||
				!NT(n.state) ||
				(t[r] = {
					state: n.state,
					...(n.lastSync && { lastSync: n.lastSync }),
					...(n.sessionId && { sessionId: n.sessionId }),
				});
		return t;
	}
	const Ur = (e) => {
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
		$s = (e) =>
			LT({
				org: e.org,
				url: e.url,
				device: sr(),
				htmlLang:
					typeof document > "u" ? void 0 : document.documentElement.lang,
				locale: e.locale,
				timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
				referrer: typeof document > "u" ? void 0 : document.referrer,
				traits: e.traits,
				cookieState: e.cookieState,
			}),
		rg = (e, t) => {
			var n;
			const r = (n = t.popup) == null ? void 0 : n.slug;
			return r ? e.surveys.find((o) => o.fullSlug === r) : void 0;
		},
		jT = (e, t) => {
			var o, i;
			const r = (o = t.popup) == null ? void 0 : o.slug,
				n = r && ((i = e.cookieState[r]) == null ? void 0 : i.state);
			return n === "Capture" || n === "Selected";
		},
		ng = (e, t) => {
			var n, o;
			const r = rg(e, t);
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
		BT = 2166136261,
		og = 16777619,
		UT = new TextEncoder();
	function FT(...e) {
		let t = BT;
		return (
			e.forEach((r, n) => {
				n > 0 && (t = Math.imul(t, og));
				for (const o of UT.encode(r)) t = Math.imul(t ^ o, og);
			}),
			(t ^= t >>> 16),
			(t = Math.imul(t, 2246822507)),
			(t ^= t >>> 13),
			(t = Math.imul(t, 3266489909)),
			(t ^= t >>> 16),
			t >>> 0
		);
	}
	const ig = new Set(),
		HT = (e) => FT(e, "decision-diagnostics") % 10 === 0;
	function Nn(e, t) {
		ig.has(t) ||
			!HT(e.visitorId) ||
			(ig.add(t),
			jr({
				apiHost: e.apiHost,
				event: "decision_fallback",
				reason: t,
				org: e.org,
				visitorId: e.visitorId,
				url: e.url,
			}));
	}
	const VT = (e) =>
			e.selectedSurvey ? e.cookieState[e.selectedSurvey] : void 0,
		Do = (e, t) => {
			if (t.type === "reconcile" && t.interactionChanged) return !0;
			const r = VT(e);
			return (
				!!e.sessionId &&
				!!r &&
				(r.state === "Completed" ||
					r.state === "Rejected" ||
					r.state === "NotSelected")
			);
		},
		ZT = (e) => e.eligibleSurveys.some((t) => t.fullSlug === e.selectedSurvey),
		sg = pn({
			actors: {
				checkCookieSupport: Qz,
				loadFullSurveys: Zl,
				sessionInit: rT,
				renderSurvey: Hh,
				canRenderSurvey: Xz,
				sleepActor: Me(
					({ input: e }) => new Promise((t) => setTimeout(t, e.delay)),
				),
				requestDecision: Me(({ input: e }) => e.round.answer(e)),
				selectionDecision: Ea(({ input: e, sendBack: t }) => {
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
				checkCaptureRate: Me(
					({ input: e }) =>
						new Promise((t) => {
							const r = e.rate > 0 ? e.rate / 100 : 0,
								n = e.capture || Math.random() < r;
							t({ selected: n });
						}),
				),
			},
			guards: {
				usesDecisionApi: ({ context: e }) => Ur(e),
				decisionHostMissing: ({ context: e }) => {
					var t;
					return (
						((t = e.organisation) == null ? void 0 : t.decisionApi) === !0 &&
						!e.decisionHost
					);
				},
				selectedDrawLostForVisit: ({ context: e }) => {
					var n;
					const t = e.eligibleSurveys.find(
						(o) => o.fullSlug === e.selectedSurvey,
					);
					if (!t) return !1;
					const r = (n = e.rejectedDraws) == null ? void 0 : n[t.fullSlug];
					return (
						r !== void 0 && ((t.minTimeForRetrigger ?? 0) <= 0 || !Vl(t, r))
					);
				},
				selectedInteractionContinues: ({ context: e, event: t }) =>
					Do(e, t)
						? !1
						: Ur(e)
							? t.type !== "reconcile" && !e.selectionCheckPending
							: ZT(e),
				selectionAwaitsDecision: ({ context: e, event: t }) =>
					Ur(e) && !Do(e, t),
				selectionCheckSettled: ({ context: e, event: t }) =>
					!e.selectionCheckPending || Do(e, t),
				selectionDecisionAborted: ({ context: e, event: t }) =>
					t.type === "selectionDecided" &&
					!t.result.ok &&
					t.result.reason === "aborted" &&
					!Do(e, t),
				decisionKeepsSelection: ({ context: e, event: t }) => {
					var r;
					return t.type !== "selectionDecided" || Do(e, t)
						? !1
						: t.result.ok &&
								((r = t.result.response.popup) == null ? void 0 : r.slug) ===
									e.selectedSurvey;
				},
			},
			actions: {
				updateReloadContext: N(({ context: e, event: t }) => {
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
						resolvedLanguage: n ? ar(n, r, e.locale) : null,
					};
				}),
				clearSelection: N({
					selectedSurvey: null,
					surveyAlreadyCaptured: !1,
					fullSurvey: null,
					sessionId: null,
					resolvedLanguage: null,
					error: void 0,
				}),
				removePendingElement: ({ context: e }) => {
					e.selectedSurvey && Ss(e.selectedSurvey);
				},
				rememberInitializedSession: N(({ context: e }) => {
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
				updateTraits: N(({ context: e, event: t }) =>
					t.type !== "setTraits"
						? {}
						: {
								traits:
									t.mode === "replace"
										? t.traits
										: { ...e.traits, ...t.traits },
							},
				),
				filterEligibleSurveys: N(({ context: e }) => {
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
								s = Mo({
									traits: e.traits,
									language: ar(o, e.language, e.locale),
									locale: e.locale,
								}),
								a = o.urlRules && o.urlRules.length > 0,
								l = Jl(o);
							if (!a && !l) return !1;
							if (!l && a && o.urlRules) {
								const d =
									(i == null ? void 0 : i.state) === "Capture"
										? "Follow"
										: "Trigger";
								if (!Yl(e.url, d, o.urlRules)) return !1;
							}
							return (l &&
								!ws({
									urlString: e.url,
									surveyStarted: (i == null ? void 0 : i.state) === "Capture",
									showRules: o.showRules || [],
									followRules: o.followRules || [],
									hideRules: o.hideRules || [],
									device: sr(),
									isInline: !1,
								})) ||
								!Pa(o.audienceRules, s, o.audienceRuleMode)
								? !1
								: i
									? i.state === "Completed"
										? Bh(o, i.lastSync)
										: i.state === "Rejected" || i.state === "NotSelected"
											? Vl(o, i.lastSync)
											: i.state === "Capture" || i.state === "Selected"
									: !0;
						}),
					};
				}),
				selectFirstEligibleSurvey: N(({ context: e }) => {
					var s;
					const t = e.eligibleSurveys.find((a) => {
						var u;
						const l = (u = e.cookieState) == null ? void 0 : u[a.fullSlug];
						return (l == null ? void 0 : l.state) === "Capture";
					});
					if (t)
						return {
							selectedSurvey: t.fullSlug,
							resolvedLanguage: ar(t, e.language, e.locale),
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
								resolvedLanguage: ar(a, e.language, e.locale),
								requestedSurvey: void 0,
							};
						r = !0;
					}
					const n = sr(),
						o = e.eligibleSurveys.map((a) => ({
							survey: a,
							specificity: OT(e.url, a.showRules || [], n),
						}));
					o.sort(
						(a, l) =>
							l.survey.priorityScore - a.survey.priorityScore ||
							tg(l.specificity, a.specificity) ||
							+l.survey.updatedAt - +a.survey.updatedAt,
					);
					const i = (s = o[0]) == null ? void 0 : s.survey;
					return {
						selectedSurvey: (i == null ? void 0 : i.fullSlug) || null,
						resolvedLanguage: i ? ar(i, e.language, e.locale) : null,
						...(r && { requestedSurvey: void 0 }),
					};
				}),
				rememberSelection: N(({ context: e }) =>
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
				rememberLostDraw: N(({ context: e }) => ({
					rejectedDraws: e.selectedSurvey
						? { ...e.rejectedDraws, [e.selectedSurvey]: Date.now() }
						: e.rejectedDraws,
				})),
				checkSelectionWithDecision: po(({ context: e, enqueue: t }) => {
					t.stopChild("selectionDecision"),
						t.spawnChild("selectionDecision", {
							id: "selectionDecision",
							input: {
								round: e.decisionRound,
								decisionHost: e.decisionHost ?? "",
								request: $s(e),
							},
						}),
						t.assign({ selectionCheckPending: !0 });
				}),
				stopSelectionCheck: po(({ context: e, enqueue: t }) => {
					e.selectionCheckPending &&
						(t.stopChild("selectionDecision"),
						t.assign({ selectionCheckPending: !1 }));
				}),
				reportSelectionDecisionFailure: ({ context: e, event: t }) => {
					t.type === "selectionDecided" &&
						!t.result.ok &&
						t.result.reason !== "aborted" &&
						Nn(e, t.result.reason);
				},
				postDecisionFallbackDiagnostic: ({ context: e }, t) => {
					Nn(e, t.reason);
				},
				emitSurveySelected: Le(({ context: e }) => {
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
					Vh({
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
						Vh({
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
					jr({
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
		}).createMachine({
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
				decisionRound: e.decisionRound ?? qh(),
				selectionCheckPending: !1,
			}),
			initial: "Init",
			on: {
				reload: {
					actions: [
						cn(({ context: e, event: t }) => ({
							type: "reconcile",
							interactionChanged:
								!!e.selectedSurvey &&
								!!t.cookieState &&
								pT(e.cookieState, t.cookieState, e.selectedSurvey),
						})),
						"updateReloadContext",
						"filterEligibleSurveys",
					],
				},
				syncCookieState: {
					actions: N({
						cookieState: ({ event: e }) => e.cookieState,
						rejectedDraws: ({ context: e, event: t }) =>
							t.rejectedDraws ?? e.rejectedDraws,
					}),
				},
				reconcile: { target: ".FilterEligible", actions: "clearSelection" },
				startSurvey: {
					actions: N({ requestedSurvey: ({ event: e }) => e.slug }),
				},
				setTraits: { actions: "updateTraits" },
				setConsent: [
					{
						target: ".NoConsent",
						guard: ({ event: e }) => e.value === !1,
						actions: N({ consent: ({ event: e }) => e.value }),
					},
					{ actions: N({ consent: ({ event: e }) => e.value }) },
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
							actions: N({ consent: ({ event: e }) => e.value }),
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
							actions: N({ error: ({ event: e }) => e.error }),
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
							request: $s(e),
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
										t.output.ok || Nn(e, t.output.reason);
									},
									N({ requestedSurvey: void 0 }),
								],
							},
							{
								guard: ({ event: e }) =>
									e.output.ok && !e.output.response.popup,
								target: "Idle",
								actions: N({ requestedSurvey: void 0 }),
							},
							{
								guard: ({ context: e, event: t }) =>
									t.output.ok &&
									!!t.output.response.popup &&
									!rg(e, t.output.response),
								target: "Idle",
								actions: [
									{
										type: "postDecisionFallbackDiagnostic",
										params: { reason: "unknown_survey" },
									},
									N({ requestedSurvey: void 0 }),
								],
							},
							{
								guard: ({ context: e, event: t }) =>
									t.output.ok && jT(e, t.output.response),
								target: "LoadAndInit",
								actions: N(({ context: e, event: t }) =>
									t.output.ok ? ng(e, t.output.response) : {},
								),
							},
							{
								target: "LoadAndInit",
								actions: [
									N(({ context: e, event: t }) =>
										t.output.ok ? ng(e, t.output.response) : {},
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
						{
							target: "SelectSurvey",
							guard: ({ context: e }) => {
								var c, f, p;
								if (e.eligibleSurveys.length === 0) return !1;
								const t = Date.now(),
									r = e.eligibleSurveys.filter((h) => {
										var y;
										const g =
											(y = e.cookieState) == null ? void 0 : y[h.fullSlug];
										return (
											!g || g.state === "Capture" || g.state === "Selected"
										);
									}),
									n = r
										.map((h) => h.minTimeForRetake)
										.filter((h) => h !== null)
										.map((h) => h * 1e3),
									o =
										(((c = e.organisation) == null
											? void 0
											: c.completionTimeout) ?? 14400) * 1e3,
									i =
										(((f = e.organisation) == null
											? void 0
											: f.rejectionTimeout) ?? 28800) * 1e3,
									s = n.length > 0 ? Math.min(...n, o) : o,
									a = r
										.map((h) => h.minTimeForRetrigger)
										.filter((h) => h !== null)
										.map((h) => h * 1e3),
									l = a.length > 0 ? Math.min(...a, i) : i;
								let u = null,
									d = null;
								for (const h of e.surveys) {
									const g =
										(p = e.cookieState) == null ? void 0 : p[h.fullSlug];
									g &&
										g.lastSync &&
										h.renderType !== "Inline" &&
										(g.state === "Completed" &&
											(u = Math.max(u ?? 0, g.lastSync)),
										g.state === "Rejected" &&
											(d = Math.max(d ?? 0, g.lastSync)));
								}
								return !((u && t - u < s) || (d && t - d < l));
							},
						},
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
								actions: [
									"reportSelectionDecisionFailure",
									"stopSelectionCheck",
								],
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
								target: "Idle",
								actions: [
									"rememberLostDraw",
									Le(({ context: e }) => {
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
								actions: [
									"reportSelectionDecisionFailure",
									"stopSelectionCheck",
								],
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
										actions: N({
											fullSurvey: ({ event: e }) => e.output[0] || null,
											resolvedLanguage: ({ context: e, event: t }) => {
												const r = t.output[0];
												return r ? ar(r, e.language, e.locale) : null;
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
									actions: N({ error: ({ event: e }) => e.error }),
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
									actions: N({ error: ({ event: e }) => e.error }),
								},
							},
						},
						InitialDelay: {
							description:
								"Wait until the popup is allowed to appear before recording an impression",
							always: {
								target: "SessionInit",
								guard: ({ context: e }) => eg(e) <= 0,
							},
							invoke: {
								src: "sleepActor",
								input: ({ context: e }) => ({ delay: eg(e) }),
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
									const n =
										(o = e.cookieState) == null ? void 0 : o[r.fullSlug];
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
										N({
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
									actions: N({ error: ({ event: e }) => e.error }),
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
								actions: [
									"reportSelectionDecisionFailure",
									"stopSelectionCheck",
								],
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
							actions: N({ error: ({ event: e }) => e.error }),
						},
					},
				},
				Done: {
					description: "Survey ready, emit to controller",
					entry: [
						Le(({ context: e }) => {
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
								language: e.resolvedLanguage ?? ar(r, e.language, e.locale),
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
								actions: N({ requestedSurvey: ({ event: e }) => e.slug }),
							},
							{
								target: "SelectSurvey",
								actions: N({ requestedSurvey: ({ event: e }) => e.slug }),
							},
						],
					},
				},
				Failed: { description: "Error occurred", type: "final" },
			},
		});
	function ag(e, t) {
		return e instanceof Error ? e.message : t;
	}
	function lg(e, t) {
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
		return Oo({
			explicitLanguage: r,
			htmlLang: n,
			browserLanguage: On(),
			surveyDefault: ((s = e.language) == null ? void 0 : s.code) || "en",
			enabledLanguages: Kl(e),
		});
	}
	function qT(e, t, r) {
		var n, o;
		return Oo({
			explicitLanguage:
				typeof window < "u"
					? (o = (n = window.skyra) == null ? void 0 : n.getExplicitLanguage) ==
						null
						? void 0
						: o.call(n, t)
					: void 0,
			surveyDefault: r,
			enabledLanguages: Kl(e),
		});
	}
	const WT = pn({
			actors: {
				loadFullSurveys: Zl,
				sessionInit: Yz,
				answerDecision: Me(({ input: e }) => e.round.answer(e)),
			},
			actions: {
				emitNoDecision: Le(({ context: e }) => ({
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
			on: {
				setTraits: {
					actions: N({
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
							actions: N({
								fullSurvey: ({ event: e }) => e.output[0],
								language: ({ context: e, event: t }) => {
									const r = t.output[0];
									return r ? lg(r, e.slug) : null;
								},
							}),
							target: "CheckEligibility",
						},
						onError: {
							target: "Failed",
							actions: Le(({ context: e, event: t }) => ({
								type:
									e.kind === "headless"
										? "headlessInitializationFailed"
										: "inlineInitializationFailed",
								slug: e.slug,
								...(e.instanceId ? { instanceId: e.instanceId } : {}),
								code: "load_failed",
								message: ag(t.error, `Failed to load ${e.kind} survey.`),
								cause: t.error,
							})),
						},
					},
				},
				RemoteDecision: {
					invoke: {
						src: "answerDecision",
						input: ({ context: e }) => {
							if (!e.decision) throw new Error("No decision round");
							return {
								...e.decision,
								request: { ...e.decision.request, traits: { ...e.traits } },
							};
						},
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
								actions: N(({ context: e, event: t }) => {
									if (!t.output.ok) return {};
									const r = t.output.response.inline,
										n = r.find((o) => o.slug === e.slug);
									return {
										remoteInline: r,
										language:
											n && e.fullSurvey
												? qT(e.fullSurvey, e.slug, n.language)
												: e.language,
									};
								}),
							},
							{
								target: "Failed",
								actions: [
									({ context: e, event: t }) => {
										t.output.ok || Nn(e, t.output.reason);
									},
									"emitNoDecision",
								],
							},
						],
						onError: {
							target: "Failed",
							actions: [
								({ context: e }) => Nn(e, "actor_error"),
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
										? Pa(
												e.fullSurvey.audienceRules,
												Mo({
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
													: ws({
																urlString: e.url,
																surveyStarted: !1,
																showRules: e.fullSurvey.showRules,
																followRules: e.fullSurvey.followRules || [],
																hideRules: e.fullSurvey.hideRules,
																device: sr(),
																isInline: !0,
															})
														? Pa(
																e.fullSurvey.audienceRules,
																Mo({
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
							actions: Le(({ context: e }) => ({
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
								N({ sessionId: ({ event: e }) => e.output[0].sessionId }),
								Le(({ context: e, event: t }) => {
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
										language: e.language ?? lg(n, e.slug),
										explicitLanguage: r,
									};
								}),
							],
							target: "Done",
						},
						onError: {
							target: "Failed",
							actions: Le(({ context: e, event: t }) => ({
								type:
									e.kind === "headless"
										? "headlessInitializationFailed"
										: "inlineInitializationFailed",
								slug: e.slug,
								...(e.instanceId ? { instanceId: e.instanceId } : {}),
								code: "session_init_failed",
								message: ag(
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
		jo = C({
			state: X([
				"Completed",
				"Capture",
				"Selected",
				"Rejected",
				"NotSelected",
			]).or(Te(m(), $o())),
			sessionId: m().optional(),
			lastSync: te().optional(),
		}),
		lr = C({ _id: m(), _l: m().optional() }).catchall(jo.optional()),
		Dn = "skyra.state",
		ug = "skyra.",
		tu = (e) => `${ug}${e.replace(/\//g, ".")}`;
	function cg(e) {
		return {
			loadSkyraState() {
				const t = e.getItem(Dn);
				return t ? JSON.parse(t) : null;
			},
			saveSkyraState: (t) => e.setItem(Dn, JSON.stringify(t)),
			clearSkyraState: () => e.removeItem(Dn),
			loadProgress: (t) => GT(e.getItem(tu(t)) ?? ""),
			saveProgress: (t, r, n) => e.setItem(tu(t), JSON.stringify(r), n),
			clearProgress: (t, r) => e.removeItem(tu(t), r),
		};
	}
	const KT = [
			"state.read",
			"state.write",
			"state.clear",
			"progress.read",
			"progress.write",
			"progress.clear",
		],
		dg = (e) => typeof (e == null ? void 0 : e.then) == "function",
		pg = new WeakMap(),
		ru = (e) => (e && typeof e == "object" ? JSON.parse(JSON.stringify(e)) : e),
		fg = {
			loadSkyraState: () => null,
			saveSkyraState() {},
			clearSkyraState() {},
			loadProgress: () => null,
			saveProgress() {},
			clearProgress() {},
		},
		JT = Me(async ({ input: e }) => {
			const t = hg(e);
			return await t.ready, t;
		});
	function hg(e) {
		const t = e && typeof e == "object" ? pg.get(e) : void 0;
		if (t) return t;
		const r = (_, x) => console.error(`[Skyra] store ${_}`, x ?? ""),
			n = (_) => {
				var A;
				const [x, P] = _.split("."),
					M = (A = e == null ? void 0 : e[x]) == null ? void 0 : A[P];
				return typeof M == "function" ? M.bind(e[x]) : void 0;
			},
			o = KT.filter((_) => !n(_));
		o.length && r(`is missing ${o.join(", ")}. Nothing is kept for those.`);
		const i = (_, ...x) => {
				var P;
				try {
					return ((P = n(_)) == null ? void 0 : P(...x)) ?? null;
				} catch (M) {
					return r(`${_} threw.`, M), null;
				}
			},
			s = (_) => {
				if (_ == null) return null;
				const x =
					typeof _ == "object"
						? gg(lr.safeParse(_))
						: `it returned a ${typeof _}`;
				return x
					? (r(
							`state.read must return the object state.write was given, unchanged, or null: ${x}. The visitor is treated as new.`,
						),
						null)
					: ru(_);
			},
			a = (_, x) => {
				if (x == null) return null;
				const P =
					typeof x != "object" || Array.isArray(x)
						? `it returned ${Array.isArray(x) ? "an array" : `a ${typeof x}`}`
						: gg(Lh.safeParse(x));
				return P
					? (r(
							`progress.read('${_}') must return the object progress.write was given, unchanged, or null: ${P}. The survey starts from its first card.`,
						),
						null)
					: ru(x);
			};
		let l = null;
		const u = new Map(),
			d = new Map(),
			c = new Map(),
			f = new Map(),
			p = (_) => {
				if (f.has(_)) return f.get(_);
				const x = _ ? "progress.read" : "state.read",
					P = (S) => {
						_ ? u.set(_, a(_, S)) : (l = s(S));
					},
					M = !!c.get(_),
					A = d.get(_),
					I = _ ? i(x, _) : i(x);
				if (!dg(I)) return M ? void 0 : void P(I);
				const R = Promise.resolve(I)
					.then(
						(S) => {
							!M && d.get(_) === A && P(S);
						},
						(S) => r(`${x} failed.`, S),
					)
					.catch((S) => r(`${x} could not be used.`, S))
					.then(() => {
						f.delete(_);
					});
				return f.set(_, R), R;
			},
			h = (_, x, ...P) => {
				d.set(_, (d.get(_) ?? 0) + 1);
				const M = i(x, ...P.map(ru));
				dg(M) &&
					(c.set(_, (c.get(_) ?? 0) + 1),
					Promise.resolve(M)
						.then(void 0, (A) => r(`${x} failed.`, A))
						.then(() => c.set(_, (c.get(_) ?? 1) - 1)));
			},
			g = (_) => {
				const x = _.filter(Boolean);
				return x.length ? Promise.all(x).then(() => {}) : void 0;
			},
			y = () =>
				g(
					Object.keys(l ?? {})
						.filter((_) => !_.startsWith("_"))
						.map(p),
				),
			v = {
				loadSkyraState() {
					return p(""), l;
				},
				saveSkyraState(_) {
					(l = _), h("", "state.write", _);
				},
				clearSkyraState() {
					(l = null), h("", "state.clear");
				},
				loadProgress(_) {
					return p(_), u.get(_) ?? null;
				},
				saveProgress(_, x) {
					u.set(_, x), h(_, "progress.write", _, x);
				},
				clearProgress(_) {
					u.set(_, null), h(_, "progress.clear", _);
				},
				prepare: async (_) => {
					await v.ready, await p(_);
				},
			},
			b = p(""),
			w = b ? b.then(y) : y();
		return (
			w &&
				(v.ready = w.then(() => {
					v.ready = void 0;
				})),
			e && typeof e == "object" && pg.set(e, v),
			v
		);
	}
	function gg(e) {
		return e.success
			? ""
			: e.error.issues
					.map((t) => `${t.path.join(".") || "value"}: ${t.message}`)
					.join("; ");
	}
	function GT(e) {
		try {
			const t = JSON.parse(e);
			return t && typeof t == "object" && !Array.isArray(t) ? t : null;
		} catch {
			return null;
		}
	}
	function YT(e, t, r) {
		var o;
		const n = (o = e.loadProgress(t)) == null ? void 0 : o._owner;
		return (n == null ? void 0 : n.visitorId) === r ? n.sessionId : void 0;
	}
	const XT = Me(async () => !0);
	function mg(e) {
		const t = (r) => r.slice(ug.length).replace(".", "/");
		return {
			getItem(r) {
				const n = e.loadProgress(t(r));
				return n ? JSON.stringify(n) : null;
			},
			setItem: (r, n, o) => e.saveProgress(t(r), JSON.parse(n), o),
			removeItem: (r, n) => e.clearProgress(t(r), n),
		};
	}
	function QT(e) {
		const t = mg(e);
		return {
			getItem(r, n) {
				if (r !== Dn) return t.getItem(r, n);
				const o = e.loadSkyraState();
				return o ? JSON.stringify(o) : null;
			},
			setItem(r, n, o) {
				if (r !== Dn) return t.setItem(r, n, o);
				e.saveSkyraState(JSON.parse(n));
			},
			removeItem: (r, n) =>
				r === Dn ? e.clearSkyraState() : t.removeItem(r, n),
		};
	}
	const eE = ({ context: e }) => {
			e.consent && e.stateAdapter.saveSkyraState(e.state);
		},
		tE = ({ context: e }) => ({ visitorId: e.state._id }),
		rE = ({ context: e }) => ({ state: lr.parse({ ...e.state, _l: hT(e) }) }),
		nE = ({ context: e }) => {
			const t = Jh(e);
			if (!t) return {};
			const r = t._id;
			return (
				e.popupSessionRegistry.invalidate((n) => !_s(t, n)),
				{
					state: t,
					visitorId: r,
					suspendedPopupProgress: Object.fromEntries(
						Object.entries(e.suspendedPopupProgress).filter(([n, o]) =>
							_s(t, {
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
		oE = ({ context: e, event: t }) => {
			if (t.type !== "readyToCapture") return {};
			const { slug: r, sessionId: n } = t;
			return {
				state: {
					...e.state,
					[r]: { state: "Capture", sessionId: n, lastSync: Date.now() },
				},
			};
		},
		iE = ({ context: e, event: t }) => {
			var s;
			if (t.type !== "surveyDone" && t.type !== "surveyRejected") return {};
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
							state: t.type === "surveyDone" ? "Completed" : "Rejected",
							lastSync: Date.now(),
							...(o && { sessionId: o }),
						},
					},
				}
			);
		},
		sE = ({ context: e, event: t }) =>
			t.type !== "surveySelected"
				? {}
				: {
						state: {
							...e.state,
							[t.slug]: { state: "Selected", lastSync: Date.now() },
						},
					},
		aE = ({ context: e, event: t }) => {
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
	function lE(e, t) {
		if (!e.cookieless || (t != null && t.widgetStore)) return {};
		console.warn(
			"[Skyra] `store` is not switched on for this organisation. Cookies are used instead.",
		);
		const r = cg(e.cookieStorage),
			n = xs(r, e);
		return {
			stateAdapter: r,
			cookieless: !1,
			consent: e.cookieConsent,
			state: n,
			visitorId: n._id,
		};
	}
	const uE = C({ traits: Te(m(), m()), url: B1().optional() }).strict(),
		Cs = (e) => `inline-instance-${e}`,
		Is = (e) => e.startsWith("inline-instance-");
	function cE() {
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
	const dE = sg.provide({ actors: { checkCookieSupport: XT } }),
		pE = eu.provide({
			actions: {
				storeCookieState: ({ context: e }) => {
					const { survey: t } = e;
					(t.renderType !== "Popup" && t.renderType !== "Inline") ||
						Zh({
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
		fE = ({ context: e, spawn: t, self: r }) => {
			const n = yT(e);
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
						locale: On(),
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
		hE = ({ context: e, event: t, spawn: r, self: n }) => {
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
					Ur(e) && !t.sessionContext && e.decisionHost
						? {
								round: e.decisionRound,
								decisionHost: e.decisionHost,
								request: $s({
									org: e.org,
									url: e.url,
									traits: e.traits,
									cookieState: e.state,
									locale: On(),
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
					cookieStorage: t.sessionContext ? cE() : e.cookieStorage,
					...(e.cookieless && !t.sessionContext
						? { resumeSessionId: YT(e.stateAdapter, t.slug, e.visitorId) }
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
		gE = ({ context: e, event: t, spawn: r, self: n }) => {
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
		},
		mE = ({ context: e, event: t, spawn: r, self: n }) => {
			if (t.type !== "readyToCapture") return {};
			const {
					slug: o,
					survey: i,
					sessionId: s,
					language: a,
					explicitLanguage: l,
				} = t,
				u = t.instanceId ? Cs(t.instanceId) : `capture-${o}-${s}`,
				d = t.cookieStorage ?? mg(e.stateAdapter),
				c = e.suspendedPopupProgress[o],
				f =
					(c == null ? void 0 : c.sessionId) === s
						? c.state
						: Kz(
								d,
								o,
								i.renderType === "Popup" || e.cookieless
									? { visitorId: e.visitorId, sessionId: s }
									: void 0,
							),
				p = i.renderType === "Inline" || i.renderType === "Headless",
				h = a ?? (p ? l || fT(i) : e.state._l),
				g = r(e.cookieless ? "cookielessCaptureMachine" : "captureMachine", {
					id: u,
					input: {
						url: t.url ?? e.url,
						survey: i,
						state: f,
						sessionId: s,
						visitorId: e.visitorId,
						parentRef: n,
						cookieStorage: d,
						cookieConsent: e.consent,
						apiHost: e.apiHost,
						language: h,
						traits: t.traits ?? e.traits,
						device: sr(),
						locale: On(),
					},
					systemId: u,
				});
			g.subscribe({
				complete() {
					const x = g.getSnapshot().output;
					(x == null ? void 0 : x.type) === "rejected"
						? n.send({ type: "surveyRejected", slug: o, captureId: u })
						: (x == null ? void 0 : x.type) === "completed" &&
							n.send({ type: "surveyDone", slug: o, captureId: u });
				},
			}),
				g.on("cardSaved", (_) => {
					n.send(_);
				});
			const y = i.renderType === "Inline",
				v = i.renderType === "Headless",
				{ [o]: b, ...w } = e.suspendedPopupProgress;
			return {
				popupCapture: y || v ? e.popupCapture : g,
				suspendedPopupProgress: y || v ? e.suspendedPopupProgress : w,
				activePopupSurvey: y || v ? e.activePopupSurvey : i,
				inlineCaptures: y ? { ...e.inlineCaptures, [u]: g } : e.inlineCaptures,
				headlessCaptures: v
					? { ...e.headlessCaptures, [o]: g }
					: e.headlessCaptures,
			};
		},
		yE = ({ context: e, event: t }) => {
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
				e.popupCapture && !o && Ss(n),
				{
					popupCapture: o,
					activePopupSurvey: o ? e.activePopupSurvey : null,
					inlineCaptures: i,
					headlessCaptures: s,
				}
			);
		},
		yg = "active-popup-decision",
		zs = (e, t) =>
			t.type === "activePopupDecided" &&
			e.popupCapture &&
			t.captureId === e.popupCapture.id
				? e.popupCapture.getSnapshot().context.survey
				: null,
		vE = pn({
			actors: {
				loadSurveys: Gz,
				popupCoordinator: sg,
				cookielessPopupCoordinator: dE,
				surveySessionInitializer: WT,
				captureMachine: eu,
				cookielessCaptureMachine: pE,
				waitForStore: JT,
				activePopupDecision: Ea(({ input: e, sendBack: t }) => {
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
						!_s(e.state, {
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
						) && Date.now() - e.surveysLoadedAt >= cT
					);
				},
				activePopupBlockedOnReload: ({ context: e, event: t }) => {
					if (t.type !== "reconcileReload" || !e.popupCapture) return !1;
					if (Ql(e)) return !0;
					if (Ur(e)) return !1;
					const r = e.popupCapture.getSnapshot().context.survey;
					return !Gh(r, e.url);
				},
				activePopupAllowedOnReload: ({ context: e, event: t }) => {
					if (t.type !== "reconcileReload" || !e.popupCapture || Ql(e) || Ur(e))
						return !1;
					const r = e.popupCapture.getSnapshot().context.survey;
					return Gh(r, e.url);
				},
				activePopupAwaitsDecisionOnReload: ({ context: e, event: t }) =>
					t.type === "reconcileReload" && !!e.popupCapture && Ur(e),
				activePopupDecisionAborted: ({ context: e, event: t }) =>
					!!zs(e, t) &&
					t.type === "activePopupDecided" &&
					!t.result.ok &&
					t.result.reason === "aborted",
				activePopupDecisionFailed: ({ context: e, event: t }) =>
					!!zs(e, t) && t.type === "activePopupDecided" && !t.result.ok,
				activePopupDecisionKeepsIt: ({ context: e, event: t }) => {
					var n;
					const r = zs(e, t);
					return !r || Ql(e) || t.type !== "activePopupDecided"
						? !1
						: t.result.ok &&
								((n = t.result.response.popup) == null ? void 0 : n.slug) ===
									r.fullSlug;
				},
				activePopupDecisionRemovesIt: ({ context: e, event: t }) => !!zs(e, t),
				hideTargetsPopup: ({ context: e, event: t }) =>
					t.type !== "hideSurveys" ? !1 : Mn(t, Lo(e)),
				showTargetsPopup: ({ context: e, event: t }) =>
					t.type !== "showSurveys"
						? !1
						: Ln(t) || e.hiddenPopupSurveys.some((r) => Mn(t, r))
							? !0
							: Mn(t, Lo(e)),
				noActivePopupCapture: ({ context: e }) => !e.popupCapture,
				removeSurveyTargetsActiveOrPendingPopup: ({ context: e, event: t }) => {
					if (t.type !== "removeSurvey" || !t.slug) return !1;
					const r = Lo(e);
					return (r == null ? void 0 : r.fullSlug) === t.slug;
				},
				removeSurveyTargetsKnownPopup: ({ context: e, event: t }) => {
					if (t.type !== "removeSurvey" || !t.slug) return !1;
					const r = e.surveys.find((n) => n.fullSlug === t.slug);
					return (r == null ? void 0 : r.renderType) === "Popup";
				},
			},
			actions: {
				writeCookieState: eE,
				initializeContext: N(tE),
				readCookieState: N(nE),
				separateSurveysByRenderType: N(({ context: e }) => {
					const t = e.surveys.filter((o) => o.renderType === "Popup"),
						r = e.surveys.filter((o) => o.renderType === "Inline"),
						n = e.surveys.filter((o) => o.renderType === "Headless");
					return { popupSurveys: t, inlineSurveys: r, headlessSurveys: n };
				}),
				detectAndSetLanguage: N(rE),
				spawnPopupCoordinator: N(fE),
				spawnInlineInitializer: N(hE),
				spawnHeadlessInitializer: N(gE),
				clearHeadlessInitializer: N(({ context: e, event: t }) => {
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
				storeInlineFailure: N(({ context: e, event: t }) =>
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
				storeHeadlessFailure: N(({ context: e, event: t }) =>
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
				saveCaptureStateToContext: N(oE),
				spawnCaptureMachine: N(mE),
				updateCookieState: N(iE),
				updateCookieStateSelected: N(sE),
				updateCookieStateNotSelected: N(aE),
				removeCompletedCaptureMachine: N(yE),
				updateUrl: N(({ context: e, event: t }) =>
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
					t && dT(t.fullSlug, e.selector);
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
				discardPopupInteraction: N(({ context: e }) => {
					var r;
					const t = (r = Lo(e)) == null ? void 0 : r.fullSlug;
					return t && Ss(t), { popupCapture: null, activePopupSurvey: null };
				}),
				removeBlockedActivePopupOnReload: N(({ context: e, event: t }) => {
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
					t && Ss(t.fullSlug);
				},
				askActivePopupDecision: po(({ context: e, enqueue: t }) => {
					t.stopChild(yg),
						e.popupCapture &&
							t.spawnChild("activePopupDecision", {
								id: yg,
								input: {
									round: e.decisionRound,
									decisionHost: e.decisionHost ?? "",
									request: $s({
										org: e.org,
										url: e.url,
										traits: e.traits,
										cookieState: e.state,
										locale: On(),
									}),
									captureId: e.popupCapture.id,
								},
							});
				}),
				reportActivePopupDecisionFailure: ({ context: e, event: t }) => {
					t.type === "activePopupDecided" &&
						!t.result.ok &&
						Nn(e, t.result.reason);
				},
				updateConsent: N(({ context: e, event: t }) =>
					t.type !== "setConsent"
						? {}
						: { consent: t.value || e.cookieless, cookieConsent: t.value },
				),
				updateTraits: N(({ context: e, event: t }) =>
					t.type !== "setTraits"
						? {}
						: { traits: Yh(e.traits, t.traits, t.mode) },
				),
				clearPopupCoordinator: N(() => ({ popupCoordinator: null })),
				hidePopupSurveys: N(({ context: e, event: t }) => {
					var o;
					if (t.type !== "hideSurveys") return {};
					const r = Lo(e);
					return (
						(o = e.popupCapture) == null || o.send({ type: "minimize" }),
						Ln(t)
							? { popupHidden: !0, hiddenPopupSurveys: [] }
							: {
									hiddenPopupSurveys:
										r && !Xl(r, e.hiddenPopupSurveys)
											? [...e.hiddenPopupSurveys, r]
											: e.hiddenPopupSurveys,
								}
					);
				}),
				showPopupSurveys: N(({ context: e, event: t }) => {
					var n;
					if (t.type !== "showSurveys") return {};
					const r = e.popupCapture ? e.activePopupSurvey : null;
					return (
						r &&
							(Ln(t) || Mn(t, r)) &&
							((n = e.popupCapture) == null || n.send({ type: "maximize" })),
						{
							popupHidden: Ln(t) ? !1 : e.popupHidden,
							hiddenPopupSurveys: vT(e.hiddenPopupSurveys, t),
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
							Is(o.id) || o.send(t);
						for (const o of Object.values(e.headlessCaptures)) o.send(t);
						for (const o of Object.values(e.surveySessionInitializers))
							o.getSnapshot().context.instanceId || o.send(t);
					}
				},
				syncTraitsForActiveCaptures: ({ context: e, event: t }) => {
					if (t.type !== "setTraits") return;
					const r = Yh(e.traits, t.traits, t.mode);
					if (!Uh(r)) return;
					const n = [
						...(e.popupCapture ? [e.popupCapture] : []),
						...Object.values(e.inlineCaptures),
						...Object.values(e.headlessCaptures),
					];
					for (const o of n) {
						if (Is(o.id)) continue;
						const i = o.getSnapshot().context;
						Sn(
							{
								submissionId: je(),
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
				updateTestMode: N(({ event: e }) =>
					e.type !== "setTestMode" ? {} : { testMode: e.value },
				),
				emitReady: Le({ type: "ready" }),
				emitSurveyStarted: Le(({ event: e }) =>
					e.type !== "readyToCapture"
						? { type: "ready" }
						: { type: "surveyStarted", slug: e.slug },
				),
				emitSurveyCompleted: Le(({ event: e }) =>
					e.type !== "surveyDone"
						? { type: "ready" }
						: { type: "surveyCompleted", slug: e.slug },
				),
				emitSurveyRejected: Le(({ event: e }) => {
					if (e.type !== "surveyRejected")
						throw new Error("Unexpected event type");
					return { type: "surveyRejected", slug: e.slug };
				}),
				emitSurveyNotSelected: Le(({ event: e }) => {
					if (e.type !== "surveyNotSelected")
						throw new Error("Unexpected event type");
					return { type: "surveyNotSelected", slug: e.slug };
				}),
			},
		}),
		vg = (e) => (e.store ? fg : cg(e.cookieStorage)),
		bE = vE.createMachine({
			id: "controllerV2",
			context: ({ input: e, self: t }) => ({
				url: e.url,
				org: e.org,
				cookieStorage: e.cookieStorage,
				stateAdapter: vg(e),
				cookieless: !!e.store,
				store: e.store,
				consent: !!e.store || (e.consent ?? e.cookieConsent ?? !0),
				cookieConsent: e.consent ?? e.cookieConsent ?? !0,
				apiHost: e.apiHost,
				decisionHost: e.decisionHost,
				testMode: e.testMode ?? !1,
				traits: e.traits,
				state:
					e.state || xs(vg(e), { apiHost: e.apiHost, org: e.org, url: e.url }),
				visitorId: "",
				surveys: [],
				popupSurveys: [],
				inlineSurveys: [],
				headlessSurveys: [],
				requestedSurvey: void 0,
				surveyOverrides: e.surveyOverrides,
				selector: e.cssSelector || "#skyra-widget",
				ready: !1,
				surveysLoadedAt: 0,
				popupCoordinator: null,
				popupSessionRegistry: tT((r) => {
					const n = t.getSnapshot();
					if (n.status !== "active") return !1;
					const o = gT(n.context, r);
					return o
						? (t.send({ type: "popupSessionAccepted", slug: r.slug, state: o }),
							!0)
						: !1;
				}),
				rejectedPopupDraws: {},
				decisionRound: qh(),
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
				popupSessionAccepted: {
					actions: [
						N({ state: ({ event: e }) => e.state }),
						"writeCookieState",
						"syncPopupCookieState",
					],
				},
				reload: {
					actions: [
						cn(({ context: e }) => ({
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
							De(({ context: e }) => {
								var t;
								return ((t = e.popupCapture) == null ? void 0 : t.id) ?? "";
							}),
							"discardPopupInteraction",
							De("popup-coordinator"),
							"clearPopupCoordinator",
							"detectAndSetLanguage",
							"spawnPopupCoordinator",
						],
					},
					{
						guard: "activePopupBlockedOnReload",
						actions: [
							De(({ context: e }) => {
								var t;
								return ((t = e.popupCapture) == null ? void 0 : t.id) ?? "";
							}),
							"removeBlockedActivePopupOnReload",
							De("popup-coordinator"),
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
						actions: [De("popup-coordinator"), "clearPopupCoordinator"],
						target: ".Startup",
					},
					{
						guard: "hasRunningPopupCoordinator",
						actions: ["detectAndSetLanguage", "reconcilePopupCoordinator"],
					},
					{
						actions: [
							"detectAndSetLanguage",
							De("popup-coordinator"),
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
							De(({ context: e }) => {
								var t;
								return ((t = e.popupCapture) == null ? void 0 : t.id) ?? "";
							}),
							"removeBlockedActivePopupOnReload",
							De("popup-coordinator"),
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
												e.stateAdapter === fg &&
												!!((r = t.output.organisation) != null && r.widgetStore)
											);
										},
										target: "WaitForStore",
										actions: N(({ event: e }) => ({
											surveys: e.output.surveys,
											organisation: e.output.organisation,
											surveysLoadedAt: Date.now(),
										})),
									},
									{
										target: "FilterSurveys",
										actions: N(({ context: e, event: t }) => ({
											surveys: t.output.surveys,
											organisation: t.output.organisation,
											surveysLoadedAt: Date.now(),
											...lE(e, t.output.organisation),
										})),
									},
								],
								onError: {
									target: "#controllerV2.Failed",
									actions: N({ error: ({ event: e }) => e.error }),
								},
							},
						},
						WaitForStore: {
							invoke: {
								src: "waitForStore",
								input: ({ context: e }) => e.store,
								onDone: {
									target: "FilterSurveys",
									actions: N(({ context: e, event: t }) => {
										const r = xs(t.output, e);
										return {
											stateAdapter: t.output,
											state: r,
											visitorId: r._id,
										};
									}),
								},
								onError: {
									target: "#controllerV2.Failed",
									actions: N({ error: ({ event: e }) => e.error }),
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
								cn(({ context: e }) => ({ type: "reload", url: e.url })),
							],
						},
						surveyMounted: { actions: ["spawnInlineInitializer"] },
						surveyUnmounted: {
							actions: [
								De(({ event: e }) => `inline-${e.slug}-${e.instanceId}`),
								De(({ event: e }) => Cs(e.instanceId)),
								N(({ context: e, event: t }) => ({
									surveySessionInitializers: Object.fromEntries(
										Object.entries(e.surveySessionInitializers).filter(
											([r]) => r !== `inline-${t.slug}-${t.instanceId}`,
										),
									),
									inlineCaptures: Object.fromEntries(
										Object.entries(e.inlineCaptures).filter(
											([r]) => r !== Cs(t.instanceId),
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
							actions: co("popup-coordinator", ({ event: e }) => ({
								type: "startSurvey",
								slug: e.slug,
							})),
						},
						surveyDone: [
							{
								guard: ({ event: e }) => !!e.captureId && Is(e.captureId),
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
						surveyRejected: [
							{
								guard: ({ event: e }) => !!e.captureId && Is(e.captureId),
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
								N({
									state: ({ event: e, context: t }) =>
										lr.parse({ ...t.state, _l: e.language }),
								}),
								"writeCookieState",
							],
						},
						hideSurveys: {
							guard: "hideTargetsPopup",
							actions: [
								"hidePopupSurveys",
								De("popup-coordinator"),
								"clearPopupCoordinator",
							],
						},
						showSurveys: [
							{
								guard: ({ context: e, event: t }) =>
									t.type === "showSurveys" &&
									!e.popupCapture &&
									(Ln(t) || e.hiddenPopupSurveys.some((r) => Mn(t, r))),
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
									De("popup-coordinator"),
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
	function wE(e, t, r) {
		var s;
		const n = [],
			o = !!((s = e.urlRules) != null && s.length),
			i = Jl(e);
		return (
			!o && !i
				? n.push("No popup URL target is configured")
				: i
					? ws({
							urlString: t,
							surveyStarted: (r == null ? void 0 : r.state) === "Capture",
							showRules: e.showRules || [],
							followRules: e.followRules || [],
							hideRules: e.hideRules || [],
							device: sr(),
							isInline: !1,
						}) || n.push("URL targeting does not match this page or device")
					: e.urlRules &&
						!Yl(
							t,
							(r == null ? void 0 : r.state) === "Capture"
								? "Follow"
								: "Trigger",
							e.urlRules,
						) &&
						n.push("URL targeting does not match this page"),
			(r == null ? void 0 : r.state) === "Completed" && !Bh(e, r.lastSync)
				? n.push("Retake window has not elapsed")
				: ((r == null ? void 0 : r.state) === "Rejected" ||
							(r == null ? void 0 : r.state) === "NotSelected") &&
						!Vl(e, r.lastSync)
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
	class kE {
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
				cssSelector: t.selector || t.cssSelector || "body",
				cookieConsent: t.consent ?? t.cookieConsent ?? !0,
			};
			(this.actor = wt(n || bE, { input: o, inspect: r })),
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
						var S, E, H, ne, se, T, Z, J, oe;
						const g = (S = o.state) == null ? void 0 : S[h.fullSlug],
							y =
								(E = l == null ? void 0 : l.context.cookieState) == null
									? void 0
									: E[h.fullSlug],
							v =
								y && typeof y.state == "string"
									? { state: y.state, lastSync: y.lastSync }
									: void 0,
							b = Mo({
								traits: o.traits,
								language: (H = o.state) == null ? void 0 : H._l,
								locale: (ne = o.state) == null ? void 0 : ne._l,
							}),
							w = kd(h.audienceRules, b, h.audienceRuleMode),
							_ = a.find((q) => q.id.startsWith(`capture-${h.fullSlug}-`));
						let x = null;
						if (_) {
							const q = _.getSnapshot();
							x = {
								id: _.id,
								state:
									typeof q.value == "string"
										? q.value
										: JSON.stringify(q.value),
								status: q.status,
								currentCard:
									(T = (se = q.context) == null ? void 0 : se.state) == null
										? void 0
										: T.currentCard,
								totalCards:
									(oe =
										(J = (Z = q.context) == null ? void 0 : Z.survey) == null
											? void 0
											: J.cards) == null
										? void 0
										: oe.length,
							};
						}
						const P = u.some((q) => q.fullSlug === h.fullSlug),
							M = o.inlineSurveys.some((q) => q.fullSlug === h.fullSlug),
							A =
								h.renderType === "Popup" && d
									? P
										? "eligible"
										: "ineligible"
									: "not-evaluated",
							I = h.renderType === "Popup" && c === h.fullSlug,
							R =
								h.renderType === "Popup" && l
									? [
											...wE(h, l.context.url, v),
											...kd(
												h.audienceRules,
												Mo({
													traits: l.context.traits,
													language: ar(h, l.context.language, l.context.locale),
													locale: l.context.locale,
												}),
												h.audienceRuleMode,
											),
										]
									: w;
						return (
							h.renderType === "Popup" &&
								!o.consent &&
								R.unshift("Waiting for cookie consent"),
							h.renderType === "Popup" &&
								(o.popupHidden ||
									o.hiddenPopupSurveys.some(
										(q) => q.id === h.id || q.fullSlug === h.fullSlug,
									)) &&
								R.unshift("Popup hidden by the host page"),
							h.renderType === "Popup" &&
								P &&
								!I &&
								c &&
								R.push("Another popup is the current candidate"),
							{
								slug: h.fullSlug,
								id: h.id,
								name: h.name,
								renderType: h.renderType,
								isLive: h.isLive,
								publishingState: h.publishingState,
								numCards: h.numCards,
								eligible: P || M,
								eligibility: A,
								popupCandidate: I,
								capturePercent: h.capturePercent,
								priorityScore: h.priorityScore,
								reasons: R,
								state: g
									? {
											state: String(g.state),
											sessionId: g.sessionId,
											lastSync: g.lastSync
												? new Date(g.lastSync).toISOString()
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
	function bg(e, t) {
		return new kE(e, t);
	}
	const _E = pn({
		actors: {
			captureMachine: eu.provide({
				actions: { storeCookieState: () => {}, clearCookieState: () => {} },
				actors: {
					postCardValue: Me(async () => {}),
					postAcceptedAnswer: Me(async () => {}),
				},
			}),
			loadSurveys: Jz,
			loadFullSurveys: Zl,
			renderSurvey: Hh,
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
			visitorId: je(),
			apiHost: e.apiHost ?? "https://ingest.skyra.no",
			ready: !1,
			previewTarget: e.previewTarget,
			captureMachines: [],
		}),
		id: "Controller machine",
		on: {
			setOrg: {
				target: "#Startup",
				actions: N({ org: ({ event: e }) => e.org }),
			},
			previewSurvey: [
				{
					target: "#PreviewSurvey",
					actions: [
						N({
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
						N({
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
							actions: N({ surveys: ({ event: e }) => e.output }),
							guard: ({ context: e }) => !!e.previewSlug,
						},
						{
							target: "#Ready",
							actions: N({ surveys: ({ event: e }) => e.output }),
						},
					],
					onError: {
						target: "#Idle",
						actions: N({ surveys: [], error: ({ event: e }) => e.error }),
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
										actions: N({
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
									N(({ self: e, context: t, spawn: r }) => {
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
												visitorId: je(),
												sessionId: je(),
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
											Le(({ event: e }) => {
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
	function SE(e, t) {
		return t === "classic" || t === "beta" ? t : "classic";
	}
	function xE(e, t, r = "classic") {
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
	function nu(e, t) {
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
			rendererVariant: SE(n, r.rendererVariant),
			rendererVariantExplicit: r.rendererVariant !== void 0,
			traits: r.traits,
			surveyOverrides: r.surveyOverrides,
			store: r.store,
		};
	}
	function wg(e) {
		return e.split("/")[0];
	}
	const $E = [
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
	function CE(e) {
		const t = e.split(".");
		if (t.length === 1) return t[0];
		if (t.length === 2) return t.join(".");
		if (t.length > 2)
			return $E.includes(t.slice(-2).join(".")) ||
				["com", "net", "org", "gov", "edu", "mil", "co"].includes(t.at(-2))
				? t.slice(-3).join(".")
				: t.slice(-2).join(".");
		console.error("Invalid hostname:", e);
	}
	class IE {
		constructor(t) {
			(this.api = t),
				(this.supportsSessionTraits = !0),
				(this.supportsAcceptedAnswers = !0);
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
						o = No(n.cards, r.context.state, r.context.audienceContext);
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
	class zE {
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
				Ft(`Cookie size: ${a.length} bytes`),
				Ft(r),
				(document.cookie = a);
		}
		removeItem(t, r) {
			this.setItem(t, "", { ...r, expires: -1 });
		}
	}
	function kg(e) {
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
	async function TE(e, t, r, n) {
		var a;
		if (!t || !e) return r;
		await gd(e.getActor(), (l) => !l.matches("Startup"));
		const { value: o, context: i } = e.getSnapshot();
		if (o === "Failed")
			throw new Error(
				"[Skyra] The widget could not start, so nothing was saved.",
			);
		if (!((a = i.organisation) != null && a.widgetStore)) return r;
		const s = hg(t);
		return await s.prepare(n), QT(s);
	}
	async function ou(e, t) {
		const n = await (await fetch(`${e.apiHost}/survey/${t}`)).json();
		return vs.parse(n.survey);
	}
	async function EE(e, t) {
		var p;
		const r = t.survey,
			[n, o] = r.split("/");
		if (!n || !o)
			throw new Error('Invalid survey slug format. Expected "org/survey-name"');
		const i = `skyra.${r.replace(/\//g, ".")}`,
			s = e.cookieStorage.getItem(i);
		if (s)
			try {
				const h = jo.parse(JSON.parse(s));
				if (h.sessionId) {
					const g = await ou(e, r);
					return { sessionId: h.sessionId, surveyId: g.id };
				}
			} catch {}
		const a = e.cookieStorage.getItem("skyra.state");
		let l;
		if (a)
			try {
				l = lr.parse(JSON.parse(a))._id || je();
			} catch {
				l = je();
			}
		else
			(l = je()),
				e.cookieStorage.setItem("skyra.state", JSON.stringify({ _id: l }));
		const u = await ou(e, r),
			d = je();
		let c = "unknown";
		"connection" in navigator &&
			(c =
				(p = navigator == null ? void 0 : navigator.connection) == null
					? void 0
					: p.effectiveType),
			await Sn(
				{
					submissionId: je(),
					event: "SessionInit",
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
		const f = jo.parse({
			sessionId: d,
			state: "Capture",
			lastSync: Date.now(),
		});
		return (
			e.cookieStorage.setItem(i, JSON.stringify(f)),
			{ sessionId: d, surveyId: u.id }
		);
	}
	async function AE(e, t) {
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
			if (((d = jo.parse(JSON.parse(u)).sessionId ?? ""), !d))
				throw new Error("Invalid session state");
		} catch {
			throw new Error(
				"Invalid session state. Call unstable_sessionInit first.",
			);
		}
		const c = e.cookieStorage.getItem("skyra.state");
		if (!c) throw new Error("No visitor ID found");
		const { _id: f } = lr.parse(JSON.parse(c)),
			p = await ou(e, r),
			h = p.cards.find((v) => v.id === n);
		if (!h) throw new Error(`Card ${n} not found in survey ${r}`);
		const { type: g, order: y } = h;
		if (!g) throw new Error(`Card ${n} is missing type information`);
		try {
			const v = {
					submissionId: je(),
					event: "CardValue",
					survey: p.id,
					visitor: f,
					session: d,
					card: n,
					type: g,
					url: e.getUrl(),
					value: o,
					languageCode: e.getLanguage(),
					cardOrder: y,
				},
				b = hs.parse(v);
			await Sn(b, { apiHost: e.apiHost });
			const w = jo.parse({
				sessionId: d,
				state: "Capture",
				lastSync: Date.now(),
			});
			e.cookieStorage.setItem(l, JSON.stringify(w)),
				i && e.cookieStorage.removeItem(l);
		} catch (v) {
			if (v instanceof k1) {
				const b = v.issues.map((w) => w.message).join(", ");
				throw new Error(`Invalid card value: ${b}`);
			}
			throw v;
		}
	}
	function iu(e) {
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
	var su, _g;
	function RE() {
		if (_g) return su;
		(_g = 1),
			(su = i),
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
		function i(f, p, h, g) {
			typeof g > "u" && (g = o()), a(f, "", 0, [], void 0, 0, g);
			var y;
			try {
				n.length === 0
					? (y = JSON.stringify(f, p, h))
					: (y = JSON.stringify(f, c(p), h));
			} catch {
				return JSON.stringify(
					"[unable to serialize, circular reference is too complex to analyze]",
				);
			} finally {
				for (; r.length !== 0; ) {
					var v = r.pop();
					v.length === 4
						? Object.defineProperty(v[0], v[1], v[3])
						: (v[0][v[1]] = v[2]);
				}
			}
			return y;
		}
		function s(f, p, h, g) {
			var y = Object.getOwnPropertyDescriptor(g, h);
			y.get !== void 0
				? y.configurable
					? (Object.defineProperty(g, h, { value: f }), r.push([g, h, p, y]))
					: n.push([p, h, f])
				: ((g[h] = f), r.push([g, h, p]));
		}
		function a(f, p, h, g, y, v, b) {
			v += 1;
			var w;
			if (typeof f == "object" && f !== null) {
				for (w = 0; w < g.length; w++)
					if (g[w] === f) {
						s(t, f, p, y);
						return;
					}
				if (typeof b.depthLimit < "u" && v > b.depthLimit) {
					s(e, f, p, y);
					return;
				}
				if (typeof b.edgesLimit < "u" && h + 1 > b.edgesLimit) {
					s(e, f, p, y);
					return;
				}
				if ((g.push(f), Array.isArray(f)))
					for (w = 0; w < f.length; w++) a(f[w], w, w, g, f, v, b);
				else {
					var _ = Object.keys(f);
					for (w = 0; w < _.length; w++) {
						var x = _[w];
						a(f[x], x, w, g, f, v, b);
					}
				}
				g.pop();
			}
		}
		function l(f, p) {
			return f < p ? -1 : f > p ? 1 : 0;
		}
		function u(f, p, h, g) {
			typeof g > "u" && (g = o());
			var y = d(f, "", 0, [], void 0, 0, g) || f,
				v;
			try {
				n.length === 0
					? (v = JSON.stringify(y, p, h))
					: (v = JSON.stringify(y, c(p), h));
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
			return v;
		}
		function d(f, p, h, g, y, v, b) {
			v += 1;
			var w;
			if (typeof f == "object" && f !== null) {
				for (w = 0; w < g.length; w++)
					if (g[w] === f) {
						s(t, f, p, y);
						return;
					}
				try {
					if (typeof f.toJSON == "function") return;
				} catch {
					return;
				}
				if (typeof b.depthLimit < "u" && v > b.depthLimit) {
					s(e, f, p, y);
					return;
				}
				if (typeof b.edgesLimit < "u" && h + 1 > b.edgesLimit) {
					s(e, f, p, y);
					return;
				}
				if ((g.push(f), Array.isArray(f)))
					for (w = 0; w < f.length; w++) d(f[w], w, w, g, f, v, b);
				else {
					var _ = {},
						x = Object.keys(f).sort(l);
					for (w = 0; w < x.length; w++) {
						var P = x[w];
						d(f[P], P, w, g, f, v, b), (_[P] = f[P]);
					}
					if (typeof y < "u") r.push([y, p, f]), (y[p] = _);
					else return _;
				}
				g.pop();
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
						for (var g = 0; g < n.length; g++) {
							var y = n[g];
							if (y[1] === p && y[0] === h) {
								(h = y[2]), n.splice(g, 1);
								break;
							}
						}
					return f.call(this, p, h);
				}
			);
		}
		return su;
	}
	const Sg = iu(n0);
	var Ts = { exports: {} },
		xg;
	function $g() {
		return (
			xg ||
				((xg = 1),
				(function (e, t) {
					const { hasOwnProperty: r } = Object.prototype,
						n = v();
					(n.configure = v),
						(n.stringify = n),
						(n.default = n),
						(t.stringify = n),
						(t.configure = v),
						(e.exports = n);
					const o = /[\u0000-\u001f\u0022\u005c\ud800-\udfff]/;
					function i(b) {
						return b.length < 5e3 && !o.test(b) ? `"${b}"` : JSON.stringify(b);
					}
					function s(b, w) {
						if (b.length > 200 || w) return b.sort(w);
						for (let _ = 1; _ < b.length; _++) {
							const x = b[_];
							let P = _;
							for (; P !== 0 && b[P - 1] > x; ) (b[P] = b[P - 1]), P--;
							b[P] = x;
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
					function u(b, w, _) {
						b.length < _ && (_ = b.length);
						const x = w === "," ? "" : " ";
						let P = `"0":${x}${b[0]}`;
						for (let M = 1; M < _; M++) P += `${w}"${M}":${x}${b[M]}`;
						return P;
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
						let _;
						if (r.call(b, w) && ((_ = b[w]), typeof _ != "boolean"))
							throw new TypeError(
								`The "${w}" argument must be of type boolean`,
							);
						return _ === void 0 ? !0 : _;
					}
					function p(b, w) {
						let _;
						if (r.call(b, w)) {
							if (((_ = b[w]), typeof _ != "number"))
								throw new TypeError(
									`The "${w}" argument must be of type number`,
								);
							if (!Number.isInteger(_))
								throw new TypeError(`The "${w}" argument must be an integer`);
							if (_ < 1)
								throw new RangeError(`The "${w}" argument must be >= 1`);
						}
						return _ === void 0 ? 1 / 0 : _;
					}
					function h(b) {
						return b === 1 ? "1 item" : `${b} items`;
					}
					function g(b) {
						const w = new Set();
						for (const _ of b)
							(typeof _ == "string" || typeof _ == "number") &&
								w.add(String(_));
						return w;
					}
					function y(b) {
						if (r.call(b, "strict")) {
							const w = b.strict;
							if (typeof w != "boolean")
								throw new TypeError(
									'The "strict" argument must be of type boolean',
								);
							if (w)
								return (_) => {
									let x = `Object can not safely be stringified. Received type ${typeof _}`;
									throw (
										(typeof _ != "function" && (x += ` (${_.toString()})`),
										new Error(x))
									);
								};
						}
					}
					function v(b) {
						b = { ...b };
						const w = y(b);
						w &&
							(b.bigint === void 0 && (b.bigint = !1),
							"circularValue" in b || (b.circularValue = Error));
						const _ = d(b),
							x = f(b, "bigint"),
							P = c(b),
							M = typeof P == "function" ? P : void 0,
							A = p(b, "maximumDepth"),
							I = p(b, "maximumBreadth");
						function R(se, T, Z, J, oe, q) {
							let Q = T[se];
							switch (
								(typeof Q == "object" &&
									Q !== null &&
									typeof Q.toJSON == "function" &&
									(Q = Q.toJSON(se)),
								(Q = J.call(T, se, Q)),
								typeof Q)
							) {
								case "string":
									return i(Q);
								case "object": {
									if (Q === null) return "null";
									if (Z.indexOf(Q) !== -1) return _;
									let G = "",
										ve = ",";
									const Se = q;
									if (Array.isArray(Q)) {
										if (Q.length === 0) return "[]";
										if (A < Z.length + 1) return '"[Array]"';
										Z.push(Q),
											oe !== "" &&
												((q += oe),
												(G += `
${q}`),
												(ve = `,
${q}`));
										const U = Math.min(Q.length, I);
										let ie = 0;
										for (; ie < U - 1; ie++) {
											const ge = R(String(ie), Q, Z, J, oe, q);
											(G += ge !== void 0 ? ge : "null"), (G += ve);
										}
										const ee = R(String(ie), Q, Z, J, oe, q);
										if (
											((G += ee !== void 0 ? ee : "null"), Q.length - 1 > I)
										) {
											const ge = Q.length - I - 1;
											G += `${ve}"... ${h(ge)} not stringified"`;
										}
										return (
											oe !== "" &&
												(G += `
${Se}`),
											Z.pop(),
											`[${G}]`
										);
									}
									let pe = Object.keys(Q);
									const z = pe.length;
									if (z === 0) return "{}";
									if (A < Z.length + 1) return '"[Object]"';
									let O = "",
										K = "";
									oe !== "" &&
										((q += oe),
										(ve = `,
${q}`),
										(O = " "));
									const ue = Math.min(z, I);
									P && !l(Q) && (pe = s(pe, M)), Z.push(Q);
									for (let U = 0; U < ue; U++) {
										const ie = pe[U],
											ee = R(ie, Q, Z, J, oe, q);
										ee !== void 0 &&
											((G += `${K}${i(ie)}:${O}${ee}`), (K = ve));
									}
									if (z > I) {
										const U = z - I;
										(G += `${K}"...":${O}"${h(U)} not stringified"`), (K = ve);
									}
									return (
										oe !== "" &&
											K.length > 1 &&
											(G = `
${q}${G}
${Se}`),
										Z.pop(),
										`{${G}}`
									);
								}
								case "number":
									return isFinite(Q) ? String(Q) : w ? w(Q) : "null";
								case "boolean":
									return Q === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(Q);
								default:
									return w ? w(Q) : void 0;
							}
						}
						function S(se, T, Z, J, oe, q) {
							switch (
								(typeof T == "object" &&
									T !== null &&
									typeof T.toJSON == "function" &&
									(T = T.toJSON(se)),
								typeof T)
							) {
								case "string":
									return i(T);
								case "object": {
									if (T === null) return "null";
									if (Z.indexOf(T) !== -1) return _;
									const Q = q;
									let G = "",
										ve = ",";
									if (Array.isArray(T)) {
										if (T.length === 0) return "[]";
										if (A < Z.length + 1) return '"[Array]"';
										Z.push(T),
											oe !== "" &&
												((q += oe),
												(G += `
${q}`),
												(ve = `,
${q}`));
										const z = Math.min(T.length, I);
										let O = 0;
										for (; O < z - 1; O++) {
											const ue = S(String(O), T[O], Z, J, oe, q);
											(G += ue !== void 0 ? ue : "null"), (G += ve);
										}
										const K = S(String(O), T[O], Z, J, oe, q);
										if (((G += K !== void 0 ? K : "null"), T.length - 1 > I)) {
											const ue = T.length - I - 1;
											G += `${ve}"... ${h(ue)} not stringified"`;
										}
										return (
											oe !== "" &&
												(G += `
${Q}`),
											Z.pop(),
											`[${G}]`
										);
									}
									Z.push(T);
									let Se = "";
									oe !== "" &&
										((q += oe),
										(ve = `,
${q}`),
										(Se = " "));
									let pe = "";
									for (const z of J) {
										const O = S(z, T[z], Z, J, oe, q);
										O !== void 0 &&
											((G += `${pe}${i(z)}:${Se}${O}`), (pe = ve));
									}
									return (
										oe !== "" &&
											pe.length > 1 &&
											(G = `
${q}${G}
${Q}`),
										Z.pop(),
										`{${G}}`
									);
								}
								case "number":
									return isFinite(T) ? String(T) : w ? w(T) : "null";
								case "boolean":
									return T === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(T);
								default:
									return w ? w(T) : void 0;
							}
						}
						function E(se, T, Z, J, oe) {
							switch (typeof T) {
								case "string":
									return i(T);
								case "object": {
									if (T === null) return "null";
									if (typeof T.toJSON == "function") {
										if (((T = T.toJSON(se)), typeof T != "object"))
											return E(se, T, Z, J, oe);
										if (T === null) return "null";
									}
									if (Z.indexOf(T) !== -1) return _;
									const q = oe;
									if (Array.isArray(T)) {
										if (T.length === 0) return "[]";
										if (A < Z.length + 1) return '"[Array]"';
										Z.push(T), (oe += J);
										let O = `
${oe}`;
										const K = `,
${oe}`,
											ue = Math.min(T.length, I);
										let U = 0;
										for (; U < ue - 1; U++) {
											const ee = E(String(U), T[U], Z, J, oe);
											(O += ee !== void 0 ? ee : "null"), (O += K);
										}
										const ie = E(String(U), T[U], Z, J, oe);
										if (
											((O += ie !== void 0 ? ie : "null"), T.length - 1 > I)
										) {
											const ee = T.length - I - 1;
											O += `${K}"... ${h(ee)} not stringified"`;
										}
										return (
											(O += `
${q}`),
											Z.pop(),
											`[${O}]`
										);
									}
									let Q = Object.keys(T);
									const G = Q.length;
									if (G === 0) return "{}";
									if (A < Z.length + 1) return '"[Object]"';
									oe += J;
									const ve = `,
${oe}`;
									let Se = "",
										pe = "",
										z = Math.min(G, I);
									l(T) &&
										((Se += u(T, ve, I)),
										(Q = Q.slice(T.length)),
										(z -= T.length),
										(pe = ve)),
										P && (Q = s(Q, M)),
										Z.push(T);
									for (let O = 0; O < z; O++) {
										const K = Q[O],
											ue = E(K, T[K], Z, J, oe);
										ue !== void 0 && ((Se += `${pe}${i(K)}: ${ue}`), (pe = ve));
									}
									if (G > I) {
										const O = G - I;
										(Se += `${pe}"...": "${h(O)} not stringified"`), (pe = ve);
									}
									return (
										pe !== "" &&
											(Se = `
${oe}${Se}
${q}`),
										Z.pop(),
										`{${Se}}`
									);
								}
								case "number":
									return isFinite(T) ? String(T) : w ? w(T) : "null";
								case "boolean":
									return T === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(T);
								default:
									return w ? w(T) : void 0;
							}
						}
						function H(se, T, Z) {
							switch (typeof T) {
								case "string":
									return i(T);
								case "object": {
									if (T === null) return "null";
									if (typeof T.toJSON == "function") {
										if (((T = T.toJSON(se)), typeof T != "object"))
											return H(se, T, Z);
										if (T === null) return "null";
									}
									if (Z.indexOf(T) !== -1) return _;
									let J = "";
									const oe = T.length !== void 0;
									if (oe && Array.isArray(T)) {
										if (T.length === 0) return "[]";
										if (A < Z.length + 1) return '"[Array]"';
										Z.push(T);
										const Se = Math.min(T.length, I);
										let pe = 0;
										for (; pe < Se - 1; pe++) {
											const O = H(String(pe), T[pe], Z);
											(J += O !== void 0 ? O : "null"), (J += ",");
										}
										const z = H(String(pe), T[pe], Z);
										if (((J += z !== void 0 ? z : "null"), T.length - 1 > I)) {
											const O = T.length - I - 1;
											J += `,"... ${h(O)} not stringified"`;
										}
										return Z.pop(), `[${J}]`;
									}
									let q = Object.keys(T);
									const Q = q.length;
									if (Q === 0) return "{}";
									if (A < Z.length + 1) return '"[Object]"';
									let G = "",
										ve = Math.min(Q, I);
									oe &&
										l(T) &&
										((J += u(T, ",", I)),
										(q = q.slice(T.length)),
										(ve -= T.length),
										(G = ",")),
										P && (q = s(q, M)),
										Z.push(T);
									for (let Se = 0; Se < ve; Se++) {
										const pe = q[Se],
											z = H(pe, T[pe], Z);
										z !== void 0 && ((J += `${G}${i(pe)}:${z}`), (G = ","));
									}
									if (Q > I) {
										const Se = Q - I;
										J += `${G}"...":"${h(Se)} not stringified"`;
									}
									return Z.pop(), `{${J}}`;
								}
								case "number":
									return isFinite(T) ? String(T) : w ? w(T) : "null";
								case "boolean":
									return T === !0 ? "true" : "false";
								case "undefined":
									return;
								case "bigint":
									if (x) return String(T);
								default:
									return w ? w(T) : void 0;
							}
						}
						function ne(se, T, Z) {
							if (arguments.length > 1) {
								let J = "";
								if (
									(typeof Z == "number"
										? (J = " ".repeat(Math.min(Z, 10)))
										: typeof Z == "string" && (J = Z.slice(0, 10)),
									T != null)
								) {
									if (typeof T == "function")
										return R("", { "": se }, [], T, J, "");
									if (Array.isArray(T)) return S("", se, [], g(T), J, "");
								}
								if (J.length !== 0) return E("", se, [], J, "");
							}
							return H("", se, []);
						}
						return ne;
					}
				})(Ts, Ts.exports)),
			Ts.exports
		);
	}
	var au, Cg;
	function PE() {
		var A;
		if (Cg) return au;
		Cg = 1;
		var e = Object.defineProperty,
			t = Object.getOwnPropertyDescriptor,
			r = Object.getOwnPropertyNames,
			n = Object.prototype.hasOwnProperty,
			o = (I, R) => {
				for (var S in R) e(I, S, { get: R[S], enumerable: !0 });
			},
			i = (I, R, S, E) => {
				if ((R && typeof R == "object") || typeof R == "function")
					for (let H of r(R))
						!n.call(I, H) &&
							H !== S &&
							e(I, H, {
								get: () => R[H],
								enumerable: !(E = t(R, H)) || E.enumerable,
							});
				return I;
			},
			s = (I) => i(e({}, "__esModule", { value: !0 }), I),
			a = {};
		o(a, { WebSocket: () => b, default: () => P }),
			(au = s(a)),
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
				constructor(R, S) {
					super("error", S);
					W(this, "message");
					W(this, "error");
					(this.message = R.message), (this.error = R);
				}
			},
			u = class extends Event {
				constructor(R = 1e3, S = "", E) {
					super("close", E);
					W(this, "code");
					W(this, "reason");
					W(this, "wasClean", !0);
					(this.code = R), (this.reason = S);
				}
			},
			d = { Event, ErrorEvent: l, CloseEvent: u };
		function c(I, R) {
			if (!I) throw new Error(R);
		}
		function f(I) {
			return new I.constructor(I.type, I);
		}
		function p(I) {
			return "data" in I
				? new MessageEvent(I.type, I)
				: "code" in I || "reason" in I
					? new u(I.code || 1999, I.reason || "unknown reason", I)
					: "error" in I
						? new l(I.error, I)
						: new Event(I.type, I);
		}
		var h =
				typeof process < "u" &&
				typeof ((A = process.versions) == null ? void 0 : A.node) < "u" &&
				typeof document > "u",
			g = h ? p : f,
			y = {
				maxReconnectionDelay: 1e4,
				minReconnectionDelay: 1e3 + Math.random() * 4e3,
				minUptime: 5e3,
				reconnectionDelayGrowFactor: 1.3,
				connectionTimeout: 4e3,
				maxRetries: 1 / 0,
				maxEnqueuedMessages: 1 / 0,
			},
			v = !1,
			b = class tn extends EventTarget {
				constructor(S, E, H = {}) {
					super();
					W(this, "_ws");
					W(this, "_retryCount", -1);
					W(this, "_uptimeTimeout");
					W(this, "_connectTimeout");
					W(this, "_shouldReconnect", !0);
					W(this, "_connectLock", !1);
					W(this, "_binaryType", "blob");
					W(this, "_closeCalled", !1);
					W(this, "_messageQueue", []);
					W(this, "_debugLogger", console.log.bind(console));
					W(this, "_url");
					W(this, "_protocols");
					W(this, "_options");
					W(this, "onclose", null);
					W(this, "onerror", null);
					W(this, "onmessage", null);
					W(this, "onopen", null);
					W(this, "_handleOpen", (S) => {
						this._debug("open event");
						const { minUptime: E = y.minUptime } = this._options;
						clearTimeout(this._connectTimeout),
							(this._uptimeTimeout = setTimeout(() => this._acceptOpen(), E)),
							c(this._ws, "WebSocket is not defined"),
							(this._ws.binaryType = this._binaryType),
							this._messageQueue.forEach((H) => {
								var ne;
								return (ne = this._ws) == null ? void 0 : ne.send(H);
							}),
							(this._messageQueue = []),
							this.onopen && this.onopen(S),
							this.dispatchEvent(g(S));
					});
					W(this, "_handleMessage", (S) => {
						this._debug("message event"),
							this.onmessage && this.onmessage(S),
							this.dispatchEvent(g(S));
					});
					W(this, "_handleError", (S) => {
						this._debug("error event", S.message),
							this._disconnect(
								void 0,
								S.message === "TIMEOUT" ? "timeout" : void 0,
							),
							this.onerror && this.onerror(S),
							this._debug("exec error listeners"),
							this.dispatchEvent(g(S)),
							this._connect();
					});
					W(this, "_handleClose", (S) => {
						this._debug("close event"),
							this._clearTimeouts(),
							this._shouldReconnect && this._connect(),
							this.onclose && this.onclose(S),
							this.dispatchEvent(g(S));
					});
					(this._url = S),
						(this._protocols = E),
						(this._options = H),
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
					return tn.CONNECTING;
				}
				get OPEN() {
					return tn.OPEN;
				}
				get CLOSING() {
					return tn.CLOSING;
				}
				get CLOSED() {
					return tn.CLOSED;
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
							(E, H) => (
								typeof H == "string"
									? (E += H.length)
									: H instanceof Blob
										? (E += H.size)
										: (E += H.byteLength),
								E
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
							? tn.CLOSED
							: tn.CONNECTING;
				}
				get url() {
					return this._ws ? this._ws.url : "";
				}
				get shouldReconnect() {
					return this._shouldReconnect;
				}
				close(S = 1e3, E) {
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
					this._ws.close(S, E);
				}
				reconnect(S, E) {
					(this._shouldReconnect = !0),
						(this._closeCalled = !1),
						(this._retryCount = -1),
						!this._ws || this._ws.readyState === this.CLOSED
							? this._connect()
							: (this._disconnect(S, E), this._connect());
				}
				send(S) {
					if (this._ws && this._ws.readyState === this.OPEN)
						this._debug("send", S), this._ws.send(S);
					else {
						const { maxEnqueuedMessages: E = y.maxEnqueuedMessages } =
							this._options;
						this._messageQueue.length < E &&
							(this._debug("enqueue", S), this._messageQueue.push(S));
					}
				}
				_debug(...S) {
					this._options.debug && this._debugLogger("RWS>", ...S);
				}
				_getNextDelay() {
					const {
						reconnectionDelayGrowFactor: S = y.reconnectionDelayGrowFactor,
						minReconnectionDelay: E = y.minReconnectionDelay,
						maxReconnectionDelay: H = y.maxReconnectionDelay,
					} = this._options;
					let ne = 0;
					return (
						this._retryCount > 0 &&
							((ne = E * Math.pow(S, this._retryCount - 1)),
							ne > H && (ne = H)),
						this._debug("next delay", ne),
						ne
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
						const E = S();
						if (!E) return Promise.resolve(null);
						if (typeof E == "string" || Array.isArray(E))
							return Promise.resolve(E);
						if (E.then) return E;
					}
					throw Error("Invalid protocols");
				}
				_getNextUrl(S) {
					if (typeof S == "string") return Promise.resolve(S);
					if (typeof S == "function") {
						const E = S();
						if (typeof E == "string") return Promise.resolve(E);
						if (E.then) return E;
					}
					throw Error("Invalid URL");
				}
				_connect() {
					if (this._connectLock || !this._shouldReconnect) return;
					this._connectLock = !0;
					const {
						maxRetries: S = y.maxRetries,
						connectionTimeout: E = y.connectionTimeout,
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
							.then(([H, ne]) => {
								if (this._closeCalled) {
									this._connectLock = !1;
									return;
								}
								!this._options.WebSocket &&
									typeof WebSocket > "u" &&
									!v &&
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
									(v = !0));
								const se = this._options.WebSocket || WebSocket;
								this._debug("connect", { url: H, protocols: ne }),
									(this._ws = ne ? new se(H, ne) : new se(H)),
									(this._ws.binaryType = this._binaryType),
									(this._connectLock = !1),
									this._addListeners(),
									(this._connectTimeout = setTimeout(
										() => this._handleTimeout(),
										E,
									));
							})
							.catch((H) => {
								(this._connectLock = !1),
									this._handleError(new d.ErrorEvent(Error(H.message), this));
							});
				}
				_handleTimeout() {
					this._debug("timeout event"),
						this._handleError(new d.ErrorEvent(Error("TIMEOUT"), this));
				}
				_disconnect(S = 1e3, E) {
					if ((this._clearTimeouts(), !!this._ws)) {
						this._removeListeners();
						try {
							this._ws.close(S, E),
								this._handleClose(new d.CloseEvent(S, E, this));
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
			w = (I) => I[1] !== null && I[1] !== void 0;
		function _() {
			if (typeof crypto < "u" && crypto.randomUUID) return crypto.randomUUID();
			let I = new Date().getTime(),
				R =
					(typeof performance < "u" &&
						performance.now &&
						performance.now() * 1e3) ||
					0;
			return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
				/[xy]/g,
				function (S) {
					let E = Math.random() * 16;
					return (
						I > 0
							? ((E = ((I + E) % 16) | 0), (I = Math.floor(I / 16)))
							: ((E = ((R + E) % 16) | 0), (R = Math.floor(R / 16))),
						(S === "x" ? E : (E & 3) | 8).toString(16)
					);
				},
			);
		}
		function x(I, R, S = {}) {
			const {
				host: E,
				path: H,
				protocol: ne,
				room: se,
				party: T,
				query: Z,
			} = I;
			let J = E.replace(/^(http|https|ws|wss):\/\//, "");
			if ((J.endsWith("/") && (J = J.slice(0, -1)), H && H.startsWith("/")))
				throw new Error("path must not start with a slash");
			const oe = T ?? "main",
				q = H ? `/${H}` : "",
				Q =
					ne ||
					(J.startsWith("localhost:") ||
					J.startsWith("127.0.0.1:") ||
					J.startsWith("192.168.") ||
					J.startsWith("10.") ||
					(J.startsWith("172.") &&
						J.split(".")[1] >= "16" &&
						J.split(".")[1] <= "31") ||
					J.startsWith("[::ffff:7f00:1]:")
						? R
						: R + "s"),
				G = `${Q}://${J}/${T ? `parties/${T}` : "party"}/${se}${q}`,
				ve = (pe = {}) =>
					`${G}?${new URLSearchParams([...Object.entries(S), ...Object.entries(pe).filter(w)])}`,
				Se = typeof Z == "function" ? async () => ve(await Z()) : ve(Z);
			return {
				host: J,
				path: q,
				room: se,
				name: oe,
				protocol: Q,
				partyUrl: G,
				urlProvider: Se,
			};
		}
		var P = class extends b {
			constructor(R) {
				const S = M(R);
				super(S.urlProvider, S.protocols, S.socketOptions);
				W(this, "_pk");
				W(this, "_pkurl");
				W(this, "name");
				W(this, "room");
				W(this, "host");
				W(this, "path");
				(this.partySocketOptions = R), this.setWSProperties(S);
			}
			updateProperties(R) {
				const S = M({
					...this.partySocketOptions,
					...R,
					host: R.host ?? this.host,
					room: R.room ?? this.room,
					path: R.path ?? this.path,
				});
				(this._url = S.urlProvider),
					(this._protocols = S.protocols),
					(this._options = S.socketOptions),
					this.setWSProperties(S);
			}
			setWSProperties(R) {
				const { _pk: S, _pkurl: E, name: H, room: ne, host: se, path: T } = R;
				(this._pk = S),
					(this._pkurl = E),
					(this.name = H),
					(this.room = ne),
					(this.host = se),
					(this.path = T);
			}
			reconnect(R, S) {
				if (!this.room || !this.host)
					throw new Error(
						"The room and host must be set before connecting, use `updateProperties` method to set them or pass them to the constructor.",
					);
				super.reconnect(R, S);
			}
			get id() {
				return this._pk;
			}
			get roomUrl() {
				return this._pkurl;
			}
			static async fetch(R, S) {
				const E = x(R, "http"),
					H =
						typeof E.urlProvider == "string"
							? E.urlProvider
							: await E.urlProvider();
				return (R.fetch ?? fetch)(H, S);
			}
		};
		function M(I) {
			const {
					id: R,
					host: S,
					path: E,
					party: H,
					room: ne,
					protocol: se,
					query: T,
					protocols: Z,
					...J
				} = I,
				oe = R || _(),
				q = x(I, "ws", { _pk: oe });
			return {
				_pk: oe,
				_pkurl: q.partyUrl,
				name: q.name,
				room: q.room,
				host: q.host,
				path: q.path,
				protocols: Z,
				socketOptions: J,
				urlProvider: q.urlProvider,
			};
		} /*!
		 * Reconnecting WebSocket
		 * by Pedro Ladaria <pedro.ladaria@gmail.com>
		 * https://github.com/pladaria/reconnecting-websocket
		 * License MIT
		 */
		return au;
	}
	var OE = (function () {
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
		Ig = (function () {
			function e(t) {
				(this.generateIdentifier = t), (this.kv = new OE());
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
		ME = (function () {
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
		LE = (function (e) {
			ME(t, e);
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
		})(Ig),
		NE = function (e, t) {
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
	function DE(e) {
		if ("values" in Object) return Object.values(e);
		var t = [];
		for (var r in e) e.hasOwnProperty(r) && t.push(e[r]);
		return t;
	}
	function jE(e, t) {
		var r = DE(e);
		if ("find" in r) return r.find(t);
		for (var n = r, o = 0; o < n.length; o++) {
			var i = n[o];
			if (t(i)) return i;
		}
	}
	function jn(e, t) {
		Object.entries(e).forEach(function (r) {
			var n = NE(r, 2),
				o = n[0],
				i = n[1];
			return t(i, o);
		});
	}
	function Es(e, t) {
		return e.indexOf(t) !== -1;
	}
	function zg(e, t) {
		for (var r = 0; r < e.length; r++) {
			var n = e[r];
			if (t(n)) return n;
		}
	}
	var BE = (function () {
			function e() {
				this.transfomers = {};
			}
			return (
				(e.prototype.register = function (t) {
					this.transfomers[t.name] = t;
				}),
				(e.prototype.findApplicable = function (t) {
					return jE(this.transfomers, function (r) {
						return r.isApplicable(t);
					});
				}),
				(e.prototype.findByName = function (t) {
					return this.transfomers[t];
				}),
				e
			);
		})(),
		UE = function (e) {
			return Object.prototype.toString.call(e).slice(8, -1);
		},
		Tg = function (e) {
			return typeof e > "u";
		},
		FE = function (e) {
			return e === null;
		},
		Bo = function (e) {
			return typeof e != "object" || e === null || e === Object.prototype
				? !1
				: Object.getPrototypeOf(e) === null
					? !0
					: Object.getPrototypeOf(e) === Object.prototype;
		},
		lu = function (e) {
			return Bo(e) && Object.keys(e).length === 0;
		},
		ur = function (e) {
			return Array.isArray(e);
		},
		HE = function (e) {
			return typeof e == "string";
		},
		VE = function (e) {
			return typeof e == "number" && !isNaN(e);
		},
		ZE = function (e) {
			return typeof e == "boolean";
		},
		qE = function (e) {
			return e instanceof RegExp;
		},
		Uo = function (e) {
			return e instanceof Map;
		},
		Fo = function (e) {
			return e instanceof Set;
		},
		Eg = function (e) {
			return UE(e) === "Symbol";
		},
		WE = function (e) {
			return e instanceof Date && !isNaN(e.valueOf());
		},
		KE = function (e) {
			return e instanceof Error;
		},
		Ag = function (e) {
			return typeof e == "number" && isNaN(e);
		},
		JE = function (e) {
			return ZE(e) || FE(e) || Tg(e) || VE(e) || HE(e) || Eg(e);
		},
		GE = function (e) {
			return typeof e == "bigint";
		},
		YE = function (e) {
			return e === 1 / 0 || e === -1 / 0;
		},
		XE = function (e) {
			return ArrayBuffer.isView(e) && !(e instanceof DataView);
		},
		QE = function (e) {
			return e instanceof URL;
		},
		Rg = function (e) {
			return e.replace(/\./g, "\\.");
		},
		uu = function (e) {
			return e.map(String).map(Rg).join(".");
		},
		Ho = function (e) {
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
		cu = function () {
			return (
				(cu =
					Object.assign ||
					function (e) {
						for (var t, r = 1, n = arguments.length; r < n; r++) {
							t = arguments[r];
							for (var o in t)
								Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
						}
						return e;
					}),
				cu.apply(this, arguments)
			);
		},
		du = function (e, t) {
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
		pu = function (e, t) {
			for (var r = 0, n = t.length, o = e.length; r < n; r++, o++) e[o] = t[r];
			return e;
		};
	function xt(e, t, r, n) {
		return { isApplicable: e, annotation: t, transform: r, untransform: n };
	}
	var Pg = [
		xt(
			Tg,
			"undefined",
			function () {
				return null;
			},
			function () {},
		),
		xt(
			GE,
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
		xt(
			WE,
			"Date",
			function (e) {
				return e.toISOString();
			},
			function (e) {
				return new Date(e);
			},
		),
		xt(
			KE,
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
		xt(
			qE,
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
		xt(
			Fo,
			"set",
			function (e) {
				return pu([], du(e.values()));
			},
			function (e) {
				return new Set(e);
			},
		),
		xt(
			Uo,
			"map",
			function (e) {
				return pu([], du(e.entries()));
			},
			function (e) {
				return new Map(e);
			},
		),
		xt(
			function (e) {
				return Ag(e) || YE(e);
			},
			"number",
			function (e) {
				return Ag(e) ? "NaN" : e > 0 ? "Infinity" : "-Infinity";
			},
			Number,
		),
		xt(
			function (e) {
				return e === 0 && 1 / e === -1 / 0;
			},
			"number",
			function () {
				return "-0";
			},
			Number,
		),
		xt(
			QE,
			"URL",
			function (e) {
				return e.toString();
			},
			function (e) {
				return new URL(e);
			},
		),
	];
	function As(e, t, r, n) {
		return { isApplicable: e, annotation: t, transform: r, untransform: n };
	}
	var Og = As(
			function (e, t) {
				if (Eg(e)) {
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
		e2 = [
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
		Mg = As(
			XE,
			function (e) {
				return ["typed-array", e.constructor.name];
			},
			function (e) {
				return pu([], du(e));
			},
			function (e, t) {
				var r = e2[t[1]];
				if (!r) throw new Error("Trying to deserialize unknown typed array");
				return new r(e);
			},
		);
	function Lg(e, t) {
		if (e != null && e.constructor) {
			var r = !!t.classRegistry.getIdentifier(e.constructor);
			return r;
		}
		return !1;
	}
	var Ng = As(
			Lg,
			function (e, t) {
				var r = t.classRegistry.getIdentifier(e.constructor);
				return ["class", r];
			},
			function (e, t) {
				var r = t.classRegistry.getAllowedProps(e.constructor);
				if (!r) return cu({}, e);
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
		Dg = As(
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
		t2 = [Ng, Og, Dg, Mg],
		jg = function (e, t) {
			var r = zg(t2, function (o) {
				return o.isApplicable(e, t);
			});
			if (r) return { value: r.transform(e, t), type: r.annotation(e, t) };
			var n = zg(Pg, function (o) {
				return o.isApplicable(e, t);
			});
			if (n) return { value: n.transform(e, t), type: n.annotation };
		},
		Bg = {};
	Pg.forEach(function (e) {
		Bg[e.annotation] = e;
	});
	var r2 = function (e, t, r) {
			if (ur(t))
				switch (t[0]) {
					case "symbol":
						return Og.untransform(e, t, r);
					case "class":
						return Ng.untransform(e, t, r);
					case "custom":
						return Dg.untransform(e, t, r);
					case "typed-array":
						return Mg.untransform(e, t, r);
					default:
						throw new Error("Unknown transformation: " + t);
				}
			else {
				var n = Bg[t];
				if (!n) throw new Error("Unknown transformation: " + t);
				return n.untransform(e, r);
			}
		},
		Bn = function (e, t) {
			for (var r = e.keys(); t > 0; ) r.next(), t--;
			return r.next().value;
		};
	function Ug(e) {
		if (Es(e, "__proto__"))
			throw new Error("__proto__ is not allowed as a property");
		if (Es(e, "prototype"))
			throw new Error("prototype is not allowed as a property");
		if (Es(e, "constructor"))
			throw new Error("constructor is not allowed as a property");
	}
	var n2 = function (e, t) {
			Ug(t);
			for (var r = 0; r < t.length; r++) {
				var n = t[r];
				if (Fo(e)) e = Bn(e, +n);
				else if (Uo(e)) {
					var o = +n,
						i = +t[++r] == 0 ? "key" : "value",
						s = Bn(e, o);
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
		fu = function (e, t, r) {
			if ((Ug(t), t.length === 0)) return r(e);
			for (var n = e, o = 0; o < t.length - 1; o++) {
				var i = t[o];
				if (ur(n)) {
					var s = +i;
					n = n[s];
				} else if (Bo(n)) n = n[i];
				else if (Fo(n)) {
					var a = +i;
					n = Bn(n, a);
				} else if (Uo(n)) {
					var l = o === t.length - 2;
					if (l) break;
					var a = +i,
						u = +t[++o] == 0 ? "key" : "value",
						d = Bn(n, a);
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
			if ((ur(n) ? (n[+c] = r(n[+c])) : Bo(n) && (n[c] = r(n[c])), Fo(n))) {
				var f = Bn(n, +c),
					p = r(f);
				f !== p && (n.delete(f), n.add(p));
			}
			if (Uo(n)) {
				var a = +t[t.length - 2],
					h = Bn(n, a),
					u = +c == 0 ? "key" : "value";
				switch (u) {
					case "key": {
						var g = r(h);
						n.set(g, n.get(h)), g !== h && n.delete(h);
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
		Ht = function (e, t) {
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
		cr = function (e, t) {
			for (var r = 0, n = t.length, o = e.length; r < n; r++, o++) e[o] = t[r];
			return e;
		};
	function hu(e, t, r) {
		if ((r === void 0 && (r = []), !!e)) {
			if (!ur(e)) {
				jn(e, function (s, a) {
					return hu(s, t, cr(cr([], Ht(r)), Ht(Ho(a))));
				});
				return;
			}
			var n = Ht(e, 2),
				o = n[0],
				i = n[1];
			i &&
				jn(i, function (s, a) {
					hu(s, t, cr(cr([], Ht(r)), Ht(Ho(a))));
				}),
				t(o, r);
		}
	}
	function o2(e, t, r) {
		return (
			hu(t, function (n, o) {
				e = fu(e, o, function (i) {
					return r2(i, n, r);
				});
			}),
			e
		);
	}
	function i2(e, t) {
		function r(s, a) {
			var l = n2(e, Ho(a));
			s.map(Ho).forEach(function (u) {
				e = fu(e, u, function () {
					return l;
				});
			});
		}
		if (ur(t)) {
			var n = Ht(t, 2),
				o = n[0],
				i = n[1];
			o.forEach(function (s) {
				e = fu(e, Ho(s), function () {
					return e;
				});
			}),
				i && jn(i, r);
		} else jn(t, r);
		return e;
	}
	var s2 = function (e, t) {
		return Bo(e) || ur(e) || Uo(e) || Fo(e) || Lg(e, t);
	};
	function a2(e, t, r) {
		var n = r.get(e);
		n ? n.push(t) : r.set(e, [t]);
	}
	function l2(e, t) {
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
					var i = Ht(o),
						s = i[0],
						a = i.slice(1);
					s.length === 0 ? (n = a.map(uu)) : (r[uu(s)] = a.map(uu));
				}
			}),
			n ? (lu(r) ? [n] : [n, r]) : lu(r) ? void 0 : r
		);
	}
	var Fg = function (e, t, r, n, o, i, s) {
		var a;
		o === void 0 && (o = []),
			i === void 0 && (i = []),
			s === void 0 && (s = new Map());
		var l = JE(e);
		if (!l) {
			a2(e, o, t);
			var u = s.get(e);
			if (u) return n ? { transformedValue: null } : u;
		}
		if (!s2(e, r)) {
			var d = jg(e, r),
				c = d
					? { transformedValue: d.value, annotations: [d.type] }
					: { transformedValue: e };
			return l || s.set(e, c), c;
		}
		if (Es(i, e)) return { transformedValue: null };
		var f = jg(e, r),
			p = (a = f == null ? void 0 : f.value) !== null && a !== void 0 ? a : e,
			h = ur(p) ? [] : {},
			g = {};
		jn(p, function (v, b) {
			var w = Fg(v, t, r, n, cr(cr([], Ht(o)), [b]), cr(cr([], Ht(i)), [e]), s);
			(h[b] = w.transformedValue),
				ur(w.annotations)
					? (g[b] = w.annotations)
					: Bo(w.annotations) &&
						jn(w.annotations, function (_, x) {
							g[Rg(b) + "." + x] = _;
						});
		});
		var y = lu(g)
			? { transformedValue: h, annotations: f ? [f.type] : void 0 }
			: { transformedValue: h, annotations: f ? [f.type, g] : g };
		return l || s.set(e, y), y;
	};
	function Hg(e) {
		return Object.prototype.toString.call(e).slice(8, -1);
	}
	function Vg(e) {
		return Hg(e) === "Array";
	}
	function u2(e) {
		if (Hg(e) !== "Object") return !1;
		const t = Object.getPrototypeOf(e);
		return !!t && t.constructor === Object && t === Object.prototype;
	}
	function c2(e, t, r, n, o) {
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
	function gu(e, t = {}) {
		if (Vg(e)) return e.map((o) => gu(o, t));
		if (!u2(e)) return e;
		const r = Object.getOwnPropertyNames(e),
			n = Object.getOwnPropertySymbols(e);
		return [...r, ...n].reduce((o, i) => {
			if (Vg(t.props) && !t.props.includes(i)) return o;
			const s = e[i],
				a = gu(s, t);
			return c2(o, i, a, e, t.nonenumerable), o;
		}, {});
	}
	var Fr = function () {
			return (
				(Fr =
					Object.assign ||
					function (e) {
						for (var t, r = 1, n = arguments.length; r < n; r++) {
							t = arguments[r];
							for (var o in t)
								Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
						}
						return e;
					}),
				Fr.apply(this, arguments)
			);
		},
		d2 = function (e, t) {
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
		p2 = function (e, t) {
			for (var r = 0, n = t.length, o = e.length; r < n; r++, o++) e[o] = t[r];
			return e;
		},
		$t = (function () {
			function e(t) {
				var r = t === void 0 ? {} : t,
					n = r.dedupe,
					o = n === void 0 ? !1 : n;
				(this.classRegistry = new LE()),
					(this.symbolRegistry = new Ig(function (i) {
						var s;
						return (s = i.description) !== null && s !== void 0 ? s : "";
					})),
					(this.customTransformerRegistry = new BE()),
					(this.allowedErrorProps = []),
					(this.dedupe = o);
			}
			return (
				(e.prototype.serialize = function (t) {
					var r = new Map(),
						n = Fg(t, r, this, this.dedupe),
						o = { json: n.transformedValue };
					n.annotations &&
						(o.meta = Fr(Fr({}, o.meta), { values: n.annotations }));
					var i = l2(r, this.dedupe);
					return (
						i && (o.meta = Fr(Fr({}, o.meta), { referentialEqualities: i })), o
					);
				}),
				(e.prototype.deserialize = function (t) {
					var r = t.json,
						n = t.meta,
						o = gu(r);
					return (
						n != null && n.values && (o = o2(o, n.values, this)),
						n != null &&
							n.referentialEqualities &&
							(o = i2(o, n.referentialEqualities)),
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
					this.customTransformerRegistry.register(Fr({ name: r }, t));
				}),
				(e.prototype.allowErrorProps = function () {
					for (var t, r = [], n = 0; n < arguments.length; n++)
						r[n] = arguments[n];
					(t = this.allowedErrorProps).push.apply(t, p2([], d2(r)));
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
		f2 = $t.serialize,
		h2 = $t.deserialize,
		g2 = $t.stringify,
		m2 = $t.parse,
		y2 = $t.registerClass,
		v2 = $t.registerCustom,
		b2 = $t.registerSymbol,
		w2 = $t.allowErrorProps;
	const k2 = iu(
		Object.freeze(
			Object.defineProperty(
				{
					__proto__: null,
					SuperJSON: $t,
					allowErrorProps: w2,
					default: $t,
					deserialize: h2,
					parse: m2,
					registerClass: y2,
					registerCustom: v2,
					registerSymbol: b2,
					serialize: f2,
					stringify: g2,
				},
				Symbol.toStringTag,
				{ value: "Module" },
			),
		),
	);
	var mu = {},
		Vo = {},
		Rs = {},
		Zg;
	function qg() {
		if (Zg) return Rs;
		(Zg = 1),
			Object.defineProperty(Rs, "__esModule", { value: !0 }),
			(Rs.default = r);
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
		return Rs;
	}
	var Un = {},
		Zo = {},
		qo = {},
		Wg;
	function _2() {
		if (Wg) return qo;
		(Wg = 1),
			Object.defineProperty(qo, "__esModule", { value: !0 }),
			(qo.default = void 0);
		var e =
			/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
		return (qo.default = e), qo;
	}
	var Kg;
	function Ps() {
		if (Kg) return Zo;
		(Kg = 1),
			Object.defineProperty(Zo, "__esModule", { value: !0 }),
			(Zo.default = void 0);
		var e = t(_2());
		function t(o) {
			return o && o.__esModule ? o : { default: o };
		}
		function r(o) {
			return typeof o == "string" && e.default.test(o);
		}
		var n = r;
		return (Zo.default = n), Zo;
	}
	var Jg;
	function Os() {
		if (Jg) return Un;
		(Jg = 1),
			Object.defineProperty(Un, "__esModule", { value: !0 }),
			(Un.default = void 0),
			(Un.unsafeStringify = n);
		var e = t(Ps());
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
		return (Un.default = i), Un;
	}
	var Gg;
	function S2() {
		if (Gg) return Vo;
		(Gg = 1),
			Object.defineProperty(Vo, "__esModule", { value: !0 }),
			(Vo.default = void 0);
		var e = r(qg()),
			t = Os();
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
				g = u.clockseq !== void 0 ? u.clockseq : o;
			if (h == null || g == null) {
				const x = u.random || (u.rng || e.default)();
				h == null && (h = n = [x[0] | 1, x[1], x[2], x[3], x[4], x[5]]),
					g == null && (g = o = ((x[6] << 8) | x[7]) & 16383);
			}
			let y = u.msecs !== void 0 ? u.msecs : Date.now(),
				v = u.nsecs !== void 0 ? u.nsecs : s + 1;
			const b = y - i + (v - s) / 1e4;
			if (
				(b < 0 && u.clockseq === void 0 && (g = (g + 1) & 16383),
				(b < 0 || y > i) && u.nsecs === void 0 && (v = 0),
				v >= 1e4)
			)
				throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
			(i = y), (s = v), (o = g), (y += 122192928e5);
			const w = ((y & 268435455) * 1e4 + v) % 4294967296;
			(p[f++] = (w >>> 24) & 255),
				(p[f++] = (w >>> 16) & 255),
				(p[f++] = (w >>> 8) & 255),
				(p[f++] = w & 255);
			const _ = ((y / 4294967296) * 1e4) & 268435455;
			(p[f++] = (_ >>> 8) & 255),
				(p[f++] = _ & 255),
				(p[f++] = ((_ >>> 24) & 15) | 16),
				(p[f++] = (_ >>> 16) & 255),
				(p[f++] = (g >>> 8) | 128),
				(p[f++] = g & 255);
			for (let x = 0; x < 6; ++x) p[f + x] = h[x];
			return d || (0, t.unsafeStringify)(p);
		}
		var l = a;
		return (Vo.default = l), Vo;
	}
	var Wo = {},
		dr = {},
		Ko = {},
		Yg;
	function Xg() {
		if (Yg) return Ko;
		(Yg = 1),
			Object.defineProperty(Ko, "__esModule", { value: !0 }),
			(Ko.default = void 0);
		var e = t(Ps());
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
		return (Ko.default = n), Ko;
	}
	var Qg;
	function em() {
		if (Qg) return dr;
		(Qg = 1),
			Object.defineProperty(dr, "__esModule", { value: !0 }),
			(dr.URL = dr.DNS = void 0),
			(dr.default = s);
		var e = Os(),
			t = r(Xg());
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
		dr.DNS = o;
		const i = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
		dr.URL = i;
		function s(a, l, u) {
			function d(c, f, p, h) {
				var g;
				if (
					(typeof c == "string" && (c = n(c)),
					typeof f == "string" && (f = (0, t.default)(f)),
					((g = f) === null || g === void 0 ? void 0 : g.length) !== 16)
				)
					throw TypeError(
						"Namespace must be array-like (16 iterable integer values, 0-255)",
					);
				let y = new Uint8Array(16 + c.length);
				if (
					(y.set(f),
					y.set(c, f.length),
					(y = u(y)),
					(y[6] = (y[6] & 15) | l),
					(y[8] = (y[8] & 63) | 128),
					p)
				) {
					h = h || 0;
					for (let v = 0; v < 16; ++v) p[h + v] = y[v];
					return p;
				}
				return (0, e.unsafeStringify)(y);
			}
			try {
				d.name = a;
			} catch {}
			return (d.DNS = o), (d.URL = i), d;
		}
		return dr;
	}
	var Jo = {},
		tm;
	function x2() {
		if (tm) return Jo;
		(tm = 1),
			Object.defineProperty(Jo, "__esModule", { value: !0 }),
			(Jo.default = void 0);
		function e(p) {
			if (typeof p == "string") {
				const h = unescape(encodeURIComponent(p));
				p = new Uint8Array(h.length);
				for (let g = 0; g < h.length; ++g) p[g] = h.charCodeAt(g);
			}
			return t(n(o(p), p.length * 8));
		}
		function t(p) {
			const h = [],
				g = p.length * 32,
				y = "0123456789abcdef";
			for (let v = 0; v < g; v += 8) {
				const b = (p[v >> 5] >>> (v % 32)) & 255,
					w = parseInt(y.charAt((b >>> 4) & 15) + y.charAt(b & 15), 16);
				h.push(w);
			}
			return h;
		}
		function r(p) {
			return (((p + 64) >>> 9) << 4) + 14 + 1;
		}
		function n(p, h) {
			(p[h >> 5] |= 128 << (h % 32)), (p[r(h) - 1] = h);
			let g = 1732584193,
				y = -271733879,
				v = -1732584194,
				b = 271733878;
			for (let w = 0; w < p.length; w += 16) {
				const _ = g,
					x = y,
					P = v,
					M = b;
				(g = l(g, y, v, b, p[w], 7, -680876936)),
					(b = l(b, g, y, v, p[w + 1], 12, -389564586)),
					(v = l(v, b, g, y, p[w + 2], 17, 606105819)),
					(y = l(y, v, b, g, p[w + 3], 22, -1044525330)),
					(g = l(g, y, v, b, p[w + 4], 7, -176418897)),
					(b = l(b, g, y, v, p[w + 5], 12, 1200080426)),
					(v = l(v, b, g, y, p[w + 6], 17, -1473231341)),
					(y = l(y, v, b, g, p[w + 7], 22, -45705983)),
					(g = l(g, y, v, b, p[w + 8], 7, 1770035416)),
					(b = l(b, g, y, v, p[w + 9], 12, -1958414417)),
					(v = l(v, b, g, y, p[w + 10], 17, -42063)),
					(y = l(y, v, b, g, p[w + 11], 22, -1990404162)),
					(g = l(g, y, v, b, p[w + 12], 7, 1804603682)),
					(b = l(b, g, y, v, p[w + 13], 12, -40341101)),
					(v = l(v, b, g, y, p[w + 14], 17, -1502002290)),
					(y = l(y, v, b, g, p[w + 15], 22, 1236535329)),
					(g = u(g, y, v, b, p[w + 1], 5, -165796510)),
					(b = u(b, g, y, v, p[w + 6], 9, -1069501632)),
					(v = u(v, b, g, y, p[w + 11], 14, 643717713)),
					(y = u(y, v, b, g, p[w], 20, -373897302)),
					(g = u(g, y, v, b, p[w + 5], 5, -701558691)),
					(b = u(b, g, y, v, p[w + 10], 9, 38016083)),
					(v = u(v, b, g, y, p[w + 15], 14, -660478335)),
					(y = u(y, v, b, g, p[w + 4], 20, -405537848)),
					(g = u(g, y, v, b, p[w + 9], 5, 568446438)),
					(b = u(b, g, y, v, p[w + 14], 9, -1019803690)),
					(v = u(v, b, g, y, p[w + 3], 14, -187363961)),
					(y = u(y, v, b, g, p[w + 8], 20, 1163531501)),
					(g = u(g, y, v, b, p[w + 13], 5, -1444681467)),
					(b = u(b, g, y, v, p[w + 2], 9, -51403784)),
					(v = u(v, b, g, y, p[w + 7], 14, 1735328473)),
					(y = u(y, v, b, g, p[w + 12], 20, -1926607734)),
					(g = d(g, y, v, b, p[w + 5], 4, -378558)),
					(b = d(b, g, y, v, p[w + 8], 11, -2022574463)),
					(v = d(v, b, g, y, p[w + 11], 16, 1839030562)),
					(y = d(y, v, b, g, p[w + 14], 23, -35309556)),
					(g = d(g, y, v, b, p[w + 1], 4, -1530992060)),
					(b = d(b, g, y, v, p[w + 4], 11, 1272893353)),
					(v = d(v, b, g, y, p[w + 7], 16, -155497632)),
					(y = d(y, v, b, g, p[w + 10], 23, -1094730640)),
					(g = d(g, y, v, b, p[w + 13], 4, 681279174)),
					(b = d(b, g, y, v, p[w], 11, -358537222)),
					(v = d(v, b, g, y, p[w + 3], 16, -722521979)),
					(y = d(y, v, b, g, p[w + 6], 23, 76029189)),
					(g = d(g, y, v, b, p[w + 9], 4, -640364487)),
					(b = d(b, g, y, v, p[w + 12], 11, -421815835)),
					(v = d(v, b, g, y, p[w + 15], 16, 530742520)),
					(y = d(y, v, b, g, p[w + 2], 23, -995338651)),
					(g = c(g, y, v, b, p[w], 6, -198630844)),
					(b = c(b, g, y, v, p[w + 7], 10, 1126891415)),
					(v = c(v, b, g, y, p[w + 14], 15, -1416354905)),
					(y = c(y, v, b, g, p[w + 5], 21, -57434055)),
					(g = c(g, y, v, b, p[w + 12], 6, 1700485571)),
					(b = c(b, g, y, v, p[w + 3], 10, -1894986606)),
					(v = c(v, b, g, y, p[w + 10], 15, -1051523)),
					(y = c(y, v, b, g, p[w + 1], 21, -2054922799)),
					(g = c(g, y, v, b, p[w + 8], 6, 1873313359)),
					(b = c(b, g, y, v, p[w + 15], 10, -30611744)),
					(v = c(v, b, g, y, p[w + 6], 15, -1560198380)),
					(y = c(y, v, b, g, p[w + 13], 21, 1309151649)),
					(g = c(g, y, v, b, p[w + 4], 6, -145523070)),
					(b = c(b, g, y, v, p[w + 11], 10, -1120210379)),
					(v = c(v, b, g, y, p[w + 2], 15, 718787259)),
					(y = c(y, v, b, g, p[w + 9], 21, -343485551)),
					(g = i(g, _)),
					(y = i(y, x)),
					(v = i(v, P)),
					(b = i(b, M));
			}
			return [g, y, v, b];
		}
		function o(p) {
			if (p.length === 0) return [];
			const h = p.length * 8,
				g = new Uint32Array(r(h));
			for (let y = 0; y < h; y += 8) g[y >> 5] |= (p[y / 8] & 255) << (y % 32);
			return g;
		}
		function i(p, h) {
			const g = (p & 65535) + (h & 65535);
			return (((p >> 16) + (h >> 16) + (g >> 16)) << 16) | (g & 65535);
		}
		function s(p, h) {
			return (p << h) | (p >>> (32 - h));
		}
		function a(p, h, g, y, v, b) {
			return i(s(i(i(h, p), i(y, b)), v), g);
		}
		function l(p, h, g, y, v, b, w) {
			return a((h & g) | (~h & y), p, h, v, b, w);
		}
		function u(p, h, g, y, v, b, w) {
			return a((h & y) | (g & ~y), p, h, v, b, w);
		}
		function d(p, h, g, y, v, b, w) {
			return a(h ^ g ^ y, p, h, v, b, w);
		}
		function c(p, h, g, y, v, b, w) {
			return a(g ^ (h | ~y), p, h, v, b, w);
		}
		var f = e;
		return (Jo.default = f), Jo;
	}
	var rm;
	function $2() {
		if (rm) return Wo;
		(rm = 1),
			Object.defineProperty(Wo, "__esModule", { value: !0 }),
			(Wo.default = void 0);
		var e = r(em()),
			t = r(x2());
		function r(i) {
			return i && i.__esModule ? i : { default: i };
		}
		var o = (0, e.default)("v3", 48, t.default);
		return (Wo.default = o), Wo;
	}
	var Go = {},
		Yo = {},
		nm;
	function C2() {
		if (nm) return Yo;
		(nm = 1),
			Object.defineProperty(Yo, "__esModule", { value: !0 }),
			(Yo.default = void 0);
		var t = {
			randomUUID:
				typeof crypto < "u" &&
				crypto.randomUUID &&
				crypto.randomUUID.bind(crypto),
		};
		return (Yo.default = t), Yo;
	}
	var om;
	function I2() {
		if (om) return Go;
		(om = 1),
			Object.defineProperty(Go, "__esModule", { value: !0 }),
			(Go.default = void 0);
		var e = n(C2()),
			t = n(qg()),
			r = Os();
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
		return (Go.default = i), Go;
	}
	var Xo = {},
		Qo = {},
		im;
	function z2() {
		if (im) return Qo;
		(im = 1),
			Object.defineProperty(Qo, "__esModule", { value: !0 }),
			(Qo.default = void 0);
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
				for (let v = 0; v < 16; ++v) c[v] = u[d][v];
				for (let v = 16; v < 80; ++v)
					c[v] = t(c[v - 3] ^ c[v - 8] ^ c[v - 14] ^ c[v - 16], 1);
				let f = s[0],
					p = s[1],
					h = s[2],
					g = s[3],
					y = s[4];
				for (let v = 0; v < 80; ++v) {
					const b = Math.floor(v / 20),
						w = (t(f, 5) + e(b, p, h, g) + y + i[b] + c[v]) >>> 0;
					(y = g), (g = h), (h = t(p, 30) >>> 0), (p = f), (f = w);
				}
				(s[0] = (s[0] + f) >>> 0),
					(s[1] = (s[1] + p) >>> 0),
					(s[2] = (s[2] + h) >>> 0),
					(s[3] = (s[3] + g) >>> 0),
					(s[4] = (s[4] + y) >>> 0);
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
		return (Qo.default = n), Qo;
	}
	var sm;
	function T2() {
		if (sm) return Xo;
		(sm = 1),
			Object.defineProperty(Xo, "__esModule", { value: !0 }),
			(Xo.default = void 0);
		var e = r(em()),
			t = r(z2());
		function r(i) {
			return i && i.__esModule ? i : { default: i };
		}
		var o = (0, e.default)("v5", 80, t.default);
		return (Xo.default = o), Xo;
	}
	var ei = {},
		am;
	function E2() {
		if (am) return ei;
		(am = 1),
			Object.defineProperty(ei, "__esModule", { value: !0 }),
			(ei.default = void 0);
		var e = "00000000-0000-0000-0000-000000000000";
		return (ei.default = e), ei;
	}
	var ti = {},
		lm;
	function A2() {
		if (lm) return ti;
		(lm = 1),
			Object.defineProperty(ti, "__esModule", { value: !0 }),
			(ti.default = void 0);
		var e = t(Ps());
		function t(o) {
			return o && o.__esModule ? o : { default: o };
		}
		function r(o) {
			if (!(0, e.default)(o)) throw TypeError("Invalid UUID");
			return parseInt(o.slice(14, 15), 16);
		}
		var n = r;
		return (ti.default = n), ti;
	}
	var um;
	function R2() {
		return (
			um ||
				((um = 1),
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
					var t = d(S2()),
						r = d($2()),
						n = d(I2()),
						o = d(T2()),
						i = d(E2()),
						s = d(A2()),
						a = d(Ps()),
						l = d(Os()),
						u = d(Xg());
					function d(c) {
						return c && c.__esModule ? c : { default: c };
					}
				})(mu)),
			mu
		);
	}
	var Fn = null;
	typeof WebSocket < "u"
		? (Fn = WebSocket)
		: typeof MozWebSocket < "u"
			? (Fn = MozWebSocket)
			: typeof global < "u"
				? (Fn = global.WebSocket || global.MozWebSocket)
				: typeof window < "u"
					? (Fn = window.WebSocket || window.MozWebSocket)
					: typeof self < "u" && (Fn = self.WebSocket || self.MozWebSocket);
	const cm = iu(
		Object.freeze(
			Object.defineProperty(
				{ __proto__: null, default: Fn },
				Symbol.toStringTag,
				{ value: "Module" },
			),
		),
	);
	var yu, dm;
	function P2() {
		var pe;
		if (dm) return yu;
		dm = 1;
		var e = Object.create,
			t = Object.defineProperty,
			r = Object.getOwnPropertyDescriptor,
			n = Object.getOwnPropertyNames,
			o = Object.getPrototypeOf,
			i = Object.prototype.hasOwnProperty,
			s = (z, O) => {
				for (var K in O) t(z, K, { get: O[K], enumerable: !0 });
			},
			a = (z, O, K, ue) => {
				if ((O && typeof O == "object") || typeof O == "function")
					for (let U of n(O))
						!i.call(z, U) &&
							U !== K &&
							t(z, U, {
								get: () => O[U],
								enumerable: !(ue = r(O, U)) || ue.enumerable,
							});
				return z;
			},
			l = (z, O, K) => (
				(K = z != null ? e(o(z)) : {}),
				a(
					!z || !z.__esModule
						? t(K, "default", { value: z, enumerable: !0 })
						: K,
					z,
				)
			),
			u = (z) => a(t({}, "__esModule", { value: !0 }), z),
			d = {};
		s(d, {
			createBrowserInspector: () => S,
			createBrowserReceiver: () => H,
			createInspector: () => x,
			createSkyInspector: () => J,
			createWebSocketInspector: () => ve,
			createWebSocketReceiver: () => Se,
		}),
			(yu = u(d));
		var c = l(RE()),
			f = Sg;
		function p(z) {
			return typeof z == "string" ? { type: z } : z;
		}
		var h =
				typeof process < "u" &&
				typeof ((pe = process.versions) == null ? void 0 : pe.node) < "u" &&
				typeof document > "u",
			g = { version: "0.4.0" };
		function y(z) {
			typeof window < "u"
				? (window.requestIdleCallback || window.requestAnimationFrame)(z)
				: setTimeout(z, 0);
		}
		var v = l($g());
		function b(z) {
			let O = z;
			do O = O._parent;
			while (O != null && O._parent);
			return O;
		}
		function w(z) {
			var K;
			return (
				(typeof z == "string" || (K = b(z)) == null ? void 0 : K.sessionId) ??
				void 0
			);
		}
		var _ = {
			filter: () => !0,
			serialize: (z) => z,
			autoStart: !0,
			maxDeferredEvents: 200,
			sanitizeEvent: (z) => z,
			sanitizeContext: (z) => z,
		};
		function x(z, O) {
			function K(U) {
				var ge;
				if (O != null && O.filter && !O.filter(U)) return;
				const ie =
					(O != null && O.sanitizeContext) || (O != null && O.sanitizeEvent)
						? U
						: { ...U };
				O != null &&
					O.sanitizeContext &&
					(ie.type === "@xstate.actor" || ie.type === "@xstate.snapshot") &&
					(ie.snapshot = {
						...ie.snapshot,
						context: O.sanitizeContext(ie.snapshot.context),
					}),
					O != null &&
						O.sanitizeEvent &&
						(ie.type === "@xstate.event" || ie.type === "@xstate.snapshot") &&
						(ie.event = O.sanitizeEvent(ie.event));
				const ee =
					((ge = O == null ? void 0 : O.serialize) == null
						? void 0
						: ge.call(O, ie)) ?? ie;
				z.send(ee);
			}
			return {
				adapter: z,
				actor: (U, ie, ee) => {
					var db, pb;
					const ge = typeof U == "string" ? U : U.sessionId,
						Ke =
							(db = U == null ? void 0 : U.logic) == null ? void 0 : db.config,
						Rt = Ke ? (0, v.default)(Ke) : void 0,
						ta =
							((ee == null ? void 0 : ee.rootId) ?? typeof U == "string")
								? void 0
								: w(U),
						en =
							((ee == null ? void 0 : ee.parentId) ?? typeof U == "string") ||
							(pb = U._parent) == null
								? void 0
								: pb.sessionId,
						hi = Ke ? Ke.id : ge;
					K({
						type: "@xstate.actor",
						name: hi,
						sessionId: ge,
						createdAt: Date.now().toString(),
						_version: g.version,
						rootId: ta,
						parentId: en,
						id: null,
						definition: Rt,
						snapshot: ie ?? { status: "active" },
					});
				},
				event: (U, ie, ee) => {
					const ge = typeof U == "string" ? U : U.sessionId,
						Ke =
							ee != null && ee.source
								? typeof ee.source == "string"
									? ee.source
									: ee.source.sessionId
								: void 0;
					K({
						type: "@xstate.event",
						sourceId: Ke,
						sessionId: ge,
						event: p(ie),
						id: Math.random().toString(),
						createdAt: Date.now().toString(),
						rootId: "anonymous",
						_version: g.version,
					});
				},
				snapshot: (U, ie, ee) => {
					const ge = typeof U == "string" ? U : U.sessionId;
					K({
						type: "@xstate.snapshot",
						snapshot: { status: "active", ...ie },
						event: (ee == null ? void 0 : ee.event) ?? { type: "" },
						sessionId: ge,
						id: null,
						createdAt: Date.now().toString(),
						rootId: "anonymous",
						_version: g.version,
					});
				},
				inspect: {
					next: (U) => {
						y(function () {
							const ee = P(U);
							ee && K(ee);
						});
					},
				},
				start() {
					var U;
					(U = z.start) == null || U.call(z);
				},
				stop() {
					var U;
					(U = z.stop) == null || U.call(z);
				},
			};
		}
		function P(z) {
			var O, K;
			switch (z.type) {
				case "@xstate.actor": {
					const ue = z.actorRef,
						U = ue == null ? void 0 : ue.logic,
						ie = U == null ? void 0 : U.config;
					let ee = ue.id;
					ee === ue.sessionId && ie && (ee = ie.id);
					const ge =
						typeof ie == "object"
							? (0, v.default)(ie, (Ke, Rt) =>
									typeof Rt == "function" ? { type: Rt.name } : Rt,
								)
							: (0, v.default)({ id: ee });
					return {
						name: ee,
						type: "@xstate.actor",
						definition: ge,
						_version: g.version,
						createdAt: Date.now().toString(),
						id: null,
						rootId: z.rootId,
						parentId: (O = z.actorRef._parent) == null ? void 0 : O.sessionId,
						sessionId: z.actorRef.sessionId,
						snapshot: z.actorRef.getSnapshot(),
					};
				}
				case "@xstate.event":
					return {
						type: "@xstate.event",
						event: z.event,
						sourceId: (K = z.sourceRef) == null ? void 0 : K.sessionId,
						sessionId: z.actorRef.sessionId,
						_version: g.version,
						createdAt: Date.now().toString(),
						id: null,
						rootId: z.rootId,
					};
				case "@xstate.snapshot":
					return {
						type: "@xstate.snapshot",
						event: z.event,
						snapshot: JSON.parse((0, v.default)(z.snapshot)),
						sessionId: z.actorRef.sessionId,
						_version: g.version,
						createdAt: Date.now().toString(),
						id: null,
						rootId: z.rootId,
					};
				default: {
					if (z.type.startsWith("@xstate.")) return;
					console.warn(`Unhandled inspection event type: ${z.type}`);
					return;
				}
			}
		}
		var M = class {
				constructor() {}
				start() {}
				stop() {}
				send(z) {}
			},
			A = "@statelyai.connected";
		function I(z) {
			return typeof z == "object" && z !== null && typeof z.type == "string";
		}
		function R(z) {
			return (
				typeof z == "object" &&
				z !== null &&
				typeof z.type == "string" &&
				typeof z._version == "string"
			);
		}
		function S(z) {
			const O =
				(z == null ? void 0 : z.window) ??
				(typeof window > "u" ? void 0 : window);
			if (!O)
				return (
					console.error("Window does not exist; inspector cannot be started."),
					new M()
				);
			const K = {
					..._,
					url: "https://stately.ai/inspect",
					filter: () => !0,
					serialize: (ie) => JSON.parse((0, c.default)(ie)),
					autoStart: !0,
					iframe: null,
					...z,
					window: O,
				},
				ue = new ne(K),
				U = x(ue, K);
			return K.autoStart && U.start(), U;
		}
		var E = { replayCount: 0, window: typeof window < "u" ? window : void 0 };
		function H(z) {
			const K = { ...E, ...z }.window,
				ue = K.self === K.top ? K.opener : K.parent,
				U = new Set();
			K.addEventListener("message", (ee) => {
				R(ee.data) &&
					U.forEach((ge) => {
						var Ke;
						return (Ke = ge.next) == null ? void 0 : Ke.call(ge, ee.data);
					});
			});
			const ie = {
				subscribe(ee) {
					const ge = (0, f.toObserver)(ee);
					return (
						U.add(ge),
						{
							unsubscribe() {
								U.delete(ge);
							},
						}
					);
				},
			};
			return ue && ue.postMessage({ type: A }, "*"), ie;
		}
		var ne = class {
				constructor(z) {
					W(this, "status", "disconnected");
					W(this, "deferredEvents", []);
					W(this, "targetWindow", null);
					this.options = z;
				}
				start() {
					var z;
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
							(z = this.options.iframe) == null ||
								z.setAttribute("src", String(this.options.url))),
						this.options.window.addEventListener("message", (O) => {
							I(O.data) &&
								O.data.type === "@statelyai.connected" &&
								((this.status = "connected"),
								this.deferredEvents.forEach((K) => {
									var U;
									const ue = this.options.serialize(K);
									(U = this.targetWindow) == null || U.postMessage(ue, "*");
								}));
						});
				}
				stop() {
					var z;
					(z = this.targetWindow) == null ||
						z.postMessage({ type: "@statelyai.disconnected" }, "*"),
						(this.status = "disconnected");
				}
				send(z) {
					var K;
					if (this.options.filter(z)) {
						if (this.options.send) this.options.send(z);
						else if (this.status === "connected") {
							const ue = this.options.serialize(z);
							(K = this.targetWindow) == null || K.postMessage(ue, "*");
						}
						this.deferredEvents.push(z),
							this.deferredEvents.length > this.options.maxDeferredEvents &&
								this.deferredEvents.shift();
					}
				}
			},
			se = l(PE()),
			T = k2,
			Z = R2();
		function J(z = {}) {
			const { host: O, apiBaseURL: K } = {
					host: "stately-sky-beta.mellson.partykit.dev",
					apiBaseURL: "https://stately.ai/registry/api/sky",
				},
				ue = K.replace("/api/sky", ""),
				{ apiKey: U, onerror: ie, ...ee } = z,
				ge = (0, Z.v4)(),
				Ke = `inspect-${ge}`,
				Rt = new se.default({ host: O, room: Ke, WebSocket: h ? cm : void 0 }),
				ta = `${ue}/inspect/${ge}`;
			return (
				(Rt.onerror = ie ?? console.error),
				(Rt.onopen = () => {
					console.log("Connected to Sky, link to your live inspect session:"),
						console.log(ta);
				}),
				h
					? x({
							...ee,
							send(en) {
								const hi = U ? { apiKey: U, ...en } : en;
								Rt.send((0, T.stringify)(hi));
							},
						})
					: S({
							...ee,
							url: ta,
							send(en) {
								const hi = U ? { apiKey: U, ...en } : en;
								Rt.send((0, T.stringify)(hi));
							},
						})
			);
		}
		var oe = l(cm),
			q = l($g()),
			Q = Sg,
			G = class {
				constructor(z) {
					W(this, "ws");
					W(this, "status", "closed");
					W(this, "deferredEvents", []);
					W(this, "options");
					this.options = {
						..._,
						filter: () => !0,
						serialize: (O) => JSON.parse((0, q.default)(O)),
						autoStart: !0,
						url: "ws://localhost:8080",
						...z,
					};
				}
				start() {
					const z = () => {
						(this.ws = new oe.default(this.options.url)),
							(this.ws.onopen = () => {
								console.log("websocket open"),
									(this.status = "open"),
									this.deferredEvents.forEach((O) => {
										const K = _.serialize(O),
											ue = this.options.serialize(K);
										this.ws.send((0, q.default)(ue));
									});
							}),
							(this.ws.onclose = () => {
								console.log("websocket closed");
							}),
							(this.ws.onerror = async (O) => {
								console.error("websocket error", O),
									await new Promise((K) => setTimeout(K, 5e3)),
									console.warn("restarting"),
									z();
							}),
							(this.ws.onmessage = (O) => {
								typeof O.data == "string" && console.log("message", O.data);
							});
					};
					z();
				}
				stop() {
					this.ws.close(), (this.status = "closed");
				}
				send(z) {
					this.status === "open"
						? this.ws.send((0, q.default)(z))
						: (this.deferredEvents.push(z),
							this.deferredEvents.length > this.options.maxDeferredEvents &&
								this.deferredEvents.shift());
				}
			};
		function ve(z) {
			const O = new G(z);
			return x(O, z);
		}
		function Se(z) {
			const O = { server: "ws://localhost:8080", ...z },
				K = new Set(),
				ue = new oe.default(O.server);
			return (
				(ue.onopen = () => {
					console.log("websocket open"),
						(ue.onmessage = (ie) => {
							if (typeof ie.data != "string") return;
							console.log("message", ie.data);
							const ee = JSON.parse(ie.data);
							K.forEach((ge) => {
								var Ke;
								(Ke = ge.next) == null || Ke.call(ge, ee);
							});
						});
				}),
				{
					subscribe(ie) {
						const ee = (0, Q.toObserver)(ie);
						return (
							K.add(ee),
							{
								unsubscribe() {
									K.delete(ee);
								},
							}
						);
					},
				}
			);
		}
		return yu;
	}
	P2();
	function O2(e, t, r = "REDACTED") {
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
	const M2 = !1;
	let vu;
	class L2 {
		constructor() {
			(this.supportsInlineSessionContext = !0),
				(this.config = {}),
				(this.urlRedactions = []),
				(this.explicitLanguages = new Map()),
				(this.events = zb()),
				(this._debugEnabled = M2),
				(this.injectUsed = !1);
			const t = window.location.hostname,
				r = t.match(/^\d+\.\d+\.\d+\.\d+$/),
				n = window.SKYRA_CONFIG || {},
				o = (n == null ? void 0 : n.cookieDomain) ?? CE(t);
			Ft("Cookie settings:", { isIp: r, tld: o }),
				(this.cookieStorage = new zE({
					domain: r ? void 0 : o,
					expires: 31536e3,
					path: "/",
				})),
				"skyraStart" in window &&
					typeof window.skyraStart == "function" &&
					setTimeout(() => {
						window.skyraStart();
					}, 0),
				(this.unstable_headless = new IE(this));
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
				? xE(this.normalizedConfig, t, r)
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
			if (this.injectUsed)
				throw new Error(
					"skyra.start() and skyra.inject() cannot be used together",
				);
			if (this._adapter)
				return (
					console.error("skyra.start() was called multiple times"),
					this._adapter
				);
			const r = window.SKYRA_CONFIG || {},
				n = nu(r, t);
			this.normalizedConfig = n;
			const o = window.location.href;
			return (
				document.querySelector(n.selector) ||
					console.error(
						`[Skyra] Could not find DOM element with selector "${n.selector}"`,
					),
				(this._adapter = bg(
					{
						org: n.org,
						url: o,
						cookieStorage: this.cookieStorage,
						store: n.store,
						apiHost: this.apiHost,
						decisionHost: this.decisionHost,
						traits: n.traits,
						testMode: n.testMode,
						surveyOverrides: n.surveyOverrides,
						selector: n.selector,
						consent: n.consent,
					},
					vu,
				)),
				this._adapter.on("*", (s) => {
					this.events.emit(s.type, s);
				}),
				(this.stopObservingNavigation = kg(() => this.reload())),
				this._adapter.start(),
				this._adapter
			);
		}
		stop() {
			var r;
			(r = this.stopObservingNavigation) == null || r.call(this),
				(this.stopObservingNavigation = void 0),
				this._adapter && (this._adapter.stop(), (this._adapter = void 0)),
				document.querySelectorAll("skyra-survey").forEach((n) => n.remove());
		}
		restart(t = {}) {
			return this.stop(), this.start(t);
		}
		reload() {
			const t = this.getAdapter("reload");
			t && t.send({ type: "reload", url: window.location.href });
		}
		setConsent(t) {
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
		preview({ slug: t, target: r }) {
			var o;
			console.log("preview", t, this._adapter, this.config);
			const n = wg(t);
			if (
				((this.normalizedConfig = nu(window.SKYRA_CONFIG || {}, { org: n })),
				this.previewMachine)
			)
				this.previewMachine.send({ type: "setOrg", org: n });
			else {
				const i = window.location.href;
				(this.previewMachine = wt(_E, {
					inspect: vu,
					input: {
						url: i,
						org: n,
						apiHost: this.apiHost,
						cookieStorage: this.cookieStorage,
						previewTarget: r,
					},
				})),
					this.previewMachine.start();
			}
			(o = this.previewMachine) == null ||
				o.send({ type: "previewSurvey", slug: t, target: r });
		}
		inject({
			slug: t,
			traits: r,
			selector: n = "body",
			test: o,
			cookieConsent: i = !0,
		}) {
			if (
				(console.warn(
					"[Skyra] inject() is deprecated. Please use window.SKYRA_CONFIG for automatic initialization. See: https://docs.skyra.ai/migration/autostart",
				),
				o)
			) {
				console.error(
					"[Skyra] inject() does not support test mode. Use window.SKYRA_CONFIG with testMode instead.",
				);
				return;
			}
			if (this._adapter) {
				console.error(
					"skyra.start() and skyra.inject() cannot be used together",
				);
				return;
			}
			this.injectUsed = !0;
			const s = wg(t),
				a = window.location.href,
				l = window.SKYRA_CONFIG || {};
			this.normalizedConfig = nu(l, { org: s });
			const u = bg(
				{
					org: s,
					url: a,
					cookieStorage: this.cookieStorage,
					apiHost: this.apiHost,
					traits: r,
					testMode: !1,
					selector: n,
					consent: i,
				},
				vu,
			);
			(this._adapter = u),
				(this.stopObservingNavigation = kg(() => this.reload())),
				u.start(),
				u.on("ready", () => {
					u.send({ type: "startSurvey", slug: t });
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
			return O2(window.location.href, this.urlRedactions);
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
			return EE(await this.unstableEventHost(t.survey), t);
		}
		async unstable_postCardValue(t) {
			return AE(await this.unstableEventHost(t.survey), t);
		}
		async unstableEventHost(t) {
			var r;
			return {
				apiHost: this.apiHost,
				cookieStorage: await TE(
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
	var N2 = Symbol.for("preact-signals");
	function Ms() {
		if (pr > 1) pr--;
		else {
			for (var e, t = !1; ri !== void 0; ) {
				var r = ri;
				for (ri = void 0, bu++; r !== void 0; ) {
					var n = r.o;
					if (((r.o = void 0), (r.f &= -3), !(8 & r.f) && mm(r)))
						try {
							r.c();
						} catch (o) {
							t || ((e = o), (t = !0));
						}
					r = n;
				}
			}
			if (((bu = 0), pr--, t)) throw e;
		}
	}
	function pm(e) {
		if (pr > 0) return e();
		pr++;
		try {
			return e();
		} finally {
			Ms();
		}
	}
	var he = void 0;
	function fm(e) {
		var t = he;
		he = void 0;
		try {
			return e();
		} finally {
			he = t;
		}
	}
	var ri = void 0,
		pr = 0,
		bu = 0,
		Ls = 0;
	function hm(e) {
		if (he !== void 0) {
			var t = e.n;
			if (t === void 0 || t.t !== he)
				return (
					(t = {
						i: 0,
						S: e,
						p: he.s,
						n: void 0,
						t: he,
						e: void 0,
						x: void 0,
						r: t,
					}),
					he.s !== void 0 && (he.s.n = t),
					(he.s = t),
					(e.n = t),
					32 & he.f && e.S(t),
					t
				);
			if (t.i === -1)
				return (
					(t.i = 0),
					t.n !== void 0 &&
						((t.n.p = t.p),
						t.p !== void 0 && (t.p.n = t.n),
						(t.p = he.s),
						(t.n = void 0),
						(he.s.n = t),
						(he.s = t)),
					t
				);
		}
	}
	function Be(e, t) {
		(this.v = e),
			(this.i = 0),
			(this.n = void 0),
			(this.t = void 0),
			(this.W = t == null ? void 0 : t.watched),
			(this.Z = t == null ? void 0 : t.unwatched),
			(this.name = t == null ? void 0 : t.name);
	}
	(Be.prototype.brand = N2),
		(Be.prototype.h = function () {
			return !0;
		}),
		(Be.prototype.S = function (e) {
			var t = this,
				r = this.t;
			r !== e &&
				e.e === void 0 &&
				((e.x = r),
				(this.t = e),
				r !== void 0
					? (r.e = e)
					: fm(function () {
							var n;
							(n = t.W) == null || n.call(t);
						}));
		}),
		(Be.prototype.U = function (e) {
			var t = this;
			if (this.t !== void 0) {
				var r = e.e,
					n = e.x;
				r !== void 0 && ((r.x = n), (e.e = void 0)),
					n !== void 0 && ((n.e = r), (e.x = void 0)),
					e === this.t &&
						((this.t = n),
						n === void 0 &&
							fm(function () {
								var o;
								(o = t.Z) == null || o.call(t);
							}));
			}
		}),
		(Be.prototype.subscribe = function (e) {
			var t = this;
			return Vn(
				function () {
					var r = t.value,
						n = he;
					he = void 0;
					try {
						e(r);
					} finally {
						he = n;
					}
				},
				{ name: "sub" },
			);
		}),
		(Be.prototype.valueOf = function () {
			return this.value;
		}),
		(Be.prototype.toString = function () {
			return this.value + "";
		}),
		(Be.prototype.toJSON = function () {
			return this.value;
		}),
		(Be.prototype.peek = function () {
			var e = he;
			he = void 0;
			try {
				return this.value;
			} finally {
				he = e;
			}
		}),
		Object.defineProperty(Be.prototype, "value", {
			get: function () {
				var e = hm(this);
				return e !== void 0 && (e.i = this.i), this.v;
			},
			set: function (e) {
				if (e !== this.v) {
					if (bu > 100) throw new Error("Cycle detected");
					(this.v = e), this.i++, Ls++, pr++;
					try {
						for (var t = this.t; t !== void 0; t = t.x) t.t.N();
					} finally {
						Ms();
					}
				}
			},
		});
	function gm(e, t) {
		return new Be(e, t);
	}
	function mm(e) {
		for (var t = e.s; t !== void 0; t = t.n)
			if (t.S.i !== t.i || !t.S.h() || t.S.i !== t.i) return !0;
		return !1;
	}
	function ym(e) {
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
	function vm(e) {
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
	function Hr(e, t) {
		Be.call(this, void 0),
			(this.x = e),
			(this.s = void 0),
			(this.g = Ls - 1),
			(this.f = 4),
			(this.W = t == null ? void 0 : t.watched),
			(this.Z = t == null ? void 0 : t.unwatched),
			(this.name = t == null ? void 0 : t.name);
	}
	(Hr.prototype = new Be()),
		(Hr.prototype.h = function () {
			if (((this.f &= -3), 1 & this.f)) return !1;
			if ((36 & this.f) == 32 || ((this.f &= -5), this.g === Ls)) return !0;
			if (((this.g = Ls), (this.f |= 1), this.i > 0 && !mm(this)))
				return (this.f &= -2), !0;
			var e = he;
			try {
				ym(this), (he = this);
				var t = this.x();
				(16 & this.f || this.v !== t || this.i === 0) &&
					((this.v = t), (this.f &= -17), this.i++);
			} catch (r) {
				(this.v = r), (this.f |= 16), this.i++;
			}
			return (he = e), vm(this), (this.f &= -2), !0;
		}),
		(Hr.prototype.S = function (e) {
			if (this.t === void 0) {
				this.f |= 36;
				for (var t = this.s; t !== void 0; t = t.n) t.S.S(t);
			}
			Be.prototype.S.call(this, e);
		}),
		(Hr.prototype.U = function (e) {
			if (
				this.t !== void 0 &&
				(Be.prototype.U.call(this, e), this.t === void 0)
			) {
				this.f &= -33;
				for (var t = this.s; t !== void 0; t = t.n) t.S.U(t);
			}
		}),
		(Hr.prototype.N = function () {
			if (!(2 & this.f)) {
				this.f |= 6;
				for (var e = this.t; e !== void 0; e = e.x) e.t.N();
			}
		}),
		Object.defineProperty(Hr.prototype, "value", {
			get: function () {
				if (1 & this.f) throw new Error("Cycle detected");
				var e = hm(this);
				if ((this.h(), e !== void 0 && (e.i = this.i), 16 & this.f))
					throw this.v;
				return this.v;
			},
		});
	function bm(e, t) {
		return new Hr(e, t);
	}
	function wm(e) {
		var t = e.u;
		if (((e.u = void 0), typeof t == "function")) {
			pr++;
			var r = he;
			he = void 0;
			try {
				t();
			} catch (n) {
				throw ((e.f &= -2), (e.f |= 8), wu(e), n);
			} finally {
				(he = r), Ms();
			}
		}
	}
	function wu(e) {
		for (var t = e.s; t !== void 0; t = t.n) t.S.U(t);
		(e.x = void 0), (e.s = void 0), wm(e);
	}
	function D2(e) {
		if (he !== this) throw new Error("Out-of-order effect");
		vm(this), (he = e), (this.f &= -2), 8 & this.f && wu(this), Ms();
	}
	function Hn(e, t) {
		(this.x = e),
			(this.u = void 0),
			(this.s = void 0),
			(this.o = void 0),
			(this.f = 32),
			(this.name = t == null ? void 0 : t.name);
	}
	(Hn.prototype.c = function () {
		var e = this.S();
		try {
			if (8 & this.f || this.x === void 0) return;
			var t = this.x();
			typeof t == "function" && (this.u = t);
		} finally {
			e();
		}
	}),
		(Hn.prototype.S = function () {
			if (1 & this.f) throw new Error("Cycle detected");
			(this.f |= 1), (this.f &= -9), wm(this), ym(this), pr++;
			var e = he;
			return (he = this), D2.bind(this, e);
		}),
		(Hn.prototype.N = function () {
			2 & this.f || ((this.f |= 2), (this.o = ri), (ri = this));
		}),
		(Hn.prototype.d = function () {
			(this.f |= 8), 1 & this.f || wu(this);
		}),
		(Hn.prototype.dispose = function () {
			this.d();
		});
	function Vn(e, t) {
		var r = new Hn(e, t);
		try {
			r.c();
		} catch (o) {
			throw (r.d(), o);
		}
		var n = r.d.bind(r);
		return (n[Symbol.dispose] = n), n;
	}
	var ku,
		Ns,
		j2 = typeof window < "u" && !!window.__PREACT_SIGNALS_DEVTOOLS__,
		km = [],
		_m = [];
	Vn(function () {
		ku = this.N;
	})();
	function Zn(e, t) {
		ce[e] = t.bind(null, ce[e] || function () {});
	}
	function Ds(e) {
		if (Ns) {
			var t = Ns;
			(Ns = void 0), t();
		}
		Ns = e && e.S();
	}
	function Sm(e) {
		var t = this,
			r = e.data,
			n = Ct(r);
		n.value = r;
		var o = $r(function () {
				for (var a = t, l = t.__v; (l = l.__); )
					if (l.__c) {
						l.__c.__$f |= 4;
						break;
					}
				var u = bm(function () {
						var p = n.value.value;
						return p === 0 ? 0 : p === !0 ? "" : p || "";
					}),
					d = bm(function () {
						return !Array.isArray(u.value) && !Qu(u.value);
					}),
					c = Vn(function () {
						if (((this.N = xm), d.value)) {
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
	(Sm.displayName = "ReactiveTextNode"),
		Object.defineProperties(Be.prototype, {
			constructor: { configurable: !0, value: void 0 },
			type: { configurable: !0, value: Sm },
			props: {
				configurable: !0,
				get: function () {
					return { data: this };
				},
			},
			__b: { configurable: !0, value: 1 },
		}),
		Zn("__b", function (e, t) {
			if (typeof t.type == "string") {
				var r,
					n = t.props;
				for (var o in n)
					if (o !== "children") {
						var i = n[o];
						i instanceof Be &&
							(r || (t.__np = r = {}), (r[o] = i), (n[o] = i.peek()));
					}
			}
			e(t);
		}),
		Zn("__r", function (e, t) {
			if ((e(t), t.type !== vt)) {
				Ds();
				var r,
					n = t.__c;
				n &&
					((n.__$f &= -2),
					(r = n.__$u) === void 0 &&
						(n.__$u = r =
							(function (o, i) {
								var s;
								return (
									Vn(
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
									j2 && ((o = r.y) == null || o.call(r)),
										(n.__$f |= 1),
										n.setState({});
								},
								typeof t.type == "function"
									? t.type.displayName || t.type.name
									: "",
							))),
					Ds(r);
			}
		}),
		Zn("__e", function (e, t, r, n) {
			Ds(), e(t, r, n);
		}),
		Zn("diffed", function (e, t) {
			Ds();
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
						u === void 0 ? ((u = B2(r, l, d, o)), (i[l] = u)) : u.o(d, o);
					}
				}
			}
			e(t);
		});
	function B2(e, t, r, n) {
		var o = t in e && e.ownerSVGElement === void 0,
			i = gm(r);
		return {
			o: function (s, a) {
				(i.value = s), (n = a);
			},
			d: Vn(function () {
				this.N = xm;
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
	Zn("unmount", function (e, t) {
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
		Zn("__h", function (e, t, r, n) {
			(n < 3 || n === 9) && (t.__$f |= 2), e(t, r, n);
		}),
		(to.prototype.shouldComponentUpdate = function (e, t) {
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
	function Ct(e, t) {
		return $r(function () {
			return gm(e, t);
		}, []);
	}
	var U2 =
			typeof requestAnimationFrame > "u"
				? setTimeout
				: function (e) {
						var t = function () {
								clearTimeout(r), cancelAnimationFrame(n), e();
							},
							r = setTimeout(t, 35),
							n = requestAnimationFrame(t);
					},
		F2 = function (e) {
			queueMicrotask(function () {
				queueMicrotask(e);
			});
		};
	function H2() {
		pm(function () {
			for (var e; (e = km.shift()); ) ku.call(e);
		});
	}
	function V2() {
		km.push(this) === 1 && (ce.requestAnimationFrame || U2)(H2);
	}
	function Z2() {
		pm(function () {
			for (var e; (e = _m.shift()); ) ku.call(e);
		});
	}
	function xm() {
		_m.push(this) === 1 && (ce.requestAnimationFrame || F2)(Z2);
	}
	function $m(e, t) {
		var r = xe(e);
		(r.current = e),
			ze(function () {
				return Vn(function () {
					return (this.N = V2), r.current();
				}, t);
			}, []);
	}
	function q2(e, t) {
		return e === t;
	}
	function et(e, t, r = q2) {
		const n = xe(t),
			o = xe(r);
		(n.current = t), (o.current = r);
		const [i, s] = Fe(() => (e ? t(e.getSnapshot()) : void 0));
		return (
			ze(() => {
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
	var W2 = 0;
	function k(e, t, r, n, o, i) {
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
			__v: --W2,
			__i: -1,
			__u: 0,
			__source: o,
			__self: i,
		};
		if (typeof e == "function" && (s = e.defaultProps))
			for (a in s) l[a] === void 0 && (l[a] = s[a]);
		return ce.vnode && ce.vnode(u), u;
	}
	const ni = vb(void 0),
		K2 = ({
			survey: e,
			state: t,
			children: r,
			api: n,
			captureMachine: o,
			variables: i,
		}) => {
			const s = Ct(!0);
			$m(() => {
				if (s.value === !1) {
					const u = setTimeout(() => {
						s.value = !0;
					}, 500);
					return () => clearTimeout(u);
				}
			});
			const a = et(o, (u) => u.context.language),
				l = $r(() => {
					const u = x0(e, a);
					return { ...u, cards: u.cards.map((d) => B0(d, i)) };
				}, [e, a, i]);
			return k(ni.Provider, {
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
	function js() {
		const e = bi(ni);
		if (!e) throw new Error("useSurvey must be used within a SkyraProvider");
		return e.survey;
	}
	function J2() {
		const e = bi(ni);
		if (!e)
			throw new Error("useSessionState must be used within a SkyraProvider");
		return e.state;
	}
	function _u() {
		const e = bi(ni);
		if (!e)
			throw new Error("useCaptureMachine must be used within a SkyraProvider");
		return e.captureMachine;
	}
	function fr() {
		const e = bi(ni);
		if (!e)
			throw new Error("useCardValidState must be used within a SkyraProvider");
		return e.cardValidState;
	}
	function Vr() {
		const e = _u();
		return et(e, (r) => r.context.language);
	}
	const It =
			':host(.skyra-ui-host){box-sizing:border-box;color-scheme:inherit;--skyra-app-font-unit: calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1) / 16);--skyra-app-base-font-size: var(--skyra-font-size, 16px);--skyra-ui-surface: var(--skyra-bg-color, #f2fafc);--skyra-ui-default-text: var(--skyra-text-color, light-dark(#151515, #e5eaf2));--skyra-ui-text: var(--skyra-authored-text-color, var(--skyra-ui-default-text));--skyra-ui-muted: var(--skyra-muted-text-color, var(--skyra-interface-color, #4a4a4a));--skyra-ui-interface: var(--skyra-interface-color, var(--skyra-ui-muted));--skyra-ui-border: var(--skyra-border-color, var(--skyra-interface-color, #151515));--skyra-ui-action: var(--skyra-action-color, #151515);--skyra-ui-action-text: var(--skyra-action-text-color, #ffffff);--skyra-ui-secondary: var(--skyra-secondary-color, #ffffff);--skyra-ui-focus: var(--skyra-focus-color, var(--skyra-action-color, #151515));--skyra-ui-error: var(--skyra-error-color, #b42318);--skyra-ui-warning: var(--skyra-warning-color, #b54708);--skyra-ui-default-card-border: var(--skyra-app-border, light-dark(rgba(255, 255, 255, .4), rgba(0, 96, 180, .45)));--skyra-ui-default-card-background: var(--skyra-app-surface, linear-gradient(to bottom right, light-dark(#ffffff, #101827) 0%, light-dark(#f2fafc, #0d1421) 100%));--skyra-ui-default-content-background: var(--skyra-app-surface, linear-gradient(119deg, light-dark(rgba(255, 255, 255, 0), rgba(10, 18, 34, 0)) 0%, light-dark(rgba(0, 120, 198, .03), rgba(10, 18, 34, 0)) 100%), var(--skyra-ui-secondary));--skyra-ui-default-content-divider: light-dark(rgba(202, 217, 246, .4), rgba(99, 123, 157, .16));--skyra-ui-default-button-border: light-dark(rgba(13, 71, 161, .1), transparent);--skyra-ui-default-button-background: var(--skyra-app-secondary, linear-gradient(to bottom right, light-dark(#ffffff, rgba(0, 96, 180, .4)), light-dark(#f6f9ff, rgba(0, 96, 180, .4))));--skyra-ui-button-shadow: inset 0 1px 0 light-dark(rgba(255, 255, 255, .7), transparent), 0 2px 8px light-dark(rgba(15, 23, 42, .06), transparent), 0 8px 24px -6px light-dark(rgba(76, 132, 255, .08), transparent);--skyra-ui-primary-button-shadow: inset 0 2px 0 light-dark(rgba(255, 255, 255, .08), rgba(255, 255, 255, .4)), 0 6px 16px light-dark(rgba(0, 95, 243, .15), rgba(0, 0, 0, .2)), 0 4px 10px light-dark(rgba(3, 24, 74, .1), rgba(0, 0, 0, .15)), 0 0 24px light-dark(rgba(0, 95, 243, .15), rgba(87, 120, 168, .04));--skyra-ui-default-soft-border: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 7%, transparent), rgba(0, 96, 180, .45));--skyra-ui-default-soft-interface: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 5%, transparent), transparent);--skyra-ui-default-selected-interface: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 20%, transparent), #080f1b);--skyra-ui-language-highlight: light-dark(var(--skyra-ui-selected-interface), rgba(26, 83, 158, .7));--skyra-ui-default-option-background: light-dark(color-mix(in srgb, var(--skyra-ui-interface) 6%, transparent), transparent);--skyra-ui-default-control-background: light-dark(var(--skyra-ui-secondary), #0c1523);--skyra-ui-default-control-border: light-dark(#9bbbdb, var(--skyra-ui-card-border));--skyra-ui-default-control-focus: light-dark(#4082c5, #69abff);--skyra-ui-control-placeholder: light-dark(color-mix(in srgb, var(--skyra-ui-text) 55%, transparent), #6b86a6);--skyra-ui-consent-background: #ffffff;--skyra-ui-kbd-border: light-dark(var(--skyra-ui-border), #315f9e);--skyra-ui-kbd-background: light-dark(#f0f7fe, #121d2d);--skyra-ui-kbd-text: var(--skyra-ui-text);--skyra-ui-kbd-shadow: 2px 2px 0 color-mix(in srgb, var(--skyra-ui-border) 24%, transparent);--skyra-ui-checkbox-border: light-dark(var(--skyra-ui-action), #548bce);--skyra-ui-checkbox-background: light-dark(transparent, #0c1523);--skyra-ui-checkbox-selected-background: var(--skyra-ui-action);--skyra-ui-checkbox-selected-text: var(--skyra-ui-action-text);--skyra-ui-default-option-scroll-fade: var(--skyra-ui-secondary);--skyra-ui-default-shadow: var(--skyra-shadow-md, 0 3px 8px rgba(15, 18, 114, .12), 0 0 32px rgba(36, 204, 255, .1), 0 0 80px rgba(154, 154, 154, .18));--skyra-ui-card-border: var(--skyra-authored-border-color, var(--skyra-ui-default-card-border));--skyra-ui-card-background: var(--skyra-authored-bg-color, var(--skyra-ui-default-card-background));--skyra-ui-content-background: var(--skyra-authored-secondary-color, var(--skyra-ui-default-content-background));--skyra-ui-content-divider: var(--skyra-authored-border-color, var(--skyra-ui-default-content-divider));--skyra-ui-button-border: var(--skyra-authored-border-color, var(--skyra-ui-default-button-border));--skyra-ui-button-background: var(--skyra-authored-secondary-color, var(--skyra-ui-default-button-background));--skyra-ui-soft-border: var(--skyra-authored-border-color, var(--skyra-ui-default-soft-border));--skyra-ui-soft-interface: var(--skyra-ui-default-soft-interface);--skyra-ui-selected-interface: var(--skyra-ui-default-selected-interface);--skyra-ui-soft-action: var(--skyra-ui-default-selected-interface);--skyra-ui-option-background: var(--skyra-ui-default-option-background);--skyra-ui-control-background: var(--skyra-authored-secondary-color, var(--skyra-ui-default-control-background));--skyra-ui-control-border: var(--skyra-authored-border-color, var(--skyra-ui-default-control-border));--skyra-ui-control-focus: var(--skyra-ui-default-control-focus);--skyra-ui-option-scroll-fade: var(--skyra-authored-secondary-color, var(--skyra-ui-default-option-scroll-fade));--skyra-ui-shadow: var(--skyra-authored-shadow-md, var(--skyra-ui-default-shadow));font-family:var(--skyra-font-body, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);font-size:calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1));-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color:var(--skyra-ui-text)}:host(.skyra-ui-host),:host(.skyra-ui-host) *,:host(.skyra-ui-host) *:before,:host(.skyra-ui-host) *:after{box-sizing:inherit}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}:host(.skyra-ui-host)[hidden]{display:none}',
		G2 = `${It}
:host(.skyra-ui-host){display:flex;justify-content:space-between;gap:8px}:host(.skyra-ui-host[align="end"]){justify-content:flex-end}:host(.skyra-ui-host[stacked]){flex-direction:column}:host(.skyra-ui-host[stacked]) skyra-survey-button{width:100%}`,
		Y2 = `${It}
:host(.skyra-ui-host){display:inline-block}:host(.skyra-ui-host) button{box-sizing:border-box;height:auto;min-height:32px;min-width:75px;padding:6px 14px;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-button-border);border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-button-background, var(--skyra-ui-secondary));box-shadow:var(--skyra-authored-shadow-sm, var(--skyra-ui-button-shadow));color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 13);line-height:1.2;overflow-wrap:anywhere;cursor:pointer}:host([variant="primary"]) button{border-color:var(--skyra-ui-action);background:var(--skyra-authored-action-color, radial-gradient(circle at 50% 0%, light-dark(rgba(255, 255, 255, .16), rgba(255, 255, 255, 0)), rgba(255, 255, 255, 0) 100%), var(--skyra-ui-action));box-shadow:var(--skyra-authored-shadow-sm, var(--skyra-ui-primary-button-shadow));color:var(--skyra-ui-action-text);text-shadow:0 1px 0 light-dark(rgba(0,0,0,.15),transparent)}:host([variant="chrome"]) button{display:inline-grid;width:24px;height:24px;min-width:24px;min-height:24px;padding:0;place-items:center;border:0;background:transparent;box-shadow:none;color:var(--skyra-ui-text);text-shadow:none}:host([variant="chrome"]) slot::slotted(svg){width:15px;height:15px;color:var(--skyra-ui-text);fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}:host([variant="chrome"][label="Hide"]) slot::slotted(svg),:host([variant="chrome"]) slot::slotted(.workbench-icon-minimize){transform:translateY(3px)}:host([variant="chrome"][label="Close"]) slot::slotted(svg){stroke-width:2.5}:host([disabled]) button{cursor:not-allowed;opacity:.45}:host button:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:var(--skyra-focus-ring-offset, 2px)}`,
		X2 = `${It}
:host(.skyra-ui-host){display:block;width:100%}:host(.skyra-ui-host) .card{position:relative;box-sizing:border-box;display:grid;gap:0;width:100%;overflow:hidden;padding:0;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-card-border);border-radius:var(--skyra-card-radius, var(--skyra-radius-lg, 10px));background:var(--skyra-ui-card-background);box-shadow:var(--skyra-card-shadow, var(--skyra-ui-shadow))}::slotted(.chrome){display:flex;align-items:center;justify-content:space-between;gap:12px;height:var(--skyra-app-chrome-height, 39px);min-height:var(--skyra-app-control-size, 39px);padding:0 6px 0 24px}:host([mode="inline"]:not([has-language-picker])) ::slotted(.chrome){position:var(--skyra-app-chrome-position, absolute);top:0;right:0;z-index:1;width:auto}:host(.skyra-ui-host) .content{display:grid;gap:0;padding:var(--skyra-card-padding, 24px);background:var(--skyra-ui-content-background);box-shadow:0 -1px 0 var(--skyra-ui-content-divider)}:host([mode="inline"]:not([has-language-picker])) .content{box-shadow:none}:host([mode="popup"]) .card{background:var(--skyra-ui-content-background)}:host([mode="popup"]) .content{background:transparent}:host([mode="popup"]:not([has-language-picker])) .content{margin-top:-15px;padding-top:0;box-shadow:none}:host(.skyra-ui-host) .content>::slotted(skyra-survey-body){margin-bottom:20px}:host([mode="inline"]) .card{overflow:visible;padding:var(--skyra-authored-inline-padding, 0);border:var(--skyra-authored-container-border, 0 solid transparent);background:var(--skyra-authored-bg-color, transparent);box-shadow:var(--skyra-authored-shadow-md, none)}:host([mode="inline"]) .content{padding:0;background:transparent;box-shadow:none}:host([mode="inline"]) ::slotted(.chrome){padding-inline:0}:host([mode="link"]) .card{max-width:var(--skyra-link-card-max-width, 672px);margin:0 auto;box-shadow:var(--skyra-link-card-shadow, none)}:host([highlight~="surface"]) .card{outline:2px dashed color-mix(in srgb,var(--skyra-ui-action) 65%,transparent);outline-offset:4px}`,
		Q2 = `${It}
:host(.skyra-ui-host){display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%}:host(.skyra-ui-host) .actions{display:flex;align-items:center;justify-content:flex-end;gap:2px;margin-left:auto}:host(.skyra-ui-host) button{display:inline-grid;width:var(--skyra-app-control-size, 24px);height:var(--skyra-app-control-size, 24px);border-radius:var(--skyra-radius-sm, 4px);padding:0;place-items:center;border:0;background:transparent;color:var(--skyra-ui-text);cursor:pointer}:host(.skyra-ui-host) button svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}:host(.skyra-ui-host) .minimize svg{transform:translateY(3px)}:host(.skyra-ui-host) .close svg{stroke-width:2.5}:host(.skyra-ui-host) button:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:var(--skyra-focus-ring-offset, 2px)}`,
		Su = `${It}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) input,:host(.skyra-ui-host) textarea,:host(.skyra-ui-host) select{box-sizing:border-box;width:100%;min-height:36px;padding:7px 12px;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-control-border);border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-control-background);color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 13)}:host(.skyra-ui-host) input::-moz-placeholder,:host(.skyra-ui-host) textarea::-moz-placeholder{color:var(--skyra-ui-control-placeholder)}:host(.skyra-ui-host) input::placeholder,:host(.skyra-ui-host) textarea::placeholder{color:var(--skyra-ui-control-placeholder)}:host(.skyra-ui-host) textarea{height:72px;min-height:72px;resize:vertical}:host(.skyra-ui-host) input{height:36px}:host(.skyra-ui-host) input,:host(.skyra-ui-host) textarea{font-weight:400;line-height:normal;letter-spacing:0}:host(.skyra-ui-host) input:focus-visible,:host(.skyra-ui-host) textarea:focus-visible,:host(.skyra-ui-host) select:focus-visible{outline:var(--skyra-authored-focus-outline, none);outline-offset:var(--skyra-focus-ring-offset, 2px);border-color:var(--skyra-ui-control-focus);background:var(--skyra-ui-control-background)}:host([invalid]) input,:host([invalid]) textarea,:host([invalid]) select{border-color:var(--skyra-ui-error)}:host(.skyra-ui-host) label{position:relative;display:inline-flex;align-items:center}:host(.skyra-ui-host) label select{max-width:160px;min-height:24px;padding:0 18px 0 0;-webkit-appearance:none;-moz-appearance:none;appearance:none;border:0;background:transparent;color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 12);line-height:1}:host(.skyra-ui-host) .chevron{position:absolute;right:0;width:12px;height:12px;color:var(--skyra-ui-text);stroke-linecap:round;stroke-linejoin:round;pointer-events:none;stroke-width:1.5}`,
		eA = `${It}
:host(.skyra-ui-host){display:block;color:var(--skyra-ui-error);font-size:calc(var(--skyra-app-font-unit, 1px) * 13);line-height:1.35}:host([tone="warning"]){color:var(--skyra-ui-warning)}`,
		tA = `${It}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) button{box-sizing:border-box;display:flex;align-items:center;gap:8px;width:100%;min-height:var(--skyra-app-control-size, 24px);padding:5px 10px;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-ui-soft-border);border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-option-background);color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 13);font-weight:400;line-height:1.2;text-align:left;cursor:pointer}:host([variant="single"][layout="horizontal"]) button,:host([variant="multi"][layout="horizontal"]) button{width:auto;max-width:100%;white-space:var(--skyra-app-option-white-space, nowrap)}:host([variant="likert"][layout="horizontal"]) button{flex-direction:column;justify-content:flex-start;height:100%;min-width:0;min-height:64px;padding:8px 6px;background:var(--skyra-ui-soft-interface);text-align:center}:host([variant="likert"][layout="horizontal"][has-emoji]) button{min-height:84px}:host([variant="multi"]) button{gap:7px;background:var(--skyra-ui-soft-interface)}:host([variant="multi"]) button:hover{background:var(--skyra-ui-selected-interface)}:host(.skyra-ui-host) button:hover{border-color:var(--skyra-ui-soft-border);background:var(--skyra-ui-soft-action)}:host([selected]) button,:host([selected]) button:hover{border-color:var(--skyra-ui-action);background:var(--skyra-ui-action);color:var(--skyra-ui-action-text)}:host([variant="single"][selected]) button,:host([variant="single"][selected]) button:hover{border-color:light-dark(var(--skyra-ui-soft-border),var(--skyra-ui-interface));background:var(--skyra-ui-selected-interface);color:var(--skyra-ui-text)}:host([variant="multi"][selected]) button,:host([variant="multi"][selected]) button:hover{border-color:light-dark(var(--skyra-ui-soft-border),var(--skyra-ui-interface));background:var(--skyra-ui-selected-interface);color:var(--skyra-ui-text)}:host([variant="likert"][selected]) button,:host([variant="likert"][selected]) button:hover{border-color:light-dark(var(--skyra-ui-soft-border),var(--skyra-ui-interface));background:var(--skyra-ui-selected-interface);color:var(--skyra-ui-text)}:host([disabled]) button{cursor:not-allowed;opacity:.45}:host([blocked]) button{cursor:not-allowed}:host(.skyra-ui-host) button:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:var(--skyra-focus-ring-offset, 2px)}:host(.skyra-ui-host) .indicator{width:16px;height:16px;margin-left:auto;color:inherit;opacity:0}:host([selected]) .indicator{opacity:1}:host(.skyra-ui-host) .checkbox{display:inline-grid;width:14px;height:14px;flex:0 0 auto;place-items:center;border:var(--skyra-authored-border-width, 1.5px) var(--skyra-border-style, solid) var(--skyra-authored-border-color, var(--skyra-ui-checkbox-border));border-radius:var(--skyra-authored-radius-sm, 3px);background:var(--skyra-ui-checkbox-background)}:host(.skyra-ui-host) .checkbox[data-checked=true]{border-color:var(--skyra-ui-action);background:var(--skyra-ui-checkbox-selected-background)}:host(.skyra-ui-host) .checkbox-check{width:11px;height:11px;color:var(--skyra-ui-checkbox-selected-text);fill:transparent;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:3}:host(.skyra-ui-host) .radio-mark{box-sizing:border-box;display:inline-grid;width:16px;height:16px;flex:0 0 auto;place-items:center;border:1px solid currentColor;border-radius:999px}:host(.skyra-ui-host) .radio-mark:after{width:6px;height:6px;border-radius:999px;background:currentColor;content:"";opacity:0}:host([selected]) .radio-mark:after{opacity:1}:host(.skyra-ui-host) .shortcut{display:inline-grid;width:18px;height:18px;margin-left:auto;place-items:center;border:1px solid var(--skyra-ui-kbd-border);border-radius:3px;background:var(--skyra-ui-kbd-background);box-shadow:var(--skyra-ui-kbd-shadow);color:var(--skyra-ui-kbd-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 11);font-weight:600;line-height:1}:host([variant="likert"]) .likert-label{min-width:0;overflow-wrap:anywhere}:host([variant="likert"][layout="horizontal"]) .likert-label{min-height:calc(12px * 1.2 * 3);font-size:calc(var(--skyra-app-font-unit, 1px) * 12);font-weight:600;line-height:1.2}:host([variant="likert"][layout="vertical"]) .likert-label{font-size:inherit;font-weight:inherit;line-height:inherit}:host(.skyra-ui-host) .emoji{display:block;font-size:calc(var(--skyra-app-font-unit, 1px) * 24);line-height:1}:host([variant="likert"][layout="horizontal"]) .emoji{font-size:calc(var(--skyra-app-font-unit, 1px) * 34)}`,
		rA = `${It}
:host(.skyra-ui-host){box-sizing:border-box;display:block}:host(.skyra-ui-host) button{box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;height:auto;min-width:75px;min-height:var(--skyra-app-control-size, 0px);padding:8px 14px;border:var(--skyra-border-width, 1px) var(--skyra-border-style, solid) var(--skyra-minimized-border, var(--skyra-ui-border));border-radius:var(--skyra-radius-sm, 6px);background:var(--skyra-authored-minimized-bg, radial-gradient(circle at 50% 0%, light-dark(rgba(255, 255, 255, .16), rgba(255, 255, 255, 0)), rgba(255, 255, 255, 0) 100%), var(--skyra-minimized-bg, var(--skyra-ui-action)));color:var(--skyra-minimized-text, var(--skyra-ui-action-text));box-shadow:var(--skyra-minimized-shadow, var(--skyra-ui-primary-button-shadow));font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 14);line-height:1.4;text-shadow:0 1px 0 rgba(0,0,0,.15);cursor:pointer}:host(.skyra-ui-host) .icon{width:18px;height:18px;flex:0 0 auto}:host(.skyra-ui-host) .icon-stroke{fill:transparent;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}:host(.skyra-ui-host) button:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:var(--skyra-focus-ring-offset, 2px)}`,
		nA = `${It}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) .fields{display:grid;gap:10px}:host(.skyra-ui-host) .field{display:grid;gap:5px}:host(.skyra-ui-host) .label,:host(.skyra-ui-host) .consent,:host(.skyra-ui-host) .terms{color:var(--skyra-ui-text);font-size:calc(13px * var(--skyra-app-text-scale, 1));line-height:1.35}:host(.skyra-ui-host) .label,:host(.skyra-ui-host) .consent{font-weight:500}:host(.skyra-ui-host) .consent-section{display:grid;gap:8px;padding-top:2px}:host(.skyra-ui-host) .terms{margin:0}:host(.skyra-ui-host) .terms a{color:inherit;font-weight:600;text-decoration:underline;text-underline-offset:2px}:host(.skyra-ui-host) .consent{display:inline-flex;align-items:center;gap:8px}:host(.skyra-ui-host) .consent input{width:16px;height:16px;flex:0 0 auto;color-scheme:light;accent-color:var(--skyra-ui-consent-background);background-color:var(--skyra-ui-consent-background)}`,
		Cm = `${It}
:host(.skyra-ui-host){display:block}:host(.skyra-ui-host) .heading{margin:0 0 10px;font-family:var(--skyra-font-heading, inherit);font-size:calc(var(--skyra-heading-size, calc(var(--skyra-app-base-font-size, 16px) * 1.25)) * var(--skyra-app-text-scale, 1));line-height:1.3;font-weight:600;letter-spacing:normal;color:var(--skyra-ui-text);text-wrap:balance}:host(.skyra-ui-host) .body{margin:0;color:var(--skyra-ui-text);font-size:calc(var(--skyra-body-size, calc(var(--skyra-app-base-font-size, 16px) * .875)) * var(--skyra-app-text-scale, 1));font-weight:400;line-height:1.5;letter-spacing:0;text-wrap:pretty}:host(.skyra-ui-host) .body a{color:var(--skyra-link-color, inherit)}:host(.skyra-ui-host) .body ::slotted(:first-child){margin-top:0}:host(.skyra-ui-host) .body ::slotted(:last-child){margin-bottom:0}`; /**
	 * @license
	 * Copyright 2019 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const Bs = globalThis,
		xu =
			Bs.ShadowRoot &&
			(Bs.ShadyCSS === void 0 || Bs.ShadyCSS.nativeShadow) &&
			"adoptedStyleSheets" in Document.prototype &&
			"replace" in CSSStyleSheet.prototype,
		Im = Symbol(),
		zm = new WeakMap();
	let oA = class {
		constructor(t, r, n) {
			if (((this._$cssResult$ = !0), n !== Im))
				throw Error(
					"CSSResult is not constructable. Use `unsafeCSS` or `css` instead.",
				);
			(this.cssText = t), (this.t = r);
		}
		get styleSheet() {
			let t = this.o;
			const r = this.t;
			if (xu && t === void 0) {
				const n = r !== void 0 && r.length === 1;
				n && (t = zm.get(r)),
					t === void 0 &&
						((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText),
						n && zm.set(r, t));
			}
			return t;
		}
		toString() {
			return this.cssText;
		}
	};
	const Ve = (e) => new oA(typeof e == "string" ? e : e + "", void 0, Im),
		iA = (e, t) => {
			if (xu)
				e.adoptedStyleSheets = t.map((r) =>
					r instanceof CSSStyleSheet ? r : r.styleSheet,
				);
			else
				for (const r of t) {
					const n = document.createElement("style"),
						o = Bs.litNonce;
					o !== void 0 && n.setAttribute("nonce", o),
						(n.textContent = r.cssText),
						e.appendChild(n);
				}
		},
		Tm = xu
			? (e) => e
			: (e) =>
					e instanceof CSSStyleSheet
						? ((t) => {
								let r = "";
								for (const n of t.cssRules) r += n.cssText;
								return Ve(r);
							})(e)
						: e; /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const {
			is: sA,
			defineProperty: aA,
			getOwnPropertyDescriptor: lA,
			getOwnPropertyNames: uA,
			getOwnPropertySymbols: cA,
			getPrototypeOf: dA,
		} = Object,
		hr = globalThis,
		Em = hr.trustedTypes,
		pA = Em ? Em.emptyScript : "",
		$u = hr.reactiveElementPolyfillSupport,
		oi = (e, t) => e,
		Us = {
			toAttribute(e, t) {
				switch (t) {
					case Boolean:
						e = e ? pA : null;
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
		Cu = (e, t) => !sA(e, t),
		Am = {
			attribute: !0,
			type: String,
			converter: Us,
			reflect: !1,
			useDefault: !1,
			hasChanged: Cu,
		};
	Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")),
		hr.litPropertyMetadata ?? (hr.litPropertyMetadata = new WeakMap());
	let qn = class extends HTMLElement {
		static addInitializer(t) {
			this._$Ei(), (this.l ?? (this.l = [])).push(t);
		}
		static get observedAttributes() {
			return this.finalize(), this._$Eh && [...this._$Eh.keys()];
		}
		static createProperty(t, r = Am) {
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
				o !== void 0 && aA(this.prototype, t, o);
			}
		}
		static getPropertyDescriptor(t, r, n) {
			const { get: o, set: i } = lA(this.prototype, t) ?? {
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
			return this.elementProperties.get(t) ?? Am;
		}
		static _$Ei() {
			if (this.hasOwnProperty(oi("elementProperties"))) return;
			const t = dA(this);
			t.finalize(),
				t.l !== void 0 && (this.l = [...t.l]),
				(this.elementProperties = new Map(t.elementProperties));
		}
		static finalize() {
			if (this.hasOwnProperty(oi("finalized"))) return;
			if (
				((this.finalized = !0),
				this._$Ei(),
				this.hasOwnProperty(oi("properties")))
			) {
				const r = this.properties,
					n = [...uA(r), ...cA(r)];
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
				for (const o of n) r.unshift(Tm(o));
			} else t !== void 0 && r.push(Tm(t));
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
			return iA(t, this.constructor.elementStyles), t;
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
						: Us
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
								: Us;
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
						(n.hasChanged ?? Cu)(i, r) ||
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
	(qn.elementStyles = []),
		(qn.shadowRootOptions = { mode: "open" }),
		(qn[oi("elementProperties")] = new Map()),
		(qn[oi("finalized")] = new Map()),
		$u == null || $u({ ReactiveElement: qn }),
		(hr.reactiveElementVersions ?? (hr.reactiveElementVersions = [])).push(
			"2.1.2",
		); /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const ii = globalThis,
		Rm = (e) => e,
		Fs = ii.trustedTypes,
		Pm = Fs ? Fs.createPolicy("lit-html", { createHTML: (e) => e }) : void 0,
		Om = "$lit$",
		gr = `lit$${Math.random().toFixed(9).slice(2)}$`,
		Mm = "?" + gr,
		fA = `<${Mm}>`,
		Zr = document,
		si = () => Zr.createComment(""),
		ai = (e) => e === null || (typeof e != "object" && typeof e != "function"),
		Iu = Array.isArray,
		hA = (e) =>
			Iu(e) || typeof (e == null ? void 0 : e[Symbol.iterator]) == "function",
		zu = `[ 	
\f\r]`,
		li = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
		Lm = /-->/g,
		Nm = />/g,
		qr = RegExp(
			`>|${zu}(?:([^\\s"'>=/]+)(${zu}*=${zu}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,
			"g",
		),
		Dm = /'/g,
		jm = /"/g,
		Bm = /^(?:script|style|textarea|title)$/i,
		gA =
			(e) =>
			(t, ...r) => ({ _$litType$: e, strings: t, values: r }),
		Y = gA(1),
		Wr = Symbol.for("lit-noChange"),
		re = Symbol.for("lit-nothing"),
		Um = new WeakMap(),
		Kr = Zr.createTreeWalker(Zr, 129);
	function Fm(e, t) {
		if (!Iu(e) || !e.hasOwnProperty("raw"))
			throw Error("invalid template strings array");
		return Pm !== void 0 ? Pm.createHTML(t) : t;
	}
	const mA = (e, t) => {
		const r = e.length - 1,
			n = [];
		let o,
			i = t === 2 ? "<svg>" : t === 3 ? "<math>" : "",
			s = li;
		for (let a = 0; a < r; a++) {
			const l = e[a];
			let u,
				d,
				c = -1,
				f = 0;
			for (; f < l.length && ((s.lastIndex = f), (d = s.exec(l)), d !== null); )
				(f = s.lastIndex),
					s === li
						? d[1] === "!--"
							? (s = Lm)
							: d[1] !== void 0
								? (s = Nm)
								: d[2] !== void 0
									? (Bm.test(d[2]) && (o = RegExp("</" + d[2], "g")), (s = qr))
									: d[3] !== void 0 && (s = qr)
						: s === qr
							? d[0] === ">"
								? ((s = o ?? li), (c = -1))
								: d[1] === void 0
									? (c = -2)
									: ((c = s.lastIndex - d[2].length),
										(u = d[1]),
										(s = d[3] === void 0 ? qr : d[3] === '"' ? jm : Dm))
							: s === jm || s === Dm
								? (s = qr)
								: s === Lm || s === Nm
									? (s = li)
									: ((s = qr), (o = void 0));
			const p = s === qr && e[a + 1].startsWith("/>") ? " " : "";
			i +=
				s === li
					? l + fA
					: c >= 0
						? (n.push(u), l.slice(0, c) + Om + l.slice(c) + gr + p)
						: l + gr + (c === -2 ? a : p);
		}
		return [
			Fm(
				e,
				i + (e[r] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : ""),
			),
			n,
		];
	};
	class ui {
		constructor({ strings: t, _$litType$: r }, n) {
			let o;
			this.parts = [];
			let i = 0,
				s = 0;
			const a = t.length - 1,
				l = this.parts,
				[u, d] = mA(t, r);
			if (
				((this.el = ui.createElement(u, n)),
				(Kr.currentNode = this.el.content),
				r === 2 || r === 3)
			) {
				const c = this.el.content.firstChild;
				c.replaceWith(...c.childNodes);
			}
			for (; (o = Kr.nextNode()) !== null && l.length < a; ) {
				if (o.nodeType === 1) {
					if (o.hasAttributes())
						for (const c of o.getAttributeNames())
							if (c.endsWith(Om)) {
								const f = d[s++],
									p = o.getAttribute(c).split(gr),
									h = /([.?@])?(.*)/.exec(f);
								l.push({
									type: 1,
									index: i,
									name: h[2],
									strings: p,
									ctor:
										h[1] === "."
											? vA
											: h[1] === "?"
												? bA
												: h[1] === "@"
													? wA
													: Hs,
								}),
									o.removeAttribute(c);
							} else
								c.startsWith(gr) &&
									(l.push({ type: 6, index: i }), o.removeAttribute(c));
					if (Bm.test(o.tagName)) {
						const c = o.textContent.split(gr),
							f = c.length - 1;
						if (f > 0) {
							o.textContent = Fs ? Fs.emptyScript : "";
							for (let p = 0; p < f; p++)
								o.append(c[p], si()),
									Kr.nextNode(),
									l.push({ type: 2, index: ++i });
							o.append(c[f], si());
						}
					}
				} else if (o.nodeType === 8)
					if (o.data === Mm) l.push({ type: 2, index: i });
					else {
						let c = -1;
						for (; (c = o.data.indexOf(gr, c + 1)) !== -1; )
							l.push({ type: 7, index: i }), (c += gr.length - 1);
					}
				i++;
			}
		}
		static createElement(t, r) {
			const n = Zr.createElement("template");
			return (n.innerHTML = t), n;
		}
	}
	function Wn(e, t, r = e, n) {
		var s, a;
		if (t === Wr) return t;
		let o = n !== void 0 ? ((s = r._$Co) == null ? void 0 : s[n]) : r._$Cl;
		const i = ai(t) ? void 0 : t._$litDirective$;
		return (
			(o == null ? void 0 : o.constructor) !== i &&
				((a = o == null ? void 0 : o._$AO) == null || a.call(o, !1),
				i === void 0 ? (o = void 0) : ((o = new i(e)), o._$AT(e, r, n)),
				n !== void 0 ? ((r._$Co ?? (r._$Co = []))[n] = o) : (r._$Cl = o)),
			o !== void 0 && (t = Wn(e, o._$AS(e, t.values), o, n)),
			t
		);
	}
	class yA {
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
				o = ((t == null ? void 0 : t.creationScope) ?? Zr).importNode(r, !0);
			Kr.currentNode = o;
			let i = Kr.nextNode(),
				s = 0,
				a = 0,
				l = n[0];
			for (; l !== void 0; ) {
				if (s === l.index) {
					let u;
					l.type === 2
						? (u = new ci(i, i.nextSibling, this, t))
						: l.type === 1
							? (u = new l.ctor(i, l.name, l.strings, this, t))
							: l.type === 6 && (u = new kA(i, this, t)),
						this._$AV.push(u),
						(l = n[++a]);
				}
				s !== (l == null ? void 0 : l.index) && ((i = Kr.nextNode()), s++);
			}
			return (Kr.currentNode = Zr), o;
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
	class ci {
		get _$AU() {
			var t;
			return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
		}
		constructor(t, r, n, o) {
			(this.type = 2),
				(this._$AH = re),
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
			(t = Wn(this, t, r)),
				ai(t)
					? t === re || t == null || t === ""
						? (this._$AH !== re && this._$AR(), (this._$AH = re))
						: t !== this._$AH && t !== Wr && this._(t)
					: t._$litType$ !== void 0
						? this.$(t)
						: t.nodeType !== void 0
							? this.T(t)
							: hA(t)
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
			this._$AH !== re && ai(this._$AH)
				? (this._$AA.nextSibling.data = t)
				: this.T(Zr.createTextNode(t)),
				(this._$AH = t);
		}
		$(t) {
			var i;
			const { values: r, _$litType$: n } = t,
				o =
					typeof n == "number"
						? this._$AC(t)
						: (n.el === void 0 &&
								(n.el = ui.createElement(Fm(n.h, n.h[0]), this.options)),
							n);
			if (((i = this._$AH) == null ? void 0 : i._$AD) === o) this._$AH.p(r);
			else {
				const s = new yA(o, this),
					a = s.u(this.options);
				s.p(r), this.T(a), (this._$AH = s);
			}
		}
		_$AC(t) {
			let r = Um.get(t.strings);
			return r === void 0 && Um.set(t.strings, (r = new ui(t))), r;
		}
		k(t) {
			Iu(this._$AH) || ((this._$AH = []), this._$AR());
			const r = this._$AH;
			let n,
				o = 0;
			for (const i of t)
				o === r.length
					? r.push((n = new ci(this.O(si()), this.O(si()), this, this.options)))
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
				const o = Rm(t).nextSibling;
				Rm(t).remove(), (t = o);
			}
		}
		setConnected(t) {
			var r;
			this._$AM === void 0 &&
				((this._$Cv = t), (r = this._$AP) == null || r.call(this, t));
		}
	}
	class Hs {
		get tagName() {
			return this.element.tagName;
		}
		get _$AU() {
			return this._$AM._$AU;
		}
		constructor(t, r, n, o, i) {
			(this.type = 1),
				(this._$AH = re),
				(this._$AN = void 0),
				(this.element = t),
				(this.name = r),
				(this._$AM = o),
				(this.options = i),
				n.length > 2 || n[0] !== "" || n[1] !== ""
					? ((this._$AH = Array(n.length - 1).fill(new String())),
						(this.strings = n))
					: (this._$AH = re);
		}
		_$AI(t, r = this, n, o) {
			const i = this.strings;
			let s = !1;
			if (i === void 0)
				(t = Wn(this, t, r, 0)),
					(s = !ai(t) || (t !== this._$AH && t !== Wr)),
					s && (this._$AH = t);
			else {
				const a = t;
				let l, u;
				for (t = i[0], l = 0; l < i.length - 1; l++)
					(u = Wn(this, a[n + l], r, l)),
						u === Wr && (u = this._$AH[l]),
						s || (s = !ai(u) || u !== this._$AH[l]),
						u === re ? (t = re) : t !== re && (t += (u ?? "") + i[l + 1]),
						(this._$AH[l] = u);
			}
			s && !o && this.j(t);
		}
		j(t) {
			t === re
				? this.element.removeAttribute(this.name)
				: this.element.setAttribute(this.name, t ?? "");
		}
	}
	class vA extends Hs {
		constructor() {
			super(...arguments), (this.type = 3);
		}
		j(t) {
			this.element[this.name] = t === re ? void 0 : t;
		}
	}
	class bA extends Hs {
		constructor() {
			super(...arguments), (this.type = 4);
		}
		j(t) {
			this.element.toggleAttribute(this.name, !!t && t !== re);
		}
	}
	class wA extends Hs {
		constructor(t, r, n, o, i) {
			super(t, r, n, o, i), (this.type = 5);
		}
		_$AI(t, r = this) {
			if ((t = Wn(this, t, r, 0) ?? re) === Wr) return;
			const n = this._$AH,
				o =
					(t === re && n !== re) ||
					t.capture !== n.capture ||
					t.once !== n.once ||
					t.passive !== n.passive,
				i = t !== re && (n === re || o);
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
	class kA {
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
			Wn(this, t);
		}
	}
	const Tu = ii.litHtmlPolyfillSupport;
	Tu == null || Tu(ui, ci),
		(ii.litHtmlVersions ?? (ii.litHtmlVersions = [])).push("3.3.3");
	const _A = (e, t, r) => {
		const n = (r == null ? void 0 : r.renderBefore) ?? t;
		let o = n._$litPart$;
		if (o === void 0) {
			const i = (r == null ? void 0 : r.renderBefore) ?? null;
			n._$litPart$ = o = new ci(t.insertBefore(si(), i), i, void 0, r ?? {});
		}
		return o._$AI(e), o;
	}; /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const Jr = globalThis;
	let Ie = class extends qn {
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
				(this._$Do = _A(r, this.renderRoot, this.renderOptions));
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
			return Wr;
		}
	};
	(Ie._$litElement$ = !0),
		(Ie.finalized = !0),
		(lb = Jr.litElementHydrateSupport) == null ||
			lb.call(Jr, { LitElement: Ie });
	const Eu = Jr.litElementPolyfillSupport;
	Eu == null || Eu({ LitElement: Ie }),
		(Jr.litElementVersions ?? (Jr.litElementVersions = [])).push("4.2.2");
	class Hm extends Ie {
		render() {
			return Y`<p class="body" part="body"><slot></slot></p>`;
		}
	}
	W(Hm, "styles", Ve(Cm)); /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const SA = {
			attribute: !0,
			type: String,
			converter: Us,
			reflect: !1,
			hasChanged: Cu,
		},
		xA = (e = SA, t, r) => {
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
	function L(e) {
		return (t, r) =>
			typeof r == "object"
				? xA(e, t, r)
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
	function $A(e) {
		return L({ ...e, state: !0, attribute: !1 });
	}
	var Vm, Zm, Vs;
	function qm(e, t, r, n, o) {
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
	let CA =
		((Vm = L({ reflect: !0 })),
		(Zm = L({ type: Boolean, reflect: !0 })),
		(Vs =
			((Hu = class extends Ie {
				constructor() {
					super(), (this.align = "between"), (this.stacked = !1);
				}
				render() {
					return Y`<slot></slot>`;
				}
			}),
			W(Hu, "styles", Ve(G2)),
			Hu)),
		qm(Vs.prototype, "align", [Vm], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		qm(Vs.prototype, "stacked", [Zm], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Vs);
	var Wm, Km, Jm, di;
	function Au(e, t, r, n, o) {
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
	let IA =
		((Wm = L({ type: Boolean, reflect: !0 })),
		(Km = L({ reflect: !0 })),
		(Jm = L({ reflect: !0 })),
		(di =
			((Ys = class extends Ie {
				constructor() {
					super(), (this.disabled = !1), (this.variant = ""), (this.label = "");
				}
				render() {
					return Y`<button part="button" type="button" aria-label=${this.label || re} ?disabled=${this.disabled}>
      <slot></slot>
    </button>`;
				}
			}),
			W(Ys, "styles", Ve(Y2)),
			W(Ys, "shadowRootOptions", {
				...Ie.shadowRootOptions,
				delegatesFocus: !0,
			}),
			Ys)),
		Au(di.prototype, "disabled", [Wm], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Au(di.prototype, "variant", [Km], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Au(di.prototype, "label", [Jm], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		di);
	var Gm, Ym, Zs;
	function Xm(e, t, r, n, o) {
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
	let zA =
		((Gm = L({ reflect: !0 })),
		(Ym = L({ reflect: !0 })),
		(Zs =
			((Xs = class extends Ie {
				constructor() {
					super(), (this.mode = "popup"), (this.highlight = "");
				}
				render() {
					return Y`<article class="card" part="card" data-render-region="surface">
      <slot name="chrome"></slot>
      <div class="content" part="content"><slot></slot></div>
    </article>`;
				}
			}),
			W(Xs, "styles", Ve(X2)),
			W(Xs, "shadowRootOptions", {
				...Ie.shadowRootOptions,
				delegatesFocus: !0,
			}),
			Xs)),
		Xm(Zs.prototype, "mode", [Gm], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Xm(Zs.prototype, "highlight", [Ym], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zs);
	function Ue(e, t, r) {
		e.dispatchEvent(
			new CustomEvent(t, { bubbles: !0, composed: !0, detail: r }),
		);
	}
	var Qm, ey, ty, ry, ny, oy, iy, sy, zt;
	function mr(e, t, r, n, o) {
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
	let TA =
		((Qm = L({ attribute: !1 })),
		(ey = L({ reflect: !0 })),
		(ty = L({ attribute: "minimize-label", reflect: !0 })),
		(ry = L({ attribute: "close-label", reflect: !0 })),
		(ny = L({ attribute: "language-label", reflect: !0 })),
		(oy = L({ attribute: "show-minimize", type: Boolean, reflect: !0 })),
		(iy = L({ attribute: "show-close", type: Boolean, reflect: !0 })),
		(sy = L({ attribute: "actions-disabled", type: Boolean, reflect: !0 })),
		(zt =
			((Vu = class extends Ie {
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
					return Y`
      ${
				r
					? Y`<skyra-survey-language-select
            .languages=${t}
            .value=${this.value}
            label=${this.languageLabel}
            @skyra-language-change=${this.changeLanguage}
          ></skyra-survey-language-select>`
					: re
			}
      ${
				this.showMinimize || this.showClose
					? Y`<div class="actions">
            ${
							this.showMinimize
								? Y`<button part="action" class="minimize" type="button" aria-label=${this.minimizeLabel} ?disabled=${this.actionsDisabled} @click=${this.minimize}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18" /></svg>
                </button>`
								: re
						}
            ${
							this.showClose
								? Y`<button part="action" class="close" type="button" aria-label=${this.closeLabel} ?disabled=${this.actionsDisabled} @click=${this.close}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                </button>`
								: re
						}
          </div>`
					: re
			}
    `;
				}
				changeLanguage(t) {
					(this.value = t.detail.language),
						Ue(this, "skyra-language-change", t.detail);
				}
				minimize() {
					this.actionsDisabled || Ue(this, "skyra-minimize", void 0);
				}
				close() {
					this.actionsDisabled || Ue(this, "skyra-close", void 0);
				}
			}),
			W(Vu, "styles", Ve(Q2)),
			Vu)),
		mr(zt.prototype, "languages", [Qm], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mr(zt.prototype, "value", [ey], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mr(zt.prototype, "minimizeLabel", [ty], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mr(zt.prototype, "closeLabel", [ry], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mr(zt.prototype, "languageLabel", [ny], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mr(zt.prototype, "showMinimize", [oy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mr(zt.prototype, "showClose", [iy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		mr(zt.prototype, "actionsDisabled", [sy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		zt); /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const EA = { CHILD: 2 },
		AA =
			(e) =>
			(...t) => ({ _$litDirective$: e, values: t });
	class RA {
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
	} /**
	 * @license
	 * Copyright 2017 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	class Ru extends RA {
		constructor(t) {
			if ((super(t), (this.it = re), t.type !== EA.CHILD))
				throw Error(
					this.constructor.directiveName +
						"() can only be used in child bindings",
				);
		}
		render(t) {
			if (t === re || t == null) return (this._t = void 0), (this.it = t);
			if (t === Wr) return t;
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
	(Ru.directiveName = "unsafeHTML"), (Ru.resultType = 1);
	const PA = AA(Ru),
		ay =
			':host(.skyra-ui-host){display:grid;gap:0;container-type:inline-size}:host(.skyra-ui-host) .content-header{display:block;margin-bottom:24px}:host(.skyra-ui-host) .content-header>skyra-survey-heading:last-child::part(heading){margin-bottom:0}:host(.skyra-ui-host) .content-body{display:grid;gap:8px;padding-bottom:var(--skyra-content-body-padding-bottom, 30px)}:host(.skyra-ui-host) .input-feedback{display:flex;padding-inline:5px;align-items:baseline;justify-content:space-between;gap:8px;color:var(--skyra-authored-muted-text-color, inherit);font-size:calc((var(--skyra-font-size-small, 14px) - 2px) * var(--skyra-app-text-scale, 1));line-height:1.4}:host(.skyra-ui-host) .input-instruction{color:inherit}:host(.skyra-ui-host[instruction-invalid]) .input-instruction{color:var(--skyra-ui-error)}:host(.skyra-ui-host) .character-count{margin-left:auto;white-space:nowrap}:host([character-count-tone="warning"]) .character-count{color:var(--skyra-ui-warning)}:host([character-count-tone="error"]) .character-count{color:var(--skyra-ui-error)}:host(.skyra-ui-host) .options{display:grid;gap:8px}:host(.skyra-ui-host) .options[data-layout=horizontal]{display:flex;flex-wrap:wrap;align-items:stretch}:host(.skyra-ui-host) .options[data-layout=horizontal] skyra-survey-option{flex:0 0 auto;width:-moz-fit-content;width:fit-content;max-width:100%}:host(skyra-survey-choice-content) .options[data-layout=vertical]{justify-items:var(--skyra-choice-option-align, start)}:host(skyra-survey-choice-content) .options[data-layout=vertical] skyra-survey-option{max-width:100%}:host(.skyra-ui-host) .selection-limits{display:flex;justify-content:flex-start;gap:8px;color:var(--skyra-ui-muted, currentColor);font-size:calc((var(--skyra-font-size-small, 14px) - 2px) * var(--skyra-app-text-scale, 1));line-height:1.4}:host([invalid]) .selection-limits{color:var(--skyra-ui-error)}:host(.skyra-ui-host) .likert-options[data-layout=horizontal]{display:grid;grid-template-columns:var(--skyra-app-likert-columns, repeat(var(--skyra-likert-columns, 5), minmax(0, 1fr)));align-items:stretch;gap:4px}:host(.skyra-ui-host) .likert-options[data-layout=horizontal] skyra-survey-option{width:100%}:host(.skyra-ui-host) .completion-actions{display:flex;align-items:center;gap:8px;padding-top:10px}:host(.skyra-ui-host) .completion-secondary-actions{display:flex;flex:1 1 auto;align-items:center;gap:8px;min-width:0}:host(.skyra-ui-host) .completion-reply-later{margin-left:auto}:host(.skyra-ui-host) .completion-actions[data-layout=vertical]{align-items:flex-start;flex-direction:column}:host(.skyra-ui-host) .completion-actions[data-layout=vertical] .completion-secondary-actions{width:100%;align-items:flex-start;flex-direction:column}:host(.skyra-ui-host) .completion-actions[data-layout=vertical] .completion-reply-later{margin-left:0}:host(.skyra-ui-host[variant="findability"]) .completion-actions{flex-wrap:wrap;gap:16px}@media(max-width:480px){:host(.skyra-ui-host) .likert-options[data-layout=horizontal]{grid-template-columns:var(--skyra-app-likert-columns, 1fr)}}';
	var ly, uy, cy, dy, py, fy, yr;
	function Kn(e, t, r, n, o) {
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
	let Gr =
		((ly = L()),
		(uy = L()),
		(cy = L({ attribute: "body-html" })),
		(dy = L({ attribute: "hide-header", type: Boolean })),
		(py = L({ type: Boolean, reflect: !0 })),
		(fy = L()),
		(yr =
			((Zu = class extends Ie {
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
						? re
						: Y`<header class="content-header" part="header">
      ${this.heading ? Y`<skyra-survey-heading id="content-heading" part="heading">${this.heading}</skyra-survey-heading>` : re}
      ${r ? Y`<skyra-survey-body id="content-body" part="body">${PA(this.bodyHtml)}</skyra-survey-body>` : n ? Y`<skyra-survey-body id="content-body" part="body">${this.body}</skyra-survey-body>` : re}
    </header>`;
				}
				renderError() {
					return this.error
						? Y`<skyra-survey-error part="error">${this.error}</skyra-survey-error>`
						: re;
				}
			}),
			W(Zu, "styles", Ve(ay)),
			Zu)),
		Kn(yr.prototype, "heading", [ly], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Kn(yr.prototype, "body", [uy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Kn(yr.prototype, "bodyHtml", [cy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Kn(yr.prototype, "hideHeader", [dy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Kn(yr.prototype, "invalid", [py], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Kn(yr.prototype, "error", [fy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		yr);
	var hy, gy, my, yy, vy, by, wy, Vt;
	function Yr(e, t, r, n, o) {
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
	let OA =
		((hy = L({ attribute: !1 })),
		(gy = L({ attribute: "selected-value", reflect: !0 })),
		(my = L({ reflect: !0 })),
		(yy = L({ type: Boolean, reflect: !0 })),
		(vy = L({ type: Boolean, reflect: !0 })),
		(by = L({ attribute: "scroll-up-label" })),
		(wy = L({ attribute: "scroll-down-label" })),
		(Vt = class extends Gr {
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
				return Y`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <skyra-survey-options-scroller ?inline=${this.inline} up-label=${this.scrollUpLabel} down-label=${this.scrollDownLabel}>
        <div class="options" data-layout=${this.layout} part="options" role="radiogroup" aria-label=${this.heading}>
          ${this.options.map(
						(t) => Y`<skyra-survey-option
            value=${t.id}
            variant="single"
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
					Ue(this, "skyra-choice-select", { value: t.detail.value });
			}
		}),
		Yr(Vt.prototype, "options", [hy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yr(Vt.prototype, "selectedValue", [gy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yr(Vt.prototype, "layout", [my], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yr(Vt.prototype, "disabled", [yy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yr(Vt.prototype, "inline", [vy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yr(Vt.prototype, "scrollUpLabel", [by], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yr(Vt.prototype, "scrollDownLabel", [wy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Vt);
	var ky, _y, Sy, xy, $y, Cy, vr;
	function Jn(e, t, r, n, o) {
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
	let MA =
		((ky = L({ reflect: !0 })),
		(_y = L({ attribute: "positive-label" })),
		(Sy = L({ attribute: "negative-label" })),
		(xy = L({ attribute: "reply-later-label" })),
		($y = L({ reflect: !0 })),
		(Cy = L({ type: Boolean, reflect: !0 })),
		(vr = class extends Gr {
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
				return Y`${this.renderHeader()}
      <div
        class="completion-actions"
        data-layout=${this.variant === "findability" ? "horizontal" : this.layout}
        part="actions"
        role="group"
        aria-labelledby="content-heading"
        aria-describedby=${this.body || this.bodyHtml ? "content-body" : re}
      >
        <skyra-survey-button
          variant="primary"
          ?disabled=${this.disabled}
          @click=${() => this.selectCompletion(!0)}
        >${this.positiveLabel}</skyra-survey-button>
        <div class="completion-secondary-actions">
          <skyra-survey-button
            variant="primary"
            ?disabled=${this.disabled}
            @click=${() => this.selectCompletion(!1)}
          >${this.negativeLabel}</skyra-survey-button>
          ${
						this.replyLaterLabel
							? Y`<skyra-survey-button
                class="completion-reply-later"
                variant="primary"
                ?disabled=${this.disabled}
                @click=${this.replyLater}
              >${this.replyLaterLabel}</skyra-survey-button>`
							: re
					}
        </div>
      </div>
      ${this.renderError()}`;
			}
			selectCompletion(t) {
				Ue(this, "skyra-completion-select", { value: t });
			}
			replyLater() {
				Ue(this, "skyra-completion-reply-later", {});
			}
		}),
		Jn(vr.prototype, "variant", [ky], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Jn(vr.prototype, "positiveLabel", [_y], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Jn(vr.prototype, "negativeLabel", [Sy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Jn(vr.prototype, "replyLaterLabel", [xy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Jn(vr.prototype, "layout", [$y], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Jn(vr.prototype, "disabled", [Cy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		vr);
	var Iy, zy, Ty, Ey, Ay, Ry, Py, Oy, My, Ly, Ny, Dy, jy, qe;
	function ot(e, t, r, n, o) {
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
	let LA =
		((Iy = L()),
		(zy = L({ reflect: !0 })),
		(Ty = L()),
		(Ey = L({ reflect: !0 })),
		(Ay = L()),
		(Ry = L()),
		(Py = L()),
		(Oy = L({ attribute: "instruction-invalid", type: Boolean, reflect: !0 })),
		(My = L({ attribute: "character-count" })),
		(Ly = L({ attribute: "character-count-tone", reflect: !0 })),
		(Ny = L({ attribute: "max-length", type: Number })),
		(Dy = L({ type: Boolean, reflect: !0 })),
		(jy = L({ type: Boolean, reflect: !0 })),
		(qe = class extends Gr {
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
				return Y`${this.renderHeader()}
      <div class="content-body" part="body-region">
        ${
					this.multiline
						? Y`<skyra-survey-textarea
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
						: Y`<skyra-survey-input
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
						? Y`<div class="input-feedback" part="feedback">
              ${
								this.instruction
									? Y`<span
                    class="input-instruction"
                    part="instruction"
                    role=${this.instructionInvalid ? "alert" : re}
                    aria-live=${this.instructionInvalid ? "polite" : re}
                    >${this.instruction}</span
                  >`
									: re
							}
              ${
								this.characterCount
									? Y`<span class="character-count" part="character-count"
                    >${this.characterCount}</span
                  >`
									: re
							}
            </div>`
						: re
				}
        ${this.renderError()}
      </div>`;
			}
			changeInput(t) {
				(this.value = t.detail.value),
					Ue(this, "skyra-input-change", { value: t.detail.value });
			}
		}),
		ot(qe.prototype, "label", [Iy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "value", [zy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "placeholder", [Ty], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "type", [Ey], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "name", [Ay], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "autocomplete", [Ry], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "instruction", [Py], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "instructionInvalid", [Oy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "characterCount", [My], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "characterCountTone", [Ly], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "maxLength", [Ny], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "disabled", [Dy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ot(qe.prototype, "multiline", [jy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		qe);
	var By, Uy, Fy, Hy, Gn;
	function qs(e, t, r, n, o) {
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
	let NA =
		((By = L({ attribute: !1 })),
		(Uy = L({ attribute: "selected-value", reflect: !0 })),
		(Fy = L({ reflect: !0 })),
		(Hy = L({ type: Boolean, reflect: !0 })),
		(Gn = class extends Gr {
			constructor() {
				super(),
					(this.choices = []),
					(this.selectedValue = ""),
					(this.layout = "vertical"),
					(this.disabled = !1);
			}
			render() {
				const t = Math.max(this.choices.length, 1);
				return Y`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <div
          class="options likert-options"
          data-layout=${this.layout}
          part="options"
          role="radiogroup"
          aria-label=${this.heading}
          style=${`--skyra-likert-columns: ${t}`}
        >
          ${this.choices.map(
						(r) => Y`<skyra-survey-option
            value=${r.id}
            variant="likert"
            layout=${this.layout}
            emoji=${r.emoji ?? ""}
            ?has-emoji=${!!r.emoji}
            ?selected=${this.selectedValue === r.id}
            ?disabled=${this.disabled || !!r.disabled}
            @skyra-option-select=${this.selectChoice}
          >${r.label}</skyra-survey-option>`,
					)}
        </div>
        ${this.renderError()}
      </div>`;
			}
			selectChoice(t) {
				t.detail.value &&
					Ue(this, "skyra-likert-select", { value: t.detail.value });
			}
		}),
		qs(Gn.prototype, "choices", [By], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		qs(Gn.prototype, "selectedValue", [Uy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		qs(Gn.prototype, "layout", [Fy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		qs(Gn.prototype, "disabled", [Hy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Gn);
	class DA extends Gr {
		render() {
			return Y`${this.renderHeader()}${this.renderError()}`;
		}
	}
	var Vy, Zy, qy, Wy, Ky, Jy, Gy, Yy, Xy, Qy, ev, tv, rv, We;
	function it(e, t, r, n, o) {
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
	let jA =
		((Vy = L({ attribute: !1 })),
		(Zy = L({ attribute: !1 })),
		(qy = L({ reflect: !0 })),
		(Wy = L({ type: Boolean, reflect: !0 })),
		(Ky = L({ type: Boolean, reflect: !0 })),
		(Jy = L({ type: Number })),
		(Gy = L({ type: Number })),
		(Yy = L()),
		(Xy = L({ attribute: "minimum-label" })),
		(Qy = L({ attribute: "maximum-label" })),
		(ev = L({ attribute: "maximum-only-label" })),
		(tv = L({ attribute: "scroll-up-label" })),
		(rv = L({ attribute: "scroll-down-label" })),
		(We = class extends Gr {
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
				return Y`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <skyra-survey-options-scroller ?inline=${this.inline} up-label=${this.scrollUpLabel} down-label=${this.scrollDownLabel}>
        <div
          class="options"
          data-layout=${this.layout}
          part="options"
          role="group"
          aria-label=${this.heading}
          aria-invalid=${this.invalid ? "true" : "false"}
          aria-describedby=${n ? "skyra-selection-limits" : re}
        >
          ${this.options.map((o) => {
						const i = this.selectedValues.includes(o.id);
						return Y`<skyra-survey-option
              value=${o.id}
              variant="multi"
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
						? Y`<div
              id="skyra-selection-limits"
              class="selection-limits"
              part="selection-limits"
              role=${this.invalid || this.error ? "alert" : re}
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
				Ue(this, "skyra-multiselect-toggle", { value: r, selected: n }),
					Ue(this, "skyra-multiselect-change", { values: o });
			}
			limitReached() {
				Ue(this, "skyra-multiselect-limit-reached", void 0);
			}
		}),
		it(We.prototype, "options", [Vy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "selectedValues", [Zy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "layout", [qy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "disabled", [Wy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "inline", [Ky], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "min", [Jy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "max", [Gy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "instruction", [Yy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "minimumLabel", [Xy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "maximumLabel", [Qy], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "maximumOnlyLabel", [ev], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "scrollUpLabel", [tv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		it(We.prototype, "scrollDownLabel", [rv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		We);
	var nv, Pu;
	function BA(e, t, r, n, o) {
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
	let UA =
		((nv = L({ reflect: !0 })),
		(Pu =
			((qu = class extends Ie {
				constructor() {
					super(), (this.tone = "");
				}
				render() {
					return Y`<div part="message" role="alert" aria-live="polite"><slot></slot></div>`;
				}
			}),
			W(qu, "styles", Ve(eA)),
			qu)),
		BA(Pu.prototype, "tone", [nv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Pu);
	var ov, Ou;
	function FA(e, t, r, n, o) {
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
	let HA =
		((ov = L()),
		(Ou =
			((Wu = class extends Ie {
				constructor() {
					super(), (this.level = "2");
				}
				render() {
					switch (this.level) {
						case "1":
							return Y`<h1 class="heading" part="heading"><slot></slot></h1>`;
						case "3":
							return Y`<h3 class="heading" part="heading"><slot></slot></h3>`;
						case "4":
							return Y`<h4 class="heading" part="heading"><slot></slot></h4>`;
						case "5":
							return Y`<h5 class="heading" part="heading"><slot></slot></h5>`;
						case "6":
							return Y`<h6 class="heading" part="heading"><slot></slot></h6>`;
						default:
							return Y`<h2 class="heading" part="heading"><slot></slot></h2>`;
					}
				}
			}),
			W(Wu, "styles", Ve(Cm)),
			Wu)),
		FA(Ou.prototype, "level", [ov], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Ou); /**
	 * @license
	 * Copyright 2018 Google LLC
	 * SPDX-License-Identifier: BSD-3-Clause
	 */
	const iv = (e) => e ?? re;
	var sv, av, lv, uv, cv, dv, pv, fv, Tt;
	function br(e, t, r, n, o) {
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
	let hv =
		((sv = L({ reflect: !0 })),
		(av = L()),
		(lv = L()),
		(uv = L()),
		(cv = L()),
		(dv = L({ attribute: "max-length", type: Number })),
		(pv = L({ type: Boolean, reflect: !0 })),
		(fv = L({ type: Boolean, reflect: !0 })),
		(Tt =
			((Ku = class extends Ie {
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
					(this.value = t), Ue(this, "skyra-input", { value: t });
				}
			}),
			W(Ku, "shadowRootOptions", {
				...Ie.shadowRootOptions,
				delegatesFocus: !0,
			}),
			Ku)),
		br(Tt.prototype, "value", [sv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		br(Tt.prototype, "placeholder", [av], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		br(Tt.prototype, "name", [lv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		br(Tt.prototype, "autocomplete", [uv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		br(Tt.prototype, "label", [cv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		br(Tt.prototype, "maxLength", [dv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		br(Tt.prototype, "disabled", [pv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		br(Tt.prototype, "invalid", [fv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Tt);
	var gv, Mu;
	function VA(e, t, r, n, o) {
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
	let ZA =
		((gv = L({ reflect: !0 })),
		(Mu =
			((Ju = class extends hv {
				constructor() {
					super(), (this.type = "text");
				}
				render() {
					return Y`<input
      part="input"
      type=${this.type}
      name=${this.name}
      autocomplete=${this.autocomplete}
      maxlength=${iv(this.maxLength)}
      .value=${this.value}
      placeholder=${this.placeholder}
      aria-label=${this.label || this.placeholder}
      ?disabled=${this.disabled}
      aria-invalid=${this.invalid ? "true" : "false"}
      @input=${(t) => this.emitInput(t.currentTarget.value)}
    />`;
				}
			}),
			W(Ju, "styles", Ve(Su)),
			Ju)),
		VA(Mu.prototype, "type", [gv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Mu);
	const qA =
		":host(.skyra-ui-host) .language-trigger{display:inline-flex;align-items:center;gap:4px;max-width:160px;min-height:24px;padding:0;border:0;background:transparent;color:var(--skyra-ui-text);font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 12);cursor:pointer}:host(.skyra-ui-host) .language-trigger span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:host(.skyra-ui-host) .language-chevron{width:12px;height:12px;flex:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.5}:host(.skyra-ui-host) .language-menu{position:fixed;inset:auto;box-sizing:border-box;margin:0;padding:0;overflow-y:auto;overscroll-behavior:contain;border:1px solid light-dark(color-mix(in srgb,var(--skyra-ui-text) 16%,var(--skyra-ui-secondary)),color-mix(in srgb,var(--skyra-ui-interface) 70%,var(--skyra-ui-secondary)));border-radius:var(--skyra-radius-md, 4px);background:var(--skyra-ui-secondary);box-shadow:var(--skyra-authored-shadow-sm, 0 2px 4px light-dark(rgb(0 0 0 / 8%), rgb(0 0 0 / 35%)), 0 8px 20px light-dark(rgb(0 0 0 / 14%), rgb(0 0 0 / 60%)));color:var(--skyra-ui-text)}:host(.skyra-ui-host) .language-option{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;min-height:30px;padding:6px 12px;border:0;border-bottom:1px solid color-mix(in srgb,var(--skyra-ui-text) 10%,transparent);border-radius:0;background:transparent;color:inherit;font:inherit;font-size:calc(var(--skyra-app-font-unit, 1px) * 12);line-height:1.4;text-align:left;cursor:pointer}:host(.skyra-ui-host) .language-option:last-child{border-bottom:0}:host(.skyra-ui-host) .language-name{overflow-wrap:anywhere;text-align:start}:host(.skyra-ui-host) .language-option:hover,:host(.skyra-ui-host) .language-option[aria-selected=true]{background:var(--skyra-ui-language-highlight)}:host(.skyra-ui-host) .language-check{width:12px;height:12px;flex:none;visibility:hidden;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}:host(.skyra-ui-host) .language-option[aria-selected=true] .language-check{visibility:visible}:host(.skyra-ui-host) .language-trigger:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:2px}:host(.skyra-ui-host) .language-option:focus-visible{outline:none;background:var(--skyra-ui-action);color:var(--skyra-ui-action-text)}@media(forced-colors:active){:host(.skyra-ui-host) .language-option:focus-visible{outline:2px solid Highlight;outline-offset:-2px}}";
	var mv, yv, vv, bv, wv, Xr;
	function pi(e, t, r, n, o) {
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
	let WA =
		((mv = L({ type: Boolean, reflect: !0 })),
		(yv = L()),
		(vv = L({ reflect: !0 })),
		(bv = L()),
		(wv = $A()),
		(Xr =
			((Qs = class extends Ie {
				constructor() {
					super();
					W(this, "positionMenu", (r) => {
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
							g = f.top + f.height / 2,
							y = h.top + h.height / 2 - p.top,
							v = Math.max(
								s,
								Math.min(g - y, window.innerHeight - p.height - s),
							),
							b = f.left - (h.left - p.left);
						(n.style.left = `${Math.max(s, Math.min(b, window.innerWidth - u - s))}px`),
							(n.style.top = `${v}px`),
							(n.scrollTop = Math.max(0, y - (g - v)));
					});
					(this.disabled = !1),
						(this.languages = ""),
						(this.value = ""),
						(this.label = "Language"),
						(this.open = !1);
				}
				render() {
					const r = KA(this.languages),
						n = r.find((o) => o.code === this.value) ?? r[0];
					return Y`<button class="language-trigger" part="select" type="button"
      aria-label=${`${this.label}: ${(n == null ? void 0 : n.name) ?? ""}`} aria-haspopup="listbox"
      aria-expanded=${this.open ? "true" : "false"} aria-controls="language-options" popovertarget="language-options" ?disabled=${this.disabled}
      @click=${this.toggleMenu} @keydown=${this.triggerKeydown} @keyup=${this.stopAnswerShortcut}>
      <span>${(n == null ? void 0 : n.name) ?? ""}</span>
      <svg class="language-chevron" part="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    <div id="language-options" class="language-menu" part="menu" popover="auto" role="listbox" aria-label=${this.label}
      @toggle=${this.menuToggle} @keydown=${this.menuKeydown} @keyup=${this.stopAnswerShortcut}>
      ${r.map(
				(o) => Y`<button type="button" class="language-option" role="option"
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
							Ue(this, "skyra-language-change", { language: n })));
				}
			}),
			W(
				Qs,
				"styles",
				Ve(`${Su}
${qA}`),
			),
			W(Qs, "shadowRootOptions", {
				...Ie.shadowRootOptions,
				delegatesFocus: !0,
			}),
			Qs)),
		pi(Xr.prototype, "disabled", [mv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		pi(Xr.prototype, "languages", [yv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		pi(Xr.prototype, "value", [vv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		pi(Xr.prototype, "label", [bv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		pi(Xr.prototype, "open", [wv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Xr);
	function KA(e) {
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
	var kv, _v, Sv, xv, $v, Cv, Iv, zv, Tv, ht;
	function Zt(e, t, r, n, o) {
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
	let JA =
		((kv = L()),
		(_v = L({ reflect: !0 })),
		(Sv = L({ reflect: !0 })),
		(xv = L()),
		($v = L()),
		(Cv = L({ attribute: "has-emoji", type: Boolean, reflect: !0 })),
		(Iv = L({ type: Boolean, reflect: !0 })),
		(zv = L({ type: Boolean, reflect: !0 })),
		(Tv = L({ type: Boolean, reflect: !0 })),
		(ht =
			((ea = class extends Ie {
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
						(this.blocked = !1);
				}
				render() {
					return Y`<button
      part="option"
      type="button"
      data-render-region="option"
      role=${this.variant === "multi" ? "checkbox" : "radio"}
      aria-checked=${this.selected ? "true" : "false"}
      aria-disabled=${this.blocked ? "true" : re}
      aria-keyshortcuts=${this.shortcut || re}
      ?disabled=${this.disabled}
      @click=${this.select}
    >
      ${this.renderPrefix()}
      <span class=${this.variant === "likert" ? "likert-label" : ""} part="label"><slot></slot></span>
      ${this.shortcut ? Y`<kbd class="shortcut" part="shortcut">${this.shortcut}</kbd>` : null}
    </button>`;
				}
				renderPrefix() {
					return this.variant === "multi"
						? Y`<span class="checkbox" part="checkbox" data-checked=${this.selected ? "true" : "false"}>
        ${this.selected ? Y`<svg class="checkbox-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 12 4 4 8-9" /></svg>` : null}
      </span>`
						: this.variant === "likert"
							? Y`${this.emoji ? Y`<span class="emoji" part="emoji" aria-hidden="true">${this.emoji}</span>` : null}${this.emoji ? null : Y`<span class="radio-mark" part="radio" aria-hidden="true"></span>`}`
							: null;
				}
				select() {
					if (!this.disabled) {
						if (this.blocked) {
							Ue(this, "skyra-option-blocked", { value: this.value || null });
							return;
						}
						Ue(this, "skyra-option-select", {
							value: this.value || null,
							selected: this.selected,
						});
					}
				}
			}),
			W(ea, "styles", Ve(tA)),
			W(ea, "shadowRootOptions", {
				...Ie.shadowRootOptions,
				delegatesFocus: !0,
			}),
			ea)),
		Zt(ht.prototype, "value", [kv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "variant", [_v], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "layout", [Sv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "shortcut", [xv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "emoji", [$v], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "hasEmoji", [Cv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "selected", [Iv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "disabled", [zv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Zt(ht.prototype, "blocked", [Tv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		ht);
	function Ev(e, t, r, n) {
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
			const g = l ? f - i : p - s;
			t * g > 1 && (d = g);
			break;
		}
		e.scrollBy({ top: d, behavior: "smooth" });
	}
	const GA =
		":host(.skyra-ui-host){display:block;position:relative}:host(.skyra-ui-host) .scroll-content{max-height:var(--skyra-app-scroll-height, min(var(--skyra-option-list-max-height, 400px), 35vh));overflow-y:auto;scrollbar-color:var(--skyra-ui-soft-border) transparent;scrollbar-width:thin}:host([inline]) .scroll-content{max-height:none;overflow:visible}:host(.skyra-ui-host) .scroll-control{position:absolute;z-index:1;display:grid;width:100%;height:28px;place-items:center;border:0;color:var(--skyra-ui-text);cursor:pointer}:host(.skyra-ui-host) .scroll-control svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2}:host(.skyra-ui-host) .scroll-up{top:0;background:linear-gradient(to bottom,var(--skyra-ui-option-scroll-fade) 42%,transparent)}:host(.skyra-ui-host) .scroll-down{right:0;bottom:0;background:linear-gradient(to top,var(--skyra-ui-option-scroll-fade) 42%,transparent)}:host([inline]) .scroll-control,:host(:not([data-scrollable])) .scroll-control,:host([data-at-top]) .scroll-up,:host([data-at-bottom]) .scroll-down{display:none}:host(.skyra-ui-host) .scroll-control:focus-visible{outline:var(--skyra-focus-ring-width, 2px) var(--skyra-focus-ring-style, solid) var(--skyra-ui-focus);outline-offset:-2px}@media(min-width:1024px){:host(.skyra-ui-host) .scroll-content{max-height:var(--skyra-app-scroll-height, clamp(20vh, var(--skyra-option-list-max-height, 400px), 35vh))}}";
	var Av, Rv, Pv, Ov, Mv, Lv, wr;
	function Yn(e, t, r, n, o) {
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
	let YA =
		((Av = L({ type: Boolean, reflect: !0 })),
		(Rv = L({ type: Boolean, reflect: !0, attribute: "data-scrollable" })),
		(Pv = L({ type: Boolean, reflect: !0, attribute: "data-at-top" })),
		(Ov = L({ type: Boolean, reflect: !0, attribute: "data-at-bottom" })),
		(Mv = L({ attribute: "up-label" })),
		(Lv = L({ attribute: "down-label" })),
		(wr =
			((Gu = class extends Ie {
				constructor() {
					super();
					W(this, "resizeObserver");
					W(this, "updateScrollState", () => {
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
					return Y`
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
					o && Ev(o, r, i.offsetHeight, s == null ? void 0 : s.children);
				}
			}),
			W(Gu, "styles", Ve(GA)),
			Gu)),
		Yn(wr.prototype, "inline", [Av], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yn(wr.prototype, "scrollable", [Rv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yn(wr.prototype, "atTop", [Pv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yn(wr.prototype, "atBottom", [Ov], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yn(wr.prototype, "upLabel", [Mv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Yn(wr.prototype, "downLabel", [Lv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		wr);
	class Lu extends Ie {
		render() {
			return Y`<button part="pill" type="button">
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
	W(Lu, "styles", Ve(rA)),
		W(Lu, "shadowRootOptions", { ...Ie.shadowRootOptions, delegatesFocus: !0 });
	class Nv extends hv {
		render() {
			return Y`<textarea
      part="textarea"
      name=${this.name}
      autocomplete=${this.autocomplete}
      maxlength=${iv(this.maxLength)}
      .value=${this.value}
      placeholder=${this.placeholder}
      aria-label=${this.label || this.placeholder}
      ?disabled=${this.disabled}
      aria-invalid=${this.invalid ? "true" : "false"}
      @input=${(t) => this.emitInput(t.currentTarget.value)}
    ></textarea>`;
		}
	}
	W(Nv, "styles", Ve(Su));
	var Dv, jv, Bv, fi;
	function Nu(e, t, r, n, o) {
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
	let XA =
		((Dv = L({ attribute: !1 })),
		(jv = L({ attribute: !1 })),
		(Bv = L({ type: Boolean, reflect: !0 })),
		(fi =
			((Yu = class extends Gr {
				constructor() {
					super(), (this.fields = {}), (this.value = {}), (this.disabled = !1);
				}
				render() {
					const { fields: t, value: r } = this;
					return Y`${this.renderHeader()}
      <div class="content-body" part="body-region">
        <div class="fields">
          ${t.name ? this.renderInput("name", t.nameLabel ?? "Name", t.namePlaceholder, "text", "name") : re}
          ${t.email ? this.renderInput("email", t.emailLabel ?? "Email", t.emailPlaceholder, "email", "email") : re}
          ${t.phone ? this.renderInput("phone", t.phoneLabel ?? "Phone", t.phonePlaceholder, "tel", "tel") : re}
          ${t.consent ? this.renderConsent(r.consented ?? !1) : re}
          ${this.renderError()}
        </div>
      </div>`;
				}
				renderInput(t, r, n, o, i) {
					return Y`<label class="field">
      <span class="label">${r}</span>
      <skyra-survey-input ?disabled=${this.disabled} name=${t} label=${r} type=${o} autocomplete=${i} placeholder=${n ?? ""} value=${this.value[t] ?? ""} ?invalid=${this.invalid && t === "email"} @skyra-input=${(s) => this.changeValue(t, s.detail.value)}></skyra-survey-input>
    </label>`;
				}
				renderConsent(t) {
					const { fields: r } = this;
					return Y`<div class="consent-section">
      ${r.consentTermsText || r.consentTermsUrl ? Y`<p class="terms">${r.consentTermsText ?? ""}${r.consentTermsUrl ? Y` <a href=${r.consentTermsUrl} target="_blank" rel="noopener noreferrer">${r.consentTermsTitle ?? r.consentTermsUrl}</a>` : re}</p>` : re}
      <label class="consent"><input type="checkbox" ?disabled=${this.disabled} .checked=${t} @change=${this.changeConsent} /><span>${r.consentLabel ?? "I agree to be contacted"}</span></label>
    </div>`;
				}
				changeValue(t, r) {
					this.disabled ||
						((this.value = { ...this.value, [t]: r }),
						Ue(this, "skyra-recruitment-change", { value: this.value }));
				}
				changeConsent(t) {
					this.disabled ||
						((this.value = {
							...this.value,
							consented: t.currentTarget.checked,
						}),
						Ue(this, "skyra-recruitment-change", { value: this.value }));
				}
			}),
			W(
				Yu,
				"styles",
				Ve(`${ay}
${nA}`),
			),
			Yu)),
		Nu(fi.prototype, "fields", [Dv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Nu(fi.prototype, "value", [jv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		Nu(fi.prototype, "disabled", [Bv], {
			configurable: !0,
			enumerable: !0,
			writable: !0,
			initializer: null,
		}),
		fi);
	const QA = [
		["skyra-survey-actions", CA],
		["skyra-survey-card", zA],
		["skyra-survey-chrome", TA],
		["skyra-survey-heading", HA],
		["skyra-survey-body", Hm],
		["skyra-survey-option", JA],
		["skyra-survey-options-scroller", YA],
		["skyra-survey-button", IA],
		["skyra-survey-input", ZA],
		["skyra-survey-textarea", Nv],
		["skyra-survey-error", UA],
		["skyra-survey-pill", Lu],
		["skyra-survey-language-select", WA],
		["skyra-survey-message-content", DA],
		["skyra-survey-input-content", LA],
		["skyra-survey-choice-content", OA],
		["skyra-survey-multiselect-content", jA],
		["skyra-survey-likert-content", NA],
		["skyra-survey-completion-content", MA],
		["skyra-survey-recruitment-content", XA],
	];
	function Uv(e = customElements) {
		for (const [t, r] of QA)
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
	Uv(), Uv();
	function Et({
		card: e,
		children: t,
		chrome: r,
		showHeader: n = !0,
		inline: o = !1,
	}) {
		const i = xe(null),
			s = xe(null);
		return (
			ze(() => {
				var c;
				(c = i.current) == null ||
					c.toggleAttribute(
						"has-language-picker",
						!o && r.enabledLanguages.length > 1,
					);
				const a = s.current;
				if (!a) return;
				(a.languages = r.enabledLanguages.map(({ code: f, name: p }) => ({
					code: f,
					name: p,
				}))),
					(a.showMinimize = r.showMinimizeButton),
					(a.showClose = r.showCloseButton);
				const l = (f) => r.onLanguageChange(f.detail.language),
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
			k("skyra-survey-card", {
				ref: i,
				mode: o ? "inline" : "popup",
				children: [
					!o &&
						k("skyra-survey-chrome", {
							ref: s,
							className: "chrome",
							slot: "chrome",
							value: r.currentLanguage,
							"language-label": r.languageLabel,
							"minimize-label": r.minimizeLabel,
							"close-label": r.closeLabel,
						}),
					n
						? k("skyra-survey-message-content", {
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
	const Fv = {
		en: { up: "Scroll up", down: "Scroll down" },
		no: { up: "Rull opp", down: "Rull ned" },
		nn: { up: "Rull opp", down: "Rull ned" },
		sv: { up: "Rulla upp", down: "Rulla ned" },
		de: { up: "Nach oben scrollen", down: "Nach unten scrollen" },
		pt: { up: "Rolar para cima", down: "Rolar para baixo" },
		pl: { up: "Przewiń w górę", down: "Przewiń w dół" },
	};
	function Ws(e) {
		return Fv[e ?? "en"] ?? Fv.en;
	}
	function gt(e, t, r) {
		ze(() => {
			const n = e.current;
			if (!n) return;
			const o = (i) => r(i.detail);
			return n.addEventListener(t, o), () => n.removeEventListener(t, o);
		}, [r, t, e]);
	}
	function kr(e, t, r) {
		bb(() => {
			const n = e.current;
			n && (n[t] = r);
		}, [t, e, r]);
	}
	function eR({ card: e, chrome: t, next: r, survey: n, texts: o }) {
		const i = xe(null);
		return (
			gt(i, "skyra-completion-select", ({ value: s }) => r(s)),
			gt(i, "skyra-completion-reply-later", () => t.onMinimize()),
			k(Et, {
				card: e,
				chrome: t,
				inline: n.renderType === "Inline",
				showHeader: !1,
				children: k("skyra-survey-completion-content", {
					ref: i,
					heading: e.name,
					body: e.body ?? "",
					"body-html": e.bodyHtml ?? "",
					"positive-label": e.positive,
					"negative-label": e.negative,
					"reply-later-label":
						n.renderType === "Inline" ? void 0 : o.replyLater,
					layout: e.optionsLayout === "vertical" ? "vertical" : "horizontal",
				}),
			})
		);
	}
	function tR({ card: e, chrome: t, next: r, survey: n }) {
		const o = xe(null);
		return (
			gt(o, "skyra-completion-select", ({ value: i }) => r(i)),
			k(Et, {
				card: e,
				chrome: t,
				inline: n.renderType === "Inline",
				showHeader: !1,
				children: k("skyra-survey-completion-content", {
					ref: o,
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
	function Hv(e) {
		var t,
			r,
			n = "";
		if (typeof e == "string" || typeof e == "number") n += e;
		else if (typeof e == "object")
			if (Array.isArray(e)) {
				var o = e.length;
				for (t = 0; t < o; t++)
					e[t] && (r = Hv(e[t])) && (n && (n += " "), (n += r));
			} else for (r in e) e[r] && (n && (n += " "), (n += r));
		return n;
	}
	function rR() {
		for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++)
			(e = arguments[r]) && (t = Hv(e)) && (n && (n += " "), (n += t));
		return n;
	}
	const Vv = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
		Zv = rR,
		Ks = (e, t) => (r) => {
			var n;
			if ((t == null ? void 0 : t.variants) == null)
				return Zv(
					e,
					r == null ? void 0 : r.class,
					r == null ? void 0 : r.className,
				);
			const { variants: o, defaultVariants: i } = t,
				s = Object.keys(o).map((u) => {
					const d = r == null ? void 0 : r[u],
						c = i == null ? void 0 : i[u];
					if (d === null) return null;
					const f = Vv(d) || Vv(c);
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
									let [g, y] = h;
									return Array.isArray(y)
										? y.includes({ ...i, ...a }[g])
										: { ...i, ...a }[g] === y;
								})
									? [...u, c, f]
									: u;
							}, []);
			return Zv(
				e,
				s,
				l,
				r == null ? void 0 : r.class,
				r == null ? void 0 : r.className,
			);
		};
	function qv({ label: e, placeholder: t, heading: r, usePlaceholder: n }) {
		return (
			(n ? (t == null ? void 0 : t.trim()) : e == null ? void 0 : e.trim()) ||
			(e == null ? void 0 : e.trim()) ||
			r
		);
	}
	const Wv = Ks(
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
	function Kv(e) {
		return e
			? {
					onKeyDown: (t) => {
						t.key === "Enter" && t.metaKey && e && e();
					},
				}
			: {};
	}
	function Js({
		label: e,
		labelHidden: t = !1,
		className: r,
		metaEnter: n,
		style: o,
		...i
	}) {
		return k("label", {
			class: "flex flex-col gap-1",
			children: [
				k("span", {
					className: t ? "sr-only" : "font-bold text-xs",
					children: e,
				}),
				k("input", {
					className: Wv({ className: r }),
					style: {
						borderRadius: "var(--skyra-radius-md, var(--skyra-radius-lg, 4px))",
						...(typeof o == "object" ? o : {}),
					},
					...Kv(n),
					...i,
				}),
			],
		});
	}
	const nR = ({
		label: e,
		labelHidden: t = !1,
		className: r,
		metaEnter: n,
		style: o,
		...i
	}) =>
		k("label", {
			class: "flex flex-col gap-1",
			children: [
				k("span", {
					className: t ? "sr-only" : "font-bold text-xs",
					children: e,
				}),
				k("textarea", {
					className: Wv({ className: r }),
					style: {
						borderRadius: "var(--skyra-radius-md, var(--skyra-radius-lg, 4px))",
						...(typeof o == "object" ? o : {}),
					},
					...Kv(n),
					...i,
				}),
			],
		});
	function oR({
		card: e,
		chrome: t,
		firstCard: r,
		next: n,
		prev: o,
		storedValue: i,
		survey: s,
		texts: a,
	}) {
		const [l, u] = Fe(typeof i == "string" ? i : ""),
			[d, c] = Fe(!1),
			f = fr(),
			p = Vr(),
			h = xe(null);
		gt(h, "skyra-input-change", ({ value: x }) => u(x));
		const g = Ad({
				content: l,
				card: {
					minLength: e.minLength ?? 0,
					maxLength: e.maxLength ?? void 0,
					validations: e.validations ?? [],
				},
				hasBeenTouched: d,
				language: p,
			}),
			y = e.maxLength ?? void 0,
			v =
				(e.minLength ?? 0) > 0
					? Id({ min: e.minLength ?? 0, max: y, language: p })
					: null,
			b = d && g.status === "under-minimum",
			w = d && !g.valid && g.status !== "under-minimum";
		function _() {
			c(!0), (f.value = g.valid), g.valid && n(l);
		}
		return k(Et, {
			card: e,
			chrome: t,
			inline: s.renderType === "Inline",
			showHeader: !1,
			children: [
				k("skyra-survey-input-content", {
					ref: h,
					heading: e.name,
					label: qv({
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
					invalid: d && !g.valid,
					instruction: v ?? "",
					"instruction-invalid": b,
					"character-count": typeof y == "number" ? `${l.length}/${y}` : "",
					"character-count-tone": La(l.length, y) ?? "",
					"max-length": y,
					error: w ? g.errorMessage : "",
				}),
				k("skyra-survey-actions", {
					align: r ? "end" : "between",
					children: [
						!r && k("skyra-survey-button", { onClick: o, children: a.back }),
						k("skyra-survey-button", {
							variant: "primary",
							onClick: _,
							children: a.next,
						}),
					],
				}),
			],
		});
	}
	function iR({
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
					? (p = l.find((h) => h.id === o || ye(h.id) === o)) == null
						? void 0
						: p.id
					: void 0,
			[d, c] = Fe(u),
			f = xe(null);
		return (
			kr(
				f,
				"choices",
				l.map((h) => {
					var g;
					return {
						id: h.id,
						label: h.label,
						emoji: e.showEmoji
							? (((g = h.emoji) == null ? void 0 : g.native) ?? void 0)
							: void 0,
					};
				}),
			),
			gt(f, "skyra-likert-select", ({ value: h }) => {
				c(h), a(h, e.id);
			}),
			ze(() => c(u), [u]),
			k(Et, {
				card: e,
				chrome: t,
				inline: i.renderType === "Inline",
				showHeader: !1,
				children: [
					k("skyra-survey-likert-content", {
						ref: f,
						heading: e.name,
						body: e.body ?? "",
						"body-html": e.bodyHtml ?? "",
						"selected-value": d ?? "",
						layout:
							e.optionsLayout === "horizontal" ? "horizontal" : "vertical",
					}),
					!r &&
						k("skyra-survey-actions", {
							children: k("skyra-survey-button", {
								onClick: n,
								children: s.back,
							}),
						}),
				],
			})
		);
	}
	function sR({
		card: e,
		chrome: t,
		finalCard: r,
		firstCard: n,
		next: o,
		prev: i,
		survey: s,
		texts: a,
	}) {
		const l = Nh(s, e, { firstCard: n, finalCard: r }),
			u = !l && !n;
		return k(Et, {
			card: e,
			chrome: t,
			inline: s.renderType === "Inline",
			children: k("skyra-survey-actions", {
				align: l || u ? "between" : "end",
				children: [
					l
						? k("skyra-survey-button", { onClick: t.onClose, children: l })
						: u
							? k("skyra-survey-button", { onClick: i, children: a.back })
							: null,
					k("skyra-survey-button", {
						variant: "primary",
						onClick: () => o(),
						children: a.next,
					}),
				],
			}),
		});
	}
	const Jv = "ABCDEFGHJKMNPQRSTVWXYZ".split(""),
		Gv = {
			en: { min: "Select at least", max: "max", maxOnly: "Max" },
			pt: { min: "Selecione pelo menos", max: "máx.", maxOnly: "Máx." },
			de: { min: "Wählen Sie mindestens", max: "max.", maxOnly: "Max." },
			no: { min: "Velg minst", max: "maks", maxOnly: "Maks" },
			nn: { min: "Vel minst", max: "maks", maxOnly: "Maks" },
			sv: { min: "Välj minst", max: "max", maxOnly: "Max" },
			pl: { min: "Wybierz co najmniej", max: "maks.", maxOnly: "Maks." },
		};
	function aR({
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
		const u = e.randomize ? Di(e.selectItems, i) : e.selectItems,
			[d, c] = Fe(
				Array.isArray(s)
					? s
							.filter((S) => typeof S == "string")
							.map((S) => {
								var E;
								return (E = u.find((H) => H.id === S || ye(H.id) === S)) == null
									? void 0
									: E.id;
							})
							.filter((S) => !!S)
					: [],
			),
			[f, p] = Fe(!1),
			[h, g] = Fe(!1),
			y = fr(),
			v = Vr(),
			b = Gv[v ?? "en"] ?? Gv.en,
			w = Ws(v),
			_ = xe(null);
		kr(
			_,
			"options",
			u.map((S, E) => ({ id: S.id, label: S.label, shortcut: Jv[E] })),
		),
			kr(_, "selectedValues", d),
			gt(_, "skyra-multiselect-change", ({ values: S }) => {
				g(!1), c(S);
			}),
			gt(_, "skyra-multiselect-limit-reached", () => {
				g(!0);
			});
		const x = Mi({
				selectedCount: d.length,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: f,
				language: v,
			}),
			P = h || x.status === "over-max" || (f && !x.valid),
			M = Td({
				min: e.min ?? void 0,
				max: e.max ?? void 0,
				totalOptions: u.length,
				language: v,
			}),
			A =
				h && e.max
					? zd({ max: e.max, language: v })
					: P
						? x.errorMessage
						: null,
			I = $c(
				(S) => {
					if (S.defaultPrevented || S.altKey || S.ctrlKey || S.metaKey) return;
					const E = S.target;
					if (
						E instanceof HTMLInputElement ||
						E instanceof HTMLTextAreaElement ||
						E instanceof HTMLSelectElement
					)
						return;
					const H = Jv.indexOf(S.key.toUpperCase());
					if (H < 0 || H >= u.length) return;
					const ne = u[H].id,
						se = Nd({ selectedValues: d, value: ne, max: e.max ?? void 0 });
					if (se.limitReached) {
						g(!0);
						return;
					}
					g(!1), c(se.values);
				},
				[e.max, u, d],
			);
		ze(() => {
			var E;
			const S = (E = _.current) == null ? void 0 : E.closest(".beta-wrapper");
			if (S)
				return (
					S.addEventListener("keyup", I),
					() => S.removeEventListener("keyup", I)
				);
		}, [I]);
		function R() {
			const S = Mi({
				selectedCount: d.length,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: !0,
				language: v,
			});
			p(!0), (y.value = S.valid), S.valid && n(d);
		}
		return k(Et, {
			card: e,
			chrome: t,
			inline: a.renderType === "Inline",
			showHeader: !1,
			children: [
				k("skyra-survey-multiselect-content", {
					ref: _,
					heading: e.name,
					body: e.body ?? "",
					"body-html": e.bodyHtml ?? "",
					layout: e.optionsLayout === "horizontal" ? "horizontal" : "vertical",
					inline: a.renderType === "Inline",
					min: e.min ?? 0,
					max: e.max ?? 0,
					instruction: M ?? "",
					"minimum-label": b.min,
					"maximum-label": b.max,
					"maximum-only-label": b.maxOnly,
					"scroll-up-label": w.up,
					"scroll-down-label": w.down,
					invalid: P,
					error: A ?? "",
				}),
				k("skyra-survey-actions", {
					align: r ? "end" : "between",
					children: [
						!r && k("skyra-survey-button", { onClick: o, children: l.back }),
						k("skyra-survey-button", {
							variant: "primary",
							onClick: R,
							children: l.next,
						}),
					],
				}),
			],
		});
	}
	function lR({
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
			[u, d] = Fe(l ?? {}),
			[c, f] = Fe(!1),
			p = fr(),
			h = Vr(),
			g = xe(null),
			y = u.email ?? "",
			v = y ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(y) : !1,
			b = !!(u.email || u.phone || u.name),
			w = Li({
				email: { value: y, valid: v },
				name: { value: u.name ?? "" },
				phone: { value: u.phone ?? "" },
				consented: !!u.consented,
				consentEnable: !!e.consentEnable,
				isRequired: !!e.isRequired,
				hasBeenSubmitted: c,
				language: h,
			});
		kr(g, "fields", {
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
			kr(g, "value", u),
			gt(g, "skyra-recruitment-change", ({ value: x }) => d(x));
		function _() {
			const x = Li({
				email: { value: y, valid: v },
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
		return k(Et, {
			card: e,
			chrome: t,
			inline: s.renderType === "Inline",
			showHeader: !1,
			children: [
				k("skyra-survey-recruitment-content", {
					ref: g,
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
				k("skyra-survey-actions", {
					align: r ? "end" : "between",
					children: [
						!r && k("skyra-survey-button", { onClick: o, children: a.back }),
						k("skyra-survey-button", {
							variant: "primary",
							onClick: _,
							children: a.next,
						}),
					],
				}),
			],
		});
	}
	function uR({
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
		const u = xe(null),
			d = e.randomize ? Di(e.items, o) : e.items,
			c = Ws((p = s.language) == null ? void 0 : p.code),
			f =
				typeof i == "string"
					? (((h = d.find((g) => g.value.id === i || ye(g.value.id) === i)) ==
						null
							? void 0
							: h.value.id) ?? "")
					: "";
		return (
			kr(
				u,
				"options",
				d.map((g) => ({ id: g.value.id, label: g.label })),
			),
			gt(u, "skyra-choice-select", ({ value: g }) => l(g, e.segment.id)),
			k(Et, {
				card: e,
				chrome: t,
				inline: s.renderType === "Inline",
				showHeader: !1,
				children: [
					k("skyra-survey-choice-content", {
						ref: u,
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
						k("skyra-survey-actions", {
							children: k("skyra-survey-button", {
								onClick: n,
								children: a.back,
							}),
						}),
				],
			})
		);
	}
	function cR({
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
		const u = xe(null),
			d = e.randomize ? Di(e.selectItems, o) : e.selectItems,
			c = Ws((p = s.language) == null ? void 0 : p.code),
			f =
				typeof i == "string"
					? (((h = d.find((g) => g.id === i || ye(g.id) === i)) == null
							? void 0
							: h.id) ?? "")
					: "";
		return (
			kr(
				u,
				"options",
				d.map((g) => ({ id: g.id, label: g.label })),
			),
			gt(u, "skyra-choice-select", ({ value: g }) => l(g)),
			k(Et, {
				card: e,
				chrome: t,
				inline: s.renderType === "Inline",
				showHeader: !1,
				children: [
					k("skyra-survey-choice-content", {
						ref: u,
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
						k("skyra-survey-actions", {
							children: k("skyra-survey-button", {
								onClick: n,
								children: a.back,
							}),
						}),
				],
			})
		);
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
		const u = xe(null),
			d = e.randomize ? Di(e.taskItems ?? [], o) : (e.taskItems ?? []),
			c = Ws((p = s.language) == null ? void 0 : p.code),
			f =
				typeof i == "string"
					? (((h = d.find((g) => g.task.id === i || ye(g.task.id) === i)) ==
						null
							? void 0
							: h.task.id) ?? "")
					: "";
		return (
			kr(
				u,
				"options",
				d.map((g) => ({ id: g.task.id, label: g.label })),
			),
			gt(u, "skyra-choice-select", ({ value: g }) => l(g)),
			k(Et, {
				card: e,
				chrome: t,
				inline: s.renderType === "Inline",
				showHeader: !1,
				children: [
					k("skyra-survey-choice-content", {
						ref: u,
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
						k("skyra-survey-actions", {
							children: k("skyra-survey-button", {
								onClick: n,
								children: a.back,
							}),
						}),
				],
			})
		);
	}
	const Yv = {
		en: "Language",
		no: "Språk",
		nn: "Språk",
		sv: "Språk",
		de: "Sprache",
		pt: "Idioma",
		pl: "Język",
	};
	function pR({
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
		storedValue: g,
		survey: y,
	}) {
		const v = ft(y, e, { finalCard: n, language: t }),
			w = {
				chrome: {
					closeLabel: v.close,
					currentLanguage: t,
					enabledLanguages: r,
					languageLabel: Yv[t] ?? Yv.en,
					minimizeLabel: v.hide,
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
				storedValue: g,
				survey: y,
				sessionId: h,
				texts: v,
			};
		let _;
		switch (e.type) {
			case "CompletionCard":
				_ = k(eR, { card: e, ...w });
				break;
			case "FindabilityCard":
				_ = k(tR, { card: e, ...w });
				break;
			case "InputCard":
				_ = k(oR, { card: e, ...w });
				break;
			case "LikertCard":
				_ = k(iR, { card: e, ...w });
				break;
			case "MessageCard":
				_ = k(sR, { card: e, ...w });
				break;
			case "MultiSelectCard":
				_ = k(aR, { card: e, ...w });
				break;
			case "RecruitmentCard":
				_ = k(lR, { card: e, ...w });
				break;
			case "SegmentCard":
				_ = k(uR, { card: e, ...w });
				break;
			case "SingleSelectCard":
				_ = k(cR, { card: e, ...w });
				break;
			case "TopTaskCard":
				_ = k(dR, { card: e, ...w });
				break;
			default:
				return null;
		}
		return y.renderType === "Inline"
			? _
			: k("div", {
					className: "beta-transition-container",
					"data-minimized": i ? "true" : "false",
					children: [
						k("div", { className: "beta-transition-content", children: _ }),
						k("skyra-survey-pill", {
							className: "beta-transition-pill",
							onClick: u,
							children: v.minimized,
						}),
					],
				});
	}
	const fR =
			':host{color-scheme:light dark}.beta-wrapper{box-sizing:border-box;color:var(--skyra-text-color, #151515);font-family:var(--skyra-font-body, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);font-size:var(--skyra-font-size, 16px);outline:none;color-scheme:light dark}.beta-wrapper[data-theme-mode=light]{color-scheme:light}.beta-wrapper[data-theme-mode=dark]{color-scheme:dark}.beta-wrapper[data-inline=false]{position:fixed;right:0;bottom:0;left:0;display:flex;align-items:flex-end;justify-content:flex-end;margin:8px;z-index:2147483647;pointer-events:none}.beta-wrapper[data-inline=false][data-position=BottomLeft]{justify-content:flex-start}.beta-wrapper[data-inline=false][data-position=TopLeft]{top:0;bottom:auto;align-items:flex-start;justify-content:flex-start}.beta-wrapper[data-inline=false][data-position=TopRight]{top:0;bottom:auto;align-items:flex-start}@media(min-width:768px){.beta-wrapper[data-inline=false]{margin:16px}}.beta-wrapper[data-inline=true]{width:100%}@keyframes beta-enter-up{0%{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@keyframes beta-enter-down{0%{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}.beta-wrapper.beta-enter-up{animation:beta-enter-up var(--duration, .3s) ease-out both}.beta-wrapper.beta-enter-down{animation:beta-enter-down var(--duration, .3s) ease-out both}@keyframes beta-content-enter{0%{opacity:0}to{opacity:1}}.beta-transition-content{animation:beta-content-enter var(--duration, .3s) ease-out both}.beta-transition-container{width:min(var(--skyra-popup-width, 420px),100%);pointer-events:auto}.beta-transition-pill{display:none;flex:0 1 auto;inline-size:-moz-fit-content;inline-size:fit-content;max-inline-size:100%;min-inline-size:0}.beta-transition-container[data-minimized=true]{display:flex;justify-content:flex-end}.beta-transition-container[data-minimized=true] .beta-transition-content{display:none}.beta-transition-container[data-minimized=true] .beta-transition-pill{display:block;animation:beta-content-enter var(--duration, .3s) ease-out both}.beta-transition-pill::part(label){min-inline-size:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@keyframes beta-shake{0%{transform:translate(0)}25%{transform:translate(-6px)}50%{transform:translate(6px)}75%{transform:translate(-6px)}to{transform:translate(0)}}.beta-wrapper.survey-shake{animation:beta-shake var(--duration, .3s) ease-in-out}@media(prefers-reduced-motion:reduce){.beta-wrapper.survey-shake,.beta-wrapper.beta-enter-up,.beta-wrapper.beta-enter-down,.beta-wrapper[data-inline=false],.beta-transition-content,.beta-transition-pill{animation:none}}',
		Xv =
			":host{background:transparent}[data-flow]{--duration: .25s;--duration-fast: .25s;--skyra-app-font-unit: calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1) / 16);--skyra-app-base-font-size: var(--skyra-font-size, 16px);--skyra-app-surface: var(--skyra-bg-color);--skyra-app-secondary: var(--skyra-secondary-color, var(--skyra-bg-color));--skyra-app-border: var(--skyra-border-color, var(--skyra-interface-color));--skyra-app-chrome-position: static;--skyra-app-chrome-height: auto;--skyra-app-control-size: 44px;--skyra-app-scroll-height: none;--skyra-app-option-white-space: normal;--skyra-app-likert-columns: repeat(auto-fit, minmax(min(100%, 5em), 1fr));font-size:calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1));min-width:0;width:100%}.beta-wrapper[data-flow]{position:static;display:block;margin:0}[data-flow] .survey-container,[data-flow] .beta-transition-container{width:100%;max-width:100%}[data-flow] .survey-container:not([data-minimized=true]){grid-template-columns:minmax(0,1fr);border-radius:var(--skyra-card-radius, var(--skyra-radius-lg, 10px));box-shadow:var(--skyra-card-shadow, var(--skyra-shadow-md, var(--skyra-shadow, none)))}[data-flow] .survey-container[data-minimized=true],[data-flow] .beta-transition-container[data-minimized=true]{box-sizing:border-box;width:-moz-min-content;width:min-content;min-width:75px;max-width:320px}[data-flow] .survey-container[data-minimized=true]{display:block}[data-flow] .beta-transition-pill{flex-shrink:0;inline-size:-moz-min-content;inline-size:min-content;max-inline-size:320px}[data-flow] .beta-transition-pill::part(pill){width:-moz-max-content;width:max-content;max-width:320px}[data-flow] .survey-container[data-minimized=true] .survey-pill{width:-moz-max-content;width:max-content;max-width:100%}[data-flow] .survey-content{min-width:0;width:100%}[data-flow] .survey-container[data-minimized=true] .survey-content{display:none}[data-flow] .survey-container:not([data-minimized=true]) .survey-pill{display:none}[data-flow] .survey-content header{position:relative;min-height:44px}[data-flow] header button{min-width:44px;min-height:44px;border-radius:var(--skyra-radius-sm, 4px)}[data-flow] [data-icon-control]{font-size:20px;line-height:1}[data-flow] [data-card-focus-target]{padding:var(--skyra-card-padding, 22px);animation:survey-content-enter .25s ease-out both}[data-flow] .survey-pill{min-width:0;min-height:44px;font:inherit}[data-flow] .survey-pill svg{flex-shrink:0}[data-flow] .survey-pill span,[data-flow] .beta-transition-pill::part(label){min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}[data-flow] [role=radiogroup].grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,5em),1fr))}[data-flow] .scroll-area{max-height:none}[data-flow] fieldset{min-inline-size:0}[data-flow] input:not([type=checkbox],[type=radio],[type=range]),[data-flow] textarea{min-width:0;width:100%;max-width:100%;font-size:max(16px,calc(var(--skyra-font-size, 16px) * var(--skyra-app-text-scale, 1)));line-height:1.5}[data-flow] [data-survey-actions]{flex-wrap:wrap}[data-flow] [data-survey-actions]>button{flex-shrink:0;max-width:100%;white-space:normal}[data-flow] [data-input-feedback]{flex-wrap:wrap;align-items:flex-start;gap:4px 8px}[data-flow] [data-input-feedback]>*{min-width:0;max-width:100%}[data-flow] [data-input-feedback]>:first-child{flex:1 1 auto}[data-flow] [data-input-counter]{flex-shrink:0;margin-inline-start:auto}[data-flow] [role=radiogroup] label{min-width:0;min-height:44px;overflow-wrap:anywhere}@media(prefers-reduced-motion:reduce){[data-flow] [data-card-focus-target]{animation:none}}";
	function Qv(e, t, r = !1) {
		const n = xe(null),
			o = xe(r ? void 0 : e);
		return (
			ze(() => {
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
	function hR({
		cardKey: e,
		children: t,
		label: r,
		inline: n = !1,
		flow: o = !1,
		position: i,
		themeOverrides: s,
		theme: a,
		themeMode: l,
		minimized: u = !1,
	}) {
		const d = fr(),
			c = Qv(e, void 0, o),
			f = xe(u),
			[p, h] = Fe(!0),
			g = (l ?? "Auto").toLowerCase(),
			y = uh(a ?? xl[0], {
				authored: !!a,
				themeMode: l ?? "Auto",
				selector: ":host",
			}),
			v =
				i === "TopLeft" || i === "TopRight"
					? " beta-enter-down"
					: " beta-enter-up";
		return (
			ze(() => {
				h(!1);
			}, []),
			ze(() => {
				if (f.current === u || ((f.current = u), n)) return;
				const b = requestAnimationFrame(() => {
					var w, _, x;
					u
						? (_ =
								(w = c.current) == null
									? void 0
									: w.querySelector("skyra-survey-pill")) == null ||
							_.focus({ preventScroll: !0 })
						: (x = c.current) == null || x.focus({ preventScroll: !0 });
				});
				return () => cancelAnimationFrame(b);
			}, [n, u]),
			k(vt, {
				children: [
					k("style", { "data-beta-styles": !0, children: fR }),
					k("style", { children: lh({ themeMode: l ?? "Auto" }) }),
					y && k("style", { children: y }),
					k("style", {
						children: fh(s, { selector: ":host", themeMode: l ?? "Auto" }),
					}),
					o && k("style", { children: Xv }),
					k("aside", {
						ref: c,
						style: { "--skyra-popup-width": `${P0}px` },
						className: `beta-wrapper${d.value ? "" : " survey-shake"}${p && !n ? v : ""}`,
						"data-inline": n ? "true" : "false",
						"data-flow": o || void 0,
						"data-minimized": u ? "true" : "false",
						"data-position": i,
						"data-theme-mode": g,
						role: n ? void 0 : "dialog",
						"aria-label": r,
						tabIndex: -1,
						children: t,
					}),
				],
			})
		);
	}
	function gR({
		card: e,
		capture: t,
		finalCard: r,
		firstCard: n,
		sessionId: o,
		storedValue: i,
		survey: s,
	}) {
		const a = et(t, (p) => p.context.language),
			l = et(t, (p) => p.matches({ Running: "Minimized" })),
			u = Wh(s),
			d = s.renderType === "Inline" || s.surveyType === "Findability",
			c = (r && e.type === "MessageCard") || d,
			f = s.showCloseButton !== !1 && !d;
		return k(hR, {
			cardKey: e.id,
			label: e.name,
			inline: s.renderType === "Inline",
			flow: s.renderType === "App",
			position: s.surveyPosition,
			themeOverrides: s.themeOverrides,
			theme: s.theme,
			themeMode: s.themeMode,
			minimized: l,
			children: k(
				pR,
				{
					card: e,
					currentLanguage: a,
					enabledLanguages: u,
					finalCard: r,
					firstCard: n,
					onClose: () => t.send({ type: "reject" }),
					onLanguageChange: (p) => t.send({ type: "setLanguage", language: p }),
					onMaximize: () => t.send({ type: "maximize" }),
					onMinimize: () => t.send({ type: "minimize" }),
					next: (p, h) => {
						t.send({ type: "submit", cardId: e.id, key: h, value: p });
					},
					prev: () => t.send({ type: "goBack" }),
					minimized: l,
					showCloseButton: f,
					showMinimizeButton: !c,
					sessionId: o,
					storedValue: i,
					survey: s,
				},
				`${e.id}-${a}`,
			),
		});
	}
	const eb = Ks(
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
	function Qr({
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
			k("button", {
				part: `button-${t ?? "primary"}`,
				className: eb({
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
	function Gs({ className: e, children: t }) {
		const n = js().renderType === "Inline",
			o = xe(null),
			[i, s] = Fe(null);
		ze(() => {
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
			ze(() => {
				if (n) return;
				const l = o.current;
				if (!(l && i)) return;
				if (!CSS.supports("animation-timeline: scroll()")) {
					const d = () => {
						const { scrollTop: c, scrollHeight: f, clientHeight: p } = l,
							h = c <= 5,
							g = c + p >= f - 5;
						l.setAttribute("data-at-top", h.toString()),
							l.setAttribute("data-at-bottom", g.toString());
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
			Ev(d, l, u, c == null ? void 0 : c.children);
		};
		return n
			? k("div", { className: e, children: t })
			: k("div", {
					ref: o,
					className: `scroll-area ${e || ""}`,
					"data-scrollable": i === null ? "unknown" : i.toString(),
					children: [
						k("button", {
							className: "scroll-area-up",
							onClick: (l) => a(-1, l.currentTarget.offsetHeight),
							"aria-label": "Scroll up",
							type: "button",
							children: k("svg", {
								xmlns: "http://www.w3.org/2000/svg",
								fill: "none",
								viewBox: "0 0 24 24",
								"stroke-width": "1.5",
								stroke: "currentColor",
								width: "20",
								role: "img",
								"aria-hidden": "true",
								children: k("path", {
									"stroke-linecap": "round",
									"stroke-linejoin": "round",
									d: "M4.5 15.75l7.5-7.5 7.5 7.5",
								}),
							}),
						}),
						t,
						k("button", {
							className: "scroll-area-down",
							onClick: (l) => a(1, l.currentTarget.offsetHeight),
							"aria-label": "Scroll down",
							type: "button",
							children: k("svg", {
								xmlns: "http://www.w3.org/2000/svg",
								fill: "none",
								viewBox: "0 0 24 24",
								"stroke-width": "1.5",
								stroke: "currentColor",
								width: "20",
								role: "img",
								"aria-hidden": "true",
								children: k("path", {
									"stroke-linecap": "round",
									"stroke-linejoin": "round",
									d: "M19.5 8.25l-7.5 7.5-7.5-7.5",
								}),
							}),
						}),
					],
				});
	}
	const mR = ({ className: e, ...t }) =>
			k("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 25 25",
				fill: "none",
				xmlns: "http://www.w3.org/2000/svg",
				role: "img",
				...t,
				children: [
					k("title", { children: "Maximize" }),
					k("path", { d: "M15.084 3.5H21.084V9.5", className: e }),
					k("path", { d: "M9.08398 21.5H3.08398V15.5", className: e }),
					k("path", { d: "M21.084 3.5L14.084 10.5", className: e }),
					k("path", { d: "M3.08398 21.5L10.084 14.5", className: e }),
				],
			}),
		yR = ({ className: e }) =>
			k("svg", {
				width: "18",
				height: "18",
				viewBox: "0 0 16 17",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": "true",
				focusable: "false",
				className: e,
				children: k("path", {
					d: "M4 6.5L8 10.5L12 6.5",
					"stroke-width": "2",
					"stroke-linecap": "round",
					"stroke-linejoin": "round",
				}),
			}),
		Du = ({ className: e, ...t }) =>
			k("svg", {
				xmlns: "http://www.w3.org/2000/svg",
				viewBox: "0 0 16 16",
				fill: "currentColor",
				className: `size-4 inline-block ${e ?? ""}`,
				"aria-hidden": "true",
				...t,
				children: k("path", {
					fillRule: "evenodd",
					d: "M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z",
					clipRule: "evenodd",
				}),
			});
	function vR({ onClose: e, visible: t, label: r = "Close" }) {
		return t
			? k("button", {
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
	function bR({ languages: e, currentLanguage: t, onChange: r }) {
		const [n, o] = Fe(!1),
			i = xe(null),
			s = xe(null),
			a = xe(null);
		ze(() => {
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
			ze(() => {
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
			ze(() => {
				const d = a.current,
					c = s.current;
				if (!d || !c) return;
				if (!n) {
					d.matches(":popover-open") && d.hidePopover();
					return;
				}
				d.showPopover();
				const f = () => {
					var ne;
					const g = c.getBoundingClientRect(),
						y = 4,
						v = 8,
						b = g.top - y - v,
						w = window.innerHeight - g.bottom - y - v,
						_ =
							(ne = c.closest(".survey-content")) == null
								? void 0
								: ne.getBoundingClientRect(),
						x = _ ? _.bottom - g.bottom - y : 0,
						P = Math.min(d.scrollHeight, 256),
						M = x >= P,
						A = b >= P,
						I = M || (!A && w > b),
						R = I ? Math.min(w, x || w) : b;
					(d.style.maxHeight = `${Math.max(64, R)}px`),
						(d.style.minWidth = `${g.width}px`);
					const S = d.getBoundingClientRect(),
						E = I ? g.bottom + y : g.top - S.height - y,
						H = Math.min(Math.max(v, g.left), window.innerWidth - S.width - v);
					(d.style.top = `${Math.max(v, E)}px`),
						(d.style.left = `${Math.max(v, H)}px`);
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
				: k("div", {
						ref: i,
						className: "min-w-0 max-w-[calc(100%-5rem)] text-sm text-text",
						children: [
							k("button", {
								ref: s,
								type: "button",
								onClick: () => o((d) => !d),
								className:
									" h-8 max-w-full w-max pl-4 pr-5 flex items-center gap-2 bg-bg rounded-br-md border-b border-r hover:bg-action/10 focus-visible:outline-action focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ",
								"aria-haspopup": "menu",
								"aria-expanded": n,
								children: [
									k("span", { "aria-hidden": "true", children: "🌐" }),
									k("span", {
										className: "font-medium whitespace-nowrap truncate",
										children: (l == null ? void 0 : l.name) || t,
									}),
								],
							}),
							k("div", {
								ref: a,
								popover: "manual",
								role: "menu",
								style: { boxShadow: "0 8px 24px rgb(0 0 0 / 0.18)" },
								className:
									" fixed m-0 p-0 z-50 w-max max-w-[calc(100vw-1rem)] overflow-x-hidden overflow-y-auto text-sm text-text bg-bg rounded-md border ",
								children: u.map((d) =>
									k(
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
												k("span", { "aria-hidden": "true", children: "🌐" }),
												k("span", { children: d.name }),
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
	const wR = Ks("", {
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
	function qt({ className: e, type: t, color: r, size: n, as: o = "p", ...i }) {
		return k(o, {
			className: wR({ type: t, color: r, size: n, className: e }),
			...i,
		});
	}
	const mt = ({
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
		var Q;
		const h = _u(),
			{ currentCard: g } = J2(),
			y = et(h, (G) => G.context.language),
			v = js(),
			b = et(h, (G) => G.hasTag("saving") || G.hasTag("saveFailed")),
			w = v.renderType === "App" ? "fieldset" : "div",
			_ = Wh(v),
			x = v.renderType === "Inline",
			P = t ? "form" : "div",
			M = et(h, (G) => G.matches({ Running: "Minimized" })),
			A = v.cards.find(({ order: G }) => G === g);
		if (!A) return null;
		const I = ((Q = v.cards.at(-1)) == null ? void 0 : Q.id) === A.id,
			R = v.renderType === "Inline",
			S = v.renderType === "Inline" || v.surveyType === "Findability",
			E = (I && A.type === "MessageCard") || S,
			H = v.showCloseButton !== !1 && (u ?? !0) && !M && !S,
			ne = f || `skyra-card-${v.slug}`,
			se = `${ne}-body`,
			Z = {
				onKeyUp: d,
				tabIndex: -1,
				"data-card-focus-target": !0,
				...(!c && { "aria-labelledby": ne }),
				...(t && { onSubmit: (G) => G.preventDefault(), name: v.name }),
			},
			J = () => {
				h.send({ type: "minimize" });
			},
			oe = () => {
				h.send({ type: "maximize" });
			},
			q = !x && (!E || (v.renderType === "App" && H));
		return R
			? k("div", {
					className: "survey-inline-surface flex flex-col",
					children: k(P, {
						...Z,
						className:
							"flex flex-col gap-2 md:gap-4 w-full text-text focus:outline-none",
						children: [
							k(qt, {
								part: "heading",
								as: "h2",
								type: "heading",
								id: ne,
								tabIndex: -1,
								children: e,
							}),
							rb(n, r, se),
							o && k(w, { disabled: b, children: o }),
							l.length > 0 &&
								k(tb, {
									spacing: s,
									layout: a,
									actions: l.map((G) => ({ ...G, disabled: b || G.disabled })),
									labelledBy: p ? ne : void 0,
									describedBy: p && (r || n) ? se : void 0,
								}),
						],
					}),
				})
			: k("div", {
					"data-minimized": M,
					className: "survey-container",
					style: { "--card-max-width": `${O0(A)}px` },
					children: [
						k("div", {
							className: "survey-content relative",
							children: [
								q &&
									k("header", {
										className:
											"absolute top-0 right-0 left-0 flex justify-between items-start z-10",
										children: [
											_.length > 1 &&
												k(bR, {
													languages: _,
													currentLanguage: y,
													onChange: (G) => {
														h.send({ type: "setLanguage", language: G });
													},
												}),
											k("div", {
												className: "flex ml-auto",
												children: [
													!E && k(kR, { onMinimize: J, texts: i }),
													k(vR, {
														label: i.close,
														onClose: () => h.send({ type: "reject" }),
														visible: H,
													}),
												],
											}),
										],
									}),
								k(P, {
									...Z,
									className: `flex flex-col gap-2 md:gap-4 w-full text-text px-4 md:px-6 pb-4 md:pb-6 focus:outline-none ${q ? "pt-10" : "pt-4 md:pt-6"}`,
									children: [
										k(qt, {
											part: "heading",
											as: "h2",
											type: "heading",
											id: ne,
											tabIndex: -1,
											children: e,
										}),
										rb(n, r, se),
										o && k(w, { disabled: b, children: o }),
										l.length > 0 &&
											k(tb, {
												spacing: s,
												layout: a,
												actions: l.map((G) => ({
													...G,
													disabled: b || G.disabled,
												})),
												labelledBy: p ? ne : void 0,
												describedBy: p && (r || n) ? se : void 0,
											}),
									],
								}),
							],
						}),
						k("button", {
							type: "button",
							className: "survey-pill",
							onClick: oe,
							children: [
								k("span", {
									className: "flex-1 text-left whitespace-nowrap",
									children: (i == null ? void 0 : i.minimized) ?? e,
								}),
								k(mR, { className: "stroke-current fill-transparent" }),
							],
						}),
					],
				});
	};
	function kR({ onMinimize: e, texts: t }) {
		return k("button", {
			type: "button",
			"aria-label": t.hide,
			"data-icon-control": !0,
			className:
				" p-2 h-10 w-10 flex items-center justify-center text-text text-lg hover:bg-action/10 focus-visible:outline-action focus-visible:outline-2 focus-visible:outline-offset-2 ",
			onClick: e,
			children: k(yR, { className: "stroke-current fill-transparent" }),
		});
	}
	function tb({
		spacing: e = "between",
		layout: t = "horizontal",
		actions: r = [],
		labelledBy: n,
		describedBy: o,
	}) {
		const i = r.filter((s) => s.if !== !1);
		return k("div", {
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
				return k(
					Qr,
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
	function rb(e, t, r) {
		return e
			? k("div", {
					id: r,
					part: "bodyHtml",
					className: "body-content",
					dangerouslySetInnerHTML: { __html: e },
				})
			: t
				? k(qt, {
						id: r,
						part: "description",
						className: "body-content",
						children: t,
					})
				: null;
	}
	function _R({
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
		Ft("top task card", e);
		const u = e.randomize ? bs(e.taskItems ?? [], n) : (e.taskItems ?? []),
			d = ft(o, e, { finalCard: a, language: l }),
			c = `skyra-card-${e.id}`,
			f = typeof i == "string" ? i : void 0,
			p = (h) => {
				const g = h && h.trim() !== "" ? h : "";
				t == null || t(g);
			};
		return k(
			mt,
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
				children: k("fieldset", {
					className: "m-0 border-0 p-0 min-w-0",
					"aria-labelledby": c,
					children: k(Gs, {
						children: k("div", {
							part: "options",
							className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1" : "flex-col items-start gap-1 md:gap-2"}`,
							children: u.map((h) => {
								const y = ye(h.task.id) === f;
								return k(
									Qr,
									{
										type: "button",
										variant: "chip",
										"data-selected": y,
										"aria-pressed": y ? "true" : "false",
										onClick: () => {
											p(h.task.id);
										},
										children: [y && k(Du, { className: "mr-1.5" }), h.label],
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
	function SR({
		card: e,
		next: t,
		prev: r,
		survey: n,
		finalCard: o,
		language: i,
		firstCard: s,
		close: a,
	}) {
		const l = ft(n, e, { finalCard: o, language: i }),
			u = Nh(n, e, { firstCard: s, finalCard: o }),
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
		return k(
			mt,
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
	function xR({
		card: e,
		next: t,
		minimize: r,
		survey: n,
		finalCard: o,
		language: i,
		isInline: s,
	}) {
		const a = ft(n, e, { finalCard: o, language: i }),
			l = `skyra-card-${e.id}`,
			u = e.optionsLayout === "horizontal";
		return u
			? k(
					mt,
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
								if: !s,
								label: a.replyLater,
								type: "link",
								className: "ml-auto",
							},
						],
					},
					e.id,
				)
			: k(
					mt,
					{
						isForm: !1,
						heading: e.name,
						cardId: l,
						body: e.body,
						bodyHtml: e.bodyHtml,
						texts: a,
						children: k("div", {
							className: "flex w-full flex-col gap-2",
							children: [
								k(Qr, {
									type: "button",
									className: "self-start",
									onClick: () => t(!0),
									children: e.positive,
								}),
								k("div", {
									className: "flex w-full items-center gap-4",
									children: [
										k(Qr, {
											type: "button",
											onClick: () => t(!1),
											children: e.negative,
										}),
										!s &&
											k(Qr, {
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
	function ju({
		id: e,
		message: t,
		type: r = "validation",
		color: n = "error",
		className: o = "",
	}) {
		return t
			? k(qt, {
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
	function CR({
		card: e,
		next: t,
		prev: r,
		survey: n,
		value: o,
		storedValue: i,
		firstCard: s,
		finalCard: a,
	}) {
		var Z;
		const l = Ct(!1),
			u = Ct(!1),
			c = Ct(typeof i == "string" ? i : typeof o == "string" ? o : ""),
			f = c.value.length,
			p = fr(),
			h = Vr(),
			g = (e == null ? void 0 : e.minLength) ?? 0,
			y = (e == null ? void 0 : e.maxLength) ?? void 0,
			v = Ad({
				content: c.value,
				card: { minLength: g, maxLength: y, validations: e.validations },
				hasBeenSubmitted: u.value,
				hasBeenTouched: l.value,
				language: h,
			}),
			b = v.valid,
			w = e.multiline ? nR : Js,
			_ = ft(n, e, { finalCard: a, language: h }),
			x = `skyra-card-${e.id}`,
			P = `${x}-length-instruction`,
			M = `${x}-error`,
			A = v.status === "under-minimum",
			I = u.value && A,
			R = !b && u.value,
			S = u.value && !A && !!v.errorMessage,
			E = Id({ min: g, max: y, language: h });
		function H() {
			(l.value = !0), (u.value = !0), (p.value = b), b && t(c.value);
		}
		const ne = n.surveyType === "Findability",
			se = (Z = e.label) == null ? void 0 : Z.trim(),
			T = qv({
				label: se,
				placeholder: e.placeholder,
				heading: e.name,
				usePlaceholder: ne,
			});
		return k(
			mt,
			{
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: _,
				cardId: x,
				actions: [
					{
						key: "prev",
						action: () => r(),
						type: "link",
						label: _.back,
						if: !(s || ne),
					},
					{ key: "next", action: H, label: _.next },
				],
				children: [
					k(w, {
						id: e.id,
						label: T,
						labelHidden: ne || !se,
						"aria-invalid": R ? "true" : void 0,
						"aria-describedby":
							A && E
								? P
								: S
									? M
									: E
										? P
										: typeof y == "number"
											? `${x}-char-count`
											: void 0,
						placeholder: e.placeholder,
						value: c.value,
						autoComplete: "off",
						onInput: $R(c, () => {
							l.value = !0;
						}),
						onKeyDown: (J) => {
							J.key === "Enter" &&
								(!e.multiline || J.metaKey) &&
								(J.preventDefault(), H());
						},
						required: g > 0,
						minLength: g,
						maxLength: y,
						name: "value",
						type: "text",
					}),
					k("div", {
						"data-input-feedback": !0,
						className: "flex justify-between mt-1",
						children: [
							E && !S
								? k(qt, {
										id: P,
										type: "small",
										color: I ? v.color : void 0,
										role: I ? "alert" : void 0,
										"aria-live": I ? "polite" : void 0,
										children: E,
									})
								: S && v.errorMessage
									? k(ju, {
											id: M,
											message: v.errorMessage,
											type: "character-limit",
											color: v.color,
										})
									: k("span", {}),
							typeof y == "number" &&
								k(qt, {
									id: `${x}-char-count`,
									"data-input-counter": !0,
									type: "small",
									color: La(f, y),
									role: La(f, y) ? "status" : void 0,
									children: [f, "/", y],
								}),
						],
					}),
				],
			},
			e.id,
		);
	}
	function nb({
		className: e,
		onCheckedChange: t,
		checked: r,
		disabled: n,
		...o
	}) {
		const [i, s] = Fe(!1);
		return k("input", {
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
	function IR({
		className: e,
		size: t,
		disabled: r,
		blocked: n,
		onCheckedChange: o,
		checked: i,
		children: s,
		...a
	}) {
		return k("label", {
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
				k(nb, {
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
	function Bu(e = "", t = "text") {
		const r = Ct({
				value: e,
				valid: e ? zR(e, t) : null,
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
	function zR(e, t) {
		return t === "email"
			? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
			: t === "tel"
				? e.length > 0
				: !0;
	}
	function TR({
		card: e,
		survey: t,
		firstCard: r,
		finalCard: n,
		next: o,
		prev: i,
		close: s,
		storedValue: a,
	}) {
		const l = fr(),
			u = Vr(),
			d = typeof a == "object" && a !== null ? a : void 0,
			c = Bu((d == null ? void 0 : d.email) || "", "email"),
			f = Bu((d == null ? void 0 : d.phone) || "", "tel"),
			p = Bu((d == null ? void 0 : d.name) || "", "text"),
			h = Ct((d == null ? void 0 : d.consented) ?? !1),
			g = Ct(!1),
			y = ft(t, e, { finalCard: n, language: u }),
			v = Li({
				email: { value: c.value, valid: c.valid ?? !1 },
				name: { value: p.value },
				phone: { value: f.value },
				consented: h.value,
				consentEnable: !!e.consentEnable,
				isRequired: !!e.isRequired,
				hasBeenSubmitted: g.value,
				language: u,
			});
		v.valid;
		const b = v.status === "email-invalid",
			w = v.status === "consent-required" || v.status === "email-required",
			_ = c.value || p.value || f.value;
		function x() {
			const M = Li({
				email: { value: c.value, valid: c.valid ?? !1 },
				name: { value: p.value },
				phone: { value: f.value },
				consented: h.value,
				consentEnable: !!e.consentEnable,
				isRequired: !!e.isRequired,
				hasBeenSubmitted: !0,
				language: u,
			});
			(g.value = !0),
				(l.value = M.valid),
				M.valid &&
					o(
						_
							? {
									email: c.value,
									phone: f.value,
									name: p.value,
									consented: h.value,
								}
							: void 0,
					);
		}
		const P = `skyra-card-${e.id}`;
		return k(
			mt,
			{
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: y,
				skipWrapperLabeling: !0,
				cardId: P,
				actions: [
					{ key: "prev", action: i, type: "link", if: !r, label: y.back },
					{ key: "next", action: x, label: y.next },
				],
				children: k("fieldset", {
					"aria-labelledby": P,
					children: [
						k("legend", {
							className: "sr-only",
							children: "Enter your contact information",
						}),
						k("div", {
							className: "flex flex-col gap-2",
							children: [
								e.nameEnable &&
									k(Js, {
										name: "name",
										autocomplete: "name",
										label: e.nameLabel ?? "Name",
										placeholder: e.namePlaceholder ?? void 0,
										value: p.value,
										onInput: p.onInput,
									}),
								e.email &&
									k(Js, {
										label: e.email_label
											? `${e.email_label} ${e.isRequired || (e.consentEnable && h.value) ? "*" : ""}`
											: `Email ${e.isRequired || (e.consentEnable && h.value) ? "*" : ""}`,
										placeholder: e.email_placeholder ?? void 0,
										value: c.value,
										"aria-invalid": b ? "true" : void 0,
										"aria-describedby": b ? `${P}-email-error` : void 0,
										onInput: c.onInput,
										onBlur: c.onBlur,
										autocomplete: "email",
										name: "email",
										type: "email",
									}),
								e.phone &&
									k(Js, {
										label: e.phone_label ?? "Phone",
										placeholder: e.phone_placeholder ?? void 0,
										value: f.value,
										onInput: f.onInput,
										autocomplete: "tel",
										name: "phone",
										type: "tel",
									}),
								b &&
									k(ju, {
										id: `${P}-email-error`,
										message: v.errorMessage,
										type: "validation",
										color: v.color,
									}),
								e.consentEnable &&
									k(vt, {
										children: [
											k(qt, {
												type: "small",
												className:
													"flex flex-col gap-0 items-center text-center",
												children: [
													e.consentTermsText,
													e.consentTermsUrl &&
														k("a", {
															href: e.consentTermsUrl,
															target: "_blank",
															rel: "noopener noreferrer",
															className: eb({
																variant: "link",
																size: "default",
																className:
																	"p-0! font-bold pl-0.5 whitespace-nowrap",
															}),
															children: e.consentTermsTitle,
														}),
												],
											}),
											k(qt, {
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
													k(nb, {
														name: "consent",
														checked: h.value,
														onCheckedChange: (M) => {
															h.value = M;
														},
													}),
													k("span", {
														children: [
															e.consentTermsLabel,
															(e.isRequired || _) &&
																k("span", {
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
							? k(ju, {
									id: `${P}-error`,
									message: v.errorMessage,
									type: "validation",
									color: v.color,
								})
							: k("div", { className: "h-4" }),
					],
				}),
			},
			e.id,
		);
	}
	function ER({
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
		const u = e.randomize ? bs(e.items, n) : e.items,
			d = ft(o, e, { finalCard: a, language: l }),
			c = `skyra-card-${e.id}`,
			f = typeof i == "string" ? i : void 0,
			p = (h, g) => {
				const y = h && h.trim() !== "" ? h : "";
				t == null || t(y, g);
			};
		return k(
			mt,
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
				children: k("fieldset", {
					className: "m-0 border-0 p-0 min-w-0",
					"aria-labelledby": c,
					children: k(Gs, {
						children: k("div", {
							part: "options",
							className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1" : "flex-col items-start gap-1 md:gap-2"}`,
							children: u.map((h) => {
								const y = ye(h.value.id) === f;
								return k(
									Qr,
									{
										type: "button",
										variant: "chip",
										"data-selected": y,
										"aria-pressed": y ? "true" : "false",
										onClick: () => {
											p(h.value.id, e.segment.id);
										},
										children: [y && k(Du, { className: "mr-1.5" }), h.label],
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
	function AR({
		className: e,
		decorative: t = !1,
		value: { name: r, native: n },
	}) {
		return k("span", {
			className: `inline ${e}`,
			role: t ? void 0 : "img",
			"aria-label": t ? void 0 : r,
			"aria-hidden": t || !r ? "true" : "false",
			children: n,
		});
	}
	const RR = Ks(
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
	function ob({ className: e, size: t, ...r }) {
		return k("input", {
			type: "radio",
			className: RR({ size: t, className: e }),
			...r,
		});
	}
	function PR({
		card: e,
		next: t,
		prev: r,
		survey: n,
		storedValue: o,
		firstCard: i,
		finalCard: s,
		language: a,
	}) {
		var M;
		const l = e.likertScale;
		if (!("likertItems" in l)) return null;
		const u = l.likertItems,
			d =
				(typeof o == "string" &&
					((M = u.find((A) => ye(A.id) === o)) == null ? void 0 : M.id)) ||
				"",
			c = Ct(d),
			f = ft(n, e, { finalCard: s, language: a }),
			p = e.showEmoji && u.every((A) => !!A.emoji),
			h = (A) => {
				(c.value = A), t(A, e.id);
			},
			g = (A, I) => {
				var E, H;
				let R;
				switch (A.key) {
					case "ArrowLeft":
					case "ArrowUp":
						R = (I - 1 + u.length) % u.length;
						break;
					case "ArrowRight":
					case "ArrowDown":
						R = (I + 1) % u.length;
						break;
					case "Home":
						R = 0;
						break;
					case "End":
						R = u.length - 1;
						break;
					case "Enter":
						A.preventDefault(), h(u[I].id);
						return;
					default:
						return;
				}
				A.preventDefault(), (c.value = u[R].id);
				const S =
					(E = A.currentTarget.closest('[role="radiogroup"]')) == null
						? void 0
						: E.querySelectorAll('input[type="radio"]');
				(H = S == null ? void 0 : S[R]) == null || H.focus();
			},
			y = [
				{ key: "prev", action: () => r(), label: f.back, type: "link", if: !i },
			],
			v = e.optionsLayout === "horizontal";
		let b = "grid-cols-5";
		l.type === "LikertScaleThree"
			? (b = "grid-cols-3")
			: l.type === "LikertScaleSix"
				? (b = "grid-cols-6")
				: l.type === "LikertScaleSeven" && (b = "grid-cols-7");
		const w = v ? `grid ${b} gap-1 md:gap-2` : "flex flex-col gap-1 md:gap-2",
			_ = v
				? "flex flex-col items-center gap-1"
				: "flex flex-row items-center gap-2 justify-start",
			x = v ? "text-xs" : "text-sm",
			P = `skyra-card-${e.id}`;
		return k(
			mt,
			{
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: f,
				actions: y,
				skipWrapperLabeling: !0,
				cardId: P,
				children: k("fieldset", {
					"aria-labelledby": P,
					children: [
						k("legend", {
							className: "sr-only",
							children: "Select your rating",
						}),
						k("div", {
							className: w,
							role: "radiogroup",
							"aria-labelledby": P,
							children: u.map((A, I) => {
								const R = A.id == c.value;
								return p
									? k(
											"label",
											{
												part: "list-item",
												className: `
                  cursor-pointer
                  ${v ? "flex flex-col items-center gap-0.5 text-center" : "flex flex-row items-center gap-2 justify-start"}
                  py-0.5
                  px-1
                  rounded-sm
                  ${R ? "bg-action text-bg" : ""}
                  hover:ring-action hover:ring-offset-2
                  hover:ring-offset-bg hover:ring-2

                  focus-within:ring-action focus-within:ring-offset-2
                  focus-within:ring-offset-bg focus-within:ring-2
                `,
												children: [
													A.emoji &&
														k(AR, {
															decorative: !0,
															value: A.emoji,
															className: v ? "text-4xl" : "text-2xl",
														}),
													v
														? k("input", {
																type: "radio",
																id: A.id,
																name: e.id,
																value: A.id,
																checked: R,
																className: "appearance-none",
																onClick: () => h(A.id),
																onKeyDown: (S) => g(S, I),
															})
														: k(ob, {
																id: A.id,
																name: e.id,
																value: A.id,
																checked: R,
																onClick: () => h(A.id),
																onKeyDown: (S) => g(S, I),
															}),
													k("span", {
														className: `${x} font-semibold`,
														children: A.label,
													}),
												],
											},
											I,
										)
									: k(
											"label",
											{
												part: "list-item",
												className: `${_} cursor-pointer`,
												children: [
													k(ob, {
														id: A.id,
														name: e.id,
														value: A.id,
														checked: R,
														onClick: () => h(A.id),
														onKeyDown: (S) => g(S, I),
													}),
													k("span", {
														className: `${x} font-semibold text-center`,
														children: A.label,
													}),
												],
											},
											I,
										);
							}),
						}),
					],
				}),
			},
			e.id,
		);
	}
	function OR(e) {
		return k("kbd", {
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
	const ib = "ABCDEFGHJKMNPQRSTVWXYZ".split("");
	function MR(e, t) {
		switch (t.type) {
			case "toggle": {
				const r = Nd({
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
	function LR({
		card: e,
		next: t,
		prev: r,
		sessionId: n,
		survey: o,
		storedValue: i,
		firstCard: s,
		finalCard: a,
	}) {
		Ft("multiselect card", e);
		const l = fr(),
			u = Vr(),
			c = (e.randomize ? bs(e.selectItems, n) : e.selectItems).map((R, S) => ({
				...R,
				order: S,
			})),
			f = Array.isArray(i)
				? new Set(
						i
							.map((R) => {
								var S;
								return (S = c.find((E) => ye(E.id) === R)) == null
									? void 0
									: S.id;
							})
							.filter(Boolean),
					)
				: new Set(),
			[p, h] = xc(MR, { selected: f, dirty: !1, limitAttempted: !1 }),
			[g, y] = Fe(!1),
			v = $c(
				(R) => {
					const S = R.currentTarget,
						E = R.target,
						H = R.key.toUpperCase();
					if (S.contains(E)) {
						const ne = ib.indexOf(H);
						if (ne >= 0 && ne < c.length) {
							const se = c[ne];
							h({ type: "toggle", id: se.id, max: e.max ?? void 0 });
						}
					}
				},
				[e.max, c],
			),
			b = Mi({
				selectedCount: p.selected.size,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: g,
				language: u,
			}),
			w = Td({
				min: e.min ?? void 0,
				max: e.max ?? void 0,
				totalOptions: c.length,
				language: u,
			}),
			_ = e.max ? zd({ max: e.max, language: u }) : null,
			x = p.limitAttempted
				? _
				: b.status === "over-max" || (g && !b.valid)
					? b.errorMessage
					: w,
			P = p.limitAttempted || b.status === "over-max" || (g && !b.valid),
			M = ft(o, e, { finalCard: a, language: u }),
			A = `skyra-card-${e.id}`;
		function I() {
			const R = Mi({
				selectedCount: p.selected.size,
				card: { min: e.min ?? void 0, max: e.max ?? void 0 },
				hasBeenSubmitted: !0,
				language: u,
			});
			if ((y(!0), (l.value = R.valid), R.valid)) {
				const S = p.selected.size > 0 ? Array.from(p.selected) : [];
				t(S);
			}
		}
		return k(
			mt,
			{
				onKeyUp: v,
				heading: e.name,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: M,
				skipWrapperLabeling: !0,
				cardId: A,
				actions: [
					{
						key: "prev",
						action: () => (r == null ? void 0 : r()),
						label: M.back,
						type: "link",
						if: !s,
					},
					{ key: "next", action: I, label: M.next },
				],
				children: k("fieldset", {
					"aria-labelledby": A,
					"aria-describedby": x ? `${A}-feedback` : void 0,
					"aria-invalid": P ? "true" : void 0,
					children: [
						k(Gs, {
							children: k("div", {
								part: "options",
								className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1 -m-1" : "flex-col items-stretch gap-1 md:gap-2"}`,
								children: c.map((R) => {
									const S = p.selected.has(R.id),
										E = !!(e.max && p.selected.size >= e.max && !S);
									return k(
										IR,
										{
											checked: S,
											blocked: E,
											onCheckedChange: () => {
												h({ type: "toggle", id: R.id, max: e.max ?? void 0 });
											},
											children: [
												k("span", { children: R.label }),
												k(OR, { children: ib[R.order] }),
											],
										},
										R.id,
									);
								}),
							}),
						}),
						x
							? k("div", {
									"data-input-feedback": !0,
									class: "my-2 shrink-0",
									children: k(qt, {
										type: "small",
										color: P ? "error" : void 0,
										role: P ? "alert" : void 0,
										id: `${A}-feedback`,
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
	function NR({ card: e, next: t, survey: r, finalCard: n, language: o }) {
		const i = `skyra-card-${e.id}`;
		return k(
			mt,
			{
				isForm: !1,
				heading: e.name,
				cardId: i,
				body: e.body,
				bodyHtml: e.bodyHtml,
				texts: ft(r, e, { finalCard: n, language: o }),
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
	function DR({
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
		const u = e.randomize ? bs(e.selectItems, n) : e.selectItems,
			d = ft(o, e, { finalCard: a, language: l }),
			c = `skyra-card-${e.id}`,
			f = typeof i == "string" ? i : void 0,
			p = (h) => {
				const g = h && h.trim() !== "" ? h : "";
				t == null || t(g);
			};
		return k(
			mt,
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
				children: k("fieldset", {
					className: "m-0 border-0 p-0 min-w-0",
					"aria-labelledby": c,
					children: k(Gs, {
						children: k("div", {
							part: "options",
							className: `flex ${e.optionsLayout === "horizontal" ? "flex-row flex-wrap gap-2 p-1" : "flex-col items-start gap-1 md:gap-2"}`,
							children: u.map((h) => {
								const y = ye(h.id) === f;
								return k(
									Qr,
									{
										type: "button",
										variant: "chip",
										"data-selected": y,
										"aria-pressed": y ? "true" : "false",
										onClick: () => {
											p(h.id);
										},
										children: [y && k(Du, { className: "mr-1.5" }), h.label],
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
	function jR({ card: e, ...t }) {
		const r = js(),
			n = Vr(),
			o = r.renderType === "Inline",
			i = { ...t, survey: r, language: n };
		switch (e.type) {
			case "TopTaskCard":
				return k(_R, { card: e, ...i });
			case "MessageCard":
				return k(SR, { card: e, ...i });
			case "CompletionCard":
				return k(xR, { card: e, ...i, isInline: o });
			case "FindabilityCard":
				return k(NR, { card: e, ...i });
			case "RecruitmentCard":
				return k(TR, { card: e, ...i });
			case "InputCard":
				return k(CR, { card: e, ...i });
			case "SegmentCard":
				return k(ER, { card: e, ...i });
			case "LikertCard":
				return k(PR, { card: e, ...i });
			case "MultiSelectCard":
				return k(LR, { card: e, ...i });
			case "SingleSelectCard":
				return k(DR, { card: { ...e, type: "SingleSelectCard" }, ...i });
			default:
				throw new Error(`Unknown card type: ${e.type}`);
		}
	}
	const BR = `/*! tailwindcss v4.1.18 | MIT License | https://tailwindcss.com */@layer properties{@supports ((-webkit-hyphens:none) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-space-y-reverse:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:"";--tw-outline-style:solid}}}@layer theme{:root,:host{--font-sans:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--spacing:4px;--container-6xl:1152px;--text-xs--line-height:calc(1/.75);--text-sm--line-height:calc(1.25/.875);--text-base:16px;--text-base--line-height: 1.5 ;--text-lg--line-height:calc(1.75/1.125);--text-xl:20px;--text-xl--line-height:calc(1.75/1.25);--text-2xl:24px;--text-2xl--line-height:calc(2/1.5);--text-3xl:30px;--text-3xl--line-height: 1.2 ;--text-4xl:36px;--text-4xl--line-height:calc(2.5/2.25);--text-5xl:48px;--text-5xl--line-height:1;--text-6xl:60px;--text-6xl--line-height:1;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--leading-tight:1.25;--ease-out:cubic-bezier(0,0,.2,1);--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::-moz-placeholder{opacity:1}::placeholder{opacity:1}@supports (not (-webkit-appearance:-apple-pay-button)) or (contain-intrinsic-size:1px){::-moz-placeholder{color:currentColor}::placeholder{color:currentColor}@supports (color:color-mix(in lab,red,red)){::-moz-placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}::placeholder{color:color-mix(in oklab,currentcolor 50%,transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components{:host{--skyra-bg-color:#f5f7fa;--skyra-text-color:#012a53;--skyra-interface-color:#315386;--skyra-border-color:var(--skyra-interface-color);--skyra-action-color:#002052;--skyra-action-text-color:var(--skyra-bg-color);--skyra-minimized-bg:#002052;--skyra-minimized-text:#fff;--skyra-minimized-border:#106eff;--skyra-minimized-shadow:0px 0px 20px 4px #013d9666;--skyra-secondary-color:#dde7f7;--skyra-link-color:blue;--skyra-error-color:#ca0a15;--skyra-warning-color:#92400e;--skyra-focus-color:var(--skyra-action-color);--skyra-border-style:solid;--skyra-border-width:1px;--skyra-radius-sm:4px;--skyra-radius-md:6px;--skyra-radius-lg:8px;--skyra-radius-pill:999px;--skyra-focus-ring-style:solid;--skyra-focus-ring-width:2px;--skyra-focus-ring-offset:2px;--skyra-shadow-sm:none;--skyra-shadow-md:none;--skyra-shadow-lg:none;--skyra-z-index:2147480000;--skyra-font-heading:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--skyra-font-body:ui-sans-serif,system-ui,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";--skyra-option-list-max-height:400px;--skyra-body-max-height:none;font-size:var(--skyra-font-size,16px);background:var(--skyra-bg-color)}:host li{margin-left:24px;list-style-type:disc}:host a{color:var(--skyra-link-color);text-decoration:underline}.body-content{max-height:var(--skyra-body-max-height,none);overflow-y:auto}}@layer utilities{.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.inset-x-0{inset-inline:calc(var(--spacing)*0)}.top-0{top:calc(var(--spacing)*0)}.right-0{right:calc(var(--spacing)*0)}.right-auto{right:auto}.bottom-0{bottom:calc(var(--spacing)*0)}.left-0{left:calc(var(--spacing)*0)}.left-auto{left:auto}.z-0{z-index:0}.z-10{z-index:10}.z-50{z-index:50}.z-wrapper{z-index:var(--skyra-z-index)}.container{width:100%}@media(min-width:40rem){.container{max-width:640px}}@media(min-width:48rem){.container{max-width:768px}}@media(min-width:64rem){.container{max-width:1024px}}@media(min-width:80rem){.container{max-width:1280px}}@media(min-width:96rem){.container{max-width:1536px}}.-m-1{margin:calc(var(--spacing)*-1)}.m-0{margin:calc(var(--spacing)*0)}.m-2{margin:calc(var(--spacing)*2)}.m-auto{margin:auto}.mx-2{margin-inline:calc(var(--spacing)*2)}.mx-auto{margin-inline:auto}.my-2{margin-block:calc(var(--spacing)*2)}.my-4{margin-block:calc(var(--spacing)*4)}.my-5{margin-block:calc(var(--spacing)*5)}.ms-auto{margin-inline-start:auto}.mt-1{margin-top:calc(var(--spacing)*1)}.mt-2{margin-top:calc(var(--spacing)*2)}.mt-3{margin-top:calc(var(--spacing)*3)}.mt-8{margin-top:calc(var(--spacing)*8)}.mt-10{margin-top:calc(var(--spacing)*10)}.mt-12{margin-top:calc(var(--spacing)*12)}.mr-1\\.5{margin-right:calc(var(--spacing)*1.5)}.mr-auto{margin-right:auto}.mb-2{margin-bottom:calc(var(--spacing)*2)}.mb-3{margin-bottom:calc(var(--spacing)*3)}.mb-4{margin-bottom:calc(var(--spacing)*4)}.mb-6{margin-bottom:calc(var(--spacing)*6)}.mb-8{margin-bottom:calc(var(--spacing)*8)}.mb-10{margin-bottom:calc(var(--spacing)*10)}.ml-0\\.5{margin-left:calc(var(--spacing)*.5)}.ml-auto{margin-left:auto}.\\!inline{display:inline!important}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.list-item{display:list-item}.table{display:table}.aspect-square{aspect-ratio:1}.size-3\\.5{width:calc(var(--spacing)*3.5);height:calc(var(--spacing)*3.5)}.size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}.size-5{width:calc(var(--spacing)*5);height:calc(var(--spacing)*5)}.size-6{width:calc(var(--spacing)*6);height:calc(var(--spacing)*6)}.size-8{width:calc(var(--spacing)*8);height:calc(var(--spacing)*8)}.size-11{width:calc(var(--spacing)*11);height:calc(var(--spacing)*11)}.h-2{height:calc(var(--spacing)*2)}.h-4{height:calc(var(--spacing)*4)}.h-5{height:calc(var(--spacing)*5)}.h-8{height:calc(var(--spacing)*8)}.h-10{height:calc(var(--spacing)*10)}.h-48{height:calc(var(--spacing)*48)}.h-\\[50px\\]{height:50px}.h-\\[100px\\]{height:100px}.h-full{height:100%}.h-screen{height:100vh}.min-h-screen{min-height:100vh}.w-5{width:calc(var(--spacing)*5)}.w-8{width:calc(var(--spacing)*8)}.w-10{width:calc(var(--spacing)*10)}.w-20{width:calc(var(--spacing)*20)}.w-32{width:calc(var(--spacing)*32)}.w-48{width:calc(var(--spacing)*48)}.w-\\[400px\\]{width:400px}.w-full{width:100%}.w-max{width:-moz-max-content;width:max-content}.w-screen{width:100vw}.max-w-6xl{max-width:var(--container-6xl)}.max-w-\\[400px\\]{max-width:400px}.max-w-\\[450px\\]{max-width:450px}.max-w-\\[calc\\(100\\%-5rem\\)\\]{max-width:calc(100% - 80px)}.max-w-\\[calc\\(100vw-1rem\\)\\]{max-width:calc(100vw - 16px)}.max-w-full{max-width:100%}.min-w-0{min-width:calc(var(--spacing)*0)}.min-w-20{min-width:calc(var(--spacing)*20)}.min-w-\\[300px\\]{min-width:300px}.min-w-full{min-width:100%}.flex-1{flex:1}.shrink-0{flex-shrink:0}.grow{flex-grow:1}.scale-1{--tw-scale-x:1%;--tw-scale-y:1%;--tw-scale-z:1%;scale:var(--tw-scale-x)var(--tw-scale-y)}.scale-2{--tw-scale-x:2%;--tw-scale-y:2%;--tw-scale-z:2%;scale:var(--tw-scale-x)var(--tw-scale-y)}.transform{transform:var(--tw-rotate-x,)var(--tw-rotate-y,)var(--tw-rotate-z,)var(--tw-skew-x,)var(--tw-skew-y,)}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.resize{resize:both}.list-inside{list-style-position:inside}.list-disc{list-style-type:disc}.appearance-none{-webkit-appearance:none;-moz-appearance:none;appearance:none}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.grid-cols-5{grid-template-columns:repeat(5,minmax(0,1fr))}.grid-cols-6{grid-template-columns:repeat(6,minmax(0,1fr))}.grid-cols-7{grid-template-columns:repeat(7,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.place-content-center{place-content:center}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-start{justify-content:flex-start}.gap-0{gap:calc(var(--spacing)*0)}.gap-0\\.5{gap:calc(var(--spacing)*.5)}.gap-1{gap:calc(var(--spacing)*1)}.gap-1\\.5{gap:calc(var(--spacing)*1.5)}.gap-2{gap:calc(var(--spacing)*2)}.gap-3{gap:calc(var(--spacing)*3)}.gap-4{gap:calc(var(--spacing)*4)}.gap-5{gap:calc(var(--spacing)*5)}.gap-6{gap:calc(var(--spacing)*6)}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*1)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*1)*calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*2)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*2)*calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*4)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*4)*calc(1 - var(--tw-space-y-reverse)))}.gap-x-3{-moz-column-gap:calc(var(--spacing)*3);column-gap:calc(var(--spacing)*3)}.gap-y-1{row-gap:calc(var(--spacing)*1)}.gap-y-1\\.5{row-gap:calc(var(--spacing)*1.5)}.self-center{align-self:center}.self-end{align-self:flex-end}.self-start{align-self:flex-start}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:var(--skyra-radius-md,6px)}.rounded-\\[99999px\\]{border-radius:99999px}.rounded-full{border-radius:var(--skyra-radius-pill,999px)}.rounded-lg{border-radius:var(--skyra-radius-lg,8px)}.rounded-md{border-radius:var(--skyra-radius-md,6px)}.rounded-none{border-radius:0}.rounded-sm{border-radius:var(--skyra-radius-sm,4px)}.rounded-xs{border-radius:var(--skyra-radius-sm,2px)}.rounded-br-md{border-bottom-right-radius:var(--skyra-radius-md,6px)}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l-4{border-left-style:var(--tw-border-style);border-left-width:4px}.border-solid{--tw-border-style:solid;border-style:solid}.border-action{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.border-action{border-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.border-current{border-color:currentColor}.border-interface{border-color:var(--skyra-interface-color)}@supports (color:color-mix(in lab,red,red)){.border-interface{border-color:color-mix(in srgb,var(--skyra-interface-color),transparent 0%)}}.border-transparent{border-color:#0000}.bg-action{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.bg-action{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.bg-action\\/10{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.bg-action\\/10{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)10%,transparent)}}.bg-bg{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.bg-bg{background-color:color-mix(in srgb,var(--skyra-bg-color),transparent 0%)}}.bg-minimized{background-color:var(--skyra-minimized-bg)}@supports (color:color-mix(in lab,red,red)){.bg-minimized{background-color:color-mix(in srgb,var(--skyra-minimized-bg),transparent 0%)}}.bg-transparent{background-color:#0000}.fill-\\[\\#003355\\]{fill:#035}.fill-transparent{fill:#0000}.stroke-current{stroke:currentColor}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0{padding:calc(var(--spacing)*0)}.p-0\\!{padding:calc(var(--spacing)*0)!important}.p-1{padding:calc(var(--spacing)*1)}.p-2{padding:calc(var(--spacing)*2)}.p-3{padding:calc(var(--spacing)*3)}.p-4{padding:calc(var(--spacing)*4)}.p-6{padding:calc(var(--spacing)*6)}.p-8{padding:calc(var(--spacing)*8)}.px-0{padding-inline:calc(var(--spacing)*0)}.px-1{padding-inline:calc(var(--spacing)*1)}.px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}.px-2{padding-inline:calc(var(--spacing)*2)}.px-4{padding-inline:calc(var(--spacing)*4)}.py-0{padding-block:calc(var(--spacing)*0)}.py-0\\.5{padding-block:calc(var(--spacing)*.5)}.py-1{padding-block:calc(var(--spacing)*1)}.py-2{padding-block:calc(var(--spacing)*2)}.py-6{padding-block:calc(var(--spacing)*6)}.pt-4{padding-top:calc(var(--spacing)*4)}.pt-10{padding-top:calc(var(--spacing)*10)}.pr-5{padding-right:calc(var(--spacing)*5)}.pb-4{padding-bottom:calc(var(--spacing)*4)}.pl-0\\.5{padding-left:calc(var(--spacing)*.5)}.pl-4{padding-left:calc(var(--spacing)*4)}.text-center{text-align:center}.text-left{text-align:left}.font-body{font-family:var(--skyra-font-body)}.font-heading{font-family:var(--skyra-font-heading)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:1.25em;line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:.875em;line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:.75em;line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-md{font-size:1.125em}.leading-4{--tw-leading:calc(var(--spacing)*4);line-height:calc(var(--spacing)*4)}.leading-none{--tw-leading:1;line-height:1}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.whitespace-nowrap{white-space:nowrap}.text-\\[\\#012A53\\]{color:#012a53}.text-action-text{color:var(--skyra-action-text-color)}@supports (color:color-mix(in lab,red,red)){.text-action-text{color:color-mix(in srgb,var(--skyra-action-text-color),transparent 0%)}}.text-bg{color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.text-bg{color:color-mix(in srgb,var(--skyra-bg-color),transparent 0%)}}.text-current{color:currentColor}.text-error{color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.text-error{color:color-mix(in srgb,var(--skyra-error-color),transparent 0%)}}.text-link{color:var(--skyra-link-color)}@supports (color:color-mix(in lab,red,red)){.text-link{color:color-mix(in srgb,var(--skyra-link-color),transparent 0%)}}.text-minimized-text{color:var(--skyra-minimized-text)}@supports (color:color-mix(in lab,red,red)){.text-minimized-text{color:color-mix(in srgb,var(--skyra-minimized-text),transparent 0%)}}.text-text{color:var(--skyra-text-color)}@supports (color:color-mix(in lab,red,red)){.text-text{color:color-mix(in srgb,var(--skyra-text-color),transparent 0%)}}.text-transparent{color:#0000}.text-warning{color:var(--skyra-warning-color)}@supports (color:color-mix(in lab,red,red)){.text-warning{color:color-mix(in srgb,var(--skyra-warning-color),transparent 0%)}}.lowercase{text-transform:lowercase}.uppercase{text-transform:uppercase}.underline{text-decoration-line:underline}.underline-offset-4{text-underline-offset:4px}.opacity-50{opacity:.5}.opacity-85{opacity:.85}.shadow{--tw-shadow:var(--skyra-shadow,0 0 20px 4px rgb(from var(--skyra-action-color)r g b/.25));box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.shadow-minimized{--tw-shadow:var(--skyra-minimized-shadow);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.ring-offset-\\[3px\\]{--tw-ring-offset-width:3px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.blur-\\[75px\\]{--tw-blur:blur(75px);filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition\\!{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,backdrop-filter,display,content-visibility,overlay,pointer-events!important;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function))!important;transition-duration:var(--tw-duration,var(--default-transition-duration))!important}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-200{--tw-duration:.2s;transition-duration:.2s}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.\\[background\\:linear-gradient\\(180deg\\,rgb\\(224\\,251\\,166\\)_0\\%\\,rgb\\(223\\.85\\,250\\.83\\,166\\.74\\)_11\\.79\\%\\,rgb\\(223\\.42\\,250\\.35\\,168\\.85\\)_21\\.38\\%\\,rgb\\(222\\.73\\,249\\.59\\,172\\.2\\)_29\\.12\\%\\,rgb\\(221\\.83\\,248\\.59\\,176\\.62\\)_35\\.34\\%\\,rgb\\(220\\.73\\,247\\.37\\,181\\.97\\)_40\\.37\\%\\,rgb\\(219\\.48\\,245\\.98\\,188\\.11\\)_44\\.56\\%\\,rgb\\(218\\.09\\,244\\.44\\,194\\.87\\)_48\\.24\\%\\,rgb\\(216\\.61\\,242\\.79\\,202\\.13\\)_51\\.76\\%\\,rgb\\(215\\.06\\,241\\.06\\,209\\.72\\)_55\\.44\\%\\,rgb\\(213\\.47\\,239\\.3\\,217\\.5\\)_59\\.63\\%\\,rgb\\(211\\.87\\,237\\.52\\,225\\.31\\)_64\\.66\\%\\,rgb\\(210\\.29\\,235\\.77\\,233\\.02\\)_70\\.88\\%\\,rgb\\(208\\.77\\,234\\.07\\,240\\.47\\)_78\\.62\\%\\,rgb\\(207\\.33\\,232\\.47\\,247\\.51\\)_88\\.21\\%\\,rgb\\(206\\,231\\,254\\)_100\\%\\)\\]{background:linear-gradient(#e0fba6,#e0fba7 11.79%,#dffaa9 21.38%,#dffaac 29.12%,#def9b1 35.34%,#ddf7b6 40.37%,#dbf6bc 44.56%,#daf4c3 48.24%,#d9f3ca 51.76%,#d7f1d2 55.44%,#d5efda 59.63%,#d4eee1 64.66%,#d2ece9 70.88%,#d1eaf0 78.62%,#cfe8f8 88.21%,#cee7fe)}.placeholder\\:text-text\\/60::-moz-placeholder{color:var(--skyra-text-color)}.placeholder\\:text-text\\/60::placeholder{color:var(--skyra-text-color)}@supports (color:color-mix(in lab,red,red)){.placeholder\\:text-text\\/60::-moz-placeholder{color:color-mix(in oklab,color-mix(in srgb,var(--skyra-text-color),transparent 0%)60%,transparent)}.placeholder\\:text-text\\/60::placeholder{color:color-mix(in oklab,color-mix(in srgb,var(--skyra-text-color),transparent 0%)60%,transparent)}}.before\\:size-2\\.5:before{content:var(--tw-content);width:calc(var(--spacing)*2.5);height:calc(var(--spacing)*2.5)}.before\\:origin-bottom-left:before{content:var(--tw-content);transform-origin:0 100%}.before\\:scale-0:before{content:var(--tw-content);--tw-scale-x:0%;--tw-scale-y:0%;--tw-scale-z:0%;scale:var(--tw-scale-x)var(--tw-scale-y)}.before\\:rounded-xs:before{content:var(--tw-content);border-radius:var(--skyra-radius-sm,2px)}.before\\:shadow-\\[inset_1em_1em_currentcolor\\]:before{content:var(--tw-content);--tw-shadow:inset 1em 1em var(--tw-shadow-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.before\\:transition-all:before{content:var(--tw-content);transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.before\\:\\[transition-duration\\:100ms\\]:before{content:var(--tw-content);transition-duration:.1s}.before\\:content-\\[\\'\\'\\]:before{--tw-content:"";content:var(--tw-content)}.before\\:\\[clip-path\\:polygon\\(14\\%_44\\%\\,0_65\\%\\,50\\%_100\\%\\,100\\%_16\\%\\,80\\%_0\\%\\,43\\%_62\\%\\)\\]:before{content:var(--tw-content);clip-path:polygon(14% 44%,0 65%,50% 100%,100% 16%,80% 0%,43% 62%)}.checked\\:border-8:checked{border-style:var(--tw-border-style);border-width:8px}.checked\\:border-action:checked{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.checked\\:border-action:checked{border-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.checked\\:bg-action:checked{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.checked\\:bg-action:checked{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.checked\\:text-bg:checked{color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.checked\\:text-bg:checked{color:color-mix(in srgb,var(--skyra-bg-color),transparent 0%)}}.checked\\:before\\:scale-100:checked:before{content:var(--tw-content);--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x)var(--tw-scale-y)}.focus-within\\:ring-2:focus-within{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.focus-within\\:ring-action:focus-within{--tw-ring-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:ring-action:focus-within{--tw-ring-color:color-mix(in srgb,var(--skyra-action-color),transparent 0% )}}.focus-within\\:ring-offset-2:focus-within{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.focus-within\\:ring-offset-bg:focus-within{--tw-ring-offset-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.focus-within\\:ring-offset-bg:focus-within{--tw-ring-offset-color:color-mix(in srgb,var(--skyra-bg-color),transparent 0% )}}@media(hover:hover){.hover\\:border-action\\/80:hover{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:border-action\\/80:hover{border-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)80%,transparent)}}.hover\\:bg-action:hover{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-action:hover{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.hover\\:bg-action\\/10:hover{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-action\\/10:hover{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)10%,transparent)}}.hover\\:bg-action\\/80:hover{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:bg-action\\/80:hover{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)80%,transparent)}}.hover\\:text-action-text:hover{color:var(--skyra-action-text-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-action-text:hover{color:color-mix(in srgb,var(--skyra-action-text-color),transparent 0%)}}.hover\\:text-link\\/80:hover{color:var(--skyra-link-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:text-link\\/80:hover{color:color-mix(in oklab,color-mix(in srgb,var(--skyra-link-color),transparent 0%)80%,transparent)}}.hover\\:ring-2:hover{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}.hover\\:ring-action:hover{--tw-ring-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:ring-action:hover{--tw-ring-color:color-mix(in srgb,var(--skyra-action-color),transparent 0% )}}.hover\\:ring-offset-2:hover{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}.hover\\:ring-offset-bg:hover{--tw-ring-offset-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:ring-offset-bg:hover{--tw-ring-offset-color:color-mix(in srgb,var(--skyra-bg-color),transparent 0% )}}.hover\\:outline-2:hover{outline-style:var(--tw-outline-style);outline-width:2px}.hover\\:outline-offset-2:hover{outline-offset:2px}.hover\\:outline-action:hover{outline-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.hover\\:outline-action:hover{outline-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.focus-visible\\:bg-action\\/10:focus-visible{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:bg-action\\/10:focus-visible{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-action-color),transparent 0%)10%,transparent)}}.focus-visible\\:no-underline:focus-visible{text-decoration-line:none}.focus-visible\\:ring-transparent:focus-visible{--tw-ring-color:transparent}.focus-visible\\:outline-hidden:focus-visible{--tw-outline-style:none;outline-style:none}@media(forced-colors:active){.focus-visible\\:outline-hidden:focus-visible{outline-offset:2px;outline:2px solid #0000}}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-offset-\\[-2px\\]:focus-visible{outline-offset:-2px}.focus-visible\\:outline-action:focus-visible{outline-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.focus-visible\\:outline-action:focus-visible{outline-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.focus-visible\\:outline-current:focus-visible{outline-color:currentColor}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.has-focus-visible\\:outline-2:has(:focus-visible){outline-style:var(--tw-outline-style);outline-width:2px}.has-focus-visible\\:outline-offset-4:has(:focus-visible){outline-offset:4px}.has-focus-visible\\:outline-current:has(:focus-visible){outline-color:currentColor}.aria-\\[invalid\\=true\\]\\:border-error[aria-invalid=true]{border-color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.aria-\\[invalid\\=true\\]\\:border-error[aria-invalid=true]{border-color:color-mix(in srgb,var(--skyra-error-color),transparent 0%)}}@media(hover:hover){.aria-\\[invalid\\=true\\]\\:hover\\:border-error\\/50[aria-invalid=true]:hover{border-color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.aria-\\[invalid\\=true\\]\\:hover\\:border-error\\/50[aria-invalid=true]:hover{border-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-error-color),transparent 0%)50%,transparent)}}}.aria-\\[invalid\\=true\\]\\:focus-visible\\:ring-error\\/20[aria-invalid=true]:focus-visible{--tw-ring-color:var(--skyra-error-color)}@supports (color:color-mix(in lab,red,red)){.aria-\\[invalid\\=true\\]\\:focus-visible\\:ring-error\\/20[aria-invalid=true]:focus-visible{--tw-ring-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-error-color),transparent 0% )20%,transparent)}}.data-\\[selected\\=true\\]\\:border-action[data-selected=true]{border-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.data-\\[selected\\=true\\]\\:border-action[data-selected=true]{border-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.data-\\[selected\\=true\\]\\:bg-action[data-selected=true]{background-color:var(--skyra-action-color)}@supports (color:color-mix(in lab,red,red)){.data-\\[selected\\=true\\]\\:bg-action[data-selected=true]{background-color:color-mix(in srgb,var(--skyra-action-color),transparent 0%)}}.data-\\[selected\\=true\\]\\:font-semibold[data-selected=true]{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.data-\\[selected\\=true\\]\\:text-action-text[data-selected=true]{color:var(--skyra-action-text-color)}@supports (color:color-mix(in lab,red,red)){.data-\\[selected\\=true\\]\\:text-action-text[data-selected=true]{color:color-mix(in srgb,var(--skyra-action-text-color),transparent 0%)}}@media(min-width:40rem){.sm\\:h-screen{height:100vh}.sm\\:w-4\\/12{width:33.3333%}.sm\\:w-8\\/12{width:66.6667%}.sm\\:p-10{padding:calc(var(--spacing)*10)}}@media(min-width:48rem){.md\\:col-span-2{grid-column:span 2/span 2}.md\\:m-4{margin:calc(var(--spacing)*4)}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:gap-2{gap:calc(var(--spacing)*2)}.md\\:gap-4{gap:calc(var(--spacing)*4)}.md\\:px-0{padding-inline:calc(var(--spacing)*0)}.md\\:px-6{padding-inline:calc(var(--spacing)*6)}.md\\:pt-6{padding-top:calc(var(--spacing)*6)}.md\\:pb-6{padding-bottom:calc(var(--spacing)*6)}.md\\:text-lg{font-size:1.25em;line-height:var(--tw-leading,var(--text-lg--line-height))}.md\\:text-sm{font-size:.875em;line-height:var(--tw-leading,var(--text-sm--line-height))}}@media(min-width:64rem){.lg\\:mt-0{margin-top:calc(var(--spacing)*0)}.lg\\:flex{display:flex}.lg\\:text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}}@media(prefers-color-scheme:dark){.dark\\:bg-\\[\\#000F0D\\]{background-color:#000f0d}.dark\\:text-\\[\\#FFFFFF\\]{color:#fff}}@media(pointer:coarse){.pointer-coarse\\:hidden{display:none}}.sr-only{clip:rect(0,0,0,0);white-space:nowrap;border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}}:host{--tw-divide-y-reverse:0;--tw-border-style:solid;--tw-outline-style:solid;--tw-font-weight:initial;--tw-tracking:initial;--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-rotate-x:rotateX(0);--tw-rotate-y:rotateY(0);--tw-rotate-z:rotateZ(0);--tw-skew-x:skewX(0);--tw-skew-y:skewY(0);--tw-space-x-reverse:0;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-duration:initial;--tw-ease:initial}.scroll-area{scroll-timeline:--scroll-timeline y;scroll-timeline:--scroll-timeline vertical;max-height:min(var(--skyra-option-list-max-height,400px),35vh);position:relative;overflow-y:auto}:host{--skyra-classic-neutral-hover:var(--skyra-authored-interface-color)}@supports (color:color-mix(in lab,red,red)){:host{--skyra-classic-neutral-hover:color-mix(in srgb,var(--skyra-authored-interface-color)10%,transparent)}}:host{--skyra-classic-neutral-hover-text:var(--skyra-authored-interface-color)}@supports (color:color-mix(in lab,red,red)){:host{--skyra-classic-neutral-hover-text:color-mix(in srgb,var(--skyra-authored-interface-color)0%,var(--skyra-text-color))}}:is(button,a,input,textarea,select):focus-visible,[part=list-item]:has(input:focus-visible){outline:var(--skyra-authored-focus-outline,revert-layer);outline-offset:var(--skyra-authored-focus-ring-offset,revert-layer)}[part=list-item]:has(input:focus-visible){box-shadow:var(--skyra-authored-focus-shadow,revert-layer)}[part=button-primary],[part=button-secondary]{box-shadow:var(--skyra-authored-shadow-sm,none)}[part=button-secondary]{background:var(--skyra-authored-secondary-color,revert-layer)}[part=button-secondary]:hover,[part=button-chip]:not([data-selected=true]):hover,[part=list-item]:not(:has(input:checked)):hover{background:var(--skyra-classic-neutral-hover,revert-layer);color:var(--skyra-classic-neutral-hover-text,revert-layer)}[part=button-chip],[part=button-secondary],[part=list-item],input:not([type=radio],[type=checkbox]),textarea{border-color:var(--skyra-authored-border-color,revert-layer);border-width:var(--skyra-authored-border-width,revert-layer);border-style:var(--skyra-authored-border-style,revert-layer)}[part=list-item]{border-radius:var(--skyra-authored-radius-md,revert-layer)}[part=list-item]:has(input:checked),[part=button-chip][data-selected=true]{background:var(--skyra-action-color);color:var(--skyra-action-text-color);border-color:var(--skyra-action-color)}[part=list-item] input:checked{color:var(--skyra-action-text-color);border-color:var(--skyra-action-text-color)}[part=list-item] input:not(:checked){border-color:var(--skyra-authored-border-color,revert-layer)}[data-input-feedback]{color:var(--skyra-authored-muted-text-color,inherit)}.skyra-input{background:var(--skyra-authored-secondary-color,revert-layer)}.skyra-input:focus-visible{background:var(--skyra-authored-secondary-color,var(--skyra-classic-neutral-hover,revert-layer))}.skyra-input[aria-invalid=true]{border-color:var(--skyra-error-color)}@media(min-width:1024px){.scroll-area{max-height:clamp(20vh,var(--skyra-option-list-max-height,400px),35vh)}}.scroll-area .scroll-area-up,.scroll-area .scroll-area-down{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up,.scroll-area .scroll-area-down{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)80%,transparent)}}.scroll-area .scroll-area-up,.scroll-area .scroll-area-down{-webkit-backdrop-filter:blur(1px);backdrop-filter:blur(1px);cursor:pointer;border:none;justify-content:center;align-items:center;width:100%;height:1.5em;transition:background-color .2s,transform .1s,opacity .2s;display:flex;position:sticky;left:0;right:0}.scroll-area .scroll-area-up:hover,.scroll-area .scroll-area-down:hover{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up:hover,.scroll-area .scroll-area-down:hover{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)90%,transparent)}}.scroll-area .scroll-area-up:focus,.scroll-area .scroll-area-down:focus{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up:focus,.scroll-area .scroll-area-down:focus{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)90%,transparent)}}.scroll-area .scroll-area-up:focus,.scroll-area .scroll-area-down:focus{outline:var(--skyra-authored-focus-outline,2px solid var(--color-interface));outline-offset:var(--skyra-authored-focus-ring-offset,-2px)}.scroll-area .scroll-area-up:active,.scroll-area .scroll-area-down:active{background-color:var(--skyra-bg-color)}@supports (color:color-mix(in lab,red,red)){.scroll-area .scroll-area-up:active,.scroll-area .scroll-area-down:active{background-color:color-mix(in oklab,color-mix(in srgb,var(--skyra-bg-color),transparent 0%)95%,transparent)}}.scroll-area .scroll-area-up:active,.scroll-area .scroll-area-down:active{transform:scale(.98)}.scroll-area-up{opacity:1;pointer-events:auto;top:0}.scroll-area-down{opacity:1;pointer-events:auto;bottom:0}.scroll-area[data-scrollable=false] .scroll-area-up,.scroll-area[data-scrollable=false] .scroll-area-down,.scroll-area[data-scrollable=unknown] .scroll-area-up,.scroll-area[data-scrollable=unknown] .scroll-area-down{opacity:0!important;pointer-events:none!important;display:none!important}.scroll-area[data-at-top=true] .scroll-area-up,.scroll-area[data-at-bottom=true] .scroll-area-down{opacity:0!important;pointer-events:none!important}@supports (animation-timeline:scroll()){.scroll-area-up{opacity:1;pointer-events:auto;animation:linear reveal-top;animation-timeline:--scroll-timeline;animation-range:0 1px}.scroll-area-down{animation:linear reveal-bottom;animation-timeline:--scroll-timeline;animation-range:calc(100% - 1px) 100%}}@keyframes reveal-top{0%{opacity:0;pointer-events:none}to{opacity:1;pointer-events:auto}}@keyframes reveal-bottom{0%{opacity:1;pointer-events:auto}to{opacity:0;pointer-events:none}}:host{--ease-out:cubic-bezier(.16,1,.3,1);--ease-out-soft:cubic-bezier(.33,1,.68,1);--duration-fast:.15s;--duration:.28s;--duration-slow:.5s}@keyframes content-enter{0%{opacity:0;transform:translate(8px)}to{opacity:1;transform:translate(0)}}.survey-content-enter{animation:content-enter var(--duration-slow)var(--ease-out)both}@keyframes wrapper-enter-up{0%{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}@keyframes wrapper-enter-down{0%{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:translateY(0)}}@keyframes shake{0%{transform:translate(0)}25%{transform:translate(-6px)}50%{transform:translate(6px)}75%{transform:translate(-6px)}to{transform:translate(0)}}.survey-enter-up{animation:wrapper-enter-up var(--duration)var(--ease-out)both}.survey-enter-down{animation:wrapper-enter-down var(--duration)var(--ease-out)both}.survey-shake{animation:shake var(--duration)ease-in-out}.survey-container{interpolate-size:allow-keywords;border:var(--skyra-border-width,1px)var(--skyra-border-style,solid)var(--skyra-border-color,var(--skyra-action-color));grid-template:1fr/1fr;display:grid}@supports (color:color-mix(in lab,red,red)){.survey-container{border:var(--skyra-border-width,1px)var(--skyra-border-style,solid)var(--skyra-border-color,color-mix(in srgb,var(--skyra-action-color)50%,transparent))}}.survey-container{background:var(--skyra-bg-color);border-radius:var(--skyra-radius-lg,8px);box-shadow:var(--skyra-shadow-md,var(--skyra-shadow,0 0 20px 4px rgb(from var(--skyra-action-color)r g b/.25)));transition:background-color 0s,border-color var(--duration-fast)var(--ease-out-soft),border-radius var(--duration)var(--ease-out-soft),box-shadow var(--duration-fast)var(--ease-out-soft);overflow:hidden}.survey-container[data-minimized=true]{background:var(--skyra-minimized-bg);border-color:var(--skyra-minimized-border);border-radius:var(--skyra-radius-sm,4px);box-shadow:var(--skyra-minimized-shadow);transition:background-color 0s,border-color var(--duration)var(--ease-out-soft),border-radius var(--duration)var(--ease-out-soft),box-shadow var(--duration)var(--ease-out-soft)}.survey-content,.survey-pill{grid-area:1/1}.survey-content{width:min(var(--card-max-width,400px),calc(100vw - 32px));opacity:1;visibility:visible;height:auto;transition:opacity var(--duration)var(--ease-out-soft),visibility 0s,width var(--duration-fast)var(--ease-out),height var(--duration-fast)var(--ease-out);overflow:visible}.survey-container[data-minimized=true] .survey-content{opacity:0;visibility:hidden;pointer-events:none;width:0;height:0;transition:opacity var(--duration-fast)var(--ease-out-soft),visibility 0s var(--duration-fast),width 0s,height 0s;overflow:hidden}.survey-pill{color:var(--skyra-minimized-text);cursor:pointer;white-space:nowrap;opacity:0;visibility:hidden;width:0;height:0;transition:opacity var(--duration-fast)var(--ease-out-soft),visibility 0s var(--duration-fast),width 0s var(--duration-fast),height 0s var(--duration-fast);background:0 0;border:none;align-items:center;gap:8px;padding:8px;display:flex;overflow:hidden}.survey-container[data-minimized=true] .survey-pill{opacity:1;visibility:visible;width:auto;height:auto;transition:opacity var(--duration)var(--ease-out-soft),visibility 0s,width 0s,height 0s;overflow:visible}.survey-pill:hover{background-color:#ffffff1a}.survey-pill:focus-visible{outline:var(--skyra-authored-focus-outline,2px solid var(--skyra-bg-color));outline-offset:var(--skyra-authored-focus-ring-offset,2px)}@media(prefers-reduced-motion:reduce){.survey-container,.survey-content,.survey-pill{transition-duration:.01ms!important}.survey-content-enter,.survey-enter-up,.survey-enter-down,.survey-shake{animation:none!important}}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@property --tw-content{syntax:"*";inherits:false;initial-value:""}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}`,
		UR =
			":host{background:transparent;--skyra-action-text-color: #f5f7fa}.survey-inline-surface{box-sizing:border-box;background:var(--skyra-authored-bg-color, transparent);padding:var(--skyra-authored-inline-padding, 0);border:var(--skyra-authored-container-border, 0 solid transparent);border-radius:var(--skyra-radius-lg, 10px);box-shadow:var(--skyra-authored-shadow-md, none)}",
		FR =
			"@layer components{@media(prefers-color-scheme:dark){:host{--skyra-bg-color: #00173a;--skyra-text-color: white;--skyra-interface-color: white;--skyra-action-color: white;--skyra-secondary-color: #3d4e5f;--skyra-link-color: #d7f0fe;--skyra-error-color: #ff5555;--skyra-warning-color: #feb570;--skyra-z-index: 2147483647}}}";
	function HR({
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
		const d = fr(),
			c = u.position ?? "BottomLeft",
			f = Ct(!0),
			p = Qv(
				r ? `${e}-${n}` : e,
				n
					? ".survey-pill"
					: r
						? '[part="heading"]'
						: "[data-card-focus-target]",
				r,
			);
		$m(() => {
			f.value = !1;
		});
		const h = $r(() => {
				const v = a ?? (r ? xl[0] : void 0);
				return v
					? uh(v, { themeMode: l ?? "Auto", selector: ":host", authored: !!a })
					: null;
			}, [a, l, r]),
			g = {
				TopLeft: "top-0 right-auto",
				TopRight: "top-0 left-auto items-end",
				BottomLeft: "bottom-0 right-auto",
				BottomRight: "bottom-0 left-auto items-end",
			},
			y = {
				TopLeft: "survey-enter-down",
				TopRight: "survey-enter-down",
				BottomLeft: "survey-enter-up",
				BottomRight: "survey-enter-up",
			};
		return k(vt, {
			children: [
				k("style", { children: [BR, t ? UR : FR] }),
				k("style", { children: lh({ themeMode: l ?? "Auto" }) }),
				h && k("style", { children: h }),
				k("style", {
					children: fh(s, { selector: ":host", themeMode: l ?? "Auto" }),
				}),
				r && k("style", { children: Xv }),
				k(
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
            fixed inset-x-0
            m-2 md:m-4
            z-wrapper
            ${c ? g[c] : ""}
          `
					}
          font-body
          ${d.value ? "" : "survey-shake"}
          ${f.value ? y[c] : ""}
        `,
						children: o,
					},
					"skyra-wrapper",
				),
			],
		});
	}
	function VR({
		card: e,
		capture: t,
		finalCard: r,
		firstCard: n,
		sessionId: o,
		size: i,
		storedValue: s,
		survey: a,
	}) {
		const l = et(t, (d) => d.context.language),
			u = et(t, (d) => d.matches({ Running: "Minimized" }));
		return k(HR, {
			cardKey: e.id,
			size: i,
			inline: a.renderType === "Inline",
			flow: a.renderType === "App",
			minimized: u,
			position: a.surveyPosition,
			themeOverrides: a.themeOverrides,
			theme: a.theme,
			themeMode: a.themeMode,
			children: k(
				jR,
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
	function ZR(e, t) {
		var n, o, i, s, a, l, u, d, c, f, p;
		const r = ye(e.id);
		switch (e.type) {
			case "InputCard":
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
				return (c = (d = t.variables) == null ? void 0 : d.segments) == null
					? void 0
					: c[ye(e.segment.id)];
			case "TopTaskCard":
				return (f = t.variables) == null ? void 0 : f.task;
			case "CompletionCard":
				return (p = t.variables) == null ? void 0 : p.completion;
			default:
				return;
		}
	}
	function qR({ capture: e, api: t, variables: r }) {
		const n = et(e, (l) => l),
			{ survey: o, sessionId: i, state: s } = n.context;
		return !n.matches("Running") || !i
			? null
			: k(K2, {
					api: t,
					survey: o,
					variables: r,
					state: s,
					captureMachine: e,
					children: k(WR, { capture: e, api: t }),
				});
	}
	function WR({ capture: e, api: t }) {
		const r = js(),
			n = _u(),
			{ state: o, sessionId: i } = et(n, (d) => d.context),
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
			storedValue: ZR(a, o),
		};
		return ((t == null
			? void 0
			: t.getRendererVariant(r.fullSlug, r.rendererVariant ?? "classic")) ??
			r.rendererVariant) === "beta"
			? k(gR, { ...l })
			: k(VR, {
					...l,
					size:
						a.type === "LikertCard" && a.likertScale.likertItems.length >= 5
							? "Large"
							: "Regular",
				});
	}
	function Uu(e, t, r, n) {
		if (!e) return;
		const o = new CustomEvent(t, { detail: r, bubbles: !0, composed: !0 });
		e.dispatchEvent(o), n == null || n(o);
	}
	function KR(e, t, r, n) {
		return e.ready || e.terminal
			? !1
			: (Uu(t, "skyra-ready", r, n), (e.ready = !0), !0);
	}
	function Xn(e, t, r, n, o) {
		return e.ready || e.terminal ? !1 : (Uu(t, r, n, o), (e.terminal = !0), !0);
	}
	function JR(e, t, r) {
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
	function GR(e, t) {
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
	function YR(e) {
		return {
			slug: e,
			code: "controller_unavailable",
			message:
				"Skyra controller was not available before the inline survey timed out.",
		};
	}
	function XR(e) {
		return {
			slug: e,
			code: "unsupported_controller_version",
			message: "Inline lifecycle events require the Skyra V2 controller.",
		};
	}
	function _r(e) {
		const t = e == null ? void 0 : e.getRootNode();
		return typeof ShadowRoot < "u" && t instanceof ShadowRoot ? t.host : null;
	}
	const At = new L2();
	if (typeof window < "u") {
		window.skyra || (window.skyra = At),
			window.SKYRA_CONFIG ||
				(window.SKYRA_CONFIG = {
					autoStart: !0,
					org: "",
					cookieConsent: !0,
					testMode: !1,
				});
		const e =
				((ub = window.SKYRA_CONFIG) == null ? void 0 : ub.autoStart) !== !1,
			t = !!((cb = window.SKYRA_CONFIG) != null && cb.org);
		e && t
			? At.start()
			: e && !t && console.warn("Skyra: org is not specified in SKYRA_CONFIG");
	}
	function Fu({ capture: e, variables: t }) {
		return k(qR, { capture: e, api: At, variables: t });
	}
	function sb({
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
		const [d, c] = Fe(0),
			[f, p] = Fe(),
			h = $r(() => L0(s), [s]),
			g = 30,
			y = xe(null),
			v = xe({ ready: !1, terminal: !1 }),
			b = At.controller;
		if (
			(ze(() => {
				o && At.setExplicitLanguage(e, o);
			}, [e, o]),
			ze(() => {
				var P;
				if (!b && At.controller) {
					c((M) => M + 1);
					return;
				}
				if (!At.controller && d < g) {
					const M = setInterval(() => {
						At.controller ? (clearInterval(M), c(0)) : c((A) => A + 1);
					}, 100);
					return () => clearInterval(M);
				}
				d >= g &&
					!At.controller &&
					(((P = window.SKYRA_CONFIG) == null ? void 0 : P.autoStart) !== !1 &&
						Ft(`Skyra survey (${e}): No controller found after ${g} attempts`),
					Xn(v.current, _r(y.current), "skyra-error", YR(e), u));
			}, [e, d, b, u]),
			ze(() => {
				var R, S;
				if (!b) return;
				const P = `${e}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
				let M;
				if (i !== void 0) {
					try {
						M = uE.parse(JSON.parse(i));
					} catch {
						Xn(
							v.current,
							_r(y.current),
							"skyra-error",
							{
								slug: e,
								code: "session_init_failed",
								message: "Invalid inline session context.",
							},
							u,
						);
						return;
					}
					p(P);
				}
				let A = !1;
				const I = () => {
					A ||
						((A = !0),
						b.send({
							type: "surveyMounted",
							slug: e,
							instanceId: P,
							...(M ? { sessionContext: M } : {}),
						}));
				};
				return (
					(R = b.on) == null || R.call(b, "ready", I),
					((S = b.getSnapshot) == null ? void 0 : S.call(b).value) ===
						"Ready" && I(),
					() => {
						var E;
						(E = b.off) == null || E.call(b, "ready", I),
							M &&
								A &&
								b.send({ type: "surveyUnmounted", slug: e, instanceId: P });
					}
				);
			}, [e, b, i]),
			!b)
		)
			return k("span", { ref: y, hidden: !0 });
		const w = b.getVersion() === "v2";
		if (
			(ze(() => {
				w ||
					v.current.terminal ||
					Xn(v.current, _r(y.current), "skyra-unavailable", XR(e), l);
			}, [w, e, l]),
			!w)
		)
			return k("span", { ref: y, hidden: !0 });
		const _ = et(b.getActor(), (P) =>
			i !== void 0
				? f
					? P.context.inlineCaptures[Cs(f)]
					: void 0
				: b.findCaptureBySlug(e),
		);
		ze(() => {
			if (!_) return;
			let P = !1;
			const M = _.subscribe((A) => {
				var R;
				if (P || A.status !== "done") return;
				const I = (R = A.output) == null ? void 0 : R.type;
				(I !== "completed" && I !== "rejected") ||
					((P = !0),
					Uu(
						_r(y.current),
						I === "completed" ? "skyra-complete" : "skyra-close",
						{
							slug: e,
							surveyId: A.context.survey.id,
							sessionId: A.context.sessionId,
						},
					));
			});
			return () => M.unsubscribe();
		}, [_, e]);
		const x = et(b.getActor(), (P) => {
			var I, R, S;
			const M =
					(I = P.context.surveys) == null
						? void 0
						: I.find((E) => E.fullSlug === e),
				A =
					i !== void 0
						? (M == null ? void 0 : M.renderType) === "Inline"
						: (R = P.context.inlineSurveys) == null
							? void 0
							: R.some((E) => E.fullSlug === e);
			return {
				ready: P.value === "Ready",
				survey: M,
				isInlineEligible: A,
				failure: (S = P.context.inlineFailures) == null ? void 0 : S[f ?? e],
			};
		});
		return (
			ze(() => {
				if (!_ || v.current.ready || v.current.terminal) return;
				const P = _.getSnapshot(),
					M = P.context.survey,
					A = P.context.sessionId;
				!M ||
					M.renderType !== "Inline" ||
					!A ||
					KR(
						v.current,
						_r(y.current),
						{ slug: e, surveyId: M.id, sessionId: A },
						a,
					);
			}, [_, e, a]),
			ze(() => {
				if (!x.failure || v.current.ready || v.current.terminal) return;
				const P = GR(e, x.failure);
				P.name === "skyra-unavailable"
					? Xn(v.current, _r(y.current), P.name, P.detail, l)
					: Xn(v.current, _r(y.current), P.name, P.detail, u);
			}, [x.failure, e, l, u]),
			ze(() => {
				if (!x.ready || _ || x.failure || v.current.ready || v.current.terminal)
					return;
				const P = window.setTimeout(() => {
					if (v.current.ready || v.current.terminal) return;
					const M = JR(e, x.survey, x.isInlineEligible);
					M && Xn(v.current, _r(y.current), "skyra-unavailable", M, l);
				}, 100);
				return () => window.clearTimeout(P);
			}, [_, x, e, l]),
			k(vt, {
				children: [
					k("span", { ref: y, hidden: !0 }),
					_ ? k(Fu, { capture: _, variables: h }) : null,
				],
			})
		);
	}
	function ab({ slug: e }) {
		const t = At.previewController,
			r = et(t ?? void 0, (n) => (n == null ? void 0 : n.context.machine));
		return r ? k(Fu, { capture: r }) : null;
	}
	return (
		typeof customElements.get("skyra-survey") < "u" ||
			Tc(
				sb,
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
			Tc(ab, "skyra-preview", ["slug"], { shadow: !0 }),
		(ct.Survey = sb),
		(ct.SurveyPreview = ab),
		(ct.SurveyWidget = Fu),
		Object.defineProperty(ct, Symbol.toStringTag, { value: "Module" }),
		ct
	);
})({});
