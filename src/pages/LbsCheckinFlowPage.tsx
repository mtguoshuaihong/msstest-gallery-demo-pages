// LbsCheckinFlowPage
import type { LegacyAppNamespace } from '../types/legacy-app';
import type { LegacyAny } from '../types/legacy-runtime';

export default function registerLbsCheckinFlowPage(APP: LegacyAppNamespace) {
  const $e = APP.$e;
  const $n = APP.$n;
  const $r = APP.$r;
  const $t = APP.$t;
  const A = APP.A;
  const D = APP.D;
  const E = APP.E;
  const M = APP.M;
  const N = APP.N;
  const O = APP.O;
  const P = APP.P;
  const R = APP.R;
  const T = APP.T;
  const a = APP.a;
  const b = APP.b;
  const c = APP.c;
  const d = APP.d;
  const e = APP.e;
  const f = APP.f;
  const g = APP.g;
  const h = APP.h;
  const i = APP.i;
  const j = APP.j;
  const k = APP.k;
  const l = APP.l;
  const n = APP.n;
  const o = APP.o;
  const p = APP.p;
  const r = APP.r;
  const s = APP.s;
  const t = APP.t;
  const u = APP.u;
  const v = APP.v;
  const w = APP.w;
  const y = APP.y;
  const B = APP.B;
  const Bc = APP.Bc;
  const Bu = APP.Bu;
  const Fc = APP.Fc;
  const Fragment = APP.Fragment;
  const Kn = APP.Kn;
  const Or = APP.Or;
  const Qr = APP.Qr;
  const V = APP.V;
  const Wu = APP.Wu;
  const Zr = APP.Zr;
  const NotePublishStaticOverlay = APP.NotePublishStaticOverlay;
  const ai = APP.ai;
  const ar = APP.ar;
  const as = APP.as;
  const er = APP.er;
  const ir = APP.ir;
  const is = APP.is;
  const it = APP.it;
  const ni = APP.ni;
  const nl = APP.nl;
  const nr = APP.nr;
  const or = APP.or;
  const rr = APP.rr;
  const ti = APP.ti;
  const to = APP.to;
  const tt = APP.tt;
  const wu = APP.wu;
  function Gu(e) {
    return new Wu(e);
  }
  var Ku = o((e, t) => {
    (function (n, r) {
      if (typeof e == `object` && t !== undefined) {
        r(e);
      } else if (typeof define == `function` && define.amd) {
        define([`exports`], r);
      } else {
        r(n.flubber = n.flubber || {});
      }
    })(e, function (e) {
      function t(e) {
        return e === 10 || e === 13 || e === 8232 || e === 8233 || e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e >= 5760 && vt.indexOf(e) >= 0;
      }
      function n(e) {
        switch (e | 32) {
          case 109:
          case 122:
          case 108:
          case 104:
          case 118:
          case 99:
          case 115:
          case 113:
          case 116:
          case 97:
          case 114:
            return true;
        }
        return false;
      }
      function r(e) {
        return e >= 48 && e <= 57;
      }
      function i(e) {
        return e >= 48 && e <= 57 || e === 43 || e === 45 || e === 46;
      }
      function a(e) {
        this.index = 0;
        this.path = e;
        this.max = e.length;
        this.result = [];
        this.param = 0;
        this.err = ``;
        this.segmentStart = 0;
        this.data = [];
      }
      function o(e) {
        while (e.index < e.max && t(e.path.charCodeAt(e.index))) {
          e.index++;
        }
      }
      function s(e) {
        var t;
        var n = e.index;
        var i = n;
        var a = e.max;
        var o = false;
        var s = false;
        var c = false;
        var l = false;
        if (i >= a) {
          e.err = `SvgPath: missed param (at pos ${i})`;
          return;
        }
        t = e.path.charCodeAt(i);
        if (t === 43 || t === 45) {
          i++;
          t = i < a ? e.path.charCodeAt(i) : 0;
        }
        if (!r(t) && t !== 46) {
          e.err = `${"SvgPath: param should start with 0..9 or `.` (at pos " + i})`;
          return;
        }
        if (t !== 46) {
          o = t === 48;
          i++;
          t = i < a ? e.path.charCodeAt(i) : 0;
          if (o && i < a && t && r(t)) {
            e.err = `${"SvgPath: numbers started with `0` such as `09` are ilegal (at pos " + n})`;
            return;
          }
          while (i < a && r(e.path.charCodeAt(i))) {
            i++;
            s = true;
          }
          t = i < a ? e.path.charCodeAt(i) : 0;
        }
        if (t === 46) {
          l = true;
          i++;
          while (r(e.path.charCodeAt(i))) {
            i++;
            c = true;
          }
          t = i < a ? e.path.charCodeAt(i) : 0;
        }
        if (t === 101 || t === 69) {
          if (l && !s && !c || (i++, t = i < a ? e.path.charCodeAt(i) : 0, t !== 43 && t !== 45 || i++, !(i < a) || !r(e.path.charCodeAt(i)))) {
            e.err = `SvgPath: invalid float exponent (at pos ${i})`;
            return;
          }
          while (i < a && r(e.path.charCodeAt(i))) {
            i++;
          }
        }
        e.index = i;
        e.param = parseFloat(e.path.slice(n, i)) + 0;
      }
      function c(e) {
        var t = e.path[e.segmentStart];
        var n = t.toLowerCase();
        var r = e.data;
        if (n === `m` && r.length > 2) {
          e.result.push([t, r[0], r[1]]);
          r = r.slice(2);
          n = `l`;
          t = t === `m` ? `l` : `L`;
        }
        if (n === `r`) {
          e.result.push([t].concat(r));
        } else {
          while (r.length >= _t[n] && (e.result.push([t].concat(r.splice(0, _t[n]))), _t[n]));
        }
      }
      function l(e) {
        var t;
        var r;
        var a;
        var l;
        var u = e.max;
        e.segmentStart = e.index;
        t = e.path.charCodeAt(e.index);
        if (!n(t)) {
          e.err = `SvgPath: bad command ${e.path[e.index]} (at pos ${e.index})`;
          return;
        }
        a = _t[e.path[e.index].toLowerCase()];
        e.index++;
        o(e);
        e.data = [];
        if (!a) {
          c(e);
          return;
        }
        for (r = false;;) {
          for (l = a; l > 0; l--) {
            s(e);
            if (e.err.length) {
              return;
            }
            e.data.push(e.param);
            o(e);
            r = false;
            if (e.index < u && e.path.charCodeAt(e.index) === 44) {
              e.index++;
              o(e);
              r = true;
            }
          }
          if (!r && (e.index >= e.max || !i(e.path.charCodeAt(e.index)))) {
            break;
          }
        }
        c(e);
      }
      function u(e, t) {
        return [e[0] * t[0] + e[2] * t[1], e[1] * t[0] + e[3] * t[1], e[0] * t[2] + e[2] * t[3], e[1] * t[2] + e[3] * t[3], e[0] * t[4] + e[2] * t[5] + e[4], e[1] * t[4] + e[3] * t[5] + e[5]];
      }
      function d() {
        if (!(this instanceof d)) {
          return new d();
        }
        this.queue = [];
        this.cache = null;
      }
      function f(e, t, n, r) {
        var i = e * r - t * n < 0 ? -1 : 1;
        var a = Math.sqrt(e * e + t * t);
        var o = Math.sqrt(e * e + t * t);
        var s = (e * n + t * r) / (a * o);
        if (s > 1) {
          s = 1;
        }
        if (s < -1) {
          s = -1;
        }
        return i * Math.acos(s);
      }
      function p(e, t, n, r, i, a, o, s, c, l) {
        var u = l * (e - n) / 2 + c * (t - r) / 2;
        var d = -c * (e - n) / 2 + l * (t - r) / 2;
        var p = o * o;
        var m = s * s;
        var h = u * u;
        var g = d * d;
        var _ = p * m - p * g - m * h;
        if (_ < 0) {
          _ = 0;
        }
        _ /= p * g + m * h;
        _ = Math.sqrt(_) * (i === a ? -1 : 1);
        var v = _ * o / s * d;
        var y = _ * -s / o * u;
        var b = l * v - c * y + (e + n) / 2;
        var x = c * v + l * y + (t + r) / 2;
        var S = (u - v) / o;
        var C = (d - y) / s;
        var w = (-u - v) / o;
        var T = (-d - y) / s;
        var E = f(1, 0, S, C);
        var D = f(S, C, w, T);
        if (a === 0 && D > 0) {
          D -= Tt;
        }
        if (a === 1 && D < 0) {
          D += Tt;
        }
        return [b, x, E, D];
      }
      function m(e, t) {
        var n = 4 / 3 * Math.tan(t / 4);
        var r = Math.cos(e);
        var i = Math.sin(e);
        var a = Math.cos(e + t);
        var o = Math.sin(e + t);
        return [r, i, r - i * n, i + r * n, a + o * n, o - a * n, a, o];
      }
      function h(e, t, n) {
        if (!(this instanceof h)) {
          return new h(e, t, n);
        }
        this.rx = e;
        this.ry = t;
        this.ax = n;
      }
      function g(e) {
        if (!(this instanceof g)) {
          return new g(e);
        }
        var t = yt(e);
        this.segments = t.segments;
        this.err = t.err;
        this.__stack = [];
      }
      function _(e) {
        var t = e.match(Nt);
        if (t) {
          return t.map(Number);
        } else {
          return [];
        }
      }
      function v(e, t, n, r, i, a, o, s) {
        this.a = {
          x: e,
          y: t
        };
        this.b = {
          x: n,
          y: r
        };
        this.c = {
          x: i,
          y: a
        };
        this.d = {
          x: o,
          y: s
        };
        if (o != null && s != null) {
          this.getArcLength = O;
          this.getPoint = C;
          this.getDerivative = b;
        } else {
          this.getArcLength = w;
          this.getPoint = S;
          this.getDerivative = y;
        }
        this.init();
      }
      function y(e, t, n) {
        return {
          x: (1 - n) * 2 * (e[1] - e[0]) + n * 2 * (e[2] - e[1]),
          y: (1 - n) * 2 * (t[1] - t[0]) + n * 2 * (t[2] - t[1])
        };
      }
      function b(e, t, n) {
        return S([(e[1] - e[0]) * 3, (e[2] - e[1]) * 3, (e[3] - e[2]) * 3], [(t[1] - t[0]) * 3, (t[2] - t[1]) * 3, (t[3] - t[2]) * 3], n);
      }
      function x(e, t, n, r, i) {
        for (var a = 1, o = e / t, s = (e - n(r, i, o)) / t; a > 0.001;) {
          var c = n(r, i, o + s);
          var l = n(r, i, o - s);
          var u = Math.abs(e - c) / t;
          var d = Math.abs(e - l) / t;
          if (u < a) {
            a = u;
            o += s;
          } else if (d < a) {
            a = d;
            o -= s;
          } else {
            s /= 2;
          }
        }
        return o;
      }
      function S(e, t, n) {
        return {
          x: (1 - n) * (1 - n) * e[0] + (1 - n) * 2 * n * e[1] + n * n * e[2],
          y: (1 - n) * (1 - n) * t[0] + (1 - n) * 2 * n * t[1] + n * n * t[2]
        };
      }
      function C(e, t, n) {
        return {
          x: (1 - n) * (1 - n) * (1 - n) * e[0] + (1 - n) * 3 * (1 - n) * n * e[1] + (1 - n) * 3 * n * n * e[2] + n * n * n * e[3],
          y: (1 - n) * (1 - n) * (1 - n) * t[0] + (1 - n) * 3 * (1 - n) * n * t[1] + (1 - n) * 3 * n * n * t[2] + n * n * n * t[3]
        };
      }
      function w(e, t, n = 1) {
        var r = e[0] - e[1] * 2 + e[2];
        var i = t[0] - t[1] * 2 + t[2];
        var a = e[1] * 2 - e[0] * 2;
        var o = t[1] * 2 - t[0] * 2;
        var s = (r * r + i * i) * 4;
        var c = (r * a + i * o) * 4;
        var l = a * a + o * o;
        if (s === 0) {
          return n * Math.sqrt((e[2] - e[0]) ** 2 + (t[2] - t[0]) ** 2);
        }
        var u = c / (s * 2);
        var d = l / s;
        var f = n + u;
        var p = d - u * u;
        return Math.sqrt(s) / 2 * (f * Math.sqrt(f * f + p) - u * Math.sqrt(u * u + p) + p * Math.log(Math.abs((f + Math.sqrt(f * f + p)) / (u + Math.sqrt(u * u + p)))));
      }
      function T(e, t) {
        return Lt[e][t];
      }
      function E(e, t, n) {
        var r;
        var i;
        var a;
        var o = n.length - 1;
        if (o === 0) {
          return 0;
        }
        if (e === 0) {
          i = 0;
          a = 0;
          for (; a <= o; a++) {
            i += T(o, a) * (1 - t) ** (o - a) * t ** +a * n[a];
          }
          return i;
        }
        r = Array(o);
        a = 0;
        for (; a < o; a++) {
          r[a] = o * (n[a + 1] - n[a]);
        }
        return E(e - 1, t, r);
      }
      function D(e, t, n) {
        var r = E(1, n, e);
        var i = E(1, n, t);
        var a = r * r + i * i;
        return Math.sqrt(a);
      }
      function O(e, t, n) {
        var r;
        var i;
        var a;
        var o;
        if (n === undefined) {
          n = 1;
        }
        r = n / 2;
        i = 0;
        a = 0;
        for (; a < 20; a++) {
          o = r * Ft[20][a] + r;
          i += It[20][a] * D(e, t, o);
        }
        return r * i;
      }
      function k(e, t, n, r) {
        var i = e * r - t * n < 0 ? -1 : 1;
        var a = e * n + t * r;
        if (a > 1) {
          a = 1;
        }
        if (a < -1) {
          a = -1;
        }
        return i * Math.acos(a);
      }
      function A(e, t, n, r, i, a, o, s, c, l) {
        var u = l * (e - n) / 2 + c * (t - r) / 2;
        var d = -c * (e - n) / 2 + l * (t - r) / 2;
        var f = o * o;
        var p = s * s;
        var m = u * u;
        var h = d * d;
        var g = f * p - f * h - p * m;
        if (g < 0) {
          g = 0;
        }
        g /= f * h + p * m;
        g = Math.sqrt(g) * (i === a ? -1 : 1);
        var _ = g * o / s * d;
        var v = g * -s / o * u;
        var y = l * _ - c * v + (e + n) / 2;
        var b = c * _ + l * v + (t + r) / 2;
        var x = (u - _) / o;
        var S = (d - v) / s;
        var C = (-u - _) / o;
        var w = (-d - v) / s;
        var T = k(1, 0, x, S);
        var E = k(x, S, C, w);
        if (a === 0 && E > 0) {
          E -= Rt;
        }
        if (a === 1 && E < 0) {
          E += Rt;
        }
        return [y, b, T, E];
      }
      function j(e, t) {
        var n = 4 / 3 * Math.tan(t / 4);
        var r = Math.cos(e);
        var i = Math.sin(e);
        var a = Math.cos(e + t);
        var o = Math.sin(e + t);
        return [r, i, r - i * n, i + r * n, a + o * n, o - a * n, a, o];
      }
      function M(e, t, n, r, i, a, o, s, c) {
        var l = 0;
        var u = [];
        var d = [];
        zt(e, t, n, r, i, a, o, s, c).forEach(function (e) {
          var t = new Pt(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7]);
          var n = t.getTotalLength();
          l += n;
          u.push(n);
          d.push(t);
        });
        this.length = l;
        this.partialLengths = u;
        this.curves = d;
      }
      function N(e, t, n, r) {
        this.x0 = e;
        this.x1 = t;
        this.y0 = n;
        this.y1 = r;
      }
      function P(e, t) {
        return Math.sqrt((e[0] - t[0]) * (e[0] - t[0]) + (e[1] - t[1]) * (e[1] - t[1]));
      }
      function ee(e, t, n) {
        return [e[0] + (t[0] - e[0]) * n, e[1] + (t[1] - e[1]) * n];
      }
      function F(e, t) {
        return P(e, t) < 1e-9;
      }
      function I(e, t, n) {
        var r = e.map(function (e, n) {
          return te(e, t[n]);
        });
        return function (e) {
          var t = r.map(function (t) {
            return t(e);
          });
          if (n) {
            return se(t);
          } else {
            return t;
          }
        };
      }
      function te(e, t) {
        return function (n) {
          return e.map(function (e, r) {
            return e + n * (t[r] - e);
          });
        };
      }
      function ne(e) {
        return typeof e == `number` && isFinite(e);
      }
      function re(e) {
        if (ie(e)) {
          return ht(e);
        } else {
          return [(e[0][0] + e[e.length - 1][0]) / 2, (e[0][1] + e[e.length - 1][1]) / 2];
        }
      }
      function ie(e) {
        for (var t = 0; t < e.length - 2; t++) {
          var n = e[t];
          var r = e[t + 1];
          var i = e[t + 2];
          if (n[0] * (r[1] - i[1]) + r[0] * (i[1] - n[1]) + i[0] * (n[1] - r[1])) {
            return true;
          }
        }
        return false;
      }
      function ae(e) {
        return new kt(e).abs();
      }
      function oe(e) {
        return e.toString().split(`M`).map(function (e, t) {
          e = e.trim();
          if (t && e) {
            return `M${e}`;
          } else {
            return e;
          }
        }).filter(function (e) {
          return e;
        });
      }
      function se(e) {
        return `M${e.join(`L`)}Z`;
      }
      function L(e) {
        return oe(ae(e));
      }
      function R(e, t) {
        var n = ae(e);
        return z(n) || ce(n, t);
      }
      function z(e) {
        var t = e.segments || [];
        var n = [];
        if (!t.length || t[0][0] !== `M`) {
          return false;
        }
        for (var r = 0; r < t.length; r++) {
          var i = t[r];
          var a = i[0];
          var o = i[1];
          var s = i[2];
          if (a === `M` && r || a === `Z`) {
            break;
          }
          if (a === `M` || a === `L`) {
            n.push([o, s]);
          } else if (a === `H`) {
            n.push([o, n[n.length - 1][1]]);
          } else {
            if (a !== `V`) {
              return false;
            }
            n.push([n[n.length - 1][0], o]);
          }
        }
        return !!n.length && {
          ring: n
        };
      }
      function ce(e, t) {
        var n;
        var r;
        var i = oe(e)[0];
        var a = [];
        var o = 3;
        if (!i) {
          throw TypeError(Ut);
        }
        r = le(i);
        n = r.getTotalLength();
        if (t && ne(t) && t > 0) {
          o = Math.max(o, Math.ceil(n / t));
        }
        for (var s = 0; s < o; s++) {
          var c = r.getPointAtLength(n * s / o);
          a.push([c.x, c.y]);
        }
        return {
          ring: a,
          skipBisect: true
        };
      }
      function le(e) {
        if (typeof window < `u` && window && window.document) {
          try {
            var t = window.document.createElementNS(`http://www.w3.org/2000/svg`, `path`);
            t.setAttributeNS(null, `d`, e);
            return t;
          } catch {}
        }
        return Ht(e);
      }
      function ue(e, t) {
        for (var n = e.length + t, r = gt(e) / t, i = 0, a = 0, o = r / 2; e.length < n;) {
          var s = e[i];
          var c = e[(i + 1) % e.length];
          var l = P(s, c);
          if (o <= a + l) {
            e.splice(i + 1, 0, l ? ee(s, c, (o - a) / l) : s.slice(0));
            o += r;
          } else {
            a += l;
            i++;
          }
        }
      }
      function de(e, t = Infinity) {
        for (var n = 0; n < e.length; n++) {
          for (var r = e[n], i = n === e.length - 1 ? e[0] : e[n + 1]; P(r, i) > t;) {
            i = ee(r, i, 0.5);
            e.splice(n + 1, 0, i);
          }
        }
      }
      function fe(e, t) {
        var n;
        var r;
        var i;
        if (typeof e == `string`) {
          var a = R(e, t);
          e = a.ring;
          i = a.skipBisect;
        } else if (!Array.isArray(e)) {
          throw TypeError(Ut);
        }
        n = e.slice(0);
        if (!pe(n)) {
          throw TypeError(Ut);
        }
        if (n.length > 1 && F(n[0], n[n.length - 1])) {
          n.pop();
        }
        r = mt(n);
        if (r > 0) {
          n.reverse();
        }
        if (!i && t && ne(t) && t > 0) {
          de(n, t);
        }
        return n;
      }
      function pe(e) {
        return e.every(function (e) {
          return Array.isArray(e) && e.length >= 2 && ne(e[0]) && ne(e[1]);
        });
      }
      function me(e, t, n) {
        var r;
        r = e.length - t.length;
        ue(e, r < 0 ? r * -1 : 0);
        ue(t, r > 0 ? r : 0);
        Gt(e, t);
        return I(e, t, n);
      }
      function he(e, t, n) {
        n ||= 2;
        var r = t && t.length;
        var i = r ? t[0] * n : e.length;
        var a = ge(e, 0, i, n, true);
        var o = [];
        if (!a) {
          return o;
        }
        var s;
        var c;
        var l;
        var u;
        var d;
        var f;
        var p;
        if (r) {
          a = Ce(e, t, a, n);
        }
        if (e.length > n * 80) {
          s = l = e[0];
          c = u = e[1];
          for (var m = n; m < i; m += n) {
            d = e[m];
            f = e[m + 1];
            if (d < s) {
              s = d;
            }
            if (f < c) {
              c = f;
            }
            if (d > l) {
              l = d;
            }
            if (f > u) {
              u = f;
            }
          }
          p = Math.max(l - s, u - c);
        }
        ve(a, o, n, s, c, p);
        return o;
      }
      function ge(e, t, n, r, i) {
        var a;
        var o;
        if (i === Ue(e, t, n, r) > 0) {
          for (a = t; a < n; a += r) {
            o = Be(a, e[a], e[a + 1], o);
          }
        } else {
          for (a = n - r; a >= t; a -= r) {
            o = Be(a, e[a], e[a + 1], o);
          }
        }
        if (o && Pe(o, o.next)) {
          Ve(o);
          o = o.next;
        }
        return o;
      }
      function _e(e, t) {
        if (!e) {
          return e;
        }
        t ||= e;
        var n;
        var r = e;
        do {
          n = false;
          if (r.steiner || !Pe(r, r.next) && Ne(r.prev, r, r.next) !== 0) {
            r = r.next;
          } else {
            Ve(r);
            if ((r = t = r.prev) === r.next) {
              return null;
            }
            n = true;
          }
        } while (n || r !== t);
        return t;
      }
      function ve(e, t, n, r, i, a, o) {
        if (e) {
          if (!o && a) {
            De(e, r, i, a);
          }
          var s;
          var c;
          var l = e;
          for (; e.prev !== e.next;) {
            s = e.prev;
            c = e.next;
            if (a ? be(e, r, i, a) : ye(e)) {
              t.push(s.i / n);
              t.push(e.i / n);
              t.push(c.i / n);
              Ve(e);
              e = c.next;
              l = c.next;
            } else if ((e = c) === l) {
              if (o) {
                if (o === 1) {
                  e = xe(e, t, n);
                  ve(e, t, n, r, i, a, 2);
                } else if (o === 2) {
                  Se(e, t, n, r, i, a);
                }
              } else {
                ve(_e(e), t, n, r, i, a, 1);
              }
              break;
            }
          }
        }
      }
      function ye(e) {
        var t = e.prev;
        var n = e;
        var r = e.next;
        if (Ne(t, n, r) >= 0) {
          return false;
        }
        for (var i = e.next.next; i !== e.prev;) {
          if (je(t.x, t.y, n.x, n.y, r.x, r.y, i.x, i.y) && Ne(i.prev, i, i.next) >= 0) {
            return false;
          }
          i = i.next;
        }
        return true;
      }
      function be(e, t, n, r) {
        var i = e.prev;
        var a = e;
        var o = e.next;
        if (Ne(i, a, o) >= 0) {
          return false;
        }
        var s = i.x < a.x ? i.x < o.x ? i.x : o.x : a.x < o.x ? a.x : o.x;
        var c = i.y < a.y ? i.y < o.y ? i.y : o.y : a.y < o.y ? a.y : o.y;
        var l = i.x > a.x ? i.x > o.x ? i.x : o.x : a.x > o.x ? a.x : o.x;
        var u = i.y > a.y ? i.y > o.y ? i.y : o.y : a.y > o.y ? a.y : o.y;
        var d = ke(s, c, t, n, r);
        for (var f = ke(l, u, t, n, r), p = e.nextZ; p && p.z <= f;) {
          if (p !== e.prev && p !== e.next && je(i.x, i.y, a.x, a.y, o.x, o.y, p.x, p.y) && Ne(p.prev, p, p.next) >= 0) {
            return false;
          }
          p = p.nextZ;
        }
        for (p = e.prevZ; p && p.z >= d;) {
          if (p !== e.prev && p !== e.next && je(i.x, i.y, a.x, a.y, o.x, o.y, p.x, p.y) && Ne(p.prev, p, p.next) >= 0) {
            return false;
          }
          p = p.prevZ;
        }
        return true;
      }
      function xe(e, t, n) {
        var r = e;
        do {
          var i = r.prev;
          var a = r.next.next;
          if (!Pe(i, a) && Fe(i, r, r.next, a) && Le(i, a) && Le(a, i)) {
            t.push(i.i / n);
            t.push(r.i / n);
            t.push(a.i / n);
            Ve(r);
            Ve(r.next);
            r = e = a;
          }
          r = r.next;
        } while (r !== e);
        return r;
      }
      function Se(e, t, n, r, i, a) {
        var o = e;
        do {
          for (var s = o.next.next; s !== o.prev;) {
            if (o.i !== s.i && Me(o, s)) {
              var c = ze(o, s);
              o = _e(o, o.next);
              c = _e(c, c.next);
              ve(o, t, n, r, i, a);
              ve(c, t, n, r, i, a);
              return;
            }
            s = s.next;
          }
          o = o.next;
        } while (o !== e);
      }
      function Ce(e, t, n, r) {
        var i;
        var a;
        var o;
        var s;
        var c;
        var l = [];
        i = 0;
        a = t.length;
        for (; i < a; i++) {
          o = t[i] * r;
          s = i < a - 1 ? t[i + 1] * r : e.length;
          c = ge(e, o, s, r, false);
          if (c === c.next) {
            c.steiner = true;
          }
          l.push(Ae(c));
        }
        l.sort(we);
        i = 0;
        for (; i < l.length; i++) {
          Te(l[i], n);
          n = _e(n, n.next);
        }
        return n;
      }
      function we(e, t) {
        return e.x - t.x;
      }
      function Te(e, t) {
        if (t = Ee(e, t)) {
          var n = ze(t, e);
          _e(n, n.next);
        }
      }
      function Ee(e, t) {
        var n;
        var r = t;
        var i = e.x;
        var a = e.y;
        var o = -Infinity;
        do {
          if (a <= r.y && a >= r.next.y) {
            var s = r.x + (a - r.y) * (r.next.x - r.x) / (r.next.y - r.y);
            if (s <= i && s > o) {
              o = s;
              if (s === i) {
                if (a === r.y) {
                  return r;
                }
                if (a === r.next.y) {
                  return r.next;
                }
              }
              n = r.x < r.next.x ? r : r.next;
            }
          }
          r = r.next;
        } while (r !== t);
        if (!n) {
          return null;
        }
        if (i === o) {
          return n.prev;
        }
        var c;
        var l = n;
        var u = n.x;
        var d = n.y;
        var f = Infinity;
        for (r = n.next; r !== l;) {
          if (i >= r.x && r.x >= u && je(a < d ? i : o, a, u, d, a < d ? o : i, a, r.x, r.y) && ((c = Math.abs(a - r.y) / (i - r.x)) < f || c === f && r.x > n.x) && Le(r, e)) {
            n = r;
            f = c;
          }
          r = r.next;
        }
        return n;
      }
      function De(e, t, n, r) {
        var i = e;
        do {
          if (i.z === null) {
            i.z = ke(i.x, i.y, t, n, r);
          }
          i.prevZ = i.prev;
          i.nextZ = i.next;
          i = i.next;
        } while (i !== e);
        i.prevZ.nextZ = null;
        i.prevZ = null;
        Oe(i);
      }
      function Oe(e) {
        var t;
        var n;
        var r;
        var i;
        var a;
        var o;
        var s;
        var c;
        var l = 1;
        do {
          n = e;
          e = null;
          a = null;
          o = 0;
          while (n) {
            o++;
            r = n;
            s = 0;
            t = 0;
            for (; t < l && (s++, r = r.nextZ); t++);
            for (c = l; s > 0 || c > 0 && r;) {
              if (s === 0) {
                i = r;
                r = r.nextZ;
                c--;
              } else if (c !== 0 && r) {
                if (n.z <= r.z) {
                  i = n;
                  n = n.nextZ;
                  s--;
                } else {
                  i = r;
                  r = r.nextZ;
                  c--;
                }
              } else {
                i = n;
                n = n.nextZ;
                s--;
              }
              if (a) {
                a.nextZ = i;
              } else {
                e = i;
              }
              i.prevZ = a;
              a = i;
            }
            n = r;
          }
          a.nextZ = null;
          l *= 2;
        } while (o > 1);
        return e;
      }
      function ke(e, t, n, r, i) {
        e = (e - n) * 32767 / i;
        t = (t - r) * 32767 / i;
        e = (e | e << 8) & 16711935;
        e = (e | e << 4) & 252645135;
        e = (e | e << 2) & 858993459;
        e = (e | e << 1) & 1431655765;
        t = (t | t << 8) & 16711935;
        t = (t | t << 4) & 252645135;
        t = (t | t << 2) & 858993459;
        t = (t | t << 1) & 1431655765;
        return e | t << 1;
      }
      function Ae(e) {
        var t = e;
        var n = e;
        do {
          if (t.x < n.x) {
            n = t;
          }
          t = t.next;
        } while (t !== e);
        return n;
      }
      function je(e, t, n, r, i, a, o, s) {
        return (i - o) * (t - s) - (e - o) * (a - s) >= 0 && (e - o) * (r - s) - (n - o) * (t - s) >= 0 && (n - o) * (a - s) - (i - o) * (r - s) >= 0;
      }
      function Me(e, t) {
        return e.next.i !== t.i && e.prev.i !== t.i && !Ie(e, t) && Le(e, t) && Le(t, e) && Re(e, t);
      }
      function Ne(e, t, n) {
        return (t.y - e.y) * (n.x - t.x) - (t.x - e.x) * (n.y - t.y);
      }
      function Pe(e, t) {
        return e.x === t.x && e.y === t.y;
      }
      function Fe(e, t, n, r) {
        return !!Pe(e, t) && !!Pe(n, r) || !!Pe(e, r) && !!Pe(n, t) || Ne(e, t, n) > 0 != Ne(e, t, r) > 0 && Ne(n, r, e) > 0 != Ne(n, r, t) > 0;
      }
      function Ie(e, t) {
        var n = e;
        do {
          if (n.i !== e.i && n.next.i !== e.i && n.i !== t.i && n.next.i !== t.i && Fe(n, n.next, e, t)) {
            return true;
          }
          n = n.next;
        } while (n !== e);
        return false;
      }
      function Le(e, t) {
        if (Ne(e.prev, e, e.next) < 0) {
          return Ne(e, t, e.next) >= 0 && Ne(e, e.prev, t) >= 0;
        } else {
          return Ne(e, t, e.prev) < 0 || Ne(e, e.next, t) < 0;
        }
      }
      function Re(e, t) {
        var n = e;
        var r = false;
        var i = (e.x + t.x) / 2;
        var a = (e.y + t.y) / 2;
        do {
          if (n.y > a != n.next.y > a && i < (n.next.x - n.x) * (a - n.y) / (n.next.y - n.y) + n.x) {
            r = !r;
          }
          n = n.next;
        } while (n !== e);
        return r;
      }
      function ze(e, t) {
        var n = new He(e.i, e.x, e.y);
        var r = new He(t.i, t.x, t.y);
        var i = e.next;
        var a = t.prev;
        e.next = t;
        t.prev = e;
        n.next = i;
        i.prev = n;
        r.next = n;
        n.prev = r;
        a.next = r;
        r.prev = a;
        return r;
      }
      function Be(e, t, n, r) {
        var i = new He(e, t, n);
        if (r) {
          i.next = r.next;
          i.prev = r;
          r.next.prev = i;
          r.next = i;
        } else {
          i.prev = i;
          i.next = i;
        }
        return i;
      }
      function Ve(e) {
        e.next.prev = e.prev;
        e.prev.next = e.next;
        if (e.prevZ) {
          e.prevZ.nextZ = e.nextZ;
        }
        if (e.nextZ) {
          e.nextZ.prevZ = e.prevZ;
        }
      }
      function He(e, t, n) {
        this.i = e;
        this.x = t;
        this.y = n;
        this.prev = null;
        this.next = null;
        this.z = null;
        this.prevZ = null;
        this.nextZ = null;
        this.steiner = false;
      }
      function Ue(e, t, n, r) {
        var i = 0;
        for (var a = t, o = n - r; a < n; a += r) {
          i += (e[o] - e[a]) * (e[a + 1] + e[o + 1]);
          o = a;
        }
        return i;
      }
      function We(e, t) {
        var n = t.id;
        var r = t.bbox;
        var i = t.properties == null ? {} : t.properties;
        var a = Ge(e, t);
        if (n == null && r == null) {
          return {
            type: `Feature`,
            properties: i,
            geometry: a
          };
        } else if (r == null) {
          return {
            type: `Feature`,
            id: n,
            properties: i,
            geometry: a
          };
        } else {
          return {
            type: `Feature`,
            id: n,
            bbox: r,
            properties: i,
            geometry: a
          };
        }
      }
      function Ge(e, t) {
        function n(e, t) {
          if (t.length) {
            t.pop();
          }
          var n = l[e < 0 ? ~e : e];
          for (var r = 0, i = n.length; r < i; ++r) {
            t.push(c(n[r], r));
          }
          if (e < 0) {
            Xt(t, i);
          }
        }
        function r(e) {
          return c(e);
        }
        function i(e) {
          var t = [];
          for (var r = 0, i = e.length; r < i; ++r) {
            n(e[r], t);
          }
          if (t.length < 2) {
            t.push(t[0]);
          }
          return t;
        }
        function a(e) {
          for (var t = i(e); t.length < 4;) {
            t.push(t[0]);
          }
          return t;
        }
        function o(e) {
          return e.map(a);
        }
        function s(e) {
          var t;
          var n = e.type;
          switch (n) {
            case `GeometryCollection`:
              return {
                type: n,
                geometries: e.geometries.map(s)
              };
            case `Point`:
              t = r(e.coordinates);
              break;
            case `MultiPoint`:
              t = e.coordinates.map(r);
              break;
            case `LineString`:
              t = i(e.arcs);
              break;
            case `MultiLineString`:
              t = e.arcs.map(i);
              break;
            case `Polygon`:
              t = o(e.arcs);
              break;
            case `MultiPolygon`:
              t = e.arcs.map(o);
              break;
            default:
              return null;
          }
          return {
            type: n,
            coordinates: t
          };
        }
        var c = Yt(e.transform);
        var l = e.arcs;
        return s(t);
      }
      function Ke(e) {
        var t;
        for (var n = -1, r = e.length, i = e[r - 1], a = 0; ++n < r;) {
          t = i;
          i = e[n];
          a += t[0] * i[1] - t[1] * i[0];
        }
        return Math.abs(a);
      }
      function qe(e, t) {
        function n(e) {
          switch (e.type) {
            case `GeometryCollection`:
              e.geometries.forEach(n);
              break;
            case `Polygon`:
              r(e.arcs);
              break;
            case `MultiPolygon`:
              e.arcs.forEach(r);
          }
        }
        function r(e) {
          e.forEach(function (t) {
            t.forEach(function (t) {
              (a[t = t < 0 ? ~t : t] || (a[t] = [])).push(e);
            });
          });
          o.push(e);
        }
        function i(t) {
          return Ke(Ge(e, {
            type: `Polygon`,
            arcs: [t]
          }).coordinates[0]);
        }
        var a = {};
        var o = [];
        var s = [];
        t.forEach(n);
        o.forEach(function (e) {
          if (!e._) {
            var t = [];
            var n = [e];
            e._ = 1;
            s.push(t);
            while (e = n.pop()) {
              t.push(e);
              e.forEach(function (e) {
                e.forEach(function (e) {
                  a[e < 0 ? ~e : e].forEach(function (e) {
                    if (!e._) {
                      e._ = 1;
                      n.push(e);
                    }
                  });
                });
              });
            }
          }
        });
        o.forEach(function (e) {
          delete e._;
        });
        return {
          type: `MultiPolygon`,
          arcs: s.map(function (t) {
            var n;
            var r = [];
            t.forEach(function (e) {
              e.forEach(function (e) {
                e.forEach(function (e) {
                  if (a[e < 0 ? ~e : e].length < 2) {
                    r.push(e);
                  }
                });
              });
            });
            r = Qt(e, r);
            if ((n = r.length) > 1) {
              var o;
              var s;
              for (var c = 1, l = i(r[0]); c < n; ++c) {
                if ((o = i(r[c])) > l) {
                  s = r[0];
                  r[0] = r[c];
                  r[c] = s;
                  l = o;
                }
              }
            }
            return r;
          })
        };
      }
      function Je(e) {
        return function (t, n) {
          return tn(e(t), n);
        };
      }
      function Ye(e, t) {
        var n = {};
        var r = {
          type: `Topology`,
          objects: {
            triangles: {
              type: `GeometryCollection`,
              geometries: []
            }
          },
          arcs: []
        };
        e.forEach(function (e) {
          var i = [];
          e.forEach(function (e, a) {
            var o = e[0] < e[1] ? e.join(`,`) : `${e[1]},${e[0]}`;
            var s = e.map(function (e) {
              return t[e];
            });
            if (o in n) {
              i.push(~n[o]);
            } else {
              i.push(n[o] = r.arcs.length);
              r.arcs.push(s);
            }
          });
          r.objects.triangles.geometries.push({
            type: `Polygon`,
            area: Math.abs(mt(e.map(function (e) {
              return t[e[0]];
            }))),
            arcs: [i]
          });
        });
        r.objects.triangles.geometries.sort(function (e, t) {
          return e.area - t.area;
        });
        return r;
      }
      function Xe(e, t) {
        for (var n = e.objects.triangles.geometries, r = nn(function (e) {
            return e.area;
          }).left; n.length > t;) {
          (function () {
            var t = n[0];
            var i = en(n)[0][0];
            var a = n[i];
            var o = qe(e, [t, a]);
            o.area = t.area + a.area;
            o.type = `Polygon`;
            o.arcs = o.arcs[0];
            n.splice(i, 1);
            n.shift();
            n.splice(r(n, o.area), 0, o);
          })();
        }
        if (t > n.length) {
          throw RangeError(`Can't collapse topology into ${t} pieces.`);
        }
        return Zt(e, e.objects.triangles).features.map(function (e) {
          e.geometry.coordinates[0].pop();
          return e.geometry.coordinates[0];
        });
      }
      function Ze(e) {
        var t = qt(e.reduce(function (e, t) {
          return e.concat([t[0]], [t[1]]);
        }, []));
        var n = [];
        for (var r = 0, i = t.length; r < i; r += 3) {
          n.push([[t[r], t[r + 1]], [t[r + 1], t[r + 2]], [t[r + 2], t[r]]]);
        }
        return n;
      }
      function Qe(e, t, n) {
        function r(e, t = [], o = 0) {
          for (var s = 0; s < e.length; s++) {
            var c = e.splice(s, 1);
            var l = n[c[0]][t.length];
            if (o + l < i) {
              if (e.length) {
                r(e.slice(), t.concat(c), o + l);
              } else {
                i = o + l;
                a = t.concat(c);
              }
            }
            if (e.length) {
              e.splice(s, 0, c[0]);
            }
          }
        }
        var i = Infinity;
        var a = e.map(function (e, t) {
          return t;
        });
        r(a);
        return a;
      }
      function $e(e, t) {
        var n = P(re(e), re(t));
        return n * n;
      }
      function et(e, t, n = {}) {
        var r = n.maxSegmentLength;
        if (r === undefined) {
          r = 10;
        }
        var i = n.string;
        if (i === undefined) {
          i = true;
        }
        var a = n.single;
        if (a === undefined) {
          a = false;
        }
        var o = fe(e, r);
        if (o.length < t.length + 2) {
          ue(o, t.length + 2 - o.length);
        }
        var s;
        var c = rn(o, t.length);
        var l = t.map(function (e) {
          return fe(e, r);
        });
        var u = typeof e == `string` && e;
        if (!a || !!t.every(function (e) {
          return typeof e == `string`;
        })) {
          s = t.slice(0);
        }
        return rt(c, l, {
          match: true,
          string: i,
          single: a,
          t0: u,
          t1: s
        });
      }
      function tt(e, t, n = {}) {
        var r = n.maxSegmentLength;
        if (r === undefined) {
          r = 10;
        }
        var i = n.string;
        if (i === undefined) {
          i = true;
        }
        var a = n.single;
        if (a === undefined) {
          a = false;
        }
        var o = et(t, e, {
          maxSegmentLength: r,
          string: i,
          single: a
        });
        if (a) {
          return function (e) {
            return o(1 - e);
          };
        } else {
          return o.map(function (e) {
            return function (t) {
              return e(1 - t);
            };
          });
        }
      }
      function nt(e, t, n = {}) {
        var r = n.maxSegmentLength;
        if (r === undefined) {
          r = 10;
        }
        var i = n.string;
        if (i === undefined) {
          i = true;
        }
        var a = n.single;
        if (a === undefined) {
          a = false;
        }
        if (!Array.isArray(e) || !Array.isArray(t) || e.length !== t.length || !e.length) {
          throw TypeError(Wt);
        }
        var o;
        var s;
        function c(e) {
          return fe(e, r);
        }
        var l = e.map(c);
        var u = t.map(c);
        if (a) {
          if (e.every(function (e) {
            return typeof e == `string`;
          })) {
            o = e.slice(0);
          }
          if (t.every(function (e) {
            return typeof e == `string`;
          })) {
            s = t.slice(0);
          }
        } else {
          o = e.slice(0);
          s = t.slice(0);
        }
        return rt(l, u, {
          string: i,
          single: a,
          t0: o,
          t1: s,
          match: false
        });
      }
      function rt(e, t, n = {}) {
        var r = n.string;
        var i = n.single;
        var a = n.t0;
        var o = n.t1;
        var s = n.match;
        var c = s ? an(e, t) : e.map(function (e, t) {
          return t;
        });
        var l = c.map(function (n, i) {
          return me(e[n], t[i], r);
        });
        if (s && Array.isArray(a)) {
          a = c.map(function (e) {
            return a[e];
          });
        }
        if (i && r) {
          if (Array.isArray(a)) {
            a = a.join(` `);
          }
          if (Array.isArray(o)) {
            o = o.join(` `);
          }
        }
        if (i) {
          var u = r ? function (e) {
            return l.map(function (t) {
              return t(e);
            }).join(` `);
          } : function (e) {
            return l.map(function (t) {
              return t(e);
            });
          };
          if (r && (a || o)) {
            return function (e) {
              return e < 0.0001 && a || 1 - e < 0.0001 && o || u(e);
            };
          } else {
            return u;
          }
        }
        if (r) {
          a = Array.isArray(a) ? a.map(function (e) {
            return typeof e == `string` && e;
          }) : [];
          o = Array.isArray(o) ? o.map(function (e) {
            return typeof e == `string` && e;
          }) : [];
          return l.map(function (e, t) {
            if (a[t] || o[t]) {
              return function (n) {
                return n < 0.0001 && a[t] || 1 - n < 0.0001 && o[t] || e(n);
              };
            } else {
              return e;
            }
          });
        } else {
          return l;
        }
      }
      function it(e, t, n, r, i) {
        return ct(lt(e, t, n), r, ft(e, t, n), Math.PI * 2 * n, i);
      }
      function at(e, t, n, r, i) {
        var a = it(t, n, r, e, i);
        return function (e) {
          return a(1 - e);
        };
      }
      function ot(e, t, n, r, i, a) {
        return ct(ut(e, t, n, r), i, pt(e, t, n, r), n * 2 + r * 2, a);
      }
      function st(e, t, n, r, i, a) {
        var o = ot(t, n, r, i, e, a);
        return function (e) {
          return o(1 - e);
        };
      }
      function ct(e, t, n, r, i = {}) {
        var a = i.maxSegmentLength;
        if (a === undefined) {
          a = 10;
        }
        var o = i.string;
        if (o === undefined) {
          o = true;
        }
        var s;
        var c;
        var l = fe(t, a);
        if (ne(r) && l.length < r / a) {
          ue(l, Math.ceil(r / a - l.length));
        }
        s = e(l);
        c = I(s, l, o);
        if (o) {
          return function (e) {
            if (e < 0.0001) {
              return n;
            } else {
              return c(e);
            }
          };
        } else {
          return c;
        }
      }
      function lt(e, t, n) {
        return function (r) {
          var i = re(r);
          var a = gt(r.concat([r[0]]));
          var o = Math.atan2(r[0][1] - i[1], r[0][0] - i[0]);
          var s = 0;
          return r.map(function (i, c) {
            var l;
            if (c) {
              s += P(i, r[c - 1]);
            }
            l = o + Math.PI * 2 * (a ? s / a : c / r.length);
            return [Math.cos(l) * n + e, Math.sin(l) * n + t];
          });
        };
      }
      function ut(e, t, n, r) {
        return function (i) {
          var a = re(i);
          var o = gt(i.concat([i[0]]));
          var s = Math.atan2(i[0][1] - a[1], i[0][0] - a[0]);
          var c = 0;
          if (s < 0) {
            s = Math.PI * 2 + s;
          }
          var l = s / (Math.PI * 2);
          return i.map(function (a, s) {
            if (s) {
              c += P(a, i[s - 1]);
            }
            var u = dt((l + (o ? c / o : s / i.length)) % 1);
            return [e + u[0] * n, t + u[1] * r];
          });
        };
      }
      function dt(e) {
        if (e <= 1 / 8) {
          return [1, 0.5 + e * 4];
        } else if (e <= 3 / 8) {
          return [1.5 - e * 4, 1];
        } else if (e <= 5 / 8) {
          return [0, 2.5 - e * 4];
        } else if (e <= 7 / 8) {
          return [e * 4 - 2.5, 0];
        } else {
          return [1, e * 4 - 3.5];
        }
      }
      function ft(e, t, n) {
        var r = `${e - n},${t}`;
        var i = `${e + n},${t}`;
        var a = `A${n},${n},0,1,1,`;
        return `M${r}${a}${i}${a}${r}Z`;
      }
      function pt(e, t, n, r) {
        var i = e + n;
        var a = t + r;
        return `M${e},${t}L${i},${t}L${i},${a}L${e},${a}Z`;
      }
      function mt(e) {
        var t;
        for (var n = -1, r = e.length, i = e[r - 1], a = 0; ++n < r;) {
          t = i;
          i = e[n];
          a += t[1] * i[0] - t[0] * i[1];
        }
        return a / 2;
      }
      function ht(e) {
        var t;
        var n;
        for (var r = -1, i = e.length, a = 0, o = 0, s = e[i - 1], c = 0; ++r < i;) {
          t = s;
          s = e[r];
          c += n = t[0] * s[1] - s[0] * t[1];
          a += (t[0] + s[0]) * n;
          o += (t[1] + s[1]) * n;
        }
        c *= 3;
        return [a / c, o / c];
      }
      function gt(e) {
        var t;
        var n;
        for (var r = -1, i = e.length, a = e[i - 1], o = a[0], s = a[1], c = 0; ++r < i;) {
          t = o;
          n = s;
          a = e[r];
          o = a[0];
          s = a[1];
          t -= o;
          n -= s;
          c += Math.sqrt(t * t + n * n);
        }
        return c;
      }
      var _t = {
        a: 7,
        c: 6,
        h: 1,
        l: 2,
        m: 2,
        r: 4,
        q: 4,
        s: 4,
        t: 2,
        v: 1,
        z: 0
      };
      var vt = [5760, 6158, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8239, 8287, 12288, 65279];
      function yt(e) {
        var t = new a(e);
        var n = t.max;
        for (o(t); t.index < n && !t.err.length;) {
          l(t);
        }
        if (t.err.length) {
          t.result = [];
        } else if (t.result.length) {
          if (`mM`.indexOf(t.result[0][0]) < 0) {
            t.err = "SvgPath: string should start with `M` or `m`";
            t.result = [];
          } else {
            t.result[0][0] = `M`;
          }
        }
        return {
          err: t.err,
          segments: t.result
        };
      }
      d.prototype.matrix = function (e) {
        if (e[0] === 1 && e[1] === 0 && e[2] === 0 && e[3] === 1 && e[4] === 0 && e[5] === 0) {
          return this;
        } else {
          this.cache = null;
          this.queue.push(e);
          return this;
        }
      };
      d.prototype.translate = function (e, t) {
        if (e !== 0 || t !== 0) {
          this.cache = null;
          this.queue.push([1, 0, 0, 1, e, t]);
        }
        return this;
      };
      d.prototype.scale = function (e, t) {
        if (e !== 1 || t !== 1) {
          this.cache = null;
          this.queue.push([e, 0, 0, t, 0, 0]);
        }
        return this;
      };
      d.prototype.rotate = function (e, t, n) {
        var r;
        var i;
        var a;
        if (e !== 0) {
          this.translate(t, n);
          r = e * Math.PI / 180;
          i = Math.cos(r);
          a = Math.sin(r);
          this.queue.push([i, a, -a, i, 0, 0]);
          this.cache = null;
          this.translate(-t, -n);
        }
        return this;
      };
      d.prototype.skewX = function (e) {
        if (e !== 0) {
          this.cache = null;
          this.queue.push([1, 0, Math.tan(e * Math.PI / 180), 1, 0, 0]);
        }
        return this;
      };
      d.prototype.skewY = function (e) {
        if (e !== 0) {
          this.cache = null;
          this.queue.push([1, Math.tan(e * Math.PI / 180), 0, 1, 0, 0]);
        }
        return this;
      };
      d.prototype.toArray = function () {
        var e = this;
        if (this.cache) {
          return this.cache;
        }
        if (!this.queue.length) {
          this.cache = [1, 0, 0, 1, 0, 0];
          return this.cache;
        }
        this.cache = this.queue[0];
        if (this.queue.length === 1) {
          return this.cache;
        }
        for (var t = 1; t < this.queue.length; t++) {
          e.cache = u(e.cache, e.queue[t]);
        }
        return this.cache;
      };
      d.prototype.calc = function (e, t, n) {
        var r;
        if (this.queue.length) {
          this.cache ||= this.toArray();
          r = this.cache;
          return [e * r[0] + t * r[2] + (n ? 0 : r[4]), e * r[1] + t * r[3] + (n ? 0 : r[5])];
        } else {
          return [e, t];
        }
      };
      var bt = d;
      var xt = {
        matrix: true,
        scale: true,
        rotate: true,
        translate: true,
        skewX: true,
        skewY: true
      };
      var St = /\s*(matrix|translate|scale|rotate|skewX|skewY)\s*\(\s*(.+?)\s*\)[\s,]*/;
      var Ct = /[\s,]+/;
      function wt(e) {
        var t;
        var n;
        var r = new bt();
        e.split(St).forEach(function (e) {
          if (e.length) {
            if (xt[e] !== undefined) {
              t = e;
              return;
            }
            n = e.split(Ct).map(function (e) {
              return +e || 0;
            });
            switch (t) {
              case `matrix`:
                if (n.length === 6) {
                  r.matrix(n);
                }
                return;
              case `scale`:
                if (n.length === 1) {
                  r.scale(n[0], n[0]);
                } else if (n.length === 2) {
                  r.scale(n[0], n[1]);
                }
                return;
              case `rotate`:
                if (n.length === 1) {
                  r.rotate(n[0], 0, 0);
                } else if (n.length === 3) {
                  r.rotate(n[0], n[1], n[2]);
                }
                return;
              case `translate`:
                if (n.length === 1) {
                  r.translate(n[0], 0);
                } else if (n.length === 2) {
                  r.translate(n[0], n[1]);
                }
                return;
              case `skewX`:
                if (n.length === 1) {
                  r.skewX(n[0]);
                }
                return;
              case `skewY`:
                if (n.length === 1) {
                  r.skewY(n[0]);
                }
                return;
            }
          }
        });
        return r;
      }
      var Tt = Math.PI * 2;
      function Et(e, t, n, r, i, a, o, s, c) {
        var l = Math.sin(c * Tt / 360);
        var u = Math.cos(c * Tt / 360);
        var d = u * (e - n) / 2 + l * (t - r) / 2;
        var f = -l * (e - n) / 2 + u * (t - r) / 2;
        if (d === 0 && f === 0 || o === 0 || s === 0) {
          return [];
        }
        o = Math.abs(o);
        s = Math.abs(s);
        var h = d * d / (o * o) + f * f / (s * s);
        if (h > 1) {
          o *= Math.sqrt(h);
          s *= Math.sqrt(h);
        }
        var g = p(e, t, n, r, i, a, o, s, l, u);
        var _ = [];
        var v = g[2];
        var y = g[3];
        var b = Math.max(Math.ceil(Math.abs(y) / (Tt / 4)), 1);
        y /= b;
        for (var x = 0; x < b; x++) {
          _.push(m(v, y));
          v += y;
        }
        return _.map(function (e) {
          for (var t = 0; t < e.length; t += 2) {
            var n = e[t + 0];
            var r = e[t + 1];
            n *= o;
            r *= s;
            var i = u * n - l * r;
            var a = l * n + u * r;
            e[t + 0] = i + g[0];
            e[t + 1] = a + g[1];
          }
          return e;
        });
      }
      var Dt = Math.PI / 180;
      h.prototype.transform = function (e) {
        var t = Math.cos(this.ax * Dt);
        var n = Math.sin(this.ax * Dt);
        var r = [this.rx * (e[0] * t + e[2] * n), this.rx * (e[1] * t + e[3] * n), this.ry * (-e[0] * n + e[2] * t), this.ry * (-e[1] * n + e[3] * t)];
        var i = r[0] * r[0] + r[2] * r[2];
        var a = r[1] * r[1] + r[3] * r[3];
        var o = ((r[0] - r[3]) * (r[0] - r[3]) + (r[2] + r[1]) * (r[2] + r[1])) * ((r[0] + r[3]) * (r[0] + r[3]) + (r[2] - r[1]) * (r[2] - r[1]));
        var s = (i + a) / 2;
        if (o < s * 1e-10) {
          this.rx = this.ry = Math.sqrt(s);
          this.ax = 0;
          return this;
        }
        var c = r[0] * r[1] + r[2] * r[3];
        o = Math.sqrt(o);
        var l = s + o / 2;
        var u = s - o / 2;
        this.ax = Math.abs(c) < 1e-10 && Math.abs(l - a) < 1e-10 ? 90 : Math.atan(Math.abs(c) > Math.abs(l - a) ? (l - i) / c : c / (l - a)) * 180 / Math.PI;
        if (this.ax >= 0) {
          this.rx = Math.sqrt(l);
          this.ry = Math.sqrt(u);
        } else {
          this.ax += 90;
          this.rx = Math.sqrt(u);
          this.ry = Math.sqrt(l);
        }
        return this;
      };
      h.prototype.isDegenerate = function () {
        return this.rx < this.ry * 1e-10 || this.ry < this.rx * 1e-10;
      };
      var Ot = h;
      g.prototype.__matrix = function (e) {
        var t;
        var n = this;
        if (e.queue.length) {
          this.iterate(function (r, i, a, o) {
            var s;
            var c;
            var l;
            var u;
            switch (r[0]) {
              case `v`:
                s = e.calc(0, r[1], true);
                c = s[0] === 0 ? [`v`, s[1]] : [`l`, s[0], s[1]];
                break;
              case `V`:
                s = e.calc(a, r[1], false);
                c = s[0] === e.calc(a, o, false)[0] ? [`V`, s[1]] : [`L`, s[0], s[1]];
                break;
              case `h`:
                s = e.calc(r[1], 0, true);
                c = s[1] === 0 ? [`h`, s[0]] : [`l`, s[0], s[1]];
                break;
              case `H`:
                s = e.calc(r[1], o, false);
                c = s[1] === e.calc(a, o, false)[1] ? [`H`, s[0]] : [`L`, s[0], s[1]];
                break;
              case `a`:
              case `A`:
                var d = e.toArray();
                var f = Ot(r[1], r[2], r[3]).transform(d);
                if (d[0] * d[3] - d[1] * d[2] < 0) {
                  r[5] = r[5] ? `0` : `1`;
                }
                s = e.calc(r[6], r[7], r[0] === `a`);
                if (r[0] === `A` && r[6] === a && r[7] === o || r[0] === `a` && r[6] === 0 && r[7] === 0) {
                  c = [r[0] === `a` ? `l` : `L`, s[0], s[1]];
                  break;
                }
                c = f.isDegenerate() ? [r[0] === `a` ? `l` : `L`, s[0], s[1]] : [r[0], f.rx, f.ry, f.ax, r[4], r[5], s[0], s[1]];
                break;
              case `m`:
                u = i > 0;
                s = e.calc(r[1], r[2], u);
                c = [`m`, s[0], s[1]];
                break;
              default:
                l = r[0];
                c = [l];
                u = l.toLowerCase() === l;
                t = 1;
                for (; t < r.length; t += 2) {
                  s = e.calc(r[t], r[t + 1], u);
                  c.push(s[0], s[1]);
                }
            }
            n.segments[i] = c;
          }, true);
        }
      };
      g.prototype.__evaluateStack = function () {
        var e;
        var t;
        var n = this;
        if (this.__stack.length) {
          if (this.__stack.length === 1) {
            this.__matrix(this.__stack[0]);
            this.__stack = [];
            return;
          }
          e = bt();
          t = this.__stack.length;
          while (--t >= 0) {
            e.matrix(n.__stack[t].toArray());
          }
          this.__matrix(e);
          this.__stack = [];
        }
      };
      g.prototype.toString = function () {
        var e;
        var t;
        var n = this;
        var r = [];
        this.__evaluateStack();
        for (var i = 0; i < this.segments.length; i++) {
          t = n.segments[i][0];
          e = i > 0 && t !== `m` && t !== `M` && t === n.segments[i - 1][0];
          r = r.concat(e ? n.segments[i].slice(1) : n.segments[i]);
        }
        return r.join(` `).replace(/ ?([achlmqrstvz]) ?/gi, `$1`).replace(/ \-/g, `-`).replace(/zm/g, `z m`);
      };
      g.prototype.translate = function (e, t) {
        this.__stack.push(bt().translate(e, t || 0));
        return this;
      };
      g.prototype.scale = function (e, t) {
        this.__stack.push(bt().scale(e, t || t === 0 ? t : e));
        return this;
      };
      g.prototype.rotate = function (e, t, n) {
        this.__stack.push(bt().rotate(e, t || 0, n || 0));
        return this;
      };
      g.prototype.skewX = function (e) {
        this.__stack.push(bt().skewX(e));
        return this;
      };
      g.prototype.skewY = function (e) {
        this.__stack.push(bt().skewY(e));
        return this;
      };
      g.prototype.matrix = function (e) {
        this.__stack.push(bt().matrix(e));
        return this;
      };
      g.prototype.transform = function (e) {
        if (e.trim()) {
          this.__stack.push(wt(e));
        }
        return this;
      };
      g.prototype.round = function (e) {
        var t;
        var n = 0;
        var r = 0;
        var i = 0;
        var a = 0;
        e ||= 0;
        this.__evaluateStack();
        this.segments.forEach(function (o) {
          var s = o[0].toLowerCase() === o[0];
          switch (o[0]) {
            case `H`:
            case `h`:
              if (s) {
                o[1] += i;
              }
              i = o[1] - o[1].toFixed(e);
              o[1] = +o[1].toFixed(e);
              return;
            case `V`:
            case `v`:
              if (s) {
                o[1] += a;
              }
              a = o[1] - o[1].toFixed(e);
              o[1] = +o[1].toFixed(e);
              return;
            case `Z`:
            case `z`:
              i = n;
              a = r;
              return;
            case `M`:
            case `m`:
              if (s) {
                o[1] += i;
                o[2] += a;
              }
              i = o[1] - o[1].toFixed(e);
              a = o[2] - o[2].toFixed(e);
              n = i;
              r = a;
              o[1] = +o[1].toFixed(e);
              o[2] = +o[2].toFixed(e);
              return;
            case `A`:
            case `a`:
              if (s) {
                o[6] += i;
                o[7] += a;
              }
              i = o[6] - o[6].toFixed(e);
              a = o[7] - o[7].toFixed(e);
              o[1] = +o[1].toFixed(e);
              o[2] = +o[2].toFixed(e);
              o[3] = +o[3].toFixed(e + 2);
              o[6] = +o[6].toFixed(e);
              o[7] = +o[7].toFixed(e);
              return;
            default:
              t = o.length;
              if (s) {
                o[t - 2] += i;
                o[t - 1] += a;
              }
              i = o[t - 2] - o[t - 2].toFixed(e);
              a = o[t - 1] - o[t - 1].toFixed(e);
              o.forEach(function (t, n) {
                if (n) {
                  o[n] = +o[n].toFixed(e);
                }
              });
              return;
          }
        });
        return this;
      };
      g.prototype.iterate = function (e, t) {
        var n;
        var r;
        var i;
        var a = this.segments;
        var o = {};
        var s = false;
        var c = 0;
        var l = 0;
        var u = 0;
        var d = 0;
        if (!t) {
          this.__evaluateStack();
        }
        a.forEach(function (t, n) {
          var r = e(t, n, c, l);
          if (Array.isArray(r)) {
            o[n] = r;
            s = true;
          }
          var i = t[0] === t[0].toLowerCase();
          switch (t[0]) {
            case `m`:
            case `M`:
              c = t[1] + (i ? c : 0);
              l = t[2] + (i ? l : 0);
              u = c;
              d = l;
              return;
            case `h`:
            case `H`:
              c = t[1] + (i ? c : 0);
              return;
            case `v`:
            case `V`:
              l = t[1] + (i ? l : 0);
              return;
            case `z`:
            case `Z`:
              c = u;
              l = d;
              return;
            default:
              c = t[t.length - 2] + (i ? c : 0);
              l = t[t.length - 1] + (i ? l : 0);
          }
        });
        if (!s) {
          return this;
        }
        i = [];
        n = 0;
        for (; n < a.length; n++) {
          if (o[n] !== undefined) {
            for (r = 0; r < o[n].length; r++) {
              i.push(o[n][r]);
            }
          } else {
            i.push(a[n]);
          }
        }
        this.segments = i;
        return this;
      };
      g.prototype.abs = function () {
        this.iterate(function (e, t, n, r) {
          var i;
          var a = e[0];
          var o = a.toUpperCase();
          if (a !== o) {
            e[0] = o;
            switch (a) {
              case `v`:
                e[1] += r;
                return;
              case `a`:
                e[6] += n;
                e[7] += r;
                return;
              default:
                for (i = 1; i < e.length; i++) {
                  e[i] += i % 2 ? n : r;
                }
            }
          }
        }, true);
        return this;
      };
      g.prototype.rel = function () {
        this.iterate(function (e, t, n, r) {
          var i;
          var a = e[0];
          var o = a.toLowerCase();
          if (a !== o && (t !== 0 || a !== `M`)) {
            e[0] = o;
            switch (a) {
              case `V`:
                e[1] -= r;
                return;
              case `A`:
                e[6] -= n;
                e[7] -= r;
                return;
              default:
                for (i = 1; i < e.length; i++) {
                  e[i] -= i % 2 ? n : r;
                }
            }
          }
        }, true);
        return this;
      };
      g.prototype.unarc = function () {
        this.iterate(function (e, t, n, r) {
          var i;
          var a;
          var o;
          var s = [];
          var c = e[0];
          if (c !== `A` && c !== `a`) {
            return null;
          } else {
            if (c === `a`) {
              a = n + e[6];
              o = r + e[7];
            } else {
              a = e[6];
              o = e[7];
            }
            i = Et(n, r, a, o, e[4], e[5], e[1], e[2], e[3]);
            if (i.length === 0) {
              return [[e[0] === `a` ? `l` : `L`, e[6], e[7]]];
            } else {
              i.forEach(function (e) {
                s.push([`C`, e[2], e[3], e[4], e[5], e[6], e[7]]);
              });
              return s;
            }
          }
        });
        return this;
      };
      g.prototype.unshort = function () {
        var e;
        var t;
        var n;
        var r;
        var i;
        var a = this.segments;
        this.iterate(function (o, s, c, l) {
          var u;
          var d = o[0];
          var f = d.toUpperCase();
          if (s) {
            if (f === `T`) {
              u = d === `t`;
              n = a[s - 1];
              if (n[0] === `Q`) {
                e = n[1] - c;
                t = n[2] - l;
              } else if (n[0] === `q`) {
                e = n[1] - n[3];
                t = n[2] - n[4];
              } else {
                e = 0;
                t = 0;
              }
              r = -e;
              i = -t;
              if (!u) {
                r += c;
                i += l;
              }
              a[s] = [u ? `q` : `Q`, r, i, o[1], o[2]];
            } else if (f === `S`) {
              u = d === `s`;
              n = a[s - 1];
              if (n[0] === `C`) {
                e = n[3] - c;
                t = n[4] - l;
              } else if (n[0] === `c`) {
                e = n[3] - n[5];
                t = n[4] - n[6];
              } else {
                e = 0;
                t = 0;
              }
              r = -e;
              i = -t;
              if (!u) {
                r += c;
                i += l;
              }
              a[s] = [u ? `c` : `C`, r, i, o[1], o[2], o[3], o[4]];
            }
          }
        });
        return this;
      };
      var kt = g;
      var At = {
        a: 7,
        c: 6,
        h: 1,
        l: 2,
        m: 2,
        q: 4,
        s: 4,
        t: 2,
        v: 1,
        z: 0
      };
      var jt = /([astvzqmhlc])([^astvzqmhlc]*)/gi;
      function Mt(e) {
        var t = [];
        e.replace(jt, function (e, n, r) {
          var i = n.toLowerCase();
          r = _(r);
          if (i === `m` && r.length > 2) {
            t.push([n].concat(r.splice(0, 2)));
            i = `l`;
            n = n === `m` ? `l` : `L`;
          }
          while (r.length >= 0) {
            if (r.length === At[i]) {
              r.unshift(n);
              return t.push(r);
            }
            if (r.length < At[i]) {
              throw Error(`malformed path data`);
            }
            t.push([n].concat(r.splice(0, At[i])));
          }
        });
        return t;
      }
      var Nt = /-?[0-9]*\.?[0-9]+(?:e[-+]?\d+)?/gi;
      function Pt(e, t, n, r, i, a, o, s) {
        return new v(e, t, n, r, i, a, o, s);
      }
      v.prototype = {
        constructor: v,
        init: function () {
          this.length = this.getArcLength([this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y]);
        },
        getTotalLength: function () {
          return this.length;
        },
        getPointAtLength: function (e) {
          var t = x(e, this.length, this.getArcLength, [this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y]);
          return this.getPoint([this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y], t);
        },
        getTangentAtLength: function (e) {
          var t = x(e, this.length, this.getArcLength, [this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y]);
          var n = this.getDerivative([this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y], t);
          var r = Math.sqrt(n.x * n.x + n.y * n.y);
          if (r > 0) {
            return {
              x: n.x / r,
              y: n.y / r
            };
          } else {
            return {
              x: 0,
              y: 0
            };
          }
        },
        getPropertiesAtLength: function (e) {
          var t;
          var n = x(e, this.length, this.getArcLength, [this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y]);
          var r = this.getDerivative([this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y], n);
          var i = Math.sqrt(r.x * r.x + r.y * r.y);
          t = i > 0 ? {
            x: r.x / i,
            y: r.y / i
          } : {
            x: 0,
            y: 0
          };
          var a = this.getPoint([this.a.x, this.b.x, this.c.x, this.d.x], [this.a.y, this.b.y, this.c.y, this.d.y], n);
          return {
            x: a.x,
            y: a.y,
            tangentX: t.x,
            tangentY: t.y
          };
        }
      };
      var Ft = [[], [], [-0.5773502691896257, 0.5773502691896257], [0, -0.7745966692414834, 0.7745966692414834], [-0.33998104358485626, 0.33998104358485626, -0.8611363115940526, 0.8611363115940526], [0, -0.5384693101056831, 0.5384693101056831, -0.906179845938664, 0.906179845938664], [0.6612093864662645, -0.6612093864662645, -0.2386191860831969, 0.2386191860831969, -0.932469514203152, 0.932469514203152], [0, 0.4058451513773972, -0.4058451513773972, -0.7415311855993945, 0.7415311855993945, -0.9491079123427585, 0.9491079123427585], [-0.1834346424956498, 0.1834346424956498, -0.525532409916329, 0.525532409916329, -0.7966664774136267, 0.7966664774136267, -0.9602898564975363, 0.9602898564975363], [0, -0.8360311073266358, 0.8360311073266358, -0.9681602395076261, 0.9681602395076261, -0.3242534234038089, 0.3242534234038089, -0.6133714327005904, 0.6133714327005904], [-0.14887433898163122, 0.14887433898163122, -0.4333953941292472, 0.4333953941292472, -0.6794095682990244, 0.6794095682990244, -0.8650633666889845, 0.8650633666889845, -0.9739065285171717, 0.9739065285171717], [0, -0.26954315595234496, 0.26954315595234496, -0.5190961292068118, 0.5190961292068118, -0.7301520055740494, 0.7301520055740494, -0.8870625997680953, 0.8870625997680953, -0.978228658146057, 0.978228658146057], [-0.1252334085114689, 0.1252334085114689, -0.3678314989981802, 0.3678314989981802, -0.5873179542866175, 0.5873179542866175, -0.7699026741943047, 0.7699026741943047, -0.9041172563704749, 0.9041172563704749, -0.9815606342467192, 0.9815606342467192], [0, -0.2304583159551348, 0.2304583159551348, -0.44849275103644687, 0.44849275103644687, -0.6423493394403402, 0.6423493394403402, -0.8015780907333099, 0.8015780907333099, -0.9175983992229779, 0.9175983992229779, -0.9841830547185881, 0.9841830547185881], [-0.10805494870734367, 0.10805494870734367, -0.31911236892788974, 0.31911236892788974, -0.5152486363581541, 0.5152486363581541, -0.6872929048116855, 0.6872929048116855, -0.827201315069765, 0.827201315069765, -0.9284348836635735, 0.9284348836635735, -0.9862838086968123, 0.9862838086968123], [0, -0.20119409399743451, 0.20119409399743451, -0.3941513470775634, 0.3941513470775634, -0.5709721726085388, 0.5709721726085388, -0.7244177313601701, 0.7244177313601701, -0.8482065834104272, 0.8482065834104272, -0.937273392400706, 0.937273392400706, -0.9879925180204854, 0.9879925180204854], [-0.09501250983763744, 0.09501250983763744, -0.2816035507792589, 0.2816035507792589, -0.45801677765722737, 0.45801677765722737, -0.6178762444026438, 0.6178762444026438, -0.755404408355003, 0.755404408355003, -0.8656312023878318, 0.8656312023878318, -0.9445750230732326, 0.9445750230732326, -0.9894009349916499, 0.9894009349916499], [0, -0.17848418149584785, 0.17848418149584785, -0.3512317634538763, 0.3512317634538763, -0.5126905370864769, 0.5126905370864769, -0.6576711592166907, 0.6576711592166907, -0.7815140038968014, 0.7815140038968014, -0.8802391537269859, 0.8802391537269859, -0.9506755217687678, 0.9506755217687678, -0.9905754753144174, 0.9905754753144174], [-0.0847750130417353, 0.0847750130417353, -0.2518862256915055, 0.2518862256915055, -0.41175116146284263, 0.41175116146284263, -0.5597708310739475, 0.5597708310739475, -0.6916870430603532, 0.6916870430603532, -0.8037049589725231, 0.8037049589725231, -0.8926024664975557, 0.8926024664975557, -0.9558239495713977, 0.9558239495713977, -0.9915651684209309, 0.9915651684209309], [0, -0.16035864564022537, 0.16035864564022537, -0.31656409996362983, 0.31656409996362983, -0.46457074137596094, 0.46457074137596094, -0.600545304661681, 0.600545304661681, -0.7209661773352294, 0.7209661773352294, -0.8227146565371428, 0.8227146565371428, -0.9031559036148179, 0.9031559036148179, -0.96020815213483, 0.96020815213483, -0.9924068438435844, 0.9924068438435844], [-0.07652652113349734, 0.07652652113349734, -0.22778585114164507, 0.22778585114164507, -0.37370608871541955, 0.37370608871541955, -0.5108670019508271, 0.5108670019508271, -0.636053680726515, 0.636053680726515, -0.7463319064601508, 0.7463319064601508, -0.8391169718222188, 0.8391169718222188, -0.912234428251326, 0.912234428251326, -0.9639719272779138, 0.9639719272779138, -0.9931285991850949, 0.9931285991850949], [0, -0.1455618541608951, 0.1455618541608951, -0.2880213168024011, 0.2880213168024011, -0.4243421202074388, 0.4243421202074388, -0.5516188358872198, 0.5516188358872198, -0.6671388041974123, 0.6671388041974123, -0.7684399634756779, 0.7684399634756779, -0.8533633645833173, 0.8533633645833173, -0.9200993341504008, 0.9200993341504008, -0.9672268385663063, 0.9672268385663063, -0.9937521706203895, 0.9937521706203895], [-0.06973927331972223, 0.06973927331972223, -0.20786042668822127, 0.20786042668822127, -0.34193582089208424, 0.34193582089208424, -0.469355837986757, 0.469355837986757, -0.5876404035069116, 0.5876404035069116, -0.6944872631866827, 0.6944872631866827, -0.7878168059792081, 0.7878168059792081, -0.8658125777203002, 0.8658125777203002, -0.926956772187174, 0.926956772187174, -0.9700604978354287, 0.9700604978354287, -0.9942945854823992, 0.9942945854823992], [0, -0.1332568242984661, 0.1332568242984661, -0.26413568097034495, 0.26413568097034495, -0.3903010380302908, 0.3903010380302908, -0.5095014778460075, 0.5095014778460075, -0.6196098757636461, 0.6196098757636461, -0.7186613631319502, 0.7186613631319502, -0.8048884016188399, 0.8048884016188399, -0.8767523582704416, 0.8767523582704416, -0.9329710868260161, 0.9329710868260161, -0.9725424712181152, 0.9725424712181152, -0.9947693349975522, 0.9947693349975522], [-0.06405689286260563, 0.06405689286260563, -0.1911188674736163, 0.1911188674736163, -0.3150426796961634, 0.3150426796961634, -0.4337935076260451, 0.4337935076260451, -0.5454214713888396, 0.5454214713888396, -0.6480936519369755, 0.6480936519369755, -0.7401241915785544, 0.7401241915785544, -0.820001985973903, 0.820001985973903, -0.8864155270044011, 0.8864155270044011, -0.9382745520027328, 0.9382745520027328, -0.9747285559713095, 0.9747285559713095, -0.9951872199970213, 0.9951872199970213]];
      var It = [[], [], [1, 1], [0.8888888888888888, 0.5555555555555556, 0.5555555555555556], [0.6521451548625461, 0.6521451548625461, 0.34785484513745385, 0.34785484513745385], [0.5688888888888889, 0.47862867049936647, 0.47862867049936647, 0.23692688505618908, 0.23692688505618908], [0.3607615730481386, 0.3607615730481386, 0.46791393457269104, 0.46791393457269104, 0.17132449237917036, 0.17132449237917036], [0.4179591836734694, 0.3818300505051189, 0.3818300505051189, 0.27970539148927664, 0.27970539148927664, 0.1294849661688697, 0.1294849661688697], [0.362683783378362, 0.362683783378362, 0.31370664587788727, 0.31370664587788727, 0.22238103445337448, 0.22238103445337448, 0.10122853629037626, 0.10122853629037626], [0.3302393550012598, 0.1806481606948574, 0.1806481606948574, 0.08127438836157441, 0.08127438836157441, 0.31234707704000286, 0.31234707704000286, 0.26061069640293544, 0.26061069640293544], [0.29552422471475287, 0.29552422471475287, 0.26926671930999635, 0.26926671930999635, 0.21908636251598204, 0.21908636251598204, 0.1494513491505806, 0.1494513491505806, 0.06667134430868814, 0.06667134430868814], [0.2729250867779006, 0.26280454451024665, 0.26280454451024665, 0.23319376459199048, 0.23319376459199048, 0.18629021092773426, 0.18629021092773426, 0.1255803694649046, 0.1255803694649046, 0.05566856711617366, 0.05566856711617366], [0.24914704581340277, 0.24914704581340277, 0.2334925365383548, 0.2334925365383548, 0.20316742672306592, 0.20316742672306592, 0.16007832854334622, 0.16007832854334622, 0.10693932599531843, 0.10693932599531843, 0.04717533638651183, 0.04717533638651183], [0.2325515532308739, 0.22628318026289723, 0.22628318026289723, 0.2078160475368885, 0.2078160475368885, 0.17814598076194574, 0.17814598076194574, 0.13887351021978725, 0.13887351021978725, 0.09212149983772845, 0.09212149983772845, 0.04048400476531588, 0.04048400476531588], [0.2152638534631578, 0.2152638534631578, 0.2051984637212956, 0.2051984637212956, 0.18553839747793782, 0.18553839747793782, 0.15720316715819355, 0.15720316715819355, 0.12151857068790319, 0.12151857068790319, 0.08015808715976021, 0.08015808715976021, 0.03511946033175186, 0.03511946033175186], [0.2025782419255613, 0.19843148532711158, 0.19843148532711158, 0.1861610000155622, 0.1861610000155622, 0.16626920581699392, 0.16626920581699392, 0.13957067792615432, 0.13957067792615432, 0.10715922046717194, 0.10715922046717194, 0.07036604748810812, 0.07036604748810812, 0.03075324199611727, 0.03075324199611727], [0.1894506104550685, 0.1894506104550685, 0.18260341504492358, 0.18260341504492358, 0.16915651939500254, 0.16915651939500254, 0.14959598881657674, 0.14959598881657674, 0.12462897125553388, 0.12462897125553388, 0.09515851168249279, 0.09515851168249279, 0.062253523938647894, 0.062253523938647894, 0.027152459411754096, 0.027152459411754096], [0.17944647035620653, 0.17656270536699264, 0.17656270536699264, 0.16800410215645004, 0.16800410215645004, 0.15404576107681028, 0.15404576107681028, 0.13513636846852548, 0.13513636846852548, 0.11188384719340397, 0.11188384719340397, 0.08503614831717918, 0.08503614831717918, 0.0554595293739872, 0.0554595293739872, 0.02414830286854793, 0.02414830286854793], [0.1691423829631436, 0.1691423829631436, 0.16427648374583273, 0.16427648374583273, 0.15468467512626524, 0.15468467512626524, 0.14064291467065065, 0.14064291467065065, 0.12255520671147846, 0.12255520671147846, 0.10094204410628717, 0.10094204410628717, 0.07642573025488905, 0.07642573025488905, 0.0497145488949698, 0.0497145488949698, 0.02161601352648331, 0.02161601352648331], [0.1610544498487837, 0.15896884339395434, 0.15896884339395434, 0.15276604206585967, 0.15276604206585967, 0.1426067021736066, 0.1426067021736066, 0.12875396253933621, 0.12875396253933621, 0.11156664554733399, 0.11156664554733399, 0.09149002162245, 0.09149002162245, 0.06904454273764123, 0.06904454273764123, 0.0448142267656996, 0.0448142267656996, 0.019461788229726478, 0.019461788229726478], [0.15275338713072584, 0.15275338713072584, 0.14917298647260374, 0.14917298647260374, 0.14209610931838204, 0.14209610931838204, 0.13168863844917664, 0.13168863844917664, 0.11819453196151841, 0.11819453196151841, 0.10193011981724044, 0.10193011981724044, 0.08327674157670475, 0.08327674157670475, 0.06267204833410907, 0.06267204833410907, 0.04060142980038694, 0.04060142980038694, 0.017614007139152118, 0.017614007139152118], [0.14608113364969041, 0.14452440398997005, 0.14452440398997005, 0.13988739479107315, 0.13988739479107315, 0.13226893863333747, 0.13226893863333747, 0.12183141605372853, 0.12183141605372853, 0.10879729916714838, 0.10879729916714838, 0.09344442345603386, 0.09344442345603386, 0.0761001136283793, 0.0761001136283793, 0.057134425426857205, 0.057134425426857205, 0.036953789770852494, 0.036953789770852494, 0.016017228257774335, 0.016017228257774335], [0.13925187285563198, 0.13925187285563198, 0.13654149834601517, 0.13654149834601517, 0.13117350478706238, 0.13117350478706238, 0.12325237681051242, 0.12325237681051242, 0.11293229608053922, 0.11293229608053922, 0.10041414444288096, 0.10041414444288096, 0.08594160621706773, 0.08594160621706773, 0.06979646842452049, 0.06979646842452049, 0.052293335152683286, 0.052293335152683286, 0.03377490158481415, 0.03377490158481415, 0.0146279952982722, 0.0146279952982722], [0.13365457218610619, 0.1324620394046966, 0.1324620394046966, 0.12890572218808216, 0.12890572218808216, 0.12304908430672953, 0.12304908430672953, 0.11499664022241136, 0.11499664022241136, 0.10489209146454141, 0.10489209146454141, 0.09291576606003515, 0.09291576606003515, 0.07928141177671895, 0.07928141177671895, 0.06423242140852585, 0.06423242140852585, 0.04803767173108467, 0.04803767173108467, 0.030988005856979445, 0.030988005856979445, 0.013411859487141771, 0.013411859487141771], [0.12793819534675216, 0.12793819534675216, 0.1258374563468283, 0.1258374563468283, 0.12167047292780339, 0.12167047292780339, 0.1155056680537256, 0.1155056680537256, 0.10744427011596563, 0.10744427011596563, 0.09761865210411388, 0.09761865210411388, 0.08619016153195327, 0.08619016153195327, 0.0733464814110803, 0.0733464814110803, 0.05929858491543678, 0.05929858491543678, 0.04427743881741981, 0.04427743881741981, 0.028531388628933663, 0.028531388628933663, 0.0123412297999872, 0.0123412297999872]];
      var Lt = [[1], [1, 1], [1, 2, 1], [1, 3, 3, 1]];
      var Rt = Math.PI * 2;
      function zt(e, t, n, r, i, a, o, s, c) {
        var l = Math.sin(i * Rt / 360);
        var u = Math.cos(i * Rt / 360);
        var d = u * (e - s) / 2 + l * (t - c) / 2;
        var f = -l * (e - s) / 2 + u * (t - c) / 2;
        if (d === 0 && f === 0 || n === 0 || r === 0) {
          return [];
        }
        n = Math.abs(n);
        r = Math.abs(r);
        var p = d * d / (n * n) + f * f / (r * r);
        if (p > 1) {
          n *= Math.sqrt(p);
          r *= Math.sqrt(p);
        }
        var m = A(e, t, s, c, a, o, n, r, l, u);
        var h = [];
        var g = m[2];
        var _ = m[3];
        var v = Math.max(Math.ceil(Math.abs(_) / (Rt / 4)), 1);
        _ /= v;
        for (var y = 0; y < v; y++) {
          h.push(j(g, _));
          g += _;
        }
        return h.map(function (e) {
          for (var t = 0; t < e.length; t += 2) {
            var i = e[t + 0];
            var a = e[t + 1];
            i *= n;
            a *= r;
            var o = u * i - l * a;
            var s = l * i + u * a;
            e[t + 0] = o + m[0];
            e[t + 1] = s + m[1];
          }
          return e;
        });
      }
      function Bt(e, t, n, r, i, a, o, s, c) {
        return new M(e, t, n, r, i, a, o, s, c);
      }
      M.prototype = {
        constructor: M,
        init: function () {},
        getTotalLength: function () {
          return this.length;
        },
        getPointAtLength: function (e) {
          var t = this;
          if (e < 0) {
            e = 0;
          } else if (e > this.length) {
            e = this.length;
          }
          for (var n = this.partialLengths.length - 1; this.partialLengths[n] >= e && this.partialLengths[n] > 0;) {
            n--;
          }
          if (n < this.partialLengths.length - 1) {
            n++;
          }
          var r = 0;
          for (var i = 0; i < n; i++) {
            r += t.partialLengths[i];
          }
          return this.curves[n].getPointAtLength(e - r);
        },
        getTangentAtLength: function (e) {
          var t = this;
          if (e < 0) {
            e = 0;
          } else if (e > this.length) {
            e = this.length;
          }
          for (var n = this.partialLengths.length - 1; this.partialLengths[n] >= e && this.partialLengths[n] > 0;) {
            n--;
          }
          if (n < this.partialLengths.length - 1) {
            n++;
          }
          var r = 0;
          for (var i = 0; i < n; i++) {
            r += t.partialLengths[i];
          }
          return this.curves[n].getTangentAtLength(e - r);
        },
        getPropertiesAtLength: function (e) {
          var t = this.getTangentAtLength(e);
          var n = this.getPointAtLength(e);
          return {
            x: n.x,
            y: n.y,
            tangentX: t.x,
            tangentY: t.y
          };
        }
      };
      function Vt(e, t, n, r) {
        return new N(e, t, n, r);
      }
      N.prototype.getTotalLength = function () {
        return Math.sqrt((this.x0 - this.x1) ** 2 + (this.y0 - this.y1) ** 2);
      };
      N.prototype.getPointAtLength = function (e) {
        var t = e / Math.sqrt((this.x0 - this.x1) ** 2 + (this.y0 - this.y1) ** 2);
        var n = (this.x1 - this.x0) * t;
        var r = (this.y1 - this.y0) * t;
        return {
          x: this.x0 + n,
          y: this.y0 + r
        };
      };
      N.prototype.getTangentAtLength = function () {
        var e = Math.sqrt((this.x1 - this.x0) * (this.x1 - this.x0) + (this.y1 - this.y0) * (this.y1 - this.y0));
        return {
          x: (this.x1 - this.x0) / e,
          y: (this.y1 - this.y0) / e
        };
      };
      N.prototype.getPropertiesAtLength = function (e) {
        var t = this.getPointAtLength(e);
        var n = this.getTangentAtLength();
        return {
          x: t.x,
          y: t.y,
          tangentX: n.x,
          tangentY: n.y
        };
      };
      function Ht(e) {
        function t(e) {
          if (!e) {
            return null;
          }
          var a;
          for (var o = Mt(e), s = [0, 0], c = [0, 0], l = 0; l < o.length; l++) {
            if (o[l][0] === `M`) {
              s = [o[l][1], o[l][2]];
              i.push(null);
            } else if (o[l][0] === `m`) {
              s = [o[l][1] + s[0], o[l][2] + s[1]];
              i.push(null);
            } else if (o[l][0] === `L`) {
              n += Math.sqrt((s[0] - o[l][1]) ** 2 + (s[1] - o[l][2]) ** 2);
              i.push(new Vt(s[0], o[l][1], s[1], o[l][2]));
              s = [o[l][1], o[l][2]];
            } else if (o[l][0] === `l`) {
              n += Math.sqrt(o[l][1] ** 2 + o[l][2] ** 2);
              i.push(new Vt(s[0], o[l][1] + s[0], s[1], o[l][2] + s[1]));
              s = [o[l][1] + s[0], o[l][2] + s[1]];
            } else if (o[l][0] === `H`) {
              n += Math.abs(s[0] - o[l][1]);
              i.push(new Vt(s[0], o[l][1], s[1], s[1]));
              s[0] = o[l][1];
            } else if (o[l][0] === `h`) {
              n += Math.abs(o[l][1]);
              i.push(new Vt(s[0], s[0] + o[l][1], s[1], s[1]));
              s[0] = o[l][1] + s[0];
            } else if (o[l][0] === `V`) {
              n += Math.abs(s[1] - o[l][1]);
              i.push(new Vt(s[0], s[0], s[1], o[l][1]));
              s[1] = o[l][1];
            } else if (o[l][0] === `v`) {
              n += Math.abs(o[l][1]);
              i.push(new Vt(s[0], s[0], s[1], s[1] + o[l][1]));
              s[1] = o[l][1] + s[1];
            } else if (o[l][0] === `z` || o[l][0] === `Z`) {
              n += Math.sqrt((o[0][1] - s[0]) ** 2 + (o[0][2] - s[1]) ** 2);
              i.push(new Vt(s[0], o[0][1], s[1], o[0][2]));
              s = [o[0][1], o[0][2]];
            } else if (o[l][0] === `C`) {
              a = new Pt(s[0], s[1], o[l][1], o[l][2], o[l][3], o[l][4], o[l][5], o[l][6]);
              n += a.getTotalLength();
              s = [o[l][5], o[l][6]];
              i.push(a);
            } else if (o[l][0] === `c`) {
              a = new Pt(s[0], s[1], s[0] + o[l][1], s[1] + o[l][2], s[0] + o[l][3], s[1] + o[l][4], s[0] + o[l][5], s[1] + o[l][6]);
              n += a.getTotalLength();
              s = [o[l][5] + s[0], o[l][6] + s[1]];
              i.push(a);
            } else if (o[l][0] === `S`) {
              a = l > 0 && [`C`, `c`, `S`, `s`].indexOf(o[l - 1][0]) > -1 ? new Pt(s[0], s[1], s[0] * 2 - o[l - 1][o[l - 1].length - 4], s[1] * 2 - o[l - 1][o[l - 1].length - 3], o[l][1], o[l][2], o[l][3], o[l][4]) : new Pt(s[0], s[1], s[0], s[1], o[l][1], o[l][2], o[l][3], o[l][4]);
              n += a.getTotalLength();
              s = [o[l][3], o[l][4]];
              i.push(a);
            } else if (o[l][0] === `s`) {
              a = l > 0 && [`C`, `c`, `S`, `s`].indexOf(o[l - 1][0]) > -1 ? new Pt(s[0], s[1], s[0] + a.d.x - a.c.x, s[1] + a.d.y - a.c.y, s[0] + o[l][1], s[1] + o[l][2], s[0] + o[l][3], s[1] + o[l][4]) : new Pt(s[0], s[1], s[0], s[1], s[0] + o[l][1], s[1] + o[l][2], s[0] + o[l][3], s[1] + o[l][4]);
              n += a.getTotalLength();
              s = [o[l][3] + s[0], o[l][4] + s[1]];
              i.push(a);
            } else if (o[l][0] === `Q`) {
              a = new Pt(s[0], s[1], o[l][1], o[l][2], o[l][3], o[l][4]);
              n += a.getTotalLength();
              i.push(a);
              s = [o[l][3], o[l][4]];
              c = [o[l][1], o[l][2]];
            } else if (o[l][0] === `q`) {
              a = new Pt(s[0], s[1], s[0] + o[l][1], s[1] + o[l][2], s[0] + o[l][3], s[1] + o[l][4]);
              n += a.getTotalLength();
              c = [s[0] + o[l][1], s[1] + o[l][2]];
              s = [o[l][3] + s[0], o[l][4] + s[1]];
              i.push(a);
            } else if (o[l][0] === `T`) {
              a = l > 0 && [`Q`, `q`, `T`, `t`].indexOf(o[l - 1][0]) > -1 ? new Pt(s[0], s[1], s[0] * 2 - c[0], s[1] * 2 - c[1], o[l][1], o[l][2]) : new Vt(s[0], o[l][1], s[1], o[l][2]);
              i.push(a);
              n += a.getTotalLength();
              c = [s[0] * 2 - c[0], s[1] * 2 - c[1]];
              s = [o[l][1], o[l][2]];
            } else if (o[l][0] === `t`) {
              a = l > 0 && [`Q`, `q`, `T`, `t`].indexOf(o[l - 1][0]) > -1 ? new Pt(s[0], s[1], s[0] * 2 - c[0], s[1] * 2 - c[1], s[0] + o[l][1], s[1] + o[l][2]) : new Vt(s[0], s[0] + o[l][1], s[1], s[1] + o[l][2]);
              n += a.getTotalLength();
              c = [s[0] * 2 - c[0], s[1] * 2 - c[1]];
              s = [o[l][1] + s[0], o[l][2] + s[0]];
              i.push(a);
            } else if (o[l][0] === `A`) {
              a = new Bt(s[0], s[1], o[l][1], o[l][2], o[l][3], o[l][4], o[l][5], o[l][6], o[l][7]);
              n += a.getTotalLength();
              s = [o[l][6], o[l][7]];
              i.push(a);
            } else if (o[l][0] === `a`) {
              a = new Bt(s[0], s[1], o[l][1], o[l][2], o[l][3], o[l][4], o[l][5], s[0] + o[l][6], s[1] + o[l][7]);
              n += a.getTotalLength();
              s = [s[0] + o[l][6], s[1] + o[l][7]];
              i.push(a);
            }
            r.push(n);
          }
          return t;
        }
        var n = 0;
        var r = [];
        var i = [];
        t.getTotalLength = function () {
          return n;
        };
        t.getPointAtLength = function (e) {
          var t = a(e);
          return i[t.i].getPointAtLength(t.fraction);
        };
        t.getTangentAtLength = function (e) {
          var t = a(e);
          return i[t.i].getTangentAtLength(t.fraction);
        };
        t.getPropertiesAtLength = function (e) {
          var t = a(e);
          return i[t.i].getPropertiesAtLength(t.fraction);
        };
        function a(e) {
          if (e < 0) {
            e = 0;
          } else if (e > n) {
            e = n;
          }
          for (var t = r.length - 1; r[t] >= e && r[t] > 0;) {
            t--;
          }
          t++;
          return {
            fraction: e - r[t - 1],
            i: t
          };
        }
        return t(e);
      }
      var Ut = `All shapes must be supplied as arrays of [x, y] points or an SVG path string (https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d).
  Example valid ways of supplying a shape would be:
  [[0, 0], [10, 0], [10, 10]]
  "M0,0 L10,0 L10,10Z"
  `;
      var Wt = `flubber.all() expects two arrays of equal length as arguments. Each element in both arrays should be an array of [x, y] points or an SVG path string (https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/d).`;
      function Gt(e, t) {
        var n;
        var r;
        var i;
        for (var a = e.length, o = Infinity, s = 0; s < a; s++) {
          (function (i) {
            r = 0;
            t.forEach(function (t, n) {
              var o = P(e[(i + n) % a], t);
              r += o * o;
            });
            if (r < o) {
              o = r;
              n = i;
            }
          })(s);
        }
        if (n) {
          i = e.splice(0, n);
          e.splice.apply(e, [e.length, 0].concat(i));
        }
      }
      function Kt(e, t, n = {}) {
        var r = n.maxSegmentLength;
        if (r === undefined) {
          r = 10;
        }
        var i = n.string;
        if (i === undefined) {
          i = true;
        }
        var a = me(fe(e, r), fe(t, r), i);
        if (!i || typeof e != `string` && typeof t != `string`) {
          return a;
        } else {
          return function (n) {
            if (n < 0.0001 && typeof e == `string`) {
              return e;
            } else if (1 - n < 0.0001 && typeof t == `string`) {
              return t;
            } else {
              return a(n);
            }
          };
        }
      }
      var qt = he;
      he.deviation = function (e, t, n, r) {
        var i = t && t.length;
        var a = i ? t[0] * n : e.length;
        var o = Math.abs(Ue(e, 0, a, n));
        if (i) {
          for (var s = 0, c = t.length; s < c; s++) {
            var l = t[s] * n;
            var u = s < c - 1 ? t[s + 1] * n : e.length;
            o -= Math.abs(Ue(e, l, u, n));
          }
        }
        var d = 0;
        for (s = 0; s < r.length; s += 3) {
          var f = r[s] * n;
          var p = r[s + 1] * n;
          var m = r[s + 2] * n;
          d += Math.abs((e[f] - e[m]) * (e[p + 1] - e[f + 1]) - (e[f] - e[p]) * (e[m + 1] - e[f + 1]));
        }
        if (o === 0 && d === 0) {
          return 0;
        } else {
          return Math.abs((d - o) / o);
        }
      };
      he.flatten = function (e) {
        var t = e[0][0].length;
        var n = {
          vertices: [],
          holes: [],
          dimensions: t
        };
        var r = 0;
        for (var i = 0; i < e.length; i++) {
          for (var a = 0; a < e[i].length; a++) {
            for (var o = 0; o < t; o++) {
              n.vertices.push(e[i][a][o]);
            }
          }
          if (i > 0) {
            r += e[i - 1].length;
            n.holes.push(r);
          }
        }
        return n;
      };
      function Jt(e) {
        return e;
      }
      function Yt(e) {
        if (e == null) {
          return Jt;
        }
        var t;
        var n;
        var r = e.scale[0];
        var i = e.scale[1];
        var a = e.translate[0];
        var o = e.translate[1];
        return function (e, s) {
          if (!s) {
            t = n = 0;
          }
          var c = 2;
          var l = e.length;
          var u = Array(l);
          u[0] = (t += e[0]) * r + a;
          u[1] = (n += e[1]) * i + o;
          while (c < l) {
            u[c] = e[c];
            ++c;
          }
          return u;
        };
      }
      function Xt(e, t) {
        var n;
        for (var r = e.length, i = r - t; i < --r;) {
          n = e[i];
          e[i++] = e[r];
          e[r] = n;
        }
      }
      function Zt(e, t) {
        if (t.type === `GeometryCollection`) {
          return {
            type: `FeatureCollection`,
            features: t.geometries.map(function (t) {
              return We(e, t);
            })
          };
        } else {
          return We(e, t);
        }
      }
      function Qt(e, t) {
        function n(t) {
          var n;
          var r = e.arcs[t < 0 ? ~t : t];
          var i = r[0];
          if (e.transform) {
            n = [0, 0];
            r.forEach(function (e) {
              n[0] += e[0];
              n[1] += e[1];
            });
          } else {
            n = r[r.length - 1];
          }
          if (t < 0) {
            return [n, i];
          } else {
            return [i, n];
          }
        }
        function r(e, t) {
          for (var n in e) {
            var r = e[n];
            delete t[r.start];
            delete r.start;
            delete r.end;
            r.forEach(function (e) {
              i[e < 0 ? ~e : e] = 1;
            });
            s.push(r);
          }
        }
        var i = {};
        var a = {};
        var o = {};
        var s = [];
        var c = -1;
        t.forEach(function (n, r) {
          var i;
          var a = e.arcs[n < 0 ? ~n : n];
          if (a.length < 3 && !a[1][0] && !a[1][1]) {
            i = t[++c];
            t[c] = n;
            t[r] = i;
          }
        });
        t.forEach(function (e) {
          var t;
          var r;
          var i = n(e);
          var s = i[0];
          var c = i[1];
          if (t = o[s]) {
            delete o[t.end];
            t.push(e);
            t.end = c;
            if (r = a[c]) {
              delete a[r.start];
              var l = r === t ? t : t.concat(r);
              a[l.start = t.start] = o[l.end = r.end] = l;
            } else {
              a[t.start] = o[t.end] = t;
            }
          } else if (t = a[c]) {
            delete a[t.start];
            t.unshift(e);
            t.start = s;
            if (r = o[s]) {
              delete o[r.end];
              var u = r === t ? t : r.concat(t);
              a[u.start = r.start] = o[u.end = t.end] = u;
            } else {
              a[t.start] = o[t.end] = t;
            }
          } else {
            t = [e];
            a[t.start = s] = o[t.end = c] = t;
          }
        });
        r(o, a);
        r(a, o);
        t.forEach(function (e) {
          if (!i[e < 0 ? ~e : e]) {
            s.push([e]);
          }
        });
        return s;
      }
      function $t(e, t) {
        for (var n = 0, r = e.length; n < r;) {
          var i = n + r >>> 1;
          if (e[i] < t) {
            n = i + 1;
          } else {
            r = i;
          }
        }
        return n;
      }
      function en(e) {
        function t(e, t) {
          e.forEach(function (e) {
            if (e < 0) {
              e = ~e;
            }
            var n = i[e];
            if (n) {
              n.push(t);
            } else {
              i[e] = [t];
            }
          });
        }
        function n(e, n) {
          e.forEach(function (e) {
            t(e, n);
          });
        }
        function r(e, t) {
          if (e.type === `GeometryCollection`) {
            e.geometries.forEach(function (e) {
              r(e, t);
            });
          } else if (e.type in o) {
            o[e.type](e.arcs, t);
          }
        }
        var i = {};
        var a = e.map(function () {
          return [];
        });
        var o = {
          LineString: t,
          MultiLineString: n,
          Polygon: n,
          MultiPolygon: function (e, t) {
            e.forEach(function (e) {
              n(e, t);
            });
          }
        };
        e.forEach(r);
        for (var s in i) {
          var c = i[s];
          for (var l = c.length, u = 0; u < l; ++u) {
            for (var d = u + 1; d < l; ++d) {
              var f;
              var p = c[u];
              var m = c[d];
              if ((f = a[p])[s = $t(f, m)] !== m) {
                f.splice(s, 0, m);
              }
              if ((f = a[m])[s = $t(f, p)] !== p) {
                f.splice(s, 0, p);
              }
            }
          }
        }
        return a;
      }
      function tn(e, t) {
        if (e < t) {
          return -1;
        } else if (e > t) {
          return 1;
        } else if (e >= t) {
          return 0;
        } else {
          return NaN;
        }
      }
      function nn(e) {
        if (e.length === 1) {
          e = Je(e);
        }
        return {
          left: function (t, n, r, i) {
            r ??= 0;
            i ??= t.length;
            while (r < i) {
              var a = r + i >>> 1;
              if (e(t[a], n) < 0) {
                r = a + 1;
              } else {
                i = a;
              }
            }
            return r;
          },
          right: function (t, n, r, i) {
            r ??= 0;
            i ??= t.length;
            while (r < i) {
              var a = r + i >>> 1;
              if (e(t[a], n) > 0) {
                i = a;
              } else {
                r = a + 1;
              }
            }
            return r;
          }
        };
      }
      nn(tn).right;
      function rn(e, t) {
        return Xe(Ye(Ze(e), e), t);
      }
      function an(e, t) {
        if (e.length > 8) {
          return e.map(function (e, t) {
            return t;
          });
        } else {
          return Qe(e, t, e.map(function (e) {
            return t.map(function (t) {
              return $e(e, t);
            });
          }));
        }
      }
      e.interpolate = Kt;
      e.separate = et;
      e.combine = tt;
      e.interpolateAll = nt;
      e.splitPathString = L;
      e.toPathString = se;
      e.fromCircle = it;
      e.toCircle = at;
      e.fromRect = ot;
      e.toRect = st;
      Object.defineProperty(e, `__esModule`, {
        value: true
      });
    });
  })();
  var qu = {
    x: 187.5,
    y: 742
  };
  var Ju = {
    x: 187.5,
    y: 382
  };
  var Yu = 18;
  var Xu = 100;
  var Zu = 14;
  var Qu = 28;
  var $u = {
    "tab-plus": `/checkin-buttons/home-to-lbs-plus-transition.mp4`,
    other: `/checkin-buttons/other-to-lbs-plus-transition.mp4`
  };
  var ed = [{
    x: 120,
    y: 292,
    size: 64,
    className: `orbit-one`
  }, {
    x: 290,
    y: 292,
    size: 64,
    className: `orbit-one`
  }, {
    x: 79,
    y: 421,
    size: 72,
    className: `orbit-two`
  }, {
    x: 316,
    y: 421,
    size: 70,
    className: `orbit-two`
  }, {
    x: 108,
    y: 548,
    size: 66,
    className: `orbit-three`
  }, {
    x: 268,
    y: 548,
    size: 66,
    className: `orbit-three`
  }, {
    x: 188,
    y: 614,
    size: 62,
    className: `orbit-four`
  }];
  var td = [{
    x: 150,
    y: 338,
    s: 3,
    d: 0
  }, {
    x: 225,
    y: 338,
    s: 2,
    d: 0.7
  }, {
    x: 140,
    y: 395,
    s: 2,
    d: 1.2
  }, {
    x: 236,
    y: 414,
    s: 4,
    d: 1.8
  }, {
    x: 176,
    y: 505,
    s: 3,
    d: 0.4
  }, {
    x: 202,
    y: 510,
    s: 2,
    d: 1.1
  }, {
    x: 169,
    y: 662,
    s: 3,
    d: 0.3
  }, {
    x: 204,
    y: 671,
    s: 2,
    d: 1.5
  }];
  var nd = Array.from({
    length: Qu
  }, (e, t) => {
    let n = Math.PI * 2 * t / Qu;
    let r = 64 + t % 5 * 13;
    return {
      id: t,
      dx: Math.cos(n) * r,
      dy: Math.sin(n) * r,
      size: 4 + t % 4 * 2,
      delay: t % 7 * 0.018
    };
  });
  var rd = {
    temp: `18°C`,
    text: `晴`,
    air: `微风`
  };
  var id = Bu().x(e => e[0]).y(e => e[1]).curve(Gu);
  function ad(e, t = 0, n = 1) {
    return Math.min(n, Math.max(t, e));
  }
  function od(e) {
    return String(e).split(``).reduce((e, t) => (e * 31 + t.charCodeAt(0)) % 100000, 17);
  }
  function sd(e, t) {
    let n = Math.sin(e * 12.9898 + t * 78.233) * 43758.5453;
    return n - Math.floor(n);
  }
  function cd({
    seed: e,
    radius: t = 38,
    variance: n = 5,
    stretchX: r = 0,
    stretchY: i = 0,
    pullX: a = 0,
    pullY: o = 0,
    centerX: s = 50,
    centerY: c = 50
  }) {
    let l = Math.atan2(o, a);
    let u = Math.hypot(a, o);
    return id(Array.from({
      length: Zu
    }, (a, o) => {
      let d = -Math.PI / 2 + Math.PI * 2 * o / Zu;
      let f = (sd(e, o) - 0.5) * n;
      let p = u > 0 ? Math.max(0, Math.cos(d - l)) * u : 0;
      let m = t + f + p;
      return [s + Math.cos(d) * m * (1 + r), c + Math.sin(d) * m * (1 + i)];
    }));
  }
  function ld(e) {
    let t = (0, Ku.interpolate)(e[0], e[1], {
      maxSegmentLength: 2
    });
    let n = (0, Ku.interpolate)(e[1], e[2], {
      maxSegmentLength: 2
    });
    return e => {
      let r = ad(e, 0, 2);
      if (r <= 1) {
        return t(r);
      } else {
        return n(r - 1);
      }
    };
  }
  function ud(e, t, n = false) {
    let r = Math.max(t * (n ? 0.44 : 0.54), n ? 12 : 18);
    let i = Math.min(e * 0.08, n ? 7 : 13);
    let a = t * 0.42;
    return [`M 0 ${44 - a}`, `C ${e * 0.18} ${44 - t / 2 - i}`, `${e * 0.36} ${44 - r / 2}`, `${e * 0.5} ${44 - r / 2}`, `C ${e * 0.65} ${44 - r / 2}`, `${e * 0.82} ${44 - t / 2 + i * 0.2}`, `${e} ${44 - a}`, `C ${e + t * 0.18} ${44 - a * 0.45}`, `${e + t * 0.18} ${44 + a * 0.45}`, `${e} ${44 + a}`, `C ${e * 0.82} ${44 + t / 2 - i * 0.2}`, `${e * 0.65} ${44 + r / 2}`, `${e * 0.5} ${44 + r / 2}`, `C ${e * 0.36} ${44 + r / 2}`, `${e * 0.18} ${44 + t / 2 + i}`, `0 ${44 + a}`, `C ${-t * 0.18} ${44 + a * 0.45}`, `${-t * 0.18} ${44 - a * 0.45}`, `0 ${44 - a}`, `Z`].join(` `);
  }
  function LbsCheckinPage({
    scene: e = `default`,
    onSuccess: t,
    onClose: n,
    onOpenCamera: r,
    autoArmed: i = true,
    showPlusTransition: a = false,
    plusTransitionVariant: o = null
  }) {
    let s = $u[o] || (a ? $u[`tab-plus`] : null);
    let c = (0, v.useMemo)(() => rr(e), [e]);
    let l = (0, v.useMemo)(() => ir(e), [e]);
    let u = (0, v.useMemo)(() => $n(e), [e]);
    let [d, f] = (0, v.useState)(null);
    let [p, m] = (0, v.useState)(null);
    let [h, g] = (0, v.useState)(null);
    let [_, y] = (0, v.useState)(i);
    let [b, x] = (0, v.useState)(null);
    let [S, C] = (0, v.useState)(!!s);
    let w = (0, v.useRef)(null);
    let T = (0, v.useRef)({
      x: 0,
      y: 0
    });
    let E = (0, v.useRef)(null);
    let D = (0, v.useRef)(null);
    let O = (0, v.useRef)(i);
    let k = (0, v.useRef)(false);
    let A = (0, v.useMemo)(() => {
      let e = [...c, ...l];
      let t = [];
      let n = new Set();
      e.forEach(e => {
        if (!!e && !n.has(e.id)) {
          n.add(e.id);
          t.push(e);
        }
      });
      [`work`, `emo`, `inspired`, `music`, `fire`, `coffee`, `love`].forEach(e => {
        if (!(t.length >= ed.length)) {
          if (!n.has(e) && B[e]) {
            n.add(e);
            t.push(B[e]);
          }
        }
      });
      return t.slice(0, ed.length);
    }, [c, l]);
    let j = (0, v.useMemo)(() => A.map((e, t) => ({
      emotion: e,
      ...ed[t]
    })), [A]);
    let M = (0, v.useMemo)(() => A.find(e => e.id === `cozy`) || A[0] || B.cozy, [A]);
    let N = j.find(e => e.emotion.id === p)?.emotion || M;
    let P = j.find(e => e.emotion.id === p);
    let ee = d || qu;
    let F = N?.color || `#75d875`;
    (0, v.useEffect)(() => {
      E.current = p;
    }, [p]);
    (0, v.useEffect)(() => {
      D.current = b;
    }, [b]);
    (0, v.useEffect)(() => {
      O.current = _;
    }, [_]);
    (0, v.useEffect)(() => {
      let e = () => {
        if (!w.current) {
          return;
        }
        let e = w.current.getBoundingClientRect();
        T.current = {
          x: e.left,
          y: e.top
        };
      };
      e();
      window.addEventListener(`resize`, e);
      return () => window.removeEventListener(`resize`, e);
    }, []);
    let I = (0, v.useCallback)((e, t) => !Number.isFinite(e) || !Number.isFinite(t) ? null : document.elementFromPoint(e, t), []);
    let te = (0, v.useCallback)((e, t) => I(e, t)?.closest?.(`[data-lbs-v2-action]`)?.dataset?.lbsV2Action || null, [I]);
    let ne = (0, v.useCallback)((e, t) => {
      let n = e - T.current.x;
      let r = t - T.current.y;
      if (Math.hypot(n - qu.x, r - qu.y) > 14) {
        f({
          x: n,
          y: r
        });
      } else {
        f(null);
      }
      let i = te(e, t);
      x(i);
      if (i) {
        m(null);
        return;
      }
      let a = null;
      let o = Infinity;
      j.forEach(e => {
        let t = Math.hypot(n - e.x, r - e.y);
        if (t < e.size / 2 + Yu && t < o) {
          o = t;
          a = e.emotion.id;
        }
      });
      let s = Math.hypot(n - Ju.x, r - Ju.y);
      if (s < 72 && s < o) {
        a = M.id;
      }
      m(a);
    }, [j, M, te]);
    let re = (0, v.useCallback)(() => {
      f(null);
      m(null);
      x(null);
      y(false);
      O.current = false;
    }, []);
    let ie = (0, v.useCallback)(n => {
      if (!k.current) {
        k.current = true;
        g(n?.id || `none`);
        f(null);
        m(n?.id || null);
        window.setTimeout(() => {
          t?.({
            emotion: n || null,
            landmark: u,
            scene: e
          });
        }, 760);
      }
    }, [u, t, e]);
    let ae = (0, v.useCallback)((n = null) => {
      if (!k.current) {
        k.current = true;
        f(null);
        m(n?.id || null);
        x(null);
        t?.({
          emotion: n,
          landmark: u,
          scene: e
        });
      }
    }, [u, t, e]);
    let oe = (0, v.useCallback)(() => {
      if (!k.current) {
        k.current = true;
        re();
        r?.();
      }
    }, [r, re]);
    let se = (0, v.useCallback)(e => e ? e === `camera` ? (oe(), true) : e === `other-mood` ? (ae(null), true) : e === `close` ? (re(), n?.(), true) : false : false, [n, oe, re, ae]);
    let L = (0, v.useCallback)((e, t, n) => {
      if (!O.current || k.current) {
        return;
      }
      let r = I(t, n);
      if (se(D.current || r?.closest?.(`[data-lbs-v2-action]`)?.dataset?.lbsV2Action || e?.target?.closest?.(`[data-lbs-v2-action]`)?.dataset?.lbsV2Action || null)) {
        return;
      }
      if (r?.closest?.(`[data-lbs-v2-control="true"]`)) {
        re();
        return;
      }
      let i = r?.closest?.(`[data-lbs-v2-select]`)?.dataset?.lbsV2Select;
      ie(j.find(e => e.emotion.id === i)?.emotion || j.find(e => e.emotion.id === E.current)?.emotion || (E.current === M.id ? M : null) || null);
    }, [j, M, I, re, se, ie]);
    let R = wu(({
      active: e,
      event: t,
      first: n,
      last: r,
      xy: [i, a]
    }) => {
      if (!k.current) {
        t?.preventDefault?.();
        if (n) {
          y(true);
          O.current = true;
        }
        if (e) {
          ne(i, a);
        }
        if (r) {
          L(t, i, a);
        }
      }
    }, {
      eventOptions: {
        passive: false
      },
      pointer: {
        capture: true
      }
    });
    let z = (0, v.useCallback)(e => {
      if (!!O.current && !k.current) {
        ne(e.clientX, e.clientY);
      }
    }, [ne]);
    let ce = (0, v.useCallback)(e => {
      if (!O.current || k.current) {
        return;
      }
      let t = e.touches[0];
      if (t) {
        ne(t.clientX, t.clientY);
      }
    }, [ne]);
    let le = (0, v.useCallback)(e => {
      if (!O.current || k.current) {
        return;
      }
      let t = e.changedTouches?.[0];
      L(e, t?.clientX ?? e.clientX, t?.clientY ?? e.clientY);
    }, [L]);
    (0, v.useEffect)(() => {
      window.addEventListener(`pointermove`, z);
      window.addEventListener(`pointerup`, le, true);
      window.addEventListener(`touchmove`, ce, {
        passive: true
      });
      window.addEventListener(`touchend`, le, true);
      return () => {
        window.removeEventListener(`pointermove`, z);
        window.removeEventListener(`pointerup`, le, true);
        window.removeEventListener(`touchmove`, ce);
        window.removeEventListener(`touchend`, le, true);
      };
    }, [z, le, ce]);
    let ue = e => {
      e.stopPropagation();
    };
    const Component511 = `div`;
    const Component512 = `div`;
    const Component513 = `div`;
    const Component514 = `feGaussianBlur`;
    const Component515 = `feColorMatrix`;
    const Component516 = `feComposite`;
    const Component517 = `filter`;
    const Component518 = `defs`;
    const Component519 = `svg`;
    const Component520 = `span`;
    const Component521 = `div`;
    const Component522 = `span`;
    const Component523 = `span`;
    const Component524 = `div`;
    const Component525 = `div`;
    const Component526 = `button`;
    const Component527 = `div`;
    const Component528 = `div`;
    const Component529 = `div`;
    const Component530 = `span`;
    const Component531 = `div`;
    const Component532 = `span`;
    const Component533 = `span`;
    const Component534 = `span`;
    const Component535 = `span`;
    const Component536 = `div`;
    const Component537 = `div`;
    const Component538 = `div`;
    const Component539 = `section`;
    const Component540 = `span`;
    const Component541 = `button`;
    const Component542 = `span`;
    const Component543 = `button`;
    const Component544 = `div`;
    const Component545 = `video`;
    const Component546 = `button`;
    const Component547 = `video`;
    const Component548 = `div`;
    const Component549 = `div`;
    return <Component549 ref={w} className={`lbs-v2-page ${_ ? `is-armed` : ``} ${h ? `is-settling` : ``} ${S ? `is-plus-transitioning` : ``}`} style={{
      "--active-color": F
    }}><Component511 className={`lbs-v2-previous-backdrop`} aria-hidden={`true`} /><Component512 className={`lbs-v2-page-veil`} /><Component513 className={`lbs-v2-noise`} /><Component519 className={`lbs-v2-svg-defs`} aria-hidden={`true`}><Component518><Component517 id={`lbs-v2-goo`}><Component514 in={`SourceGraphic`} stdDeviation={`12`} result={`blur`} /><Component515 in={`blur`} mode={`matrix`} values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11`} result={`goo`} /><Component516 in={`SourceGraphic`} in2={`goo`} operator={`atop`} /></Component517></Component518></Component519><Component525 className={`lbs-v2-top-controls`}><Component521 className={`lbs-v2-pill`} data-lbs-v2-control={`true`}><_Component24 /><Component520>{u}</Component520></Component521><Component524 className={`lbs-v2-pill lbs-v2-weather`} data-lbs-v2-control={`true`}><Component522 className={`weather-dot`} /><Component523>{rd.temp}{` `}{rd.text}{` · `}{rd.air}</Component523></Component524></Component525><Component526 className={`lbs-v2-close ${b === `close` ? `is-hovered` : ``}`} data-lbs-v2-control={`true`} data-lbs-v2-action={`close`} onClick={n} onPointerDown={ue} onPointerUp={ue} aria-label={`关闭`}>{`×`}</Component526><Component527 className={`lbs-v2-ambient lbs-v2-ambient-one`} /><Component528 className={`lbs-v2-ambient lbs-v2-ambient-two`} /><Component529 className={`lbs-v2-core-radar`} /><Component531 className={`lbs-v2-particles`} aria-hidden={`true`}>{td.map((e, t) => <Component530 style={{
          left: e.x,
          top: e.y,
          width: e.s,
          height: e.s,
          animationDelay: `${e.d}s`
        }} key={t} />)}</Component531><Component537 className={`lbs-v2-liquid-layer`} aria-hidden={`true`}><Component536 className={`lbs-v2-goo-field`} style={{
          filter: `url(#lbs-v2-goo)`
        }}><Component532 className={`lbs-v2-goo-blob lbs-v2-goo-core`} style={{
            left: Ju.x,
            top: Ju.y
          }} /><Component533 className={`lbs-v2-goo-blob lbs-v2-goo-button`} style={{
            left: qu.x,
            top: qu.y
          }} />{d && <Component534 className={`lbs-v2-goo-blob lbs-v2-goo-drag`} style={{
            left: d.x,
            top: d.y
          }} />}{P && <Component535 className={`lbs-v2-goo-blob lbs-v2-goo-target`} style={{
            left: P.x,
            top: P.y
          }} />}</Component536>{(d || _) && <_Component25 from={qu} to={ee} intensity={_ ? 1 : 0.7} />}{P && d && <_Component25 from={ee} to={{
          x: P.x,
          y: P.y
        }} slim={true} intensity={1.25} />}</Component537><Component539 className={`lbs-v2-bubble-stage`} aria-label={`选择情绪`}><Component538 className={`lbs-v2-core-wrap`}><_Component26 emotion={N} selectId={M.id} isHovered={p === M.id} isArmed={_} isSettling={!!h} onPointerDown={ue} onClick={() => ie(M)} /></Component538>{j.map(e => <_Component27 bubble={e} isHovered={p === e.emotion.id} isSelected={h === e.emotion.id} onPointerDown={ue} onClick={() => ie(e.emotion)} key={e.emotion.id} />)}</Component539><Component544 className={`lbs-v2-bottom-actions`}><Component541 className={`lbs-v2-bottom-pill ${b === `camera` ? `is-hovered` : ``}`} data-lbs-v2-control={`true`} data-lbs-v2-action={`camera`} onPointerDown={ue} onPointerUp={ue} onClick={oe}><_d /><Component540>{`拍照`}</Component540></Component541><Component543 className={`lbs-v2-bottom-pill ${b === `other-mood` ? `is-hovered` : ``}`} data-lbs-v2-control={`true`} data-lbs-v2-action={`other-mood`} onPointerDown={ue} onPointerUp={ue} onClick={() => ae(null)}><_Component28 /><Component542>{`其他情绪`}</Component542></Component543></Component544><Component546 {...R()} className={`lbs-v2-plus ${_ ? `is-active` : ``}`} data-lbs-v2-control={`true`} aria-label={`拖动选择情绪`}><Component545 className={`lbs-v2-plus-art`} src={`/checkin-buttons/lbs-plus-loop.mp4`} autoPlay={true} muted={true} loop={true} playsInline={true} preload={`auto`} aria-hidden={`true`} /></Component546>{S && s && <Component548 className={`lbs-v2-plus-transition-wrap`} aria-hidden={`true`}><Component547 className={`lbs-v2-plus-transition-video`} src={s} autoPlay={true} muted={true} playsInline={true} preload={`auto`} onEnded={() => C(false)} onError={() => C(false)} key={s} /></Component548>}{h && <_Component29 emotion={N} />}</Component549>;
  }
  function _Component27({
    bubble: e,
    isHovered: t,
    isSelected: n,
    onPointerDown: r,
    onClick: i
  }) {
    let a = (0, v.useMemo)(() => od(`${e.emotion.id}-${e.x}-${e.y}`), [e.emotion.id, e.x, e.y]);
    let o = `lbs-v2-bubble-gradient-${e.emotion.id}`;
    let s = `lbs-v2-bubble-glow-${e.emotion.id}`;
    let c = (0, v.useMemo)(() => {
      let t = e.x > Ju.x ? -7 : 7;
      let n = e.y > Ju.y ? -5 : 5;
      return ld([cd({
        seed: a,
        radius: 35,
        variance: 4
      }), cd({
        seed: a + 11,
        radius: 37,
        variance: 8,
        pullX: t,
        pullY: n,
        stretchX: 0.03
      }), cd({
        seed: a + 23,
        radius: 44,
        variance: 10,
        pullX: t * 1.6,
        pullY: n * 1.4,
        stretchY: 0.04
      })]);
    }, [e.x, e.y, a]);
    let l = Fc({
      morph: n ? 2 : +!!t,
      opacity: +!n,
      scale: n ? 1.52 : t ? 1.18 : 1,
      glow: +!!t,
      config: n ? {
        tension: 420,
        friction: 18,
        mass: 0.82
      } : {
        tension: 270,
        friction: 20,
        mass: 0.86
      }
    });
    let u = Fc({
      from: {
        idle: 0
      },
      to: {
        idle: 1
      },
      loop: {
        reverse: true
      },
      config: {
        duration: 1800 + a % 900
      }
    });
    let d = Bc([l.morph, u.idle], (e, t) => c(ad(e + (t - 0.5) * 0.22, 0, 2)));
    const Component550 = `stop`;
    const Component551 = `stop`;
    const Component552 = `stop`;
    const Component553 = `radialGradient`;
    const Component554 = `feGaussianBlur`;
    const Component555 = `feColorMatrix`;
    const Component556 = `feBlend`;
    const Component557 = `filter`;
    const Component558 = `defs`;
    const Component559 = `ellipse`;
    const Component560 = `ellipse`;
    const Component561 = `svg`;
    const Component562 = `img`;
    const Component563 = `span`;
    const Component564 = `span`;
    return <nl.button className={[`lbs-v2-emotion-bubble`, e.className, t ? `is-hovered` : ``, n ? `is-selected` : ``].join(` `)} data-lbs-v2-select={e.emotion.id} style={{
      left: e.x,
      top: e.y,
      width: e.size,
      height: e.size,
      "--bubble-color": e.emotion.color,
      opacity: l.opacity,
      transform: Bc([l.scale, u.idle], (e, t) => `translate(-50%, -50%) scale(${e * (1 + (t - 0.5) * 0.035)})`),
      filter: l.glow.to(e => `brightness(${1.02 + e * 0.08}) drop-shadow(0 0 ${14 + e * 14}px color-mix(in srgb, var(--bubble-color) ${42 + e * 24}%, transparent))`)
    }} onPointerDown={r} onClick={i}><Component561 className={`lbs-v2-liquid-bubble-svg`} viewBox={`0 0 ${Xu} ${Xu}`} aria-hidden={`true`}><Component558><Component553 id={o} cx={`32%`} cy={`24%`} r={`73%`}><Component550 offset={`0%`} stopColor={`#ffffff`} stopOpacity={`0.92`} /><Component551 offset={`28%`} stopColor={`var(--bubble-color)`} stopOpacity={`0.9`} /><Component552 offset={`100%`} stopColor={`var(--bubble-color)`} stopOpacity={`0.72`} /></Component553><Component557 id={s} x={`-30%`} y={`-30%`} width={`160%`} height={`160%`}><Component554 stdDeviation={`2.2`} result={`blur`} /><Component555 in={`blur`} type={`matrix`} values={`1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 14 -5`} result={`goo`} /><Component556 in={`SourceGraphic`} in2={`goo`} mode={`screen`} /></Component557></Component558><nl.path className={`lbs-v2-liquid-bubble-depth`} d={d} /><nl.path className={`lbs-v2-liquid-bubble-fill`} d={d} fill={`url(#${o})`} filter={`url(#${s})`} /><nl.path className={`lbs-v2-liquid-bubble-edge`} d={d} /><Component559 className={`lbs-v2-liquid-bubble-shine`} cx={`34`} cy={`25`} rx={`13`} ry={`8`} /><Component560 className={`lbs-v2-liquid-bubble-glint`} cx={`63`} cy={`19`} rx={`5`} ry={`3`} /></Component561><Component563 className={`lbs-v2-bubble-icon`}><Component562 src={e.emotion.picUrl} alt={``} /></Component563><Component564 className={`lbs-v2-bubble-label`}>{e.emotion.label}</Component564></nl.button>;
  }
  function _Component26({
    emotion: e,
    selectId: t,
    isHovered: n,
    isArmed: r,
    isSettling: i,
    onPointerDown: a,
    onClick: o
  }) {
    let s = (0, v.useMemo)(() => od(`core-${e.id}`), [e.id]);
    let c = `lbs-v2-core-gradient-${e.id}`;
    let l = (0, v.useMemo)(() => ld([cd({
      seed: s,
      radius: 39,
      variance: 5,
      stretchY: 0.12
    }), cd({
      seed: s + 19,
      radius: 43,
      variance: 9,
      pullY: r ? 8 : 3,
      stretchY: 0.17
    }), cd({
      seed: s + 31,
      radius: 47,
      variance: 10,
      stretchX: 0.04,
      stretchY: 0.1
    })]), [r, s]);
    let u = Fc({
      morph: i ? 2 : n || r ? 1 : 0,
      scale: i ? 1.2 : n || r ? 1.04 : 1,
      glow: n || r ? 1 : 0,
      config: {
        tension: 220,
        friction: 18,
        mass: 0.9
      }
    });
    let d = Fc({
      from: {
        idle: 0
      },
      to: {
        idle: 1
      },
      loop: {
        reverse: true
      },
      config: {
        duration: 2300 + s % 700
      }
    });
    let f = Bc([u.morph, d.idle], (e, t) => l(ad(e + (t - 0.5) * 0.17, 0, 2)));
    const Component565 = `stop`;
    const Component566 = `stop`;
    const Component567 = `stop`;
    const Component568 = `radialGradient`;
    const Component569 = `defs`;
    const Component570 = `ellipse`;
    const Component571 = `ellipse`;
    const Component572 = `svg`;
    const Component573 = `img`;
    const Component574 = `span`;
    const Component575 = `span`;
    const Component576 = `span`;
    return <nl.button className={`lbs-v2-core ${n ? `is-hovered` : ``}`} data-lbs-v2-select={t} style={{
      "--bubble-color": e.color,
      transform: Bc([u.scale, d.idle], (e, t) => `scale(${e * (1 + (t - 0.5) * 0.026)})`),
      filter: u.glow.to(e => `brightness(${1.04 + e * 0.08}) drop-shadow(0 0 ${18 + e * 24}px color-mix(in srgb, var(--bubble-color) ${38 + e * 28}%, transparent))`)
    }} onPointerDown={a} onClick={o}><Component572 className={`lbs-v2-core-liquid-svg`} viewBox={`0 0 ${Xu} ${Xu}`} aria-hidden={`true`}><Component569><Component568 id={c} cx={`36%`} cy={`25%`} r={`75%`}><Component565 offset={`0%`} stopColor={`#ffffff`} stopOpacity={`0.92`} /><Component566 offset={`30%`} stopColor={`var(--bubble-color)`} stopOpacity={`0.88`} /><Component567 offset={`100%`} stopColor={`var(--bubble-color)`} stopOpacity={`0.74`} /></Component568></Component569><nl.path className={`lbs-v2-core-liquid-depth`} d={f} /><nl.path className={`lbs-v2-core-liquid-fill`} d={f} fill={`url(#${c})`} /><nl.path className={`lbs-v2-core-liquid-edge`} d={f} /><Component570 className={`lbs-v2-core-liquid-shine`} cx={`35`} cy={`24`} rx={`16`} ry={`9`} /><Component571 className={`lbs-v2-core-liquid-glint`} cx={`65`} cy={`20`} rx={`6`} ry={`4`} /></Component572><Component574 className={`lbs-v2-core-icon`}><Component573 src={e.picUrl} alt={``} /></Component574><Component575 className={`lbs-v2-core-label`}>{e.label}</Component575><Component576 className={`lbs-v2-core-subtitle`}>{`松开手指，完成打卡`}</Component576></nl.button>;
  }
  function _Component25({
    from: e,
    to: t,
    slim: n = false,
    intensity: r = 1
  }) {
    let i = t.x - e.x;
    let a = t.y - e.y;
    let o = Math.hypot(i, a);
    let s = 180 / Math.PI * Math.atan2(a, i);
    let c = Fc({
      opacity: o < 12 ? 0 : (n ? 0.58 : 0.84) * r,
      thickness: (n ? 27 : 44) * r,
      glow: (n ? 0.42 : 0.82) * r,
      config: {
        tension: 240,
        friction: 24,
        mass: 0.9
      }
    });
    if (o < 12) {
      return null;
    } else {
      return <nl.svg className={`lbs-v2-liquid-bridge ${n ? `is-slim` : ``}`} viewBox={`0 0 ${o} 88`} preserveAspectRatio={`none`} style={{
        left: e.x,
        top: e.y,
        width: o,
        transform: `rotate(${s}deg)`,
        opacity: c.opacity,
        filter: c.glow.to(e => `drop-shadow(0 0 ${10 + e * 12}px color-mix(in srgb, var(--active-color) ${42 + e * 22}%, transparent)) saturate(${1.2 + e * 0.3})`)
      }}><nl.path className={`lbs-v2-liquid-bridge-fill`} d={c.thickness.to(e => ud(o, e, n))} /><nl.path className={`lbs-v2-liquid-bridge-shine`} d={c.thickness.to(e => ud(o, e * 0.38, n))} /></nl.svg>;
    }
  }
  function _Component29({
    emotion: e
  }) {
    const Component577 = `span`;
    const Component578 = `span`;
    const Component579 = `span`;
    const Component580 = `span`;
    const Component581 = `span`;
    const Component582 = `span`;
    const Component583 = `div`;
    return <Component583 className={`lbs-v2-burst`} aria-hidden={`true`} style={{
      "--burst-color": e?.color || `#70d87d`
    }}><Component577 className={`lbs-v2-burst-aura`} /><Component579 className={`lbs-v2-burst-core`}><Component578>{`✓`}</Component578></Component579><Component580 className={`lbs-v2-burst-ring`} /><Component581 className={`lbs-v2-burst-ring lbs-v2-burst-ring-two`} />{nd.map(e => <Component582 className={`lbs-v2-burst-particle`} style={{
        "--burst-x": `${e.dx}px`,
        "--burst-y": `${e.dy}px`,
        "--burst-size": `${e.size}px`,
        animationDelay: `${e.delay}s`
      }} key={e.id} />)}</Component583>;
  }
  function _Component24() {
    const Component584 = `path`;
    const Component585 = `circle`;
    const Component586 = `svg`;
    return <Component586 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component584 d={`M12 21s6.2-5.1 6.2-10.7A6.2 6.2 0 0 0 5.8 10.3C5.8 15.9 12 21 12 21Z`} /><Component585 cx={`12`} cy={`10.4`} r={`2`} /></Component586>;
  }
  function _d() {
    const Component587 = `path`;
    const Component588 = `circle`;
    const Component589 = `svg`;
    return <Component589 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component587 d={`M8.2 6.4 9.7 4.6h4.6l1.5 1.8h2.1c1.2 0 2.1.9 2.1 2.1v8.3c0 1.2-.9 2.1-2.1 2.1H6.1c-1.2 0-2.1-.9-2.1-2.1V8.5c0-1.2.9-2.1 2.1-2.1h2.1Z`} /><Component588 cx={`12`} cy={`12.4`} r={`3.1`} /></Component589>;
  }
  function _Component28() {
    const Component590 = `circle`;
    const Component591 = `circle`;
    const Component592 = `path`;
    const Component593 = `svg`;
    return <Component593 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component590 cx={`8`} cy={`12`} r={`2.4`} /><Component591 cx={`16`} cy={`12`} r={`2.4`} /><Component592 d={`M5.6 17.2c3.2 1.7 9.6 1.7 12.8 0`} /></Component593>;
  }
  var yd = `附近好吃的火锅店有哪些推荐？`;
  var bd = [{
    type: `text`,
    content: `在你附近，有几家口碑很不错的火锅店，根据评分和打卡热度为你精选了以下推荐：`
  }, {
    type: `poi`,
    data: {
      name: `贵州大黄牛肉火锅(河间路店)`,
      rating: 4.7,
      priceUnit: `牛羊肉火锅 · ¥97/人`,
      distance: `1.5km`,
      tag: `乐外婆火锅好评榜 第2名`,
      img: `https://images.unsplash.com/photo-1555126634-323283e090fa?w=160&h=110&fit=crop`,
      desc: `主打贵州口味，牛油古法香辣锅底香而不腻，吊龙、雪花牛肉是招牌，蘸料配方独特，深受本地食客认可。`,
      mustOrder: `吊龙肥牛、雪花牛肉丸、特制蘸料`
    }
  }, {
    type: `poi`,
    data: {
      name: `潮汕鲜牛肉与品质火锅`,
      rating: 4.8,
      priceUnit: `潮汕牛肉火锅 · ¥128/人`,
      distance: `860m`,
      tag: `必吃榜上榜 · 本周热门`,
      img: `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=160&h=110&fit=crop`,
      desc: `现切现涮，牛肉新鲜度极高，清汤锅底鲜甜，配上沙茶酱和普宁豆酱，是正宗潮汕打法。`,
      mustOrder: `嫩肉、匙柄、牛舌，搭配手打牛肉丸`
    }
  }, {
    type: `text`,
    content: `两家风格不同，前者偏辣偏重口，后者清淡鲜甜。如果你喜欢辣的，推荐第一家；想吃原汁原味的牛肉，第二家更合适。需要我帮你查一下今天的等位情况吗？`
  }];
  var xd = {
    LISTENING: `listening`,
    USER_BUBBLE: `user_bubble`,
    THINKING: `thinking`,
    REPLYING: `replying`,
    DONE: `done`
  };
  function Sd({
    onClose: e,
    landmark: t,
    initialQuery: n = yd
  }) {
    let r = n || yd;
    let i = (0, v.useMemo)(() => Cd(r, t), [r, t]);
    let [a, o] = (0, v.useState)(xd.LISTENING);
    let [s, c] = (0, v.useState)(``);
    let [l, u] = (0, v.useState)(``);
    let [d, f] = (0, v.useState)([]);
    let [p, m] = (0, v.useState)(``);
    let [h, g] = (0, v.useState)(``);
    let _ = (0, v.useRef)(null);
    (0, v.useEffect)(() => {
      if (_.current) {
        _.current.scrollTop = _.current.scrollHeight;
      }
    }, [a, s, d, p]);
    (0, v.useEffect)(() => {
      let e = false;
      (async () => {
        await Td(400);
        for (let t = 1; t <= r.length; t++) {
          if (e) {
            return;
          }
          c(r.slice(0, t));
          await Td(80 + Math.random() * 60);
        }
        await Td(500);
        if (!e && (o(xd.USER_BUBBLE), u(r), await Td(800), !e && (o(xd.THINKING), await Td(1400), !e))) {
          o(xd.REPLYING);
          for (let t of i) {
            if (e) {
              return;
            }
            if (t.type === `poi`) {
              f(e => [...e, t]);
              await Td(350);
            } else {
              for (let n = 1; n <= t.content.length; n++) {
                if (e) {
                  return;
                }
                m(t.content.slice(0, n));
                await Td(22);
              }
              await Td(100);
              f(e => [...e, {
                type: `text`,
                content: t.content
              }]);
              m(``);
            }
          }
          if (!e) {
            o(xd.DONE);
          }
        }
      })();
      return () => {
        e = true;
      };
    }, [r, i]);
    const Component594 = `button`;
    const Component595 = `span`;
    const Component596 = `span`;
    const Component597 = `span`;
    const Component598 = `div`;
    const Component599 = `button`;
    const Component600 = `div`;
    const Component601 = `span`;
    const Component602 = `span`;
    const Component603 = `div`;
    const Component604 = `div`;
    const Component605 = `div`;
    const Component606 = `div`;
    const Component607 = `span`;
    const Component608 = `span`;
    const Component609 = `span`;
    const Component610 = `div`;
    const Component611 = `div`;
    const Component612 = `div`;
    const Component613 = `p`;
    const Component614 = `span`;
    const Component615 = `p`;
    const Component616 = `div`;
    const Component617 = `div`;
    const Component618 = `div`;
    const Component619 = `div`;
    const Component620 = `div`;
    const Component621 = `div`;
    const Component622 = `span`;
    const Component623 = `div`;
    const Component624 = `input`;
    const Component625 = `button`;
    const Component626 = `div`;
    const Component627 = `div`;
    const Component628 = `div`;
    const Component629 = `div`;
    return <Component629 className={`ai-overlay`}><Component600 className={`ai-navbar`}><Component594 className={`ai-back-btn`} onClick={e}>{`‹`}</Component594><Component598 className={`ai-title-wrap`}><Component595 className={`ai-title-icon`}>{`✦`}</Component595><Component596 className={`ai-title`}>{`问点仔`}</Component596><Component597 className={`ai-title-badge`}>{`AI`}</Component597></Component598><Component599 className={`ai-menu-btn`}>{`≡`}</Component599></Component600><Component619 className={`ai-messages`} ref={_}>{a === xd.LISTENING && <Component603 className={`ai-voice-preview`}><Component602 className={`ai-voice-text`}>{s || <Component601 className={`ai-voice-placeholder`}>{`请说话…`}</Component601>}</Component602></Component603>}{a !== xd.LISTENING && l && <Component605 className={`ai-msg-row ai-msg-user`}><Component604 className={`ai-bubble-user`}>{l}</Component604></Component605>}{a === xd.THINKING && <Component611 className={`ai-msg-row ai-msg-ai`}><Component606 className={`ai-avatar`}>{`✦`}</Component606><Component610 className={`ai-typing-dots`}><Component607 /><Component608 /><Component609 /></Component610></Component611>}{(a === xd.REPLYING || a === xd.DONE) && <Component617 className={`ai-msg-row ai-msg-ai ai-msg-ai-reply`}><Component612 className={`ai-avatar`}>{`✦`}</Component612><Component616 className={`ai-reply-body`}>{d.map((e, t) => e.type === `text` ? <Component613 className={`ai-text`} key={t}>{e.content}</Component613> : <_Component30 data={e.data} key={t} />)}{p && <Component615 className={`ai-text ai-text-typing`}>{p}<Component614 className={`ai-cursor`}>{`|`}</Component614></Component615>}</Component616></Component617>}<Component618 style={{
          height: 8
        }} /></Component619><Component628 className={`ai-input-bar`}>{a === xd.LISTENING ? <Component623 className={`ai-listening-bar`}><Component621 className={`ai-wave-wrap`}>{[...Array(9)].map((e, t) => <Component620 className={`ai-wave-bar`} style={{
              animationDelay: `${t * 0.08}s`
            }} key={t} />)}</Component621><Component622 className={`ai-listening-label`}>{`正在聆听…`}</Component622></Component623> : <Component626 className={`ai-input-wrap`}><Component624 className={`ai-input`} value={h} onChange={e => g(e.target.value)} placeholder={`继续追问...`} /><Component625 className={`ai-mic-btn`}>{`🎤`}</Component625></Component626>}<Component627 className={`ai-footer-label`}>{`内容由 AI 生成`}</Component627></Component628></Component629>;
  }
  function Cd(e, t) {
    let n = t || `你附近`;
    let r = /酒|买醉|微醺|bar/i.test(e);
    let i = /凌晨|深夜|夜宵|大排档/i.test(e);
    let a = /火锅/i.test(e);
    if (r) {
      return [{
        type: `text`,
        content: `我按“${e}”在${n}周边筛了一下，优先看了营业时间、评价关键词和夜间打卡热度：`
      }, {
        type: `poi`,
        data: {
          name: `巨鹿路低语酒馆`,
          rating: 4.7,
          priceUnit: `鸡尾酒吧 · ¥128/人`,
          distance: `520m`,
          tag: `夜间氛围好评`,
          img: `https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=160&h=110&fit=crop`,
          desc: `灯光偏暗，座位间距舒服，评价里“适合一个人坐会儿”和“音乐不吵”出现频率很高。`,
          mustOrder: `威士忌酸、桂花金汤力、夜间小食拼盘`
        }
      }, {
        type: `poi`,
        data: {
          name: `安福路窗边小酒馆`,
          rating: 4.6,
          priceUnit: `精酿/小酒馆 · ¥96/人`,
          distance: `780m`,
          tag: `附近收藏上升`,
          img: `https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=160&h=110&fit=crop`,
          desc: `更适合轻松聊天，深夜也有人气，但不会太闹，适合把今天慢慢放下。`,
          mustOrder: `精酿小样、炸物篮、招牌 Highball`
        }
      }, {
        type: `text`,
        content: `如果你想更安静，选第一家；如果想离人群近一点但不吵，第二家更稳。我也可以继续帮你按“还在营业”“人均更低”再筛一轮。`
      }];
    } else if (i) {
      return [{
        type: `text`,
        content: `围绕“${e}”，我优先找了${n}附近营业到深夜、评价里夜宵相关反馈多的店：`
      }, {
        type: `poi`,
        data: {
          name: `平凉路夜宵排档`,
          rating: 4.5,
          priceUnit: `本帮夜宵 · ¥74/人`,
          distance: `640m`,
          tag: `营业到 02:00`,
          img: `https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=160&h=110&fit=crop`,
          desc: `热菜出餐快，评价里很多人提到“深夜还能吃口热的”，适合收尾一顿。`,
          mustOrder: `砂锅馄饨、葱油拌面、椒盐排条`
        }
      }, {
        type: `poi`,
        data: {
          name: `老街口烧烤小摊`,
          rating: 4.4,
          priceUnit: `烧烤 · ¥68/人`,
          distance: `900m`,
          tag: `夜间打卡多`,
          img: `https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=160&h=110&fit=crop`,
          desc: `烟火气更重，适合和朋友边走边吃，口味偏重。`,
          mustOrder: `烤牛油、鸡翅、烤茄子`
        }
      }, {
        type: `text`,
        content: `我建议先看第一家，距离和稳定性更好；要更热闹一点再去第二家。`
      }];
    } else if (a) {
      return bd.map(e => e.type === `text` ? {
        ...e,
        content: e.content.replace(`附近`, `${n}附近`)
      } : e);
    } else {
      return [{
        type: `text`,
        content: `我理解你想找“${e}”。我会结合距离、当前时间、口碑关键词和附近打卡热度来推荐：`
      }, {
        type: `poi`,
        data: {
          name: `梧桐边慢咖啡`,
          rating: 4.8,
          priceUnit: `咖啡馆 · ¥58/人`,
          distance: `320m`,
          tag: `适合放空`,
          img: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=160&h=110&fit=crop`,
          desc: `窗边座位多，环境安静，适合短暂停留或继续想想下一站。`,
          mustOrder: `燕麦拿铁、焦糖布丁`
        }
      }, {
        type: `poi`,
        data: {
          name: `复兴公园北门长椅`,
          rating: 4.7,
          priceUnit: `公园绿地 · 免费`,
          distance: `450m`,
          tag: `散步友好`,
          img: `https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=160&h=110&fit=crop`,
          desc: `路线轻松，夜间灯光柔和，适合慢慢走一段。`,
          mustOrder: `推荐路线：北门进入，沿主路绕行 15 分钟`
        }
      }, {
        type: `text`,
        content: `如果你愿意，我可以继续按“更近一点”“更热闹一点”或“适合一个人”来细筛。`
      }];
    }
  }
  function _Component30({
    data: e
  }) {
    const Component630 = `img`;
    const Component631 = `div`;
    const Component632 = `span`;
    const Component633 = `span`;
    const Component634 = `span`;
    const Component635 = `div`;
    const Component636 = `div`;
    const Component637 = `div`;
    const Component638 = `div`;
    const Component639 = `div`;
    const Component640 = `strong`;
    const Component641 = `p`;
    const Component642 = `strong`;
    const Component643 = `p`;
    const Component644 = `div`;
    const Component645 = `div`;
    return <Component645 className={`ai-poi-card`}><Component639 className={`ai-poi-header`}><Component630 src={e.img} alt={e.name} className={`ai-poi-img`} /><Component638 className={`ai-poi-info`}><Component631 className={`ai-poi-name`}>{e.name}</Component631><Component635 className={`ai-poi-rating`}><Component632 className={`ai-stars`}>{`★`.repeat(Math.round(e.rating))}</Component632><Component633 className={`ai-poi-score`}>{` `}{e.rating}</Component633><Component634 className={`ai-poi-price`}>{` · `}{e.priceUnit}</Component634></Component635><Component636 className={`ai-poi-dist`}>{`📍 `}{e.distance}</Component636>{e.tag && <Component637 className={`ai-poi-tag`}>{`🏆 `}{e.tag}</Component637>}</Component638></Component639><Component644 className={`ai-poi-body`}><Component641 className={`ai-poi-section`}><Component640>{`特色：`}</Component640>{e.desc}</Component641><Component643 className={`ai-poi-section`}><Component642>{`必点：`}</Component642>{e.mustOrder}</Component643></Component644></Component645>;
  }
  function Td(e) {
    return new Promise(t => setTimeout(t, e));
  }
  var Ed = [{
    id: `wechat`,
    label: `微信`,
    hint: `发给朋友`
  }, {
    id: `moments`,
    label: `朋友圈`,
    hint: `晒到动态`
  }, {
    id: `save`,
    label: `保存图片`,
    hint: `存到相册`
  }, {
    id: `friends`,
    label: `站内好友`,
    hint: `点评好友`
  }];
  function Dd({
    open: e,
    title: t = `分享`,
    subtitle: n = `把这一刻分享出去`,
    posterImage: r,
    posterAlt: i = ``,
    downloadName: a = `dianping-share.png`,
    children: o,
    onClose: s,
    onChannel: c
  }) {
    let [l, u] = (0, v.useState)(``);
    if (!e) {
      return null;
    }
    let d = () => {
      u(``);
      s?.();
    };
    let f = e => {
      if (e.id === `save` && r) {
        let e = document.createElement(`a`);
        e.href = r;
        e.download = a;
        document.body.appendChild(e);
        e.click();
        e.remove();
        u(`图片已保存到下载`);
      } else {
        u({
          wechat: `已唤起微信分享`,
          moments: `已生成朋友圈分享卡片`,
          save: `分享图已生成`,
          friends: `已打开站内好友列表`
        }[e.id] || `分享已准备好`);
      }
      c?.(e.id);
    };
    const Component646 = `button`;
    const Component647 = `path`;
    const Component648 = `svg`;
    const Component649 = `button`;
    const Component650 = `img`;
    const Component651 = `div`;
    const Component652 = `i`;
    const Component653 = `strong`;
    const Component654 = `span`;
    const Component655 = `header`;
    const Component656 = `span`;
    const Component657 = `strong`;
    const Component658 = `em`;
    const Component659 = `button`;
    const Component660 = `div`;
    const Component661 = `div`;
    const Component662 = `div`;
    const Component663 = `section`;
    const Component664 = `div`;
    return (0, y.createPortal)(<Component664 className={`common-share-layer`} role={`dialog`} aria-modal={`true`} aria-label={t}><Component646 className={`common-share-backdrop`} type={`button`} aria-label={`关闭分享`} onClick={d} /><Component663 className={`common-share-content`}><Component649 className={`common-share-close`} type={`button`} aria-label={`关闭`} onClick={d}><Component648 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component647 d={`m6 6 12 12M18 6 6 18`} /></Component648></Component649><Component651 className={`common-share-preview`}>{r ? <Component650 src={r} alt={i} /> : o}</Component651><Component661 className={`common-share-panel`}><Component652 className={`common-share-handle`} aria-hidden={`true`} /><Component655><Component653>{t}</Component653><Component654>{n}</Component654></Component655><Component660 className={`common-share-channels`}>{Ed.map(e => <Component659 type={`button`} className={`common-share-channel is-${e.id}`} onClick={() => f(e)} key={e.id}><Component656><Od type={e.id} /></Component656><Component657>{e.label}</Component657><Component658>{e.hint}</Component658></Component659>)}</Component660></Component661>{l && <Component662 className={`common-share-toast`}>{l}</Component662>}</Component663></Component664>, document.querySelector(`.phone-content`) || document.body);
  }
  function Od({
    type: e
  }) {
    if (e === `moments`) {
      const Component665 = `circle`;
      const Component666 = `path`;
      const Component667 = `svg`;
      return <Component667 viewBox={`0 0 28 28`} aria-hidden={`true`}><Component665 cx={`14`} cy={`14`} r={`4.2`} /><Component666 d={`M14 3.8v5.1m0 10.2v5.1M3.8 14h5.1m10.2 0h5.1M6.8 6.8l3.6 3.6m7.2 7.2 3.6 3.6m0-14.4-3.6 3.6m-7.2 7.2-3.6 3.6`} /></Component667>;
    } else if (e === `save`) {
      const Component668 = `path`;
      const Component669 = `path`;
      const Component670 = `svg`;
      return <Component670 viewBox={`0 0 28 28`} aria-hidden={`true`}><Component668 d={`M14 4.5v12m0 0 4.3-4.3M14 16.5l-4.3-4.3`} /><Component669 d={`M6.5 17.5v4.2c0 1 .8 1.8 1.8 1.8h11.4c1 0 1.8-.8 1.8-1.8v-4.2`} /></Component670>;
    } else if (e === `friends`) {
      const Component671 = `circle`;
      const Component672 = `path`;
      const Component673 = `circle`;
      const Component674 = `path`;
      const Component675 = `svg`;
      return <Component675 viewBox={`0 0 28 28`} aria-hidden={`true`}><Component671 cx={`10.8`} cy={`10.5`} r={`4`} /><Component672 d={`M4.5 22.5c1.2-4.2 3.1-6 6.3-6s5.1 1.8 6.3 6`} /><Component673 cx={`19`} cy={`11.8`} r={`3`} /><Component674 d={`M17.7 17.2c2.8.2 4.5 1.9 5.4 5.3`} /></Component675>;
    } else {
      const Component676 = `path`;
      const Component677 = `path`;
      const Component678 = `path`;
      const Component679 = `svg`;
      return <Component679 viewBox={`0 0 28 28`} aria-hidden={`true`}><Component676 d={`M12.1 7.2c-4.4 0-7.8 2.8-7.8 6.3 0 2 1.2 3.8 3.1 4.9l-.7 2.4 2.9-1.4c.8.2 1.6.3 2.5.3 4.4 0 7.8-2.8 7.8-6.3s-3.5-6.2-7.8-6.2Z`} /><Component677 d={`M17.7 10.1c3.5.5 6 2.8 6 5.6 0 1.7-1 3.2-2.5 4.2l.6 2-2.5-1.2c-.7.2-1.4.2-2.1.2-1.9 0-3.6-.5-4.9-1.5`} /><Component678 d={`M9.2 13.4h.1m5.5 0h.1`} /></Component679>;
    }
  }
  var kd = {
    energized: `/videos/energized.mp4`,
    emo: `/videos/emo.mp4`,
    work: `/videos/work.mp4`,
    hungry: `/videos/hungry.mp4`,
    inspired: `/videos/inspired.mp4`,
    satisfied: `/videos/satisfied.mp4`,
    lost: `/videos/lost.mp4`,
    excited: `/videos/excited.mp4`,
    seed: `/videos/seed.mp4`,
    cozy: `/videos/satisfied.mp4`,
    coffee: `/videos/energized.mp4`,
    fire: `/videos/energized.mp4`,
    music: `/videos/emo.mp4`,
    peaceful: `/videos/satisfied.mp4`,
    love: `/videos/seed.mp4`,
    miss: `/videos/emo.mp4`,
    cheers: `/videos/hungry.mp4`,
    relief: `/videos/satisfied.mp4`
  };
  var Ad = `https://img.meituan.net/dpmobile/941163f46a1b00bb5ea0553fcab665c32013280.png.webp`;
  var jd = `dianping-lbs-success-scene-reward-count-v2`;
  var Md = Array.from({
    length: 24
  }, (e, t) => {
    let n = Math.PI * 2 * t / 24;
    let r = 92 + t % 4 * 24;
    return {
      id: t,
      x: Math.cos(n) * r,
      y: Math.sin(n) * r,
      size: 3 + t % 5,
      delay: t % 8 * 0.04
    };
  });
  var Nd = Array.from({
    length: 42
  }, (e, t) => {
    let n = -Math.PI * 0.94 + Math.PI * 1.88 * t / 41;
    let r = 144 + t % 6 * 28;
    let i = [`#ff6633`, `#ffd36a`, `#58d6b1`, `#7b61ff`, `#ff7ab7`];
    return {
      id: t,
      x: Math.cos(n) * r,
      y: Math.sin(n) * r - 24,
      color: i[t % i.length],
      rotate: -70 + t * 29 % 140,
      delay: t % 9 * 0.035
    };
  });
  var Pd = [`cozy`, `energized`, `coffee`, `inspired`, `music`];
  function Fd() {
    if (typeof window > `u`) {
      return null;
    }
    try {
      let e = window.localStorage.getItem(jd);
      if (!e) {
        return null;
      }
      let t = JSON.parse(e);
      if (t && typeof t == `object`) {
        return t;
      } else {
        return null;
      }
    } catch {
      return null;
    }
  }
  function Id(e) {
    let t = Fd();
    if (t?.scene !== e) {
      return 0;
    }
    let n = Number(t.count);
    if (Number.isFinite(n)) {
      return n;
    } else {
      return 0;
    }
  }
  function Ld(e) {
    if (!(typeof window > `u`)) {
      try {
        let t = Id(e) + 1;
        window.localStorage.setItem(jd, JSON.stringify({
          scene: e,
          count: t
        }));
      } catch {}
    }
  }
  var Rd = [`https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop`, `https://img.meituan.net/dpmobile/5e696ecc47a83293d8c1bdd2da3d7ac96799.png.webp`, `https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=80&h=80&fit=crop`, `https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop`, `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop`];
  var zd = [{
    id: 1,
    meta: `刚刚`,
    text: `有人在武康路打卡`,
    avatar: Rd[0],
    targetType: `poi`,
    poiId: `hub`,
    y: 0,
    scale: 0.9,
    delay: 0.62,
    duration: 11.4,
    depth: 2
  }, {
    id: 2,
    meta: `82m`,
    text: `emo 了`,
    avatar: Rd[1],
    targetType: `poi`,
    poiId: `park`,
    y: 34,
    scale: 0.96,
    delay: 0.86,
    duration: 9.2,
    depth: 3
  }, {
    id: 3,
    meta: `36m`,
    text: `喝了杯咖啡，好治愈`,
    avatar: Rd[2],
    targetType: `poi`,
    poiId: `coffee`,
    y: 57,
    scale: 0.92,
    delay: 1.12,
    duration: 10.2,
    depth: 3
  }, {
    id: 4,
    meta: `附近`,
    text: `3人在这里放空`,
    stack: true,
    targetType: `poi`,
    poiId: `park`,
    y: 88,
    scale: 0.92,
    delay: 1.35,
    duration: 12.6,
    depth: 2
  }, {
    id: 5,
    meta: `58m`,
    text: `想和你一起散步`,
    avatar: Rd[4],
    targetType: `poi`,
    poiId: `hub`,
    y: 113,
    scale: 0.86,
    delay: 1.58,
    duration: 13.4,
    depth: 1
  }, {
    id: 6,
    meta: `评价`,
    text: `安静咖啡馆：窗边位很舒服`,
    avatar: Rd[2],
    targetType: `review`,
    reviewId: `quiet-cafe`,
    y: 16,
    scale: 0.88,
    delay: 3.2,
    duration: 12.2,
    depth: 2
  }, {
    id: 7,
    meta: `打卡`,
    text: `复兴公园刚刚新增一次足迹`,
    stack: true,
    targetType: `poi`,
    poiId: `park`,
    y: 73,
    scale: 0.9,
    delay: 4.18,
    duration: 13.8,
    depth: 2
  }, {
    id: 8,
    meta: `笔记`,
    text: `夜色淮海中路散步线被收藏`,
    avatar: Rd[3],
    targetType: `note`,
    noteId: `street`,
    y: 128,
    scale: 0.84,
    delay: 5.05,
    duration: 15,
    depth: 1
  }, {
    id: 9,
    meta: `320m`,
    text: `隐藏酒馆有人说适合小坐`,
    avatar: Rd[1],
    targetType: `poi`,
    poiId: `bar`,
    y: 45,
    scale: 0.9,
    delay: 6.1,
    duration: 14.4,
    depth: 3
  }];
  var Bd = [`全部`, `咖啡馆`, `公园绿地`, `酒吧小酌`, `CityWalk`, `攻略`];
  var Vd = [`美食`, `酒店`, `休闲娱乐`, `景点`, `美食套餐`, `其它套餐`, `笔记`, `攻略`, `榜单`];
  var Hd = 8;
  var Ud = 8300;
  var Wd = [`4 / 3`, `1 / 1`, `3 / 4`, `5 / 4`, `4 / 5`, `6 / 5`, `7 / 6`, `3 / 4`];
  var Gd = {
    blackPearl: `https://img.meituan.net/dpmobile/51253e0004ee0be70e5524188adb620717467.png.webp`,
    dianpingRank: `https://img.meituan.net/dpmobile/26c663fef21d223674c9946564f0a63f18948.png.webp`,
    mustEat: `https://img.meituan.net/dpmobile/bd3a005f369c955307b7e848169f4d2d14780.png.webp`
  };
  var Kd = `https://img.meituan.net/dpmobile/8e847c2ff323c2a8799a62badad8798d50695.png.webp`;
  var qd = new Set([`poi`]);
  var Jd = new Set([`food`, `coffee`, `bar`]);
  var Yd = new Set([`美食`, `美食套餐`]);
  var Xd = new Set(Vd);
  var Zd = {
    list: `榜单`,
    note: `笔记`,
    route: `攻略`
  };
  var Qd = {
    bar: `美食`,
    coffee: `美食`,
    food: `美食`,
    list: `榜单`,
    note: `笔记`,
    park: `景点`,
    relax: `休闲娱乐`,
    walk: `攻略`
  };
  var $d = ni;
  var ef = ti;
  var tf = {
    cozy: {
      lines: [`这一刻，`, `在{place}慢下来`],
      feed: `顺着{place}的松弛感，给你找了安静、好坐、适合慢逛的去处`,
      ai: `想找点更适合{label}的地方吗?`
    },
    emo: {
      lines: [`这一刻，`, `城市陪你安静一会儿`],
      feed: `避开太吵的地方，优先推荐能散心、能独处、能吃口热的附近去处`,
      ai: `想找个能接住{label}的地方吗?`
    },
    hungry: {
      lines: [`这一刻，`, `胃口替你做了决定`],
      feed: `按{place}附近的口味、营业状态和热度，先把能立刻吃上的店排前面`,
      ai: `想现在就吃点对味的吗?`
    },
    coffee: {
      lines: [`这一刻，`, `被咖啡香重新点亮`],
      feed: `围绕{place}附近的咖啡、轻食和安静座位，给你接上下一段状态`,
      ai: `想找杯更提神的咖啡吗?`
    },
    work: {
      lines: [`这一刻，`, `下班后的风接住你`],
      feed: `把加班后的恢复感放前面，推荐热汤、夜宵、按摩和能短暂停靠的地方`,
      ai: `想找个下班后回血的地方吗?`
    },
    energized: {
      lines: [`这一刻，`, `能量还在往前跑`],
      feed: `优先推荐{place}附近更热闹、更有参与感、适合继续出发的去处`,
      ai: `想继续把能量用在好地方吗?`
    },
    inspired: {
      lines: [`这一刻，`, `灵感在街角亮起`],
      feed: `按灵感、拍照、展览和新鲜感排序，给你找附近更值得记录的地方`,
      ai: `想找点能继续激发灵感的吗?`
    },
    music: {
      lines: [`这一刻，`, `声音把夜色调柔了`],
      feed: `优先推荐有音乐、灯光和夜间氛围的附近去处，适合继续沉进去`,
      ai: `想找个更有氛围的地方吗?`
    },
    love: {
      lines: [`这一刻，`, `想把喜欢留在这里`],
      feed: `给你挑了更适合分享、约会、拍照和慢慢走的附近去处`,
      ai: `想把这份喜欢延长一点吗?`
    }
  };
  var nf = {
    relief: `cozy`,
    peaceful: `cozy`,
    satisfied: `hungry`,
    cheers: `music`,
    miss: `emo`,
    lost: `inspired`,
    seed: `inspired`,
    fire: `energized`,
    excited: `energized`
  };
  var rf = {
    cozy: [{
      id: `slow-cafe`,
      type: `poi`,
      category: `coffee`,
      title: `{place}窗边慢咖啡`,
      badge: `安静好坐`,
      image: `https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=420&h=360&fit=crop`,
      distance: `260m`,
      score: `4.8`,
      reason: `适合一个人把节奏放慢`,
      tags: [`美食`, `休闲娱乐`]
    }, {
      id: `soft-walk`,
      type: `route`,
      category: `walk`,
      title: `{place}低强度散步线`,
      badge: `15分钟`,
      image: `https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=420&h=360&fit=crop`,
      distance: `3个点位`,
      score: null,
      reason: `适合不赶路地走一段`,
      tags: [`攻略`, `景点`]
    }, {
      id: `quiet-note`,
      type: `note`,
      category: `note`,
      title: `在{place}找到一张很舒服的椅子`,
      user: `慢慢来的人`,
      avatar: Rd[0],
      likes: 724,
      image: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=420&h=360&fit=crop`,
      reason: `适合发呆`,
      tags: [`笔记`, `休闲娱乐`]
    }, {
      id: `garden-table`,
      type: `poi`,
      category: `park`,
      title: `{place}附近小花园座位`,
      badge: `适合呼吸`,
      image: `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=420&h=360&fit=crop`,
      distance: `480m`,
      score: `4.6`,
      reason: `适合把城市声音调低`,
      tags: [`景点`, `休闲娱乐`]
    }],
    emo: [{
      id: `warm-noodle`,
      type: `poi`,
      category: `food`,
      title: `{place}热汤面小店`,
      badge: `深夜热乎`,
      image: `https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=420&h=360&fit=crop`,
      distance: `310m`,
      score: `4.7`,
      reason: `适合先吃口热的缓一缓`,
      tags: [`美食`]
    }, {
      id: `quiet-bar`,
      type: `poi`,
      category: `bar`,
      title: `{place}低声小酒馆`,
      badge: `不吵`,
      image: `https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=420&h=360&fit=crop`,
      distance: `520m`,
      score: `4.6`,
      reason: `适合一个人坐在角落`,
      tags: [`美食`, `休闲娱乐`]
    }, {
      id: `emo-walk-note`,
      type: `note`,
      category: `note`,
      title: `{place}夜里适合散心的三段路`,
      user: `路过的鲸`,
      avatar: Rd[1],
      likes: 612,
      image: `https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=420&h=360&fit=crop`,
      reason: `适合消化情绪`,
      tags: [`笔记`, `攻略`]
    }, {
      id: `late-dessert`,
      type: `poi`,
      category: `food`,
      title: `{place}附近糖水铺`,
      badge: `甜一点`,
      image: `https://images.unsplash.com/photo-1509440159596-0249088772ff?w=420&h=360&fit=crop`,
      distance: `390m`,
      score: `4.5`,
      reason: `适合给今天一个温柔收尾`,
      tags: [`美食`]
    }],
    hungry: [{
      id: `hotpot`,
      type: `poi`,
      category: `food`,
      title: `{place}口碑火锅店`,
      badge: `高分热榜`,
      image: `https://images.unsplash.com/photo-1555126634-323283e090fa?w=420&h=360&fit=crop`,
      distance: `420m`,
      score: `4.8`,
      reason: `适合立刻开吃`,
      tags: [`美食`, `榜单`]
    }, {
      id: `night-snack`,
      type: `deal`,
      category: `food`,
      title: `营业到凌晨的夜宵套餐`,
      badge: `美食套餐`,
      image: `https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=420&h=360&fit=crop`,
      distance: `560m`,
      score: `4.6`,
      reason: `适合把饿意快速解决`,
      groupPrice: `¥68`,
      originalPrice: `¥98`,
      discount: `6.9折`,
      tags: [`美食套餐`, `美食`]
    }, {
      id: `local-rice`,
      type: `poi`,
      category: `food`,
      title: `{place}附近下饭小馆`,
      badge: `出餐快`,
      image: `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=420&h=360&fit=crop`,
      distance: `290m`,
      score: `4.7`,
      reason: `适合不纠结地吃饱`,
      tags: [`美食`]
    }, {
      id: `food-note`,
      type: `note`,
      category: `note`,
      title: `这份{place}附近夜宵清单很能打`,
      user: `饭点雷达`,
      avatar: Rd[3],
      likes: 936,
      image: `https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=420&h=360&fit=crop`,
      reason: `适合直接照着点`,
      tags: [`笔记`, `攻略`, `美食`]
    }],
    coffee: [{
      id: `focus-cafe`,
      type: `poi`,
      category: `coffee`,
      title: `{place}手冲咖啡店`,
      badge: `提神友好`,
      image: `https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=420&h=360&fit=crop`,
      distance: `240m`,
      score: `4.9`,
      reason: `适合重新启动一下`,
      tags: [`美食`, `休闲娱乐`]
    }, {
      id: `window-work`,
      type: `poi`,
      category: `coffee`,
      title: `{place}窗边办公位`,
      badge: `有插座`,
      image: `https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=420&h=360&fit=crop`,
      distance: `360m`,
      score: `4.6`,
      reason: `适合坐下来处理点事`,
      tags: [`休闲娱乐`]
    }, {
      id: `bakery-cafe`,
      type: `note`,
      category: `note`,
      title: `{place}附近咖啡和面包香气路线`,
      user: `咖啡因同学`,
      avatar: Rd[2],
      likes: 805,
      image: `https://images.unsplash.com/photo-1509440159596-0249088772ff?w=420&h=360&fit=crop`,
      reason: `适合边喝边走`,
      tags: [`笔记`, `美食`]
    }],
    work: [{
      id: `after-work-massage`,
      type: `poi`,
      category: `relax`,
      title: `{place}下班回血按摩`,
      badge: `放松肩颈`,
      image: `https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=420&h=360&fit=crop`,
      distance: `460m`,
      score: `4.7`,
      reason: `适合先把班味卸下来`,
      tags: [`休闲娱乐`]
    }, {
      id: `late-canteen`,
      type: `poi`,
      category: `food`,
      title: `{place}热饭小馆`,
      badge: `营业较晚`,
      image: `https://images.unsplash.com/photo-1555992336-fb0d29498b13?w=420&h=360&fit=crop`,
      distance: `330m`,
      score: `4.5`,
      reason: `适合加班后补一口热的`,
      tags: [`美食`]
    }, {
      id: `work-rank`,
      type: `list`,
      category: `list`,
      title: `附近下班回血榜单`,
      badge: `榜单`,
      image: `https://images.unsplash.com/photo-1566073771259-6a8506099945?w=420&h=360&fit=crop`,
      distance: `10个去处`,
      score: null,
      reason: `按放松、近、少排队排序`,
      tags: [`榜单`, `攻略`]
    }],
    energized: [{
      id: `city-energy`,
      type: `route`,
      category: `walk`,
      title: `{place}活力夜游线`,
      badge: `热闹路线`,
      image: `https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=420&h=360&fit=crop`,
      distance: `4个点位`,
      score: null,
      reason: `适合继续往前走`,
      tags: [`攻略`, `景点`]
    }, {
      id: `live-house`,
      type: `poi`,
      category: `bar`,
      title: `{place}附近现场音乐小馆`,
      badge: `氛围在线`,
      image: `https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=420&h=360&fit=crop`,
      distance: `620m`,
      score: `4.7`,
      reason: `适合把能量继续点燃`,
      tags: [`休闲娱乐`, `美食`]
    }, {
      id: `active-list`,
      type: `list`,
      category: `list`,
      title: `{place}附近人气热榜`,
      badge: `榜单`,
      image: `https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=420&h=360&fit=crop`,
      distance: `15个去处`,
      score: null,
      reason: `适合跟着热度走`,
      tags: [`榜单`]
    }],
    inspired: [{
      id: `gallery-line`,
      type: `route`,
      category: `walk`,
      title: `{place}小画廊灵感线`,
      badge: `安静路线`,
      image: `https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=420&h=360&fit=crop`,
      distance: `2条路线`,
      score: null,
      reason: `适合边看边记一点想法`,
      tags: [`攻略`, `景点`]
    }, {
      id: `creative-note`,
      type: `note`,
      category: `note`,
      title: `{place}附近这些角落很适合出片`,
      user: `灵感收集员`,
      avatar: Rd[4],
      likes: 1032,
      image: `https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=420&h=360&fit=crop`,
      reason: `适合记录此刻`,
      tags: [`笔记`, `攻略`]
    }, {
      id: `book-corner`,
      type: `poi`,
      category: `coffee`,
      title: `{place}独立书店咖啡`,
      badge: `适合写字`,
      image: `https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=420&h=360&fit=crop`,
      distance: `520m`,
      score: `4.7`,
      reason: `适合把灵感落下来`,
      tags: [`休闲娱乐`, `美食`]
    }],
    music: [{
      id: `jazz-night`,
      type: `poi`,
      category: `bar`,
      title: `{place}Jazz 夜场`,
      badge: `轻微醺`,
      image: `https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=420&h=360&fit=crop`,
      distance: `610m`,
      score: `4.8`,
      reason: `适合坐到灯光变软`,
      tags: [`美食`, `休闲娱乐`]
    }, {
      id: `music-note`,
      type: `note`,
      category: `note`,
      title: `{place}附近适合听歌散步的路`,
      user: `耳机漫游`,
      avatar: Rd[1],
      likes: 689,
      image: `https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=420&h=360&fit=crop`,
      reason: `适合继续沉进去`,
      tags: [`笔记`, `攻略`]
    }, {
      id: `music-drink-set`,
      type: `deal`,
      category: `bar`,
      title: `双杯小酌音乐套餐`,
      badge: `其它套餐`,
      image: `https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=420&h=360&fit=crop`,
      distance: `780m`,
      score: `4.6`,
      reason: `适合从听歌接到微醺`,
      groupPrice: `¥128`,
      originalPrice: `¥188`,
      discount: `6.8折`,
      tags: [`其它套餐`, `休闲娱乐`]
    }],
    love: [{
      id: `date-cafe`,
      type: `poi`,
      category: `coffee`,
      title: `{place}约会窗边位`,
      badge: `氛围舒服`,
      image: `https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=420&h=360&fit=crop`,
      distance: `380m`,
      score: `4.7`,
      reason: `适合把喜欢说慢一点`,
      tags: [`美食`, `休闲娱乐`]
    }, {
      id: `sweet-note`,
      type: `note`,
      category: `note`,
      title: `{place}附近适合两个人慢走的路线`,
      user: `小路同学`,
      avatar: Rd[0],
      likes: 1186,
      image: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=420&h=360&fit=crop`,
      reason: `适合分享给喜欢的人`,
      tags: [`笔记`, `攻略`]
    }, {
      id: `sweet-dessert`,
      type: `deal`,
      category: `food`,
      title: `{place}甜品双人套餐`,
      badge: `美食套餐`,
      image: `https://images.unsplash.com/photo-1509440159596-0249088772ff?w=420&h=360&fit=crop`,
      distance: `420m`,
      score: `4.8`,
      reason: `适合把此刻变甜一点`,
      groupPrice: `¥88`,
      originalPrice: `¥128`,
      discount: `6.9折`,
      tags: [`美食套餐`, `美食`]
    }]
  };
  var af = {
    late_work: [{
      query: `周边适合深夜买醉的酒吧`,
      tag: `#好店推荐`
    }, {
      query: `营业到凌晨两点的大排档`,
      tag: `#周边探索`
    }, {
      query: `平凉路上口碑火锅店`,
      tag: `#口碑推荐`
    }],
    lunch: [{
      query: `附近不用排太久的工作日午餐`,
      tag: `#快速决策`
    }, {
      query: `人均80以内评分高的简餐`,
      tag: `#好店推荐`
    }, {
      query: `附近适合多人聚餐的本帮菜`,
      tag: `#口碑推荐`
    }],
    local: [{
      query: `附近适合一个人放空的咖啡馆`,
      tag: `#好店推荐`
    }, {
      query: `淮海中路附近口碑甜品店`,
      tag: `#口碑推荐`
    }, {
      query: `步行10分钟内适合随便逛逛的地方`,
      tag: `#周边探索`
    }],
    citytrip: [{
      query: `附近适合拍照的CityWalk路线`,
      tag: `#周边探索`
    }, {
      query: `武康路周边小众咖啡和买手店`,
      tag: `#好店推荐`
    }, {
      query: `这附近收藏量高的漫游攻略`,
      tag: `#口碑推荐`
    }],
    domestic: [{
      query: `王府井附近适合刚到北京第一顿的餐厅`,
      tag: `#好店推荐`
    }, {
      query: `王府井步行可达的北京旅行打卡点`,
      tag: `#周边探索`
    }, {
      query: `东城区本地人评价高的北京菜馆`,
      tag: `#口碑推荐`
    }],
    overseas: [{
      query: `六本木附近适合第一次去的餐厅`,
      tag: `#好店推荐`
    }, {
      query: `东京六本木夜景和美术馆路线`,
      tag: `#周边探索`
    }, {
      query: `游客口碑高的东京本地特色店`,
      tag: `#口碑推荐`
    }],
    weekend: [{
      query: `周末适合慢慢坐一下午的地方`,
      tag: `#好店推荐`
    }, {
      query: `附近适合散步晒太阳的公园`,
      tag: `#周边探索`
    }, {
      query: `收藏量高的周末松弛攻略`,
      tag: `#口碑推荐`
    }],
    commute: [{
      query: `下班路上顺路吃点什么`,
      tag: `#快速决策`
    }, {
      query: `地铁口附近不用等位的餐厅`,
      tag: `#周边探索`
    }, {
      query: `通勤路线上口碑咖啡店`,
      tag: `#口碑推荐`
    }],
    cafe: [{
      query: `附近适合久坐办公的咖啡馆`,
      tag: `#好店推荐`
    }, {
      query: `安福路附近手冲咖啡口碑店`,
      tag: `#口碑推荐`
    }, {
      query: `咖啡馆周边顺路可逛的小店`,
      tag: `#周边探索`
    }],
    park: [{
      query: `附近适合散步后吃点轻食的店`,
      tag: `#好店推荐`
    }, {
      query: `公园周边适合发呆的长椅路线`,
      tag: `#周边探索`
    }, {
      query: `附近评价高的亲子友好餐厅`,
      tag: `#口碑推荐`
    }],
    default: [{
      query: `附近更适合现在心情的好去处`,
      tag: `#周边探索`
    }, {
      query: `步行10分钟内口碑高的店`,
      tag: `#口碑推荐`
    }, {
      query: `附近适合一个人坐一会儿的地方`,
      tag: `#好店推荐`
    }]
  };
  function LbsSuccessPage({
    data: e,
    scene: t = `default`,
    onClose: n
  }) {
    let r = it();
    let i = tt();
    let [a, o] = (0, v.useState)(() => e?.emotion?.id || null);
    let [s, c] = (0, v.useState)(true);
    let [l, u] = (0, v.useState)(false);
    let [d, f] = (0, v.useState)(false);
    let [p, m] = (0, v.useState)(``);
    let [h, g] = (0, v.useState)(``);
    let [_, y] = (0, v.useState)(false);
    let [b, x] = (0, v.useState)(false);
    let [S, C] = (0, v.useState)(false);
    let [w, T] = (0, v.useState)(``);
    let [E, D] = (0, v.useState)(Bd[0]);
    let [O, k] = (0, v.useState)([]);
    let [A, j] = (0, v.useState)(false);
    let [M, N] = (0, v.useState)(0);
    let [P, ee] = (0, v.useState)(Hd);
    let [F, I] = (0, v.useState)(false);
    let [te, ne] = (0, v.useState)(false);
    let [re, ie] = (0, v.useState)(null);
    let [ae] = (0, v.useState)(() => Date.now());
    let oe = (0, v.useRef)(false);
    let se = (0, v.useRef)(false);
    let L = e?.scene || t || `default`;
    let R = (0, v.useMemo)(() => er(L), [L]);
    let z = e?.landmark || R.landmark || $n(L);
    let ce = (0, v.useMemo)(() => df(L), [L]);
    let le = !a;
    let ue = ce[0] || B.cozy;
    let de = a && (B[a] || e?.emotion) || ue;
    let fe = a ? de?.label : `待补充`;
    let pe = Pf(e?.timestamp);
    let me = kd[de?.id] || kd.cozy;
    let he = new URLSearchParams(i.search).has(`scene`);
    let ge = i.state?.restored === true && !he;
    let _e = (0, v.useMemo)(() => nr(L), [L]);
    let ve = i.state?.lbsPhoto || e?.photo || null;
    let ye = (0, v.useMemo)(() => ({
      ...(e || {}),
      emotion: a ? de : e?.emotion || null,
      landmark: z,
      photo: ve,
      timestamp: e?.timestamp || ae,
      scene: L
    }), [ve, e, de, ae, z, L, a]);
    let be = (0, v.useMemo)(() => le ? ff(z, L) : pf(de, z, L), [de, z, le, L]);
    let xe = (0, v.useMemo)(() => mf(de, z, L), [de, z, L]);
    let Se = (0, v.useMemo)(() => xf(L, z, de), [de, z, L]);
    let Ce = (0, v.useMemo)(() => Tf(E, O, xe), [E, xe, O]);
    let we = af[L] || af.default;
    let Te = O.length === 0 ? `全部灵感` : O.length === 1 ? O[0] : `${O.length}个灵感`;
    let Ee = (0, v.useMemo)(() => Array.from({
      length: P
    }, (e, t) => {
      let n = Ce[(t + M) % Ce.length];
      return {
        ...n,
        feedIndex: t,
        instanceId: `${n.id}-${Math.floor(t / xe.length)}-${t}`
      };
    }), [xe.length, M, Ce, P]);
    (0, v.useEffect)(() => {
      if (l || d) {
        return;
      }
      let e = window.setTimeout(() => {
        f(true);
      }, Ud);
      return () => window.clearTimeout(e);
    }, [d, l]);
    (0, v.useEffect)(() => {
      if (!_e || ge || Id(L) > 0) {
        return;
      }
      let e = window.setTimeout(() => {
        Ld(L);
        ie(L);
      }, 720);
      return () => window.clearTimeout(e);
    }, [ge, L, _e]);
    let De = e => {
      T(e);
      window.setTimeout(() => T(``), 1400);
    };
    let Oe = () => {
      if (!oe.current) {
        oe.current = true;
        I(true);
        window.setTimeout(() => {
          ee(e => e + Hd);
          I(false);
          oe.current = false;
        }, 560);
      }
    };
    let ke = e => {
      let {
        scrollTop: t,
        scrollHeight: n,
        clientHeight: r
      } = e.currentTarget;
      let i = t > 18;
      if (se.current !== i) {
        se.current = i;
        ne(i);
      }
      if (t + r >= n - 120) {
        Oe();
      }
    };
    let Ae = () => {
      c(e => {
        let t = !e;
        De(t ? `已设为公开可见` : `已设为仅自己可见`);
        return t;
      });
    };
    let je = () => {
      y(true);
    };
    let Me = e => {
      let t = e.trim();
      if (!t) {
        De(`先输入想问点仔的问题`);
        return;
      }
      u(false);
      g(t);
    };
    let Ne = e => {
      e.preventDefault();
      Me(p);
    };
    let Pe = () => {
      Me(`帮我语音搜索${z}附近适合${a ? de?.label : `现在这份心情`}的好去处`);
    };
    let Fe = () => {
      f(false);
      u(true);
    };
    let Ie = () => {
      De(`已完成`);
      window.setTimeout(() => n?.(), 360);
    };
    let Le = e => {
      let t = {
        ...(i.state || {}),
        lbsData: ye,
        lbsScene: L,
        restored: true
      };
      if (i.pathname !== `/lbs-success-v2`) {
        r(`/lbs-success-v2`, {
          state: t
        });
        n?.();
        window.setTimeout(() => r(e), 0);
        return;
      }
      r(`/lbs-success-v2`, {
        replace: true,
        state: t
      });
      window.setTimeout(() => r(e), 0);
    };
    let Re = () => {
      De(`已打开打卡记录`);
      window.setTimeout(() => {
        Le(`/my-checkins`);
      }, 180);
    };
    let ze = () => {
      De(`已打开附近同频`);
      window.setTimeout(() => {
        Le(`/nearby-resonance-v2`);
      }, 180);
    };
    let Be = () => {
      De(`已打开${R.mapName}`);
      window.setTimeout(() => {
        Le(`/emotion-heatmap`);
      }, 180);
    };
    let Ve = () => {
      let e = {
        ...(i.state || {}),
        lbsData: ye,
        lbsScene: L,
        restored: true,
        lbsPhoto: ve
      };
      let t = {
        fromLbsSuccess: true,
        returnState: e
      };
      if (i.pathname !== `/lbs-success-v2`) {
        r(`/lbs-success-v2`, {
          state: e
        });
        n?.();
        window.setTimeout(() => {
          r(`/footprint-camera`, {
            state: t
          });
        }, 0);
        return;
      }
      r(`/lbs-success-v2`, {
        replace: true,
        state: e
      });
      window.setTimeout(() => {
        r(`/footprint-camera`, {
          state: t
        });
      }, 0);
    };
    let He = () => {
      x(true);
    };
    let Ue = e => {
      Le(e.type === `note` ? `/note/${encodeURIComponent(e.sourceId || e.id)}` : e.type === `deal` ? `/deal/${encodeURIComponent(e.sourceId || e.id)}` : Qr($r(e)));
    };
    let We = e => {
      if (e.targetType === `review` || e.meta === `评价`) {
        Le(`/review/${encodeURIComponent(e.reviewId || e.id)}`);
        return;
      }
      if (e.targetType === `note` || e.meta === `笔记`) {
        Le(`/note/${encodeURIComponent(e.noteId || e.sourceId || e.id)}`);
        return;
      }
      Le(Qr($r(e)));
    };
    let Ge = () => {
      N(e => e + 3);
      ee(Hd);
      De(`已换一组推荐`);
    };
    let Ke = e => {
      D(e);
      N(0);
      ee(Hd);
    };
    let qe = e => {
      k(t => t.includes(e) ? t.filter(t => t !== e) : [...t, e]);
      N(0);
      ee(Hd);
    };
    let Je = () => {
      k([]);
      N(0);
      ee(Hd);
    };
    let Ye = e => {
      if (e?.id) {
        o(e.id);
        C(false);
        N(0);
        ee(Hd);
      }
    };
    const Component680 = `div`;
    const Component681 = `div`;
    const Component682 = `div`;
    const Component683 = `div`;
    const Component684 = `div`;
    const Component685 = `span`;
    const Component686 = `div`;
    const Component687 = `span`;
    const Component688 = `div`;
    const Component689 = `div`;
    const Component690 = `img`;
    const Component691 = `button`;
    const Component692 = `button`;
    const Component693 = `section`;
    const Component694 = `h1`;
    const Component695 = `span`;
    const Component696 = `button`;
    const Component697 = `button`;
    const Component698 = `div`;
    const Component699 = `header`;
    const Component700 = `section`;
    const Component701 = `video`;
    const Component702 = `div`;
    const Component703 = `span`;
    const Component704 = `br`;
    const Component705 = `span`;
    const Component706 = `p`;
    const Component707 = `i`;
    const Component708 = `div`;
    const Component709 = `section`;
    const Component710 = `span`;
    const Component711 = `i`;
    const Component712 = `button`;
    const Component713 = `span`;
    const Component714 = `b`;
    const Component715 = `button`;
    const Component716 = `span`;
    const Component717 = `button`;
    const Component718 = `section`;
    const Component719 = `h2`;
    const Component720 = `p`;
    const Component721 = `button`;
    const Component722 = `div`;
    const Component723 = `div`;
    const Component724 = `button`;
    const Component725 = `div`;
    const Component726 = `span`;
    const Component727 = `button`;
    const Component728 = `button`;
    const Component729 = `button`;
    const Component730 = `div`;
    const Component731 = `div`;
    const Component732 = `div`;
    const Component733 = `div`;
    const Component734 = `div`;
    const Component735 = `span`;
    const Component736 = `span`;
    const Component737 = `span`;
    const Component738 = `div`;
    const Component739 = `section`;
    const Component740 = `main`;
    const Component741 = `span`;
    const Component742 = `strong`;
    const Component743 = `em`;
    const Component744 = `span`;
    const Component745 = `i`;
    const Component746 = `button`;
    const Component747 = `div`;
    const Component748 = `div`;
    const Component749 = `button`;
    const Component750 = `div`;
    const Component751 = `span`;
    const Component752 = `h3`;
    const Component753 = `p`;
    const Component754 = `div`;
    const Component755 = `button`;
    const Component756 = `div`;
    const Component757 = `strong`;
    const Component758 = `span`;
    const Component759 = `button`;
    const Component760 = `div`;
    const Component761 = `input`;
    const Component762 = `button`;
    const Component763 = `button`;
    const Component764 = `form`;
    const Component765 = `section`;
    const Component766 = `div`;
    const Component767 = `div`;
    return <Component767 className={`lbs-success-v2-page ${ge ? `is-restored` : ``}`} style={{
      "--mood-color": de?.color || `#52D08D`
    }}><Component680 className={`lbs-success-v2-bg`} /><Component681 className={`lbs-success-v2-wash`} /><Component682 className={`lbs-success-v2-noise`} /><Component683 className={`lbs-success-v2-particle`} aria-hidden={`true`} /><Component684 className={`lbs-success-v2-ripple`} aria-hidden={`true`} /><Component740 className={`lbs-success-v2-scroll`} onScroll={ke}><Component693 className={`lbs-success-v2-sticky-head ${te ? `is-active` : ``}`} aria-label={`当前打卡地点`}><Component689 className={`lbs-success-v2-sticky-copy`}><Component686 className={`lbs-success-v2-place-row`}><Ff /><Component685>{z}</Component685></Component686><Component688 className={`lbs-success-v2-time-row`}><If /><Component687>{`刚刚 · `}{pe}</Component687></Component688></Component689><Component691 className={`lbs-success-v2-avatar-ring ${S ? `is-open` : ``} ${le ? `is-carousel` : ``}`} type={`button`} aria-label={le ? `补充心情` : `切换情绪`} aria-expanded={S} onClick={() => C(e => !e)}>{le ? <_Component31 emotions={ce} /> : <Component690 src={de?.picUrl} alt={de?.label} />}</Component691><Component692 className={`lbs-success-v2-header-done`} type={`button`} aria-label={`完成`} onClick={Ie}><Hf /></Component692>{S && <Or className={`lbs-success-v2-emotion-popover`} title={le ? `补充心情` : `切换情绪`} selectedEmotionId={a} currentEmotion={de} empty={le} onSelect={Ye} />}</Component693><Component699 className={`lbs-success-v2-hero`}><Component694>{`你的此刻 · `}{fe}</Component694><Component698 className={`lbs-success-v2-saved`}><Component695>{`已记录到足迹`}</Component695><Lf /><Component696 className={`lbs-success-v2-nearby-link`} type={`button`} onClick={ze}>{`附近 6 个同频的人`}</Component696><Component697 className={`lbs-success-v2-emotion-map-link`} type={`button`} onClick={Be}>{`打开`}{R.mapName}</Component697></Component698></Component699><Component700 className={`lbs-success-v2-bullet-stage`} aria-label={`附近动态`}>{Se.map(e => <Mf item={e} onOpen={We} key={e.id} />)}</Component700><Component709 className={`lbs-success-v2-moment ${le ? `is-supplement` : ``}`}>{le ? <V.Fragment><_Component32 options={ce} onMore={() => C(true)} onSelect={e => {
              Ye(e);
              De(`已补充心情：${e.label}`);
            }} /><_Component33 photo={ve} onPhoto={Ve} onNote={He} /></V.Fragment> : <V.Fragment><Component702 className={`lbs-success-v2-video-card`}><Component701 src={me} autoPlay={true} loop={true} muted={true} playsInline={true} className={`lbs-success-v2-video`} /></Component702><Component708 className={`lbs-success-v2-copy-card`}><Component703 className={`lbs-success-v2-card-kicker`}>{`你的此刻 · `}{fe}</Component703><Component706>{be.momentLines.map((e, t) => <Component705 key={e}>{e}{t < be.momentLines.length - 1 && <Component704 />}</Component705>)}</Component706><Component707 /></Component708><_Component33 photo={ve} onPhoto={Ve} onNote={He} /></V.Fragment>}</Component709><Component718 className={`lbs-success-v2-actions`} aria-label={`打卡操作`}><Component712 className={`lbs-success-v2-public ${s ? `is-on` : ``}`} type={`button`} aria-pressed={s} onClick={Ae}><Bf /><Component710>{s ? `公开` : `私密`}</Component710><Component711 /></Component712><Component715 className={`lbs-success-v2-share`} type={`button`} onClick={je}><Vf /><Component713>{`分享此刻`}</Component713><Component714 aria-hidden={`true`} /></Component715><Component717 className={`lbs-success-v2-invite`} type={`button`} onClick={Re}><Uf /><Component716>{`打卡记录`}</Component716></Component717></Component718><Component739 className={`lbs-success-v2-feed`}><Component723 className={`lbs-success-v2-feed-head`}><Component719>{`发现灵感`}</Component719><Component722 className={`lbs-success-v2-feed-side`}><Component720>{be.feedSubtitle}</Component720><Component721 type={`button`} onClick={Ge}>{`换一换`}<Wf /></Component721></Component722></Component723><Component731 className={`lbs-success-v2-filter-row ${A ? `is-open` : ``}`}><Component725 className={`lbs-success-v2-tabs`} aria-label={`推荐分类`}>{Bd.map(e => <Component724 className={e === E ? `is-active` : ``} type={`button`} onClick={() => Ke(e)} key={e}>{e}</Component724>)}</Component725><Component727 className={`lbs-success-v2-inspiration-trigger ${A ? `is-open` : ``}`} type={`button`} onClick={() => j(e => !e)} aria-expanded={A} aria-label={`切换灵感类型`}><_Component34 /><Component726>{Te}</Component726></Component727>{A && <Component730 className={`lbs-success-v2-inspiration-popover`}><Component728 className={O.length === 0 ? `is-active` : ``} type={`button`} onClick={Je}>{`全部灵感`}</Component728>{Vd.map(e => <Component729 className={O.includes(e) ? `is-active` : ``} type={`button`} onClick={() => qe(e)} key={e}>{e}</Component729>)}</Component730>}</Component731><Component734 className={`lbs-success-v2-waterfall`}><Component732 className={`lbs-success-v2-waterfall-col`}>{Ee.filter((e, t) => t % 2 == 0).map(e => <Nf item={e} index={e.feedIndex} onOpen={Ue} key={e.instanceId} />)}</Component732><Component733 className={`lbs-success-v2-waterfall-col`}>{Ee.filter((e, t) => t % 2 == 1).map(e => <Nf item={e} index={e.feedIndex} onOpen={Ue} key={e.instanceId} />)}</Component733></Component734>{F && <Component738 className={`lbs-success-v2-loading`} aria-label={`正在加载更多推荐`}><Component735 /><Component736 /><Component737 /></Component738>}</Component739></Component740><Component746 className={`lbs-success-v2-ai-entry ${d ? `is-collapsed` : ``}`} type={`button`} onClick={Fe} aria-label={`打开 AI 推荐`}><Component741 className={`lbs-success-v2-ai-icon`}>{`✦`}</Component741><Component744><Component742>{be.aiEntry}</Component742><Component743>{`找好店，问点仔AI`}</Component743></Component744><Component745 aria-hidden={`true`} /></Component746><Component747 className={`lbs-success-v2-home-indicator`} aria-hidden={`true`} />{w && <Component748 className={`lbs-success-v2-toast`}>{w}</Component748>}{re === L && _e && <_Component35 reward={_e} onClose={() => ie(null)} />}<Dd open={_} title={`分享此刻`} subtitle={be.shareText} posterImage={Ad} posterAlt={`大众点评打卡成功分享海报`} downloadName={`dianping-checkin-success.png`} onClose={() => y(false)} />{l && <Component766 className={`lbs-success-v2-ai-layer`}><Component749 className={`lbs-success-v2-ai-scrim`} type={`button`} aria-label={`关闭 AI 推荐`} onClick={() => u(false)} /><Component765 className={`lbs-success-v2-ai-sheet`} aria-label={`AI 推荐`}><Component750 className={`lbs-success-v2-sheet-handle`} /><Component756 className={`lbs-success-v2-sheet-title`}><Component751>{`✦`}</Component751><Component754><Component752>{`问点仔猜你想搜`}</Component752><Component753>{`根据当前位置、时间和刚刚的心情生成`}</Component753></Component754><Component755 type={`button`} onClick={() => u(false)}>{`×`}</Component755></Component756><Component760 className={`lbs-success-v2-ai-list`}>{we.map(e => <Component759 className={`lbs-success-v2-ai-card`} type={`button`} onClick={() => Me(e.query)} key={e.query}><Component757>{e.query}</Component757><Component758>{e.tag}</Component758></Component759>)}</Component760><Component764 className={`lbs-success-v2-ai-searchbar`} onSubmit={Ne}><Component761 value={p} onChange={e => m(e.target.value)} placeholder={`发现周边好去处，问点仔`} /><Component762 className={`lbs-success-v2-ai-ask`} type={`submit`} aria-label={`提问`}><Gf /></Component762><Component763 className={`lbs-success-v2-ai-voice`} type={`button`} aria-label={`语音搜索`} onClick={Pe}><Kf /></Component763></Component764></Component765></Component766>}{h && <Sd emotion={de} landmark={z} initialQuery={h} onClose={() => g(``)} />}{b && <NotePublishStaticOverlay onClose={() => x(false)} />}</Component767>;
  }
  function _Component35({
    reward: e,
    onClose: t
  }) {
    let [n, r] = (0, v.useState)(false);
    let i = e.fallbackImage || e.image;
    let a = !!e.video && !n;
    let o = !!a || !!i;
    const Component768 = `button`;
    const Component769 = `span`;
    const Component770 = `span`;
    const Component771 = `span`;
    const Component772 = `i`;
    const Component773 = `b`;
    const Component774 = `div`;
    const Component775 = `video`;
    const Component776 = `img`;
    const Component777 = `button`;
    const Component778 = `button`;
    const Component779 = `span`;
    const Component780 = `div`;
    const Component781 = `span`;
    const Component782 = `h2`;
    const Component783 = `p`;
    const Component784 = `strong`;
    const Component785 = `span`;
    const Component786 = `div`;
    const Component787 = `span`;
    const Component788 = `div`;
    const Component789 = `button`;
    const Component790 = `section`;
    const Component791 = `div`;
    return <Component791 className={`lbs-success-v2-reward-layer is-${e.type} ${o ? `has-image` : ``} ${a ? `has-video` : ``}`}><Component768 className={`lbs-success-v2-reward-scrim`} type={`button`} aria-label={`关闭奖励弹窗`} onClick={t} /><Component790 className={`lbs-success-v2-reward-card`} role={`dialog`} aria-modal={`true`} aria-label={e.title} style={{
        "--reward-color": e.color,
        "--reward-secondary": e.secondaryColor
      }}><Component774 className={`lbs-success-v2-reward-stage`} aria-hidden={`true`}><Component769 className={`lbs-success-v2-reward-ring is-one`} /><Component770 className={`lbs-success-v2-reward-ring is-two`} /><Component771 className={`lbs-success-v2-reward-ring is-three`} />{Md.map(e => <Component772 style={{
            "--spark-x": `${e.x}px`,
            "--spark-y": `${e.y}px`,
            "--spark-size": `${e.size}px`,
            "--spark-delay": `${e.delay}s`
          }} key={e.id} />)}{Nd.map(e => <Component773 style={{
            "--confetti-x": `${e.x}px`,
            "--confetti-y": `${e.y}px`,
            "--confetti-color": e.color,
            "--confetti-rotate": `${e.rotate}deg`,
            "--confetti-delay": `${e.delay}s`
          }} key={e.id} />)}</Component774>{o ? <Component777 className={`lbs-success-v2-reward-image-btn ${a ? `is-video` : ``}`} type={`button`} aria-label={e.actionLabel} onClick={t}>{a ? <Component775 className={`lbs-success-v2-reward-video`} src={e.video} autoPlay={true} muted={true} playsInline={true} preload={`auto`} onError={() => r(true)} aria-label={e.title} /> : <Component776 className={`lbs-success-v2-reward-image`} src={i} alt={e.title} />}</Component777> : <V.Fragment><Component778 className={`lbs-success-v2-reward-close`} type={`button`} aria-label={`关闭`} onClick={t}>{`×`}</Component778><Component780 className={`lbs-success-v2-reward-medal`} aria-hidden={`true`}><Component779>{e.icon}</Component779></Component780><Component781 className={`lbs-success-v2-reward-eyebrow`}>{e.eyebrow}</Component781><Component782>{e.title}</Component782><Component783>{e.subtitle}</Component783><Component786 className={`lbs-success-v2-reward-prize`}><Component784>{e.heroValue}</Component784><Component785>{e.heroUnit}</Component785></Component786><Component788 className={`lbs-success-v2-reward-details`}>{e.details.map(e => <Component787 key={e}>{e}</Component787>)}</Component788><Component789 className={`lbs-success-v2-reward-action`} type={`button`} onClick={t}>{e.actionLabel}</Component789></V.Fragment>}</Component790></Component791>;
  }
  function _Component31({
    emotions: e
  }) {
    const Component792 = `img`;
    const Component793 = `span`;
    const Component794 = `span`;
    return <Component794 className={`lbs-success-v2-mood-carousel`} aria-hidden={`true`}>{e.slice(0, 5).map((e, t) => <Component793 className={`lbs-success-v2-mood-carousel-item`} style={{
        "--delay": `${t * 1.05}s`,
        "--item-color": e.color
      }} key={e.id}><Component792 src={e.picUrl} alt={``} /></Component793>)}</Component794>;
  }
  function _Component33({
    photo: e,
    onPhoto: t,
    onNote: n
  }) {
    const Component795 = `img`;
    const Component796 = `button`;
    const Component797 = `article`;
    const Component798 = `span`;
    const Component799 = `em`;
    const Component800 = `button`;
    const Component801 = `span`;
    const Component802 = `button`;
    const Component803 = `div`;
    return <Component803 className={`lbs-success-v2-record-grid`}>{e?.image ? <Component797 className={`lbs-success-v2-record-photo`}><Component795 src={e.image} alt={``} /><Component796 type={`button`} onClick={t}>{`重新拍摄`}</Component796></Component797> : <Component800 className={`lbs-success-v2-record-btn`} type={`button`} onClick={t}><Rf /><Component798>{`拍张照片`}</Component798><Component799>{`记录此刻`}</Component799></Component800>}<Component802 className={`lbs-success-v2-record-btn`} type={`button`} onClick={n}><_Component36 /><Component801>{`写篇笔记`}</Component801></Component802></Component803>;
  }
  function _Component32({
    options: e,
    onMore: t,
    onSelect: n
  }) {
    const Component804 = `span`;
    const Component805 = `strong`;
    const Component806 = `div`;
    const Component807 = `img`;
    const Component808 = `span`;
    const Component809 = `button`;
    const Component810 = `b`;
    const Component811 = `span`;
    const Component812 = `button`;
    const Component813 = `div`;
    const Component814 = `div`;
    return <Component814 className={`lbs-success-v2-mood-supplement`}><Component806 className={`lbs-success-v2-mood-supplement-copy`}><Component804>{`补充心情`}</Component804><Component805>{`选择你此刻的心情`}</Component805></Component806><Component813 className={`lbs-success-v2-mood-choice-grid`}>{e.slice(0, 5).map(e => <Component809 className={`lbs-success-v2-mood-choice`} type={`button`} style={{
          "--item-color": e.color
        }} onClick={() => n(e)} key={e.id}><Component807 src={e.picUrl} alt={``} /><Component808>{e.label}</Component808></Component809>)}<Component812 className={`lbs-success-v2-mood-choice is-more`} type={`button`} onClick={t}><Component810 aria-hidden={`true`}>{`•••`}</Component810><Component811>{`更多`}</Component811></Component812></Component813></Component814>;
  }
  function df(e) {
    let t = Kn[e] || {};
    let n = [...(t.emotions || []), ...(t.emotions2 || []), ...Pd];
    return Array.from(new Set(n)).map(e => B[e]).filter(Boolean).slice(0, 5);
  }
  function ff(e, t) {
    let n = Cf(e);
    let r = er(t);
    let i = Kn[t]?.name || Kn.default.name;
    return {
      momentLines: [`选择${i}心情`, `${n}推荐会跟着刷新`],
      shareText: `我刚刚在${r.city}${n}记录了一次${i}心情`,
      feedSubtitle: `先按${r.city}${n}附近的人气、距离和灵感类型给你铺好内容`,
      aiEntry: `发现周边好去处，问点仔`
    };
  }
  function pf(e, t, n) {
    let r = tf[Sf(e?.id)] || tf.cozy;
    let i = ar(n, e?.id);
    let a = er(n);
    let o = Kn[n]?.name || Kn.default.name;
    let s = Cf(t);
    let c = e?.label || `此刻`;
    let l = e => wf(e, {
      city: a.city,
      district: a.district,
      label: c,
      place: s,
      poiTag: i.poiTag,
      sceneName: o
    });
    let u = l(i.copy);
    return {
      momentLines: u ? [`这一刻，`, u] : r.lines.map(l),
      shareText: `${a.city}${s} · ${c}：${u}`,
      feedSubtitle: `${l(r.feed)}，优先看${i.poiTag}`,
      aiEntry: `想找点${i.poiTag}吗?`
    };
  }
  function mf(e, t, n) {
    let r = Sf(e?.id);
    let i = Cf(t);
    let a = ar(n, e?.id);
    let o = er(n);
    let s = Kn[n]?.name || Kn.default.name;
    let c = e?.label || `此刻`;
    let l = {
      city: o.city,
      district: o.district,
      label: c,
      place: i,
      poiTag: a.poiTag,
      sceneName: s
    };
    let u = rf[r] || rf.cozy;
    let d = gf(u.map((e, t) => ({
      ...e,
      sourceId: e.sourceId || e.id,
      id: `${r}-${n || `default`}-${e.id}-${t}`,
      title: wf(e.title, l),
      badge: wf(e.badge, l),
      reason: wf(e.reason, l),
      checkinGift: wf(e.checkinGift, l),
      foodLabels: e.foodLabels?.map(e => wf(e, l))
    })), a.feedTypes || []);
    return [hf({
      contextKey: r,
      emotion: e,
      landmark: t,
      scene: n,
      source: u
    }), ...d, ...ef];
  }
  function hf({
    contextKey: e,
    emotion: t,
    landmark: n,
    scene: r,
    source: i
  }) {
    let a = Cf(n);
    let o = ar(r, t?.id);
    let s = er(r);
    let c = Kn[r]?.name || Kn.default.name;
    let l = yf(o.feedTypes?.[0]);
    let u = l === `deal` ? `food` : l === `list` ? `list` : l === `note` ? `note` : `walk`;
    let d = bf(l, o.poiTag);
    let f = wf(o.copy, {
      city: s.city,
      district: s.district,
      label: t?.label || `此刻`,
      place: a,
      poiTag: o.poiTag,
      sceneName: c
    });
    return {
      id: `${e}-${r || `default`}-scene-lead`,
      sourceId: `${r || `default`}-${e}-scene-lead`,
      type: l,
      category: u,
      title: `${a}${o.poiTag}`,
      badge: o.poiTag,
      image: i[0]?.image || ef[0]?.image,
      distance: r === `overseas` ? `${s.district}附近` : `附近`,
      score: l === `poi` ? `4.8` : null,
      reason: f,
      user: `点评旅行雷达`,
      avatar: Rd[0],
      likes: r === `overseas` ? 1286 : 956,
      groupPrice: l === `deal` ? `¥88` : null,
      originalPrice: l === `deal` ? `¥128` : null,
      discount: l === `deal` ? `6.9折` : null,
      tags: d
    };
  }
  function gf(e, t = []) {
    if (t.length) {
      return [...e].sort((e, n) => _f(e, t) - _f(n, t));
    } else {
      return e;
    }
  }
  function _f(e, t) {
    let n = t.findIndex(t => vf(t).includes(e.type));
    if (n === -1) {
      return t.length + 1;
    } else {
      return n;
    }
  }
  function vf(e) {
    if (e === `rank`) {
      return [`list`];
    } else if (e === `note`) {
      return [`note`, `route`];
    } else {
      return [e];
    }
  }
  function yf(e) {
    if (e === `rank`) {
      return `list`;
    } else if (e === `note`) {
      return `note`;
    } else if (e === `deal`) {
      return `deal`;
    } else {
      return `poi`;
    }
  }
  function bf(e, t) {
    if (e === `deal`) {
      return [`美食套餐`, `美食`, t];
    } else if (e === `list`) {
      return [`榜单`, `攻略`, t];
    } else if (e === `note`) {
      return [`笔记`, `攻略`, t];
    } else {
      return [`景点`, `攻略`, t];
    }
  }
  function xf(e, t, n) {
    let r = Cf(t);
    let i = er(e);
    let a = n?.label || `此刻`;
    let o = {
      domestic: [`有人在{place}打卡`, `刚刚有人说北京烤鸭太香`, `{city}{place}新增一次旅行足迹`, `2人在东城区记录{label}`, `{place}步行线被收藏`, `评价：王府井附近小馆值得来`, `打卡：故宫到王府井一路好逛`, `笔记：北京第一天从{place}开始`, `附近有人收藏了老北京点心`],
      overseas: [`有人在{place}打卡`, `刚刚有人说六本木夜景很强`, `{city}{place}新增一次境外足迹`, `2人在港区记录{label}`, `{place}夜游线被收藏`, `评价：六本木附近餐厅很友好`, `打卡：美术馆到展望台刚刚好`, `笔记：东京第一晚留在{place}`, `附近有人收藏了拉面小店`],
      default: [`有人在{place}打卡`, `{label} 了`, `喝了杯咖啡，好治愈`, `3人在这里放空`, `想和你一起散步`, `评价：窗边位很舒服`, `{place}刚刚新增一次足迹`, `{place}散步线被收藏`, `隐藏小店有人说适合小坐`]
    }[e] || {
      default: [`有人在{place}打卡`, `{label} 了`, `{city}{place}新增一次足迹`, `附近有人记录{label}`, `{place}周边路线被收藏`, `评价：这里很适合慢下来`, `打卡：刚刚新增一次足迹`, `笔记：把这一刻写进攻略`, `附近有人说适合小坐`]
    }.default;
    return zd.map((e, t) => ({
      ...e,
      text: wf(o[t % o.length], {
        city: i.city,
        label: a,
        place: r
      })
    }));
  }
  function Sf(e) {
    return nf[e] || e || `cozy`;
  }
  function Cf(e = `附近`) {
    return String(e).replace(/[（(].*?[）)]/g, ``).replace(/历史文化街区|步行街|精品咖啡|咖啡街区|创意园区|购物中心|商圈|地铁站|航站楼|火车站|换乘站/g, ``).replace(/·/g, ``).trim().slice(0, 7) || `附近`;
  }
  function wf(e, t) {
    return e && String(e).replace(/\{city\}/g, t.city || `上海`).replace(/\{district\}/g, t.district || `附近`).replace(/\{place\}/g, t.place || `附近`).replace(/\{label\}/g, t.label || `此刻`).replace(/\{poiTag\}/g, t.poiTag || `周边推荐`).replace(/\{sceneName\}/g, t.sceneName || `随手打卡`);
  }
  function Tf(e, t = [], n = ef) {
    let r = e => t.length ? e.filter(e => e.tags?.some(e => t.includes(e))) : e;
    let i = t.length ? r(n) : [];
    let a = n;
    if (e === `咖啡馆`) {
      a = n.filter(e => e.category === `coffee` || /coffee|tea|book|bakery|cafe/.test(e.id));
    } else if (e === `公园绿地`) {
      a = n.filter(e => e.category === `park` || /park|garden|terrace/.test(e.id));
    } else if (e === `酒吧小酌`) {
      a = n.filter(e => e.category === `bar` || /bar|jazz/.test(e.id));
    } else if (e === `CityWalk`) {
      a = n.filter(e => e.category === `walk` || /walk|gallery|street/.test(e.id));
    } else if (e === `攻略`) {
      a = n.filter(e => e.type === `route` || e.type === `note` || e.tags?.includes(`攻略`));
    }
    let o = r(a);
    if (o.length) {
      return o;
    } else if (i.length) {
      return i;
    } else {
      return a;
    }
  }
  function Ef(e) {
    if (!e || !qd.has(e.type)) {
      return false;
    } else if (Jd.has(e.category)) {
      return true;
    } else {
      return e.tags?.some(e => Yd.has(e)) || false;
    }
  }
  function Df(e) {
    if (!Ef(e)) {
      return {};
    }
    let t = $d[e.sourceId || e.id] || {};
    return {
      ...t,
      foodRank: e.foodRank || t.foodRank,
      checkinGift: e.checkinGift || t.checkinGift,
      foodLabels: e.foodLabels || t.foodLabels
    };
  }
  function Of(e) {
    if (!e) {
      return `推荐`;
    }
    if (e.type === `deal`) {
      let t = e.badge && /套餐|团购/.test(e.badge) ? e.badge : null;
      let n = e.tags?.find(e => /套餐|团购/.test(e));
      if (t || n) {
        return t || n;
      }
    }
    if (Zd[e.type]) {
      return Zd[e.type];
    } else {
      return e.tags?.find(e => Xd.has(e)) || Qd[e.category] || `推荐`;
    }
  }
  function kf(e) {
    if (e?.type !== `deal` || !e.groupPrice || !e.originalPrice || !e.discount) {
      return null;
    } else {
      return {
        groupPrice: e.groupPrice,
        originalPrice: e.originalPrice,
        discount: e.discount
      };
    }
  }
  function Af(e = ``) {
    let t = String(e);
    let n = t.match(/^([¥￥])(.+)$/);
    if (n) {
      return {
        currency: n[1],
        amount: n[2]
      };
    } else {
      return {
        currency: ``,
        amount: t
      };
    }
  }
  function jf(e) {
    if (e?.type !== `deal`) {
      return ``;
    }
    let t = Zr($r(e));
    return t?.shortName || t?.name || e.title || ``;
  }
  function Mf({
    item: e,
    onOpen: t
  }) {
    const Component815 = `img`;
    const Component816 = `span`;
    const Component817 = `img`;
    const Component818 = `span`;
    const Component819 = `span`;
    const Component820 = `button`;
    const Component821 = `div`;
    return <Component821 className={`lbs-success-v2-bullet-wrap depth-${e.depth}`} style={{
      "--y": `${e.y}px`,
      "--scale": e.scale,
      "--delay": `${e.delay}s`,
      "--restored-delay": `-${e.delay + 4}s`,
      "--duration": `${e.duration}s`
    }}><Component820 className={`lbs-success-v2-bullet`} type={`button`} onClick={() => t?.(e)}>{e.stack ? <Component816 className={`lbs-success-v2-stack`}>{Rd.slice(0, 4).map(e => <Component815 src={e} alt={``} key={e} />)}</Component816> : <Component817 src={e.avatar} alt={``} />}<Component818 className={`lbs-success-v2-bullet-meta`}>{e.meta}</Component818><Component819>{e.text}</Component819></Component820></Component821>;
  }
  function Nf({
    item: e,
    index: t,
    onOpen: n
  }) {
    let r = t < Hd ? 2.8 + t * 0.12 : t % Hd * 0.06;
    let i = Wd[t % Wd.length];
    let a = e.type === `deal`;
    let o = kf(e);
    let s = Af(o?.groupPrice);
    let c = Af(o?.originalPrice);
    let l = jf(e);
    let u = Df(e);
    let d = u.foodRank ? Gd[u.foodRank] : null;
    let f = u.foodLabels || [];
    let p = !!u.checkinGift;
    let m = Of(e);
    const Component822 = `img`;
    const Component823 = `span`;
    const Component824 = `div`;
    const Component825 = `h3`;
    const Component826 = `div`;
    const Component827 = `img`;
    const Component828 = `p`;
    const Component829 = `small`;
    const Component830 = `strong`;
    const Component831 = `small`;
    const Component832 = `span`;
    const Component833 = `em`;
    const Component834 = `div`;
    const Component835 = `span`;
    const Component836 = `b`;
    const Component837 = `em`;
    const Component838 = `div`;
    const Component839 = `img`;
    const Component840 = `span`;
    const Component841 = `div`;
    const Component842 = `span`;
    const Component843 = `div`;
    const Component844 = `img`;
    const Component845 = `span`;
    const Component846 = `em`;
    const Component847 = `div`;
    const Component848 = `span`;
    const Component849 = `span`;
    const Component850 = `div`;
    const Component851 = `div`;
    const Component852 = `article`;
    return <Component852 className={`lbs-success-v2-rec-card ${e.type}`} role={`button`} tabIndex={0} style={{
      "--card-delay": `${r}s`,
      "--image-ratio": i
    }} onClick={() => n?.(e)} onKeyDown={t => {
      if (t.key === `Enter` || t.key === ` `) {
        t.preventDefault();
        n?.(e);
      }
    }}><Component824 className={`lbs-success-v2-rec-media`}><Component822 src={e.image} alt={e.title} /><Component823 className={`lbs-success-v2-rec-category-badge`}>{m}</Component823></Component824><Component851 className={`lbs-success-v2-rec-body`}><Component826 className={`lbs-success-v2-rec-title-row`}><Component825>{e.title}</Component825></Component826>{d && <Component827 className={`lbs-success-v2-food-rank`} src={d} alt={``} aria-hidden={`true`} />}{e.type !== `note` && !a && <Component828>{e.reason}</Component828>}{o && <Component834 className={`lbs-success-v2-deal-pricing`}><Component830>{s.currency && <Component829>{s.currency}</Component829>}{s.amount}</Component830><Component832>{`原价`}{` `}{c.currency && <Component831>{c.currency}</Component831>}{c.amount}</Component832><Component833>{o.discount}</Component833></Component834>}{a && <Component838 className={`lbs-success-v2-deal-meta`}><Component835><Jf />{e.distance}</Component835><Component837><Yf /><Component836>{l}</Component836></Component837></Component838>}{!a && p ? <Component841 className={`lbs-success-v2-checkin-gift`}><Component839 src={Kd} alt={``} aria-hidden={`true`} /><Component840>{u.checkinGift}</Component840></Component841> : !a && f.length > 0 && <Component843 className={`lbs-success-v2-food-labels`}>{f.map(e => <Component842 key={e}>{e}</Component842>)}</Component843>}{e.type === `note` ? <Component847 className={`lbs-success-v2-note-meta`}><Component845><Component844 src={e.avatar} alt={``} />{e.user}</Component845><Component846>{`♡ `}{e.likes}</Component846></Component847> : a ? null : <Component850 className={`lbs-success-v2-poi-meta`}><Component848><Jf />{e.distance}</Component848>{e.score && <Component849>{`★ `}{e.score}</Component849>}</Component850>}</Component851></Component852>;
  }
  function Pf(e) {
    if (!e) {
      return `04/29 16:16`;
    }
    let t = new Date(e);
    if (Number.isNaN(t.getTime())) {
      return `04/29 16:16`;
    } else {
      return `${String(t.getMonth() + 1).padStart(2, `0`)}/${String(t.getDate()).padStart(2, `0`)} ${String(t.getHours()).padStart(2, `0`)}:${String(t.getMinutes()).padStart(2, `0`)}`;
    }
  }
  function Ff() {
    const Component853 = `path`;
    const Component854 = `circle`;
    const Component855 = `svg`;
    return <Component855 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component853 d={`M12 21s7-6.1 7-12A7 7 0 0 0 5 9c0 5.9 7 12 7 12Z`} /><Component854 cx={`12`} cy={`9`} r={`2.4`} /></Component855>;
  }
  function If() {
    const Component856 = `path`;
    const Component857 = `svg`;
    return <Component857 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component856 d={`m4 6 4 4 4-4`} /></Component857>;
  }
  function Lf() {
    const Component858 = `circle`;
    const Component859 = `path`;
    const Component860 = `svg`;
    return <Component860 viewBox={`0 0 20 20`} aria-hidden={`true`}><Component858 cx={`10`} cy={`10`} r={`9`} /><Component859 d={`m6.2 10 2.4 2.4 5-5.2`} /></Component860>;
  }
  function Rf() {
    const Component861 = `rect`;
    const Component862 = `path`;
    const Component863 = `circle`;
    const Component864 = `svg`;
    return <Component864 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component861 x={`3.5`} y={`7.2`} width={`17`} height={`12.6`} rx={`2.4`} /><Component862 d={`m8 7.2 1.5-2.6h5L16 7.2`} /><Component863 cx={`12`} cy={`13.4`} r={`3.1`} /></Component864>;
  }
  function _Component36() {
    const Component865 = `path`;
    const Component866 = `path`;
    const Component867 = `svg`;
    return <Component867 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component865 d={`M4.2 16.6 15.8 5l3.2 3.2L7.4 19.8l-4 .9.8-4.1Z`} /><Component866 d={`m14.2 6.6 3.2 3.2`} /></Component867>;
  }
  function Bf() {
    const Component868 = `rect`;
    const Component869 = `path`;
    const Component870 = `path`;
    const Component871 = `svg`;
    return <Component871 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component868 x={`5`} y={`10`} width={`14`} height={`10`} rx={`2.2`} /><Component869 d={`M8.2 10V7.8a3.8 3.8 0 0 1 7.6 0V10`} /><Component870 d={`M12 14v2.5`} /></Component871>;
  }
  function Vf() {
    const Component872 = `path`;
    const Component873 = `path`;
    const Component874 = `path`;
    const Component875 = `svg`;
    return <Component875 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component872 d={`M12 4.2v10.2`} /><Component873 d={`m7.4 8.7 4.6-4.5 4.6 4.5`} /><Component874 d={`M5.2 12.2v5.9a2.4 2.4 0 0 0 2.4 2.4h8.8a2.4 2.4 0 0 0 2.4-2.4v-5.9`} /></Component875>;
  }
  function Hf() {
    const Component876 = `path`;
    const Component877 = `svg`;
    return <Component877 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component876 d={`m5 12.4 4.2 4.2L19 6.8`} /></Component877>;
  }
  function Uf() {
    const Component878 = `rect`;
    const Component879 = `path`;
    const Component880 = `path`;
    const Component881 = `path`;
    const Component882 = `svg`;
    return <Component882 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component878 x={`5.2`} y={`4.2`} width={`13.6`} height={`15.6`} rx={`3`} /><Component879 d={`M8.4 8.4h7.2`} /><Component880 d={`M8.4 12h4.4`} /><Component881 d={`m8.2 16 1.4 1.4 3.4-3.6`} /></Component882>;
  }
  function Wf() {
    const Component883 = `path`;
    const Component884 = `path`;
    const Component885 = `path`;
    const Component886 = `path`;
    const Component887 = `svg`;
    return <Component887 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component883 d={`M20 12a8 8 0 0 1-13.3 6`} /><Component884 d={`M4 12A8 8 0 0 1 17.3 6`} /><Component885 d={`M17 2v4.4h-4.4`} /><Component886 d={`M7 21v-4.4h4.4`} /></Component887>;
  }
  function Gf() {
    const Component888 = `path`;
    const Component889 = `path`;
    const Component890 = `svg`;
    return <Component890 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component888 d={`M5 12h12`} /><Component889 d={`m13 7 5 5-5 5`} /></Component890>;
  }
  function Kf() {
    const Component891 = `rect`;
    const Component892 = `path`;
    const Component893 = `path`;
    const Component894 = `path`;
    const Component895 = `svg`;
    return <Component895 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component891 x={`9`} y={`4`} width={`6`} height={`10`} rx={`3`} /><Component892 d={`M5.5 11.5a6.5 6.5 0 0 0 13 0`} /><Component893 d={`M12 18v3`} /><Component894 d={`M8.5 21h7`} /></Component895>;
  }
  function _Component34() {
    const Component896 = `path`;
    const Component897 = `path`;
    const Component898 = `circle`;
    const Component899 = `circle`;
    const Component900 = `svg`;
    return <Component900 viewBox={`0 0 24 24`} aria-hidden={`true`}><Component896 d={`M4 7h16`} /><Component897 d={`M4 17h16`} /><Component898 cx={`9`} cy={`7`} r={`2.2`} /><Component899 cx={`15`} cy={`17`} r={`2.2`} /></Component900>;
  }
  function Jf() {
    const Component901 = `path`;
    const Component902 = `circle`;
    const Component903 = `svg`;
    return <Component903 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component901 d={`M8 14s4.4-3.8 4.4-7.5A4.4 4.4 0 0 0 3.6 6.5C3.6 10.2 8 14 8 14Z`} /><Component902 cx={`8`} cy={`6.5`} r={`1.4`} /></Component903>;
  }
  function Yf() {
    const Component904 = `path`;
    const Component905 = `path`;
    const Component906 = `path`;
    const Component907 = `path`;
    const Component908 = `svg`;
    return <Component908 viewBox={`0 0 16 16`} aria-hidden={`true`}><Component904 d={`M3.2 7.1v5.5h9.6V7.1`} /><Component905 d={`M4.2 3.5h7.6l.9 3.1H3.3l.9-3.1Z`} /><Component906 d={`M6.2 7.1v5.5`} /><Component907 d={`M9.8 7.1v5.5`} /></Component908>;
  }
  var Xf = {
    name: `黄姜涮纳豆`,
    avatar: `https://images.unsplash.com/photo-1517841905240-472988babdf9?w=160&h=160&fit=crop`,
    fans: 2,
    follows: 7,
    likes: 5
  };
  var Zf = [{
    ...B.satisfied,
    label: `开心`
  }, B.cozy, {
    ...B.emo,
    label: `emo`
  }, B.peaceful, {
    id: `more`,
    label: `更多`,
    type: `more`
  }];
  var Qf = [{
    date: `5.20`,
    mood: B.cozy,
    place: `外滩散步`,
    image: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&h=250&fit=crop`
  }, {
    date: `5.19`,
    mood: {
      ...B.satisfied,
      label: `开心`
    },
    place: `武康大楼`,
    image: `https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=160&h=250&fit=crop`
  }, {
    date: `5.18`,
    mood: {
      ...B.emo,
      label: `emo`
    },
    place: `安福路`,
    image: `https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=160&h=250&fit=crop`
  }, {
    date: `5.17`,
    mood: B.energized,
    place: `静安公园`,
    image: `https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=160&h=250&fit=crop`
  }];

  APP.$d = $d;
  APP.$u = $u;
  APP.Ad = Ad;
  APP.Af = Af;
  APP.Bd = Bd;
  APP.Bf = Bf;
  APP.Cd = Cd;
  APP.Cf = Cf;
  APP.Dd = Dd;
  APP.Df = Df;
  APP.Ed = Ed;
  APP.Ef = Ef;
  APP.Fd = Fd;
  APP.Ff = Ff;
  APP.Gd = Gd;
  APP.Gf = Gf;
  APP.Gu = Gu;
  APP.Hd = Hd;
  APP.Hf = Hf;
  APP.Id = Id;
  APP.If = If;
  APP.Jd = Jd;
  APP.Jf = Jf;
  APP.Ju = Ju;
  APP.Kd = Kd;
  APP.Kf = Kf;
  APP.Ku = Ku;
  APP.Ld = Ld;
  APP.Lf = Lf;
  APP.Md = Md;
  APP.Mf = Mf;
  APP.Nd = Nd;
  APP.Nf = Nf;
  APP.Od = Od;
  APP.Of = Of;
  APP.Pd = Pd;
  APP.Pf = Pf;
  APP.Qd = Qd;
  APP.Qf = Qf;
  APP.Qu = Qu;
  APP.Rd = Rd;
  APP.Rf = Rf;
  APP.Sd = Sd;
  APP.Sf = Sf;
  APP.Td = Td;
  APP.Tf = Tf;
  APP.Ud = Ud;
  APP.Uf = Uf;
  APP.Vd = Vd;
  APP.Vf = Vf;
  APP.Wd = Wd;
  APP.Wf = Wf;
  APP.Xd = Xd;
  APP.Xf = Xf;
  APP.Xu = Xu;
  APP.Yd = Yd;
  APP.Yf = Yf;
  APP.Yu = Yu;
  APP.Zd = Zd;
  APP.Zf = Zf;
  APP.Zu = Zu;
  APP.LbsSuccessPage = LbsSuccessPage;
  APP.LbsCheckinPage = LbsCheckinPage;
  APP._Component24 = _Component24;
  APP._Component25 = _Component25;
  APP._Component26 = _Component26;
  APP._Component27 = _Component27;
  APP._Component28 = _Component28;
  APP._Component29 = _Component29;
  APP._Component30 = _Component30;
  APP._Component31 = _Component31;
  APP._Component32 = _Component32;
  APP._Component33 = _Component33;
  APP._Component34 = _Component34;
  APP._Component35 = _Component35;
  APP._Component36 = _Component36;
  APP._d = _d;
  APP._f = _f;
  APP.ad = ad;
  APP.af = af;
  APP.bd = bd;
  APP.bf = bf;
  APP.cd = cd;
  APP.df = df;
  APP.ed = ed;
  APP.ef = ef;
  APP.ff = ff;
  APP.gf = gf;
  APP.hf = hf;
  APP.id = id;
  APP.jd = jd;
  APP.jf = jf;
  APP.kd = kd;
  APP.kf = kf;
  APP.ld = ld;
  APP.mf = mf;
  APP.nd = nd;
  APP.nf = nf;
  APP.od = od;
  APP.pf = pf;
  APP.qd = qd;
  APP.qu = qu;
  APP.rd = rd;
  APP.rf = rf;
  APP.sd = sd;
  APP.td = td;
  APP.tf = tf;
  APP.ud = ud;
  APP.vf = vf;
  APP.wf = wf;
  APP.xd = xd;
  APP.xf = xf;
  APP.yd = yd;
  APP.yf = yf;
  APP.zd = zd;
}
