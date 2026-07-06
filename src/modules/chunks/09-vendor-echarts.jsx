// ECharts 运行时 (L37327-L62509)
export default function register_09_vendor_echarts(APP) {
  const V = APP.V;
  const _ = APP._;
  const a = APP.a;
  const b = APP.b;
  const c = APP.c;
  const d = APP.d;
  const e = APP.e;
  const f = APP.f;
  const g = APP.g;
  const h = APP.h;
  const i = APP.i;
  const l = APP.l;
  const m = APP.m;
  const n = APP.n;
  const o = APP.o;
  const or = APP.or;
  const p = APP.p;
  const r = APP.r;
  const s = APP.s;
  const t = APP.t;
  const u = APP.u;
  const v = APP.v;
  const y = APP.y;
  function Th(e, t) {
    Th = Object.setPrototypeOf || {
      __proto__: []
    } instanceof Array && function (e, t) {
      e.__proto__ = t;
    } || function (e, t) {
      for (var n in t) {
        if (Object.prototype.hasOwnProperty.call(t, n)) {
          e[n] = t[n];
        }
      }
    };
    return Th(e, t);
  }
  function G(e, t) {
    if (typeof t != `function` && t !== null) {
      throw TypeError(`Class extends value ${String(t)} is not a constructor or null`);
    }
    Th(e, t);
    function n() {
      this.constructor = e;
    }
    e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n());
  }
  var Eh = `12px sans-serif`;
  var Dh = 20;
  var Oh = 100;
  var kh = `007LLmW'55;N0500LLLLLLLLLL00NNNLzWW\\\\WQb\\0FWLg\\bWb\\WQ\\WrWWQ000CL5LLFLL0LL**F*gLLLL5F0LF\\FFF5.5N`;
  function Ah(e) {
    var t = {};
    if (typeof JSON > `u`) {
      return t;
    }
    for (var n = 0; n < e.length; n++) {
      var r = String.fromCharCode(n + 32);
      t[r] = (e.charCodeAt(n) - Dh) / Oh;
    }
    return t;
  }
  var jh = Ah(kh);
  var Mh = {
    createCanvas: function () {
      return typeof document < `u` && document.createElement(`canvas`);
    },
    measureText: function () {
      var e;
      var t;
      return function (n, r) {
        if (!e) {
          var i = Mh.createCanvas();
          e = i && i.getContext(`2d`);
        }
        if (e) {
          if (t !== r) {
            t = e.font = r || `12px sans-serif`;
          }
          return e.measureText(n);
        }
        n ||= ``;
        r ||= `12px sans-serif`;
        var a = /((?:\d+)?\.?\d*)px/.exec(r);
        var o = a && +a[1] || 12;
        var s = 0;
        if (r.indexOf(`mono`) >= 0) {
          s = o * n.length;
        } else {
          for (var c = 0; c < n.length; c++) {
            var l = jh[n[c]];
            s += l == null ? o : l * o;
          }
        }
        return {
          width: s
        };
      };
    }(),
    loadImage: function (e, t, n) {
      var r = new Image();
      r.onload = t;
      r.onerror = n;
      r.src = e;
      return r;
    }
  };
  var Nh = ng([`Function`, `RegExp`, `Date`, `Error`, `CanvasGradient`, `CanvasPattern`, `Image`, `Canvas`], function (e, t) {
    e[`[object ${t}]`] = true;
    return e;
  }, {});
  var Ph = ng([`Int8`, `Uint8`, `Uint8Clamped`, `Int16`, `Uint16`, `Int32`, `Uint32`, `Float32`, `Float64`], function (e, t) {
    e[`[object ${t}Array]`] = true;
    return e;
  }, {});
  var Fh = Object.prototype.toString;
  var Ih = Array.prototype;
  var Lh = Ih.forEach;
  var Rh = Ih.filter;
  var zh = Ih.slice;
  var Bh = Ih.map;
  var Vh = function () {}.constructor;
  var Hh = Vh ? Vh.prototype : null;
  var Uh = `__proto__`;
  var Wh = 2311;
  function Gh() {
    return Wh++;
  }
  function Kh() {
    var e = [...arguments];
    if (typeof console < `u`) {
      console.error.apply(console, e);
    }
  }
  function qh(e) {
    if (typeof e != `object` || !e) {
      return e;
    }
    var t = e;
    var n = Fh.call(e);
    if (n === `[object Array]`) {
      if (!Eg(e)) {
        t = [];
        for (var r = 0, i = e.length; r < i; r++) {
          t[r] = qh(e[r]);
        }
      }
    } else if (Ph[n]) {
      if (!Eg(e)) {
        var a = e.constructor;
        if (a.from) {
          t = a.from(e);
        } else {
          t = new a(e.length);
          for (var r = 0, i = e.length; r < i; r++) {
            t[r] = e[r];
          }
        }
      }
    } else if (!Nh[n] && !Eg(e) && !pg(e)) {
      t = {};
      for (var o in e) {
        if (e.hasOwnProperty(o) && o !== Uh) {
          t[o] = qh(e[o]);
        }
      }
    }
    return t;
  }
  function Jh(e, t, n) {
    if (!X(t) || !X(e)) {
      if (n) {
        return qh(t);
      } else {
        return e;
      }
    }
    for (var r in t) {
      if (t.hasOwnProperty(r) && r !== Uh) {
        var i = e[r];
        var a = t[r];
        if (X(a) && X(i) && !J(a) && !J(i) && !pg(a) && !pg(i) && !dg(a) && !dg(i) && !Eg(a) && !Eg(i)) {
          Jh(i, a, n);
        } else if (n || !(r in e)) {
          e[r] = qh(t[r]);
        }
      }
    }
    return e;
  }
  function Yh(e, t) {
    var n = e[0];
    for (var r = 1, i = e.length; r < i; r++) {
      n = Jh(n, e[r], t);
    }
    return n;
  }
  function K(e, t) {
    if (Object.assign) {
      Object.assign(e, t);
    } else {
      for (var n in t) {
        if (t.hasOwnProperty(n) && n !== Uh) {
          e[n] = t[n];
        }
      }
    }
    return e;
  }
  function Xh(e, t, n) {
    var r = ig(t);
    for (var i = 0, a = r.length; i < a; i++) {
      var o = r[i];
      if (n ? t[o] != null : e[o] == null) {
        e[o] = t[o];
      }
    }
    return e;
  }
  Mh.createCanvas;
  function Zh(e, t) {
    if (e) {
      if (e.indexOf) {
        return e.indexOf(t);
      }
      for (var n = 0, r = e.length; n < r; n++) {
        if (e[n] === t) {
          return n;
        }
      }
    }
    return -1;
  }
  function Qh(e, t) {
    var n = e.prototype;
    function r() {}
    r.prototype = t.prototype;
    e.prototype = new r();
    for (var i in n) {
      if (n.hasOwnProperty(i)) {
        e.prototype[i] = n[i];
      }
    }
    e.prototype.constructor = e;
    e.superClass = t;
  }
  function $h(e, t, n) {
    e = `prototype` in e ? e.prototype : e;
    t = `prototype` in t ? t.prototype : t;
    if (Object.getOwnPropertyNames) {
      for (var r = Object.getOwnPropertyNames(t), i = 0; i < r.length; i++) {
        var a = r[i];
        if (a !== `constructor` && (n ? t[a] != null : e[a] == null)) {
          e[a] = t[a];
        }
      }
    } else {
      Xh(e, t, n);
    }
  }
  function eg(e) {
    if (!e || typeof e == `string`) {
      return false;
    } else {
      return typeof e.length == `number`;
    }
  }
  function q(e, t, n) {
    if (e && t) {
      if (e.forEach && e.forEach === Lh) {
        e.forEach(t, n);
      } else if (e.length === +e.length) {
        for (var r = 0, i = e.length; r < i; r++) {
          t.call(n, e[r], r, e);
        }
      } else {
        for (var a in e) {
          if (e.hasOwnProperty(a)) {
            t.call(n, e[a], a, e);
          }
        }
      }
    }
  }
  function tg(e, t, n) {
    if (!e) {
      return [];
    }
    if (!t) {
      return bg(e);
    }
    if (e.map && e.map === Bh) {
      return e.map(t, n);
    }
    var r = [];
    for (var i = 0, a = e.length; i < a; i++) {
      r.push(t.call(n, e[i], i, e));
    }
    return r;
  }
  function ng(e, t, n, r) {
    if (e && t) {
      for (var i = 0, a = e.length; i < a; i++) {
        n = t.call(r, n, e[i], i, e);
      }
      return n;
    }
  }
  function rg(e, t, n) {
    if (!e) {
      return [];
    }
    if (!t) {
      return bg(e);
    }
    if (e.filter && e.filter === Rh) {
      return e.filter(t, n);
    }
    var r = [];
    for (var i = 0, a = e.length; i < a; i++) {
      if (t.call(n, e[i], i, e)) {
        r.push(e[i]);
      }
    }
    return r;
  }
  function ig(e) {
    if (!e) {
      return [];
    }
    if (Object.keys) {
      return Object.keys(e);
    }
    var t = [];
    for (var n in e) {
      if (e.hasOwnProperty(n)) {
        t.push(n);
      }
    }
    return t;
  }
  function ag(e, t) {
    var n = [...arguments].slice(2);
    return function () {
      return e.apply(t, n.concat(zh.call(arguments)));
    };
  }
  var og = Hh && cg(Hh.bind) ? Hh.call.bind(Hh.bind) : ag;
  function sg(e) {
    var t = [...arguments].slice(1);
    return function () {
      return e.apply(this, t.concat(zh.call(arguments)));
    };
  }
  function J(e) {
    if (Array.isArray) {
      return Array.isArray(e);
    } else {
      return Fh.call(e) === `[object Array]`;
    }
  }
  function cg(e) {
    return typeof e == `function`;
  }
  function Y(e) {
    return typeof e == `string`;
  }
  function lg(e) {
    return Fh.call(e) === `[object String]`;
  }
  function ug(e) {
    return typeof e == `number`;
  }
  function X(e) {
    var t = typeof e;
    return t === `function` || !!e && t === `object`;
  }
  function dg(e) {
    return !!Nh[Fh.call(e)];
  }
  function fg(e) {
    return !!Ph[Fh.call(e)];
  }
  function pg(e) {
    return typeof e == `object` && typeof e.nodeType == `number` && typeof e.ownerDocument == `object`;
  }
  function mg(e) {
    return e.colorStops != null;
  }
  function hg(e) {
    return e.image != null;
  }
  function gg(e) {
    return e !== e;
  }
  function _g() {
    var e = [...arguments];
    for (var t = 0, n = e.length; t < n; t++) {
      if (e[t] != null) {
        return e[t];
      }
    }
  }
  function vg(e, t) {
    return e ?? t;
  }
  function yg(e, t, n) {
    return e ?? t ?? n;
  }
  function bg(e) {
    var t = [...arguments].slice(1);
    return zh.apply(e, t);
  }
  function xg(e) {
    if (typeof e == `number`) {
      return [e, e, e, e];
    }
    var t = e.length;
    if (t === 2) {
      return [e[0], e[1], e[0], e[1]];
    } else if (t === 3) {
      return [e[0], e[1], e[2], e[1]];
    } else {
      return e;
    }
  }
  function Sg(e, t) {
    if (!e) {
      throw Error(t);
    }
  }
  function Cg(e) {
    if (e == null) {
      return null;
    } else if (typeof e.trim == `function`) {
      return e.trim();
    } else {
      return e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ``);
    }
  }
  var wg = `__ec_primitive__`;
  function Tg(e) {
    e[wg] = true;
  }
  function Eg(e) {
    return e[wg];
  }
  var Dg = function () {
    function e() {
      this.data = {};
    }
    e.prototype.delete = function (e) {
      var t = this.has(e);
      if (t) {
        delete this.data[e];
      }
      return t;
    };
    e.prototype.has = function (e) {
      return this.data.hasOwnProperty(e);
    };
    e.prototype.get = function (e) {
      return this.data[e];
    };
    e.prototype.set = function (e, t) {
      this.data[e] = t;
      return this;
    };
    e.prototype.keys = function () {
      return ig(this.data);
    };
    e.prototype.forEach = function (e) {
      var t = this.data;
      for (var n in t) {
        if (t.hasOwnProperty(n)) {
          e(t[n], n);
        }
      }
    };
    return e;
  }();
  var Og = typeof Map == `function`;
  function kg() {
    if (Og) {
      return new Map();
    } else {
      return new Dg();
    }
  }
  var Ag = function () {
    function e(t) {
      var n = J(t);
      this.data = kg();
      var r = this;
      if (t instanceof e) {
        t.each(i);
      } else if (t) {
        q(t, i);
      }
      function i(e, t) {
        if (n) {
          r.set(e, t);
        } else {
          r.set(t, e);
        }
      }
    }
    e.prototype.hasKey = function (e) {
      return this.data.has(e);
    };
    e.prototype.get = function (e) {
      return this.data.get(e);
    };
    e.prototype.set = function (e, t) {
      this.data.set(e, t);
      return t;
    };
    e.prototype.each = function (e, t) {
      this.data.forEach(function (n, r) {
        e.call(t, n, r);
      });
    };
    e.prototype.keys = function () {
      var e = this.data.keys();
      if (Og) {
        return Array.from(e);
      } else {
        return e;
      }
    };
    e.prototype.removeKey = function (e) {
      this.data.delete(e);
    };
    return e;
  }();
  function Z(e) {
    return new Ag(e);
  }
  function jg(e, t) {
    var n = new e.constructor(e.length + t.length);
    for (var r = 0; r < e.length; r++) {
      n[r] = e[r];
    }
    var i = e.length;
    for (var r = 0; r < t.length; r++) {
      n[r + i] = t[r];
    }
    return n;
  }
  function Mg(e, t) {
    var n;
    if (Object.create) {
      n = Object.create(e);
    } else {
      function r() {}
      r.prototype = e;
      n = new r();
    }
    if (t) {
      K(n, t);
    }
    return n;
  }
  function Ng(e) {
    var t = e.style;
    t.webkitUserSelect = `none`;
    t.userSelect = `none`;
    t.webkitTapHighlightColor = `rgba(0,0,0,0)`;
    t[`-webkit-touch-callout`] = `none`;
  }
  function Pg(e, t) {
    return e.hasOwnProperty(t);
  }
  function Fg() {}
  var Ig = 180 / Math.PI;
  var Lg = function () {
    function e() {
      this.firefox = false;
      this.ie = false;
      this.edge = false;
      this.newEdge = false;
      this.weChat = false;
    }
    return e;
  }();
  var Rg = new (function () {
    function e() {
      this.browser = new Lg();
      this.node = false;
      this.wxa = false;
      this.worker = false;
      this.svgSupported = false;
      this.touchEventsSupported = false;
      this.pointerEventsSupported = false;
      this.domSupported = false;
      this.transformSupported = false;
      this.transform3dSupported = false;
      this.hasGlobalWindow = typeof window < `u`;
    }
    return e;
  }())();
  if (typeof wx == `object` && typeof wx.getSystemInfoSync == `function`) {
    Rg.wxa = true;
    Rg.touchEventsSupported = true;
  } else if (typeof document > `u` && typeof self < `u`) {
    Rg.worker = true;
  } else if (!Rg.hasGlobalWindow || `Deno` in window || typeof navigator < `u` && typeof navigator.userAgent == `string` && navigator.userAgent.indexOf(`Node.js`) > -1) {
    Rg.node = true;
    Rg.svgSupported = true;
  } else {
    zg(navigator.userAgent, Rg);
  }
  function zg(e, t) {
    var n = t.browser;
    var r = e.match(/Firefox\/([\d.]+)/);
    var i = e.match(/MSIE\s([\d.]+)/) || e.match(/Trident\/.+?rv:(([\d.]+))/);
    var a = e.match(/Edge?\/([\d.]+)/);
    var o = /micromessenger/i.test(e);
    if (r) {
      n.firefox = true;
      n.version = r[1];
    }
    if (i) {
      n.ie = true;
      n.version = i[1];
    }
    if (a) {
      n.edge = true;
      n.version = a[1];
      n.newEdge = +a[1].split(`.`)[0] > 18;
    }
    if (o) {
      n.weChat = true;
    }
    t.svgSupported = typeof SVGRect < `u`;
    t.touchEventsSupported = `ontouchstart` in window && !n.ie && !n.edge;
    t.pointerEventsSupported = `onpointerdown` in window && (n.edge || n.ie && +n.version >= 11);
    if (t.domSupported = typeof document < `u`) {
      var s = document.documentElement.style;
      t.transform3dSupported = (n.ie && `transition` in s || n.edge || `WebKitCSSMatrix` in window && `m11` in new WebKitCSSMatrix() || `MozPerspective` in s) && !(`OTransition` in s);
      t.transformSupported = t.transform3dSupported || n.ie && +n.version >= 9;
    }
  }
  var Bg = `.`;
  var Vg = `___EC__COMPONENT__CONTAINER___`;
  var Hg = `___EC__EXTENDED_CLASS___`;
  function Ug(e) {
    var t = {
      main: ``,
      sub: ``
    };
    if (e) {
      var n = e.split(Bg);
      t.main = n[0] || ``;
      t.sub = n[1] || ``;
    }
    return t;
  }
  function Wg(e) {
    Sg(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(e), `componentType "${e}" illegal`);
  }
  function Gg(e) {
    return !!e && !!e[Hg];
  }
  function Kg(e, t) {
    e.$constructor = e;
    e.extend = function (e) {
      var t = this;
      var n;
      if (qg(t)) {
        n = function (e) {
          G(t, e);
          function t() {
            return e.apply(this, arguments) || this;
          }
          return t;
        }(t);
      } else {
        n = function () {
          (e.$constructor || t).apply(this, arguments);
        };
        Qh(n, this);
      }
      K(n.prototype, e);
      n[Hg] = true;
      n.extend = this.extend;
      n.superCall = Zg;
      n.superApply = Qg;
      n.superClass = t;
      return n;
    };
  }
  function qg(e) {
    return cg(e) && /^class\s/.test(Function.prototype.toString.call(e));
  }
  function Jg(e, t) {
    e.extend = t.extend;
  }
  var Yg = Math.round(Math.random() * 10);
  function Xg(e) {
    var t = [`__\0is_clz`, Yg++].join(`_`);
    e.prototype[t] = true;
    e.isInstance = function (e) {
      return !!e && !!e[t];
    };
  }
  function Zg(e, t) {
    var n = [...arguments].slice(2);
    return this.superClass.prototype[t].apply(e, n);
  }
  function Qg(e, t, n) {
    return this.superClass.prototype[t].apply(e, n);
  }
  function $g(e) {
    var t = {};
    e.registerClass = function (e) {
      var r = e.type || e.prototype.type;
      if (r) {
        Wg(r);
        e.prototype.type = r;
        var i = Ug(r);
        if (!i.sub) {
          t[i.main] = e;
        } else if (i.sub !== Vg) {
          var a = n(i);
          a[i.sub] = e;
        }
      }
      return e;
    };
    e.getClass = function (e, n, r) {
      var i = t[e];
      if (i && i[Vg]) {
        i = n ? i[n] : null;
      }
      if (r && !i) {
        throw Error(n ? `Component ${e}.${n || ``} is used but not imported.` : `${e}.type should be specified.`);
      }
      return i;
    };
    e.getClassesByMainType = function (e) {
      var n = Ug(e);
      var r = [];
      var i = t[n.main];
      if (i && i[Vg]) {
        q(i, function (e, t) {
          if (t !== Vg) {
            r.push(e);
          }
        });
      } else {
        r.push(i);
      }
      return r;
    };
    e.hasClass = function (e) {
      return !!t[Ug(e).main];
    };
    e.getAllClassMainTypes = function () {
      var e = [];
      q(t, function (t, n) {
        e.push(n);
      });
      return e;
    };
    e.hasSubTypes = function (e) {
      var n = t[Ug(e).main];
      return n && n[Vg];
    };
    function n(e) {
      var n = t[e.main];
      if (!n || !n[Vg]) {
        n = t[e.main] = {};
        n[Vg] = true;
      }
      return n;
    }
  }
  function e_(e, t) {
    for (var n = 0; n < e.length; n++) {
      e[n][1] ||= e[n][0];
    }
    t ||= false;
    return function (n, r, i) {
      var a = {};
      for (var o = 0; o < e.length; o++) {
        var s = e[o][1];
        if ((!r || !(Zh(r, s) >= 0)) && (!i || !(Zh(i, s) < 0))) {
          var c = n.getShallow(s, t);
          if (c != null) {
            a[e[o][0]] = c;
          }
        }
      }
      return a;
    };
  }
  var t_ = e_([[`fill`, `color`], [`shadowBlur`], [`shadowOffsetX`], [`shadowOffsetY`], [`opacity`], [`shadowColor`]]);
  var n_ = function () {
    function e() {}
    e.prototype.getAreaStyle = function (e, t) {
      return t_(this, e, t);
    };
    return e;
  }();
  var r_ = function () {
    function e(e) {
      this.value = e;
    }
    return e;
  }();
  var i_ = function () {
    function e() {
      this._len = 0;
    }
    e.prototype.insert = function (e) {
      var t = new r_(e);
      this.insertEntry(t);
      return t;
    };
    e.prototype.insertEntry = function (e) {
      if (this.head) {
        this.tail.next = e;
        e.prev = this.tail;
        e.next = null;
        this.tail = e;
      } else {
        this.head = this.tail = e;
      }
      this._len++;
    };
    e.prototype.remove = function (e) {
      var t = e.prev;
      var n = e.next;
      if (t) {
        t.next = n;
      } else {
        this.head = n;
      }
      if (n) {
        n.prev = t;
      } else {
        this.tail = t;
      }
      e.next = e.prev = null;
      this._len--;
    };
    e.prototype.len = function () {
      return this._len;
    };
    e.prototype.clear = function () {
      this.head = this.tail = null;
      this._len = 0;
    };
    return e;
  }();
  var a_ = function () {
    function e(e) {
      this._list = new i_();
      this._maxSize = 10;
      this._map = {};
      this._maxSize = e;
    }
    e.prototype.put = function (e, t) {
      var n = this._list;
      var r = this._map;
      var i = null;
      if (r[e] == null) {
        var a = n.len();
        var o = this._lastRemovedEntry;
        if (a >= this._maxSize && a > 0) {
          var s = n.head;
          n.remove(s);
          delete r[s.key];
          i = s.value;
          this._lastRemovedEntry = s;
        }
        if (o) {
          o.value = t;
        } else {
          o = new r_(t);
        }
        o.key = e;
        n.insertEntry(o);
        r[e] = o;
      }
      return i;
    };
    e.prototype.get = function (e) {
      var t = this._map[e];
      var n = this._list;
      if (t != null) {
        if (t !== n.tail) {
          n.remove(t);
          n.insertEntry(t);
        }
        return t.value;
      }
    };
    e.prototype.clear = function () {
      this._list.clear();
      this._map = {};
    };
    e.prototype.len = function () {
      return this._list.len();
    };
    return e;
  }();
  var o_ = new a_(50);
  function s_(e) {
    if (typeof e == `string`) {
      var t = o_.get(e);
      return t && t.image;
    } else {
      return e;
    }
  }
  function c_(e, t, n, r, i) {
    if (!e) {
      return t;
    }
    if (typeof e == `string`) {
      if (t && t.__zrImageSrc === e || !n) {
        return t;
      }
      var a = o_.get(e);
      var o = {
        hostEl: n,
        cb: r,
        cbPayload: i
      };
      if (a) {
        t = a.image;
        if (!u_(t)) {
          a.pending.push(o);
        }
      } else {
        t = Mh.loadImage(e, l_, l_);
        t.__zrImageSrc = e;
        o_.put(e, t.__cachedImgObj = {
          image: t,
          pending: [o]
        });
      }
      return t;
    } else {
      return e;
    }
  }
  function l_() {
    var e = this.__cachedImgObj;
    this.onload = this.onerror = this.__cachedImgObj = null;
    for (var t = 0; t < e.pending.length; t++) {
      var n = e.pending[t];
      var r = n.cb;
      if (r) {
        r(this, n.cbPayload);
      }
      n.hostEl.dirty();
    }
    e.pending.length = 0;
  }
  function u_(e) {
    return e && e.width && e.height;
  }
  function d_() {
    return [1, 0, 0, 1, 0, 0];
  }
  function f_(e) {
    e[0] = 1;
    e[1] = 0;
    e[2] = 0;
    e[3] = 1;
    e[4] = 0;
    e[5] = 0;
    return e;
  }
  function p_(e, t) {
    e[0] = t[0];
    e[1] = t[1];
    e[2] = t[2];
    e[3] = t[3];
    e[4] = t[4];
    e[5] = t[5];
    return e;
  }
  function m_(e, t, n) {
    var r = t[0] * n[0] + t[2] * n[1];
    var i = t[1] * n[0] + t[3] * n[1];
    var a = t[0] * n[2] + t[2] * n[3];
    var o = t[1] * n[2] + t[3] * n[3];
    var s = t[0] * n[4] + t[2] * n[5] + t[4];
    var c = t[1] * n[4] + t[3] * n[5] + t[5];
    e[0] = r;
    e[1] = i;
    e[2] = a;
    e[3] = o;
    e[4] = s;
    e[5] = c;
    return e;
  }
  function h_(e, t, n) {
    e[0] = t[0];
    e[1] = t[1];
    e[2] = t[2];
    e[3] = t[3];
    e[4] = t[4] + n[0];
    e[5] = t[5] + n[1];
    return e;
  }
  function g_(e, t, n, r = [0, 0]) {
    var i = t[0];
    var a = t[2];
    var o = t[4];
    var s = t[1];
    var c = t[3];
    var l = t[5];
    var u = Math.sin(n);
    var d = Math.cos(n);
    e[0] = i * d + s * u;
    e[1] = -i * u + s * d;
    e[2] = a * d + c * u;
    e[3] = -a * u + d * c;
    e[4] = d * (o - r[0]) + u * (l - r[1]) + r[0];
    e[5] = d * (l - r[1]) - u * (o - r[0]) + r[1];
    return e;
  }
  function __(e, t, n) {
    var r = n[0];
    var i = n[1];
    e[0] = t[0] * r;
    e[1] = t[1] * i;
    e[2] = t[2] * r;
    e[3] = t[3] * i;
    e[4] = t[4] * r;
    e[5] = t[5] * i;
    return e;
  }
  function v_(e, t) {
    var n = t[0];
    var r = t[2];
    var i = t[4];
    var a = t[1];
    var o = t[3];
    var s = t[5];
    var c = n * o - a * r;
    if (c) {
      c = 1 / c;
      e[0] = o * c;
      e[1] = -a * c;
      e[2] = -r * c;
      e[3] = n * c;
      e[4] = (r * s - o * i) * c;
      e[5] = (a * i - n * s) * c;
      return e;
    } else {
      return null;
    }
  }
  function y_(e) {
    var t = d_();
    p_(t, e);
    return t;
  }
  var b_ = function () {
    function e(e, t) {
      this.x = e || 0;
      this.y = t || 0;
    }
    e.prototype.copy = function (e) {
      this.x = e.x;
      this.y = e.y;
      return this;
    };
    e.prototype.clone = function () {
      return new e(this.x, this.y);
    };
    e.prototype.set = function (e, t) {
      this.x = e;
      this.y = t;
      return this;
    };
    e.prototype.equal = function (e) {
      return e.x === this.x && e.y === this.y;
    };
    e.prototype.add = function (e) {
      this.x += e.x;
      this.y += e.y;
      return this;
    };
    e.prototype.scale = function (e) {
      this.x *= e;
      this.y *= e;
    };
    e.prototype.scaleAndAdd = function (e, t) {
      this.x += e.x * t;
      this.y += e.y * t;
    };
    e.prototype.sub = function (e) {
      this.x -= e.x;
      this.y -= e.y;
      return this;
    };
    e.prototype.dot = function (e) {
      return this.x * e.x + this.y * e.y;
    };
    e.prototype.len = function () {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    };
    e.prototype.lenSquare = function () {
      return this.x * this.x + this.y * this.y;
    };
    e.prototype.normalize = function () {
      var e = this.len();
      this.x /= e;
      this.y /= e;
      return this;
    };
    e.prototype.distance = function (e) {
      var t = this.x - e.x;
      var n = this.y - e.y;
      return Math.sqrt(t * t + n * n);
    };
    e.prototype.distanceSquare = function (e) {
      var t = this.x - e.x;
      var n = this.y - e.y;
      return t * t + n * n;
    };
    e.prototype.negate = function () {
      this.x = -this.x;
      this.y = -this.y;
      return this;
    };
    e.prototype.transform = function (e) {
      if (e) {
        var t = this.x;
        var n = this.y;
        this.x = e[0] * t + e[2] * n + e[4];
        this.y = e[1] * t + e[3] * n + e[5];
        return this;
      }
    };
    e.prototype.toArray = function (e) {
      e[0] = this.x;
      e[1] = this.y;
      return e;
    };
    e.prototype.fromArray = function (e) {
      this.x = e[0];
      this.y = e[1];
    };
    e.set = function (e, t, n) {
      e.x = t;
      e.y = n;
    };
    e.copy = function (e, t) {
      e.x = t.x;
      e.y = t.y;
    };
    e.len = function (e) {
      return Math.sqrt(e.x * e.x + e.y * e.y);
    };
    e.lenSquare = function (e) {
      return e.x * e.x + e.y * e.y;
    };
    e.dot = function (e, t) {
      return e.x * t.x + e.y * t.y;
    };
    e.add = function (e, t, n) {
      e.x = t.x + n.x;
      e.y = t.y + n.y;
    };
    e.sub = function (e, t, n) {
      e.x = t.x - n.x;
      e.y = t.y - n.y;
    };
    e.scale = function (e, t, n) {
      e.x = t.x * n;
      e.y = t.y * n;
    };
    e.scaleAndAdd = function (e, t, n, r) {
      e.x = t.x + n.x * r;
      e.y = t.y + n.y * r;
    };
    e.lerp = function (e, t, n, r) {
      var i = 1 - r;
      e.x = i * t.x + r * n.x;
      e.y = i * t.y + r * n.y;
    };
    return e;
  }();
  var x_ = Math.min;
  var S_ = Math.max;
  var C_ = Math.abs;
  var w_ = [`x`, `y`];
  var T_ = [`width`, `height`];
  var E_ = new b_();
  var D_ = new b_();
  var O_ = new b_();
  var k_ = new b_();
  var A_ = L_();
  var j_ = A_.minTv;
  var M_ = A_.maxTv;
  var N_ = [0, 0];
  var Q = function () {
    function e(t, n, r, i) {
      e.set(this, t, n, r, i);
    }
    e.set = function (e, t, n, r, i) {
      if (r < 0) {
        t += r;
        r = -r;
      }
      if (i < 0) {
        n += i;
        i = -i;
      }
      e.x = t;
      e.y = n;
      e.width = r;
      e.height = i;
      return e;
    };
    e.prototype.union = function (e) {
      var t = x_(e.x, this.x);
      var n = x_(e.y, this.y);
      if (isFinite(this.x) && isFinite(this.width)) {
        this.width = S_(e.x + e.width, this.x + this.width) - t;
      } else {
        this.width = e.width;
      }
      if (isFinite(this.y) && isFinite(this.height)) {
        this.height = S_(e.y + e.height, this.y + this.height) - n;
      } else {
        this.height = e.height;
      }
      this.x = t;
      this.y = n;
    };
    e.prototype.applyTransform = function (t) {
      e.applyTransform(this, this, t);
    };
    e.prototype.calculateTransform = function (e) {
      var t = this;
      var n = e.width / t.width;
      var r = e.height / t.height;
      var i = d_();
      h_(i, i, [-t.x, -t.y]);
      __(i, i, [n, r]);
      h_(i, i, [e.x, e.y]);
      return i;
    };
    e.prototype.intersect = function (t, n, r) {
      return e.intersect(this, t, n, r);
    };
    e.intersect = function (t, n, r, i) {
      if (r) {
        b_.set(r, 0, 0);
      }
      var a = i && i.outIntersectRect || null;
      var o = i && i.clamp;
      if (a) {
        a.x = a.y = a.width = a.height = NaN;
      }
      if (!t || !n) {
        return false;
      }
      if (!(t instanceof e)) {
        t = e.set(P_, t.x, t.y, t.width, t.height);
      }
      if (!(n instanceof e)) {
        n = e.set(F_, n.x, n.y, n.width, n.height);
      }
      var s = !!r;
      A_.reset(i, s);
      var c = A_.touchThreshold;
      var l = t.x + c;
      var u = t.x + t.width - c;
      var d = t.y + c;
      var f = t.y + t.height - c;
      var p = n.x + c;
      var m = n.x + n.width - c;
      var h = n.y + c;
      var g = n.y + n.height - c;
      if (l > u || d > f || p > m || h > g) {
        return false;
      }
      var _ = !(u < p) && !(m < l) && !(f < h) && !(g < d);
      if (s || a) {
        N_[0] = Infinity;
        N_[1] = 0;
        I_(l, u, p, m, 0, s, a, o);
        I_(d, f, h, g, 1, s, a, o);
        if (s) {
          b_.copy(r, _ ? A_.useDir ? A_.dirMinTv : j_ : M_);
        }
      }
      return _;
    };
    e.contain = function (e, t, n) {
      return t >= e.x && t <= e.x + e.width && n >= e.y && n <= e.y + e.height;
    };
    e.prototype.contain = function (t, n) {
      return e.contain(this, t, n);
    };
    e.prototype.clone = function () {
      return new e(this.x, this.y, this.width, this.height);
    };
    e.prototype.copy = function (t) {
      e.copy(this, t);
    };
    e.prototype.plain = function () {
      return {
        x: this.x,
        y: this.y,
        width: this.width,
        height: this.height
      };
    };
    e.prototype.isFinite = function () {
      return isFinite(this.x) && isFinite(this.y) && isFinite(this.width) && isFinite(this.height);
    };
    e.prototype.isZero = function () {
      return this.width === 0 || this.height === 0;
    };
    e.create = function (t) {
      return new e(t.x, t.y, t.width, t.height);
    };
    e.copy = function (e, t) {
      e.x = t.x;
      e.y = t.y;
      e.width = t.width;
      e.height = t.height;
      return e;
    };
    e.applyTransform = function (t, n, r) {
      if (!r) {
        if (t !== n) {
          e.copy(t, n);
        }
        return;
      }
      if (r[1] < 0.00001 && r[1] > -0.00001 && r[2] < 0.00001 && r[2] > -0.00001) {
        var i = r[0];
        var a = r[3];
        var o = r[4];
        var s = r[5];
        t.x = n.x * i + o;
        t.y = n.y * a + s;
        t.width = n.width * i;
        t.height = n.height * a;
        if (t.width < 0) {
          t.x += t.width;
          t.width = -t.width;
        }
        if (t.height < 0) {
          t.y += t.height;
          t.height = -t.height;
        }
        return;
      }
      E_.x = O_.x = n.x;
      E_.y = k_.y = n.y;
      D_.x = k_.x = n.x + n.width;
      D_.y = O_.y = n.y + n.height;
      E_.transform(r);
      k_.transform(r);
      D_.transform(r);
      O_.transform(r);
      t.x = x_(E_.x, D_.x, O_.x, k_.x);
      t.y = x_(E_.y, D_.y, O_.y, k_.y);
      var c = S_(E_.x, D_.x, O_.x, k_.x);
      var l = S_(E_.y, D_.y, O_.y, k_.y);
      t.width = c - t.x;
      t.height = l - t.y;
    };
    return e;
  }();
  var P_ = new Q(0, 0, 0, 0);
  var F_ = new Q(0, 0, 0, 0);
  function I_(e, t, n, r, i, a, o, s) {
    var c = C_(t - n);
    var l = C_(r - e);
    var u = x_(c, l);
    var d = w_[i];
    var f = w_[1 - i];
    var p = T_[i];
    if (t < n || r < e) {
      if (c < l) {
        if (a) {
          M_[d] = -c;
        }
        if (s) {
          o[d] = t;
          o[p] = 0;
        }
      } else {
        if (a) {
          M_[d] = l;
        }
        if (s) {
          o[d] = e;
          o[p] = 0;
        }
      }
    } else {
      if (o) {
        o[d] = S_(e, n);
        o[p] = x_(t, r) - o[d];
      }
      if (a && (u < N_[0] || A_.useDir)) {
        N_[0] = x_(u, N_[0]);
        if (c < l || !A_.bidirectional) {
          j_[d] = c;
          j_[f] = 0;
          if (A_.useDir) {
            A_.calcDirMTV();
          }
        }
        if (c >= l || !A_.bidirectional) {
          j_[d] = -l;
          j_[f] = 0;
          if (A_.useDir) {
            A_.calcDirMTV();
          }
        }
      }
    }
  }
  function L_() {
    var e = 0;
    var t = new b_();
    var n = new b_();
    var r = {
      minTv: new b_(),
      maxTv: new b_(),
      useDir: false,
      dirMinTv: new b_(),
      touchThreshold: 0,
      bidirectional: true,
      negativeSize: false,
      reset: function (i, a) {
        r.touchThreshold = 0;
        if (i && i.touchThreshold != null) {
          r.touchThreshold = S_(0, i.touchThreshold);
        }
        r.negativeSize = false;
        if (a) {
          r.minTv.set(Infinity, Infinity);
          r.maxTv.set(0, 0);
          r.useDir = false;
          if (i && i.direction != null) {
            r.useDir = true;
            r.dirMinTv.copy(r.minTv);
            n.copy(r.minTv);
            e = i.direction;
            r.bidirectional = i.bidirectional == null || !!i.bidirectional;
            if (!r.bidirectional) {
              t.set(Math.cos(e), Math.sin(e));
            }
          }
        }
      },
      calcDirMTV: function () {
        var a = r.minTv;
        var o = r.dirMinTv;
        var s = a.y * a.y + a.x * a.x;
        var c = Math.sin(e);
        var l = Math.cos(e);
        var u = c * a.y + l * a.x;
        if (i(u)) {
          if (i(a.x) && i(a.y)) {
            o.set(0, 0);
          }
          return;
        }
        n.x = s * l / u;
        n.y = s * c / u;
        if (i(n.x) && i(n.y)) {
          o.set(0, 0);
          return;
        }
        if ((r.bidirectional || t.dot(n) > 0) && n.len() < o.len()) {
          o.copy(n);
        }
      }
    };
    function i(e) {
      return C_(e) < 1e-10;
    }
    return r;
  }
  function R_(e) {
    z_ ||= new a_(100);
    e ||= `12px sans-serif`;
    var t = z_.get(e);
    if (!t) {
      t = {
        font: e,
        strWidthCache: new a_(500),
        asciiWidthMap: null,
        asciiWidthMapTried: false,
        stWideCharWidth: Mh.measureText(`国`, e).width,
        asciiCharWidth: Mh.measureText(`a`, e).width
      };
      z_.put(e, t);
    }
    return t;
  }
  var z_;
  function B_(e) {
    if (!(V_ >= H_)) {
      e ||= `12px sans-serif`;
      var t = [];
      var n = +new Date();
      for (var r = 0; r <= 127; r++) {
        t[r] = Mh.measureText(String.fromCharCode(r), e).width;
      }
      var i = +new Date() - n;
      if (i > 16) {
        V_ = H_;
      } else if (i > 2) {
        V_++;
      }
      return t;
    }
  }
  var V_ = 0;
  var H_ = 5;
  function U_(e, t) {
    e.asciiWidthMapTried ||= (e.asciiWidthMap = B_(e.font), true);
    if (t >= 0 && t <= 127) {
      if (e.asciiWidthMap == null) {
        return e.asciiCharWidth;
      } else {
        return e.asciiWidthMap[t];
      }
    } else {
      return e.stWideCharWidth;
    }
  }
  function W_(e, t) {
    var n = e.strWidthCache;
    var r = n.get(t);
    r ?? (r = Mh.measureText(t, e.font).width, n.put(t, r));
    return r;
  }
  function G_(e, t, n, r) {
    var i = W_(R_(t), e);
    var a = Y_(t);
    return new Q(q_(0, i, n), J_(0, a, r), i, a);
  }
  function K_(e, t, n, r) {
    var i = `${e || ``}`.split(`
  `);
    if (i.length === 1) {
      return G_(i[0], t, n, r);
    }
    var a = new Q(0, 0, 0, 0);
    for (var o = 0; o < i.length; o++) {
      var s = G_(i[o], t, n, r);
      if (o === 0) {
        a.copy(s);
      } else {
        a.union(s);
      }
    }
    return a;
  }
  function q_(e, t, n, r) {
    if (n === `right`) {
      if (r) {
        e += t;
      } else {
        e -= t;
      }
    } else if (n === `center`) {
      if (r) {
        e += t / 2;
      } else {
        e -= t / 2;
      }
    }
    return e;
  }
  function J_(e, t, n, r) {
    if (n === `middle`) {
      if (r) {
        e += t / 2;
      } else {
        e -= t / 2;
      }
    } else if (n === `bottom`) {
      if (r) {
        e += t;
      } else {
        e -= t;
      }
    }
    return e;
  }
  function Y_(e) {
    return R_(e).stWideCharWidth;
  }
  function X_(e, t) {
    if (typeof e == `string`) {
      if (e.lastIndexOf(`%`) >= 0) {
        return parseFloat(e) / 100 * t;
      } else {
        return parseFloat(e);
      }
    } else {
      return e;
    }
  }
  function Z_(e, t, n) {
    var r = t.position || `inside`;
    var i = t.distance == null ? 5 : t.distance;
    var a = n.height;
    var o = n.width;
    var s = a / 2;
    var c = n.x;
    var l = n.y;
    var u = `left`;
    var d = `top`;
    if (r instanceof Array) {
      c += X_(r[0], n.width);
      l += X_(r[1], n.height);
      u = null;
      d = null;
    } else {
      switch (r) {
        case `left`:
          c -= i;
          l += s;
          u = `right`;
          d = `middle`;
          break;
        case `right`:
          c += i + o;
          l += s;
          d = `middle`;
          break;
        case `top`:
          c += o / 2;
          l -= i;
          u = `center`;
          d = `bottom`;
          break;
        case `bottom`:
          c += o / 2;
          l += a + i;
          u = `center`;
          break;
        case `inside`:
          c += o / 2;
          l += s;
          u = `center`;
          d = `middle`;
          break;
        case `insideLeft`:
          c += i;
          l += s;
          d = `middle`;
          break;
        case `insideRight`:
          c += o - i;
          l += s;
          u = `right`;
          d = `middle`;
          break;
        case `insideTop`:
          c += o / 2;
          l += i;
          u = `center`;
          break;
        case `insideBottom`:
          c += o / 2;
          l += a - i;
          u = `center`;
          d = `bottom`;
          break;
        case `insideTopLeft`:
          c += i;
          l += i;
          break;
        case `insideTopRight`:
          c += o - i;
          l += i;
          u = `right`;
          break;
        case `insideBottomLeft`:
          c += i;
          l += a - i;
          d = `bottom`;
          break;
        case `insideBottomRight`:
          c += o - i;
          l += a - i;
          u = `right`;
          d = `bottom`;
          break;
      }
    }
    e ||= {};
    e.x = c;
    e.y = l;
    e.align = u;
    e.verticalAlign = d;
    return e;
  }
  var Q_ = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g;
  function $_(e, t, n, r, i, a) {
    if (!n) {
      e.text = ``;
      e.isTruncated = false;
      return;
    }
    var o = `${t}`.split(`
  `);
    a = ev(n, r, i, a);
    var s = false;
    var c = {};
    for (var l = 0, u = o.length; l < u; l++) {
      tv(c, o[l], a);
      o[l] = c.textLine;
      s ||= c.isTruncated;
    }
    e.text = o.join(`
  `);
    e.isTruncated = s;
  }
  function ev(e, t, n, r) {
    r ||= {};
    var i = K({}, r);
    n = vg(n, `...`);
    i.maxIterations = vg(r.maxIterations, 2);
    var a = i.minChar = vg(r.minChar, 0);
    var o = i.fontMeasureInfo = R_(t);
    var s = o.asciiCharWidth;
    i.placeholder = vg(r.placeholder, ``);
    for (var c = e = Math.max(0, e - 1), l = 0; l < a && c >= s; l++) {
      c -= s;
    }
    var u = W_(o, n);
    if (u > c) {
      n = ``;
      u = 0;
    }
    c = e - u;
    i.ellipsis = n;
    i.ellipsisWidth = u;
    i.contentWidth = c;
    i.containerWidth = e;
    return i;
  }
  function tv(e, t, n) {
    var r = n.containerWidth;
    var i = n.contentWidth;
    var a = n.fontMeasureInfo;
    if (!r) {
      e.textLine = ``;
      e.isTruncated = false;
      return;
    }
    var o = W_(a, t);
    if (o <= r) {
      e.textLine = t;
      e.isTruncated = false;
      return;
    }
    for (var s = 0;; s++) {
      if (o <= i || s >= n.maxIterations) {
        t += n.ellipsis;
        break;
      }
      var c = s === 0 ? nv(t, i, a) : o > 0 ? Math.floor(t.length * i / o) : 0;
      t = t.substr(0, c);
      o = W_(a, t);
    }
    if (t === ``) {
      t = n.placeholder;
    }
    e.textLine = t;
    e.isTruncated = true;
  }
  function nv(e, t, n) {
    for (var r = 0, i = 0, a = e.length; i < a && r < t; i++) {
      r += U_(n, e.charCodeAt(i));
    }
    return i;
  }
  function rv(e, t, n, r) {
    var i = gv(e);
    var a = t.overflow;
    var o = t.padding;
    var s = o ? o[1] + o[3] : 0;
    var c = o ? o[0] + o[2] : 0;
    var l = t.font;
    var u = a === `truncate`;
    var d = Y_(l);
    var f = vg(t.lineHeight, d);
    var p = t.lineOverflow === `truncate`;
    var m = false;
    var h = t.width;
    if (h == null && n != null) {
      h = n - s;
    }
    var g = t.height;
    if (g == null && r != null) {
      g = r - c;
    }
    var _ = h != null && (a === `break` || a === `breakAll`) ? i ? fv(i, t.font, h, a === `breakAll`, 0).lines : [] : i ? i.split(`
  `) : [];
    var v = _.length * f;
    g ??= v;
    if (v > g && p) {
      var y = Math.floor(g / f);
      m ||= _.length > y;
      _ = _.slice(0, y);
      v = _.length * f;
    }
    if (i && u && h != null) {
      var b = ev(h, l, t.ellipsis, {
        minChar: t.truncateMinChar,
        placeholder: t.placeholder
      });
      var x = {};
      for (var S = 0; S < _.length; S++) {
        tv(x, _[S], b);
        _[S] = x.textLine;
        m ||= x.isTruncated;
      }
    }
    var C = g;
    var w = 0;
    var T = R_(l);
    for (var S = 0; S < _.length; S++) {
      w = Math.max(W_(T, _[S]), w);
    }
    h ??= w;
    var E = h;
    C += c;
    E += s;
    return {
      lines: _,
      height: g,
      outerWidth: E,
      outerHeight: C,
      lineHeight: f,
      calculatedLineHeight: d,
      contentWidth: w,
      contentHeight: v,
      width: h,
      isTruncated: m
    };
  }
  var iv = function () {
    function e() {}
    return e;
  }();
  var av = function () {
    function e(e) {
      this.tokens = [];
      if (e) {
        this.tokens = e;
      }
    }
    return e;
  }();
  var ov = function () {
    function e() {
      this.width = 0;
      this.height = 0;
      this.contentWidth = 0;
      this.contentHeight = 0;
      this.outerWidth = 0;
      this.outerHeight = 0;
      this.lines = [];
      this.isTruncated = false;
    }
    return e;
  }();
  function sv(e, t, n, r, i) {
    var a = new ov();
    var o = gv(e);
    if (!o) {
      return a;
    }
    var s = t.padding;
    var c = s ? s[1] + s[3] : 0;
    var l = s ? s[0] + s[2] : 0;
    var u = t.width;
    if (u == null && n != null) {
      u = n - c;
    }
    var d = t.height;
    if (d == null && r != null) {
      d = r - l;
    }
    var f = t.overflow;
    var p = (f === `break` || f === `breakAll`) && u != null ? {
      width: u,
      accumWidth: 0,
      breakAll: f === `breakAll`
    } : null;
    var m = Q_.lastIndex = 0;
    for (var h; (h = Q_.exec(o)) != null;) {
      var g = h.index;
      if (g > m) {
        cv(a, o.substring(m, g), t, p);
      }
      cv(a, h[2], t, p, h[1]);
      m = Q_.lastIndex;
    }
    if (m < o.length) {
      cv(a, o.substring(m, o.length), t, p);
    }
    var _ = [];
    var v = 0;
    var y = 0;
    var b = f === `truncate`;
    var x = t.lineOverflow === `truncate`;
    var S = {};
    function C(e, t, n) {
      e.width = t;
      e.lineHeight = n;
      v += n;
      y = Math.max(y, t);
    }
    outer: for (var w = 0; w < a.lines.length; w++) {
      for (var T = a.lines[w], E = 0, D = 0, O = 0; O < T.tokens.length; O++) {
        var k = T.tokens[O];
        var A = k.styleName && t.rich[k.styleName] || {};
        var j = k.textPadding = A.padding;
        var M = j ? j[1] + j[3] : 0;
        var N = k.font = A.font || t.font;
        k.contentHeight = Y_(N);
        var P = vg(A.height, k.contentHeight);
        k.innerHeight = P;
        if (j) {
          P += j[0] + j[2];
        }
        k.height = P;
        k.lineHeight = yg(A.lineHeight, t.lineHeight, P);
        k.align = A && A.align || i;
        k.verticalAlign = A && A.verticalAlign || `middle`;
        if (x && d != null && v + k.lineHeight > d) {
          var ee = a.lines.length;
          if (O > 0) {
            T.tokens = T.tokens.slice(0, O);
            C(T, D, E);
            a.lines = a.lines.slice(0, w + 1);
          } else {
            a.lines = a.lines.slice(0, w);
          }
          a.isTruncated = a.isTruncated || a.lines.length < ee;
          break outer;
        }
        var F = A.width;
        var I = F == null || F === `auto`;
        if (typeof F == `string` && F.charAt(F.length - 1) === `%`) {
          k.percentWidth = F;
          _.push(k);
          k.contentWidth = W_(R_(N), k.text);
        } else {
          if (I) {
            var te = A.backgroundColor;
            var ne = te && te.image;
            if (ne) {
              ne = s_(ne);
              if (u_(ne)) {
                k.width = Math.max(k.width, ne.width * P / ne.height);
              }
            }
          }
          var re = b && u != null ? u - D : null;
          if (re != null && re < k.width) {
            if (!I || re < M) {
              k.text = ``;
              k.width = k.contentWidth = 0;
            } else {
              $_(S, k.text, re - M, N, t.ellipsis, {
                minChar: t.truncateMinChar
              });
              k.text = S.text;
              a.isTruncated = a.isTruncated || S.isTruncated;
              k.width = k.contentWidth = W_(R_(N), k.text);
            }
          } else {
            k.contentWidth = W_(R_(N), k.text);
          }
        }
        k.width += M;
        D += k.width;
        if (A) {
          E = Math.max(E, k.lineHeight);
        }
      }
      C(T, D, E);
    }
    a.outerWidth = a.width = vg(u, y);
    a.outerHeight = a.height = vg(d, v);
    a.contentHeight = v;
    a.contentWidth = y;
    a.outerWidth += c;
    a.outerHeight += l;
    for (var w = 0; w < _.length; w++) {
      var k = _[w];
      var ie = k.percentWidth;
      k.width = parseInt(ie, 10) / 100 * a.width;
    }
    return a;
  }
  function cv(e, t, n, r, i) {
    var a = t === ``;
    var o = i && n.rich[i] || {};
    var s = e.lines;
    var c = o.font || n.font;
    var l = false;
    var u;
    var d;
    if (r) {
      var f = o.padding;
      var p = f ? f[1] + f[3] : 0;
      if (o.width != null && o.width !== `auto`) {
        var m = X_(o.width, r.width) + p;
        if (s.length > 0 && m + r.accumWidth > r.width) {
          u = t.split(`
  `);
          l = true;
        }
        r.accumWidth = m;
      } else {
        var h = fv(t, c, r.width, r.breakAll, r.accumWidth);
        r.accumWidth = h.accumWidth + p;
        d = h.linesWidths;
        u = h.lines;
      }
    }
    u ||= t.split(`
  `);
    var g = R_(c);
    for (var _ = 0; _ < u.length; _++) {
      var v = u[_];
      var y = new iv();
      y.styleName = i;
      y.text = v;
      y.isLineHolder = !v && !a;
      if (typeof o.width == `number`) {
        y.width = o.width;
      } else {
        y.width = d ? d[_] : W_(g, v);
      }
      if (!_ && !l) {
        var b = (s[s.length - 1] || (s[0] = new av())).tokens;
        var x = b.length;
        if (x === 1 && b[0].isLineHolder) {
          b[0] = y;
        } else if (v || !x || a) {
          b.push(y);
        }
      } else {
        s.push(new av([y]));
      }
    }
  }
  function lv(e) {
    var t = e.charCodeAt(0);
    return t >= 32 && t <= 591 || t >= 880 && t <= 4351 || t >= 4608 && t <= 5119 || t >= 7680 && t <= 8303;
  }
  var uv = ng(`,&?/;] `.split(``), function (e, t) {
    e[t] = true;
    return e;
  }, {});
  function dv(e) {
    if (lv(e)) {
      return !!uv[e];
    } else {
      return true;
    }
  }
  function fv(e, t, n, r, i) {
    var a = [];
    var o = [];
    var s = ``;
    var c = ``;
    var l = 0;
    var u = 0;
    var d = R_(t);
    for (var f = 0; f < e.length; f++) {
      var p = e.charAt(f);
      if (p === `
  `) {
        if (c) {
          s += c;
          u += l;
        }
        a.push(s);
        o.push(u);
        s = ``;
        c = ``;
        l = 0;
        u = 0;
        continue;
      }
      var m = U_(d, p.charCodeAt(0));
      var h = r ? false : !dv(p);
      if (a.length ? u + m > n : i + u + m > n) {
        if (u) {
          if (s || c) {
            if (h) {
              if (!s) {
                s = c;
                c = ``;
                l = 0;
                u = l;
              }
              a.push(s);
              o.push(u - l);
              c += p;
              l += m;
              s = ``;
              u = l;
            } else {
              if (c) {
                s += c;
                c = ``;
                l = 0;
              }
              a.push(s);
              o.push(u);
              s = p;
              u = m;
            }
          }
        } else if (h) {
          a.push(c);
          o.push(l);
          c = p;
          l = m;
        } else {
          a.push(p);
          o.push(m);
        }
        continue;
      }
      u += m;
      if (h) {
        c += p;
        l += m;
      } else {
        if (c) {
          s += c;
          c = ``;
          l = 0;
        }
        s += p;
      }
    }
    if (c) {
      s += c;
    }
    if (s) {
      a.push(s);
      o.push(u);
    }
    if (a.length === 1) {
      u += i;
    }
    return {
      accumWidth: u,
      lines: a,
      linesWidths: o
    };
  }
  function pv(e, t, n, r, i, a) {
    e.baseX = n;
    e.baseY = r;
    e.outerWidth = e.outerHeight = null;
    if (t) {
      var o = t.width * 2;
      var s = t.height * 2;
      Q.set(mv, q_(n, o, i), J_(r, s, a), o, s);
      Q.intersect(t, mv, null, hv);
      var c = hv.outIntersectRect;
      e.outerWidth = c.width;
      e.outerHeight = c.height;
      e.baseX = q_(c.x, c.width, i, true);
      e.baseY = J_(c.y, c.height, a, true);
    }
  }
  var mv = new Q(0, 0, 0, 0);
  var hv = {
    outIntersectRect: {},
    clamp: true
  };
  function gv(e) {
    if (e == null) {
      return e = ``;
    } else {
      return e += ``;
    }
  }
  function _v(e) {
    var t = gv(e.text);
    var n = e.font;
    return vv(e, W_(R_(n), t), Y_(n), null);
  }
  function vv(e, t, n, r) {
    var i = new Q(q_(e.x || 0, t, e.textAlign), J_(e.y || 0, n, e.textBaseline), t, n);
    var a = r ?? (yv(e) ? e.lineWidth : 0);
    if (a > 0) {
      i.x -= a / 2;
      i.y -= a / 2;
      i.width += a;
      i.height += a;
    }
    return i;
  }
  function yv(e) {
    var t = e.stroke;
    return t != null && t !== `none` && e.lineWidth > 0;
  }
  function bv(e, t) {
    e ??= 0;
    t ??= 0;
    return [e, t];
  }
  function xv(e, t) {
    e[0] = t[0];
    e[1] = t[1];
    return e;
  }
  function Sv(e) {
    return [e[0], e[1]];
  }
  function Cv(e, t, n) {
    e[0] = t[0] + n[0];
    e[1] = t[1] + n[1];
    return e;
  }
  function wv(e, t, n) {
    e[0] = t[0] - n[0];
    e[1] = t[1] - n[1];
    return e;
  }
  function Tv(e) {
    return Math.sqrt(Ev(e));
  }
  function Ev(e) {
    return e[0] * e[0] + e[1] * e[1];
  }
  function Dv(e, t, n) {
    e[0] = t[0] * n;
    e[1] = t[1] * n;
    return e;
  }
  function Ov(e, t) {
    var n = Tv(t);
    if (n === 0) {
      e[0] = 0;
      e[1] = 0;
    } else {
      e[0] = t[0] / n;
      e[1] = t[1] / n;
    }
    return e;
  }
  function kv(e, t) {
    return Math.sqrt((e[0] - t[0]) * (e[0] - t[0]) + (e[1] - t[1]) * (e[1] - t[1]));
  }
  var Av = kv;
  function jv(e, t) {
    return (e[0] - t[0]) * (e[0] - t[0]) + (e[1] - t[1]) * (e[1] - t[1]);
  }
  var Mv = jv;
  function Nv(e, t, n) {
    var r = t[0];
    var i = t[1];
    e[0] = n[0] * r + n[2] * i + n[4];
    e[1] = n[1] * r + n[3] * i + n[5];
    return e;
  }
  function Pv(e, t, n) {
    e[0] = Math.min(t[0], n[0]);
    e[1] = Math.min(t[1], n[1]);
    return e;
  }
  function Fv(e, t, n) {
    e[0] = Math.max(t[0], n[0]);
    e[1] = Math.max(t[1], n[1]);
    return e;
  }
  var Iv = f_;
  var Lv = 0.00005;
  function Rv(e) {
    return e > Lv || e < -Lv;
  }
  var zv = [];
  var Bv = [];
  var Vv = d_();
  var Hv = Math.abs;
  var Uv = function () {
    function e() {}
    e.prototype.getLocalTransform = function (t) {
      return e.getLocalTransform(this, t);
    };
    e.prototype.setPosition = function (e) {
      this.x = e[0];
      this.y = e[1];
    };
    e.prototype.setScale = function (e) {
      this.scaleX = e[0];
      this.scaleY = e[1];
    };
    e.prototype.setSkew = function (e) {
      this.skewX = e[0];
      this.skewY = e[1];
    };
    e.prototype.setOrigin = function (e) {
      this.originX = e[0];
      this.originY = e[1];
    };
    e.prototype.needLocalTransform = function () {
      return Rv(this.rotation) || Rv(this.x) || Rv(this.y) || Rv(this.scaleX - 1) || Rv(this.scaleY - 1) || Rv(this.skewX) || Rv(this.skewY);
    };
    e.prototype.updateTransform = function () {
      var e = this.parent && this.parent.transform;
      var t = this.needLocalTransform();
      var n = this.transform;
      if (!t && !e) {
        if (n) {
          Iv(n);
          this.invTransform = null;
        }
        return;
      }
      n ||= d_();
      if (t) {
        this.getLocalTransform(n);
      } else {
        Iv(n);
      }
      if (e) {
        if (t) {
          m_(n, e, n);
        } else {
          p_(n, e);
        }
      }
      this.transform = n;
      this._resolveGlobalScaleRatio(n);
    };
    e.prototype._resolveGlobalScaleRatio = function (e) {
      var t = this.globalScaleRatio;
      if (t != null && t !== 1) {
        this.getGlobalScale(zv);
        var n = zv[0] < 0 ? -1 : 1;
        var r = zv[1] < 0 ? -1 : 1;
        var i = ((zv[0] - n) * t + n) / zv[0] || 0;
        var a = ((zv[1] - r) * t + r) / zv[1] || 0;
        e[0] *= i;
        e[1] *= i;
        e[2] *= a;
        e[3] *= a;
      }
      this.invTransform = this.invTransform || d_();
      v_(this.invTransform, e);
    };
    e.prototype.getComputedTransform = function () {
      for (var e = this, t = []; e;) {
        t.push(e);
        e = e.parent;
      }
      while (e = t.pop()) {
        e.updateTransform();
      }
      return this.transform;
    };
    e.prototype.setLocalTransform = function (e) {
      if (e) {
        var t = e[0] * e[0] + e[1] * e[1];
        var n = e[2] * e[2] + e[3] * e[3];
        var r = Math.atan2(e[1], e[0]);
        var i = Math.PI / 2 + r - Math.atan2(e[3], e[2]);
        n = Math.sqrt(n) * Math.cos(i);
        t = Math.sqrt(t);
        this.skewX = i;
        this.skewY = 0;
        this.rotation = -r;
        this.x = +e[4];
        this.y = +e[5];
        this.scaleX = t;
        this.scaleY = n;
        this.originX = 0;
        this.originY = 0;
      }
    };
    e.prototype.decomposeTransform = function () {
      if (this.transform) {
        var e = this.parent;
        var t = this.transform;
        if (e && e.transform) {
          e.invTransform = e.invTransform || d_();
          m_(Bv, e.invTransform, t);
          t = Bv;
        }
        var n = this.originX;
        var r = this.originY;
        if (n || r) {
          Vv[4] = n;
          Vv[5] = r;
          m_(Bv, t, Vv);
          Bv[4] -= n;
          Bv[5] -= r;
          t = Bv;
        }
        this.setLocalTransform(t);
      }
    };
    e.prototype.getGlobalScale = function (e) {
      var t = this.transform;
      e ||= [];
      if (t) {
        e[0] = Math.sqrt(t[0] * t[0] + t[1] * t[1]);
        e[1] = Math.sqrt(t[2] * t[2] + t[3] * t[3]);
        if (t[0] < 0) {
          e[0] = -e[0];
        }
        if (t[3] < 0) {
          e[1] = -e[1];
        }
        return e;
      } else {
        e[0] = 1;
        e[1] = 1;
        return e;
      }
    };
    e.prototype.transformCoordToLocal = function (e, t) {
      var n = [e, t];
      var r = this.invTransform;
      if (r) {
        Nv(n, n, r);
      }
      return n;
    };
    e.prototype.transformCoordToGlobal = function (e, t) {
      var n = [e, t];
      var r = this.transform;
      if (r) {
        Nv(n, n, r);
      }
      return n;
    };
    e.prototype.getLineScale = function () {
      var e = this.transform;
      if (e && Hv(e[0] - 1) > 1e-10 && Hv(e[3] - 1) > 1e-10) {
        return Math.sqrt(Hv(e[0] * e[3] - e[2] * e[1]));
      } else {
        return 1;
      }
    };
    e.prototype.copyTransform = function (e) {
      Gv(this, e);
    };
    e.getLocalTransform = function (e, t) {
      t ||= [];
      var n = e.originX || 0;
      var r = e.originY || 0;
      var i = e.scaleX;
      var a = e.scaleY;
      var o = e.anchorX;
      var s = e.anchorY;
      var c = e.rotation || 0;
      var l = e.x;
      var u = e.y;
      var d = e.skewX ? Math.tan(e.skewX) : 0;
      var f = e.skewY ? Math.tan(-e.skewY) : 0;
      if (n || r || o || s) {
        var p = n + o;
        var m = r + s;
        t[4] = -p * i - d * m * a;
        t[5] = -m * a - f * p * i;
      } else {
        t[4] = t[5] = 0;
      }
      t[0] = i;
      t[3] = a;
      t[1] = f * i;
      t[2] = d * a;
      if (c) {
        g_(t, t, c);
      }
      t[4] += n + l;
      t[5] += r + u;
      return t;
    };
    e.initDefaultProps = function () {
      var t = e.prototype;
      t.scaleX = t.scaleY = t.globalScaleRatio = 1;
      t.x = t.y = t.originX = t.originY = t.skewX = t.skewY = t.rotation = t.anchorX = t.anchorY = 0;
    }();
    return e;
  }();
  var Wv = [`x`, `y`, `originX`, `originY`, `anchorX`, `anchorY`, `rotation`, `scaleX`, `scaleY`, `skewX`, `skewY`];
  function Gv(e, t) {
    for (var n = 0; n < Wv.length; n++) {
      var r = Wv[n];
      e[r] = t[r];
    }
  }
  var Kv = {
    linear: function (e) {
      return e;
    },
    quadraticIn: function (e) {
      return e * e;
    },
    quadraticOut: function (e) {
      return e * (2 - e);
    },
    quadraticInOut: function (e) {
      if ((e *= 2) < 1) {
        return e * 0.5 * e;
      } else {
        return (--e * (e - 2) - 1) * -0.5;
      }
    },
    cubicIn: function (e) {
      return e * e * e;
    },
    cubicOut: function (e) {
      return --e * e * e + 1;
    },
    cubicInOut: function (e) {
      if ((e *= 2) < 1) {
        return e * 0.5 * e * e;
      } else {
        return ((e -= 2) * e * e + 2) * 0.5;
      }
    },
    quarticIn: function (e) {
      return e * e * e * e;
    },
    quarticOut: function (e) {
      return 1 - --e * e * e * e;
    },
    quarticInOut: function (e) {
      if ((e *= 2) < 1) {
        return e * 0.5 * e * e * e;
      } else {
        return ((e -= 2) * e * e * e - 2) * -0.5;
      }
    },
    quinticIn: function (e) {
      return e * e * e * e * e;
    },
    quinticOut: function (e) {
      return --e * e * e * e * e + 1;
    },
    quinticInOut: function (e) {
      if ((e *= 2) < 1) {
        return e * 0.5 * e * e * e * e;
      } else {
        return ((e -= 2) * e * e * e * e + 2) * 0.5;
      }
    },
    sinusoidalIn: function (e) {
      return 1 - Math.cos(e * Math.PI / 2);
    },
    sinusoidalOut: function (e) {
      return Math.sin(e * Math.PI / 2);
    },
    sinusoidalInOut: function (e) {
      return (1 - Math.cos(Math.PI * e)) * 0.5;
    },
    exponentialIn: function (e) {
      if (e === 0) {
        return 0;
      } else {
        return 1024 ** (e - 1);
      }
    },
    exponentialOut: function (e) {
      if (e === 1) {
        return 1;
      } else {
        return 1 - 2 ** (e * -10);
      }
    },
    exponentialInOut: function (e) {
      if (e === 0) {
        return 0;
      } else if (e === 1) {
        return 1;
      } else if ((e *= 2) < 1) {
        return 1024 ** (e - 1) * 0.5;
      } else {
        return (-(2 ** ((e - 1) * -10)) + 2) * 0.5;
      }
    },
    circularIn: function (e) {
      return 1 - Math.sqrt(1 - e * e);
    },
    circularOut: function (e) {
      return Math.sqrt(1 - --e * e);
    },
    circularInOut: function (e) {
      if ((e *= 2) < 1) {
        return (Math.sqrt(1 - e * e) - 1) * -0.5;
      } else {
        return (Math.sqrt(1 - (e -= 2) * e) + 1) * 0.5;
      }
    },
    elasticIn: function (e) {
      var t;
      var n = 0.1;
      var r = 0.4;
      if (e === 0) {
        return 0;
      } else if (e === 1) {
        return 1;
      } else {
        if (!n || n < 1) {
          n = 1;
          t = r / 4;
        } else {
          t = r * Math.asin(1 / n) / (Math.PI * 2);
        }
        return -(n * 2 ** (--e * 10) * Math.sin((e - t) * (Math.PI * 2) / r));
      }
    },
    elasticOut: function (e) {
      var t;
      var n = 0.1;
      var r = 0.4;
      if (e === 0) {
        return 0;
      } else if (e === 1) {
        return 1;
      } else {
        if (!n || n < 1) {
          n = 1;
          t = r / 4;
        } else {
          t = r * Math.asin(1 / n) / (Math.PI * 2);
        }
        return n * 2 ** (e * -10) * Math.sin((e - t) * (Math.PI * 2) / r) + 1;
      }
    },
    elasticInOut: function (e) {
      var t;
      var n = 0.1;
      var r = 0.4;
      if (e === 0) {
        return 0;
      } else if (e === 1) {
        return 1;
      } else {
        if (!n || n < 1) {
          n = 1;
          t = r / 4;
        } else {
          t = r * Math.asin(1 / n) / (Math.PI * 2);
        }
        if ((e *= 2) < 1) {
          return n * 2 ** (--e * 10) * Math.sin((e - t) * (Math.PI * 2) / r) * -0.5;
        } else {
          return n * 2 ** (--e * -10) * Math.sin((e - t) * (Math.PI * 2) / r) * 0.5 + 1;
        }
      }
    },
    backIn: function (e) {
      var t = 1.70158;
      return e * e * ((t + 1) * e - t);
    },
    backOut: function (e) {
      var t = 1.70158;
      return --e * e * ((t + 1) * e + t) + 1;
    },
    backInOut: function (e) {
      var t = 2.5949095;
      if ((e *= 2) < 1) {
        return e * e * ((t + 1) * e - t) * 0.5;
      } else {
        return ((e -= 2) * e * ((t + 1) * e + t) + 2) * 0.5;
      }
    },
    bounceIn: function (e) {
      return 1 - Kv.bounceOut(1 - e);
    },
    bounceOut: function (e) {
      if (e < 1 / 2.75) {
        return e * 7.5625 * e;
      } else if (e < 2 / 2.75) {
        return (e -= 1.5 / 2.75) * 7.5625 * e + 0.75;
      } else if (e < 2.5 / 2.75) {
        return (e -= 2.25 / 2.75) * 7.5625 * e + 0.9375;
      } else {
        return (e -= 2.625 / 2.75) * 7.5625 * e + 0.984375;
      }
    },
    bounceInOut: function (e) {
      if (e < 0.5) {
        return Kv.bounceIn(e * 2) * 0.5;
      } else {
        return Kv.bounceOut(e * 2 - 1) * 0.5 + 0.5;
      }
    }
  };
  var qv = Math.pow;
  var Jv = Math.sqrt;
  var Yv = 1e-8;
  var Xv = 0.0001;
  var Zv = Jv(3);
  var Qv = 1 / 3;
  var $v = bv();
  var ey = bv();
  var ty = bv();
  function ny(e) {
    return e > -Yv && e < Yv;
  }
  function ry(e) {
    return e > Yv || e < -Yv;
  }
  function iy(e, t, n, r, i) {
    var a = 1 - i;
    return a * a * (a * e + i * 3 * t) + i * i * (i * r + a * 3 * n);
  }
  function ay(e, t, n, r, i) {
    var a = 1 - i;
    return (((t - e) * a + (n - t) * 2 * i) * a + (r - n) * i * i) * 3;
  }
  function oy(e, t, n, r, i, a) {
    var o = r + (t - n) * 3 - e;
    var s = (n - t * 2 + e) * 3;
    var c = (t - e) * 3;
    var l = e - i;
    var u = s * s - o * 3 * c;
    var d = s * c - o * 9 * l;
    var f = c * c - s * 3 * l;
    var p = 0;
    if (ny(u) && ny(d)) {
      if (ny(s)) {
        a[0] = 0;
      } else {
        var m = -c / s;
        if (m >= 0 && m <= 1) {
          a[p++] = m;
        }
      }
    } else {
      var h = d * d - u * 4 * f;
      if (ny(h)) {
        var g = d / u;
        var m = -s / o + g;
        var _ = -g / 2;
        if (m >= 0 && m <= 1) {
          a[p++] = m;
        }
        if (_ >= 0 && _ <= 1) {
          a[p++] = _;
        }
      } else if (h > 0) {
        var v = Jv(h);
        var y = u * s + o * 1.5 * (-d + v);
        var b = u * s + o * 1.5 * (-d - v);
        y = y < 0 ? -qv(-y, Qv) : qv(y, Qv);
        b = b < 0 ? -qv(-b, Qv) : qv(b, Qv);
        var m = (-s - (y + b)) / (o * 3);
        if (m >= 0 && m <= 1) {
          a[p++] = m;
        }
      } else {
        var x = (u * 2 * s - o * 3 * d) / (Jv(u * u * u) * 2);
        var S = Math.acos(x) / 3;
        var C = Jv(u);
        var w = Math.cos(S);
        var m = (-s - C * 2 * w) / (o * 3);
        var _ = (-s + C * (w + Zv * Math.sin(S))) / (o * 3);
        var T = (-s + C * (w - Zv * Math.sin(S))) / (o * 3);
        if (m >= 0 && m <= 1) {
          a[p++] = m;
        }
        if (_ >= 0 && _ <= 1) {
          a[p++] = _;
        }
        if (T >= 0 && T <= 1) {
          a[p++] = T;
        }
      }
    }
    return p;
  }
  function sy(e, t, n, r, i) {
    var a = n * 6 - t * 12 + e * 6;
    var o = t * 9 + r * 3 - e * 3 - n * 9;
    var s = t * 3 - e * 3;
    var c = 0;
    if (ny(o)) {
      if (ry(a)) {
        var l = -s / a;
        if (l >= 0 && l <= 1) {
          i[c++] = l;
        }
      }
    } else {
      var u = a * a - o * 4 * s;
      if (ny(u)) {
        i[0] = -a / (o * 2);
      } else if (u > 0) {
        var d = Jv(u);
        var l = (-a + d) / (o * 2);
        var f = (-a - d) / (o * 2);
        if (l >= 0 && l <= 1) {
          i[c++] = l;
        }
        if (f >= 0 && f <= 1) {
          i[c++] = f;
        }
      }
    }
    return c;
  }
  function cy(e, t, n, r, i, a) {
    var o = (t - e) * i + e;
    var s = (n - t) * i + t;
    var c = (r - n) * i + n;
    var l = (s - o) * i + o;
    var u = (c - s) * i + s;
    var d = (u - l) * i + l;
    a[0] = e;
    a[1] = o;
    a[2] = l;
    a[3] = d;
    a[4] = d;
    a[5] = u;
    a[6] = c;
    a[7] = r;
  }
  function ly(e, t, n, r, i, a, o, s, c, l, u) {
    var d;
    var f = 0.005;
    var p = Infinity;
    var m;
    var h;
    var g;
    var _;
    $v[0] = c;
    $v[1] = l;
    for (var v = 0; v < 1; v += 0.05) {
      ey[0] = iy(e, n, i, o, v);
      ey[1] = iy(t, r, a, s, v);
      g = Mv($v, ey);
      if (g < p) {
        d = v;
        p = g;
      }
    }
    p = Infinity;
    for (var y = 0; y < 32 && !(f < Xv); y++) {
      m = d - f;
      h = d + f;
      ey[0] = iy(e, n, i, o, m);
      ey[1] = iy(t, r, a, s, m);
      g = Mv(ey, $v);
      if (m >= 0 && g < p) {
        d = m;
        p = g;
      } else {
        ty[0] = iy(e, n, i, o, h);
        ty[1] = iy(t, r, a, s, h);
        _ = Mv(ty, $v);
        if (h <= 1 && _ < p) {
          d = h;
          p = _;
        } else {
          f *= 0.5;
        }
      }
    }
    if (u) {
      u[0] = iy(e, n, i, o, d);
      u[1] = iy(t, r, a, s, d);
    }
    return Jv(p);
  }
  function uy(e, t, n, r, i, a, o, s, c) {
    var l = e;
    var u = t;
    var d = 0;
    var f = 1 / c;
    for (var p = 1; p <= c; p++) {
      var m = p * f;
      var h = iy(e, n, i, o, m);
      var g = iy(t, r, a, s, m);
      var _ = h - l;
      var v = g - u;
      d += Math.sqrt(_ * _ + v * v);
      l = h;
      u = g;
    }
    return d;
  }
  function dy(e, t, n, r) {
    var i = 1 - r;
    return i * (i * e + r * 2 * t) + r * r * n;
  }
  function fy(e, t, n, r) {
    return ((1 - r) * (t - e) + r * (n - t)) * 2;
  }
  function py(e, t, n, r, i) {
    var a = e - t * 2 + n;
    var o = (t - e) * 2;
    var s = e - r;
    var c = 0;
    if (ny(a)) {
      if (ry(o)) {
        var l = -s / o;
        if (l >= 0 && l <= 1) {
          i[c++] = l;
        }
      }
    } else {
      var u = o * o - a * 4 * s;
      if (ny(u)) {
        var l = -o / (a * 2);
        if (l >= 0 && l <= 1) {
          i[c++] = l;
        }
      } else if (u > 0) {
        var d = Jv(u);
        var l = (-o + d) / (a * 2);
        var f = (-o - d) / (a * 2);
        if (l >= 0 && l <= 1) {
          i[c++] = l;
        }
        if (f >= 0 && f <= 1) {
          i[c++] = f;
        }
      }
    }
    return c;
  }
  function my(e, t, n) {
    var r = e + n - t * 2;
    if (r === 0) {
      return 0.5;
    } else {
      return (e - t) / r;
    }
  }
  function hy(e, t, n, r, i) {
    var a = (t - e) * r + e;
    var o = (n - t) * r + t;
    var s = (o - a) * r + a;
    i[0] = e;
    i[1] = a;
    i[2] = s;
    i[3] = s;
    i[4] = o;
    i[5] = n;
  }
  function gy(e, t, n, r, i, a, o, s, c) {
    var l;
    var u = 0.005;
    var d = Infinity;
    $v[0] = o;
    $v[1] = s;
    for (var f = 0; f < 1; f += 0.05) {
      ey[0] = dy(e, n, i, f);
      ey[1] = dy(t, r, a, f);
      var p = Mv($v, ey);
      if (p < d) {
        l = f;
        d = p;
      }
    }
    d = Infinity;
    for (var m = 0; m < 32 && !(u < Xv); m++) {
      var h = l - u;
      var g = l + u;
      ey[0] = dy(e, n, i, h);
      ey[1] = dy(t, r, a, h);
      var p = Mv(ey, $v);
      if (h >= 0 && p < d) {
        l = h;
        d = p;
      } else {
        ty[0] = dy(e, n, i, g);
        ty[1] = dy(t, r, a, g);
        var _ = Mv(ty, $v);
        if (g <= 1 && _ < d) {
          l = g;
          d = _;
        } else {
          u *= 0.5;
        }
      }
    }
    if (c) {
      c[0] = dy(e, n, i, l);
      c[1] = dy(t, r, a, l);
    }
    return Jv(d);
  }
  function _y(e, t, n, r, i, a, o) {
    var s = e;
    var c = t;
    var l = 0;
    var u = 1 / o;
    for (var d = 1; d <= o; d++) {
      var f = d * u;
      var p = dy(e, n, i, f);
      var m = dy(t, r, a, f);
      var h = p - s;
      var g = m - c;
      l += Math.sqrt(h * h + g * g);
      s = p;
      c = m;
    }
    return l;
  }
  var vy = /cubic-bezier\(([0-9,\.e ]+)\)/;
  function yy(e) {
    var t = e && vy.exec(e);
    if (t) {
      var n = t[1].split(`,`);
      var r = +Cg(n[0]);
      var i = +Cg(n[1]);
      var a = +Cg(n[2]);
      var o = +Cg(n[3]);
      if (isNaN(r + i + a + o)) {
        return;
      }
      var s = [];
      return function (e) {
        if (e <= 0) {
          return 0;
        } else if (e >= 1) {
          return 1;
        } else {
          return oy(0, r, a, 1, e, s) && iy(0, i, o, 1, s[0]);
        }
      };
    }
  }
  var by = function () {
    function e(e) {
      this._inited = false;
      this._startTime = 0;
      this._pausedTime = 0;
      this._paused = false;
      this._life = e.life || 1000;
      this._delay = e.delay || 0;
      this.loop = e.loop || false;
      this.onframe = e.onframe || Fg;
      this.ondestroy = e.ondestroy || Fg;
      this.onrestart = e.onrestart || Fg;
      if (e.easing) {
        this.setEasing(e.easing);
      }
    }
    e.prototype.step = function (e, t) {
      this._inited ||= (this._startTime = e + this._delay, true);
      if (this._paused) {
        this._pausedTime += t;
        return;
      }
      var n = this._life;
      var r = e - this._startTime - this._pausedTime;
      var i = r / n;
      if (i < 0) {
        i = 0;
      }
      i = Math.min(i, 1);
      var a = this.easingFunc;
      var o = a ? a(i) : i;
      this.onframe(o);
      if (i === 1) {
        if (this.loop) {
          var s = r % n;
          this._startTime = e - s;
          this._pausedTime = 0;
          this.onrestart();
        } else {
          return true;
        }
      }
      return false;
    };
    e.prototype.pause = function () {
      this._paused = true;
    };
    e.prototype.resume = function () {
      this._paused = false;
    };
    e.prototype.setEasing = function (e) {
      this.easing = e;
      this.easingFunc = cg(e) ? e : Kv[e] || yy(e);
    };
    return e;
  }();
  var xy = {
    transparent: [0, 0, 0, 0],
    aliceblue: [240, 248, 255, 1],
    antiquewhite: [250, 235, 215, 1],
    aqua: [0, 255, 255, 1],
    aquamarine: [127, 255, 212, 1],
    azure: [240, 255, 255, 1],
    beige: [245, 245, 220, 1],
    bisque: [255, 228, 196, 1],
    black: [0, 0, 0, 1],
    blanchedalmond: [255, 235, 205, 1],
    blue: [0, 0, 255, 1],
    blueviolet: [138, 43, 226, 1],
    brown: [165, 42, 42, 1],
    burlywood: [222, 184, 135, 1],
    cadetblue: [95, 158, 160, 1],
    chartreuse: [127, 255, 0, 1],
    chocolate: [210, 105, 30, 1],
    coral: [255, 127, 80, 1],
    cornflowerblue: [100, 149, 237, 1],
    cornsilk: [255, 248, 220, 1],
    crimson: [220, 20, 60, 1],
    cyan: [0, 255, 255, 1],
    darkblue: [0, 0, 139, 1],
    darkcyan: [0, 139, 139, 1],
    darkgoldenrod: [184, 134, 11, 1],
    darkgray: [169, 169, 169, 1],
    darkgreen: [0, 100, 0, 1],
    darkgrey: [169, 169, 169, 1],
    darkkhaki: [189, 183, 107, 1],
    darkmagenta: [139, 0, 139, 1],
    darkolivegreen: [85, 107, 47, 1],
    darkorange: [255, 140, 0, 1],
    darkorchid: [153, 50, 204, 1],
    darkred: [139, 0, 0, 1],
    darksalmon: [233, 150, 122, 1],
    darkseagreen: [143, 188, 143, 1],
    darkslateblue: [72, 61, 139, 1],
    darkslategray: [47, 79, 79, 1],
    darkslategrey: [47, 79, 79, 1],
    darkturquoise: [0, 206, 209, 1],
    darkviolet: [148, 0, 211, 1],
    deeppink: [255, 20, 147, 1],
    deepskyblue: [0, 191, 255, 1],
    dimgray: [105, 105, 105, 1],
    dimgrey: [105, 105, 105, 1],
    dodgerblue: [30, 144, 255, 1],
    firebrick: [178, 34, 34, 1],
    floralwhite: [255, 250, 240, 1],
    forestgreen: [34, 139, 34, 1],
    fuchsia: [255, 0, 255, 1],
    gainsboro: [220, 220, 220, 1],
    ghostwhite: [248, 248, 255, 1],
    gold: [255, 215, 0, 1],
    goldenrod: [218, 165, 32, 1],
    gray: [128, 128, 128, 1],
    green: [0, 128, 0, 1],
    greenyellow: [173, 255, 47, 1],
    grey: [128, 128, 128, 1],
    honeydew: [240, 255, 240, 1],
    hotpink: [255, 105, 180, 1],
    indianred: [205, 92, 92, 1],
    indigo: [75, 0, 130, 1],
    ivory: [255, 255, 240, 1],
    khaki: [240, 230, 140, 1],
    lavender: [230, 230, 250, 1],
    lavenderblush: [255, 240, 245, 1],
    lawngreen: [124, 252, 0, 1],
    lemonchiffon: [255, 250, 205, 1],
    lightblue: [173, 216, 230, 1],
    lightcoral: [240, 128, 128, 1],
    lightcyan: [224, 255, 255, 1],
    lightgoldenrodyellow: [250, 250, 210, 1],
    lightgray: [211, 211, 211, 1],
    lightgreen: [144, 238, 144, 1],
    lightgrey: [211, 211, 211, 1],
    lightpink: [255, 182, 193, 1],
    lightsalmon: [255, 160, 122, 1],
    lightseagreen: [32, 178, 170, 1],
    lightskyblue: [135, 206, 250, 1],
    lightslategray: [119, 136, 153, 1],
    lightslategrey: [119, 136, 153, 1],
    lightsteelblue: [176, 196, 222, 1],
    lightyellow: [255, 255, 224, 1],
    lime: [0, 255, 0, 1],
    limegreen: [50, 205, 50, 1],
    linen: [250, 240, 230, 1],
    magenta: [255, 0, 255, 1],
    maroon: [128, 0, 0, 1],
    mediumaquamarine: [102, 205, 170, 1],
    mediumblue: [0, 0, 205, 1],
    mediumorchid: [186, 85, 211, 1],
    mediumpurple: [147, 112, 219, 1],
    mediumseagreen: [60, 179, 113, 1],
    mediumslateblue: [123, 104, 238, 1],
    mediumspringgreen: [0, 250, 154, 1],
    mediumturquoise: [72, 209, 204, 1],
    mediumvioletred: [199, 21, 133, 1],
    midnightblue: [25, 25, 112, 1],
    mintcream: [245, 255, 250, 1],
    mistyrose: [255, 228, 225, 1],
    moccasin: [255, 228, 181, 1],
    navajowhite: [255, 222, 173, 1],
    navy: [0, 0, 128, 1],
    oldlace: [253, 245, 230, 1],
    olive: [128, 128, 0, 1],
    olivedrab: [107, 142, 35, 1],
    orange: [255, 165, 0, 1],
    orangered: [255, 69, 0, 1],
    orchid: [218, 112, 214, 1],
    palegoldenrod: [238, 232, 170, 1],
    palegreen: [152, 251, 152, 1],
    paleturquoise: [175, 238, 238, 1],
    palevioletred: [219, 112, 147, 1],
    papayawhip: [255, 239, 213, 1],
    peachpuff: [255, 218, 185, 1],
    peru: [205, 133, 63, 1],
    pink: [255, 192, 203, 1],
    plum: [221, 160, 221, 1],
    powderblue: [176, 224, 230, 1],
    purple: [128, 0, 128, 1],
    red: [255, 0, 0, 1],
    rosybrown: [188, 143, 143, 1],
    royalblue: [65, 105, 225, 1],
    saddlebrown: [139, 69, 19, 1],
    salmon: [250, 128, 114, 1],
    sandybrown: [244, 164, 96, 1],
    seagreen: [46, 139, 87, 1],
    seashell: [255, 245, 238, 1],
    sienna: [160, 82, 45, 1],
    silver: [192, 192, 192, 1],
    skyblue: [135, 206, 235, 1],
    slateblue: [106, 90, 205, 1],
    slategray: [112, 128, 144, 1],
    slategrey: [112, 128, 144, 1],
    snow: [255, 250, 250, 1],
    springgreen: [0, 255, 127, 1],
    steelblue: [70, 130, 180, 1],
    tan: [210, 180, 140, 1],
    teal: [0, 128, 128, 1],
    thistle: [216, 191, 216, 1],
    tomato: [255, 99, 71, 1],
    turquoise: [64, 224, 208, 1],
    violet: [238, 130, 238, 1],
    wheat: [245, 222, 179, 1],
    white: [255, 255, 255, 1],
    whitesmoke: [245, 245, 245, 1],
    yellow: [255, 255, 0, 1],
    yellowgreen: [154, 205, 50, 1]
  };
  function Sy(e) {
    e = Math.round(e);
    if (e < 0) {
      return 0;
    } else if (e > 255) {
      return 255;
    } else {
      return e;
    }
  }
  function Cy(e) {
    e = Math.round(e);
    if (e < 0) {
      return 0;
    } else if (e > 360) {
      return 360;
    } else {
      return e;
    }
  }
  function wy(e) {
    if (e < 0) {
      return 0;
    } else if (e > 1) {
      return 1;
    } else {
      return e;
    }
  }
  function Ty(e) {
    var t = e;
    if (t.length && t.charAt(t.length - 1) === `%`) {
      return Sy(parseFloat(t) / 100 * 255);
    } else {
      return Sy(parseInt(t, 10));
    }
  }
  function Ey(e) {
    var t = e;
    if (t.length && t.charAt(t.length - 1) === `%`) {
      return wy(parseFloat(t) / 100);
    } else {
      return wy(parseFloat(t));
    }
  }
  function Dy(e, t, n) {
    if (n < 0) {
      n += 1;
    } else if (n > 1) {
      --n;
    }
    if (n * 6 < 1) {
      return e + (t - e) * n * 6;
    } else if (n * 2 < 1) {
      return t;
    } else if (n * 3 < 2) {
      return e + (t - e) * (2 / 3 - n) * 6;
    } else {
      return e;
    }
  }
  function Oy(e, t, n, r, i) {
    e[0] = t;
    e[1] = n;
    e[2] = r;
    e[3] = i;
    return e;
  }
  function ky(e, t) {
    e[0] = t[0];
    e[1] = t[1];
    e[2] = t[2];
    e[3] = t[3];
    return e;
  }
  var Ay = new a_(20);
  var jy = null;
  function My(e, t) {
    if (jy) {
      ky(jy, t);
    }
    jy = Ay.put(e, jy || t.slice());
  }
  function Ny(e, t) {
    if (e) {
      t ||= [];
      var n = Ay.get(e);
      if (n) {
        return ky(t, n);
      }
      e += ``;
      var r = e.replace(/ /g, ``).toLowerCase();
      if (r in xy) {
        ky(t, xy[r]);
        My(e, t);
        return t;
      }
      var i = r.length;
      if (r.charAt(0) === `#`) {
        if (i === 4 || i === 5) {
          var a = parseInt(r.slice(1, 4), 16);
          if (!(a >= 0) || !(a <= 4095)) {
            Oy(t, 0, 0, 0, 1);
            return;
          }
          Oy(t, (a & 3840) >> 4 | (a & 3840) >> 8, a & 240 | (a & 240) >> 4, a & 15 | (a & 15) << 4, i === 5 ? parseInt(r.slice(4), 16) / 15 : 1);
          My(e, t);
          return t;
        } else if (i === 7 || i === 9) {
          var a = parseInt(r.slice(1, 7), 16);
          if (!(a >= 0) || !(a <= 16777215)) {
            Oy(t, 0, 0, 0, 1);
            return;
          }
          Oy(t, (a & 16711680) >> 16, (a & 65280) >> 8, a & 255, i === 9 ? parseInt(r.slice(7), 16) / 255 : 1);
          My(e, t);
          return t;
        }
        return;
      }
      var o = r.indexOf(`(`);
      var s = r.indexOf(`)`);
      if (o !== -1 && s + 1 === i) {
        var c = r.substr(0, o);
        var l = r.substr(o + 1, s - (o + 1)).split(`,`);
        var u = 1;
        switch (c) {
          case `rgba`:
            if (l.length !== 4) {
              if (l.length === 3) {
                return Oy(t, +l[0], +l[1], +l[2], 1);
              } else {
                return Oy(t, 0, 0, 0, 1);
              }
            }
            u = Ey(l.pop());
          case `rgb`:
            if (l.length >= 3) {
              Oy(t, Ty(l[0]), Ty(l[1]), Ty(l[2]), l.length === 3 ? u : Ey(l[3]));
              My(e, t);
              return t;
            }
            Oy(t, 0, 0, 0, 1);
            return;
          case `hsla`:
            if (l.length !== 4) {
              Oy(t, 0, 0, 0, 1);
              return;
            }
            l[3] = Ey(l[3]);
            Py(l, t);
            My(e, t);
            return t;
          case `hsl`:
            if (l.length !== 3) {
              Oy(t, 0, 0, 0, 1);
              return;
            }
            Py(l, t);
            My(e, t);
            return t;
          default:
            return;
        }
      }
      Oy(t, 0, 0, 0, 1);
    }
  }
  function Py(e, t) {
    var n = (parseFloat(e[0]) % 360 + 360) % 360 / 360;
    var r = Ey(e[1]);
    var i = Ey(e[2]);
    var a = i <= 0.5 ? i * (r + 1) : i + r - i * r;
    var o = i * 2 - a;
    t ||= [];
    Oy(t, Sy(Dy(o, a, n + 1 / 3) * 255), Sy(Dy(o, a, n) * 255), Sy(Dy(o, a, n - 1 / 3) * 255), 1);
    if (e.length === 4) {
      t[3] = e[3];
    }
    return t;
  }
  function Fy(e) {
    if (e) {
      var t = e[0] / 255;
      var n = e[1] / 255;
      var r = e[2] / 255;
      var i = Math.min(t, n, r);
      var a = Math.max(t, n, r);
      var o = a - i;
      var s = (a + i) / 2;
      var c;
      var l;
      if (o === 0) {
        c = 0;
        l = 0;
      } else {
        l = s < 0.5 ? o / (a + i) : o / (2 - a - i);
        var u = ((a - t) / 6 + o / 2) / o;
        var d = ((a - n) / 6 + o / 2) / o;
        var f = ((a - r) / 6 + o / 2) / o;
        if (t === a) {
          c = f - d;
        } else if (n === a) {
          c = 1 / 3 + u - f;
        } else if (r === a) {
          c = 2 / 3 + d - u;
        }
        if (c < 0) {
          c += 1;
        }
        if (c > 1) {
          --c;
        }
      }
      var p = [c * 360, l, s];
      if (e[3] != null) {
        p.push(e[3]);
      }
      return p;
    }
  }
  function Iy(e, t) {
    var n = Ny(e);
    if (n) {
      for (var r = 0; r < 3; r++) {
        if (t < 0) {
          n[r] = n[r] * (1 - t) | 0;
        } else {
          n[r] = (255 - n[r]) * t + n[r] | 0;
        }
        if (n[r] > 255) {
          n[r] = 255;
        } else if (n[r] < 0) {
          n[r] = 0;
        }
      }
      return Ry(n, n.length === 4 ? `rgba` : `rgb`);
    }
  }
  function Ly(e, t, n, r) {
    var i = Ny(e);
    if (e) {
      i = Fy(i);
      if (t != null) {
        i[0] = Cy(cg(t) ? t(i[0]) : t);
      }
      if (n != null) {
        i[1] = Ey(cg(n) ? n(i[1]) : n);
      }
      if (r != null) {
        i[2] = Ey(cg(r) ? r(i[2]) : r);
      }
      return Ry(Py(i), `rgba`);
    }
  }
  function Ry(e, t) {
    if (!!e && !!e.length) {
      var n = `${e[0]},${e[1]},${e[2]}`;
      if (t === `rgba` || t === `hsva` || t === `hsla`) {
        n += `,${e[3]}`;
      }
      return `${t}(${n})`;
    }
  }
  function zy(e, t) {
    var n = Ny(e);
    if (n) {
      return (n[0] * 0.299 + n[1] * 0.587 + n[2] * 0.114) * n[3] / 255 + (1 - n[3]) * t;
    } else {
      return 0;
    }
  }
  var By = new a_(100);
  function Vy(e) {
    if (Y(e)) {
      var t = By.get(e);
      if (!t) {
        t = Iy(e, -0.1);
        By.put(e, t);
      }
      return t;
    } else if (mg(e)) {
      var n = K({}, e);
      n.colorStops = tg(e.colorStops, function (e) {
        return {
          offset: e.offset,
          color: Iy(e.color, -0.1)
        };
      });
      return n;
    }
    return e;
  }
  function Hy(e) {
    return e.type === `linear`;
  }
  function Uy(e) {
    return e.type === `radial`;
  }
  (function () {
    if (Rg.hasGlobalWindow && cg(window.btoa)) {
      return function (e) {
        return window.btoa(unescape(encodeURIComponent(e)));
      };
    } else if (typeof Buffer < `u`) {
      return function (e) {
        return Buffer.from(e).toString(`base64`);
      };
    } else {
      return function (e) {
        return null;
      };
    }
  })();
  var Wy = Array.prototype.slice;
  function Gy(e, t, n) {
    return (t - e) * n + e;
  }
  function Ky(e, t, n, r) {
    for (var i = t.length, a = 0; a < i; a++) {
      e[a] = Gy(t[a], n[a], r);
    }
    return e;
  }
  function qy(e, t, n, r) {
    for (var i = t.length, a = i && t[0].length, o = 0; o < i; o++) {
      e[o] ||= [];
      for (var s = 0; s < a; s++) {
        e[o][s] = Gy(t[o][s], n[o][s], r);
      }
    }
    return e;
  }
  function Jy(e, t, n, r) {
    for (var i = t.length, a = 0; a < i; a++) {
      e[a] = t[a] + n[a] * r;
    }
    return e;
  }
  function Yy(e, t, n, r) {
    for (var i = t.length, a = i && t[0].length, o = 0; o < i; o++) {
      e[o] ||= [];
      for (var s = 0; s < a; s++) {
        e[o][s] = t[o][s] + n[o][s] * r;
      }
    }
    return e;
  }
  function Xy(e, t) {
    for (var n = e.length, r = t.length, i = n > r ? t : e, a = Math.min(n, r), o = i[a - 1] || {
        color: [0, 0, 0, 0],
        offset: 0
      }, s = a; s < Math.max(n, r); s++) {
      i.push({
        offset: o.offset,
        color: o.color.slice()
      });
    }
  }
  function Zy(e, t, n) {
    var r = e;
    var i = t;
    if (!!r.push && !!i.push) {
      var a = r.length;
      var o = i.length;
      if (a !== o) {
        if (a > o) {
          r.length = o;
        } else {
          for (var s = a; s < o; s++) {
            r.push(n === 1 ? i[s] : Wy.call(i[s]));
          }
        }
      }
      var c = r[0] && r[0].length;
      for (var s = 0; s < r.length; s++) {
        if (n === 1) {
          if (isNaN(r[s])) {
            r[s] = i[s];
          }
        } else {
          for (var l = 0; l < c; l++) {
            if (isNaN(r[s][l])) {
              r[s][l] = i[s][l];
            }
          }
        }
      }
    }
  }
  function Qy(e) {
    if (eg(e)) {
      var t = e.length;
      if (eg(e[0])) {
        var n = [];
        for (var r = 0; r < t; r++) {
          n.push(Wy.call(e[r]));
        }
        return n;
      }
      return Wy.call(e);
    }
    return e;
  }
  function $y(e) {
    e[0] = Math.floor(e[0]) || 0;
    e[1] = Math.floor(e[1]) || 0;
    e[2] = Math.floor(e[2]) || 0;
    e[3] = e[3] == null ? 1 : e[3];
    return `rgba(${e.join(`,`)})`;
  }
  function eb(e) {
    if (eg(e && e[0])) {
      return 2;
    } else {
      return 1;
    }
  }
  var tb = 0;
  var nb = 1;
  var rb = 2;
  var ib = 3;
  var ab = 4;
  var ob = 5;
  var sb = 6;
  function cb(e) {
    return e === ab || e === ob;
  }
  function lb(e) {
    return e === nb || e === rb;
  }
  var ub = [0, 0, 0, 0];
  var db = function () {
    function e(e) {
      this.keyframes = [];
      this.discrete = false;
      this._invalid = false;
      this._needsSort = false;
      this._lastFr = 0;
      this._lastFrP = 0;
      this.propName = e;
    }
    e.prototype.isFinished = function () {
      return this._finished;
    };
    e.prototype.setFinished = function () {
      this._finished = true;
      if (this._additiveTrack) {
        this._additiveTrack.setFinished();
      }
    };
    e.prototype.needsAnimate = function () {
      return this.keyframes.length >= 1;
    };
    e.prototype.getAdditiveTrack = function () {
      return this._additiveTrack;
    };
    e.prototype.addKeyframe = function (e, t, n) {
      this._needsSort = true;
      var r = this.keyframes;
      var i = r.length;
      var a = false;
      var o = sb;
      var s = t;
      if (eg(t)) {
        var c = eb(t);
        o = c;
        if (c === 1 && !ug(t[0]) || c === 2 && !ug(t[0][0])) {
          a = true;
        }
      } else if (ug(t) && !gg(t)) {
        o = tb;
      } else if (Y(t)) {
        if (!isNaN(+t)) {
          o = tb;
        } else {
          var l = Ny(t);
          if (l) {
            s = l;
            o = ib;
          }
        }
      } else if (mg(t)) {
        var u = K({}, s);
        u.colorStops = tg(t.colorStops, function (e) {
          return {
            offset: e.offset,
            color: Ny(e.color)
          };
        });
        if (Hy(t)) {
          o = ab;
        } else if (Uy(t)) {
          o = ob;
        }
        s = u;
      }
      if (i === 0) {
        this.valType = o;
      } else if (o !== this.valType || o === sb) {
        a = true;
      }
      this.discrete = this.discrete || a;
      var d = {
        time: e,
        value: s,
        rawValue: t,
        percent: 0
      };
      if (n) {
        d.easing = n;
        d.easingFunc = cg(n) ? n : Kv[n] || yy(n);
      }
      r.push(d);
      return d;
    };
    e.prototype.prepare = function (e, t) {
      var n = this.keyframes;
      if (this._needsSort) {
        n.sort(function (e, t) {
          return e.time - t.time;
        });
      }
      var r = this.valType;
      for (var i = n.length, a = n[i - 1], o = this.discrete, s = lb(r), c = cb(r), l = 0; l < i; l++) {
        var u = n[l];
        var d = u.value;
        var f = a.value;
        u.percent = u.time / e;
        if (!o) {
          if (s && l !== i - 1) {
            Zy(d, f, r);
          } else if (c) {
            Xy(d.colorStops, f.colorStops);
          }
        }
      }
      if (!o && r !== ob && t && this.needsAnimate() && t.needsAnimate() && r === t.valType && !t._finished) {
        this._additiveTrack = t;
        var p = n[0].value;
        for (var l = 0; l < i; l++) {
          if (r === tb) {
            n[l].additiveValue = n[l].value - p;
          } else if (r === ib) {
            n[l].additiveValue = Jy([], n[l].value, p, -1);
          } else if (lb(r)) {
            n[l].additiveValue = r === nb ? Jy([], n[l].value, p, -1) : Yy([], n[l].value, p, -1);
          }
        }
      }
    };
    e.prototype.step = function (e, t) {
      if (!this._finished) {
        if (this._additiveTrack && this._additiveTrack._finished) {
          this._additiveTrack = null;
        }
        var n = this._additiveTrack != null;
        var r = n ? `additiveValue` : `value`;
        var i = this.valType;
        var a = this.keyframes;
        var o = a.length;
        var s = this.propName;
        var c = i === ib;
        var l;
        var u = this._lastFr;
        var d = Math.min;
        var f;
        var p;
        if (o === 1) {
          f = p = a[0];
        } else {
          if (t < 0) {
            l = 0;
          } else if (t < this._lastFrP) {
            for (l = d(u + 1, o - 1); l >= 0 && !(a[l].percent <= t); l--);
            l = d(l, o - 2);
          } else {
            for (l = u; l < o && !(a[l].percent > t); l++);
            l = d(l - 1, o - 2);
          }
          p = a[l + 1];
          f = a[l];
        }
        if (f && p) {
          this._lastFr = l;
          this._lastFrP = t;
          var m = p.percent - f.percent;
          var h = m === 0 ? 1 : d((t - f.percent) / m, 1);
          if (p.easingFunc) {
            h = p.easingFunc(h);
          }
          var g = n ? this._additiveValue : c ? ub : e[s];
          if ((lb(i) || c) && !g) {
            g = this._additiveValue = [];
          }
          if (this.discrete) {
            e[s] = h < 1 ? f.rawValue : p.rawValue;
          } else if (lb(i)) {
            if (i === nb) {
              Ky(g, f[r], p[r], h);
            } else {
              qy(g, f[r], p[r], h);
            }
          } else if (cb(i)) {
            var _ = f[r];
            var v = p[r];
            var y = i === ab;
            e[s] = {
              type: y ? `linear` : `radial`,
              x: Gy(_.x, v.x, h),
              y: Gy(_.y, v.y, h),
              colorStops: tg(_.colorStops, function (e, t) {
                var n = v.colorStops[t];
                return {
                  offset: Gy(e.offset, n.offset, h),
                  color: $y(Ky([], e.color, n.color, h))
                };
              }),
              global: v.global
            };
            if (y) {
              e[s].x2 = Gy(_.x2, v.x2, h);
              e[s].y2 = Gy(_.y2, v.y2, h);
            } else {
              e[s].r = Gy(_.r, v.r, h);
            }
          } else if (c) {
            Ky(g, f[r], p[r], h);
            if (!n) {
              e[s] = $y(g);
            }
          } else {
            var b = Gy(f[r], p[r], h);
            if (n) {
              this._additiveValue = b;
            } else {
              e[s] = b;
            }
          }
          if (n) {
            this._addToTarget(e);
          }
        }
      }
    };
    e.prototype._addToTarget = function (e) {
      var t = this.valType;
      var n = this.propName;
      var r = this._additiveValue;
      if (t === tb) {
        e[n] = e[n] + r;
      } else if (t === ib) {
        Ny(e[n], ub);
        Jy(ub, ub, r, 1);
        e[n] = $y(ub);
      } else if (t === nb) {
        Jy(e[n], e[n], r, 1);
      } else if (t === rb) {
        Yy(e[n], e[n], r, 1);
      }
    };
    return e;
  }();
  var fb = function () {
    function e(e, t, n, r) {
      this._tracks = {};
      this._trackKeys = [];
      this._maxTime = 0;
      this._started = 0;
      this._clip = null;
      this._target = e;
      this._loop = t;
      if (t && r) {
        Kh(`Can' use additive animation on looped animation.`);
        return;
      }
      this._additiveAnimators = r;
      this._allowDiscrete = n;
    }
    e.prototype.getMaxTime = function () {
      return this._maxTime;
    };
    e.prototype.getDelay = function () {
      return this._delay;
    };
    e.prototype.getLoop = function () {
      return this._loop;
    };
    e.prototype.getTarget = function () {
      return this._target;
    };
    e.prototype.changeTarget = function (e) {
      this._target = e;
    };
    e.prototype.when = function (e, t, n) {
      return this.whenWithKeys(e, t, ig(t), n);
    };
    e.prototype.whenWithKeys = function (e, t, n, r) {
      var i = this._tracks;
      for (var a = 0; a < n.length; a++) {
        var o = n[a];
        var s = i[o];
        if (!s) {
          s = i[o] = new db(o);
          var c = undefined;
          var l = this._getAdditiveTrack(o);
          if (l) {
            var u = l.keyframes;
            var d = u[u.length - 1];
            c = d && d.value;
            if (l.valType === ib && c) {
              c = $y(c);
            }
          } else {
            c = this._target[o];
          }
          if (c == null) {
            continue;
          }
          if (e > 0) {
            s.addKeyframe(0, Qy(c), r);
          }
          this._trackKeys.push(o);
        }
        s.addKeyframe(e, Qy(t[o]), r);
      }
      this._maxTime = Math.max(this._maxTime, e);
      return this;
    };
    e.prototype.pause = function () {
      this._clip.pause();
      this._paused = true;
    };
    e.prototype.resume = function () {
      this._clip.resume();
      this._paused = false;
    };
    e.prototype.isPaused = function () {
      return !!this._paused;
    };
    e.prototype.duration = function (e) {
      this._maxTime = e;
      this._force = true;
      return this;
    };
    e.prototype._doneCallback = function () {
      this._setTracksFinished();
      this._clip = null;
      var e = this._doneCbs;
      if (e) {
        for (var t = e.length, n = 0; n < t; n++) {
          e[n].call(this);
        }
      }
    };
    e.prototype._abortedCallback = function () {
      this._setTracksFinished();
      var e = this.animation;
      var t = this._abortedCbs;
      if (e) {
        e.removeClip(this._clip);
      }
      this._clip = null;
      if (t) {
        for (var n = 0; n < t.length; n++) {
          t[n].call(this);
        }
      }
    };
    e.prototype._setTracksFinished = function () {
      var e = this._tracks;
      for (var t = this._trackKeys, n = 0; n < t.length; n++) {
        e[t[n]].setFinished();
      }
    };
    e.prototype._getAdditiveTrack = function (e) {
      var t;
      var n = this._additiveAnimators;
      if (n) {
        for (var r = 0; r < n.length; r++) {
          var i = n[r].getTrack(e);
          if (i) {
            t = i;
          }
        }
      }
      return t;
    };
    e.prototype.start = function (e) {
      if (!(this._started > 0)) {
        this._started = 1;
        var t = this;
        var n = [];
        var r = this._maxTime || 0;
        for (var i = 0; i < this._trackKeys.length; i++) {
          var a = this._trackKeys[i];
          var o = this._tracks[a];
          var s = this._getAdditiveTrack(a);
          var c = o.keyframes;
          var l = c.length;
          o.prepare(r, s);
          if (o.needsAnimate()) {
            if (!this._allowDiscrete && o.discrete) {
              var u = c[l - 1];
              if (u) {
                t._target[o.propName] = u.rawValue;
              }
              o.setFinished();
            } else {
              n.push(o);
            }
          }
        }
        if (n.length || this._force) {
          var d = new by({
            life: r,
            loop: this._loop,
            delay: this._delay || 0,
            onframe: function (e) {
              t._started = 2;
              var r = t._additiveAnimators;
              if (r) {
                var i = false;
                for (var a = 0; a < r.length; a++) {
                  if (r[a]._clip) {
                    i = true;
                    break;
                  }
                }
                if (!i) {
                  t._additiveAnimators = null;
                }
              }
              for (var a = 0; a < n.length; a++) {
                n[a].step(t._target, e);
              }
              var o = t._onframeCbs;
              if (o) {
                for (var a = 0; a < o.length; a++) {
                  o[a](t._target, e);
                }
              }
            },
            ondestroy: function () {
              t._doneCallback();
            }
          });
          this._clip = d;
          if (this.animation) {
            this.animation.addClip(d);
          }
          if (e) {
            d.setEasing(e);
          }
        } else {
          this._doneCallback();
        }
        return this;
      }
    };
    e.prototype.stop = function (e) {
      if (this._clip) {
        var t = this._clip;
        if (e) {
          t.onframe(1);
        }
        this._abortedCallback();
      }
    };
    e.prototype.delay = function (e) {
      this._delay = e;
      return this;
    };
    e.prototype.during = function (e) {
      if (e) {
        this._onframeCbs ||= [];
        this._onframeCbs.push(e);
      }
      return this;
    };
    e.prototype.done = function (e) {
      if (e) {
        this._doneCbs ||= [];
        this._doneCbs.push(e);
      }
      return this;
    };
    e.prototype.aborted = function (e) {
      if (e) {
        this._abortedCbs ||= [];
        this._abortedCbs.push(e);
      }
      return this;
    };
    e.prototype.getClip = function () {
      return this._clip;
    };
    e.prototype.getTrack = function (e) {
      return this._tracks[e];
    };
    e.prototype.getTracks = function () {
      var e = this;
      return tg(this._trackKeys, function (t) {
        return e._tracks[t];
      });
    };
    e.prototype.stopTracks = function (e, t) {
      if (!e.length || !this._clip) {
        return true;
      }
      var n = this._tracks;
      var r = this._trackKeys;
      for (var i = 0; i < e.length; i++) {
        var a = n[e[i]];
        if (a && !a.isFinished()) {
          if (t) {
            a.step(this._target, 1);
          } else if (this._started === 1) {
            a.step(this._target, 0);
          }
          a.setFinished();
        }
      }
      var o = true;
      for (var i = 0; i < r.length; i++) {
        if (!n[r[i]].isFinished()) {
          o = false;
          break;
        }
      }
      if (o) {
        this._abortedCallback();
      }
      return o;
    };
    e.prototype.saveTo = function (e, t, n) {
      if (e) {
        t ||= this._trackKeys;
        for (var r = 0; r < t.length; r++) {
          var i = t[r];
          var a = this._tracks[i];
          if (!!a && !a.isFinished()) {
            var o = a.keyframes;
            var s = o[n ? 0 : o.length - 1];
            if (s) {
              e[i] = Qy(s.rawValue);
            }
          }
        }
      }
    };
    e.prototype.__changeFinalValue = function (e, t) {
      t ||= ig(e);
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        var i = this._tracks[r];
        if (i) {
          var a = i.keyframes;
          if (a.length > 1) {
            var o = a.pop();
            i.addKeyframe(o.time, e[r]);
            i.prepare(this._maxTime, i.getAdditiveTrack());
          }
        }
      }
    };
    return e;
  }();
  var pb = function () {
    function e(e) {
      if (e) {
        this._$eventProcessor = e;
      }
    }
    e.prototype.on = function (e, t, n, r) {
      this._$handlers ||= {};
      var i = this._$handlers;
      if (typeof t == `function`) {
        r = n;
        n = t;
        t = null;
      }
      if (!n || !e) {
        return this;
      }
      var a = this._$eventProcessor;
      if (t != null && a && a.normalizeQuery) {
        t = a.normalizeQuery(t);
      }
      i[e] ||= [];
      for (var o = 0; o < i[e].length; o++) {
        if (i[e][o].h === n) {
          return this;
        }
      }
      var s = {
        h: n,
        query: t,
        ctx: r || this,
        callAtLast: n.zrEventfulCallAtLast
      };
      var c = i[e].length - 1;
      var l = i[e][c];
      if (l && l.callAtLast) {
        i[e].splice(c, 0, s);
      } else {
        i[e].push(s);
      }
      return this;
    };
    e.prototype.isSilent = function (e) {
      var t = this._$handlers;
      return !t || !t[e] || !t[e].length;
    };
    e.prototype.off = function (e, t) {
      var n = this._$handlers;
      if (!n) {
        return this;
      }
      if (!e) {
        this._$handlers = {};
        return this;
      }
      if (t) {
        if (n[e]) {
          var r = [];
          for (var i = 0, a = n[e].length; i < a; i++) {
            if (n[e][i].h !== t) {
              r.push(n[e][i]);
            }
          }
          n[e] = r;
        }
        if (n[e] && n[e].length === 0) {
          delete n[e];
        }
      } else {
        delete n[e];
      }
      return this;
    };
    e.prototype.trigger = function (e) {
      var t = [...arguments].slice(1);
      if (!this._$handlers) {
        return this;
      }
      var n = this._$handlers[e];
      var r = this._$eventProcessor;
      if (n) {
        var i = t.length;
        for (var a = n.length, o = 0; o < a; o++) {
          var s = n[o];
          if (!r || !r.filter || s.query == null || !!r.filter(e, s.query)) {
            switch (i) {
              case 0:
                s.h.call(s.ctx);
                break;
              case 1:
                s.h.call(s.ctx, t[0]);
                break;
              case 2:
                s.h.call(s.ctx, t[0], t[1]);
                break;
              default:
                s.h.apply(s.ctx, t);
                break;
            }
          }
        }
      }
      if (r && r.afterTrigger) {
        r.afterTrigger(e);
      }
      return this;
    };
    e.prototype.triggerWithContext = function (e) {
      var t = [...arguments].slice(1);
      if (!this._$handlers) {
        return this;
      }
      var n = this._$handlers[e];
      var r = this._$eventProcessor;
      if (n) {
        var i = t.length;
        var a = t[i - 1];
        for (var o = n.length, s = 0; s < o; s++) {
          var c = n[s];
          if (!r || !r.filter || c.query == null || !!r.filter(e, c.query)) {
            switch (i) {
              case 0:
                c.h.call(a);
                break;
              case 1:
                c.h.call(a, t[0]);
                break;
              case 2:
                c.h.call(a, t[0], t[1]);
                break;
              default:
                c.h.apply(a, t.slice(1, i - 1));
                break;
            }
          }
        }
      }
      if (r && r.afterTrigger) {
        r.afterTrigger(e);
      }
      return this;
    };
    return e;
  }();
  var mb = 1;
  if (Rg.hasGlobalWindow) {
    mb = Math.max(window.devicePixelRatio || window.screen && window.screen.deviceXDPI / window.screen.logicalXDPI || 1, 1);
  }
  var hb = mb;
  var gb = 0.4;
  var _b = `#333`;
  var vb = `#ccc`;
  var yb = `#eee`;
  var bb = `__zr_normal__`;
  var xb = Wv.concat([`ignore`]);
  var Sb = ng(Wv, function (e, t) {
    e[t] = true;
    return e;
  }, {
    ignore: false
  });
  var Cb = {};
  var wb = new Q(0, 0, 0, 0);
  var Tb = [];
  var Eb = function () {
    function e(e) {
      this.id = Gh();
      this.animators = [];
      this.currentStates = [];
      this.states = {};
      this._init(e);
    }
    e.prototype._init = function (e) {
      this.attr(e);
    };
    e.prototype.drift = function (e, t, n) {
      switch (this.draggable) {
        case `horizontal`:
          t = 0;
          break;
        case `vertical`:
          e = 0;
          break;
      }
      var r = this.transform;
      r ||= this.transform = [1, 0, 0, 1, 0, 0];
      r[4] += e;
      r[5] += t;
      this.decomposeTransform();
      this.markRedraw();
    };
    e.prototype.beforeUpdate = function () {};
    e.prototype.afterUpdate = function () {};
    e.prototype.update = function () {
      this.updateTransform();
      if (this.__dirty) {
        this.updateInnerText();
      }
    };
    e.prototype.updateInnerText = function (e) {
      var t = this._textContent;
      if (t && (!t.ignore || e)) {
        this.textConfig ||= {};
        var n = this.textConfig;
        var r = n.local;
        var i = t.innerTransformable;
        var a = undefined;
        var o = undefined;
        var s = false;
        i.parent = r ? this : null;
        var c = false;
        i.copyTransform(t);
        var l = n.position != null;
        var u = n.autoOverflowArea;
        var d = undefined;
        if (u || l) {
          d = wb;
          if (n.layoutRect) {
            d.copy(n.layoutRect);
          } else {
            d.copy(this.getBoundingRect());
          }
          if (!r) {
            d.applyTransform(this.transform);
          }
        }
        if (l) {
          if (this.calculateTextPosition) {
            this.calculateTextPosition(Cb, n, d);
          } else {
            Z_(Cb, n, d);
          }
          i.x = Cb.x;
          i.y = Cb.y;
          a = Cb.align;
          o = Cb.verticalAlign;
          var f = n.origin;
          if (f && n.rotation != null) {
            var p = undefined;
            var m = undefined;
            if (f === `center`) {
              p = d.width * 0.5;
              m = d.height * 0.5;
            } else {
              p = X_(f[0], d.width);
              m = X_(f[1], d.height);
            }
            c = true;
            i.originX = -i.x + p + (r ? 0 : d.x);
            i.originY = -i.y + m + (r ? 0 : d.y);
          }
        }
        if (n.rotation != null) {
          i.rotation = n.rotation;
        }
        var h = n.offset;
        if (h) {
          i.x += h[0];
          i.y += h[1];
          if (!c) {
            i.originX = -h[0];
            i.originY = -h[1];
          }
        }
        var g = this._innerTextDefaultStyle ||= {};
        if (u) {
          var _ = g.overflowRect = g.overflowRect || new Q(0, 0, 0, 0);
          i.getLocalTransform(Tb);
          v_(Tb, Tb);
          Q.copy(_, d);
          _.applyTransform(Tb);
        } else {
          g.overflowRect = null;
        }
        var v = n.inside == null ? typeof n.position == `string` && n.position.indexOf(`inside`) >= 0 : n.inside;
        var y = undefined;
        var b = undefined;
        var x = undefined;
        if (v && this.canBeInsideText()) {
          y = n.insideFill;
          b = n.insideStroke;
          if (y == null || y === `auto`) {
            y = this.getInsideTextFill();
          }
          if (b == null || b === `auto`) {
            b = this.getInsideTextStroke(y);
            x = true;
          }
        } else {
          y = n.outsideFill;
          b = n.outsideStroke;
          if (y == null || y === `auto`) {
            y = this.getOutsideFill();
          }
          if (b == null || b === `auto`) {
            b = this.getOutsideStroke(y);
            x = true;
          }
        }
        y ||= `#000`;
        if (y !== g.fill || b !== g.stroke || x !== g.autoStroke || a !== g.align || o !== g.verticalAlign) {
          s = true;
          g.fill = y;
          g.stroke = b;
          g.autoStroke = x;
          g.align = a;
          g.verticalAlign = o;
          t.setDefaultTextStyle(g);
        }
        t.__dirty |= 1;
        if (s) {
          t.dirtyStyle(true);
        }
      }
    };
    e.prototype.canBeInsideText = function () {
      return true;
    };
    e.prototype.getInsideTextFill = function () {
      return `#fff`;
    };
    e.prototype.getInsideTextStroke = function (e) {
      return `#000`;
    };
    e.prototype.getOutsideFill = function () {
      if (this.__zr && this.__zr.isDarkMode()) {
        return vb;
      } else {
        return _b;
      }
    };
    e.prototype.getOutsideStroke = function (e) {
      var t = this.__zr && this.__zr.getBackgroundColor();
      var n = typeof t == `string` && Ny(t);
      n ||= [255, 255, 255, 1];
      var r = n[3];
      var i = this.__zr.isDarkMode();
      for (var a = 0; a < 3; a++) {
        n[a] = n[a] * r + (i ? 0 : 255) * (1 - r);
      }
      n[3] = 1;
      return Ry(n, `rgba`);
    };
    e.prototype.traverse = function (e, t) {};
    e.prototype.attrKV = function (e, t) {
      if (e === `textConfig`) {
        this.setTextConfig(t);
      } else if (e === `textContent`) {
        this.setTextContent(t);
      } else if (e === `clipPath`) {
        this.setClipPath(t);
      } else if (e === `extra`) {
        this.extra = this.extra || {};
        K(this.extra, t);
      } else {
        this[e] = t;
      }
    };
    e.prototype.hide = function () {
      this.ignore = true;
      this.markRedraw();
    };
    e.prototype.show = function () {
      this.ignore = false;
      this.markRedraw();
    };
    e.prototype.attr = function (e, t) {
      if (typeof e == `string`) {
        this.attrKV(e, t);
      } else if (X(e)) {
        for (var n = ig(e), r = 0; r < n.length; r++) {
          var i = n[r];
          this.attrKV(i, e[i]);
        }
      }
      this.markRedraw();
      return this;
    };
    e.prototype.saveCurrentToNormalState = function (e) {
      this._innerSaveToNormal(e);
      var t = this._normalState;
      for (var n = 0; n < this.animators.length; n++) {
        var r = this.animators[n];
        var i = r.__fromStateTransition;
        if (!r.getLoop() && (!i || i === `__zr_normal__`)) {
          var a = r.targetName;
          var o = a ? t[a] : t;
          r.saveTo(o);
        }
      }
    };
    e.prototype._innerSaveToNormal = function (e) {
      var t = this._normalState;
      t ||= this._normalState = {};
      if (e.textConfig && !t.textConfig) {
        t.textConfig = this.textConfig;
      }
      this._savePrimaryToNormal(e, t, xb);
    };
    e.prototype._savePrimaryToNormal = function (e, t, n) {
      for (var r = 0; r < n.length; r++) {
        var i = n[r];
        if (e[i] != null && !(i in t)) {
          t[i] = this[i];
        }
      }
    };
    e.prototype.hasState = function () {
      return this.currentStates.length > 0;
    };
    e.prototype.getState = function (e) {
      return this.states[e];
    };
    e.prototype.ensureState = function (e) {
      var t = this.states;
      t[e] ||= {};
      return t[e];
    };
    e.prototype.clearStates = function (e) {
      this.useState(bb, false, e);
    };
    e.prototype.useState = function (e, t, n, r) {
      var i = e === bb;
      if (!!this.hasState() || !i) {
        var a = this.currentStates;
        var o = this.stateTransition;
        if (!(Zh(a, e) >= 0) || !t && a.length !== 1) {
          var s;
          if (this.stateProxy && !i) {
            s = this.stateProxy(e);
          }
          s ||= this.states && this.states[e];
          if (!s && !i) {
            Kh(`State ${e} not exists.`);
            return;
          }
          if (!i) {
            this.saveCurrentToNormalState(s);
          }
          var c = !!s && !!s.hoverLayer || !!r;
          if (c) {
            this._toggleHoverLayerFlag(true);
          }
          this._applyStateObj(e, s, this._normalState, t, !n && !this.__inHover && o && o.duration > 0, o);
          var l = this._textContent;
          var u = this._textGuide;
          if (l) {
            l.useState(e, t, n, c);
          }
          if (u) {
            u.useState(e, t, n, c);
          }
          if (i) {
            this.currentStates = [];
            this._normalState = {};
          } else if (t) {
            this.currentStates.push(e);
          } else {
            this.currentStates = [e];
          }
          this._updateAnimationTargets();
          this.markRedraw();
          if (!c && this.__inHover) {
            this._toggleHoverLayerFlag(false);
            this.__dirty &= -2;
          }
          return s;
        }
      }
    };
    e.prototype.useStates = function (e, t, n) {
      if (!e.length) {
        this.clearStates();
      } else {
        var r = [];
        var i = this.currentStates;
        var a = e.length;
        var o = a === i.length;
        if (o) {
          for (var s = 0; s < a; s++) {
            if (e[s] !== i[s]) {
              o = false;
              break;
            }
          }
        }
        if (o) {
          return;
        }
        for (var s = 0; s < a; s++) {
          var c = e[s];
          var l = undefined;
          if (this.stateProxy) {
            l = this.stateProxy(c, e);
          }
          l ||= this.states[c];
          if (l) {
            r.push(l);
          }
        }
        var u = r[a - 1];
        var d = !!u && !!u.hoverLayer || !!n;
        if (d) {
          this._toggleHoverLayerFlag(true);
        }
        var f = this._mergeStates(r);
        var p = this.stateTransition;
        this.saveCurrentToNormalState(f);
        this._applyStateObj(e.join(`,`), f, this._normalState, false, !t && !this.__inHover && p && p.duration > 0, p);
        var m = this._textContent;
        var h = this._textGuide;
        if (m) {
          m.useStates(e, t, d);
        }
        if (h) {
          h.useStates(e, t, d);
        }
        this._updateAnimationTargets();
        this.currentStates = e.slice();
        this.markRedraw();
        if (!d && this.__inHover) {
          this._toggleHoverLayerFlag(false);
          this.__dirty &= -2;
        }
      }
    };
    e.prototype.isSilent = function () {
      for (var e = this; e;) {
        if (e.silent) {
          return true;
        }
        var t = e.__hostTarget;
        e = t ? e.ignoreHostSilent ? null : t : e.parent;
      }
      return false;
    };
    e.prototype._updateAnimationTargets = function () {
      for (var e = 0; e < this.animators.length; e++) {
        var t = this.animators[e];
        if (t.targetName) {
          t.changeTarget(this[t.targetName]);
        }
      }
    };
    e.prototype.removeState = function (e) {
      var t = Zh(this.currentStates, e);
      if (t >= 0) {
        var n = this.currentStates.slice();
        n.splice(t, 1);
        this.useStates(n);
      }
    };
    e.prototype.replaceState = function (e, t, n) {
      var r = this.currentStates.slice();
      var i = Zh(r, e);
      var a = Zh(r, t) >= 0;
      if (i >= 0) {
        if (a) {
          r.splice(i, 1);
        } else {
          r[i] = t;
        }
      } else if (n && !a) {
        r.push(t);
      }
      this.useStates(r);
    };
    e.prototype.toggleState = function (e, t) {
      if (t) {
        this.useState(e, true);
      } else {
        this.removeState(e);
      }
    };
    e.prototype._mergeStates = function (e) {
      var t = {};
      var n;
      for (var r = 0; r < e.length; r++) {
        var i = e[r];
        K(t, i);
        if (i.textConfig) {
          n ||= {};
          K(n, i.textConfig);
        }
      }
      if (n) {
        t.textConfig = n;
      }
      return t;
    };
    e.prototype._applyStateObj = function (e, t, n, r, i, a) {
      var o = !t || !r;
      if (t && t.textConfig) {
        this.textConfig = K({}, r ? this.textConfig : n.textConfig);
        K(this.textConfig, t.textConfig);
      } else if (o && n.textConfig) {
        this.textConfig = n.textConfig;
      }
      var s = {};
      var c = false;
      for (var l = 0; l < xb.length; l++) {
        var u = xb[l];
        var d = i && Sb[u];
        if (t && t[u] != null) {
          if (d) {
            c = true;
            s[u] = t[u];
          } else {
            this[u] = t[u];
          }
        } else if (o && n[u] != null) {
          if (d) {
            c = true;
            s[u] = n[u];
          } else {
            this[u] = n[u];
          }
        }
      }
      if (!i) {
        for (var l = 0; l < this.animators.length; l++) {
          var f = this.animators[l];
          var p = f.targetName;
          if (!f.getLoop()) {
            f.__changeFinalValue(p ? (t || n)[p] : t || n);
          }
        }
      }
      if (c) {
        this._transitionState(e, s, a);
      }
    };
    e.prototype._attachComponent = function (e) {
      if ((!e.__zr || !!e.__hostTarget) && e !== this) {
        var t = this.__zr;
        if (t) {
          e.addSelfToZr(t);
        }
        e.__zr = t;
        e.__hostTarget = this;
      }
    };
    e.prototype._detachComponent = function (e) {
      if (e.__zr) {
        e.removeSelfFromZr(e.__zr);
      }
      e.__zr = null;
      e.__hostTarget = null;
    };
    e.prototype.getClipPath = function () {
      return this._clipPath;
    };
    e.prototype.setClipPath = function (e) {
      if (this._clipPath && this._clipPath !== e) {
        this.removeClipPath();
      }
      this._attachComponent(e);
      this._clipPath = e;
      this.markRedraw();
    };
    e.prototype.removeClipPath = function () {
      var e = this._clipPath;
      if (e) {
        this._detachComponent(e);
        this._clipPath = null;
        this.markRedraw();
      }
    };
    e.prototype.getTextContent = function () {
      return this._textContent;
    };
    e.prototype.setTextContent = function (e) {
      var t = this._textContent;
      if (t !== e) {
        if (t && t !== e) {
          this.removeTextContent();
        }
        e.innerTransformable = new Uv();
        this._attachComponent(e);
        this._textContent = e;
        this.markRedraw();
      }
    };
    e.prototype.setTextConfig = function (e) {
      this.textConfig ||= {};
      K(this.textConfig, e);
      this.markRedraw();
    };
    e.prototype.removeTextConfig = function () {
      this.textConfig = null;
      this.markRedraw();
    };
    e.prototype.removeTextContent = function () {
      var e = this._textContent;
      if (e) {
        e.innerTransformable = null;
        this._detachComponent(e);
        this._textContent = null;
        this._innerTextDefaultStyle = null;
        this.markRedraw();
      }
    };
    e.prototype.getTextGuideLine = function () {
      return this._textGuide;
    };
    e.prototype.setTextGuideLine = function (e) {
      if (this._textGuide && this._textGuide !== e) {
        this.removeTextGuideLine();
      }
      this._attachComponent(e);
      this._textGuide = e;
      this.markRedraw();
    };
    e.prototype.removeTextGuideLine = function () {
      var e = this._textGuide;
      if (e) {
        this._detachComponent(e);
        this._textGuide = null;
        this.markRedraw();
      }
    };
    e.prototype.markRedraw = function () {
      this.__dirty |= 1;
      var e = this.__zr;
      if (e) {
        if (this.__inHover) {
          e.refreshHover();
        } else {
          e.refresh();
        }
      }
      if (this.__hostTarget) {
        this.__hostTarget.markRedraw();
      }
    };
    e.prototype.dirty = function () {
      this.markRedraw();
    };
    e.prototype._toggleHoverLayerFlag = function (e) {
      this.__inHover = e;
      var t = this._textContent;
      var n = this._textGuide;
      if (t) {
        t.__inHover = e;
      }
      if (n) {
        n.__inHover = e;
      }
    };
    e.prototype.addSelfToZr = function (e) {
      if (this.__zr !== e) {
        this.__zr = e;
        var t = this.animators;
        if (t) {
          for (var n = 0; n < t.length; n++) {
            e.animation.addAnimator(t[n]);
          }
        }
        if (this._clipPath) {
          this._clipPath.addSelfToZr(e);
        }
        if (this._textContent) {
          this._textContent.addSelfToZr(e);
        }
        if (this._textGuide) {
          this._textGuide.addSelfToZr(e);
        }
      }
    };
    e.prototype.removeSelfFromZr = function (e) {
      if (this.__zr) {
        this.__zr = null;
        var t = this.animators;
        if (t) {
          for (var n = 0; n < t.length; n++) {
            e.animation.removeAnimator(t[n]);
          }
        }
        if (this._clipPath) {
          this._clipPath.removeSelfFromZr(e);
        }
        if (this._textContent) {
          this._textContent.removeSelfFromZr(e);
        }
        if (this._textGuide) {
          this._textGuide.removeSelfFromZr(e);
        }
      }
    };
    e.prototype.animate = function (e, t, n) {
      var r = new fb(e ? this[e] : this, t, n);
      if (e) {
        r.targetName = e;
      }
      this.addAnimator(r, e);
      return r;
    };
    e.prototype.addAnimator = function (e, t) {
      var n = this.__zr;
      var r = this;
      e.during(function () {
        r.updateDuringAnimation(t);
      }).done(function () {
        var t = r.animators;
        var n = Zh(t, e);
        if (n >= 0) {
          t.splice(n, 1);
        }
      });
      this.animators.push(e);
      if (n) {
        n.animation.addAnimator(e);
      }
      if (n) {
        n.wakeUp();
      }
    };
    e.prototype.updateDuringAnimation = function (e) {
      this.markRedraw();
    };
    e.prototype.stopAnimation = function (e, t) {
      var n = this.animators;
      for (var r = n.length, i = [], a = 0; a < r; a++) {
        var o = n[a];
        if (!e || e === o.scope) {
          o.stop(t);
        } else {
          i.push(o);
        }
      }
      this.animators = i;
      return this;
    };
    e.prototype.animateTo = function (e, t, n) {
      Db(this, e, t, n);
    };
    e.prototype.animateFrom = function (e, t, n) {
      Db(this, e, t, n, true);
    };
    e.prototype._transitionState = function (e, t, n, r) {
      for (var i = Db(this, t, n, r), a = 0; a < i.length; a++) {
        i[a].__fromStateTransition = e;
      }
    };
    e.prototype.getBoundingRect = function () {
      return null;
    };
    e.prototype.getPaintRect = function () {
      return null;
    };
    e.initDefaultProps = function () {
      var t = e.prototype;
      t.type = `element`;
      t.name = ``;
      t.ignore = t.silent = t.ignoreHostSilent = t.isGroup = t.draggable = t.dragging = t.ignoreClip = t.__inHover = false;
      t.__dirty = 1;
      function n(e, n, r, i) {
        Object.defineProperty(t, e, {
          get: function () {
            if (!this[n]) {
              var e = this[n] = [];
              a(this, e);
            }
            return this[n];
          },
          set: function (e) {
            this[r] = e[0];
            this[i] = e[1];
            this[n] = e;
            a(this, e);
          }
        });
        function a(e, t) {
          Object.defineProperty(t, 0, {
            get: function () {
              return e[r];
            },
            set: function (t) {
              e[r] = t;
            }
          });
          Object.defineProperty(t, 1, {
            get: function () {
              return e[i];
            },
            set: function (t) {
              e[i] = t;
            }
          });
        }
      }
      if (Object.defineProperty) {
        n(`position`, `_legacyPos`, `x`, `y`);
        n(`scale`, `_legacyScale`, `scaleX`, `scaleY`);
        n(`origin`, `_legacyOrigin`, `originX`, `originY`);
      }
    }();
    return e;
  }();
  $h(Eb, pb);
  $h(Eb, Uv);
  function Db(e, t, n, r, i) {
    n ||= {};
    var a = [];
    Nb(e, ``, e, t, n, r, a, i);
    var o = a.length;
    var s = false;
    var c = n.done;
    var l = n.aborted;
    function u() {
      s = true;
      o--;
      if (o <= 0) {
        if (s) {
          if (c) {
            c();
          }
        } else if (l) {
          l();
        }
      }
    }
    function d() {
      o--;
      if (o <= 0) {
        if (s) {
          if (c) {
            c();
          }
        } else if (l) {
          l();
        }
      }
    }
    if (!o) {
      if (c) {
        c();
      }
    }
    if (a.length > 0 && n.during) {
      a[0].during(function (e, t) {
        n.during(t);
      });
    }
    for (var f = 0; f < a.length; f++) {
      var p = a[f];
      if (u) {
        p.done(u);
      }
      if (d) {
        p.aborted(d);
      }
      if (n.force) {
        p.duration(n.duration);
      }
      p.start(n.easing);
    }
    return a;
  }
  function Ob(e, t, n) {
    for (var r = 0; r < n; r++) {
      e[r] = t[r];
    }
  }
  function kb(e) {
    return eg(e[0]);
  }
  function Ab(e, t, n) {
    if (eg(t[n])) {
      if (!eg(e[n])) {
        e[n] = [];
      }
      if (fg(t[n])) {
        var r = t[n].length;
        if (e[n].length !== r) {
          e[n] = new t[n].constructor(r);
          Ob(e[n], t[n], r);
        }
      } else {
        var i = t[n];
        var a = e[n];
        var o = i.length;
        if (kb(i)) {
          var s = i[0].length;
          for (var c = 0; c < o; c++) {
            if (a[c]) {
              Ob(a[c], i[c], s);
            } else {
              a[c] = Array.prototype.slice.call(i[c]);
            }
          }
        } else {
          Ob(a, i, o);
        }
        a.length = i.length;
      }
    } else {
      e[n] = t[n];
    }
  }
  function jb(e, t) {
    return e === t || eg(e) && eg(t) && Mb(e, t);
  }
  function Mb(e, t) {
    var n = e.length;
    if (n !== t.length) {
      return false;
    }
    for (var r = 0; r < n; r++) {
      if (e[r] !== t[r]) {
        return false;
      }
    }
    return true;
  }
  function Nb(e, t, n, r, i, a, o, s) {
    for (var c = ig(r), l = i.duration, u = i.delay, d = i.additive, f = i.setToFinal, p = !X(a), m = e.animators, h = [], g = 0; g < c.length; g++) {
      var _ = c[g];
      var v = r[_];
      if (v != null && n[_] != null && (p || a[_])) {
        if (X(v) && !eg(v) && !mg(v)) {
          if (t) {
            if (!s) {
              n[_] = v;
              e.updateDuringAnimation(t);
            }
            continue;
          }
          Nb(e, _, n[_], v, i, a && a[_], o, s);
        } else {
          h.push(_);
        }
      } else if (!s) {
        n[_] = v;
        e.updateDuringAnimation(t);
        h.push(_);
      }
    }
    var y = h.length;
    if (!d && y) {
      for (var b = 0; b < m.length; b++) {
        var x = m[b];
        if (x.targetName === t && x.stopTracks(h)) {
          var S = Zh(m, x);
          m.splice(S, 1);
        }
      }
    }
    if (!i.force) {
      h = rg(h, function (e) {
        return !jb(r[e], n[e]);
      });
      y = h.length;
    }
    if (y > 0 || i.force && !o.length) {
      var C = undefined;
      var w = undefined;
      var T = undefined;
      if (s) {
        w = {};
        if (f) {
          C = {};
        }
        for (var b = 0; b < y; b++) {
          var _ = h[b];
          w[_] = n[_];
          if (f) {
            C[_] = r[_];
          } else {
            n[_] = r[_];
          }
        }
      } else if (f) {
        T = {};
        for (var b = 0; b < y; b++) {
          var _ = h[b];
          T[_] = Qy(n[_]);
          Ab(n, r, _);
        }
      }
      var x = new fb(n, false, false, d ? rg(m, function (e) {
        return e.targetName === t;
      }) : null);
      x.targetName = t;
      if (i.scope) {
        x.scope = i.scope;
      }
      if (f && C) {
        x.whenWithKeys(0, C, h);
      }
      if (T) {
        x.whenWithKeys(0, T, h);
      }
      x.whenWithKeys(l ?? 500, s ? w : r, h).delay(u || 0);
      e.addAnimator(x, t);
      o.push(x);
    }
  }
  var Pb = `__zr_style_${Math.round(Math.random() * 10)}`;
  var Fb = {
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    shadowColor: `#000`,
    opacity: 1,
    blend: `source-over`
  };
  var Ib = {
    style: {
      shadowBlur: true,
      shadowOffsetX: true,
      shadowOffsetY: true,
      shadowColor: true,
      opacity: true
    }
  };
  Fb[Pb] = true;
  var Lb = [`z`, `z2`, `invisible`];
  var Rb = [`invisible`];
  var zb = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype._init = function (t) {
      for (var n = ig(t), r = 0; r < n.length; r++) {
        var i = n[r];
        if (i === `style`) {
          this.useStyle(t[i]);
        } else {
          e.prototype.attrKV.call(this, i, t[i]);
        }
      }
      if (!this.style) {
        this.useStyle({});
      }
    };
    t.prototype.beforeBrush = function () {};
    t.prototype.afterBrush = function () {};
    t.prototype.innerBeforeBrush = function () {};
    t.prototype.innerAfterBrush = function () {};
    t.prototype.shouldBePainted = function (e, t, n, r) {
      var i = this.transform;
      if (this.ignore || this.invisible || this.style.opacity === 0 || this.culling && Hb(this, e, t) || i && !i[0] && !i[3]) {
        return false;
      }
      if (n && this.__clipPaths && this.__clipPaths.length) {
        for (var a = 0; a < this.__clipPaths.length; ++a) {
          if (this.__clipPaths[a].isZeroArea()) {
            return false;
          }
        }
      }
      if (r && this.parent) {
        for (var o = this.parent; o;) {
          if (o.ignore) {
            return false;
          }
          o = o.parent;
        }
      }
      return true;
    };
    t.prototype.contain = function (e, t) {
      return this.rectContain(e, t);
    };
    t.prototype.traverse = function (e, t) {
      e.call(t, this);
    };
    t.prototype.rectContain = function (e, t) {
      var n = this.transformCoordToLocal(e, t);
      return this.getBoundingRect().contain(n[0], n[1]);
    };
    t.prototype.getPaintRect = function () {
      var e = this._paintRect;
      if (!this._paintRect || this.__dirty) {
        var t = this.transform;
        var n = this.getBoundingRect();
        var r = this.style;
        var i = r.shadowBlur || 0;
        var a = r.shadowOffsetX || 0;
        var o = r.shadowOffsetY || 0;
        e = this._paintRect ||= new Q(0, 0, 0, 0);
        if (t) {
          Q.applyTransform(e, n, t);
        } else {
          e.copy(n);
        }
        if (i || a || o) {
          e.width += i * 2 + Math.abs(a);
          e.height += i * 2 + Math.abs(o);
          e.x = Math.min(e.x, e.x + a - i);
          e.y = Math.min(e.y, e.y + o - i);
        }
        var s = this.dirtyRectTolerance;
        if (!e.isZero()) {
          e.x = Math.floor(e.x - s);
          e.y = Math.floor(e.y - s);
          e.width = Math.ceil(e.width + 1 + s * 2);
          e.height = Math.ceil(e.height + 1 + s * 2);
        }
      }
      return e;
    };
    t.prototype.setPrevPaintRect = function (e) {
      if (e) {
        this._prevPaintRect = this._prevPaintRect || new Q(0, 0, 0, 0);
        this._prevPaintRect.copy(e);
      } else {
        this._prevPaintRect = null;
      }
    };
    t.prototype.getPrevPaintRect = function () {
      return this._prevPaintRect;
    };
    t.prototype.animateStyle = function (e) {
      return this.animate(`style`, e);
    };
    t.prototype.updateDuringAnimation = function (e) {
      if (e === `style`) {
        this.dirtyStyle();
      } else {
        this.markRedraw();
      }
    };
    t.prototype.attrKV = function (t, n) {
      if (t === `style`) {
        if (this.style) {
          this.setStyle(n);
        } else {
          this.useStyle(n);
        }
      } else {
        e.prototype.attrKV.call(this, t, n);
      }
    };
    t.prototype.setStyle = function (e, t) {
      if (typeof e == `string`) {
        this.style[e] = t;
      } else {
        K(this.style, e);
      }
      this.dirtyStyle();
      return this;
    };
    t.prototype.dirtyStyle = function (e) {
      if (!e) {
        this.markRedraw();
      }
      this.__dirty |= 2;
      this._rect &&= null;
    };
    t.prototype.dirty = function () {
      this.dirtyStyle();
    };
    t.prototype.styleChanged = function () {
      return !!(this.__dirty & 2);
    };
    t.prototype.styleUpdated = function () {
      this.__dirty &= -3;
    };
    t.prototype.createStyle = function (e) {
      return Mg(Fb, e);
    };
    t.prototype.useStyle = function (e) {
      if (!e[Pb]) {
        e = this.createStyle(e);
      }
      if (this.__inHover) {
        this.__hoverStyle = e;
      } else {
        this.style = e;
      }
      this.dirtyStyle();
    };
    t.prototype.isStyleObject = function (e) {
      return e[Pb];
    };
    t.prototype._innerSaveToNormal = function (t) {
      e.prototype._innerSaveToNormal.call(this, t);
      var n = this._normalState;
      if (t.style && !n.style) {
        n.style = this._mergeStyle(this.createStyle(), this.style);
      }
      this._savePrimaryToNormal(t, n, Lb);
    };
    t.prototype._applyStateObj = function (t, n, r, i, a, o) {
      e.prototype._applyStateObj.call(this, t, n, r, i, a, o);
      var s = !n || !i;
      var c;
      if (n && n.style) {
        if (a) {
          if (i) {
            c = n.style;
          } else {
            c = this._mergeStyle(this.createStyle(), r.style);
            this._mergeStyle(c, n.style);
          }
        } else {
          c = this._mergeStyle(this.createStyle(), i ? this.style : r.style);
          this._mergeStyle(c, n.style);
        }
      } else if (s) {
        c = r.style;
      }
      if (c) {
        if (a) {
          var l = this.style;
          this.style = this.createStyle(s ? {} : l);
          if (s) {
            for (var u = ig(l), d = 0; d < u.length; d++) {
              var f = u[d];
              if (f in c) {
                c[f] = c[f];
                this.style[f] = l[f];
              }
            }
          }
          for (var p = ig(c), d = 0; d < p.length; d++) {
            var f = p[d];
            this.style[f] = this.style[f];
          }
          this._transitionState(t, {
            style: c
          }, o, this.getAnimationStyleProps());
        } else {
          this.useStyle(c);
        }
      }
      for (var m = this.__inHover ? Rb : Lb, d = 0; d < m.length; d++) {
        var f = m[d];
        if (n && n[f] != null) {
          this[f] = n[f];
        } else if (s && r[f] != null) {
          this[f] = r[f];
        }
      }
    };
    t.prototype._mergeStates = function (t) {
      var n = e.prototype._mergeStates.call(this, t);
      var r;
      for (var i = 0; i < t.length; i++) {
        var a = t[i];
        if (a.style) {
          r ||= {};
          this._mergeStyle(r, a.style);
        }
      }
      if (r) {
        n.style = r;
      }
      return n;
    };
    t.prototype._mergeStyle = function (e, t) {
      K(e, t);
      return e;
    };
    t.prototype.getAnimationStyleProps = function () {
      return Ib;
    };
    t.initDefaultProps = function () {
      var e = t.prototype;
      e.type = `displayable`;
      e.invisible = false;
      e.z = 0;
      e.z2 = 0;
      e.zlevel = 0;
      e.culling = false;
      e.cursor = `pointer`;
      e.rectHover = false;
      e.incremental = false;
      e._rect = null;
      e.dirtyRectTolerance = 0;
      e.__dirty = 3;
    }();
    return t;
  }(Eb);
  var Bb = new Q(0, 0, 0, 0);
  var Vb = new Q(0, 0, 0, 0);
  function Hb(e, t, n) {
    Bb.copy(e.getBoundingRect());
    if (e.transform) {
      Bb.applyTransform(e.transform);
    }
    Vb.width = t;
    Vb.height = n;
    return !Bb.intersect(Vb);
  }
  var Ub = Math.min;
  var Wb = Math.max;
  var Gb = Math.sin;
  var Kb = Math.cos;
  var qb = Math.PI * 2;
  var Jb = bv();
  var Yb = bv();
  var Xb = bv();
  function Zb(e, t, n, r, i, a) {
    i[0] = Ub(e, n);
    i[1] = Ub(t, r);
    a[0] = Wb(e, n);
    a[1] = Wb(t, r);
  }
  var Qb = [];
  var $b = [];
  function ex(e, t, n, r, i, a, o, s, c, l) {
    var u = sy;
    var d = iy;
    var f = u(e, n, i, o, Qb);
    c[0] = Infinity;
    c[1] = Infinity;
    l[0] = -Infinity;
    l[1] = -Infinity;
    for (var p = 0; p < f; p++) {
      var m = d(e, n, i, o, Qb[p]);
      c[0] = Ub(m, c[0]);
      l[0] = Wb(m, l[0]);
    }
    f = u(t, r, a, s, $b);
    for (var p = 0; p < f; p++) {
      var h = d(t, r, a, s, $b[p]);
      c[1] = Ub(h, c[1]);
      l[1] = Wb(h, l[1]);
    }
    c[0] = Ub(e, c[0]);
    l[0] = Wb(e, l[0]);
    c[0] = Ub(o, c[0]);
    l[0] = Wb(o, l[0]);
    c[1] = Ub(t, c[1]);
    l[1] = Wb(t, l[1]);
    c[1] = Ub(s, c[1]);
    l[1] = Wb(s, l[1]);
  }
  function tx(e, t, n, r, i, a, o, s) {
    var c = my;
    var l = dy;
    var u = Wb(Ub(c(e, n, i), 1), 0);
    var d = Wb(Ub(c(t, r, a), 1), 0);
    var f = l(e, n, i, u);
    var p = l(t, r, a, d);
    o[0] = Ub(e, i, f);
    o[1] = Ub(t, a, p);
    s[0] = Wb(e, i, f);
    s[1] = Wb(t, a, p);
  }
  function nx(e, t, n, r, i, a, o, s, c) {
    var l = Pv;
    var u = Fv;
    var d = Math.abs(i - a);
    if (d % qb < 0.0001 && d > 0.0001) {
      s[0] = e - n;
      s[1] = t - r;
      c[0] = e + n;
      c[1] = t + r;
      return;
    }
    Jb[0] = Kb(i) * n + e;
    Jb[1] = Gb(i) * r + t;
    Yb[0] = Kb(a) * n + e;
    Yb[1] = Gb(a) * r + t;
    l(s, Jb, Yb);
    u(c, Jb, Yb);
    i %= qb;
    if (i < 0) {
      i += qb;
    }
    a %= qb;
    if (a < 0) {
      a += qb;
    }
    if (i > a && !o) {
      a += qb;
    } else if (i < a && o) {
      i += qb;
    }
    if (o) {
      var f = a;
      a = i;
      i = f;
    }
    for (var p = 0; p < a; p += Math.PI / 2) {
      if (p > i) {
        Xb[0] = Kb(p) * n + e;
        Xb[1] = Gb(p) * r + t;
        l(s, Xb, s);
        u(c, Xb, c);
      }
    }
  }
  var rx = {
    M: 1,
    L: 2,
    C: 3,
    Q: 4,
    A: 5,
    Z: 6,
    R: 7
  };
  var ix = [];
  var ax = [];
  var ox = [];
  var sx = [];
  var cx = [];
  var lx = [];
  var ux = Math.min;
  var dx = Math.max;
  var fx = Math.cos;
  var px = Math.sin;
  var mx = Math.abs;
  var hx = Math.PI;
  var gx = hx * 2;
  var _x = typeof Float32Array < `u`;
  var vx = [];
  function yx(e) {
    return Math.round(e / hx * 100000000) / 100000000 % 2 * hx;
  }
  function bx(e, t) {
    var n = yx(e[0]);
    if (n < 0) {
      n += gx;
    }
    var r = n - e[0];
    var i = e[1];
    i += r;
    if (!t && i - n >= gx) {
      i = n + gx;
    } else if (t && n - i >= gx) {
      i = n - gx;
    } else if (!t && n > i) {
      i = n + (gx - yx(n - i));
    } else if (t && n < i) {
      i = n - (gx - yx(i - n));
    }
    e[0] = n;
    e[1] = i;
  }
  var xx = function () {
    function e(e) {
      this.dpr = 1;
      this._xi = 0;
      this._yi = 0;
      this._x0 = 0;
      this._y0 = 0;
      this._len = 0;
      if (e) {
        this._saveData = false;
      }
      if (this._saveData) {
        this.data = [];
      }
    }
    e.prototype.increaseVersion = function () {
      this._version++;
    };
    e.prototype.getVersion = function () {
      return this._version;
    };
    e.prototype.setScale = function (e, t, n) {
      n ||= 0;
      if (n > 0) {
        this._ux = mx(n / hb / e) || 0;
        this._uy = mx(n / hb / t) || 0;
      }
    };
    e.prototype.setDPR = function (e) {
      this.dpr = e;
    };
    e.prototype.setContext = function (e) {
      this._ctx = e;
    };
    e.prototype.getContext = function () {
      return this._ctx;
    };
    e.prototype.beginPath = function () {
      if (this._ctx) {
        this._ctx.beginPath();
      }
      this.reset();
      return this;
    };
    e.prototype.reset = function () {
      if (this._saveData) {
        this._len = 0;
      }
      if (this._pathSegLen) {
        this._pathSegLen = null;
        this._pathLen = 0;
      }
      this._version++;
    };
    e.prototype.moveTo = function (e, t) {
      this._drawPendingPt();
      this.addData(rx.M, e, t);
      if (this._ctx) {
        this._ctx.moveTo(e, t);
      }
      this._x0 = e;
      this._y0 = t;
      this._xi = e;
      this._yi = t;
      return this;
    };
    e.prototype.lineTo = function (e, t) {
      var n = mx(e - this._xi);
      var r = mx(t - this._yi);
      var i = n > this._ux || r > this._uy;
      this.addData(rx.L, e, t);
      if (this._ctx && i) {
        this._ctx.lineTo(e, t);
      }
      if (i) {
        this._xi = e;
        this._yi = t;
        this._pendingPtDist = 0;
      } else {
        var a = n * n + r * r;
        if (a > this._pendingPtDist) {
          this._pendingPtX = e;
          this._pendingPtY = t;
          this._pendingPtDist = a;
        }
      }
      return this;
    };
    e.prototype.bezierCurveTo = function (e, t, n, r, i, a) {
      this._drawPendingPt();
      this.addData(rx.C, e, t, n, r, i, a);
      if (this._ctx) {
        this._ctx.bezierCurveTo(e, t, n, r, i, a);
      }
      this._xi = i;
      this._yi = a;
      return this;
    };
    e.prototype.quadraticCurveTo = function (e, t, n, r) {
      this._drawPendingPt();
      this.addData(rx.Q, e, t, n, r);
      if (this._ctx) {
        this._ctx.quadraticCurveTo(e, t, n, r);
      }
      this._xi = n;
      this._yi = r;
      return this;
    };
    e.prototype.arc = function (e, t, n, r, i, a) {
      this._drawPendingPt();
      vx[0] = r;
      vx[1] = i;
      bx(vx, a);
      r = vx[0];
      i = vx[1];
      var o = i - r;
      this.addData(rx.A, e, t, n, n, r, o, 0, +!a);
      if (this._ctx) {
        this._ctx.arc(e, t, n, r, i, a);
      }
      this._xi = fx(i) * n + e;
      this._yi = px(i) * n + t;
      return this;
    };
    e.prototype.arcTo = function (e, t, n, r, i) {
      this._drawPendingPt();
      if (this._ctx) {
        this._ctx.arcTo(e, t, n, r, i);
      }
      return this;
    };
    e.prototype.rect = function (e, t, n, r) {
      this._drawPendingPt();
      if (this._ctx) {
        this._ctx.rect(e, t, n, r);
      }
      this.addData(rx.R, e, t, n, r);
      return this;
    };
    e.prototype.closePath = function () {
      this._drawPendingPt();
      this.addData(rx.Z);
      var e = this._ctx;
      var t = this._x0;
      var n = this._y0;
      if (e) {
        e.closePath();
      }
      this._xi = t;
      this._yi = n;
      return this;
    };
    e.prototype.fill = function (e) {
      if (e) {
        e.fill();
      }
      this.toStatic();
    };
    e.prototype.stroke = function (e) {
      if (e) {
        e.stroke();
      }
      this.toStatic();
    };
    e.prototype.len = function () {
      return this._len;
    };
    e.prototype.setData = function (e) {
      if (this._saveData) {
        var t = e.length;
        if ((!this.data || this.data.length !== t) && _x) {
          this.data = new Float32Array(t);
        }
        for (var n = 0; n < t; n++) {
          this.data[n] = e[n];
        }
        this._len = t;
      }
    };
    e.prototype.appendPath = function (e) {
      if (this._saveData) {
        if (!(e instanceof Array)) {
          e = [e];
        }
        for (var t = e.length, n = 0, r = this._len, i = 0; i < t; i++) {
          n += e[i].len();
        }
        var a = this.data;
        if (_x && (a instanceof Float32Array || !a) && (this.data = new Float32Array(r + n), r > 0 && a)) {
          for (var o = 0; o < r; o++) {
            this.data[o] = a[o];
          }
        }
        for (var i = 0; i < t; i++) {
          for (var s = e[i].data, o = 0; o < s.length; o++) {
            this.data[r++] = s[o];
          }
        }
        this._len = r;
      }
    };
    e.prototype.addData = function (e, t, n, r, i, a, o, s, c) {
      if (this._saveData) {
        var l = this.data;
        if (this._len + arguments.length > l.length) {
          this._expandData();
          l = this.data;
        }
        for (var u = 0; u < arguments.length; u++) {
          l[this._len++] = arguments[u];
        }
      }
    };
    e.prototype._drawPendingPt = function () {
      if (this._pendingPtDist > 0) {
        if (this._ctx) {
          this._ctx.lineTo(this._pendingPtX, this._pendingPtY);
        }
        this._pendingPtDist = 0;
      }
    };
    e.prototype._expandData = function () {
      if (!(this.data instanceof Array)) {
        var e = [];
        for (var t = 0; t < this._len; t++) {
          e[t] = this.data[t];
        }
        this.data = e;
      }
    };
    e.prototype.toStatic = function () {
      if (this._saveData) {
        this._drawPendingPt();
        var e = this.data;
        if (e instanceof Array) {
          e.length = this._len;
          if (_x && this._len > 11) {
            this.data = new Float32Array(e);
          }
        }
      }
    };
    e.prototype.getBoundingRect = function () {
      ox[0] = ox[1] = cx[0] = cx[1] = Number.MAX_VALUE;
      sx[0] = sx[1] = lx[0] = lx[1] = -Number.MAX_VALUE;
      var e = this.data;
      var t = 0;
      var n = 0;
      var r = 0;
      var i = 0;
      var a;
      for (a = 0; a < this._len;) {
        var o = e[a++];
        var s = a === 1;
        if (s) {
          t = e[a];
          n = e[a + 1];
          r = t;
          i = n;
        }
        switch (o) {
          case rx.M:
            t = r = e[a++];
            n = i = e[a++];
            cx[0] = r;
            cx[1] = i;
            lx[0] = r;
            lx[1] = i;
            break;
          case rx.L:
            Zb(t, n, e[a], e[a + 1], cx, lx);
            t = e[a++];
            n = e[a++];
            break;
          case rx.C:
            ex(t, n, e[a++], e[a++], e[a++], e[a++], e[a], e[a + 1], cx, lx);
            t = e[a++];
            n = e[a++];
            break;
          case rx.Q:
            tx(t, n, e[a++], e[a++], e[a], e[a + 1], cx, lx);
            t = e[a++];
            n = e[a++];
            break;
          case rx.A:
            var c = e[a++];
            var l = e[a++];
            var u = e[a++];
            var d = e[a++];
            var f = e[a++];
            var p = e[a++] + f;
            a += 1;
            var m = !e[a++];
            if (s) {
              r = fx(f) * u + c;
              i = px(f) * d + l;
            }
            nx(c, l, u, d, f, p, m, cx, lx);
            t = fx(p) * u + c;
            n = px(p) * d + l;
            break;
          case rx.R:
            r = t = e[a++];
            i = n = e[a++];
            var h = e[a++];
            var g = e[a++];
            Zb(r, i, r + h, i + g, cx, lx);
            break;
          case rx.Z:
            t = r;
            n = i;
            break;
        }
        Pv(ox, ox, cx);
        Fv(sx, sx, lx);
      }
      if (a === 0) {
        ox[0] = ox[1] = sx[0] = sx[1] = 0;
      }
      return new Q(ox[0], ox[1], sx[0] - ox[0], sx[1] - ox[1]);
    };
    e.prototype._calculateLength = function () {
      var e = this.data;
      var t = this._len;
      var n = this._ux;
      var r = this._uy;
      var i = 0;
      var a = 0;
      var o = 0;
      var s = 0;
      this._pathSegLen ||= [];
      var c = this._pathSegLen;
      for (var l = 0, u = 0, d = 0; d < t;) {
        var f = e[d++];
        var p = d === 1;
        if (p) {
          i = e[d];
          a = e[d + 1];
          o = i;
          s = a;
        }
        var m = -1;
        switch (f) {
          case rx.M:
            i = o = e[d++];
            a = s = e[d++];
            break;
          case rx.L:
            var h = e[d++];
            var g = e[d++];
            var _ = h - i;
            var v = g - a;
            if (mx(_) > n || mx(v) > r || d === t - 1) {
              m = Math.sqrt(_ * _ + v * v);
              i = h;
              a = g;
            }
            break;
          case rx.C:
            var y = e[d++];
            var b = e[d++];
            var h = e[d++];
            var g = e[d++];
            var x = e[d++];
            var S = e[d++];
            m = uy(i, a, y, b, h, g, x, S, 10);
            i = x;
            a = S;
            break;
          case rx.Q:
            var y = e[d++];
            var b = e[d++];
            var h = e[d++];
            var g = e[d++];
            m = _y(i, a, y, b, h, g, 10);
            i = h;
            a = g;
            break;
          case rx.A:
            var C = e[d++];
            var w = e[d++];
            var T = e[d++];
            var E = e[d++];
            var D = e[d++];
            var O = e[d++];
            var k = O + D;
            d += 1;
            if (p) {
              o = fx(D) * T + C;
              s = px(D) * E + w;
            }
            m = dx(T, E) * ux(gx, Math.abs(O));
            i = fx(k) * T + C;
            a = px(k) * E + w;
            break;
          case rx.R:
            o = i = e[d++];
            s = a = e[d++];
            var A = e[d++];
            var j = e[d++];
            m = A * 2 + j * 2;
            break;
          case rx.Z:
            var _ = o - i;
            var v = s - a;
            m = Math.sqrt(_ * _ + v * v);
            i = o;
            a = s;
            break;
        }
        if (m >= 0) {
          c[u++] = m;
          l += m;
        }
      }
      this._pathLen = l;
      return l;
    };
    e.prototype.rebuildPath = function (e, t) {
      var n = this.data;
      var r = this._ux;
      var i = this._uy;
      var a = this._len;
      var o;
      var s;
      var c;
      var l;
      var u;
      var d;
      var f = t < 1;
      var p;
      var m;
      var h = 0;
      var g = 0;
      var _;
      var v = 0;
      var y;
      var b;
      if (!f || !(this._pathSegLen || this._calculateLength(), p = this._pathSegLen, m = this._pathLen, _ = t * m, !_)) {
        lo: for (var x = 0; x < a;) {
          var S = n[x++];
          var C = x === 1;
          if (C) {
            c = n[x];
            l = n[x + 1];
            o = c;
            s = l;
          }
          if (S !== rx.L && v > 0) {
            e.lineTo(y, b);
            v = 0;
          }
          switch (S) {
            case rx.M:
              o = c = n[x++];
              s = l = n[x++];
              e.moveTo(c, l);
              break;
            case rx.L:
              u = n[x++];
              d = n[x++];
              var w = mx(u - c);
              var T = mx(d - l);
              if (w > r || T > i) {
                if (f) {
                  var E = p[g++];
                  if (h + E > _) {
                    var D = (_ - h) / E;
                    e.lineTo(c * (1 - D) + u * D, l * (1 - D) + d * D);
                    break lo;
                  }
                  h += E;
                }
                e.lineTo(u, d);
                c = u;
                l = d;
                v = 0;
              } else {
                var O = w * w + T * T;
                if (O > v) {
                  y = u;
                  b = d;
                  v = O;
                }
              }
              break;
            case rx.C:
              var k = n[x++];
              var A = n[x++];
              var j = n[x++];
              var M = n[x++];
              var N = n[x++];
              var P = n[x++];
              if (f) {
                var E = p[g++];
                if (h + E > _) {
                  var D = (_ - h) / E;
                  cy(c, k, j, N, D, ix);
                  cy(l, A, M, P, D, ax);
                  e.bezierCurveTo(ix[1], ax[1], ix[2], ax[2], ix[3], ax[3]);
                  break lo;
                }
                h += E;
              }
              e.bezierCurveTo(k, A, j, M, N, P);
              c = N;
              l = P;
              break;
            case rx.Q:
              var k = n[x++];
              var A = n[x++];
              var j = n[x++];
              var M = n[x++];
              if (f) {
                var E = p[g++];
                if (h + E > _) {
                  var D = (_ - h) / E;
                  hy(c, k, j, D, ix);
                  hy(l, A, M, D, ax);
                  e.quadraticCurveTo(ix[1], ax[1], ix[2], ax[2]);
                  break lo;
                }
                h += E;
              }
              e.quadraticCurveTo(k, A, j, M);
              c = j;
              l = M;
              break;
            case rx.A:
              var ee = n[x++];
              var F = n[x++];
              var I = n[x++];
              var te = n[x++];
              var ne = n[x++];
              var re = n[x++];
              var ie = n[x++];
              var ae = !n[x++];
              var oe = I > te ? I : te;
              var se = mx(I - te) > 0.001;
              var L = ne + re;
              var R = false;
              if (f) {
                var E = p[g++];
                if (h + E > _) {
                  L = ne + re * (_ - h) / E;
                  R = true;
                }
                h += E;
              }
              if (se && e.ellipse) {
                e.ellipse(ee, F, I, te, ie, ne, L, ae);
              } else {
                e.arc(ee, F, oe, ne, L, ae);
              }
              if (R) {
                break lo;
              }
              if (C) {
                o = fx(ne) * I + ee;
                s = px(ne) * te + F;
              }
              c = fx(L) * I + ee;
              l = px(L) * te + F;
              break;
            case rx.R:
              o = c = n[x];
              s = l = n[x + 1];
              u = n[x++];
              d = n[x++];
              var z = n[x++];
              var ce = n[x++];
              if (f) {
                var E = p[g++];
                if (h + E > _) {
                  var le = _ - h;
                  e.moveTo(u, d);
                  e.lineTo(u + ux(le, z), d);
                  le -= z;
                  if (le > 0) {
                    e.lineTo(u + z, d + ux(le, ce));
                  }
                  le -= ce;
                  if (le > 0) {
                    e.lineTo(u + dx(z - le, 0), d + ce);
                  }
                  le -= z;
                  if (le > 0) {
                    e.lineTo(u, d + dx(ce - le, 0));
                  }
                  break lo;
                }
                h += E;
              }
              e.rect(u, d, z, ce);
              break;
            case rx.Z:
              if (f) {
                var E = p[g++];
                if (h + E > _) {
                  var D = (_ - h) / E;
                  e.lineTo(c * (1 - D) + o * D, l * (1 - D) + s * D);
                  break lo;
                }
                h += E;
              }
              e.closePath();
              c = o;
              l = s;
          }
        }
      }
    };
    e.prototype.clone = function () {
      var t = new e();
      var n = this.data;
      t.data = n.slice ? n.slice() : Array.prototype.slice.call(n);
      t._len = this._len;
      return t;
    };
    e.prototype.canSave = function () {
      return !!this._saveData;
    };
    e.CMD = rx;
    e.initDefaultProps = function () {
      var t = e.prototype;
      t._saveData = true;
      t._ux = 0;
      t._uy = 0;
      t._pendingPtDist = 0;
      t._version = 0;
    }();
    return e;
  }();
  function Sx(e, t, n, r, i, a, o) {
    if (i === 0) {
      return false;
    }
    var s = i;
    var c = 0;
    var l = e;
    if (o > t + s && o > r + s || o < t - s && o < r - s || a > e + s && a > n + s || a < e - s && a < n - s) {
      return false;
    }
    if (e !== n) {
      c = (t - r) / (e - n);
      l = (e * r - n * t) / (e - n);
    } else {
      return Math.abs(a - e) <= s / 2;
    }
    var u = c * a - o + l;
    return u * u / (c * c + 1) <= s / 2 * s / 2;
  }
  function Cx(e, t, n, r, i, a, o, s, c, l, u) {
    if (c === 0) {
      return false;
    }
    var d = c;
    if (u > t + d && u > r + d && u > a + d && u > s + d || u < t - d && u < r - d && u < a - d && u < s - d || l > e + d && l > n + d && l > i + d && l > o + d || l < e - d && l < n - d && l < i - d && l < o - d) {
      return false;
    } else {
      return ly(e, t, n, r, i, a, o, s, l, u, null) <= d / 2;
    }
  }
  function Tx(e, t, n, r, i, a, o, s, c) {
    if (o === 0) {
      return false;
    }
    var l = o;
    if (c > t + l && c > r + l && c > a + l || c < t - l && c < r - l && c < a - l || s > e + l && s > n + l && s > i + l || s < e - l && s < n - l && s < i - l) {
      return false;
    } else {
      return gy(e, t, n, r, i, a, s, c, null) <= l / 2;
    }
  }
  var Ex = Math.PI * 2;
  function Dx(e) {
    e %= Ex;
    if (e < 0) {
      e += Ex;
    }
    return e;
  }
  var Ox = Math.PI * 2;
  function kx(e, t, n, r, i, a, o, s, c) {
    if (o === 0) {
      return false;
    }
    var l = o;
    s -= e;
    c -= t;
    var u = Math.sqrt(s * s + c * c);
    if (u - l > n || u + l < n) {
      return false;
    }
    if (Math.abs(r - i) % Ox < 0.0001) {
      return true;
    }
    if (a) {
      var d = r;
      r = Dx(i);
      i = Dx(d);
    } else {
      r = Dx(r);
      i = Dx(i);
    }
    if (r > i) {
      i += Ox;
    }
    var f = Math.atan2(c, s);
    if (f < 0) {
      f += Ox;
    }
    return f >= r && f <= i || f + Ox >= r && f + Ox <= i;
  }
  function Ax(e, t, n, r, i, a) {
    if (a > t && a > r || a < t && a < r || r === t) {
      return 0;
    }
    var o = (a - t) / (r - t);
    var s = r < t ? 1 : -1;
    if (o === 1 || o === 0) {
      s = r < t ? 0.5 : -0.5;
    }
    var c = o * (n - e) + e;
    if (c === i) {
      return Infinity;
    } else if (c > i) {
      return s;
    } else {
      return 0;
    }
  }
  var jx = xx.CMD;
  var Mx = Math.PI * 2;
  var Nx = 0.0001;
  function Px(e, t) {
    return Math.abs(e - t) < Nx;
  }
  var Fx = [-1, -1, -1];
  var Ix = [-1, -1];
  function Lx() {
    var e = Ix[0];
    Ix[0] = Ix[1];
    Ix[1] = e;
  }
  function Rx(e, t, n, r, i, a, o, s, c, l) {
    if (l > t && l > r && l > a && l > s || l < t && l < r && l < a && l < s) {
      return 0;
    }
    var u = oy(t, r, a, s, l, Fx);
    if (u === 0) {
      return 0;
    }
    var d = 0;
    var f = -1;
    var p = undefined;
    var m = undefined;
    for (var h = 0; h < u; h++) {
      var g = Fx[h];
      var _ = g === 0 || g === 1 ? 0.5 : 1;
      if (!(iy(e, n, i, o, g) < c)) {
        if (f < 0) {
          f = sy(t, r, a, s, Ix);
          if (Ix[1] < Ix[0] && f > 1) {
            Lx();
          }
          p = iy(t, r, a, s, Ix[0]);
          if (f > 1) {
            m = iy(t, r, a, s, Ix[1]);
          }
        }
        if (f === 2) {
          if (g < Ix[0]) {
            d += p < t ? _ : -_;
          } else if (g < Ix[1]) {
            d += m < p ? _ : -_;
          } else {
            d += s < m ? _ : -_;
          }
        } else if (g < Ix[0]) {
          d += p < t ? _ : -_;
        } else {
          d += s < p ? _ : -_;
        }
      }
    }
    return d;
  }
  function zx(e, t, n, r, i, a, o, s) {
    if (s > t && s > r && s > a || s < t && s < r && s < a) {
      return 0;
    }
    var c = py(t, r, a, s, Fx);
    if (c === 0) {
      return 0;
    }
    var l = my(t, r, a);
    if (l >= 0 && l <= 1) {
      var u = 0;
      var d = dy(t, r, a, l);
      for (var f = 0; f < c; f++) {
        var p = Fx[f] === 0 || Fx[f] === 1 ? 0.5 : 1;
        var m = dy(e, n, i, Fx[f]);
        if (!(m < o)) {
          if (Fx[f] < l) {
            u += d < t ? p : -p;
          } else {
            u += a < d ? p : -p;
          }
        }
      }
      return u;
    } else {
      var p = Fx[0] === 0 || Fx[0] === 1 ? 0.5 : 1;
      var m = dy(e, n, i, Fx[0]);
      if (m < o) {
        return 0;
      } else if (a < t) {
        return p;
      } else {
        return -p;
      }
    }
  }
  function Bx(e, t, n, r, i, a, o, s) {
    s -= t;
    if (s > n || s < -n) {
      return 0;
    }
    var c = Math.sqrt(n * n - s * s);
    Fx[0] = -c;
    Fx[1] = c;
    var l = Math.abs(r - i);
    if (l < 0.0001) {
      return 0;
    }
    if (l >= Mx - 0.0001) {
      r = 0;
      i = Mx;
      var u = a ? 1 : -1;
      if (o >= Fx[0] + e && o <= Fx[1] + e) {
        return u;
      } else {
        return 0;
      }
    }
    if (r > i) {
      var d = r;
      r = i;
      i = d;
    }
    if (r < 0) {
      r += Mx;
      i += Mx;
    }
    var f = 0;
    for (var p = 0; p < 2; p++) {
      var m = Fx[p];
      if (m + e > o) {
        var h = Math.atan2(s, m);
        var u = a ? 1 : -1;
        if (h < 0) {
          h = Mx + h;
        }
        if (h >= r && h <= i || h + Mx >= r && h + Mx <= i) {
          if (h > Math.PI / 2 && h < Math.PI * 1.5) {
            u = -u;
          }
          f += u;
        }
      }
    }
    return f;
  }
  function Vx(e, t, n, r, i) {
    var a = e.data;
    for (var o = e.len(), s = 0, c = 0, l = 0, u = 0, d = 0, f, p, m = 0; m < o;) {
      var h = a[m++];
      var g = m === 1;
      if (h === jx.M && m > 1) {
        if (!n) {
          s += Ax(c, l, u, d, r, i);
        }
      }
      if (g) {
        c = a[m];
        l = a[m + 1];
        u = c;
        d = l;
      }
      switch (h) {
        case jx.M:
          u = a[m++];
          d = a[m++];
          c = u;
          l = d;
          break;
        case jx.L:
          if (n) {
            if (Sx(c, l, a[m], a[m + 1], t, r, i)) {
              return true;
            }
          } else {
            s += Ax(c, l, a[m], a[m + 1], r, i) || 0;
          }
          c = a[m++];
          l = a[m++];
          break;
        case jx.C:
          if (n) {
            if (Cx(c, l, a[m++], a[m++], a[m++], a[m++], a[m], a[m + 1], t, r, i)) {
              return true;
            }
          } else {
            s += Rx(c, l, a[m++], a[m++], a[m++], a[m++], a[m], a[m + 1], r, i) || 0;
          }
          c = a[m++];
          l = a[m++];
          break;
        case jx.Q:
          if (n) {
            if (Tx(c, l, a[m++], a[m++], a[m], a[m + 1], t, r, i)) {
              return true;
            }
          } else {
            s += zx(c, l, a[m++], a[m++], a[m], a[m + 1], r, i) || 0;
          }
          c = a[m++];
          l = a[m++];
          break;
        case jx.A:
          var _ = a[m++];
          var v = a[m++];
          var y = a[m++];
          var b = a[m++];
          var x = a[m++];
          var S = a[m++];
          m += 1;
          var C = !!(1 - a[m++]);
          f = Math.cos(x) * y + _;
          p = Math.sin(x) * b + v;
          if (g) {
            u = f;
            d = p;
          } else {
            s += Ax(c, l, f, p, r, i);
          }
          var w = (r - _) * b / y + _;
          if (n) {
            if (kx(_, v, b, x, x + S, C, t, w, i)) {
              return true;
            }
          } else {
            s += Bx(_, v, b, x, x + S, C, w, i);
          }
          c = Math.cos(x + S) * y + _;
          l = Math.sin(x + S) * b + v;
          break;
        case jx.R:
          u = c = a[m++];
          d = l = a[m++];
          var T = a[m++];
          var E = a[m++];
          f = u + T;
          p = d + E;
          if (n) {
            if (Sx(u, d, f, d, t, r, i) || Sx(f, d, f, p, t, r, i) || Sx(f, p, u, p, t, r, i) || Sx(u, p, u, d, t, r, i)) {
              return true;
            }
          } else {
            s += Ax(f, d, f, p, r, i);
            s += Ax(u, p, u, d, r, i);
          }
          break;
        case jx.Z:
          if (n) {
            if (Sx(c, l, u, d, t, r, i)) {
              return true;
            }
          } else {
            s += Ax(c, l, u, d, r, i);
          }
          c = u;
          l = d;
          break;
      }
    }
    if (!n && !Px(l, d)) {
      s += Ax(c, l, u, d, r, i) || 0;
    }
    return s !== 0;
  }
  function Hx(e, t, n) {
    return Vx(e, 0, false, t, n);
  }
  function Ux(e, t, n, r) {
    return Vx(e, t, true, n, r);
  }
  var Wx = Xh({
    fill: `#000`,
    stroke: null,
    strokePercent: 1,
    fillOpacity: 1,
    strokeOpacity: 1,
    lineDashOffset: 0,
    lineWidth: 1,
    lineCap: `butt`,
    miterLimit: 10,
    strokeNoScale: false,
    strokeFirst: false
  }, Fb);
  var Gx = {
    style: Xh({
      fill: true,
      stroke: true,
      strokePercent: true,
      fillOpacity: true,
      strokeOpacity: true,
      lineDashOffset: true,
      lineWidth: true,
      miterLimit: true
    }, Ib.style)
  };
  var Kx = Wv.concat([`invisible`, `culling`, `z`, `z2`, `zlevel`, `parent`]);
  var qx = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.update = function () {
      var n = this;
      e.prototype.update.call(this);
      var r = this.style;
      if (r.decal) {
        var i = this._decalEl = this._decalEl || new t();
        if (i.buildPath === t.prototype.buildPath) {
          i.buildPath = function (e) {
            n.buildPath(e, n.shape);
          };
        }
        i.silent = true;
        var a = i.style;
        for (var o in r) {
          if (a[o] !== r[o]) {
            a[o] = r[o];
          }
        }
        a.fill = r.fill ? r.decal : null;
        a.decal = null;
        a.shadowColor = null;
        if (r.strokeFirst) {
          a.stroke = null;
        }
        for (var s = 0; s < Kx.length; ++s) {
          i[Kx[s]] = this[Kx[s]];
        }
        i.__dirty |= 1;
      } else {
        this._decalEl &&= null;
      }
    };
    t.prototype.getDecalElement = function () {
      return this._decalEl;
    };
    t.prototype._init = function (t) {
      var n = ig(t);
      this.shape = this.getDefaultShape();
      var r = this.getDefaultStyle();
      if (r) {
        this.useStyle(r);
      }
      for (var i = 0; i < n.length; i++) {
        var a = n[i];
        var o = t[a];
        if (a === `style`) {
          if (this.style) {
            K(this.style, o);
          } else {
            this.useStyle(o);
          }
        } else if (a === `shape`) {
          K(this.shape, o);
        } else {
          e.prototype.attrKV.call(this, a, o);
        }
      }
      if (!this.style) {
        this.useStyle({});
      }
    };
    t.prototype.getDefaultStyle = function () {
      return null;
    };
    t.prototype.getDefaultShape = function () {
      return {};
    };
    t.prototype.canBeInsideText = function () {
      return this.hasFill();
    };
    t.prototype.getInsideTextFill = function () {
      var e = this.style.fill;
      if (e !== `none`) {
        if (Y(e)) {
          var t = zy(e, 0);
          if (t > 0.5) {
            return _b;
          } else if (t > 0.2) {
            return yb;
          } else {
            return vb;
          }
        } else if (e) {
          return vb;
        }
      }
      return _b;
    };
    t.prototype.getInsideTextStroke = function (e) {
      var t = this.style.fill;
      if (Y(t)) {
        var n = this.__zr;
        if ((!!n && !!n.isDarkMode()) == zy(e, 0) < 0.4) {
          return t;
        }
      }
    };
    t.prototype.buildPath = function (e, t, n) {};
    t.prototype.pathUpdated = function () {
      this.__dirty &= -5;
    };
    t.prototype.getUpdatedPathProxy = function (e) {
      if (!this.path) {
        this.createPathProxy();
      }
      this.path.beginPath();
      this.buildPath(this.path, this.shape, e);
      return this.path;
    };
    t.prototype.createPathProxy = function () {
      this.path = new xx(false);
    };
    t.prototype.hasStroke = function () {
      var e = this.style;
      var t = e.stroke;
      return t != null && t !== `none` && !!(e.lineWidth > 0);
    };
    t.prototype.hasFill = function () {
      var e = this.style.fill;
      return e != null && e !== `none`;
    };
    t.prototype.getBoundingRect = function () {
      var e = this._rect;
      var t = this.style;
      var n = !e;
      if (n) {
        var r = false;
        if (!this.path) {
          r = true;
          this.createPathProxy();
        }
        var i = this.path;
        if (r || this.__dirty & 4) {
          i.beginPath();
          this.buildPath(i, this.shape, false);
          this.pathUpdated();
        }
        e = i.getBoundingRect();
      }
      this._rect = e;
      if (this.hasStroke() && this.path && this.path.len() > 0) {
        var a = this._rectStroke ||= e.clone();
        if (this.__dirty || n) {
          a.copy(e);
          var o = t.strokeNoScale ? this.getLineScale() : 1;
          var s = t.lineWidth;
          if (!this.hasFill()) {
            var c = this.strokeContainThreshold;
            s = Math.max(s, c ?? 4);
          }
          if (o > 1e-10) {
            a.width += s / o;
            a.height += s / o;
            a.x -= s / o / 2;
            a.y -= s / o / 2;
          }
        }
        return a;
      }
      return e;
    };
    t.prototype.contain = function (e, t) {
      var n = this.transformCoordToLocal(e, t);
      var r = this.getBoundingRect();
      var i = this.style;
      e = n[0];
      t = n[1];
      if (r.contain(e, t)) {
        var a = this.path;
        if (this.hasStroke()) {
          var o = i.lineWidth;
          var s = i.strokeNoScale ? this.getLineScale() : 1;
          if (s > 1e-10 && (this.hasFill() || (o = Math.max(o, this.strokeContainThreshold)), Ux(a, o / s, e, t))) {
            return true;
          }
        }
        if (this.hasFill()) {
          return Hx(a, e, t);
        }
      }
      return false;
    };
    t.prototype.dirtyShape = function () {
      this.__dirty |= 4;
      this._rect &&= null;
      if (this._decalEl) {
        this._decalEl.dirtyShape();
      }
      this.markRedraw();
    };
    t.prototype.dirty = function () {
      this.dirtyStyle();
      this.dirtyShape();
    };
    t.prototype.animateShape = function (e) {
      return this.animate(`shape`, e);
    };
    t.prototype.updateDuringAnimation = function (e) {
      if (e === `style`) {
        this.dirtyStyle();
      } else if (e === `shape`) {
        this.dirtyShape();
      } else {
        this.markRedraw();
      }
    };
    t.prototype.attrKV = function (t, n) {
      if (t === `shape`) {
        this.setShape(n);
      } else {
        e.prototype.attrKV.call(this, t, n);
      }
    };
    t.prototype.setShape = function (e, t) {
      var n = this.shape;
      n ||= this.shape = {};
      if (typeof e == `string`) {
        n[e] = t;
      } else {
        K(n, e);
      }
      this.dirtyShape();
      return this;
    };
    t.prototype.shapeChanged = function () {
      return !!(this.__dirty & 4);
    };
    t.prototype.createStyle = function (e) {
      return Mg(Wx, e);
    };
    t.prototype._innerSaveToNormal = function (t) {
      e.prototype._innerSaveToNormal.call(this, t);
      var n = this._normalState;
      if (t.shape && !n.shape) {
        n.shape = K({}, this.shape);
      }
    };
    t.prototype._applyStateObj = function (t, n, r, i, a, o) {
      e.prototype._applyStateObj.call(this, t, n, r, i, a, o);
      var s = !n || !i;
      var c;
      if (n && n.shape) {
        if (a) {
          if (i) {
            c = n.shape;
          } else {
            c = K({}, r.shape);
            K(c, n.shape);
          }
        } else {
          c = K({}, i ? this.shape : r.shape);
          K(c, n.shape);
        }
      } else if (s) {
        c = r.shape;
      }
      if (c) {
        if (a) {
          this.shape = K({}, this.shape);
          var l = {};
          for (var u = ig(c), d = 0; d < u.length; d++) {
            var f = u[d];
            if (typeof c[f] == `object`) {
              this.shape[f] = c[f];
            } else {
              l[f] = c[f];
            }
          }
          this._transitionState(t, {
            shape: l
          }, o);
        } else {
          this.shape = c;
          this.dirtyShape();
        }
      }
    };
    t.prototype._mergeStates = function (t) {
      var n = e.prototype._mergeStates.call(this, t);
      var r;
      for (var i = 0; i < t.length; i++) {
        var a = t[i];
        if (a.shape) {
          r ||= {};
          this._mergeStyle(r, a.shape);
        }
      }
      if (r) {
        n.shape = r;
      }
      return n;
    };
    t.prototype.getAnimationStyleProps = function () {
      return Gx;
    };
    t.prototype.isZeroArea = function () {
      return false;
    };
    t.extend = function (e) {
      var n = function (t) {
        G(n, t);
        function n(n) {
          var r = t.call(this, n) || this;
          if (e.init) {
            e.init.call(r, n);
          }
          return r;
        }
        n.prototype.getDefaultStyle = function () {
          return qh(e.style);
        };
        n.prototype.getDefaultShape = function () {
          return qh(e.shape);
        };
        return n;
      }(t);
      for (var r in e) {
        if (typeof e[r] == `function`) {
          n.prototype[r] = e[r];
        }
      }
      return n;
    };
    t.initDefaultProps = function () {
      var e = t.prototype;
      e.type = `path`;
      e.strokeContainThreshold = 5;
      e.segmentIgnoreThreshold = 0;
      e.subPixelOptimize = false;
      e.autoBatch = false;
      e.__dirty = 7;
    }();
    return t;
  }(zb);
  var Jx = Xh({
    strokeFirst: true,
    font: Eh,
    x: 0,
    y: 0,
    textAlign: `left`,
    textBaseline: `top`,
    miterLimit: 2
  }, Wx);
  var Yx = function (e) {
    G(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    t.prototype.hasStroke = function () {
      return yv(this.style);
    };
    t.prototype.hasFill = function () {
      var e = this.style.fill;
      return e != null && e !== `none`;
    };
    t.prototype.createStyle = function (e) {
      return Mg(Jx, e);
    };
    t.prototype.setBoundingRect = function (e) {
      this._rect = e;
    };
    t.prototype.getBoundingRect = function () {
      this._rect ||= _v(this.style);
      return this._rect;
    };
    t.initDefaultProps = function () {
      var e = t.prototype;
      e.dirtyRectTolerance = 10;
    }();
    return t;
  }(zb);
  Yx.prototype.type = `tspan`;
  var Xx = Xh({
    x: 0,
    y: 0
  }, Fb);
  var Zx = {
    style: Xh({
      x: true,
      y: true,
      width: true,
      height: true,
      sx: true,
      sy: true,
      sWidth: true,
      sHeight: true
    }, Ib.style)
  };
  function Qx(e) {
    return !!e && typeof e != `string` && !!e.width && !!e.height;
  }
  var $x = function (e) {
    G(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    t.prototype.createStyle = function (e) {
      return Mg(Xx, e);
    };
    t.prototype._getSize = function (e) {
      var t = this.style;
      var n = t[e];
      if (n != null) {
        return n;
      }
      var r = Qx(t.image) ? t.image : this.__image;
      if (!r) {
        return 0;
      }
      var i = e === `width` ? `height` : `width`;
      var a = t[i];
      if (a == null) {
        return r[e];
      } else {
        return r[e] / r[i] * a;
      }
    };
    t.prototype.getWidth = function () {
      return this._getSize(`width`);
    };
    t.prototype.getHeight = function () {
      return this._getSize(`height`);
    };
    t.prototype.getAnimationStyleProps = function () {
      return Zx;
    };
    t.prototype.getBoundingRect = function () {
      var e = this.style;
      this._rect ||= new Q(e.x || 0, e.y || 0, this.getWidth(), this.getHeight());
      return this._rect;
    };
    return t;
  }(zb);
  $x.prototype.type = `image`;
  function eS(e, t) {
    var n = t.x;
    var r = t.y;
    var i = t.width;
    var a = t.height;
    var o = t.r;
    var s;
    var c;
    var l;
    var u;
    if (i < 0) {
      n += i;
      i = -i;
    }
    if (a < 0) {
      r += a;
      a = -a;
    }
    if (typeof o == `number`) {
      s = c = l = u = o;
    } else if (o instanceof Array) {
      if (o.length === 1) {
        s = c = l = u = o[0];
      } else if (o.length === 2) {
        s = l = o[0];
        c = u = o[1];
      } else if (o.length === 3) {
        s = o[0];
        c = u = o[1];
        l = o[2];
      } else {
        s = o[0];
        c = o[1];
        l = o[2];
        u = o[3];
      }
    } else {
      s = c = l = u = 0;
    }
    var d;
    if (s + c > i) {
      d = s + c;
      s *= i / d;
      c *= i / d;
    }
    if (l + u > i) {
      d = l + u;
      l *= i / d;
      u *= i / d;
    }
    if (c + l > a) {
      d = c + l;
      c *= a / d;
      l *= a / d;
    }
    if (s + u > a) {
      d = s + u;
      s *= a / d;
      u *= a / d;
    }
    e.moveTo(n + s, r);
    e.lineTo(n + i - c, r);
    if (c !== 0) {
      e.arc(n + i - c, r + c, c, -Math.PI / 2, 0);
    }
    e.lineTo(n + i, r + a - l);
    if (l !== 0) {
      e.arc(n + i - l, r + a - l, l, 0, Math.PI / 2);
    }
    e.lineTo(n + u, r + a);
    if (u !== 0) {
      e.arc(n + u, r + a - u, u, Math.PI / 2, Math.PI);
    }
    e.lineTo(n, r + s);
    if (s !== 0) {
      e.arc(n + s, r + s, s, Math.PI, Math.PI * 1.5);
    }
  }
  var tS = Math.round;
  function nS(e, t, n) {
    if (t) {
      var r = t.x1;
      var i = t.x2;
      var a = t.y1;
      var o = t.y2;
      e.x1 = r;
      e.x2 = i;
      e.y1 = a;
      e.y2 = o;
      var s = n && n.lineWidth;
      if (s) {
        if (tS(r * 2) === tS(i * 2)) {
          e.x1 = e.x2 = iS(r, s, true);
        }
        if (tS(a * 2) === tS(o * 2)) {
          e.y1 = e.y2 = iS(a, s, true);
        }
        return e;
      } else {
        return e;
      }
    }
  }
  function rS(e, t, n) {
    if (t) {
      var r = t.x;
      var i = t.y;
      var a = t.width;
      var o = t.height;
      e.x = r;
      e.y = i;
      e.width = a;
      e.height = o;
      var s = n && n.lineWidth;
      if (s) {
        e.x = iS(r, s, true);
        e.y = iS(i, s, true);
        e.width = Math.max(iS(r + a, s, false) - e.x, a === 0 ? 0 : 1);
        e.height = Math.max(iS(i + o, s, false) - e.y, o === 0 ? 0 : 1);
        return e;
      } else {
        return e;
      }
    }
  }
  function iS(e, t, n) {
    if (!t) {
      return e;
    }
    var r = tS(e * 2);
    if ((r + tS(t)) % 2 == 0) {
      return r / 2;
    } else {
      return (r + (n ? 1 : -1)) / 2;
    }
  }
  var aS = function () {
    function e() {
      this.x = 0;
      this.y = 0;
      this.width = 0;
      this.height = 0;
    }
    return e;
  }();
  var oS = {};
  var sS = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultShape = function () {
      return new aS();
    };
    t.prototype.buildPath = function (e, t) {
      var n;
      var r;
      var i;
      var a;
      if (this.subPixelOptimize) {
        var o = rS(oS, t, this.style);
        n = o.x;
        r = o.y;
        i = o.width;
        a = o.height;
        o.r = t.r;
        t = o;
      } else {
        n = t.x;
        r = t.y;
        i = t.width;
        a = t.height;
      }
      if (t.r) {
        eS(e, t);
      } else {
        e.rect(n, r, i, a);
      }
    };
    t.prototype.isZeroArea = function () {
      return !this.shape.width || !this.shape.height;
    };
    return t;
  }(qx);
  sS.prototype.type = `rect`;
  var cS = {
    fill: `#000`
  };
  var lS = 2;
  var uS = {};
  var dS = {
    style: Xh({
      fill: true,
      stroke: true,
      fillOpacity: true,
      strokeOpacity: true,
      lineWidth: true,
      fontSize: true,
      lineHeight: true,
      width: true,
      height: true,
      textShadowColor: true,
      textShadowBlur: true,
      textShadowOffsetX: true,
      textShadowOffsetY: true,
      backgroundColor: true,
      padding: true,
      borderColor: true,
      borderWidth: true,
      borderRadius: true
    }, Ib.style)
  };
  var fS = function (e) {
    G(t, e);
    function t(t) {
      var n = e.call(this) || this;
      n.type = `text`;
      n._children = [];
      n._defaultStyle = cS;
      n.attr(t);
      return n;
    }
    t.prototype.childrenRef = function () {
      return this._children;
    };
    t.prototype.update = function () {
      e.prototype.update.call(this);
      if (this.styleChanged()) {
        this._updateSubTexts();
      }
      for (var t = 0; t < this._children.length; t++) {
        var n = this._children[t];
        n.zlevel = this.zlevel;
        n.z = this.z;
        n.z2 = this.z2;
        n.culling = this.culling;
        n.cursor = this.cursor;
        n.invisible = this.invisible;
      }
    };
    t.prototype.updateTransform = function () {
      var t = this.innerTransformable;
      if (t) {
        t.updateTransform();
        if (t.transform) {
          this.transform = t.transform;
        }
      } else {
        e.prototype.updateTransform.call(this);
      }
    };
    t.prototype.getLocalTransform = function (t) {
      var n = this.innerTransformable;
      if (n) {
        return n.getLocalTransform(t);
      } else {
        return e.prototype.getLocalTransform.call(this, t);
      }
    };
    t.prototype.getComputedTransform = function () {
      if (this.__hostTarget) {
        this.__hostTarget.getComputedTransform();
        this.__hostTarget.updateInnerText(true);
      }
      return e.prototype.getComputedTransform.call(this);
    };
    t.prototype._updateSubTexts = function () {
      this._childCursor = 0;
      yS(this.style);
      if (this.style.rich) {
        this._updateRichTexts();
      } else {
        this._updatePlainTexts();
      }
      this._children.length = this._childCursor;
      this.styleUpdated();
    };
    t.prototype.addSelfToZr = function (t) {
      e.prototype.addSelfToZr.call(this, t);
      for (var n = 0; n < this._children.length; n++) {
        this._children[n].__zr = t;
      }
    };
    t.prototype.removeSelfFromZr = function (t) {
      e.prototype.removeSelfFromZr.call(this, t);
      for (var n = 0; n < this._children.length; n++) {
        this._children[n].__zr = null;
      }
    };
    t.prototype.getBoundingRect = function () {
      if (this.styleChanged()) {
        this._updateSubTexts();
      }
      if (!this._rect) {
        var e = new Q(0, 0, 0, 0);
        for (var t = this._children, n = [], r = null, i = 0; i < t.length; i++) {
          var a = t[i];
          var o = a.getBoundingRect();
          var s = a.getLocalTransform(n);
          if (s) {
            e.copy(o);
            e.applyTransform(s);
            r ||= e.clone();
            r.union(e);
          } else {
            r ||= o.clone();
            r.union(o);
          }
        }
        this._rect = r || e;
      }
      return this._rect;
    };
    t.prototype.setDefaultTextStyle = function (e) {
      this._defaultStyle = e || cS;
    };
    t.prototype.setTextContent = function (e) {};
    t.prototype._mergeStyle = function (e, t) {
      if (!t) {
        return e;
      }
      var n = t.rich;
      var r = e.rich || n && {};
      K(e, t);
      if (n && r) {
        this._mergeRich(r, n);
        e.rich = r;
      } else if (r) {
        e.rich = r;
      }
      return e;
    };
    t.prototype._mergeRich = function (e, t) {
      for (var n = ig(t), r = 0; r < n.length; r++) {
        var i = n[r];
        e[i] = e[i] || {};
        K(e[i], t[i]);
      }
    };
    t.prototype.getAnimationStyleProps = function () {
      return dS;
    };
    t.prototype._getOrCreateChild = function (e) {
      var t = this._children[this._childCursor];
      if (!t || !(t instanceof e)) {
        t = new e();
      }
      this._children[this._childCursor++] = t;
      t.__zr = this.__zr;
      t.parent = this;
      return t;
    };
    t.prototype._updatePlainTexts = function () {
      var e = this.style;
      var t = e.font || `12px sans-serif`;
      var n = e.padding;
      var r = this._defaultStyle;
      var i = e.x || 0;
      var a = e.y || 0;
      var o = e.align || r.align || `left`;
      var s = e.verticalAlign || r.verticalAlign || `top`;
      pv(uS, r.overflowRect, i, a, o, s);
      i = uS.baseX;
      a = uS.baseY;
      var c = rv(wS(e), e, uS.outerWidth, uS.outerHeight);
      var l = TS(e);
      var u = !!e.backgroundColor;
      var d = c.outerHeight;
      var f = c.outerWidth;
      var p = c.lines;
      var m = c.lineHeight;
      this.isTruncated = !!c.isTruncated;
      var h = i;
      var g = J_(a, c.contentHeight, s);
      if (l || n) {
        var _ = q_(i, f, o);
        var v = J_(a, d, s);
        if (l) {
          this._renderBackground(e, e, _, v, f, d);
        }
      }
      g += m / 2;
      if (n) {
        h = CS(i, o, n);
        if (s === `top`) {
          g += n[0];
        } else if (s === `bottom`) {
          g -= n[2];
        }
      }
      var y = 0;
      var b = false;
      var x = false;
      var S = SS(`fill` in e ? e.fill : (x = true, r.fill));
      var C = xS(`stroke` in e ? e.stroke : !u && (!r.autoStroke || x) ? (y = lS, b = true, r.stroke) : null);
      var w = e.textShadowBlur > 0;
      for (var T = 0; T < p.length; T++) {
        var E = this._getOrCreateChild(Yx);
        var D = E.createStyle();
        E.useStyle(D);
        D.text = p[T];
        D.x = h;
        D.y = g;
        if (o) {
          D.textAlign = o;
        }
        D.textBaseline = `middle`;
        D.opacity = e.opacity;
        D.strokeFirst = true;
        if (w) {
          D.shadowBlur = e.textShadowBlur || 0;
          D.shadowColor = e.textShadowColor || `transparent`;
          D.shadowOffsetX = e.textShadowOffsetX || 0;
          D.shadowOffsetY = e.textShadowOffsetY || 0;
        }
        D.stroke = C;
        D.fill = S;
        if (C) {
          D.lineWidth = e.lineWidth || y;
          D.lineDash = e.lineDash;
          D.lineDashOffset = e.lineDashOffset || 0;
        }
        D.font = t;
        _S(D, e);
        g += m;
        E.setBoundingRect(vv(D, c.contentWidth, c.calculatedLineHeight, b ? 0 : null));
      }
    };
    t.prototype._updateRichTexts = function () {
      var e = this.style;
      var t = this._defaultStyle;
      var n = e.align || t.align;
      var r = e.verticalAlign || t.verticalAlign;
      var i = e.x || 0;
      var a = e.y || 0;
      pv(uS, t.overflowRect, i, a, n, r);
      i = uS.baseX;
      a = uS.baseY;
      var o = sv(wS(e), e, uS.outerWidth, uS.outerHeight, n);
      var s = o.width;
      var c = o.outerWidth;
      var l = o.outerHeight;
      var u = e.padding;
      this.isTruncated = !!o.isTruncated;
      var d = q_(i, c, n);
      var f = J_(a, l, r);
      var p = d;
      var m = f;
      if (u) {
        p += u[3];
        m += u[0];
      }
      var h = p + s;
      if (TS(e)) {
        this._renderBackground(e, e, d, f, c, l);
      }
      var g = !!e.backgroundColor;
      for (var _ = 0; _ < o.lines.length; _++) {
        var v = o.lines[_];
        for (var y = v.tokens, b = y.length, x = v.lineHeight, S = v.width, C = 0, w = p, T = h, E = b - 1, D = undefined; C < b && (D = y[C], !D.align || D.align === `left`);) {
          this._placeToken(D, e, x, m, w, `left`, g);
          S -= D.width;
          w += D.width;
          C++;
        }
        while (E >= 0 && (D = y[E], D.align === `right`)) {
          this._placeToken(D, e, x, m, T, `right`, g);
          S -= D.width;
          T -= D.width;
          E--;
        }
        for (w += (s - (w - p) - (h - T) - S) / 2; C <= E;) {
          D = y[C];
          this._placeToken(D, e, x, m, w + D.width / 2, `center`, g);
          w += D.width;
          C++;
        }
        m += x;
      }
    };
    t.prototype._placeToken = function (e, t, n, r, i, a, o) {
      var s = t.rich[e.styleName] || {};
      s.text = e.text;
      var c = e.verticalAlign;
      var l = r + n / 2;
      if (c === `top`) {
        l = r + e.height / 2;
      } else if (c === `bottom`) {
        l = r + n - e.height / 2;
      }
      if (!e.isLineHolder && TS(s)) {
        this._renderBackground(s, t, a === `right` ? i - e.width : a === `center` ? i - e.width / 2 : i, l - e.height / 2, e.width, e.height);
      }
      var u = !!s.backgroundColor;
      var d = e.textPadding;
      if (d) {
        i = CS(i, a, d);
        l -= e.height / 2 - d[0] - e.innerHeight / 2;
      }
      var f = this._getOrCreateChild(Yx);
      var p = f.createStyle();
      f.useStyle(p);
      var m = this._defaultStyle;
      var h = false;
      var g = 0;
      var _ = false;
      var v = SS(`fill` in s ? s.fill : `fill` in t ? t.fill : (h = true, m.fill));
      var y = xS(`stroke` in s ? s.stroke : `stroke` in t ? t.stroke : !u && !o && (!m.autoStroke || h) ? (g = lS, _ = true, m.stroke) : null);
      var b = s.textShadowBlur > 0 || t.textShadowBlur > 0;
      p.text = e.text;
      p.x = i;
      p.y = l;
      if (b) {
        p.shadowBlur = s.textShadowBlur || t.textShadowBlur || 0;
        p.shadowColor = s.textShadowColor || t.textShadowColor || `transparent`;
        p.shadowOffsetX = s.textShadowOffsetX || t.textShadowOffsetX || 0;
        p.shadowOffsetY = s.textShadowOffsetY || t.textShadowOffsetY || 0;
      }
      p.textAlign = a;
      p.textBaseline = `middle`;
      p.font = e.font || `12px sans-serif`;
      p.opacity = yg(s.opacity, t.opacity, 1);
      _S(p, s);
      if (y) {
        p.lineWidth = yg(s.lineWidth, t.lineWidth, g);
        p.lineDash = vg(s.lineDash, t.lineDash);
        p.lineDashOffset = t.lineDashOffset || 0;
        p.stroke = y;
      }
      if (v) {
        p.fill = v;
      }
      f.setBoundingRect(vv(p, e.contentWidth, e.contentHeight, _ ? 0 : null));
    };
    t.prototype._renderBackground = function (e, t, n, r, i, a) {
      var o = e.backgroundColor;
      var s = e.borderWidth;
      var c = e.borderColor;
      var l = o && o.image;
      var u = o && !l;
      var d = e.borderRadius;
      var f = this;
      var p;
      var m;
      if (u || e.lineHeight || s && c) {
        p = this._getOrCreateChild(sS);
        p.useStyle(p.createStyle());
        p.style.fill = null;
        var h = p.shape;
        h.x = n;
        h.y = r;
        h.width = i;
        h.height = a;
        h.r = d;
        p.dirtyShape();
      }
      if (u) {
        var g = p.style;
        g.fill = o || null;
        g.fillOpacity = vg(e.fillOpacity, 1);
      } else if (l) {
        m = this._getOrCreateChild($x);
        m.onload = function () {
          f.dirtyStyle();
        };
        var _ = m.style;
        _.image = o.image;
        _.x = n;
        _.y = r;
        _.width = i;
        _.height = a;
      }
      if (s && c) {
        var g = p.style;
        g.lineWidth = s;
        g.stroke = c;
        g.strokeOpacity = vg(e.strokeOpacity, 1);
        g.lineDash = e.borderDash;
        g.lineDashOffset = e.borderDashOffset || 0;
        p.strokeContainThreshold = 0;
        if (p.hasFill() && p.hasStroke()) {
          g.strokeFirst = true;
          g.lineWidth *= 2;
        }
      }
      var v = (p || m).style;
      v.shadowBlur = e.shadowBlur || 0;
      v.shadowColor = e.shadowColor || `transparent`;
      v.shadowOffsetX = e.shadowOffsetX || 0;
      v.shadowOffsetY = e.shadowOffsetY || 0;
      v.opacity = yg(e.opacity, t.opacity, 1);
    };
    t.makeFont = function (e) {
      var t = ``;
      if (vS(e)) {
        t = [e.fontStyle, e.fontWeight, gS(e.fontSize), e.fontFamily || `sans-serif`].join(` `);
      }
      return t && Cg(t) || e.textFont || e.font;
    };
    return t;
  }(zb);
  var pS = {
    left: true,
    right: 1,
    center: 1
  };
  var mS = {
    top: 1,
    bottom: 1,
    middle: 1
  };
  var hS = [`fontStyle`, `fontWeight`, `fontSize`, `fontFamily`];
  function gS(e) {
    if (typeof e == `string` && (e.indexOf(`px`) !== -1 || e.indexOf(`rem`) !== -1 || e.indexOf(`em`) !== -1)) {
      return e;
    } else if (isNaN(+e)) {
      return `12px`;
    } else {
      return `${e}px`;
    }
  }
  function _S(e, t) {
    for (var n = 0; n < hS.length; n++) {
      var r = hS[n];
      var i = t[r];
      if (i != null) {
        e[r] = i;
      }
    }
  }
  function vS(e) {
    return e.fontSize != null || e.fontFamily || e.fontWeight;
  }
  function yS(e) {
    bS(e);
    q(e.rich, bS);
    return e;
  }
  function bS(e) {
    if (e) {
      e.font = fS.makeFont(e);
      var t = e.align;
      if (t === `middle`) {
        t = `center`;
      }
      e.align = t == null || pS[t] ? t : `left`;
      var n = e.verticalAlign;
      if (n === `center`) {
        n = `middle`;
      }
      e.verticalAlign = n == null || mS[n] ? n : `top`;
      e.padding &&= xg(e.padding);
    }
  }
  function xS(e, t) {
    if (e == null || t <= 0 || e === `transparent` || e === `none`) {
      return null;
    } else if (e.image || e.colorStops) {
      return `#000`;
    } else {
      return e;
    }
  }
  function SS(e) {
    if (e == null || e === `none`) {
      return null;
    } else if (e.image || e.colorStops) {
      return `#000`;
    } else {
      return e;
    }
  }
  function CS(e, t, n) {
    if (t === `right`) {
      return e - n[1];
    } else if (t === `center`) {
      return e + n[3] / 2 - n[1] / 2;
    } else {
      return e + n[3];
    }
  }
  function wS(e) {
    var t = e.text;
    if (t != null) {
      t += ``;
    }
    return t;
  }
  function TS(e) {
    return !!e.backgroundColor || !!e.lineHeight || !!e.borderWidth && !!e.borderColor;
  }
  var ES = 0.0001;
  var DS = 20;
  function OS(e) {
    return e.replace(/^\s+|\s+$/g, ``);
  }
  var kS = Math.min;
  var AS = Math.max;
  var jS = Math.abs;
  var MS = NS;
  function NS(e, t, n) {
    switch (e) {
      case `center`:
      case `middle`:
        e = `50%`;
        break;
      case `left`:
      case `top`:
        e = `0%`;
        break;
      case `right`:
      case `bottom`:
        e = `100%`;
        break;
    }
    return PS(e, t, n);
  }
  function PS(e, t, n) {
    if (Y(e)) {
      if (OS(e).match(/%$/)) {
        return parseFloat(e) / 100 * t + (n || 0);
      } else {
        return parseFloat(e);
      }
    } else if (e == null) {
      return NaN;
    } else {
      return +e;
    }
  }
  function FS(e, t, n) {
    t ??= 10;
    t = Math.min(Math.max(0, t), DS);
    e = (+e).toFixed(t);
    if (n) {
      return e;
    } else {
      return +e;
    }
  }
  function IS(e) {
    e = +e;
    if (isNaN(e)) {
      return 0;
    }
    if (e > 1e-14) {
      for (var t = 1, n = 0; n < 15; n++, t *= 10) {
        if (Math.round(e * t) / t === e) {
          return n;
        }
      }
    }
    return LS(e);
  }
  function LS(e) {
    var t = e.toString().toLowerCase();
    var n = t.indexOf(`e`);
    var r = n > 0 ? +t.slice(n + 1) : 0;
    var i = n > 0 ? n : t.length;
    var a = t.indexOf(`.`);
    var o = a < 0 ? 0 : i - 1 - a;
    return Math.max(0, o - r);
  }
  function RS(e, t) {
    var n = Math.max(IS(e), IS(t));
    var r = e + t;
    if (n > DS) {
      return r;
    } else {
      return FS(r, n);
    }
  }
  function zS(e) {
    var t = Math.PI * 2;
    return (e % t + t) % t;
  }
  function BS(e) {
    return e > -ES && e < ES;
  }
  var VS = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d{1,2})(?::(\d{1,2})(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;
  function HS(e) {
    if (e instanceof Date) {
      return e;
    }
    if (Y(e)) {
      var t = VS.exec(e);
      if (!t) {
        return new Date(NaN);
      }
      if (t[8]) {
        var n = +t[4] || 0;
        if (t[8].toUpperCase() !== `Z`) {
          n -= +t[8].slice(0, 3);
        }
        return new Date(Date.UTC(+t[1], (t[2] || 1) - 1, +t[3] || 1, n, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0));
      } else {
        return new Date(+t[1], (t[2] || 1) - 1, +t[3] || 1, +t[4] || 0, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0);
      }
    } else if (e == null) {
      return new Date(NaN);
    }
    return new Date(Math.round(e));
  }
  function US(e) {
    var t = parseFloat(e);
    if (t == e && (t !== 0 || !Y(e) || e.indexOf(`x`) <= 0)) {
      return t;
    } else {
      return NaN;
    }
  }
  function WS(e) {
    return !isNaN(US(e));
  }
  function GS() {
    return Math.round(Math.random() * 9);
  }
  function KS(e, t) {
    if (t === 0) {
      return e;
    } else {
      return KS(t, e % t);
    }
  }
  function qS(e, t) {
    if (e == null) {
      return t;
    } else if (t == null) {
      return e;
    } else {
      return e * t / KS(e, t);
    }
  }
  var JS = `[ECharts] `;
  var YS = {};
  var XS = typeof console < `u` && console.warn && console.log;
  function ZS(e, t, n) {
    if (XS) {
      if (n) {
        if (YS[t]) {
          return;
        }
        YS[t] = true;
      }
      console[e](JS + t);
    }
  }
  function QS(e, t) {
    ZS(`error`, e, t);
  }
  function $S(e) {
    throw Error(e);
  }
  var eC = `series\0`;
  var tC = `\0_ec_\0`;
  function nC(e) {
    if (e instanceof Array) {
      return e;
    } else if (e == null) {
      return [];
    } else {
      return [e];
    }
  }
  function rC(e, t, n) {
    if (e) {
      e[t] = e[t] || {};
      e.emphasis = e.emphasis || {};
      e.emphasis[t] = e.emphasis[t] || {};
      for (var r = 0, i = n.length; r < i; r++) {
        var a = n[r];
        if (!e.emphasis[t].hasOwnProperty(a) && e[t].hasOwnProperty(a)) {
          e.emphasis[t][a] = e[t][a];
        }
      }
    }
  }
  var iC = `fontStyle.fontWeight.fontSize.fontFamily.rich.tag.color.textBorderColor.textBorderWidth.width.height.lineHeight.align.verticalAlign.baseline.shadowColor.shadowBlur.shadowOffsetX.shadowOffsetY.textShadowColor.textShadowBlur.textShadowOffsetX.textShadowOffsetY.backgroundColor.borderColor.borderWidth.borderRadius.padding`.split(`.`);
  function aC(e) {
    if (X(e) && !J(e) && !(e instanceof Date)) {
      return e.value;
    } else {
      return e;
    }
  }
  function oC(e) {
    return X(e) && !(e instanceof Array);
  }
  function sC(e, t, n) {
    var r = n === `normalMerge`;
    var i = n === `replaceMerge`;
    var a = n === `replaceAll`;
    e ||= [];
    t = (t || []).slice();
    var o = Z();
    q(t, function (e, n) {
      if (!X(e)) {
        t[n] = null;
        return;
      }
    });
    var s = cC(e, o, n);
    if (r || i) {
      lC(s, e, o, t);
    }
    if (r) {
      uC(s, t);
    }
    if (r || i) {
      dC(s, t, i);
    } else if (a) {
      fC(s, t);
    }
    pC(s);
    return s;
  }
  function cC(e, t, n) {
    var r = [];
    if (n === `replaceAll`) {
      return r;
    }
    for (var i = 0; i < e.length; i++) {
      var a = e[i];
      if (a && a.id != null) {
        t.set(a.id, i);
      }
      r.push({
        existing: n === `replaceMerge` || vC(a) ? null : a,
        newOption: null,
        keyInfo: null,
        brandNew: null
      });
    }
    return r;
  }
  function lC(e, t, n, r) {
    q(r, function (i, a) {
      if (!!i && i.id != null) {
        var o = hC(i.id);
        var s = n.get(o);
        if (s != null) {
          var c = e[s];
          Sg(!c.newOption, `Duplicated option on id "${o}".`);
          c.newOption = i;
          c.existing = t[s];
          r[a] = null;
        }
      }
    });
  }
  function uC(e, t) {
    q(t, function (n, r) {
      if (!!n && n.name != null) {
        for (var i = 0; i < e.length; i++) {
          var a = e[i].existing;
          if (!e[i].newOption && a && (a.id == null || n.id == null) && !vC(n) && !vC(a) && mC(`name`, a, n)) {
            e[i].newOption = n;
            t[r] = null;
            return;
          }
        }
      }
    });
  }
  function dC(e, t, n) {
    q(t, function (t) {
      if (t) {
        for (var r, i = 0; (r = e[i]) && (r.newOption || vC(r.existing) || r.existing && t.id != null && !mC(`id`, t, r.existing));) {
          i++;
        }
        if (r) {
          r.newOption = t;
          r.brandNew = n;
        } else {
          e.push({
            newOption: t,
            brandNew: n,
            existing: null,
            keyInfo: null
          });
        }
        i++;
      }
    });
  }
  function fC(e, t) {
    q(t, function (t) {
      e.push({
        newOption: t,
        brandNew: true,
        existing: null,
        keyInfo: null
      });
    });
  }
  function pC(e) {
    var t = Z();
    q(e, function (e) {
      var n = e.existing;
      if (n) {
        t.set(n.id, e);
      }
    });
    q(e, function (e) {
      var n = e.newOption;
      Sg(!n || n.id == null || !t.get(n.id) || t.get(n.id) === e, `id duplicates: ${n && n.id}`);
      if (n && n.id != null) {
        t.set(n.id, e);
      }
      if (!e.keyInfo) {
        e.keyInfo = {};
      }
    });
    q(e, function (e, n) {
      var r = e.existing;
      var i = e.newOption;
      var a = e.keyInfo;
      if (X(i)) {
        a.name = i.name == null ? r ? r.name : eC + n : hC(i.name);
        if (r) {
          a.id = hC(r.id);
        } else if (i.id != null) {
          a.id = hC(i.id);
        } else {
          var o = 0;
          do {
            a.id = `\0${a.name}\0${o++}`;
          } while (t.get(a.id));
        }
        t.set(a.id, e);
      }
    });
  }
  function mC(e, t, n) {
    var r = gC(t[e], null);
    var i = gC(n[e], null);
    return r != null && i != null && r === i;
  }
  function hC(e) {
    return gC(e, ``);
  }
  function gC(e, t) {
    if (e == null) {
      return t;
    } else if (Y(e)) {
      return e;
    } else if (ug(e) || lg(e)) {
      return `${e}`;
    } else {
      return t;
    }
  }
  function _C(e) {
    var t = e.name;
    return !!t && !!t.indexOf(eC);
  }
  function vC(e) {
    return e && e.id != null && hC(e.id).indexOf(tC) === 0;
  }
  function yC(e, t, n) {
    q(e, function (e) {
      var r = e.newOption;
      if (X(r)) {
        e.keyInfo.mainType = t;
        e.keyInfo.subType = bC(t, r, e.existing, n);
      }
    });
  }
  function bC(e, t, n, r) {
    if (t.type) {
      return t.type;
    } else if (n) {
      return n.subType;
    } else {
      return r.determineSubType(e, t);
    }
  }
  function xC(e, t) {
    if (t.dataIndexInside != null) {
      return t.dataIndexInside;
    }
    if (t.dataIndex != null) {
      if (J(t.dataIndex)) {
        return tg(t.dataIndex, function (t) {
          return e.indexOfRawIndex(t);
        });
      } else {
        return e.indexOfRawIndex(t.dataIndex);
      }
    }
    if (t.name != null) {
      if (J(t.name)) {
        return tg(t.name, function (t) {
          return e.indexOfName(t);
        });
      } else {
        return e.indexOfName(t.name);
      }
    }
  }
  function SC() {
    var e = `__ec_inner_${CC++}`;
    return function (t) {
      return t[e] ||= {};
    };
  }
  var CC = GS();
  function wC(e, t, n) {
    var r = TC(t, n);
    var i = r.mainTypeSpecified;
    var a = r.queryOptionMap;
    var o = r.others;
    var s = n ? n.defaultMainType : null;
    if (!i && s) {
      a.set(s, {});
    }
    a.each(function (t, r) {
      var i = DC(e, r, t, {
        useDefault: s === r,
        enableAll: n && n.enableAll != null ? n.enableAll : true,
        enableNone: n && n.enableNone != null ? n.enableNone : true
      });
      o[`${r}Models`] = i.models;
      o[`${r}Model`] = i.models[0];
    });
    return o;
  }
  function TC(e, t) {
    var n;
    if (Y(e)) {
      var r = {
        [`${e}Index`]: 0
      };
      n = r;
    } else {
      n = e;
    }
    var i = Z();
    var a = {};
    var o = false;
    q(n, function (e, n) {
      if (n === `dataIndex` || n === `dataIndexInside`) {
        a[n] = e;
        return;
      }
      var r = n.match(/^(\w+)(Index|Id|Name)$/) || [];
      var s = r[1];
      var c = (r[2] || ``).toLowerCase();
      if (!!s && !!c && (!t || !t.includeMainTypes || !(Zh(t.includeMainTypes, s) < 0))) {
        o ||= !!s;
        var l = i.get(s) || i.set(s, {});
        l[c] = e;
      }
    });
    return {
      mainTypeSpecified: o,
      queryOptionMap: i,
      others: a
    };
  }
  var EC = {
    useDefault: true,
    enableAll: false,
    enableNone: false
  };
  function DC(e, t, n, r) {
    r ||= EC;
    var i = n.index;
    var a = n.id;
    var o = n.name;
    var s = {
      models: null,
      specified: i != null || a != null || o != null
    };
    if (!s.specified) {
      var c = undefined;
      s.models = r.useDefault && (c = e.getComponent(t)) ? [c] : [];
      return s;
    }
    if (i === `none` || i === false) {
      if (r.enableNone) {
        s.models = [];
        return s;
      }
      i = -1;
    }
    if (i === `all`) {
      i = r.enableAll ? a = o = null : -1;
    }
    s.models = e.queryComponents({
      mainType: t,
      index: i,
      id: a,
      name: o
    });
    return s;
  }
  function OC(e, t, n) {
    if (e.setAttribute) {
      e.setAttribute(t, n);
    } else {
      e[t] = n;
    }
  }
  function kC(e, t) {
    if (e.getAttribute) {
      return e.getAttribute(t);
    } else {
      return e[t];
    }
  }
  function AC(e) {
    if (e === `auto`) {
      if (Rg.domSupported) {
        return `html`;
      } else {
        return `richText`;
      }
    } else {
      return e || `html`;
    }
  }
  (function () {
    function e() {}
    e.prototype.reset = function (e, t, n, r) {
      this._list = e;
      this._step = r ||= 1;
      this._idx = t;
      this._end = n ?? (r > 0 ? e.length : 0);
      this.item = null;
      this.key = NaN;
      return this;
    };
    e.prototype.next = function () {
      if (this._step > 0 ? this._idx < this._end : this._idx >= this._end) {
        this.item = this._list[this._idx];
        this.key = this._idx += this._step;
        return true;
      } else {
        return false;
      }
    };
    return e;
  })();
  var jC = SC();
  function MC(e, t, n, r) {
    if (r) {
      var i = jC(r);
      i.dataIndex = n;
      i.dataType = t;
      i.seriesIndex = e;
      i.ssrType = `chart`;
      if (r.type === `group`) {
        r.traverse(function (r) {
          var i = jC(r);
          i.seriesIndex = e;
          i.dataIndex = n;
          i.dataType = t;
          i.ssrType = `chart`;
        });
      }
    }
  }
  var NC = 1;
  var PC = {};
  var FC = SC();
  var IC = SC();
  var LC = [`emphasis`, `blur`, `select`];
  var RC = [`normal`, `emphasis`, `blur`, `select`];
  var zC = `highlight`;
  var BC = `downplay`;
  var VC = `select`;
  var HC = `unselect`;
  var UC = `toggleSelect`;
  var WC = `selectchanged`;
  function GC(e) {
    return e != null && e !== `none`;
  }
  function KC(e, t, n) {
    if (e.onHoverStateChange && (e.hoverState || 0) !== n) {
      e.onHoverStateChange(t);
    }
    e.hoverState = n;
  }
  function qC(e) {
    KC(e, `emphasis`, 2);
  }
  function JC(e) {
    if (e.hoverState === 2) {
      KC(e, `normal`, 0);
    }
  }
  function YC(e) {
    KC(e, `blur`, 1);
  }
  function XC(e) {
    if (e.hoverState === 1) {
      KC(e, `normal`, 0);
    }
  }
  function ZC(e) {
    e.selected = true;
  }
  function QC(e) {
    e.selected = false;
  }
  function $C(e, t, n) {
    t(e, n);
  }
  function ew(e, t, n) {
    $C(e, t, n);
    if (e.isGroup) {
      e.traverse(function (e) {
        $C(e, t, n);
      });
    }
  }
  function tw(e, t) {
    switch (t) {
      case `emphasis`:
        e.hoverState = 2;
        break;
      case `normal`:
        e.hoverState = 0;
        break;
      case `blur`:
        e.hoverState = 1;
        break;
      case `select`:
        e.selected = true;
    }
  }
  function nw(e, t, n, r) {
    var i = e.style;
    var a = {};
    for (var o = 0; o < t.length; o++) {
      var s = t[o];
      a[s] = i[s] ?? (r && r[s]);
    }
    for (var o = 0; o < e.animators.length; o++) {
      var c = e.animators[o];
      if (c.__fromStateTransition && c.__fromStateTransition.indexOf(n) < 0 && c.targetName === `style`) {
        c.saveTo(a, t);
      }
    }
    return a;
  }
  function rw(e, t, n, r) {
    var i = n && Zh(n, `select`) >= 0;
    var a = false;
    if (e instanceof qx) {
      var o = FC(e);
      var s = i && o.selectFill || o.normalFill;
      var c = i && o.selectStroke || o.normalStroke;
      if (GC(s) || GC(c)) {
        r ||= {};
        var l = r.style || {};
        if (l.fill === `inherit`) {
          a = true;
          r = K({}, r);
          l = K({}, l);
          l.fill = s;
        } else if (!GC(l.fill) && GC(s)) {
          a = true;
          r = K({}, r);
          l = K({}, l);
          l.fill = Vy(s);
        } else if (!GC(l.stroke) && GC(c)) {
          if (!a) {
            r = K({}, r);
            l = K({}, l);
          }
          l.stroke = Vy(c);
        }
        r.style = l;
      }
    }
    if (r && r.z2 == null) {
      if (!a) {
        r = K({}, r);
      }
      var u = e.z2EmphasisLift;
      r.z2 = e.z2 + (u ?? 10);
    }
    return r;
  }
  function iw(e, t, n) {
    if (n && n.z2 == null) {
      n = K({}, n);
      var r = e.z2SelectLift;
      n.z2 = e.z2 + (r ?? 9);
    }
    return n;
  }
  function aw(e, t, n) {
    var r = Zh(e.currentStates, t) >= 0;
    var i = e.style.opacity;
    var a = r ? null : nw(e, [`opacity`], t, {
      opacity: 1
    });
    n ||= {};
    var o = n.style || {};
    o.opacity ?? (n = K({}, n), o = K({
      opacity: r ? i : a.opacity * 0.1
    }, o), n.style = o);
    return n;
  }
  function ow(e, t) {
    var n = this.states[e];
    if (this.style) {
      if (e === `emphasis`) {
        return rw(this, e, t, n);
      }
      if (e === `blur`) {
        return aw(this, e, n);
      }
      if (e === `select`) {
        return iw(this, e, n);
      }
    }
    return n;
  }
  function sw(e) {
    e.stateProxy = ow;
    var t = e.getTextContent();
    var n = e.getTextGuideLine();
    if (t) {
      t.stateProxy = ow;
    }
    if (n) {
      n.stateProxy = ow;
    }
  }
  function cw(e, t) {
    if (!gw(e, t) && !e.__highByOuter) {
      ew(e, qC);
    }
  }
  function lw(e, t) {
    if (!gw(e, t) && !e.__highByOuter) {
      ew(e, JC);
    }
  }
  function uw(e, t) {
    e.__highByOuter |= 1 << (t || 0);
    ew(e, qC);
  }
  function dw(e, t) {
    if (!(e.__highByOuter &= ~(1 << (t || 0)))) {
      ew(e, JC);
    }
  }
  function fw(e) {
    ew(e, YC);
  }
  function pw(e) {
    ew(e, XC);
  }
  function mw(e) {
    ew(e, ZC);
  }
  function hw(e) {
    ew(e, QC);
  }
  function gw(e, t) {
    return e.__highDownSilentOnTouch && t.zrByTouch;
  }
  function _w(e) {
    var t = e.getModel();
    var n = [];
    var r = [];
    t.eachComponent(function (t, i) {
      var a = IC(i);
      var o = t === `series`;
      var s = o ? e.getViewOfSeriesModel(i) : e.getViewOfComponentModel(i);
      if (!o) {
        r.push(s);
      }
      if (a.isBlured) {
        s.group.traverse(function (e) {
          XC(e);
        });
        if (o) {
          n.push(i);
        }
      }
      a.isBlured = false;
    });
    q(r, function (e) {
      if (e && e.toggleBlurSeries) {
        e.toggleBlurSeries(n, false, t);
      }
    });
  }
  function vw(e, t, n, r) {
    var i = r.getModel();
    n ||= `coordinateSystem`;
    function a(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = e.getItemGraphicEl(t[n]);
        if (r) {
          pw(r);
        }
      }
    }
    if (e != null && !!t && t !== `none`) {
      var o = i.getSeriesByIndex(e);
      var s = o.coordinateSystem;
      if (s && s.master) {
        s = s.master;
      }
      var c = [];
      i.eachSeries(function (e) {
        var i = o === e;
        var l = e.coordinateSystem;
        if (l && l.master) {
          l = l.master;
        }
        if ((n !== `series` || !!i) && (n !== `coordinateSystem` || !!(l && s ? l === s : i)) && (t !== `series` || !i)) {
          r.getViewOfSeriesModel(e).group.traverse(function (e) {
            if (!e.__highByOuter || !i || t !== `self`) {
              YC(e);
            }
          });
          if (eg(t)) {
            a(e.getData(), t);
          } else if (X(t)) {
            for (var u = ig(t), d = 0; d < u.length; d++) {
              a(e.getData(u[d]), t[u[d]]);
            }
          }
          c.push(e);
          IC(e).isBlured = true;
        }
      });
      i.eachComponent(function (e, t) {
        if (e !== `series`) {
          var n = r.getViewOfComponentModel(t);
          if (n && n.toggleBlurSeries) {
            n.toggleBlurSeries(c, true, i);
          }
        }
      });
    }
  }
  function yw(e, t, n) {
    if (e != null && t != null) {
      var r = n.getModel().getComponent(e, t);
      if (r) {
        IC(r).isBlured = true;
        var i = n.getViewOfComponentModel(r);
        if (!!i && !!i.focusBlurEnabled) {
          i.group.traverse(function (e) {
            YC(e);
          });
        }
      }
    }
  }
  function bw(e, t, n) {
    var r = e.seriesIndex;
    var i = e.getData(t.dataType);
    if (i) {
      var a = xC(i, t);
      a = (J(a) ? a[0] : a) || 0;
      var o = i.getItemGraphicEl(a);
      if (!o) {
        for (var s = i.count(), c = 0; !o && c < s;) {
          o = i.getItemGraphicEl(c++);
        }
      }
      if (o) {
        var l = jC(o);
        vw(r, l.focus, l.blurScope, n);
      } else {
        var u = e.get([`emphasis`, `focus`]);
        var d = e.get([`emphasis`, `blurScope`]);
        if (u != null) {
          vw(r, u, d, n);
        }
      }
    }
  }
  function xw(e, t, n, r) {
    var i = {
      focusSelf: false,
      dispatchers: null
    };
    if (e == null || e === `series` || t == null || n == null) {
      return i;
    }
    var a = r.getModel().getComponent(e, t);
    if (!a) {
      return i;
    }
    var o = r.getViewOfComponentModel(a);
    if (!o || !o.findHighDownDispatchers) {
      return i;
    }
    for (var s = o.findHighDownDispatchers(n), c, l = 0; l < s.length; l++) {
      if (jC(s[l]).focus === `self`) {
        c = true;
        break;
      }
    }
    return {
      focusSelf: c,
      dispatchers: s
    };
  }
  function Sw(e, t, n) {
    var r = jC(e);
    var i = xw(r.componentMainType, r.componentIndex, r.componentHighDownName, n);
    var a = i.dispatchers;
    var o = i.focusSelf;
    if (a) {
      if (o) {
        yw(r.componentMainType, r.componentIndex, n);
      }
      q(a, function (e) {
        return cw(e, t);
      });
    } else {
      vw(r.seriesIndex, r.focus, r.blurScope, n);
      if (r.focus === `self`) {
        yw(r.componentMainType, r.componentIndex, n);
      }
      cw(e, t);
    }
  }
  function Cw(e, t, n) {
    _w(n);
    var r = jC(e);
    var i = xw(r.componentMainType, r.componentIndex, r.componentHighDownName, n).dispatchers;
    if (i) {
      q(i, function (e) {
        return lw(e, t);
      });
    } else {
      lw(e, t);
    }
  }
  function ww(e, t, n) {
    if (Fw(t)) {
      var r = t.dataType;
      var i = xC(e.getData(r), t);
      if (!J(i)) {
        i = [i];
      }
      e[t.type === `toggleSelect` ? `toggleSelect` : t.type === `select` ? `select` : `unselect`](i, r);
    }
  }
  function Tw(e) {
    q(e.getAllData(), function (t) {
      var n = t.data;
      var r = t.type;
      n.eachItemGraphicEl(function (t, n) {
        if (e.isSelected(n, r)) {
          mw(t);
        } else {
          hw(t);
        }
      });
    });
  }
  function Ew(e) {
    var t = [];
    e.eachSeries(function (e) {
      q(e.getAllData(), function (n) {
        n.data;
        var r = n.type;
        var i = e.getSelectedDataIndices();
        if (i.length > 0) {
          var a = {
            dataIndex: i,
            seriesIndex: e.seriesIndex
          };
          if (r != null) {
            a.dataType = r;
          }
          t.push(a);
        }
      });
    });
    return t;
  }
  function Dw(e, t, n) {
    jw(e, true);
    ew(e, sw);
    Aw(e, t, n);
  }
  function Ow(e) {
    jw(e, false);
  }
  function kw(e, t, n, r) {
    if (r) {
      Ow(e);
    } else {
      Dw(e, t, n);
    }
  }
  function Aw(e, t, n) {
    var r = jC(e);
    if (t == null) {
      r.focus &&= null;
    } else {
      r.focus = t;
      r.blurScope = n;
    }
  }
  function jw(e, t) {
    var n = t === false;
    var r = e;
    if (e.highDownSilentOnTouch) {
      r.__highDownSilentOnTouch = e.highDownSilentOnTouch;
    }
    if (!n || r.__highDownDispatcher) {
      r.__highByOuter = r.__highByOuter || 0;
      r.__highDownDispatcher = !n;
    }
  }
  function Mw(e) {
    return !!e && !!e.__highDownDispatcher;
  }
  function Nw(e, t, n) {
    var r = jC(e);
    r.componentMainType = t.mainType;
    r.componentIndex = t.componentIndex;
    r.componentHighDownName = n;
  }
  function Pw(e) {
    var t = PC[e];
    if (t == null && NC <= 32) {
      t = PC[e] = NC++;
    }
    return t;
  }
  function Fw(e) {
    var t = e.type;
    return t === `select` || t === `unselect` || t === `toggleSelect`;
  }
  function Iw(e) {
    var t = e.type;
    return t === `highlight` || t === `downplay`;
  }
  function Lw(e) {
    var t = FC(e);
    t.normalFill = e.style.fill;
    t.normalStroke = e.style.stroke;
    var n = e.states.select || {};
    t.selectFill = n.style && n.style.fill || null;
    t.selectStroke = n.style && n.style.stroke || null;
  }
  var Rw = xx.CMD;
  var zw = [[], [], []];
  var Bw = Math.sqrt;
  var Vw = Math.atan2;
  function Hw(e, t) {
    if (t) {
      var n = e.data;
      var r = e.len();
      var i;
      var a;
      var o;
      var s;
      var c;
      var l;
      var u = Rw.M;
      var d = Rw.C;
      var f = Rw.L;
      var p = Rw.R;
      var m = Rw.A;
      var h = Rw.Q;
      o = 0;
      s = 0;
      while (o < r) {
        i = n[o++];
        s = o;
        a = 0;
        switch (i) {
          case u:
            a = 1;
            break;
          case f:
            a = 1;
            break;
          case d:
            a = 3;
            break;
          case h:
            a = 2;
            break;
          case m:
            var g = t[4];
            var _ = t[5];
            var v = Bw(t[0] * t[0] + t[1] * t[1]);
            var y = Bw(t[2] * t[2] + t[3] * t[3]);
            var b = Vw(-t[1] / y, t[0] / v);
            n[o] *= v;
            n[o++] += g;
            n[o] *= y;
            n[o++] += _;
            n[o++] *= v;
            n[o++] *= y;
            n[o++] += b;
            n[o++] += b;
            o += 2;
            s = o;
            break;
          case p:
            l[0] = n[o++];
            l[1] = n[o++];
            Nv(l, l, t);
            n[s++] = l[0];
            n[s++] = l[1];
            l[0] += n[o++];
            l[1] += n[o++];
            Nv(l, l, t);
            n[s++] = l[0];
            n[s++] = l[1];
        }
        for (c = 0; c < a; c++) {
          var x = zw[c];
          x[0] = n[o++];
          x[1] = n[o++];
          Nv(x, x, t);
          n[s++] = x[0];
          n[s++] = x[1];
        }
      }
      e.increaseVersion();
    }
  }
  var Uw = Math.sqrt;
  var Ww = Math.sin;
  var Gw = Math.cos;
  var Kw = Math.PI;
  function qw(e) {
    return Math.sqrt(e[0] * e[0] + e[1] * e[1]);
  }
  function Jw(e, t) {
    return (e[0] * t[0] + e[1] * t[1]) / (qw(e) * qw(t));
  }
  function Yw(e, t) {
    return (e[0] * t[1] < e[1] * t[0] ? -1 : 1) * Math.acos(Jw(e, t));
  }
  function Xw(e, t, n, r, i, a, o, s, c, l, u) {
    var d = Kw / 180 * c;
    var f = Gw(d) * (e - n) / 2 + Ww(d) * (t - r) / 2;
    var p = Ww(d) * -1 * (e - n) / 2 + Gw(d) * (t - r) / 2;
    var m = f * f / (o * o) + p * p / (s * s);
    if (m > 1) {
      o *= Uw(m);
      s *= Uw(m);
    }
    var h = (i === a ? -1 : 1) * Uw((o * o * (s * s) - o * o * (p * p) - s * s * (f * f)) / (o * o * (p * p) + s * s * (f * f))) || 0;
    var g = h * o * p / s;
    var _ = h * -s * f / o;
    var v = (e + n) / 2 + Gw(d) * g - Ww(d) * _;
    var y = (t + r) / 2 + Ww(d) * g + Gw(d) * _;
    var b = Yw([1, 0], [(f - g) / o, (p - _) / s]);
    var x = [(f - g) / o, (p - _) / s];
    var S = [(f * -1 - g) / o, (p * -1 - _) / s];
    var C = Yw(x, S);
    if (Jw(x, S) <= -1) {
      C = Kw;
    }
    if (Jw(x, S) >= 1) {
      C = 0;
    }
    if (C < 0) {
      var w = Math.round(C / Kw * 1000000) / 1000000;
      C = Kw * 2 + w % 2 * Kw;
    }
    u.addData(l, v, y, o, s, b, C, d, a);
  }
  var Zw = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/gi;
  var Qw = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
  function $w(e) {
    var t = new xx();
    if (!e) {
      return t;
    }
    var n = 0;
    var r = 0;
    var i = n;
    var a = r;
    var o;
    var s = xx.CMD;
    var c = e.match(Zw);
    if (!c) {
      return t;
    }
    for (var l = 0; l < c.length; l++) {
      var u = c[l];
      var d = u.charAt(0);
      var f = undefined;
      var p = u.match(Qw) || [];
      for (var m = p.length, h = 0; h < m; h++) {
        p[h] = parseFloat(p[h]);
      }
      for (var g = 0; g < m;) {
        var _ = undefined;
        var v = undefined;
        var y = undefined;
        var b = undefined;
        var x = undefined;
        var S = undefined;
        var C = undefined;
        var w = n;
        var T = r;
        var E = undefined;
        var D = undefined;
        switch (d) {
          case `l`:
            n += p[g++];
            r += p[g++];
            f = s.L;
            t.addData(f, n, r);
            break;
          case `L`:
            n = p[g++];
            r = p[g++];
            f = s.L;
            t.addData(f, n, r);
            break;
          case `m`:
            n += p[g++];
            r += p[g++];
            f = s.M;
            t.addData(f, n, r);
            i = n;
            a = r;
            d = `l`;
            break;
          case `M`:
            n = p[g++];
            r = p[g++];
            f = s.M;
            t.addData(f, n, r);
            i = n;
            a = r;
            d = `L`;
            break;
          case `h`:
            n += p[g++];
            f = s.L;
            t.addData(f, n, r);
            break;
          case `H`:
            n = p[g++];
            f = s.L;
            t.addData(f, n, r);
            break;
          case `v`:
            r += p[g++];
            f = s.L;
            t.addData(f, n, r);
            break;
          case `V`:
            r = p[g++];
            f = s.L;
            t.addData(f, n, r);
            break;
          case `C`:
            f = s.C;
            t.addData(f, p[g++], p[g++], p[g++], p[g++], p[g++], p[g++]);
            n = p[g - 2];
            r = p[g - 1];
            break;
          case `c`:
            f = s.C;
            t.addData(f, p[g++] + n, p[g++] + r, p[g++] + n, p[g++] + r, p[g++] + n, p[g++] + r);
            n += p[g - 2];
            r += p[g - 1];
            break;
          case `S`:
            _ = n;
            v = r;
            E = t.len();
            D = t.data;
            if (o === s.C) {
              _ += n - D[E - 4];
              v += r - D[E - 3];
            }
            f = s.C;
            w = p[g++];
            T = p[g++];
            n = p[g++];
            r = p[g++];
            t.addData(f, _, v, w, T, n, r);
            break;
          case `s`:
            _ = n;
            v = r;
            E = t.len();
            D = t.data;
            if (o === s.C) {
              _ += n - D[E - 4];
              v += r - D[E - 3];
            }
            f = s.C;
            w = n + p[g++];
            T = r + p[g++];
            n += p[g++];
            r += p[g++];
            t.addData(f, _, v, w, T, n, r);
            break;
          case `Q`:
            w = p[g++];
            T = p[g++];
            n = p[g++];
            r = p[g++];
            f = s.Q;
            t.addData(f, w, T, n, r);
            break;
          case `q`:
            w = p[g++] + n;
            T = p[g++] + r;
            n += p[g++];
            r += p[g++];
            f = s.Q;
            t.addData(f, w, T, n, r);
            break;
          case `T`:
            _ = n;
            v = r;
            E = t.len();
            D = t.data;
            if (o === s.Q) {
              _ += n - D[E - 4];
              v += r - D[E - 3];
            }
            n = p[g++];
            r = p[g++];
            f = s.Q;
            t.addData(f, _, v, n, r);
            break;
          case `t`:
            _ = n;
            v = r;
            E = t.len();
            D = t.data;
            if (o === s.Q) {
              _ += n - D[E - 4];
              v += r - D[E - 3];
            }
            n += p[g++];
            r += p[g++];
            f = s.Q;
            t.addData(f, _, v, n, r);
            break;
          case `A`:
            y = p[g++];
            b = p[g++];
            x = p[g++];
            S = p[g++];
            C = p[g++];
            w = n;
            T = r;
            n = p[g++];
            r = p[g++];
            f = s.A;
            Xw(w, T, n, r, S, C, y, b, x, f, t);
            break;
          case `a`:
            y = p[g++];
            b = p[g++];
            x = p[g++];
            S = p[g++];
            C = p[g++];
            w = n;
            T = r;
            n += p[g++];
            r += p[g++];
            f = s.A;
            Xw(w, T, n, r, S, C, y, b, x, f, t);
            break;
        }
      }
      if (d === `z` || d === `Z`) {
        f = s.Z;
        t.addData(f);
        n = i;
        r = a;
      }
      o = f;
    }
    t.toStatic();
    return t;
  }
  var eT = function (e) {
    G(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    t.prototype.applyTransform = function (e) {};
    return t;
  }(qx);
  function tT(e) {
    return e.setData != null;
  }
  function nT(e, t) {
    var n = $w(e);
    var r = K({}, t);
    r.buildPath = function (e) {
      var t = tT(e);
      if (t && e.canSave()) {
        e.appendPath(n);
        var r = e.getContext();
        if (r) {
          e.rebuildPath(r, 1);
        }
      } else {
        var r = t ? e.getContext() : e;
        if (r) {
          n.rebuildPath(r, 1);
        }
      }
    };
    r.applyTransform = function (e) {
      Hw(n, e);
      this.dirtyShape();
    };
    return r;
  }
  function rT(e, t) {
    return new eT(nT(e, t));
  }
  function iT(e, t) {
    var n = nT(e, t);
    return function (e) {
      G(t, e);
      function t(t) {
        var r = e.call(this, t) || this;
        r.applyTransform = n.applyTransform;
        r.buildPath = n.buildPath;
        return r;
      }
      return t;
    }(eT);
  }
  function aT(e, t) {
    var n = [];
    for (var r = e.length, i = 0; i < r; i++) {
      var a = e[i];
      n.push(a.getUpdatedPathProxy(true));
    }
    var o = new qx(t);
    o.createPathProxy();
    o.buildPath = function (e) {
      if (tT(e)) {
        e.appendPath(n);
        var t = e.getContext();
        if (t) {
          e.rebuildPath(t, 1);
        }
      }
    };
    return o;
  }
  var oT = function (e) {
    G(t, e);
    function t(t) {
      var n = e.call(this) || this;
      n.isGroup = true;
      n._children = [];
      n.attr(t);
      return n;
    }
    t.prototype.childrenRef = function () {
      return this._children;
    };
    t.prototype.children = function () {
      return this._children.slice();
    };
    t.prototype.childAt = function (e) {
      return this._children[e];
    };
    t.prototype.childOfName = function (e) {
      for (var t = this._children, n = 0; n < t.length; n++) {
        if (t[n].name === e) {
          return t[n];
        }
      }
    };
    t.prototype.childCount = function () {
      return this._children.length;
    };
    t.prototype.add = function (e) {
      if (e && e !== this && e.parent !== this) {
        this._children.push(e);
        this._doAdd(e);
      }
      return this;
    };
    t.prototype.addBefore = function (e, t) {
      if (e && e !== this && e.parent !== this && t && t.parent === this) {
        var n = this._children;
        var r = n.indexOf(t);
        if (r >= 0) {
          n.splice(r, 0, e);
          this._doAdd(e);
        }
      }
      return this;
    };
    t.prototype.replace = function (e, t) {
      var n = Zh(this._children, e);
      if (n >= 0) {
        this.replaceAt(t, n);
      }
      return this;
    };
    t.prototype.replaceAt = function (e, t) {
      var n = this._children;
      var r = n[t];
      if (e && e !== this && e.parent !== this && e !== r) {
        n[t] = e;
        r.parent = null;
        var i = this.__zr;
        if (i) {
          r.removeSelfFromZr(i);
        }
        this._doAdd(e);
      }
      return this;
    };
    t.prototype._doAdd = function (e) {
      if (e.parent) {
        e.parent.remove(e);
      }
      e.parent = this;
      var t = this.__zr;
      if (t && t !== e.__zr) {
        e.addSelfToZr(t);
      }
      if (t) {
        t.refresh();
      }
    };
    t.prototype.remove = function (e) {
      var t = this.__zr;
      var n = this._children;
      var r = Zh(n, e);
      if (r < 0) {
        return this;
      } else {
        n.splice(r, 1);
        e.parent = null;
        if (t) {
          e.removeSelfFromZr(t);
        }
        if (t) {
          t.refresh();
        }
        return this;
      }
    };
    t.prototype.removeAll = function () {
      for (var e = this._children, t = this.__zr, n = 0; n < e.length; n++) {
        var r = e[n];
        if (t) {
          r.removeSelfFromZr(t);
        }
        r.parent = null;
      }
      e.length = 0;
      return this;
    };
    t.prototype.eachChild = function (e, t) {
      for (var n = this._children, r = 0; r < n.length; r++) {
        var i = n[r];
        e.call(t, i, r);
      }
      return this;
    };
    t.prototype.traverse = function (e, t) {
      for (var n = 0; n < this._children.length; n++) {
        var r = this._children[n];
        var i = e.call(t, r);
        if (r.isGroup && !i) {
          r.traverse(e, t);
        }
      }
      return this;
    };
    t.prototype.addSelfToZr = function (t) {
      e.prototype.addSelfToZr.call(this, t);
      for (var n = 0; n < this._children.length; n++) {
        this._children[n].addSelfToZr(t);
      }
    };
    t.prototype.removeSelfFromZr = function (t) {
      e.prototype.removeSelfFromZr.call(this, t);
      for (var n = 0; n < this._children.length; n++) {
        this._children[n].removeSelfFromZr(t);
      }
    };
    t.prototype.getBoundingRect = function (e) {
      var t = new Q(0, 0, 0, 0);
      for (var n = e || this._children, r = [], i = null, a = 0; a < n.length; a++) {
        var o = n[a];
        if (!o.ignore && !o.invisible) {
          var s = o.getBoundingRect();
          var c = o.getLocalTransform(r);
          if (c) {
            Q.applyTransform(t, s, c);
            i ||= t.clone();
            i.union(t);
          } else {
            i ||= s.clone();
            i.union(s);
          }
        }
      }
      return i || t;
    };
    return t;
  }(Eb);
  oT.prototype.type = `group`;
  var sT = function () {
    function e() {
      this.cx = 0;
      this.cy = 0;
      this.r = 0;
    }
    return e;
  }();
  var cT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultShape = function () {
      return new sT();
    };
    t.prototype.buildPath = function (e, t) {
      e.moveTo(t.cx + t.r, t.cy);
      e.arc(t.cx, t.cy, t.r, 0, Math.PI * 2);
    };
    return t;
  }(qx);
  cT.prototype.type = `circle`;
  var lT = function () {
    function e() {
      this.cx = 0;
      this.cy = 0;
      this.rx = 0;
      this.ry = 0;
    }
    return e;
  }();
  var uT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultShape = function () {
      return new lT();
    };
    t.prototype.buildPath = function (e, t) {
      var n = 0.5522848;
      var r = t.cx;
      var i = t.cy;
      var a = t.rx;
      var o = t.ry;
      var s = a * n;
      var c = o * n;
      e.moveTo(r - a, i);
      e.bezierCurveTo(r - a, i - c, r - s, i - o, r, i - o);
      e.bezierCurveTo(r + s, i - o, r + a, i - c, r + a, i);
      e.bezierCurveTo(r + a, i + c, r + s, i + o, r, i + o);
      e.bezierCurveTo(r - s, i + o, r - a, i + c, r - a, i);
      e.closePath();
    };
    return t;
  }(qx);
  uT.prototype.type = `ellipse`;
  var dT = Math.PI;
  var fT = dT * 2;
  var pT = Math.sin;
  var mT = Math.cos;
  var hT = Math.acos;
  var gT = Math.atan2;
  var _T = Math.abs;
  var vT = Math.sqrt;
  var yT = Math.max;
  var bT = Math.min;
  var xT = 0.0001;
  function ST(e, t, n, r, i, a, o, s) {
    var c = n - e;
    var l = r - t;
    var u = o - i;
    var d = s - a;
    var f = d * c - u * l;
    if (!(f * f < xT)) {
      f = (u * (t - a) - d * (e - i)) / f;
      return [e + f * c, t + f * l];
    }
  }
  function CT(e, t, n, r, i, a, o) {
    var s = e - n;
    var c = t - r;
    var l = (o ? a : -a) / vT(s * s + c * c);
    var u = l * c;
    var d = -l * s;
    var f = e + u;
    var p = t + d;
    var m = n + u;
    var h = r + d;
    var g = (f + m) / 2;
    var _ = (p + h) / 2;
    var v = m - f;
    var y = h - p;
    var b = v * v + y * y;
    var x = i - a;
    var S = f * h - m * p;
    var C = (y < 0 ? -1 : 1) * vT(yT(0, x * x * b - S * S));
    var w = (S * y - v * C) / b;
    var T = (-S * v - y * C) / b;
    var E = (S * y + v * C) / b;
    var D = (-S * v + y * C) / b;
    var O = w - g;
    var k = T - _;
    var A = E - g;
    var j = D - _;
    if (O * O + k * k > A * A + j * j) {
      w = E;
      T = D;
    }
    return {
      cx: w,
      cy: T,
      x0: -u,
      y0: -d,
      x1: w * (i / x - 1),
      y1: T * (i / x - 1)
    };
  }
  function wT(e) {
    var t;
    if (J(e)) {
      var n = e.length;
      if (!n) {
        return e;
      }
      t = n === 1 ? [e[0], e[0], 0, 0] : n === 2 ? [e[0], e[0], e[1], e[1]] : n === 3 ? e.concat(e[2]) : e;
    } else {
      t = [e, e, e, e];
    }
    return t;
  }
  function TT(e, t) {
    var n;
    var r = yT(t.r, 0);
    var i = yT(t.r0 || 0, 0);
    var a = r > 0;
    if (!!a || !!(i > 0)) {
      if (!a) {
        r = i;
        i = 0;
      }
      if (i > r) {
        var o = r;
        r = i;
        i = o;
      }
      var s = t.startAngle;
      var c = t.endAngle;
      if (!isNaN(s) && !isNaN(c)) {
        var l = t.cx;
        var u = t.cy;
        var d = !!t.clockwise;
        var f = _T(c - s);
        var p = f > fT && f % fT;
        if (p > xT) {
          f = p;
        }
        if (!(r > xT)) {
          e.moveTo(l, u);
        } else if (f > fT - xT) {
          e.moveTo(l + r * mT(s), u + r * pT(s));
          e.arc(l, u, r, s, c, !d);
          if (i > xT) {
            e.moveTo(l + i * mT(c), u + i * pT(c));
            e.arc(l, u, i, c, s, d);
          }
        } else {
          var m = undefined;
          var h = undefined;
          var g = undefined;
          var _ = undefined;
          var v = undefined;
          var y = undefined;
          var b = undefined;
          var x = undefined;
          var S = undefined;
          var C = undefined;
          var w = undefined;
          var T = undefined;
          var E = undefined;
          var D = undefined;
          var O = undefined;
          var k = undefined;
          var A = r * mT(s);
          var j = r * pT(s);
          var M = i * mT(c);
          var N = i * pT(c);
          var P = f > xT;
          if (P) {
            var ee = t.cornerRadius;
            if (ee) {
              n = wT(ee);
              m = n[0];
              h = n[1];
              g = n[2];
              _ = n[3];
            }
            var F = _T(r - i) / 2;
            v = bT(F, g);
            y = bT(F, _);
            b = bT(F, m);
            x = bT(F, h);
            w = S = yT(v, y);
            T = C = yT(b, x);
            if ((S > xT || C > xT) && (E = r * mT(c), D = r * pT(c), O = i * mT(s), k = i * pT(s), f < dT)) {
              var I = ST(A, j, O, k, E, D, M, N);
              if (I) {
                var te = A - I[0];
                var ne = j - I[1];
                var re = E - I[0];
                var ie = D - I[1];
                var ae = 1 / pT(hT((te * re + ne * ie) / (vT(te * te + ne * ne) * vT(re * re + ie * ie))) / 2);
                var oe = vT(I[0] * I[0] + I[1] * I[1]);
                w = bT(S, (r - oe) / (ae + 1));
                T = bT(C, (i - oe) / (ae - 1));
              }
            }
          }
          if (!P) {
            e.moveTo(l + A, u + j);
          } else if (w > xT) {
            var se = bT(g, w);
            var L = bT(_, w);
            var R = CT(O, k, A, j, r, se, d);
            var z = CT(E, D, M, N, r, L, d);
            e.moveTo(l + R.cx + R.x0, u + R.cy + R.y0);
            if (w < S && se === L) {
              e.arc(l + R.cx, u + R.cy, w, gT(R.y0, R.x0), gT(z.y0, z.x0), !d);
            } else {
              if (se > 0) {
                e.arc(l + R.cx, u + R.cy, se, gT(R.y0, R.x0), gT(R.y1, R.x1), !d);
              }
              e.arc(l, u, r, gT(R.cy + R.y1, R.cx + R.x1), gT(z.cy + z.y1, z.cx + z.x1), !d);
              if (L > 0) {
                e.arc(l + z.cx, u + z.cy, L, gT(z.y1, z.x1), gT(z.y0, z.x0), !d);
              }
            }
          } else {
            e.moveTo(l + A, u + j);
            e.arc(l, u, r, s, c, !d);
          }
          if (!(i > xT) || !P) {
            e.lineTo(l + M, u + N);
          } else if (T > xT) {
            var se = bT(m, T);
            var L = bT(h, T);
            var R = CT(M, N, E, D, i, -L, d);
            var z = CT(A, j, O, k, i, -se, d);
            e.lineTo(l + R.cx + R.x0, u + R.cy + R.y0);
            if (T < C && se === L) {
              e.arc(l + R.cx, u + R.cy, T, gT(R.y0, R.x0), gT(z.y0, z.x0), !d);
            } else {
              if (L > 0) {
                e.arc(l + R.cx, u + R.cy, L, gT(R.y0, R.x0), gT(R.y1, R.x1), !d);
              }
              e.arc(l, u, i, gT(R.cy + R.y1, R.cx + R.x1), gT(z.cy + z.y1, z.cx + z.x1), d);
              if (se > 0) {
                e.arc(l + z.cx, u + z.cy, se, gT(z.y1, z.x1), gT(z.y0, z.x0), !d);
              }
            }
          } else {
            e.lineTo(l + M, u + N);
            e.arc(l, u, i, c, s, d);
          }
        }
        e.closePath();
      }
    }
  }
  var ET = function () {
    function e() {
      this.cx = 0;
      this.cy = 0;
      this.r0 = 0;
      this.r = 0;
      this.startAngle = 0;
      this.endAngle = Math.PI * 2;
      this.clockwise = true;
      this.cornerRadius = 0;
    }
    return e;
  }();
  var DT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultShape = function () {
      return new ET();
    };
    t.prototype.buildPath = function (e, t) {
      TT(e, t);
    };
    t.prototype.isZeroArea = function () {
      return this.shape.startAngle === this.shape.endAngle || this.shape.r === this.shape.r0;
    };
    return t;
  }(qx);
  DT.prototype.type = `sector`;
  var OT = function () {
    function e() {
      this.cx = 0;
      this.cy = 0;
      this.r = 0;
      this.r0 = 0;
    }
    return e;
  }();
  var kT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultShape = function () {
      return new OT();
    };
    t.prototype.buildPath = function (e, t) {
      var n = t.cx;
      var r = t.cy;
      var i = Math.PI * 2;
      e.moveTo(n + t.r, r);
      e.arc(n, r, t.r, 0, i, false);
      e.moveTo(n + t.r0, r);
      e.arc(n, r, t.r0, 0, i, true);
    };
    return t;
  }(qx);
  kT.prototype.type = `ring`;
  function AT(e, t, n, r) {
    var i = [];
    var a = [];
    var o = [];
    var s = [];
    var c;
    var l;
    var u;
    var d;
    if (r) {
      u = [Infinity, Infinity];
      d = [-Infinity, -Infinity];
      for (var f = 0, p = e.length; f < p; f++) {
        Pv(u, u, e[f]);
        Fv(d, d, e[f]);
      }
      Pv(u, u, r[0]);
      Fv(d, d, r[1]);
    }
    for (var f = 0, p = e.length; f < p; f++) {
      var m = e[f];
      if (n) {
        c = e[f ? f - 1 : p - 1];
        l = e[(f + 1) % p];
      } else if (f === 0 || f === p - 1) {
        i.push(Sv(e[f]));
        continue;
      } else {
        c = e[f - 1];
        l = e[f + 1];
      }
      wv(a, l, c);
      Dv(a, a, t);
      var h = kv(m, c);
      var g = kv(m, l);
      var _ = h + g;
      if (_ !== 0) {
        h /= _;
        g /= _;
      }
      Dv(o, a, -h);
      Dv(s, a, g);
      var v = Cv([], m, o);
      var y = Cv([], m, s);
      if (r) {
        Fv(v, v, u);
        Pv(v, v, d);
        Fv(y, y, u);
        Pv(y, y, d);
      }
      i.push(v);
      i.push(y);
    }
    if (n) {
      i.push(i.shift());
    }
    return i;
  }
  function jT(e, t, n) {
    var r = t.smooth;
    var i = t.points;
    if (i && i.length >= 2) {
      if (r) {
        var a = AT(i, r, n, t.smoothConstraint);
        e.moveTo(i[0][0], i[0][1]);
        for (var o = i.length, s = 0; s < (n ? o : o - 1); s++) {
          var c = a[s * 2];
          var l = a[s * 2 + 1];
          var u = i[(s + 1) % o];
          e.bezierCurveTo(c[0], c[1], l[0], l[1], u[0], u[1]);
        }
      } else {
        e.moveTo(i[0][0], i[0][1]);
        for (var s = 1, d = i.length; s < d; s++) {
          e.lineTo(i[s][0], i[s][1]);
        }
      }
      if (n) {
        e.closePath();
      }
    }
  }
  var MT = function () {
    function e() {
      this.points = null;
      this.smooth = 0;
      this.smoothConstraint = null;
    }
    return e;
  }();
  var NT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultShape = function () {
      return new MT();
    };
    t.prototype.buildPath = function (e, t) {
      jT(e, t, true);
    };
    return t;
  }(qx);
  NT.prototype.type = `polygon`;
  var PT = function () {
    function e() {
      this.points = null;
      this.percent = 1;
      this.smooth = 0;
      this.smoothConstraint = null;
    }
    return e;
  }();
  var FT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultStyle = function () {
      return {
        stroke: `#000`,
        fill: null
      };
    };
    t.prototype.getDefaultShape = function () {
      return new PT();
    };
    t.prototype.buildPath = function (e, t) {
      jT(e, t, false);
    };
    return t;
  }(qx);
  FT.prototype.type = `polyline`;
  var IT = {};
  var LT = function () {
    function e() {
      this.x1 = 0;
      this.y1 = 0;
      this.x2 = 0;
      this.y2 = 0;
      this.percent = 1;
    }
    return e;
  }();
  var RT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultStyle = function () {
      return {
        stroke: `#000`,
        fill: null
      };
    };
    t.prototype.getDefaultShape = function () {
      return new LT();
    };
    t.prototype.buildPath = function (e, t) {
      var n;
      var r;
      var i;
      var a;
      if (this.subPixelOptimize) {
        var o = nS(IT, t, this.style);
        n = o.x1;
        r = o.y1;
        i = o.x2;
        a = o.y2;
      } else {
        n = t.x1;
        r = t.y1;
        i = t.x2;
        a = t.y2;
      }
      var s = t.percent;
      if (s !== 0) {
        e.moveTo(n, r);
        if (s < 1) {
          i = n * (1 - s) + i * s;
          a = r * (1 - s) + a * s;
        }
        e.lineTo(i, a);
      }
    };
    t.prototype.pointAt = function (e) {
      var t = this.shape;
      return [t.x1 * (1 - e) + t.x2 * e, t.y1 * (1 - e) + t.y2 * e];
    };
    return t;
  }(qx);
  RT.prototype.type = `line`;
  var zT = [];
  var BT = function () {
    function e() {
      this.x1 = 0;
      this.y1 = 0;
      this.x2 = 0;
      this.y2 = 0;
      this.cpx1 = 0;
      this.cpy1 = 0;
      this.percent = 1;
    }
    return e;
  }();
  function VT(e, t, n) {
    var r = e.cpx2;
    var i = e.cpy2;
    if (r != null || i != null) {
      return [(n ? ay : iy)(e.x1, e.cpx1, e.cpx2, e.x2, t), (n ? ay : iy)(e.y1, e.cpy1, e.cpy2, e.y2, t)];
    } else {
      return [(n ? fy : dy)(e.x1, e.cpx1, e.x2, t), (n ? fy : dy)(e.y1, e.cpy1, e.y2, t)];
    }
  }
  var HT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultStyle = function () {
      return {
        stroke: `#000`,
        fill: null
      };
    };
    t.prototype.getDefaultShape = function () {
      return new BT();
    };
    t.prototype.buildPath = function (e, t) {
      var n = t.x1;
      var r = t.y1;
      var i = t.x2;
      var a = t.y2;
      var o = t.cpx1;
      var s = t.cpy1;
      var c = t.cpx2;
      var l = t.cpy2;
      var u = t.percent;
      if (u !== 0) {
        e.moveTo(n, r);
        if (c == null || l == null) {
          if (u < 1) {
            hy(n, o, i, u, zT);
            o = zT[1];
            i = zT[2];
            hy(r, s, a, u, zT);
            s = zT[1];
            a = zT[2];
          }
          e.quadraticCurveTo(o, s, i, a);
        } else {
          if (u < 1) {
            cy(n, o, c, i, u, zT);
            o = zT[1];
            c = zT[2];
            i = zT[3];
            cy(r, s, l, a, u, zT);
            s = zT[1];
            l = zT[2];
            a = zT[3];
          }
          e.bezierCurveTo(o, s, c, l, i, a);
        }
      }
    };
    t.prototype.pointAt = function (e) {
      return VT(this.shape, e, false);
    };
    t.prototype.tangentAt = function (e) {
      var t = VT(this.shape, e, true);
      return Ov(t, t);
    };
    return t;
  }(qx);
  HT.prototype.type = `bezier-curve`;
  var UT = function () {
    function e() {
      this.cx = 0;
      this.cy = 0;
      this.r = 0;
      this.startAngle = 0;
      this.endAngle = Math.PI * 2;
      this.clockwise = true;
    }
    return e;
  }();
  var WT = function (e) {
    G(t, e);
    function t(t) {
      return e.call(this, t) || this;
    }
    t.prototype.getDefaultStyle = function () {
      return {
        stroke: `#000`,
        fill: null
      };
    };
    t.prototype.getDefaultShape = function () {
      return new UT();
    };
    t.prototype.buildPath = function (e, t) {
      var n = t.cx;
      var r = t.cy;
      var i = Math.max(t.r, 0);
      var a = t.startAngle;
      var o = t.endAngle;
      var s = t.clockwise;
      var c = Math.cos(a);
      var l = Math.sin(a);
      e.moveTo(c * i + n, l * i + r);
      e.arc(n, r, i, a, o, !s);
    };
    return t;
  }(qx);
  WT.prototype.type = `arc`;
  var GT = function (e) {
    G(t, e);
    function t() {
      var t = e !== null && e.apply(this, arguments) || this;
      t.type = `compound`;
      return t;
    }
    t.prototype._updatePathDirty = function () {
      for (var e = this.shape.paths, t = this.shapeChanged(), n = 0; n < e.length; n++) {
        t ||= e[n].shapeChanged();
      }
      if (t) {
        this.dirtyShape();
      }
    };
    t.prototype.beforeBrush = function () {
      this._updatePathDirty();
      for (var e = this.shape.paths || [], t = this.getGlobalScale(), n = 0; n < e.length; n++) {
        if (!e[n].path) {
          e[n].createPathProxy();
        }
        e[n].path.setScale(t[0], t[1], e[n].segmentIgnoreThreshold);
      }
    };
    t.prototype.buildPath = function (e, t) {
      for (var n = t.paths || [], r = 0; r < n.length; r++) {
        n[r].buildPath(e, n[r].shape, true);
      }
    };
    t.prototype.afterBrush = function () {
      for (var e = this.shape.paths || [], t = 0; t < e.length; t++) {
        e[t].pathUpdated();
      }
    };
    t.prototype.getBoundingRect = function () {
      this._updatePathDirty.call(this);
      return qx.prototype.getBoundingRect.call(this);
    };
    return t;
  }(qx);
  var KT = function () {
    function e(e) {
      this.colorStops = e || [];
    }
    e.prototype.addColorStop = function (e, t) {
      this.colorStops.push({
        offset: e,
        color: t
      });
    };
    return e;
  }();
  var qT = function (e) {
    G(t, e);
    function t(t, n, r, i, a, o) {
      var s = e.call(this, a) || this;
      s.x = t ?? 0;
      s.y = n ?? 0;
      s.x2 = r ?? 1;
      s.y2 = i ?? 0;
      s.type = `linear`;
      s.global = o || false;
      return s;
    }
    return t;
  }(KT);
  var JT = function (e) {
    G(t, e);
    function t(t, n, r, i, a) {
      var o = e.call(this, i) || this;
      o.x = t ?? 0.5;
      o.y = n ?? 0.5;
      o.r = r ?? 0.5;
      o.type = `radial`;
      o.global = a || false;
      return o;
    }
    return t;
  }(KT);
  var YT = Math.min;
  var XT = Math.max;
  var ZT = Math.abs;
  var QT = [0, 0];
  var $T = [0, 0];
  var eE = L_();
  var tE = eE.minTv;
  var nE = eE.maxTv;
  var rE = function () {
    function e(e, t) {
      this._corners = [];
      this._axes = [];
      this._origin = [0, 0];
      for (var n = 0; n < 4; n++) {
        this._corners[n] = new b_();
      }
      for (var n = 0; n < 2; n++) {
        this._axes[n] = new b_();
      }
      if (e) {
        this.fromBoundingRect(e, t);
      }
    }
    e.prototype.fromBoundingRect = function (e, t) {
      var n = this._corners;
      var r = this._axes;
      var i = e.x;
      var a = e.y;
      var o = i + e.width;
      var s = a + e.height;
      n[0].set(i, a);
      n[1].set(o, a);
      n[2].set(o, s);
      n[3].set(i, s);
      if (t) {
        for (var c = 0; c < 4; c++) {
          n[c].transform(t);
        }
      }
      b_.sub(r[0], n[1], n[0]);
      b_.sub(r[1], n[3], n[0]);
      r[0].normalize();
      r[1].normalize();
      for (var c = 0; c < 2; c++) {
        this._origin[c] = r[c].dot(n[0]);
      }
    };
    e.prototype.intersect = function (e, t, n) {
      var r = true;
      var i = !t;
      if (t) {
        b_.set(t, 0, 0);
      }
      eE.reset(n, !i);
      if ((!!this._intersectCheckOneSide(this, e, i, 1) || !(r = false, i)) && (!!this._intersectCheckOneSide(e, this, i, -1) || !(r = false, i))) {
        if (!i && !eE.negativeSize) {
          b_.copy(t, r ? eE.useDir ? eE.dirMinTv : tE : nE);
        }
      }
      return r;
    };
    e.prototype._intersectCheckOneSide = function (e, t, n, r) {
      var i = true;
      for (var a = 0; a < 2; a++) {
        var o = e._axes[a];
        e._getProjMinMaxOnAxis(a, e._corners, QT);
        e._getProjMinMaxOnAxis(a, t._corners, $T);
        if (eE.negativeSize || QT[1] < $T[0] || QT[0] > $T[1]) {
          i = false;
          if (eE.negativeSize || n) {
            return i;
          }
          var s = ZT($T[0] - QT[1]);
          var c = ZT(QT[0] - $T[1]);
          if (YT(s, c) > nE.len()) {
            if (s < c) {
              b_.scale(nE, o, -s * r);
            } else {
              b_.scale(nE, o, c * r);
            }
          }
        } else if (!n) {
          var s = ZT($T[0] - QT[1]);
          var c = ZT(QT[0] - $T[1]);
          if (eE.useDir || YT(s, c) < tE.len()) {
            if (s < c || !eE.bidirectional) {
              b_.scale(tE, o, s * r);
              if (eE.useDir) {
                eE.calcDirMTV();
              }
            }
            if (s >= c || !eE.bidirectional) {
              b_.scale(tE, o, -c * r);
              if (eE.useDir) {
                eE.calcDirMTV();
              }
            }
          }
        }
      }
      return i;
    };
    e.prototype._getProjMinMaxOnAxis = function (e, t, n) {
      var r = this._axes[e];
      var i = this._origin;
      var a = t[0].dot(r) + i[e];
      var o = a;
      var s = a;
      for (var c = 1; c < t.length; c++) {
        var l = t[c].dot(r) + i[e];
        o = YT(l, o);
        s = XT(l, s);
      }
      n[0] = o + eE.touchThreshold;
      n[1] = s - eE.touchThreshold;
      eE.negativeSize = n[1] < n[0];
    };
    return e;
  }();
  var iE = [];
  var aE = function (e) {
    G(t, e);
    function t() {
      var t = e !== null && e.apply(this, arguments) || this;
      t.notClear = true;
      t.incremental = true;
      t._displayables = [];
      t._temporaryDisplayables = [];
      t._cursor = 0;
      return t;
    }
    t.prototype.traverse = function (e, t) {
      e.call(t, this);
    };
    t.prototype.useStyle = function () {
      this.style = {};
    };
    t.prototype.getCursor = function () {
      return this._cursor;
    };
    t.prototype.innerAfterBrush = function () {
      this._cursor = this._displayables.length;
    };
    t.prototype.clearDisplaybles = function () {
      this._displayables = [];
      this._temporaryDisplayables = [];
      this._cursor = 0;
      this.markRedraw();
      this.notClear = false;
    };
    t.prototype.clearTemporalDisplayables = function () {
      this._temporaryDisplayables = [];
    };
    t.prototype.addDisplayable = function (e, t) {
      if (t) {
        this._temporaryDisplayables.push(e);
      } else {
        this._displayables.push(e);
      }
      this.markRedraw();
    };
    t.prototype.addDisplayables = function (e, t) {
      t ||= false;
      for (var n = 0; n < e.length; n++) {
        this.addDisplayable(e[n], t);
      }
    };
    t.prototype.getDisplayables = function () {
      return this._displayables;
    };
    t.prototype.getTemporalDisplayables = function () {
      return this._temporaryDisplayables;
    };
    t.prototype.eachPendingDisplayable = function (e) {
      for (var t = this._cursor; t < this._displayables.length; t++) {
        if (e) {
          e(this._displayables[t]);
        }
      }
      for (var t = 0; t < this._temporaryDisplayables.length; t++) {
        if (e) {
          e(this._temporaryDisplayables[t]);
        }
      }
    };
    t.prototype.update = function () {
      this.updateTransform();
      for (var e = this._cursor; e < this._displayables.length; e++) {
        var t = this._displayables[e];
        t.parent = this;
        t.update();
        t.parent = null;
      }
      for (var e = 0; e < this._temporaryDisplayables.length; e++) {
        var t = this._temporaryDisplayables[e];
        t.parent = this;
        t.update();
        t.parent = null;
      }
    };
    t.prototype.getBoundingRect = function () {
      if (!this._rect) {
        var e = new Q(Infinity, Infinity, -Infinity, -Infinity);
        for (var t = 0; t < this._displayables.length; t++) {
          var n = this._displayables[t];
          var r = n.getBoundingRect().clone();
          if (n.needLocalTransform()) {
            r.applyTransform(n.getLocalTransform(iE));
          }
          e.union(r);
        }
        this._rect = e;
      }
      return this._rect;
    };
    t.prototype.contain = function (e, t) {
      var n = this.transformCoordToLocal(e, t);
      if (this.getBoundingRect().contain(n[0], n[1])) {
        for (var r = 0; r < this._displayables.length; r++) {
          if (this._displayables[r].contain(e, t)) {
            return true;
          }
        }
      }
      return false;
    };
    return t;
  }(zb);
  var oE = SC();
  function sE(e, t, n, r, i) {
    var a;
    if (t && t.ecModel) {
      var o = t.ecModel.getUpdatePayload();
      a = o && o.animation;
    }
    var s = t && t.isAnimationEnabled();
    var c = e === `update`;
    if (s) {
      var l = undefined;
      var u = undefined;
      var d = undefined;
      if (r) {
        l = vg(r.duration, 200);
        u = vg(r.easing, `cubicOut`);
        d = 0;
      } else {
        l = t.getShallow(c ? `animationDurationUpdate` : `animationDuration`);
        u = t.getShallow(c ? `animationEasingUpdate` : `animationEasing`);
        d = t.getShallow(c ? `animationDelayUpdate` : `animationDelay`);
      }
      if (a) {
        if (a.duration != null) {
          l = a.duration;
        }
        if (a.easing != null) {
          u = a.easing;
        }
        if (a.delay != null) {
          d = a.delay;
        }
      }
      if (cg(d)) {
        d = d(n, i);
      }
      if (cg(l)) {
        l = l(n);
      }
      return {
        duration: l || 0,
        delay: d,
        easing: u
      };
    } else {
      return null;
    }
  }
  function cE(e, t, n, r, i, a, o) {
    var s = false;
    var c;
    if (cg(i)) {
      o = a;
      a = i;
      i = null;
    } else if (X(i)) {
      a = i.cb;
      o = i.during;
      s = i.isFrom;
      c = i.removeOpt;
      i = i.dataIndex;
    }
    var l = e === `leave`;
    if (!l) {
      t.stopAnimation(`leave`);
    }
    var u = sE(e, r, i, l ? c || {} : null, r && r.getAnimationDelayParams ? r.getAnimationDelayParams(t, i) : null);
    if (u && u.duration > 0) {
      var d = u.duration;
      var f = u.delay;
      var p = u.easing;
      var m = {
        duration: d,
        delay: f || 0,
        easing: p,
        done: a,
        force: !!a || !!o,
        setToFinal: !l,
        scope: e,
        during: o
      };
      if (s) {
        t.animateFrom(n, m);
      } else {
        t.animateTo(n, m);
      }
    } else {
      t.stopAnimation();
      if (!s) {
        t.attr(n);
      }
      if (o) {
        o(1);
      }
      if (a) {
        a();
      }
    }
  }
  function lE(e, t, n, r, i, a) {
    cE(`update`, e, t, n, r, i, a);
  }
  function uE(e, t, n, r, i, a) {
    cE(`enter`, e, t, n, r, i, a);
  }
  function dE(e) {
    if (!e.__zr) {
      return true;
    }
    for (var t = 0; t < e.animators.length; t++) {
      if (e.animators[t].scope === `leave`) {
        return true;
      }
    }
    return false;
  }
  function fE(e, t, n, r, i, a) {
    if (!dE(e)) {
      cE(`leave`, e, t, n, r, i, a);
    }
  }
  function pE(e, t, n, r) {
    e.removeTextContent();
    e.removeTextGuideLine();
    fE(e, {
      style: {
        opacity: 0
      }
    }, t, n, r);
  }
  function mE(e, t, n) {
    function r() {
      if (e.parent) {
        e.parent.remove(e);
      }
    }
    if (e.isGroup) {
      e.traverse(function (e) {
        if (!e.isGroup) {
          pE(e, t, n, r);
        }
      });
    } else {
      pE(e, t, n, r);
    }
  }
  function hE(e) {
    oE(e).oldStyle = e.style;
  }
  var gE = s({
    Arc: () => WT,
    BezierCurve: () => HT,
    BoundingRect: () => Q,
    Circle: () => cT,
    CompoundPath: () => GT,
    Ellipse: () => uT,
    Group: () => oT,
    Image: () => $x,
    IncrementalDisplayable: () => aE,
    Line: () => RT,
    LinearGradient: () => qT,
    OrientedBoundingRect: () => rE,
    Path: () => qx,
    Point: () => b_,
    Polygon: () => NT,
    Polyline: () => FT,
    RadialGradient: () => JT,
    Rect: () => sS,
    Ring: () => kT,
    Sector: () => DT,
    Text: () => fS,
    WH: () => yE,
    XY: () => vE,
    applyTransform: () => PE,
    calcZ2Range: () => rD,
    clipPointsByRect: () => zE,
    clipRectByRect: () => BE,
    createIcon: () => VE,
    ensureCopyRect: () => eD,
    ensureCopyTransform: () => tD,
    expandOrShrinkRect: () => KE,
    extendPath: () => SE,
    extendShape: () => bE,
    getShapeClass: () => wE,
    getTransform: () => NE,
    groupTransition: () => RE,
    initProps: () => uE,
    isBoundingRectAxisAligned: () => QE,
    isElementRemoved: () => dE,
    lineLineIntersect: () => UE,
    linePolygonIntersect: () => HE,
    makeImage: () => EE,
    makePath: () => TE,
    mergePath: () => OE,
    registerShape: () => CE,
    removeElement: () => fE,
    removeElementWithFadeOut: () => mE,
    resizePath: () => kE,
    retrieveZInfo: () => nD,
    setTooltipConfig: () => YE,
    subPixelOptimize: () => ME,
    subPixelOptimizeLine: () => AE,
    subPixelOptimizeRect: () => jE,
    transformDirection: () => FE,
    traverseElements: () => ZE,
    traverseUpdateZ: () => iD,
    updateProps: () => lE
  });
  var _E = {};
  var vE = [`x`, `y`];
  var yE = [`width`, `height`];
  function bE(e) {
    return qx.extend(e);
  }
  var xE = iT;
  function SE(e, t) {
    return xE(e, t);
  }
  function CE(e, t) {
    _E[e] = t;
  }
  function wE(e) {
    if (_E.hasOwnProperty(e)) {
      return _E[e];
    }
  }
  function TE(e, t, n, r) {
    var i = rT(e, t);
    if (n) {
      if (r === `center`) {
        n = DE(n, i.getBoundingRect());
      }
      kE(i, n);
    }
    return i;
  }
  function EE(e, t, n) {
    var r = new $x({
      style: {
        image: e,
        x: t.x,
        y: t.y,
        width: t.width,
        height: t.height
      },
      onload: function (e) {
        if (n === `center`) {
          var i = {
            width: e.width,
            height: e.height
          };
          r.setStyle(DE(t, i));
        }
      }
    });
    return r;
  }
  function DE(e, t) {
    var n = t.width / t.height;
    var r = e.height * n;
    var i;
    if (r <= e.width) {
      i = e.height;
    } else {
      r = e.width;
      i = r / n;
    }
    var a = e.x + e.width / 2;
    var o = e.y + e.height / 2;
    return {
      x: a - r / 2,
      y: o - i / 2,
      width: r,
      height: i
    };
  }
  var OE = aT;
  function kE(e, t) {
    if (e.applyTransform) {
      var n = e.getBoundingRect().calculateTransform(t);
      e.applyTransform(n);
    }
  }
  function AE(e, t) {
    nS(e, e, {
      lineWidth: t
    });
    return e;
  }
  function jE(e, t) {
    rS(e, e, t);
    return e;
  }
  var ME = iS;
  function NE(e, t) {
    var n = f_([]);
    for (; e && e !== t;) {
      m_(n, e.getLocalTransform(), n);
      e = e.parent;
    }
    return n;
  }
  function PE(e, t, n) {
    if (t && !eg(t)) {
      t = Uv.getLocalTransform(t);
    }
    if (n) {
      t = v_([], t);
    }
    return Nv([], e, t);
  }
  function FE(e, t, n) {
    var r = t[4] === 0 || t[5] === 0 || t[0] === 0 ? 1 : jS(t[4] * 2 / t[0]);
    var i = t[4] === 0 || t[5] === 0 || t[2] === 0 ? 1 : jS(t[4] * 2 / t[2]);
    var a = [e === `left` ? -r : e === `right` ? r : 0, e === `top` ? -i : e === `bottom` ? i : 0];
    a = PE(a, t, n);
    if (jS(a[0]) > jS(a[1])) {
      if (a[0] > 0) {
        return `right`;
      } else {
        return `left`;
      }
    } else if (a[1] > 0) {
      return `bottom`;
    } else {
      return `top`;
    }
  }
  function IE(e) {
    return !e.isGroup;
  }
  function LE(e) {
    return e.shape != null;
  }
  function RE(e, t, n) {
    if (!e || !t) {
      return;
    }
    function r(e) {
      var t = {};
      e.traverse(function (e) {
        if (IE(e) && e.anid) {
          t[e.anid] = e;
        }
      });
      return t;
    }
    function i(e) {
      var t = {
        x: e.x,
        y: e.y,
        rotation: e.rotation
      };
      if (LE(e)) {
        t.shape = qh(e.shape);
      }
      return t;
    }
    var a = r(e);
    t.traverse(function (e) {
      if (IE(e) && e.anid) {
        var t = a[e.anid];
        if (t) {
          var r = i(e);
          e.attr(i(t));
          lE(e, r, n, jC(e).dataIndex);
        }
      }
    });
  }
  function zE(e, t) {
    return tg(e, function (e) {
      var n = e[0];
      n = AS(n, t.x);
      n = kS(n, t.x + t.width);
      var r = e[1];
      r = AS(r, t.y);
      r = kS(r, t.y + t.height);
      return [n, r];
    });
  }
  function BE(e, t) {
    var n = AS(e.x, t.x);
    var r = kS(e.x + e.width, t.x + t.width);
    var i = AS(e.y, t.y);
    var a = kS(e.y + e.height, t.y + t.height);
    if (r >= n && a >= i) {
      return {
        x: n,
        y: i,
        width: r - n,
        height: a - i
      };
    }
  }
  function VE(e, t, n) {
    var r = K({
      rectHover: true
    }, t);
    var i = r.style = {
      strokeNoScale: true
    };
    n ||= {
      x: -1,
      y: -1,
      width: 2,
      height: 2
    };
    if (e) {
      if (e.indexOf(`image://`) === 0) {
        i.image = e.slice(8);
        Xh(i, n);
        return new $x(r);
      } else {
        return TE(e.replace(`path://`, ``), r, n, `center`);
      }
    }
  }
  function HE(e, t, n, r, i) {
    for (var a = 0, o = i[i.length - 1]; a < i.length; a++) {
      var s = i[a];
      if (UE(e, t, n, r, s[0], s[1], o[0], o[1])) {
        return true;
      }
      o = s;
    }
  }
  function UE(e, t, n, r, i, a, o, s) {
    var c = n - e;
    var l = r - t;
    var u = o - i;
    var d = s - a;
    var f = WE(u, d, c, l);
    if (GE(f)) {
      return false;
    }
    var p = e - i;
    var m = t - a;
    var h = WE(p, m, c, l) / f;
    if (h < 0 || h > 1) {
      return false;
    }
    var g = WE(p, m, u, d) / f;
    return !(g < 0) && !(g > 1);
  }
  function WE(e, t, n, r) {
    return e * r - n * t;
  }
  function GE(e) {
    return e <= 0.000001 && e >= -0.000001;
  }
  function KE(e, t, n, r, i) {
    if (t == null) {
      return e;
    } else {
      if (ug(t)) {
        qE[0] = qE[1] = qE[2] = qE[3] = t;
      } else {
        qE[0] = t[0];
        qE[1] = t[1];
        qE[2] = t[2];
        qE[3] = t[3];
      }
      if (r) {
        qE[0] = AS(0, qE[0]);
        qE[1] = AS(0, qE[1]);
        qE[2] = AS(0, qE[2]);
        qE[3] = AS(0, qE[3]);
      }
      if (n) {
        qE[0] = -qE[0];
        qE[1] = -qE[1];
        qE[2] = -qE[2];
        qE[3] = -qE[3];
      }
      JE(e, qE, `x`, `width`, 3, 1, i && i[0] || 0);
      JE(e, qE, `y`, `height`, 0, 2, i && i[1] || 0);
      return e;
    }
  }
  var qE = [0, 0, 0, 0];
  function JE(e, t, n, r, i, a, o) {
    var s = t[a] + t[i];
    var c = e[r];
    e[r] += s;
    o = AS(0, kS(o, c));
    if (e[r] < o) {
      e[r] = o;
      e[n] += t[i] >= 0 ? -t[i] : t[a] >= 0 ? c + t[a] : jS(s) > 1e-8 ? (c - o) * t[i] / s : 0;
    } else {
      e[n] -= t[i];
    }
  }
  function YE(e) {
    var t = e.itemTooltipOption;
    var n = e.componentModel;
    var r = e.itemName;
    var i = Y(t) ? {
      formatter: t
    } : t;
    var a = n.mainType;
    var o = n.componentIndex;
    var s = {
      componentType: a,
      name: r,
      $vars: [`name`]
    };
    s[`${a}Index`] = o;
    var c = e.formatterParamsExtra;
    if (c) {
      q(ig(c), function (e) {
        if (!Pg(s, e)) {
          s[e] = c[e];
          s.$vars.push(e);
        }
      });
    }
    var l = jC(e.el);
    l.componentMainType = a;
    l.componentIndex = o;
    l.tooltipConfig = {
      name: r,
      option: Xh({
        content: r,
        encodeHTMLContent: true,
        formatterParams: s
      }, i)
    };
  }
  function XE(e, t) {
    var n;
    if (e.isGroup) {
      n = t(e);
    }
    if (!n) {
      e.traverse(t);
    }
  }
  function ZE(e, t) {
    if (e) {
      if (J(e)) {
        for (var n = 0; n < e.length; n++) {
          XE(e[n], t);
        }
      } else {
        XE(e, t);
      }
    }
  }
  function QE(e) {
    return !e || jS(e[1]) < $E && jS(e[2]) < $E || jS(e[0]) < $E && jS(e[3]) < $E;
  }
  var $E = 0.00001;
  function eD(e, t) {
    if (e) {
      return Q.copy(e, t);
    } else {
      return t.clone();
    }
  }
  function tD(e, t) {
    if (t) {
      return p_(e || d_(), t);
    } else {
      return undefined;
    }
  }
  function nD(e) {
    return {
      z: e.get(`z`) || 0,
      zlevel: e.get(`zlevel`) || 0
    };
  }
  function rD(e) {
    var t = -Infinity;
    var n = Infinity;
    XE(e, function (e) {
      r(e);
      r(e.getTextContent());
      r(e.getTextGuideLine());
    });
    function r(e) {
      if (!!e && !e.isGroup) {
        var t = e.currentStates;
        if (t.length) {
          for (var n = 0; n < t.length; n++) {
            i(e.states[t[n]]);
          }
        }
        i(e);
      }
    }
    function i(e) {
      if (e) {
        var r = e.z2;
        if (r > t) {
          t = r;
        }
        if (r < n) {
          n = r;
        }
      }
    }
    if (n > t) {
      n = t = 0;
    }
    return {
      min: n,
      max: t
    };
  }
  function iD(e, t, n) {
    aD(e, t, n, -Infinity);
  }
  function aD(e, t, n, r) {
    if (e.ignoreModelZ) {
      return r;
    }
    var i = e.getTextContent();
    var a = e.getTextGuideLine();
    if (e.isGroup) {
      for (var o = e.childrenRef(), s = 0; s < o.length; s++) {
        r = AS(aD(o[s], t, n, r), r);
      }
    } else {
      e.z = t;
      e.zlevel = n;
      r = AS(e.z2 || 0, r);
    }
    if (i) {
      i.z = t;
      i.zlevel = n;
      if (isFinite(r)) {
        i.z2 = r + 2;
      }
    }
    if (a) {
      var c = e.textGuideLineConfig;
      a.z = t;
      a.zlevel = n;
      if (isFinite(r)) {
        a.z2 = r + (c && c.showAbove ? 1 : -1);
      }
    }
    return r;
  }
  CE(`circle`, cT);
  CE(`ellipse`, uT);
  CE(`sector`, DT);
  CE(`ring`, kT);
  CE(`polygon`, NT);
  CE(`polyline`, FT);
  CE(`rect`, sS);
  CE(`line`, RT);
  CE(`bezierCurve`, HT);
  CE(`arc`, WT);
  var oD = {};
  function sD(e, t) {
    for (var n = 0; n < LC.length; n++) {
      var r = LC[n];
      var i = t[r];
      var a = e.ensureState(r);
      a.style = a.style || {};
      a.style.text = i;
    }
    var o = e.currentStates.slice();
    e.clearStates(true);
    e.setStyle({
      text: t.normal
    });
    e.useStates(o, true);
  }
  function cD(e, t, n) {
    var r = e.labelFetcher;
    var i = e.labelDataIndex;
    var a = e.labelDimIndex;
    var o = t.normal;
    var s;
    if (r) {
      s = r.getFormattedLabel(i, `normal`, null, a, o && o.get(`formatter`), n == null ? null : {
        interpolatedValue: n
      });
    }
    s ??= cg(e.defaultText) ? e.defaultText(i, e, n) : e.defaultText;
    var c = {
      normal: s
    };
    for (var l = 0; l < LC.length; l++) {
      var u = LC[l];
      var d = t[u];
      c[u] = vg(r ? r.getFormattedLabel(i, u, null, a, d && d.get(`formatter`)) : null, s);
    }
    return c;
  }
  function lD(e, t, n, r) {
    n ||= oD;
    var i = e instanceof fS;
    var a = false;
    for (var o = 0; o < RC.length; o++) {
      var s = t[RC[o]];
      if (s && s.getShallow(`show`)) {
        a = true;
        break;
      }
    }
    var c = i ? e : e.getTextContent();
    if (a) {
      if (!i) {
        if (!c) {
          c = new fS();
          e.setTextContent(c);
        }
        if (e.stateProxy) {
          c.stateProxy = e.stateProxy;
        }
      }
      var l = cD(n, t);
      var u = t.normal;
      var d = !!u.getShallow(`show`);
      var f = dD(u, r && r.normal, n, false, !i);
      f.text = l.normal;
      if (!i) {
        e.setTextConfig(fD(u, n, false));
      }
      for (var o = 0; o < LC.length; o++) {
        var p = LC[o];
        var s = t[p];
        if (s) {
          var m = c.ensureState(p);
          var h = !!vg(s.getShallow(`show`), d);
          if (h !== d) {
            m.ignore = !h;
          }
          m.style = dD(s, r && r[p], n, true, !i);
          m.style.text = l[p];
          if (!i) {
            var g = e.ensureState(p);
            g.textConfig = fD(s, n, true);
          }
        }
      }
      c.silent = !!u.getShallow(`silent`);
      if (c.style.x != null) {
        f.x = c.style.x;
      }
      if (c.style.y != null) {
        f.y = c.style.y;
      }
      c.ignore = !d;
      c.useStyle(f);
      c.dirty();
      if (n.enableTextSetter) {
        bD(c).setLabelText = function (e) {
          var r = cD(n, t, e);
          sD(c, r);
        };
      }
    } else if (c) {
      c.ignore = true;
    }
    e.dirty();
  }
  function uD(e, t) {
    t ||= `label`;
    var n = {
      normal: e.getModel(t)
    };
    for (var r = 0; r < LC.length; r++) {
      var i = LC[r];
      n[i] = e.getModel([i, t]);
    }
    return n;
  }
  function dD(e, t, n, r, i) {
    var a = {};
    pD(a, e, n, r, i);
    if (t) {
      K(a, t);
    }
    return a;
  }
  function fD(e, t, n) {
    t ||= {};
    var r = {};
    var i;
    var a = e.getShallow(`rotate`);
    var o = vg(e.getShallow(`distance`), n ? null : 5);
    var s = e.getShallow(`offset`);
    i = e.getShallow(`position`) || (n ? null : `inside`);
    if (i === `outside`) {
      i = t.defaultOutsidePosition || `top`;
    }
    if (i != null) {
      r.position = i;
    }
    if (s != null) {
      r.offset = s;
    }
    if (a != null) {
      a *= Math.PI / 180;
      r.rotation = a;
    }
    if (o != null) {
      r.distance = o;
    }
    r.outsideFill = e.get(`color`) === `inherit` ? t.inheritColor || null : `auto`;
    if (t.autoOverflowArea != null) {
      r.autoOverflowArea = t.autoOverflowArea;
    }
    if (t.layoutRect != null) {
      r.layoutRect = t.layoutRect;
    }
    return r;
  }
  function pD(e, t, n, r, i) {
    n ||= oD;
    var a = t.ecModel;
    var o = a && a.option.textStyle;
    var s = mD(t);
    var c;
    if (s) {
      c = {};
      var l = `richInheritPlainLabel`;
      var u = vg(t.get(l), a ? a.get(l) : undefined);
      for (var d in s) {
        if (s.hasOwnProperty(d)) {
          var f = t.getModel([`rich`, d]);
          vD(c[d] = {}, f, o, t, u, n, r, i, false, true);
        }
      }
    }
    if (c) {
      e.rich = c;
    }
    var p = t.get(`overflow`);
    if (p) {
      e.overflow = p;
    }
    var m = t.get(`lineOverflow`);
    if (m) {
      e.lineOverflow = m;
    }
    var h = e;
    var g = t.get(`minMargin`);
    if (g != null) {
      g = ug(g) ? g / 2 : 0;
      h.margin = [g, g, g, g];
      h.__marginType = xD.minMargin;
    } else {
      var _ = t.get(`textMargin`);
      if (_ != null) {
        h.margin = xg(_);
        h.__marginType = xD.textMargin;
      }
    }
    vD(e, t, o, null, null, n, r, i, true, false);
  }
  function mD(e) {
    var t;
    for (; e && e !== e.ecModel;) {
      var n = (e.option || oD).rich;
      if (n) {
        t ||= {};
        for (var r = ig(n), i = 0; i < r.length; i++) {
          var a = r[i];
          t[a] = 1;
        }
      }
      e = e.parentModel;
    }
    return t;
  }
  var hD = [`fontStyle`, `fontWeight`, `fontSize`, `fontFamily`, `textShadowColor`, `textShadowBlur`, `textShadowOffsetX`, `textShadowOffsetY`];
  var gD = [`align`, `lineHeight`, `width`, `height`, `tag`, `verticalAlign`, `ellipsis`];
  var _D = [`padding`, `borderWidth`, `borderRadius`, `borderDashOffset`, `backgroundColor`, `borderColor`, `shadowColor`, `shadowBlur`, `shadowOffsetX`, `shadowOffsetY`];
  function vD(e, t, n, r, i, a, o, s, c, l) {
    n = !o && n || oD;
    var u = a && a.inheritColor;
    var d = t.getShallow(`color`);
    var f = t.getShallow(`textBorderColor`);
    var p = vg(t.getShallow(`opacity`), n.opacity);
    if (d === `inherit` || d === `auto`) {
      d = u || null;
    }
    if (f === `inherit` || f === `auto`) {
      f = u || null;
    }
    if (!s) {
      d ||= n.color;
      f ||= n.textBorderColor;
    }
    if (d != null) {
      e.fill = d;
    }
    if (f != null) {
      e.stroke = f;
    }
    var m = vg(t.getShallow(`textBorderWidth`), n.textBorderWidth);
    if (m != null) {
      e.lineWidth = m;
    }
    var h = vg(t.getShallow(`textBorderType`), n.textBorderType);
    if (h != null) {
      e.lineDash = h;
    }
    var g = vg(t.getShallow(`textBorderDashOffset`), n.textBorderDashOffset);
    if (g != null) {
      e.lineDashOffset = g;
    }
    if (!o && p == null && !l) {
      p = a && a.defaultOpacity;
    }
    if (p != null) {
      e.opacity = p;
    }
    if (!o && !s && e.fill == null && a.inheritColor) {
      e.fill = a.inheritColor;
    }
    for (var _ = 0; _ < hD.length; _++) {
      var v = hD[_];
      var y = i !== false && r ? yg(t.getShallow(v), r.getShallow(v), n[v]) : vg(t.getShallow(v), n[v]);
      if (y != null) {
        e[v] = y;
      }
    }
    for (var _ = 0; _ < gD.length; _++) {
      var v = gD[_];
      var y = t.getShallow(v);
      if (y != null) {
        e[v] = y;
      }
    }
    if (e.verticalAlign == null) {
      var b = t.getShallow(`baseline`);
      if (b != null) {
        e.verticalAlign = b;
      }
    }
    if (!c || !a.disableBox) {
      for (var _ = 0; _ < _D.length; _++) {
        var v = _D[_];
        var y = t.getShallow(v);
        if (y != null) {
          e[v] = y;
        }
      }
      var x = t.getShallow(`borderType`);
      if (x != null) {
        e.borderDash = x;
      }
      if ((e.backgroundColor === `auto` || e.backgroundColor === `inherit`) && u) {
        e.backgroundColor = u;
      }
      if ((e.borderColor === `auto` || e.borderColor === `inherit`) && u) {
        e.borderColor = u;
      }
    }
  }
  function yD(e, t) {
    var n = t && t.getModel(`textStyle`);
    return Cg([e.fontStyle || n && n.getShallow(`fontStyle`) || ``, e.fontWeight || n && n.getShallow(`fontWeight`) || ``, `${e.fontSize || n && n.getShallow(`fontSize`) || 12}px`, e.fontFamily || n && n.getShallow(`fontFamily`) || `sans-serif`].join(` `));
  }
  var bD = SC();
  var xD = {
    minMargin: 1,
    textMargin: 2
  };
  var SD = [`textStyle`, `color`];
  var CD = [`fontStyle`, `fontWeight`, `fontSize`, `fontFamily`, `padding`, `lineHeight`, `rich`, `width`, `height`, `overflow`];
  var wD = new fS();
  var TD = function () {
    function e() {}
    e.prototype.getTextColor = function (e) {
      var t = this.ecModel;
      return this.getShallow(`color`) || (!e && t ? t.get(SD) : null);
    };
    e.prototype.getFont = function () {
      return yD({
        fontStyle: this.getShallow(`fontStyle`),
        fontWeight: this.getShallow(`fontWeight`),
        fontSize: this.getShallow(`fontSize`),
        fontFamily: this.getShallow(`fontFamily`)
      }, this.ecModel);
    };
    e.prototype.getTextRect = function (e) {
      var t = {
        text: e,
        verticalAlign: this.getShallow(`verticalAlign`) || this.getShallow(`baseline`)
      };
      for (var n = 0; n < CD.length; n++) {
        t[CD[n]] = this.getShallow(CD[n]);
      }
      wD.useStyle(t);
      wD.update();
      return wD.getBoundingRect();
    };
    return e;
  }();
  var ED = [[`lineWidth`, `width`], [`stroke`, `color`], [`opacity`], [`shadowBlur`], [`shadowOffsetX`], [`shadowOffsetY`], [`shadowColor`], [`lineDash`, `type`], [`lineDashOffset`, `dashOffset`], [`lineCap`, `cap`], [`lineJoin`, `join`], [`miterLimit`]];
  var DD = e_(ED);
  var OD = function () {
    function e() {}
    e.prototype.getLineStyle = function (e) {
      return DD(this, e);
    };
    return e;
  }();
  var kD = [[`fill`, `color`], [`stroke`, `borderColor`], [`lineWidth`, `borderWidth`], [`opacity`], [`shadowBlur`], [`shadowOffsetX`], [`shadowOffsetY`], [`shadowColor`], [`lineDash`, `borderType`], [`lineDashOffset`, `borderDashOffset`], [`lineCap`, `borderCap`], [`lineJoin`, `borderJoin`], [`miterLimit`, `borderMiterLimit`]];
  var AD = e_(kD);
  var jD = function () {
    function e() {}
    e.prototype.getItemStyle = function (e, t) {
      return AD(this, e, t);
    };
    return e;
  }();
  var MD = function () {
    function e(e, t, n) {
      this.parentModel = t;
      this.ecModel = n;
      this.option = e;
    }
    e.prototype.init = function (e, t, n) {};
    e.prototype.mergeOption = function (e, t) {
      Jh(this.option, e, true);
    };
    e.prototype.get = function (e, t) {
      if (e == null) {
        return this.option;
      } else {
        return this._doGet(this.parsePath(e), !t && this.parentModel);
      }
    };
    e.prototype.getShallow = function (e, t) {
      var n = this.option;
      var r = n == null ? n : n[e];
      if (r == null && !t) {
        var i = this.parentModel;
        if (i) {
          r = i.getShallow(e);
        }
      }
      return r;
    };
    e.prototype.getModel = function (t, n) {
      var r = t != null;
      var i = r ? this.parsePath(t) : null;
      var a = r ? this._doGet(i) : this.option;
      n ||= this.parentModel && this.parentModel.getModel(this.resolveParentPath(i));
      return new e(a, n, this.ecModel);
    };
    e.prototype.isEmpty = function () {
      return this.option == null;
    };
    e.prototype.restoreData = function () {};
    e.prototype.clone = function () {
      var e = this.constructor;
      return new e(qh(this.option));
    };
    e.prototype.parsePath = function (e) {
      if (typeof e == `string`) {
        return e.split(`.`);
      } else {
        return e;
      }
    };
    e.prototype.resolveParentPath = function (e) {
      return e;
    };
    e.prototype.isAnimationEnabled = function () {
      if (!Rg.node && this.option) {
        if (this.option.animation != null) {
          return !!this.option.animation;
        }
        if (this.parentModel) {
          return this.parentModel.isAnimationEnabled();
        }
      }
    };
    e.prototype._doGet = function (e, t) {
      var n = this.option;
      if (!e) {
        return n;
      }
      for (var r = 0; r < e.length && (!e[r] || !(n = n && typeof n == `object` ? n[e[r]] : null, n == null)); r++);
      if (n == null && t) {
        n = t._doGet(this.resolveParentPath(e), t.parentModel);
      }
      return n;
    };
    return e;
  }();
  Kg(MD);
  Xg(MD);
  $h(MD, OD);
  $h(MD, jD);
  $h(MD, n_);
  $h(MD, TD);
  function ND(e) {
    if (e == null) {
      return 0;
    } else {
      return e.length || 1;
    }
  }
  function PD(e) {
    return e;
  }
  var FD = function () {
    function e(e, t, n, r, i, a) {
      this._old = e;
      this._new = t;
      this._oldKeyGetter = n || PD;
      this._newKeyGetter = r || PD;
      this.context = i;
      this._diffModeMultiple = a === `multiple`;
    }
    e.prototype.add = function (e) {
      this._add = e;
      return this;
    };
    e.prototype.update = function (e) {
      this._update = e;
      return this;
    };
    e.prototype.updateManyToOne = function (e) {
      this._updateManyToOne = e;
      return this;
    };
    e.prototype.updateOneToMany = function (e) {
      this._updateOneToMany = e;
      return this;
    };
    e.prototype.updateManyToMany = function (e) {
      this._updateManyToMany = e;
      return this;
    };
    e.prototype.remove = function (e) {
      this._remove = e;
      return this;
    };
    e.prototype.execute = function () {
      this[this._diffModeMultiple ? `_executeMultiple` : `_executeOneToOne`]();
    };
    e.prototype._executeOneToOne = function () {
      var e = this._old;
      var t = this._new;
      var n = {};
      var r = Array(e.length);
      var i = Array(t.length);
      this._initIndexMap(e, null, r, `_oldKeyGetter`);
      this._initIndexMap(t, n, i, `_newKeyGetter`);
      for (var a = 0; a < e.length; a++) {
        var o = r[a];
        var s = n[o];
        var c = ND(s);
        if (c > 1) {
          var l = s.shift();
          if (s.length === 1) {
            n[o] = s[0];
          }
          if (this._update) {
            this._update(l, a);
          }
        } else if (c === 1) {
          n[o] = null;
          if (this._update) {
            this._update(s, a);
          }
        } else if (this._remove) {
          this._remove(a);
        }
      }
      this._performRestAdd(i, n);
    };
    e.prototype._executeMultiple = function () {
      var e = this._old;
      var t = this._new;
      var n = {};
      var r = {};
      var i = [];
      var a = [];
      this._initIndexMap(e, n, i, `_oldKeyGetter`);
      this._initIndexMap(t, r, a, `_newKeyGetter`);
      for (var o = 0; o < i.length; o++) {
        var s = i[o];
        var c = n[s];
        var l = r[s];
        var u = ND(c);
        var d = ND(l);
        if (u > 1 && d === 1) {
          if (this._updateManyToOne) {
            this._updateManyToOne(l, c);
          }
          r[s] = null;
        } else if (u === 1 && d > 1) {
          if (this._updateOneToMany) {
            this._updateOneToMany(l, c);
          }
          r[s] = null;
        } else if (u === 1 && d === 1) {
          if (this._update) {
            this._update(l, c);
          }
          r[s] = null;
        } else if (u > 1 && d > 1) {
          if (this._updateManyToMany) {
            this._updateManyToMany(l, c);
          }
          r[s] = null;
        } else if (u > 1) {
          for (var f = 0; f < u; f++) {
            if (this._remove) {
              this._remove(c[f]);
            }
          }
        } else if (this._remove) {
          this._remove(c);
        }
      }
      this._performRestAdd(a, r);
    };
    e.prototype._performRestAdd = function (e, t) {
      for (var n = 0; n < e.length; n++) {
        var r = e[n];
        var i = t[r];
        var a = ND(i);
        if (a > 1) {
          for (var o = 0; o < a; o++) {
            if (this._add) {
              this._add(i[o]);
            }
          }
        } else if (a === 1 && this._add) {
          this._add(i);
        }
        t[r] = null;
      }
    };
    e.prototype._initIndexMap = function (e, t, n, r) {
      var i = this._diffModeMultiple;
      for (var a = 0; a < e.length; a++) {
        var o = `_ec_${this[r](e[a], a)}`;
        if (!i) {
          n[a] = o;
        }
        if (t) {
          var s = t[o];
          var c = ND(s);
          if (c === 0) {
            t[o] = a;
            if (i) {
              n.push(o);
            }
          } else if (c === 1) {
            t[o] = [s, a];
          } else {
            s.push(a);
          }
        }
      }
    };
    return e;
  }();
  var ID = Z([`tooltip`, `label`, `itemName`, `itemId`, `itemGroupId`, `itemChildGroupId`, `seriesName`]);
  var LD = `original`;
  var RD = `arrayRows`;
  var zD = `objectRows`;
  var BD = `keyedColumns`;
  var VD = `typedArray`;
  var HD = `unknown`;
  var UD = `column`;
  var WD = {
    Must: 1,
    Might: 2,
    Not: 3
  };
  var GD = SC();
  function KD(e) {
    GD(e).datasetMap = Z();
  }
  function qD(e, t, n) {
    var r = {};
    var i = YD(t);
    if (!i || !e) {
      return r;
    }
    var a = [];
    var o = [];
    var s = t.ecModel;
    var c = GD(s).datasetMap;
    var l = `${i.uid}_${n.seriesLayoutBy}`;
    var u;
    var d;
    e = e.slice();
    q(e, function (t, n) {
      var i = X(t) ? t : e[n] = {
        name: t
      };
      if (i.type === `ordinal` && u == null) {
        u = n;
        d = m(i);
      }
      r[i.name] = [];
    });
    var f = c.get(l) || c.set(l, {
      categoryWayDim: d,
      valueWayDim: 0
    });
    q(e, function (e, t) {
      var n = e.name;
      var i = m(e);
      if (u == null) {
        var s = f.valueWayDim;
        p(r[n], s, i);
        p(o, s, i);
        f.valueWayDim += i;
      } else if (u === t) {
        p(r[n], 0, i);
        p(a, 0, i);
      } else {
        var s = f.categoryWayDim;
        p(r[n], s, i);
        p(o, s, i);
        f.categoryWayDim += i;
      }
    });
    function p(e, t, n) {
      for (var r = 0; r < n; r++) {
        e.push(t + r);
      }
    }
    function m(e) {
      var t = e.dimsDef;
      if (t) {
        return t.length;
      } else {
        return 1;
      }
    }
    if (a.length) {
      r.itemName = a;
    }
    if (o.length) {
      r.seriesName = o;
    }
    return r;
  }
  function JD(e, t, n) {
    var r = {};
    if (!YD(e)) {
      return r;
    }
    var i = t.sourceFormat;
    var a = t.dimensionsDefine;
    var o;
    if (i === `objectRows` || i === `keyedColumns`) {
      q(a, function (e, t) {
        if ((X(e) ? e.name : e) === `name`) {
          o = t;
        }
      });
    }
    var s = function () {
      var e = {};
      var r = {};
      var s = [];
      for (var c = 0, l = Math.min(5, n); c < l; c++) {
        var u = QD(t.data, i, t.seriesLayoutBy, a, t.startIndex, c);
        s.push(u);
        var d = u === WD.Not;
        if (d && e.v == null && c !== o) {
          e.v = c;
        }
        if (e.n == null || e.n === e.v || !d && s[e.n] === WD.Not) {
          e.n = c;
        }
        if (f(e) && s[e.n] !== WD.Not) {
          return e;
        }
        if (!d) {
          if (u === WD.Might && r.v == null && c !== o) {
            r.v = c;
          }
          if (r.n == null || r.n === r.v) {
            r.n = c;
          }
        }
      }
      function f(e) {
        return e.v != null && e.n != null;
      }
      if (f(e)) {
        return e;
      } else if (f(r)) {
        return r;
      } else {
        return null;
      }
    }();
    if (s) {
      r.value = [s.v];
      var c = o ?? s.n;
      r.itemName = [c];
      r.seriesName = [c];
    }
    return r;
  }
  function YD(e) {
    if (!e.get(`data`, true)) {
      return DC(e.ecModel, `dataset`, {
        index: e.get(`datasetIndex`, true),
        id: e.get(`datasetId`, true)
      }, EC).models[0];
    }
  }
  function XD(e) {
    if (!e.get(`transform`, true) && !e.get(`fromTransformResult`, true)) {
      return [];
    } else {
      return DC(e.ecModel, `dataset`, {
        index: e.get(`fromDatasetIndex`, true),
        id: e.get(`fromDatasetId`, true)
      }, EC).models;
    }
  }
  function ZD(e, t) {
    return QD(e.data, e.sourceFormat, e.seriesLayoutBy, e.dimensionsDefine, e.startIndex, t);
  }
  function QD(e, t, n, r, i, a) {
    var o;
    var s = 5;
    if (fg(e)) {
      return WD.Not;
    }
    var c;
    var l;
    if (r) {
      var u = r[a];
      if (X(u)) {
        c = u.name;
        l = u.type;
      } else if (Y(u)) {
        c = u;
      }
    }
    if (l != null) {
      if (l === `ordinal`) {
        return WD.Must;
      } else {
        return WD.Not;
      }
    }
    if (t === `arrayRows`) {
      var d = e;
      if (n === `row`) {
        for (var f = d[a], p = 0; p < (f || []).length && p < s; p++) {
          if ((o = b(f[i + p])) != null) {
            return o;
          }
        }
      } else {
        for (var p = 0; p < d.length && p < s; p++) {
          var m = d[i + p];
          if (m && (o = b(m[a])) != null) {
            return o;
          }
        }
      }
    } else if (t === `objectRows`) {
      var h = e;
      if (!c) {
        return WD.Not;
      }
      for (var p = 0; p < h.length && p < s; p++) {
        var g = h[p];
        if (g && (o = b(g[c])) != null) {
          return o;
        }
      }
    } else if (t === `keyedColumns`) {
      var _ = e;
      if (!c) {
        return WD.Not;
      }
      var f = _[c];
      if (!f || fg(f)) {
        return WD.Not;
      }
      for (var p = 0; p < f.length && p < s; p++) {
        if ((o = b(f[p])) != null) {
          return o;
        }
      }
    } else if (t === `original`) {
      for (var v = e, p = 0; p < v.length && p < s; p++) {
        var g = v[p];
        var y = aC(g);
        if (!J(y)) {
          return WD.Not;
        }
        if ((o = b(y[a])) != null) {
          return o;
        }
      }
    }
    function b(e) {
      var t = Y(e);
      if (e != null && Number.isFinite(Number(e)) && e !== ``) {
        if (t) {
          return WD.Might;
        } else {
          return WD.Not;
        }
      }
      if (t && e !== `-`) {
        return WD.Must;
      }
    }
    return WD.Not;
  }
  var $D = function () {
    function e(e) {
      this.data = e.data || (e.sourceFormat === `keyedColumns` ? {} : []);
      this.sourceFormat = e.sourceFormat || `unknown`;
      this.seriesLayoutBy = e.seriesLayoutBy || `column`;
      this.startIndex = e.startIndex || 0;
      this.dimensionsDetectedCount = e.dimensionsDetectedCount;
      this.metaRawOption = e.metaRawOption;
      var t = this.dimensionsDefine = e.dimensionsDefine;
      if (t) {
        for (var n = 0; n < t.length; n++) {
          var r = t[n];
          if (r.type == null && ZD(this, n) === WD.Must) {
            r.type = `ordinal`;
          }
        }
      }
    }
    return e;
  }();
  function eO(e) {
    return e instanceof $D;
  }
  function tO(e, t, n) {
    n ||= iO(e);
    var r = t.seriesLayoutBy;
    var i = aO(e, n, r, t.sourceHeader, t.dimensions);
    return new $D({
      data: e,
      sourceFormat: n,
      seriesLayoutBy: r,
      dimensionsDefine: i.dimensionsDefine,
      startIndex: i.startIndex,
      dimensionsDetectedCount: i.dimensionsDetectedCount,
      metaRawOption: qh(t)
    });
  }
  function nO(e) {
    return new $D({
      data: e,
      sourceFormat: fg(e) ? VD : LD
    });
  }
  function rO(e) {
    return new $D({
      data: e.data,
      sourceFormat: e.sourceFormat,
      seriesLayoutBy: e.seriesLayoutBy,
      dimensionsDefine: qh(e.dimensionsDefine),
      startIndex: e.startIndex,
      dimensionsDetectedCount: e.dimensionsDetectedCount
    });
  }
  function iO(e) {
    var t = HD;
    if (fg(e)) {
      t = VD;
    } else if (J(e)) {
      if (e.length === 0) {
        t = RD;
      }
      for (var n = 0, r = e.length; n < r; n++) {
        var i = e[n];
        if (i != null) {
          if (J(i) || fg(i)) {
            t = RD;
            break;
          } else if (X(i)) {
            t = zD;
            break;
          }
        }
      }
    } else if (X(e)) {
      for (var a in e) {
        if (Pg(e, a) && eg(e[a])) {
          t = BD;
          break;
        }
      }
    }
    return t;
  }
  function aO(e, t, n, r, i) {
    var a;
    var o;
    if (!e) {
      return {
        dimensionsDefine: sO(i),
        startIndex: o,
        dimensionsDetectedCount: a
      };
    }
    if (t === `arrayRows`) {
      var s = e;
      if (r === `auto` || r == null) {
        cO(function (e) {
          if (e != null && e !== `-`) {
            if (Y(e)) {
              o ??= 1;
            } else {
              o = 0;
            }
          }
        }, n, s, 10);
      } else {
        o = ug(r) ? r : +!!r;
      }
      if (!i && o === 1) {
        i = [];
        cO(function (e, t) {
          i[t] = e == null ? `` : `${e}`;
        }, n, s, Infinity);
      }
      a = i ? i.length : n === `row` ? s.length : s[0] ? s[0].length : null;
    } else if (t === `objectRows`) {
      i ||= oO(e);
    } else if (t === `keyedColumns`) {
      if (!i) {
        i = [];
        q(e, function (e, t) {
          i.push(t);
        });
      }
    } else if (t === `original`) {
      var c = aC(e[0]);
      a = J(c) && c.length || 1;
    }
    return {
      startIndex: o,
      dimensionsDefine: sO(i),
      dimensionsDetectedCount: a
    };
  }
  function oO(e) {
    for (var t = 0, n; t < e.length && !(n = e[t++]););
    if (n) {
      return ig(n);
    }
  }
  function sO(e) {
    if (e) {
      var t = Z();
      return tg(e, function (e, n) {
        e = X(e) ? e : {
          name: e
        };
        var r = {
          name: e.name,
          displayName: e.displayName,
          type: e.type
        };
        if (r.name == null) {
          return r;
        }
        r.name += ``;
        r.displayName ??= r.name;
        var i = t.get(r.name);
        if (i) {
          r.name += `-${i.count++}`;
        } else {
          t.set(r.name, {
            count: 1
          });
        }
        return r;
      });
    }
  }
  function cO(e, t, n, r) {
    if (t === `row`) {
      for (var i = 0; i < n.length && i < r; i++) {
        e(n[i] ? n[i][0] : null, i);
      }
    } else {
      for (var a = n[0] || [], i = 0; i < a.length && i < r; i++) {
        e(a[i], i);
      }
    }
  }
  function lO(e) {
    var t = e.sourceFormat;
    return t === `objectRows` || t === `keyedColumns`;
  }
  var uO;
  var dO;
  var fO;
  var pO;
  var mO;
  var hO;
  var gO = function () {
    function e(e, t) {
      var n = eO(e) ? e : nO(e);
      this._source = n;
      var r = this._data = n.data;
      var i = n.sourceFormat;
      n.seriesLayoutBy;
      if (i === `typedArray`) {
        this._offset = 0;
        this._dimSize = t;
        this._data = r;
      }
      hO(this, r, n);
    }
    e.prototype.getSource = function () {
      return this._source;
    };
    e.prototype.count = function () {
      return 0;
    };
    e.prototype.getItem = function (e, t) {};
    e.prototype.appendData = function (e) {};
    e.prototype.clean = function () {};
    e.protoInitialize = function () {
      var t = e.prototype;
      t.pure = false;
      t.persistent = true;
    }();
    e.internalField = function () {
      var e;
      hO = function (e, i, a) {
        var o = a.sourceFormat;
        var s = a.seriesLayoutBy;
        var c = a.startIndex;
        var l = a.dimensionsDefine;
        var u = mO[DO(o, s)];
        K(e, u);
        if (o === `typedArray`) {
          e.getItem = t;
          e.count = r;
          e.fillStorage = n;
        } else {
          e.getItem = og(bO(o, s), null, i, c, l);
          e.count = og(CO(o, s), null, i, c, l);
        }
      };
      function t(e, t) {
        e -= this._offset;
        t ||= [];
        var n = this._data;
        for (var r = this._dimSize, i = r * e, a = 0; a < r; a++) {
          t[a] = n[i + a];
        }
        return t;
      }
      function n(e, t, n, r) {
        var i = this._data;
        for (var a = this._dimSize, o = 0; o < a; o++) {
          var s = r[o];
          var c = s[0] == null ? Infinity : s[0];
          var l = s[1] == null ? -Infinity : s[1];
          for (var u = t - e, d = n[o], f = 0; f < u; f++) {
            var p = i[f * a + o];
            d[e + f] = p;
            if (p < c) {
              c = p;
            }
            if (p > l) {
              l = p;
            }
          }
          s[0] = c;
          s[1] = l;
        }
      }
      function r() {
        if (this._data) {
          return this._data.length / this._dimSize;
        } else {
          return 0;
        }
      }
      e = {};
      e[`${RD}_${UD}`] = {
        pure: true,
        appendData: i
      };
      e[`${RD}_row`] = {
        pure: true,
        appendData: function () {
          throw Error(`Do not support appendData when set seriesLayoutBy: "row".`);
        }
      };
      e[zD] = {
        pure: true,
        appendData: i
      };
      e[BD] = {
        pure: true,
        appendData: function (e) {
          var t = this._data;
          q(e, function (e, n) {
            var r = t[n] ||= [];
            for (var i = 0; i < (e || []).length; i++) {
              r.push(e[i]);
            }
          });
        }
      };
      e[LD] = {
        appendData: i
      };
      e[VD] = {
        persistent: false,
        pure: true,
        appendData: function (e) {
          this._data = e;
        },
        clean: function () {
          this._offset += this.count();
          this._data = null;
        }
      };
      mO = e;
      function i(e) {
        for (var t = 0; t < e.length; t++) {
          this._data.push(e[t]);
        }
      }
    }();
    return e;
  }();
  function _O(e) {
    if (!J(e)) {
      QS(`series.data or dataset.source must be an array.`);
    }
  }
  uO = {};
  uO[`${RD}_${UD}`] = _O;
  uO[`${RD}_row`] = _O;
  uO[zD] = _O;
  uO[BD] = function (e, t) {
    for (var n = 0; n < t.length; n++) {
      t[n].name ?? QS(`dimension name must not be null/undefined.`);
    }
  };
  uO[LD] = _O;
  function vO(e, t, n, r) {
    return e[r];
  }
  dO = {};
  dO[`${RD}_${UD}`] = function (e, t, n, r) {
    return e[r + t];
  };
  dO[`${RD}_row`] = function (e, t, n, r, i) {
    r += t;
    var a = i || [];
    for (var o = e, s = 0; s < o.length; s++) {
      var c = o[s];
      a[s] = c ? c[r] : null;
    }
    return a;
  };
  dO[zD] = vO;
  dO[BD] = function (e, t, n, r, i) {
    var a = i || [];
    for (var o = 0; o < n.length; o++) {
      var s = n[o].name;
      var c = s == null ? null : e[s];
      a[o] = c ? c[r] : null;
    }
    return a;
  };
  dO[LD] = vO;
  var yO = dO;
  function bO(e, t) {
    return yO[DO(e, t)];
  }
  function xO(e, t, n) {
    return e.length;
  }
  fO = {};
  fO[`${RD}_${UD}`] = function (e, t, n) {
    return Math.max(0, e.length - t);
  };
  fO[`${RD}_row`] = function (e, t, n) {
    var r = e[0];
    if (r) {
      return Math.max(0, r.length - t);
    } else {
      return 0;
    }
  };
  fO[zD] = xO;
  fO[BD] = function (e, t, n) {
    var r = n[0].name;
    var i = r == null ? null : e[r];
    if (i) {
      return i.length;
    } else {
      return 0;
    }
  };
  fO[LD] = xO;
  var SO = fO;
  function CO(e, t) {
    return SO[DO(e, t)];
  }
  function wO(e, t, n) {
    return e[t];
  }
  pO = {};
  pO[RD] = wO;
  pO[zD] = function (e, t, n) {
    return e[n];
  };
  pO[BD] = wO;
  pO[LD] = function (e, t, n) {
    var r = aC(e);
    if (r instanceof Array) {
      return r[t];
    } else {
      return r;
    }
  };
  pO[VD] = wO;
  var TO = pO;
  function EO(e) {
    return TO[e];
  }
  function DO(e, t) {
    if (e === `arrayRows`) {
      return `${e}_${t}`;
    } else {
      return e;
    }
  }
  function OO(e, t, n) {
    if (e) {
      var r = e.getRawDataItem(t);
      if (r != null) {
        var i = e.getStore();
        var a = i.getSource().sourceFormat;
        if (n != null) {
          var o = e.getDimensionIndex(n);
          var s = i.getDimensionProperty(o);
          return EO(a)(r, o, s);
        } else {
          var c = r;
          if (a === `original`) {
            c = aC(r);
          }
          return c;
        }
      }
    }
  }
  var kO = function () {
    function e(e, t) {
      this._encode = e;
      this._schema = t;
    }
    e.prototype.get = function () {
      return {
        fullDimensions: this._getFullDimensionNames(),
        encode: this._encode
      };
    };
    e.prototype._getFullDimensionNames = function () {
      this._cachedDimNames ||= this._schema ? this._schema.makeOutputDimensionNames() : [];
      return this._cachedDimNames;
    };
    return e;
  }();
  function AO(e, t) {
    var n = {};
    var r = n.encode = {};
    var i = Z();
    var a = [];
    var o = [];
    var s = {};
    q(e.dimensions, function (t) {
      var n = e.getDimensionInfo(t);
      var c = n.coordDim;
      if (c) {
        var l = n.coordDimIndex;
        jO(r, c)[l] = t;
        if (!n.isExtraCoord) {
          i.set(c, 1);
          if (NO(n.type)) {
            a[0] = t;
          }
          jO(s, c)[l] = e.getDimensionIndex(n.name);
        }
        if (n.defaultTooltip) {
          o.push(t);
        }
      }
      ID.each(function (e, t) {
        var i = jO(r, t);
        var a = n.otherDims[t];
        if (a != null && a !== false) {
          i[a] = n.name;
        }
      });
    });
    var c = [];
    var l = {};
    i.each(function (e, t) {
      var n = r[t];
      l[t] = n[0];
      c = c.concat(n);
    });
    n.dataDimsOnCoord = c;
    n.dataDimIndicesOnCoord = tg(c, function (t) {
      return e.getDimensionInfo(t).storeDimIndex;
    });
    n.encodeFirstDimNotExtra = l;
    var u = r.label;
    if (u && u.length) {
      a = u.slice();
    }
    var d = r.tooltip;
    if (d && d.length) {
      o = d.slice();
    } else if (!o.length) {
      o = a.slice();
    }
    r.defaultedLabel = a;
    r.defaultedTooltip = o;
    n.userOutput = new kO(s, t);
    return n;
  }
  function jO(e, t) {
    if (!e.hasOwnProperty(t)) {
      e[t] = [];
    }
    return e[t];
  }
  function MO(e) {
    if (e === `category`) {
      return `ordinal`;
    } else if (e === `time`) {
      return `time`;
    } else {
      return `float`;
    }
  }
  function NO(e) {
    return e !== `ordinal` && e !== `time`;
  }
  var PO = function () {
    function e(e) {
      this.otherDims = {};
      if (e != null) {
        K(this, e);
      }
    }
    return e;
  }();
  function FO(e, t) {
    var n = t && t.type;
    if (n === `ordinal`) {
      return e;
    } else {
      if (n === `time` && !ug(e) && e != null && e !== `-`) {
        e = +HS(e);
      }
      if (e == null || e === ``) {
        return NaN;
      } else {
        return Number(e);
      }
    }
  }
  Z({
    number: function (e) {
      return parseFloat(e);
    },
    time: function (e) {
      return +HS(e);
    },
    trim: function (e) {
      if (Y(e)) {
        return Cg(e);
      } else {
        return e;
      }
    }
  });
  var IO = {
    lt: function (e, t) {
      return e < t;
    },
    lte: function (e, t) {
      return e <= t;
    },
    gt: function (e, t) {
      return e > t;
    },
    gte: function (e, t) {
      return e >= t;
    }
  };
  (function () {
    function e(e, t) {
      if (!ug(t)) {
        $S(``);
      }
      this._opFn = IO[e];
      this._rvalFloat = US(t);
    }
    e.prototype.evaluate = function (e) {
      if (ug(e)) {
        return this._opFn(e, this._rvalFloat);
      } else {
        return this._opFn(US(e), this._rvalFloat);
      }
    };
    return e;
  })();
  var LO = function () {
    function e(e, t) {
      var n = e === `desc`;
      this._resultLT = n ? 1 : -1;
      t ??= n ? `min` : `max`;
      this._incomparable = t === `min` ? -Infinity : Infinity;
    }
    e.prototype.evaluate = function (e, t) {
      var n = ug(e) ? e : US(e);
      var r = ug(t) ? t : US(t);
      var i = isNaN(n);
      var a = isNaN(r);
      if (i) {
        n = this._incomparable;
      }
      if (a) {
        r = this._incomparable;
      }
      if (i && a) {
        var o = Y(e);
        var s = Y(t);
        if (o) {
          n = s ? e : 0;
        }
        if (s) {
          r = o ? t : 0;
        }
      }
      if (n < r) {
        return this._resultLT;
      } else if (n > r) {
        return -this._resultLT;
      } else {
        return 0;
      }
    };
    return e;
  }();
  (function () {
    function e(e, t) {
      this._rval = t;
      this._isEQ = e;
      this._rvalTypeof = typeof t;
      this._rvalFloat = US(t);
    }
    e.prototype.evaluate = function (e) {
      var t = e === this._rval;
      if (!t) {
        var n = typeof e;
        if (n !== this._rvalTypeof && (n === `number` || this._rvalTypeof === `number`)) {
          t = US(e) === this._rvalFloat;
        }
      }
      if (this._isEQ) {
        return t;
      } else {
        return !t;
      }
    };
    return e;
  })();
  var RO = `undefined`;
  var zO = typeof Uint32Array === RO ? Array : Uint32Array;
  var BO = typeof Uint16Array === RO ? Array : Uint16Array;
  var VO = typeof Int32Array === RO ? Array : Int32Array;
  var HO = typeof Float64Array === RO ? Array : Float64Array;
  var UO = {
    float: HO,
    int: VO,
    ordinal: Array,
    number: Array,
    time: HO
  };
  var WO;
  function GO(e) {
    if (e > 65535) {
      return zO;
    } else {
      return BO;
    }
  }
  function KO() {
    return [Infinity, -Infinity];
  }
  function qO(e) {
    var t = e.constructor;
    if (t === Array) {
      return e.slice();
    } else {
      return new t(e);
    }
  }
  function JO(e, t, n, r, i) {
    var a = UO[n || `float`];
    if (i) {
      var o = e[t];
      var s = o && o.length;
      if (s !== r) {
        var c = new a(r);
        for (var l = 0; l < s; l++) {
          c[l] = o[l];
        }
        e[t] = c;
      }
    } else {
      e[t] = new a(r);
    }
  }
  var YO = function () {
    function e() {
      this._chunks = [];
      this._rawExtent = [];
      this._extent = [];
      this._count = 0;
      this._rawCount = 0;
      this._calcDimNameToIdx = Z();
    }
    e.prototype.initData = function (e, t, n) {
      this._provider = e;
      this._chunks = [];
      this._indices = null;
      this.getRawIndex = this._getRawIdxIdentity;
      var r = e.getSource();
      var i = this.defaultDimValueGetter = WO[r.sourceFormat];
      this._dimValueGetter = n || i;
      this._rawExtent = [];
      lO(r);
      this._dimensions = tg(t, function (e) {
        return {
          type: e.type,
          property: e.property
        };
      });
      this._initDataFromProvider(0, e.count());
    };
    e.prototype.getProvider = function () {
      return this._provider;
    };
    e.prototype.getSource = function () {
      return this._provider.getSource();
    };
    e.prototype.ensureCalculationDimension = function (e, t) {
      var n = this._calcDimNameToIdx;
      var r = this._dimensions;
      var i = n.get(e);
      if (i != null) {
        if (r[i].type === t) {
          return i;
        }
      } else {
        i = r.length;
      }
      r[i] = {
        type: t
      };
      n.set(e, i);
      this._chunks[i] = new UO[t || `float`](this._rawCount);
      this._rawExtent[i] = KO();
      return i;
    };
    e.prototype.collectOrdinalMeta = function (e, t) {
      var n = this._chunks[e];
      var r = this._dimensions[e];
      var i = this._rawExtent;
      var a = r.ordinalOffset || 0;
      var o = n.length;
      if (a === 0) {
        i[e] = KO();
      }
      var s = i[e];
      for (var c = a; c < o; c++) {
        var l = n[c] = t.parseAndCollect(n[c]);
        if (!isNaN(l)) {
          s[0] = Math.min(l, s[0]);
          s[1] = Math.max(l, s[1]);
        }
      }
      r.ordinalMeta = t;
      r.ordinalOffset = o;
      r.type = `ordinal`;
    };
    e.prototype.getOrdinalMeta = function (e) {
      return this._dimensions[e].ordinalMeta;
    };
    e.prototype.getDimensionProperty = function (e) {
      var t = this._dimensions[e];
      return t && t.property;
    };
    e.prototype.appendData = function (e) {
      var t = this._provider;
      var n = this.count();
      t.appendData(e);
      var r = t.count();
      if (!t.persistent) {
        r += n;
      }
      if (n < r) {
        this._initDataFromProvider(n, r, true);
      }
      return [n, r];
    };
    e.prototype.appendValues = function (e, t) {
      var n = this._chunks;
      var r = this._dimensions;
      for (var i = r.length, a = this._rawExtent, o = this.count(), s = o + Math.max(e.length, t || 0), c = 0; c < i; c++) {
        var l = r[c];
        JO(n, c, l.type, s, true);
      }
      var u = [];
      for (var d = o; d < s; d++) {
        var f = d - o;
        for (var p = 0; p < i; p++) {
          var l = r[p];
          var m = WO.arrayRows.call(this, e[f] || u, l.property, f, p);
          n[p][d] = m;
          var h = a[p];
          if (m < h[0]) {
            h[0] = m;
          }
          if (m > h[1]) {
            h[1] = m;
          }
        }
      }
      this._rawCount = this._count = s;
      return {
        start: o,
        end: s
      };
    };
    e.prototype._initDataFromProvider = function (e, t, n) {
      var r = this._provider;
      var i = this._chunks;
      var a = this._dimensions;
      for (var o = a.length, s = this._rawExtent, c = tg(a, function (e) {
          return e.property;
        }), l = 0; l < o; l++) {
        var u = a[l];
        s[l] ||= KO();
        JO(i, l, u.type, t, n);
      }
      if (r.fillStorage) {
        r.fillStorage(e, t, i, s);
      } else {
        var d = [];
        for (var f = e; f < t; f++) {
          d = r.getItem(f, d);
          for (var p = 0; p < o; p++) {
            var m = i[p];
            var h = this._dimValueGetter(d, c[p], f, p);
            m[f] = h;
            var g = s[p];
            if (h < g[0]) {
              g[0] = h;
            }
            if (h > g[1]) {
              g[1] = h;
            }
          }
        }
      }
      if (!r.persistent && r.clean) {
        r.clean();
      }
      this._rawCount = this._count = t;
      this._extent = [];
    };
    e.prototype.count = function () {
      return this._count;
    };
    e.prototype.get = function (e, t) {
      if (!(t >= 0) || !(t < this._count)) {
        return NaN;
      }
      var n = this._chunks[e];
      if (n) {
        return n[this.getRawIndex(t)];
      } else {
        return NaN;
      }
    };
    e.prototype.getValues = function (e, t) {
      var n = [];
      var r = [];
      if (t == null) {
        t = e;
        e = [];
        for (var i = 0; i < this._dimensions.length; i++) {
          r.push(i);
        }
      } else {
        r = e;
      }
      for (var i = 0, a = r.length; i < a; i++) {
        n.push(this.get(r[i], t));
      }
      return n;
    };
    e.prototype.getByRawIndex = function (e, t) {
      if (!(t >= 0) || !(t < this._rawCount)) {
        return NaN;
      }
      var n = this._chunks[e];
      if (n) {
        return n[t];
      } else {
        return NaN;
      }
    };
    e.prototype.getSum = function (e) {
      var t = this._chunks[e];
      var n = 0;
      if (t) {
        for (var r = 0, i = this.count(); r < i; r++) {
          var a = this.get(e, r);
          if (!isNaN(a)) {
            n += a;
          }
        }
      }
      return n;
    };
    e.prototype.getMedian = function (e) {
      var t = [];
      this.each([e], function (e) {
        if (!isNaN(e)) {
          t.push(e);
        }
      });
      var n = t.sort(function (e, t) {
        return e - t;
      });
      var r = this.count();
      if (r === 0) {
        return 0;
      } else if (r % 2 == 1) {
        return n[(r - 1) / 2];
      } else {
        return (n[r / 2] + n[r / 2 - 1]) / 2;
      }
    };
    e.prototype.indexOfRawIndex = function (e) {
      if (e >= this._rawCount || e < 0) {
        return -1;
      }
      if (!this._indices) {
        return e;
      }
      var t = this._indices;
      var n = t[e];
      if (n != null && n < this._count && n === e) {
        return e;
      }
      for (var r = 0, i = this._count - 1; r <= i;) {
        var a = (r + i) / 2 | 0;
        if (t[a] < e) {
          r = a + 1;
        } else if (t[a] > e) {
          i = a - 1;
        } else {
          return a;
        }
      }
      return -1;
    };
    e.prototype.getIndices = function () {
      var e;
      var t = this._indices;
      if (t) {
        var n = t.constructor;
        var r = this._count;
        if (n === Array) {
          e = new n(r);
          for (var i = 0; i < r; i++) {
            e[i] = t[i];
          }
        } else {
          e = new n(t.buffer, 0, r);
        }
      } else {
        var n = GO(this._rawCount);
        e = new n(this.count());
        for (var i = 0; i < e.length; i++) {
          e[i] = i;
        }
      }
      return e;
    };
    e.prototype.filter = function (e, t) {
      if (!this._count) {
        return this;
      }
      var n = this.clone();
      for (var r = n.count(), i = new (GO(n._rawCount))(r), a = [], o = e.length, s = 0, c = e[0], l = n._chunks, u = 0; u < r; u++) {
        var d = undefined;
        var f = n.getRawIndex(u);
        if (o === 0) {
          d = t(u);
        } else if (o === 1) {
          var p = l[c][f];
          d = t(p, u);
        } else {
          for (var m = 0; m < o; m++) {
            a[m] = l[e[m]][f];
          }
          a[m] = u;
          d = t.apply(null, a);
        }
        if (d) {
          i[s++] = f;
        }
      }
      if (s < r) {
        n._indices = i;
      }
      n._count = s;
      n._extent = [];
      n._updateGetRawIdx();
      return n;
    };
    e.prototype.selectRange = function (e) {
      var t = this.clone();
      var n = t._count;
      if (!n) {
        return this;
      }
      var r = ig(e);
      var i = r.length;
      if (!i) {
        return this;
      }
      var a = t.count();
      var o = new (GO(t._rawCount))(a);
      var s = 0;
      var c = r[0];
      var l = e[c][0];
      var u = e[c][1];
      var d = t._chunks;
      var f = false;
      if (!t._indices) {
        var p = 0;
        if (i === 1) {
          var m = d[r[0]];
          for (var h = 0; h < n; h++) {
            var g = m[h];
            if (g >= l && g <= u || isNaN(g)) {
              o[s++] = p;
            }
            p++;
          }
          f = true;
        } else if (i === 2) {
          var m = d[r[0]];
          var _ = d[r[1]];
          var v = e[r[1]][0];
          var y = e[r[1]][1];
          for (var h = 0; h < n; h++) {
            var g = m[h];
            var b = _[h];
            if ((g >= l && g <= u || isNaN(g)) && (b >= v && b <= y || isNaN(b))) {
              o[s++] = p;
            }
            p++;
          }
          f = true;
        }
      }
      if (!f) {
        if (i === 1) {
          for (var h = 0; h < a; h++) {
            var x = t.getRawIndex(h);
            var g = d[r[0]][x];
            if (g >= l && g <= u || isNaN(g)) {
              o[s++] = x;
            }
          }
        } else {
          for (var h = 0; h < a; h++) {
            var S = true;
            var x = t.getRawIndex(h);
            for (var C = 0; C < i; C++) {
              var w = r[C];
              var g = d[w][x];
              if (g < e[w][0] || g > e[w][1]) {
                S = false;
              }
            }
            if (S) {
              o[s++] = t.getRawIndex(h);
            }
          }
        }
      }
      if (s < a) {
        t._indices = o;
      }
      t._count = s;
      t._extent = [];
      t._updateGetRawIdx();
      return t;
    };
    e.prototype.map = function (e, t) {
      var n = this.clone(e);
      this._updateDims(n, e, t);
      return n;
    };
    e.prototype.modify = function (e, t) {
      this._updateDims(this, e, t);
    };
    e.prototype._updateDims = function (e, t, n) {
      var r = e._chunks;
      var i = [];
      var a = t.length;
      var o = e.count();
      var s = [];
      var c = e._rawExtent;
      for (var l = 0; l < t.length; l++) {
        c[t[l]] = KO();
      }
      for (var u = 0; u < o; u++) {
        var d = e.getRawIndex(u);
        for (var f = 0; f < a; f++) {
          s[f] = r[t[f]][d];
        }
        s[a] = u;
        var p = n && n.apply(null, s);
        if (p != null) {
          if (typeof p != `object`) {
            i[0] = p;
            p = i;
          }
          for (var l = 0; l < p.length; l++) {
            var m = t[l];
            var h = p[l];
            var g = c[m];
            var _ = r[m];
            if (_) {
              _[d] = h;
            }
            if (h < g[0]) {
              g[0] = h;
            }
            if (h > g[1]) {
              g[1] = h;
            }
          }
        }
      }
    };
    e.prototype.lttbDownSample = function (e, t) {
      var n = this.clone([e], true);
      var r = n._chunks[e];
      var i = this.count();
      var a = 0;
      var o = Math.floor(1 / t);
      var s = this.getRawIndex(0);
      var c;
      var l;
      var u;
      var d = new (GO(this._rawCount))(Math.min((Math.ceil(i / o) + 2) * 2, i));
      d[a++] = s;
      for (var f = 1; f < i - 1; f += o) {
        var p = Math.min(f + o, i - 1);
        for (var m = Math.min(f + o * 2, i), h = (m + p) / 2, g = 0, _ = p; _ < m; _++) {
          var v = this.getRawIndex(_);
          var y = r[v];
          if (!isNaN(y)) {
            g += y;
          }
        }
        g /= m - p;
        var b = f;
        var x = Math.min(f + o, i);
        var S = f - 1;
        var C = r[s];
        c = -1;
        u = b;
        var w = -1;
        var T = 0;
        for (var _ = b; _ < x; _++) {
          var v = this.getRawIndex(_);
          var y = r[v];
          if (isNaN(y)) {
            T++;
            if (w < 0) {
              w = v;
            }
            continue;
          }
          l = Math.abs((S - h) * (y - C) - (S - _) * (g - C));
          if (l > c) {
            c = l;
            u = v;
          }
        }
        if (T > 0 && T < x - b) {
          d[a++] = Math.min(w, u);
          u = Math.max(w, u);
        }
        d[a++] = u;
        s = u;
      }
      d[a++] = this.getRawIndex(i - 1);
      n._count = a;
      n._indices = d;
      n.getRawIndex = this._getRawIdx;
      return n;
    };
    e.prototype.minmaxDownSample = function (e, t) {
      var n = this.clone([e], true);
      var r = n._chunks;
      for (var i = Math.floor(1 / t), a = r[e], o = this.count(), s = new (GO(this._rawCount))(Math.ceil(o / i) * 2), c = 0, l = 0; l < o; l += i) {
        var u = l;
        var d = a[this.getRawIndex(u)];
        var f = l;
        var p = a[this.getRawIndex(f)];
        var m = i;
        if (l + i > o) {
          m = o - l;
        }
        for (var h = 0; h < m; h++) {
          var g = a[this.getRawIndex(l + h)];
          if (g < d) {
            d = g;
            u = l + h;
          }
          if (g > p) {
            p = g;
            f = l + h;
          }
        }
        var _ = this.getRawIndex(u);
        var v = this.getRawIndex(f);
        if (u < f) {
          s[c++] = _;
          s[c++] = v;
        } else {
          s[c++] = v;
          s[c++] = _;
        }
      }
      n._count = c;
      n._indices = s;
      n._updateGetRawIdx();
      return n;
    };
    e.prototype.downSample = function (e, t, n, r) {
      var i = this.clone([e], true);
      var a = i._chunks;
      var o = [];
      for (var s = Math.floor(1 / t), c = a[e], l = this.count(), u = i._rawExtent[e] = KO(), d = new (GO(this._rawCount))(Math.ceil(l / s)), f = 0, p = 0; p < l; p += s) {
        if (s > l - p) {
          s = l - p;
          o.length = s;
        }
        for (var m = 0; m < s; m++) {
          o[m] = c[this.getRawIndex(p + m)];
        }
        var h = n(o);
        var g = this.getRawIndex(Math.min(p + r(o, h) || 0, l - 1));
        c[g] = h;
        if (h < u[0]) {
          u[0] = h;
        }
        if (h > u[1]) {
          u[1] = h;
        }
        d[f++] = g;
      }
      i._count = f;
      i._indices = d;
      i._updateGetRawIdx();
      return i;
    };
    e.prototype.each = function (e, t) {
      if (this._count) {
        var n = e.length;
        var r = this._chunks;
        for (var i = 0, a = this.count(); i < a; i++) {
          var o = this.getRawIndex(i);
          switch (n) {
            case 0:
              t(i);
              break;
            case 1:
              t(r[e[0]][o], i);
              break;
            case 2:
              t(r[e[0]][o], r[e[1]][o], i);
              break;
            default:
              for (var s = 0, c = []; s < n; s++) {
                c[s] = r[e[s]][o];
              }
              c[s] = i;
              t.apply(null, c);
          }
        }
      }
    };
    e.prototype.getDataExtent = function (e) {
      var t = this._chunks[e];
      var n = KO();
      if (!t) {
        return n;
      }
      var r = this.count();
      var i = !this._indices;
      var a;
      if (i) {
        return this._rawExtent[e].slice();
      }
      a = this._extent[e];
      if (a) {
        return a.slice();
      }
      a = n;
      var o = a[0];
      var s = a[1];
      for (var c = 0; c < r; c++) {
        var l = t[this.getRawIndex(c)];
        if (l < o) {
          o = l;
        }
        if (l > s) {
          s = l;
        }
      }
      a = [o, s];
      this._extent[e] = a;
      return a;
    };
    e.prototype.getRawDataItem = function (e) {
      var t = this.getRawIndex(e);
      if (this._provider.persistent) {
        return this._provider.getItem(t);
      }
      var n = [];
      for (var r = this._chunks, i = 0; i < r.length; i++) {
        n.push(r[i][t]);
      }
      return n;
    };
    e.prototype.clone = function (t, n) {
      var r = new e();
      var i = this._chunks;
      var a = t && ng(t, function (e, t) {
        e[t] = true;
        return e;
      }, {});
      if (a) {
        for (var o = 0; o < i.length; o++) {
          r._chunks[o] = a[o] ? qO(i[o]) : i[o];
        }
      } else {
        r._chunks = i;
      }
      this._copyCommonProps(r);
      if (!n) {
        r._indices = this._cloneIndices();
      }
      r._updateGetRawIdx();
      return r;
    };
    e.prototype._copyCommonProps = function (e) {
      e._count = this._count;
      e._rawCount = this._rawCount;
      e._provider = this._provider;
      e._dimensions = this._dimensions;
      e._extent = qh(this._extent);
      e._rawExtent = qh(this._rawExtent);
    };
    e.prototype._cloneIndices = function () {
      if (this._indices) {
        var e = this._indices.constructor;
        var t = undefined;
        if (e === Array) {
          var n = this._indices.length;
          t = new e(n);
          for (var r = 0; r < n; r++) {
            t[r] = this._indices[r];
          }
        } else {
          t = new e(this._indices);
        }
        return t;
      }
      return null;
    };
    e.prototype._getRawIdxIdentity = function (e) {
      return e;
    };
    e.prototype._getRawIdx = function (e) {
      if (e < this._count && e >= 0) {
        return this._indices[e];
      } else {
        return -1;
      }
    };
    e.prototype._updateGetRawIdx = function () {
      this.getRawIndex = this._indices ? this._getRawIdx : this._getRawIdxIdentity;
    };
    e.internalField = function () {
      function e(e, t, n, r) {
        return FO(e[r], this._dimensions[r]);
      }
      WO = {
        arrayRows: e,
        objectRows: function (e, t, n, r) {
          return FO(e[t], this._dimensions[r]);
        },
        keyedColumns: e,
        original: function (e, t, n, r) {
          var i = e && (e.value == null ? e : e.value);
          return FO(i instanceof Array ? i[r] : i, this._dimensions[r]);
        },
        typedArray: function (e, t, n, r) {
          return e[r];
        }
      };
    }();
    return e;
  }();
  var XO = SC();
  var ZO = {
    float: `f`,
    int: `i`,
    ordinal: `o`,
    number: `n`,
    time: `t`
  };
  var QO = function () {
    function e(e) {
      this.dimensions = e.dimensions;
      this._dimOmitted = e.dimensionOmitted;
      this.source = e.source;
      this._fullDimCount = e.fullDimensionCount;
      this._updateDimOmitted(e.dimensionOmitted);
    }
    e.prototype.isDimensionOmitted = function () {
      return this._dimOmitted;
    };
    e.prototype._updateDimOmitted = function (e) {
      this._dimOmitted = e;
      if (e) {
        this._dimNameMap ||= tk(this.source);
      }
    };
    e.prototype.getSourceDimensionIndex = function (e) {
      return vg(this._dimNameMap.get(e), -1);
    };
    e.prototype.getSourceDimension = function (e) {
      var t = this.source.dimensionsDefine;
      if (t) {
        return t[e];
      }
    };
    e.prototype.makeStoreSchema = function () {
      for (var e = this._fullDimCount, t = lO(this.source), n = !nk(e), r = ``, i = [], a = 0, o = 0; a < e; a++) {
        var s = undefined;
        var c = undefined;
        var l = undefined;
        var u = this.dimensions[o];
        if (u && u.storeDimIndex === a) {
          s = t ? u.name : null;
          c = u.type;
          l = u.ordinalMeta;
          o++;
        } else {
          var d = this.getSourceDimension(a);
          if (d) {
            s = t ? d.name : null;
            c = d.type;
          }
        }
        i.push({
          property: s,
          type: c,
          ordinalMeta: l
        });
        if (t && s != null && (!u || !u.isCalculationCoord)) {
          r += n ? s.replace(/\`/g, "`1").replace(/\$/g, "`2") : s;
        }
        r += `$`;
        r += ZO[c] || `f`;
        if (l) {
          r += l.uid;
        }
        r += `$`;
      }
      var f = this.source;
      return {
        dimensions: i,
        hash: [f.seriesLayoutBy, f.startIndex, r].join(`$$`)
      };
    };
    e.prototype.makeOutputDimensionNames = function () {
      var e = [];
      for (var t = 0, n = 0; t < this._fullDimCount; t++) {
        var r = undefined;
        var i = this.dimensions[n];
        if (i && i.storeDimIndex === t) {
          if (!i.isCalculationCoord) {
            r = i.name;
          }
          n++;
        } else {
          var a = this.getSourceDimension(t);
          if (a) {
            r = a.name;
          }
        }
        e.push(r);
      }
      return e;
    };
    e.prototype.appendCalculationDimension = function (e) {
      this.dimensions.push(e);
      e.isCalculationCoord = true;
      this._fullDimCount++;
      this._updateDimOmitted(true);
    };
    return e;
  }();
  function $O(e) {
    return e instanceof QO;
  }
  function ek(e) {
    var t = Z();
    for (var n = 0; n < (e || []).length; n++) {
      var r = e[n];
      var i = X(r) ? r.name : r;
      if (i != null && t.get(i) == null) {
        t.set(i, n);
      }
    }
    return t;
  }
  function tk(e) {
    var t = XO(e);
    return t.dimNameMap ||= ek(e.dimensionsDefine);
  }
  function nk(e) {
    return e > 30;
  }
  var rk = X;
  var ik = tg;
  var ak = typeof Int32Array > `u` ? Array : Int32Array;
  var ok = `e\0\0`;
  var sk = -1;
  var ck = [`hasItemOption`, `_nameList`, `_idList`, `_invertedIndicesMap`, `_dimSummary`, `userOutput`, `_rawData`, `_dimValueGetter`, `_nameDimIdx`, `_idDimIdx`, `_nameRepeatCount`];
  var lk = [`_approximateExtent`];
  var uk;
  var dk;
  var fk;
  var pk;
  var mk;
  var hk;
  var gk;
  var _k = function () {
    function e(e, t) {
      this.type = `list`;
      this._dimOmitted = false;
      this._nameList = [];
      this._idList = [];
      this._visual = {};
      this._layout = {};
      this._itemVisuals = [];
      this._itemLayouts = [];
      this._graphicEls = [];
      this._approximateExtent = {};
      this._calculationInfo = {};
      this.hasItemOption = false;
      this.TRANSFERABLE_METHODS = [`cloneShallow`, `downSample`, `minmaxDownSample`, `lttbDownSample`, `map`];
      this.CHANGABLE_METHODS = [`filterSelf`, `selectRange`];
      this.DOWNSAMPLE_METHODS = [`downSample`, `minmaxDownSample`, `lttbDownSample`];
      var n;
      var r = false;
      if ($O(e)) {
        n = e.dimensions;
        this._dimOmitted = e.isDimensionOmitted();
        this._schema = e;
      } else {
        r = true;
        n = e;
      }
      n ||= [`x`, `y`];
      var i = {};
      var a = [];
      var o = {};
      var s = false;
      var c = {};
      for (var l = 0; l < n.length; l++) {
        var u = n[l];
        var d = Y(u) ? new PO({
          name: u
        }) : u instanceof PO ? u : new PO(u);
        var f = d.name;
        d.type = d.type || `float`;
        if (!d.coordDim) {
          d.coordDim = f;
          d.coordDimIndex = 0;
        }
        var p = d.otherDims = d.otherDims || {};
        a.push(f);
        i[f] = d;
        if (c[f] != null) {
          s = true;
        }
        if (d.createInvertedIndices) {
          o[f] = [];
        }
        var m = l;
        if (ug(d.storeDimIndex)) {
          m = d.storeDimIndex;
        }
        if (p.itemName === 0) {
          this._nameDimIdx = m;
        }
        if (p.itemId === 0) {
          this._idDimIdx = m;
        }
        if (r) {
          d.storeDimIndex = l;
        }
      }
      this.dimensions = a;
      this._dimInfos = i;
      this._initGetDimensionInfo(s);
      this.hostModel = t;
      this._invertedIndicesMap = o;
      if (this._dimOmitted) {
        var h = this._dimIdxToName = Z();
        q(a, function (e) {
          h.set(i[e].storeDimIndex, e);
        });
      }
    }
    e.prototype.getDimension = function (e) {
      var t = this._recognizeDimIndex(e);
      if (t == null) {
        return e;
      }
      t = e;
      if (!this._dimOmitted) {
        return this.dimensions[t];
      }
      var n = this._dimIdxToName.get(t);
      if (n != null) {
        return n;
      }
      var r = this._schema.getSourceDimension(t);
      if (r) {
        return r.name;
      }
    };
    e.prototype.getDimensionIndex = function (e) {
      var t = this._recognizeDimIndex(e);
      if (t != null) {
        return t;
      }
      if (e == null) {
        return -1;
      }
      var n = this._getDimInfo(e);
      if (n) {
        return n.storeDimIndex;
      } else if (this._dimOmitted) {
        return this._schema.getSourceDimensionIndex(e);
      } else {
        return -1;
      }
    };
    e.prototype._recognizeDimIndex = function (e) {
      if (ug(e) || e != null && !isNaN(e) && !this._getDimInfo(e) && (!this._dimOmitted || this._schema.getSourceDimensionIndex(e) < 0)) {
        return +e;
      }
    };
    e.prototype._getStoreDimIndex = function (e) {
      return this.getDimensionIndex(e);
    };
    e.prototype.getDimensionInfo = function (e) {
      return this._getDimInfo(this.getDimension(e));
    };
    e.prototype._initGetDimensionInfo = function (e) {
      var t = this._dimInfos;
      this._getDimInfo = e ? function (e) {
        if (t.hasOwnProperty(e)) {
          return t[e];
        } else {
          return undefined;
        }
      } : function (e) {
        return t[e];
      };
    };
    e.prototype.getDimensionsOnCoord = function () {
      return this._dimSummary.dataDimsOnCoord.slice();
    };
    e.prototype.mapDimension = function (e, t) {
      var n = this._dimSummary;
      if (t == null) {
        return n.encodeFirstDimNotExtra[e];
      }
      var r = n.encode[e];
      if (r) {
        return r[t];
      } else {
        return null;
      }
    };
    e.prototype.mapDimensionsAll = function (e) {
      return (this._dimSummary.encode[e] || []).slice();
    };
    e.prototype.getStore = function () {
      return this._store;
    };
    e.prototype.initData = function (e, t, n) {
      var r = this;
      var i;
      if (e instanceof YO) {
        i = e;
      }
      if (!i) {
        var a = this.dimensions;
        var o = eO(e) || eg(e) ? new gO(e, a.length) : e;
        i = new YO();
        var s = ik(a, function (e) {
          return {
            type: r._dimInfos[e].type,
            property: e
          };
        });
        i.initData(o, s, n);
      }
      this._store = i;
      this._nameList = (t || []).slice();
      this._idList = [];
      this._nameRepeatCount = {};
      this._doInit(0, i.count());
      this._dimSummary = AO(this, this._schema);
      this.userOutput = this._dimSummary.userOutput;
    };
    e.prototype.appendData = function (e) {
      var t = this._store.appendData(e);
      this._doInit(t[0], t[1]);
    };
    e.prototype.appendValues = function (e, t) {
      var n = this._store.appendValues(e, t && t.length);
      var r = n.start;
      var i = n.end;
      var a = this._shouldMakeIdFromName();
      this._updateOrdinalMeta();
      if (t) {
        for (var o = r; o < i; o++) {
          var s = o - r;
          this._nameList[o] = t[s];
          if (a) {
            gk(this, o);
          }
        }
      }
    };
    e.prototype._updateOrdinalMeta = function () {
      var e = this._store;
      for (var t = this.dimensions, n = 0; n < t.length; n++) {
        var r = this._dimInfos[t[n]];
        if (r.ordinalMeta) {
          e.collectOrdinalMeta(r.storeDimIndex, r.ordinalMeta);
        }
      }
    };
    e.prototype._shouldMakeIdFromName = function () {
      var e = this._store.getProvider();
      return this._idDimIdx == null && e.getSource().sourceFormat !== `typedArray` && !e.fillStorage;
    };
    e.prototype._doInit = function (e, t) {
      if (!(e >= t)) {
        var n = this._store.getProvider();
        this._updateOrdinalMeta();
        var r = this._nameList;
        var i = this._idList;
        if (n.getSource().sourceFormat === `original` && !n.pure) {
          var a = [];
          for (var o = e; o < t; o++) {
            var s = n.getItem(o, a);
            if (!this.hasItemOption && oC(s)) {
              this.hasItemOption = true;
            }
            if (s) {
              var c = s.name;
              if (r[o] == null && c != null) {
                r[o] = gC(c, null);
              }
              var l = s.id;
              if (i[o] == null && l != null) {
                i[o] = gC(l, null);
              }
            }
          }
        }
        if (this._shouldMakeIdFromName()) {
          for (var o = e; o < t; o++) {
            gk(this, o);
          }
        }
        uk(this);
      }
    };
    e.prototype.getApproximateExtent = function (e) {
      return this._approximateExtent[e] || this._store.getDataExtent(this._getStoreDimIndex(e));
    };
    e.prototype.setApproximateExtent = function (e, t) {
      t = this.getDimension(t);
      this._approximateExtent[t] = e.slice();
    };
    e.prototype.getCalculationInfo = function (e) {
      return this._calculationInfo[e];
    };
    e.prototype.setCalculationInfo = function (e, t) {
      if (rk(e)) {
        K(this._calculationInfo, e);
      } else {
        this._calculationInfo[e] = t;
      }
    };
    e.prototype.getName = function (e) {
      var t = this.getRawIndex(e);
      var n = this._nameList[t];
      if (n == null && this._nameDimIdx != null) {
        n = fk(this, this._nameDimIdx, t);
      }
      n ??= ``;
      return n;
    };
    e.prototype._getCategory = function (e, t) {
      var n = this._store.get(e, t);
      var r = this._store.getOrdinalMeta(e);
      if (r) {
        return r.categories[n];
      } else {
        return n;
      }
    };
    e.prototype.getId = function (e) {
      return dk(this, this.getRawIndex(e));
    };
    e.prototype.count = function () {
      return this._store.count();
    };
    e.prototype.get = function (e, t) {
      var n = this._store;
      var r = this._dimInfos[e];
      if (r) {
        return n.get(r.storeDimIndex, t);
      }
    };
    e.prototype.getByRawIndex = function (e, t) {
      var n = this._store;
      var r = this._dimInfos[e];
      if (r) {
        return n.getByRawIndex(r.storeDimIndex, t);
      }
    };
    e.prototype.getIndices = function () {
      return this._store.getIndices();
    };
    e.prototype.getDataExtent = function (e) {
      return this._store.getDataExtent(this._getStoreDimIndex(e));
    };
    e.prototype.getSum = function (e) {
      return this._store.getSum(this._getStoreDimIndex(e));
    };
    e.prototype.getMedian = function (e) {
      return this._store.getMedian(this._getStoreDimIndex(e));
    };
    e.prototype.getValues = function (e, t) {
      var n = this;
      var r = this._store;
      if (J(e)) {
        return r.getValues(ik(e, function (e) {
          return n._getStoreDimIndex(e);
        }), t);
      } else {
        return r.getValues(e);
      }
    };
    e.prototype.hasValue = function (e) {
      var t = this._dimSummary.dataDimIndicesOnCoord;
      for (var n = 0, r = t.length; n < r; n++) {
        if (isNaN(this._store.get(t[n], e))) {
          return false;
        }
      }
      return true;
    };
    e.prototype.indexOfName = function (e) {
      for (var t = 0, n = this._store.count(); t < n; t++) {
        if (this.getName(t) === e) {
          return t;
        }
      }
      return -1;
    };
    e.prototype.getRawIndex = function (e) {
      return this._store.getRawIndex(e);
    };
    e.prototype.indexOfRawIndex = function (e) {
      return this._store.indexOfRawIndex(e);
    };
    e.prototype.rawIndexOf = function (e, t) {
      var n = e && this._invertedIndicesMap[e];
      var r = n && n[t];
      if (r == null || isNaN(r)) {
        return sk;
      } else {
        return r;
      }
    };
    e.prototype.each = function (e, t, n) {
      if (cg(e)) {
        n = t;
        t = e;
        e = [];
      }
      var r = n || this;
      var i = ik(pk(e), this._getStoreDimIndex, this);
      this._store.each(i, r ? og(t, r) : t);
    };
    e.prototype.filterSelf = function (e, t, n) {
      if (cg(e)) {
        n = t;
        t = e;
        e = [];
      }
      var r = n || this;
      var i = ik(pk(e), this._getStoreDimIndex, this);
      this._store = this._store.filter(i, r ? og(t, r) : t);
      return this;
    };
    e.prototype.selectRange = function (e) {
      var t = this;
      var n = {};
      var r = ig(e);
      var i = [];
      q(r, function (r) {
        var a = t._getStoreDimIndex(r);
        n[a] = e[r];
        i.push(a);
      });
      this._store = this._store.selectRange(n);
      return this;
    };
    e.prototype.mapArray = function (e, t, n) {
      if (cg(e)) {
        n = t;
        t = e;
        e = [];
      }
      n ||= this;
      var r = [];
      this.each(e, function () {
        r.push(t && t.apply(this, arguments));
      }, n);
      return r;
    };
    e.prototype.map = function (e, t, n, r) {
      var i = n || r || this;
      var a = ik(pk(e), this._getStoreDimIndex, this);
      var o = hk(this);
      o._store = this._store.map(a, i ? og(t, i) : t);
      return o;
    };
    e.prototype.modify = function (e, t, n, r) {
      var i = n || r || this;
      var a = ik(pk(e), this._getStoreDimIndex, this);
      this._store.modify(a, i ? og(t, i) : t);
    };
    e.prototype.downSample = function (e, t, n, r) {
      var i = hk(this);
      i._store = this._store.downSample(this._getStoreDimIndex(e), t, n, r);
      return i;
    };
    e.prototype.minmaxDownSample = function (e, t) {
      var n = hk(this);
      n._store = this._store.minmaxDownSample(this._getStoreDimIndex(e), t);
      return n;
    };
    e.prototype.lttbDownSample = function (e, t) {
      var n = hk(this);
      n._store = this._store.lttbDownSample(this._getStoreDimIndex(e), t);
      return n;
    };
    e.prototype.getRawDataItem = function (e) {
      return this._store.getRawDataItem(e);
    };
    e.prototype.getItemModel = function (e) {
      var t = this.hostModel;
      return new MD(this.getRawDataItem(e), t, t && t.ecModel);
    };
    e.prototype.diff = function (e) {
      var t = this;
      return new FD(e ? e.getStore().getIndices() : [], this.getStore().getIndices(), function (t) {
        return dk(e, t);
      }, function (e) {
        return dk(t, e);
      });
    };
    e.prototype.getVisual = function (e) {
      var t = this._visual;
      return t && t[e];
    };
    e.prototype.setVisual = function (e, t) {
      this._visual = this._visual || {};
      if (rk(e)) {
        K(this._visual, e);
      } else {
        this._visual[e] = t;
      }
    };
    e.prototype.getItemVisual = function (e, t) {
      var n = this._itemVisuals[e];
      return (n && n[t]) ?? this.getVisual(t);
    };
    e.prototype.hasItemVisual = function () {
      return this._itemVisuals.length > 0;
    };
    e.prototype.ensureUniqueItemVisual = function (e, t) {
      var n = this._itemVisuals;
      var r = n[e];
      r ||= n[e] = {};
      var i = r[t];
      i ?? (i = this.getVisual(t), J(i) ? i = i.slice() : rk(i) && (i = K({}, i)), r[t] = i);
      return i;
    };
    e.prototype.setItemVisual = function (e, t, n) {
      var r = this._itemVisuals[e] || {};
      this._itemVisuals[e] = r;
      if (rk(t)) {
        K(r, t);
      } else {
        r[t] = n;
      }
    };
    e.prototype.clearAllVisual = function () {
      this._visual = {};
      this._itemVisuals = [];
    };
    e.prototype.setLayout = function (e, t) {
      if (rk(e)) {
        K(this._layout, e);
      } else {
        this._layout[e] = t;
      }
    };
    e.prototype.getLayout = function (e) {
      return this._layout[e];
    };
    e.prototype.getItemLayout = function (e) {
      return this._itemLayouts[e];
    };
    e.prototype.setItemLayout = function (e, t, n) {
      this._itemLayouts[e] = n ? K(this._itemLayouts[e] || {}, t) : t;
    };
    e.prototype.clearItemLayouts = function () {
      this._itemLayouts.length = 0;
    };
    e.prototype.setItemGraphicEl = function (e, t) {
      MC(this.hostModel && this.hostModel.seriesIndex, this.dataType, e, t);
      this._graphicEls[e] = t;
    };
    e.prototype.getItemGraphicEl = function (e) {
      return this._graphicEls[e];
    };
    e.prototype.eachItemGraphicEl = function (e, t) {
      q(this._graphicEls, function (n, r) {
        if (n && e) {
          e.call(t, n, r);
        }
      });
    };
    e.prototype.cloneShallow = function (t) {
      t ||= new e(this._schema ? this._schema : ik(this.dimensions, this._getDimInfo, this), this.hostModel);
      mk(t, this);
      t._store = this._store;
      return t;
    };
    e.prototype.wrapMethod = function (e, t) {
      var n = this[e];
      if (cg(n)) {
        this.__wrappedMethods = this.__wrappedMethods || [];
        this.__wrappedMethods.push(e);
        this[e] = function () {
          var e = n.apply(this, arguments);
          return t.apply(this, [e].concat(bg(arguments)));
        };
      }
    };
    e.internalField = function () {
      uk = function (e) {
        var t = e._invertedIndicesMap;
        q(t, function (n, r) {
          var i = e._dimInfos[r];
          var a = i.ordinalMeta;
          var o = e._store;
          if (a) {
            n = t[r] = new ak(a.categories.length);
            for (var s = 0; s < n.length; s++) {
              n[s] = sk;
            }
            for (var s = 0; s < o.count(); s++) {
              n[o.get(i.storeDimIndex, s)] = s;
            }
          }
        });
      };
      fk = function (e, t, n) {
        return gC(e._getCategory(t, n), null);
      };
      dk = function (e, t) {
        var n = e._idList[t];
        if (n == null && e._idDimIdx != null) {
          n = fk(e, e._idDimIdx, t);
        }
        n ??= ok + t;
        return n;
      };
      pk = function (e) {
        if (!J(e)) {
          e = e == null ? [] : [e];
        }
        return e;
      };
      hk = function (t) {
        var n = new e(t._schema ? t._schema : ik(t.dimensions, t._getDimInfo, t), t.hostModel);
        mk(n, t);
        return n;
      };
      mk = function (e, t) {
        q(ck.concat(t.__wrappedMethods || []), function (n) {
          if (t.hasOwnProperty(n)) {
            e[n] = t[n];
          }
        });
        e.__wrappedMethods = t.__wrappedMethods;
        q(lk, function (n) {
          e[n] = qh(t[n]);
        });
        e._calculationInfo = K({}, t._calculationInfo);
      };
      gk = function (e, t) {
        var n = e._nameList;
        var r = e._idList;
        var i = e._nameDimIdx;
        var a = e._idDimIdx;
        var o = n[t];
        var s = r[t];
        if (o == null && i != null) {
          n[t] = o = fk(e, i, t);
        }
        if (s == null && a != null) {
          r[t] = s = fk(e, a, t);
        }
        if (s == null && o != null) {
          var c = e._nameRepeatCount;
          var l = c[o] = (c[o] || 0) + 1;
          s = o;
          if (l > 1) {
            s += `__ec__${l}`;
          }
          r[t] = s;
        }
      };
    }();
    return e;
  }();
  function vk(e, t) {
    if (!eO(e)) {
      e = nO(e);
    }
    t ||= {};
    var n = t.coordDimensions || [];
    var r = t.dimensionsDefine || e.dimensionsDefine || [];
    var i = Z();
    var a = [];
    var o = bk(e, n, r, t.dimensionsCount);
    var s = t.canOmitUnusedDimensions && nk(o);
    var c = r === e.dimensionsDefine;
    var l = c ? tk(e) : ek(r);
    var u = t.encodeDefine;
    if (!u && t.encodeDefaulter) {
      u = t.encodeDefaulter(e, o);
    }
    var d = Z(u);
    for (var f = new VO(o), p = 0; p < f.length; p++) {
      f[p] = -1;
    }
    function m(e) {
      var t = f[e];
      if (t < 0) {
        var n = r[e];
        var i = X(n) ? n : {
          name: n
        };
        var o = new PO();
        var s = i.name;
        if (s != null && l.get(s) != null) {
          o.name = o.displayName = s;
        }
        if (i.type != null) {
          o.type = i.type;
        }
        if (i.displayName != null) {
          o.displayName = i.displayName;
        }
        f[e] = a.length;
        o.storeDimIndex = e;
        a.push(o);
        return o;
      }
      return a[t];
    }
    if (!s) {
      for (var p = 0; p < o; p++) {
        m(p);
      }
    }
    d.each(function (e, t) {
      var n = nC(e).slice();
      if (n.length === 1 && !Y(n[0]) && n[0] < 0) {
        d.set(t, false);
        return;
      }
      var r = d.set(t, []);
      q(n, function (e, n) {
        var i = Y(e) ? l.get(e) : e;
        if (i != null && i < o) {
          r[n] = i;
          g(m(i), t, n);
        }
      });
    });
    var h = 0;
    q(n, function (e) {
      var t;
      var n;
      var r;
      var i;
      if (Y(e)) {
        t = e;
        i = {};
      } else {
        i = e;
        t = i.name;
        var a = i.ordinalMeta;
        i.ordinalMeta = null;
        i = K({}, i);
        i.ordinalMeta = a;
        n = i.dimsDef;
        r = i.otherDims;
        i.name = i.coordDim = i.coordDimIndex = i.dimsDef = i.otherDims = null;
      }
      var s = d.get(t);
      if (s !== false) {
        s = nC(s);
        if (!s.length) {
          for (var l = 0; l < (n && n.length || 1); l++) {
            while (h < o && m(h).coordDim != null) {
              h++;
            }
            if (h < o) {
              s.push(h++);
            }
          }
        }
        q(s, function (e, a) {
          var o = m(e);
          if (c && i.type != null) {
            o.type = i.type;
          }
          g(Xh(o, i), t, a);
          if (o.name == null && n) {
            var s = n[a];
            if (!X(s)) {
              s = {
                name: s
              };
            }
            o.name = o.displayName = s.name;
            o.defaultTooltip = s.defaultTooltip;
          }
          if (r) {
            Xh(o.otherDims, r);
          }
        });
      }
    });
    function g(e, t, n) {
      if (ID.get(t) == null) {
        e.coordDim = t;
        e.coordDimIndex = n;
        i.set(t, true);
      } else {
        e.otherDims[t] = n;
      }
    }
    var _ = t.generateCoord;
    var v = t.generateCoordCount;
    var y = v != null;
    v = _ ? v || 1 : 0;
    var b = _ || `value`;
    function x(e) {
      e.name ??= e.coordDim;
    }
    if (s) {
      q(a, function (e) {
        x(e);
      });
      a.sort(function (e, t) {
        return e.storeDimIndex - t.storeDimIndex;
      });
    } else {
      for (var S = 0; S < o; S++) {
        var C = m(S);
        C.coordDim ?? (C.coordDim = xk(b, i, y), C.coordDimIndex = 0, (!_ || v <= 0) && (C.isExtraCoord = true), v--);
        x(C);
        if (C.type == null && (ZD(e, S) === WD.Must || C.isExtraCoord && (C.otherDims.itemName != null || C.otherDims.seriesName != null))) {
          C.type = `ordinal`;
        }
      }
    }
    yk(a);
    return new QO({
      source: e,
      dimensions: a,
      fullDimensionCount: o,
      dimensionOmitted: s
    });
  }
  function yk(e) {
    var t = Z();
    for (var n = 0; n < e.length; n++) {
      var r = e[n];
      var i = r.name;
      var a = t.get(i) || 0;
      if (a > 0) {
        r.name = i + (a - 1);
      }
      a++;
      t.set(i, a);
    }
  }
  function bk(e, t, n, r) {
    var i = Math.max(e.dimensionsDetectedCount || 1, t.length, n.length, r || 0);
    q(t, function (e) {
      var t;
      if (X(e) && (t = e.dimsDef)) {
        i = Math.max(i, t.length);
      }
    });
    return i;
  }
  function xk(e, t, n) {
    if (n || t.hasKey(e)) {
      for (var r = 0; t.hasKey(e + r);) {
        r++;
      }
      e += r;
    }
    t.set(e, true);
    return e;
  }
  var Sk = {};
  var Ck = {};
  var wk = function () {
    function e() {
      this._normalMasterList = [];
      this._nonSeriesBoxMasterList = [];
    }
    e.prototype.create = function (e, t) {
      this._nonSeriesBoxMasterList = n(Sk, true);
      this._normalMasterList = n(Ck, false);
      function n(n, r) {
        var i = [];
        q(n, function (n, r) {
          var a = n.create(e, t);
          i = i.concat(a || []);
        });
        return i;
      }
    };
    e.prototype.update = function (e, t) {
      q(this._normalMasterList, function (n) {
        if (n.update) {
          n.update(e, t);
        }
      });
    };
    e.prototype.getCoordinateSystems = function () {
      return this._normalMasterList.concat(this._nonSeriesBoxMasterList);
    };
    e.register = function (e, t) {
      if (e === `matrix` || e === `calendar`) {
        Sk[e] = t;
        return;
      }
      Ck[e] = t;
    };
    e.get = function (e) {
      return Ck[e] || Sk[e];
    };
    return e;
  }();
  function Tk(e) {
    return !!Sk[e];
  }
  var Ek = {
    coord: 1,
    coord2: 2
  };
  var Dk = Z();
  function Ok(e) {
    var t = e.getShallow(`coord`, true);
    var n = Ek.coord;
    if (t == null) {
      var r = Dk.get(e.type);
      if (r && r.getCoord2) {
        n = Ek.coord2;
        t = r.getCoord2(e);
      }
    }
    return {
      coord: t,
      from: n
    };
  }
  var kk = {
    none: 0,
    dataCoordSys: 1,
    boxCoordSys: 2
  };
  function Ak(e, t) {
    var n = e.getShallow(`coordinateSystem`);
    var r = e.getShallow(`coordinateSystemUsage`, true);
    var i = kk.none;
    if (n) {
      var a = e.mainType === `series`;
      r ??= a ? `data` : `box`;
      if (r === `data`) {
        i = kk.dataCoordSys;
        if (!a) {
          i = kk.none;
        }
      } else if (r === `box`) {
        i = kk.boxCoordSys;
        if (!a && !Tk(n)) {
          i = kk.none;
        }
      }
    }
    return {
      coordSysType: n,
      kind: i
    };
  }
  function jk(e) {
    var t = e.targetModel;
    var n = e.coordSysType;
    var r = e.coordSysProvider;
    var i = e.isDefaultDataCoordSys;
    e.allowNotFound;
    var a = Ak(t, true);
    var o = a.kind;
    var s = a.coordSysType;
    if (i && o !== kk.dataCoordSys) {
      o = kk.dataCoordSys;
      s = n;
    }
    if (o === kk.none || s !== n) {
      return false;
    }
    var c = r(n, t);
    if (c) {
      if (o === kk.dataCoordSys) {
        t.coordinateSystem = c;
      } else {
        t.boxCoordinateSystem = c;
      }
      return true;
    } else {
      return false;
    }
  }
  var Mk = function () {
    function e(e) {
      this.coordSysDims = [];
      this.axisMap = Z();
      this.categoryAxisMap = Z();
      this.coordSysName = e;
    }
    return e;
  }();
  function Nk(e) {
    var t = e.get(`coordinateSystem`);
    var n = new Mk(t);
    var r = Pk[t];
    if (r) {
      r(e, n, n.axisMap, n.categoryAxisMap);
      return n;
    }
  }
  var Pk = {
    cartesian2d: function (e, t, n, r) {
      var i = e.getReferringComponents(`xAxis`, EC).models[0];
      var a = e.getReferringComponents(`yAxis`, EC).models[0];
      t.coordSysDims = [`x`, `y`];
      n.set(`x`, i);
      n.set(`y`, a);
      if (Fk(i)) {
        r.set(`x`, i);
        t.firstCategoryDimIndex = 0;
      }
      if (Fk(a)) {
        r.set(`y`, a);
        t.firstCategoryDimIndex ??= 1;
      }
    },
    singleAxis: function (e, t, n, r) {
      var i = e.getReferringComponents(`singleAxis`, EC).models[0];
      t.coordSysDims = [`single`];
      n.set(`single`, i);
      if (Fk(i)) {
        r.set(`single`, i);
        t.firstCategoryDimIndex = 0;
      }
    },
    polar: function (e, t, n, r) {
      var i = e.getReferringComponents(`polar`, EC).models[0];
      var a = i.findAxisModel(`radiusAxis`);
      var o = i.findAxisModel(`angleAxis`);
      t.coordSysDims = [`radius`, `angle`];
      n.set(`radius`, a);
      n.set(`angle`, o);
      if (Fk(a)) {
        r.set(`radius`, a);
        t.firstCategoryDimIndex = 0;
      }
      if (Fk(o)) {
        r.set(`angle`, o);
        t.firstCategoryDimIndex ??= 1;
      }
    },
    geo: function (e, t, n, r) {
      t.coordSysDims = [`lng`, `lat`];
    },
    parallel: function (e, t, n, r) {
      var i = e.ecModel;
      var a = i.getComponent(`parallel`, e.get(`parallelIndex`));
      var o = t.coordSysDims = a.dimensions.slice();
      q(a.parallelAxisIndex, function (e, a) {
        var s = i.getComponent(`parallelAxis`, e);
        var c = o[a];
        n.set(c, s);
        if (Fk(s)) {
          r.set(c, s);
          t.firstCategoryDimIndex ??= a;
        }
      });
    },
    matrix: function (e, t, n, r) {
      var i = e.getReferringComponents(`matrix`, EC).models[0];
      t.coordSysDims = [`x`, `y`];
      var a = i.getDimensionModel(`x`);
      var o = i.getDimensionModel(`y`);
      n.set(`x`, a);
      n.set(`y`, o);
      r.set(`x`, a);
      r.set(`y`, o);
    }
  };
  function Fk(e) {
    return e.get(`type`) === `category`;
  }
  function Ik(e, t, n) {
    n ||= {};
    var r = n.byIndex;
    var i = n.stackedCoordDimension;
    var a;
    var o;
    var s;
    if (Lk(t)) {
      a = t;
    } else {
      o = t.schema;
      a = o.dimensions;
      s = t.store;
    }
    var c = !!e && !!e.get(`stack`);
    var l;
    var u;
    var d;
    var f;
    q(a, function (e, t) {
      if (Y(e)) {
        a[t] = e = {
          name: e
        };
      }
      if (c && !e.isExtraCoord) {
        if (!r && !l && e.ordinalMeta) {
          l = e;
        }
        if (!u && e.type !== `ordinal` && e.type !== `time` && (!i || i === e.coordDim)) {
          u = e;
        }
      }
    });
    if (u && !r && !l) {
      r = true;
    }
    if (u) {
      d = `__\0ecstackresult_${e.id}`;
      f = `__\0ecstackedover_${e.id}`;
      if (l) {
        l.createInvertedIndices = true;
      }
      var p = u.coordDim;
      var m = u.type;
      var h = 0;
      q(a, function (e) {
        if (e.coordDim === p) {
          h++;
        }
      });
      var g = {
        name: d,
        coordDim: p,
        coordDimIndex: h,
        type: m,
        isExtraCoord: true,
        isCalculationCoord: true,
        storeDimIndex: a.length
      };
      var _ = {
        name: f,
        coordDim: f,
        coordDimIndex: h + 1,
        type: m,
        isExtraCoord: true,
        isCalculationCoord: true,
        storeDimIndex: a.length + 1
      };
      if (o) {
        if (s) {
          g.storeDimIndex = s.ensureCalculationDimension(f, m);
          _.storeDimIndex = s.ensureCalculationDimension(d, m);
        }
        o.appendCalculationDimension(g);
        o.appendCalculationDimension(_);
      } else {
        a.push(g);
        a.push(_);
      }
    }
    return {
      stackedDimension: u && u.name,
      stackedByDimension: l && l.name,
      isStackedByIndex: r,
      stackedOverDimension: f,
      stackResultDimension: d
    };
  }
  function Lk(e) {
    return !$O(e.schema);
  }
  function Rk(e, t) {
    return !!t && t === e.getCalculationInfo(`stackedDimension`);
  }
  function zk(e, t) {
    var n = e.get(`coordinateSystem`);
    var r = wk.get(n);
    var i;
    if (t && t.coordSysDims) {
      i = tg(t.coordSysDims, function (e) {
        var n = {
          name: e
        };
        var r = t.axisMap.get(e);
        if (r) {
          n.type = MO(r.get(`type`));
        }
        return n;
      });
    }
    i ||= r && (r.getDimensionsInfo ? r.getDimensionsInfo() : r.dimensions.slice()) || [`x`, `y`];
    return i;
  }
  function Bk(e, t, n) {
    var r;
    var i;
    if (n) {
      q(e, function (e, a) {
        var o = e.coordDim;
        var s = n.categoryAxisMap.get(o);
        if (s) {
          r ??= a;
          e.ordinalMeta = s.getOrdinalMeta();
          if (t) {
            e.createInvertedIndices = true;
          }
        }
        if (e.otherDims.itemName != null) {
          i = true;
        }
      });
    }
    if (!i && r != null) {
      e[r].otherDims.itemName = 0;
    }
    return r;
  }
  function Vk(e, t, n) {
    n ||= {};
    var r = t.getSourceManager();
    var i;
    var a = false;
    if (e) {
      a = true;
      i = nO(e);
    } else {
      i = r.getSource();
      a = i.sourceFormat === LD;
    }
    var o = Nk(t);
    var s = zk(t, o);
    var c = n.useEncodeDefaulter;
    var l = cg(c) ? c : c ? sg(qD, s, t) : null;
    var u = {
      coordDimensions: s,
      generateCoord: n.generateCoord,
      encodeDefine: t.getEncode(),
      encodeDefaulter: l,
      canOmitUnusedDimensions: !a
    };
    var d = vk(i, u);
    var f = Bk(d.dimensions, n.createInvertedIndices, o);
    var p = a ? null : r.getSharedDataStore(d);
    var m = Ik(t, {
      schema: d,
      store: p
    });
    var h = new _k(d, t);
    h.setCalculationInfo(m);
    var g = f != null && Hk(i) ? function (e, t, n, r) {
      if (r === f) {
        return n;
      } else {
        return this.defaultDimValueGetter(e, t, n, r);
      }
    } : null;
    h.hasItemOption = false;
    h.initData(a ? i : p, null, g);
    return h;
  }
  function Hk(e) {
    if (e.sourceFormat === `original`) {
      return !J(aC(Uk(e.data || [])));
    }
  }
  function Uk(e) {
    for (var t = 0; t < e.length && e[t] == null;) {
      t++;
    }
    return e[t];
  }
  var Wk = Math.round(Math.random() * 10);
  function Gk(e) {
    return [e || ``, Wk++].join(`_`);
  }
  function Kk(e) {
    var t = {};
    e.registerSubTypeDefaulter = function (e, n) {
      var r = Ug(e);
      t[r.main] = n;
    };
    e.determineSubType = function (n, r) {
      var i = r.type;
      if (!i) {
        var a = Ug(n).main;
        if (e.hasSubTypes(n) && t[a]) {
          i = t[a](r);
        }
      }
      return i;
    };
  }
  function qk(e, t) {
    e.topologicalTravel = function (e, t, r, i) {
      if (!e.length) {
        return;
      }
      var a = n(t);
      var o = a.graph;
      var s = a.noEntryList;
      var c = {};
      for (q(e, function (e) {
        c[e] = true;
      }); s.length;) {
        var l = s.pop();
        var u = o[l];
        var d = !!c[l];
        if (d) {
          r.call(i, l, u.originalDeps.slice());
          delete c[l];
        }
        q(u.successor, d ? p : f);
      }
      q(c, function () {
        throw Error(``);
      });
      function f(e) {
        o[e].entryCount--;
        if (o[e].entryCount === 0) {
          s.push(e);
        }
      }
      function p(e) {
        c[e] = true;
        f(e);
      }
    };
    function n(e) {
      var n = {};
      var a = [];
      q(e, function (o) {
        var s = r(n, o);
        var c = i(s.originalDeps = t(o), e);
        s.entryCount = c.length;
        if (s.entryCount === 0) {
          a.push(o);
        }
        q(c, function (e) {
          if (Zh(s.predecessor, e) < 0) {
            s.predecessor.push(e);
          }
          var t = r(n, e);
          if (Zh(t.successor, e) < 0) {
            t.successor.push(o);
          }
        });
      });
      return {
        graph: n,
        noEntryList: a
      };
    }
    function r(e, t) {
      e[t] ||= {
        predecessor: [],
        successor: []
      };
      return e[t];
    }
    function i(e, t) {
      var n = [];
      q(e, function (e) {
        if (Zh(t, e) >= 0) {
          n.push(e);
        }
      });
      return n;
    }
  }
  var Jk = Math.log(2);
  function Yk(e, t, n, r, i, a) {
    var o = `${r}-${i}`;
    var s = e.length;
    if (a.hasOwnProperty(o)) {
      return a[o];
    }
    if (t === 1) {
      var c = Math.round(Math.log((1 << s) - 1 & ~i) / Jk);
      return e[n][c];
    }
    var l = r | 1 << n;
    for (var u = n + 1; r & 1 << u;) {
      u++;
    }
    var d = 0;
    for (var f = 0, p = 0; f < s; f++) {
      var m = 1 << f;
      if (!(m & i)) {
        d += (p % 2 ? -1 : 1) * e[n][f] * Yk(e, t - 1, u, l, i | m, a);
        p++;
      }
    }
    a[o] = d;
    return d;
  }
  function Xk(e, t) {
    var n = [[e[0], e[1], 1, 0, 0, 0, -t[0] * e[0], -t[0] * e[1]], [0, 0, 0, e[0], e[1], 1, -t[1] * e[0], -t[1] * e[1]], [e[2], e[3], 1, 0, 0, 0, -t[2] * e[2], -t[2] * e[3]], [0, 0, 0, e[2], e[3], 1, -t[3] * e[2], -t[3] * e[3]], [e[4], e[5], 1, 0, 0, 0, -t[4] * e[4], -t[4] * e[5]], [0, 0, 0, e[4], e[5], 1, -t[5] * e[4], -t[5] * e[5]], [e[6], e[7], 1, 0, 0, 0, -t[6] * e[6], -t[6] * e[7]], [0, 0, 0, e[6], e[7], 1, -t[7] * e[6], -t[7] * e[7]]];
    var r = {};
    var i = Yk(n, 8, 0, 0, 0, r);
    if (i !== 0) {
      var a = [];
      for (var o = 0; o < 8; o++) {
        for (var s = 0; s < 8; s++) {
          a[s] ??= 0;
          a[s] += ((o + s) % 2 ? -1 : 1) * Yk(n, 7, +(o === 0), 1 << o, 1 << s, r) / i * t[o];
        }
      }
      return function (e, t, n) {
        var r = t * a[6] + n * a[7] + 1;
        e[0] = (t * a[0] + n * a[1] + a[2]) / r;
        e[1] = (t * a[3] + n * a[4] + a[5]) / r;
      };
    }
  }
  var Zk = `___zrEVENTSAVED`;
  var Qk = [];
  function $k(e, t, n, r, i) {
    return tA(Qk, t, r, i, true) && tA(e, n, Qk[0], Qk[1]);
  }
  function eA(e, t) {
    if (e) {
      n(e);
    }
    if (t) {
      n(t);
    }
    function n(e) {
      var t = e[Zk];
      if (t) {
        if (t.clearMarkers) {
          t.clearMarkers();
        }
        delete e[Zk];
      }
    }
  }
  function tA(e, t, n, r, i) {
    if (t.getBoundingClientRect && Rg.domSupported && !iA(t)) {
      var a = t[Zk] ||= {};
      var o = rA(nA(t, a), a, i);
      if (o) {
        o(e, n, r);
        return true;
      }
    }
    return false;
  }
  function nA(e, t) {
    var n = t.markers;
    if (n) {
      return n;
    }
    n = t.markers = [];
    var r = [`left`, `right`];
    var i = [`top`, `bottom`];
    for (var a = 0; a < 4; a++) {
      var o = document.createElement(`div`);
      var s = o.style;
      var c = a % 2;
      var l = (a >> 1) % 2;
      s.cssText = [`position: absolute`, `visibility: hidden`, `padding: 0`, `margin: 0`, `border-width: 0`, `user-select: none`, `width:0`, `height:0`, `${r[c]}:0`, `${i[l]}:0`, `${r[1 - c]}:auto`, `${i[1 - l]}:auto`, ``].join(`!important;`);
      e.appendChild(o);
      n.push(o);
    }
    t.clearMarkers = function () {
      q(n, function (e) {
        if (e.parentNode) {
          e.parentNode.removeChild(e);
        }
      });
    };
    return n;
  }
  function rA(e, t, n) {
    var r = n ? `invTrans` : `trans`;
    var i = t[r];
    var a = t.srcCoords;
    var o = [];
    var s = [];
    var c = true;
    for (var l = 0; l < 4; l++) {
      var u = e[l].getBoundingClientRect();
      var d = l * 2;
      var f = u.left;
      var p = u.top;
      o.push(f, p);
      c = c && a && f === a[d] && p === a[d + 1];
      s.push(e[l].offsetLeft, e[l].offsetTop);
    }
    if (c && i) {
      return i;
    } else {
      t.srcCoords = o;
      return t[r] = n ? Xk(s, o) : Xk(o, s);
    }
  }
  function iA(e) {
    return e.nodeName.toUpperCase() === `CANVAS`;
  }
  var aA = /([&<>"'])/g;
  var oA = {
    "&": `&amp;`,
    "<": `&lt;`,
    ">": `&gt;`,
    "\"": `&quot;`,
    "'": `&#39;`
  };
  function sA(e) {
    if (e == null) {
      return ``;
    } else {
      return `${e}`.replace(aA, function (e, t) {
        return oA[t];
      });
    }
  }
  var cA = {
    time: {
      month: [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`],
      monthAbbr: [`Jan`, `Feb`, `Mar`, `Apr`, `May`, `Jun`, `Jul`, `Aug`, `Sep`, `Oct`, `Nov`, `Dec`],
      dayOfWeek: [`Sunday`, `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`],
      dayOfWeekAbbr: [`Sun`, `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`]
    },
    legend: {
      selector: {
        all: `All`,
        inverse: `Inv`
      }
    },
    toolbox: {
      brush: {
        title: {
          rect: `Box Select`,
          polygon: `Lasso Select`,
          lineX: `Horizontally Select`,
          lineY: `Vertically Select`,
          keep: `Keep Selections`,
          clear: `Clear Selections`
        }
      },
      dataView: {
        title: `Data View`,
        lang: [`Data View`, `Close`, `Refresh`]
      },
      dataZoom: {
        title: {
          zoom: `Zoom`,
          back: `Zoom Reset`
        }
      },
      magicType: {
        title: {
          line: `Switch to Line Chart`,
          bar: `Switch to Bar Chart`,
          stack: `Stack`,
          tiled: `Tile`
        }
      },
      restore: {
        title: `Restore`
      },
      saveAsImage: {
        title: `Save as Image`,
        lang: [`Right Click to Save Image`]
      }
    },
    series: {
      typeNames: {
        pie: `Pie chart`,
        bar: `Bar chart`,
        line: `Line chart`,
        scatter: `Scatter plot`,
        effectScatter: `Ripple scatter plot`,
        radar: `Radar chart`,
        tree: `Tree`,
        treemap: `Treemap`,
        boxplot: `Boxplot`,
        candlestick: `Candlestick`,
        k: `K line chart`,
        heatmap: `Heat map`,
        map: `Map`,
        parallel: `Parallel coordinate map`,
        lines: `Line graph`,
        graph: `Relationship graph`,
        sankey: `Sankey diagram`,
        funnel: `Funnel chart`,
        gauge: `Gauge`,
        pictorialBar: `Pictorial bar`,
        themeRiver: `Theme River Map`,
        sunburst: `Sunburst`,
        custom: `Custom chart`,
        chart: `Chart`
      }
    },
    aria: {
      general: {
        withTitle: `This is a chart about "{title}"`,
        withoutTitle: `This is a chart`
      },
      series: {
        single: {
          prefix: ``,
          withName: ` with type {seriesType} named {seriesName}.`,
          withoutName: ` with type {seriesType}.`
        },
        multiple: {
          prefix: `. It consists of {seriesCount} series count.`,
          withName: ` The {seriesId} series is a {seriesType} representing {seriesName}.`,
          withoutName: ` The {seriesId} series is a {seriesType}.`,
          separator: {
            middle: ``,
            end: ``
          }
        }
      },
      data: {
        allData: `The data is as follows: `,
        partialData: `The first {displayCnt} items are: `,
        withName: `the data for {name} is {value}`,
        withoutName: `{value}`,
        separator: {
          middle: `, `,
          end: `. `
        }
      }
    }
  };
  var lA = {
    time: {
      month: [`一月`, `二月`, `三月`, `四月`, `五月`, `六月`, `七月`, `八月`, `九月`, `十月`, `十一月`, `十二月`],
      monthAbbr: [`1月`, `2月`, `3月`, `4月`, `5月`, `6月`, `7月`, `8月`, `9月`, `10月`, `11月`, `12月`],
      dayOfWeek: [`星期日`, `星期一`, `星期二`, `星期三`, `星期四`, `星期五`, `星期六`],
      dayOfWeekAbbr: [`日`, `一`, `二`, `三`, `四`, `五`, `六`]
    },
    legend: {
      selector: {
        all: `全选`,
        inverse: `反选`
      }
    },
    toolbox: {
      brush: {
        title: {
          rect: `矩形选择`,
          polygon: `圈选`,
          lineX: `横向选择`,
          lineY: `纵向选择`,
          keep: `保持选择`,
          clear: `清除选择`
        }
      },
      dataView: {
        title: `数据视图`,
        lang: [`数据视图`, `关闭`, `刷新`]
      },
      dataZoom: {
        title: {
          zoom: `区域缩放`,
          back: `区域缩放还原`
        }
      },
      magicType: {
        title: {
          line: `切换为折线图`,
          bar: `切换为柱状图`,
          stack: `切换为堆叠`,
          tiled: `切换为平铺`
        }
      },
      restore: {
        title: `还原`
      },
      saveAsImage: {
        title: `保存为图片`,
        lang: [`右键另存为图片`]
      }
    },
    series: {
      typeNames: {
        pie: `饼图`,
        bar: `柱状图`,
        line: `折线图`,
        scatter: `散点图`,
        effectScatter: `涟漪散点图`,
        radar: `雷达图`,
        tree: `树图`,
        treemap: `矩形树图`,
        boxplot: `箱型图`,
        candlestick: `K线图`,
        k: `K线图`,
        heatmap: `热力图`,
        map: `地图`,
        parallel: `平行坐标图`,
        lines: `线图`,
        graph: `关系图`,
        sankey: `桑基图`,
        funnel: `漏斗图`,
        gauge: `仪表盘图`,
        pictorialBar: `象形柱图`,
        themeRiver: `主题河流图`,
        sunburst: `旭日图`,
        custom: `自定义图表`,
        chart: `图表`
      }
    },
    aria: {
      general: {
        withTitle: `这是一个关于“{title}”的图表。`,
        withoutTitle: `这是一个图表，`
      },
      series: {
        single: {
          prefix: ``,
          withName: `图表类型是{seriesType}，表示{seriesName}。`,
          withoutName: `图表类型是{seriesType}。`
        },
        multiple: {
          prefix: `它由{seriesCount}个图表系列组成。`,
          withName: `第{seriesId}个系列是一个表示{seriesName}的{seriesType}，`,
          withoutName: `第{seriesId}个系列是一个{seriesType}，`,
          separator: {
            middle: `；`,
            end: `。`
          }
        }
      },
      data: {
        allData: `其数据是——`,
        partialData: `其中，前{displayCnt}项是——`,
        withName: `{name}的数据是{value}`,
        withoutName: `{value}`,
        separator: {
          middle: `，`,
          end: ``
        }
      }
    }
  };
  var uA = `ZH`;
  var dA = `EN`;
  var fA = dA;
  var pA = {};
  var mA = {};
  var hA = Rg.domSupported ? function () {
    if ((document.documentElement.lang || navigator.language || navigator.browserLanguage || fA).toUpperCase().indexOf(uA) > -1) {
      return uA;
    } else {
      return fA;
    }
  }() : fA;
  function gA(e, t) {
    e = e.toUpperCase();
    mA[e] = new MD(t);
    pA[e] = t;
  }
  function _A(e) {
    if (Y(e)) {
      var t = pA[e.toUpperCase()] || {};
      if (e === uA || e === dA) {
        return qh(t);
      } else {
        return Jh(qh(t), qh(pA[fA]), false);
      }
    } else {
      return Jh(qh(e), qh(pA[fA]), false);
    }
  }
  function vA(e) {
    return mA[e];
  }
  function yA() {
    return mA[fA];
  }
  gA(dA, cA);
  gA(uA, lA);
  var bA = null;
  function xA() {
    return bA;
  }
  var SA = {
    year: `{yyyy}`,
    month: `{MMM}`,
    day: `{d}`,
    hour: `{HH}:{mm}`,
    minute: `{HH}:{mm}`,
    second: `{HH}:{mm}:{ss}`,
    millisecond: `{HH}:{mm}:{ss} {SSS}`
  };
  var CA = `{yyyy}-{MM}-{dd}`;
  `${CA}${SA.hour}`;
  `${CA}${SA.minute}`;
  `${CA}${SA.second}`;
  function wA(e, t) {
    e += ``;
    return `0000`.substr(0, t - e.length) + e;
  }
  function TA(e, t, n, r) {
    var i = HS(e);
    var a = i[EA(n)]();
    var o = i[DA(n)]() + 1;
    var s = Math.floor((o - 1) / 3) + 1;
    var c = i[OA(n)]();
    var l = i[`get${n ? `UTC` : ``}Day`]();
    var u = i[kA(n)]();
    var d = (u - 1) % 12 + 1;
    var f = i[AA(n)]();
    var p = i[jA(n)]();
    var m = i[MA(n)]();
    var h = u >= 12 ? `pm` : `am`;
    var g = h.toUpperCase();
    var _ = (r instanceof MD ? r : vA(r || hA) || yA()).getModel(`time`);
    var v = _.get(`month`);
    var y = _.get(`monthAbbr`);
    var b = _.get(`dayOfWeek`);
    var x = _.get(`dayOfWeekAbbr`);
    return (t || ``).replace(/{a}/g, `${h}`).replace(/{A}/g, `${g}`).replace(/{yyyy}/g, `${a}`).replace(/{yy}/g, wA(`${a % 100}`, 2)).replace(/{Q}/g, `${s}`).replace(/{MMMM}/g, v[o - 1]).replace(/{MMM}/g, y[o - 1]).replace(/{MM}/g, wA(o, 2)).replace(/{M}/g, `${o}`).replace(/{dd}/g, wA(c, 2)).replace(/{d}/g, `${c}`).replace(/{eeee}/g, b[l]).replace(/{ee}/g, x[l]).replace(/{e}/g, `${l}`).replace(/{HH}/g, wA(u, 2)).replace(/{H}/g, `${u}`).replace(/{hh}/g, wA(`${d}`, 2)).replace(/{h}/g, `${d}`).replace(/{mm}/g, wA(f, 2)).replace(/{m}/g, `${f}`).replace(/{ss}/g, wA(p, 2)).replace(/{s}/g, `${p}`).replace(/{SSS}/g, wA(m, 3)).replace(/{S}/g, `${m}`);
  }
  function EA(e) {
    if (e) {
      return `getUTCFullYear`;
    } else {
      return `getFullYear`;
    }
  }
  function DA(e) {
    if (e) {
      return `getUTCMonth`;
    } else {
      return `getMonth`;
    }
  }
  function OA(e) {
    if (e) {
      return `getUTCDate`;
    } else {
      return `getDate`;
    }
  }
  function kA(e) {
    if (e) {
      return `getUTCHours`;
    } else {
      return `getHours`;
    }
  }
  function AA(e) {
    if (e) {
      return `getUTCMinutes`;
    } else {
      return `getMinutes`;
    }
  }
  function jA(e) {
    if (e) {
      return `getUTCSeconds`;
    } else {
      return `getSeconds`;
    }
  }
  function MA(e) {
    if (e) {
      return `getUTCMilliseconds`;
    } else {
      return `getMilliseconds`;
    }
  }
  function NA(e) {
    if (!WS(e)) {
      if (Y(e)) {
        return e;
      } else {
        return `-`;
      }
    }
    var t = `${e}`.split(`.`);
    return t[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, `$1,`) + (t.length > 1 ? `.${t[1]}` : ``);
  }
  function PA(e, t) {
    e = (e || ``).toLowerCase().replace(/-(.)/g, function (e, t) {
      return t.toUpperCase();
    });
    if (t && e) {
      e = e.charAt(0).toUpperCase() + e.slice(1);
    }
    return e;
  }
  var FA = xg;
  function IA(e, t, n) {
    var r = `{yyyy}-{MM}-{dd} {HH}:{mm}:{ss}`;
    function i(e) {
      if (e && Cg(e)) {
        return e;
      } else {
        return `-`;
      }
    }
    function a(e) {
      return e != null && !isNaN(e) && !!isFinite(e);
    }
    var o = t === `time`;
    var s = e instanceof Date;
    if (o || s) {
      var c = o ? HS(e) : e;
      if (!isNaN(+c)) {
        return TA(c, r, n);
      }
      if (s) {
        return `-`;
      }
    }
    if (t === `ordinal`) {
      if (lg(e)) {
        return i(e);
      } else if (ug(e) && a(e)) {
        return `${e}`;
      } else {
        return `-`;
      }
    }
    var l = US(e);
    if (a(l)) {
      return NA(l);
    } else if (lg(e)) {
      return i(e);
    } else if (typeof e == `boolean`) {
      return `${e}`;
    } else {
      return `-`;
    }
  }
  var LA = [`a`, `b`, `c`, `d`, `e`, `f`, `g`];
  function RA(e, t) {
    return `{${e}${t ?? ``}}`;
  }
  function zA(e, t, n) {
    if (!J(t)) {
      t = [t];
    }
    var r = t.length;
    if (!r) {
      return ``;
    }
    for (var i = t[0].$vars || [], a = 0; a < i.length; a++) {
      var o = LA[a];
      e = e.replace(RA(o), RA(o, 0));
    }
    for (var s = 0; s < r; s++) {
      for (var c = 0; c < i.length; c++) {
        var l = t[s][i[c]];
        e = e.replace(RA(LA[c], s), n ? sA(l) : l);
      }
    }
    return e;
  }
  function BA(e, t) {
    var n = Y(e) ? {
      color: e,
      extraCssText: t
    } : e || {};
    var r = n.color;
    var i = n.type;
    t = n.extraCssText;
    var a = n.renderMode || `html`;
    if (r) {
      if (a === `html`) {
        if (i === `subItem`) {
          return `<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:${sA(r)};${t || ``}"></span>`;
        } else {
          return `<span style="display:inline-block;margin-right:4px;border-radius:10px;width:10px;height:10px;background-color:${sA(r)};${t || ``}"></span>`;
        }
      } else {
        return {
          renderMode: a,
          content: `{${n.markerId || `markerX`}|}  `,
          style: i === `subItem` ? {
            width: 4,
            height: 4,
            borderRadius: 2,
            backgroundColor: r
          } : {
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: r
          }
        };
      }
    } else {
      return ``;
    }
  }
  function VA(e, t) {
    t ||= `transparent`;
    if (Y(e)) {
      return e;
    } else {
      return X(e) && e.colorStops && (e.colorStops[0] || {}).color || t;
    }
  }
  var HA = q;
  var UA = [`left`, `right`, `top`, `bottom`, `width`, `height`];
  var WA = [[`width`, `left`, `right`], [`height`, `top`, `bottom`]];
  function GA(e, t, n, r, i) {
    var a = 0;
    var o = 0;
    r ??= Infinity;
    i ??= Infinity;
    var s = 0;
    t.eachChild(function (c, l) {
      var u = c.getBoundingRect();
      var d = t.childAt(l + 1);
      var f = d && d.getBoundingRect();
      var p;
      var m;
      if (e === `horizontal`) {
        var h = u.width + (f ? -f.x + u.x : 0);
        p = a + h;
        if (p > r || c.newline) {
          a = 0;
          p = h;
          o += s + n;
          s = u.height;
        } else {
          s = Math.max(s, u.height);
        }
      } else {
        var g = u.height + (f ? -f.y + u.y : 0);
        m = o + g;
        if (m > i || c.newline) {
          a += s + n;
          o = 0;
          m = g;
          s = u.width;
        } else {
          s = Math.max(s, u.width);
        }
      }
      if (!c.newline) {
        c.x = a;
        c.y = o;
        c.markRedraw();
        if (e === `horizontal`) {
          a = p + n;
        } else {
          o = m + n;
        }
      }
    });
  }
  sg(GA, `vertical`);
  sg(GA, `horizontal`);
  function KA(e, t) {
    return {
      left: e.getShallow(`left`, t),
      top: e.getShallow(`top`, t),
      right: e.getShallow(`right`, t),
      bottom: e.getShallow(`bottom`, t),
      width: e.getShallow(`width`, t),
      height: e.getShallow(`height`, t)
    };
  }
  function qA(e, t, n) {
    n = FA(n || 0);
    var r = t.width;
    var i = t.height;
    var a = MS(e.left, r);
    var o = MS(e.top, i);
    var s = MS(e.right, r);
    var c = MS(e.bottom, i);
    var l = MS(e.width, r);
    var u = MS(e.height, i);
    var d = n[2] + n[0];
    var f = n[1] + n[3];
    var p = e.aspect;
    if (isNaN(l)) {
      l = r - s - f - a;
    }
    if (isNaN(u)) {
      u = i - c - d - o;
    }
    if (p != null) {
      if (isNaN(l) && isNaN(u)) {
        if (p > r / i) {
          l = r * 0.8;
        } else {
          u = i * 0.8;
        }
      }
      if (isNaN(l)) {
        l = p * u;
      }
      if (isNaN(u)) {
        u = l / p;
      }
    }
    if (isNaN(a)) {
      a = r - s - l - f;
    }
    if (isNaN(o)) {
      o = i - c - u - d;
    }
    switch (e.left || e.right) {
      case `center`:
        a = r / 2 - l / 2 - n[3];
        break;
      case `right`:
        a = r - l - f;
        break;
    }
    switch (e.top || e.bottom) {
      case `middle`:
      case `center`:
        o = i / 2 - u / 2 - n[0];
        break;
      case `bottom`:
        o = i - u - d;
        break;
    }
    a ||= 0;
    o ||= 0;
    if (isNaN(l)) {
      l = r - f - a - (s || 0);
    }
    if (isNaN(u)) {
      u = i - d - o - (c || 0);
    }
    var m = new Q((t.x || 0) + a + n[3], (t.y || 0) + o + n[0], l, u);
    m.margin = n;
    return m;
  }
  function JA(e, t, n) {
    var r = e.getShallow(`preserveAspect`, true);
    if (!r) {
      return t;
    }
    var i = t.width / t.height;
    if (Math.abs(Math.atan(n) - Math.atan(i)) < 1e-9) {
      return t;
    }
    var a = e.getShallow(`preserveAspectAlign`, true);
    var o = e.getShallow(`preserveAspectVerticalAlign`, true);
    var s = {
      width: t.width,
      height: t.height
    };
    var c = r === `cover`;
    if (i > n && !c || i < n && c) {
      s.width = t.height * n;
      if (a === `left`) {
        s.left = 0;
      } else if (a === `right`) {
        s.right = 0;
      } else {
        s.left = `center`;
      }
    } else {
      s.height = t.width / n;
      if (o === `top`) {
        s.top = 0;
      } else if (o === `bottom`) {
        s.bottom = 0;
      } else {
        s.top = `middle`;
      }
    }
    return qA(s, t);
  }
  var YA = {
    rect: 1,
    point: 2
  };
  function XA(e, t, n) {
    var r;
    var i;
    var a;
    var o = e.boxCoordinateSystem;
    var s;
    if (o) {
      var c = Ok(e);
      var l = c.coord;
      var u = c.from;
      if (o.dataToLayout) {
        a = YA.rect;
        s = u;
        var d = o.dataToLayout(l);
        r = d.contentRect || d.rect;
      } else if (n && n.enableLayoutOnlyByCenter && o.dataToPoint) {
        a = YA.point;
        s = u;
        i = o.dataToPoint(l);
      }
    }
    a ??= YA.rect;
    if (a === YA.rect) {
      r ||= {
        x: 0,
        y: 0,
        width: t.getWidth(),
        height: t.getHeight()
      };
      i = [r.x + r.width / 2, r.y + r.height / 2];
    }
    return {
      type: a,
      refContainer: r,
      refPoint: i,
      boxCoordFrom: s
    };
  }
  function ZA(e) {
    var t = e.layoutMode || e.constructor.layoutMode;
    if (X(t)) {
      return t;
    } else if (t) {
      return {
        type: t
      };
    } else {
      return null;
    }
  }
  function QA(e, t, n) {
    var r = n && n.ignoreSize;
    if (!J(r)) {
      r = [r, r];
    }
    var i = o(WA[0], 0);
    var a = o(WA[1], 1);
    c(WA[0], e, i);
    c(WA[1], e, a);
    function o(n, i) {
      var a = {};
      var o = 0;
      var c = {};
      var l = 0;
      var u = 2;
      HA(n, function (t) {
        c[t] = e[t];
      });
      HA(n, function (e) {
        if (Pg(t, e)) {
          a[e] = c[e] = t[e];
        }
        if (s(a, e)) {
          o++;
        }
        if (s(c, e)) {
          l++;
        }
      });
      if (r[i]) {
        if (s(t, n[1])) {
          c[n[2]] = null;
        } else if (s(t, n[2])) {
          c[n[1]] = null;
        }
        return c;
      }
      if (l === u || !o) {
        return c;
      }
      if (o >= u) {
        return a;
      }
      for (var d = 0; d < n.length; d++) {
        var f = n[d];
        if (!Pg(a, f) && Pg(e, f)) {
          a[f] = e[f];
          break;
        }
      }
      return a;
    }
    function s(e, t) {
      return e[t] != null && e[t] !== `auto`;
    }
    function c(e, t, n) {
      HA(e, function (e) {
        t[e] = n[e];
      });
    }
  }
  function $A(e) {
    return ej({}, e);
  }
  function ej(e, t) {
    if (t && e) {
      HA(UA, function (n) {
        if (Pg(t, n)) {
          e[n] = t[n];
        }
      });
    }
    return e;
  }
  var tj = SC();
  var nj = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this, t, n, r) || this;
      i.uid = Gk(`ec_cpt_model`);
      return i;
    }
    t.prototype.init = function (e, t, n) {
      this.mergeDefaultAndTheme(e, n);
    };
    t.prototype.mergeDefaultAndTheme = function (e, t) {
      var n = ZA(this);
      var r = n ? $A(e) : {};
      Jh(e, t.getTheme().get(this.mainType));
      Jh(e, this.getDefaultOption());
      if (n) {
        QA(e, r, n);
      }
    };
    t.prototype.mergeOption = function (e, t) {
      Jh(this.option, e, true);
      var n = ZA(this);
      if (n) {
        QA(this.option, e, n);
      }
    };
    t.prototype.optionUpdated = function (e, t) {};
    t.prototype.getDefaultOption = function () {
      var e = this.constructor;
      if (!Gg(e)) {
        return e.defaultOption;
      }
      var t = tj(this);
      if (!t.defaultOption) {
        var n = [];
        for (var r = e; r;) {
          var i = r.prototype.defaultOption;
          if (i) {
            n.push(i);
          }
          r = r.superClass;
        }
        var a = {};
        for (var o = n.length - 1; o >= 0; o--) {
          a = Jh(a, n[o], true);
        }
        t.defaultOption = a;
      }
      return t.defaultOption;
    };
    t.prototype.getReferringComponents = function (e, t) {
      var n = `${e}Index`;
      var r = `${e}Id`;
      return DC(this.ecModel, e, {
        index: this.get(n, true),
        id: this.get(r, true)
      }, t);
    };
    t.prototype.getBoxLayoutParams = function () {
      return KA(this, false);
    };
    t.prototype.getZLevelKey = function () {
      return ``;
    };
    t.prototype.setZLevel = function (e) {
      this.option.zlevel = e;
    };
    t.protoInitialize = function () {
      var e = t.prototype;
      e.type = `component`;
      e.id = ``;
      e.name = ``;
      e.mainType = ``;
      e.subType = ``;
      e.componentIndex = 0;
    }();
    return t;
  }(MD);
  Jg(nj, MD);
  $g(nj);
  Kk(nj);
  qk(nj, rj);
  function rj(e) {
    var t = [];
    q(nj.getClassesByMainType(e), function (e) {
      t = t.concat(e.dependencies || e.prototype.dependencies || []);
    });
    t = tg(t, function (e) {
      return Ug(e).main;
    });
    if (e !== `dataset` && Zh(t, `dataset`) <= 0) {
      t.unshift(`dataset`);
    }
    return t;
  }
  var ij = SC();
  SC();
  var aj = function () {
    function e() {}
    e.prototype.getColorFromPalette = function (e, t, n) {
      var r = nC(this.get(`color`, true));
      var i = this.get(`colorLayer`, true);
      return sj(this, ij, r, i, e, t, n);
    };
    e.prototype.clearColorPalette = function () {
      cj(this, ij);
    };
    return e;
  }();
  function oj(e, t) {
    for (var n = e.length, r = 0; r < n; r++) {
      if (e[r].length > t) {
        return e[r];
      }
    }
    return e[n - 1];
  }
  function sj(e, t, n, r, i, a, o) {
    a ||= e;
    var s = t(a);
    var c = s.paletteIdx || 0;
    var l = s.paletteNameMap = s.paletteNameMap || {};
    if (l.hasOwnProperty(i)) {
      return l[i];
    }
    var u = o == null || !r ? n : oj(r, o);
    u ||= n;
    if (!!u && !!u.length) {
      var d = u[c];
      if (i) {
        l[i] = d;
      }
      s.paletteIdx = (c + 1) % u.length;
      return d;
    }
  }
  function cj(e, t) {
    t(e).paletteIdx = 0;
    t(e).paletteNameMap = {};
  }
  var lj = /\{@(.+?)\}/g;
  var uj = function () {
    function e() {}
    e.prototype.getDataParams = function (e, t) {
      var n = this.getData(t);
      var r = this.getRawValue(e, t);
      var i = n.getRawIndex(e);
      var a = n.getName(e);
      var o = n.getRawDataItem(e);
      var s = n.getItemVisual(e, `style`);
      var c = s && s[n.getItemVisual(e, `drawType`) || `fill`];
      var l = s && s.stroke;
      var u = this.mainType;
      var d = u === `series`;
      var f = n.userOutput && n.userOutput.get();
      return {
        componentType: u,
        componentSubType: this.subType,
        componentIndex: this.componentIndex,
        seriesType: d ? this.subType : null,
        seriesIndex: this.seriesIndex,
        seriesId: d ? this.id : null,
        seriesName: d ? this.name : null,
        name: a,
        dataIndex: i,
        data: o,
        dataType: t,
        value: r,
        color: c,
        borderColor: l,
        dimensionNames: f ? f.fullDimensions : null,
        encode: f ? f.encode : null,
        $vars: [`seriesName`, `name`, `value`]
      };
    };
    e.prototype.getFormattedLabel = function (e, t, n, r, i, a) {
      t ||= `normal`;
      var o = this.getData(n);
      var s = this.getDataParams(e, n);
      if (a) {
        s.value = a.interpolatedValue;
      }
      if (r != null && J(s.value)) {
        s.value = s.value[r];
      }
      i ||= o.getItemModel(e).get(t === `normal` ? [`label`, `formatter`] : [t, `label`, `formatter`]);
      if (cg(i)) {
        s.status = t;
        s.dimensionIndex = r;
        return i(s);
      }
      if (Y(i)) {
        return zA(i, s).replace(lj, function (t, n) {
          var r = n.length;
          var i = n;
          if (i.charAt(0) === `[` && i.charAt(r - 1) === `]`) {
            i = +i.slice(1, r - 1);
          }
          var s = OO(o, e, i);
          if (a && J(a.interpolatedValue)) {
            var c = o.getDimensionIndex(i);
            if (c >= 0) {
              s = a.interpolatedValue[c];
            }
          }
          if (s == null) {
            return ``;
          } else {
            return `${s}`;
          }
        });
      }
    };
    e.prototype.getRawValue = function (e, t) {
      return OO(this.getData(t), e);
    };
    e.prototype.formatTooltip = function (e, t, n) {};
    return e;
  }();
  function dj(e) {
    var t;
    var n;
    if (X(e)) {
      if (e.type) {
        n = e;
      }
    } else {
      t = e;
    }
    return {
      text: t,
      frag: n
    };
  }
  function fj(e) {
    return new pj(e);
  }
  var pj = function () {
    function e(e) {
      e ||= {};
      this._reset = e.reset;
      this._plan = e.plan;
      this._count = e.count;
      this._onDirty = e.onDirty;
      this._dirty = true;
    }
    e.prototype.perform = function (e) {
      var t = this._upstream;
      var n = e && e.skip;
      if (this._dirty && t) {
        var r = this.context;
        r.data = r.outputData = t.context.outputData;
      }
      if (this.__pipeline) {
        this.__pipeline.currentTask = this;
      }
      var i;
      if (this._plan && !n) {
        i = this._plan(this.context);
      }
      var a = l(this._modBy);
      var o = this._modDataCount || 0;
      var s = l(e && e.modBy);
      var c = e && e.modDataCount || 0;
      if (a !== s || o !== c) {
        i = `reset`;
      }
      function l(e) {
        if (!(e >= 1)) {
          e = 1;
        }
        return e;
      }
      var u;
      if (this._dirty || i === `reset`) {
        this._dirty = false;
        u = this._doReset(n);
      }
      this._modBy = s;
      this._modDataCount = c;
      var d = e && e.step;
      if (t) {
        this._dueEnd = t._outputDueEnd;
      } else {
        this._dueEnd = this._count ? this._count(this.context) : Infinity;
      }
      if (this._progress) {
        var f = this._dueIndex;
        var p = Math.min(d == null ? Infinity : this._dueIndex + d, this._dueEnd);
        if (!n && (u || f < p)) {
          var m = this._progress;
          if (J(m)) {
            for (var h = 0; h < m.length; h++) {
              this._doProgress(m[h], f, p, s, c);
            }
          } else {
            this._doProgress(m, f, p, s, c);
          }
        }
        this._dueIndex = p;
        var g = this._settedOutputEnd == null ? p : this._settedOutputEnd;
        this._outputDueEnd = g;
      } else {
        this._dueIndex = this._outputDueEnd = this._settedOutputEnd == null ? this._dueEnd : this._settedOutputEnd;
      }
      return this.unfinished();
    };
    e.prototype.dirty = function () {
      this._dirty = true;
      if (this._onDirty) {
        this._onDirty(this.context);
      }
    };
    e.prototype._doProgress = function (e, t, n, r, i) {
      mj.reset(t, n, r, i);
      this._callingProgress = e;
      this._callingProgress({
        start: t,
        end: n,
        count: n - t,
        next: mj.next
      }, this.context);
    };
    e.prototype._doReset = function (e) {
      this._dueIndex = this._outputDueEnd = this._dueEnd = 0;
      this._settedOutputEnd = null;
      var t;
      var n;
      if (!e && this._reset) {
        t = this._reset(this.context);
        if (t && t.progress) {
          n = t.forceFirstProgress;
          t = t.progress;
        }
        if (J(t) && !t.length) {
          t = null;
        }
      }
      this._progress = t;
      this._modBy = this._modDataCount = null;
      var r = this._downstream;
      if (r) {
        r.dirty();
      }
      return n;
    };
    e.prototype.unfinished = function () {
      return this._progress && this._dueIndex < this._dueEnd;
    };
    e.prototype.pipe = function (e) {
      if (this._downstream !== e || this._dirty) {
        this._downstream = e;
        e._upstream = this;
        e.dirty();
      }
    };
    e.prototype.dispose = function () {
      this._disposed ||= (this._upstream && (this._upstream._downstream = null), this._downstream && (this._downstream._upstream = null), this._dirty = false, true);
    };
    e.prototype.getUpstream = function () {
      return this._upstream;
    };
    e.prototype.getDownstream = function () {
      return this._downstream;
    };
    e.prototype.setOutputEnd = function (e) {
      this._outputDueEnd = this._settedOutputEnd = e;
    };
    return e;
  }();
  var mj = function () {
    var e;
    var t;
    var n;
    var r;
    var i;
    var a = {
      reset: function (c, l, u, d) {
        t = c;
        e = l;
        n = u;
        r = d;
        i = Math.ceil(r / n);
        a.next = n > 1 && r > 0 ? s : o;
      }
    };
    return a;
    function o() {
      if (t < e) {
        return t++;
      } else {
        return null;
      }
    }
    function s() {
      var a = t % i * n + Math.ceil(t / i);
      var o = t >= e ? null : a < r ? a : t;
      t++;
      return o;
    }
  }();
  var hj = function () {
    function e() {}
    e.prototype.getRawData = function () {
      throw Error(`not supported`);
    };
    e.prototype.getRawDataItem = function (e) {
      throw Error(`not supported`);
    };
    e.prototype.cloneRawData = function () {};
    e.prototype.getDimensionInfo = function (e) {};
    e.prototype.cloneAllDimensionInfo = function () {};
    e.prototype.count = function () {};
    e.prototype.retrieveValue = function (e, t) {};
    e.prototype.retrieveValueFromItem = function (e, t) {};
    e.prototype.convertValue = function (e, t) {
      return FO(e, t);
    };
    return e;
  }();
  function gj(e, t) {
    var n = new hj();
    var r = e.data;
    var i = n.sourceFormat = e.sourceFormat;
    var a = e.startIndex;
    if (e.seriesLayoutBy !== `column`) {
      $S(``);
    }
    var o = [];
    var s = {};
    var c = e.dimensionsDefine;
    if (c) {
      q(c, function (e, t) {
        var n = e.name;
        var r = {
          index: t,
          name: n,
          displayName: e.displayName
        };
        o.push(r);
        if (n != null) {
          if (Pg(s, n)) {
            $S(``);
          }
          s[n] = r;
        }
      });
    } else {
      for (var l = 0; l < e.dimensionsDetectedCount; l++) {
        o.push({
          index: l
        });
      }
    }
    var u = bO(i, UD);
    if (t.__isBuiltIn) {
      n.getRawDataItem = function (e) {
        return u(r, a, o, e);
      };
      n.getRawData = og(_j, null, e);
    }
    n.cloneRawData = og(vj, null, e);
    n.count = og(CO(i, UD), null, r, a, o);
    var d = EO(i);
    n.retrieveValue = function (e, t) {
      return f(u(r, a, o, e), t);
    };
    var f = n.retrieveValueFromItem = function (e, t) {
      if (e != null) {
        var n = o[t];
        if (n) {
          return d(e, t, n.name);
        }
      }
    };
    n.getDimensionInfo = og(yj, null, o, s);
    n.cloneAllDimensionInfo = og(bj, null, o);
    return n;
  }
  function _j(e) {
    var t = e.sourceFormat;
    if (!Tj(t)) {
      $S(``);
    }
    return e.data;
  }
  function vj(e) {
    var t = e.sourceFormat;
    var n = e.data;
    if (!Tj(t)) {
      $S(``);
    }
    if (t === `arrayRows`) {
      var r = [];
      for (var i = 0, a = n.length; i < a; i++) {
        r.push(n[i].slice());
      }
      return r;
    } else if (t === `objectRows`) {
      var r = [];
      for (var i = 0, a = n.length; i < a; i++) {
        r.push(K({}, n[i]));
      }
      return r;
    }
  }
  function yj(e, t, n) {
    if (n != null) {
      if (ug(n) || !isNaN(n) && !Pg(t, n)) {
        return e[n];
      }
      if (Pg(t, n)) {
        return t[n];
      }
    }
  }
  function bj(e) {
    return qh(e);
  }
  var xj = Z();
  function Sj(e) {
    e = qh(e);
    var t = e.type;
    var n = ``;
    if (!t) {
      $S(n);
    }
    var r = t.split(`:`);
    if (r.length !== 2) {
      $S(n);
    }
    var i = false;
    if (r[0] === `echarts`) {
      t = r[1];
      i = true;
    }
    e.__isBuiltIn = i;
    xj.set(t, e);
  }
  function Cj(e, t, n) {
    var r = nC(e);
    var i = r.length;
    if (!i) {
      $S(``);
    }
    for (var a = 0, o = i; a < o; a++) {
      var s = r[a];
      t = wj(s, t, n, i === 1 ? null : a);
      if (a !== o - 1) {
        t.length = Math.max(t.length, 1);
      }
    }
    return t;
  }
  function wj(e, t, n, r) {
    var i = ``;
    if (!t.length) {
      $S(i);
    }
    if (!X(e)) {
      $S(i);
    }
    var a = e.type;
    var o = xj.get(a);
    if (!o) {
      $S(i);
    }
    var s = tg(t, function (e) {
      return gj(e, o);
    });
    return tg(nC(o.transform({
      upstream: s[0],
      upstreamList: s,
      config: qh(e.config)
    })), function (e, n) {
      var r = ``;
      if (!X(e)) {
        $S(r);
      }
      if (!e.data) {
        $S(r);
      }
      if (!Tj(iO(e.data))) {
        $S(r);
      }
      var i;
      var a = t[0];
      if (a && n === 0 && !e.dimensions) {
        var o = a.startIndex;
        if (o) {
          e.data = a.data.slice(0, o).concat(e.data);
        }
        i = {
          seriesLayoutBy: UD,
          sourceHeader: o,
          dimensions: a.metaRawOption.dimensions
        };
      } else {
        i = {
          seriesLayoutBy: UD,
          sourceHeader: 0,
          dimensions: e.dimensions
        };
      }
      return tO(e.data, i, null);
    });
  }
  function Tj(e) {
    return e === `arrayRows` || e === `objectRows`;
  }
  var Ej = function () {
    function e(e) {
      this._sourceList = [];
      this._storeList = [];
      this._upstreamSignList = [];
      this._versionSignBase = 0;
      this._dirty = true;
      this._sourceHost = e;
    }
    e.prototype.dirty = function () {
      this._setLocalSource([], []);
      this._storeList = [];
      this._dirty = true;
    };
    e.prototype._setLocalSource = function (e, t) {
      this._sourceList = e;
      this._upstreamSignList = t;
      this._versionSignBase++;
      if (this._versionSignBase > 90000000000) {
        this._versionSignBase = 0;
      }
    };
    e.prototype._getVersionSign = function () {
      return `${this._sourceHost.uid}_${this._versionSignBase}`;
    };
    e.prototype.prepareSource = function () {
      if (this._isDirty()) {
        this._createSource();
        this._dirty = false;
      }
    };
    e.prototype._createSource = function () {
      this._setLocalSource([], []);
      var e = this._sourceHost;
      var t = this._getUpstreamSourceManagers();
      var n = !!t.length;
      var r;
      var i;
      if (Dj(e)) {
        var a = e;
        var o = undefined;
        var s = undefined;
        var c = undefined;
        if (n) {
          var l = t[0];
          l.prepareSource();
          c = l.getSource();
          o = c.data;
          s = c.sourceFormat;
          i = [l._getVersionSign()];
        } else {
          o = a.get(`data`, true);
          s = fg(o) ? VD : LD;
          i = [];
        }
        var u = this._getSourceMetaRawOption() || {};
        var d = c && c.metaRawOption || {};
        var f = vg(u.seriesLayoutBy, d.seriesLayoutBy) || null;
        var p = vg(u.sourceHeader, d.sourceHeader);
        var m = vg(u.dimensions, d.dimensions);
        r = f !== d.seriesLayoutBy || !!p != !!d.sourceHeader || m ? [tO(o, {
          seriesLayoutBy: f,
          sourceHeader: p,
          dimensions: m
        }, s)] : [];
      } else {
        var h = e;
        if (n) {
          var g = this._applyTransform(t);
          r = g.sourceList;
          i = g.upstreamSignList;
        } else {
          r = [tO(h.get(`source`, true), this._getSourceMetaRawOption(), null)];
          i = [];
        }
      }
      this._setLocalSource(r, i);
    };
    e.prototype._applyTransform = function (e) {
      var t = this._sourceHost;
      var n = t.get(`transform`, true);
      var r = t.get(`fromTransformResult`, true);
      if (r != null && e.length !== 1) {
        Oj(``);
      }
      var i;
      var a = [];
      var o = [];
      q(e, function (e) {
        e.prepareSource();
        var t = e.getSource(r || 0);
        if (r != null && !t) {
          Oj(``);
        }
        a.push(t);
        o.push(e._getVersionSign());
      });
      if (n) {
        i = Cj(n, a, {
          datasetIndex: t.componentIndex
        });
      } else if (r != null) {
        i = [rO(a[0])];
      }
      return {
        sourceList: i,
        upstreamSignList: o
      };
    };
    e.prototype._isDirty = function () {
      if (this._dirty) {
        return true;
      }
      for (var e = this._getUpstreamSourceManagers(), t = 0; t < e.length; t++) {
        var n = e[t];
        if (n._isDirty() || this._upstreamSignList[t] !== n._getVersionSign()) {
          return true;
        }
      }
    };
    e.prototype.getSource = function (e) {
      e ||= 0;
      var t = this._sourceList[e];
      if (!t) {
        var n = this._getUpstreamSourceManagers();
        return n[0] && n[0].getSource(e);
      }
      return t;
    };
    e.prototype.getSharedDataStore = function (e) {
      var t = e.makeStoreSchema();
      return this._innerGetDataStore(t.dimensions, e.source, t.hash);
    };
    e.prototype._innerGetDataStore = function (e, t, n) {
      var r = 0;
      var i = this._storeList;
      var a = i[r];
      a ||= i[r] = {};
      var o = a[n];
      if (!o) {
        var s = this._getUpstreamSourceManagers()[0];
        if (Dj(this._sourceHost) && s) {
          o = s._innerGetDataStore(e, t, n);
        } else {
          o = new YO();
          o.initData(new gO(t, e.length), e);
        }
        a[n] = o;
      }
      return o;
    };
    e.prototype._getUpstreamSourceManagers = function () {
      var e = this._sourceHost;
      if (Dj(e)) {
        var t = YD(e);
        if (t) {
          return [t.getSourceManager()];
        } else {
          return [];
        }
      } else {
        return tg(XD(e), function (e) {
          return e.getSourceManager();
        });
      }
    };
    e.prototype._getSourceMetaRawOption = function () {
      var e = this._sourceHost;
      var t;
      var n;
      var r;
      if (Dj(e)) {
        t = e.get(`seriesLayoutBy`, true);
        n = e.get(`sourceHeader`, true);
        r = e.get(`dimensions`, true);
      } else if (!this._getUpstreamSourceManagers().length) {
        var i = e;
        t = i.get(`seriesLayoutBy`, true);
        n = i.get(`sourceHeader`, true);
        r = i.get(`dimensions`, true);
      }
      return {
        seriesLayoutBy: t,
        sourceHeader: n,
        dimensions: r
      };
    };
    return e;
  }();
  function Dj(e) {
    return e.mainType === `series`;
  }
  function Oj(e) {
    throw Error(e);
  }
  var kj = {
    color: {},
    darkColor: {},
    size: {}
  };
  var Aj = kj.color = {
    theme: [`#5070dd`, `#b6d634`, `#505372`, `#ff994d`, `#0ca8df`, `#ffd10a`, `#fb628b`, `#785db0`, `#3fbe95`],
    neutral00: `#fff`,
    neutral05: `#f4f7fd`,
    neutral10: `#e8ebf0`,
    neutral15: `#dbdee4`,
    neutral20: `#cfd2d7`,
    neutral25: `#c3c5cb`,
    neutral30: `#b7b9be`,
    neutral35: `#aaacb2`,
    neutral40: `#9ea0a5`,
    neutral45: `#929399`,
    neutral50: `#86878c`,
    neutral55: `#797b7f`,
    neutral60: `#6d6e73`,
    neutral65: `#616266`,
    neutral70: `#54555a`,
    neutral75: `#48494d`,
    neutral80: `#3c3c41`,
    neutral85: `#303034`,
    neutral90: `#232328`,
    neutral95: `#17171b`,
    neutral99: `#000`,
    accent05: `#eff1f9`,
    accent10: `#e0e4f2`,
    accent15: `#d0d6ec`,
    accent20: `#c0c9e6`,
    accent25: `#b1bbdf`,
    accent30: `#a1aed9`,
    accent35: `#91a0d3`,
    accent40: `#8292cc`,
    accent45: `#7285c6`,
    accent50: `#6578ba`,
    accent55: `#5c6da9`,
    accent60: `#536298`,
    accent65: `#4a5787`,
    accent70: `#404c76`,
    accent75: `#374165`,
    accent80: `#2e3654`,
    accent85: `#252b43`,
    accent90: `#1b2032`,
    accent95: `#121521`,
    transparent: `rgba(0,0,0,0)`,
    highlight: `rgba(255,231,130,0.8)`
  };
  K(Aj, {
    primary: Aj.neutral80,
    secondary: Aj.neutral70,
    tertiary: Aj.neutral60,
    quaternary: Aj.neutral50,
    disabled: Aj.neutral20,
    border: Aj.neutral30,
    borderTint: Aj.neutral20,
    borderShade: Aj.neutral40,
    background: Aj.neutral05,
    backgroundTint: `rgba(234,237,245,0.5)`,
    backgroundTransparent: `rgba(255,255,255,0)`,
    backgroundShade: Aj.neutral10,
    shadow: `rgba(0,0,0,0.2)`,
    shadowTint: `rgba(129,130,136,0.2)`,
    axisLine: Aj.neutral70,
    axisLineTint: Aj.neutral40,
    axisTick: Aj.neutral70,
    axisTickMinor: Aj.neutral60,
    axisLabel: Aj.neutral70,
    axisSplitLine: Aj.neutral15,
    axisMinorSplitLine: Aj.neutral05
  });
  for (var jj in Aj) {
    if (Aj.hasOwnProperty(jj)) {
      var Mj = Aj[jj];
      if (jj === `theme`) {
        kj.darkColor.theme = Aj.theme.slice();
      } else if (jj === `highlight`) {
        kj.darkColor.highlight = `rgba(255,231,130,0.4)`;
      } else if (jj.indexOf(`accent`) === 0) {
        kj.darkColor[jj] = Ly(Mj, null, function (e) {
          return e * 0.5;
        }, function (e) {
          return Math.min(1, 1.3 - e);
        });
      } else {
        kj.darkColor[jj] = Ly(Mj, null, function (e) {
          return e * 0.9;
        }, function (e) {
          return 1 - e ** 1.5;
        });
      }
    }
  }
  kj.size = {
    xxs: 2,
    xs: 5,
    s: 10,
    m: 15,
    l: 20,
    xl: 30,
    xxl: 40,
    xxxl: 50
  };
  var Nj = `line-height:1`;
  function Pj(e) {
    var t = e.lineHeight;
    if (t == null) {
      return Nj;
    } else {
      return `line-height:${sA(`${t}`)}px`;
    }
  }
  function Fj(e, t) {
    var n = e.color || kj.color.tertiary;
    var r = e.fontSize || 12;
    var i = e.fontWeight || `400`;
    var a = e.color || kj.color.secondary;
    var o = e.fontSize || 14;
    var s = e.fontWeight || `900`;
    if (t === `html`) {
      return {
        nameStyle: `font-size:${sA(`${r}`)}px;color:${sA(n)};font-weight:${sA(`${i}`)}`,
        valueStyle: `font-size:${sA(`${o}`)}px;color:${sA(a)};font-weight:${sA(`${s}`)}`
      };
    } else {
      return {
        nameStyle: {
          fontSize: r,
          fill: n,
          fontWeight: i
        },
        valueStyle: {
          fontSize: o,
          fill: a,
          fontWeight: s
        }
      };
    }
  }
  var Ij = [0, 10, 20, 30];
  var Lj = [``, `
  `, `
  
  `, `
  
  
  `];
  function Rj(e, t) {
    t.type = e;
    return t;
  }
  function zj(e) {
    return e.type === `section`;
  }
  function Bj(e) {
    if (zj(e)) {
      return Hj;
    } else {
      return Uj;
    }
  }
  function Vj(e) {
    if (zj(e)) {
      var t = 0;
      var n = e.blocks.length;
      var r = n > 1 || n > 0 && !e.noHeader;
      q(e.blocks, function (e) {
        var n = Vj(e);
        if (n >= t) {
          t = n + +(r && (!n || zj(e) && !e.noHeader));
        }
      });
      return t;
    }
    return 0;
  }
  function Hj(e, t, n, r) {
    var i = t.noHeader;
    var a = Gj(Vj(t));
    var o = [];
    var s = t.blocks || [];
    Sg(!s || J(s));
    s ||= [];
    var c = e.orderMode;
    if (t.sortBlocks && c) {
      s = s.slice();
      var l = {
        valueAsc: `asc`,
        valueDesc: `desc`
      };
      if (Pg(l, c)) {
        var u = new LO(l[c], null);
        s.sort(function (e, t) {
          return u.evaluate(e.sortParam, t.sortParam);
        });
      } else if (c === `seriesDesc`) {
        s.reverse();
      }
    }
    q(s, function (n, i) {
      var s = t.valueFormatter;
      var c = Bj(n)(s ? K(K({}, e), {
        valueFormatter: s
      }) : e, n, i > 0 ? a.html : 0, r);
      if (c != null) {
        o.push(c);
      }
    });
    var d = e.renderMode === `richText` ? o.join(a.richText) : Kj(r, o.join(``), i ? n : a.html);
    if (i) {
      return d;
    }
    var f = IA(t.header, `ordinal`, e.useUTC);
    var p = Fj(r, e.renderMode).nameStyle;
    var m = Pj(r);
    if (e.renderMode === `richText`) {
      return Yj(e, f, p) + a.richText + d;
    } else {
      return Kj(r, `<div style="${p};${m};">${sA(f)}</div>${d}`, n);
    }
  }
  function Uj(e, t, n, r) {
    var i = e.renderMode;
    var a = t.noName;
    var o = t.noValue;
    var s = !t.markerType;
    var c = t.name;
    var l = e.useUTC;
    var u = t.valueFormatter || e.valueFormatter || function (e) {
      e = J(e) ? e : [e];
      return tg(e, function (e, t) {
        return IA(e, J(p) ? p[t] : p, l);
      });
    };
    if (!a || !o) {
      var d = s ? `` : e.markupStyleCreator.makeTooltipMarker(t.markerType, t.markerColor || kj.color.secondary, i);
      var f = a ? `` : IA(c, `ordinal`, l);
      var p = t.valueType;
      var m = o ? [] : u(t.value, t.dataIndex);
      var h = !s || !a;
      var g = !s && a;
      var _ = Fj(r, i);
      var v = _.nameStyle;
      var y = _.valueStyle;
      if (i === `richText`) {
        return (s ? `` : d) + (a ? `` : Yj(e, f, v)) + (o ? `` : Xj(e, m, h, g, y));
      } else {
        return Kj(r, (s ? `` : d) + (a ? `` : qj(f, !s, v)) + (o ? `` : Jj(m, h, g, y)), n);
      }
    }
  }
  function Wj(e, t, n, r, i, a) {
    if (e) {
      return Bj(e)({
        useUTC: i,
        renderMode: n,
        orderMode: r,
        markupStyleCreator: t,
        valueFormatter: e.valueFormatter
      }, e, 0, a);
    }
  }
  function Gj(e) {
    return {
      html: Ij[e],
      richText: Lj[e]
    };
  }
  function Kj(e, t, n) {
    var r = `<div style="clear:both"></div>`;
    var i = `margin: ${n}px 0 0`;
    var a = Pj(e);
    return `<div style="${i};${a};">${t}${r}</div>`;
  }
  function qj(e, t, n) {
    var r = t ? `margin-left:2px` : ``;
    return `<span style="${n};${r}">${sA(e)}</span>`;
  }
  function Jj(e, t, n, r) {
    var i = t ? `float:right;margin-left:${n ? `10px` : `20px`}` : ``;
    e = J(e) ? e : [e];
    return `<span style="${i};${r}">${tg(e, function (e) {
      return sA(e);
    }).join(`&nbsp;&nbsp;`)}</span>`;
  }
  function Yj(e, t, n) {
    return e.markupStyleCreator.wrapRichTextStyle(t, n);
  }
  function Xj(e, t, n, r, i) {
    var a = [i];
    var o = r ? 10 : 20;
    if (n) {
      a.push({
        padding: [0, 0, 0, o],
        align: `right`
      });
    }
    return e.markupStyleCreator.wrapRichTextStyle(J(t) ? t.join(`  `) : t, a);
  }
  function Zj(e, t) {
    var n = e.getData().getItemVisual(t, `style`)[e.visualDrawType];
    return VA(n);
  }
  function Qj(e, t) {
    return e.get(`padding`) ?? (t === `richText` ? [8, 10] : 10);
  }
  var $j = function () {
    function e() {
      this.richTextStyles = {};
      this._nextStyleNameId = GS();
    }
    e.prototype._generateStyleName = function () {
      return `__EC_aUTo_${this._nextStyleNameId++}`;
    };
    e.prototype.makeTooltipMarker = function (e, t, n) {
      var r = n === `richText` ? this._generateStyleName() : null;
      var i = BA({
        color: t,
        type: e,
        renderMode: n,
        markerId: r
      });
      if (Y(i)) {
        return i;
      } else {
        this.richTextStyles[r] = i.style;
        return i.content;
      }
    };
    e.prototype.wrapRichTextStyle = function (e, t) {
      var n = {};
      if (J(t)) {
        q(t, function (e) {
          return K(n, e);
        });
      } else {
        K(n, t);
      }
      var r = this._generateStyleName();
      this.richTextStyles[r] = n;
      return `{${r}|${e}}`;
    };
    return e;
  }();
  function eM(e) {
    var t = e.series;
    var n = e.dataIndex;
    var r = e.multipleSeries;
    var i = t.getData();
    var a = i.mapDimensionsAll(`defaultedTooltip`);
    var o = a.length;
    var s = t.getRawValue(n);
    var c = J(s);
    var l = Zj(t, n);
    var u;
    var d;
    var f;
    var p;
    if (o > 1 || c && !o) {
      var m = tM(s, t, n, a, l);
      u = m.inlineValues;
      d = m.inlineValueTypes;
      f = m.blocks;
      p = m.inlineValues[0];
    } else if (o) {
      var h = i.getDimensionInfo(a[0]);
      p = u = OO(i, n, a[0]);
      d = h.type;
    } else {
      p = u = c ? s[0] : s;
    }
    var g = _C(t);
    var _ = g && t.name || ``;
    var v = i.getName(n);
    var y = r ? _ : v;
    return Rj(`section`, {
      header: _,
      noHeader: r || !g,
      sortParam: p,
      blocks: [Rj(`nameValue`, {
        markerType: `item`,
        markerColor: l,
        name: y,
        noName: !Cg(y),
        value: u,
        valueType: d,
        dataIndex: n
      })].concat(f || [])
    });
  }
  function tM(e, t, n, r, i) {
    var a = t.getData();
    var o = ng(e, function (e, t, n) {
      var r = a.getDimensionInfo(n);
      return e ||= r && r.tooltip !== false && r.displayName != null;
    }, false);
    var s = [];
    var c = [];
    var l = [];
    if (r.length) {
      q(r, function (e) {
        u(OO(a, n, e), e);
      });
    } else {
      q(e, u);
    }
    function u(e, t) {
      var n = a.getDimensionInfo(t);
      if (!!n && n.otherDims.tooltip !== false) {
        if (o) {
          l.push(Rj(`nameValue`, {
            markerType: `subItem`,
            markerColor: i,
            name: n.displayName,
            value: e,
            valueType: n.type
          }));
        } else {
          s.push(e);
          c.push(n.type);
        }
      }
    }
    return {
      inlineValues: s,
      inlineValueTypes: c,
      blocks: l
    };
  }
  var nM = SC();
  function rM(e, t) {
    return e.getName(t) || e.getId(t);
  }
  var iM = function (e) {
    G(t, e);
    function t() {
      var t = e !== null && e.apply(this, arguments) || this;
      t._selectedDataIndicesMap = {};
      return t;
    }
    t.prototype.init = function (e, t, n) {
      this.seriesIndex = this.componentIndex;
      this.dataTask = fj({
        count: sM,
        reset: cM
      });
      this.dataTask.context = {
        model: this
      };
      this.mergeDefaultAndTheme(e, n);
      (nM(this).sourceManager = new Ej(this)).prepareSource();
      var r = this.getInitialData(e, n);
      uM(r, this);
      this.dataTask.context.data = r;
      nM(this).dataBeforeProcessed = r;
      aM(this);
      this._initSelectedMapFromData(r);
    };
    t.prototype.mergeDefaultAndTheme = function (e, t) {
      var n = ZA(this);
      var r = n ? $A(e) : {};
      var i = this.subType;
      if (nj.hasClass(i)) {
        i += `Series`;
      }
      Jh(e, t.getTheme().get(this.subType));
      Jh(e, this.getDefaultOption());
      rC(e, `label`, [`show`]);
      this.fillDataTextStyle(e.data);
      if (n) {
        QA(e, r, n);
      }
    };
    t.prototype.mergeOption = function (e, t) {
      e = Jh(this.option, e, true);
      this.fillDataTextStyle(e.data);
      var n = ZA(this);
      if (n) {
        QA(this.option, e, n);
      }
      var r = nM(this).sourceManager;
      r.dirty();
      r.prepareSource();
      var i = this.getInitialData(e, t);
      uM(i, this);
      this.dataTask.dirty();
      this.dataTask.context.data = i;
      nM(this).dataBeforeProcessed = i;
      aM(this);
      this._initSelectedMapFromData(i);
    };
    t.prototype.fillDataTextStyle = function (e) {
      if (e && !fg(e)) {
        var t = [`show`];
        for (var n = 0; n < e.length; n++) {
          if (e[n] && e[n].label) {
            rC(e[n], `label`, t);
          }
        }
      }
    };
    t.prototype.getInitialData = function (e, t) {};
    t.prototype.appendData = function (e) {
      this.getRawData().appendData(e.data);
    };
    t.prototype.getData = function (e) {
      var t = fM(this);
      if (t) {
        var n = t.context.data;
        if (e == null || !n.getLinkedData) {
          return n;
        } else {
          return n.getLinkedData(e);
        }
      } else {
        return nM(this).data;
      }
    };
    t.prototype.getAllData = function () {
      var e = this.getData();
      if (e && e.getLinkedDataAll) {
        return e.getLinkedDataAll();
      } else {
        return [{
          data: e
        }];
      }
    };
    t.prototype.setData = function (e) {
      var t = fM(this);
      if (t) {
        var n = t.context;
        n.outputData = e;
        if (t !== this.dataTask) {
          n.data = e;
        }
      }
      nM(this).data = e;
    };
    t.prototype.getEncode = function () {
      var e = this.get(`encode`, true);
      if (e) {
        return Z(e);
      }
    };
    t.prototype.getSourceManager = function () {
      return nM(this).sourceManager;
    };
    t.prototype.getSource = function () {
      return this.getSourceManager().getSource();
    };
    t.prototype.getRawData = function () {
      return nM(this).dataBeforeProcessed;
    };
    t.prototype.getColorBy = function () {
      return this.get(`colorBy`) || `series`;
    };
    t.prototype.isColorBySeries = function () {
      return this.getColorBy() === `series`;
    };
    t.prototype.getBaseAxis = function () {
      var e = this.coordinateSystem;
      return e && e.getBaseAxis && e.getBaseAxis();
    };
    t.prototype.indicesOfNearest = function (e, t, n, r) {
      var i = this.getData();
      var a = this.coordinateSystem;
      var o = a && a.getAxis(e);
      if (!a || !o) {
        return [];
      }
      var s = o.dataToCoord(n);
      r ??= Infinity;
      var c = [];
      var l = Infinity;
      var u = -1;
      var d = 0;
      i.each(t, function (e, t) {
        var n = s - o.dataToCoord(e);
        var i = Math.abs(n);
        if (i <= r) {
          if (i < l || i === l && n >= 0 && u < 0) {
            l = i;
            u = n;
            d = 0;
          }
          if (n === u) {
            c[d++] = t;
          }
        }
      });
      c.length = d;
      return c;
    };
    t.prototype.formatTooltip = function (e, t, n) {
      return eM({
        series: this,
        dataIndex: e,
        multipleSeries: t
      });
    };
    t.prototype.isAnimationEnabled = function () {
      var e = this.ecModel;
      if (Rg.node && (!e || !e.ssr)) {
        return false;
      }
      var t = this.getShallow(`animation`);
      if (t && this.getData().count() > this.getShallow(`animationThreshold`)) {
        t = false;
      }
      return !!t;
    };
    t.prototype.restoreData = function () {
      this.dataTask.dirty();
    };
    t.prototype.getColorFromPalette = function (e, t, n) {
      var r = this.ecModel;
      var i = aj.prototype.getColorFromPalette.call(this, e, t, n);
      i ||= r.getColorFromPalette(e, t, n);
      return i;
    };
    t.prototype.coordDimToDataDim = function (e) {
      return this.getRawData().mapDimensionsAll(e);
    };
    t.prototype.getProgressive = function () {
      return this.get(`progressive`);
    };
    t.prototype.getProgressiveThreshold = function () {
      return this.get(`progressiveThreshold`);
    };
    t.prototype.select = function (e, t) {
      this._innerSelect(this.getData(t), e);
    };
    t.prototype.unselect = function (e, t) {
      var n = this.option.selectedMap;
      if (n) {
        var r = this.option.selectedMode;
        var i = this.getData(t);
        if (r === `series` || n === `all`) {
          this.option.selectedMap = {};
          this._selectedDataIndicesMap = {};
          return;
        }
        for (var a = 0; a < e.length; a++) {
          var o = e[a];
          var s = rM(i, o);
          n[s] = false;
          this._selectedDataIndicesMap[s] = -1;
        }
      }
    };
    t.prototype.toggleSelect = function (e, t) {
      var n = [];
      for (var r = 0; r < e.length; r++) {
        n[0] = e[r];
        if (this.isSelected(e[r], t)) {
          this.unselect(n, t);
        } else {
          this.select(n, t);
        }
      }
    };
    t.prototype.getSelectedDataIndices = function () {
      if (this.option.selectedMap === `all`) {
        return [].slice.call(this.getData().getIndices());
      }
      var e = this._selectedDataIndicesMap;
      for (var t = ig(e), n = [], r = 0; r < t.length; r++) {
        var i = e[t[r]];
        if (i >= 0) {
          n.push(i);
        }
      }
      return n;
    };
    t.prototype.isSelected = function (e, t) {
      var n = this.option.selectedMap;
      if (!n) {
        return false;
      }
      var r = this.getData(t);
      return (n === `all` || n[rM(r, e)]) && !r.getItemModel(e).get([`select`, `disabled`]);
    };
    t.prototype.isUniversalTransitionEnabled = function () {
      if (this.__universalTransitionEnabled) {
        return true;
      }
      var e = this.option.universalTransition;
      if (e) {
        if (e === true) {
          return true;
        } else {
          return e && e.enabled;
        }
      } else {
        return false;
      }
    };
    t.prototype._innerSelect = function (e, t) {
      var n;
      var r;
      var i = this.option;
      var a = i.selectedMode;
      var o = t.length;
      if (!!a && !!o) {
        if (a === `series`) {
          i.selectedMap = `all`;
        } else if (a === `multiple`) {
          if (!X(i.selectedMap)) {
            i.selectedMap = {};
          }
          var s = i.selectedMap;
          for (var c = 0; c < o; c++) {
            var l = t[c];
            var u = rM(e, l);
            s[u] = true;
            this._selectedDataIndicesMap[u] = e.getRawIndex(l);
          }
        } else if (a === `single` || a === true) {
          var d = t[o - 1];
          var u = rM(e, d);
          n = {};
          n[u] = true;
          i.selectedMap = n;
          this._selectedDataIndicesMap = (r = {}, r[u] = e.getRawIndex(d), r);
        }
      }
    };
    t.prototype._initSelectedMapFromData = function (e) {
      if (!this.option.selectedMap) {
        var t = [];
        if (e.hasItemOption) {
          e.each(function (n) {
            var r = e.getRawDataItem(n);
            if (r && r.selected) {
              t.push(n);
            }
          });
        }
        if (t.length > 0) {
          this._innerSelect(e, t);
        }
      }
    };
    t.registerClass = function (e) {
      return nj.registerClass(e);
    };
    t.protoInitialize = function () {
      var e = t.prototype;
      e.type = `series.__base__`;
      e.seriesIndex = 0;
      e.ignoreStyleOnData = false;
      e.hasSymbolVisual = false;
      e.defaultSymbol = `circle`;
      e.visualStyleAccessPath = `itemStyle`;
      e.visualDrawType = `fill`;
    }();
    return t;
  }(nj);
  $h(iM, uj);
  $h(iM, aj);
  Jg(iM, nj);
  function aM(e) {
    var t = e.name;
    if (!_C(e)) {
      e.name = oM(e) || t;
    }
  }
  function oM(e) {
    var t = e.getRawData();
    var n = t.mapDimensionsAll(`seriesName`);
    var r = [];
    q(n, function (e) {
      var n = t.getDimensionInfo(e);
      if (n.displayName) {
        r.push(n.displayName);
      }
    });
    return r.join(` `);
  }
  function sM(e) {
    return e.model.getRawData().count();
  }
  function cM(e) {
    var t = e.model;
    t.setData(t.getRawData().cloneShallow());
    return lM;
  }
  function lM(e, t) {
    if (t.outputData && e.end > t.outputData.count()) {
      t.model.getRawData().cloneShallow(t.outputData);
    }
  }
  function uM(e, t) {
    q(jg(e.CHANGABLE_METHODS, e.DOWNSAMPLE_METHODS), function (n) {
      e.wrapMethod(n, sg(dM, t));
    });
  }
  function dM(e, t) {
    var n = fM(e);
    if (n) {
      n.setOutputEnd((t || this).count());
    }
    return t;
  }
  function fM(e) {
    var t = (e.ecModel || {}).scheduler;
    var n = t && t.getPipeline(e.uid);
    if (n) {
      var r = n.currentTask;
      if (r) {
        var i = r.agentStubMap;
        if (i) {
          r = i.get(e.uid);
        }
      }
      return r;
    }
  }
  var pM = qx.extend({
    type: `triangle`,
    shape: {
      cx: 0,
      cy: 0,
      width: 0,
      height: 0
    },
    buildPath: function (e, t) {
      var n = t.cx;
      var r = t.cy;
      var i = t.width / 2;
      var a = t.height / 2;
      e.moveTo(n, r - a);
      e.lineTo(n + i, r + a);
      e.lineTo(n - i, r + a);
      e.closePath();
    }
  });
  var mM = {
    line: RT,
    rect: sS,
    roundRect: sS,
    square: sS,
    circle: cT,
    diamond: qx.extend({
      type: `diamond`,
      shape: {
        cx: 0,
        cy: 0,
        width: 0,
        height: 0
      },
      buildPath: function (e, t) {
        var n = t.cx;
        var r = t.cy;
        var i = t.width / 2;
        var a = t.height / 2;
        e.moveTo(n, r - a);
        e.lineTo(n + i, r);
        e.lineTo(n, r + a);
        e.lineTo(n - i, r);
        e.closePath();
      }
    }),
    pin: qx.extend({
      type: `pin`,
      shape: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      buildPath: function (e, t) {
        var n = t.x;
        var r = t.y;
        var i = t.width / 5 * 3;
        var a = Math.max(i, t.height);
        var o = i / 2;
        var s = o * o / (a - o);
        var c = r - a + o + s;
        var l = Math.asin(s / o);
        var u = Math.cos(l) * o;
        var d = Math.sin(l);
        var f = Math.cos(l);
        var p = o * 0.6;
        var m = o * 0.7;
        e.moveTo(n - u, c + s);
        e.arc(n, c, o, Math.PI - l, Math.PI * 2 + l);
        e.bezierCurveTo(n + u - d * p, c + s + f * p, n, r - m, n, r);
        e.bezierCurveTo(n, r - m, n - u + d * p, c + s + f * p, n - u, c + s);
        e.closePath();
      }
    }),
    arrow: qx.extend({
      type: `arrow`,
      shape: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      },
      buildPath: function (e, t) {
        var n = t.height;
        var r = t.width;
        var i = t.x;
        var a = t.y;
        var o = r / 3 * 2;
        e.moveTo(i, a);
        e.lineTo(i + o, a + n);
        e.lineTo(i, a + n / 4 * 3);
        e.lineTo(i - o, a + n);
        e.lineTo(i, a);
        e.closePath();
      }
    }),
    triangle: pM
  };
  var hM = {
    line: function (e, t, n, r, i) {
      i.x1 = e;
      i.y1 = t + r / 2;
      i.x2 = e + n;
      i.y2 = t + r / 2;
    },
    rect: function (e, t, n, r, i) {
      i.x = e;
      i.y = t;
      i.width = n;
      i.height = r;
    },
    roundRect: function (e, t, n, r, i) {
      i.x = e;
      i.y = t;
      i.width = n;
      i.height = r;
      i.r = Math.min(n, r) / 4;
    },
    square: function (e, t, n, r, i) {
      var a = Math.min(n, r);
      i.x = e;
      i.y = t;
      i.width = a;
      i.height = a;
    },
    circle: function (e, t, n, r, i) {
      i.cx = e + n / 2;
      i.cy = t + r / 2;
      i.r = Math.min(n, r) / 2;
    },
    diamond: function (e, t, n, r, i) {
      i.cx = e + n / 2;
      i.cy = t + r / 2;
      i.width = n;
      i.height = r;
    },
    pin: function (e, t, n, r, i) {
      i.x = e + n / 2;
      i.y = t + r / 2;
      i.width = n;
      i.height = r;
    },
    arrow: function (e, t, n, r, i) {
      i.x = e + n / 2;
      i.y = t + r / 2;
      i.width = n;
      i.height = r;
    },
    triangle: function (e, t, n, r, i) {
      i.cx = e + n / 2;
      i.cy = t + r / 2;
      i.width = n;
      i.height = r;
    }
  };
  var gM = {};
  q(mM, function (e, t) {
    gM[t] = new e();
  });
  var _M = qx.extend({
    type: `symbol`,
    shape: {
      symbolType: ``,
      x: 0,
      y: 0,
      width: 0,
      height: 0
    },
    calculateTextPosition: function (e, t, n) {
      var r = Z_(e, t, n);
      var i = this.shape;
      if (i && i.symbolType === `pin` && t.position === `inside`) {
        r.y = n.y + n.height * 0.4;
      }
      return r;
    },
    buildPath: function (e, t, n) {
      var r = t.symbolType;
      if (r !== `none`) {
        var i = gM[r];
        i ||= (r = `rect`, gM[r]);
        hM[r](t.x, t.y, t.width, t.height, i.shape);
        i.buildPath(e, i.shape, n);
      }
    }
  });
  function vM(e, t) {
    if (this.type !== `image`) {
      var n = this.style;
      if (this.__isEmptyBrush) {
        n.stroke = e;
        n.fill = t || kj.color.neutral00;
        n.lineWidth = 2;
      } else if (this.shape.symbolType === `line`) {
        n.stroke = e;
      } else {
        n.fill = e;
      }
      this.markRedraw();
    }
  }
  function yM(e, t, n, r, i, a, o) {
    var s = e.indexOf(`empty`) === 0;
    if (s) {
      e = e.substr(5, 1).toLowerCase() + e.substr(6);
    }
    var c = e.indexOf(`image://`) === 0 ? EE(e.slice(8), new Q(t, n, r, i), o ? `center` : `cover`) : e.indexOf(`path://`) === 0 ? TE(e.slice(7), {}, new Q(t, n, r, i), o ? `center` : `cover`) : new _M({
      shape: {
        symbolType: e,
        x: t,
        y: n,
        width: r,
        height: i
      }
    });
    c.__isEmptyBrush = s;
    c.setColor = vM;
    if (a) {
      c.setColor(a);
    }
    return c;
  }
  function bM(e) {
    if (!J(e)) {
      e = [+e, +e];
    }
    return [e[0] || 0, e[1] || 0];
  }
  function xM(e, t) {
    if (e != null) {
      if (!J(e)) {
        e = [e, e];
      }
      return [MS(e[0], t[0]) || 0, MS(vg(e[1], e[0]), t[1]) || 0];
    }
  }
  function SM(e, t) {
    var n = e.mapDimensionsAll(`defaultedLabel`);
    var r = n.length;
    if (r === 1) {
      var i = OO(e, t, n[0]);
      if (i == null) {
        return null;
      } else {
        return `${i}`;
      }
    } else if (r) {
      var a = [];
      for (var o = 0; o < n.length; o++) {
        a.push(OO(e, t, n[o]));
      }
      return a.join(` `);
    }
  }
  var CM = function (e) {
    G(t, e);
    function t(t, n, r, i) {
      var a = e.call(this) || this;
      a.updateData(t, n, r, i);
      return a;
    }
    t.prototype._createSymbol = function (e, t, n, r, i, a) {
      this.removeAll();
      var o = yM(e, -1, -1, 2, 2, null, a);
      o.attr({
        z2: vg(i, 100),
        culling: true,
        scaleX: r[0] / 2,
        scaleY: r[1] / 2
      });
      o.drift = wM;
      this._symbolType = e;
      this.add(o);
    };
    t.prototype.stopSymbolAnimation = function (e) {
      this.childAt(0).stopAnimation(null, e);
    };
    t.prototype.getSymbolType = function () {
      return this._symbolType;
    };
    t.prototype.getSymbolPath = function () {
      return this.childAt(0);
    };
    t.prototype.highlight = function () {
      uw(this.childAt(0));
    };
    t.prototype.downplay = function () {
      dw(this.childAt(0));
    };
    t.prototype.setZ = function (e, t) {
      var n = this.childAt(0);
      n.zlevel = e;
      n.z = t;
    };
    t.prototype.setDraggable = function (e, t) {
      var n = this.childAt(0);
      n.draggable = e;
      n.cursor = !t && e ? `move` : n.cursor;
    };
    t.prototype.updateData = function (e, n, r, i) {
      this.silent = false;
      var a = e.getItemVisual(n, `symbol`) || `circle`;
      var o = e.hostModel;
      var s = t.getSymbolSize(e, n);
      var c = t.getSymbolZ2(e, n);
      var l = a !== this._symbolType;
      var u = i && i.disableAnimation;
      if (l) {
        var d = e.getItemVisual(n, `symbolKeepAspect`);
        this._createSymbol(a, e, n, s, c, d);
      } else {
        var f = this.childAt(0);
        f.silent = false;
        var p = {
          scaleX: s[0] / 2,
          scaleY: s[1] / 2
        };
        if (u) {
          f.attr(p);
        } else {
          lE(f, p, o, n);
        }
        hE(f);
      }
      this._updateCommon(e, n, s, r, i);
      if (l) {
        var f = this.childAt(0);
        if (!u) {
          var p = {
            scaleX: this._sizeX,
            scaleY: this._sizeY,
            style: {
              opacity: f.style.opacity
            }
          };
          f.scaleX = f.scaleY = 0;
          f.style.opacity = 0;
          uE(f, p, o, n);
        }
      }
      if (u) {
        this.childAt(0).stopAnimation(`leave`);
      }
    };
    t.prototype._updateCommon = function (e, t, n, r, i) {
      var a = this.childAt(0);
      var o = e.hostModel;
      var s;
      var c;
      var l;
      var u;
      var d;
      var f;
      var p;
      var m;
      var h;
      if (r) {
        s = r.emphasisItemStyle;
        c = r.blurItemStyle;
        l = r.selectItemStyle;
        u = r.focus;
        d = r.blurScope;
        p = r.labelStatesModels;
        m = r.hoverScale;
        h = r.cursorStyle;
        f = r.emphasisDisabled;
      }
      if (!r || e.hasItemOption) {
        var g = r && r.itemModel ? r.itemModel : e.getItemModel(t);
        var _ = g.getModel(`emphasis`);
        s = _.getModel(`itemStyle`).getItemStyle();
        l = g.getModel([`select`, `itemStyle`]).getItemStyle();
        c = g.getModel([`blur`, `itemStyle`]).getItemStyle();
        u = _.get(`focus`);
        d = _.get(`blurScope`);
        f = _.get(`disabled`);
        p = uD(g);
        m = _.getShallow(`scale`);
        h = g.getShallow(`cursor`);
      }
      var v = e.getItemVisual(t, `symbolRotate`);
      a.attr(`rotation`, (v || 0) * Math.PI / 180 || 0);
      var y = xM(e.getItemVisual(t, `symbolOffset`), n);
      if (y) {
        a.x = y[0];
        a.y = y[1];
      }
      if (h) {
        a.attr(`cursor`, h);
      }
      var b = e.getItemVisual(t, `style`);
      var x = b.fill;
      if (a instanceof $x) {
        var S = a.style;
        a.useStyle(K({
          image: S.image,
          x: S.x,
          y: S.y,
          width: S.width,
          height: S.height
        }, b));
      } else {
        if (a.__isEmptyBrush) {
          a.useStyle(K({}, b));
        } else {
          a.useStyle(b);
        }
        a.style.decal = null;
        a.setColor(x, i && i.symbolInnerColor);
        a.style.strokeNoScale = true;
      }
      var C = e.getItemVisual(t, `liftZ`);
      var w = this._z2;
      if (C == null) {
        if (w != null) {
          a.z2 = w;
          this._z2 = null;
        }
      } else {
        w ?? (this._z2 = a.z2, a.z2 += C);
      }
      var T = i && i.useNameLabel;
      lD(a, p, {
        labelFetcher: o,
        labelDataIndex: t,
        defaultText: E,
        inheritColor: x,
        defaultOpacity: b.opacity
      });
      function E(t) {
        if (T) {
          return e.getName(t);
        } else {
          return SM(e, t);
        }
      }
      this._sizeX = n[0] / 2;
      this._sizeY = n[1] / 2;
      var D = a.ensureState(`emphasis`);
      D.style = s;
      a.ensureState(`select`).style = l;
      a.ensureState(`blur`).style = c;
      var O = m == null || m === true ? Math.max(1.1, 3 / this._sizeY) : isFinite(m) && m > 0 ? +m : 1;
      D.scaleX = this._sizeX * O;
      D.scaleY = this._sizeY * O;
      this.setSymbolScale(1);
      kw(this, u, d, f);
    };
    t.prototype.setSymbolScale = function (e) {
      this.scaleX = this.scaleY = e;
    };
    t.prototype.fadeOut = function (e, t, n) {
      var r = this.childAt(0);
      var i = jC(this).dataIndex;
      var a = n && n.animation;
      this.silent = r.silent = true;
      if (n && n.fadeLabel) {
        var o = r.getTextContent();
        if (o) {
          fE(o, {
            style: {
              opacity: 0
            }
          }, t, {
            dataIndex: i,
            removeOpt: a,
            cb: function () {
              r.removeTextContent();
            }
          });
        }
      } else {
        r.removeTextContent();
      }
      fE(r, {
        style: {
          opacity: 0
        },
        scaleX: 0,
        scaleY: 0
      }, t, {
        dataIndex: i,
        cb: e,
        removeOpt: a
      });
    };
    t.getSymbolSize = function (e, t) {
      return bM(e.getItemVisual(t, `symbolSize`));
    };
    t.getSymbolZ2 = function (e, t) {
      return e.getItemVisual(t, `z2`);
    };
    return t;
  }(oT);
  function wM(e, t) {
    this.parent.drift(e, t);
  }
  function TM(e, t, n, r) {
    return t && !isNaN(t[0]) && !isNaN(t[1]) && (!r.isIgnore || !r.isIgnore(n)) && (!r.clipShape || !!r.clipShape.contain(t[0], t[1])) && e.getItemVisual(n, `symbol`) !== `none`;
  }
  function EM(e) {
    if (e != null && !X(e)) {
      e = {
        isIgnore: e
      };
    }
    return e || {};
  }
  function DM(e) {
    var t = e.hostModel;
    var n = t.getModel(`emphasis`);
    return {
      emphasisItemStyle: n.getModel(`itemStyle`).getItemStyle(),
      blurItemStyle: t.getModel([`blur`, `itemStyle`]).getItemStyle(),
      selectItemStyle: t.getModel([`select`, `itemStyle`]).getItemStyle(),
      focus: n.get(`focus`),
      blurScope: n.get(`blurScope`),
      emphasisDisabled: n.get(`disabled`),
      hoverScale: n.get(`scale`),
      labelStatesModels: uD(t),
      cursorStyle: t.get(`cursor`)
    };
  }
  var OM = function () {
    function e(e) {
      this.group = new oT();
      this._SymbolCtor = e || CM;
    }
    e.prototype.updateData = function (e, t) {
      this._progressiveEls = null;
      t = EM(t);
      var n = this.group;
      var r = e.hostModel;
      var i = this._data;
      var a = this._SymbolCtor;
      var o = t.disableAnimation;
      var s = DM(e);
      var c = {
        disableAnimation: o
      };
      var l = t.getSymbolPoint || function (t) {
        return e.getItemLayout(t);
      };
      if (!i) {
        n.removeAll();
      }
      e.diff(i).add(function (r) {
        var i = l(r);
        if (TM(e, i, r, t)) {
          var o = new a(e, r, s, c);
          o.setPosition(i);
          e.setItemGraphicEl(r, o);
          n.add(o);
        }
      }).update(function (u, d) {
        var f = i.getItemGraphicEl(d);
        var p = l(u);
        if (!TM(e, p, u, t)) {
          n.remove(f);
          return;
        }
        var m = e.getItemVisual(u, `symbol`) || `circle`;
        var h = f && f.getSymbolType && f.getSymbolType();
        if (!f || h && h !== m) {
          n.remove(f);
          f = new a(e, u, s, c);
          f.setPosition(p);
        } else {
          f.updateData(e, u, s, c);
          var g = {
            x: p[0],
            y: p[1]
          };
          if (o) {
            f.attr(g);
          } else {
            lE(f, g, r);
          }
        }
        n.add(f);
        e.setItemGraphicEl(u, f);
      }).remove(function (e) {
        var t = i.getItemGraphicEl(e);
        if (t) {
          t.fadeOut(function () {
            n.remove(t);
          }, r);
        }
      }).execute();
      this._getSymbolPoint = l;
      this._data = e;
    };
    e.prototype.updateLayout = function () {
      var e = this;
      var t = this._data;
      if (t) {
        t.eachItemGraphicEl(function (t, n) {
          var r = e._getSymbolPoint(n);
          t.setPosition(r);
          t.markRedraw();
        });
      }
    };
    e.prototype.incrementalPrepareUpdate = function (e) {
      this._seriesScope = DM(e);
      this._data = null;
      this.group.removeAll();
    };
    e.prototype.incrementalUpdate = function (e, t, n) {
      this._progressiveEls = [];
      n = EM(n);
      function r(e) {
        if (!e.isGroup) {
          e.incremental = true;
          e.ensureState(`emphasis`).hoverLayer = true;
        }
      }
      for (var i = e.start; i < e.end; i++) {
        var a = t.getItemLayout(i);
        if (TM(t, a, i, n)) {
          var o = new this._SymbolCtor(t, i, this._seriesScope);
          o.traverse(r);
          o.setPosition(a);
          this.group.add(o);
          t.setItemGraphicEl(i, o);
          this._progressiveEls.push(o);
        }
      }
    };
    e.prototype.eachRendered = function (e) {
      ZE(this._progressiveEls || this.group, e);
    };
    e.prototype.remove = function (e) {
      var t = this.group;
      var n = this._data;
      if (n && e) {
        n.eachItemGraphicEl(function (e) {
          e.fadeOut(function () {
            t.remove(e);
          }, n.hostModel);
        });
      } else {
        t.removeAll();
      }
    };
    return e;
  }();
  var kM = typeof Float32Array < `u`;
  var AM = kM ? Float32Array : Array;
  function jM(e) {
    if (J(e)) {
      if (kM) {
        return new Float32Array(e);
      } else {
        return e;
      }
    } else {
      return new AM(e);
    }
  }
  function MM() {
    var e = SC();
    return function (t) {
      var n = e(t);
      var r = t.pipelineContext;
      var i = !!n.large;
      var a = !!n.progressiveRender;
      var o = n.large = !!r && !!r.large;
      var s = n.progressiveRender = !!r && !!r.progressiveRender;
      return (i !== o || a !== s) && `reset`;
    };
  }
  var NM = SC();
  var PM = MM();
  var FM = function () {
    function e() {
      this.group = new oT();
      this.uid = Gk(`viewChart`);
      this.renderTask = fj({
        plan: RM,
        reset: zM
      });
      this.renderTask.context = {
        view: this
      };
    }
    e.prototype.init = function (e, t) {};
    e.prototype.render = function (e, t, n, r) {};
    e.prototype.highlight = function (e, t, n, r) {
      var i = e.getData(r && r.dataType);
      if (i) {
        LM(i, r, `emphasis`);
      }
    };
    e.prototype.downplay = function (e, t, n, r) {
      var i = e.getData(r && r.dataType);
      if (i) {
        LM(i, r, `normal`);
      }
    };
    e.prototype.remove = function (e, t) {
      this.group.removeAll();
    };
    e.prototype.dispose = function (e, t) {};
    e.prototype.updateView = function (e, t, n, r) {
      this.render(e, t, n, r);
    };
    e.prototype.updateLayout = function (e, t, n, r) {
      this.render(e, t, n, r);
    };
    e.prototype.updateVisual = function (e, t, n, r) {
      this.render(e, t, n, r);
    };
    e.prototype.eachRendered = function (e) {
      ZE(this.group, e);
    };
    e.markUpdateMethod = function (e, t) {
      NM(e).updateMethod = t;
    };
    e.protoInitialize = function () {
      var t = e.prototype;
      t.type = `chart`;
    }();
    return e;
  }();
  function IM(e, t, n) {
    if (e && Mw(e)) {
      (t === `emphasis` ? uw : dw)(e, n);
    }
  }
  function LM(e, t, n) {
    var r = xC(e, t);
    var i = t && t.highlightKey != null ? Pw(t.highlightKey) : null;
    if (r == null) {
      e.eachItemGraphicEl(function (e) {
        IM(e, n, i);
      });
    } else {
      q(nC(r), function (t) {
        IM(e.getItemGraphicEl(t), n, i);
      });
    }
  }
  Kg(FM, [`dispose`]);
  $g(FM);
  function RM(e) {
    return PM(e.model);
  }
  function zM(e) {
    var t = e.model;
    var n = e.ecModel;
    var r = e.api;
    var i = e.payload;
    var a = t.pipelineContext.progressiveRender;
    var o = e.view;
    var s = i && NM(i).updateMethod;
    var c = a ? `incrementalPrepareRender` : s && o[s] ? s : `render`;
    if (c !== `render`) {
      o[c](t, n, r, i);
    }
    return BM[c];
  }
  var BM = {
    incrementalPrepareRender: {
      progress: function (e, t) {
        t.view.incrementalRender(e, t.model, t.ecModel, t.api, t.payload);
      }
    },
    render: {
      forceFirstProgress: true,
      progress: function (e, t) {
        t.view.render(t.model, t.ecModel, t.api, t.payload);
      }
    }
  };
  function VM(e, t, n, r, i) {
    var a = e.getArea();
    var o = a.x;
    var s = a.y;
    var c = a.width;
    var l = a.height;
    var u = n.get([`lineStyle`, `width`]) || 0;
    o -= u / 2;
    s -= u / 2;
    c += u;
    l += u;
    c = Math.ceil(c);
    if (o !== Math.floor(o)) {
      o = Math.floor(o);
      c++;
    }
    var d = new sS({
      shape: {
        x: o,
        y: s,
        width: c,
        height: l
      }
    });
    if (t) {
      var f = e.getBaseAxis();
      var p = f.isHorizontal();
      var m = f.inverse;
      if (p) {
        if (m) {
          d.shape.x += c;
        }
        d.shape.width = 0;
      } else {
        if (!m) {
          d.shape.y += l;
        }
        d.shape.height = 0;
      }
      var h = cg(i) ? function (e) {
        i(e, d);
      } : null;
      uE(d, {
        shape: {
          width: c,
          height: l,
          x: o,
          y: s
        }
      }, n, null, r, h);
    }
    return d;
  }
  function HM(e, t, n) {
    var r = e.getArea();
    var i = FS(r.r0, 1);
    var a = FS(r.r, 1);
    var o = new DT({
      shape: {
        cx: FS(e.cx, 1),
        cy: FS(e.cy, 1),
        r0: i,
        r: a,
        startAngle: r.startAngle,
        endAngle: r.endAngle,
        clockwise: r.clockwise
      }
    });
    if (t) {
      if (e.getBaseAxis().dim === `angle`) {
        o.shape.endAngle = r.startAngle;
      } else {
        o.shape.r = i;
      }
      uE(o, {
        shape: {
          endAngle: r.endAngle,
          r: a
        }
      }, n);
    }
    return o;
  }
  function UM(e, t, n, r, i) {
    if (e) {
      if (e.type === `polar`) {
        return HM(e, t, n);
      } else if (e.type === `cartesian2d`) {
        return VM(e, t, n, r, i);
      } else {
        return null;
      }
    } else {
      return null;
    }
  }
  function WM(e, t) {
    return {
      seriesType: e,
      plan: MM(),
      reset: function (e) {
        var n = e.getData();
        var r = e.coordinateSystem;
        var i = e.pipelineContext;
        var a = t || i.large;
        if (r) {
          var o = tg(r.dimensions, function (e) {
            return n.mapDimension(e);
          }).slice(0, 2);
          var s = o.length;
          var c = n.getCalculationInfo(`stackResultDimension`);
          if (Rk(n, o[0])) {
            o[0] = c;
          }
          if (Rk(n, o[1])) {
            o[1] = c;
          }
          var l = n.getStore();
          var u = n.getDimensionIndex(o[0]);
          var d = n.getDimensionIndex(o[1]);
          return s && {
            progress: function (e, t) {
              var n = e.end - e.start;
              var i = a && jM(n * s);
              var o = [];
              var c = [];
              for (var f = e.start, p = 0; f < e.end; f++) {
                var m = undefined;
                if (s === 1) {
                  var h = l.get(u, f);
                  m = r.dataToPoint(h, null, c);
                } else {
                  o[0] = l.get(u, f);
                  o[1] = l.get(d, f);
                  m = r.dataToPoint(o, null, c);
                }
                if (a) {
                  i[p++] = m[0];
                  i[p++] = m[1];
                } else {
                  t.setItemLayout(f, m.slice());
                }
              }
              if (a) {
                t.setLayout(`points`, i);
              }
            }
          };
        }
      }
    };
  }
  var GM = `\0__throttleOriginMethod`;
  var KM = `\0__throttleRate`;
  var qM = `\0__throttleType`;
  function JM(e, t, n) {
    var r;
    var i = 0;
    var a = 0;
    var o = null;
    var s;
    var c;
    var l;
    var u;
    t ||= 0;
    function d() {
      a = new Date().getTime();
      o = null;
      e.apply(c, l || []);
    }
    function f() {
      var e = [...arguments];
      r = new Date().getTime();
      c = this;
      l = e;
      var f = u || t;
      var p = u || n;
      u = null;
      s = r - (p ? i : a) - f;
      clearTimeout(o);
      if (p) {
        o = setTimeout(d, f);
      } else if (s >= 0) {
        d();
      } else {
        o = setTimeout(d, -s);
      }
      i = r;
    }
    f.clear = function () {
      o &&= (clearTimeout(o), null);
    };
    f.debounceNextCall = function (e) {
      u = e;
    };
    return f;
  }
  function YM(e, t, n, r) {
    var i = e[t];
    if (i) {
      var a = i[GM] || i;
      var o = i[qM];
      if (i[KM] !== n || o !== r) {
        if (n == null || !r) {
          return e[t] = a;
        }
        i = e[t] = JM(a, n, r === `debounce`);
        i[GM] = a;
        i[qM] = r;
        i[KM] = n;
      }
      return i;
    }
  }
  function XM(e, t) {
    var n = e[t];
    if (n && n[GM]) {
      if (n.clear) {
        n.clear();
      }
      e[t] = n[GM];
    }
  }
  function ZM(e, t) {
    function n(t, n) {
      var r = [];
      t.eachComponent({
        mainType: `series`,
        subType: e,
        query: n
      }, function (e) {
        r.push(e.seriesIndex);
      });
      return r;
    }
    q([[`${e}ToggleSelect`, `toggleSelect`], [`${e}Select`, `select`], [`${e}UnSelect`, `unselect`]], function (e) {
      t(e[0], function (t, r, i) {
        t = K({}, t);
        i.dispatchAction(K(t, {
          type: e[1],
          seriesIndex: n(r, t)
        }));
      });
    });
  }
  function QM(e, t, n, r, i) {
    var a = e + t;
    if (!n.isSilent(a)) {
      r.eachComponent({
        mainType: `series`,
        subType: `pie`
      }, function (e) {
        var t = e.seriesIndex;
        var r = e.option.selectedMap;
        for (var o = i.selected, s = 0; s < o.length; s++) {
          if (o[s].seriesIndex === t) {
            var c = e.getData();
            var l = xC(c, i.fromActionPayload);
            n.trigger(a, {
              type: a,
              seriesId: e.id,
              name: J(l) ? c.getName(l[0]) : c.getName(l),
              selected: Y(r) ? r : K({}, r)
            });
          }
        }
      });
    }
  }
  function $M(e, t, n) {
    e.on(`selectchanged`, function (e) {
      var r = n.getModel();
      if (e.isFromClick) {
        QM(`map`, `selectchanged`, t, r, e);
        QM(`pie`, `selectchanged`, t, r, e);
      } else if (e.fromAction === `select`) {
        QM(`map`, `selected`, t, r, e);
        QM(`pie`, `selected`, t, r, e);
      } else if (e.fromAction === `unselect`) {
        QM(`map`, `unselected`, t, r, e);
        QM(`pie`, `unselected`, t, r, e);
      }
    });
  }
  var eN = [`label`, `labelLine`, `layoutOption`, `priority`, `defaultAttr`, `marginForce`, `minMarginForce`, `marginDefault`, `suggestIgnore`];
  var tN = 1;
  var nN = 2;
  var rN = tN | nN;
  function iN(e, t, n) {
    n ||= rN;
    if (t) {
      e.dirty |= n;
    } else {
      e.dirty &= ~n;
    }
  }
  function aN(e, t) {
    t ||= rN;
    return e.dirty == null || !!(e.dirty & t);
  }
  function oN(e) {
    if (e) {
      if (aN(e)) {
        sN(e, e.label, e);
      }
      return e;
    }
  }
  function sN(e, t, n) {
    var r = t.getComputedTransform();
    e.transform = tD(e.transform, r);
    var i = e.localRect = eD(e.localRect, t.getBoundingRect());
    var a = t.style;
    var o = a.margin;
    var s = n && n.marginForce;
    var c = n && n.minMarginForce;
    var l = n && n.marginDefault;
    var u = a.__marginType;
    if (u == null && l) {
      o = l;
      u = xD.textMargin;
    }
    for (var d = 0; d < 4; d++) {
      cN[d] = u === xD.minMargin && c && c[d] != null ? c[d] : s && s[d] != null ? s[d] : o ? o[d] : 0;
    }
    if (u === xD.textMargin) {
      KE(i, cN, false, false);
    }
    var f = e.rect = eD(e.rect, i);
    if (r) {
      f.applyTransform(r);
    }
    if (u === xD.minMargin) {
      KE(f, cN, false, false);
    }
    e.axisAligned = QE(r);
    (e.label = e.label || {}).ignore = t.ignore;
    iN(e, false);
    iN(e, true, nN);
    return e;
  }
  var cN = [0, 0, 0, 0];
  function lN(e, t, n) {
    e.transform = tD(e.transform, n);
    e.localRect = eD(e.localRect, t);
    e.rect = eD(e.rect, t);
    if (n) {
      e.rect.applyTransform(n);
    }
    e.axisAligned = QE(n);
    e.obb = undefined;
    (e.label = e.label || {}).ignore = false;
    return e;
  }
  function uN(e, t) {
    if (e) {
      e.label.x += t.x;
      e.label.y += t.y;
      e.label.markRedraw();
      var n = e.transform;
      if (n) {
        n[4] += t.x;
        n[5] += t.y;
      }
      var r = e.rect;
      if (r) {
        r.x += t.x;
        r.y += t.y;
      }
      var i = e.obb;
      if (i) {
        i.fromBoundingRect(e.localRect, n);
      }
    }
  }
  function dN(e, t) {
    for (var n = 0; n < eN.length; n++) {
      var r = eN[n];
      e[r] ??= t[r];
    }
    return oN(e);
  }
  function fN(e) {
    var t = e.obb;
    if (!t || aN(e, nN)) {
      e.obb = t ||= new rE();
      t.fromBoundingRect(e.localRect, e.transform);
      iN(e, false, nN);
    }
    return t;
  }
  function pN(e) {
    var t = [];
    e.sort(function (e, t) {
      return !!t.suggestIgnore - +!!e.suggestIgnore || t.priority - e.priority;
    });
    function n(e) {
      if (!e.ignore) {
        var t = e.ensureState(`emphasis`);
        t.ignore ??= false;
      }
      e.ignore = true;
    }
    for (var r = 0; r < e.length; r++) {
      var i = oN(e[r]);
      if (!i.label.ignore) {
        var a = i.label;
        var o = i.labelLine;
        var s = false;
        for (var c = 0; c < t.length; c++) {
          if (mN(i, t[c], null, {
            touchThreshold: 0.05
          })) {
            s = true;
            break;
          }
        }
        if (s) {
          n(a);
          if (o) {
            n(o);
          }
        } else {
          t.push(i);
        }
      }
    }
  }
  function mN(e, t, n, r) {
    if (!e || !t || e.label && e.label.ignore || t.label && t.label.ignore || !e.rect.intersect(t.rect, n, r)) {
      return false;
    } else if (e.axisAligned && t.axisAligned) {
      return true;
    } else {
      return fN(e).intersect(fN(t), n, r);
    }
  }
  function hN(e, t, n) {
    t = J(t) && {
      coordDimensions: t
    } || K({
      encodeDefine: e.getEncode()
    }, t);
    var r = e.getSource();
    var i = vk(r, t).dimensions;
    var a = new _k(i, e);
    a.initData(r, n);
    return a;
  }
  var gN = function () {
    function e(e, t) {
      this.target = e;
      this.topTarget = t && t.topTarget;
    }
    return e;
  }();
  var _N = function () {
    function e(e) {
      this.handler = e;
      e.on(`mousedown`, this._dragStart, this);
      e.on(`mousemove`, this._drag, this);
      e.on(`mouseup`, this._dragEnd, this);
    }
    e.prototype._dragStart = function (e) {
      for (var t = e.target; t && !t.draggable;) {
        t = t.parent || t.__hostTarget;
      }
      if (t) {
        this._draggingTarget = t;
        t.dragging = true;
        this._x = e.offsetX;
        this._y = e.offsetY;
        this.handler.dispatchToElement(new gN(t, e), `dragstart`, e.event);
      }
    };
    e.prototype._drag = function (e) {
      var t = this._draggingTarget;
      if (t) {
        var n = e.offsetX;
        var r = e.offsetY;
        var i = n - this._x;
        var a = r - this._y;
        this._x = n;
        this._y = r;
        t.drift(i, a, e);
        this.handler.dispatchToElement(new gN(t, e), `drag`, e.event);
        var o = this.handler.findHover(n, r, t).target;
        var s = this._dropTarget;
        this._dropTarget = o;
        if (t !== o) {
          if (s && o !== s) {
            this.handler.dispatchToElement(new gN(s, e), `dragleave`, e.event);
          }
          if (o && o !== s) {
            this.handler.dispatchToElement(new gN(o, e), `dragenter`, e.event);
          }
        }
      }
    };
    e.prototype._dragEnd = function (e) {
      var t = this._draggingTarget;
      if (t) {
        t.dragging = false;
      }
      this.handler.dispatchToElement(new gN(t, e), `dragend`, e.event);
      if (this._dropTarget) {
        this.handler.dispatchToElement(new gN(this._dropTarget, e), `drop`, e.event);
      }
      this._draggingTarget = null;
      this._dropTarget = null;
    };
    return e;
  }();
  var vN = /^(?:mouse|pointer|contextmenu|drag|drop)|click/;
  var yN = [];
  var bN = Rg.browser.firefox && +Rg.browser.version.split(`.`)[0] < 39;
  function xN(e, t, n, r) {
    n ||= {};
    if (r) {
      SN(e, t, n);
    } else if (bN && t.layerX != null && t.layerX !== t.offsetX) {
      n.zrX = t.layerX;
      n.zrY = t.layerY;
    } else if (t.offsetX == null) {
      SN(e, t, n);
    } else {
      n.zrX = t.offsetX;
      n.zrY = t.offsetY;
    }
    return n;
  }
  function SN(e, t, n) {
    if (Rg.domSupported && e.getBoundingClientRect) {
      var r = t.clientX;
      var i = t.clientY;
      if (iA(e)) {
        var a = e.getBoundingClientRect();
        n.zrX = r - a.left;
        n.zrY = i - a.top;
        return;
      } else if (tA(yN, e, r, i)) {
        n.zrX = yN[0];
        n.zrY = yN[1];
        return;
      }
    }
    n.zrX = n.zrY = 0;
  }
  function CN(e) {
    return e || window.event;
  }
  function wN(e, t, n) {
    t = CN(t);
    if (t.zrX != null) {
      return t;
    }
    var r = t.type;
    if (r && r.indexOf(`touch`) >= 0) {
      var i = r === `touchend` ? t.changedTouches[0] : t.targetTouches[0];
      if (i) {
        xN(e, i, t, n);
      }
    } else {
      xN(e, t, t, n);
      var a = TN(t);
      t.zrDelta = a ? a / 120 : -(t.detail || 0) / 3;
    }
    var o = t.button;
    if (t.which == null && o !== undefined && vN.test(t.type)) {
      t.which = o & 1 ? 1 : o & 2 ? 3 : o & 4 ? 2 : 0;
    }
    return t;
  }
  function TN(e) {
    var t = e.wheelDelta;
    if (t) {
      return t;
    }
    var n = e.deltaX;
    var r = e.deltaY;
    if (n == null || r == null) {
      return t;
    }
    var i = Math.abs(r === 0 ? n : r);
    var a = r > 0 ? -1 : r < 0 ? 1 : n > 0 ? -1 : 1;
    return i * 3 * a;
  }
  function EN(e, t, n, r) {
    e.addEventListener(t, n, r);
  }
  function DN(e, t, n, r) {
    e.removeEventListener(t, n, r);
  }
  function ON(e) {
    e.preventDefault();
    e.stopPropagation();
    e.cancelBubble = true;
  }
  function kN(e) {
    return e.which === 2 || e.which === 3;
  }
  var AN = function () {
    function e() {
      this._track = [];
    }
    e.prototype.recognize = function (e, t, n) {
      this._doTrack(e, t, n);
      return this._recognize(e);
    };
    e.prototype.clear = function () {
      this._track.length = 0;
      return this;
    };
    e.prototype._doTrack = function (e, t, n) {
      var r = e.touches;
      if (r) {
        var i = {
          points: [],
          touches: [],
          target: t,
          event: e
        };
        for (var a = 0, o = r.length; a < o; a++) {
          var s = r[a];
          var c = xN(n, s, {});
          i.points.push([c.zrX, c.zrY]);
          i.touches.push(s);
        }
        this._track.push(i);
      }
    };
    e.prototype._recognize = function (e) {
      for (var t in NN) {
        if (NN.hasOwnProperty(t)) {
          var n = NN[t](this._track, e);
          if (n) {
            return n;
          }
        }
      }
    };
    return e;
  }();
  function jN(e) {
    var t = e[1][0] - e[0][0];
    var n = e[1][1] - e[0][1];
    return Math.sqrt(t * t + n * n);
  }
  function MN(e) {
    return [(e[0][0] + e[1][0]) / 2, (e[0][1] + e[1][1]) / 2];
  }
  var NN = {
    pinch: function (e, t) {
      var n = e.length;
      if (n) {
        var r = (e[n - 1] || {}).points;
        var i = (e[n - 2] || {}).points || r;
        if (i && i.length > 1 && r && r.length > 1) {
          var a = jN(r) / jN(i);
          if (!isFinite(a)) {
            a = 1;
          }
          t.pinchScale = a;
          var o = MN(r);
          t.pinchX = o[0];
          t.pinchY = o[1];
          return {
            type: `pinch`,
            target: e[0].target,
            event: t
          };
        }
      }
    }
  };
  var PN = `silent`;
  function FN(e, t, n) {
    return {
      type: e,
      event: n,
      target: t.target,
      topTarget: t.topTarget,
      cancelBubble: false,
      offsetX: n.zrX,
      offsetY: n.zrY,
      gestureEvent: n.gestureEvent,
      pinchX: n.pinchX,
      pinchY: n.pinchY,
      pinchScale: n.pinchScale,
      wheelDelta: n.zrDelta,
      zrByTouch: n.zrByTouch,
      which: n.which,
      stop: IN
    };
  }
  function IN() {
    ON(this.event);
  }
  var LN = function (e) {
    G(t, e);
    function t() {
      var t = e !== null && e.apply(this, arguments) || this;
      t.handler = null;
      return t;
    }
    t.prototype.dispose = function () {};
    t.prototype.setCursor = function () {};
    return t;
  }(pb);
  var RN = function () {
    function e(e, t) {
      this.x = e;
      this.y = t;
    }
    return e;
  }();
  var zN = [`click`, `dblclick`, `mousewheel`, `mouseout`, `mouseup`, `mousedown`, `mousemove`, `contextmenu`];
  var BN = new Q(0, 0, 0, 0);
  var VN = function (e) {
    G(t, e);
    function t(t, n, r, i, a) {
      var o = e.call(this) || this;
      o._hovered = new RN(0, 0);
      o.storage = t;
      o.painter = n;
      o.painterRoot = i;
      o._pointerSize = a;
      r ||= new LN();
      o.proxy = null;
      o.setHandlerProxy(r);
      o._draggingMgr = new _N(o);
      return o;
    }
    t.prototype.setHandlerProxy = function (e) {
      if (this.proxy) {
        this.proxy.dispose();
      }
      if (e) {
        q(zN, function (t) {
          if (e.on) {
            e.on(t, this[t], this);
          }
        }, this);
        e.handler = this;
      }
      this.proxy = e;
    };
    t.prototype.mousemove = function (e) {
      var t = e.zrX;
      var n = e.zrY;
      var r = WN(this, t, n);
      var i = this._hovered;
      var a = i.target;
      if (a && !a.__zr) {
        i = this.findHover(i.x, i.y);
        a = i.target;
      }
      var o = this._hovered = r ? new RN(t, n) : this.findHover(t, n);
      var s = o.target;
      var c = this.proxy;
      if (c.setCursor) {
        c.setCursor(s ? s.cursor : `default`);
      }
      if (a && s !== a) {
        this.dispatchToElement(i, `mouseout`, e);
      }
      this.dispatchToElement(o, `mousemove`, e);
      if (s && s !== a) {
        this.dispatchToElement(o, `mouseover`, e);
      }
    };
    t.prototype.mouseout = function (e) {
      var t = e.zrEventControl;
      if (t !== `only_globalout`) {
        this.dispatchToElement(this._hovered, `mouseout`, e);
      }
      if (t !== `no_globalout`) {
        this.trigger(`globalout`, {
          type: `globalout`,
          event: e
        });
      }
    };
    t.prototype.resize = function () {
      this._hovered = new RN(0, 0);
    };
    t.prototype.dispatch = function (e, t) {
      var n = this[e];
      if (n) {
        n.call(this, t);
      }
    };
    t.prototype.dispose = function () {
      this.proxy.dispose();
      this.storage = null;
      this.proxy = null;
      this.painter = null;
    };
    t.prototype.setCursorStyle = function (e) {
      var t = this.proxy;
      if (t.setCursor) {
        t.setCursor(e);
      }
    };
    t.prototype.dispatchToElement = function (e, t, n) {
      e ||= {};
      var r = e.target;
      if (!r || !r.silent) {
        for (var i = `on${t}`, a = FN(t, e, n); r && (r[i] && (a.cancelBubble = !!r[i].call(r, a)), r.trigger(t, a), r = r.__hostTarget ? r.__hostTarget : r.parent, !a.cancelBubble););
        if (!a.cancelBubble) {
          this.trigger(t, a);
          if (this.painter && this.painter.eachOtherLayer) {
            this.painter.eachOtherLayer(function (e) {
              if (typeof e[i] == `function`) {
                e[i].call(e, a);
              }
              if (e.trigger) {
                e.trigger(t, a);
              }
            });
          }
        }
      }
    };
    t.prototype.findHover = function (e, t, n) {
      var r = this.storage.getDisplayList();
      var i = new RN(e, t);
      UN(r, i, e, t, n);
      if (this._pointerSize && !i.target) {
        var a = [];
        var o = this._pointerSize;
        var s = o / 2;
        var c = new Q(e - s, t - s, o, o);
        for (var l = r.length - 1; l >= 0; l--) {
          var u = r[l];
          if (u !== n && !u.ignore && !u.ignoreCoarsePointer && (!u.parent || !u.parent.ignoreCoarsePointer)) {
            BN.copy(u.getBoundingRect());
            if (u.transform) {
              BN.applyTransform(u.transform);
            }
            if (BN.intersect(c)) {
              a.push(u);
            }
          }
        }
        if (a.length) {
          for (var d = 4, f = Math.PI / 12, p = Math.PI * 2, m = 0; m < s; m += d) {
            for (var h = 0; h < p; h += f) {
              UN(a, i, e + m * Math.cos(h), t + m * Math.sin(h), n);
              if (i.target) {
                return i;
              }
            }
          }
        }
      }
      return i;
    };
    t.prototype.processGesture = function (e, t) {
      this._gestureMgr ||= new AN();
      var n = this._gestureMgr;
      if (t === `start`) {
        n.clear();
      }
      var r = n.recognize(e, this.findHover(e.zrX, e.zrY, null).target, this.proxy.dom);
      if (t === `end`) {
        n.clear();
      }
      if (r) {
        var i = r.type;
        e.gestureEvent = i;
        var a = new RN();
        a.target = r.target;
        this.dispatchToElement(a, i, r.event);
      }
    };
    return t;
  }(pb);
  q([`click`, `mousedown`, `mouseup`, `mousewheel`, `dblclick`, `contextmenu`], function (e) {
    VN.prototype[e] = function (t) {
      var n = t.zrX;
      var r = t.zrY;
      var i = WN(this, n, r);
      var a;
      var o;
      if (e !== `mouseup` || !i) {
        a = this.findHover(n, r);
        o = a.target;
      }
      if (e === `mousedown`) {
        this._downEl = o;
        this._downPoint = [t.zrX, t.zrY];
        this._upEl = o;
      } else if (e === `mouseup`) {
        this._upEl = o;
      } else if (e === `click`) {
        if (this._downEl !== this._upEl || !this._downPoint || Av(this._downPoint, [t.zrX, t.zrY]) > 4) {
          return;
        }
        this._downPoint = null;
      }
      this.dispatchToElement(a, e, t);
    };
  });
  function HN(e, t, n) {
    if (e[e.rectHover ? `rectContain` : `contain`](t, n)) {
      for (var r = e, i = undefined, a = false; r;) {
        if (r.ignoreClip) {
          a = true;
        }
        if (!a) {
          var o = r.getClipPath();
          if (o && !o.contain(t, n)) {
            return false;
          }
        }
        if (r.silent) {
          i = true;
        }
        var s = r.__hostTarget;
        r = s ? r.ignoreHostSilent ? null : s : r.parent;
      }
      if (i) {
        return PN;
      } else {
        return true;
      }
    }
    return false;
  }
  function UN(e, t, n, r, i) {
    for (var a = e.length - 1; a >= 0; a--) {
      var o = e[a];
      var s = undefined;
      if (o !== i && !o.ignore && (s = HN(o, n, r)) && (!t.topTarget && (t.topTarget = o), s !== PN)) {
        t.target = o;
        break;
      }
    }
  }
  function WN(e, t, n) {
    var r = e.painter;
    return t < 0 || t > r.getWidth() || n < 0 || n > r.getHeight();
  }
  var GN = 32;
  var KN = 7;
  function qN(e) {
    var t = 0;
    for (; e >= GN;) {
      t |= e & 1;
      e >>= 1;
    }
    return e + t;
  }
  function JN(e, t, n, r) {
    var i = t + 1;
    if (i === n) {
      return 1;
    }
    if (r(e[i++], e[t]) < 0) {
      while (i < n && r(e[i], e[i - 1]) < 0) {
        i++;
      }
      YN(e, t, i);
    } else {
      while (i < n && r(e[i], e[i - 1]) >= 0) {
        i++;
      }
    }
    return i - t;
  }
  function YN(e, t, n) {
    for (n--; t < n;) {
      var r = e[t];
      e[t++] = e[n];
      e[n--] = r;
    }
  }
  function XN(e, t, n, r, i) {
    for (r === t && r++; r < n; r++) {
      var a = e[r];
      for (var o = t, s = r, c; o < s;) {
        c = o + s >>> 1;
        if (i(a, e[c]) < 0) {
          s = c;
        } else {
          o = c + 1;
        }
      }
      var l = r - o;
      switch (l) {
        case 3:
          e[o + 3] = e[o + 2];
        case 2:
          e[o + 2] = e[o + 1];
        case 1:
          e[o + 1] = e[o];
          break;
        default:
          while (l > 0) {
            e[o + l] = e[o + l - 1];
            l--;
          }
      }
      e[o] = a;
    }
  }
  function ZN(e, t, n, r, i, a) {
    var o = 0;
    var s = 0;
    var c = 1;
    if (a(e, t[n + i]) > 0) {
      for (s = r - i; c < s && a(e, t[n + i + c]) > 0;) {
        o = c;
        c = (c << 1) + 1;
        if (c <= 0) {
          c = s;
        }
      }
      if (c > s) {
        c = s;
      }
      o += i;
      c += i;
    } else {
      for (s = i + 1; c < s && a(e, t[n + i - c]) <= 0;) {
        o = c;
        c = (c << 1) + 1;
        if (c <= 0) {
          c = s;
        }
      }
      if (c > s) {
        c = s;
      }
      var l = o;
      o = i - c;
      c = i - l;
    }
    for (o++; o < c;) {
      var u = o + (c - o >>> 1);
      if (a(e, t[n + u]) > 0) {
        o = u + 1;
      } else {
        c = u;
      }
    }
    return c;
  }
  function QN(e, t, n, r, i, a) {
    var o = 0;
    var s = 0;
    var c = 1;
    if (a(e, t[n + i]) < 0) {
      for (s = i + 1; c < s && a(e, t[n + i - c]) < 0;) {
        o = c;
        c = (c << 1) + 1;
        if (c <= 0) {
          c = s;
        }
      }
      if (c > s) {
        c = s;
      }
      var l = o;
      o = i - c;
      c = i - l;
    } else {
      for (s = r - i; c < s && a(e, t[n + i + c]) >= 0;) {
        o = c;
        c = (c << 1) + 1;
        if (c <= 0) {
          c = s;
        }
      }
      if (c > s) {
        c = s;
      }
      o += i;
      c += i;
    }
    for (o++; o < c;) {
      var u = o + (c - o >>> 1);
      if (a(e, t[n + u]) < 0) {
        c = u;
      } else {
        o = u + 1;
      }
    }
    return c;
  }
  function $N(e, t) {
    var n = KN;
    var r;
    var i;
    var a = 0;
    var o = [];
    r = [];
    i = [];
    function s(e, t) {
      r[a] = e;
      i[a] = t;
      a += 1;
    }
    function c() {
      while (a > 1) {
        var e = a - 2;
        if (e >= 1 && i[e - 1] <= i[e] + i[e + 1] || e >= 2 && i[e - 2] <= i[e] + i[e - 1]) {
          if (i[e - 1] < i[e + 1]) {
            e--;
          }
        } else if (i[e] > i[e + 1]) {
          break;
        }
        u(e);
      }
    }
    function l() {
      while (a > 1) {
        var e = a - 2;
        if (e > 0 && i[e - 1] < i[e + 1]) {
          e--;
        }
        u(e);
      }
    }
    function u(n) {
      var o = r[n];
      var s = i[n];
      var c = r[n + 1];
      var l = i[n + 1];
      i[n] = s + l;
      if (n === a - 3) {
        r[n + 1] = r[n + 2];
        i[n + 1] = i[n + 2];
      }
      a--;
      var u = QN(e[c], e, o, s, 0, t);
      o += u;
      s -= u;
      if (s !== 0) {
        l = ZN(e[o + s - 1], e, c, l, l - 1, t);
        if (l !== 0) {
          if (s <= l) {
            d(o, s, c, l);
          } else {
            f(o, s, c, l);
          }
        }
      }
    }
    function d(r, i, a, s) {
      var c = 0;
      for (c = 0; c < i; c++) {
        o[c] = e[r + c];
      }
      var l = 0;
      var u = a;
      var d = r;
      e[d++] = e[u++];
      if (--s === 0) {
        for (c = 0; c < i; c++) {
          e[d + c] = o[l + c];
        }
        return;
      }
      if (i === 1) {
        for (c = 0; c < s; c++) {
          e[d + c] = e[u + c];
        }
        e[d + s] = o[l];
        return;
      }
      var f = n;
      var p;
      var m;
      var h;
      while (true) {
        p = 0;
        m = 0;
        h = false;
        do {
          if (t(e[u], o[l]) < 0) {
            e[d++] = e[u++];
            m++;
            p = 0;
            if (--s === 0) {
              h = true;
              break;
            }
          } else {
            e[d++] = o[l++];
            p++;
            m = 0;
            if (--i === 1) {
              h = true;
              break;
            }
          }
        } while ((p | m) < f);
        if (h) {
          break;
        }
        do {
          p = QN(e[u], o, l, i, 0, t);
          if (p !== 0) {
            for (c = 0; c < p; c++) {
              e[d + c] = o[l + c];
            }
            d += p;
            l += p;
            i -= p;
            if (i <= 1) {
              h = true;
              break;
            }
          }
          e[d++] = e[u++];
          if (--s === 0) {
            h = true;
            break;
          }
          m = ZN(o[l], e, u, s, 0, t);
          if (m !== 0) {
            for (c = 0; c < m; c++) {
              e[d + c] = e[u + c];
            }
            d += m;
            u += m;
            s -= m;
            if (s === 0) {
              h = true;
              break;
            }
          }
          e[d++] = o[l++];
          if (--i === 1) {
            h = true;
            break;
          }
          f--;
        } while (p >= KN || m >= KN);
        if (h) {
          break;
        }
        if (f < 0) {
          f = 0;
        }
        f += 2;
      }
      n = f;
      if (n < 1) {
        n = 1;
      }
      if (i === 1) {
        for (c = 0; c < s; c++) {
          e[d + c] = e[u + c];
        }
        e[d + s] = o[l];
      } else if (i === 0) {
        throw Error();
      } else {
        for (c = 0; c < i; c++) {
          e[d + c] = o[l + c];
        }
      }
    }
    function f(r, i, a, s) {
      var c = 0;
      for (c = 0; c < s; c++) {
        o[c] = e[a + c];
      }
      var l = r + i - 1;
      var u = s - 1;
      var d = a + s - 1;
      var f = 0;
      var p = 0;
      e[d--] = e[l--];
      if (--i === 0) {
        f = d - (s - 1);
        c = 0;
        for (; c < s; c++) {
          e[f + c] = o[c];
        }
        return;
      }
      if (s === 1) {
        d -= i;
        l -= i;
        p = d + 1;
        f = l + 1;
        c = i - 1;
        for (; c >= 0; c--) {
          e[p + c] = e[f + c];
        }
        e[d] = o[u];
        return;
      }
      var m = n;
      for (;;) {
        var h = 0;
        var g = 0;
        var _ = false;
        do {
          if (t(o[u], e[l]) < 0) {
            e[d--] = e[l--];
            h++;
            g = 0;
            if (--i === 0) {
              _ = true;
              break;
            }
          } else {
            e[d--] = o[u--];
            g++;
            h = 0;
            if (--s === 1) {
              _ = true;
              break;
            }
          }
        } while ((h | g) < m);
        if (_) {
          break;
        }
        do {
          h = i - QN(o[u], e, r, i, i - 1, t);
          if (h !== 0) {
            d -= h;
            l -= h;
            i -= h;
            p = d + 1;
            f = l + 1;
            c = h - 1;
            for (; c >= 0; c--) {
              e[p + c] = e[f + c];
            }
            if (i === 0) {
              _ = true;
              break;
            }
          }
          e[d--] = o[u--];
          if (--s === 1) {
            _ = true;
            break;
          }
          g = s - ZN(e[l], o, 0, s, s - 1, t);
          if (g !== 0) {
            d -= g;
            u -= g;
            s -= g;
            p = d + 1;
            f = u + 1;
            c = 0;
            for (; c < g; c++) {
              e[p + c] = o[f + c];
            }
            if (s <= 1) {
              _ = true;
              break;
            }
          }
          e[d--] = e[l--];
          if (--i === 0) {
            _ = true;
            break;
          }
          m--;
        } while (h >= KN || g >= KN);
        if (_) {
          break;
        }
        if (m < 0) {
          m = 0;
        }
        m += 2;
      }
      n = m;
      if (n < 1) {
        n = 1;
      }
      if (s === 1) {
        d -= i;
        l -= i;
        p = d + 1;
        f = l + 1;
        c = i - 1;
        for (; c >= 0; c--) {
          e[p + c] = e[f + c];
        }
        e[d] = o[u];
      } else if (s === 0) {
        throw Error();
      } else {
        f = d - (s - 1);
        c = 0;
        for (; c < s; c++) {
          e[f + c] = o[c];
        }
      }
    }
    return {
      mergeRuns: c,
      forceMergeRuns: l,
      pushRun: s
    };
  }
  function eP(e, t, n, r) {
    n ||= 0;
    r ||= e.length;
    var i = r - n;
    if (!(i < 2)) {
      var a = 0;
      if (i < GN) {
        a = JN(e, n, r, t);
        XN(e, n, r, n + a, t);
        return;
      }
      var o = $N(e, t);
      var s = qN(i);
      do {
        a = JN(e, n, r, t);
        if (a < s) {
          var c = i;
          if (c > s) {
            c = s;
          }
          XN(e, n, n + c, n + a, t);
          a = c;
        }
        o.pushRun(n, a);
        o.mergeRuns();
        i -= a;
        n += a;
      } while (i !== 0);
      o.forceMergeRuns();
    }
  }
  var tP = false;
  function nP() {
    if (!tP) {
      tP = true;
      console.warn(`z / z2 / zlevel of displayable is invalid, which may cause unexpected errors`);
    }
  }
  function rP(e, t) {
    if (e.zlevel === t.zlevel) {
      if (e.z === t.z) {
        return e.z2 - t.z2;
      } else {
        return e.z - t.z;
      }
    } else {
      return e.zlevel - t.zlevel;
    }
  }
  var iP = function () {
    function e() {
      this._roots = [];
      this._displayList = [];
      this._displayListLen = 0;
      this.displayableSortFunc = rP;
    }
    e.prototype.traverse = function (e, t) {
      for (var n = 0; n < this._roots.length; n++) {
        this._roots[n].traverse(e, t);
      }
    };
    e.prototype.getDisplayList = function (e, t) {
      t ||= false;
      var n = this._displayList;
      if (e || !n.length) {
        this.updateDisplayList(t);
      }
      return n;
    };
    e.prototype.updateDisplayList = function (e) {
      this._displayListLen = 0;
      var t = this._roots;
      var n = this._displayList;
      for (var r = 0, i = t.length; r < i; r++) {
        this._updateAndAddDisplayable(t[r], null, e);
      }
      n.length = this._displayListLen;
      eP(n, rP);
    };
    e.prototype._updateAndAddDisplayable = function (e, t, n) {
      if (!e.ignore || !!n) {
        e.beforeUpdate();
        e.update();
        e.afterUpdate();
        var r = e.getClipPath();
        var i = t && t.length;
        var a = 0;
        var o = e.__clipPaths;
        if (!e.ignoreClip && (i || r)) {
          o ||= e.__clipPaths = [];
          if (i) {
            for (var s = 0; s < t.length; s++) {
              o[a++] = t[s];
            }
          }
          for (var c = r, l = e; c;) {
            c.parent = l;
            c.updateTransform();
            o[a++] = c;
            l = c;
            c = c.getClipPath();
          }
        }
        if (o) {
          o.length = a;
        }
        if (e.childrenRef) {
          for (var u = e.childrenRef(), d = 0; d < u.length; d++) {
            var f = u[d];
            if (e.__dirty) {
              f.__dirty |= 1;
            }
            this._updateAndAddDisplayable(f, o, n);
          }
          e.__dirty = 0;
        } else {
          var p = e;
          if (isNaN(p.z)) {
            nP();
            p.z = 0;
          }
          if (isNaN(p.z2)) {
            nP();
            p.z2 = 0;
          }
          if (isNaN(p.zlevel)) {
            nP();
            p.zlevel = 0;
          }
          this._displayList[this._displayListLen++] = p;
        }
        var m = e.getDecalElement && e.getDecalElement();
        if (m) {
          this._updateAndAddDisplayable(m, o, n);
        }
        var h = e.getTextGuideLine();
        if (h) {
          this._updateAndAddDisplayable(h, o, n);
        }
        var g = e.getTextContent();
        if (g) {
          this._updateAndAddDisplayable(g, o, n);
        }
      }
    };
    e.prototype.addRoot = function (e) {
      if (!e.__zr || e.__zr.storage !== this) {
        this._roots.push(e);
      }
    };
    e.prototype.delRoot = function (e) {
      if (e instanceof Array) {
        for (var t = 0, n = e.length; t < n; t++) {
          this.delRoot(e[t]);
        }
        return;
      }
      var r = Zh(this._roots, e);
      if (r >= 0) {
        this._roots.splice(r, 1);
      }
    };
    e.prototype.delAllRoots = function () {
      this._roots = [];
      this._displayList = [];
      this._displayListLen = 0;
    };
    e.prototype.getRoots = function () {
      return this._roots;
    };
    e.prototype.dispose = function () {
      this._displayList = null;
      this._roots = null;
    };
    return e;
  }();
  var aP = Rg.hasGlobalWindow && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function (e) {
    return setTimeout(e, 16);
  };
  function oP() {
    return new Date().getTime();
  }
  var sP = function (e) {
    G(t, e);
    function t(t) {
      var n = e.call(this) || this;
      n._running = false;
      n._time = 0;
      n._pausedTime = 0;
      n._pauseStart = 0;
      n._paused = false;
      t ||= {};
      n.stage = t.stage || {};
      return n;
    }
    t.prototype.addClip = function (e) {
      if (e.animation) {
        this.removeClip(e);
      }
      if (this._head) {
        this._tail.next = e;
        e.prev = this._tail;
        e.next = null;
        this._tail = e;
      } else {
        this._head = this._tail = e;
      }
      e.animation = this;
    };
    t.prototype.addAnimator = function (e) {
      e.animation = this;
      var t = e.getClip();
      if (t) {
        this.addClip(t);
      }
    };
    t.prototype.removeClip = function (e) {
      if (e.animation) {
        var t = e.prev;
        var n = e.next;
        if (t) {
          t.next = n;
        } else {
          this._head = n;
        }
        if (n) {
          n.prev = t;
        } else {
          this._tail = t;
        }
        e.next = e.prev = e.animation = null;
      }
    };
    t.prototype.removeAnimator = function (e) {
      var t = e.getClip();
      if (t) {
        this.removeClip(t);
      }
      e.animation = null;
    };
    t.prototype.update = function (e) {
      var t = oP() - this._pausedTime;
      var n = t - this._time;
      for (var r = this._head; r;) {
        var i = r.next;
        if (r.step(t, n)) {
          r.ondestroy();
          this.removeClip(r);
          r = i;
        } else {
          r = i;
        }
      }
      this._time = t;
      if (!e) {
        this.trigger(`frame`, n);
        if (this.stage.update) {
          this.stage.update();
        }
      }
    };
    t.prototype._startLoop = function () {
      var e = this;
      this._running = true;
      function t() {
        if (e._running) {
          aP(t);
          if (!e._paused) {
            e.update();
          }
        }
      }
      aP(t);
    };
    t.prototype.start = function () {
      if (!this._running) {
        this._time = oP();
        this._pausedTime = 0;
        this._startLoop();
      }
    };
    t.prototype.stop = function () {
      this._running = false;
    };
    t.prototype.pause = function () {
      this._paused ||= (this._pauseStart = oP(), true);
    };
    t.prototype.resume = function () {
      this._paused &&= (this._pausedTime += oP() - this._pauseStart, false);
    };
    t.prototype.clear = function () {
      for (var e = this._head; e;) {
        var t = e.next;
        e.prev = e.next = e.animation = null;
        e = t;
      }
      this._head = this._tail = null;
    };
    t.prototype.isFinished = function () {
      return this._head == null;
    };
    t.prototype.animate = function (e, t) {
      t ||= {};
      this.start();
      var n = new fb(e, t.loop);
      this.addAnimator(n);
      return n;
    };
    return t;
  }(pb);
  var cP = 300;
  var lP = Rg.domSupported;
  var uP = function () {
    var e = [`click`, `dblclick`, `mousewheel`, `wheel`, `mouseout`, `mouseup`, `mousedown`, `mousemove`, `contextmenu`];
    var t = [`touchstart`, `touchend`, `touchmove`];
    var n = {
      pointerdown: 1,
      pointerup: 1,
      pointermove: 1,
      pointerout: 1
    };
    return {
      mouse: e,
      touch: t,
      pointer: tg(e, function (e) {
        var t = e.replace(`mouse`, `pointer`);
        if (n.hasOwnProperty(t)) {
          return t;
        } else {
          return e;
        }
      })
    };
  }();
  var dP = {
    mouse: [`mousemove`, `mouseup`],
    pointer: [`pointermove`, `pointerup`]
  };
  var fP = false;
  function pP(e) {
    var t = e.pointerType;
    return t === `pen` || t === `touch`;
  }
  function mP(e) {
    e.touching = true;
    if (e.touchTimer != null) {
      clearTimeout(e.touchTimer);
      e.touchTimer = null;
    }
    e.touchTimer = setTimeout(function () {
      e.touching = false;
      e.touchTimer = null;
    }, 700);
  }
  function hP(e) {
    if (e) {
      e.zrByTouch = true;
    }
  }
  function gP(e, t) {
    return wN(e.dom, new vP(e, t), true);
  }
  function _P(e, t) {
    for (var n = t, r = false; n && n.nodeType !== 9 && !(r = n.domBelongToZr || n !== t && n === e.painterRoot);) {
      n = n.parentNode;
    }
    return r;
  }
  var vP = function () {
    function e(e, t) {
      this.stopPropagation = Fg;
      this.stopImmediatePropagation = Fg;
      this.preventDefault = Fg;
      this.type = t.type;
      this.target = this.currentTarget = e.dom;
      this.pointerType = t.pointerType;
      this.clientX = t.clientX;
      this.clientY = t.clientY;
    }
    return e;
  }();
  var yP = {
    mousedown: function (e) {
      e = wN(this.dom, e);
      this.__mayPointerCapture = [e.zrX, e.zrY];
      this.trigger(`mousedown`, e);
    },
    mousemove: function (e) {
      e = wN(this.dom, e);
      var t = this.__mayPointerCapture;
      if (t && (e.zrX !== t[0] || e.zrY !== t[1])) {
        this.__togglePointerCapture(true);
      }
      this.trigger(`mousemove`, e);
    },
    mouseup: function (e) {
      e = wN(this.dom, e);
      this.__togglePointerCapture(false);
      this.trigger(`mouseup`, e);
    },
    mouseout: function (e) {
      e = wN(this.dom, e);
      var t = e.toElement || e.relatedTarget;
      if (!_P(this, t)) {
        if (this.__pointerCapturing) {
          e.zrEventControl = `no_globalout`;
        }
        this.trigger(`mouseout`, e);
      }
    },
    wheel: function (e) {
      fP = true;
      e = wN(this.dom, e);
      this.trigger(`mousewheel`, e);
    },
    mousewheel: function (e) {
      if (!fP) {
        e = wN(this.dom, e);
        this.trigger(`mousewheel`, e);
      }
    },
    touchstart: function (e) {
      e = wN(this.dom, e);
      hP(e);
      this.__lastTouchMoment = new Date();
      this.handler.processGesture(e, `start`);
      yP.mousemove.call(this, e);
      yP.mousedown.call(this, e);
    },
    touchmove: function (e) {
      e = wN(this.dom, e);
      hP(e);
      this.handler.processGesture(e, `change`);
      yP.mousemove.call(this, e);
    },
    touchend: function (e) {
      e = wN(this.dom, e);
      hP(e);
      this.handler.processGesture(e, `end`);
      yP.mouseup.call(this, e);
      if (new Date() - +this.__lastTouchMoment < cP) {
        yP.click.call(this, e);
      }
    },
    pointerdown: function (e) {
      yP.mousedown.call(this, e);
    },
    pointermove: function (e) {
      if (!pP(e)) {
        yP.mousemove.call(this, e);
      }
    },
    pointerup: function (e) {
      yP.mouseup.call(this, e);
    },
    pointerout: function (e) {
      if (!pP(e)) {
        yP.mouseout.call(this, e);
      }
    }
  };
  q([`click`, `dblclick`, `contextmenu`], function (e) {
    yP[e] = function (t) {
      t = wN(this.dom, t);
      this.trigger(e, t);
    };
  });
  var bP = {
    pointermove: function (e) {
      if (!pP(e)) {
        bP.mousemove.call(this, e);
      }
    },
    pointerup: function (e) {
      bP.mouseup.call(this, e);
    },
    mousemove: function (e) {
      this.trigger(`mousemove`, e);
    },
    mouseup: function (e) {
      var t = this.__pointerCapturing;
      this.__togglePointerCapture(false);
      this.trigger(`mouseup`, e);
      if (t) {
        e.zrEventControl = `only_globalout`;
        this.trigger(`mouseout`, e);
      }
    }
  };
  function xP(e, t) {
    var n = t.domHandlers;
    if (Rg.pointerEventsSupported) {
      q(uP.pointer, function (r) {
        CP(t, r, function (t) {
          n[r].call(e, t);
        });
      });
    } else {
      if (Rg.touchEventsSupported) {
        q(uP.touch, function (r) {
          CP(t, r, function (i) {
            n[r].call(e, i);
            mP(t);
          });
        });
      }
      q(uP.mouse, function (r) {
        CP(t, r, function (i) {
          i = CN(i);
          if (!t.touching) {
            n[r].call(e, i);
          }
        });
      });
    }
  }
  function SP(e, t) {
    if (Rg.pointerEventsSupported) {
      q(dP.pointer, n);
    } else if (!Rg.touchEventsSupported) {
      q(dP.mouse, n);
    }
    function n(n) {
      function r(r) {
        r = CN(r);
        if (!_P(e, r.target)) {
          r = gP(e, r);
          t.domHandlers[n].call(e, r);
        }
      }
      CP(t, n, r, {
        capture: true
      });
    }
  }
  function CP(e, t, n, r) {
    e.mounted[t] = n;
    e.listenerOpts[t] = r;
    EN(e.domTarget, t, n, r);
  }
  function wP(e) {
    var t = e.mounted;
    for (var n in t) {
      if (t.hasOwnProperty(n)) {
        DN(e.domTarget, n, t[n], e.listenerOpts[n]);
      }
    }
    e.mounted = {};
  }
  var TP = function () {
    function e(e, t) {
      this.mounted = {};
      this.listenerOpts = {};
      this.touching = false;
      this.domTarget = e;
      this.domHandlers = t;
    }
    return e;
  }();
  var EP = function (e) {
    G(t, e);
    function t(t, n) {
      var r = e.call(this) || this;
      r.__pointerCapturing = false;
      r.dom = t;
      r.painterRoot = n;
      r._localHandlerScope = new TP(t, yP);
      if (lP) {
        r._globalHandlerScope = new TP(document, bP);
      }
      xP(r, r._localHandlerScope);
      return r;
    }
    t.prototype.dispose = function () {
      wP(this._localHandlerScope);
      if (lP) {
        wP(this._globalHandlerScope);
      }
    };
    t.prototype.setCursor = function (e) {
      if (this.dom.style) {
        this.dom.style.cursor = e || `default`;
      }
    };
    t.prototype.__togglePointerCapture = function (e) {
      this.__mayPointerCapture = null;
      if (lP && this.__pointerCapturing ^ +e) {
        this.__pointerCapturing = e;
        var t = this._globalHandlerScope;
        if (e) {
          SP(this, t);
        } else {
          wP(t);
        }
      }
    };
    return t;
  }(pb);
  var DP = {};
  var OP = {};
  function kP(e) {
    delete OP[e];
  }
  function AP(e) {
    if (!e) {
      return false;
    }
    if (typeof e == `string`) {
      return zy(e, 1) < gb;
    }
    if (e.colorStops) {
      var t = e.colorStops;
      var n = 0;
      for (var r = t.length, i = 0; i < r; i++) {
        n += zy(t[i].color, 1);
      }
      n /= r;
      return n < gb;
    }
    return false;
  }
  var jP = function () {
    function e(e, t, n) {
      var r = this;
      this._sleepAfterStill = 10;
      this._stillFrameAccum = 0;
      this._needsRefresh = true;
      this._needsRefreshHover = true;
      this._darkMode = false;
      n ||= {};
      this.dom = t;
      this.id = e;
      var i = new iP();
      var a = n.renderer || `canvas`;
      if (!DP[a]) {
        a = ig(DP)[0];
      }
      n.useDirtyRect = n.useDirtyRect == null ? false : n.useDirtyRect;
      var o = new DP[a](t, i, n, e);
      var s = n.ssr || o.ssrOnly;
      this.storage = i;
      this.painter = o;
      var c = !Rg.node && !Rg.worker && !s ? new EP(o.getViewportRoot(), o.root) : null;
      var l = n.useCoarsePointer;
      var u = l == null || l === `auto` ? Rg.touchEventsSupported : !!l;
      var d = 44;
      var f;
      if (u) {
        f = vg(n.pointerSize, d);
      }
      this.handler = new VN(i, o, c, o.root, f);
      this.animation = new sP({
        stage: {
          update: s ? null : function () {
            return r._flush(true);
          }
        }
      });
      if (!s) {
        this.animation.start();
      }
    }
    e.prototype.add = function (e) {
      if (!this._disposed && !!e) {
        this.storage.addRoot(e);
        e.addSelfToZr(this);
        this.refresh();
      }
    };
    e.prototype.remove = function (e) {
      if (!this._disposed && !!e) {
        this.storage.delRoot(e);
        e.removeSelfFromZr(this);
        this.refresh();
      }
    };
    e.prototype.configLayer = function (e, t) {
      if (!this._disposed) {
        if (this.painter.configLayer) {
          this.painter.configLayer(e, t);
        }
        this.refresh();
      }
    };
    e.prototype.setBackgroundColor = function (e) {
      if (!this._disposed) {
        if (this.painter.setBackgroundColor) {
          this.painter.setBackgroundColor(e);
        }
        this.refresh();
        this._backgroundColor = e;
        this._darkMode = AP(e);
      }
    };
    e.prototype.getBackgroundColor = function () {
      return this._backgroundColor;
    };
    e.prototype.setDarkMode = function (e) {
      this._darkMode = e;
    };
    e.prototype.isDarkMode = function () {
      return this._darkMode;
    };
    e.prototype.refreshImmediately = function (e) {
      if (!this._disposed) {
        if (!e) {
          this.animation.update(true);
        }
        this._needsRefresh = false;
        this.painter.refresh();
        this._needsRefresh = false;
      }
    };
    e.prototype.refresh = function () {
      if (!this._disposed) {
        this._needsRefresh = true;
        this.animation.start();
      }
    };
    e.prototype.flush = function () {
      if (!this._disposed) {
        this._flush(false);
      }
    };
    e.prototype._flush = function (e) {
      var t;
      var n = oP();
      if (this._needsRefresh) {
        t = true;
        this.refreshImmediately(e);
      }
      if (this._needsRefreshHover) {
        t = true;
        this.refreshHoverImmediately();
      }
      var r = oP();
      if (t) {
        this._stillFrameAccum = 0;
        this.trigger(`rendered`, {
          elapsedTime: r - n
        });
      } else if (this._sleepAfterStill > 0) {
        this._stillFrameAccum++;
        if (this._stillFrameAccum > this._sleepAfterStill) {
          this.animation.stop();
        }
      }
    };
    e.prototype.setSleepAfterStill = function (e) {
      this._sleepAfterStill = e;
    };
    e.prototype.wakeUp = function () {
      if (!this._disposed) {
        this.animation.start();
        this._stillFrameAccum = 0;
      }
    };
    e.prototype.refreshHover = function () {
      this._needsRefreshHover = true;
    };
    e.prototype.refreshHoverImmediately = function () {
      if (!this._disposed) {
        this._needsRefreshHover = false;
        if (this.painter.refreshHover && this.painter.getType() === `canvas`) {
          this.painter.refreshHover();
        }
      }
    };
    e.prototype.resize = function (e) {
      if (!this._disposed) {
        e ||= {};
        this.painter.resize(e.width, e.height);
        this.handler.resize();
      }
    };
    e.prototype.clearAnimation = function () {
      if (!this._disposed) {
        this.animation.clear();
      }
    };
    e.prototype.getWidth = function () {
      if (!this._disposed) {
        return this.painter.getWidth();
      }
    };
    e.prototype.getHeight = function () {
      if (!this._disposed) {
        return this.painter.getHeight();
      }
    };
    e.prototype.setCursorStyle = function (e) {
      if (!this._disposed) {
        this.handler.setCursorStyle(e);
      }
    };
    e.prototype.findHover = function (e, t) {
      if (!this._disposed) {
        return this.handler.findHover(e, t);
      }
    };
    e.prototype.on = function (e, t, n) {
      if (!this._disposed) {
        this.handler.on(e, t, n);
      }
      return this;
    };
    e.prototype.off = function (e, t) {
      if (!this._disposed) {
        this.handler.off(e, t);
      }
    };
    e.prototype.trigger = function (e, t) {
      if (!this._disposed) {
        this.handler.trigger(e, t);
      }
    };
    e.prototype.clear = function () {
      if (!this._disposed) {
        for (var e = this.storage.getRoots(), t = 0; t < e.length; t++) {
          if (e[t] instanceof oT) {
            e[t].removeSelfFromZr(this);
          }
        }
        this.storage.delAllRoots();
        this.painter.clear();
      }
    };
    e.prototype.dispose = function () {
      if (!this._disposed) {
        this.animation.stop();
        this.clear();
        this.storage.dispose();
        this.painter.dispose();
        this.handler.dispose();
        this.animation = this.storage = this.painter = this.handler = null;
        this._disposed = true;
        kP(this.id);
      }
    };
    return e;
  }();
  function MP(e, t) {
    var n = new jP(Gh(), e, t);
    OP[n.id] = n;
    return n;
  }
  function NP(e, t) {
    DP[e] = t;
  }
  var PP = ``;
  if (typeof navigator < `u`) {
    PP = navigator.platform || ``;
  }
  var FP = `rgba(0, 0, 0, 0.2)`;
  var IP = kj.color.theme[0];
  var LP = Ly(IP, null, null, 0.9);
  var RP = {
    darkMode: `auto`,
    colorBy: `series`,
    color: kj.color.theme,
    gradientColor: [LP, IP],
    aria: {
      decal: {
        decals: [{
          color: FP,
          dashArrayX: [1, 0],
          dashArrayY: [2, 5],
          symbolSize: 1,
          rotation: Math.PI / 6
        }, {
          color: FP,
          symbol: `circle`,
          dashArrayX: [[8, 8], [0, 8, 8, 0]],
          dashArrayY: [6, 0],
          symbolSize: 0.8
        }, {
          color: FP,
          dashArrayX: [1, 0],
          dashArrayY: [4, 3],
          rotation: -Math.PI / 4
        }, {
          color: FP,
          dashArrayX: [[6, 6], [0, 6, 6, 0]],
          dashArrayY: [6, 0]
        }, {
          color: FP,
          dashArrayX: [[1, 0], [1, 6]],
          dashArrayY: [1, 0, 6, 0],
          rotation: Math.PI / 4
        }, {
          color: FP,
          symbol: `triangle`,
          dashArrayX: [[9, 9], [0, 9, 9, 0]],
          dashArrayY: [7, 2],
          symbolSize: 0.75
        }]
      }
    },
    textStyle: {
      fontFamily: PP.match(/^Win/) ? `Microsoft YaHei` : `sans-serif`,
      fontSize: 12,
      fontStyle: `normal`,
      fontWeight: `normal`
    },
    blendMode: null,
    stateAnimation: {
      duration: 300,
      easing: `cubicOut`
    },
    animation: `auto`,
    animationDuration: 1000,
    animationDurationUpdate: 500,
    animationEasing: `cubicInOut`,
    animationEasingUpdate: `cubicInOut`,
    animationThreshold: 2000,
    progressiveThreshold: 3000,
    progressive: 400,
    hoverLayerThreshold: 3000,
    useUTC: false
  };
  var zP = Z();
  function BP(e, t, n) {
    var r = zP.get(t);
    if (!r) {
      return n;
    }
    var i = r(e);
    if (i) {
      return n.concat(i);
    } else {
      return n;
    }
  }
  var VP;
  var HP;
  var UP;
  var WP = `\0_ec_inner`;
  var GP = 1;
  var KP = function (e) {
    G(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    t.prototype.init = function (e, t, n, r, i, a) {
      r ||= {};
      this.option = null;
      this._theme = new MD(r);
      this._locale = new MD(i);
      this._optionManager = a;
    };
    t.prototype.setOption = function (e, t, n) {
      var r = ZP(t);
      this._optionManager.setOption(e, n, r);
      this._resetOption(null, r);
    };
    t.prototype.resetOption = function (e, t) {
      return this._resetOption(e, ZP(t));
    };
    t.prototype._resetOption = function (e, t) {
      var n = false;
      var r = this._optionManager;
      if (!e || e === `recreate`) {
        var i = r.mountOption(e === `recreate`);
        if (!this.option || e === `recreate`) {
          UP(this, i);
        } else {
          this.restoreData();
          this._mergeOption(i, t);
        }
        n = true;
      }
      if (e === `timeline` || e === `media`) {
        this.restoreData();
      }
      if (!e || e === `recreate` || e === `timeline`) {
        var a = r.getTimelineOption(this);
        if (a) {
          n = true;
          this._mergeOption(a, t);
        }
      }
      if (!e || e === `recreate` || e === `media`) {
        var o = r.getMediaOption(this);
        if (o.length) {
          q(o, function (e) {
            n = true;
            this._mergeOption(e, t);
          }, this);
        }
      }
      return n;
    };
    t.prototype.mergeOption = function (e) {
      this._mergeOption(e, null);
    };
    t.prototype._mergeOption = function (e, t) {
      var n = this.option;
      var r = this._componentsMap;
      var i = this._componentsCount;
      var a = [];
      var o = Z();
      var s = t && t.replaceMergeMainTypeMap;
      KD(this);
      q(e, function (e, t) {
        if (e != null) {
          if (nj.hasClass(t)) {
            if (t) {
              a.push(t);
              o.set(t, true);
            }
          } else {
            n[t] = n[t] == null ? qh(e) : Jh(n[t], e, true);
          }
        }
      });
      if (s) {
        s.each(function (e, t) {
          if (nj.hasClass(t) && !o.get(t)) {
            a.push(t);
            o.set(t, true);
          }
        });
      }
      nj.topologicalTravel(a, nj.getAllClassMainTypes(), c, this);
      function c(t) {
        var a = BP(this, t, nC(e[t]));
        var o = r.get(t);
        var c = sC(o, a, o ? s && s.get(t) ? `replaceMerge` : `normalMerge` : `replaceAll`);
        yC(c, t, nj);
        n[t] = null;
        r.set(t, null);
        i.set(t, 0);
        var l = [];
        var u = [];
        var d = 0;
        var f;
        q(c, function (e, n) {
          var r = e.existing;
          var i = e.newOption;
          if (!i) {
            if (r) {
              r.mergeOption({}, this);
              r.optionUpdated({}, false);
            }
          } else {
            var a = t === `series`;
            var o = nj.getClass(t, e.keyInfo.subType, !a);
            if (!o) {
              return;
            }
            if (t === `tooltip`) {
              if (f) {
                return;
              }
              f = true;
            }
            if (r && r.constructor === o) {
              r.name = e.keyInfo.name;
              r.mergeOption(i, this);
              r.optionUpdated(i, false);
            } else {
              var s = K({
                componentIndex: n
              }, e.keyInfo);
              r = new o(i, this, this, s);
              K(r, s);
              if (e.brandNew) {
                r.__requireNewView = true;
              }
              r.init(i, this, this);
              r.optionUpdated(null, true);
            }
          }
          if (r) {
            l.push(r.option);
            u.push(r);
            d++;
          } else {
            l.push(undefined);
            u.push(undefined);
          }
        }, this);
        n[t] = l;
        r.set(t, u);
        i.set(t, d);
        if (t === `series`) {
          VP(this);
        }
      }
      if (!this._seriesIndices) {
        VP(this);
      }
    };
    t.prototype.getOption = function () {
      var e = qh(this.option);
      q(e, function (t, n) {
        if (nj.hasClass(n)) {
          var r = nC(t);
          var i = r.length;
          var a = false;
          for (var o = i - 1; o >= 0; o--) {
            if (r[o] && !vC(r[o])) {
              a = true;
            } else {
              r[o] = null;
              if (!a) {
                i--;
              }
            }
          }
          r.length = i;
          e[n] = r;
        }
      });
      delete e[WP];
      return e;
    };
    t.prototype.setTheme = function (e) {
      this._theme = new MD(e);
      this._resetOption(`recreate`, null);
    };
    t.prototype.getTheme = function () {
      return this._theme;
    };
    t.prototype.getLocaleModel = function () {
      return this._locale;
    };
    t.prototype.setUpdatePayload = function (e) {
      this._payload = e;
    };
    t.prototype.getUpdatePayload = function () {
      return this._payload;
    };
    t.prototype.getComponent = function (e, t) {
      var n = this._componentsMap.get(e);
      if (n) {
        var r = n[t || 0];
        if (r) {
          return r;
        }
        if (t == null) {
          for (var i = 0; i < n.length; i++) {
            if (n[i]) {
              return n[i];
            }
          }
        }
      }
    };
    t.prototype.queryComponents = function (e) {
      var t = e.mainType;
      if (!t) {
        return [];
      }
      var n = e.index;
      var r = e.id;
      var i = e.name;
      var a = this._componentsMap.get(t);
      if (!a || !a.length) {
        return [];
      }
      var o;
      if (n == null) {
        o = r == null ? i == null ? rg(a, function (e) {
          return !!e;
        }) : YP(`name`, i, a) : YP(`id`, r, a);
      } else {
        o = [];
        q(nC(n), function (e) {
          if (a[e]) {
            o.push(a[e]);
          }
        });
      }
      return XP(o, e);
    };
    t.prototype.findComponents = function (e) {
      var t = e.query;
      var n = e.mainType;
      var r = i(t);
      return a(XP(r ? this.queryComponents(r) : rg(this._componentsMap.get(n), function (e) {
        return !!e;
      }), e));
      function i(e) {
        var t = `${n}Index`;
        var r = `${n}Id`;
        var i = `${n}Name`;
        if (e && (e[t] != null || e[r] != null || e[i] != null)) {
          return {
            mainType: n,
            index: e[t],
            id: e[r],
            name: e[i]
          };
        } else {
          return null;
        }
      }
      function a(t) {
        if (e.filter) {
          return rg(t, e.filter);
        } else {
          return t;
        }
      }
    };
    t.prototype.eachComponent = function (e, t, n) {
      var r = this._componentsMap;
      if (cg(e)) {
        var i = t;
        var a = e;
        r.each(function (e, t) {
          for (var n = 0; e && n < e.length; n++) {
            var r = e[n];
            if (r) {
              a.call(i, t, r, r.componentIndex);
            }
          }
        });
      } else {
        for (var o = Y(e) ? r.get(e) : X(e) ? this.findComponents(e) : null, s = 0; o && s < o.length; s++) {
          var c = o[s];
          if (c) {
            t.call(n, c, c.componentIndex);
          }
        }
      }
    };
    t.prototype.getSeriesByName = function (e) {
      var t = gC(e, null);
      return rg(this._componentsMap.get(`series`), function (e) {
        return !!e && t != null && e.name === t;
      });
    };
    t.prototype.getSeriesByIndex = function (e) {
      return this._componentsMap.get(`series`)[e];
    };
    t.prototype.getSeriesByType = function (e) {
      return rg(this._componentsMap.get(`series`), function (t) {
        return !!t && t.subType === e;
      });
    };
    t.prototype.getSeries = function () {
      return rg(this._componentsMap.get(`series`), function (e) {
        return !!e;
      });
    };
    t.prototype.getSeriesCount = function () {
      return this._componentsCount.get(`series`);
    };
    t.prototype.eachSeries = function (e, t) {
      HP(this);
      q(this._seriesIndices, function (n) {
        var r = this._componentsMap.get(`series`)[n];
        e.call(t, r, n);
      }, this);
    };
    t.prototype.eachRawSeries = function (e, t) {
      q(this._componentsMap.get(`series`), function (n) {
        if (n) {
          e.call(t, n, n.componentIndex);
        }
      });
    };
    t.prototype.eachSeriesByType = function (e, t, n) {
      HP(this);
      q(this._seriesIndices, function (r) {
        var i = this._componentsMap.get(`series`)[r];
        if (i.subType === e) {
          t.call(n, i, r);
        }
      }, this);
    };
    t.prototype.eachRawSeriesByType = function (e, t, n) {
      return q(this.getSeriesByType(e), t, n);
    };
    t.prototype.isSeriesFiltered = function (e) {
      HP(this);
      return this._seriesIndicesMap.get(e.componentIndex) == null;
    };
    t.prototype.getCurrentSeriesIndices = function () {
      return (this._seriesIndices || []).slice();
    };
    t.prototype.filterSeries = function (e, t) {
      HP(this);
      var n = [];
      q(this._seriesIndices, function (r) {
        var i = this._componentsMap.get(`series`)[r];
        if (e.call(t, i, r)) {
          n.push(r);
        }
      }, this);
      this._seriesIndices = n;
      this._seriesIndicesMap = Z(n);
    };
    t.prototype.restoreData = function (e) {
      VP(this);
      var t = this._componentsMap;
      var n = [];
      t.each(function (e, t) {
        if (nj.hasClass(t)) {
          n.push(t);
        }
      });
      nj.topologicalTravel(n, nj.getAllClassMainTypes(), function (n) {
        q(t.get(n), function (t) {
          if (t && (n !== `series` || !qP(t, e))) {
            t.restoreData();
          }
        });
      });
    };
    t.internalField = function () {
      VP = function (e) {
        var t = e._seriesIndices = [];
        q(e._componentsMap.get(`series`), function (e) {
          if (e) {
            t.push(e.componentIndex);
          }
        });
        e._seriesIndicesMap = Z(t);
      };
      HP = function (e) {};
      UP = function (e, t) {
        e.option = {};
        e.option[WP] = GP;
        e._componentsMap = Z({
          series: []
        });
        e._componentsCount = Z();
        var n = t.aria;
        if (X(n) && n.enabled == null) {
          n.enabled = true;
        }
        JP(t, e._theme.option);
        Jh(t, RP, false);
        e._mergeOption(t, null);
      };
    }();
    return t;
  }(MD);
  function qP(e, t) {
    if (t) {
      var n = t.seriesIndex;
      var r = t.seriesId;
      var i = t.seriesName;
      return n != null && e.componentIndex !== n || r != null && e.id !== r || i != null && e.name !== i;
    }
  }
  function JP(e, t) {
    var n = e.color && !e.colorLayer;
    q(t, function (t, r) {
      if ((r !== `colorLayer` || !n) && (r !== `color` || !e.color) && !nj.hasClass(r)) {
        if (typeof t == `object`) {
          e[r] = e[r] ? Jh(e[r], t, false) : qh(t);
        } else {
          e[r] ??= t;
        }
      }
    });
  }
  function YP(e, t, n) {
    if (J(t)) {
      var r = Z();
      q(t, function (e) {
        if (e != null && gC(e, null) != null) {
          r.set(e, true);
        }
      });
      return rg(n, function (t) {
        return t && r.get(t[e]);
      });
    } else {
      var i = gC(t, null);
      return rg(n, function (t) {
        return t && i != null && t[e] === i;
      });
    }
  }
  function XP(e, t) {
    if (t.hasOwnProperty(`subType`)) {
      return rg(e, function (e) {
        return e && e.subType === t.subType;
      });
    } else {
      return e;
    }
  }
  function ZP(e) {
    var t = Z();
    if (e) {
      q(nC(e.replaceMerge), function (e) {
        t.set(e, true);
      });
    }
    return {
      replaceMergeMainTypeMap: t
    };
  }
  $h(KP, aj);
  var QP = [`getDom`, `getZr`, `getWidth`, `getHeight`, `getDevicePixelRatio`, `dispatchAction`, `isSSR`, `isDisposed`, `on`, `off`, `getDataURL`, `getConnectedDataURL`, `getOption`, `getId`, `updateLabelLayout`];
  var $P = function () {
    function e(e) {
      q(QP, function (t) {
        this[t] = og(e[t], e);
      }, this);
    }
    return e;
  }();
  var eF = /^(min|max)?(.+)$/;
  var tF = function () {
    function e(e) {
      this._timelineOptions = [];
      this._mediaList = [];
      this._currentMediaIndices = [];
      this._api = e;
    }
    e.prototype.setOption = function (e, t, n) {
      if (e) {
        q(nC(e.series), function (e) {
          if (e && e.data && fg(e.data)) {
            Tg(e.data);
          }
        });
        q(nC(e.dataset), function (e) {
          if (e && e.source && fg(e.source)) {
            Tg(e.source);
          }
        });
      }
      e = qh(e);
      var r = this._optionBackup;
      var i = nF(e, t, !r);
      this._newBaseOption = i.baseOption;
      if (r) {
        if (i.timelineOptions.length) {
          r.timelineOptions = i.timelineOptions;
        }
        if (i.mediaList.length) {
          r.mediaList = i.mediaList;
        }
        if (i.mediaDefault) {
          r.mediaDefault = i.mediaDefault;
        }
      } else {
        this._optionBackup = i;
      }
    };
    e.prototype.mountOption = function (e) {
      var t = this._optionBackup;
      this._timelineOptions = t.timelineOptions;
      this._mediaList = t.mediaList;
      this._mediaDefault = t.mediaDefault;
      this._currentMediaIndices = [];
      return qh(e ? t.baseOption : this._newBaseOption);
    };
    e.prototype.getTimelineOption = function (e) {
      var t;
      var n = this._timelineOptions;
      if (n.length) {
        var r = e.getComponent(`timeline`);
        if (r) {
          t = qh(n[r.getCurrentIndex()]);
        }
      }
      return t;
    };
    e.prototype.getMediaOption = function (e) {
      var t = this._api.getWidth();
      var n = this._api.getHeight();
      var r = this._mediaList;
      var i = this._mediaDefault;
      var a = [];
      var o = [];
      if (!r.length && !i) {
        return o;
      }
      for (var s = 0, c = r.length; s < c; s++) {
        if (rF(r[s].query, t, n)) {
          a.push(s);
        }
      }
      if (!a.length && i) {
        a = [-1];
      }
      if (a.length && !aF(a, this._currentMediaIndices)) {
        o = tg(a, function (e) {
          return qh(e === -1 ? i.option : r[e].option);
        });
      }
      this._currentMediaIndices = a;
      return o;
    };
    return e;
  }();
  function nF(e, t, n) {
    var r = [];
    var i;
    var a;
    var o = e.baseOption;
    var s = e.timeline;
    var c = e.options;
    var l = e.media;
    var u = !!e.media;
    var d = !!c || !!s || !!o && !!o.timeline;
    if (o) {
      a = o;
      a.timeline ||= s;
    } else {
      if (d || u) {
        e.options = e.media = null;
      }
      a = e;
    }
    if (u && J(l)) {
      q(l, function (e) {
        if (e && e.option) {
          if (e.query) {
            r.push(e);
          } else {
            i ||= e;
          }
        }
      });
    }
    f(a);
    q(c, function (e) {
      return f(e);
    });
    q(r, function (e) {
      return f(e.option);
    });
    function f(e) {
      q(t, function (t) {
        t(e, n);
      });
    }
    return {
      baseOption: a,
      timelineOptions: c || [],
      mediaDefault: i,
      mediaList: r
    };
  }
  function rF(e, t, n) {
    var r = {
      width: t,
      height: n,
      aspectratio: t / n
    };
    var i = true;
    q(e, function (e, t) {
      var n = t.match(eF);
      if (!!n && !!n[1] && !!n[2]) {
        var a = n[1];
        if (!iF(r[n[2].toLowerCase()], e, a)) {
          i = false;
        }
      }
    });
    return i;
  }
  function iF(e, t, n) {
    if (n === `min`) {
      return e >= t;
    } else if (n === `max`) {
      return e <= t;
    } else {
      return e === t;
    }
  }
  function aF(e, t) {
    return e.join(`,`) === t.join(`,`);
  }
  var oF = q;
  var sF = X;
  var cF = [`areaStyle`, `lineStyle`, `nodeStyle`, `linkStyle`, `chordStyle`, `label`, `labelLine`];
  function lF(e) {
    var t = e && e.itemStyle;
    if (t) {
      for (var n = 0, r = cF.length; n < r; n++) {
        var i = cF[n];
        var a = t.normal;
        var o = t.emphasis;
        if (a && a[i]) {
          e[i] = e[i] || {};
          if (e[i].normal) {
            Jh(e[i].normal, a[i]);
          } else {
            e[i].normal = a[i];
          }
          a[i] = null;
        }
        if (o && o[i]) {
          e[i] = e[i] || {};
          if (e[i].emphasis) {
            Jh(e[i].emphasis, o[i]);
          } else {
            e[i].emphasis = o[i];
          }
          o[i] = null;
        }
      }
    }
  }
  function uF(e, t, n) {
    if (e && e[t] && (e[t].normal || e[t].emphasis)) {
      var r = e[t].normal;
      var i = e[t].emphasis;
      if (r) {
        if (n) {
          e[t].normal = e[t].emphasis = null;
          Xh(e[t], r);
        } else {
          e[t] = r;
        }
      }
      if (i) {
        e.emphasis = e.emphasis || {};
        e.emphasis[t] = i;
        if (i.focus) {
          e.emphasis.focus = i.focus;
        }
        if (i.blurScope) {
          e.emphasis.blurScope = i.blurScope;
        }
      }
    }
  }
  function dF(e) {
    uF(e, `itemStyle`);
    uF(e, `lineStyle`);
    uF(e, `areaStyle`);
    uF(e, `label`);
    uF(e, `labelLine`);
    uF(e, `upperLabel`);
    uF(e, `edgeLabel`);
  }
  function fF(e, t) {
    var n = sF(e) && e[t];
    var r = sF(n) && n.textStyle;
    if (r) {
      for (var i = 0, a = iC.length; i < a; i++) {
        var o = iC[i];
        if (r.hasOwnProperty(o)) {
          n[o] = r[o];
        }
      }
    }
  }
  function pF(e) {
    if (e) {
      dF(e);
      fF(e, `label`);
      if (e.emphasis) {
        fF(e.emphasis, `label`);
      }
    }
  }
  function mF(e) {
    if (sF(e)) {
      lF(e);
      dF(e);
      fF(e, `label`);
      fF(e, `upperLabel`);
      fF(e, `edgeLabel`);
      if (e.emphasis) {
        fF(e.emphasis, `label`);
        fF(e.emphasis, `upperLabel`);
        fF(e.emphasis, `edgeLabel`);
      }
      var t = e.markPoint;
      if (t) {
        lF(t);
        pF(t);
      }
      var n = e.markLine;
      if (n) {
        lF(n);
        pF(n);
      }
      var r = e.markArea;
      if (r) {
        pF(r);
      }
      var i = e.data;
      if (e.type === `graph`) {
        i ||= e.nodes;
        var a = e.links || e.edges;
        if (a && !fg(a)) {
          for (var o = 0; o < a.length; o++) {
            pF(a[o]);
          }
        }
        q(e.categories, function (e) {
          dF(e);
        });
      }
      if (i && !fg(i)) {
        for (var o = 0; o < i.length; o++) {
          pF(i[o]);
        }
      }
      t = e.markPoint;
      if (t && t.data) {
        for (var s = t.data, o = 0; o < s.length; o++) {
          pF(s[o]);
        }
      }
      n = e.markLine;
      if (n && n.data) {
        for (var c = n.data, o = 0; o < c.length; o++) {
          if (J(c[o])) {
            pF(c[o][0]);
            pF(c[o][1]);
          } else {
            pF(c[o]);
          }
        }
      }
      if (e.type === `gauge`) {
        fF(e, `axisLabel`);
        fF(e, `title`);
        fF(e, `detail`);
      } else if (e.type === `treemap`) {
        uF(e.breadcrumb, `itemStyle`);
        q(e.levels, function (e) {
          dF(e);
        });
      } else if (e.type === `tree`) {
        dF(e.leaves);
      }
    }
  }
  function hF(e) {
    if (J(e)) {
      return e;
    } else if (e) {
      return [e];
    } else {
      return [];
    }
  }
  function gF(e) {
    return (J(e) ? e[0] : e) || {};
  }
  function _F(e, t) {
    oF(hF(e.series), function (e) {
      if (sF(e)) {
        mF(e);
      }
    });
    var n = [`xAxis`, `yAxis`, `radiusAxis`, `angleAxis`, `singleAxis`, `parallelAxis`, `radar`];
    if (t) {
      n.push(`valueAxis`, `categoryAxis`, `logAxis`, `timeAxis`);
    }
    oF(n, function (t) {
      oF(hF(e[t]), function (e) {
        if (e) {
          fF(e, `axisLabel`);
          fF(e.axisPointer, `label`);
        }
      });
    });
    oF(hF(e.parallel), function (e) {
      var t = e && e.parallelAxisDefault;
      fF(t, `axisLabel`);
      fF(t && t.axisPointer, `label`);
    });
    oF(hF(e.calendar), function (e) {
      uF(e, `itemStyle`);
      fF(e, `dayLabel`);
      fF(e, `monthLabel`);
      fF(e, `yearLabel`);
    });
    oF(hF(e.radar), function (e) {
      fF(e, `name`);
      if (e.name && e.axisName == null) {
        e.axisName = e.name;
        delete e.name;
      }
      if (e.nameGap != null && e.axisNameGap == null) {
        e.axisNameGap = e.nameGap;
        delete e.nameGap;
      }
    });
    oF(hF(e.geo), function (e) {
      if (sF(e)) {
        pF(e);
        oF(hF(e.regions), function (e) {
          pF(e);
        });
      }
    });
    oF(hF(e.timeline), function (e) {
      pF(e);
      uF(e, `label`);
      uF(e, `itemStyle`);
      uF(e, `controlStyle`, true);
      var t = e.data;
      if (J(t)) {
        q(t, function (e) {
          if (X(e)) {
            uF(e, `label`);
            uF(e, `itemStyle`);
          }
        });
      }
    });
    oF(hF(e.toolbox), function (e) {
      uF(e, `iconStyle`);
      oF(e.feature, function (e) {
        uF(e, `iconStyle`);
      });
    });
    fF(gF(e.axisPointer), `label`);
    fF(gF(e.tooltip).axisPointer, `label`);
  }
  function vF(e, t) {
    for (var n = t.split(`,`), r = e, i = 0; i < n.length && (r &&= r[n[i]], r != null); i++);
    return r;
  }
  function yF(e, t, n, r) {
    for (var i = t.split(`,`), a = e, o, s = 0; s < i.length - 1; s++) {
      o = i[s];
      a[o] ??= {};
      a = a[o];
    }
    if (r || a[i[s]] == null) {
      a[i[s]] = n;
    }
  }
  function bF(e) {
    if (e) {
      q(xF, function (t) {
        if (t[0] in e && !(t[1] in e)) {
          e[t[1]] = e[t[0]];
        }
      });
    }
  }
  var xF = [[`x`, `left`], [`y`, `top`], [`x2`, `right`], [`y2`, `bottom`]];
  var SF = [`grid`, `geo`, `parallel`, `legend`, `toolbox`, `title`, `visualMap`, `dataZoom`, `timeline`];
  var CF = [[`borderRadius`, `barBorderRadius`], [`borderColor`, `barBorderColor`], [`borderWidth`, `barBorderWidth`]];
  function wF(e) {
    var t = e && e.itemStyle;
    if (t) {
      for (var n = 0; n < CF.length; n++) {
        var r = CF[n][1];
        var i = CF[n][0];
        if (t[r] != null) {
          t[i] = t[r];
        }
      }
    }
  }
  function TF(e) {
    if (e && e.alignTo === `edge` && e.margin != null && e.edgeDistance == null) {
      e.edgeDistance = e.margin;
    }
  }
  function EF(e) {
    if (e && e.downplay && !e.blur) {
      e.blur = e.downplay;
    }
  }
  function DF(e) {
    if (e && e.focusNodeAdjacency != null) {
      e.emphasis = e.emphasis || {};
      e.emphasis.focus ??= `adjacency`;
    }
  }
  function OF(e, t) {
    if (e) {
      for (var n = 0; n < e.length; n++) {
        t(e[n]);
        if (e[n]) {
          OF(e[n].children, t);
        }
      }
    }
  }
  function kF(e, t) {
    _F(e, t);
    e.series = nC(e.series);
    q(e.series, function (e) {
      if (X(e)) {
        var t = e.type;
        if (t === `line`) {
          if (e.clipOverflow != null) {
            e.clip = e.clipOverflow;
          }
        } else if (t === `pie` || t === `gauge`) {
          if (e.clockWise != null) {
            e.clockwise = e.clockWise;
          }
          TF(e.label);
          var n = e.data;
          if (n && !fg(n)) {
            for (var r = 0; r < n.length; r++) {
              TF(n[r]);
            }
          }
          if (e.hoverOffset != null) {
            e.emphasis = e.emphasis || {};
            if (e.emphasis.scaleSize = null) {
              e.emphasis.scaleSize = e.hoverOffset;
            }
          }
        } else if (t === `gauge`) {
          var i = vF(e, `pointer.color`);
          if (i != null) {
            yF(e, `itemStyle.color`, i);
          }
        } else if (t === `bar`) {
          wF(e);
          wF(e.backgroundStyle);
          wF(e.emphasis);
          var n = e.data;
          if (n && !fg(n)) {
            for (var r = 0; r < n.length; r++) {
              if (typeof n[r] == `object`) {
                wF(n[r]);
                wF(n[r] && n[r].emphasis);
              }
            }
          }
        } else if (t === `sunburst`) {
          var a = e.highlightPolicy;
          if (a) {
            e.emphasis = e.emphasis || {};
            e.emphasis.focus ||= a;
          }
          EF(e);
          OF(e.data, EF);
        } else if (t === `graph` || t === `sankey`) {
          DF(e);
        } else if (t === `map`) {
          if (e.mapType && !e.map) {
            e.map = e.mapType;
          }
          if (e.mapLocation) {
            Xh(e, e.mapLocation);
          }
        }
        if (e.hoverAnimation != null) {
          e.emphasis = e.emphasis || {};
          if (e.emphasis && e.emphasis.scale == null) {
            e.emphasis.scale = e.hoverAnimation;
          }
        }
        bF(e);
      }
    });
    if (e.dataRange) {
      e.visualMap = e.dataRange;
    }
    q(SF, function (t) {
      var n = e[t];
      if (n) {
        if (!J(n)) {
          n = [n];
        }
        q(n, function (e) {
          bF(e);
        });
      }
    });
  }
  function AF(e) {
    var t = Z();
    e.eachSeries(function (e) {
      var n = e.get(`stack`);
      if (n) {
        var r = t.get(n) || t.set(n, []);
        var i = e.getData();
        var a = {
          stackResultDimension: i.getCalculationInfo(`stackResultDimension`),
          stackedOverDimension: i.getCalculationInfo(`stackedOverDimension`),
          stackedDimension: i.getCalculationInfo(`stackedDimension`),
          stackedByDimension: i.getCalculationInfo(`stackedByDimension`),
          isStackedByIndex: i.getCalculationInfo(`isStackedByIndex`),
          data: i,
          seriesModel: e
        };
        if (!a.stackedDimension || !a.isStackedByIndex && !a.stackedByDimension) {
          return;
        }
        r.push(a);
      }
    });
    t.each(function (e) {
      if (e.length !== 0) {
        if ((e[0].seriesModel.get(`stackOrder`) || `seriesAsc`) === `seriesDesc`) {
          e.reverse();
        }
        q(e, function (t, n) {
          t.data.setCalculationInfo(`stackedOnSeries`, n > 0 ? e[n - 1].seriesModel : null);
        });
        jF(e);
      }
    });
  }
  function jF(e) {
    q(e, function (t, n) {
      var r = [];
      var i = [NaN, NaN];
      var a = [t.stackResultDimension, t.stackedOverDimension];
      var o = t.data;
      var s = t.isStackedByIndex;
      var c = t.seriesModel.get(`stackStrategy`) || `samesign`;
      o.modify(a, function (a, l, u) {
        var d = o.get(t.stackedDimension, u);
        if (isNaN(d)) {
          return i;
        }
        var f;
        var p;
        if (s) {
          p = o.getRawIndex(u);
        } else {
          f = o.get(t.stackedByDimension, u);
        }
        var m = NaN;
        for (var h = n - 1; h >= 0; h--) {
          var g = e[h];
          if (!s) {
            p = g.data.rawIndexOf(g.stackedByDimension, f);
          }
          if (p >= 0) {
            var _ = g.data.getByRawIndex(g.stackResultDimension, p);
            if (c === `all` || c === `positive` && _ > 0 || c === `negative` && _ < 0 || c === `samesign` && d >= 0 && _ > 0 || c === `samesign` && d <= 0 && _ < 0) {
              d = RS(d, _);
              m = _;
              break;
            }
          }
        }
        r[0] = d;
        r[1] = m;
        return r;
      });
    });
  }
  var MF = function () {
    function e() {
      this.group = new oT();
      this.uid = Gk(`viewComponent`);
    }
    e.prototype.init = function (e, t) {};
    e.prototype.render = function (e, t, n, r) {};
    e.prototype.dispose = function (e, t) {};
    e.prototype.updateView = function (e, t, n, r) {};
    e.prototype.updateLayout = function (e, t, n, r) {};
    e.prototype.updateVisual = function (e, t, n, r) {};
    e.prototype.toggleBlurSeries = function (e, t, n) {};
    e.prototype.eachRendered = function (e) {
      var t = this.group;
      if (t) {
        t.traverse(e);
      }
    };
    return e;
  }();
  Kg(MF);
  $g(MF);
  var NF = SC();
  var PF = {
    itemStyle: e_(kD, true),
    lineStyle: e_(ED, true)
  };
  var FF = {
    lineStyle: `stroke`,
    itemStyle: `fill`
  };
  function IF(e, t) {
    return e.visualStyleMapper || PF[t] || (console.warn(`Unknown style type '${t}'.`), PF.itemStyle);
  }
  function LF(e, t) {
    return e.visualDrawType || FF[t] || (console.warn(`Unknown style type '${t}'.`), `fill`);
  }
  var RF = {
    createOnAllSeries: true,
    performRawSeries: true,
    reset: function (e, t) {
      var n = e.getData();
      var r = e.visualStyleAccessPath || `itemStyle`;
      var i = e.getModel(r);
      var a = IF(e, r)(i);
      var o = i.getShallow(`decal`);
      if (o) {
        n.setVisual(`decal`, o);
        o.dirty = true;
      }
      var s = LF(e, r);
      var c = a[s];
      var l = cg(c) ? c : null;
      var u = a.fill === `auto` || a.stroke === `auto`;
      if (!a[s] || l || u) {
        var d = e.getColorFromPalette(e.name, null, t.getSeriesCount());
        if (!a[s]) {
          a[s] = d;
          n.setVisual(`colorFromPalette`, true);
        }
        a.fill = a.fill === `auto` || cg(a.fill) ? d : a.fill;
        a.stroke = a.stroke === `auto` || cg(a.stroke) ? d : a.stroke;
      }
      n.setVisual(`style`, a);
      n.setVisual(`drawType`, s);
      if (!t.isSeriesFiltered(e) && l) {
        n.setVisual(`colorFromPalette`, false);
        return {
          dataEach: function (t, n) {
            var r = e.getDataParams(n);
            var i = K({}, a);
            i[s] = l(r);
            t.setItemVisual(n, `style`, i);
          }
        };
      }
    }
  };
  var zF = new MD();
  var BF = {
    createOnAllSeries: true,
    performRawSeries: true,
    reset: function (e, t) {
      if (!e.ignoreStyleOnData && !t.isSeriesFiltered(e)) {
        var n = e.getData();
        var r = e.visualStyleAccessPath || `itemStyle`;
        var i = IF(e, r);
        var a = n.getVisual(`drawType`);
        return {
          dataEach: n.hasItemOption ? function (e, t) {
            var n = e.getRawDataItem(t);
            if (n && n[r]) {
              zF.option = n[r];
              var o = i(zF);
              K(e.ensureUniqueItemVisual(t, `style`), o);
              if (zF.option.decal) {
                e.setItemVisual(t, `decal`, zF.option.decal);
                zF.option.decal.dirty = true;
              }
              if (a in o) {
                e.setItemVisual(t, `colorFromPalette`, false);
              }
            }
          } : null
        };
      }
    }
  };
  var VF = {
    performRawSeries: true,
    overallReset: function (e) {
      var t = Z();
      e.eachSeries(function (e) {
        var n = e.getColorBy();
        if (!e.isColorBySeries()) {
          var r = `${e.type}-${n}`;
          var i = t.get(r);
          if (!i) {
            i = {};
            t.set(r, i);
          }
          NF(e).scope = i;
        }
      });
      e.eachSeries(function (t) {
        if (!t.isColorBySeries() && !e.isSeriesFiltered(t)) {
          var n = t.getRawData();
          var r = {};
          var i = t.getData();
          var a = NF(t).scope;
          var o = LF(t, t.visualStyleAccessPath || `itemStyle`);
          i.each(function (e) {
            var t = i.getRawIndex(e);
            r[t] = e;
          });
          n.each(function (e) {
            var s = r[e];
            if (i.getItemVisual(s, `colorFromPalette`)) {
              var c = i.ensureUniqueItemVisual(s, `style`);
              var l = n.getName(e) || `${e}`;
              var u = n.count();
              c[o] = t.getColorFromPalette(l, a, u);
            }
          });
        }
      });
    }
  };
  var HF = Math.PI;
  function UF(e, t) {
    t ||= {};
    Xh(t, {
      text: `loading`,
      textColor: kj.color.primary,
      fontSize: 12,
      fontWeight: `normal`,
      fontStyle: `normal`,
      fontFamily: `sans-serif`,
      maskColor: `rgba(255,255,255,0.8)`,
      showSpinner: true,
      color: kj.color.theme[0],
      spinnerRadius: 10,
      lineWidth: 5,
      zlevel: 0
    });
    var n = new oT();
    var r = new sS({
      style: {
        fill: t.maskColor
      },
      zlevel: t.zlevel,
      z: 10000
    });
    n.add(r);
    var i = new fS({
      style: {
        text: t.text,
        fill: t.textColor,
        fontSize: t.fontSize,
        fontWeight: t.fontWeight,
        fontStyle: t.fontStyle,
        fontFamily: t.fontFamily
      },
      zlevel: t.zlevel,
      z: 10001
    });
    var a = new sS({
      style: {
        fill: `none`
      },
      textContent: i,
      textConfig: {
        position: `right`,
        distance: 10
      },
      zlevel: t.zlevel,
      z: 10001
    });
    n.add(a);
    var o;
    if (t.showSpinner) {
      o = new WT({
        shape: {
          startAngle: -HF / 2,
          endAngle: -HF / 2 + 0.1,
          r: t.spinnerRadius
        },
        style: {
          stroke: t.color,
          lineCap: `round`,
          lineWidth: t.lineWidth
        },
        zlevel: t.zlevel,
        z: 10001
      });
      o.animateShape(true).when(1000, {
        endAngle: HF * 3 / 2
      }).start(`circularInOut`);
      o.animateShape(true).when(1000, {
        startAngle: HF * 3 / 2
      }).delay(300).start(`circularInOut`);
      n.add(o);
    }
    n.resize = function () {
      var n = i.getBoundingRect().width;
      var s = t.showSpinner ? t.spinnerRadius : 0;
      var c = (e.getWidth() - s * 2 - (t.showSpinner && n ? 10 : 0) - n) / 2 - (t.showSpinner && n ? 0 : 5 + n / 2) + (t.showSpinner ? 0 : n / 2) + (n ? 0 : s);
      var l = e.getHeight() / 2;
      if (t.showSpinner) {
        o.setShape({
          cx: c,
          cy: l
        });
      }
      a.setShape({
        x: c - s,
        y: l - s,
        width: s * 2,
        height: s * 2
      });
      r.setShape({
        x: 0,
        y: 0,
        width: e.getWidth(),
        height: e.getHeight()
      });
    };
    n.resize();
    return n;
  }
  var WF = function () {
    function e(e, t, n, r) {
      this._stageTaskMap = Z();
      this.ecInstance = e;
      this.api = t;
      n = this._dataProcessorHandlers = n.slice();
      r = this._visualHandlers = r.slice();
      this._allHandlers = n.concat(r);
    }
    e.prototype.restoreData = function (e, t) {
      e.restoreData(t);
      this._stageTaskMap.each(function (e) {
        var t = e.overallTask;
        if (t) {
          t.dirty();
        }
      });
    };
    e.prototype.getPerformArgs = function (e, t) {
      if (e.__pipeline) {
        var n = this._pipelineMap.get(e.__pipeline.id);
        var r = n.context;
        var i = !t && n.progressiveEnabled && (!r || r.progressiveRender) && e.__idxInPipeline > n.blockIndex ? n.step : null;
        var a = r && r.modDataCount;
        return {
          step: i,
          modBy: a == null ? null : Math.ceil(a / i),
          modDataCount: a
        };
      }
    };
    e.prototype.getPipeline = function (e) {
      return this._pipelineMap.get(e);
    };
    e.prototype.updateStreamModes = function (e, t) {
      var n = this._pipelineMap.get(e.uid);
      var r = e.getData().count();
      var i = n.progressiveEnabled && t.incrementalPrepareRender && r >= n.threshold;
      var a = e.get(`large`) && r >= e.get(`largeThreshold`);
      e.pipelineContext = n.context = {
        progressiveRender: i,
        modDataCount: e.get(`progressiveChunkMode`) === `mod` ? r : null,
        large: a
      };
    };
    e.prototype.restorePipelines = function (e) {
      var t = this;
      var n = t._pipelineMap = Z();
      e.eachSeries(function (e) {
        var r = e.getProgressive();
        var i = e.uid;
        n.set(i, {
          id: i,
          head: null,
          tail: null,
          threshold: e.getProgressiveThreshold(),
          progressiveEnabled: r && (!e.preventIncremental || !e.preventIncremental()),
          blockIndex: -1,
          step: Math.round(r || 700),
          count: 0
        });
        t._pipe(e, e.dataTask);
      });
    };
    e.prototype.prepareStageTasks = function () {
      var e = this._stageTaskMap;
      var t = this.api.getModel();
      var n = this.api;
      q(this._allHandlers, function (r) {
        var i = e.get(r.uid) || e.set(r.uid, {});
        Sg(!r.reset || !r.overallReset, ``);
        if (r.reset) {
          this._createSeriesStageTask(r, i, t, n);
        }
        if (r.overallReset) {
          this._createOverallStageTask(r, i, t, n);
        }
      }, this);
    };
    e.prototype.prepareView = function (e, t, n, r) {
      var i = e.renderTask;
      var a = i.context;
      a.model = t;
      a.ecModel = n;
      a.api = r;
      i.__block = !e.incrementalPrepareRender;
      this._pipe(t, i);
    };
    e.prototype.performDataProcessorTasks = function (e, t) {
      this._performStageTasks(this._dataProcessorHandlers, e, t, {
        block: true
      });
    };
    e.prototype.performVisualTasks = function (e, t, n) {
      this._performStageTasks(this._visualHandlers, e, t, n);
    };
    e.prototype._performStageTasks = function (e, t, n, r) {
      r ||= {};
      var i = false;
      var a = this;
      q(e, function (e, s) {
        if (!r.visualType || r.visualType === e.visualType) {
          var c = a._stageTaskMap.get(e.uid);
          var l = c.seriesTaskMap;
          var u = c.overallTask;
          if (u) {
            var d;
            var f = u.agentStubMap;
            f.each(function (e) {
              if (o(r, e)) {
                e.dirty();
                d = true;
              }
            });
            if (d) {
              u.dirty();
            }
            a.updatePayload(u, n);
            var p = a.getPerformArgs(u, r.block);
            f.each(function (e) {
              e.perform(p);
            });
            if (u.perform(p)) {
              i = true;
            }
          } else if (l) {
            l.each(function (s, c) {
              if (o(r, s)) {
                s.dirty();
              }
              var l = a.getPerformArgs(s, r.block);
              l.skip = !e.performRawSeries && t.isSeriesFiltered(s.context.model);
              a.updatePayload(s, n);
              if (s.perform(l)) {
                i = true;
              }
            });
          }
        }
      });
      function o(e, t) {
        return e.setDirty && (!e.dirtyMap || e.dirtyMap.get(t.__pipeline.id));
      }
      this.unfinished = i || this.unfinished;
    };
    e.prototype.performSeriesTasks = function (e) {
      var t;
      e.eachSeries(function (e) {
        t = e.dataTask.perform() || t;
      });
      this.unfinished = t || this.unfinished;
    };
    e.prototype.plan = function () {
      this._pipelineMap.each(function (e) {
        var t = e.tail;
        do {
          if (t.__block) {
            e.blockIndex = t.__idxInPipeline;
            break;
          }
          t = t.getUpstream();
        } while (t);
      });
    };
    e.prototype.updatePayload = function (e, t) {
      if (t !== `remain`) {
        e.context.payload = t;
      }
    };
    e.prototype._createSeriesStageTask = function (e, t, n, r) {
      var i = this;
      var a = t.seriesTaskMap;
      var o = t.seriesTaskMap = Z();
      var s = e.seriesType;
      var c = e.getTargetSeries;
      if (e.createOnAllSeries) {
        n.eachRawSeries(l);
      } else if (s) {
        n.eachRawSeriesByType(s, l);
      } else if (c) {
        c(n, r).each(l);
      }
      function l(t) {
        var s = t.uid;
        var c = o.set(s, a && a.get(s) || fj({
          plan: YF,
          reset: XF,
          count: $F
        }));
        c.context = {
          model: t,
          ecModel: n,
          api: r,
          useClearVisual: e.isVisual && !e.isLayout,
          plan: e.plan,
          reset: e.reset,
          scheduler: i
        };
        i._pipe(t, c);
      }
    };
    e.prototype._createOverallStageTask = function (e, t, n, r) {
      var i = this;
      var a = t.overallTask = t.overallTask || fj({
        reset: GF
      });
      a.context = {
        ecModel: n,
        api: r,
        overallReset: e.overallReset,
        scheduler: i
      };
      var o = a.agentStubMap;
      var s = a.agentStubMap = Z();
      var c = e.seriesType;
      var l = e.getTargetSeries;
      var u = true;
      var d = false;
      Sg(!e.createOnAllSeries, ``);
      if (c) {
        n.eachRawSeriesByType(c, f);
      } else if (l) {
        l(n, r).each(f);
      } else {
        u = false;
        q(n.getSeries(), f);
      }
      function f(e) {
        var t = e.uid;
        var n = s.set(t, o && o.get(t) || (d = true, fj({
          reset: KF,
          onDirty: JF
        })));
        n.context = {
          model: e,
          overallProgress: u
        };
        n.agent = a;
        n.__block = u;
        i._pipe(e, n);
      }
      if (d) {
        a.dirty();
      }
    };
    e.prototype._pipe = function (e, t) {
      var n = e.uid;
      var r = this._pipelineMap.get(n);
      if (!r.head) {
        r.head = t;
      }
      if (r.tail) {
        r.tail.pipe(t);
      }
      r.tail = t;
      t.__idxInPipeline = r.count++;
      t.__pipeline = r;
    };
    e.wrapStageHandler = function (e, t) {
      if (cg(e)) {
        e = {
          overallReset: e,
          seriesType: eI(e)
        };
      }
      e.uid = Gk(`stageHandler`);
      if (t) {
        e.visualType = t;
      }
      return e;
    };
    return e;
  }();
  function GF(e) {
    e.overallReset(e.ecModel, e.api, e.payload);
  }
  function KF(e) {
    return e.overallProgress && qF;
  }
  function qF() {
    this.agent.dirty();
    this.getDownstream().dirty();
  }
  function JF() {
    if (this.agent) {
      this.agent.dirty();
    }
  }
  function YF(e) {
    if (e.plan) {
      return e.plan(e.model, e.ecModel, e.api, e.payload);
    } else {
      return null;
    }
  }
  function XF(e) {
    if (e.useClearVisual) {
      e.data.clearAllVisual();
    }
    var t = e.resetDefines = nC(e.reset(e.model, e.ecModel, e.api, e.payload));
    if (t.length > 1) {
      return tg(t, function (e, t) {
        return QF(t);
      });
    } else {
      return ZF;
    }
  }
  var ZF = QF(0);
  function QF(e) {
    return function (t, n) {
      var r = n.data;
      var i = n.resetDefines[e];
      if (i && i.dataEach) {
        for (var a = t.start; a < t.end; a++) {
          i.dataEach(r, a);
        }
      } else if (i && i.progress) {
        i.progress(t, r);
      }
    };
  }
  function $F(e) {
    return e.data.count();
  }
  function eI(e) {
    rI = null;
    try {
      e(tI, nI);
    } catch {}
    return rI;
  }
  var tI = {};
  var nI = {};
  var rI;
  iI(tI, KP);
  iI(nI, $P);
  tI.eachSeriesByType = tI.eachRawSeriesByType = function (e) {
    rI = e;
  };
  tI.eachComponent = function (e) {
    if (e.mainType === `series` && e.subType) {
      rI = e.subType;
    }
  };
  function iI(e, t) {
    for (var n in t.prototype) {
      e[n] = Fg;
    }
  }
  var $ = kj.darkColor;
  var aI = $.background;
  function oI() {
    return {
      axisLine: {
        lineStyle: {
          color: $.axisLine
        }
      },
      splitLine: {
        lineStyle: {
          color: $.axisSplitLine
        }
      },
      splitArea: {
        areaStyle: {
          color: [$.backgroundTint, $.backgroundTransparent]
        }
      },
      minorSplitLine: {
        lineStyle: {
          color: $.axisMinorSplitLine
        }
      },
      axisLabel: {
        color: $.axisLabel
      },
      axisName: {}
    };
  }
  var sI = {
    label: {
      color: $.secondary
    },
    itemStyle: {
      borderColor: $.borderTint
    },
    dividerLineStyle: {
      color: $.border
    }
  };
  var cI = {
    darkMode: true,
    color: $.theme,
    backgroundColor: aI,
    axisPointer: {
      lineStyle: {
        color: $.border
      },
      crossStyle: {
        color: $.borderShade
      },
      label: {
        color: $.tertiary
      }
    },
    legend: {
      textStyle: {
        color: $.secondary
      },
      pageTextStyle: {
        color: $.tertiary
      }
    },
    textStyle: {
      color: $.secondary
    },
    title: {
      textStyle: {
        color: $.primary
      },
      subtextStyle: {
        color: $.quaternary
      }
    },
    toolbox: {
      iconStyle: {
        borderColor: $.accent50
      }
    },
    tooltip: {
      backgroundColor: $.neutral20,
      defaultBorderColor: $.border,
      textStyle: {
        color: $.tertiary
      }
    },
    dataZoom: {
      borderColor: $.accent10,
      textStyle: {
        color: $.tertiary
      },
      brushStyle: {
        color: $.backgroundTint
      },
      handleStyle: {
        color: $.neutral00,
        borderColor: $.accent20
      },
      moveHandleStyle: {
        color: $.accent40
      },
      emphasis: {
        handleStyle: {
          borderColor: $.accent50
        }
      },
      dataBackground: {
        lineStyle: {
          color: $.accent30
        },
        areaStyle: {
          color: $.accent20
        }
      },
      selectedDataBackground: {
        lineStyle: {
          color: $.accent50
        },
        areaStyle: {
          color: $.accent30
        }
      }
    },
    visualMap: {
      textStyle: {
        color: $.secondary
      },
      handleStyle: {
        borderColor: $.neutral30
      }
    },
    timeline: {
      lineStyle: {
        color: $.accent10
      },
      label: {
        color: $.tertiary
      },
      controlStyle: {
        color: $.accent30,
        borderColor: $.accent30
      }
    },
    calendar: {
      itemStyle: {
        color: $.neutral00,
        borderColor: $.neutral20
      },
      dayLabel: {
        color: $.tertiary
      },
      monthLabel: {
        color: $.secondary
      },
      yearLabel: {
        color: $.secondary
      }
    },
    matrix: {
      x: sI,
      y: sI,
      backgroundColor: {
        borderColor: $.axisLine
      },
      body: {
        itemStyle: {
          borderColor: $.borderTint
        }
      }
    },
    timeAxis: oI(),
    logAxis: oI(),
    valueAxis: oI(),
    categoryAxis: oI(),
    line: {
      symbol: `circle`
    },
    graph: {
      color: $.theme
    },
    gauge: {
      title: {
        color: $.secondary
      },
      axisLine: {
        lineStyle: {
          color: [[1, $.neutral05]]
        }
      },
      axisLabel: {
        color: $.axisLabel
      },
      detail: {
        color: $.primary
      }
    },
    candlestick: {
      itemStyle: {
        color: `#f64e56`,
        color0: `#54ea92`,
        borderColor: `#f64e56`,
        borderColor0: `#54ea92`
      }
    },
    funnel: {
      itemStyle: {
        borderColor: $.background
      }
    },
    radar: function () {
      var e = oI();
      e.axisName = {
        color: $.axisLabel
      };
      e.axisLine.lineStyle.color = $.neutral20;
      return e;
    }(),
    treemap: {
      breadcrumb: {
        itemStyle: {
          color: $.neutral20,
          textStyle: {
            color: $.secondary
          }
        },
        emphasis: {
          itemStyle: {
            color: $.neutral30
          }
        }
      }
    },
    sunburst: {
      itemStyle: {
        borderColor: $.background
      }
    },
    map: {
      itemStyle: {
        borderColor: $.border,
        areaColor: $.neutral10
      },
      label: {
        color: $.tertiary
      },
      emphasis: {
        label: {
          color: $.primary
        },
        itemStyle: {
          areaColor: $.highlight
        }
      },
      select: {
        label: {
          color: $.primary
        },
        itemStyle: {
          areaColor: $.highlight
        }
      }
    },
    geo: {
      itemStyle: {
        borderColor: $.border,
        areaColor: $.neutral10
      },
      emphasis: {
        label: {
          color: $.primary
        },
        itemStyle: {
          areaColor: $.highlight
        }
      },
      select: {
        label: {
          color: $.primary
        },
        itemStyle: {
          color: $.highlight
        }
      }
    }
  };
  cI.categoryAxis.splitLine.show = false;
  var lI = function () {
    function e() {}
    e.prototype.normalizeQuery = function (e) {
      var t = {};
      var n = {};
      var r = {};
      if (Y(e)) {
        var i = Ug(e);
        t.mainType = i.main || null;
        t.subType = i.sub || null;
      } else {
        var a = [`Index`, `Name`, `Id`];
        var o = {
          name: 1,
          dataIndex: 1,
          dataType: 1
        };
        q(e, function (e, i) {
          var s = false;
          for (var c = 0; c < a.length; c++) {
            var l = a[c];
            var u = i.lastIndexOf(l);
            if (u > 0 && u === i.length - l.length) {
              var d = i.slice(0, u);
              if (d !== `data`) {
                t.mainType = d;
                t[l.toLowerCase()] = e;
                s = true;
              }
            }
          }
          if (o.hasOwnProperty(i)) {
            n[i] = e;
            s = true;
          }
          if (!s) {
            r[i] = e;
          }
        });
      }
      return {
        cptQuery: t,
        dataQuery: n,
        otherQuery: r
      };
    };
    e.prototype.filter = function (e, t) {
      var n = this.eventInfo;
      if (!n) {
        return true;
      }
      var r = n.targetEl;
      var i = n.packedEvent;
      var a = n.model;
      var o = n.view;
      if (!a || !o) {
        return true;
      }
      var s = t.cptQuery;
      var c = t.dataQuery;
      return l(s, a, `mainType`) && l(s, a, `subType`) && l(s, a, `index`, `componentIndex`) && l(s, a, `name`) && l(s, a, `id`) && l(c, i, `name`) && l(c, i, `dataIndex`) && l(c, i, `dataType`) && (!o.filterForExposedEvent || o.filterForExposedEvent(e, t.otherQuery, r, i));
      function l(e, t, n, r) {
        return e[n] == null || t[r || n] === e[n];
      }
    };
    e.prototype.afterTrigger = function () {
      this.eventInfo = null;
    };
    return e;
  }();
  var uI = [`symbol`, `symbolSize`, `symbolRotate`, `symbolOffset`];
  var dI = uI.concat([`symbolKeepAspect`]);
  var fI = {
    createOnAllSeries: true,
    performRawSeries: true,
    reset: function (e, t) {
      var n = e.getData();
      if (e.legendIcon) {
        n.setVisual(`legendIcon`, e.legendIcon);
      }
      if (!e.hasSymbolVisual) {
        return;
      }
      var r = {};
      var i = {};
      var a = false;
      for (var o = 0; o < uI.length; o++) {
        var s = uI[o];
        var c = e.get(s);
        if (cg(c)) {
          a = true;
          i[s] = c;
        } else {
          r[s] = c;
        }
      }
      r.symbol = r.symbol || e.defaultSymbol;
      n.setVisual(K({
        legendIcon: e.legendIcon || r.symbol,
        symbolKeepAspect: e.get(`symbolKeepAspect`)
      }, r));
      if (t.isSeriesFiltered(e)) {
        return;
      }
      var l = ig(i);
      function u(t, n) {
        var r = e.getRawValue(n);
        var a = e.getDataParams(n);
        for (var o = 0; o < l.length; o++) {
          var s = l[o];
          t.setItemVisual(n, s, i[s](r, a));
        }
      }
      return {
        dataEach: a ? u : null
      };
    }
  };
  var pI = {
    createOnAllSeries: true,
    performRawSeries: true,
    reset: function (e, t) {
      if (!e.hasSymbolVisual || t.isSeriesFiltered(e)) {
        return;
      }
      var n = e.getData();
      function r(e, t) {
        var n = e.getItemModel(t);
        for (var r = 0; r < dI.length; r++) {
          var i = dI[r];
          var a = n.getShallow(i, true);
          if (a != null) {
            e.setItemVisual(t, i, a);
          }
        }
      }
      return {
        dataEach: n.hasItemOption ? r : null
      };
    }
  };
  function mI(e, t, n) {
    switch (n) {
      case `color`:
        return e.getItemVisual(t, `style`)[e.getVisual(`drawType`)];
      case `opacity`:
        return e.getItemVisual(t, `style`).opacity;
      case `symbol`:
      case `symbolSize`:
      case `liftZ`:
        return e.getItemVisual(t, n);
      default:
    }
  }
  function hI(e, t) {
    switch (t) {
      case `color`:
        return e.getVisual(`style`)[e.getVisual(`drawType`)];
      case `opacity`:
        return e.getVisual(`style`).opacity;
      case `symbol`:
      case `symbolSize`:
      case `liftZ`:
        return e.getVisual(t);
      default:
    }
  }
  function gI(e, t, n) {
    for (var r; e && (!t(e) || !(r = e, n));) {
      e = e.__hostTarget || e.parent;
    }
    return r;
  }
  var _I = Math.round(Math.random() * 9);
  var vI = typeof Object.defineProperty == `function`;
  var yI = function () {
    function e() {
      this._id = `__ec_inner_${_I++}`;
    }
    e.prototype.get = function (e) {
      return this._guard(e)[this._id];
    };
    e.prototype.set = function (e, t) {
      var n = this._guard(e);
      if (vI) {
        Object.defineProperty(n, this._id, {
          value: t,
          enumerable: false,
          configurable: true
        });
      } else {
        n[this._id] = t;
      }
      return this;
    };
    e.prototype.delete = function (e) {
      if (this.has(e)) {
        delete this._guard(e)[this._id];
        return true;
      } else {
        return false;
      }
    };
    e.prototype.has = function (e) {
      return !!this._guard(e)[this._id];
    };
    e.prototype._guard = function (e) {
      if (e !== Object(e)) {
        throw TypeError(`Value of WeakMap is not a non-null object.`);
      }
      return e;
    };
    return e;
  }();
  function bI(e) {
    return isFinite(e);
  }
  function xI(e, t, n) {
    var r = t.x == null ? 0 : t.x;
    var i = t.x2 == null ? 1 : t.x2;
    var a = t.y == null ? 0 : t.y;
    var o = t.y2 == null ? 0 : t.y2;
    if (!t.global) {
      r = r * n.width + n.x;
      i = i * n.width + n.x;
      a = a * n.height + n.y;
      o = o * n.height + n.y;
    }
    r = bI(r) ? r : 0;
    i = bI(i) ? i : 1;
    a = bI(a) ? a : 0;
    o = bI(o) ? o : 0;
    return e.createLinearGradient(r, a, i, o);
  }
  function SI(e, t, n) {
    var r = n.width;
    var i = n.height;
    var a = Math.min(r, i);
    var o = t.x == null ? 0.5 : t.x;
    var s = t.y == null ? 0.5 : t.y;
    var c = t.r == null ? 0.5 : t.r;
    if (!t.global) {
      o = o * r + n.x;
      s = s * i + n.y;
      c *= a;
    }
    o = bI(o) ? o : 0.5;
    s = bI(s) ? s : 0.5;
    c = c >= 0 && bI(c) ? c : 0.5;
    return e.createRadialGradient(o, s, 0, o, s, c);
  }
  function CI(e, t, n) {
    var r = t.type === `radial` ? SI(e, t, n) : xI(e, t, n);
    for (var i = t.colorStops, a = 0; a < i.length; a++) {
      r.addColorStop(i[a].offset, i[a].color);
    }
    return r;
  }
  function wI(e, t) {
    if (e === t || !e && !t) {
      return false;
    }
    if (!e || !t || e.length !== t.length) {
      return true;
    }
    for (var n = 0; n < e.length; n++) {
      if (e[n] !== t[n]) {
        return true;
      }
    }
    return false;
  }
  function TI(e) {
    return parseInt(e, 10);
  }
  function EI(e, t, n) {
    var r = [`width`, `height`][t];
    var i = [`clientWidth`, `clientHeight`][t];
    var a = [`paddingLeft`, `paddingTop`][t];
    var o = [`paddingRight`, `paddingBottom`][t];
    if (n[r] != null && n[r] !== `auto`) {
      return parseFloat(n[r]);
    }
    var s = document.defaultView.getComputedStyle(e);
    return (e[i] || TI(s[r]) || TI(e.style[r])) - (TI(s[a]) || 0) - (TI(s[o]) || 0) | 0;
  }
  function DI(e, t) {
    if (!e || e === `solid` || !(t > 0)) {
      return null;
    } else if (e === `dashed`) {
      return [t * 4, t * 2];
    } else if (e === `dotted`) {
      return [t];
    } else if (ug(e)) {
      return [e];
    } else if (J(e)) {
      return e;
    } else {
      return null;
    }
  }
  function OI(e) {
    var t = e.style;
    var n = t.lineDash && t.lineWidth > 0 && DI(t.lineDash, t.lineWidth);
    var r = t.lineDashOffset;
    if (n) {
      var i = t.strokeNoScale && e.getLineScale ? e.getLineScale() : 1;
      if (i && i !== 1) {
        n = tg(n, function (e) {
          return e / i;
        });
        r /= i;
      }
    }
    return [n, r];
  }
  var kI = new xx(true);
  function AI(e) {
    var t = e.stroke;
    return t != null && t !== `none` && !!(e.lineWidth > 0);
  }
  function jI(e) {
    return typeof e == `string` && e !== `none`;
  }
  function MI(e) {
    var t = e.fill;
    return t != null && t !== `none`;
  }
  function NI(e, t) {
    if (t.fillOpacity != null && t.fillOpacity !== 1) {
      var n = e.globalAlpha;
      e.globalAlpha = t.fillOpacity * t.opacity;
      e.fill();
      e.globalAlpha = n;
    } else {
      e.fill();
    }
  }
  function PI(e, t) {
    if (t.strokeOpacity != null && t.strokeOpacity !== 1) {
      var n = e.globalAlpha;
      e.globalAlpha = t.strokeOpacity * t.opacity;
      e.stroke();
      e.globalAlpha = n;
    } else {
      e.stroke();
    }
  }
  function FI(e, t, n) {
    var r = c_(t.image, t.__image, n);
    if (u_(r)) {
      var i = e.createPattern(r, t.repeat || `repeat`);
      if (typeof DOMMatrix == `function` && i && i.setTransform) {
        var a = new DOMMatrix();
        a.translateSelf(t.x || 0, t.y || 0);
        a.rotateSelf(0, 0, (t.rotation || 0) * Ig);
        a.scaleSelf(t.scaleX || 1, t.scaleY || 1);
        i.setTransform(a);
      }
      return i;
    }
  }
  function II(e, t, n, r) {
    var i;
    var a = AI(n);
    var o = MI(n);
    var s = n.strokePercent;
    var c = s < 1;
    var l = !t.path;
    if ((!t.silent || c) && l) {
      t.createPathProxy();
    }
    var u = t.path || kI;
    var d = t.__dirty;
    if (!r) {
      var f = n.fill;
      var p = n.stroke;
      var m = o && !!f.colorStops;
      var h = a && !!p.colorStops;
      var g = o && !!f.image;
      var _ = a && !!p.image;
      var v = undefined;
      var y = undefined;
      var b = undefined;
      var x = undefined;
      var S = undefined;
      if (m || h) {
        S = t.getBoundingRect();
      }
      if (m) {
        v = d ? CI(e, f, S) : t.__canvasFillGradient;
        t.__canvasFillGradient = v;
      }
      if (h) {
        y = d ? CI(e, p, S) : t.__canvasStrokeGradient;
        t.__canvasStrokeGradient = y;
      }
      if (g) {
        b = d || !t.__canvasFillPattern ? FI(e, f, t) : t.__canvasFillPattern;
        t.__canvasFillPattern = b;
      }
      if (_) {
        x = d || !t.__canvasStrokePattern ? FI(e, p, t) : t.__canvasStrokePattern;
        t.__canvasStrokePattern = x;
      }
      if (m) {
        e.fillStyle = v;
      } else if (g) {
        if (b) {
          e.fillStyle = b;
        } else {
          o = false;
        }
      }
      if (h) {
        e.strokeStyle = y;
      } else if (_) {
        if (x) {
          e.strokeStyle = x;
        } else {
          a = false;
        }
      }
    }
    var C = t.getGlobalScale();
    u.setScale(C[0], C[1], t.segmentIgnoreThreshold);
    var w;
    var T;
    if (e.setLineDash && n.lineDash) {
      i = OI(t);
      w = i[0];
      T = i[1];
    }
    var E = true;
    if (l || d & 4) {
      u.setDPR(e.dpr);
      if (c) {
        u.setContext(null);
      } else {
        u.setContext(e);
        E = false;
      }
      u.reset();
      t.buildPath(u, t.shape, r);
      u.toStatic();
      t.pathUpdated();
    }
    if (E) {
      u.rebuildPath(e, c ? s : 1);
    }
    if (w) {
      e.setLineDash(w);
      e.lineDashOffset = T;
    }
    if (!r) {
      if (n.strokeFirst) {
        if (a) {
          PI(e, n);
        }
        if (o) {
          NI(e, n);
        }
      } else {
        if (o) {
          NI(e, n);
        }
        if (a) {
          PI(e, n);
        }
      }
    }
    if (w) {
      e.setLineDash([]);
    }
  }
  function LI(e, t, n) {
    var r = t.__image = c_(n.image, t.__image, t, t.onload);
    if (!!r && !!u_(r)) {
      var i = n.x || 0;
      var a = n.y || 0;
      var o = t.getWidth();
      var s = t.getHeight();
      var c = r.width / r.height;
      if (o == null && s != null) {
        o = s * c;
      } else if (s == null && o != null) {
        s = o / c;
      } else if (o == null && s == null) {
        o = r.width;
        s = r.height;
      }
      if (n.sWidth && n.sHeight) {
        var l = n.sx || 0;
        var u = n.sy || 0;
        e.drawImage(r, l, u, n.sWidth, n.sHeight, i, a, o, s);
      } else if (n.sx && n.sy) {
        var l = n.sx;
        var u = n.sy;
        var d = o - l;
        var f = s - u;
        e.drawImage(r, l, u, d, f, i, a, o, s);
      } else {
        e.drawImage(r, i, a, o, s);
      }
    }
  }
  function RI(e, t, n) {
    var r;
    var i = n.text;
    if (i != null) {
      i += ``;
    }
    if (i) {
      e.font = n.font || `12px sans-serif`;
      e.textAlign = n.textAlign;
      e.textBaseline = n.textBaseline;
      var a = undefined;
      var o = undefined;
      if (e.setLineDash && n.lineDash) {
        r = OI(t);
        a = r[0];
        o = r[1];
      }
      if (a) {
        e.setLineDash(a);
        e.lineDashOffset = o;
      }
      if (n.strokeFirst) {
        if (AI(n)) {
          e.strokeText(i, n.x, n.y);
        }
        if (MI(n)) {
          e.fillText(i, n.x, n.y);
        }
      } else {
        if (MI(n)) {
          e.fillText(i, n.x, n.y);
        }
        if (AI(n)) {
          e.strokeText(i, n.x, n.y);
        }
      }
      if (a) {
        e.setLineDash([]);
      }
    }
  }
  var zI = [`shadowBlur`, `shadowOffsetX`, `shadowOffsetY`];
  var BI = [[`lineCap`, `butt`], [`lineJoin`, `miter`], [`miterLimit`, 10]];
  function VI(e, t, n, r, i) {
    var a = false;
    if (!r && (n ||= {}, t === n)) {
      return false;
    }
    if (r || t.opacity !== n.opacity) {
      QI(e, i);
      a = true;
      var o = Math.max(Math.min(t.opacity, 1), 0);
      e.globalAlpha = isNaN(o) ? Fb.opacity : o;
    }
    if (r || t.blend !== n.blend) {
      a ||= (QI(e, i), true);
      e.globalCompositeOperation = t.blend || Fb.blend;
    }
    for (var s = 0; s < zI.length; s++) {
      var c = zI[s];
      if (r || t[c] !== n[c]) {
        a ||= (QI(e, i), true);
        e[c] = e.dpr * (t[c] || 0);
      }
    }
    if (r || t.shadowColor !== n.shadowColor) {
      a ||= (QI(e, i), true);
      e.shadowColor = t.shadowColor || Fb.shadowColor;
    }
    return a;
  }
  function HI(e, t, n, r, i) {
    var a = $I(t, i.inHover);
    var o = r ? null : n && $I(n, i.inHover) || {};
    if (a === o) {
      return false;
    }
    var s = VI(e, a, o, r, i);
    if (r || a.fill !== o.fill) {
      s ||= (QI(e, i), true);
      if (jI(a.fill)) {
        e.fillStyle = a.fill;
      }
    }
    if (r || a.stroke !== o.stroke) {
      s ||= (QI(e, i), true);
      if (jI(a.stroke)) {
        e.strokeStyle = a.stroke;
      }
    }
    if (r || a.opacity !== o.opacity) {
      s ||= (QI(e, i), true);
      e.globalAlpha = a.opacity == null ? 1 : a.opacity;
    }
    if (t.hasStroke()) {
      var c = a.lineWidth / (a.strokeNoScale && t.getLineScale ? t.getLineScale() : 1);
      if (e.lineWidth !== c) {
        s ||= (QI(e, i), true);
        e.lineWidth = c;
      }
    }
    for (var l = 0; l < BI.length; l++) {
      var u = BI[l];
      var d = u[0];
      if (r || a[d] !== o[d]) {
        s ||= (QI(e, i), true);
        e[d] = a[d] || u[1];
      }
    }
    return s;
  }
  function UI(e, t, n, r, i) {
    return VI(e, $I(t, i.inHover), n && $I(n, i.inHover), r, i);
  }
  function WI(e, t) {
    var n = t.transform;
    var r = e.dpr || 1;
    if (n) {
      e.setTransform(r * n[0], r * n[1], r * n[2], r * n[3], r * n[4], r * n[5]);
    } else {
      e.setTransform(r, 0, 0, r, 0, 0);
    }
  }
  function GI(e, t, n) {
    var r = false;
    for (var i = 0; i < e.length; i++) {
      var a = e[i];
      r ||= a.isZeroArea();
      WI(t, a);
      t.beginPath();
      a.buildPath(t, a.shape);
      t.clip();
    }
    n.allClipped = r;
  }
  function KI(e, t) {
    if (e && t) {
      return e[0] !== t[0] || e[1] !== t[1] || e[2] !== t[2] || e[3] !== t[3] || e[4] !== t[4] || e[5] !== t[5];
    } else {
      return !!e || !!t;
    }
  }
  var qI = 1;
  var JI = 2;
  var YI = 3;
  var XI = 4;
  function ZI(e) {
    var t = MI(e);
    var n = AI(e);
    return !e.lineDash && !!(t ^ +n) && (!t || typeof e.fill == `string`) && (!n || typeof e.stroke == `string`) && !(e.strokePercent < 1) && !(e.strokeOpacity < 1) && !(e.fillOpacity < 1);
  }
  function QI(e, t) {
    if (t.batchFill) {
      e.fill();
    }
    if (t.batchStroke) {
      e.stroke();
    }
    t.batchFill = ``;
    t.batchStroke = ``;
  }
  function $I(e, t) {
    return t && e.__hoverStyle || e.style;
  }
  function eL(e, t) {
    tL(e, t, {
      inHover: false,
      viewWidth: 0,
      viewHeight: 0
    }, true);
  }
  function tL(e, t, n, r) {
    var i = t.transform;
    if (!t.shouldBePainted(n.viewWidth, n.viewHeight, false, false)) {
      t.__dirty &= -2;
      t.__isRendered = false;
      return;
    }
    var a = t.__clipPaths;
    var o = n.prevElClipPaths;
    var s = false;
    var c = false;
    if (!o || wI(a, o)) {
      if (o && o.length) {
        QI(e, n);
        e.restore();
        c = s = true;
        n.prevElClipPaths = null;
        n.allClipped = false;
        n.prevEl = null;
      }
      if (a && a.length) {
        QI(e, n);
        e.save();
        GI(a, e, n);
        s = true;
      }
      n.prevElClipPaths = a;
    }
    if (n.allClipped) {
      t.__isRendered = false;
      return;
    }
    if (t.beforeBrush) {
      t.beforeBrush();
    }
    t.innerBeforeBrush();
    var l = n.prevEl;
    if (!l) {
      c = s = true;
    }
    var u = t instanceof qx && t.autoBatch && ZI(t.style);
    if (s || KI(i, l.transform)) {
      QI(e, n);
      WI(e, t);
    } else if (!u) {
      QI(e, n);
    }
    var d = $I(t, n.inHover);
    if (t instanceof qx) {
      if (n.lastDrawType !== qI) {
        c = true;
        n.lastDrawType = qI;
      }
      HI(e, t, l, c, n);
      if (!u || !n.batchFill && !n.batchStroke) {
        e.beginPath();
      }
      II(e, t, d, u);
      if (u) {
        n.batchFill = d.fill || ``;
        n.batchStroke = d.stroke || ``;
      }
    } else if (t instanceof Yx) {
      if (n.lastDrawType !== YI) {
        c = true;
        n.lastDrawType = YI;
      }
      HI(e, t, l, c, n);
      RI(e, t, d);
    } else if (t instanceof $x) {
      if (n.lastDrawType !== JI) {
        c = true;
        n.lastDrawType = JI;
      }
      UI(e, t, l, c, n);
      LI(e, t, d);
    } else if (t.getTemporalDisplayables) {
      if (n.lastDrawType !== XI) {
        c = true;
        n.lastDrawType = XI;
      }
      nL(e, t, n);
    }
    if (u && r) {
      QI(e, n);
    }
    t.innerAfterBrush();
    if (t.afterBrush) {
      t.afterBrush();
    }
    n.prevEl = t;
    t.__dirty = 0;
    t.__isRendered = true;
  }
  function nL(e, t, n) {
    var r = t.getDisplayables();
    var i = t.getTemporalDisplayables();
    e.save();
    var a = {
      prevElClipPaths: null,
      prevEl: null,
      allClipped: false,
      viewWidth: n.viewWidth,
      viewHeight: n.viewHeight,
      inHover: n.inHover
    };
    var o;
    var s;
    o = t.getCursor();
    s = r.length;
    for (; o < s; o++) {
      var c = r[o];
      if (c.beforeBrush) {
        c.beforeBrush();
      }
      c.innerBeforeBrush();
      tL(e, c, a, o === s - 1);
      c.innerAfterBrush();
      if (c.afterBrush) {
        c.afterBrush();
      }
      a.prevEl = c;
    }
    for (var l = 0, u = i.length; l < u; l++) {
      var c = i[l];
      if (c.beforeBrush) {
        c.beforeBrush();
      }
      c.innerBeforeBrush();
      tL(e, c, a, l === u - 1);
      c.innerAfterBrush();
      if (c.afterBrush) {
        c.afterBrush();
      }
      a.prevEl = c;
    }
    t.clearTemporalDisplayables();
    t.notClear = true;
    e.restore();
  }
  var rL = new yI();
  var iL = new a_(100);
  var aL = [`symbol`, `symbolSize`, `symbolKeepAspect`, `color`, `backgroundColor`, `dashArrayX`, `dashArrayY`, `maxTileWidth`, `maxTileHeight`];
  function oL(e, t) {
    if (e === `none`) {
      return null;
    }
    var n = t.getDevicePixelRatio();
    var r = t.getZr();
    var i = r.painter.type === `svg`;
    if (e.dirty) {
      rL.delete(e);
    }
    var a = rL.get(e);
    if (a) {
      return a;
    }
    var o = Xh(e, {
      symbol: `rect`,
      symbolSize: 1,
      symbolKeepAspect: true,
      color: `rgba(0, 0, 0, 0.2)`,
      backgroundColor: null,
      dashArrayX: 5,
      dashArrayY: 5,
      rotation: 0,
      maxTileWidth: 512,
      maxTileHeight: 512
    });
    if (o.backgroundColor === `none`) {
      o.backgroundColor = null;
    }
    var s = {
      repeat: `repeat`
    };
    c(s);
    s.rotation = o.rotation;
    s.scaleX = s.scaleY = i ? 1 : 1 / n;
    rL.set(e, s);
    e.dirty = false;
    return s;
    function c(e) {
      var t = [n];
      var a = true;
      for (var s = 0; s < aL.length; ++s) {
        var c = o[aL[s]];
        if (c != null && !J(c) && !Y(c) && !ug(c) && typeof c != `boolean`) {
          a = false;
          break;
        }
        t.push(c);
      }
      var l;
      if (a) {
        l = t.join(`,`) + (i ? `-svg` : ``);
        var u = iL.get(l);
        if (u) {
          if (i) {
            e.svgElement = u;
          } else {
            e.image = u;
          }
        }
      }
      var d = cL(o.dashArrayX);
      var f = lL(o.dashArrayY);
      var p = sL(o.symbol);
      var m = uL(d);
      var h = dL(f);
      var g = !i && Mh.createCanvas();
      var _ = i && {
        tag: `g`,
        attrs: {},
        key: `dcl`,
        children: []
      };
      var v = b();
      var y;
      if (g) {
        g.width = v.width * n;
        g.height = v.height * n;
        y = g.getContext(`2d`);
      }
      x();
      if (a) {
        iL.put(l, g || _);
      }
      e.image = g;
      e.svgElement = _;
      e.svgWidth = v.width;
      e.svgHeight = v.height;
      function b() {
        var e = 1;
        for (var t = 0, n = m.length; t < n; ++t) {
          e = qS(e, m[t]);
        }
        var r = 1;
        for (var t = 0, n = p.length; t < n; ++t) {
          r = qS(r, p[t].length);
        }
        e *= r;
        var i = h * m.length * p.length;
        return {
          width: Math.max(1, Math.min(e, o.maxTileWidth)),
          height: Math.max(1, Math.min(i, o.maxTileHeight))
        };
      }
      function x() {
        if (y) {
          y.clearRect(0, 0, g.width, g.height);
          if (o.backgroundColor) {
            y.fillStyle = o.backgroundColor;
            y.fillRect(0, 0, g.width, g.height);
          }
        }
        var e = 0;
        for (var t = 0; t < f.length; ++t) {
          e += f[t];
        }
        if (e <= 0) {
          return;
        }
        for (var a = -h, s = 0, c = 0, l = 0; a < v.height;) {
          if (s % 2 == 0) {
            var u = c / 2 % p.length;
            for (var m = 0, b = 0, x = 0; m < v.width * 2;) {
              var S = 0;
              for (var t = 0; t < d[l].length; ++t) {
                S += d[l][t];
              }
              if (S <= 0) {
                break;
              }
              if (b % 2 == 0) {
                var C = (1 - o.symbolSize) * 0.5;
                var w = m + d[l][b] * C;
                var T = a + f[s] * C;
                var E = d[l][b] * o.symbolSize;
                var D = f[s] * o.symbolSize;
                var O = x / 2 % p[u].length;
                k(w, T, E, D, p[u][O]);
              }
              m += d[l][b];
              ++x;
              ++b;
              if (b === d[l].length) {
                b = 0;
              }
            }
            ++l;
            if (l === d.length) {
              l = 0;
            }
          }
          a += f[s];
          ++c;
          ++s;
          if (s === f.length) {
            s = 0;
          }
        }
        function k(e, t, a, s, c) {
          var l = i ? 1 : n;
          var u = yM(c, e * l, t * l, a * l, s * l, o.color, o.symbolKeepAspect);
          if (i) {
            var d = r.painter.renderOneToVNode(u);
            if (d) {
              _.children.push(d);
            }
          } else {
            eL(y, u);
          }
        }
      }
    }
  }
  function sL(e) {
    if (!e || e.length === 0) {
      return [[`rect`]];
    }
    if (Y(e)) {
      return [[e]];
    }
    var t = true;
    for (var n = 0; n < e.length; ++n) {
      if (!Y(e[n])) {
        t = false;
        break;
      }
    }
    if (t) {
      return sL([e]);
    }
    var r = [];
    for (var n = 0; n < e.length; ++n) {
      if (Y(e[n])) {
        r.push([e[n]]);
      } else {
        r.push(e[n]);
      }
    }
    return r;
  }
  function cL(e) {
    if (!e || e.length === 0) {
      return [[0, 0]];
    }
    if (ug(e)) {
      var t = Math.ceil(e);
      return [[t, t]];
    }
    var n = true;
    for (var r = 0; r < e.length; ++r) {
      if (!ug(e[r])) {
        n = false;
        break;
      }
    }
    if (n) {
      return cL([e]);
    }
    var i = [];
    for (var r = 0; r < e.length; ++r) {
      if (ug(e[r])) {
        var t = Math.ceil(e[r]);
        i.push([t, t]);
      } else {
        var t = tg(e[r], function (e) {
          return Math.ceil(e);
        });
        if (t.length % 2 == 1) {
          i.push(t.concat(t));
        } else {
          i.push(t);
        }
      }
    }
    return i;
  }
  function lL(e) {
    if (!e || typeof e == `object` && e.length === 0) {
      return [0, 0];
    }
    if (ug(e)) {
      var t = Math.ceil(e);
      return [t, t];
    }
    var n = tg(e, function (e) {
      return Math.ceil(e);
    });
    if (e.length % 2) {
      return n.concat(n);
    } else {
      return n;
    }
  }
  function uL(e) {
    return tg(e, function (e) {
      return dL(e);
    });
  }
  function dL(e) {
    var t = 0;
    for (var n = 0; n < e.length; ++n) {
      t += e[n];
    }
    if (e.length % 2 == 1) {
      return t * 2;
    } else {
      return t;
    }
  }
  function fL(e, t) {
    e.eachRawSeries(function (n) {
      if (!e.isSeriesFiltered(n)) {
        var r = n.getData();
        if (r.hasItemVisual()) {
          r.each(function (e) {
            var n = r.getItemVisual(e, `decal`);
            if (n) {
              var i = r.ensureUniqueItemVisual(e, `style`);
              i.decal = oL(n, t);
            }
          });
        }
        var i = r.getVisual(`decal`);
        if (i) {
          var a = r.getVisual(`style`);
          a.decal = oL(i, t);
        }
      }
    });
  }
  var pL = new pb();
  var mL = {};
  function hL(e, t) {
    mL[e] = t;
  }
  function gL(e) {
    return mL[e];
  }
  var _L = {};
  function vL(e, t) {
    _L[e] = t;
  }
  var yL = 1;
  var bL = 800;
  var xL = 900;
  var SL = 1000;
  var CL = 2000;
  var wL = 5000;
  var TL = 1000;
  var EL = 1100;
  var DL = 2000;
  var OL = 3000;
  var kL = 4000;
  var AL = 4500;
  var jL = 4600;
  var ML = 5000;
  var NL = 6000;
  var PL = 7000;
  var FL = {
    PROCESSOR: {
      FILTER: SL,
      SERIES_FILTER: bL,
      STATISTIC: wL
    },
    VISUAL: {
      LAYOUT: TL,
      PROGRESSIVE_LAYOUT: EL,
      GLOBAL: DL,
      CHART: OL,
      POST_CHART_LAYOUT: jL,
      COMPONENT: kL,
      BRUSH: ML,
      CHART_ITEM: AL,
      ARIA: NL,
      DECAL: PL
    }
  };
  var IL = `__flagInMainProcess`;
  var LL = `__mainProcessVersion`;
  var RL = `__pendingUpdate`;
  var zL = `__needsUpdateStatus`;
  var BL = /^[a-zA-Z0-9_]+$/;
  var VL = `__connectUpdateStatus`;
  var HL = 0;
  var UL = 1;
  var WL = 2;
  function GL(e) {
    return function () {
      var t = [...arguments];
      if (this.isDisposed()) {
        this.id;
        return;
      }
      return qL(this, e, t);
    };
  }
  function KL(e) {
    return function () {
      var t = [...arguments];
      return qL(this, e, t);
    };
  }
  function qL(e, t, n) {
    n[0] = n[0] && n[0].toLowerCase();
    return pb.prototype[t].apply(e, n);
  }
  var JL = function (e) {
    G(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t;
  }(pb);
  var YL = JL.prototype;
  YL.on = KL(`on`);
  YL.off = KL(`off`);
  var XL;
  var ZL;
  var QL;
  var $L;
  var eR;
  var tR;
  var nR;
  var rR;
  var iR;
  var aR;
  var oR;
  var sR;
  var cR;
  var lR;
  var uR;
  var dR;
  var fR;
  var pR;
  var mR;
  var hR = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this, new lI()) || this;
      i._chartsViews = [];
      i._chartsMap = {};
      i._componentsViews = [];
      i._componentsMap = {};
      i._pendingActions = [];
      r ||= {};
      i._dom = t;
      var a = `canvas`;
      var o = `auto`;
      var s = false;
      i[LL] = 1;
      r.ssr;
      var c = i._zr = MP(t, {
        renderer: r.renderer || a,
        devicePixelRatio: r.devicePixelRatio,
        width: r.width,
        height: r.height,
        ssr: r.ssr,
        useDirtyRect: vg(r.useDirtyRect, s),
        useCoarsePointer: vg(r.useCoarsePointer, o),
        pointerSize: r.pointerSize
      });
      i._ssr = r.ssr;
      i._throttledZrFlush = JM(og(c.flush, c), 17);
      i._updateTheme(n);
      i._locale = _A(r.locale || hA);
      i._coordSysMgr = new wk();
      var l = i._api = uR(i);
      function u(e, t) {
        return e.__prio - t.__prio;
      }
      eP(CR, u);
      eP(xR, u);
      i._scheduler = new WF(i, l, xR, CR);
      i._messageCenter = new JL();
      i._initEvents();
      i.resize = og(i.resize, i);
      c.animation.on(`frame`, i._onframe, i);
      aR(c, i);
      oR(c, i);
      Tg(i);
      return i;
    }
    t.prototype._onframe = function () {
      if (!this._disposed) {
        pR(this);
        var e = this._scheduler;
        if (this[RL]) {
          var t = this[RL].silent;
          this[IL] = true;
          mR(this);
          try {
            XL(this);
            $L.update.call(this, null, this[RL].updateParams);
          } catch (e) {
            this[IL] = false;
            this[RL] = null;
            throw e;
          }
          this._zr.flush();
          this[IL] = false;
          this[RL] = null;
          rR.call(this, t);
          iR.call(this, t);
        } else if (e.unfinished) {
          var n = yL;
          var r = this._model;
          var i = this._api;
          e.unfinished = false;
          do {
            var a = +new Date();
            e.performSeriesTasks(r);
            e.performDataProcessorTasks(r);
            tR(this, r);
            e.performVisualTasks(r);
            lR(this, this._model, i, `remain`, {});
            n -= +new Date() - a;
          } while (n > 0 && e.unfinished);
          if (!e.unfinished) {
            this._zr.flush();
          }
        }
      }
    };
    t.prototype.getDom = function () {
      return this._dom;
    };
    t.prototype.getId = function () {
      return this.id;
    };
    t.prototype.getZr = function () {
      return this._zr;
    };
    t.prototype.isSSR = function () {
      return this._ssr;
    };
    t.prototype.setOption = function (e, t, n) {
      if (!this[IL]) {
        if (this._disposed) {
          this.id;
          return;
        }
        var r;
        var i;
        var a;
        if (X(t)) {
          n = t.lazyUpdate;
          r = t.silent;
          i = t.replaceMerge;
          a = t.transition;
          t = t.notMerge;
        }
        this[IL] = true;
        mR(this);
        if (!this._model || t) {
          var o = new tF(this._api);
          var s = this._theme;
          var c = this._model = new KP();
          c.scheduler = this._scheduler;
          c.ssr = this._ssr;
          c.init(null, null, null, s, this._locale, o);
        }
        this._model.setOption(e, {
          replaceMerge: i
        }, SR);
        var l = {
          seriesTransition: a,
          optionChanged: true
        };
        if (n) {
          this[RL] = {
            silent: r,
            updateParams: l
          };
          this[IL] = false;
          this.getZr().wakeUp();
        } else {
          try {
            XL(this);
            $L.update.call(this, null, l);
          } catch (e) {
            this[RL] = null;
            this[IL] = false;
            throw e;
          }
          if (!this._ssr) {
            this._zr.flush();
          }
          this[RL] = null;
          this[IL] = false;
          rR.call(this, r);
          iR.call(this, r);
        }
      }
    };
    t.prototype.setTheme = function (e, t) {
      if (!this[IL]) {
        if (this._disposed) {
          this.id;
          return;
        }
        var n = this._model;
        if (n) {
          var r = t && t.silent;
          var i = null;
          if (this[RL]) {
            r ??= this[RL].silent;
            i = this[RL].updateParams;
            this[RL] = null;
          }
          this[IL] = true;
          mR(this);
          try {
            this._updateTheme(e);
            n.setTheme(this._theme);
            XL(this);
            $L.update.call(this, {
              type: `setTheme`
            }, i);
          } catch (e) {
            this[IL] = false;
            throw e;
          }
          this[IL] = false;
          rR.call(this, r);
          iR.call(this, r);
        }
      }
    };
    t.prototype._updateTheme = function (e) {
      if (Y(e)) {
        e = wR[e];
      }
      if (e) {
        e = qh(e);
        if (e) {
          kF(e, true);
        }
        this._theme = e;
      }
    };
    t.prototype.getModel = function () {
      return this._model;
    };
    t.prototype.getOption = function () {
      return this._model && this._model.getOption();
    };
    t.prototype.getWidth = function () {
      return this._zr.getWidth();
    };
    t.prototype.getHeight = function () {
      return this._zr.getHeight();
    };
    t.prototype.getDevicePixelRatio = function () {
      return this._zr.painter.dpr || Rg.hasGlobalWindow && window.devicePixelRatio || 1;
    };
    t.prototype.getRenderedCanvas = function (e) {
      return this.renderToCanvas(e);
    };
    t.prototype.renderToCanvas = function (e) {
      e ||= {};
      return this._zr.painter.getRenderedCanvas({
        backgroundColor: e.backgroundColor || this._model.get(`backgroundColor`),
        pixelRatio: e.pixelRatio || this.getDevicePixelRatio()
      });
    };
    t.prototype.renderToSVGString = function (e) {
      e ||= {};
      return this._zr.painter.renderToString({
        useViewBox: e.useViewBox
      });
    };
    t.prototype.getSvgDataURL = function () {
      var e = this._zr;
      q(e.storage.getDisplayList(), function (e) {
        e.stopAnimation(null, true);
      });
      return e.painter.toDataURL();
    };
    t.prototype.getDataURL = function (e) {
      if (this._disposed) {
        this.id;
        return;
      }
      e ||= {};
      var t = e.excludeComponents;
      var n = this._model;
      var r = [];
      var i = this;
      q(t, function (e) {
        n.eachComponent({
          mainType: e
        }, function (e) {
          var t = i._componentsMap[e.__viewId];
          if (!t.group.ignore) {
            r.push(t);
            t.group.ignore = true;
          }
        });
      });
      var a = this._zr.painter.getType() === `svg` ? this.getSvgDataURL() : this.renderToCanvas(e).toDataURL(`image/${e && e.type || `png`}`);
      q(r, function (e) {
        e.group.ignore = false;
      });
      return a;
    };
    t.prototype.getConnectedDataURL = function (e) {
      if (this._disposed) {
        this.id;
        return;
      }
      var t = e.type === `svg`;
      var n = this.group;
      var r = Math.min;
      var i = Math.max;
      var a = Infinity;
      if (DR[n]) {
        var o = a;
        var s = a;
        var c = -a;
        var l = -a;
        var u = [];
        var d = e && e.pixelRatio || this.getDevicePixelRatio();
        q(ER, function (a, d) {
          if (a.group === n) {
            var f = t ? a.getZr().painter.getSvgDom().innerHTML : a.renderToCanvas(qh(e));
            var p = a.getDom().getBoundingClientRect();
            o = r(p.left, o);
            s = r(p.top, s);
            c = i(p.right, c);
            l = i(p.bottom, l);
            u.push({
              dom: f,
              left: p.left,
              top: p.top
            });
          }
        });
        o *= d;
        s *= d;
        c *= d;
        l *= d;
        var f = c - o;
        var p = l - s;
        var m = Mh.createCanvas();
        var h = MP(m, {
          renderer: t ? `svg` : `canvas`
        });
        h.resize({
          width: f,
          height: p
        });
        if (t) {
          var g = ``;
          q(u, function (e) {
            var t = e.left - o;
            var n = e.top - s;
            g += `<g transform="translate(${t},${n})">${e.dom}</g>`;
          });
          h.painter.getSvgRoot().innerHTML = g;
          if (e.connectedBackgroundColor) {
            h.painter.setBackgroundColor(e.connectedBackgroundColor);
          }
          h.refreshImmediately();
          return h.painter.toDataURL();
        } else {
          if (e.connectedBackgroundColor) {
            h.add(new sS({
              shape: {
                x: 0,
                y: 0,
                width: f,
                height: p
              },
              style: {
                fill: e.connectedBackgroundColor
              }
            }));
          }
          q(u, function (e) {
            var t = new $x({
              style: {
                x: e.left * d - o,
                y: e.top * d - s,
                image: e.dom
              }
            });
            h.add(t);
          });
          h.refreshImmediately();
          return m.toDataURL(`image/${e && e.type || `png`}`);
        }
      } else {
        return this.getDataURL(e);
      }
    };
    t.prototype.convertToPixel = function (e, t, n) {
      return eR(this, `convertToPixel`, e, t, n);
    };
    t.prototype.convertToLayout = function (e, t, n) {
      return eR(this, `convertToLayout`, e, t, n);
    };
    t.prototype.convertFromPixel = function (e, t, n) {
      return eR(this, `convertFromPixel`, e, t, n);
    };
    t.prototype.containPixel = function (e, t) {
      if (this._disposed) {
        this.id;
        return;
      }
      var n = this._model;
      var r;
      q(wC(n, e), function (e, n) {
        if (n.indexOf(`Models`) >= 0) {
          q(e, function (e) {
            var i = e.coordinateSystem;
            if (i && i.containPoint) {
              r ||= !!i.containPoint(t);
            } else if (n === `seriesModels`) {
              var a = this._chartsMap[e.__viewId];
              if (a && a.containPoint) {
                r ||= a.containPoint(t, e);
              }
            }
          }, this);
        }
      }, this);
      return !!r;
    };
    t.prototype.getVisual = function (e, t) {
      var n = this._model;
      var r = wC(n, e, {
        defaultMainType: `series`
      });
      var i = r.seriesModel.getData();
      var a = r.hasOwnProperty(`dataIndexInside`) ? r.dataIndexInside : r.hasOwnProperty(`dataIndex`) ? i.indexOfRawIndex(r.dataIndex) : null;
      if (a == null) {
        return hI(i, t);
      } else {
        return mI(i, a, t);
      }
    };
    t.prototype.getViewOfComponentModel = function (e) {
      return this._componentsMap[e.__viewId];
    };
    t.prototype.getViewOfSeriesModel = function (e) {
      return this._chartsMap[e.__viewId];
    };
    t.prototype._initEvents = function () {
      var e = this;
      q(_R, function (t) {
        function n(n) {
          var r = e.getModel();
          var i = n.target;
          var a;
          if (t === `globalout`) {
            a = {};
          } else if (i) {
            gI(i, function (e) {
              var t = jC(e);
              if (t && t.dataIndex != null) {
                var n = t.dataModel || r.getSeriesByIndex(t.seriesIndex);
                a = n && n.getDataParams(t.dataIndex, t.dataType, i) || {};
                return true;
              } else if (t.eventData) {
                a = K({}, t.eventData);
                return true;
              }
            }, true);
          }
          if (a) {
            var o = a.componentType;
            var s = a.componentIndex;
            if (o === `markLine` || o === `markPoint` || o === `markArea`) {
              o = `series`;
              s = a.seriesIndex;
            }
            var c = o && s != null && r.getComponent(o, s);
            var l = c && e[c.mainType === `series` ? `_chartsMap` : `_componentsMap`][c.__viewId];
            a.event = n;
            a.type = t;
            e._$eventProcessor.eventInfo = {
              targetEl: i,
              packedEvent: a,
              model: c,
              view: l
            };
            e.trigger(t, a);
          }
        }
        n.zrEventfulCallAtLast = true;
        e._zr.on(t, n, e);
      });
      var t = this._messageCenter;
      q(bR, function (n, r) {
        t.on(r, function (t) {
          e.trigger(r, t);
        });
      });
      $M(t, this, this._api);
    };
    t.prototype.isDisposed = function () {
      return this._disposed;
    };
    t.prototype.clear = function () {
      if (this._disposed) {
        this.id;
        return;
      }
      this.setOption({
        series: []
      }, true);
    };
    t.prototype.dispose = function () {
      if (this._disposed) {
        this.id;
        return;
      }
      this._disposed = true;
      if (this.getDom()) {
        OC(this.getDom(), kR, ``);
      }
      var e = this;
      var t = e._api;
      var n = e._model;
      q(e._componentsViews, function (e) {
        e.dispose(n, t);
      });
      q(e._chartsViews, function (e) {
        e.dispose(n, t);
      });
      e._zr.dispose();
      e._dom = e._model = e._chartsMap = e._componentsMap = e._chartsViews = e._componentsViews = e._scheduler = e._api = e._zr = e._throttledZrFlush = e._theme = e._coordSysMgr = e._messageCenter = null;
      delete ER[e.id];
    };
    t.prototype.resize = function (e) {
      if (!this[IL]) {
        if (this._disposed) {
          this.id;
          return;
        }
        this._zr.resize(e);
        var t = this._model;
        if (this._loadingFX) {
          this._loadingFX.resize();
        }
        if (t) {
          var n = t.resetOption(`media`);
          var r = e && e.silent;
          if (this[RL]) {
            r ??= this[RL].silent;
            n = true;
            this[RL] = null;
          }
          this[IL] = true;
          mR(this);
          try {
            if (n) {
              XL(this);
            }
            $L.update.call(this, {
              type: `resize`,
              animation: K({
                duration: 0
              }, e && e.animation)
            });
          } catch (e) {
            this[IL] = false;
            throw e;
          }
          this[IL] = false;
          rR.call(this, r);
          iR.call(this, r);
        }
      }
    };
    t.prototype.showLoading = function (e, t) {
      if (this._disposed) {
        this.id;
        return;
      }
      if (X(e)) {
        t = e;
        e = ``;
      }
      e ||= `default`;
      this.hideLoading();
      if (TR[e]) {
        var n = TR[e](this._api, t);
        var r = this._zr;
        this._loadingFX = n;
        r.add(n);
      }
    };
    t.prototype.hideLoading = function () {
      if (this._disposed) {
        this.id;
        return;
      }
      if (this._loadingFX) {
        this._zr.remove(this._loadingFX);
      }
      this._loadingFX = null;
    };
    t.prototype.makeActionFromEvent = function (e) {
      var t = K({}, e);
      t.type = yR[e.type];
      return t;
    };
    t.prototype.dispatchAction = function (e, t) {
      if (this._disposed) {
        this.id;
        return;
      }
      if (!X(t)) {
        t = {
          silent: !!t
        };
      }
      if (vR[e.type] && this._model) {
        if (this[IL]) {
          this._pendingActions.push(e);
          return;
        }
        var n = t.silent;
        nR.call(this, e, n);
        var r = t.flush;
        if (r) {
          this._zr.flush();
        } else if (r !== false && Rg.browser.weChat) {
          this._throttledZrFlush();
        }
        rR.call(this, n);
        iR.call(this, n);
      }
    };
    t.prototype.updateLabelLayout = function () {
      pL.trigger(`series:layoutlabels`, this._model, this._api, {
        updatedSeries: []
      });
    };
    t.prototype.appendData = function (e) {
      if (this._disposed) {
        this.id;
        return;
      }
      var t = e.seriesIndex;
      this.getModel().getSeriesByIndex(t).appendData(e);
      this._scheduler.unfinished = true;
      this.getZr().wakeUp();
    };
    t.internalField = function () {
      XL = function (e) {
        var t = e._scheduler;
        t.restorePipelines(e._model);
        t.prepareStageTasks();
        ZL(e, true);
        ZL(e, false);
        t.plan();
      };
      ZL = function (e, t) {
        var n = e._model;
        var r = e._scheduler;
        for (var i = t ? e._componentsViews : e._chartsViews, a = t ? e._componentsMap : e._chartsMap, o = e._zr, s = e._api, c = 0; c < i.length; c++) {
          i[c].__alive = false;
        }
        if (t) {
          n.eachComponent(function (e, t) {
            if (e !== `series`) {
              l(t);
            }
          });
        } else {
          n.eachSeries(l);
        }
        function l(e) {
          var c = e.__requireNewView;
          e.__requireNewView = false;
          var l = `_ec_${e.id}_${e.type}`;
          var u = !c && a[l];
          if (!u) {
            var d = Ug(e.type);
            u = new (t ? MF.getClass(d.main, d.sub) : FM.getClass(d.sub))();
            u.init(n, s);
            a[l] = u;
            i.push(u);
            o.add(u.group);
          }
          e.__viewId = u.__id = l;
          u.__alive = true;
          u.__model = e;
          u.group.__ecComponentInfo = {
            mainType: e.mainType,
            index: e.componentIndex
          };
          if (!t) {
            r.prepareView(u, e, n, s);
          }
        }
        for (var c = 0; c < i.length;) {
          var u = i[c];
          if (u.__alive) {
            c++;
          } else {
            if (!t) {
              u.renderTask.dispose();
            }
            o.remove(u.group);
            u.dispose(n, s);
            i.splice(c, 1);
            if (a[u.__id] === u) {
              delete a[u.__id];
            }
            u.__id = u.group.__ecComponentInfo = null;
          }
        }
      };
      QL = function (e, t, n, r, i) {
        var a = e._model;
        a.setUpdatePayload(n);
        if (!r) {
          q([].concat(e._componentsViews, e._chartsViews), u);
          return;
        }
        var o = {
          [`${r}Id`]: n[`${r}Id`],
          [`${r}Index`]: n[`${r}Index`],
          [`${r}Name`]: n[`${r}Name`]
        };
        var s = {
          mainType: r,
          query: o
        };
        if (i) {
          s.subType = i;
        }
        var c = n.excludeSeriesId;
        var l;
        if (c != null) {
          l = Z();
          q(nC(c), function (e) {
            var t = gC(e, null);
            if (t != null) {
              l.set(t, true);
            }
          });
        }
        if (a) {
          a.eachComponent(s, function (t) {
            if (!l || l.get(t.id) == null) {
              if (Iw(n)) {
                if (t instanceof iM) {
                  if (n.type === `highlight` && !n.notBlur && !t.get([`emphasis`, `disabled`])) {
                    bw(t, n, e._api);
                  }
                } else {
                  var r = xw(t.mainType, t.componentIndex, n.name, e._api);
                  var i = r.focusSelf;
                  var a = r.dispatchers;
                  if (n.type === `highlight` && i && !n.notBlur) {
                    yw(t.mainType, t.componentIndex, e._api);
                  }
                  if (a) {
                    q(a, function (e) {
                      if (n.type === `highlight`) {
                        uw(e);
                      } else {
                        dw(e);
                      }
                    });
                  }
                }
              } else if (Fw(n) && t instanceof iM) {
                ww(t, n, e._api);
                Tw(t);
                fR(e);
              }
            }
          }, e);
        }
        if (a) {
          a.eachComponent(s, function (t) {
            if (!l || l.get(t.id) == null) {
              u(e[r === `series` ? `_chartsMap` : `_componentsMap`][t.__viewId]);
            }
          }, e);
        }
        function u(r) {
          if (r && r.__alive && r[t]) {
            r[t](r.__model, a, e._api, n);
          }
        }
      };
      $L = {
        prepareAndUpdate: function (e) {
          XL(this);
          $L.update.call(this, e, e && {
            optionChanged: e.newOption != null
          });
        },
        update: function (e, n) {
          var r = this._model;
          var i = this._api;
          var a = this._zr;
          var o = this._coordSysMgr;
          var s = this._scheduler;
          if (r) {
            r.setUpdatePayload(e);
            s.restoreData(r, e);
            s.performSeriesTasks(r);
            o.create(r, i);
            s.performDataProcessorTasks(r, e);
            tR(this, r);
            o.update(r, i);
            t(r);
            s.performVisualTasks(r, e);
            var c = r.get(`backgroundColor`) || `transparent`;
            a.setBackgroundColor(c);
            var l = r.get(`darkMode`);
            if (l != null && l !== `auto`) {
              a.setDarkMode(l);
            }
            sR(this, r, i, e, n);
            pL.trigger(`afterupdate`, r, i);
          }
        },
        updateTransform: function (e) {
          var n = this;
          var r = this._model;
          var i = this._api;
          if (r) {
            r.setUpdatePayload(e);
            var a = [];
            r.eachComponent(function (t, o) {
              if (t !== `series`) {
                var s = n.getViewOfComponentModel(o);
                if (s && s.__alive) {
                  if (s.updateTransform) {
                    var c = s.updateTransform(o, r, i, e);
                    if (c && c.update) {
                      a.push(s);
                    }
                  } else {
                    a.push(s);
                  }
                }
              }
            });
            var o = Z();
            r.eachSeries(function (t) {
              var a = n._chartsMap[t.__viewId];
              if (a.updateTransform) {
                var s = a.updateTransform(t, r, i, e);
                if (s && s.update) {
                  o.set(t.uid, 1);
                }
              } else {
                o.set(t.uid, 1);
              }
            });
            t(r);
            this._scheduler.performVisualTasks(r, e, {
              setDirty: true,
              dirtyMap: o
            });
            lR(this, r, i, e, {}, o);
            pL.trigger(`afterupdate`, r, i);
          }
        },
        updateView: function (e) {
          var n = this._model;
          if (n) {
            n.setUpdatePayload(e);
            FM.markUpdateMethod(e, `updateView`);
            t(n);
            this._scheduler.performVisualTasks(n, e, {
              setDirty: true
            });
            sR(this, n, this._api, e, {});
            pL.trigger(`afterupdate`, n, this._api);
          }
        },
        updateVisual: function (e) {
          var n = this;
          var r = this._model;
          if (r) {
            r.setUpdatePayload(e);
            r.eachSeries(function (e) {
              e.getData().clearAllVisual();
            });
            FM.markUpdateMethod(e, `updateVisual`);
            t(r);
            this._scheduler.performVisualTasks(r, e, {
              visualType: `visual`,
              setDirty: true
            });
            r.eachComponent(function (t, i) {
              if (t !== `series`) {
                var a = n.getViewOfComponentModel(i);
                if (a && a.__alive) {
                  a.updateVisual(i, r, n._api, e);
                }
              }
            });
            r.eachSeries(function (t) {
              n._chartsMap[t.__viewId].updateVisual(t, r, n._api, e);
            });
            pL.trigger(`afterupdate`, r, this._api);
          }
        },
        updateLayout: function (e) {
          $L.update.call(this, e);
        }
      };
      function e(e, t, n, r, i) {
        if (e._disposed) {
          e.id;
          return;
        }
        var a = e._model;
        for (var o = e._coordSysMgr.getCoordinateSystems(), s, c = wC(a, n), l = 0; l < o.length; l++) {
          var u = o[l];
          if (u[t] && (s = u[t](a, c, r, i)) != null) {
            return s;
          }
        }
      }
      eR = e;
      tR = function (e, t) {
        var n = e._chartsMap;
        var r = e._scheduler;
        t.eachSeries(function (e) {
          r.updateStreamModes(e, n[e.__viewId]);
        });
      };
      nR = function (e, t) {
        var n = this;
        var r = this.getModel();
        var i = e.type;
        var a = e.escapeConnect;
        var o = vR[i];
        var s = (o.update || `update`).split(`:`);
        var c = s.pop();
        var l = s[0] != null && Ug(s[0]);
        this[IL] = true;
        mR(this);
        var u = [e];
        var d = false;
        if (e.batch) {
          d = true;
          u = tg(e.batch, function (t) {
            t = Xh(K({}, t), e);
            t.batch = null;
            return t;
          });
        }
        var f = [];
        var p;
        var m = [];
        var h = o.nonRefinedEventType;
        var g = Fw(e);
        var _ = Iw(e);
        if (_) {
          _w(this._api);
        }
        q(u, function (t) {
          var i = o.action(t, r, n._api);
          if (o.refineEvent) {
            m.push(i);
          } else {
            p = i;
          }
          p ||= K({}, t);
          p.type = h;
          f.push(p);
          if (_) {
            var a = TC(e);
            var s = a.queryOptionMap;
            var u = a.mainTypeSpecified ? s.keys()[0] : `series`;
            QL(n, c, t, u);
            fR(n);
          } else if (g) {
            QL(n, c, t, `series`);
            fR(n);
          } else if (l) {
            QL(n, c, t, l.main, l.sub);
          }
        });
        if (c !== `none` && !_ && !g && !l) {
          try {
            if (this[RL]) {
              XL(this);
              $L.update.call(this, e);
              this[RL] = null;
            } else {
              $L[c].call(this, e);
            }
          } catch (e) {
            this[IL] = false;
            throw e;
          }
        }
        p = d ? {
          type: h,
          escapeConnect: a,
          batch: f
        } : f[0];
        this[IL] = false;
        if (!t) {
          var v = undefined;
          if (o.refineEvent) {
            var y = o.refineEvent(m, e, r, this._api).eventContent;
            Sg(X(y));
            v = Xh({
              type: o.refinedEventType
            }, y);
            v.fromAction = e.type;
            v.fromActionPayload = e;
            v.escapeConnect = true;
          }
          var b = this._messageCenter;
          b.trigger(p.type, p);
          if (v) {
            b.trigger(v.type, v);
          }
        }
      };
      rR = function (e) {
        for (var t = this._pendingActions; t.length;) {
          var n = t.shift();
          nR.call(this, n, e);
        }
      };
      iR = function (e) {
        if (!e) {
          this.trigger(`updated`);
        }
      };
      aR = function (e, t) {
        e.on(`rendered`, function (n) {
          t.trigger(`rendered`, n);
          if (e.animation.isFinished() && !t[RL] && !t._scheduler.unfinished && !t._pendingActions.length) {
            t.trigger(`finished`);
          }
        });
      };
      oR = function (e, t) {
        e.on(`mouseover`, function (e) {
          var n = e.target;
          var r = gI(n, Mw);
          if (r) {
            Sw(r, e, t._api);
            fR(t);
          }
        }).on(`mouseout`, function (e) {
          var n = e.target;
          var r = gI(n, Mw);
          if (r) {
            Cw(r, e, t._api);
            fR(t);
          }
        }).on(`click`, function (e) {
          var n = e.target;
          var r = gI(n, function (e) {
            return jC(e).dataIndex != null;
          }, true);
          if (r) {
            var i = r.selected ? `unselect` : `select`;
            var a = jC(r);
            t._api.dispatchAction({
              type: i,
              dataType: a.dataType,
              dataIndexInside: a.dataIndex,
              seriesIndex: a.seriesIndex,
              isFromClick: true
            });
          }
        });
      };
      function t(e) {
        e.clearColorPalette();
        e.eachSeries(function (e) {
          e.clearColorPalette();
        });
      }
      function n(e) {
        var t = [];
        var n = [];
        var r = false;
        e.eachComponent(function (e, i) {
          var a = i.get(`zlevel`) || 0;
          var o = i.get(`z`) || 0;
          var s = i.getZLevelKey();
          r ||= !!s;
          (e === `series` ? n : t).push({
            zlevel: a,
            z: o,
            idx: i.componentIndex,
            type: e,
            key: s
          });
        });
        if (r) {
          var i = t.concat(n);
          var a;
          var o;
          eP(i, function (e, t) {
            if (e.zlevel === t.zlevel) {
              return e.z - t.z;
            } else {
              return e.zlevel - t.zlevel;
            }
          });
          q(i, function (t) {
            var n = e.getComponent(t.type, t.idx);
            var r = t.zlevel;
            var i = t.key;
            if (a != null) {
              r = Math.max(a, r);
            }
            if (i) {
              if (r === a && i !== o) {
                r++;
              }
              o = i;
            } else {
              o &&= (r === a && r++, ``);
            }
            a = r;
            n.setZLevel(r);
          });
        }
      }
      sR = function (e, t, r, i, a) {
        n(t);
        cR(e, t, r, i, a);
        q(e._chartsViews, function (e) {
          e.__alive = false;
        });
        lR(e, t, r, i, a);
        q(e._chartsViews, function (e) {
          if (!e.__alive) {
            e.remove(t, r);
          }
        });
      };
      cR = function (e, t, n, r, i, a) {
        q(a || e._componentsViews, function (e) {
          var i = e.__model;
          s(i, e);
          e.render(i, t, n, r);
          o(i, e);
          c(i, e);
        });
      };
      lR = function (e, t, n, r, l, u) {
        var d = e._scheduler;
        l = K(l || {}, {
          updatedSeries: t.getSeries()
        });
        pL.trigger(`series:beforeupdate`, t, n, l);
        var f = false;
        t.eachSeries(function (t) {
          var n = e._chartsMap[t.__viewId];
          n.__alive = true;
          var i = n.renderTask;
          d.updatePayload(i, r);
          s(t, n);
          if (u && u.get(t.uid)) {
            i.dirty();
          }
          if (i.perform(d.getPerformArgs(i))) {
            f = true;
          }
          n.group.silent = !!t.get(`silent`);
          a(t, n);
          Tw(t);
        });
        d.unfinished = f || d.unfinished;
        pL.trigger(`series:layoutlabels`, t, n, l);
        pL.trigger(`series:transition`, t, n, l);
        t.eachSeries(function (t) {
          var n = e._chartsMap[t.__viewId];
          o(t, n);
          c(t, n);
        });
        i(e, t);
        pL.trigger(`series:afterupdate`, t, n, l);
      };
      fR = function (e) {
        e[zL] = true;
        e.getZr().wakeUp();
      };
      mR = function (e) {
        e[LL] = (e[LL] + 1) % 1000;
      };
      pR = function (e) {
        if (e[zL]) {
          e.getZr().storage.traverse(function (e) {
            if (!dE(e)) {
              r(e);
            }
          });
          e[zL] = false;
        }
      };
      function r(e) {
        var t = [];
        for (var n = e.currentStates, r = 0; r < n.length; r++) {
          var i = n[r];
          if (i !== `emphasis` && i !== `blur` && i !== `select`) {
            t.push(i);
          }
        }
        if (e.selected && e.states.select) {
          t.push(`select`);
        }
        if (e.hoverState === 2 && e.states.emphasis) {
          t.push(`emphasis`);
        } else if (e.hoverState === 1 && e.states.blur) {
          t.push(`blur`);
        }
        e.useStates(t);
      }
      function i(e, t) {
        var n = e._zr.storage;
        var r = 0;
        n.traverse(function (e) {
          if (!e.isGroup) {
            r++;
          }
        });
        if (r > t.get(`hoverLayerThreshold`) && !Rg.node && !Rg.worker) {
          t.eachSeries(function (t) {
            if (!t.preventUsingHoverLayer) {
              var n = e._chartsMap[t.__viewId];
              if (n.__alive) {
                n.eachRendered(function (e) {
                  if (e.states.emphasis) {
                    e.states.emphasis.hoverLayer = true;
                  }
                });
              }
            }
          });
        }
      }
      function a(e, t) {
        var n = e.get(`blendMode`) || null;
        t.eachRendered(function (e) {
          if (!e.isGroup) {
            e.style.blend = n;
          }
        });
      }
      function o(e, t) {
        if (!e.preventAutoZ) {
          var n = nD(e);
          t.eachRendered(function (e) {
            iD(e, n.z, n.zlevel);
            return true;
          });
        }
      }
      function s(e, t) {
        t.eachRendered(function (e) {
          if (!dE(e)) {
            var t = e.getTextContent();
            var n = e.getTextGuideLine();
            e.stateTransition &&= null;
            if (t && t.stateTransition) {
              t.stateTransition = null;
            }
            if (n && n.stateTransition) {
              n.stateTransition = null;
            }
            if (e.hasState()) {
              e.prevStates = e.currentStates;
              e.clearStates();
            } else {
              e.prevStates &&= null;
            }
          }
        });
      }
      function c(e, t) {
        var n = e.getModel(`stateAnimation`);
        var i = e.isAnimationEnabled();
        var a = n.get(`duration`);
        var o = a > 0 ? {
          duration: a,
          delay: n.get(`delay`),
          easing: n.get(`easing`)
        } : null;
        t.eachRendered(function (e) {
          if (e.states && e.states.emphasis) {
            if (dE(e)) {
              return;
            }
            if (e instanceof qx) {
              Lw(e);
            }
            if (e.__dirty) {
              var t = e.prevStates;
              if (t) {
                e.useStates(t);
              }
            }
            if (i) {
              e.stateTransition = o;
              var n = e.getTextContent();
              var a = e.getTextGuideLine();
              if (n) {
                n.stateTransition = o;
              }
              if (a) {
                a.stateTransition = o;
              }
            }
            if (e.__dirty) {
              r(e);
            }
          }
        });
      }
      uR = function (e) {
        return new (function (t) {
          G(n, t);
          function n() {
            return t !== null && t.apply(this, arguments) || this;
          }
          n.prototype.getCoordinateSystems = function () {
            return e._coordSysMgr.getCoordinateSystems();
          };
          n.prototype.getComponentByElement = function (t) {
            while (t) {
              var n = t.__ecComponentInfo;
              if (n != null) {
                return e._model.getComponent(n.mainType, n.index);
              }
              t = t.parent;
            }
          };
          n.prototype.enterEmphasis = function (t, n) {
            uw(t, n);
            fR(e);
          };
          n.prototype.leaveEmphasis = function (t, n) {
            dw(t, n);
            fR(e);
          };
          n.prototype.enterBlur = function (t) {
            fw(t);
            fR(e);
          };
          n.prototype.leaveBlur = function (t) {
            pw(t);
            fR(e);
          };
          n.prototype.enterSelect = function (t) {
            mw(t);
            fR(e);
          };
          n.prototype.leaveSelect = function (t) {
            hw(t);
            fR(e);
          };
          n.prototype.getModel = function () {
            return e.getModel();
          };
          n.prototype.getViewOfComponentModel = function (t) {
            return e.getViewOfComponentModel(t);
          };
          n.prototype.getViewOfSeriesModel = function (t) {
            return e.getViewOfSeriesModel(t);
          };
          n.prototype.getMainProcessVersion = function () {
            return e[LL];
          };
          return n;
        }($P))(e);
      };
      dR = function (e) {
        function t(e, t) {
          for (var n = 0; n < e.length; n++) {
            var r = e[n];
            r[VL] = t;
          }
        }
        q(yR, function (n, r) {
          e._messageCenter.on(r, function (n) {
            if (DR[e.group] && e[VL] !== HL) {
              if (n && n.escapeConnect) {
                return;
              }
              var r = e.makeActionFromEvent(n);
              var i = [];
              q(ER, function (t) {
                if (t !== e && t.group === e.group) {
                  i.push(t);
                }
              });
              t(i, HL);
              q(i, function (e) {
                if (e[VL] !== UL) {
                  e.dispatchAction(r);
                }
              });
              t(i, WL);
            }
          });
        });
      };
    }();
    return t;
  }(pb);
  var gR = hR.prototype;
  gR.on = GL(`on`);
  gR.off = GL(`off`);
  gR.one = function (e, t, n) {
    var r = this;
    function i() {
      var n = [...arguments];
      if (t && t.apply) {
        t.apply(this, n);
      }
      r.off(e, i);
    }
    this.on.call(this, e, i, n);
  };
  var _R = [`click`, `dblclick`, `mouseover`, `mouseout`, `mousemove`, `mousedown`, `mouseup`, `globalout`, `contextmenu`];
  var vR = {};
  var yR = {};
  var bR = {};
  var xR = [];
  var SR = [];
  var CR = [];
  var wR = {};
  var TR = {};
  var ER = {};
  var DR = {};
  var OR = new Date() - 0;
  new Date() - 0;
  var kR = `_echarts_instance_`;
  function AR(e, t, n) {
    var r = !n || !n.ssr;
    if (r) {
      var i = jR(e);
      if (i) {
        return i;
      }
    }
    var a = new hR(e, t, n);
    a.id = `ec_${OR++}`;
    ER[a.id] = a;
    if (r) {
      OC(e, kR, a.id);
    }
    dR(a);
    pL.trigger(`afterinit`, a);
    return a;
  }
  // forward hoists (原 bundle 函数提升)
  function jR(e) {
    return ER[kC(e, kR)];
  }

  APP.$ = $;
  APP.$A = $A;
  APP.$C = $C;
  APP.$D = $D;
  APP.$E = $E;
  APP.$F = $F;
  APP.$I = $I;
  APP.$M = $M;
  APP.$N = $N;
  APP.$O = $O;
  APP.$P = $P;
  APP.$S = $S;
  APP.$T = $T;
  APP.$_ = $_;
  APP.$b = $b;
  APP.$g = $g;
  APP.$h = $h;
  APP.$j = $j;
  APP.$k = $k;
  APP.$v = $v;
  APP.$w = $w;
  APP.$x = $x;
  APP.$y = $y;
  APP.AA = AA;
  APP.AC = AC;
  APP.AD = AD;
  APP.AE = AE;
  APP.AF = AF;
  APP.AI = AI;
  APP.AL = AL;
  APP.AM = AM;
  APP.AN = AN;
  APP.AO = AO;
  APP.AP = AP;
  APP.AR = AR;
  APP.AS = AS;
  APP.AT = AT;
  APP.A_ = A_;
  APP.Ab = Ab;
  APP.Ag = Ag;
  APP.Ah = Ah;
  APP.Aj = Aj;
  APP.Ak = Ak;
  APP.Av = Av;
  APP.Aw = Aw;
  APP.Ax = Ax;
  APP.Ay = Ay;
  APP.BA = BA;
  APP.BC = BC;
  APP.BD = BD;
  APP.BE = BE;
  APP.BF = BF;
  APP.BI = BI;
  APP.BL = BL;
  APP.BM = BM;
  APP.BN = BN;
  APP.BO = BO;
  APP.BP = BP;
  APP.BS = BS;
  APP.BT = BT;
  APP.B_ = B_;
  APP.Bb = Bb;
  APP.Bg = Bg;
  APP.Bh = Bh;
  APP.Bj = Bj;
  APP.Bk = Bk;
  APP.Bv = Bv;
  APP.Bw = Bw;
  APP.Bx = Bx;
  APP.By = By;
  APP.CA = CA;
  APP.CC = CC;
  APP.CD = CD;
  APP.CE = CE;
  APP.CF = CF;
  APP.CI = CI;
  APP.CL = CL;
  APP.CM = CM;
  APP.CN = CN;
  APP.CO = CO;
  APP.CP = CP;
  APP.CR = CR;
  APP.CS = CS;
  APP.CT = CT;
  APP.C_ = C_;
  APP.Cb = Cb;
  APP.Cg = Cg;
  APP.Cj = Cj;
  APP.Ck = Ck;
  APP.Cv = Cv;
  APP.Cw = Cw;
  APP.Cx = Cx;
  APP.Cy = Cy;
  APP.DA = DA;
  APP.DC = DC;
  APP.DD = DD;
  APP.DE = DE;
  APP.DF = DF;
  APP.DI = DI;
  APP.DL = DL;
  APP.DM = DM;
  APP.DN = DN;
  APP.DO = DO;
  APP.DP = DP;
  APP.DR = DR;
  APP.DS = DS;
  APP.DT = DT;
  APP.D_ = D_;
  APP.Db = Db;
  APP.Dg = Dg;
  APP.Dh = Dh;
  APP.Dj = Dj;
  APP.Dk = Dk;
  APP.Dv = Dv;
  APP.Dw = Dw;
  APP.Dx = Dx;
  APP.Dy = Dy;
  APP.EA = EA;
  APP.EC = EC;
  APP.ED = ED;
  APP.EE = EE;
  APP.EF = EF;
  APP.EI = EI;
  APP.EL = EL;
  APP.EM = EM;
  APP.EN = EN;
  APP.EO = EO;
  APP.EP = EP;
  APP.ER = ER;
  APP.ES = ES;
  APP.ET = ET;
  APP.E_ = E_;
  APP.Eb = Eb;
  APP.Eg = Eg;
  APP.Eh = Eh;
  APP.Ej = Ej;
  APP.Ek = Ek;
  APP.Ev = Ev;
  APP.Ew = Ew;
  APP.Ex = Ex;
  APP.Ey = Ey;
  APP.FA = FA;
  APP.FC = FC;
  APP.FD = FD;
  APP.FE = FE;
  APP.FF = FF;
  APP.FI = FI;
  APP.FL = FL;
  APP.FM = FM;
  APP.FN = FN;
  APP.FO = FO;
  APP.FP = FP;
  APP.FS = FS;
  APP.FT = FT;
  APP.F_ = F_;
  APP.Fb = Fb;
  APP.Fg = Fg;
  APP.Fh = Fh;
  APP.Fj = Fj;
  APP.Fk = Fk;
  APP.Fv = Fv;
  APP.Fw = Fw;
  APP.Fx = Fx;
  APP.Fy = Fy;
  APP.G = G;
  APP.GA = GA;
  APP.GC = GC;
  APP.GD = GD;
  APP.GE = GE;
  APP.GF = GF;
  APP.GI = GI;
  APP.GL = GL;
  APP.GM = GM;
  APP.GN = GN;
  APP.GO = GO;
  APP.GP = GP;
  APP.GS = GS;
  APP.GT = GT;
  APP.G_ = G_;
  APP.Gb = Gb;
  APP.Gg = Gg;
  APP.Gh = Gh;
  APP.Gj = Gj;
  APP.Gk = Gk;
  APP.Gv = Gv;
  APP.Gw = Gw;
  APP.Gx = Gx;
  APP.Gy = Gy;
  APP.HA = HA;
  APP.HC = HC;
  APP.HD = HD;
  APP.HE = HE;
  APP.HF = HF;
  APP.HI = HI;
  APP.HL = HL;
  APP.HM = HM;
  APP.HN = HN;
  APP.HO = HO;
  APP.HS = HS;
  APP.HT = HT;
  APP.H_ = H_;
  APP.Hb = Hb;
  APP.Hg = Hg;
  APP.Hh = Hh;
  APP.Hj = Hj;
  APP.Hk = Hk;
  APP.Hv = Hv;
  APP.Hw = Hw;
  APP.Hx = Hx;
  APP.Hy = Hy;
  APP.IA = IA;
  APP.IC = IC;
  APP.ID = ID;
  APP.IE = IE;
  APP.IF = IF;
  APP.II = II;
  APP.IL = IL;
  APP.IM = IM;
  APP.IN = IN;
  APP.IO = IO;
  APP.IP = IP;
  APP.IS = IS;
  APP.IT = IT;
  APP.I_ = I_;
  APP.Ib = Ib;
  APP.Ig = Ig;
  APP.Ih = Ih;
  APP.Ij = Ij;
  APP.Ik = Ik;
  APP.Iv = Iv;
  APP.Iw = Iw;
  APP.Ix = Ix;
  APP.Iy = Iy;
  APP.J = J;
  APP.JA = JA;
  APP.JC = JC;
  APP.JD = JD;
  APP.JE = JE;
  APP.JF = JF;
  APP.JI = JI;
  APP.JL = JL;
  APP.JM = JM;
  APP.JN = JN;
  APP.JO = JO;
  APP.JP = JP;
  APP.JS = JS;
  APP.JT = JT;
  APP.J_ = J_;
  APP.Jb = Jb;
  APP.Jg = Jg;
  APP.Jh = Jh;
  APP.Jj = Jj;
  APP.Jk = Jk;
  APP.Jv = Jv;
  APP.Jw = Jw;
  APP.Jx = Jx;
  APP.Jy = Jy;
  APP.K = K;
  APP.KA = KA;
  APP.KC = KC;
  APP.KD = KD;
  APP.KE = KE;
  APP.KF = KF;
  APP.KI = KI;
  APP.KL = KL;
  APP.KM = KM;
  APP.KN = KN;
  APP.KO = KO;
  APP.KP = KP;
  APP.KS = KS;
  APP.KT = KT;
  APP.K_ = K_;
  APP.Kb = Kb;
  APP.Kg = Kg;
  APP.Kh = Kh;
  APP.Kj = Kj;
  APP.Kk = Kk;
  APP.Kv = Kv;
  APP.Kw = Kw;
  APP.Kx = Kx;
  APP.Ky = Ky;
  APP.LA = LA;
  APP.LC = LC;
  APP.LD = LD;
  APP.LE = LE;
  APP.LF = LF;
  APP.LI = LI;
  APP.LL = LL;
  APP.LM = LM;
  APP.LN = LN;
  APP.LO = LO;
  APP.LP = LP;
  APP.LS = LS;
  APP.LT = LT;
  APP.L_ = L_;
  APP.Lb = Lb;
  APP.Lg = Lg;
  APP.Lh = Lh;
  APP.Lj = Lj;
  APP.Lk = Lk;
  APP.Lv = Lv;
  APP.Lw = Lw;
  APP.Lx = Lx;
  APP.Ly = Ly;
  APP.MA = MA;
  APP.MC = MC;
  APP.MD = MD;
  APP.ME = ME;
  APP.MF = MF;
  APP.MI = MI;
  APP.ML = ML;
  APP.MM = MM;
  APP.MN = MN;
  APP.MO = MO;
  APP.MP = MP;
  APP.MS = MS;
  APP.MT = MT;
  APP.M_ = M_;
  APP.Mb = Mb;
  APP.Mg = Mg;
  APP.Mh = Mh;
  APP.Mk = Mk;
  APP.Mv = Mv;
  APP.Mw = Mw;
  APP.Mx = Mx;
  APP.My = My;
  APP.NA = NA;
  APP.NC = NC;
  APP.ND = ND;
  APP.NE = NE;
  APP.NF = NF;
  APP.NI = NI;
  APP.NL = NL;
  APP.NM = NM;
  APP.NN = NN;
  APP.NO = NO;
  APP.NP = NP;
  APP.NS = NS;
  APP.NT = NT;
  APP.N_ = N_;
  APP.Nb = Nb;
  APP.Ng = Ng;
  APP.Nh = Nh;
  APP.Nj = Nj;
  APP.Nk = Nk;
  APP.Nv = Nv;
  APP.Nw = Nw;
  APP.Nx = Nx;
  APP.Ny = Ny;
  APP.OA = OA;
  APP.OC = OC;
  APP.OD = OD;
  APP.OE = OE;
  APP.OF = OF;
  APP.OI = OI;
  APP.OL = OL;
  APP.OM = OM;
  APP.ON = ON;
  APP.OO = OO;
  APP.OP = OP;
  APP.OR = OR;
  APP.OS = OS;
  APP.OT = OT;
  APP.O_ = O_;
  APP.Ob = Ob;
  APP.Og = Og;
  APP.Oh = Oh;
  APP.Oj = Oj;
  APP.Ok = Ok;
  APP.Ov = Ov;
  APP.Ow = Ow;
  APP.Ox = Ox;
  APP.Oy = Oy;
  APP.PA = PA;
  APP.PC = PC;
  APP.PD = PD;
  APP.PE = PE;
  APP.PF = PF;
  APP.PI = PI;
  APP.PL = PL;
  APP.PM = PM;
  APP.PN = PN;
  APP.PO = PO;
  APP.PP = PP;
  APP.PS = PS;
  APP.PT = PT;
  APP.P_ = P_;
  APP.Pb = Pb;
  APP.Pg = Pg;
  APP.Ph = Ph;
  APP.Pj = Pj;
  APP.Pk = Pk;
  APP.Pv = Pv;
  APP.Pw = Pw;
  APP.Px = Px;
  APP.Py = Py;
  APP.Q = Q;
  APP.QA = QA;
  APP.QC = QC;
  APP.QD = QD;
  APP.QE = QE;
  APP.QF = QF;
  APP.QI = QI;
  APP.QM = QM;
  APP.QN = QN;
  APP.QO = QO;
  APP.QP = QP;
  APP.QS = QS;
  APP.QT = QT;
  APP.Q_ = Q_;
  APP.Qb = Qb;
  APP.Qg = Qg;
  APP.Qh = Qh;
  APP.Qj = Qj;
  APP.Qk = Qk;
  APP.Qv = Qv;
  APP.Qw = Qw;
  APP.Qx = Qx;
  APP.Qy = Qy;
  APP.RA = RA;
  APP.RC = RC;
  APP.RD = RD;
  APP.RE = RE;
  APP.RF = RF;
  APP.RI = RI;
  APP.RL = RL;
  APP.RM = RM;
  APP.RN = RN;
  APP.RO = RO;
  APP.RP = RP;
  APP.RS = RS;
  APP.RT = RT;
  APP.R_ = R_;
  APP.Rb = Rb;
  APP.Rg = Rg;
  APP.Rh = Rh;
  APP.Rj = Rj;
  APP.Rk = Rk;
  APP.Rv = Rv;
  APP.Rw = Rw;
  APP.Rx = Rx;
  APP.Ry = Ry;
  APP.SA = SA;
  APP.SC = SC;
  APP.SD = SD;
  APP.SE = SE;
  APP.SF = SF;
  APP.SI = SI;
  APP.SL = SL;
  APP.SM = SM;
  APP.SN = SN;
  APP.SO = SO;
  APP.SP = SP;
  APP.SR = SR;
  APP.SS = SS;
  APP.ST = ST;
  APP.S_ = S_;
  APP.Sb = Sb;
  APP.Sg = Sg;
  APP.Sj = Sj;
  APP.Sk = Sk;
  APP.Sv = Sv;
  APP.Sw = Sw;
  APP.Sx = Sx;
  APP.Sy = Sy;
  APP.TA = TA;
  APP.TC = TC;
  APP.TD = TD;
  APP.TE = TE;
  APP.TF = TF;
  APP.TI = TI;
  APP.TL = TL;
  APP.TM = TM;
  APP.TN = TN;
  APP.TO = TO;
  APP.TP = TP;
  APP.TR = TR;
  APP.TS = TS;
  APP.TT = TT;
  APP.T_ = T_;
  APP.Tb = Tb;
  APP.Tg = Tg;
  APP.Th = Th;
  APP.Tj = Tj;
  APP.Tk = Tk;
  APP.Tv = Tv;
  APP.Tw = Tw;
  APP.Tx = Tx;
  APP.Ty = Ty;
  APP.UA = UA;
  APP.UC = UC;
  APP.UD = UD;
  APP.UE = UE;
  APP.UF = UF;
  APP.UI = UI;
  APP.UL = UL;
  APP.UM = UM;
  APP.UN = UN;
  APP.UO = UO;
  APP.US = US;
  APP.UT = UT;
  APP.U_ = U_;
  APP.Ub = Ub;
  APP.Ug = Ug;
  APP.Uh = Uh;
  APP.Uj = Uj;
  APP.Uk = Uk;
  APP.Uv = Uv;
  APP.Uw = Uw;
  APP.Ux = Ux;
  APP.Uy = Uy;
  APP.VA = VA;
  APP.VC = VC;
  APP.VD = VD;
  APP.VE = VE;
  APP.VF = VF;
  APP.VI = VI;
  APP.VL = VL;
  APP.VM = VM;
  APP.VN = VN;
  APP.VO = VO;
  APP.VS = VS;
  APP.VT = VT;
  APP.V_ = V_;
  APP.Vb = Vb;
  APP.Vg = Vg;
  APP.Vh = Vh;
  APP.Vj = Vj;
  APP.Vk = Vk;
  APP.Vv = Vv;
  APP.Vw = Vw;
  APP.Vx = Vx;
  APP.Vy = Vy;
  APP.WA = WA;
  APP.WC = WC;
  APP.WD = WD;
  APP.WE = WE;
  APP.WF = WF;
  APP.WI = WI;
  APP.WL = WL;
  APP.WM = WM;
  APP.WN = WN;
  APP.WP = WP;
  APP.WS = WS;
  APP.WT = WT;
  APP.W_ = W_;
  APP.Wb = Wb;
  APP.Wg = Wg;
  APP.Wh = Wh;
  APP.Wj = Wj;
  APP.Wk = Wk;
  APP.Wv = Wv;
  APP.Ww = Ww;
  APP.Wx = Wx;
  APP.Wy = Wy;
  APP.X = X;
  APP.XA = XA;
  APP.XC = XC;
  APP.XD = XD;
  APP.XE = XE;
  APP.XF = XF;
  APP.XI = XI;
  APP.XM = XM;
  APP.XN = XN;
  APP.XO = XO;
  APP.XP = XP;
  APP.XS = XS;
  APP.XT = XT;
  APP.X_ = X_;
  APP.Xb = Xb;
  APP.Xg = Xg;
  APP.Xh = Xh;
  APP.Xj = Xj;
  APP.Xk = Xk;
  APP.Xv = Xv;
  APP.Xw = Xw;
  APP.Xx = Xx;
  APP.Xy = Xy;
  APP.Y = Y;
  APP.YA = YA;
  APP.YC = YC;
  APP.YD = YD;
  APP.YE = YE;
  APP.YF = YF;
  APP.YI = YI;
  APP.YL = YL;
  APP.YM = YM;
  APP.YN = YN;
  APP.YO = YO;
  APP.YP = YP;
  APP.YS = YS;
  APP.YT = YT;
  APP.Y_ = Y_;
  APP.Yb = Yb;
  APP.Yg = Yg;
  APP.Yh = Yh;
  APP.Yj = Yj;
  APP.Yk = Yk;
  APP.Yv = Yv;
  APP.Yw = Yw;
  APP.Yx = Yx;
  APP.Yy = Yy;
  APP.Z = Z;
  APP.ZA = ZA;
  APP.ZC = ZC;
  APP.ZD = ZD;
  APP.ZE = ZE;
  APP.ZF = ZF;
  APP.ZI = ZI;
  APP.ZM = ZM;
  APP.ZN = ZN;
  APP.ZO = ZO;
  APP.ZP = ZP;
  APP.ZS = ZS;
  APP.ZT = ZT;
  APP.Z_ = Z_;
  APP.Zb = Zb;
  APP.Zg = Zg;
  APP.Zh = Zh;
  APP.Zj = Zj;
  APP.Zk = Zk;
  APP.Zv = Zv;
  APP.Zw = Zw;
  APP.Zx = Zx;
  APP.Zy = Zy;
  APP._A = _A;
  APP._C = _C;
  APP._D = _D;
  APP._E = _E;
  APP._F = _F;
  APP._I = _I;
  APP._L = _L;
  APP._M = _M;
  APP._N = _N;
  APP._O = _O;
  APP._P = _P;
  APP._R = _R;
  APP._S = _S;
  APP._T = _T;
  APP.__ = __;
  APP._b = _b;
  APP._g = _g;
  APP._j = _j;
  APP._k = _k;
  APP._v = _v;
  APP._w = _w;
  APP._x = _x;
  APP._y = _y;
  APP.aA = aA;
  APP.aC = aC;
  APP.aD = aD;
  APP.aE = aE;
  APP.aF = aF;
  APP.aI = aI;
  APP.aL = aL;
  APP.aM = aM;
  APP.aN = aN;
  APP.aO = aO;
  APP.aP = aP;
  APP.aS = aS;
  APP.aT = aT;
  APP.a_ = a_;
  APP.ab = ab;
  APP.ag = ag;
  APP.aj = aj;
  APP.ak = ak;
  APP.av = av;
  APP.aw = aw;
  APP.ax = ax;
  APP.ay = ay;
  APP.bA = bA;
  APP.bC = bC;
  APP.bD = bD;
  APP.bE = bE;
  APP.bF = bF;
  APP.bI = bI;
  APP.bL = bL;
  APP.bM = bM;
  APP.bN = bN;
  APP.bO = bO;
  APP.bP = bP;
  APP.bR = bR;
  APP.bS = bS;
  APP.bT = bT;
  APP.b_ = b_;
  APP.bb = bb;
  APP.bg = bg;
  APP.bj = bj;
  APP.bk = bk;
  APP.bv = bv;
  APP.bw = bw;
  APP.bx = bx;
  APP.by = by;
  APP.cA = cA;
  APP.cC = cC;
  APP.cD = cD;
  APP.cE = cE;
  APP.cF = cF;
  APP.cI = cI;
  APP.cL = cL;
  APP.cM = cM;
  APP.cN = cN;
  APP.cO = cO;
  APP.cP = cP;
  APP.cS = cS;
  APP.cT = cT;
  APP.c_ = c_;
  APP.cb = cb;
  APP.cg = cg;
  APP.cj = cj;
  APP.ck = ck;
  APP.cv = cv;
  APP.cw = cw;
  APP.cx = cx;
  APP.cy = cy;
  APP.dA = dA;
  APP.dC = dC;
  APP.dD = dD;
  APP.dE = dE;
  APP.dF = dF;
  APP.dI = dI;
  APP.dL = dL;
  APP.dM = dM;
  APP.dN = dN;
  APP.dP = dP;
  APP.dS = dS;
  APP.dT = dT;
  APP.d_ = d_;
  APP.db = db;
  APP.dg = dg;
  APP.dj = dj;
  APP.dv = dv;
  APP.dw = dw;
  APP.dx = dx;
  APP.dy = dy;
  APP.eA = eA;
  APP.eC = eC;
  APP.eD = eD;
  APP.eE = eE;
  APP.eF = eF;
  APP.eI = eI;
  APP.eL = eL;
  APP.eM = eM;
  APP.eN = eN;
  APP.eO = eO;
  APP.eP = eP;
  APP.eS = eS;
  APP.eT = eT;
  APP.e_ = e_;
  APP.eb = eb;
  APP.eg = eg;
  APP.ej = ej;
  APP.ek = ek;
  APP.ev = ev;
  APP.ew = ew;
  APP.ex = ex;
  APP.ey = ey;
  APP.fA = fA;
  APP.fC = fC;
  APP.fD = fD;
  APP.fE = fE;
  APP.fF = fF;
  APP.fI = fI;
  APP.fL = fL;
  APP.fM = fM;
  APP.fN = fN;
  APP.fP = fP;
  APP.fS = fS;
  APP.fT = fT;
  APP.f_ = f_;
  APP.fb = fb;
  APP.fg = fg;
  APP.fj = fj;
  APP.fv = fv;
  APP.fw = fw;
  APP.fx = fx;
  APP.fy = fy;
  APP.gA = gA;
  APP.gC = gC;
  APP.gD = gD;
  APP.gE = gE;
  APP.gF = gF;
  APP.gI = gI;
  APP.gL = gL;
  APP.gM = gM;
  APP.gN = gN;
  APP.gO = gO;
  APP.gP = gP;
  APP.gR = gR;
  APP.gS = gS;
  APP.gT = gT;
  APP.g_ = g_;
  APP.gb = gb;
  APP.gg = gg;
  APP.gj = gj;
  APP.gv = gv;
  APP.gw = gw;
  APP.gx = gx;
  APP.gy = gy;
  APP.hA = hA;
  APP.hC = hC;
  APP.hD = hD;
  APP.hE = hE;
  APP.hF = hF;
  APP.hI = hI;
  APP.hL = hL;
  APP.hM = hM;
  APP.hN = hN;
  APP.hP = hP;
  APP.hR = hR;
  APP.hS = hS;
  APP.hT = hT;
  APP.h_ = h_;
  APP.hb = hb;
  APP.hg = hg;
  APP.hj = hj;
  APP.hv = hv;
  APP.hw = hw;
  APP.hx = hx;
  APP.hy = hy;
  APP.iA = iA;
  APP.iC = iC;
  APP.iD = iD;
  APP.iE = iE;
  APP.iF = iF;
  APP.iI = iI;
  APP.iL = iL;
  APP.iM = iM;
  APP.iN = iN;
  APP.iO = iO;
  APP.iP = iP;
  APP.iS = iS;
  APP.iT = iT;
  APP.i_ = i_;
  APP.ib = ib;
  APP.ig = ig;
  APP.ij = ij;
  APP.ik = ik;
  APP.iv = iv;
  APP.iw = iw;
  APP.ix = ix;
  APP.iy = iy;
  APP.jA = jA;
  APP.jC = jC;
  APP.jD = jD;
  APP.jE = jE;
  APP.jF = jF;
  APP.jI = jI;
  APP.jL = jL;
  APP.jM = jM;
  APP.jN = jN;
  APP.jO = jO;
  APP.jP = jP;
  APP.jR = jR;
  APP.jS = jS;
  APP.jT = jT;
  APP.j_ = j_;
  APP.jb = jb;
  APP.jg = jg;
  APP.jh = jh;
  APP.jk = jk;
  APP.jv = jv;
  APP.jw = jw;
  APP.jx = jx;
  APP.jy = jy;
  APP.kA = kA;
  APP.kC = kC;
  APP.kD = kD;
  APP.kE = kE;
  APP.kF = kF;
  APP.kI = kI;
  APP.kL = kL;
  APP.kM = kM;
  APP.kN = kN;
  APP.kO = kO;
  APP.kP = kP;
  APP.kR = kR;
  APP.kS = kS;
  APP.kT = kT;
  APP.k_ = k_;
  APP.kb = kb;
  APP.kg = kg;
  APP.kh = kh;
  APP.kj = kj;
  APP.kk = kk;
  APP.kv = kv;
  APP.kw = kw;
  APP.kx = kx;
  APP.ky = ky;
  APP.lA = lA;
  APP.lC = lC;
  APP.lD = lD;
  APP.lE = lE;
  APP.lF = lF;
  APP.lI = lI;
  APP.lL = lL;
  APP.lM = lM;
  APP.lN = lN;
  APP.lO = lO;
  APP.lP = lP;
  APP.lS = lS;
  APP.lT = lT;
  APP.l_ = l_;
  APP.lb = lb;
  APP.lg = lg;
  APP.lj = lj;
  APP.lk = lk;
  APP.lv = lv;
  APP.lw = lw;
  APP.lx = lx;
  APP.ly = ly;
  APP.mA = mA;
  APP.mC = mC;
  APP.mD = mD;
  APP.mE = mE;
  APP.mF = mF;
  APP.mI = mI;
  APP.mL = mL;
  APP.mM = mM;
  APP.mN = mN;
  APP.mP = mP;
  APP.mS = mS;
  APP.mT = mT;
  APP.m_ = m_;
  APP.mb = mb;
  APP.mg = mg;
  APP.mj = mj;
  APP.mv = mv;
  APP.mw = mw;
  APP.mx = mx;
  APP.my = my;
  APP.nA = nA;
  APP.nC = nC;
  APP.nD = nD;
  APP.nE = nE;
  APP.nF = nF;
  APP.nI = nI;
  APP.nL = nL;
  APP.nM = nM;
  APP.nN = nN;
  APP.nO = nO;
  APP.nP = nP;
  APP.nS = nS;
  APP.nT = nT;
  APP.n_ = n_;
  APP.nb = nb;
  APP.ng = ng;
  APP.nj = nj;
  APP.nk = nk;
  APP.nv = nv;
  APP.nw = nw;
  APP.nx = nx;
  APP.ny = ny;
  APP.oA = oA;
  APP.oC = oC;
  APP.oD = oD;
  APP.oE = oE;
  APP.oF = oF;
  APP.oI = oI;
  APP.oL = oL;
  APP.oM = oM;
  APP.oN = oN;
  APP.oO = oO;
  APP.oP = oP;
  APP.oS = oS;
  APP.oT = oT;
  APP.o_ = o_;
  APP.ob = ob;
  APP.og = og;
  APP.oj = oj;
  APP.ok = ok;
  APP.ov = ov;
  APP.ow = ow;
  APP.ox = ox;
  APP.oy = oy;
  APP.pA = pA;
  APP.pC = pC;
  APP.pD = pD;
  APP.pE = pE;
  APP.pF = pF;
  APP.pI = pI;
  APP.pL = pL;
  APP.pM = pM;
  APP.pN = pN;
  APP.pP = pP;
  APP.pS = pS;
  APP.pT = pT;
  APP.p_ = p_;
  APP.pb = pb;
  APP.pg = pg;
  APP.pj = pj;
  APP.pv = pv;
  APP.pw = pw;
  APP.px = px;
  APP.py = py;
  APP.q = q;
  APP.qA = qA;
  APP.qC = qC;
  APP.qD = qD;
  APP.qE = qE;
  APP.qF = qF;
  APP.qI = qI;
  APP.qL = qL;
  APP.qM = qM;
  APP.qN = qN;
  APP.qO = qO;
  APP.qP = qP;
  APP.qS = qS;
  APP.qT = qT;
  APP.q_ = q_;
  APP.qb = qb;
  APP.qg = qg;
  APP.qh = qh;
  APP.qj = qj;
  APP.qk = qk;
  APP.qv = qv;
  APP.qw = qw;
  APP.qx = qx;
  APP.qy = qy;
  APP.rA = rA;
  APP.rC = rC;
  APP.rD = rD;
  APP.rE = rE;
  APP.rF = rF;
  APP.rL = rL;
  APP.rM = rM;
  APP.rN = rN;
  APP.rO = rO;
  APP.rP = rP;
  APP.rS = rS;
  APP.rT = rT;
  APP.r_ = r_;
  APP.rb = rb;
  APP.rg = rg;
  APP.rj = rj;
  APP.rk = rk;
  APP.rv = rv;
  APP.rw = rw;
  APP.rx = rx;
  APP.ry = ry;
  APP.sA = sA;
  APP.sC = sC;
  APP.sD = sD;
  APP.sE = sE;
  APP.sF = sF;
  APP.sI = sI;
  APP.sL = sL;
  APP.sM = sM;
  APP.sN = sN;
  APP.sO = sO;
  APP.sP = sP;
  APP.sS = sS;
  APP.sT = sT;
  APP.s_ = s_;
  APP.sb = sb;
  APP.sg = sg;
  APP.sj = sj;
  APP.sk = sk;
  APP.sv = sv;
  APP.sw = sw;
  APP.sx = sx;
  APP.sy = sy;
  APP.tA = tA;
  APP.tC = tC;
  APP.tD = tD;
  APP.tE = tE;
  APP.tF = tF;
  APP.tI = tI;
  APP.tL = tL;
  APP.tM = tM;
  APP.tN = tN;
  APP.tO = tO;
  APP.tP = tP;
  APP.tS = tS;
  APP.tT = tT;
  APP.t_ = t_;
  APP.tb = tb;
  APP.tg = tg;
  APP.tj = tj;
  APP.tk = tk;
  APP.tv = tv;
  APP.tw = tw;
  APP.tx = tx;
  APP.ty = ty;
  APP.uA = uA;
  APP.uC = uC;
  APP.uD = uD;
  APP.uE = uE;
  APP.uF = uF;
  APP.uI = uI;
  APP.uL = uL;
  APP.uM = uM;
  APP.uN = uN;
  APP.uP = uP;
  APP.uS = uS;
  APP.uT = uT;
  APP.u_ = u_;
  APP.ub = ub;
  APP.ug = ug;
  APP.uj = uj;
  APP.uv = uv;
  APP.uw = uw;
  APP.ux = ux;
  APP.uy = uy;
  APP.vA = vA;
  APP.vC = vC;
  APP.vD = vD;
  APP.vE = vE;
  APP.vF = vF;
  APP.vI = vI;
  APP.vL = vL;
  APP.vM = vM;
  APP.vN = vN;
  APP.vO = vO;
  APP.vP = vP;
  APP.vR = vR;
  APP.vS = vS;
  APP.vT = vT;
  APP.v_ = v_;
  APP.vb = vb;
  APP.vg = vg;
  APP.vj = vj;
  APP.vk = vk;
  APP.vv = vv;
  APP.vw = vw;
  APP.vx = vx;
  APP.vy = vy;
  APP.wA = wA;
  APP.wC = wC;
  APP.wD = wD;
  APP.wE = wE;
  APP.wF = wF;
  APP.wI = wI;
  APP.wL = wL;
  APP.wM = wM;
  APP.wN = wN;
  APP.wO = wO;
  APP.wP = wP;
  APP.wR = wR;
  APP.wS = wS;
  APP.wT = wT;
  APP.w_ = w_;
  APP.wb = wb;
  APP.wg = wg;
  APP.wj = wj;
  APP.wk = wk;
  APP.wv = wv;
  APP.ww = ww;
  APP.wy = wy;
  APP.xA = xA;
  APP.xC = xC;
  APP.xD = xD;
  APP.xE = xE;
  APP.xF = xF;
  APP.xI = xI;
  APP.xL = xL;
  APP.xM = xM;
  APP.xN = xN;
  APP.xO = xO;
  APP.xP = xP;
  APP.xR = xR;
  APP.xS = xS;
  APP.xT = xT;
  APP.x_ = x_;
  APP.xb = xb;
  APP.xg = xg;
  APP.xj = xj;
  APP.xk = xk;
  APP.xv = xv;
  APP.xw = xw;
  APP.xx = xx;
  APP.xy = xy;
  APP.yA = yA;
  APP.yC = yC;
  APP.yD = yD;
  APP.yE = yE;
  APP.yF = yF;
  APP.yI = yI;
  APP.yL = yL;
  APP.yM = yM;
  APP.yN = yN;
  APP.yO = yO;
  APP.yP = yP;
  APP.yR = yR;
  APP.yS = yS;
  APP.yT = yT;
  APP.y_ = y_;
  APP.yb = yb;
  APP.yg = yg;
  APP.yj = yj;
  APP.yk = yk;
  APP.yv = yv;
  APP.yw = yw;
  APP.yx = yx;
  APP.yy = yy;
  APP.zA = zA;
  APP.zC = zC;
  APP.zD = zD;
  APP.zE = zE;
  APP.zF = zF;
  APP.zI = zI;
  APP.zL = zL;
  APP.zM = zM;
  APP.zN = zN;
  APP.zO = zO;
  APP.zP = zP;
  APP.zS = zS;
  APP.zT = zT;
  APP.zb = zb;
  APP.zg = zg;
  APP.zh = zh;
  APP.zj = zj;
  APP.zk = zk;
  APP.zv = zv;
  APP.zw = zw;
  APP.zx = zx;
  APP.zy = zy;
}
