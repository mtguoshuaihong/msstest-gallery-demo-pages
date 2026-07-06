// 图表配置与地图组件 (L62510-L74265)
export default function register_10_charts_config(APP) {
  const $ = APP.$;
  const $S = APP.$S;
  const $h = APP.$h;
  const $j = APP.$j;
  const $k = APP.$k;
  const $x = APP.$x;
  const AC = APP.AC;
  const AE = APP.AE;
  const AF = APP.AF;
  const AL = APP.AL;
  const Ak = APP.Ak;
  const Av = APP.Av;
  const Ax = APP.Ax;
  const BC = APP.BC;
  const BF = APP.BF;
  const BL = APP.BL;
  const BS = APP.BS;
  const CI = APP.CI;
  const CL = APP.CL;
  const CM = APP.CM;
  const CR = APP.CR;
  const Cg = APP.Cg;
  const DC = APP.DC;
  const DL = APP.DL;
  const EC = APP.EC;
  const EI = APP.EI;
  const ER = APP.ER;
  const Ew = APP.Ew;
  const Ey = APP.Ey;
  const FA = APP.FA;
  const FI = APP.FI;
  const FL = APP.FL;
  const FM = APP.FM;
  const FS = APP.FS;
  const FT = APP.FT;
  const Fg = APP.Fg;
  const Fv = APP.Fv;
  const G = APP.G;
  const GT = APP.GT;
  const Gk = APP.Gk;
  const Gv = APP.Gv;
  const HC = APP.HC;
  const HT = APP.HT;
  const J = APP.J;
  const JA = APP.JA;
  const JD = APP.JD;
  const JT = APP.JT;
  const Jh = APP.Jh;
  const K = APP.K;
  const K_ = APP.K_;
  const Kh = APP.Kh;
  const LC = APP.LC;
  const MD = APP.MD;
  const MF = APP.MF;
  const MM = APP.MM;
  const MS = APP.MS;
  const Mh = APP.Mh;
  const NP = APP.NP;
  const NT = APP.NT;
  const Ng = APP.Ng;
  const Nv = APP.Nv;
  const Nw = APP.Nw;
  const Ny = APP.Ny;
  const OL = APP.OL;
  const OM = APP.OM;
  const ON = APP.ON;
  const Ov = APP.Ov;
  const PA = APP.PA;
  const PE = APP.PE;
  const PI = APP.PI;
  const PL = APP.PL;
  const Pg = APP.Pg;
  const Pv = APP.Pv;
  const Q = APP.Q;
  const Qj = APP.Qj;
  const RF = APP.RF;
  const RT = APP.RT;
  const Rg = APP.Rg;
  const Rj = APP.Rj;
  const Ry = APP.Ry;
  const SC = APP.SC;
  const SR = APP.SR;
  const Sg = APP.Sg;
  const Sj = APP.Sj;
  const Sx = APP.Sx;
  const TA = APP.TA;
  const TC = APP.TC;
  const TL = APP.TL;
  const TR = APP.TR;
  const Tx = APP.Tx;
  const UC = APP.UC;
  const UF = APP.UF;
  const UM = APP.UM;
  const Uv = APP.Uv;
  const VA = APP.VA;
  const VC = APP.VC;
  const VE = APP.VE;
  const VF = APP.VF;
  const Vk = APP.Vk;
  const WC = APP.WC;
  const WF = APP.WF;
  const WM = APP.WM;
  const Wj = APP.Wj;
  const X = APP.X;
  const XA = APP.XA;
  const XM = APP.XM;
  const Xh = APP.Xh;
  const Y = APP.Y;
  const YE = APP.YE;
  const YM = APP.YM;
  const Yh = APP.Yh;
  const Yx = APP.Yx;
  const Z = APP.Z;
  const ZE = APP.ZE;
  const ZM = APP.ZM;
  const Zh = APP.Zh;
  const _ = APP._;
  const __ = APP.__;
  const _g = APP._g;
  const _k = APP._k;
  const _x = APP._x;
  const _y = APP._y;
  const a = APP.a;
  const aP = APP.aP;
  const b = APP.b;
  const bM = APP.bM;
  const bR = APP.bR;
  const b_ = APP.b_;
  const by = APP.by;
  const c = APP.c;
  const cI = APP.cI;
  const cT = APP.cT;
  const cg = APP.cg;
  const cx = APP.cx;
  const cy = APP.cy;
  const d = APP.d;
  const dD = APP.dD;
  const dN = APP.dN;
  const d_ = APP.d_;
  const dj = APP.dj;
  const dw = APP.dw;
  const dx = APP.dx;
  const dy = APP.dy;
  const e = APP.e;
  const eA = APP.eA;
  const eE = APP.eE;
  const eL = APP.eL;
  const f = APP.f;
  const fI = APP.fI;
  const fL = APP.fL;
  const fS = APP.fS;
  const f_ = APP.f_;
  const fy = APP.fy;
  const g = APP.g;
  const gE = APP.gE;
  const gI = APP.gI;
  const gL = APP.gL;
  const g_ = APP.g_;
  const h = APP.h;
  const hL = APP.hL;
  const hN = APP.hN;
  const h_ = APP.h_;
  const hb = APP.hb;
  const hg = APP.hg;
  const i = APP.i;
  const iM = APP.iM;
  const iN = APP.iN;
  const ig = APP.ig;
  const jC = APP.jC;
  const jg = APP.jg;
  const jk = APP.jk;
  const kC = APP.kC;
  const kF = APP.kF;
  const kN = APP.kN;
  const kR = APP.kR;
  const kj = APP.kj;
  const kk = APP.kk;
  const kw = APP.kw;
  const l = APP.l;
  const lD = APP.lD;
  const lE = APP.lE;
  const lN = APP.lN;
  const m = APP.m;
  const mN = APP.mN;
  const m_ = APP.m_;
  const mg = APP.mg;
  const n = APP.n;
  const nD = APP.nD;
  const ng = APP.ng;
  const nj = APP.nj;
  const o = APP.o;
  const oL = APP.oL;
  const oN = APP.oN;
  const oT = APP.oT;
  const og = APP.og;
  const p = APP.p;
  const pI = APP.pI;
  const pL = APP.pL;
  const pN = APP.pN;
  const p_ = APP.p_;
  const pb = APP.pb;
  const pg = APP.pg;
  const px = APP.px;
  const q = APP.q;
  const qA = APP.qA;
  const qT = APP.qT;
  const qh = APP.qh;
  const qx = APP.qx;
  const r = APP.r;
  const rC = APP.rC;
  const rT = APP.rT;
  const rg = APP.rg;
  const rx = APP.rx;
  const ry = APP.ry;
  const s = APP.s;
  const sA = APP.sA;
  const sS = APP.sS;
  const sg = APP.sg;
  const sw = APP.sw;
  const t = APP.t;
  const tL = APP.tL;
  const tg = APP.tg;
  const tw = APP.tw;
  const u = APP.u;
  const uD = APP.uD;
  const uE = APP.uE;
  const uN = APP.uN;
  const uT = APP.uT;
  const ug = APP.ug;
  const uw = APP.uw;
  const v = APP.v;
  const vL = APP.vL;
  const vR = APP.vR;
  const v_ = APP.v_;
  const vg = APP.vg;
  const wN = APP.wN;
  const wR = APP.wR;
  const wk = APP.wk;
  const wv = APP.wv;
  const xA = APP.xA;
  const xC = APP.xC;
  const xL = APP.xL;
  const xM = APP.xM;
  const xR = APP.xR;
  const xv = APP.xv;
  const y = APP.y;
  const yM = APP.yM;
  const yR = APP.yR;
  const y_ = APP.y_;
  const yg = APP.yg;
  const zA = APP.zA;
  const zC = APP.zC;
  const zS = APP.zS;
  const zb = APP.zb;
  function jR(e) {
    return ER[kC(e, kR)];
  }
  function MR(e, t) {
    wR[e] = t;
  }
  function NR(e) {
    if (Zh(SR, e) < 0) {
      SR.push(e);
    }
  }
  function PR(e, t) {
    UR(xR, e, t, CL);
  }
  function FR(e) {
    LR(`afterinit`, e);
  }
  function IR(e) {
    LR(`afterupdate`, e);
  }
  function LR(e, t) {
    pL.on(e, t);
  }
  function RR(e, t, n) {
    var r;
    var i;
    var a;
    var o;
    var s;
    if (cg(t)) {
      n = t;
      t = ``;
    }
    if (X(e)) {
      r = e.type;
      i = e.event;
      o = e.update;
      s = e.publishNonRefinedEvent;
      n ||= e.action;
      a = e.refineEvent;
    } else {
      r = e;
      i = t;
    }
    function c(e) {
      return e.toLowerCase();
    }
    i = c(i || r);
    var l = a ? c(r) : i;
    if (!vR[r]) {
      Sg(BL.test(r) && BL.test(i));
      if (a) {
        Sg(i !== r);
      }
      vR[r] = {
        actionType: r,
        refinedEventType: i,
        nonRefinedEventType: l,
        update: o,
        action: n,
        refineEvent: a
      };
      bR[i] = 1;
      if (a && s) {
        bR[l] = 1;
      }
      yR[l] = r;
    }
  }
  function zR(e, t) {
    wk.register(e, t);
  }
  function BR(e, t) {
    UR(CR, e, t, TL, `layout`);
  }
  function VR(e, t) {
    UR(CR, e, t, OL, `visual`);
  }
  var HR = [];
  function UR(e, t, n, r, i) {
    if (cg(t) || X(t)) {
      n = t;
      t = r;
    }
    if (!(Zh(HR, n) >= 0)) {
      HR.push(n);
      var a = WF.wrapStageHandler(n, i);
      a.__prio = t;
      a.__raw = n;
      e.push(a);
    }
  }
  function WR(e, t) {
    TR[e] = t;
  }
  function GR(e, t, n) {
    var r = gL(`registerMap`);
    if (r) {
      r(e, t, n);
    }
  }
  var KR = Sj;
  VR(DL, RF);
  VR(AL, BF);
  VR(AL, VF);
  VR(DL, fI);
  VR(AL, pI);
  VR(PL, fL);
  NR(kF);
  PR(xL, AF);
  WR(`default`, UF);
  RR({
    type: zC,
    event: zC,
    update: zC
  }, Fg);
  RR({
    type: BC,
    event: BC,
    update: BC
  }, Fg);
  RR({
    type: VC,
    event: WC,
    update: VC,
    action: Fg,
    refineEvent: qR,
    publishNonRefinedEvent: true
  });
  RR({
    type: HC,
    event: WC,
    update: HC,
    action: Fg,
    refineEvent: qR,
    publishNonRefinedEvent: true
  });
  RR({
    type: UC,
    event: WC,
    update: UC,
    action: Fg,
    refineEvent: qR,
    publishNonRefinedEvent: true
  });
  function qR(e, t, n, r) {
    return {
      eventContent: {
        selected: Ew(n),
        isFromClick: t.isFromClick || false
      }
    };
  }
  MR(`default`, {});
  MR(`dark`, cI);
  var JR = [];
  var YR = {
    registerPreprocessor: NR,
    registerProcessor: PR,
    registerPostInit: FR,
    registerPostUpdate: IR,
    registerUpdateLifecycle: LR,
    registerAction: RR,
    registerCoordinateSystem: zR,
    registerLayout: BR,
    registerVisual: VR,
    registerTransform: KR,
    registerLoading: WR,
    registerMap: GR,
    registerImpl: hL,
    PRIORITY: FL,
    ComponentModel: nj,
    ComponentView: MF,
    SeriesModel: iM,
    ChartView: FM,
    registerComponentModel: function (e) {
      nj.registerClass(e);
    },
    registerComponentView: function (e) {
      MF.registerClass(e);
    },
    registerSeriesModel: function (e) {
      iM.registerClass(e);
    },
    registerChartView: function (e) {
      FM.registerClass(e);
    },
    registerCustomSeries: function (e, t) {
      vL(e, t);
    },
    registerSubTypeDefaulter: function (e, t) {
      nj.registerSubTypeDefaulter(e, t);
    },
    registerPainter: function (e, t) {
      NP(e, t);
    }
  };
  function XR(e) {
    if (J(e)) {
      q(e, function (e) {
        XR(e);
      });
      return;
    }
    if (!(Zh(JR, e) >= 0)) {
      JR.push(e);
      if (cg(e)) {
        e = {
          install: e
        };
      }
      e.install(YR);
    }
  }
  var ZR = null;
  function QR() {
    return ZR;
  }
  function $R(e, t) {
    if (e.type === `category`) {
      return e.scale.getLabel(t);
    } else {
      return t.value;
    }
  }
  function ez(e) {
    return e.get(`interval`) ?? `auto`;
  }
  function tz(e) {
    return e.type === `category` && ez(e.getLabelModel()) === 0;
  }
  function nz(e) {
    return e === `middle` || e === `center`;
  }
  SC();
  SC();
  var rz = {
    estimate: 1,
    determine: 2
  };
  function iz(e) {
    return {
      out: {
        noPxChangeTryDetermine: []
      },
      kind: e
    };
  }
  var az = `expandAxisBreak`;
  var oz = Math.PI;
  var sz = [[1, 2, 1, 2], [5, 3, 5, 3], [8, 3, 8, 3]];
  var cz = [[0, 1, 0, 1], [0, 3, 0, 3], [0, 3, 0, 3]];
  var lz = SC();
  var uz = SC();
  var dz = function () {
    function e(e) {
      this.recordMap = {};
      this.resolveAxisNameOverlap = e;
    }
    e.prototype.ensureRecord = function (e) {
      var t = e.axis.dim;
      var n = e.componentIndex;
      var r = this.recordMap;
      var i = r[t] ||= [];
      return i[n] ||= {
        ready: {}
      };
    };
    return e;
  }();
  function fz(e, t, n, r) {
    var i = n.axis;
    var a = t.ensureRecord(n);
    var o = [];
    var s;
    var c = Iz(e.axisName) && nz(e.nameLocation);
    q(r, function (e) {
      var t = oN(e);
      if (!!t && !t.label.ignore) {
        o.push(t);
        var n = a.transGroup;
        if (c) {
          if (n.transform) {
            v_(pz, n.transform);
          } else {
            f_(pz);
          }
          if (t.transform) {
            m_(pz, pz, t.transform);
          }
          Q.copy(mz, t.localRect);
          mz.applyTransform(pz);
          if (s) {
            s.union(mz);
          } else {
            Q.copy(s = new Q(0, 0, 0, 0), mz);
          }
        }
      }
    });
    var l = Math.abs(a.dirVec.x) > 0.1 ? `x` : `y`;
    var u = a.transGroup[l];
    o.sort(function (e, t) {
      return Math.abs(e.label[l] - u) - Math.abs(t.label[l] - u);
    });
    if (c && s) {
      var d = i.getExtent();
      var f = Math.min(d[0], d[1]);
      var p = Math.max(d[0], d[1]) - f;
      s.union(new Q(f, 0, p, 1));
    }
    a.stOccupiedRect = s;
    a.labelInfoList = o;
  }
  var pz = d_();
  var mz = new Q(0, 0, 0, 0);
  function hz(e, t, n, r, i, a) {
    if (nz(e.nameLocation)) {
      var o = a.stOccupiedRect;
      if (o) {
        gz(lN({}, o, a.transGroup.transform), r, i);
      }
    } else {
      _z(a.labelInfoList, a.dirVec, r, i);
    }
  }
  function gz(e, t, n) {
    var r = new b_();
    if (mN(e, t, r, {
      direction: Math.atan2(n.y, n.x),
      bidirectional: false,
      touchThreshold: 0.05
    })) {
      uN(t, r);
    }
  }
  function _z(e, t, n, r) {
    var i = b_.dot(r, t) >= 0;
    for (var a = 0, o = e.length; a < o; a++) {
      var s = e[i ? a : o - 1 - a];
      if (!s.label.ignore) {
        gz(s, n, r);
      }
    }
  }
  var vz = function () {
    function e(e, t, n, r) {
      this.group = new oT();
      this._axisModel = e;
      this._api = t;
      this._local = {};
      this._shared = r || new dz(hz);
      this._resetCfgDetermined(n);
    }
    e.prototype.updateCfg = function (e) {
      var t = this._cfg.raw;
      t.position = e.position;
      t.labelOffset = e.labelOffset;
      this._resetCfgDetermined(t);
    };
    e.prototype.__getRawCfg = function () {
      return this._cfg.raw;
    };
    e.prototype._resetCfgDetermined = function (e) {
      var t = this._axisModel;
      var n = t.getDefaultOption ? t.getDefaultOption() : {};
      var r = vg(e.axisName, t.get(`name`));
      var i = t.get(`nameMoveOverlap`);
      if (i == null || i === `auto`) {
        i = vg(e.defaultNameMoveOverlap, true);
      }
      var a = {
        raw: e,
        position: e.position,
        rotation: e.rotation,
        nameDirection: vg(e.nameDirection, 1),
        tickDirection: vg(e.tickDirection, 1),
        labelDirection: vg(e.labelDirection, 1),
        labelOffset: vg(e.labelOffset, 0),
        silent: vg(e.silent, true),
        axisName: r,
        nameLocation: yg(t.get(`nameLocation`), n.nameLocation, `end`),
        shouldNameMoveOverlap: Iz(r) && i,
        optionHideOverlap: t.get([`axisLabel`, `hideOverlap`]),
        showMinorTicks: t.get([`minorTick`, `show`])
      };
      this._cfg = a;
      var o = new oT({
        x: a.position[0],
        y: a.position[1],
        rotation: a.rotation
      });
      o.updateTransform();
      this._transformGroup = o;
      var s = this._shared.ensureRecord(t);
      s.transGroup = this._transformGroup;
      s.dirVec = new b_(Math.cos(-a.rotation), Math.sin(-a.rotation));
    };
    e.prototype.build = function (e, t) {
      var n = this;
      e ||= {
        axisLine: true,
        axisTickLabelEstimate: false,
        axisTickLabelDetermine: true,
        axisName: true
      };
      q(yz, function (r) {
        if (e[r]) {
          bz[r](n._cfg, n._local, n._shared, n._axisModel, n.group, n._transformGroup, n._api, t || {});
        }
      });
      return this;
    };
    e.innerTextLayout = function (e, t, n) {
      var r = zS(t - e);
      var i;
      var a;
      if (BS(r)) {
        a = n > 0 ? `top` : `bottom`;
        i = `center`;
      } else if (BS(r - oz)) {
        a = n > 0 ? `bottom` : `top`;
        i = `center`;
      } else {
        a = `middle`;
        i = r > 0 && r < oz ? n > 0 ? `right` : `left` : n > 0 ? `left` : `right`;
      }
      return {
        rotation: r,
        textAlign: i,
        textVerticalAlign: a
      };
    };
    e.makeAxisEventDataBase = function (e) {
      var t = {
        componentType: e.mainType,
        componentIndex: e.componentIndex
      };
      t[`${e.mainType}Index`] = e.componentIndex;
      return t;
    };
    e.isLabelSilent = function (e) {
      var t = e.get(`tooltip`);
      return e.get(`silent`) || !e.get(`triggerEvent`) && (!t || !t.show);
    };
    return e;
  }();
  var yz = [`axisLine`, `axisTickLabelEstimate`, `axisTickLabelDetermine`, `axisName`];
  var bz = {
    axisLine: function (e, t, n, r, i, a, o) {
      var s = r.get([`axisLine`, `show`]);
      if (s === `auto`) {
        s = true;
        if (e.raw.axisLineAutoShow != null) {
          s = !!e.raw.axisLineAutoShow;
        }
      }
      if (s) {
        var c = r.axis.getExtent();
        var l = a.transform;
        var u = [c[0], 0];
        var d = [c[1], 0];
        var f = u[0] > d[0];
        if (l) {
          Nv(u, u, l);
          Nv(d, d, l);
        }
        var p = K({
          lineCap: `round`
        }, r.getModel([`axisLine`, `lineStyle`]).getLineStyle());
        var m = {
          strokeContainThreshold: e.raw.strokeContainThreshold || 5,
          silent: true,
          z2: 1,
          style: p
        };
        if (r.get([`axisLine`, `breakLine`]) && r.axis.scale.hasBreaks()) {
          QR().buildAxisBreakLine(r, i, a, m);
        } else {
          var h = new RT(K({
            shape: {
              x1: u[0],
              y1: u[1],
              x2: d[0],
              y2: d[1]
            }
          }, m));
          AE(h.shape, h.style.lineWidth);
          h.anid = `line`;
          i.add(h);
        }
        var g = r.get([`axisLine`, `symbol`]);
        if (g != null) {
          var _ = r.get([`axisLine`, `symbolSize`]);
          if (Y(g)) {
            g = [g, g];
          }
          if (Y(_) || ug(_)) {
            _ = [_, _];
          }
          var v = xM(r.get([`axisLine`, `symbolOffset`]) || 0, _);
          var y = _[0];
          var b = _[1];
          q([{
            rotate: e.rotation + Math.PI / 2,
            offset: v[0],
            r: 0
          }, {
            rotate: e.rotation - Math.PI / 2,
            offset: v[1],
            r: Math.sqrt((u[0] - d[0]) * (u[0] - d[0]) + (u[1] - d[1]) * (u[1] - d[1]))
          }], function (t, n) {
            if (g[n] !== `none` && g[n] != null) {
              var r = yM(g[n], -y / 2, -b / 2, y, b, p.stroke, true);
              var a = t.r + t.offset;
              var o = f ? d : u;
              r.attr({
                rotation: t.rotate,
                x: o[0] + a * Math.cos(e.rotation),
                y: o[1] - a * Math.sin(e.rotation),
                silent: true,
                z2: 11
              });
              i.add(r);
            }
          });
        }
      }
    },
    axisTickLabelEstimate: function (e, t, n, r, i, a, o, s) {
      if (kz(t, i, s)) {
        xz(e, t, n, r, i, a, o, rz.estimate);
      }
    },
    axisTickLabelDetermine: function (e, t, n, r, i, a, o, s) {
      if (kz(t, i, s)) {
        xz(e, t, n, r, i, a, o, rz.determine);
      }
      var c = Dz(e, i, a, r);
      wz(e, t.labelLayoutList, c);
      Oz(e, i, a, r, e.tickDirection);
    },
    axisName: function (e, t, n, r, i, a, o, s) {
      var c = n.ensureRecord(r);
      t.nameEl &&= (i.remove(t.nameEl), c.nameLayout = c.nameLocation = null);
      var l = e.axisName;
      if (Iz(l)) {
        var u = e.nameLocation;
        var d = e.nameDirection;
        var f = r.getModel(`nameTextStyle`);
        var p = r.get(`nameGap`) || 0;
        var m = r.axis.getExtent();
        var h = r.axis.inverse ? -1 : 1;
        var g = new b_(0, 0);
        var _ = new b_(0, 0);
        if (u === `start`) {
          g.x = m[0] - h * p;
          _.x = -h;
        } else if (u === `end`) {
          g.x = m[1] + h * p;
          _.x = h;
        } else {
          g.x = (m[0] + m[1]) / 2;
          g.y = e.labelOffset + d * p;
          _.y = d;
        }
        var v = d_();
        _.transform(g_(v, v, e.rotation));
        var y = r.get(`nameRotate`);
        if (y != null) {
          y = y * oz / 180;
        }
        var b;
        var x;
        if (nz(u)) {
          b = vz.innerTextLayout(e.rotation, y ?? e.rotation, d);
        } else {
          b = Sz(e.rotation, u, y || 0, m);
          x = e.raw.axisNameAvailableWidth;
          if (x != null) {
            x = Math.abs(x / Math.sin(b.rotation));
            if (!isFinite(x)) {
              x = null;
            }
          }
        }
        var S = f.getFont();
        var C = r.get(`nameTruncate`, true) || {};
        var w = C.ellipsis;
        var T = _g(e.raw.nameTruncateMaxWidth, C.maxWidth, x);
        var E = s.nameMarginLevel || 0;
        var D = new fS({
          x: g.x,
          y: g.y,
          rotation: b.rotation,
          silent: vz.isLabelSilent(r),
          style: dD(f, {
            text: l,
            font: S,
            overflow: `truncate`,
            width: T,
            ellipsis: w,
            fill: f.getTextColor() || r.get([`axisLine`, `lineStyle`, `color`]),
            align: f.get(`align`) || b.textAlign,
            verticalAlign: f.get(`verticalAlign`) || b.textVerticalAlign
          }),
          z2: 1
        });
        YE({
          el: D,
          componentModel: r,
          itemName: l
        });
        D.__fullText = l;
        D.anid = `name`;
        if (r.get(`triggerEvent`)) {
          var O = vz.makeAxisEventDataBase(r);
          O.targetType = `axisName`;
          O.name = l;
          jC(D).eventData = O;
        }
        a.add(D);
        D.updateTransform();
        t.nameEl = D;
        var k = c.nameLayout = oN({
          label: D,
          priority: D.z2,
          defaultAttr: {
            ignore: D.ignore
          },
          marginDefault: nz(u) ? sz[E] : cz[E]
        });
        c.nameLocation = u;
        i.add(D);
        D.decomposeTransform();
        if (e.shouldNameMoveOverlap && k) {
          var A = n.ensureRecord(r);
          n.resolveAxisNameOverlap(e, n, r, k, _, A);
        }
      }
    }
  };
  function xz(e, t, n, r, i, a, o, s) {
    if (!jz(t)) {
      Az(e, t, i, s, r, o);
    }
    var c = t.labelLayoutList;
    Nz(e, r, c, a);
    Rz(r, e.rotation, c);
    var l = e.optionHideOverlap;
    Cz(r, c, l);
    if (l) {
      pN(rg(c, function (e) {
        return e && !e.label.ignore;
      }));
    }
    fz(e, n, r, c);
  }
  function Sz(e, t, n, r) {
    var i = zS(n - e);
    var a;
    var o;
    var s = r[0] > r[1];
    var c = t === `start` && !s || t !== `start` && s;
    if (BS(i - oz / 2)) {
      o = c ? `bottom` : `top`;
      a = `center`;
    } else if (BS(i - oz * 1.5)) {
      o = c ? `top` : `bottom`;
      a = `center`;
    } else {
      o = `middle`;
      a = i < oz * 1.5 && i > oz / 2 ? c ? `left` : `right` : c ? `right` : `left`;
    }
    return {
      rotation: i,
      textAlign: a,
      textVerticalAlign: o
    };
  }
  function Cz(e, t, n) {
    if (tz(e.axis)) {
      return;
    }
    function r(e, r, i) {
      var a = oN(t[r]);
      var o = oN(t[i]);
      if (!!a && !!o) {
        if (e === false || a.suggestIgnore) {
          Tz(a.label);
          return;
        }
        if (o.suggestIgnore) {
          Tz(o.label);
          return;
        }
        var s = 0.1;
        if (!n) {
          var c = [0, 0, 0, 0];
          a = dN({
            marginForce: c
          }, a);
          o = dN({
            marginForce: c
          }, o);
        }
        if (mN(a, o, null, {
          touchThreshold: s
        })) {
          Tz(e ? o.label : a.label);
        }
      }
    }
    var i = e.get([`axisLabel`, `showMinLabel`]);
    var a = e.get([`axisLabel`, `showMaxLabel`]);
    var o = t.length;
    r(i, 0, 1);
    r(a, o - 1, o - 2);
  }
  function wz(e, t, n) {
    if (!e.showMinorTicks) {
      q(t, function (e) {
        if (e && e.label.ignore) {
          for (var t = 0; t < n.length; t++) {
            var r = n[t];
            var i = uz(r);
            var a = lz(e.label);
            if (i.tickValue != null && !i.onBand && i.tickValue === a.tickValue) {
              Tz(r);
              return;
            }
          }
        }
      });
    }
  }
  function Tz(e) {
    if (e) {
      e.ignore = true;
    }
  }
  function Ez(e, t, n, r, i) {
    var a = [];
    var o = [];
    var s = [];
    for (var c = 0; c < e.length; c++) {
      var l = e[c].coord;
      o[0] = l;
      o[1] = 0;
      s[0] = l;
      s[1] = n;
      if (t) {
        Nv(o, o, t);
        Nv(s, s, t);
      }
      var u = new RT({
        shape: {
          x1: o[0],
          y1: o[1],
          x2: s[0],
          y2: s[1]
        },
        style: r,
        z2: 2,
        autoBatch: true,
        silent: true
      });
      AE(u.shape, u.style.lineWidth);
      u.anid = `${i}_${e[c].tickValue}`;
      a.push(u);
      var d = uz(u);
      d.onBand = !!e[c].onBand;
      d.tickValue = e[c].tickValue;
    }
    return a;
  }
  function Dz(e, t, n, r) {
    var i = r.axis;
    var a = r.getModel(`axisTick`);
    var o = a.get(`show`);
    if (o === `auto`) {
      o = true;
      if (e.raw.axisTickAutoShow != null) {
        o = !!e.raw.axisTickAutoShow;
      }
    }
    if (!o || i.scale.isBlank()) {
      return [];
    }
    var s = a.getModel(`lineStyle`);
    var c = e.tickDirection * a.get(`length`);
    for (var l = Ez(i.getTicksCoords(), n.transform, c, Xh(s.getLineStyle(), {
        stroke: r.get([`axisLine`, `lineStyle`, `color`])
      }), `ticks`), u = 0; u < l.length; u++) {
      t.add(l[u]);
    }
    return l;
  }
  function Oz(e, t, n, r, i) {
    var a = r.axis;
    var o = r.getModel(`minorTick`);
    if (!!e.showMinorTicks && !a.scale.isBlank()) {
      var s = a.getMinorTicksCoords();
      if (s.length) {
        var c = o.getModel(`lineStyle`);
        var l = i * o.get(`length`);
        var u = Xh(c.getLineStyle(), Xh(r.getModel(`axisTick`).getLineStyle(), {
          stroke: r.get([`axisLine`, `lineStyle`, `color`])
        }));
        for (var d = 0; d < s.length; d++) {
          for (var f = Ez(s[d], n.transform, l, u, `minorticks_${d}`), p = 0; p < f.length; p++) {
            t.add(f[p]);
          }
        }
      }
    }
  }
  function kz(e, t, n) {
    if (jz(e)) {
      var r = e.axisLabelsCreationContext.out.noPxChangeTryDetermine;
      if (n.noPxChange) {
        var i = true;
        for (var a = 0; a < r.length; a++) {
          i &&= r[a]();
        }
        if (i) {
          return false;
        }
      }
      if (r.length) {
        t.remove(e.labelGroup);
        Mz(e, null, null, null);
      }
    }
    return true;
  }
  function Az(e, t, n, r, i, a) {
    var o = i.axis;
    var s = _g(e.raw.axisLabelShow, i.get([`axisLabel`, `show`]));
    var c = new oT();
    n.add(c);
    var l = iz(r);
    if (!s || o.scale.isBlank()) {
      Mz(t, [], c, l);
      return;
    }
    var u = i.getModel(`axisLabel`);
    var d = o.getViewLabels(l);
    var f = (_g(e.raw.labelRotate, u.get(`rotate`)) || 0) * oz / 180;
    var p = vz.innerTextLayout(e.rotation, f, e.labelDirection);
    var m = i.getCategories && i.getCategories(true);
    var h = [];
    var g = i.get(`triggerEvent`);
    var _ = Infinity;
    var v = -Infinity;
    q(d, function (e, t) {
      var n = o.scale.type === `ordinal` ? o.scale.getRawOrdinalNumber(e.tickValue) : e.tickValue;
      var r = e.formattedLabel;
      var s = e.rawLabel;
      var l = u;
      if (m && m[n]) {
        var f = m[n];
        if (X(f) && f.textStyle) {
          l = new MD(f.textStyle, u, i.ecModel);
        }
      }
      var y = l.getTextColor() || i.get([`axisLine`, `lineStyle`, `color`]);
      var b = l.getShallow(`align`, true) || p.textAlign;
      var x = vg(l.getShallow(`alignMinLabel`, true), b);
      var S = vg(l.getShallow(`alignMaxLabel`, true), b);
      var C = l.getShallow(`verticalAlign`, true) || l.getShallow(`baseline`, true) || p.textVerticalAlign;
      var w = vg(l.getShallow(`verticalAlignMinLabel`, true), C);
      var T = vg(l.getShallow(`verticalAlignMaxLabel`, true), C);
      var E = 10 + (e.time?.level || 0);
      _ = Math.min(_, E);
      v = Math.max(v, E);
      var D = new fS({
        x: 0,
        y: 0,
        rotation: 0,
        silent: vz.isLabelSilent(i),
        z2: E,
        style: dD(l, {
          text: r,
          align: t === 0 ? x : t === d.length - 1 ? S : b,
          verticalAlign: t === 0 ? w : t === d.length - 1 ? T : C,
          fill: cg(y) ? y(o.type === `category` ? s : o.type === `value` ? `${n}` : n, t) : y
        })
      });
      D.anid = `label_${n}`;
      var O = lz(D);
      O.break = e.break;
      O.tickValue = n;
      O.layoutRotation = p.rotation;
      YE({
        el: D,
        componentModel: i,
        itemName: r,
        formatterParamsExtra: {
          isTruncated: function () {
            return D.isTruncated;
          },
          value: s,
          tickIndex: t
        }
      });
      if (g) {
        var k = vz.makeAxisEventDataBase(i);
        k.targetType = `axisLabel`;
        k.value = s;
        k.tickIndex = t;
        if (e.break) {
          k.break = {
            start: e.break.parsedBreak.vmin,
            end: e.break.parsedBreak.vmax
          };
        }
        if (o.type === `category`) {
          k.dataIndex = n;
        }
        jC(D).eventData = k;
        if (e.break) {
          Lz(i, a, D, e.break);
        }
      }
      h.push(D);
      c.add(D);
    });
    Mz(t, tg(h, function (e) {
      return {
        label: e,
        priority: lz(e).break ? e.z2 + (v - _ + 1) : e.z2,
        defaultAttr: {
          ignore: e.ignore
        }
      };
    }), c, l);
  }
  function jz(e) {
    return !!e.labelLayoutList;
  }
  function Mz(e, t, n, r) {
    e.labelLayoutList = t;
    e.labelGroup = n;
    e.axisLabelsCreationContext = r;
  }
  function Nz(e, t, n, r) {
    var i = t.get([`axisLabel`, `margin`]);
    q(n, function (n, a) {
      var o = oN(n);
      if (o) {
        var s = o.label;
        var c = lz(s);
        o.suggestIgnore = s.ignore;
        s.ignore = false;
        Gv(Pz, Fz);
        Pz.x = t.axis.dataToCoord(c.tickValue);
        Pz.y = e.labelOffset + e.labelDirection * i;
        Pz.rotation = c.layoutRotation;
        r.add(Pz);
        Pz.updateTransform();
        r.remove(Pz);
        Pz.decomposeTransform();
        Gv(s, Pz);
        s.markRedraw();
        iN(o, true);
        oN(o);
      }
    });
  }
  var Pz = new sS();
  var Fz = new sS();
  function Iz(e) {
    return !!e;
  }
  function Lz(e, t, n, r) {
    n.on(`click`, function (n) {
      var i = {
        type: az,
        breaks: [{
          start: r.parsedBreak.breakOption.start,
          end: r.parsedBreak.breakOption.end
        }]
      };
      i[`${e.axis.dim}AxisIndex`] = e.componentIndex;
      t.dispatchAction(i);
    });
  }
  function Rz(e, t, n) {
    var r = xA();
    if (r) {
      var i = r.retrieveAxisBreakPairs(n, function (e) {
        return e && lz(e.label).break;
      }, true);
      var a = e.get([`breakLabelLayout`, `moveOverlap`], true);
      if (a === true || a === `auto`) {
        q(i, function (r) {
          QR().adjustBreakLabelPair(e.axis.inverse, t, [oN(n[r[0]]), oN(n[r[1]])]);
        });
      }
    }
  }
  function zz(e, t, n) {
    n ||= {};
    var r = t.axis;
    var i = {};
    var a = r.getAxesOnZeroOf()[0];
    var o = r.position;
    var s = a ? `onZero` : o;
    var c = r.dim;
    var l = [e.x, e.x + e.width, e.y, e.y + e.height];
    var u = {
      left: 0,
      right: 1,
      top: 0,
      bottom: 1,
      onZero: 2
    };
    var d = t.get(`offset`) || 0;
    var f = c === `x` ? [l[2] - d, l[3] + d] : [l[0] - d, l[1] + d];
    if (a) {
      var p = a.toGlobalCoord(a.dataToCoord(0));
      f[u.onZero] = Math.max(Math.min(p, f[1]), f[0]);
    }
    i.position = [c === `y` ? f[u[s]] : l[0], c === `x` ? f[u[s]] : l[3]];
    i.rotation = Math.PI / 2 * (c === `x` ? 0 : 1);
    i.labelDirection = i.tickDirection = i.nameDirection = {
      top: -1,
      bottom: 1,
      left: -1,
      right: 1
    }[o];
    i.labelOffset = a ? f[u[o]] - f[u.onZero] : 0;
    if (t.get([`axisTick`, `inside`])) {
      i.tickDirection = -i.tickDirection;
    }
    if (_g(n.labelInside, t.get([`axisLabel`, `inside`]))) {
      i.labelDirection = -i.labelDirection;
    }
    var m = t.get([`axisLabel`, `rotate`]);
    i.labelRotate = s === `top` ? -m : m;
    i.z2 = 1;
    return i;
  }
  function Bz(e, t) {
    var n = {
      axesInfo: {},
      seriesInvolved: false,
      coordSysAxesInfo: {},
      coordSysMap: {}
    };
    Vz(n, e, t);
    if (n.seriesInvolved) {
      Uz(n, e);
    }
    return n;
  }
  function Vz(e, t, n) {
    var r = t.getComponent(`tooltip`);
    var i = t.getComponent(`axisPointer`);
    var a = i.get(`link`, true) || [];
    var o = [];
    q(n.getCoordinateSystems(), function (n) {
      if (!n.axisPointerEnabled) {
        return;
      }
      var s = Xz(n.model);
      var c = e.coordSysAxesInfo[s] = {};
      e.coordSysMap[s] = n;
      var l = n.model.getModel(`tooltip`, r);
      q(n.getAxes(), sg(p, false, null));
      if (n.getTooltipAxes && r && l.get(`show`)) {
        var u = l.get(`trigger`) === `axis`;
        var d = l.get([`axisPointer`, `type`]) === `cross`;
        var f = n.getTooltipAxes(l.get([`axisPointer`, `axis`]));
        if (u || d) {
          q(f.baseAxes, sg(p, d ? `cross` : true, u));
        }
        if (d) {
          q(f.otherAxes, sg(p, `cross`, false));
        }
      }
      function p(r, s, u) {
        var d = u.model.getModel(`axisPointer`, i);
        var f = d.get(`show`);
        if (!!f && (f !== `auto` || !!r || !!Yz(d))) {
          s ??= d.get(`triggerTooltip`);
          d = r ? Hz(u, l, i, t, r, s) : d;
          var p = d.get(`snap`);
          var m = d.get(`triggerEmphasis`);
          var h = Xz(u.model);
          var g = s || p || u.type === `category`;
          var _ = e.axesInfo[h] = {
            key: h,
            axis: u,
            coordSys: n,
            axisPointerModel: d,
            triggerTooltip: s,
            triggerEmphasis: m,
            involveSeries: g,
            snap: p,
            useHandle: Yz(d),
            seriesModels: [],
            linkGroup: null
          };
          c[h] = _;
          e.seriesInvolved = e.seriesInvolved || g;
          var v = Wz(a, u);
          if (v != null) {
            var y = o[v] ||= {
              axesInfo: {}
            };
            y.axesInfo[h] = _;
            y.mapper = a[v].mapper;
            _.linkGroup = y;
          }
        }
      }
    });
  }
  function Hz(e, t, n, r, i, a) {
    var o = t.getModel(`axisPointer`);
    var s = [`type`, `snap`, `lineStyle`, `shadowStyle`, `label`, `animation`, `animationDurationUpdate`, `animationEasingUpdate`, `z`];
    var c = {};
    q(s, function (e) {
      c[e] = qh(o.get(e));
    });
    c.snap = e.type !== `category` && !!a;
    if (o.get(`type`) === `cross`) {
      c.type = `line`;
    }
    var l = c.label ||= {};
    l.show ??= false;
    if (i === `cross` && (l.show = o.get([`label`, `show`]) ?? true, !a)) {
      var u = c.lineStyle = o.get(`crossStyle`);
      if (u) {
        Xh(l, u.textStyle);
      }
    }
    return e.model.getModel(`axisPointer`, new MD(c, n, r));
  }
  function Uz(e, t) {
    t.eachSeries(function (t) {
      var n = t.coordinateSystem;
      var r = t.get([`tooltip`, `trigger`], true);
      var i = t.get([`tooltip`, `show`], true);
      if (!!n && !!n.model && r !== `none` && r !== false && r !== `item` && i !== false && t.get([`axisPointer`, `show`], true) !== false) {
        q(e.coordSysAxesInfo[Xz(n.model)], function (e) {
          var r = e.axis;
          if (n.getAxis(r.dim) === r) {
            e.seriesModels.push(t);
            e.seriesDataCount ??= 0;
            e.seriesDataCount += t.getData().count();
          }
        });
      }
    });
  }
  function Wz(e, t) {
    var n = t.model;
    var r = t.dim;
    for (var i = 0; i < e.length; i++) {
      var a = e[i] || {};
      if (Gz(a[`${r}AxisId`], n.id) || Gz(a[`${r}AxisIndex`], n.componentIndex) || Gz(a[`${r}AxisName`], n.name)) {
        return i;
      }
    }
  }
  function Gz(e, t) {
    return e === `all` || J(e) && Zh(e, t) >= 0 || e === t;
  }
  function Kz(e) {
    var t = qz(e);
    if (t) {
      var n = t.axisPointerModel;
      var r = t.axis.scale;
      var i = n.option;
      var a = n.get(`status`);
      var o = n.get(`value`);
      if (o != null) {
        o = r.parse(o);
      }
      var s = Yz(n);
      a ?? (i.status = s ? `show` : `hide`);
      var c = r.getExtent().slice();
      if (c[0] > c[1]) {
        c.reverse();
      }
      if (o == null || o > c[1]) {
        o = c[1];
      }
      if (o < c[0]) {
        o = c[0];
      }
      i.value = o;
      if (s) {
        i.status = t.axis.scale.isBlank() ? `hide` : `show`;
      }
    }
  }
  function qz(e) {
    var t = (e.ecModel.getComponent(`axisPointer`) || {}).coordSysAxesInfo;
    return t && t.axesInfo[Xz(e)];
  }
  function Jz(e) {
    var t = qz(e);
    return t && t.axisPointerModel;
  }
  function Yz(e) {
    return !!e.get([`handle`, `show`]);
  }
  function Xz(e) {
    return `${e.type}||${e.id}`;
  }
  var Zz = {};
  var Qz = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.prototype.render = function (t, n, r, i) {
      if (this.axisPointerClass) {
        Kz(t);
      }
      e.prototype.render.apply(this, arguments);
      this._doUpdateAxisPointerClass(t, r, true);
    };
    t.prototype.updateAxisPointer = function (e, t, n, r) {
      this._doUpdateAxisPointerClass(e, n, false);
    };
    t.prototype.remove = function (e, t) {
      var n = this._axisPointer;
      if (n) {
        n.remove(t);
      }
    };
    t.prototype.dispose = function (t, n) {
      this._disposeAxisPointer(n);
      e.prototype.dispose.apply(this, arguments);
    };
    t.prototype._doUpdateAxisPointerClass = function (e, n, r) {
      var i = t.getAxisPointerClass(this.axisPointerClass);
      if (i) {
        var a = Jz(e);
        if (a) {
          (this._axisPointer ||= new i()).render(e, a, n, r);
        } else {
          this._disposeAxisPointer(n);
        }
      }
    };
    t.prototype._disposeAxisPointer = function (e) {
      if (this._axisPointer) {
        this._axisPointer.dispose(e);
      }
      this._axisPointer = null;
    };
    t.registerAxisPointerClass = function (e, t) {
      Zz[e] = t;
    };
    t.getAxisPointerClass = function (e) {
      return e && Zz[e];
    };
    t.type = `axis`;
    return t;
  }(MF);
  var $z = SC();
  function eB(e, t) {
    return !!$z(e)[t];
  }
  RR({
    type: `takeGlobalCursor`,
    event: `globalCursorTaken`,
    update: `update`
  }, Fg);
  var tB = {
    axisPointer: 1,
    tooltip: 1,
    brush: 1
  };
  function nB(e, t, n) {
    var r = t.getComponentByElement(e.topTarget);
    if (!r || r === n || tB.hasOwnProperty(r.mainType)) {
      return false;
    }
    var i = r.coordinateSystem;
    if (!i || i.model === n) {
      return false;
    }
    var a = nD(r);
    var o = nD(n);
    return !((a.zlevel - o.zlevel || a.z - o.z) <= 0);
  }
  var rB = function (e) {
    G(t, e);
    function t(t) {
      var n = e.call(this) || this;
      n._zr = t;
      var r = og(n._mousedownHandler, n);
      var i = og(n._mousemoveHandler, n);
      var a = og(n._mouseupHandler, n);
      var o = og(n._mousewheelHandler, n);
      var s = og(n._pinchHandler, n);
      n.enable = function (e, n) {
        var c = n.zInfo;
        var l = nD(c.component);
        var u = l.z;
        var d = l.zlevel;
        var f = {
          component: c.component,
          z: u,
          zlevel: d,
          z2: vg(c.z2, -Infinity)
        };
        var p = K({}, n.triggerInfo);
        this._opt = Xh(K({}, n), {
          zoomOnMouseWheel: true,
          moveOnMouseMove: true,
          moveOnMouseWheel: false,
          preventDefaultMouseMove: true,
          zInfoParsed: f,
          triggerInfo: p
        });
        e ??= true;
        if (!this._enabled || this._controlType !== e) {
          this._enabled = true;
          this.disable();
          if (e === true || e === `move` || e === `pan`) {
            sB(t, `mousedown`, r, f);
            sB(t, `mousemove`, i, f);
            sB(t, `mouseup`, a, f);
          }
          if (e === true || e === `scale` || e === `zoom`) {
            sB(t, `mousewheel`, o, f);
            sB(t, `pinch`, s, f);
          }
        }
      };
      n.disable = function () {
        this._enabled = false;
        cB(t, `mousedown`, r);
        cB(t, `mousemove`, i);
        cB(t, `mouseup`, a);
        cB(t, `mousewheel`, o);
        cB(t, `pinch`, s);
      };
      return n;
    }
    t.prototype.isDragging = function () {
      return this._dragging;
    };
    t.prototype.isPinching = function () {
      return this._pinching;
    };
    t.prototype._checkPointer = function (e, t, n) {
      var r = this._opt;
      var i = r.zInfoParsed;
      if (nB(e, r.api, i.component)) {
        return false;
      }
      var a = r.triggerInfo;
      var o = a.roamTrigger;
      var s = false;
      if (o === `global`) {
        s = true;
      }
      s ||= a.isInSelf(e, t, n);
      if (s && a.isInClip && !a.isInClip(e, t, n)) {
        s = false;
      }
      return s;
    };
    t.prototype._decideCursorStyle = function (e, t, n, r) {
      var i = e.target;
      if (!i && this._checkPointer(e, t, n)) {
        return `grab`;
      }
      if (r) {
        return i && i.cursor || `default`;
      }
    };
    t.prototype.dispose = function () {
      this.disable();
    };
    t.prototype._mousedownHandler = function (e) {
      if (!kN(e) && !iB(e)) {
        for (var t = e.target; t;) {
          if (t.draggable) {
            return;
          }
          t = t.__hostTarget || t.parent;
        }
        var n = e.offsetX;
        var r = e.offsetY;
        if (this._checkPointer(e, n, r)) {
          this._x = n;
          this._y = r;
          this._dragging = true;
        }
      }
    };
    t.prototype._mousemoveHandler = function (e) {
      var t = this._zr;
      if (e.gestureEvent !== `pinch` && !eB(t, `globalPan`) && !iB(e)) {
        var n = e.offsetX;
        var r = e.offsetY;
        if (!this._dragging || !fB(`moveOnMouseMove`, e, this._opt)) {
          var i = this._decideCursorStyle(e, n, r, false);
          if (i) {
            t.setCursorStyle(i);
          }
          return;
        }
        t.setCursorStyle(`grabbing`);
        var a = this._x;
        var o = this._y;
        var s = n - a;
        var c = r - o;
        this._x = n;
        this._y = r;
        if (this._opt.preventDefaultMouseMove) {
          ON(e.event);
        }
        e.__ecRoamConsumed = true;
        dB(this, `pan`, `moveOnMouseMove`, e, {
          dx: s,
          dy: c,
          oldX: a,
          oldY: o,
          newX: n,
          newY: r,
          isAvailableBehavior: null
        });
      }
    };
    t.prototype._mouseupHandler = function (e) {
      if (!iB(e)) {
        var t = this._zr;
        if (!kN(e)) {
          this._dragging = false;
          var n = this._decideCursorStyle(e, e.offsetX, e.offsetY, true);
          if (n) {
            t.setCursorStyle(n);
          }
        }
      }
    };
    t.prototype._mousewheelHandler = function (e) {
      if (!iB(e)) {
        var t = fB(`zoomOnMouseWheel`, e, this._opt);
        var n = fB(`moveOnMouseWheel`, e, this._opt);
        var r = e.wheelDelta;
        var i = Math.abs(r);
        var a = e.offsetX;
        var o = e.offsetY;
        if (r !== 0 && (!!t || !!n)) {
          if (t) {
            var s = i > 3 ? 1.4 : i > 1 ? 1.2 : 1.1;
            var c = r > 0 ? s : 1 / s;
            this._checkTriggerMoveZoom(this, `zoom`, `zoomOnMouseWheel`, e, {
              scale: c,
              originX: a,
              originY: o,
              isAvailableBehavior: null
            });
          }
          if (n) {
            var l = Math.abs(r);
            var u = (r > 0 ? 1 : -1) * (l > 3 ? 0.4 : l > 1 ? 0.15 : 0.05);
            this._checkTriggerMoveZoom(this, `scrollMove`, `moveOnMouseWheel`, e, {
              scrollDelta: u,
              originX: a,
              originY: o,
              isAvailableBehavior: null
            });
          }
        }
      }
    };
    t.prototype._pinchHandler = function (e) {
      if (!eB(this._zr, `globalPan`) && !iB(e)) {
        var t = e.pinchScale > 1 ? 1.1 : 1 / 1.1;
        this._checkTriggerMoveZoom(this, `zoom`, null, e, {
          scale: t,
          originX: e.pinchX,
          originY: e.pinchY,
          isAvailableBehavior: null
        });
      }
    };
    t.prototype._checkTriggerMoveZoom = function (e, t, n, r, i) {
      if (e._checkPointer(r, i.originX, i.originY)) {
        ON(r.event);
        r.__ecRoamConsumed = true;
        dB(e, t, n, r, i);
      }
    };
    return t;
  }(pb);
  function iB(e) {
    return e.__ecRoamConsumed;
  }
  var aB = SC();
  function oB(e) {
    var t = aB(e);
    t.roam = t.roam || {};
    t.uniform = t.uniform || {};
    return t;
  }
  function sB(e, t, n, r) {
    var i = oB(e).roam;
    for (var a = i[t] = i[t] || [], o = 0; o < a.length; o++) {
      var s = a[o].zInfoParsed;
      if ((s.zlevel - r.zlevel || s.z - r.z || s.z2 - r.z2) <= 0) {
        break;
      }
    }
    a.splice(o, 0, {
      listener: n,
      zInfoParsed: r
    });
    lB(e, t);
  }
  function cB(e, t, n) {
    for (var r = oB(e).roam[t] || [], i = 0; i < r.length; i++) {
      if (r[i].listener === n) {
        r.splice(i, 1);
        if (!r.length) {
          uB(e, t);
        }
        return;
      }
    }
  }
  function lB(e, t) {
    var n = oB(e);
    if (!n.uniform[t]) {
      e.on(t, n.uniform[t] = function (e) {
        var r = n.roam[t];
        if (r) {
          for (var i = 0; i < r.length; i++) {
            r[i].listener(e);
          }
        }
      });
    }
  }
  function uB(e, t) {
    var n = oB(e).uniform;
    if (n[t]) {
      e.off(t, n[t]);
      n[t] = null;
    }
  }
  function dB(e, t, n, r, i) {
    i.isAvailableBehavior = og(fB, null, n, r);
    e.trigger(t, i);
  }
  function fB(e, t, n) {
    var r = n[e];
    return !e || r && (!Y(r) || t.event[`${r}Key`]);
  }
  function pB(e, t, n) {
    var r = e.target;
    r.x += t;
    r.y += n;
    r.dirty();
  }
  function mB(e, t, n, r) {
    var i = e.target;
    var a = e.zoomLimit;
    var o = e.zoom = e.zoom || 1;
    o *= t;
    o = vB(o, a);
    var s = o / e.zoom;
    e.zoom = o;
    _B(i, n, r, s);
    i.dirty();
  }
  function hB(e, t) {
    if (e.pointToProjected) {
      return e.pointToProjected(t);
    } else {
      return e.pointToData(t);
    }
  }
  function gB(e, t, n) {
    var r = e.getZoom();
    var i = e.getCenter();
    var a = t.zoom;
    var o = e.projectedToPoint ? e.projectedToPoint(i) : e.dataToPoint(i);
    if (t.dx != null && t.dy != null) {
      o[0] -= t.dx;
      o[1] -= t.dy;
      e.setCenter(hB(e, o));
    }
    if (a != null) {
      a = vB(r * a, n) / r;
      _B(e, t.originX, t.originY, a);
      e.updateTransform();
      e.setCenter(hB(e, o));
      e.setZoom(a * r);
    }
    return {
      center: e.getCenter(),
      zoom: e.getZoom()
    };
  }
  function _B(e, t, n, r) {
    e.x -= (t - e.x) * (r - 1);
    e.y -= (n - e.y) * (r - 1);
    e.scaleX *= r;
    e.scaleY *= r;
  }
  function vB(e, t) {
    if (t) {
      var n = t.min || 0;
      var r = t.max || Infinity;
      e = Math.max(Math.min(r, e), n);
    }
    return e;
  }
  function yB(e) {
    if (Y(e)) {
      e = new DOMParser().parseFromString(e, `text/xml`);
    }
    var t = e;
    for (t.nodeType === 9 && (t = t.firstChild); t.nodeName.toLowerCase() !== `svg` || t.nodeType !== 1;) {
      t = t.nextSibling;
    }
    return t;
  }
  var bB;
  var xB = {
    fill: `fill`,
    stroke: `stroke`,
    "stroke-width": `lineWidth`,
    opacity: `opacity`,
    "fill-opacity": `fillOpacity`,
    "stroke-opacity": `strokeOpacity`,
    "stroke-dasharray": `lineDash`,
    "stroke-dashoffset": `lineDashOffset`,
    "stroke-linecap": `lineCap`,
    "stroke-linejoin": `lineJoin`,
    "stroke-miterlimit": `miterLimit`,
    "font-family": `fontFamily`,
    "font-size": `fontSize`,
    "font-style": `fontStyle`,
    "font-weight": `fontWeight`,
    "text-anchor": `textAlign`,
    visibility: `visibility`,
    display: `display`
  };
  var SB = ig(xB);
  var CB = {
    "alignment-baseline": `textBaseline`,
    "stop-color": `stopColor`
  };
  var wB = ig(CB);
  var TB = function () {
    function e() {
      this._defs = {};
      this._root = null;
    }
    e.prototype.parse = function (e, t) {
      t ||= {};
      var n = yB(e);
      this._defsUsePending = [];
      var r = new oT();
      this._root = r;
      var i = [];
      var a = n.getAttribute(`viewBox`) || ``;
      var o = parseFloat(n.getAttribute(`width`) || t.width);
      var s = parseFloat(n.getAttribute(`height`) || t.height);
      if (isNaN(o)) {
        o = null;
      }
      if (isNaN(s)) {
        s = null;
      }
      jB(n, r, null, true, false);
      for (var c = n.firstChild; c;) {
        this._parseNode(c, r, i, null, false, false);
        c = c.nextSibling;
      }
      FB(this._defs, this._defsUsePending);
      this._defsUsePending = [];
      var l;
      var u;
      if (a) {
        var d = LB(a);
        if (d.length >= 4) {
          l = {
            x: parseFloat(d[0] || 0),
            y: parseFloat(d[1] || 0),
            width: parseFloat(d[2]),
            height: parseFloat(d[3])
          };
        }
      }
      if (l && o != null && s != null && (u = WB(l, {
        x: 0,
        y: 0,
        width: o,
        height: s
      }), !t.ignoreViewBox)) {
        var f = r;
        r = new oT();
        r.add(f);
        f.scaleX = f.scaleY = u.scale;
        f.x = u.x;
        f.y = u.y;
      }
      if (!t.ignoreRootClip && o != null && s != null) {
        r.setClipPath(new sS({
          shape: {
            x: 0,
            y: 0,
            width: o,
            height: s
          }
        }));
      }
      return {
        root: r,
        width: o,
        height: s,
        viewBoxRect: l,
        viewBoxTransform: u,
        named: i
      };
    };
    e.prototype._parseNode = function (e, t, n, r, i, a) {
      var o = e.nodeName.toLowerCase();
      var s;
      var c = r;
      if (o === `defs`) {
        i = true;
      }
      if (o === `text`) {
        a = true;
      }
      if (o === `defs` || o === `switch`) {
        s = t;
      } else {
        if (!i) {
          var l = bB[o];
          if (l && Pg(bB, o)) {
            s = l.call(this, e, t);
            var u = e.getAttribute(`name`);
            if (u) {
              var d = {
                name: u,
                namedFrom: null,
                svgNodeTagLower: o,
                el: s
              };
              n.push(d);
              if (o === `g`) {
                c = d;
              }
            } else if (r) {
              n.push({
                name: r.name,
                namedFrom: r,
                svgNodeTagLower: o,
                el: s
              });
            }
            t.add(s);
          }
        }
        var f = EB[o];
        if (f && Pg(EB, o)) {
          var p = f.call(this, e);
          var m = e.getAttribute(`id`);
          if (m) {
            this._defs[m] = p;
          }
        }
      }
      if (s && s.isGroup) {
        for (var h = e.firstChild; h;) {
          if (h.nodeType === 1) {
            this._parseNode(h, s, n, c, i, a);
          } else if (h.nodeType === 3 && a) {
            this._parseText(h, s);
          }
          h = h.nextSibling;
        }
      }
    };
    e.prototype._parseText = function (e, t) {
      var n = new Yx({
        style: {
          text: e.textContent
        },
        silent: true,
        x: this._textX || 0,
        y: this._textY || 0
      });
      kB(t, n);
      jB(e, n, this._defsUsePending, false, false);
      MB(n, t);
      var r = n.style;
      var i = r.fontSize;
      if (i && i < 9) {
        r.fontSize = 9;
        n.scaleX *= i / 9;
        n.scaleY *= i / 9;
      }
      r.font = (r.fontSize || r.fontFamily) && [r.fontStyle, r.fontWeight, `${r.fontSize || 12}px`, r.fontFamily || `sans-serif`].join(` `);
      var a = n.getBoundingRect();
      this._textX += a.width;
      t.add(n);
      return n;
    };
    e.internalField = function () {
      bB = {
        g: function (e, t) {
          var n = new oT();
          kB(t, n);
          jB(e, n, this._defsUsePending, false, false);
          return n;
        },
        rect: function (e, t) {
          var n = new sS();
          kB(t, n);
          jB(e, n, this._defsUsePending, false, false);
          n.setShape({
            x: parseFloat(e.getAttribute(`x`) || `0`),
            y: parseFloat(e.getAttribute(`y`) || `0`),
            width: parseFloat(e.getAttribute(`width`) || `0`),
            height: parseFloat(e.getAttribute(`height`) || `0`)
          });
          n.silent = true;
          return n;
        },
        circle: function (e, t) {
          var n = new cT();
          kB(t, n);
          jB(e, n, this._defsUsePending, false, false);
          n.setShape({
            cx: parseFloat(e.getAttribute(`cx`) || `0`),
            cy: parseFloat(e.getAttribute(`cy`) || `0`),
            r: parseFloat(e.getAttribute(`r`) || `0`)
          });
          n.silent = true;
          return n;
        },
        line: function (e, t) {
          var n = new RT();
          kB(t, n);
          jB(e, n, this._defsUsePending, false, false);
          n.setShape({
            x1: parseFloat(e.getAttribute(`x1`) || `0`),
            y1: parseFloat(e.getAttribute(`y1`) || `0`),
            x2: parseFloat(e.getAttribute(`x2`) || `0`),
            y2: parseFloat(e.getAttribute(`y2`) || `0`)
          });
          n.silent = true;
          return n;
        },
        ellipse: function (e, t) {
          var n = new uT();
          kB(t, n);
          jB(e, n, this._defsUsePending, false, false);
          n.setShape({
            cx: parseFloat(e.getAttribute(`cx`) || `0`),
            cy: parseFloat(e.getAttribute(`cy`) || `0`),
            rx: parseFloat(e.getAttribute(`rx`) || `0`),
            ry: parseFloat(e.getAttribute(`ry`) || `0`)
          });
          n.silent = true;
          return n;
        },
        polygon: function (e, t) {
          var n = e.getAttribute(`points`);
          var r;
          if (n) {
            r = AB(n);
          }
          var i = new NT({
            shape: {
              points: r || []
            },
            silent: true
          });
          kB(t, i);
          jB(e, i, this._defsUsePending, false, false);
          return i;
        },
        polyline: function (e, t) {
          var n = e.getAttribute(`points`);
          var r;
          if (n) {
            r = AB(n);
          }
          var i = new FT({
            shape: {
              points: r || []
            },
            silent: true
          });
          kB(t, i);
          jB(e, i, this._defsUsePending, false, false);
          return i;
        },
        image: function (e, t) {
          var n = new $x();
          kB(t, n);
          jB(e, n, this._defsUsePending, false, false);
          n.setStyle({
            image: e.getAttribute(`xlink:href`) || e.getAttribute(`href`),
            x: +e.getAttribute(`x`),
            y: +e.getAttribute(`y`),
            width: +e.getAttribute(`width`),
            height: +e.getAttribute(`height`)
          });
          n.silent = true;
          return n;
        },
        text: function (e, t) {
          var n = e.getAttribute(`x`) || `0`;
          var r = e.getAttribute(`y`) || `0`;
          var i = e.getAttribute(`dx`) || `0`;
          var a = e.getAttribute(`dy`) || `0`;
          this._textX = parseFloat(n) + parseFloat(i);
          this._textY = parseFloat(r) + parseFloat(a);
          var o = new oT();
          kB(t, o);
          jB(e, o, this._defsUsePending, false, true);
          return o;
        },
        tspan: function (e, t) {
          var n = e.getAttribute(`x`);
          var r = e.getAttribute(`y`);
          if (n != null) {
            this._textX = parseFloat(n);
          }
          if (r != null) {
            this._textY = parseFloat(r);
          }
          var i = e.getAttribute(`dx`) || `0`;
          var a = e.getAttribute(`dy`) || `0`;
          var o = new oT();
          kB(t, o);
          jB(e, o, this._defsUsePending, false, true);
          this._textX += parseFloat(i);
          this._textY += parseFloat(a);
          return o;
        },
        path: function (e, t) {
          var n = rT(e.getAttribute(`d`) || ``);
          kB(t, n);
          jB(e, n, this._defsUsePending, false, false);
          n.silent = true;
          return n;
        }
      };
    }();
    return e;
  }();
  var EB = {
    lineargradient: function (e) {
      var t = new qT(parseInt(e.getAttribute(`x1`) || `0`, 10), parseInt(e.getAttribute(`y1`) || `0`, 10), parseInt(e.getAttribute(`x2`) || `10`, 10), parseInt(e.getAttribute(`y2`) || `0`, 10));
      DB(e, t);
      OB(e, t);
      return t;
    },
    radialgradient: function (e) {
      var t = new JT(parseInt(e.getAttribute(`cx`) || `0`, 10), parseInt(e.getAttribute(`cy`) || `0`, 10), parseInt(e.getAttribute(`r`) || `0`, 10));
      DB(e, t);
      OB(e, t);
      return t;
    }
  };
  function DB(e, t) {
    if (e.getAttribute(`gradientUnits`) === `userSpaceOnUse`) {
      t.global = true;
    }
  }
  function OB(e, t) {
    for (var n = e.firstChild; n;) {
      if (n.nodeType === 1 && n.nodeName.toLocaleLowerCase() === `stop`) {
        var r = n.getAttribute(`offset`);
        var i = undefined;
        i = r && r.indexOf(`%`) > 0 ? parseInt(r, 10) / 100 : r ? parseFloat(r) : 0;
        var a = {};
        HB(n, a, a);
        var o = a.stopColor || n.getAttribute(`stop-color`) || `#000000`;
        var s = a.stopOpacity || n.getAttribute(`stop-opacity`);
        if (s) {
          var c = Ny(o);
          if (c && c[3]) {
            c[3] *= Ey(s);
            o = Ry(c, `rgba`);
          }
        }
        t.colorStops.push({
          offset: i,
          color: o
        });
      }
      n = n.nextSibling;
    }
  }
  function kB(e, t) {
    if (e && e.__inheritedStyle) {
      t.__inheritedStyle ||= {};
      Xh(t.__inheritedStyle, e.__inheritedStyle);
    }
  }
  function AB(e) {
    for (var t = LB(e), n = [], r = 0; r < t.length; r += 2) {
      var i = parseFloat(t[r]);
      var a = parseFloat(t[r + 1]);
      n.push([i, a]);
    }
    return n;
  }
  function jB(e, t, n, r, i) {
    var a = t;
    var o = a.__inheritedStyle = a.__inheritedStyle || {};
    var s = {};
    if (e.nodeType === 1) {
      BB(e, t);
      HB(e, o, s);
      if (!r) {
        UB(e, o, s);
      }
    }
    a.style = a.style || {};
    if (o.fill != null) {
      a.style.fill = PB(a, `fill`, o.fill, n);
    }
    if (o.stroke != null) {
      a.style.stroke = PB(a, `stroke`, o.stroke, n);
    }
    q([`lineWidth`, `opacity`, `fillOpacity`, `strokeOpacity`, `miterLimit`, `fontSize`], function (e) {
      if (o[e] != null) {
        a.style[e] = parseFloat(o[e]);
      }
    });
    q([`lineDashOffset`, `lineCap`, `lineJoin`, `fontWeight`, `fontFamily`, `fontStyle`, `textAlign`], function (e) {
      if (o[e] != null) {
        a.style[e] = o[e];
      }
    });
    if (i) {
      a.__selfStyle = s;
    }
    if (o.lineDash) {
      a.style.lineDash = tg(LB(o.lineDash), function (e) {
        return parseFloat(e);
      });
    }
    if (o.visibility === `hidden` || o.visibility === `collapse`) {
      a.invisible = true;
    }
    if (o.display === `none`) {
      a.ignore = true;
    }
  }
  function MB(e, t) {
    var n = t.__selfStyle;
    if (n) {
      var r = n.textBaseline;
      var i = r;
      if (!r || r === `auto` || r === `baseline`) {
        i = `alphabetic`;
      } else if (r === `before-edge` || r === `text-before-edge`) {
        i = `top`;
      } else if (r === `after-edge` || r === `text-after-edge`) {
        i = `bottom`;
      } else if (r === `central` || r === `mathematical`) {
        i = `middle`;
      }
      e.style.textBaseline = i;
    }
    var a = t.__inheritedStyle;
    if (a) {
      var o = a.textAlign;
      var s = o;
      if (o) {
        if (o === `middle`) {
          s = `center`;
        }
        e.style.textAlign = s;
      }
    }
  }
  var NB = /^url\(\s*#(.*?)\)/;
  function PB(e, t, n, r) {
    var i = n && n.match(NB);
    if (i) {
      var a = Cg(i[1]);
      r.push([e, t, a]);
      return;
    }
    if (n === `none`) {
      n = null;
    }
    return n;
  }
  function FB(e, t) {
    for (var n = 0; n < t.length; n++) {
      var r = t[n];
      r[0].style[r[1]] = e[r[2]];
    }
  }
  var IB = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
  function LB(e) {
    return e.match(IB) || [];
  }
  var RB = /(translate|scale|rotate|skewX|skewY|matrix)\(([\-\s0-9\.eE,]*)\)/g;
  var zB = Math.PI / 180;
  function BB(e, t) {
    var n = e.getAttribute(`transform`);
    if (n) {
      n = n.replace(/,/g, ` `);
      var r = [];
      var i = null;
      n.replace(RB, function (e, t, n) {
        r.push(t, n);
        return ``;
      });
      for (var a = r.length - 1; a > 0; a -= 2) {
        var o = r[a];
        var s = r[a - 1];
        var c = LB(o);
        i ||= d_();
        switch (s) {
          case `translate`:
            h_(i, i, [parseFloat(c[0]), parseFloat(c[1] || `0`)]);
            break;
          case `scale`:
            __(i, i, [parseFloat(c[0]), parseFloat(c[1] || c[0])]);
            break;
          case `rotate`:
            g_(i, i, -parseFloat(c[0]) * zB, [parseFloat(c[1] || `0`), parseFloat(c[2] || `0`)]);
            break;
          case `skewX`:
            var l = Math.tan(parseFloat(c[0]) * zB);
            m_(i, [1, 0, l, 1, 0, 0], i);
            break;
          case `skewY`:
            var u = Math.tan(parseFloat(c[0]) * zB);
            m_(i, [1, u, 0, 1, 0, 0], i);
            break;
          case `matrix`:
            i[0] = parseFloat(c[0]);
            i[1] = parseFloat(c[1]);
            i[2] = parseFloat(c[2]);
            i[3] = parseFloat(c[3]);
            i[4] = parseFloat(c[4]);
            i[5] = parseFloat(c[5]);
            break;
        }
      }
      t.setLocalTransform(i);
    }
  }
  var VB = /([^\s:;]+)\s*:\s*([^:;]+)/g;
  function HB(e, t, n) {
    var r = e.getAttribute(`style`);
    if (r) {
      VB.lastIndex = 0;
      for (var i; (i = VB.exec(r)) != null;) {
        var a = i[1];
        var o = Pg(xB, a) ? xB[a] : null;
        if (o) {
          t[o] = i[2];
        }
        var s = Pg(CB, a) ? CB[a] : null;
        if (s) {
          n[s] = i[2];
        }
      }
    }
  }
  function UB(e, t, n) {
    for (var r = 0; r < SB.length; r++) {
      var i = SB[r];
      var a = e.getAttribute(i);
      if (a != null) {
        t[xB[i]] = a;
      }
    }
    for (var r = 0; r < wB.length; r++) {
      var i = wB[r];
      var a = e.getAttribute(i);
      if (a != null) {
        n[CB[i]] = a;
      }
    }
  }
  function WB(e, t) {
    var n = t.width / e.width;
    var r = t.height / e.height;
    var i = Math.min(n, r);
    return {
      scale: i,
      x: -(e.x + e.width / 2) * i + (t.x + t.width / 2),
      y: -(e.y + e.height / 2) * i + (t.y + t.height / 2)
    };
  }
  function GB(e, t) {
    return new TB().parse(e, t);
  }
  var KB = 1e-8;
  function qB(e, t) {
    return Math.abs(e - t) < KB;
  }
  function JB(e, t, n) {
    var r = 0;
    var i = e[0];
    if (!i) {
      return false;
    }
    for (var a = 1; a < e.length; a++) {
      var o = e[a];
      r += Ax(i[0], i[1], o[0], o[1], t, n);
      i = o;
    }
    var s = e[0];
    if (!qB(i[0], s[0]) || !qB(i[1], s[1])) {
      r += Ax(i[0], i[1], s[0], s[1], t, n);
    }
    return r !== 0;
  }
  var YB = [];
  function XB(e, t) {
    for (var n = 0; n < e.length; n++) {
      Nv(e[n], e[n], t);
    }
  }
  function ZB(e, t, n, r) {
    for (var i = 0; i < e.length; i++) {
      var a = e[i];
      if (r) {
        a = r.project(a);
      }
      if (a && isFinite(a[0]) && isFinite(a[1])) {
        Pv(t, t, a);
        Fv(n, n, a);
      }
    }
  }
  function QB(e) {
    var t = 0;
    var n = 0;
    var r = 0;
    for (var i = e.length, a = e[i - 1][0], o = e[i - 1][1], s = 0; s < i; s++) {
      var c = e[s][0];
      var l = e[s][1];
      var u = a * l - c * o;
      t += u;
      n += (a + c) * u;
      r += (o + l) * u;
      a = c;
      o = l;
    }
    if (t) {
      return [n / t / 3, r / t / 3, t];
    } else {
      return [e[0][0] || 0, e[0][1] || 0];
    }
  }
  var $B = function () {
    function e(e) {
      this.name = e;
    }
    e.prototype.setCenter = function (e) {
      this._center = e;
    };
    e.prototype.getCenter = function () {
      var e = this._center;
      e ||= this._center = this.calcCenter();
      return e;
    };
    return e;
  }();
  var eV = function () {
    function e(e, t) {
      this.type = `polygon`;
      this.exterior = e;
      this.interiors = t;
    }
    return e;
  }();
  var tV = function () {
    function e(e) {
      this.type = `linestring`;
      this.points = e;
    }
    return e;
  }();
  var nV = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this, t) || this;
      i.type = `geoJSON`;
      i.geometries = n;
      i._center = r && [r[0], r[1]];
      return i;
    }
    t.prototype.calcCenter = function () {
      for (var e = this.geometries, t, n = 0, r = 0; r < e.length; r++) {
        var i = e[r];
        var a = i.exterior;
        var o = a && a.length;
        if (o > n) {
          t = i;
          n = o;
        }
      }
      if (t) {
        return QB(t.exterior);
      }
      var s = this.getBoundingRect();
      return [s.x + s.width / 2, s.y + s.height / 2];
    };
    t.prototype.getBoundingRect = function (e) {
      var t = this._rect;
      if (t && !e) {
        return t;
      }
      var n = [Infinity, Infinity];
      var r = [-Infinity, -Infinity];
      var i = this.geometries;
      q(i, function (t) {
        if (t.type === `polygon`) {
          ZB(t.exterior, n, r, e);
        } else {
          q(t.points, function (t) {
            ZB(t, n, r, e);
          });
        }
      });
      if (!isFinite(n[0]) || !isFinite(n[1]) || !isFinite(r[0]) || !isFinite(r[1])) {
        n[0] = n[1] = r[0] = r[1] = 0;
      }
      t = new Q(n[0], n[1], r[0] - n[0], r[1] - n[1]);
      if (!e) {
        this._rect = t;
      }
      return t;
    };
    t.prototype.contain = function (e) {
      var t = this.getBoundingRect();
      var n = this.geometries;
      if (!t.contain(e[0], e[1])) {
        return false;
      }
      loopGeo: for (var r = 0, i = n.length; r < i; r++) {
        var a = n[r];
        if (a.type === `polygon`) {
          var o = a.exterior;
          var s = a.interiors;
          if (JB(o, e[0], e[1])) {
            for (var c = 0; c < (s ? s.length : 0); c++) {
              if (JB(s[c], e[0], e[1])) {
                continue loopGeo;
              }
            }
            return true;
          }
        }
      }
      return false;
    };
    t.prototype.transformTo = function (e, t, n, r) {
      var i = this.getBoundingRect();
      var a = i.width / i.height;
      if (n) {
        r ||= n / a;
      } else {
        n = a * r;
      }
      var o = new Q(e, t, n, r);
      var s = i.calculateTransform(o);
      for (var c = this.geometries, l = 0; l < c.length; l++) {
        var u = c[l];
        if (u.type === `polygon`) {
          XB(u.exterior, s);
          q(u.interiors, function (e) {
            XB(e, s);
          });
        } else {
          q(u.points, function (e) {
            XB(e, s);
          });
        }
      }
      i = this._rect;
      i.copy(o);
      this._center = [i.x + i.width / 2, i.y + i.height / 2];
    };
    t.prototype.cloneShallow = function (e) {
      e ??= this.name;
      var n = new t(e, this.geometries, this._center);
      n._rect = this._rect;
      n.transformTo = null;
      return n;
    };
    return t;
  }($B);
  var rV = function (e) {
    G(t, e);
    function t(t, n) {
      var r = e.call(this, t) || this;
      r.type = `geoSVG`;
      r._elOnlyForCalculate = n;
      return r;
    }
    t.prototype.calcCenter = function () {
      var e = this._elOnlyForCalculate;
      var t = e.getBoundingRect();
      var n = [t.x + t.width / 2, t.y + t.height / 2];
      var r = f_(YB);
      for (var i = e; i && !i.isGeoSVGGraphicRoot;) {
        m_(r, i.getLocalTransform(), r);
        i = i.parent;
      }
      v_(r, r);
      Nv(n, n, r);
      return n;
    };
    return t;
  }($B);
  var iV = Z([`rect`, `circle`, `line`, `ellipse`, `polygon`, `polyline`, `path`, `text`, `tspan`, `g`]);
  var aV = function () {
    function e(e, t) {
      this.type = `geoSVG`;
      this._usedGraphicMap = Z();
      this._freedGraphics = [];
      this._mapName = e;
      this._parsedXML = yB(t);
    }
    e.prototype.load = function () {
      var e = this._firstGraphic;
      if (!e) {
        e = this._firstGraphic = this._buildGraphic(this._parsedXML);
        this._freedGraphics.push(e);
        this._boundingRect = this._firstGraphic.boundingRect.clone();
        var t = sV(e.named);
        var n = t.regions;
        var r = t.regionsMap;
        this._regions = n;
        this._regionsMap = r;
      }
      return {
        boundingRect: this._boundingRect,
        regions: this._regions,
        regionsMap: this._regionsMap
      };
    };
    e.prototype._buildGraphic = function (e) {
      var t;
      var n;
      try {
        t = e && GB(e, {
          ignoreViewBox: true,
          ignoreRootClip: true
        }) || {};
        n = t.root;
        Sg(n != null);
      } catch (e) {
        throw Error(`Invalid svg format
  ${e.message}`);
      }
      var r = new oT();
      r.add(n);
      r.isGeoSVGGraphicRoot = true;
      var i = t.width;
      var a = t.height;
      var o = t.viewBoxRect;
      var s = this._boundingRect;
      if (!s) {
        var c = undefined;
        var l = undefined;
        var u = undefined;
        var d = undefined;
        if (i == null) {
          if (o) {
            c = o.x;
            u = o.width;
          }
        } else {
          c = 0;
          u = i;
        }
        if (a == null) {
          if (o) {
            l = o.y;
            d = o.height;
          }
        } else {
          l = 0;
          d = a;
        }
        if (c == null || l == null) {
          var f = n.getBoundingRect();
          c ?? (c = f.x, u = f.width);
          l ?? (l = f.y, d = f.height);
        }
        s = this._boundingRect = new Q(c, l, u, d);
      }
      if (o) {
        var p = WB(o, s);
        n.scaleX = n.scaleY = p.scale;
        n.x = p.x;
        n.y = p.y;
      }
      r.setClipPath(new sS({
        shape: s.plain()
      }));
      var m = [];
      q(t.named, function (e) {
        if (iV.get(e.svgNodeTagLower) != null) {
          m.push(e);
          oV(e.el);
        }
      });
      return {
        root: r,
        boundingRect: s,
        named: m
      };
    };
    e.prototype.useGraphic = function (e) {
      var t = this._usedGraphicMap;
      var n = t.get(e);
      return n || (n = this._freedGraphics.pop() || this._buildGraphic(this._parsedXML), t.set(e, n), n);
    };
    e.prototype.freeGraphic = function (e) {
      var t = this._usedGraphicMap;
      var n = t.get(e);
      if (n) {
        t.removeKey(e);
        this._freedGraphics.push(n);
      }
    };
    return e;
  }();
  function oV(e) {
    e.silent = false;
    if (e.isGroup) {
      e.traverse(function (e) {
        e.silent = false;
      });
    }
  }
  function sV(e) {
    var t = [];
    var n = Z();
    q(e, function (e) {
      if (e.namedFrom == null) {
        var r = new rV(e.name, e.el);
        t.push(r);
        n.set(e.name, r);
      }
    });
    return {
      regions: t,
      regionsMap: n
    };
  }
  function cV(e) {
    if (!e.UTF8Encoding) {
      return e;
    }
    var t = e;
    var n = t.UTF8Scale;
    n ??= 1024;
    var r = t.features;
    q(r, function (e) {
      var t = e.geometry;
      var r = t.encodeOffsets;
      var i = t.coordinates;
      if (r) {
        switch (t.type) {
          case `LineString`:
            t.coordinates = uV(i, r, n);
            break;
          case `Polygon`:
            lV(i, r, n);
            break;
          case `MultiLineString`:
            lV(i, r, n);
            break;
          case `MultiPolygon`:
            q(i, function (e, t) {
              return lV(e, r[t], n);
            });
        }
      }
    });
    t.UTF8Encoding = false;
    return t;
  }
  function lV(e, t, n) {
    for (var r = 0; r < e.length; r++) {
      e[r] = uV(e[r], t[r], n);
    }
  }
  function uV(e, t, n) {
    var r = [];
    var i = t[0];
    var a = t[1];
    for (var o = 0; o < e.length; o += 2) {
      var s = e.charCodeAt(o) - 64;
      var c = e.charCodeAt(o + 1) - 64;
      s = s >> 1 ^ -(s & 1);
      c = c >> 1 ^ -(c & 1);
      s += i;
      c += a;
      i = s;
      a = c;
      r.push([s / n, c / n]);
    }
    return r;
  }
  function dV(e, t) {
    e = cV(e);
    return tg(rg(e.features, function (e) {
      return e.geometry && e.properties && e.geometry.coordinates.length > 0;
    }), function (e) {
      var n = e.properties;
      var r = e.geometry;
      var i = [];
      switch (r.type) {
        case `Polygon`:
          var a = r.coordinates;
          i.push(new eV(a[0], a.slice(1)));
          break;
        case `MultiPolygon`:
          q(r.coordinates, function (e) {
            if (e[0]) {
              i.push(new eV(e[0], e.slice(1)));
            }
          });
          break;
        case `LineString`:
          i.push(new tV([r.coordinates]));
          break;
        case `MultiLineString`:
          i.push(new tV(r.coordinates));
      }
      var o = new nV(n[t || `name`], i, n.cp);
      o.properties = n;
      return o;
    });
  }
  var fV = [126, 25];
  var pV = `南海诸岛`;
  for (var mV = [[[0, 3.5], [7, 11.2], [15, 11.9], [30, 7], [42, 0.7], [52, 0.7], [56, 7.7], [59, 0.7], [64, 0.7], [64, 0], [5, 0], [0, 3.5]], [[13, 16.1], [19, 14.7], [16, 21.7], [11, 23.1], [13, 16.1]], [[12, 32.2], [14, 38.5], [15, 38.5], [13, 32.2], [12, 32.2]], [[16, 47.6], [12, 53.2], [13, 53.2], [18, 47.6], [16, 47.6]], [[6, 64.4], [8, 70], [9, 70], [8, 64.4], [6, 64.4]], [[23, 82.6], [29, 79.8], [30, 79.8], [25, 82.6], [23, 82.6]], [[37, 70.7], [43, 62.3], [44, 62.3], [39, 70.7], [37, 70.7]], [[48, 51.1], [51, 45.5], [53, 45.5], [50, 51.1], [48, 51.1]], [[51, 35], [51, 28.7], [53, 28.7], [53, 35], [51, 35]], [[52, 22.4], [55, 17.5], [56, 17.5], [53, 22.4], [52, 22.4]], [[58, 12.6], [62, 7], [63, 7], [60, 12.6], [58, 12.6]], [[0, 3.5], [0, 93.1], [64, 93.1], [64, 0], [63, 0], [63, 92.4], [1, 92.4], [1, 3.5], [0, 3.5]]], hV = 0; hV < mV.length; hV++) {
    for (var gV = 0; gV < mV[hV].length; gV++) {
      mV[hV][gV][0] /= 10.5;
      mV[hV][gV][1] /= -14;
      mV[hV][gV][0] += fV[0];
      mV[hV][gV][1] += fV[1];
    }
  }
  function _V(e, t) {
    if (e === `china`) {
      for (var n = 0; n < t.length; n++) {
        if (t[n].name === pV) {
          return;
        }
      }
      t.push(new nV(pV, tg(mV, function (e) {
        return {
          type: `polygon`,
          exterior: e
        };
      }), fV));
    }
  }
  var vV = {
    南海诸岛: [32, 80],
    广东: [0, -10],
    香港: [10, 5],
    澳门: [-10, 10],
    天津: [5, 5]
  };
  function yV(e, t) {
    if (e === `china`) {
      var n = vV[t.name];
      if (n) {
        var r = t.getCenter();
        r[0] += n[0] / 10.5;
        r[1] += -n[1] / 14;
        t.setCenter(r);
      }
    }
  }
  var bV = [[[123.45165252685547, 25.73527164402261], [123.49731445312499, 25.73527164402261], [123.49731445312499, 25.750734064600884], [123.45165252685547, 25.750734064600884], [123.45165252685547, 25.73527164402261]]];
  function xV(e, t) {
    if (e === `china` && t.name === `台湾`) {
      t.geometries.push({
        type: `polygon`,
        exterior: bV[0]
      });
    }
  }
  var SV = `name`;
  var CV = function () {
    function e(e, t, n) {
      this.type = `geoJSON`;
      this._parsedMap = Z();
      this._mapName = e;
      this._specialAreas = n;
      this._geoJSON = TV(t);
    }
    e.prototype.load = function (e, t) {
      t ||= SV;
      var n = this._parsedMap.get(t);
      if (!n) {
        var r = this._parseToRegions(t);
        n = this._parsedMap.set(t, {
          regions: r,
          boundingRect: wV(r)
        });
      }
      var i = Z();
      var a = [];
      q(n.regions, function (t) {
        var n = t.name;
        if (e && Pg(e, n)) {
          t = t.cloneShallow(n = e[n]);
        }
        a.push(t);
        i.set(n, t);
      });
      return {
        regions: a,
        boundingRect: n.boundingRect || new Q(0, 0, 0, 0),
        regionsMap: i
      };
    };
    e.prototype._parseToRegions = function (e) {
      var t = this._mapName;
      var n = this._geoJSON;
      var r;
      try {
        r = n ? dV(n, e) : [];
      } catch (e) {
        throw Error(`Invalid geoJson format
  ${e.message}`);
      }
      _V(t, r);
      q(r, function (e) {
        var n = e.name;
        yV(t, e);
        xV(t, e);
        var r = this._specialAreas && this._specialAreas[n];
        if (r) {
          e.transformTo(r.left, r.top, r.width, r.height);
        }
      }, this);
      return r;
    };
    e.prototype.getMapForUser = function () {
      return {
        geoJson: this._geoJSON,
        geoJSON: this._geoJSON,
        specialAreas: this._specialAreas
      };
    };
    return e;
  }();
  function wV(e) {
    var t;
    for (var n = 0; n < e.length; n++) {
      var r = e[n].getBoundingRect();
      t ||= r.clone();
      t.union(r);
    }
    return t;
  }
  function TV(e) {
    if (Y(e)) {
      if (typeof JSON < `u` && JSON.parse) {
        return JSON.parse(e);
      } else {
        return Function(`return (${e});`)();
      }
    } else {
      return e;
    }
  }
  var EV = Z();
  var DV = {
    registerMap: function (e, t, n) {
      if (t.svg) {
        var r = new aV(e, t.svg);
        EV.set(e, r);
      } else {
        var i = t.geoJson || t.geoJSON;
        if (i && !t.features) {
          n = t.specialAreas;
        } else {
          i = t;
        }
        var r = new CV(e, i, n);
        EV.set(e, r);
      }
    },
    getGeoResource: function (e) {
      return EV.get(e);
    },
    getMapForUser: function (e) {
      var t = EV.get(e);
      return t && t.type === `geoJSON` && t.getMapForUser();
    },
    load: function (e, t, n) {
      var r = EV.get(e);
      if (r) {
        return r.load(t, n);
      }
    }
  };
  var OV = [`rect`, `circle`, `line`, `ellipse`, `polygon`, `polyline`, `path`];
  var kV = Z(OV);
  var AV = Z(OV.concat([`g`]));
  var jV = Z(OV.concat([`g`]));
  var MV = SC();
  function NV(e) {
    var t = e.getItemStyle();
    var n = e.get(`areaColor`);
    if (n != null) {
      t.fill = n;
    }
    return t;
  }
  function PV(e) {
    var t = e.style;
    if (t) {
      t.stroke = t.stroke || t.fill;
      t.fill = null;
    }
  }
  var FV = function () {
    function e(e) {
      var t = this.group = new oT();
      var n = this._transformGroup = new oT();
      t.add(n);
      this.uid = Gk(`ec_map_draw`);
      this._controller = new rB(e.getZr());
      this._controllerHost = {
        target: n
      };
      n.add(this._regionsGroup = new oT());
      n.add(this._svgGroup = new oT());
    }
    e.prototype.draw = function (e, t, n, r, i) {
      var a = e.mainType === `geo`;
      var o = e.getData && e.getData();
      if (a) {
        t.eachComponent({
          mainType: `series`,
          subType: `map`
        }, function (t) {
          if (!o && t.getHostGeoModel() === e) {
            o = t.getData();
          }
        });
      }
      var s = e.coordinateSystem;
      var c = this._regionsGroup;
      var l = this._transformGroup;
      var u = s.getTransformInfo();
      var d = u.raw;
      var f = u.roam;
      var p = !c.childAt(0) || i;
      var m = e.getShallow(`clip`, true);
      var h;
      if (m) {
        h = s.getViewRect().clone();
        this.group.setClipPath(new sS({
          shape: h.clone()
        }));
      } else {
        this.group.removeClipPath();
      }
      if (p) {
        l.x = f.x;
        l.y = f.y;
        l.scaleX = f.scaleX;
        l.scaleY = f.scaleY;
        l.dirty();
      } else {
        lE(l, f, e);
      }
      var g = o && o.getVisual(`visualMeta`) && o.getVisual(`visualMeta`).length > 0;
      var _ = {
        api: n,
        geo: s,
        mapOrGeoModel: e,
        data: o,
        isVisualEncodedByVisualMap: g,
        isGeo: a,
        transformInfoRaw: d
      };
      if (s.resourceType === `geoJSON`) {
        this._buildGeoJSON(_);
      } else if (s.resourceType === `geoSVG`) {
        this._buildSVG(_);
      }
      this._updateController(e, h, t, n);
      this._updateMapSelectHandler(e, c, n, r);
    };
    e.prototype._buildGeoJSON = function (e) {
      var t = this._regionsGroupByName = Z();
      var n = Z();
      var r = this._regionsGroup;
      var i = e.transformInfoRaw;
      var a = e.mapOrGeoModel;
      var o = e.data;
      var s = e.geo.projection;
      var c = s && s.stream;
      function l(e, t) {
        if (t) {
          e = t(e);
        }
        return e && [e[0] * i.scaleX + i.x, e[1] * i.scaleY + i.y];
      }
      function u(e) {
        var t = [];
        var n = !c && s && s.project;
        for (var r = 0; r < e.length; ++r) {
          var i = l(e[r], n);
          if (i) {
            t.push(i);
          }
        }
        return t;
      }
      function d(e) {
        return {
          shape: {
            points: u(e)
          }
        };
      }
      r.removeAll();
      q(e.geo.regions, function (i) {
        var u = i.name;
        var f = t.get(u);
        var p = n.get(u) || {};
        var m = p.dataIdx;
        var h = p.regionModel;
        if (!f) {
          f = t.set(u, new oT());
          r.add(f);
          m = o ? o.indexOfName(u) : null;
          h = e.isGeo ? a.getRegionModel(u) : o ? o.getItemModel(m) : null;
          var g = h.get(`silent`, true);
          if (g != null) {
            f.silent = g;
          }
          n.set(u, {
            dataIdx: m,
            regionModel: h
          });
        }
        var _ = [];
        var v = [];
        q(i.geometries, function (e) {
          if (e.type === `polygon`) {
            var t = [e.exterior].concat(e.interiors || []);
            if (c) {
              t = VV(t, c);
            }
            q(t, function (e) {
              _.push(new NT(d(e)));
            });
          } else {
            var n = e.points;
            if (c) {
              n = VV(n, c, true);
            }
            q(n, function (e) {
              v.push(new FT(d(e)));
            });
          }
        });
        var y = l(i.getCenter(), s && s.project);
        function b(t, n) {
          if (t.length) {
            var r = new GT({
              culling: true,
              segmentIgnoreThreshold: 1,
              shape: {
                paths: t
              }
            });
            f.add(r);
            IV(e, r, m, h);
            LV(e, r, u, h, a, m, y);
            if (n) {
              PV(r);
              q(r.states, PV);
            }
          }
        }
        b(_);
        b(v, true);
      });
      t.each(function (t, r) {
        var i = n.get(r);
        var o = i.dataIdx;
        var s = i.regionModel;
        RV(e, t, r, s, a, o);
        zV(e, t, r, s, a);
        BV(e, t, r, s, a);
      }, this);
    };
    e.prototype._buildSVG = function (e) {
      var t = e.geo.map;
      var n = e.transformInfoRaw;
      this._svgGroup.x = n.x;
      this._svgGroup.y = n.y;
      this._svgGroup.scaleX = n.scaleX;
      this._svgGroup.scaleY = n.scaleY;
      if (this._svgResourceChanged(t)) {
        this._freeSVG();
        this._useSVG(t);
      }
      var r = this._svgDispatcherMap = Z();
      var i = false;
      q(this._svgGraphicRecord.named, function (t) {
        var n = t.name;
        var a = e.mapOrGeoModel;
        var o = e.data;
        var s = t.svgNodeTagLower;
        var c = t.el;
        var l = o ? o.indexOfName(n) : null;
        var u = a.getRegionModel(n);
        if (kV.get(s) != null && c instanceof zb) {
          IV(e, c, l, u);
        }
        if (c instanceof zb) {
          c.culling = true;
        }
        var d = u.get(`silent`, true);
        if (d != null) {
          c.silent = d;
        }
        c.z2EmphasisLift = 0;
        if (!t.namedFrom) {
          if (jV.get(s) != null) {
            LV(e, c, n, u, a, l, null);
          }
          RV(e, c, n, u, a, l);
          zV(e, c, n, u, a);
          if (AV.get(s) != null) {
            if (BV(e, c, n, u, a) === `self`) {
              i = true;
            }
            (r.get(n) || r.set(n, [])).push(c);
          }
        }
      }, this);
      this._enableBlurEntireSVG(i, e);
    };
    e.prototype._enableBlurEntireSVG = function (e, t) {
      if (e && t.isGeo) {
        var n = t.mapOrGeoModel.getModel([`blur`, `itemStyle`]).getItemStyle().opacity;
        this._svgGraphicRecord.root.traverse(function (e) {
          if (!e.isGroup) {
            sw(e);
            var t = e.ensureState(`blur`).style || {};
            if (t.opacity == null && n != null) {
              t.opacity = n;
            }
            e.ensureState(`emphasis`);
          }
        });
      }
    };
    e.prototype.remove = function () {
      this._regionsGroup.removeAll();
      this._regionsGroupByName = null;
      this._svgGroup.removeAll();
      this._freeSVG();
      this._controller.dispose();
      this._controllerHost = null;
    };
    e.prototype.findHighDownDispatchers = function (e, t) {
      if (e == null) {
        return [];
      }
      var n = t.coordinateSystem;
      if (n.resourceType === `geoJSON`) {
        var r = this._regionsGroupByName;
        if (r) {
          var i = r.get(e);
          if (i) {
            return [i];
          } else {
            return [];
          }
        }
      } else if (n.resourceType === `geoSVG`) {
        return this._svgDispatcherMap && this._svgDispatcherMap.get(e) || [];
      }
    };
    e.prototype._svgResourceChanged = function (e) {
      return this._svgMapName !== e;
    };
    e.prototype._useSVG = function (e) {
      var t = DV.getGeoResource(e);
      if (t && t.type === `geoSVG`) {
        var n = t.useGraphic(this.uid);
        this._svgGroup.add(n.root);
        this._svgGraphicRecord = n;
        this._svgMapName = e;
      }
    };
    e.prototype._freeSVG = function () {
      var e = this._svgMapName;
      if (e != null) {
        var t = DV.getGeoResource(e);
        if (t && t.type === `geoSVG`) {
          t.freeGraphic(this.uid);
        }
        this._svgGraphicRecord = null;
        this._svgDispatcherMap = null;
        this._svgGroup.removeAll();
        this._svgMapName = null;
      }
    };
    e.prototype._updateController = function (e, t, n, r) {
      var i = e.coordinateSystem;
      var a = this._controller;
      var o = this._controllerHost;
      o.zoomLimit = e.get(`scaleLimit`);
      o.zoom = i.getZoom();
      a.enable(e.get(`roam`) || false, {
        api: r,
        zInfo: {
          component: e
        },
        triggerInfo: {
          roamTrigger: e.get(`roamTrigger`),
          isInSelf: function (e, t, n) {
            return i.containPoint([t, n]);
          },
          isInClip: function (e, n, r) {
            return !t || t.contain(n, r);
          }
        }
      });
      var s = e.mainType;
      function c() {
        var t = {
          type: `geoRoam`,
          componentType: s
        };
        t[`${s}Id`] = e.id;
        return t;
      }
      a.off(`pan`).on(`pan`, function (e) {
        this._mouseDownFlag = false;
        pB(o, e.dx, e.dy);
        r.dispatchAction(K(c(), {
          dx: e.dx,
          dy: e.dy,
          animation: {
            duration: 0
          }
        }));
      }, this);
      a.off(`zoom`).on(`zoom`, function (e) {
        this._mouseDownFlag = false;
        mB(o, e.scale, e.originX, e.originY);
        r.dispatchAction(K(c(), {
          totalZoom: o.zoom,
          zoom: e.scale,
          originX: e.originX,
          originY: e.originY,
          animation: {
            duration: 0
          }
        }));
      }, this);
    };
    e.prototype.resetForLabelLayout = function () {
      this.group.traverse(function (e) {
        var t = e.getTextContent();
        if (t) {
          t.ignore = MV(t).ignore;
        }
      });
    };
    e.prototype._updateMapSelectHandler = function (e, t, n, r) {
      var i = this;
      t.off(`mousedown`);
      t.off(`click`);
      if (e.get(`selectedMode`)) {
        t.on(`mousedown`, function () {
          i._mouseDownFlag = true;
        });
        t.on(`click`, function (e) {
          i._mouseDownFlag &&= false;
        });
      }
    };
    return e;
  }();
  function IV(e, t, n, r) {
    var i = r.getModel(`itemStyle`);
    var a = r.getModel([`emphasis`, `itemStyle`]);
    var o = r.getModel([`blur`, `itemStyle`]);
    var s = r.getModel([`select`, `itemStyle`]);
    var c = NV(i);
    var l = NV(a);
    var u = NV(s);
    var d = NV(o);
    var f = e.data;
    if (f) {
      var p = f.getItemVisual(n, `style`);
      var m = f.getItemVisual(n, `decal`);
      if (e.isVisualEncodedByVisualMap && p.fill) {
        c.fill = p.fill;
      }
      if (m) {
        c.decal = oL(m, e.api);
      }
    }
    t.setStyle(c);
    t.style.strokeNoScale = true;
    t.ensureState(`emphasis`).style = l;
    t.ensureState(`select`).style = u;
    t.ensureState(`blur`).style = d;
    sw(t);
  }
  function LV(e, t, n, r, i, a, o) {
    var s = e.data;
    var c = e.isGeo;
    var l = s && isNaN(s.get(s.mapDimension(`value`), a));
    var u = s && s.getItemLayout(a);
    if (c || l || u && u.showLabel) {
      var d = c ? n : a;
      var f = undefined;
      if (!s || a >= 0) {
        f = i;
      }
      var p = o ? {
        normal: {
          align: `center`,
          verticalAlign: `middle`
        }
      } : null;
      lD(t, uD(r), {
        labelFetcher: f,
        labelDataIndex: d,
        defaultText: n
      }, p);
      var m = t.getTextContent();
      if (m && (MV(m).ignore = m.ignore, t.textConfig && o)) {
        var h = t.getBoundingRect().clone();
        t.textConfig.layoutRect = h;
        t.textConfig.position = [`${(o[0] - h.x) / h.width * 100}%`, `${(o[1] - h.y) / h.height * 100}%`];
      }
      t.disableLabelAnimation = true;
    } else {
      t.removeTextContent();
      t.removeTextConfig();
      t.disableLabelAnimation = null;
    }
  }
  function RV(e, t, n, r, i, a) {
    if (e.data) {
      e.data.setItemGraphicEl(a, t);
    } else {
      jC(t).eventData = {
        componentType: `geo`,
        componentIndex: i.componentIndex,
        geoIndex: i.componentIndex,
        name: n,
        region: r && r.option || {}
      };
    }
  }
  function zV(e, t, n, r, i) {
    if (!e.data) {
      YE({
        el: t,
        componentModel: i,
        itemName: n,
        itemTooltipOption: r.get(`tooltip`)
      });
    }
  }
  function BV(e, t, n, r, i) {
    t.highDownSilentOnTouch = !!i.get(`selectedMode`);
    var a = r.getModel(`emphasis`);
    var o = a.get(`focus`);
    kw(t, o, a.get(`blurScope`), a.get(`disabled`));
    if (e.isGeo) {
      Nw(t, i, n);
    }
    return o;
  }
  function VV(e, t, n) {
    var r = [];
    var i;
    function a() {
      i = [];
    }
    function o() {
      if (i.length) {
        r.push(i);
        i = [];
      }
    }
    var s = t({
      polygonStart: a,
      polygonEnd: o,
      lineStart: a,
      lineEnd: o,
      point: function (e, t) {
        if (isFinite(e) && isFinite(t)) {
          i.push([e, t]);
        }
      },
      sphere: function () {}
    });
    if (!n) {
      s.polygonStart();
    }
    q(e, function (e) {
      s.lineStart();
      for (var t = 0; t < e.length; t++) {
        s.point(e[t][0], e[t][1]);
      }
      s.lineEnd();
    });
    if (!n) {
      s.polygonEnd();
    }
    return r;
  }
  var HV = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.prototype.render = function (e, t, n, r) {
      if (!r || r.type !== `mapToggleSelect` || r.from !== this.uid) {
        var i = this.group;
        i.removeAll();
        if (!e.getHostGeoModel()) {
          if (this._mapDraw && r && r.type === `geoRoam`) {
            this._mapDraw.resetForLabelLayout();
          }
          if (r && r.type === `geoRoam` && r.componentType === `series` && r.seriesId === e.id) {
            var a = this._mapDraw;
            if (a) {
              i.add(a.group);
            }
          } else if (e.needsDrawMap) {
            var a = this._mapDraw || new FV(n);
            i.add(a.group);
            a.draw(e, t, n, this, r);
            this._mapDraw = a;
          } else {
            if (this._mapDraw) {
              this._mapDraw.remove();
            }
            this._mapDraw = null;
          }
          if (e.get(`showLegendSymbol`) && t.getComponent(`legend`)) {
            this._renderSymbols(e, t, n);
          }
        }
      }
    };
    t.prototype.remove = function () {
      if (this._mapDraw) {
        this._mapDraw.remove();
      }
      this._mapDraw = null;
      this.group.removeAll();
    };
    t.prototype.dispose = function () {
      if (this._mapDraw) {
        this._mapDraw.remove();
      }
      this._mapDraw = null;
    };
    t.prototype._renderSymbols = function (e, t, n) {
      var r = e.originalData;
      var i = this.group;
      r.each(r.mapDimension(`value`), function (t, n) {
        if (!isNaN(t)) {
          var a = r.getItemLayout(n);
          if (!!a && !!a.point) {
            var o = a.point;
            var s = a.offset;
            var c = new cT({
              style: {
                fill: e.getData().getVisual(`style`).fill
              },
              shape: {
                cx: o[0] + s * 9,
                cy: o[1],
                r: 3
              },
              silent: true,
              z2: 8 + (s ? 0 : 11)
            });
            if (!s) {
              var l = e.mainSeries.getData();
              var u = r.getName(n);
              var d = l.indexOfName(u);
              var f = r.getItemModel(n);
              var p = f.getModel(`label`);
              var m = l.getItemGraphicEl(d);
              lD(c, uD(f), {
                labelFetcher: {
                  getFormattedLabel: function (t, n) {
                    return e.getFormattedLabel(d, n);
                  }
                },
                defaultText: u
              });
              c.disableLabelAnimation = true;
              if (!p.get(`position`)) {
                c.setTextConfig({
                  position: `bottom`
                });
              }
              m.onHoverStateChange = function (e) {
                tw(c, e);
              };
            }
            i.add(c);
          }
        }
      });
    };
    t.type = `map`;
    return t;
  }(FM);
  var UV = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      n.needsDrawMap = false;
      n.seriesGroup = [];
      n.getTooltipPosition = function (e) {
        if (e != null) {
          var t = this.getData().getName(e);
          var n = this.coordinateSystem;
          var r = n.getRegion(t);
          return r && n.dataToPoint(r.getCenter());
        }
      };
      return n;
    }
    t.prototype.getInitialData = function (e) {
      var t = hN(this, {
        coordDimensions: [`value`],
        encodeDefaulter: sg(JD, this)
      });
      var n = Z();
      var r = [];
      for (var i = 0, a = t.count(); i < a; i++) {
        var o = t.getName(i);
        n.set(o, i);
      }
      q(DV.load(this.getMapType(), this.option.nameMap, this.option.nameProperty).regions, function (e) {
        var i = e.name;
        var a = n.get(i);
        var o = e.properties && e.properties.echartsStyle;
        var s;
        if (a == null) {
          s = {
            name: i
          };
          r.push(s);
        } else {
          s = t.getRawDataItem(a);
        }
        if (o) {
          Jh(s, o);
        }
      });
      t.appendData(r);
      return t;
    };
    t.prototype.getHostGeoModel = function () {
      if (Ak(this).kind !== kk.boxCoordSys) {
        return this.getReferringComponents(`geo`, {
          useDefault: false,
          enableAll: false,
          enableNone: false
        }).models[0];
      }
    };
    t.prototype.getMapType = function () {
      return (this.getHostGeoModel() || this).option.map;
    };
    t.prototype.getRawValue = function (e) {
      var t = this.getData();
      return t.get(t.mapDimension(`value`), e);
    };
    t.prototype.getRegionModel = function (e) {
      var t = this.getData();
      return t.getItemModel(t.indexOfName(e));
    };
    t.prototype.formatTooltip = function (e, t, n) {
      var r = this.getData();
      var i = this.getRawValue(e);
      var a = r.getName(e);
      for (var o = this.seriesGroup, s = [], c = 0; c < o.length; c++) {
        var l = o[c].originalData.indexOfName(a);
        var u = r.mapDimension(`value`);
        if (!isNaN(o[c].originalData.get(u, l))) {
          s.push(o[c].name);
        }
      }
      return Rj(`section`, {
        header: s.join(`, `),
        noHeader: !s.length,
        blocks: [Rj(`nameValue`, {
          name: a,
          value: i
        })]
      });
    };
    t.prototype.setZoom = function (e) {
      this.option.zoom = e;
    };
    t.prototype.setCenter = function (e) {
      this.option.center = e;
    };
    t.prototype.getLegendIcon = function (e) {
      var t = e.icon || `roundRect`;
      var n = yM(t, 0, 0, e.itemWidth, e.itemHeight, e.itemStyle.fill);
      n.setStyle(e.itemStyle);
      n.style.stroke = `none`;
      if (t.indexOf(`empty`) > -1) {
        n.style.stroke = n.style.fill;
        n.style.fill = kj.color.neutral00;
        n.style.lineWidth = 2;
      }
      return n;
    };
    t.type = `series.map`;
    t.dependencies = [`geo`];
    t.layoutMode = `box`;
    t.defaultOption = {
      z: 2,
      coordinateSystem: `geo`,
      map: ``,
      left: `center`,
      top: `center`,
      aspectScale: null,
      showLegendSymbol: true,
      boundingCoords: null,
      center: null,
      zoom: 1,
      scaleLimit: null,
      selectedMode: true,
      label: {
        show: false,
        color: kj.color.tertiary
      },
      itemStyle: {
        borderWidth: 0.5,
        borderColor: kj.color.border,
        areaColor: kj.color.background
      },
      emphasis: {
        label: {
          show: true,
          color: kj.color.primary
        },
        itemStyle: {
          areaColor: kj.color.highlight
        }
      },
      select: {
        label: {
          show: true,
          color: kj.color.primary
        },
        itemStyle: {
          color: kj.color.highlight
        }
      },
      nameProperty: `name`
    };
    return t;
  }(iM);
  function WV(e, t) {
    var n = {};
    q(e, function (e) {
      e.each(e.mapDimension(`value`), function (t, r) {
        var i = `ec-${e.getName(r)}`;
        n[i] = n[i] || [];
        if (!isNaN(t)) {
          n[i].push(t);
        }
      });
    });
    return e[0].map(e[0].mapDimension(`value`), function (r, i) {
      var a = `ec-${e[0].getName(i)}`;
      var o = 0;
      var s = Infinity;
      var c = -Infinity;
      for (var l = n[a].length, u = 0; u < l; u++) {
        s = Math.min(s, n[a][u]);
        c = Math.max(c, n[a][u]);
        o += n[a][u];
      }
      var d = t === `min` ? s : t === `max` ? c : t === `average` ? o / l : o;
      if (l === 0) {
        return NaN;
      } else {
        return d;
      }
    });
  }
  function GV(e) {
    var t = {};
    e.eachSeriesByType(`map`, function (e) {
      var n = e.getHostGeoModel();
      var r = n ? `o${n.id}` : `i${e.getMapType()}`;
      (t[r] = t[r] || []).push(e);
    });
    q(t, function (e, t) {
      var n = WV(tg(e, function (e) {
        return e.getData();
      }), e[0].get(`mapValueCalculation`));
      for (var r = 0; r < e.length; r++) {
        e[r].originalData = e[r].getData();
      }
      for (var r = 0; r < e.length; r++) {
        e[r].seriesGroup = e;
        e[r].needsDrawMap = r === 0 && !e[r].getHostGeoModel();
        e[r].setData(n.cloneShallow());
        e[r].mainSeries = e[0];
      }
    });
  }
  function KV(e) {
    var t = {};
    e.eachSeriesByType(`map`, function (n) {
      var r = n.getMapType();
      if (!n.getHostGeoModel() && !t[r]) {
        var i = {};
        q(n.seriesGroup, function (t) {
          var n = t.coordinateSystem;
          var r = t.originalData;
          if (t.get(`showLegendSymbol`) && e.getComponent(`legend`)) {
            r.each(r.mapDimension(`value`), function (e, t) {
              var a = r.getName(t);
              var o = n.getRegion(a);
              if (!!o && !isNaN(e)) {
                var s = i[a] || 0;
                var c = n.dataToPoint(o.getCenter());
                i[a] = s + 1;
                r.setItemLayout(t, {
                  point: c,
                  offset: s
                });
              }
            });
          }
        });
        var a = n.getData();
        a.each(function (e) {
          var t = a.getName(e);
          var n = a.getItemLayout(e) || {};
          n.showLabel = !i[t];
          a.setItemLayout(e, n);
        });
        t[r] = true;
      }
    });
  }
  var qV = Nv;
  var JV = function (e) {
    G(t, e);
    function t(t, n) {
      var r = e.call(this) || this;
      r.type = `view`;
      r.dimensions = [`x`, `y`];
      r._roamTransformable = new Uv();
      r._rawTransformable = new Uv();
      r.name = t;
      r._opt = n;
      return r;
    }
    t.prototype.setBoundingRect = function (e, t, n, r) {
      this._rect = new Q(e, t, n, r);
      this._updateCenterAndZoom();
      return this._rect;
    };
    t.prototype.getBoundingRect = function () {
      return this._rect;
    };
    t.prototype.setViewRect = function (e, t, n, r) {
      this._transformTo(e, t, n, r);
      this._viewRect = new Q(e, t, n, r);
    };
    t.prototype._transformTo = function (e, t, n, r) {
      var i = this.getBoundingRect();
      var a = this._rawTransformable;
      a.transform = i.calculateTransform(new Q(e, t, n, r));
      var o = a.parent;
      a.parent = null;
      a.decomposeTransform();
      a.parent = o;
      this._updateTransform();
    };
    t.prototype.setCenter = function (e) {
      var t = this._opt;
      if (t && t.api && t.ecModel && t.ecModel.getShallow(`legacyViewCoordSysCenterBase`) && e) {
        e = [MS(e[0], t.api.getWidth()), MS(e[1], t.api.getWidth())];
      }
      this._centerOption = qh(e);
      this._updateCenterAndZoom();
    };
    t.prototype.setZoom = function (e) {
      this._zoom = vB(e || 1, this.zoomLimit);
      this._updateCenterAndZoom();
    };
    t.prototype.getDefaultCenter = function () {
      var e = this.getBoundingRect();
      return [e.x + e.width / 2, e.y + e.height / 2];
    };
    t.prototype.getCenter = function () {
      return this._center || this.getDefaultCenter();
    };
    t.prototype.getZoom = function () {
      return this._zoom || 1;
    };
    t.prototype.getRoamTransform = function () {
      return this._roamTransformable.getLocalTransform();
    };
    t.prototype._updateCenterAndZoom = function () {
      var e = this._centerOption;
      var t = this._rect;
      if (e && t) {
        this._center = [MS(e[0], t.width, t.x), MS(e[1], t.height, t.y)];
      }
      var n = this._rawTransformable.getLocalTransform();
      var r = this._roamTransformable;
      var i = this.getDefaultCenter();
      var a = this.getCenter();
      var o = this.getZoom();
      a = Nv([], a, n);
      i = Nv([], i, n);
      r.originX = a[0];
      r.originY = a[1];
      r.x = i[0] - a[0];
      r.y = i[1] - a[1];
      r.scaleX = r.scaleY = o;
      this._updateTransform();
    };
    t.prototype._updateTransform = function () {
      var e = this._roamTransformable;
      var t = this._rawTransformable;
      t.parent = e;
      e.updateTransform();
      t.updateTransform();
      p_(this.transform ||= [], t.transform || d_());
      this._rawTransform = t.getLocalTransform();
      this.invTransform = this.invTransform || [];
      v_(this.invTransform, this.transform);
      this.decomposeTransform();
    };
    t.prototype.getTransformInfo = function () {
      var e = this._rawTransformable;
      var t = this._roamTransformable;
      var n = new Uv();
      n.transform = t.transform;
      n.decomposeTransform();
      return {
        roam: {
          x: n.x,
          y: n.y,
          scaleX: n.scaleX,
          scaleY: n.scaleY
        },
        raw: {
          x: e.x,
          y: e.y,
          scaleX: e.scaleX,
          scaleY: e.scaleY
        }
      };
    };
    t.prototype.getViewRect = function () {
      return this._viewRect;
    };
    t.prototype.getViewRectAfterRoam = function () {
      var e = this.getBoundingRect().clone();
      e.applyTransform(this.transform);
      return e;
    };
    t.prototype.dataToPoint = function (e, t, n) {
      var r = t ? this._rawTransform : this.transform;
      n ||= [];
      if (r) {
        return qV(n, e, r);
      } else {
        return xv(n, e);
      }
    };
    t.prototype.pointToData = function (e, t, n) {
      n ||= [];
      var r = this.invTransform;
      if (r) {
        return qV(n, e, r);
      } else {
        n[0] = e[0];
        n[1] = e[1];
        return n;
      }
    };
    t.prototype.convertToPixel = function (e, t, n) {
      var r = YV(t);
      if (r === this) {
        return r.dataToPoint(n);
      } else {
        return null;
      }
    };
    t.prototype.convertFromPixel = function (e, t, n) {
      var r = YV(t);
      if (r === this) {
        return r.pointToData(n);
      } else {
        return null;
      }
    };
    t.prototype.containPoint = function (e) {
      return this.getViewRectAfterRoam().contain(e[0], e[1]);
    };
    t.dimensions = [`x`, `y`];
    return t;
  }(Uv);
  function YV(e) {
    var t = e.seriesModel;
    if (t) {
      return t.coordinateSystem;
    } else {
      return null;
    }
  }
  var XV = {
    geoJSON: {
      aspectScale: 0.75,
      invertLongitute: true
    },
    geoSVG: {
      aspectScale: 1,
      invertLongitute: false
    }
  };
  var ZV = [`lng`, `lat`];
  var QV = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this, t, {
        api: r.api,
        ecModel: r.ecModel
      }) || this;
      i.dimensions = ZV;
      i.type = `geo`;
      i._nameCoordMap = Z();
      i.map = n;
      var a = r.projection;
      var o = DV.load(n, r.nameMap, r.nameProperty);
      var s = DV.getGeoResource(n);
      i.resourceType = s ? s.type : null;
      var c = i.regions = o.regions;
      var l = XV[s.type];
      i._regionsMap = o.regionsMap;
      i.regions = o.regions;
      i.projection = a;
      var u;
      if (a) {
        for (var d = 0; d < c.length; d++) {
          var f = c[d].getBoundingRect(a);
          u ||= f.clone();
          u.union(f);
        }
      } else {
        u = o.boundingRect;
      }
      i.setBoundingRect(u.x, u.y, u.width, u.height);
      i.aspectScale = a ? 1 : vg(r.aspectScale, l.aspectScale);
      i._invertLongitute = a ? false : l.invertLongitute;
      return i;
    }
    t.prototype._transformTo = function (e, t, n, r) {
      var i = this.getBoundingRect();
      var a = this._invertLongitute;
      i = i.clone();
      if (a) {
        i.y = -i.y - i.height;
      }
      var o = this._rawTransformable;
      o.transform = i.calculateTransform(new Q(e, t, n, r));
      var s = o.parent;
      o.parent = null;
      o.decomposeTransform();
      o.parent = s;
      if (a) {
        o.scaleY = -o.scaleY;
      }
      this._updateTransform();
    };
    t.prototype.getRegion = function (e) {
      return this._regionsMap.get(e);
    };
    t.prototype.getRegionByCoord = function (e) {
      for (var t = this.regions, n = 0; n < t.length; n++) {
        var r = t[n];
        if (r.type === `geoJSON` && r.contain(e)) {
          return t[n];
        }
      }
    };
    t.prototype.addGeoCoord = function (e, t) {
      this._nameCoordMap.set(e, t);
    };
    t.prototype.getGeoCoord = function (e) {
      var t = this._regionsMap.get(e);
      return this._nameCoordMap.get(e) || t && t.getCenter();
    };
    t.prototype.dataToPoint = function (e, t, n) {
      if (Y(e)) {
        e = this.getGeoCoord(e);
      }
      if (e) {
        var r = this.projection;
        if (r) {
          e = r.project(e);
        }
        return e && this.projectedToPoint(e, t, n);
      }
    };
    t.prototype.pointToData = function (e, t, n) {
      var r = this.projection;
      if (r) {
        e = r.unproject(e);
      }
      return e && this.pointToProjected(e, n);
    };
    t.prototype.pointToProjected = function (t, n) {
      return e.prototype.pointToData.call(this, t, 0, n);
    };
    t.prototype.projectedToPoint = function (t, n, r) {
      return e.prototype.dataToPoint.call(this, t, n, r);
    };
    t.prototype.convertToPixel = function (e, t, n) {
      var r = $V(t);
      if (r === this) {
        return r.dataToPoint(n);
      } else {
        return null;
      }
    };
    t.prototype.convertFromPixel = function (e, t, n) {
      var r = $V(t);
      if (r === this) {
        return r.pointToData(n);
      } else {
        return null;
      }
    };
    return t;
  }(JV);
  $h(QV, JV);
  function $V(e) {
    var t = e.geoModel;
    var n = e.seriesModel;
    if (t) {
      return t.coordinateSystem;
    } else if (n) {
      return n.coordinateSystem || (n.getReferringComponents(`geo`, EC).models[0] || {}).coordinateSystem;
    } else {
      return null;
    }
  }
  function eH(e, t) {
    var n = e.get(`boundingCoords`);
    if (n != null) {
      var r = n[0];
      var i = n[1];
      if (isFinite(r[0]) && isFinite(r[1]) && isFinite(i[0]) && isFinite(i[1])) {
        var a = this.projection;
        if (a) {
          var o = r[0];
          var s = r[1];
          var c = i[0];
          var l = i[1];
          r = [Infinity, Infinity];
          i = [-Infinity, -Infinity];
          function u(e, t, n, o) {
            var s = n - e;
            var c = o - t;
            for (var l = 0; l <= 100; l++) {
              var u = l / 100;
              var d = a.project([e + s * u, t + c * u]);
              Pv(r, r, d);
              Fv(i, i, d);
            }
          }
          u(o, s, c, s);
          u(c, s, c, l);
          u(c, l, o, l);
          u(o, l, c, s);
        }
        this.setBoundingRect(r[0], r[1], i[0] - r[0], i[1] - r[1]);
      }
    }
    var d = this.getBoundingRect();
    var f = e.get(`layoutCenter`);
    var p = e.get(`layoutSize`);
    var m = XA(e, t).refContainer;
    var h = d.width / d.height * this.aspectScale;
    var g = false;
    var _;
    var v;
    if (f && p) {
      _ = [MS(f[0], m.width) + m.x, MS(f[1], m.height) + m.y];
      v = MS(p, Math.min(m.width, m.height));
      if (!isNaN(_[0]) && !isNaN(_[1]) && !isNaN(v)) {
        g = true;
      }
    }
    var y;
    if (g) {
      y = {};
      if (h > 1) {
        y.width = v;
        y.height = v / h;
      } else {
        y.height = v;
        y.width = v * h;
      }
      y.y = _[1] - y.height / 2;
      y.x = _[0] - y.width / 2;
    } else {
      var b = e.getBoxLayoutParams();
      b.aspect = h;
      y = qA(b, m);
      y = JA(e, y, h);
    }
    this.setViewRect(y.x, y.y, y.width, y.height);
    this.setCenter(e.get(`center`));
    this.setZoom(e.get(`zoom`));
  }
  function tH(e, t) {
    q(t.get(`geoCoord`), function (t, n) {
      e.addGeoCoord(n, t);
    });
  }
  var nH = new (function () {
    function e() {
      this.dimensions = ZV;
    }
    e.prototype.create = function (e, t) {
      var n = [];
      function r(e) {
        return {
          nameProperty: e.get(`nameProperty`),
          aspectScale: e.get(`aspectScale`),
          projection: e.get(`projection`)
        };
      }
      e.eachComponent(`geo`, function (i, a) {
        var o = i.get(`map`);
        var s = new QV(o + a, o, K({
          nameMap: i.get(`nameMap`),
          api: t,
          ecModel: e
        }, r(i)));
        s.zoomLimit = i.get(`scaleLimit`);
        n.push(s);
        i.coordinateSystem = s;
        s.model = i;
        s.resize = eH;
        s.resize(i, t);
      });
      e.eachSeries(function (e) {
        jk({
          targetModel: e,
          coordSysType: `geo`,
          coordSysProvider: function () {
            var t = e.subType === `map` ? e.getHostGeoModel() : e.getReferringComponents(`geo`, EC).models[0];
            return t && t.coordinateSystem;
          },
          allowNotFound: true
        });
      });
      var i = {};
      e.eachSeriesByType(`map`, function (e) {
        if (!e.getHostGeoModel()) {
          var t = e.getMapType();
          i[t] = i[t] || [];
          i[t].push(e);
        }
      });
      q(i, function (i, a) {
        var o = new QV(a, a, K({
          nameMap: Yh(tg(i, function (e) {
            return e.get(`nameMap`);
          })),
          api: t,
          ecModel: e
        }, r(i[0])));
        o.zoomLimit = _g.apply(null, tg(i, function (e) {
          return e.get(`scaleLimit`);
        }));
        n.push(o);
        o.resize = eH;
        o.resize(i[0], t);
        q(i, function (e) {
          e.coordinateSystem = o;
          tH(o, e);
        });
      });
      return n;
    };
    e.prototype.getFilledRegions = function (e, t, n, r) {
      for (var i = (e || []).slice(), a = Z(), o = 0; o < i.length; o++) {
        a.set(i[o].name, i[o]);
      }
      q(DV.load(t, n, r).regions, function (e) {
        var t = e.name;
        var n = a.get(t);
        var r = e.properties && e.properties.echartsStyle;
        if (!n) {
          n = {
            name: t
          };
          i.push(n);
        }
        if (r) {
          Jh(n, r);
        }
      });
      return i;
    };
    return e;
  }())();
  var rH = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.prototype.init = function (e, t, n) {
      this.mergeDefaultAndTheme(e, n);
      var r = DV.getGeoResource(e.map);
      if (r && r.type === `geoJSON`) {
        var i = e.itemStyle = e.itemStyle || {};
        if (!(`color` in i)) {
          i.color = e.defaultItemStyleColor || kj.color.backgroundTint;
        }
      }
      rC(e, `label`, [`show`]);
    };
    t.prototype.optionUpdated = function () {
      var e = this;
      var t = this.option;
      t.regions = nH.getFilledRegions(t.regions, t.map, t.nameMap, t.nameProperty);
      var n = {};
      this._optionModelMap = ng(t.regions || [], function (t, r) {
        var i = r.name;
        if (i) {
          t.set(i, new MD(r, e, e.ecModel));
          if (r.selected) {
            n[i] = true;
          }
        }
        return t;
      }, Z());
      t.selectedMap ||= n;
    };
    t.prototype.getRegionModel = function (e) {
      return this._optionModelMap.get(e) || new MD(null, this, this.ecModel);
    };
    t.prototype.getFormattedLabel = function (e, t) {
      var n = this.getRegionModel(e);
      var r = t === `normal` ? n.get([`label`, `formatter`]) : n.get([`emphasis`, `label`, `formatter`]);
      var i = {
        name: e
      };
      if (cg(r)) {
        i.status = t;
        return r(i);
      }
      if (Y(r)) {
        return r.replace(`{a}`, e ?? ``);
      }
    };
    t.prototype.setZoom = function (e) {
      this.option.zoom = e;
    };
    t.prototype.setCenter = function (e) {
      this.option.center = e;
    };
    t.prototype.select = function (e) {
      var t = this.option;
      var n = t.selectedMode;
      if (n) {
        if (n !== `multiple`) {
          t.selectedMap = null;
        }
        var r = t.selectedMap ||= {};
        r[e] = true;
      }
    };
    t.prototype.unSelect = function (e) {
      var t = this.option.selectedMap;
      if (t) {
        t[e] = false;
      }
    };
    t.prototype.toggleSelected = function (e) {
      this[this.isSelected(e) ? `unSelect` : `select`](e);
    };
    t.prototype.isSelected = function (e) {
      var t = this.option.selectedMap;
      return !!t && !!t[e];
    };
    t.type = `geo`;
    t.layoutMode = `box`;
    t.defaultOption = {
      z: 0,
      show: true,
      left: `center`,
      top: `center`,
      aspectScale: null,
      silent: false,
      map: ``,
      boundingCoords: null,
      center: null,
      zoom: 1,
      scaleLimit: null,
      label: {
        show: false,
        color: kj.color.tertiary
      },
      itemStyle: {
        borderWidth: 0.5,
        borderColor: kj.color.border
      },
      emphasis: {
        label: {
          show: true,
          color: kj.color.primary
        },
        itemStyle: {
          color: kj.color.highlight
        }
      },
      select: {
        label: {
          show: true,
          color: kj.color.primary
        },
        itemStyle: {
          color: kj.color.highlight
        }
      },
      regions: []
    };
    return t;
  }(nj);
  var iH = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      n.focusBlurEnabled = true;
      return n;
    }
    t.prototype.init = function (e, t) {
      this._api = t;
    };
    t.prototype.render = function (e, t, n, r) {
      this._model = e;
      if (!e.get(`show`)) {
        if (this._mapDraw) {
          this._mapDraw.remove();
        }
        this._mapDraw = null;
        return;
      }
      this._mapDraw ||= new FV(n);
      var i = this._mapDraw;
      i.draw(e, t, n, this, r);
      i.group.on(`click`, this._handleRegionClick, this);
      i.group.silent = e.get(`silent`);
      this.group.add(i.group);
      this.updateSelectStatus(e, t, n);
    };
    t.prototype._handleRegionClick = function (e) {
      var t;
      gI(e.target, function (e) {
        return (t = jC(e).eventData) != null;
      }, true);
      if (t) {
        this._api.dispatchAction({
          type: `geoToggleSelect`,
          geoId: this._model.id,
          name: t.name
        });
      }
    };
    t.prototype.updateSelectStatus = function (e, t, n) {
      var r = this;
      this._mapDraw.group.traverse(function (e) {
        var t = jC(e).eventData;
        if (t) {
          if (r._model.isSelected(t.name)) {
            n.enterSelect(e);
          } else {
            n.leaveSelect(e);
          }
          return true;
        }
      });
    };
    t.prototype.findHighDownDispatchers = function (e) {
      return this._mapDraw && this._mapDraw.findHighDownDispatchers(e, this._model);
    };
    t.prototype.dispose = function () {
      if (this._mapDraw) {
        this._mapDraw.remove();
      }
    };
    t.type = `geo`;
    return t;
  }(MF);
  function aH(e, t, n) {
    DV.registerMap(e, t, n);
  }
  function oH(e) {
    e.registerCoordinateSystem(`geo`, nH);
    e.registerComponentModel(rH);
    e.registerComponentView(iH);
    e.registerImpl(`registerMap`, aH);
    e.registerImpl(`getMap`, function (e) {
      return DV.getMapForUser(e);
    });
    function t(t, n) {
      n.update = `geo:updateSelectStatus`;
      e.registerAction(n, function (e, n) {
        var r = {};
        var i = [];
        n.eachComponent({
          mainType: `geo`,
          query: e
        }, function (n) {
          n[t](e.name);
          var a = n.coordinateSystem;
          q(a.regions, function (e) {
            r[e.name] = n.isSelected(e.name) || false;
          });
          var o = [];
          q(r, function (e, t) {
            if (r[t]) {
              o.push(t);
            }
          });
          i.push({
            geoIndex: n.componentIndex,
            name: o
          });
        });
        return {
          selected: r,
          allSelected: i,
          name: e.name
        };
      });
    }
    t(`toggleSelected`, {
      type: `geoToggleSelect`,
      event: `geoselectchanged`
    });
    t(`select`, {
      type: `geoSelect`,
      event: `geoselected`
    });
    t(`unSelect`, {
      type: `geoUnSelect`,
      event: `geounselected`
    });
    e.registerAction({
      type: `geoRoam`,
      event: `geoRoam`,
      update: `updateTransform`
    }, function (e, t, n) {
      var r = e.componentType;
      if (!r) {
        if (e.geoId == null) {
          if (e.seriesId != null) {
            r = `series`;
          }
        } else {
          r = `geo`;
        }
      }
      r ||= `series`;
      t.eachComponent({
        mainType: r,
        query: e
      }, function (t) {
        var n = t.coordinateSystem;
        if (n.type === `geo`) {
          var i = gB(n, e, t.get(`scaleLimit`));
          if (t.setCenter) {
            t.setCenter(i.center);
          }
          if (t.setZoom) {
            t.setZoom(i.zoom);
          }
          if (r === `series`) {
            q(t.seriesGroup, function (e) {
              e.setCenter(i.center);
              e.setZoom(i.zoom);
            });
          }
        }
      });
    });
  }
  function sH(e) {
    XR(oH);
    e.registerChartView(HV);
    e.registerSeriesModel(UV);
    e.registerLayout(KV);
    e.registerProcessor(e.PRIORITY.PROCESSOR.STATISTIC, GV);
    ZM(`map`, e.registerAction);
  }
  var cH = RT.prototype;
  var lH = HT.prototype;
  var uH = function () {
    function e() {
      this.x1 = 0;
      this.y1 = 0;
      this.x2 = 0;
      this.y2 = 0;
      this.percent = 1;
    }
    return e;
  }();
  (function (e) {
    G(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    return t;
  })(uH);
  function dH(e) {
    return isNaN(+e.cpx1) || isNaN(+e.cpy1);
  }
  var fH = function (e) {
    G(t, e);
    function t(t) {
      var n = e.call(this, t) || this;
      n.type = `ec-line`;
      return n;
    }
    t.prototype.getDefaultStyle = function () {
      return {
        stroke: kj.color.neutral99,
        fill: null
      };
    };
    t.prototype.getDefaultShape = function () {
      return new uH();
    };
    t.prototype.buildPath = function (e, t) {
      if (dH(t)) {
        cH.buildPath.call(this, e, t);
      } else {
        lH.buildPath.call(this, e, t);
      }
    };
    t.prototype.pointAt = function (e) {
      if (dH(this.shape)) {
        return cH.pointAt.call(this, e);
      } else {
        return lH.pointAt.call(this, e);
      }
    };
    t.prototype.tangentAt = function (e) {
      var t = this.shape;
      var n = dH(t) ? [t.x2 - t.x1, t.y2 - t.y1] : lH.tangentAt.call(this, e);
      return Ov(n, n);
    };
    return t;
  }(qx);
  var pH = [`fromSymbol`, `toSymbol`];
  function mH(e) {
    return `_${e}Type`;
  }
  function hH(e, t, n) {
    var r = t.getItemVisual(n, e);
    if (!r || r === `none`) {
      return r;
    }
    var i = t.getItemVisual(n, `${e}Size`);
    var a = t.getItemVisual(n, `${e}Rotate`);
    var o = t.getItemVisual(n, `${e}Offset`);
    var s = t.getItemVisual(n, `${e}KeepAspect`);
    var c = bM(i);
    var l = xM(o || 0, c);
    return r + c + l + (a || ``) + (s || ``);
  }
  function gH(e, t, n) {
    var r = t.getItemVisual(n, e);
    if (!!r && r !== `none`) {
      var i = t.getItemVisual(n, `${e}Size`);
      var a = t.getItemVisual(n, `${e}Rotate`);
      var o = t.getItemVisual(n, `${e}Offset`);
      var s = t.getItemVisual(n, `${e}KeepAspect`);
      var c = bM(i);
      var l = xM(o || 0, c);
      var u = yM(r, -c[0] / 2 + l[0], -c[1] / 2 + l[1], c[0], c[1], null, s);
      u.__specifiedRotation = a == null || isNaN(a) ? undefined : +a * Math.PI / 180 || 0;
      u.name = e;
      return u;
    }
  }
  function _H(e) {
    var t = new fH({
      name: `line`,
      subPixelOptimize: true
    });
    vH(t.shape, e);
    return t;
  }
  function vH(e, t) {
    e.x1 = t[0][0];
    e.y1 = t[0][1];
    e.x2 = t[1][0];
    e.y2 = t[1][1];
    e.percent = 1;
    var n = t[2];
    if (n) {
      e.cpx1 = n[0];
      e.cpy1 = n[1];
    } else {
      e.cpx1 = NaN;
      e.cpy1 = NaN;
    }
  }
  var yH = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this) || this;
      i._createLine(t, n, r);
      return i;
    }
    t.prototype._createLine = function (e, t, n) {
      var r = e.hostModel;
      var i = e.getItemLayout(t);
      var a = e.getItemVisual(t, `z2`);
      var o = _H(i);
      o.shape.percent = 0;
      uE(o, {
        z2: vg(a, 0),
        shape: {
          percent: 1
        }
      }, r, t);
      this.add(o);
      q(pH, function (n) {
        var r = gH(n, e, t);
        this.add(r);
        this[mH(n)] = hH(n, e, t);
      }, this);
      this._updateCommonStl(e, t, n);
    };
    t.prototype.updateData = function (e, t, n) {
      var r = e.hostModel;
      var i = this.childOfName(`line`);
      var a = e.getItemLayout(t);
      var o = {
        shape: {}
      };
      vH(o.shape, a);
      lE(i, o, r, t);
      q(pH, function (n) {
        var r = hH(n, e, t);
        var i = mH(n);
        if (this[i] !== r) {
          this.remove(this.childOfName(n));
          var a = gH(n, e, t);
          this.add(a);
        }
        this[i] = r;
      }, this);
      this._updateCommonStl(e, t, n);
    };
    t.prototype.getLinePath = function () {
      return this.childAt(0);
    };
    t.prototype._updateCommonStl = function (e, t, n) {
      var r = e.hostModel;
      var i = this.childOfName(`line`);
      var a = n && n.emphasisLineStyle;
      var o = n && n.blurLineStyle;
      var s = n && n.selectLineStyle;
      var c = n && n.labelStatesModels;
      var l = n && n.emphasisDisabled;
      var u = n && n.focus;
      var d = n && n.blurScope;
      if (!n || e.hasItemOption) {
        var f = e.getItemModel(t);
        var p = f.getModel(`emphasis`);
        a = p.getModel(`lineStyle`).getLineStyle();
        o = f.getModel([`blur`, `lineStyle`]).getLineStyle();
        s = f.getModel([`select`, `lineStyle`]).getLineStyle();
        l = p.get(`disabled`);
        u = p.get(`focus`);
        d = p.get(`blurScope`);
        c = uD(f);
      }
      var m = e.getItemVisual(t, `style`);
      var h = m.stroke;
      i.useStyle(m);
      i.style.fill = null;
      i.style.strokeNoScale = true;
      i.ensureState(`emphasis`).style = a;
      i.ensureState(`blur`).style = o;
      i.ensureState(`select`).style = s;
      q(pH, function (e) {
        var t = this.childOfName(e);
        if (t) {
          t.setColor(h);
          t.style.opacity = m.opacity;
          for (var n = 0; n < LC.length; n++) {
            var r = LC[n];
            var a = i.getState(r);
            if (a) {
              var o = a.style || {};
              var s = t.ensureState(r);
              var c = s.style ||= {};
              if (o.stroke != null) {
                c[t.__isEmptyBrush ? `stroke` : `fill`] = o.stroke;
              }
              if (o.opacity != null) {
                c.opacity = o.opacity;
              }
            }
          }
          t.markRedraw();
        }
      }, this);
      var g = r.getRawValue(t);
      lD(this, c, {
        labelDataIndex: t,
        labelFetcher: {
          getFormattedLabel: function (t, n) {
            return r.getFormattedLabel(t, n, e.dataType);
          }
        },
        inheritColor: h || kj.color.neutral99,
        defaultOpacity: m.opacity,
        defaultText: `${g == null ? e.getName(t) : isFinite(g) ? FS(g) : g}`
      });
      var _ = this.getTextContent();
      if (_) {
        var v = c.normal;
        _.__align = _.style.align;
        _.__verticalAlign = _.style.verticalAlign;
        _.__position = v.get(`position`) || `middle`;
        var y = v.get(`distance`);
        if (!J(y)) {
          y = [y, y];
        }
        _.__labelDistance = y;
      }
      this.setTextConfig({
        position: null,
        local: true,
        inside: false
      });
      kw(this, u, d, l);
    };
    t.prototype.highlight = function () {
      uw(this);
    };
    t.prototype.downplay = function () {
      dw(this);
    };
    t.prototype.updateLayout = function (e, t) {
      this.setLinePoints(e.getItemLayout(t));
    };
    t.prototype.setLinePoints = function (e) {
      var t = this.childOfName(`line`);
      vH(t.shape, e);
      t.dirty();
    };
    t.prototype.beforeUpdate = function () {
      var e = this;
      var t = e.childOfName(`fromSymbol`);
      var n = e.childOfName(`toSymbol`);
      var r = e.getTextContent();
      if (!t && !n && (!r || r.ignore)) {
        return;
      }
      var i = 1;
      for (var a = this.parent; a;) {
        if (a.scaleX) {
          i /= a.scaleX;
        }
        a = a.parent;
      }
      var o = e.childOfName(`line`);
      if (!this.__dirty && !o.__dirty) {
        return;
      }
      var s = o.shape.percent;
      var c = o.pointAt(0);
      var l = o.pointAt(s);
      var u = wv([], l, c);
      Ov(u, u);
      function d(e, t) {
        var n = e.__specifiedRotation;
        if (n == null) {
          var r = o.tangentAt(t);
          e.attr(`rotation`, (t === 1 ? -1 : 1) * Math.PI / 2 - Math.atan2(r[1], r[0]));
        } else {
          e.attr(`rotation`, n);
        }
      }
      if (t) {
        t.setPosition(c);
        d(t, 0);
        t.scaleX = t.scaleY = i * s;
        t.markRedraw();
      }
      if (n) {
        n.setPosition(l);
        d(n, 1);
        n.scaleX = n.scaleY = i * s;
        n.markRedraw();
      }
      if (r && !r.ignore) {
        r.x = r.y = 0;
        r.originX = r.originY = 0;
        var f = undefined;
        var p = undefined;
        var m = r.__labelDistance;
        var h = m[0] * i;
        var g = m[1] * i;
        var _ = s / 2;
        var v = o.tangentAt(_);
        var y = [v[1], -v[0]];
        var b = o.pointAt(_);
        if (y[1] > 0) {
          y[0] = -y[0];
          y[1] = -y[1];
        }
        var x = v[0] < 0 ? -1 : 1;
        if (r.__position !== `start` && r.__position !== `end`) {
          var S = -Math.atan2(v[1], v[0]);
          if (l[0] < c[0]) {
            S = Math.PI + S;
          }
          r.rotation = S;
        }
        var C = undefined;
        switch (r.__position) {
          case `insideStartTop`:
          case `insideMiddleTop`:
          case `insideEndTop`:
          case `middle`:
            C = -g;
            p = `bottom`;
            break;
          case `insideStartBottom`:
          case `insideMiddleBottom`:
          case `insideEndBottom`:
            C = g;
            p = `top`;
            break;
          default:
            C = 0;
            p = `middle`;
        }
        switch (r.__position) {
          case `end`:
            r.x = u[0] * h + l[0];
            r.y = u[1] * g + l[1];
            f = u[0] > 0.8 ? `left` : u[0] < -0.8 ? `right` : `center`;
            p = u[1] > 0.8 ? `top` : u[1] < -0.8 ? `bottom` : `middle`;
            break;
          case `start`:
            r.x = -u[0] * h + c[0];
            r.y = -u[1] * g + c[1];
            f = u[0] > 0.8 ? `right` : u[0] < -0.8 ? `left` : `center`;
            p = u[1] > 0.8 ? `bottom` : u[1] < -0.8 ? `top` : `middle`;
            break;
          case `insideStartTop`:
          case `insideStart`:
          case `insideStartBottom`:
            r.x = h * x + c[0];
            r.y = c[1] + C;
            f = v[0] < 0 ? `right` : `left`;
            r.originX = -h * x;
            r.originY = -C;
            break;
          case `insideMiddleTop`:
          case `insideMiddle`:
          case `insideMiddleBottom`:
          case `middle`:
            r.x = b[0];
            r.y = b[1] + C;
            f = `center`;
            r.originY = -C;
            break;
          case `insideEndTop`:
          case `insideEnd`:
          case `insideEndBottom`:
            r.x = -h * x + l[0];
            r.y = l[1] + C;
            f = v[0] >= 0 ? `right` : `left`;
            r.originX = h * x;
            r.originY = -C;
            break;
        }
        r.scaleX = r.scaleY = i;
        r.setStyle({
          verticalAlign: r.__verticalAlign || p,
          align: r.__align || f
        });
      }
    };
    return t;
  }(oT);
  var bH = function () {
    function e(e) {
      this.group = new oT();
      this._LineCtor = e || yH;
    }
    e.prototype.updateData = function (e) {
      var t = this;
      this._progressiveEls = null;
      var n = this;
      var r = n.group;
      var i = n._lineData;
      n._lineData = e;
      if (!i) {
        r.removeAll();
      }
      var a = SH(e);
      e.diff(i).add(function (n) {
        t._doAdd(e, n, a);
      }).update(function (n, r) {
        t._doUpdate(i, e, r, n, a);
      }).remove(function (e) {
        r.remove(i.getItemGraphicEl(e));
      }).execute();
    };
    e.prototype.updateLayout = function () {
      var e = this._lineData;
      if (e) {
        e.eachItemGraphicEl(function (t, n) {
          t.updateLayout(e, n);
        }, this);
      }
    };
    e.prototype.incrementalPrepareUpdate = function (e) {
      this._seriesScope = SH(e);
      this._lineData = null;
      this.group.removeAll();
    };
    e.prototype.incrementalUpdate = function (e, t) {
      this._progressiveEls = [];
      function n(e) {
        if (!e.isGroup && !xH(e)) {
          e.incremental = true;
          e.ensureState(`emphasis`).hoverLayer = true;
        }
      }
      for (var r = e.start; r < e.end; r++) {
        if (wH(t.getItemLayout(r))) {
          var i = new this._LineCtor(t, r, this._seriesScope);
          i.traverse(n);
          this.group.add(i);
          t.setItemGraphicEl(r, i);
          this._progressiveEls.push(i);
        }
      }
    };
    e.prototype.remove = function () {
      this.group.removeAll();
    };
    e.prototype.eachRendered = function (e) {
      ZE(this._progressiveEls || this.group, e);
    };
    e.prototype._doAdd = function (e, t, n) {
      if (wH(e.getItemLayout(t))) {
        var r = new this._LineCtor(e, t, n);
        e.setItemGraphicEl(t, r);
        this.group.add(r);
      }
    };
    e.prototype._doUpdate = function (e, t, n, r, i) {
      var a = e.getItemGraphicEl(n);
      if (!wH(t.getItemLayout(r))) {
        this.group.remove(a);
        return;
      }
      if (a) {
        a.updateData(t, r, i);
      } else {
        a = new this._LineCtor(t, r, i);
      }
      t.setItemGraphicEl(r, a);
      this.group.add(a);
    };
    return e;
  }();
  function xH(e) {
    return e.animators && e.animators.length > 0;
  }
  function SH(e) {
    var t = e.hostModel;
    var n = t.getModel(`emphasis`);
    return {
      lineStyle: t.getModel(`lineStyle`).getLineStyle(),
      emphasisLineStyle: n.getModel([`lineStyle`]).getLineStyle(),
      blurLineStyle: t.getModel([`blur`, `lineStyle`]).getLineStyle(),
      selectLineStyle: t.getModel([`select`, `lineStyle`]).getLineStyle(),
      emphasisDisabled: n.get(`disabled`),
      blurScope: n.get(`blurScope`),
      focus: n.get(`focus`),
      labelStatesModels: uD(t)
    };
  }
  function CH(e) {
    return isNaN(e[0]) || isNaN(e[1]);
  }
  function wH(e) {
    return e && !CH(e[0]) && !CH(e[1]);
  }
  function TH(e, t) {
    var n = t.rippleEffectColor || t.color;
    e.eachChild(function (e) {
      e.attr({
        z: t.z,
        zlevel: t.zlevel,
        style: {
          stroke: t.brushType === `stroke` ? n : null,
          fill: t.brushType === `fill` ? n : null
        }
      });
    });
  }
  var EH = function (e) {
    G(t, e);
    function t(t, n) {
      var r = e.call(this) || this;
      var i = new CM(t, n);
      var a = new oT();
      r.add(i);
      r.add(a);
      r.updateData(t, n);
      return r;
    }
    t.prototype.stopEffectAnimation = function () {
      this.childAt(1).removeAll();
    };
    t.prototype.startEffectAnimation = function (e) {
      var t = e.symbolType;
      var n = e.color;
      for (var r = e.rippleNumber, i = this.childAt(1), a = 0; a < r; a++) {
        var o = yM(t, -1, -1, 2, 2, n);
        o.attr({
          style: {
            strokeNoScale: true
          },
          z2: 99,
          silent: true,
          scaleX: 0.5,
          scaleY: 0.5
        });
        var s = -a / r * e.period + e.effectOffset;
        o.animate(``, true).when(e.period, {
          scaleX: e.rippleScale / 2,
          scaleY: e.rippleScale / 2
        }).delay(s).start();
        o.animateStyle(true).when(e.period, {
          opacity: 0
        }).delay(s).start();
        i.add(o);
      }
      TH(i, e);
    };
    t.prototype.updateEffectAnimation = function (e) {
      var t = this._effectCfg;
      var n = this.childAt(1);
      for (var r = [`symbolType`, `period`, `rippleScale`, `rippleNumber`], i = 0; i < r.length; i++) {
        var a = r[i];
        if (t[a] !== e[a]) {
          this.stopEffectAnimation();
          this.startEffectAnimation(e);
          return;
        }
      }
      TH(n, e);
    };
    t.prototype.highlight = function () {
      uw(this);
    };
    t.prototype.downplay = function () {
      dw(this);
    };
    t.prototype.getSymbolType = function () {
      var e = this.childAt(0);
      return e && e.getSymbolType();
    };
    t.prototype.updateData = function (e, t) {
      var n = this;
      var r = e.hostModel;
      this.childAt(0).updateData(e, t);
      var i = this.childAt(1);
      var a = e.getItemModel(t);
      var o = e.getItemVisual(t, `symbol`);
      var s = bM(e.getItemVisual(t, `symbolSize`));
      var c = e.getItemVisual(t, `style`);
      var l = c && c.fill;
      var u = a.getModel(`emphasis`);
      i.setScale(s);
      i.traverse(function (e) {
        e.setStyle(`fill`, l);
      });
      var d = xM(e.getItemVisual(t, `symbolOffset`), s);
      if (d) {
        i.x = d[0];
        i.y = d[1];
      }
      i.rotation = (e.getItemVisual(t, `symbolRotate`) || 0) * Math.PI / 180 || 0;
      var f = {};
      f.showEffectOn = r.get(`showEffectOn`);
      f.rippleScale = a.get([`rippleEffect`, `scale`]);
      f.brushType = a.get([`rippleEffect`, `brushType`]);
      f.period = a.get([`rippleEffect`, `period`]) * 1000;
      f.effectOffset = t / e.count();
      f.z = r.getShallow(`z`) || 0;
      f.zlevel = r.getShallow(`zlevel`) || 0;
      f.symbolType = o;
      f.color = l;
      f.rippleEffectColor = a.get([`rippleEffect`, `color`]);
      f.rippleNumber = a.get([`rippleEffect`, `number`]);
      if (f.showEffectOn === `render`) {
        if (this._effectCfg) {
          this.updateEffectAnimation(f);
        } else {
          this.startEffectAnimation(f);
        }
        this._effectCfg = f;
      } else {
        this._effectCfg = null;
        this.stopEffectAnimation();
        this.onHoverStateChange = function (e) {
          if (e === `emphasis`) {
            if (f.showEffectOn !== `render`) {
              n.startEffectAnimation(f);
            }
          } else if (e === `normal` && f.showEffectOn !== `render`) {
            n.stopEffectAnimation();
          }
        };
      }
      this._effectCfg = f;
      kw(this, u.get(`focus`), u.get(`blurScope`), u.get(`disabled`));
    };
    t.prototype.fadeOut = function (e) {
      if (e) {
        e();
      }
    };
    return t;
  }(oT);
  var DH = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.prototype.init = function () {
      this._symbolDraw = new OM(EH);
    };
    t.prototype.render = function (e, t, n) {
      var r = e.getData();
      var i = this._symbolDraw;
      i.updateData(r, {
        clipShape: this._getClipShape(e)
      });
      this.group.add(i.group);
    };
    t.prototype._getClipShape = function (e) {
      var t = e.coordinateSystem;
      var n = t && t.getArea && t.getArea();
      if (e.get(`clip`, true)) {
        return n;
      } else {
        return null;
      }
    };
    t.prototype.updateTransform = function (e, t, n) {
      var r = e.getData();
      this.group.dirty();
      var i = WM(``).reset(e, t, n);
      if (i.progress) {
        i.progress({
          start: 0,
          end: r.count(),
          count: r.count()
        }, r);
      }
      this._symbolDraw.updateLayout();
    };
    t.prototype._updateGroupTransform = function (e) {
      var t = e.coordinateSystem;
      if (t && t.getRoamTransform) {
        this.group.transform = y_(t.getRoamTransform());
        this.group.decomposeTransform();
      }
    };
    t.prototype.remove = function (e, t) {
      if (this._symbolDraw) {
        this._symbolDraw.remove(true);
      }
    };
    t.type = `effectScatter`;
    return t;
  }(FM);
  var OH = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      n.hasSymbolVisual = true;
      return n;
    }
    t.prototype.getInitialData = function (e, t) {
      return Vk(null, this, {
        useEncodeDefaulter: true
      });
    };
    t.prototype.brushSelector = function (e, t, n) {
      return n.point(t.getItemLayout(e));
    };
    t.type = `series.effectScatter`;
    t.dependencies = [`grid`, `polar`];
    t.defaultOption = {
      coordinateSystem: `cartesian2d`,
      z: 2,
      legendHoverLink: true,
      effectType: `ripple`,
      progressive: 0,
      showEffectOn: `render`,
      clip: true,
      rippleEffect: {
        period: 4,
        scale: 2.5,
        brushType: `fill`,
        number: 3
      },
      universalTransition: {
        divideShape: `clone`
      },
      symbolSize: 10
    };
    return t;
  }(iM);
  function kH(e) {
    e.registerChartView(DH);
    e.registerSeriesModel(OH);
    e.registerLayout(WM(`effectScatter`));
  }
  var AH = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this) || this;
      i.add(i.createLine(t, n, r));
      i._updateEffectSymbol(t, n);
      return i;
    }
    t.prototype.createLine = function (e, t, n) {
      return new yH(e, t, n);
    };
    t.prototype._updateEffectSymbol = function (e, t) {
      var n = e.getItemModel(t).getModel(`effect`);
      var r = n.get(`symbolSize`);
      var i = n.get(`symbol`);
      if (!J(r)) {
        r = [r, r];
      }
      var a = e.getItemVisual(t, `style`);
      var o = n.get(`color`) || a && a.stroke;
      var s = this.childAt(1);
      if (this._symbolType !== i) {
        this.remove(s);
        s = yM(i, -0.5, -0.5, 1, 1, o);
        s.z2 = 100;
        s.culling = true;
        this.add(s);
      }
      if (s) {
        s.setStyle(`shadowColor`, o);
        s.setStyle(n.getItemStyle([`color`]));
        s.scaleX = r[0];
        s.scaleY = r[1];
        s.setColor(o);
        this._symbolType = i;
        this._symbolScale = r;
        this._updateEffectAnimation(e, n, t);
      }
    };
    t.prototype._updateEffectAnimation = function (e, t, n) {
      var r = this.childAt(1);
      if (r) {
        var i = e.getItemLayout(n);
        var a = t.get(`period`) * 1000;
        var o = t.get(`loop`);
        var s = t.get(`roundTrip`);
        var c = t.get(`constantSpeed`);
        var l = _g(t.get(`delay`), function (t) {
          return t / e.count() * a / 3;
        });
        r.ignore = true;
        this._updateAnimationPoints(r, i);
        if (c > 0) {
          a = this._getLineLength(r) / c * 1000;
        }
        if (a !== this._period || o !== this._loop || s !== this._roundTrip) {
          r.stopAnimation();
          var u = undefined;
          u = cg(l) ? l(n) : l;
          if (r.__t > 0) {
            u = -a * r.__t;
          }
          this._animateSymbol(r, a, u, o, s);
        }
        this._period = a;
        this._loop = o;
        this._roundTrip = s;
      }
    };
    t.prototype._animateSymbol = function (e, t, n, r, i) {
      if (t > 0) {
        e.__t = 0;
        var a = this;
        var o = e.animate(``, r).when(i ? t * 2 : t, {
          __t: i ? 2 : 1
        }).delay(n).during(function () {
          a._updateSymbolPosition(e);
        });
        if (!r) {
          o.done(function () {
            a.remove(e);
          });
        }
        o.start();
      }
    };
    t.prototype._getLineLength = function (e) {
      return Av(e.__p1, e.__cp1) + Av(e.__cp1, e.__p2);
    };
    t.prototype._updateAnimationPoints = function (e, t) {
      e.__p1 = t[0];
      e.__p2 = t[1];
      e.__cp1 = t[2] || [(t[0][0] + t[1][0]) / 2, (t[0][1] + t[1][1]) / 2];
    };
    t.prototype.updateData = function (e, t, n) {
      this.childAt(0).updateData(e, t, n);
      this._updateEffectSymbol(e, t);
    };
    t.prototype._updateSymbolPosition = function (e) {
      var t = e.__p1;
      var n = e.__p2;
      var r = e.__cp1;
      var i = e.__t < 1 ? e.__t : 2 - e.__t;
      var a = [e.x, e.y];
      var o = a.slice();
      var s = dy;
      var c = fy;
      a[0] = s(t[0], r[0], n[0], i);
      a[1] = s(t[1], r[1], n[1], i);
      var l = e.__t < 1 ? c(t[0], r[0], n[0], i) : c(n[0], r[0], t[0], 1 - i);
      var u = e.__t < 1 ? c(t[1], r[1], n[1], i) : c(n[1], r[1], t[1], 1 - i);
      e.rotation = -Math.atan2(u, l) - Math.PI / 2;
      if (this._symbolType === `line` || this._symbolType === `rect` || this._symbolType === `roundRect`) {
        if (e.__lastT !== undefined && e.__lastT < e.__t) {
          e.scaleY = Av(o, a) * 1.05;
          if (i === 1) {
            a[0] = o[0] + (a[0] - o[0]) / 2;
            a[1] = o[1] + (a[1] - o[1]) / 2;
          }
        } else if (e.__lastT === 1) {
          e.scaleY = Av(t, a) * 2;
        } else {
          e.scaleY = this._symbolScale[1];
        }
      }
      e.__lastT = e.__t;
      e.ignore = false;
      e.x = a[0];
      e.y = a[1];
    };
    t.prototype.updateLayout = function (e, t) {
      this.childAt(0).updateLayout(e, t);
      var n = e.getItemModel(t).getModel(`effect`);
      this._updateEffectAnimation(e, n, t);
    };
    return t;
  }(oT);
  var jH = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this) || this;
      i._createPolyline(t, n, r);
      return i;
    }
    t.prototype._createPolyline = function (e, t, n) {
      var r = new FT({
        shape: {
          points: e.getItemLayout(t)
        }
      });
      this.add(r);
      this._updateCommonStl(e, t, n);
    };
    t.prototype.updateData = function (e, t, n) {
      var r = e.hostModel;
      lE(this.childAt(0), {
        shape: {
          points: e.getItemLayout(t)
        }
      }, r, t);
      this._updateCommonStl(e, t, n);
    };
    t.prototype._updateCommonStl = function (e, t, n) {
      var r = this.childAt(0);
      var i = e.getItemModel(t);
      var a = n && n.emphasisLineStyle;
      var o = n && n.focus;
      var s = n && n.blurScope;
      var c = n && n.emphasisDisabled;
      if (!n || e.hasItemOption) {
        var l = i.getModel(`emphasis`);
        a = l.getModel(`lineStyle`).getLineStyle();
        c = l.get(`disabled`);
        o = l.get(`focus`);
        s = l.get(`blurScope`);
      }
      r.useStyle(e.getItemVisual(t, `style`));
      r.style.fill = null;
      r.style.strokeNoScale = true;
      var u = r.ensureState(`emphasis`);
      u.style = a;
      kw(this, o, s, c);
    };
    t.prototype.updateLayout = function (e, t) {
      this.childAt(0).setShape(`points`, e.getItemLayout(t));
    };
    return t;
  }(oT);
  var MH = function (e) {
    G(t, e);
    function t() {
      var t = e !== null && e.apply(this, arguments) || this;
      t._lastFrame = 0;
      t._lastFramePercent = 0;
      return t;
    }
    t.prototype.createLine = function (e, t, n) {
      return new jH(e, t, n);
    };
    t.prototype._updateAnimationPoints = function (e, t) {
      this._points = t;
      var n = [0];
      var r = 0;
      for (var i = 1; i < t.length; i++) {
        var a = t[i - 1];
        var o = t[i];
        r += Av(a, o);
        n.push(r);
      }
      if (r === 0) {
        this._length = 0;
        return;
      }
      for (var i = 0; i < n.length; i++) {
        n[i] /= r;
      }
      this._offsets = n;
      this._length = r;
    };
    t.prototype._getLineLength = function () {
      return this._length;
    };
    t.prototype._updateSymbolPosition = function (e) {
      var t = e.__t < 1 ? e.__t : 2 - e.__t;
      var n = this._points;
      var r = this._offsets;
      var i = n.length;
      if (r) {
        var a = this._lastFrame;
        var o;
        if (t < this._lastFramePercent) {
          for (o = Math.min(a + 1, i - 1); o >= 0 && !(r[o] <= t); o--);
          o = Math.min(o, i - 2);
        } else {
          for (o = a; o < i && !(r[o] > t); o++);
          o = Math.min(o - 1, i - 2);
        }
        var s = (t - r[o]) / (r[o + 1] - r[o]);
        var c = n[o];
        var l = n[o + 1];
        e.x = c[0] * (1 - s) + s * l[0];
        e.y = c[1] * (1 - s) + s * l[1];
        var u = e.__t < 1 ? l[0] - c[0] : c[0] - l[0];
        var d = e.__t < 1 ? l[1] - c[1] : c[1] - l[1];
        e.rotation = -Math.atan2(d, u) - Math.PI / 2;
        this._lastFrame = o;
        this._lastFramePercent = t;
        e.ignore = false;
      }
    };
    return t;
  }(AH);
  var NH = function () {
    function e() {
      this.polyline = false;
      this.curveness = 0;
      this.segs = [];
    }
    return e;
  }();
  var PH = function (e) {
    G(t, e);
    function t(t) {
      var n = e.call(this, t) || this;
      n._off = 0;
      n.hoverDataIdx = -1;
      return n;
    }
    t.prototype.reset = function () {
      this.notClear = false;
      this._off = 0;
    };
    t.prototype.getDefaultStyle = function () {
      return {
        stroke: kj.color.neutral99,
        fill: null
      };
    };
    t.prototype.getDefaultShape = function () {
      return new NH();
    };
    t.prototype.buildPath = function (e, t) {
      var n = t.segs;
      var r = t.curveness;
      var i;
      if (t.polyline) {
        for (i = this._off; i < n.length;) {
          var a = n[i++];
          if (a > 0) {
            e.moveTo(n[i++], n[i++]);
            for (var o = 1; o < a; o++) {
              e.lineTo(n[i++], n[i++]);
            }
          }
        }
      } else {
        for (i = this._off; i < n.length;) {
          var s = n[i++];
          var c = n[i++];
          var l = n[i++];
          var u = n[i++];
          e.moveTo(s, c);
          if (r > 0) {
            var d = (s + l) / 2 - (c - u) * r;
            var f = (c + u) / 2 - (l - s) * r;
            e.quadraticCurveTo(d, f, l, u);
          } else {
            e.lineTo(l, u);
          }
        }
      }
      if (this.incremental) {
        this._off = i;
        this.notClear = true;
      }
    };
    t.prototype.findDataIndex = function (e, t) {
      var n = this.shape;
      var r = n.segs;
      var i = n.curveness;
      var a = this.style.lineWidth;
      if (n.polyline) {
        var o = 0;
        for (var s = 0; s < r.length;) {
          var c = r[s++];
          if (c > 0) {
            var l = r[s++];
            var u = r[s++];
            for (var d = 1; d < c; d++) {
              var f = r[s++];
              var p = r[s++];
              if (Sx(l, u, f, p, a, e, t)) {
                return o;
              }
            }
          }
          o++;
        }
      } else {
        var o = 0;
        for (var s = 0; s < r.length;) {
          var l = r[s++];
          var u = r[s++];
          var f = r[s++];
          var p = r[s++];
          if (i > 0) {
            if (Tx(l, u, (l + f) / 2 - (u - p) * i, (u + p) / 2 - (f - l) * i, f, p, a, e, t)) {
              return o;
            }
          } else if (Sx(l, u, f, p, a, e, t)) {
            return o;
          }
          o++;
        }
      }
      return -1;
    };
    t.prototype.contain = function (e, t) {
      var n = this.transformCoordToLocal(e, t);
      var r = this.getBoundingRect();
      e = n[0];
      t = n[1];
      if (r.contain(e, t)) {
        return (this.hoverDataIdx = this.findDataIndex(e, t)) >= 0;
      } else {
        this.hoverDataIdx = -1;
        return false;
      }
    };
    t.prototype.getBoundingRect = function () {
      var e = this._rect;
      if (!e) {
        for (var t = this.shape.segs, n = Infinity, r = Infinity, i = -Infinity, a = -Infinity, o = 0; o < t.length;) {
          var s = t[o++];
          var c = t[o++];
          n = Math.min(s, n);
          i = Math.max(s, i);
          r = Math.min(c, r);
          a = Math.max(c, a);
        }
        e = this._rect = new Q(n, r, i, a);
      }
      return e;
    };
    return t;
  }(qx);
  var FH = function () {
    function e() {
      this.group = new oT();
    }
    e.prototype.updateData = function (e) {
      this._clear();
      var t = this._create();
      t.setShape({
        segs: e.getLayout(`linesPoints`)
      });
      this._setCommon(t, e);
    };
    e.prototype.incrementalPrepareUpdate = function (e) {
      this.group.removeAll();
      this._clear();
    };
    e.prototype.incrementalUpdate = function (e, t) {
      var n = this._newAdded[0];
      var r = t.getLayout(`linesPoints`);
      var i = n && n.shape.segs;
      if (i && i.length < 20000) {
        var a = i.length;
        var o = new Float32Array(a + r.length);
        o.set(i);
        o.set(r, a);
        n.setShape({
          segs: o
        });
      } else {
        this._newAdded = [];
        var s = this._create();
        s.incremental = true;
        s.setShape({
          segs: r
        });
        this._setCommon(s, t);
        s.__startIndex = e.start;
      }
    };
    e.prototype.remove = function () {
      this._clear();
    };
    e.prototype.eachRendered = function (e) {
      if (this._newAdded[0]) {
        e(this._newAdded[0]);
      }
    };
    e.prototype._create = function () {
      var e = new PH({
        cursor: `default`,
        ignoreCoarsePointer: true
      });
      this._newAdded.push(e);
      this.group.add(e);
      return e;
    };
    e.prototype._setCommon = function (e, t, n) {
      var r = t.hostModel;
      e.setShape({
        polyline: r.get(`polyline`),
        curveness: r.get([`lineStyle`, `curveness`])
      });
      e.useStyle(r.getModel(`lineStyle`).getLineStyle());
      e.style.strokeNoScale = true;
      var i = t.getVisual(`style`);
      if (i && i.stroke) {
        e.setStyle(`stroke`, i.stroke);
      }
      e.setStyle(`fill`, null);
      var a = jC(e);
      a.seriesIndex = r.seriesIndex;
      e.on(`mousemove`, function (t) {
        a.dataIndex = null;
        var n = e.hoverDataIdx;
        if (n > 0) {
          a.dataIndex = n + e.__startIndex;
        }
      });
    };
    e.prototype._clear = function () {
      this._newAdded = [];
      this.group.removeAll();
    };
    return e;
  }();
  var IH = {
    seriesType: `lines`,
    plan: MM(),
    reset: function (e) {
      var t = e.coordinateSystem;
      if (t) {
        var n = e.get(`polyline`);
        var r = e.pipelineContext.large;
        return {
          progress: function (i, a) {
            var o = [];
            if (r) {
              var s = undefined;
              var c = i.end - i.start;
              if (n) {
                var l = 0;
                for (var u = i.start; u < i.end; u++) {
                  l += e.getLineCoordsCount(u);
                }
                s = new Float32Array(c + l * 2);
              } else {
                s = new Float32Array(c * 4);
              }
              var d = 0;
              var f = [];
              for (var u = i.start; u < i.end; u++) {
                var p = e.getLineCoords(u, o);
                if (n) {
                  s[d++] = p;
                }
                for (var m = 0; m < p; m++) {
                  f = t.dataToPoint(o[m], false, f);
                  s[d++] = f[0];
                  s[d++] = f[1];
                }
              }
              a.setLayout(`linesPoints`, s);
            } else {
              for (var u = i.start; u < i.end; u++) {
                var h = a.getItemModel(u);
                var p = e.getLineCoords(u, o);
                var g = [];
                if (n) {
                  for (var _ = 0; _ < p; _++) {
                    g.push(t.dataToPoint(o[_]));
                  }
                } else {
                  g[0] = t.dataToPoint(o[0]);
                  g[1] = t.dataToPoint(o[1]);
                  var v = h.get([`lineStyle`, `curveness`]);
                  if (+v) {
                    g[2] = [(g[0][0] + g[1][0]) / 2 - (g[0][1] - g[1][1]) * v, (g[0][1] + g[1][1]) / 2 - (g[1][0] - g[0][0]) * v];
                  }
                }
                a.setItemLayout(u, g);
              }
            }
          }
        };
      }
    }
  };
  var LH = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.prototype.render = function (e, t, n) {
      var r = e.getData();
      var i = this._updateLineDraw(r, e);
      var a = e.get(`zlevel`);
      var o = e.get([`effect`, `trailLength`]);
      var s = n.getZr();
      var c = s.painter.getType() === `svg`;
      if (!c) {
        s.painter.getLayer(a).clear(true);
      }
      if (this._lastZlevel != null && !c) {
        s.configLayer(this._lastZlevel, {
          motionBlur: false
        });
      }
      if (this._showEffect(e) && o > 0) {
        if (!c) {
          s.configLayer(a, {
            motionBlur: true,
            lastFrameAlpha: Math.max(Math.min(o / 10 + 0.9, 1), 0)
          });
        }
      }
      i.updateData(r);
      var l = e.get(`clip`, true) && UM(e.coordinateSystem, false, e);
      if (l) {
        this.group.setClipPath(l);
      } else {
        this.group.removeClipPath();
      }
      this._lastZlevel = a;
      this._finished = true;
    };
    t.prototype.incrementalPrepareRender = function (e, t, n) {
      var r = e.getData();
      this._updateLineDraw(r, e).incrementalPrepareUpdate(r);
      this._clearLayer(n);
      this._finished = false;
    };
    t.prototype.incrementalRender = function (e, t, n) {
      this._lineDraw.incrementalUpdate(e, t.getData());
      this._finished = e.end === t.getData().count();
    };
    t.prototype.eachRendered = function (e) {
      if (this._lineDraw) {
        this._lineDraw.eachRendered(e);
      }
    };
    t.prototype.updateTransform = function (e, t, n) {
      var r = e.getData();
      var i = e.pipelineContext;
      if (!this._finished || i.large || i.progressiveRender) {
        return {
          update: true
        };
      }
      var a = IH.reset(e, t, n);
      if (a.progress) {
        a.progress({
          start: 0,
          end: r.count(),
          count: r.count()
        }, r);
      }
      this._lineDraw.updateLayout();
      this._clearLayer(n);
    };
    t.prototype._updateLineDraw = function (e, t) {
      var n = this._lineDraw;
      var r = this._showEffect(t);
      var i = !!t.get(`polyline`);
      var a = t.pipelineContext.large;
      if (!n || r !== this._hasEffet || i !== this._isPolyline || a !== this._isLargeDraw) {
        if (n) {
          n.remove();
        }
        n = this._lineDraw = a ? new FH() : new bH(i ? r ? MH : jH : r ? AH : yH);
        this._hasEffet = r;
        this._isPolyline = i;
        this._isLargeDraw = a;
      }
      this.group.add(n.group);
      return n;
    };
    t.prototype._showEffect = function (e) {
      return !!e.get([`effect`, `show`]);
    };
    t.prototype._clearLayer = function (e) {
      var t = e.getZr();
      if (t.painter.getType() !== `svg` && this._lastZlevel != null) {
        t.painter.getLayer(this._lastZlevel).clear(true);
      }
    };
    t.prototype.remove = function (e, t) {
      if (this._lineDraw) {
        this._lineDraw.remove();
      }
      this._lineDraw = null;
      this._clearLayer(t);
    };
    t.prototype.dispose = function (e, t) {
      this.remove(e, t);
    };
    t.type = `lines`;
    return t;
  }(FM);
  var RH = typeof Uint32Array > `u` ? Array : Uint32Array;
  var zH = typeof Float64Array > `u` ? Array : Float64Array;
  function BH(e) {
    var t = e.data;
    if (t && t[0] && t[0][0] && t[0][0].coord) {
      e.data = tg(t, function (e) {
        var t = {
          coords: [e[0].coord, e[1].coord]
        };
        if (e[0].name) {
          t.fromName = e[0].name;
        }
        if (e[1].name) {
          t.toName = e[1].name;
        }
        return Yh([t, e[0], e[1]]);
      });
    }
  }
  var VH = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      n.visualStyleAccessPath = `lineStyle`;
      n.visualDrawType = `stroke`;
      return n;
    }
    t.prototype.init = function (t) {
      t.data = t.data || [];
      BH(t);
      var n = this._processFlatCoordsArray(t.data);
      this._flatCoords = n.flatCoords;
      this._flatCoordsOffset = n.flatCoordsOffset;
      if (n.flatCoords) {
        t.data = new Float32Array(n.count);
      }
      e.prototype.init.apply(this, arguments);
    };
    t.prototype.mergeOption = function (t) {
      BH(t);
      if (t.data) {
        var n = this._processFlatCoordsArray(t.data);
        this._flatCoords = n.flatCoords;
        this._flatCoordsOffset = n.flatCoordsOffset;
        if (n.flatCoords) {
          t.data = new Float32Array(n.count);
        }
      }
      e.prototype.mergeOption.apply(this, arguments);
    };
    t.prototype.appendData = function (e) {
      var t = this._processFlatCoordsArray(e.data);
      if (t.flatCoords) {
        if (this._flatCoords) {
          this._flatCoords = jg(this._flatCoords, t.flatCoords);
          this._flatCoordsOffset = jg(this._flatCoordsOffset, t.flatCoordsOffset);
        } else {
          this._flatCoords = t.flatCoords;
          this._flatCoordsOffset = t.flatCoordsOffset;
        }
        e.data = new Float32Array(t.count);
      }
      this.getRawData().appendData(e.data);
    };
    t.prototype._getCoordsFromItemModel = function (e) {
      var t = this.getData().getItemModel(e);
      if (t.option instanceof Array) {
        return t.option;
      } else {
        return t.getShallow(`coords`);
      }
    };
    t.prototype.getLineCoordsCount = function (e) {
      if (this._flatCoordsOffset) {
        return this._flatCoordsOffset[e * 2 + 1];
      } else {
        return this._getCoordsFromItemModel(e).length;
      }
    };
    t.prototype.getLineCoords = function (e, t) {
      if (this._flatCoordsOffset) {
        var n = this._flatCoordsOffset[e * 2];
        for (var r = this._flatCoordsOffset[e * 2 + 1], i = 0; i < r; i++) {
          t[i] = t[i] || [];
          t[i][0] = this._flatCoords[n + i * 2];
          t[i][1] = this._flatCoords[n + i * 2 + 1];
        }
        return r;
      } else {
        for (var a = this._getCoordsFromItemModel(e), i = 0; i < a.length; i++) {
          t[i] = t[i] || [];
          t[i][0] = a[i][0];
          t[i][1] = a[i][1];
        }
        return a.length;
      }
    };
    t.prototype._processFlatCoordsArray = function (e) {
      var t = 0;
      if (this._flatCoords) {
        t = this._flatCoords.length;
      }
      if (ug(e[0])) {
        for (var n = e.length, r = new RH(n), i = new zH(n), a = 0, o = 0, s = 0, c = 0; c < n;) {
          s++;
          var l = e[c++];
          r[o++] = a + t;
          r[o++] = l;
          for (var u = 0; u < l; u++) {
            var d = e[c++];
            var f = e[c++];
            i[a++] = d;
            i[a++] = f;
          }
        }
        return {
          flatCoordsOffset: new Uint32Array(r.buffer, 0, o),
          flatCoords: i,
          count: s
        };
      }
      return {
        flatCoordsOffset: null,
        flatCoords: null,
        count: e.length
      };
    };
    t.prototype.getInitialData = function (e, t) {
      var n = new _k([`value`], this);
      n.hasItemOption = false;
      n.initData(e.data, [], function (e, t, r, i) {
        if (e instanceof Array) {
          return NaN;
        }
        n.hasItemOption = true;
        var a = e.value;
        if (a != null) {
          if (a instanceof Array) {
            return a[i];
          } else {
            return a;
          }
        }
      });
      return n;
    };
    t.prototype.formatTooltip = function (e, t, n) {
      var r = this.getData().getItemModel(e);
      var i = r.get(`name`);
      if (i) {
        return i;
      }
      var a = r.get(`fromName`);
      var o = r.get(`toName`);
      var s = [];
      if (a != null) {
        s.push(a);
      }
      if (o != null) {
        s.push(o);
      }
      return Rj(`nameValue`, {
        name: s.join(` > `)
      });
    };
    t.prototype.preventIncremental = function () {
      return !!this.get([`effect`, `show`]);
    };
    t.prototype.getProgressive = function () {
      return this.option.progressive ?? (this.option.large ? 10000 : this.get(`progressive`));
    };
    t.prototype.getProgressiveThreshold = function () {
      return this.option.progressiveThreshold ?? (this.option.large ? 20000 : this.get(`progressiveThreshold`));
    };
    t.prototype.getZLevelKey = function () {
      var e = this.getModel(`effect`);
      var t = e.get(`trailLength`);
      if (this.getData().count() > this.getProgressiveThreshold()) {
        return this.id;
      } else if (e.get(`show`) && t > 0) {
        return `${t}`;
      } else {
        return ``;
      }
    };
    t.type = `series.lines`;
    t.dependencies = [`grid`, `polar`, `geo`, `calendar`];
    t.defaultOption = {
      coordinateSystem: `geo`,
      z: 2,
      legendHoverLink: true,
      xAxisIndex: 0,
      yAxisIndex: 0,
      symbol: [`none`, `none`],
      symbolSize: [10, 10],
      geoIndex: 0,
      effect: {
        show: false,
        period: 4,
        constantSpeed: 0,
        symbol: `circle`,
        symbolSize: 3,
        loop: true,
        trailLength: 0.2
      },
      large: false,
      largeThreshold: 2000,
      polyline: false,
      clip: true,
      label: {
        show: false,
        position: `end`
      },
      lineStyle: {
        opacity: 0.5
      }
    };
    return t;
  }(iM);
  function HH(e) {
    if (!(e instanceof Array)) {
      e = [e, e];
    }
    return e;
  }
  var UH = {
    seriesType: `lines`,
    reset: function (e) {
      var t = HH(e.get(`symbol`));
      var n = HH(e.get(`symbolSize`));
      var r = e.getData();
      r.setVisual(`fromSymbol`, t && t[0]);
      r.setVisual(`toSymbol`, t && t[1]);
      r.setVisual(`fromSymbolSize`, n && n[0]);
      r.setVisual(`toSymbolSize`, n && n[1]);
      function i(e, t) {
        var n = e.getItemModel(t);
        var r = HH(n.getShallow(`symbol`, true));
        var i = HH(n.getShallow(`symbolSize`, true));
        if (r[0]) {
          e.setItemVisual(t, `fromSymbol`, r[0]);
        }
        if (r[1]) {
          e.setItemVisual(t, `toSymbol`, r[1]);
        }
        if (i[0]) {
          e.setItemVisual(t, `fromSymbolSize`, i[0]);
        }
        if (i[1]) {
          e.setItemVisual(t, `toSymbolSize`, i[1]);
        }
      }
      return {
        dataEach: r.hasItemOption ? i : null
      };
    }
  };
  function WH(e) {
    e.registerChartView(LH);
    e.registerSeriesModel(VH);
    e.registerLayout(IH);
    e.registerVisual(UH);
  }
  var GH = SC();
  var KH = qh;
  var qH = og;
  var JH = function () {
    function e() {
      this._dragging = false;
      this.animationThreshold = 15;
    }
    e.prototype.render = function (e, t, n, r) {
      var i = t.get(`value`);
      var a = t.get(`status`);
      this._axisModel = e;
      this._axisPointerModel = t;
      this._api = n;
      if (!!r || this._lastValue !== i || this._lastStatus !== a) {
        this._lastValue = i;
        this._lastStatus = a;
        var o = this._group;
        var s = this._handle;
        if (!a || a === `hide`) {
          if (o) {
            o.hide();
          }
          if (s) {
            s.hide();
          }
          return;
        }
        if (o) {
          o.show();
        }
        if (s) {
          s.show();
        }
        var c = {};
        this.makeElOption(c, i, e, t, n);
        var l = c.graphicKey;
        if (l !== this._lastGraphicKey) {
          this.clear(n);
        }
        this._lastGraphicKey = l;
        var u = this._moveAnimation = this.determineAnimation(e, t);
        if (!o) {
          o = this._group = new oT();
          this.createPointerEl(o, c, e, t);
          this.createLabelEl(o, c, e, t);
          n.getZr().add(o);
        } else {
          var d = sg(YH, t, u);
          this.updatePointerEl(o, c, d);
          this.updateLabelEl(o, c, d, t);
        }
        $H(o, t, true);
        this._renderHandle(i);
      }
    };
    e.prototype.remove = function (e) {
      this.clear(e);
    };
    e.prototype.dispose = function (e) {
      this.clear(e);
    };
    e.prototype.determineAnimation = function (e, t) {
      var n = t.get(`animation`);
      var r = e.axis;
      var i = r.type === `category`;
      var a = t.get(`snap`);
      if (!a && !i) {
        return false;
      }
      if (n === `auto` || n == null) {
        var o = this.animationThreshold;
        if (i && r.getBandWidth() > o) {
          return true;
        }
        if (a) {
          var s = qz(e).seriesDataCount;
          var c = r.getExtent();
          return Math.abs(c[0] - c[1]) / s > o;
        }
        return false;
      }
      return n === true;
    };
    e.prototype.makeElOption = function (e, t, n, r, i) {};
    e.prototype.createPointerEl = function (e, t, n, r) {
      var i = t.pointer;
      if (i) {
        var a = GH(e).pointerEl = new gE[i.type](KH(t.pointer));
        e.add(a);
      }
    };
    e.prototype.createLabelEl = function (e, t, n, r) {
      if (t.label) {
        var i = GH(e).labelEl = new fS(KH(t.label));
        e.add(i);
        ZH(i, r);
      }
    };
    e.prototype.updatePointerEl = function (e, t, n) {
      var r = GH(e).pointerEl;
      if (r && t.pointer) {
        r.setStyle(t.pointer.style);
        n(r, {
          shape: t.pointer.shape
        });
      }
    };
    e.prototype.updateLabelEl = function (e, t, n, r) {
      var i = GH(e).labelEl;
      if (i) {
        i.setStyle(t.label.style);
        n(i, {
          x: t.label.x,
          y: t.label.y
        });
        ZH(i, r);
      }
    };
    e.prototype._renderHandle = function (e) {
      if (!this._dragging && !!this.updateHandleTransform) {
        var t = this._axisPointerModel;
        var n = this._api.getZr();
        var r = this._handle;
        var i = t.getModel(`handle`);
        var a = t.get(`status`);
        if (!i.get(`show`) || !a || a === `hide`) {
          if (r) {
            n.remove(r);
          }
          this._handle = null;
          return;
        }
        var o;
        if (!this._handle) {
          o = true;
          r = this._handle = VE(i.get(`icon`), {
            cursor: `move`,
            draggable: true,
            onmousemove: function (e) {
              ON(e.event);
            },
            onmousedown: qH(this._onHandleDragMove, this, 0, 0),
            drift: qH(this._onHandleDragMove, this),
            ondragend: qH(this._onHandleDragEnd, this)
          });
          n.add(r);
        }
        $H(r, t, false);
        r.setStyle(i.getItemStyle(null, [`color`, `borderColor`, `borderWidth`, `opacity`, `shadowColor`, `shadowBlur`, `shadowOffsetX`, `shadowOffsetY`]));
        var s = i.get(`size`);
        if (!J(s)) {
          s = [s, s];
        }
        r.scaleX = s[0] / 2;
        r.scaleY = s[1] / 2;
        YM(this, `_doDispatchAxisPointer`, i.get(`throttle`) || 0, `fixRate`);
        this._moveHandleToValue(e, o);
      }
    };
    e.prototype._moveHandleToValue = function (e, t) {
      YH(this._axisPointerModel, !t && this._moveAnimation, this._handle, QH(this.getHandleTransform(e, this._axisModel, this._axisPointerModel)));
    };
    e.prototype._onHandleDragMove = function (e, t) {
      var n = this._handle;
      if (n) {
        this._dragging = true;
        var r = this.updateHandleTransform(QH(n), [e, t], this._axisModel, this._axisPointerModel);
        this._payloadInfo = r;
        n.stopAnimation();
        n.attr(QH(r));
        GH(n).lastProp = null;
        this._doDispatchAxisPointer();
      }
    };
    e.prototype._doDispatchAxisPointer = function () {
      if (this._handle) {
        var e = this._payloadInfo;
        var t = this._axisModel;
        this._api.dispatchAction({
          type: `updateAxisPointer`,
          x: e.cursorPoint[0],
          y: e.cursorPoint[1],
          tooltipOption: e.tooltipOption,
          axesInfo: [{
            axisDim: t.axis.dim,
            axisIndex: t.componentIndex
          }]
        });
      }
    };
    e.prototype._onHandleDragEnd = function () {
      this._dragging = false;
      if (this._handle) {
        var e = this._axisPointerModel.get(`value`);
        this._moveHandleToValue(e);
        this._api.dispatchAction({
          type: `hideTip`
        });
      }
    };
    e.prototype.clear = function (e) {
      this._lastValue = null;
      this._lastStatus = null;
      var t = e.getZr();
      var n = this._group;
      var r = this._handle;
      if (t && n) {
        this._lastGraphicKey = null;
        if (n) {
          t.remove(n);
        }
        if (r) {
          t.remove(r);
        }
        this._group = null;
        this._handle = null;
        this._payloadInfo = null;
      }
      XM(this, `_doDispatchAxisPointer`);
    };
    e.prototype.doClear = function () {};
    e.prototype.buildLabel = function (e, t, n) {
      n ||= 0;
      return {
        x: e[n],
        y: e[1 - n],
        width: t[n],
        height: t[1 - n]
      };
    };
    return e;
  }();
  function YH(e, t, n, r) {
    if (!XH(GH(n).lastProp, r)) {
      GH(n).lastProp = r;
      if (t) {
        lE(n, r, e);
      } else {
        n.stopAnimation();
        n.attr(r);
      }
    }
  }
  function XH(e, t) {
    if (X(e) && X(t)) {
      var n = true;
      q(t, function (t, r) {
        n &&= XH(e[r], t);
      });
      return !!n;
    } else {
      return e === t;
    }
  }
  function ZH(e, t) {
    e[t.get([`label`, `show`]) ? `show` : `hide`]();
  }
  function QH(e) {
    return {
      x: e.x || 0,
      y: e.y || 0,
      rotation: e.rotation || 0
    };
  }
  function $H(e, t, n) {
    var r = t.get(`z`);
    var i = t.get(`zlevel`);
    if (e) {
      e.traverse(function (e) {
        if (e.type !== `group`) {
          if (r != null) {
            e.z = r;
          }
          if (i != null) {
            e.zlevel = i;
          }
          e.silent = n;
        }
      });
    }
  }
  function eU(e) {
    var t = e.get(`type`);
    var n = e.getModel(`${t}Style`);
    var r;
    if (t === `line`) {
      r = n.getLineStyle();
      r.fill = null;
    } else if (t === `shadow`) {
      r = n.getAreaStyle();
      r.stroke = null;
    }
    return r;
  }
  function tU(e, t, n, r, i) {
    var a = rU(n.get(`value`), t.axis, t.ecModel, n.get(`seriesDataIndices`), {
      precision: n.get([`label`, `precision`]),
      formatter: n.get([`label`, `formatter`])
    });
    var o = n.getModel(`label`);
    var s = FA(o.get(`padding`) || 0);
    var c = o.getFont();
    var l = K_(a, c);
    var u = i.position;
    var d = l.width + s[1] + s[3];
    var f = l.height + s[0] + s[2];
    var p = i.align;
    if (p === `right`) {
      u[0] -= d;
    }
    if (p === `center`) {
      u[0] -= d / 2;
    }
    var m = i.verticalAlign;
    if (m === `bottom`) {
      u[1] -= f;
    }
    if (m === `middle`) {
      u[1] -= f / 2;
    }
    nU(u, d, f, r);
    var h = o.get(`backgroundColor`);
    if (!h || h === `auto`) {
      h = t.get([`axisLine`, `lineStyle`, `color`]);
    }
    e.label = {
      x: u[0],
      y: u[1],
      style: dD(o, {
        text: a,
        font: c,
        fill: o.getTextColor(),
        padding: s,
        backgroundColor: h
      }),
      z2: 10
    };
  }
  function nU(e, t, n, r) {
    var i = r.getWidth();
    var a = r.getHeight();
    e[0] = Math.min(e[0] + t, i) - t;
    e[1] = Math.min(e[1] + n, a) - n;
    e[0] = Math.max(e[0], 0);
    e[1] = Math.max(e[1], 0);
  }
  function rU(e, t, n, r, i) {
    e = t.scale.parse(e);
    var a = t.scale.getLabel({
      value: e
    }, {
      precision: i.precision
    });
    var o = i.formatter;
    if (o) {
      var s = {
        value: $R(t, {
          value: e
        }),
        axisDimension: t.dim,
        axisIndex: t.index,
        seriesData: []
      };
      q(r, function (e) {
        var t = n.getSeriesByIndex(e.seriesIndex);
        var r = e.dataIndexInside;
        var i = t && t.getDataParams(r);
        if (i) {
          s.seriesData.push(i);
        }
      });
      if (Y(o)) {
        a = o.replace(`{value}`, a);
      } else if (cg(o)) {
        a = o(s);
      }
    }
    return a;
  }
  function iU(e, t, n) {
    var r = d_();
    g_(r, r, n.rotation);
    h_(r, r, n.position);
    return PE([e.dataToCoord(t), (n.labelOffset || 0) + (n.labelDirection || 1) * (n.labelMargin || 0)], r);
  }
  function aU(e, t, n, r, i, a) {
    var o = vz.innerTextLayout(n.rotation, 0, n.labelDirection);
    n.labelMargin = i.get([`label`, `margin`]);
    tU(t, r, i, a, {
      position: iU(r.axis, e, n),
      align: o.textAlign,
      verticalAlign: o.textVerticalAlign
    });
  }
  function oU(e, t, n) {
    n ||= 0;
    return {
      x1: e[n],
      y1: e[1 - n],
      x2: t[n],
      y2: t[1 - n]
    };
  }
  function sU(e, t, n) {
    n ||= 0;
    return {
      x: e[n],
      y: e[1 - n],
      width: t[n],
      height: t[1 - n]
    };
  }
  var cU = function (e) {
    G(t, e);
    function t() {
      return e !== null && e.apply(this, arguments) || this;
    }
    t.prototype.makeElOption = function (e, t, n, r, i) {
      var a = n.axis;
      var o = a.grid;
      var s = r.get(`type`);
      var c = lU(o, a).getOtherAxis(a).getGlobalExtent();
      var l = a.toGlobalCoord(a.dataToCoord(t, true));
      if (s && s !== `none`) {
        var u = eU(r);
        var d = uU[s](a, l, c);
        d.style = u;
        e.graphicKey = d.type;
        e.pointer = d;
      }
      aU(t, e, zz(o.getRect(), n), n, r, i);
    };
    t.prototype.getHandleTransform = function (e, t, n) {
      var r = zz(t.axis.grid.getRect(), t, {
        labelInside: false
      });
      r.labelMargin = n.get([`handle`, `margin`]);
      var i = iU(t.axis, e, r);
      return {
        x: i[0],
        y: i[1],
        rotation: r.rotation + (r.labelDirection < 0 ? Math.PI : 0)
      };
    };
    t.prototype.updateHandleTransform = function (e, t, n, r) {
      var i = n.axis;
      var a = i.grid;
      var o = i.getGlobalExtent(true);
      var s = lU(a, i).getOtherAxis(i).getGlobalExtent();
      var c = i.dim === `x` ? 0 : 1;
      var l = [e.x, e.y];
      l[c] += t[c];
      l[c] = Math.min(o[1], l[c]);
      l[c] = Math.max(o[0], l[c]);
      var u = (s[1] + s[0]) / 2;
      var d = [u, u];
      d[c] = l[c];
      return {
        x: l[0],
        y: l[1],
        rotation: e.rotation,
        cursorPoint: d,
        tooltipOption: [{
          verticalAlign: `middle`
        }, {
          align: `center`
        }][c]
      };
    };
    return t;
  }(JH);
  function lU(e, t) {
    var n = {
      [`${t.dim}AxisIndex`]: t.index
    };
    return e.getCartesian(n);
  }
  var uU = {
    line: function (e, t, n) {
      return {
        type: `Line`,
        subPixelOptimize: true,
        shape: oU([t, n[0]], [t, n[1]], dU(e))
      };
    },
    shadow: function (e, t, n) {
      var r = Math.max(1, e.getBandWidth());
      var i = n[1] - n[0];
      return {
        type: `Rect`,
        shape: sU([t - r / 2, n[0]], [r, i], dU(e))
      };
    }
  };
  function dU(e) {
    if (e.dim === `x`) {
      return 0;
    } else {
      return 1;
    }
  }
  var fU = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.type = `axisPointer`;
    t.defaultOption = {
      show: `auto`,
      z: 50,
      type: `line`,
      snap: false,
      triggerTooltip: true,
      triggerEmphasis: true,
      value: null,
      status: null,
      link: [],
      animation: null,
      animationDurationUpdate: 200,
      lineStyle: {
        color: kj.color.border,
        width: 1,
        type: `dashed`
      },
      shadowStyle: {
        color: kj.color.shadowTint
      },
      label: {
        show: true,
        formatter: null,
        precision: `auto`,
        margin: 3,
        color: kj.color.neutral00,
        padding: [5, 7, 5, 7],
        backgroundColor: kj.color.accent60,
        borderColor: null,
        borderWidth: 0,
        borderRadius: 3
      },
      handle: {
        show: false,
        icon: `M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7v-1.2h6.6z M13.3,22H6.7v-1.2h6.6z M13.3,19.6H6.7v-1.2h6.6z`,
        size: 45,
        margin: 50,
        color: kj.color.accent40,
        throttle: 40
      }
    };
    return t;
  }(nj);
  var pU = SC();
  var mU = q;
  function hU(e, t, n) {
    if (!Rg.node) {
      var r = t.getZr();
      pU(r).records ||= {};
      gU(r, t);
      var i = pU(r).records[e] ||= {};
      i.handler = n;
    }
  }
  function gU(e, t) {
    if (pU(e).initialized) {
      return;
    }
    pU(e).initialized = true;
    n(`click`, sg(yU, `click`));
    n(`mousemove`, sg(yU, `mousemove`));
    n(`globalout`, vU);
    function n(n, r) {
      e.on(n, function (n) {
        var i = bU(t);
        mU(pU(e).records, function (e) {
          if (e) {
            r(e, n, i.dispatchAction);
          }
        });
        _U(i.pendings, t);
      });
    }
  }
  function _U(e, t) {
    var n = e.showTip.length;
    var r = e.hideTip.length;
    var i;
    if (n) {
      i = e.showTip[n - 1];
    } else if (r) {
      i = e.hideTip[r - 1];
    }
    if (i) {
      i.dispatchAction = null;
      t.dispatchAction(i);
    }
  }
  function vU(e, t, n) {
    e.handler(`leave`, null, n);
  }
  function yU(e, t, n, r) {
    t.handler(e, n, r);
  }
  function bU(e) {
    var t = {
      showTip: [],
      hideTip: []
    };
    function n(r) {
      var i = t[r.type];
      if (i) {
        i.push(r);
      } else {
        r.dispatchAction = n;
        e.dispatchAction(r);
      }
    }
    return {
      dispatchAction: n,
      pendings: t
    };
  }
  function xU(e, t) {
    if (!Rg.node) {
      var n = t.getZr();
      if ((pU(n).records || {})[e]) {
        pU(n).records[e] = null;
      }
    }
  }
  var SU = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.prototype.render = function (e, t, n) {
      var r = t.getComponent(`tooltip`);
      var i = e.get(`triggerOn`) || r && r.get(`triggerOn`) || `mousemove|click`;
      hU(`axisPointer`, n, function (e, t, n) {
        if (i !== `none` && (e === `leave` || i.indexOf(e) >= 0)) {
          n({
            type: `updateAxisPointer`,
            currTrigger: e,
            x: t && t.offsetX,
            y: t && t.offsetY
          });
        }
      });
    };
    t.prototype.remove = function (e, t) {
      xU(`axisPointer`, t);
    };
    t.prototype.dispose = function (e, t) {
      xU(`axisPointer`, t);
    };
    t.type = `axisPointer`;
    return t;
  }(MF);
  function CU(e, t) {
    var n = [];
    var r = e.seriesIndex;
    var i;
    if (r == null || !(i = t.getSeriesByIndex(r))) {
      return {
        point: []
      };
    }
    var a = i.getData();
    var o = xC(a, e);
    if (o == null || o < 0 || J(o)) {
      return {
        point: []
      };
    }
    var s = a.getItemGraphicEl(o);
    var c = i.coordinateSystem;
    if (i.getTooltipPosition) {
      n = i.getTooltipPosition(o) || [];
    } else if (c && c.dataToPoint) {
      if (e.isStacked) {
        var l = c.getBaseAxis();
        var u = c.getOtherAxis(l).dim;
        var d = l.dim;
        var f = +(u === `x` || u === `radius`);
        var p = a.mapDimension(d);
        var m = [];
        m[f] = a.get(p, o);
        m[1 - f] = a.get(a.getCalculationInfo(`stackResultDimension`), o);
        n = c.dataToPoint(m) || [];
      } else {
        n = c.dataToPoint(a.getValues(tg(c.dimensions, function (e) {
          return a.mapDimension(e);
        }), o)) || [];
      }
    } else if (s) {
      var h = s.getBoundingRect().clone();
      h.applyTransform(s.transform);
      n = [h.x + h.width / 2, h.y + h.height / 2];
    }
    return {
      point: n,
      el: s
    };
  }
  var wU = SC();
  function TU(e, t, n) {
    var r = e.currTrigger;
    var i = [e.x, e.y];
    var a = e;
    var o = e.dispatchAction || og(n.dispatchAction, n);
    var s = t.getComponent(`axisPointer`).coordSysAxesInfo;
    if (s) {
      if (FU(i)) {
        i = CU({
          seriesIndex: a.seriesIndex,
          dataIndex: a.dataIndex
        }, t).point;
      }
      var c = FU(i);
      var l = a.axesInfo;
      var u = s.axesInfo;
      var d = r === `leave` || FU(i);
      var f = {};
      var p = {};
      var m = {
        list: [],
        map: {}
      };
      var h = {
        showPointer: sg(OU, p),
        showTooltip: sg(kU, m)
      };
      q(s.coordSysMap, function (e, t) {
        var n = c || e.containPoint(i);
        q(s.coordSysAxesInfo[t], function (e, t) {
          var r = e.axis;
          var a = NU(l, e);
          if (!d && n && (!l || a)) {
            var o = a && a.value;
            if (o == null && !c) {
              o = r.pointToData(i);
            }
            if (o != null) {
              EU(e, o, h, false, f);
            }
          }
        });
      });
      var g = {};
      q(u, function (e, t) {
        var n = e.linkGroup;
        if (n && !p[t]) {
          q(n.axesInfo, function (t, r) {
            var i = p[r];
            if (t !== e && i) {
              var a = i.value;
              if (n.mapper) {
                a = e.axis.scale.parse(n.mapper(a, PU(t), PU(e)));
              }
              g[e.key] = a;
            }
          });
        }
      });
      q(g, function (e, t) {
        EU(u[t], e, h, true, f);
      });
      AU(p, u, f);
      jU(m, i, e, o);
      MU(u, o, n);
      return f;
    }
  }
  function EU(e, t, n, r, i) {
    var a = e.axis;
    if (!a.scale.isBlank() && !!a.containData(t)) {
      if (!e.involveSeries) {
        n.showPointer(e, t);
        return;
      }
      var o = DU(t, e);
      var s = o.payloadBatch;
      var c = o.snapToValue;
      if (s[0] && i.seriesIndex == null) {
        K(i, s[0]);
      }
      if (!r && e.snap && a.containData(c) && c != null) {
        t = c;
      }
      n.showPointer(e, t, s);
      n.showTooltip(e, o, c);
    }
  }
  function DU(e, t) {
    var n = t.axis;
    var r = n.dim;
    var i = e;
    var a = [];
    var o = Number.MAX_VALUE;
    var s = -1;
    q(t.seriesModels, function (t, c) {
      var l = t.getData().mapDimensionsAll(r);
      var u;
      var d;
      if (t.getAxisTooltipData) {
        var f = t.getAxisTooltipData(l, e, n);
        d = f.dataIndices;
        u = f.nestestValue;
      } else {
        d = t.indicesOfNearest(r, l[0], e, n.type === `category` ? 0.5 : null);
        if (!d.length) {
          return;
        }
        u = t.getData().get(l[0], d[0]);
      }
      if (u != null && !!isFinite(u)) {
        var p = e - u;
        var m = Math.abs(p);
        if (m <= o) {
          if (m < o || p >= 0 && s < 0) {
            o = m;
            s = p;
            i = u;
            a.length = 0;
          }
          q(d, function (e) {
            a.push({
              seriesIndex: t.seriesIndex,
              dataIndexInside: e,
              dataIndex: t.getData().getRawIndex(e)
            });
          });
        }
      }
    });
    return {
      payloadBatch: a,
      snapToValue: i
    };
  }
  function OU(e, t, n, r) {
    e[t.key] = {
      value: n,
      payloadBatch: r
    };
  }
  function kU(e, t, n, r) {
    var i = n.payloadBatch;
    var a = t.axis;
    var o = a.model;
    var s = t.axisPointerModel;
    if (!!t.triggerTooltip && !!i.length) {
      var c = t.coordSys.model;
      var l = Xz(c);
      var u = e.map[l];
      if (!u) {
        u = e.map[l] = {
          coordSysId: c.id,
          coordSysIndex: c.componentIndex,
          coordSysType: c.type,
          coordSysMainType: c.mainType,
          dataByAxis: []
        };
        e.list.push(u);
      }
      u.dataByAxis.push({
        axisDim: a.dim,
        axisIndex: o.componentIndex,
        axisType: o.type,
        axisId: o.id,
        value: r,
        valueLabelOpt: {
          precision: s.get([`label`, `precision`]),
          formatter: s.get([`label`, `formatter`])
        },
        seriesDataIndices: i.slice()
      });
    }
  }
  function AU(e, t, n) {
    var r = n.axesInfo = [];
    q(t, function (t, n) {
      var i = t.axisPointerModel.option;
      var a = e[n];
      if (a) {
        if (!t.useHandle) {
          i.status = `show`;
        }
        i.value = a.value;
        i.seriesDataIndices = (a.payloadBatch || []).slice();
      } else if (!t.useHandle) {
        i.status = `hide`;
      }
      if (i.status === `show`) {
        r.push({
          axisDim: t.axis.dim,
          axisIndex: t.axis.model.componentIndex,
          value: i.value
        });
      }
    });
  }
  function jU(e, t, n, r) {
    if (FU(t) || !e.list.length) {
      r({
        type: `hideTip`
      });
      return;
    }
    var i = ((e.list[0].dataByAxis[0] || {}).seriesDataIndices || [])[0] || {};
    r({
      type: `showTip`,
      escapeConnect: true,
      x: t[0],
      y: t[1],
      tooltipOption: n.tooltipOption,
      position: n.position,
      dataIndexInside: i.dataIndexInside,
      dataIndex: i.dataIndex,
      seriesIndex: i.seriesIndex,
      dataByCoordSys: e.list
    });
  }
  function MU(e, t, n) {
    var r = n.getZr();
    var i = `axisPointerLastHighlights`;
    var a = wU(r)[i] || {};
    var o = wU(r)[i] = {};
    q(e, function (e, t) {
      var n = e.axisPointerModel.option;
      if (n.status === `show` && e.triggerEmphasis) {
        q(n.seriesDataIndices, function (e) {
          var t = `${e.seriesIndex} | ${e.dataIndex}`;
          o[t] = e;
        });
      }
    });
    var s = [];
    var c = [];
    q(a, function (e, t) {
      if (!o[t]) {
        c.push(e);
      }
    });
    q(o, function (e, t) {
      if (!a[t]) {
        s.push(e);
      }
    });
    if (c.length) {
      n.dispatchAction({
        type: `downplay`,
        escapeConnect: true,
        notBlur: true,
        batch: c
      });
    }
    if (s.length) {
      n.dispatchAction({
        type: `highlight`,
        escapeConnect: true,
        notBlur: true,
        batch: s
      });
    }
  }
  function NU(e, t) {
    for (var n = 0; n < (e || []).length; n++) {
      var r = e[n];
      if (t.axis.dim === r.axisDim && t.axis.model.componentIndex === r.axisIndex) {
        return r;
      }
    }
  }
  function PU(e) {
    var t = e.axis.model;
    var n = {};
    var r = n.axisDim = e.axis.dim;
    n.axisIndex = n[`${r}AxisIndex`] = t.componentIndex;
    n.axisName = n[`${r}AxisName`] = t.name;
    n.axisId = n[`${r}AxisId`] = t.id;
    return n;
  }
  function FU(e) {
    return !e || e[0] == null || isNaN(e[0]) || e[1] == null || isNaN(e[1]);
  }
  function IU(e) {
    Qz.registerAxisPointerClass(`CartesianAxisPointer`, cU);
    e.registerComponentModel(fU);
    e.registerComponentView(SU);
    e.registerPreprocessor(function (e) {
      if (e) {
        if (!e.axisPointer || e.axisPointer.length === 0) {
          e.axisPointer = {};
        }
        var t = e.axisPointer.link;
        if (t && !J(t)) {
          e.axisPointer.link = [t];
        }
      }
    });
    e.registerProcessor(e.PRIORITY.PROCESSOR.STATISTIC, function (e, t) {
      e.getComponent(`axisPointer`).coordSysAxesInfo = Bz(e, t);
    });
    e.registerAction({
      type: `updateAxisPointer`,
      event: `updateAxisPointer`,
      update: `:updateAxisPointer`
    }, TU);
  }
  var LU = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.type = `tooltip`;
    t.dependencies = [`axisPointer`];
    t.defaultOption = {
      z: 60,
      show: true,
      showContent: true,
      trigger: `item`,
      triggerOn: `mousemove|click`,
      alwaysShowContent: false,
      renderMode: `auto`,
      confine: null,
      showDelay: 0,
      hideDelay: 100,
      transitionDuration: 0.4,
      displayTransition: true,
      enterable: false,
      backgroundColor: kj.color.neutral00,
      shadowBlur: 10,
      shadowColor: `rgba(0, 0, 0, .2)`,
      shadowOffsetX: 1,
      shadowOffsetY: 2,
      borderRadius: 4,
      borderWidth: 1,
      defaultBorderColor: kj.color.border,
      padding: null,
      extraCssText: ``,
      axisPointer: {
        type: `line`,
        axis: `auto`,
        animation: `auto`,
        animationDurationUpdate: 200,
        animationEasingUpdate: `exponentialOut`,
        crossStyle: {
          color: kj.color.borderShade,
          width: 1,
          type: `dashed`,
          textStyle: {}
        }
      },
      textStyle: {
        color: kj.color.tertiary,
        fontSize: 14
      }
    };
    return t;
  }(nj);
  function RU(e) {
    var t = e.get(`confine`);
    if (t == null) {
      return e.get(`renderMode`) === `richText`;
    } else {
      return !!t;
    }
  }
  function zU(e) {
    if (Rg.domSupported) {
      var t = document.documentElement.style;
      for (var n = 0, r = e.length; n < r; n++) {
        if (e[n] in t) {
          return e[n];
        }
      }
    }
  }
  var BU = zU([`transform`, `webkitTransform`, `OTransform`, `MozTransform`, `msTransform`]);
  var VU = zU([`webkitTransition`, `transition`, `OTransition`, `MozTransition`, `msTransition`]);
  function HU(e, t) {
    if (!e) {
      return t;
    }
    t = PA(t, true);
    var n = e.indexOf(t);
    e = n === -1 ? t : `-${e.slice(0, n)}-${t}`;
    return e.toLowerCase();
  }
  function UU(e, t) {
    var n = e.currentStyle || document.defaultView && document.defaultView.getComputedStyle(e);
    if (n) {
      if (t) {
        return n[t];
      } else {
        return n;
      }
    } else {
      return null;
    }
  }
  var WU = HU(VU, `transition`);
  var GU = HU(BU, `transform`);
  var KU = `position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;${Rg.transform3dSupported ? `will-change:transform;` : ``}`;
  function qU(e) {
    e = e === `left` ? `right` : e === `right` ? `left` : e === `top` ? `bottom` : `top`;
    return e;
  }
  function JU(e, t, n) {
    if (!Y(n) || n === `inside`) {
      return ``;
    }
    var r = e.get(`backgroundColor`);
    var i = e.get(`borderWidth`);
    t = VA(t);
    var a = qU(n);
    var o = Math.max(Math.round(i) * 1.5, 6);
    var s = ``;
    var c = `${GU}:`;
    var l;
    if (Zh([`left`, `right`], a) > -1) {
      s += `top:50%`;
      c += `translateY(-50%) rotate(${l = a === `left` ? -225 : -45}deg)`;
    } else {
      s += `left:50%`;
      c += `translateX(-50%) rotate(${l = a === `top` ? 225 : 45}deg)`;
    }
    var u = l * Math.PI / 180;
    var d = o + i;
    var f = d * Math.abs(Math.cos(u)) + d * Math.abs(Math.sin(u));
    var p = Math.round(((f - Math.SQRT2 * i) / 2 + Math.SQRT2 * i - (f - d) / 2) * 100) / 100;
    s += `;${a}:-${p}px`;
    var m = `${t} solid ${i}px;`;
    return `<div style="${[`position:absolute;width:${o}px;height:${o}px;z-index:-1;`, `${s};${c};`, `border-bottom:${m}`, `border-right:${m}`, `background-color:${r};`].join(``)}"></div>`;
  }
  function YU(e, t, n) {
    var r = `cubic-bezier(0.23,1,0.32,1)`;
    var i = ``;
    var a = ``;
    if (n) {
      i = ` ${e / 2}s ${r}`;
      a = `opacity${i},visibility${i}`;
    }
    if (!t) {
      i = ` ${e}s ${r}`;
      a += (a.length ? `,` : ``) + (Rg.transformSupported ? `${GU}${i}` : `,left${i},top${i}`);
    }
    return `${WU}:${a}`;
  }
  function XU(e, t, n) {
    var r = `${e.toFixed(0)}px`;
    var i = `${t.toFixed(0)}px`;
    if (!Rg.transformSupported) {
      if (n) {
        return `top:${i};left:${r};`;
      } else {
        return [[`top`, i], [`left`, r]];
      }
    }
    var a = Rg.transform3dSupported;
    var o = `translate${a ? `3d` : ``}(${r},${i}${a ? `,0` : ``})`;
    if (n) {
      return `top:0;left:0;${GU}:${o};`;
    } else {
      return [[`top`, 0], [`left`, 0], [BU, o]];
    }
  }
  function ZU(e) {
    var t = [];
    var n = e.get(`fontSize`);
    var r = e.getTextColor();
    if (r) {
      t.push(`color:${r}`);
    }
    t.push(`font:${e.getFont()}`);
    var i = vg(e.get(`lineHeight`), Math.round(n * 3 / 2));
    if (n) {
      t.push(`line-height:${i}px`);
    }
    var a = e.get(`textShadowColor`);
    var o = e.get(`textShadowBlur`) || 0;
    var s = e.get(`textShadowOffsetX`) || 0;
    var c = e.get(`textShadowOffsetY`) || 0;
    if (a && o) {
      t.push(`text-shadow:${s}px ${c}px ${o}px ${a}`);
    }
    q([`decoration`, `align`], function (n) {
      var r = e.get(n);
      if (r) {
        t.push(`text-${n}:${r}`);
      }
    });
    return t.join(`;`);
  }
  function QU(e, t, n, r) {
    var i = [];
    var a = e.get(`transitionDuration`);
    var o = e.get(`backgroundColor`);
    var s = e.get(`shadowBlur`);
    var c = e.get(`shadowColor`);
    var l = e.get(`shadowOffsetX`);
    var u = e.get(`shadowOffsetY`);
    var d = e.getModel(`textStyle`);
    var f = Qj(e, `html`);
    var p = `${l}px ${u}px ${s}px ${c}`;
    i.push(`box-shadow:${p}`);
    if (t && a > 0) {
      i.push(YU(a, n, r));
    }
    if (o) {
      i.push(`background-color:${o}`);
    }
    q([`width`, `color`, `radius`], function (t) {
      var n = `border-${t}`;
      var r = PA(n);
      var a = e.get(r);
      if (a != null) {
        i.push(`${n}:${a}${t === `color` ? `` : `px`}`);
      }
    });
    i.push(ZU(d));
    if (f != null) {
      i.push(`padding:${FA(f).join(`px `)}px`);
    }
    return `${i.join(`;`)};`;
  }
  function $U(e, t, n, r, i) {
    var a = t && t.painter;
    if (n) {
      var o = a && a.getViewportRoot();
      if (o) {
        $k(e, o, n, r, i);
      }
    } else {
      e[0] = r;
      e[1] = i;
      var s = a && a.getViewportRootOffset();
      if (s) {
        e[0] += s.offsetLeft;
        e[1] += s.offsetTop;
      }
    }
    e[2] = e[0] / t.getWidth();
    e[3] = e[1] / t.getHeight();
  }
  var eW = function () {
    function e(e, t) {
      this._show = false;
      this._styleCoord = [0, 0, 0, 0];
      this._enterable = true;
      this._alwaysShowContent = false;
      this._firstShow = true;
      this._longHide = true;
      if (Rg.wxa) {
        return null;
      }
      var n = document.createElement(`div`);
      n.domBelongToZr = true;
      this.el = n;
      var r = this._zr = e.getZr();
      var i = t.appendTo;
      var a = i && (Y(i) ? document.querySelector(i) : pg(i) ? i : cg(i) && i(e.getDom()));
      $U(this._styleCoord, r, a, e.getWidth() / 2, e.getHeight() / 2);
      (a || e.getDom()).appendChild(n);
      this._api = e;
      this._container = a;
      var o = this;
      n.onmouseenter = function () {
        if (o._enterable) {
          clearTimeout(o._hideTimeout);
          o._show = true;
        }
        o._inContent = true;
      };
      n.onmousemove = function (e) {
        e ||= window.event;
        if (!o._enterable) {
          var t = r.handler;
          wN(r.painter.getViewportRoot(), e, true);
          t.dispatch(`mousemove`, e);
        }
      };
      n.onmouseleave = function () {
        o._inContent = false;
        if (o._enterable && o._show) {
          o.hideLater(o._hideDelay);
        }
      };
    }
    e.prototype.update = function (e) {
      if (!this._container) {
        var t = this._api.getDom();
        var n = UU(t, `position`);
        var r = t.style;
        if (r.position !== `absolute` && n !== `absolute`) {
          r.position = `relative`;
        }
      }
      var i = e.get(`alwaysShowContent`);
      if (i) {
        this._moveIfResized();
      }
      this._alwaysShowContent = i;
      this._enableDisplayTransition = e.get(`displayTransition`) && e.get(`transitionDuration`) > 0;
      this.el.className = e.get(`className`) || ``;
    };
    e.prototype.show = function (e, t) {
      clearTimeout(this._hideTimeout);
      clearTimeout(this._longHideTimeout);
      var n = this.el;
      var r = n.style;
      var i = this._styleCoord;
      if (n.innerHTML) {
        r.cssText = `${KU + QU(e, !this._firstShow, this._longHide, this._enableDisplayTransition) + XU(i[0], i[1], true)}border-color:${VA(t)};${e.get(`extraCssText`) || ``};pointer-events:${this._enterable ? `auto` : `none`}`;
      } else {
        r.display = `none`;
      }
      this._show = true;
      this._firstShow = false;
      this._longHide = false;
    };
    e.prototype.setContent = function (e, t, n, r, i) {
      var a = this.el;
      if (e == null) {
        a.innerHTML = ``;
        return;
      }
      var o = ``;
      if (Y(i) && n.get(`trigger`) === `item` && !RU(n)) {
        o = JU(n, r, i);
      }
      if (Y(e)) {
        a.innerHTML = e + o;
      } else if (e) {
        a.innerHTML = ``;
        if (!J(e)) {
          e = [e];
        }
        for (var s = 0; s < e.length; s++) {
          if (pg(e[s]) && e[s].parentNode !== a) {
            a.appendChild(e[s]);
          }
        }
        if (o && a.childNodes.length) {
          var c = document.createElement(`div`);
          c.innerHTML = o;
          a.appendChild(c);
        }
      }
    };
    e.prototype.setEnterable = function (e) {
      this._enterable = e;
    };
    e.prototype.getSize = function () {
      var e = this.el;
      if (e) {
        return [e.offsetWidth, e.offsetHeight];
      } else {
        return [0, 0];
      }
    };
    e.prototype.moveTo = function (e, t) {
      if (this.el) {
        var n = this._styleCoord;
        $U(n, this._zr, this._container, e, t);
        if (n[0] != null && n[1] != null) {
          var r = this.el.style;
          q(XU(n[0], n[1]), function (e) {
            r[e[0]] = e[1];
          });
        }
      }
    };
    e.prototype._moveIfResized = function () {
      var e = this._styleCoord[2];
      var t = this._styleCoord[3];
      this.moveTo(e * this._zr.getWidth(), t * this._zr.getHeight());
    };
    e.prototype.hide = function () {
      var e = this;
      var t = this.el.style;
      if (this._enableDisplayTransition) {
        t.visibility = `hidden`;
        t.opacity = `0`;
      } else {
        t.display = `none`;
      }
      if (Rg.transform3dSupported) {
        t.willChange = ``;
      }
      this._show = false;
      this._longHideTimeout = setTimeout(function () {
        return e._longHide = true;
      }, 500);
    };
    e.prototype.hideLater = function (e) {
      if (this._show && (!this._inContent || !this._enterable) && !this._alwaysShowContent) {
        if (e) {
          this._hideDelay = e;
          this._show = false;
          this._hideTimeout = setTimeout(og(this.hide, this), e);
        } else {
          this.hide();
        }
      }
    };
    e.prototype.isShow = function () {
      return this._show;
    };
    e.prototype.dispose = function () {
      clearTimeout(this._hideTimeout);
      clearTimeout(this._longHideTimeout);
      var e = this._zr;
      eA(e && e.painter && e.painter.getViewportRoot(), this._container);
      var t = this.el;
      if (t) {
        t.onmouseenter = t.onmousemove = t.onmouseleave = null;
        var n = t.parentNode;
        if (n) {
          n.removeChild(t);
        }
      }
      this.el = this._container = null;
    };
    return e;
  }();
  var tW = function () {
    function e(e) {
      this._show = false;
      this._styleCoord = [0, 0, 0, 0];
      this._alwaysShowContent = false;
      this._enterable = true;
      this._zr = e.getZr();
      iW(this._styleCoord, this._zr, e.getWidth() / 2, e.getHeight() / 2);
    }
    e.prototype.update = function (e) {
      var t = e.get(`alwaysShowContent`);
      if (t) {
        this._moveIfResized();
      }
      this._alwaysShowContent = t;
    };
    e.prototype.show = function () {
      if (this._hideTimeout) {
        clearTimeout(this._hideTimeout);
      }
      this.el.show();
      this._show = true;
    };
    e.prototype.setContent = function (e, t, n, r, i) {
      var a = this;
      if (X(e)) {
        $S(``);
      }
      if (this.el) {
        this._zr.remove(this.el);
      }
      var o = n.getModel(`textStyle`);
      this.el = new fS({
        style: {
          rich: t.richTextStyles,
          text: e,
          lineHeight: 22,
          borderWidth: 1,
          borderColor: r,
          textShadowColor: o.get(`textShadowColor`),
          fill: n.get([`textStyle`, `color`]),
          padding: Qj(n, `richText`),
          verticalAlign: `top`,
          align: `left`
        },
        z: n.get(`z`)
      });
      q([`backgroundColor`, `borderRadius`, `shadowColor`, `shadowBlur`, `shadowOffsetX`, `shadowOffsetY`], function (e) {
        a.el.style[e] = n.get(e);
      });
      q([`textShadowBlur`, `textShadowOffsetX`, `textShadowOffsetY`], function (e) {
        a.el.style[e] = o.get(e) || 0;
      });
      this._zr.add(this.el);
      var s = this;
      this.el.on(`mouseover`, function () {
        if (s._enterable) {
          clearTimeout(s._hideTimeout);
          s._show = true;
        }
        s._inContent = true;
      });
      this.el.on(`mouseout`, function () {
        if (s._enterable && s._show) {
          s.hideLater(s._hideDelay);
        }
        s._inContent = false;
      });
    };
    e.prototype.setEnterable = function (e) {
      this._enterable = e;
    };
    e.prototype.getSize = function () {
      var e = this.el;
      var t = this.el.getBoundingRect();
      var n = rW(e.style);
      return [t.width + n.left + n.right, t.height + n.top + n.bottom];
    };
    e.prototype.moveTo = function (e, t) {
      var n = this.el;
      if (n) {
        var r = this._styleCoord;
        iW(r, this._zr, e, t);
        e = r[0];
        t = r[1];
        var i = n.style;
        var a = nW(i.borderWidth || 0);
        var o = rW(i);
        n.x = e + a + o.left;
        n.y = t + a + o.top;
        n.markRedraw();
      }
    };
    e.prototype._moveIfResized = function () {
      var e = this._styleCoord[2];
      var t = this._styleCoord[3];
      this.moveTo(e * this._zr.getWidth(), t * this._zr.getHeight());
    };
    e.prototype.hide = function () {
      if (this.el) {
        this.el.hide();
      }
      this._show = false;
    };
    e.prototype.hideLater = function (e) {
      if (this._show && (!this._inContent || !this._enterable) && !this._alwaysShowContent) {
        if (e) {
          this._hideDelay = e;
          this._show = false;
          this._hideTimeout = setTimeout(og(this.hide, this), e);
        } else {
          this.hide();
        }
      }
    };
    e.prototype.isShow = function () {
      return this._show;
    };
    e.prototype.dispose = function () {
      this._zr.remove(this.el);
    };
    return e;
  }();
  function nW(e) {
    return Math.max(0, e);
  }
  function rW(e) {
    var t = nW(e.shadowBlur || 0);
    var n = nW(e.shadowOffsetX || 0);
    var r = nW(e.shadowOffsetY || 0);
    return {
      left: nW(t - n),
      right: nW(t + n),
      top: nW(t - r),
      bottom: nW(t + r)
    };
  }
  function iW(e, t, n, r) {
    e[0] = n;
    e[1] = r;
    e[2] = e[0] / t.getWidth();
    e[3] = e[1] / t.getHeight();
  }
  var aW = new sS({
    shape: {
      x: -1,
      y: -1,
      width: 2,
      height: 2
    }
  });
  var oW = function (e) {
    G(t, e);
    function t() {
      var n = e !== null && e.apply(this, arguments) || this;
      n.type = t.type;
      return n;
    }
    t.prototype.init = function (e, t) {
      if (!Rg.node && !!t.getDom()) {
        var n = e.getComponent(`tooltip`);
        var r = this._renderMode = AC(n.get(`renderMode`));
        this._tooltipContent = r === `richText` ? new tW(t) : new eW(t, {
          appendTo: n.get(`appendToBody`, true) ? `body` : n.get(`appendTo`, true)
        });
      }
    };
    t.prototype.render = function (e, t, n) {
      if (!Rg.node && !!n.getDom()) {
        this.group.removeAll();
        this._tooltipModel = e;
        this._ecModel = t;
        this._api = n;
        var r = this._tooltipContent;
        r.update(e);
        r.setEnterable(e.get(`enterable`));
        this._initGlobalListener();
        this._keepShow();
        if (this._renderMode !== `richText` && e.get(`transitionDuration`)) {
          YM(this, `_updatePosition`, 50, `fixRate`);
        } else {
          XM(this, `_updatePosition`);
        }
      }
    };
    t.prototype._initGlobalListener = function () {
      var e = this._tooltipModel.get(`triggerOn`);
      hU(`itemTooltip`, this._api, og(function (t, n, r) {
        if (e !== `none`) {
          if (e.indexOf(t) >= 0) {
            this._tryShow(n, r);
          } else if (t === `leave`) {
            this._hide(r);
          }
        }
      }, this));
    };
    t.prototype._keepShow = function () {
      var e = this._tooltipModel;
      var t = this._ecModel;
      var n = this._api;
      var r = e.get(`triggerOn`);
      if (this._lastX != null && this._lastY != null && r !== `none` && r !== `click`) {
        var i = this;
        clearTimeout(this._refreshUpdateTimeout);
        this._refreshUpdateTimeout = setTimeout(function () {
          if (!n.isDisposed()) {
            i.manuallyShowTip(e, t, n, {
              x: i._lastX,
              y: i._lastY,
              dataByCoordSys: i._lastDataByCoordSys
            });
          }
        });
      }
    };
    t.prototype.manuallyShowTip = function (e, t, n, r) {
      if (r.from !== this.uid && !Rg.node && !!n.getDom()) {
        var i = cW(r, n);
        this._ticket = ``;
        var a = r.dataByCoordSys;
        var o = pW(r, t, n);
        if (o) {
          var s = o.el.getBoundingRect().clone();
          s.applyTransform(o.el.transform);
          this._tryShow({
            offsetX: s.x + s.width / 2,
            offsetY: s.y + s.height / 2,
            target: o.el,
            position: r.position,
            positionDefault: `bottom`
          }, i);
        } else if (r.tooltip && r.x != null && r.y != null) {
          var c = aW;
          c.x = r.x;
          c.y = r.y;
          c.update();
          jC(c).tooltipConfig = {
            name: null,
            option: r.tooltip
          };
          this._tryShow({
            offsetX: r.x,
            offsetY: r.y,
            target: c
          }, i);
        } else if (a) {
          this._tryShow({
            offsetX: r.x,
            offsetY: r.y,
            position: r.position,
            dataByCoordSys: a,
            tooltipOption: r.tooltipOption
          }, i);
        } else if (r.seriesIndex != null) {
          if (this._manuallyAxisShowTip(e, t, n, r)) {
            return;
          }
          var l = CU(r, t);
          var u = l.point[0];
          var d = l.point[1];
          if (u != null && d != null) {
            this._tryShow({
              offsetX: u,
              offsetY: d,
              target: l.el,
              position: r.position,
              positionDefault: `bottom`
            }, i);
          }
        } else if (r.x != null && r.y != null) {
          n.dispatchAction({
            type: `updateAxisPointer`,
            x: r.x,
            y: r.y
          });
          this._tryShow({
            offsetX: r.x,
            offsetY: r.y,
            position: r.position,
            target: n.getZr().findHover(r.x, r.y).target
          }, i);
        }
      }
    };
    t.prototype.manuallyHideTip = function (e, t, n, r) {
      var i = this._tooltipContent;
      if (this._tooltipModel) {
        i.hideLater(this._tooltipModel.get(`hideDelay`));
      }
      this._lastX = this._lastY = this._lastDataByCoordSys = null;
      if (r.from !== this.uid) {
        this._hide(cW(r, n));
      }
    };
    t.prototype._manuallyAxisShowTip = function (e, t, n, r) {
      var i = r.seriesIndex;
      var a = r.dataIndex;
      var o = t.getComponent(`axisPointer`).coordSysAxesInfo;
      if (i != null && a != null && o != null) {
        var s = t.getSeriesByIndex(i);
        if (s && sW([s.getData().getItemModel(a), s, (s.coordinateSystem || {}).model], this._tooltipModel).get(`trigger`) === `axis`) {
          n.dispatchAction({
            type: `updateAxisPointer`,
            seriesIndex: i,
            dataIndex: a,
            position: r.position
          });
          return true;
        }
      }
    };
    t.prototype._tryShow = function (e, t) {
      var n = e.target;
      if (this._tooltipModel) {
        this._lastX = e.offsetX;
        this._lastY = e.offsetY;
        var r = e.dataByCoordSys;
        if (r && r.length) {
          this._showAxisTooltip(r, e);
        } else if (n) {
          if (jC(n).ssrType === `legend`) {
            return;
          }
          this._lastDataByCoordSys = null;
          var i;
          var a;
          gI(n, function (e) {
            if (e.tooltipDisabled) {
              i = a = null;
              return true;
            }
            if (!i && !a) {
              if (jC(e).dataIndex == null) {
                if (jC(e).tooltipConfig != null) {
                  a = e;
                }
              } else {
                i = e;
              }
            }
          }, true);
          if (i) {
            this._showSeriesItemTooltip(e, i, t);
          } else if (a) {
            this._showComponentItemTooltip(e, a, t);
          } else {
            this._hide(t);
          }
        } else {
          this._lastDataByCoordSys = null;
          this._hide(t);
        }
      }
    };
    t.prototype._showOrMove = function (e, t) {
      var n = e.get(`showDelay`);
      t = og(t, this);
      clearTimeout(this._showTimout);
      if (n > 0) {
        this._showTimout = setTimeout(t, n);
      } else {
        t();
      }
    };
    t.prototype._showAxisTooltip = function (e, t) {
      var n = this._ecModel;
      var r = this._tooltipModel;
      var i = [t.offsetX, t.offsetY];
      var a = sW([t.tooltipOption], r);
      var o = this._renderMode;
      var s = [];
      var c = Rj(`section`, {
        blocks: [],
        noHeader: true
      });
      var l = [];
      var u = new $j();
      q(e, function (e) {
        q(e.dataByAxis, function (e) {
          var t = n.getComponent(`${e.axisDim}Axis`, e.axisIndex);
          var i = e.value;
          if (!!t && i != null) {
            var a = rU(i, t.axis, n, e.seriesDataIndices, e.valueLabelOpt);
            var d = Rj(`section`, {
              header: a,
              noHeader: !Cg(a),
              sortBlocks: true,
              blocks: []
            });
            c.blocks.push(d);
            q(e.seriesDataIndices, function (c) {
              var f = n.getSeriesByIndex(c.seriesIndex);
              var p = c.dataIndexInside;
              var m = f.getDataParams(p);
              if (!(m.dataIndex < 0)) {
                m.axisDim = e.axisDim;
                m.axisIndex = e.axisIndex;
                m.axisType = e.axisType;
                m.axisId = e.axisId;
                m.axisValue = $R(t.axis, {
                  value: i
                });
                m.axisValueLabel = a;
                m.marker = u.makeTooltipMarker(`item`, VA(m.color), o);
                var h = dj(f.formatTooltip(p, true, null));
                var g = h.frag;
                if (g) {
                  var _ = sW([f], r).get(`valueFormatter`);
                  d.blocks.push(_ ? K({
                    valueFormatter: _
                  }, g) : g);
                }
                if (h.text) {
                  l.push(h.text);
                }
                s.push(m);
              }
            });
          }
        });
      });
      c.blocks.reverse();
      l.reverse();
      var d = t.position;
      var f = Wj(c, u, o, a.get(`order`), n.get(`useUTC`), a.get(`textStyle`));
      if (f) {
        l.unshift(f);
      }
      var p = o === `richText` ? `
  
  ` : `<br/>`;
      var m = l.join(p);
      this._showOrMove(a, function () {
        if (this._updateContentNotChangedOnAxis(e, s)) {
          this._updatePosition(a, d, i[0], i[1], this._tooltipContent, s);
        } else {
          this._showTooltipContent(a, m, s, `${Math.random()}`, i[0], i[1], d, null, u);
        }
      });
    };
    t.prototype._showSeriesItemTooltip = function (e, t, n) {
      var r = this._ecModel;
      var i = jC(t);
      var a = i.seriesIndex;
      var o = r.getSeriesByIndex(a);
      var s = i.dataModel || o;
      var c = i.dataIndex;
      var l = i.dataType;
      var u = s.getData(l);
      var d = this._renderMode;
      var f = e.positionDefault;
      var p = sW([u.getItemModel(c), s, o && (o.coordinateSystem || {}).model], this._tooltipModel, f ? {
        position: f
      } : null);
      var m = p.get(`trigger`);
      if (m == null || m === `item`) {
        var h = s.getDataParams(c, l);
        var g = new $j();
        h.marker = g.makeTooltipMarker(`item`, VA(h.color), d);
        var _ = dj(s.formatTooltip(c, false, l));
        var v = p.get(`order`);
        var y = p.get(`valueFormatter`);
        var b = _.frag;
        var x = b ? Wj(y ? K({
          valueFormatter: y
        }, b) : b, g, d, v, r.get(`useUTC`), p.get(`textStyle`)) : _.text;
        var S = `item_${s.name}_${c}`;
        this._showOrMove(p, function () {
          this._showTooltipContent(p, x, h, S, e.offsetX, e.offsetY, e.position, e.target, g);
        });
        n({
          type: `showTip`,
          dataIndexInside: c,
          dataIndex: u.getRawIndex(c),
          seriesIndex: a,
          from: this.uid
        });
      }
    };
    t.prototype._showComponentItemTooltip = function (e, t, n) {
      var r = this._renderMode === `html`;
      var i = jC(t);
      var a = i.tooltipConfig.option || {};
      var o = a.encodeHTMLContent;
      if (Y(a)) {
        var s = a;
        a = {
          content: s,
          formatter: s
        };
        o = true;
      }
      if (o && r && a.content) {
        a = qh(a);
        a.content = sA(a.content);
      }
      var c = [a];
      var l = this._ecModel.getComponent(i.componentMainType, i.componentIndex);
      if (l) {
        c.push(l);
      }
      c.push({
        formatter: a.content
      });
      var u = e.positionDefault;
      var d = sW(c, this._tooltipModel, u ? {
        position: u
      } : null);
      var f = d.get(`content`);
      var p = `${Math.random()}`;
      var m = new $j();
      this._showOrMove(d, function () {
        var n = qh(d.get(`formatterParams`) || {});
        this._showTooltipContent(d, f, n, p, e.offsetX, e.offsetY, e.position, t, m);
      });
      n({
        type: `showTip`,
        from: this.uid
      });
    };
    t.prototype._showTooltipContent = function (e, t, n, r, i, a, o, s, c) {
      this._ticket = ``;
      if (!!e.get(`showContent`) && !!e.get(`show`)) {
        var l = this._tooltipContent;
        l.setEnterable(e.get(`enterable`));
        var u = e.get(`formatter`);
        o ||= e.get(`position`);
        var d = t;
        var f = this._getNearestPoint([i, a], n, e.get(`trigger`), e.get(`borderColor`), e.get(`defaultBorderColor`, true)).color;
        if (u) {
          if (Y(u)) {
            var p = e.ecModel.get(`useUTC`);
            var m = J(n) ? n[0] : n;
            var h = m && m.axisType && m.axisType.indexOf(`time`) >= 0;
            d = u;
            if (h) {
              d = TA(m.axisValue, d, p);
            }
            d = zA(d, n, true);
          } else if (cg(u)) {
            var g = og(function (t, r) {
              if (t === this._ticket) {
                l.setContent(r, c, e, f, o);
                this._updatePosition(e, o, i, a, l, n, s);
              }
            }, this);
            this._ticket = r;
            d = u(n, r, g);
          } else {
            d = u;
          }
        }
        l.setContent(d, c, e, f, o);
        l.show(e, f);
        this._updatePosition(e, o, i, a, l, n, s);
      }
    };
    t.prototype._getNearestPoint = function (e, t, n, r, i) {
      if (n === `axis` || J(t)) {
        return {
          color: r || i
        };
      }
      if (!J(t)) {
        return {
          color: r || t.color || t.borderColor
        };
      }
    };
    t.prototype._updatePosition = function (e, t, n, r, i, a, o) {
      var s = this._api.getWidth();
      var c = this._api.getHeight();
      t ||= e.get(`position`);
      var l = i.getSize();
      var u = e.get(`align`);
      var d = e.get(`verticalAlign`);
      var f = o && o.getBoundingRect().clone();
      if (o) {
        f.applyTransform(o.transform);
      }
      if (cg(t)) {
        t = t([n, r], a, i.el, f, {
          viewSize: [s, c],
          contentSize: l.slice()
        });
      }
      if (J(t)) {
        n = MS(t[0], s);
        r = MS(t[1], c);
      } else if (X(t)) {
        var p = t;
        p.width = l[0];
        p.height = l[1];
        var m = qA(p, {
          width: s,
          height: c
        });
        n = m.x;
        r = m.y;
        u = null;
        d = null;
      } else if (Y(t) && o) {
        var h = dW(t, f, l, e.get(`borderWidth`));
        n = h[0];
        r = h[1];
      } else {
        var h = lW(n, r, i, s, c, u ? null : 20, d ? null : 20);
        n = h[0];
        r = h[1];
      }
      if (u) {
        n -= fW(u) ? l[0] / 2 : u === `right` ? l[0] : 0;
      }
      if (d) {
        r -= fW(d) ? l[1] / 2 : d === `bottom` ? l[1] : 0;
      }
      if (RU(e)) {
        var h = uW(n, r, i, s, c);
        n = h[0];
        r = h[1];
      }
      i.moveTo(n, r);
    };
    t.prototype._updateContentNotChangedOnAxis = function (e, t) {
      var n = this._lastDataByCoordSys;
      var r = this._cbParamsList;
      var i = !!n && n.length === e.length;
      if (i) {
        q(n, function (n, a) {
          var o = n.dataByAxis || [];
          var s = (e[a] || {}).dataByAxis || [];
          i &&= o.length === s.length;
          if (i) {
            q(o, function (e, n) {
              var a = s[n] || {};
              var o = e.seriesDataIndices || [];
              var c = a.seriesDataIndices || [];
              i = i && e.value === a.value && e.axisType === a.axisType && e.axisId === a.axisId && o.length === c.length;
              if (i) {
                q(o, function (e, t) {
                  var n = c[t];
                  i = i && e.seriesIndex === n.seriesIndex && e.dataIndex === n.dataIndex;
                });
              }
              if (r) {
                q(e.seriesDataIndices, function (e) {
                  var n = e.seriesIndex;
                  var a = t[n];
                  var o = r[n];
                  if (a && o && o.data !== a.data) {
                    i = false;
                  }
                });
              }
            });
          }
        });
      }
      this._lastDataByCoordSys = e;
      this._cbParamsList = t;
      return !!i;
    };
    t.prototype._hide = function (e) {
      this._lastDataByCoordSys = null;
      e({
        type: `hideTip`,
        from: this.uid
      });
    };
    t.prototype.dispose = function (e, t) {
      if (!Rg.node && !!t.getDom()) {
        XM(this, `_updatePosition`);
        this._tooltipContent.dispose();
        xU(`itemTooltip`, t);
      }
    };
    t.type = `tooltip`;
    return t;
  }(MF);
  function sW(e, t, n) {
    var r = t.ecModel;
    var i;
    if (n) {
      i = new MD(n, r, r);
      i = new MD(t.option, i, r);
    } else {
      i = t;
    }
    for (var a = e.length - 1; a >= 0; a--) {
      var o = e[a];
      if (o) {
        if (o instanceof MD) {
          o = o.get(`tooltip`, true);
        }
        if (Y(o)) {
          o = {
            formatter: o
          };
        }
        if (o) {
          i = new MD(o, i, r);
        }
      }
    }
    return i;
  }
  function cW(e, t) {
    return e.dispatchAction || og(t.dispatchAction, t);
  }
  function lW(e, t, n, r, i, a, o) {
    var s = n.getSize();
    var c = s[0];
    var l = s[1];
    if (a != null) {
      if (e + c + a + 2 > r) {
        e -= c + a;
      } else {
        e += a;
      }
    }
    if (o != null) {
      if (t + l + o > i) {
        t -= l + o;
      } else {
        t += o;
      }
    }
    return [e, t];
  }
  function uW(e, t, n, r, i) {
    var a = n.getSize();
    var o = a[0];
    var s = a[1];
    e = Math.min(e + o, r) - o;
    t = Math.min(t + s, i) - s;
    e = Math.max(e, 0);
    t = Math.max(t, 0);
    return [e, t];
  }
  function dW(e, t, n, r) {
    var i = n[0];
    var a = n[1];
    var o = Math.ceil(Math.SQRT2 * r) + 8;
    var s = 0;
    var c = 0;
    var l = t.width;
    var u = t.height;
    switch (e) {
      case `inside`:
        s = t.x + l / 2 - i / 2;
        c = t.y + u / 2 - a / 2;
        break;
      case `top`:
        s = t.x + l / 2 - i / 2;
        c = t.y - a - o;
        break;
      case `bottom`:
        s = t.x + l / 2 - i / 2;
        c = t.y + u + o;
        break;
      case `left`:
        s = t.x - i - o;
        c = t.y + u / 2 - a / 2;
        break;
      case `right`:
        s = t.x + l + o;
        c = t.y + u / 2 - a / 2;
    }
    return [s, c];
  }
  function fW(e) {
    return e === `center` || e === `middle`;
  }
  function pW(e, t, n) {
    var r = TC(e).queryOptionMap;
    var i = r.keys()[0];
    if (!!i && i !== `series`) {
      var a = DC(t, i, r.get(i), {
        useDefault: false,
        enableAll: false,
        enableNone: false
      }).models[0];
      if (a) {
        var o = n.getViewOfComponentModel(a);
        var s;
        o.group.traverse(function (t) {
          var n = jC(t).tooltipConfig;
          if (n && n.name === e.name) {
            s = t;
            return true;
          }
        });
        if (s) {
          return {
            componentMainType: i,
            componentIndex: a.componentIndex,
            el: s
          };
        }
      }
    }
  }
  function mW(e) {
    XR(IU);
    e.registerComponentModel(LU);
    e.registerComponentView(oW);
    e.registerAction({
      type: `showTip`,
      event: `showTip`,
      update: `tooltip:manuallyShowTip`
    }, Fg);
    e.registerAction({
      type: `hideTip`,
      event: `hideTip`,
      update: `tooltip:manuallyHideTip`
    }, Fg);
  }
  function hW(e, t, n) {
    var r = Mh.createCanvas();
    var i = t.getWidth();
    var a = t.getHeight();
    var o = r.style;
    if (o) {
      o.position = `absolute`;
      o.left = `0`;
      o.top = `0`;
      o.width = `${i}px`;
      o.height = `${a}px`;
      r.setAttribute(`data-zr-dom-id`, e);
    }
    r.width = i * n;
    r.height = a * n;
    return r;
  }
  var gW = function (e) {
    G(t, e);
    function t(t, n, r) {
      var i = e.call(this) || this;
      i.motionBlur = false;
      i.lastFrameAlpha = 0.7;
      i.dpr = 1;
      i.virtual = false;
      i.config = {};
      i.incremental = false;
      i.zlevel = 0;
      i.maxRepaintRectCount = 5;
      i.__dirty = true;
      i.__firstTimePaint = true;
      i.__used = false;
      i.__drawIndex = 0;
      i.__startIndex = 0;
      i.__endIndex = 0;
      i.__prevStartIndex = null;
      i.__prevEndIndex = null;
      var a;
      r ||= hb;
      if (typeof t == `string`) {
        a = hW(t, n, r);
      } else if (X(t)) {
        a = t;
        t = a.id;
      }
      i.id = t;
      i.dom = a;
      var o = a.style;
      if (o) {
        Ng(a);
        a.onselectstart = function () {
          return false;
        };
        o.padding = `0`;
        o.margin = `0`;
        o.borderWidth = `0`;
      }
      i.painter = n;
      i.dpr = r;
      return i;
    }
    t.prototype.getElementCount = function () {
      return this.__endIndex - this.__startIndex;
    };
    t.prototype.afterBrush = function () {
      this.__prevStartIndex = this.__startIndex;
      this.__prevEndIndex = this.__endIndex;
    };
    t.prototype.initContext = function () {
      this.ctx = this.dom.getContext(`2d`);
      this.ctx.dpr = this.dpr;
    };
    t.prototype.setUnpainted = function () {
      this.__firstTimePaint = true;
    };
    t.prototype.createBackBuffer = function () {
      var e = this.dpr;
      this.domBack = hW(`back-${this.id}`, this.painter, e);
      this.ctxBack = this.domBack.getContext(`2d`);
      if (e !== 1) {
        this.ctxBack.scale(e, e);
      }
    };
    t.prototype.createRepaintRects = function (e, t, n, r) {
      if (this.__firstTimePaint) {
        this.__firstTimePaint = false;
        return null;
      }
      var i = [];
      var a = this.maxRepaintRectCount;
      var o = false;
      var s = new Q(0, 0, 0, 0);
      function c(e) {
        if (!!e.isFinite() && !e.isZero()) {
          if (i.length === 0) {
            var t = new Q(0, 0, 0, 0);
            t.copy(e);
            i.push(t);
          } else {
            var n = false;
            var r = Infinity;
            var c = 0;
            for (var l = 0; l < i.length; ++l) {
              var u = i[l];
              if (u.intersect(e)) {
                var d = new Q(0, 0, 0, 0);
                d.copy(u);
                d.union(e);
                i[l] = d;
                n = true;
                break;
              } else if (o) {
                s.copy(e);
                s.union(u);
                var f = e.width * e.height;
                var p = u.width * u.height;
                var m = s.width * s.height - f - p;
                if (m < r) {
                  r = m;
                  c = l;
                }
              }
            }
            if (o) {
              i[c].union(e);
              n = true;
            }
            if (!n) {
              var t = new Q(0, 0, 0, 0);
              t.copy(e);
              i.push(t);
            }
            o ||= i.length >= a;
          }
        }
      }
      for (var l = this.__startIndex; l < this.__endIndex; ++l) {
        var u = e[l];
        if (u) {
          var d = u.shouldBePainted(n, r, true, true);
          var f = u.__isRendered && (u.__dirty & 1 || !d) ? u.getPrevPaintRect() : null;
          if (f) {
            c(f);
          }
          var p = d && (u.__dirty & 1 || !u.__isRendered) ? u.getPaintRect() : null;
          if (p) {
            c(p);
          }
        }
      }
      for (var l = this.__prevStartIndex; l < this.__prevEndIndex; ++l) {
        var u = t[l];
        var d = u && u.shouldBePainted(n, r, true, true);
        if (u && (!d || !u.__zr) && u.__isRendered) {
          var f = u.getPrevPaintRect();
          if (f) {
            c(f);
          }
        }
      }
      var m;
      do {
        m = false;
        for (var l = 0; l < i.length;) {
          if (i[l].isZero()) {
            i.splice(l, 1);
            continue;
          }
          for (var h = l + 1; h < i.length;) {
            if (i[l].intersect(i[h])) {
              m = true;
              i[l].union(i[h]);
              i.splice(h, 1);
            } else {
              h++;
            }
          }
          l++;
        }
      } while (m);
      this._paintRects = i;
      return i;
    };
    t.prototype.debugGetPaintRects = function () {
      return (this._paintRects || []).slice();
    };
    t.prototype.resize = function (e, t) {
      var n = this.dpr;
      var r = this.dom;
      var i = r.style;
      var a = this.domBack;
      if (i) {
        i.width = `${e}px`;
        i.height = `${t}px`;
      }
      r.width = e * n;
      r.height = t * n;
      if (a) {
        a.width = e * n;
        a.height = t * n;
        if (n !== 1) {
          this.ctxBack.scale(n, n);
        }
      }
    };
    t.prototype.clear = function (e, t, n) {
      var r = this.dom;
      var i = this.ctx;
      var a = r.width;
      var o = r.height;
      t ||= this.clearColor;
      var s = this.motionBlur && !e;
      var c = this.lastFrameAlpha;
      var l = this.dpr;
      var u = this;
      if (s) {
        if (!this.domBack) {
          this.createBackBuffer();
        }
        this.ctxBack.globalCompositeOperation = `copy`;
        this.ctxBack.drawImage(r, 0, 0, a / l, o / l);
      }
      var d = this.domBack;
      function f(e, n, r, a) {
        i.clearRect(e, n, r, a);
        if (t && t !== `transparent`) {
          var o = undefined;
          if (mg(t)) {
            o = (t.global || t.__width === r && t.__height === a) && t.__canvasGradient || CI(i, t, {
              x: 0,
              y: 0,
              width: r,
              height: a
            });
            t.__canvasGradient = o;
            t.__width = r;
            t.__height = a;
          } else if (hg(t)) {
            t.scaleX = t.scaleX || l;
            t.scaleY = t.scaleY || l;
            o = FI(i, t, {
              dirty: function () {
                u.setUnpainted();
                u.painter.refresh();
              }
            });
          }
          i.save();
          i.fillStyle = o || t;
          i.fillRect(e, n, r, a);
          i.restore();
        }
        if (s) {
          i.save();
          i.globalAlpha = c;
          i.drawImage(d, e, n, r, a);
          i.restore();
        }
      }
      if (!n || s) {
        f(0, 0, a, o);
      } else if (n.length) {
        q(n, function (e) {
          f(e.x * l, e.y * l, e.width * l, e.height * l);
        });
      }
    };
    return t;
  }(pb);
  var _W = 100000;
  var vW = 314159;
  var yW = 0.01;
  var bW = 0.001;
  function xW(e) {
    if (e) {
      if (e.__builtin__) {
        return true;
      } else {
        return typeof e.resize == `function` && typeof e.refresh == `function`;
      }
    } else {
      return false;
    }
  }
  function SW(e, t) {
    var n = document.createElement(`div`);
    n.style.cssText = `${[`position:relative`, `width:${e}px`, `height:${t}px`, `padding:0`, `margin:0`, `border-width:0`].join(`;`)};`;
    return n;
  }
  var CW = function () {
    function e(e, t, n, r) {
      this.type = `canvas`;
      this._zlevelList = [];
      this._prevDisplayList = [];
      this._layers = {};
      this._layerConfig = {};
      this._needsManuallyCompositing = false;
      this.type = `canvas`;
      var i = !e.nodeName || e.nodeName.toUpperCase() === `CANVAS`;
      this._opts = n = K({}, n || {});
      this.dpr = n.devicePixelRatio || hb;
      this._singleCanvas = i;
      this.root = e;
      if (e.style) {
        Ng(e);
        e.innerHTML = ``;
      }
      this.storage = t;
      var a = this._zlevelList;
      this._prevDisplayList = [];
      var o = this._layers;
      if (i) {
        var s = e;
        var c = s.width;
        var l = s.height;
        if (n.width != null) {
          c = n.width;
        }
        if (n.height != null) {
          l = n.height;
        }
        this.dpr = n.devicePixelRatio || 1;
        s.width = c * this.dpr;
        s.height = l * this.dpr;
        this._width = c;
        this._height = l;
        var u = new gW(s, this, this.dpr);
        u.__builtin__ = true;
        u.initContext();
        o[vW] = u;
        u.zlevel = vW;
        a.push(vW);
        this._domRoot = e;
      } else {
        this._width = EI(e, 0, n);
        this._height = EI(e, 1, n);
        var d = this._domRoot = SW(this._width, this._height);
        e.appendChild(d);
      }
    }
    e.prototype.getType = function () {
      return `canvas`;
    };
    e.prototype.isSingleCanvas = function () {
      return this._singleCanvas;
    };
    e.prototype.getViewportRoot = function () {
      return this._domRoot;
    };
    e.prototype.getViewportRootOffset = function () {
      var e = this.getViewportRoot();
      if (e) {
        return {
          offsetLeft: e.offsetLeft || 0,
          offsetTop: e.offsetTop || 0
        };
      }
    };
    e.prototype.refresh = function (e) {
      var t = this.storage.getDisplayList(true);
      var n = this._prevDisplayList;
      var r = this._zlevelList;
      this._redrawId = Math.random();
      this._paintList(t, n, e, this._redrawId);
      for (var i = 0; i < r.length; i++) {
        var a = r[i];
        var o = this._layers[a];
        if (!o.__builtin__ && o.refresh) {
          var s = i === 0 ? this._backgroundColor : null;
          o.refresh(s);
        }
      }
      if (this._opts.useDirtyRect) {
        this._prevDisplayList = t.slice();
      }
      return this;
    };
    e.prototype.refreshHover = function () {
      this._paintHoverList(this.storage.getDisplayList(false));
    };
    e.prototype._paintHoverList = function (e) {
      var t = e.length;
      var n = this._hoverlayer;
      if (n) {
        n.clear();
      }
      if (t) {
        var r = {
          inHover: true,
          viewWidth: this._width,
          viewHeight: this._height
        };
        var i;
        for (var a = 0; a < t; a++) {
          var o = e[a];
          if (o.__inHover) {
            n ||= this._hoverlayer = this.getLayer(_W);
            if (!i) {
              i = n.ctx;
              i.save();
            }
            tL(i, o, r, a === t - 1);
          }
        }
        if (i) {
          i.restore();
        }
      }
    };
    e.prototype.getHoverLayer = function () {
      return this.getLayer(_W);
    };
    e.prototype.paintOne = function (e, t) {
      eL(e, t);
    };
    e.prototype._paintList = function (e, t, n, r) {
      if (this._redrawId === r) {
        n ||= false;
        this._updateLayerStatus(e);
        var i = this._doPaintList(e, t, n);
        var a = i.finished;
        var o = i.needsRefreshHover;
        if (this._needsManuallyCompositing) {
          this._compositeManually();
        }
        if (o) {
          this._paintHoverList(e);
        }
        if (a) {
          this.eachLayer(function (e) {
            if (e.afterBrush) {
              e.afterBrush();
            }
          });
        } else {
          var s = this;
          aP(function () {
            s._paintList(e, t, n, r);
          });
        }
      }
    };
    e.prototype._compositeManually = function () {
      var e = this.getLayer(vW).ctx;
      var t = this._domRoot.width;
      var n = this._domRoot.height;
      e.clearRect(0, 0, t, n);
      this.eachBuiltinLayer(function (r) {
        if (r.virtual) {
          e.drawImage(r.dom, 0, 0, t, n);
        }
      });
    };
    e.prototype._doPaintList = function (e, t, n) {
      var r = this;
      var i = [];
      var a = this._opts.useDirtyRect;
      for (var o = 0; o < this._zlevelList.length; o++) {
        var s = this._zlevelList[o];
        var c = this._layers[s];
        if (c.__builtin__ && c !== this._hoverlayer && (c.__dirty || n)) {
          i.push(c);
        }
      }
      var l = true;
      var u = false;
      var d = function (o) {
        var s = i[o];
        var c = s.ctx;
        var d = a && s.createRepaintRects(e, t, f._width, f._height);
        var p = n ? s.__startIndex : s.__drawIndex;
        var m = !n && s.incremental && Date.now;
        var h = m && Date.now();
        var g = s.zlevel === f._zlevelList[0] ? f._backgroundColor : null;
        if (s.__startIndex === s.__endIndex) {
          s.clear(false, g, d);
        } else if (p === s.__startIndex) {
          var _ = e[p];
          if (!_.incremental || !_.notClear || n) {
            s.clear(false, g, d);
          }
        }
        if (p === -1) {
          console.error(`For some unknown reason. drawIndex is -1`);
          p = s.__startIndex;
        }
        var v;
        function y(t) {
          var n = {
            inHover: false,
            allClipped: false,
            prevEl: null,
            viewWidth: r._width,
            viewHeight: r._height
          };
          for (v = p; v < s.__endIndex; v++) {
            var i = e[v];
            if (i.__inHover) {
              u = true;
            }
            r._doPaintEl(i, s, a, t, n, v === s.__endIndex - 1);
            if (m && Date.now() - h > 15) {
              break;
            }
          }
          if (n.prevElClipPaths) {
            c.restore();
          }
        }
        if (d) {
          if (d.length === 0) {
            v = s.__endIndex;
          } else {
            var b = f.dpr;
            for (var x = 0; x < d.length; ++x) {
              var S = d[x];
              c.save();
              c.beginPath();
              c.rect(S.x * b, S.y * b, S.width * b, S.height * b);
              c.clip();
              y(S);
              c.restore();
            }
          }
        } else {
          c.save();
          y();
          c.restore();
        }
        s.__drawIndex = v;
        if (s.__drawIndex < s.__endIndex) {
          l = false;
        }
      };
      var f = this;
      for (var p = 0; p < i.length; p++) {
        d(p);
      }
      if (Rg.wxa) {
        q(this._layers, function (e) {
          if (e && e.ctx && e.ctx.draw) {
            e.ctx.draw();
          }
        });
      }
      return {
        finished: l,
        needsRefreshHover: u
      };
    };
    e.prototype._doPaintEl = function (e, t, n, r, i, a) {
      var o = t.ctx;
      if (n) {
        var s = e.getPaintRect();
        if (!r || s && s.intersect(r)) {
          tL(o, e, i, a);
          e.setPrevPaintRect(s);
        }
      } else {
        tL(o, e, i, a);
      }
    };
    e.prototype.getLayer = function (e, t) {
      if (this._singleCanvas && !this._needsManuallyCompositing) {
        e = vW;
      }
      var n = this._layers[e];
      if (!n) {
        n = new gW(`zr_${e}`, this, this.dpr);
        n.zlevel = e;
        n.__builtin__ = true;
        if (this._layerConfig[e]) {
          Jh(n, this._layerConfig[e], true);
        } else if (this._layerConfig[e - yW]) {
          Jh(n, this._layerConfig[e - yW], true);
        }
        if (t) {
          n.virtual = t;
        }
        this.insertLayer(e, n);
        n.initContext();
      }
      return n;
    };
    e.prototype.insertLayer = function (e, t) {
      var n = this._layers;
      var r = this._zlevelList;
      var i = r.length;
      var a = this._domRoot;
      var o = null;
      var s = -1;
      if (!n[e] && xW(t)) {
        if (i > 0 && e > r[0]) {
          for (s = 0; s < i - 1 && (!(r[s] < e) || !(r[s + 1] > e)); s++);
          o = n[r[s]];
        }
        r.splice(s + 1, 0, e);
        n[e] = t;
        if (!t.virtual) {
          if (o) {
            var c = o.dom;
            if (c.nextSibling) {
              a.insertBefore(t.dom, c.nextSibling);
            } else {
              a.appendChild(t.dom);
            }
          } else if (a.firstChild) {
            a.insertBefore(t.dom, a.firstChild);
          } else {
            a.appendChild(t.dom);
          }
        }
        t.painter ||= this;
      }
    };
    e.prototype.eachLayer = function (e, t) {
      for (var n = this._zlevelList, r = 0; r < n.length; r++) {
        var i = n[r];
        e.call(t, this._layers[i], i);
      }
    };
    e.prototype.eachBuiltinLayer = function (e, t) {
      for (var n = this._zlevelList, r = 0; r < n.length; r++) {
        var i = n[r];
        var a = this._layers[i];
        if (a.__builtin__) {
          e.call(t, a, i);
        }
      }
    };
    e.prototype.eachOtherLayer = function (e, t) {
      for (var n = this._zlevelList, r = 0; r < n.length; r++) {
        var i = n[r];
        var a = this._layers[i];
        if (!a.__builtin__) {
          e.call(t, a, i);
        }
      }
    };
    e.prototype.getLayers = function () {
      return this._layers;
    };
    e.prototype._updateLayerStatus = function (e) {
      this.eachBuiltinLayer(function (e, t) {
        e.__dirty = e.__used = false;
      });
      function t(e) {
        if (i) {
          if (i.__endIndex !== e) {
            i.__dirty = true;
          }
          i.__endIndex = e;
        }
      }
      if (this._singleCanvas) {
        for (var n = 1; n < e.length; n++) {
          var r = e[n];
          if (r.zlevel !== e[n - 1].zlevel || r.incremental) {
            this._needsManuallyCompositing = true;
            break;
          }
        }
      }
      var i = null;
      var a = 0;
      var o;
      var s;
      for (s = 0; s < e.length; s++) {
        var r = e[s];
        var c = r.zlevel;
        var l = undefined;
        if (o !== c) {
          o = c;
          a = 0;
        }
        if (r.incremental) {
          l = this.getLayer(c + bW, this._needsManuallyCompositing);
          l.incremental = true;
          a = 1;
        } else {
          l = this.getLayer(c + (a > 0 ? yW : 0), this._needsManuallyCompositing);
        }
        if (!l.__builtin__) {
          Kh(`ZLevel ${c} has been used by unkown layer ${l.id}`);
        }
        if (l !== i) {
          l.__used = true;
          if (l.__startIndex !== s) {
            l.__dirty = true;
          }
          l.__startIndex = s;
          if (l.incremental) {
            l.__drawIndex = -1;
          } else {
            l.__drawIndex = s;
          }
          t(s);
          i = l;
        }
        if (r.__dirty & 1 && !r.__inHover) {
          l.__dirty = true;
          if (l.incremental && l.__drawIndex < 0) {
            l.__drawIndex = s;
          }
        }
      }
      t(s);
      this.eachBuiltinLayer(function (e, t) {
        if (!e.__used && e.getElementCount() > 0) {
          e.__dirty = true;
          e.__startIndex = e.__endIndex = e.__drawIndex = 0;
        }
        if (e.__dirty && e.__drawIndex < 0) {
          e.__drawIndex = e.__startIndex;
        }
      });
    };
    e.prototype.clear = function () {
      this.eachBuiltinLayer(this._clearLayer);
      return this;
    };
    e.prototype._clearLayer = function (e) {
      e.clear();
    };
    e.prototype.setBackgroundColor = function (e) {
      this._backgroundColor = e;
      q(this._layers, function (e) {
        e.setUnpainted();
      });
    };
    e.prototype.configLayer = function (e, t) {
      if (t) {
        var n = this._layerConfig;
        if (n[e]) {
          Jh(n[e], t, true);
        } else {
          n[e] = t;
        }
        for (var r = 0; r < this._zlevelList.length; r++) {
          var i = this._zlevelList[r];
          if (i === e || i === e + yW) {
            var a = this._layers[i];
            Jh(a, n[e], true);
          }
        }
      }
    };
    e.prototype.delLayer = function (e) {
      var t = this._layers;
      var n = this._zlevelList;
      var r = t[e];
      if (r) {
        r.dom.parentNode.removeChild(r.dom);
        delete t[e];
        n.splice(Zh(n, e), 1);
      }
    };
    e.prototype.resize = function (e, t) {
      if (this._domRoot.style) {
        var n = this._domRoot;
        n.style.display = `none`;
        var r = this._opts;
        var i = this.root;
        if (e != null) {
          r.width = e;
        }
        if (t != null) {
          r.height = t;
        }
        e = EI(i, 0, r);
        t = EI(i, 1, r);
        n.style.display = ``;
        if (this._width !== e || t !== this._height) {
          n.style.width = `${e}px`;
          n.style.height = `${t}px`;
          for (var a in this._layers) {
            if (this._layers.hasOwnProperty(a)) {
              this._layers[a].resize(e, t);
            }
          }
          this.refresh(true);
        }
        this._width = e;
        this._height = t;
      } else {
        if (e == null || t == null) {
          return;
        }
        this._width = e;
        this._height = t;
        this.getLayer(vW).resize(e, t);
      }
      return this;
    };
    e.prototype.clearLayer = function (e) {
      var t = this._layers[e];
      if (t) {
        t.clear();
      }
    };
    e.prototype.dispose = function () {
      this.root.innerHTML = ``;
      this.root = this.storage = this._domRoot = this._layers = null;
    };
    e.prototype.getRenderedCanvas = function (e) {
      e ||= {};
      if (this._singleCanvas && !this._compositeManually) {
        return this._layers[vW].dom;
      }
      var t = new gW(`image`, this, e.pixelRatio || this.dpr);
      t.initContext();
      t.clear(false, e.backgroundColor || this._backgroundColor);
      var n = t.ctx;
      if (e.pixelRatio <= this.dpr) {
        this.refresh();
        var r = t.dom.width;
        var i = t.dom.height;
        this.eachLayer(function (e) {
          if (e.__builtin__) {
            n.drawImage(e.dom, 0, 0, r, i);
          } else if (e.renderToCanvas) {
            n.save();
            e.renderToCanvas(n);
            n.restore();
          }
        });
      } else {
        var a = {
          inHover: false,
          viewWidth: this._width,
          viewHeight: this._height
        };
        var o = this.storage.getDisplayList(true);
        for (var s = 0, c = o.length; s < c; s++) {
          var l = o[s];
          tL(n, l, a, s === c - 1);
        }
      }
      return t.dom;
    };
    e.prototype.getWidth = function () {
      return this._width;
    };
    e.prototype.getHeight = function () {
      return this._height;
    };
    return e;
  }();
  function wW(e) {
    e.registerPainter(`canvas`, CW);
  }
  var TW = {
    type: `FeatureCollection`,
    features: [{
      type: `Feature`,
      properties: {
        name: `北京市`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[117.35, 40.58], [117.39, 40.56], [117.43, 40.58], [117.41, 40.61], [117.47, 40.65], [117.47, 40.65], [117.5, 40.64], [117.51, 40.66], [117.49, 40.68], [117.41, 40.69], [117.34, 40.67], [117.32, 40.66], [117.28, 40.66], [117.21, 40.69], [117.12, 40.7], [117.11, 40.71], [117.01, 40.69], [116.96, 40.71], [116.93, 40.75], [116.92, 40.77], [116.85, 40.84], [116.81, 40.85], [116.76, 40.89], [116.71, 40.91], [116.72, 40.93], [116.68, 40.97], [116.7, 41.02], [116.69, 41.04], [116.65, 41.06], [116.62, 41.05], [116.62, 41.02], [116.6, 40.97], [116.57, 40.99], [116.52, 40.98], [116.52, 40.98], [116.46, 40.98], [116.45, 40.95], [116.48, 40.9], [116.4, 40.91], [116.37, 40.94], [116.34, 40.93], [116.33, 40.9], [116.44, 40.82], [116.47, 40.77], [116.45, 40.77], [116.32, 40.77], [116.31, 40.75], [116.27, 40.76], [116.25, 40.79], [116.22, 40.74], [116.2, 40.74], [116.17, 40.7], [116.16, 40.66], [116.13, 40.67], [116.1, 40.63], [116.01, 40.58], [115.98, 40.58], [115.97, 40.6], [115.91, 40.62], [115.89, 40.6], [115.83, 40.59], [115.82, 40.56], [115.78, 40.56], [115.76, 40.54], [115.74, 40.5], [115.78, 40.49], [115.77, 40.44], [115.86, 40.36], [115.92, 40.35], [115.95, 40.28], [115.97, 40.26], [115.9, 40.23], [115.87, 40.19], [115.86, 40.19], [115.85, 40.15], [115.81, 40.15], [115.77, 40.18], [115.75, 40.15], [115.75, 40.15], [115.6, 40.12], [115.59, 40.1], [115.53, 40.08], [115.49, 40.04], [115.45, 40.03], [115.45, 39.99], [115.43, 39.98], [115.43, 39.95], [115.48, 39.94], [115.52, 39.9], [115.52, 39.89], [115.52, 39.89], [115.53, 39.88], [115.51, 39.84], [115.57, 39.82], [115.55, 39.79], [115.51, 39.78], [115.48, 39.8], [115.48, 39.8], [115.44, 39.79], [115.44, 39.75], [115.49, 39.74], [115.49, 39.67], [115.48, 39.65], [115.48, 39.65], [115.52, 39.64], [115.52, 39.6], [115.55, 39.62], [115.59, 39.59], [115.63, 39.6], [115.63, 39.6], [115.67, 39.62], [115.7, 39.58], [115.7, 39.58], [115.7, 39.57], [115.7, 39.57], [115.72, 39.56], [115.72, 39.56], [115.72, 39.55], [115.72, 39.55], [115.72, 39.55], [115.72, 39.55], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.74, 39.54], [115.74, 39.54], [115.74, 39.54], [115.74, 39.54], [115.75, 39.52], [115.81, 39.51], [115.81, 39.51], [115.82, 39.52], [115.82, 39.52], [115.83, 39.54], [115.87, 39.55], [115.87, 39.55], [115.92, 39.58], [115.92, 39.58], [115.91, 39.6], [115.91, 39.6], [115.96, 39.56], [115.98, 39.6], [116, 39.58], [116.03, 39.59], [116.04, 39.57], [116.1, 39.58], [116.13, 39.57], [116.15, 39.58], [116.2, 39.59], [116.24, 39.56], [116.26, 39.5], [116.31, 39.49], [116.34, 39.46], [116.36, 39.46], [116.36, 39.46], [116.43, 39.44], [116.45, 39.45], [116.44, 39.48], [116.41, 39.48], [116.4, 39.53], [116.44, 39.51], [116.44, 39.53], [116.48, 39.54], [116.47, 39.55], [116.51, 39.55], [116.52, 39.6], [116.59, 39.62], [116.59, 39.62], [116.62, 39.6], [116.66, 39.61], [116.72, 39.59], [116.72, 39.59], [116.72, 39.59], [116.72, 39.59], [116.73, 39.6], [116.73, 39.6], [116.71, 39.62], [116.75, 39.62], [116.79, 39.6], [116.81, 39.62], [116.85, 39.67], [116.91, 39.68], [116.91, 39.69], [116.89, 39.69], [116.89, 39.73], [116.92, 39.73], [116.9, 39.76], [116.95, 39.78], [116.92, 39.85], [116.91, 39.83], [116.87, 39.84], [116.81, 39.89], [116.78, 39.89], [116.78, 39.95], [116.76, 39.97], [116.78, 40.03], [116.82, 40.03], [116.83, 40.05], [116.87, 40.04], [116.93, 40.06], [116.95, 40.04], [117.03, 40.03], [117.05, 40.06], [117.11, 40.07], [117.11, 40.07], [117.14, 40.06], [117.16, 40.08], [117.2, 40.07], [117.21, 40.08], [117.22, 40.09], [117.22, 40.09], [117.25, 40.11], [117.25, 40.11], [117.25, 40.11], [117.27, 40.11], [117.31, 40.14], [117.35, 40.14], [117.37, 40.17], [117.37, 40.17], [117.37, 40.17], [117.37, 40.17], [117.38, 40.19], [117.39, 40.23], [117.35, 40.23], [117.33, 40.29], [117.3, 40.28], [117.27, 40.33], [117.27, 40.33], [117.24, 40.37], [117.23, 40.37], [117.23, 40.42], [117.26, 40.44], [117.21, 40.5], [117.26, 40.51], [117.25, 40.54], [117.27, 40.56], [117.35, 40.58], [117.35, 40.58]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `天津市`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[117.77, 39.4], [117.85, 39.41], [117.87, 39.41], [117.87, 39.46], [117.9, 39.47], [117.91, 39.52], [117.91, 39.52], [117.9, 39.53], [117.93, 39.57], [117.87, 39.6], [117.83, 39.59], [117.77, 39.6], [117.75, 39.58], [117.75, 39.58], [117.75, 39.55], [117.72, 39.53], [117.71, 39.58], [117.68, 39.59], [117.65, 39.58], [117.64, 39.6], [117.66, 39.64], [117.67, 39.67], [117.63, 39.7], [117.58, 39.73], [117.6, 39.75], [117.56, 39.75], [117.55, 39.78], [117.56, 39.8], [117.53, 39.86], [117.53, 39.86], [117.51, 39.9], [117.51, 39.9], [117.51, 39.91], [117.51, 39.91], [117.51, 39.91], [117.51, 39.91], [117.51, 39.95], [117.53, 39.95], [117.55, 40], [117.59, 39.99], [117.59, 39.99], [117.61, 39.97], [117.67, 39.97], [117.69, 39.98], [117.76, 39.97], [117.78, 39.97], [117.78, 39.97], [117.8, 40], [117.8, 40], [117.79, 40.01], [117.79, 40.01], [117.77, 40.02], [117.77, 40.02], [117.74, 40.02], [117.75, 40.05], [117.78, 40.06], [117.75, 40.08], [117.72, 40.08], [117.72, 40.08], [117.68, 40.08], [117.66, 40.11], [117.66, 40.11], [117.65, 40.11], [117.65, 40.11], [117.65, 40.12], [117.65, 40.12], [117.61, 40.16], [117.61, 40.16], [117.61, 40.16], [117.61, 40.16], [117.58, 40.18], [117.57, 40.22], [117.55, 40.23], [117.51, 40.23], [117.45, 40.25], [117.42, 40.25], [117.39, 40.23], [117.38, 40.19], [117.37, 40.17], [117.37, 40.17], [117.37, 40.17], [117.37, 40.17], [117.35, 40.14], [117.31, 40.14], [117.27, 40.11], [117.25, 40.11], [117.25, 40.11], [117.25, 40.11], [117.22, 40.09], [117.22, 40.09], [117.21, 40.08], [117.19, 40.07], [117.2, 39.99], [117.15, 39.94], [117.16, 39.88], [117.16, 39.88], [117.23, 39.85], [117.25, 39.86], [117.25, 39.83], [117.19, 39.83], [117.16, 39.82], [117.16, 39.8], [117.21, 39.76], [117.16, 39.75], [117.17, 39.72], [117.17, 39.72], [117.18, 39.65], [117.15, 39.62], [117.11, 39.63], [117.11, 39.63], [117.02, 39.65], [116.98, 39.64], [116.98, 39.64], [116.96, 39.64], [116.95, 39.68], [116.95, 39.68], [116.94, 39.7], [116.94, 39.7], [116.93, 39.71], [116.93, 39.71], [116.91, 39.69], [116.91, 39.68], [116.85, 39.67], [116.81, 39.62], [116.81, 39.58], [116.79, 39.55], [116.82, 39.53], [116.82, 39.48], [116.79, 39.47], [116.83, 39.44], [116.88, 39.43], [116.84, 39.41], [116.84, 39.38], [116.82, 39.37], [116.83, 39.34], [116.87, 39.36], [116.89, 39.34], [116.87, 39.29], [116.88, 39.23], [116.88, 39.23], [116.86, 39.22], [116.87, 39.15], [116.91, 39.15], [116.91, 39.11], [116.91, 39.11], [116.91, 39.11], [116.91, 39.11], [116.87, 39.05], [116.81, 39.05], [116.81, 39.05], [116.78, 39.05], [116.78, 39.05], [116.75, 39.03], [116.75, 39.03], [116.75, 39], [116.73, 38.98], [116.71, 38.93], [116.72, 38.9], [116.72, 38.85], [116.75, 38.83], [116.74, 38.78], [116.75, 38.75], [116.79, 38.74], [116.79, 38.74], [116.86, 38.74], [116.88, 38.68], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [117.04, 38.69], [117.07, 38.68], [117.06, 38.64], [117.07, 38.61], [117.11, 38.58], [117.15, 38.62], [117.18, 38.62], [117.18, 38.62], [117.21, 38.64], [117.21, 38.64], [117.26, 38.61], [117.26, 38.61], [117.24, 38.58], [117.25, 38.56], [117.37, 38.56], [117.43, 38.6], [117.48, 38.62], [117.56, 38.61], [117.64, 38.63], [117.66, 38.66], [117.73, 38.68], [117.74, 38.7], [117.74, 38.75], [117.67, 38.77], [117.65, 38.79], [117.65, 38.83], [117.75, 38.85], [117.78, 38.87], [117.85, 38.86], [117.88, 38.92], [117.9, 38.95], [117.86, 38.96], [117.84, 39.06], [117.87, 39.12], [117.96, 39.17], [117.98, 39.21], [118.03, 39.22], [118.03, 39.22], [118.06, 39.23], [118.06, 39.26], [118.04, 39.26], [118.02, 39.29], [118.02, 39.29], [117.98, 39.3], [117.98, 39.3], [117.98, 39.3], [117.98, 39.3], [117.97, 39.31], [117.97, 39.31], [117.97, 39.31], [117.97, 39.31], [117.92, 39.32], [117.92, 39.32], [117.89, 39.33], [117.85, 39.33], [117.85, 39.33], [117.85, 39.33], [117.85, 39.33], [117.85, 39.36], [117.85, 39.36], [117.81, 39.35], [117.81, 39.37], [117.78, 39.38], [117.74, 39.35], [117.67, 39.36], [117.67, 39.32], [117.59, 39.35], [117.54, 39.34], [117.52, 39.36], [117.57, 39.4], [117.6, 39.42], [117.61, 39.41], [117.67, 39.41], [117.67, 39.39], [117.7, 39.41], [117.77, 39.4]]], [[[117.81, 39.37], [117.85, 39.38], [117.85, 39.41], [117.77, 39.4], [117.78, 39.38], [117.81, 39.37]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `河北省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[117.47, 40.65], [117.41, 40.61], [117.43, 40.58], [117.39, 40.56], [117.35, 40.58], [117.35, 40.58], [117.27, 40.56], [117.25, 40.54], [117.26, 40.51], [117.21, 40.5], [117.26, 40.44], [117.23, 40.42], [117.23, 40.37], [117.24, 40.37], [117.27, 40.33], [117.27, 40.33], [117.3, 40.28], [117.33, 40.29], [117.35, 40.23], [117.39, 40.23], [117.42, 40.25], [117.45, 40.25], [117.51, 40.23], [117.55, 40.23], [117.57, 40.22], [117.58, 40.18], [117.61, 40.16], [117.61, 40.16], [117.61, 40.16], [117.61, 40.16], [117.65, 40.12], [117.65, 40.12], [117.65, 40.11], [117.65, 40.11], [117.66, 40.11], [117.66, 40.11], [117.68, 40.08], [117.72, 40.08], [117.72, 40.08], [117.75, 40.08], [117.78, 40.06], [117.75, 40.05], [117.74, 40.02], [117.77, 40.02], [117.77, 40.02], [117.79, 40.01], [117.79, 40.01], [117.8, 40], [117.8, 40], [117.78, 39.97], [117.78, 39.97], [117.76, 39.97], [117.69, 39.98], [117.67, 39.97], [117.61, 39.97], [117.59, 39.99], [117.59, 39.99], [117.55, 40], [117.53, 39.95], [117.51, 39.95], [117.51, 39.91], [117.51, 39.91], [117.51, 39.91], [117.51, 39.91], [117.51, 39.9], [117.51, 39.9], [117.53, 39.86], [117.53, 39.86], [117.56, 39.8], [117.55, 39.78], [117.56, 39.75], [117.6, 39.75], [117.58, 39.73], [117.63, 39.7], [117.67, 39.67], [117.66, 39.64], [117.64, 39.6], [117.65, 39.58], [117.68, 39.59], [117.71, 39.58], [117.72, 39.53], [117.75, 39.55], [117.75, 39.58], [117.75, 39.58], [117.77, 39.6], [117.83, 39.59], [117.87, 39.6], [117.93, 39.57], [117.9, 39.53], [117.91, 39.52], [117.91, 39.52], [117.9, 39.47], [117.87, 39.46], [117.87, 39.41], [117.85, 39.41], [117.85, 39.38], [117.81, 39.37], [117.81, 39.35], [117.85, 39.36], [117.85, 39.36], [117.85, 39.33], [117.85, 39.33], [117.85, 39.33], [117.85, 39.33], [117.89, 39.33], [117.92, 39.32], [117.92, 39.32], [117.97, 39.31], [117.97, 39.31], [117.97, 39.31], [117.97, 39.31], [117.98, 39.3], [117.98, 39.3], [117.98, 39.3], [117.98, 39.3], [118.02, 39.29], [118.02, 39.29], [118.04, 39.26], [118.06, 39.26], [118.06, 39.23], [118.03, 39.22], [118.03, 39.2], [118.07, 39.21], [118.08, 39.2], [118.13, 39.18], [118.16, 39.14], [118.19, 39.08], [118.23, 39.03], [118.32, 39.01], [118.37, 39.02], [118.38, 38.97], [118.49, 38.91], [118.54, 38.91], [118.6, 38.97], [118.57, 39], [118.53, 39.09], [118.59, 39.11], [118.58, 39.13], [118.64, 39.16], [118.76, 39.13], [118.81, 39.14], [118.86, 39.16], [118.9, 39.15], [118.92, 39.17], [118.95, 39.18], [118.9, 39.14], [118.89, 39.12], [118.93, 39.12], [118.98, 39.16], [119.02, 39.19], [119.04, 39.21], [119.1, 39.24], [119.12, 39.28], [119.19, 39.34], [119.27, 39.36], [119.32, 39.41], [119.32, 39.44], [119.27, 39.5], [119.37, 39.73], [119.47, 39.81], [119.54, 39.81], [119.52, 39.84], [119.54, 39.89], [119.59, 39.91], [119.62, 39.9], [119.64, 39.93], [119.68, 39.92], [119.73, 39.94], [119.79, 39.95], [119.82, 39.98], [119.84, 39.96], [119.87, 39.96], [119.85, 39.99], [119.85, 40], [119.85, 40], [119.85, 40.03], [119.82, 40.05], [119.82, 40.05], [119.79, 40.04], [119.79, 40.04], [119.78, 40.05], [119.78, 40.05], [119.77, 40.08], [119.74, 40.1], [119.76, 40.14], [119.75, 40.21], [119.72, 40.2], [119.67, 40.24], [119.64, 40.23], [119.64, 40.23], [119.65, 40.27], [119.6, 40.33], [119.59, 40.38], [119.6, 40.46], [119.55, 40.5], [119.57, 40.52], [119.56, 40.55], [119.5, 40.55], [119.48, 40.53], [119.43, 40.54], [119.3, 40.53], [119.26, 40.54], [119.22, 40.57], [119.23, 40.6], [119.18, 40.61], [119.16, 40.6], [119.14, 40.63], [119.18, 40.68], [119.17, 40.69], [119.12, 40.67], [119.05, 40.66], [119.03, 40.69], [119.01, 40.69], [118.96, 40.72], [118.95, 40.75], [118.9, 40.75], [118.91, 40.78], [118.88, 40.78], [118.85, 40.82], [118.87, 40.85], [118.9, 40.96], [118.92, 40.97], [118.98, 40.96], [118.98, 40.96], [119, 40.97], [119.01, 41.01], [118.95, 41.02], [118.94, 41.05], [118.96, 41.08], [119.04, 41.07], [119.08, 41.1], [119.08, 41.13], [119.13, 41.14], [119.19, 41.2], [119.17, 41.22], [119.2, 41.22], [119.21, 41.24], [119.25, 41.28], [119.24, 41.31], [119.21, 41.31], [119.2, 41.28], [119.17, 41.29], [119.09, 41.29], [118.98, 41.31], [118.95, 41.32], [118.89, 41.3], [118.84, 41.34], [118.84, 41.37], [118.77, 41.35], [118.74, 41.32], [118.68, 41.35], [118.63, 41.35], [118.53, 41.36], [118.41, 41.33], [118.38, 41.31], [118.35, 41.34], [118.36, 41.38], [118.35, 41.43], [118.33, 41.45], [118.27, 41.47], [118.32, 41.51], [118.3, 41.55], [118.22, 41.6], [118.21, 41.65], [118.16, 41.68], [118.16, 41.71], [118.13, 41.73], [118.14, 41.78], [118.18, 41.81], [118.24, 41.81], [118.25, 41.77], [118.29, 41.77], [118.34, 41.85], [118.34, 41.87], [118.27, 41.93], [118.31, 41.94], [118.31, 41.99], [118.29, 42.01], [118.24, 42.02], [118.29, 42.03], [118.3, 42.06], [118.27, 42.08], [118.24, 42.09], [118.21, 42.08], [118.22, 42.06], [118.19, 42.03], [118.12, 42.04], [118.16, 42.08], [118.1, 42.11], [118.09, 42.12], [118.11, 42.17], [118.03, 42.2], [117.98, 42.23], [117.97, 42.25], [118.05, 42.28], [118.06, 42.3], [118.01, 42.35], [118.02, 42.39], [118, 42.42], [117.87, 42.51], [117.86, 42.54], [117.8, 42.59], [117.8, 42.61], [117.78, 42.62], [117.71, 42.59], [117.67, 42.58], [117.6, 42.6], [117.54, 42.6], [117.53, 42.59], [117.48, 42.6], [117.44, 42.59], [117.43, 42.56], [117.39, 42.52], [117.39, 42.52], [117.41, 42.52], [117.41, 42.47], [117.39, 42.46], [117.33, 42.46], [117.33, 42.46], [117.28, 42.48], [117.28, 42.48], [117.19, 42.47], [117.19, 42.47], [117.14, 42.47], [117.1, 42.48], [117.08, 42.46], [117.08, 42.46], [117.02, 42.46], [117.02, 42.46], [117.01, 42.45], [117.01, 42.45], [117.01, 42.43], [117.01, 42.43], [116.99, 42.43], [116.99, 42.43], [116.97, 42.43], [116.97, 42.43], [116.97, 42.43], [116.97, 42.43], [116.94, 42.42], [116.94, 42.42], [116.94, 42.41], [116.94, 42.41], [116.92, 42.4], [116.92, 42.4], [116.91, 42.4], [116.91, 42.4], [116.91, 42.39], [116.91, 42.39], [116.89, 42.37], [116.9, 42.3], [116.92, 42.23], [116.9, 42.19], [116.79, 42.2], [116.83, 42.16], [116.85, 42.16], [116.89, 42.09], [116.88, 42.02], [116.8, 41.98], [116.75, 41.98], [116.73, 41.95], [116.67, 41.95], [116.64, 41.93], [116.6, 41.94], [116.55, 41.93], [116.51, 41.97], [116.48, 41.98], [116.45, 41.95], [116.39, 41.94], [116.41, 41.98], [116.37, 42.01], [116.31, 42], [116.3, 41.97], [116.22, 41.93], [116.21, 41.89], [116.19, 41.86], [116.12, 41.86], [116.11, 41.83], [116.13, 41.81], [116.1, 41.78], [116.03, 41.78], [116.01, 41.8], [116.01, 41.8], [116.01, 41.8], [116.01, 41.8], [115.99, 41.83], [115.95, 41.87], [115.92, 41.95], [115.85, 41.93], [115.83, 41.94], [115.81, 41.91], [115.73, 41.87], [115.69, 41.87], [115.65, 41.83], [115.57, 41.81], [115.52, 41.77], [115.49, 41.76], [115.43, 41.73], [115.35, 41.71], [115.32, 41.69], [115.36, 41.66], [115.35, 41.64], [115.38, 41.6], [115.31, 41.59], [115.29, 41.62], [115.27, 41.62], [115.26, 41.58], [115.2, 41.57], [115.2, 41.6], [115.1, 41.62], [115.06, 41.6], [115.02, 41.62], [114.86, 41.6], [114.9, 41.64], [114.9, 41.7], [114.9, 41.77], [114.87, 41.81], [114.92, 41.83], [114.94, 41.85], [114.92, 41.87], [114.92, 41.96], [114.9, 42.02], [114.86, 42.05], [114.86, 42.1], [114.83, 42.14], [114.79, 42.15], [114.79, 42.13], [114.75, 42.12], [114.68, 42.12], [114.65, 42.11], [114.56, 42.13], [114.51, 42.11], [114.5, 42.07], [114.48, 42.06], [114.47, 42.03], [114.51, 41.98], [114.48, 41.95], [114.42, 41.94], [114.35, 41.95], [114.34, 41.93], [114.28, 41.86], [114.2, 41.79], [114.22, 41.76], [114.21, 41.74], [114.24, 41.7], [114.22, 41.68], [114.26, 41.62], [114.23, 41.62], [114.22, 41.58], [114.23, 41.51], [114.1, 41.54], [114.03, 41.53], [113.98, 41.51], [113.95, 41.48], [113.93, 41.49], [113.92, 41.45], [113.88, 41.43], [113.87, 41.41], [113.94, 41.39], [113.93, 41.33], [113.9, 41.32], [113.91, 41.29], [113.95, 41.28], [113.97, 41.24], [113.99, 41.27], [114.02, 41.23], [114, 41.19], [113.96, 41.17], [113.92, 41.17], [113.88, 41.12], [113.82, 41.1], [113.87, 41.07], [113.97, 40.98], [113.99, 40.94], [114.06, 40.93], [114.04, 40.92], [114.06, 40.87], [114.07, 40.86], [114.04, 40.83], [114.08, 40.79], [114.1, 40.8], [114.1, 40.77], [114.13, 40.74], [114.16, 40.71], [114.18, 40.67], [114.24, 40.61], [114.28, 40.59], [114.27, 40.55], [114.29, 40.55], [114.28, 40.49], [114.27, 40.47], [114.3, 40.44], [114.29, 40.43], [114.31, 40.37], [114.38, 40.36], [114.39, 40.35], [114.44, 40.37], [114.48, 40.35], [114.53, 40.35], [114.51, 40.3], [114.47, 40.27], [114.41, 40.25], [114.36, 40.25], [114.29, 40.23], [114.26, 40.24], [114.24, 40.2], [114.18, 40.19], [114.14, 40.18], [114.1, 40.19], [114.07, 40.17], [114.07, 40.17], [114.1, 40.1], [114.09, 40.07], [114.05, 40.06], [114.02, 40.1], [113.99, 40.11], [113.96, 40.03], [113.91, 40.02], [114.03, 39.99], [114.03, 39.96], [114.05, 39.92], [114.07, 39.92], [114.17, 39.9], [114.21, 39.92], [114.23, 39.9], [114.2, 39.89], [114.22, 39.86], [114.29, 39.87], [114.29, 39.86], [114.4, 39.87], [114.41, 39.83], [114.39, 39.82], [114.42, 39.78], [114.41, 39.76], [114.41, 39.65], [114.43, 39.61], [114.5, 39.61], [114.52, 39.56], [114.57, 39.57], [114.53, 39.49], [114.5, 39.48], [114.5, 39.44], [114.47, 39.4], [114.47, 39.33], [114.43, 39.31], [114.44, 39.26], [114.42, 39.24], [114.48, 39.22], [114.44, 39.17], [114.39, 39.18], [114.36, 39.13], [114.37, 39.11], [114.35, 39.08], [114.25, 39.07], [114.18, 39.05], [114.16, 39.06], [114.11, 39.05], [114.08, 39.09], [114.08, 39.09], [114.06, 39.09], [114.05, 39.14], [114.01, 39.12], [113.99, 39.1], [113.96, 39.1], [113.93, 39.06], [113.9, 39.07], [113.81, 38.99], [113.78, 38.99], [113.77, 38.96], [113.78, 38.89], [113.8, 38.86], [113.86, 38.83], [113.84, 38.8], [113.84, 38.76], [113.8, 38.76], [113.78, 38.71], [113.72, 38.71], [113.7, 38.65], [113.61, 38.65], [113.6, 38.59], [113.56, 38.56], [113.55, 38.49], [113.58, 38.46], [113.54, 38.42], [113.53, 38.38], [113.56, 38.34], [113.54, 38.27], [113.57, 38.24], [113.6, 38.23], [113.64, 38.23], [113.68, 38.21], [113.71, 38.21], [113.72, 38.17], [113.8, 38.16], [113.83, 38.17], [113.81, 38.12], [113.88, 38.06], [113.87, 37.99], [113.9, 37.98], [113.94, 37.92], [113.96, 37.91], [113.98, 37.82], [114.01, 37.81], [114.04, 37.76], [114, 37.73], [113.99, 37.71], [114.07, 37.72], [114.13, 37.7], [114.14, 37.68], [114.12, 37.62], [114.12, 37.59], [114.04, 37.49], [114.01, 37.42], [113.97, 37.4], [113.96, 37.36], [113.9, 37.31], [113.89, 37.24], [113.85, 37.22], [113.83, 37.17], [113.77, 37.15], [113.77, 37.11], [113.76, 37.08], [113.79, 37.06], [113.77, 37.02], [113.79, 36.99], [113.76, 36.96], [113.79, 36.89], [113.77, 36.86], [113.73, 36.86], [113.73, 36.88], [113.7, 36.88], [113.68, 36.86], [113.68, 36.79], [113.6, 36.75], [113.55, 36.75], [113.54, 36.73], [113.5, 36.74], [113.47, 36.71], [113.51, 36.71], [113.48, 36.66], [113.49, 36.64], [113.54, 36.62], [113.54, 36.59], [113.57, 36.59], [113.59, 36.55], [113.56, 36.53], [113.55, 36.49], [113.59, 36.46], [113.64, 36.45], [113.67, 36.43], [113.71, 36.42], [113.73, 36.36], [113.76, 36.37], [113.81, 36.33], [113.86, 36.33], [113.85, 36.35], [113.88, 36.35], [113.91, 36.31], [113.96, 36.35], [113.98, 36.32], [114, 36.33], [114.06, 36.33], [114.04, 36.3], [114.08, 36.27], [114.13, 36.28], [114.18, 36.26], [114.17, 36.25], [114.17, 36.25], [114.2, 36.25], [114.21, 36.27], [114.24, 36.25], [114.26, 36.26], [114.3, 36.25], [114.35, 36.26], [114.36, 36.23], [114.41, 36.22], [114.42, 36.21], [114.47, 36.2], [114.48, 36.18], [114.53, 36.17], [114.59, 36.14], [114.59, 36.12], [114.64, 36.14], [114.72, 36.14], [114.73, 36.16], [114.77, 36.12], [114.86, 36.13], [114.86, 36.14], [114.91, 36.14], [114.93, 36.09], [114.91, 36.05], [115, 36.07], [115.05, 36.11], [115.05, 36.16], [115.06, 36.18], [115.1, 36.17], [115.13, 36.21], [115.18, 36.19], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.24, 36.19], [115.28, 36.14], [115.3, 36.13], [115.31, 36.09], [115.37, 36.1], [115.38, 36.13], [115.45, 36.15], [115.47, 36.17], [115.48, 36.15], [115.47, 36.25], [115.47, 36.26], [115.47, 36.26], [115.46, 36.28], [115.42, 36.29], [115.42, 36.32], [115.37, 36.31], [115.37, 36.34], [115.34, 36.4], [115.3, 36.41], [115.32, 36.45], [115.29, 36.46], [115.27, 36.5], [115.33, 36.55], [115.36, 36.63], [115.37, 36.62], [115.42, 36.69], [115.45, 36.7], [115.48, 36.76], [115.52, 36.76], [115.68, 36.81], [115.71, 36.88], [115.76, 36.9], [115.8, 36.97], [115.78, 36.99], [115.86, 37.06], [115.89, 37.11], [115.88, 37.15], [115.91, 37.18], [115.91, 37.21], [115.97, 37.24], [115.98, 37.34], [116.02, 37.36], [116.09, 37.37], [116.11, 37.37], [116.17, 37.38], [116.19, 37.37], [116.24, 37.36], [116.29, 37.4], [116.23, 37.43], [116.24, 37.45], [116.22, 37.48], [116.24, 37.49], [116.24, 37.49], [116.28, 37.47], [116.29, 37.48], [116.28, 37.52], [116.3, 37.55], [116.34, 37.58], [116.37, 37.57], [116.38, 37.52], [116.38, 37.52], [116.38, 37.52], [116.38, 37.52], [116.43, 37.47], [116.45, 37.5], [116.48, 37.52], [116.58, 37.61], [116.6, 37.62], [116.66, 37.69], [116.68, 37.73], [116.72, 37.74], [116.75, 37.77], [116.75, 37.79], [116.8, 37.85], [116.84, 37.84], [116.92, 37.85], [117.03, 37.83], [117.07, 37.85], [117.15, 37.84], [117.19, 37.85], [117.27, 37.84], [117.32, 37.86], [117.4, 37.84], [117.44, 37.85], [117.48, 37.91], [117.51, 37.94], [117.52, 37.99], [117.56, 38.05], [117.56, 38.05], [117.59, 38.07], [117.7, 38.08], [117.75, 38.13], [117.77, 38.13], [117.77, 38.16], [117.79, 38.18], [117.81, 38.23], [117.85, 38.26], [117.9, 38.3], [117.95, 38.35], [117.96, 38.38], [117.94, 38.39], [117.85, 38.37], [117.78, 38.37], [117.73, 38.42], [117.72, 38.46], [117.68, 38.48], [117.64, 38.53], [117.69, 38.54], [117.64, 38.54], [117.64, 38.63], [117.56, 38.61], [117.48, 38.62], [117.43, 38.6], [117.37, 38.56], [117.25, 38.56], [117.24, 38.58], [117.26, 38.61], [117.26, 38.61], [117.21, 38.64], [117.21, 38.64], [117.18, 38.62], [117.18, 38.62], [117.15, 38.62], [117.11, 38.58], [117.07, 38.61], [117.06, 38.64], [117.07, 38.68], [117.04, 38.69], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [116.95, 38.69], [116.88, 38.68], [116.86, 38.74], [116.79, 38.74], [116.79, 38.74], [116.75, 38.75], [116.74, 38.78], [116.75, 38.83], [116.72, 38.85], [116.72, 38.9], [116.71, 38.93], [116.73, 38.98], [116.75, 39], [116.75, 39.03], [116.75, 39.03], [116.78, 39.05], [116.78, 39.05], [116.81, 39.05], [116.81, 39.05], [116.87, 39.05], [116.91, 39.11], [116.91, 39.11], [116.91, 39.11], [116.91, 39.11], [116.91, 39.15], [116.87, 39.15], [116.86, 39.22], [116.88, 39.23], [116.88, 39.23], [116.87, 39.29], [116.89, 39.34], [116.87, 39.36], [116.83, 39.34], [116.82, 39.37], [116.84, 39.38], [116.84, 39.41], [116.88, 39.43], [116.83, 39.44], [116.79, 39.47], [116.82, 39.48], [116.82, 39.53], [116.79, 39.55], [116.81, 39.58], [116.81, 39.62], [116.79, 39.6], [116.75, 39.62], [116.71, 39.62], [116.73, 39.6], [116.73, 39.6], [116.72, 39.59], [116.72, 39.59], [116.72, 39.59], [116.72, 39.59], [116.66, 39.61], [116.62, 39.6], [116.59, 39.62], [116.59, 39.62], [116.52, 39.6], [116.51, 39.55], [116.47, 39.55], [116.48, 39.54], [116.44, 39.53], [116.44, 39.51], [116.4, 39.53], [116.41, 39.48], [116.44, 39.48], [116.45, 39.45], [116.43, 39.44], [116.36, 39.46], [116.36, 39.46], [116.34, 39.46], [116.31, 39.49], [116.26, 39.5], [116.24, 39.56], [116.2, 39.59], [116.15, 39.58], [116.13, 39.57], [116.1, 39.58], [116.04, 39.57], [116.03, 39.59], [116, 39.58], [115.98, 39.6], [115.96, 39.56], [115.91, 39.6], [115.91, 39.6], [115.92, 39.58], [115.92, 39.58], [115.87, 39.55], [115.87, 39.55], [115.83, 39.54], [115.82, 39.52], [115.82, 39.52], [115.81, 39.51], [115.81, 39.51], [115.75, 39.52], [115.74, 39.54], [115.74, 39.54], [115.74, 39.54], [115.74, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.54], [115.72, 39.55], [115.72, 39.55], [115.72, 39.55], [115.72, 39.55], [115.72, 39.56], [115.72, 39.56], [115.7, 39.57], [115.7, 39.57], [115.7, 39.58], [115.7, 39.58], [115.67, 39.62], [115.63, 39.6], [115.63, 39.6], [115.59, 39.59], [115.55, 39.62], [115.52, 39.6], [115.52, 39.64], [115.48, 39.65], [115.48, 39.65], [115.49, 39.67], [115.49, 39.74], [115.44, 39.75], [115.44, 39.79], [115.48, 39.8], [115.48, 39.8], [115.51, 39.78], [115.55, 39.79], [115.57, 39.82], [115.51, 39.84], [115.53, 39.88], [115.52, 39.89], [115.52, 39.89], [115.52, 39.9], [115.48, 39.94], [115.43, 39.95], [115.43, 39.98], [115.45, 39.99], [115.45, 40.03], [115.49, 40.04], [115.53, 40.08], [115.59, 40.1], [115.6, 40.12], [115.75, 40.15], [115.75, 40.15], [115.77, 40.18], [115.81, 40.15], [115.85, 40.15], [115.86, 40.19], [115.87, 40.19], [115.9, 40.23], [115.97, 40.26], [115.95, 40.28], [115.92, 40.35], [115.86, 40.36], [115.77, 40.44], [115.78, 40.49], [115.74, 40.5], [115.76, 40.54], [115.78, 40.56], [115.82, 40.56], [115.83, 40.59], [115.89, 40.6], [115.91, 40.62], [115.97, 40.6], [115.98, 40.58], [116.01, 40.58], [116.1, 40.63], [116.13, 40.67], [116.16, 40.66], [116.17, 40.7], [116.2, 40.74], [116.22, 40.74], [116.25, 40.79], [116.27, 40.76], [116.31, 40.75], [116.32, 40.77], [116.45, 40.77], [116.47, 40.77], [116.44, 40.82], [116.33, 40.9], [116.34, 40.93], [116.37, 40.94], [116.4, 40.91], [116.48, 40.9], [116.45, 40.95], [116.46, 40.98], [116.52, 40.98], [116.52, 40.98], [116.57, 40.99], [116.6, 40.97], [116.62, 41.02], [116.62, 41.05], [116.65, 41.06], [116.69, 41.04], [116.7, 41.02], [116.68, 40.97], [116.72, 40.93], [116.71, 40.91], [116.76, 40.89], [116.81, 40.85], [116.85, 40.84], [116.92, 40.77], [116.93, 40.75], [116.96, 40.71], [117.01, 40.69], [117.11, 40.71], [117.12, 40.7], [117.21, 40.69], [117.28, 40.66], [117.32, 40.66], [117.34, 40.67], [117.41, 40.69], [117.49, 40.68], [117.51, 40.66], [117.5, 40.64], [117.47, 40.65], [117.47, 40.65]]], [[[117.21, 40.08], [117.2, 40.07], [117.16, 40.08], [117.14, 40.06], [117.11, 40.07], [117.11, 40.07], [117.05, 40.06], [117.03, 40.03], [116.95, 40.04], [116.93, 40.06], [116.87, 40.04], [116.83, 40.05], [116.82, 40.03], [116.78, 40.03], [116.76, 39.97], [116.78, 39.95], [116.78, 39.89], [116.81, 39.89], [116.87, 39.84], [116.91, 39.83], [116.92, 39.85], [116.95, 39.78], [116.9, 39.76], [116.92, 39.73], [116.89, 39.73], [116.89, 39.69], [116.91, 39.69], [116.93, 39.71], [116.93, 39.71], [116.94, 39.7], [116.94, 39.7], [116.95, 39.68], [116.95, 39.68], [116.96, 39.64], [116.98, 39.64], [116.98, 39.64], [117.02, 39.65], [117.11, 39.63], [117.11, 39.63], [117.15, 39.62], [117.18, 39.65], [117.17, 39.72], [117.17, 39.72], [117.16, 39.75], [117.21, 39.76], [117.16, 39.8], [117.16, 39.82], [117.19, 39.83], [117.25, 39.83], [117.25, 39.86], [117.23, 39.85], [117.16, 39.88], [117.16, 39.88], [117.15, 39.94], [117.2, 39.99], [117.19, 40.07], [117.21, 40.08]]], [[[117.78, 39.38], [117.77, 39.4], [117.7, 39.41], [117.67, 39.39], [117.67, 39.41], [117.61, 39.41], [117.6, 39.42], [117.57, 39.4], [117.52, 39.36], [117.54, 39.34], [117.59, 39.35], [117.67, 39.32], [117.67, 39.36], [117.74, 39.35], [117.78, 39.38]]], [[[118.87, 39.14], [118.82, 39.11], [118.86, 39.1], [118.87, 39.14]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `山西省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[110.38, 34.6], [110.42, 34.59], [110.49, 34.61], [110.53, 34.58], [110.61, 34.61], [110.71, 34.61], [110.75, 34.65], [110.79, 34.65], [110.82, 34.62], [110.88, 34.64], [110.9, 34.67], [110.92, 34.73], [110.98, 34.71], [111.04, 34.74], [111.12, 34.76], [111.15, 34.81], [111.23, 34.79], [111.26, 34.82], [111.29, 34.81], [111.35, 34.83], [111.39, 34.82], [111.44, 34.84], [111.5, 34.83], [111.54, 34.85], [111.57, 34.84], [111.59, 34.88], [111.62, 34.89], [111.65, 34.94], [111.68, 34.95], [111.66, 34.98], [111.74, 35], [111.81, 35.03], [111.81, 35.06], [111.93, 35.08], [111.98, 35.07], [112.02, 35.07], [112.04, 35.05], [112.06, 35.06], [112.06, 35.1], [112.07, 35.15], [112.04, 35.19], [112.08, 35.22], [112.06, 35.28], [112.14, 35.27], [112.22, 35.25], [112.24, 35.23], [112.3, 35.25], [112.29, 35.22], [112.37, 35.22], [112.39, 35.24], [112.51, 35.22], [112.64, 35.23], [112.63, 35.26], [112.72, 35.21], [112.77, 35.21], [112.82, 35.26], [112.88, 35.24], [112.93, 35.26], [112.94, 35.28], [112.99, 35.3], [112.99, 35.34], [113, 35.36], [113.07, 35.35], [113.13, 35.33], [113.15, 35.35], [113.17, 35.41], [113.19, 35.41], [113.19, 35.45], [113.24, 35.45], [113.3, 35.43], [113.31, 35.48], [113.35, 35.47], [113.39, 35.51], [113.44, 35.51], [113.5, 35.53], [113.51, 35.57], [113.56, 35.62], [113.55, 35.66], [113.58, 35.63], [113.63, 35.63], [113.62, 35.67], [113.59, 35.69], [113.59, 35.74], [113.6, 35.8], [113.58, 35.82], [113.66, 35.84], [113.64, 35.87], [113.65, 35.93], [113.65, 35.99], [113.68, 35.99], [113.69, 36.03], [113.66, 36.03], [113.69, 36.06], [113.67, 36.12], [113.66, 36.13], [113.71, 36.13], [113.71, 36.15], [113.65, 36.17], [113.7, 36.18], [113.68, 36.22], [113.72, 36.26], [113.71, 36.3], [113.74, 36.32], [113.73, 36.36], [113.71, 36.42], [113.67, 36.43], [113.64, 36.45], [113.59, 36.46], [113.55, 36.49], [113.56, 36.53], [113.59, 36.55], [113.57, 36.59], [113.54, 36.59], [113.54, 36.62], [113.49, 36.64], [113.48, 36.66], [113.51, 36.71], [113.47, 36.71], [113.5, 36.74], [113.54, 36.73], [113.55, 36.75], [113.6, 36.75], [113.68, 36.79], [113.68, 36.86], [113.7, 36.88], [113.73, 36.88], [113.73, 36.86], [113.77, 36.86], [113.79, 36.89], [113.76, 36.96], [113.79, 36.99], [113.77, 37.02], [113.79, 37.06], [113.76, 37.08], [113.77, 37.11], [113.77, 37.15], [113.83, 37.17], [113.85, 37.22], [113.89, 37.24], [113.9, 37.31], [113.96, 37.36], [113.97, 37.4], [114.01, 37.42], [114.04, 37.49], [114.12, 37.59], [114.12, 37.62], [114.14, 37.68], [114.13, 37.7], [114.07, 37.72], [113.99, 37.71], [114, 37.73], [114.04, 37.76], [114.01, 37.81], [113.98, 37.82], [113.96, 37.91], [113.94, 37.92], [113.9, 37.98], [113.87, 37.99], [113.88, 38.06], [113.81, 38.12], [113.83, 38.17], [113.8, 38.16], [113.72, 38.17], [113.71, 38.21], [113.68, 38.21], [113.64, 38.23], [113.6, 38.23], [113.57, 38.24], [113.54, 38.27], [113.56, 38.34], [113.53, 38.38], [113.54, 38.42], [113.58, 38.46], [113.55, 38.49], [113.56, 38.56], [113.6, 38.59], [113.61, 38.65], [113.7, 38.65], [113.72, 38.71], [113.78, 38.71], [113.8, 38.76], [113.84, 38.76], [113.84, 38.8], [113.86, 38.83], [113.8, 38.86], [113.78, 38.89], [113.77, 38.96], [113.78, 38.99], [113.81, 38.99], [113.9, 39.07], [113.93, 39.06], [113.96, 39.1], [113.99, 39.1], [114.01, 39.12], [114.05, 39.14], [114.06, 39.09], [114.08, 39.09], [114.08, 39.09], [114.11, 39.05], [114.16, 39.06], [114.18, 39.05], [114.25, 39.07], [114.35, 39.08], [114.37, 39.11], [114.36, 39.13], [114.39, 39.18], [114.44, 39.17], [114.48, 39.22], [114.42, 39.24], [114.44, 39.26], [114.43, 39.31], [114.47, 39.33], [114.47, 39.4], [114.5, 39.44], [114.5, 39.48], [114.53, 39.49], [114.57, 39.57], [114.52, 39.56], [114.5, 39.61], [114.43, 39.61], [114.41, 39.65], [114.41, 39.76], [114.42, 39.78], [114.39, 39.82], [114.41, 39.83], [114.4, 39.87], [114.29, 39.86], [114.29, 39.87], [114.22, 39.86], [114.2, 39.89], [114.23, 39.9], [114.21, 39.92], [114.17, 39.9], [114.07, 39.92], [114.05, 39.92], [114.03, 39.96], [114.03, 39.99], [113.91, 40.02], [113.96, 40.03], [113.99, 40.11], [114.02, 40.1], [114.05, 40.06], [114.09, 40.07], [114.1, 40.1], [114.07, 40.17], [114.07, 40.17], [114.1, 40.19], [114.14, 40.18], [114.18, 40.19], [114.24, 40.2], [114.26, 40.24], [114.29, 40.23], [114.36, 40.25], [114.41, 40.25], [114.47, 40.27], [114.51, 40.3], [114.53, 40.35], [114.48, 40.35], [114.44, 40.37], [114.39, 40.35], [114.38, 40.36], [114.31, 40.37], [114.29, 40.43], [114.3, 40.44], [114.27, 40.47], [114.28, 40.49], [114.29, 40.55], [114.27, 40.55], [114.28, 40.59], [114.24, 40.61], [114.18, 40.67], [114.16, 40.71], [114.13, 40.74], [114.08, 40.73], [114.06, 40.71], [114.07, 40.68], [114.04, 40.61], [114.08, 40.58], [114.08, 40.55], [114.06, 40.53], [114.01, 40.52], [113.95, 40.51], [113.89, 40.47], [113.85, 40.46], [113.79, 40.52], [113.76, 40.47], [113.69, 40.45], [113.56, 40.35], [113.5, 40.33], [113.39, 40.32], [113.32, 40.32], [113.28, 40.39], [113.25, 40.41], [113.08, 40.37], [113.03, 40.37], [112.9, 40.33], [112.85, 40.21], [112.74, 40.17], [112.71, 40.18], [112.63, 40.24], [112.51, 40.27], [112.46, 40.3], [112.42, 40.3], [112.35, 40.26], [112.31, 40.26], [112.3, 40.21], [112.23, 40.17], [112.23, 40.13], [112.18, 40.08], [112.18, 40.06], [112.14, 40.03], [112.13, 40], [112.08, 39.92], [112.04, 39.89], [112.01, 39.83], [111.97, 39.8], [111.96, 39.69], [111.93, 39.67], [111.94, 39.62], [111.88, 39.61], [111.84, 39.62], [111.78, 39.59], [111.72, 39.61], [111.66, 39.64], [111.63, 39.63], [111.53, 39.66], [111.5, 39.66], [111.45, 39.64], [111.46, 39.61], [111.44, 39.6], [111.42, 39.54], [111.43, 39.51], [111.37, 39.48], [111.36, 39.43], [111.34, 39.42], [111.17, 39.42], [111.14, 39.41], [111.13, 39.37], [111.16, 39.36], [111.16, 39.34], [111.19, 39.35], [111.18, 39.33], [111.2, 39.31], [111.25, 39.3], [111.21, 39.26], [111.22, 39.24], [111.16, 39.15], [111.17, 39.14], [111.15, 39.1], [111.14, 39.06], [111.09, 39.03], [111.04, 39.02], [111, 39], [110.98, 38.97], [111.01, 38.93], [111.02, 38.89], [111, 38.87], [111.01, 38.85], [110.97, 38.76], [110.92, 38.7], [110.92, 38.67], [110.88, 38.63], [110.9, 38.59], [110.92, 38.58], [110.91, 38.52], [110.87, 38.51], [110.87, 38.45], [110.84, 38.44], [110.8, 38.45], [110.78, 38.44], [110.75, 38.37], [110.7, 38.35], [110.66, 38.31], [110.6, 38.31], [110.58, 38.3], [110.57, 38.22], [110.53, 38.21], [110.51, 38.19], [110.52, 38.13], [110.5, 38.1], [110.51, 38.01], [110.53, 37.99], [110.52, 37.96], [110.59, 37.92], [110.68, 37.79], [110.74, 37.77], [110.75, 37.74], [110.72, 37.73], [110.71, 37.71], [110.78, 37.68], [110.79, 37.65], [110.76, 37.64], [110.77, 37.59], [110.8, 37.56], [110.77, 37.54], [110.76, 37.47], [110.74, 37.45], [110.64, 37.44], [110.63, 37.37], [110.64, 37.36], [110.7, 37.35], [110.68, 37.32], [110.69, 37.29], [110.66, 37.28], [110.65, 37.26], [110.59, 37.19], [110.54, 37.14], [110.54, 37.12], [110.5, 37.09], [110.46, 37.04], [110.42, 37.03], [110.43, 37.01], [110.38, 37.02], [110.38, 37], [110.42, 36.96], [110.41, 36.89], [110.38, 36.88], [110.42, 36.86], [110.41, 36.82], [110.42, 36.82], [110.41, 36.78], [110.45, 36.74], [110.44, 36.69], [110.4, 36.7], [110.39, 36.68], [110.43, 36.66], [110.45, 36.62], [110.5, 36.58], [110.49, 36.56], [110.5, 36.49], [110.47, 36.45], [110.49, 36.43], [110.49, 36.39], [110.46, 36.33], [110.47, 36.31], [110.47, 36.25], [110.46, 36.23], [110.45, 36.16], [110.47, 36.07], [110.49, 36.03], [110.49, 35.99], [110.52, 35.97], [110.5, 35.95], [110.52, 35.92], [110.51, 35.88], [110.55, 35.88], [110.55, 35.84], [110.57, 35.8], [110.58, 35.7], [110.61, 35.63], [110.59, 35.6], [110.57, 35.54], [110.53, 35.51], [110.48, 35.41], [110.45, 35.33], [110.37, 35.25], [110.38, 35.21], [110.36, 35.2], [110.37, 35.13], [110.32, 35.01], [110.26, 34.94], [110.23, 34.88], [110.25, 34.79], [110.24, 34.73], [110.23, 34.69], [110.27, 34.63], [110.3, 34.61], [110.38, 34.6]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `内蒙古自治区`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[97.17, 42.8], [97.37, 42.46], [97.5, 42.24], [97.65, 41.99], [97.85, 41.66], [97.61, 41.48], [97.63, 41.44], [97.9, 41.17], [97.97, 41.1], [98.14, 41], [98.18, 40.99], [98.25, 40.94], [98.33, 40.92], [98.34, 40.57], [98.63, 40.68], [98.57, 40.75], [98.67, 40.77], [98.69, 40.69], [98.72, 40.66], [98.76, 40.64], [98.8, 40.61], [98.81, 40.66], [98.79, 40.71], [98.98, 40.78], [99.04, 40.69], [99.1, 40.68], [99.13, 40.72], [99.17, 40.75], [99.17, 40.86], [99.57, 40.85], [99.67, 40.93], [99.99, 40.91], [100.06, 40.91], [100.11, 40.88], [100.22, 40.73], [100.24, 40.72], [100.24, 40.62], [100.17, 40.54], [100.17, 40.28], [100.01, 40.2], [99.96, 40.15], [99.93, 40.06], [99.84, 40.01], [99.75, 40.01], [99.71, 39.97], [99.53, 39.89], [99.49, 39.88], [99.46, 39.9], [99.44, 39.89], [99.47, 39.88], [99.67, 39.89], [99.82, 39.86], [99.9, 39.79], [99.96, 39.77], [100.04, 39.76], [100.13, 39.7], [100.25, 39.69], [100.31, 39.61], [100.3, 39.57], [100.33, 39.51], [100.44, 39.49], [100.5, 39.48], [100.5, 39.4], [100.61, 39.39], [100.71, 39.4], [100.84, 39.41], [100.84, 39.2], [100.86, 39.11], [100.83, 39.08], [100.84, 39.03], [100.88, 39], [100.9, 39.03], [100.96, 39.01], [100.97, 38.95], [101.12, 38.98], [101.23, 39.02], [101.2, 38.94], [101.24, 38.91], [101.24, 38.86], [101.34, 38.85], [101.34, 38.82], [101.31, 38.8], [101.33, 38.78], [101.41, 38.76], [101.56, 38.71], [101.6, 38.66], [101.67, 38.69], [101.78, 38.66], [101.87, 38.73], [101.94, 38.81], [102.08, 38.89], [102.05, 38.9], [101.96, 38.99], [101.93, 39], [101.83, 39.09], [101.9, 39.11], [102.01, 39.13], [102.05, 39.14], [102.28, 39.19], [102.35, 39.23], [102.45, 39.26], [102.58, 39.18], [102.62, 39.17], [102.88, 39.12], [103.01, 39.1], [103.13, 39.19], [103.19, 39.22], [103.26, 39.26], [103.34, 39.33], [103.43, 39.35], [103.6, 39.39], [103.73, 39.43], [103.85, 39.46], [103.96, 39.46], [104.09, 39.42], [104.07, 39.35], [104.05, 39.3], [104.17, 39.16], [104.21, 39.08], [104.19, 39.04], [104.2, 38.99], [104.17, 38.94], [104.04, 38.9], [104.01, 38.86], [103.86, 38.64], [103.42, 38.4], [103.47, 38.35], [103.51, 38.28], [103.53, 38.16], [103.37, 38.09], [103.36, 38.04], [103.41, 37.86], [103.63, 37.8], [103.68, 37.78], [103.84, 37.65], [103.87, 37.6], [103.94, 37.57], [104.09, 37.47], [104.18, 37.41], [104.24, 37.41], [104.29, 37.43], [104.32, 37.45], [104.41, 37.46], [104.42, 37.51], [104.43, 37.52], [104.62, 37.52], [104.81, 37.54], [104.87, 37.57], [105.03, 37.58], [105.11, 37.63], [105.19, 37.66], [105.22, 37.68], [105.32, 37.7], [105.4, 37.71], [105.47, 37.7], [105.6, 37.7], [105.62, 37.72], [105.62, 37.78], [105.68, 37.77], [105.76, 37.8], [105.8, 37.86], [105.8, 37.94], [105.84, 38], [105.78, 38.08], [105.77, 38.12], [105.78, 38.19], [105.8, 38.22], [105.84, 38.24], [105.87, 38.3], [105.82, 38.37], [105.84, 38.39], [105.83, 38.43], [105.85, 38.44], [105.84, 38.48], [105.86, 38.54], [105.86, 38.57], [105.87, 38.59], [105.85, 38.64], [105.89, 38.7], [105.89, 38.72], [105.91, 38.74], [105.91, 38.79], [105.99, 38.86], [105.97, 38.91], [106.02, 38.95], [106.06, 38.97], [106.09, 39.01], [106.08, 39.03], [106.1, 39.08], [106.15, 39.15], [106.17, 39.16], [106.19, 39.14], [106.25, 39.13], [106.29, 39.15], [106.3, 39.17], [106.28, 39.26], [106.4, 39.29], [106.51, 39.27], [106.53, 39.31], [106.56, 39.32], [106.6, 39.38], [106.64, 39.36], [106.68, 39.36], [106.75, 39.38], [106.78, 39.37], [106.81, 39.32], [106.81, 39.28], [106.79, 39.24], [106.8, 39.21], [106.83, 39.19], [106.86, 39.11], [106.88, 39.09], [106.93, 39.08], [106.97, 39.05], [106.97, 39.03], [106.95, 38.94], [106.84, 38.85], [106.76, 38.75], [106.71, 38.72], [106.66, 38.6], [106.65, 38.47], [106.6, 38.39], [106.48, 38.32], [106.56, 38.26], [106.63, 38.23], [106.65, 38.23], [106.74, 38.2], [106.78, 38.17], [106.86, 38.16], [106.94, 38.13], [107.01, 38.12], [107.05, 38.12], [107.07, 38.14], [107.12, 38.13], [107.14, 38.16], [107.19, 38.15], [107.24, 38.11], [107.33, 38.09], [107.39, 38.01], [107.44, 38], [107.41, 37.95], [107.45, 37.93], [107.49, 37.94], [107.56, 37.89], [107.65, 37.86], [107.68, 37.89], [107.73, 37.85], [107.84, 37.83], [107.88, 37.81], [107.98, 37.79], [107.99, 37.74], [108.03, 37.7], [108.01, 37.67], [108.03, 37.65], [108.06, 37.65], [108.13, 37.62], [108.19, 37.64], [108.21, 37.66], [108.25, 37.67], [108.29, 37.66], [108.3, 37.64], [108.42, 37.65], [108.49, 37.68], [108.53, 37.69], [108.63, 37.65], [108.7, 37.67], [108.72, 37.68], [108.78, 37.68], [108.79, 37.7], [108.78, 37.76], [108.8, 37.78], [108.79, 37.87], [108.8, 37.93], [108.83, 37.99], [108.8, 38.05], [108.83, 38.05], [108.88, 38.01], [108.89, 37.98], [108.93, 37.92], [108.97, 37.93], [108.98, 37.96], [109.02, 37.97], [109.04, 38.02], [109.07, 38.02], [109.05, 38.06], [109.07, 38.09], [108.96, 38.15], [108.94, 38.21], [108.98, 38.25], [108.96, 38.26], [109.01, 38.36], [109.05, 38.39], [109.05, 38.43], [109.13, 38.48], [109.18, 38.52], [109.2, 38.55], [109.28, 38.62], [109.33, 38.6], [109.37, 38.63], [109.33, 38.66], [109.34, 38.7], [109.4, 38.72], [109.44, 38.78], [109.51, 38.83], [109.55, 38.81], [109.62, 38.85], [109.67, 38.93], [109.69, 38.97], [109.67, 38.98], [109.73, 39.02], [109.76, 39.06], [109.79, 39.07], [109.85, 39.12], [109.89, 39.1], [109.92, 39.11], [109.89, 39.14], [109.96, 39.19], [109.87, 39.24], [109.9, 39.27], [109.96, 39.21], [110.04, 39.22], [110.11, 39.25], [110.22, 39.28], [110.18, 39.36], [110.16, 39.39], [110.14, 39.39], [110.13, 39.43], [110.15, 39.45], [110.24, 39.42], [110.26, 39.41], [110.39, 39.31], [110.43, 39.34], [110.43, 39.38], [110.48, 39.36], [110.52, 39.38], [110.56, 39.35], [110.57, 39.32], [110.6, 39.28], [110.63, 39.27], [110.7, 39.27], [110.73, 39.31], [110.74, 39.35], [110.78, 39.39], [110.87, 39.49], [110.89, 39.51], [110.96, 39.52], [111.02, 39.55], [111.1, 39.56], [111.14, 39.59], [111.15, 39.57], [111.15, 39.53], [111.11, 39.5], [111.11, 39.47], [111.06, 39.45], [111.06, 39.4], [111.1, 39.4], [111.09, 39.38], [111.13, 39.37], [111.14, 39.41], [111.17, 39.42], [111.34, 39.42], [111.36, 39.43], [111.37, 39.48], [111.43, 39.51], [111.42, 39.54], [111.44, 39.6], [111.46, 39.61], [111.45, 39.64], [111.5, 39.66], [111.53, 39.66], [111.63, 39.63], [111.66, 39.64], [111.72, 39.61], [111.78, 39.59], [111.84, 39.62], [111.88, 39.61], [111.94, 39.62], [111.93, 39.67], [111.96, 39.69], [111.97, 39.8], [112.01, 39.83], [112.04, 39.89], [112.08, 39.92], [112.13, 40], [112.14, 40.03], [112.18, 40.06], [112.18, 40.08], [112.23, 40.13], [112.23, 40.17], [112.3, 40.21], [112.31, 40.26], [112.35, 40.26], [112.42, 40.3], [112.46, 40.3], [112.51, 40.27], [112.63, 40.24], [112.71, 40.18], [112.74, 40.17], [112.85, 40.21], [112.9, 40.33], [113.03, 40.37], [113.08, 40.37], [113.25, 40.41], [113.28, 40.39], [113.32, 40.32], [113.39, 40.32], [113.5, 40.33], [113.56, 40.35], [113.69, 40.45], [113.76, 40.47], [113.79, 40.52], [113.85, 40.46], [113.89, 40.47], [113.95, 40.51], [114.01, 40.52], [114.06, 40.53], [114.08, 40.55], [114.08, 40.58], [114.04, 40.61], [114.07, 40.68], [114.06, 40.71], [114.08, 40.73], [114.13, 40.74], [114.1, 40.77], [114.1, 40.8], [114.08, 40.79], [114.04, 40.83], [114.07, 40.86], [114.06, 40.87], [114.04, 40.92], [114.06, 40.93], [113.99, 40.94], [113.97, 40.98], [113.87, 41.07], [113.82, 41.1], [113.88, 41.12], [113.92, 41.17], [113.96, 41.17], [114, 41.19], [114.02, 41.23], [113.99, 41.27], [113.97, 41.24], [113.95, 41.28], [113.91, 41.29], [113.9, 41.32], [113.93, 41.33], [113.94, 41.39], [113.87, 41.41], [113.88, 41.43], [113.92, 41.45], [113.93, 41.49], [113.95, 41.48], [113.98, 41.51], [114.03, 41.53], [114.1, 41.54], [114.23, 41.51], [114.22, 41.58], [114.23, 41.62], [114.26, 41.62], [114.22, 41.68], [114.24, 41.7], [114.21, 41.74], [114.22, 41.76], [114.2, 41.79], [114.28, 41.86], [114.34, 41.93], [114.35, 41.95], [114.42, 41.94], [114.48, 41.95], [114.51, 41.98], [114.47, 42.03], [114.48, 42.06], [114.5, 42.07], [114.51, 42.11], [114.56, 42.13], [114.65, 42.11], [114.68, 42.12], [114.75, 42.12], [114.79, 42.13], [114.79, 42.15], [114.83, 42.14], [114.86, 42.1], [114.86, 42.05], [114.9, 42.02], [114.92, 41.96], [114.92, 41.87], [114.94, 41.85], [114.92, 41.83], [114.87, 41.81], [114.9, 41.77], [114.9, 41.7], [114.9, 41.64], [114.86, 41.6], [115.02, 41.62], [115.06, 41.6], [115.1, 41.62], [115.2, 41.6], [115.2, 41.57], [115.26, 41.58], [115.27, 41.62], [115.29, 41.62], [115.31, 41.59], [115.38, 41.6], [115.35, 41.64], [115.36, 41.66], [115.32, 41.69], [115.35, 41.71], [115.43, 41.73], [115.49, 41.76], [115.52, 41.77], [115.57, 41.81], [115.65, 41.83], [115.69, 41.87], [115.73, 41.87], [115.81, 41.91], [115.83, 41.94], [115.85, 41.93], [115.92, 41.95], [115.95, 41.87], [115.99, 41.83], [116.01, 41.8], [116.01, 41.8], [116.03, 41.78], [116.1, 41.78], [116.13, 41.81], [116.11, 41.83], [116.12, 41.86], [116.19, 41.86], [116.21, 41.89], [116.22, 41.93], [116.3, 41.97], [116.31, 42], [116.37, 42.01], [116.41, 41.98], [116.39, 41.94], [116.45, 41.95], [116.48, 41.98], [116.51, 41.97], [116.55, 41.93], [116.6, 41.94], [116.64, 41.93], [116.67, 41.95], [116.73, 41.95], [116.75, 41.98], [116.8, 41.98], [116.88, 42.02], [116.89, 42.09], [116.85, 42.16], [116.83, 42.16], [116.79, 42.2], [116.9, 42.19], [116.92, 42.23], [116.9, 42.3], [116.89, 42.37], [116.91, 42.39], [116.91, 42.4], [116.92, 42.4], [116.94, 42.41], [116.94, 42.42], [116.97, 42.43], [116.97, 42.43], [116.99, 42.43], [117.01, 42.43], [117.01, 42.45], [117.02, 42.46], [117.08, 42.46], [117.1, 42.48], [117.14, 42.47], [117.19, 42.47], [117.28, 42.48], [117.33, 42.46], [117.39, 42.46], [117.41, 42.47], [117.41, 42.52], [117.39, 42.52], [117.43, 42.56], [117.44, 42.59], [117.48, 42.6], [117.53, 42.59], [117.54, 42.6], [117.6, 42.6], [117.67, 42.58], [117.71, 42.59], [117.78, 42.62], [117.8, 42.61], [117.8, 42.59], [117.86, 42.54], [117.87, 42.51], [118, 42.42], [118.02, 42.39], [118.01, 42.35], [118.06, 42.3], [118.05, 42.28], [117.97, 42.25], [117.98, 42.23], [118.03, 42.2], [118.11, 42.17], [118.09, 42.12], [118.1, 42.11], [118.16, 42.08], [118.12, 42.04], [118.19, 42.03], [118.22, 42.06], [118.21, 42.08], [118.24, 42.09], [118.27, 42.08], [118.3, 42.06], [118.29, 42.03], [118.24, 42.02], [118.29, 42.01], [118.31, 41.99], [118.31, 41.94], [118.27, 41.93], [118.34, 41.87], [118.34, 41.85], [118.29, 41.77], [118.25, 41.77], [118.24, 41.81], [118.18, 41.81], [118.14, 41.78], [118.13, 41.73], [118.16, 41.71], [118.16, 41.68], [118.21, 41.65], [118.22, 41.6], [118.3, 41.55], [118.32, 41.51], [118.27, 41.47], [118.33, 41.45], [118.35, 41.43], [118.36, 41.38], [118.35, 41.34], [118.38, 41.31], [118.41, 41.33], [118.53, 41.36], [118.63, 41.35], [118.68, 41.35], [118.74, 41.32], [118.77, 41.35], [118.84, 41.37], [118.84, 41.34], [118.89, 41.3], [118.95, 41.32], [118.98, 41.31], [119.09, 41.29], [119.17, 41.29], [119.2, 41.28], [119.21, 41.31], [119.24, 41.31], [119.3, 41.33], [119.33, 41.39], [119.31, 41.41], [119.38, 41.42], [119.38, 41.46], [119.4, 41.47], [119.41, 41.5], [119.36, 41.55], [119.36, 41.57], [119.42, 41.57], [119.42, 41.59], [119.34, 41.62], [119.31, 41.66], [119.3, 41.71], [119.32, 41.73], [119.32, 41.76], [119.29, 41.79], [119.31, 41.81], [119.33, 41.87], [119.32, 41.89], [119.34, 41.93], [119.32, 41.94], [119.32, 41.97], [119.38, 42.02], [119.38, 42.09], [119.35, 42.12], [119.31, 42.12], [119.31, 42.15], [119.29, 42.15], [119.28, 42.19], [119.24, 42.2], [119.27, 42.24], [119.28, 42.26], [119.35, 42.3], [119.43, 42.32], [119.48, 42.35], [119.5, 42.39], [119.54, 42.36], [119.57, 42.36], [119.57, 42.34], [119.54, 42.3], [119.56, 42.29], [119.61, 42.28], [119.62, 42.25], [119.68, 42.24], [119.74, 42.21], [119.84, 42.22], [119.85, 42.17], [119.84, 42.14], [119.85, 42.1], [119.88, 42.08], [119.9, 42.03], [119.92, 42.01], [119.92, 41.99], [119.95, 41.97], [119.95, 41.92], [119.99, 41.9], [120.02, 41.82], [120.04, 41.82], [120.05, 41.78], [120.02, 41.74], [120.04, 41.71], [120.1, 41.7], [120.14, 41.73], [120.13, 41.77], [120.18, 41.83], [120.19, 41.85], [120.22, 41.85], [120.25, 41.88], [120.29, 41.88], [120.29, 41.9], [120.26, 41.9], [120.27, 41.93], [120.32, 41.94], [120.31, 41.95], [120.37, 41.99], [120.4, 41.98], [120.46, 42.02], [120.45, 42.06], [120.49, 42.07], [120.47, 42.11], [120.57, 42.15], [120.58, 42.17], [120.62, 42.15], [120.72, 42.2], [120.75, 42.22], [120.79, 42.22], [120.82, 42.23], [120.83, 42.25], [120.88, 42.24], [120.88, 42.27], [120.93, 42.28], [120.99, 42.26], [121.03, 42.24], [121.07, 42.25], [121.09, 42.28], [121.12, 42.28], [121.13, 42.3], [121.18, 42.33], [121.22, 42.37], [121.29, 42.39], [121.31, 42.43], [121.3, 42.44], [121.39, 42.47], [121.43, 42.48], [121.48, 42.5], [121.51, 42.48], [121.57, 42.49], [121.61, 42.52], [121.6, 42.5], [121.67, 42.44], [121.7, 42.44], [121.75, 42.48], [121.8, 42.51], [121.82, 42.5], [121.83, 42.53], [121.84, 42.52], [121.89, 42.56], [121.92, 42.61], [121.92, 42.66], [121.94, 42.67], [121.94, 42.69], [122.02, 42.7], [122.06, 42.72], [122.07, 42.71], [122.16, 42.68], [122.2, 42.69], [122.2, 42.73], [122.26, 42.7], [122.32, 42.68], [122.34, 42.67], [122.4, 42.68], [122.4, 42.71], [122.46, 42.76], [122.44, 42.77], [122.37, 42.78], [122.35, 42.83], [122.44, 42.84], [122.56, 42.83], [122.58, 42.82], [122.58, 42.79], [122.62, 42.77], [122.65, 42.78], [122.73, 42.79], [122.74, 42.77], [122.79, 42.76], [122.85, 42.71], [122.88, 42.75], [122.89, 42.77], [122.93, 42.77], [122.95, 42.75], [122.98, 42.78], [123.06, 42.77], [123.12, 42.8], [123.23, 42.83], [123.17, 42.86], [123.19, 42.9], [123.18, 42.93], [123.26, 42.99], [123.32, 43], [123.43, 43.03], [123.47, 43.04], [123.54, 43.01], [123.57, 43], [123.58, 43.04], [123.63, 43.09], [123.64, 43.14], [123.67, 43.18], [123.65, 43.21], [123.68, 43.22], [123.66, 43.26], [123.7, 43.27], [123.7, 43.37], [123.61, 43.37], [123.54, 43.42], [123.52, 43.4], [123.49, 43.45], [123.44, 43.44], [123.42, 43.41], [123.38, 43.47], [123.36, 43.48], [123.32, 43.49], [123.33, 43.52], [123.3, 43.55], [123.36, 43.57], [123.45, 43.55], [123.46, 43.57], [123.43, 43.58], [123.42, 43.6], [123.51, 43.59], [123.51, 43.62], [123.54, 43.63], [123.52, 43.68], [123.52, 43.71], [123.48, 43.74], [123.5, 43.77], [123.46, 43.82], [123.47, 43.85], [123.4, 43.95], [123.37, 43.97], [123.4, 43.98], [123.37, 44.01], [123.33, 44.03], [123.33, 44.08], [123.35, 44.09], [123.36, 44.13], [123.39, 44.16], [123.32, 44.18], [123.29, 44.21], [123.28, 44.25], [123.2, 44.34], [123.13, 44.37], [123.11, 44.4], [123.14, 44.43], [123.13, 44.46], [123.14, 44.49], [123.12, 44.51], [123.07, 44.51], [123.03, 44.49], [122.86, 44.4], [122.76, 44.37], [122.7, 44.32], [122.68, 44.29], [122.64, 44.28], [122.52, 44.25], [122.48, 44.24], [122.32, 44.23], [122.27, 44.26], [122.29, 44.31], [122.29, 44.41], [122.29, 44.48], [122.23, 44.48], [122.22, 44.53], [122.2, 44.56], [122.13, 44.58], [122.11, 44.62], [122.1, 44.67], [122.12, 44.7], [122.16, 44.73], [122.15, 44.74], [122.1, 44.74], [122.11, 44.77], [122.14, 44.75], [122.17, 44.77], [122.1, 44.78], [122.1, 44.82], [122.05, 44.91], [122.08, 44.91], [122.09, 44.95], [122.07, 45.01], [122.1, 45.02], [122.12, 45.07], [122.11, 45.14], [122.14, 45.18], [122.19, 45.18], [122.23, 45.21], [122.24, 45.28], [122.15, 45.3], [122.15, 45.37], [122.18, 45.41], [122.17, 45.44], [122.06, 45.47], [122, 45.51], [121.99, 45.55], [121.97, 45.6], [122, 45.6], [122, 45.62], [121.97, 45.69], [121.93, 45.71], [121.87, 45.72], [121.81, 45.7], [121.81, 45.69], [121.71, 45.7], [121.67, 45.73], [121.64, 45.75], [121.66, 45.77], [121.7, 45.76], [121.75, 45.79], [121.77, 45.83], [121.77, 45.84], [121.82, 45.88], [121.81, 45.9], [121.82, 45.92], [121.81, 45.96], [121.76, 46], [121.82, 46.02], [121.84, 46.02], [121.86, 46], [121.92, 46], [121.93, 45.99], [122.04, 45.96], [122.09, 45.91], [122.09, 45.88], [122.2, 45.86], [122.24, 45.83], [122.25, 45.8], [122.3, 45.81], [122.34, 45.86], [122.37, 45.86], [122.36, 45.92], [122.45, 45.92], [122.5, 45.86], [122.5, 45.79], [122.52, 45.79], [122.56, 45.82], [122.6, 45.78], [122.64, 45.77], [122.65, 45.73], [122.67, 45.7], [122.74, 45.71], [122.75, 45.74], [122.79, 45.77], [122.75, 45.83], [122.77, 45.86], [122.8, 45.86], [122.83, 45.91], [122.79, 46.07], [123.05, 46.1], [123.07, 46.12], [123.11, 46.13], [123.1, 46.17], [123.13, 46.17], [123.13, 46.21], [123.18, 46.25], [123.14, 46.3], [123.09, 46.35], [123.01, 46.43], [123.01, 46.52], [123, 46.57], [123.05, 46.58], [123.05, 46.62], [123.08, 46.62], [123.1, 46.6], [123.18, 46.61], [123.23, 46.59], [123.28, 46.62], [123.28, 46.66], [123.32, 46.66], [123.37, 46.68], [123.47, 46.69], [123.6, 46.69], [123.63, 46.73], [123.63, 46.81], [123.58, 46.83], [123.63, 46.85], [123.6, 46.87], [123.61, 46.89], [123.58, 46.89], [123.58, 46.85], [123.56, 46.83], [123.51, 46.83], [123.48, 46.85], [123.53, 46.94], [123.49, 46.96], [123.42, 46.93], [123.34, 46.99], [123.3, 47], [123.3, 46.96], [123.36, 46.97], [123.4, 46.94], [123.41, 46.91], [123.37, 46.84], [123.34, 46.83], [123.3, 46.87], [123.22, 46.85], [123.22, 46.82], [123.2, 46.8], [123.16, 46.74], [123.1, 46.73], [123.08, 46.75], [123.03, 46.72], [123, 46.73], [123, 46.76], [122.91, 46.81], [122.89, 46.9], [122.9, 46.96], [122.84, 46.94], [122.79, 46.94], [122.8, 46.96], [122.77, 46.97], [122.78, 47], [122.85, 47.05], [122.85, 47.07], [122.82, 47.07], [122.71, 47.09], [122.68, 47.09], [122.62, 47.12], [122.58, 47.16], [122.53, 47.2], [122.5, 47.26], [122.46, 47.28], [122.44, 47.31], [122.42, 47.35], [122.51, 47.4], [122.54, 47.5], [122.59, 47.55], [122.77, 47.61], [122.85, 47.67], [122.93, 47.7], [123.04, 47.75], [123.16, 47.78], [123.21, 47.82], [123.26, 47.88], [123.3, 47.95], [123.54, 48.02], [123.58, 48.05], [123.71, 48.15], [123.75, 48.2], [123.86, 48.27], [124.02, 48.39], [124.08, 48.44], [124.14, 48.46], [124.26, 48.54], [124.31, 48.5], [124.3, 48.46], [124.33, 48.44], [124.31, 48.41], [124.33, 48.38], [124.32, 48.35], [124.35, 48.32], [124.37, 48.28], [124.42, 48.25], [124.41, 48.22], [124.42, 48.18], [124.48, 48.17], [124.47, 48.13], [124.43, 48.12], [124.42, 48.09], [124.47, 48.1], [124.48, 48.12], [124.51, 48.12], [124.53, 48.15], [124.51, 48.16], [124.55, 48.2], [124.58, 48.26], [124.56, 48.27], [124.58, 48.3], [124.54, 48.34], [124.55, 48.36], [124.52, 48.38], [124.52, 48.43], [124.51, 48.45], [124.56, 48.47], [124.53, 48.52], [124.55, 48.54], [124.52, 48.56], [124.58, 48.6], [124.6, 48.63], [124.62, 48.7], [124.61, 48.75], [124.66, 48.78], [124.64, 48.81], [124.65, 48.83], [124.7, 48.84], [124.72, 48.89], [124.71, 48.92], [124.74, 48.92], [124.76, 48.97], [124.81, 49.02], [124.83, 49.08], [124.81, 49.12], [124.85, 49.13], [124.86, 49.17], [124.91, 49.18], [124.98, 49.16], [125.04, 49.18], [125.03, 49.16], [125.12, 49.13], [125.16, 49.14], [125.19, 49.19], [125.22, 49.19], [125.23, 49.25], [125.21, 49.28], [125.26, 49.32], [125.26, 49.36], [125.28, 49.38], [125.26, 49.4], [125.26, 49.44], [125.27, 49.45], [125.23, 49.49], [125.21, 49.54], [125.23, 49.54], [125.23, 49.6], [125.21, 49.59], [125.17, 49.63], [125.15, 49.62], [125.13, 49.66], [125.13, 49.67], [125.16, 49.67], [125.19, 49.65], [125.19, 49.63], [125.22, 49.67], [125.23, 49.73], [125.2, 49.73], [125.22, 49.75], [125.22, 49.8], [125.18, 49.83], [125.24, 49.84], [125.23, 49.87], [125.25, 49.87], [125.21, 49.91], [125.23, 49.92], [125.2, 49.94], [125.19, 49.96], [125.23, 49.96], [125.24, 49.99], [125.28, 50], [125.3, 50.01], [125.28, 50.04], [125.25, 50.04], [125.29, 50.06], [125.32, 50.05], [125.33, 50.07], [125.28, 50.07], [125.29, 50.09], [125.26, 50.1], [125.28, 50.13], [125.31, 50.14], [125.38, 50.14], [125.34, 50.16], [125.38, 50.17], [125.39, 50.2], [125.42, 50.2], [125.45, 50.22], [125.44, 50.26], [125.47, 50.27], [125.46, 50.3], [125.53, 50.33], [125.52, 50.35], [125.55, 50.36], [125.52, 50.4], [125.54, 50.42], [125.57, 50.4], [125.58, 50.41], [125.56, 50.44], [125.58, 50.45], [125.63, 50.44], [125.65, 50.47], [125.7, 50.49], [125.74, 50.52], [125.75, 50.51], [125.77, 50.53], [125.79, 50.53], [125.83, 50.56], [125.81, 50.6], [125.81, 50.62], [125.79, 50.64], [125.8, 50.66], [125.79, 50.68], [125.83, 50.7], [125.78, 50.73], [125.8, 50.74], [125.76, 50.75], [125.8, 50.77], [125.83, 50.76], [125.85, 50.77], [125.84, 50.79], [125.89, 50.81], [125.88, 50.82], [125.91, 50.83], [125.94, 50.85], [125.96, 50.9], [126, 50.87], [126, 50.91], [126.02, 50.93], [126.04, 50.93], [126.07, 50.97], [126.04, 50.98], [126.03, 51.01], [126.06, 51.04], [125.98, 51.08], [125.99, 51.12], [125.97, 51.12], [125.95, 51.11], [125.91, 51.14], [125.86, 51.15], [125.85, 51.21], [125.82, 51.23], [125.76, 51.23], [125.76, 51.26], [125.74, 51.28], [125.7, 51.33], [125.63, 51.38], [125.62, 51.39], [125.62, 51.4], [125.6, 51.41], [125.6, 51.41], [125.6, 51.42], [125.56, 51.46], [125.53, 51.49], [125.42, 51.56], [125.38, 51.59], [125.35, 51.62], [125.32, 51.61], [125.29, 51.63], [125.23, 51.64], [125.21, 51.63], [125.18, 51.64], [125.13, 51.64], [125.13, 51.66], [125.1, 51.66], [125.06, 51.6], [125.07, 51.55], [125.05, 51.53], [125, 51.53], [124.98, 51.51], [124.93, 51.5], [124.92, 51.47], [124.94, 51.45], [124.89, 51.41], [124.86, 51.38], [124.78, 51.39], [124.76, 51.39], [124.75, 51.36], [124.69, 51.33], [124.63, 51.33], [124.59, 51.36], [124.56, 51.38], [124.49, 51.38], [124.48, 51.36], [124.44, 51.36], [124.43, 51.33], [124.43, 51.3], [124.41, 51.27], [124.34, 51.29], [124.3, 51.3], [124.27, 51.31], [124.24, 51.34], [124.19, 51.34], [124.13, 51.35], [124.09, 51.34], [124.07, 51.32], [123.99, 51.32], [123.94, 51.31], [123.93, 51.3], [123.89, 51.32], [123.84, 51.37], [123.79, 51.36], [123.71, 51.4], [123.66, 51.34], [123.66, 51.32], [123.58, 51.31], [123.58, 51.29], [123.46, 51.29], [123.44, 51.27], [123.41, 51.28], [123.38, 51.27], [123.34, 51.27], [123.29, 51.25], [123.23, 51.27], [123.23, 51.28], [123.13, 51.3], [123.07, 51.32], [123, 51.31], [122.97, 51.35], [122.97, 51.39], [122.95, 51.41], [122.9, 51.42], [122.9, 51.45], [122.87, 51.46], [122.85, 51.48], [122.88, 51.51], [122.86, 51.52], [122.88, 51.54], [122.87, 51.56], [122.83, 51.58], [122.86, 51.61], [122.82, 51.63], [122.82, 51.66], [122.78, 51.7], [122.75, 51.75], [122.77, 51.78], [122.73, 51.83], [122.73, 51.88], [122.71, 51.89], [122.73, 51.92], [122.73, 51.98], [122.68, 51.97], [122.66, 52], [122.65, 52.06], [122.63, 52.07], [122.64, 52.11], [122.63, 52.14], [122.69, 52.14], [122.74, 52.15], [122.77, 52.18], [122.77, 52.23], [122.79, 52.25], [122.76, 52.27], [122.71, 52.26], [122.68, 52.28], [122.59, 52.27], [122.56, 52.28], [122.48, 52.3], [122.48, 52.34], [122.45, 52.39], [122.42, 52.38], [122.38, 52.4], [122.37, 52.41], [122.34, 52.41], [122.33, 52.46], [122.31, 52.48], [122.21, 52.47], [122.18, 52.49], [122.17, 52.51], [122.14, 52.51], [122.14, 52.5], [122.11, 52.45], [122.08, 52.44], [122.09, 52.43], [122.04, 52.41], [122.04, 52.38], [121.98, 52.34], [121.95, 52.3], [121.9, 52.28], [121.84, 52.28], [121.77, 52.31], [121.71, 52.32], [121.72, 52.34], [121.66, 52.39], [121.68, 52.42], [121.64, 52.44], [121.59, 52.44], [121.57, 52.46], [121.52, 52.46], [121.5, 52.48], [121.47, 52.48], [121.42, 52.5], [121.41, 52.52], [121.35, 52.53], [121.32, 52.57], [121.28, 52.59], [121.23, 52.58], [121.18, 52.6], [121.24, 52.62], [121.29, 52.65], [121.31, 52.68], [121.37, 52.68], [121.46, 52.74], [121.48, 52.77], [121.51, 52.78], [121.54, 52.8], [121.59, 52.82], [121.62, 52.85], [121.6, 52.87], [121.61, 52.89], [121.66, 52.91], [121.68, 52.95], [121.72, 53], [121.79, 53.02], [121.82, 53.06], [121.78, 53.09], [121.78, 53.1], [121.75, 53.15], [121.72, 53.15], [121.67, 53.17], [121.66, 53.2], [121.68, 53.2], [121.68, 53.24], [121.64, 53.26], [121.62, 53.26], [121.58, 53.29], [121.5, 53.32], [121.5, 53.34], [121.42, 53.32], [121.34, 53.33], [121.31, 53.3], [121.23, 53.28], [121.16, 53.29], [121.13, 53.28], [121.1, 53.31], [121.06, 53.29], [120.95, 53.3], [120.94, 53.29], [120.88, 53.29], [120.87, 53.28], [120.82, 53.27], [120.84, 53.24], [120.82, 53.24], [120.74, 53.2], [120.69, 53.17], [120.69, 53.14], [120.66, 53.14], [120.64, 53.11], [120.56, 53.08], [120.53, 53.05], [120.45, 53.01], [120.41, 52.96], [120.36, 52.94], [120.35, 52.91], [120.3, 52.89], [120.3, 52.87], [120.22, 52.84], [120.18, 52.81], [120.14, 52.81], [120.1, 52.79], [120.03, 52.77], [120.07, 52.71], [120.04, 52.65], [120.05, 52.6], [120.08, 52.59], [120.13, 52.59], [120.19, 52.58], [120.29, 52.62], [120.4, 52.62], [120.46, 52.65], [120.48, 52.63], [120.56, 52.6], [120.61, 52.59], [120.63, 52.57], [120.66, 52.57], [120.69, 52.55], [120.73, 52.54], [120.69, 52.51], [120.71, 52.49], [120.68, 52.46], [120.69, 52.43], [120.65, 52.39], [120.65, 52.37], [120.62, 52.36], [120.63, 52.32], [120.65, 52.3], [120.7, 52.29], [120.72, 52.26], [120.76, 52.26], [120.75, 52.21], [120.79, 52.16], [120.76, 52.14], [120.77, 52.11], [120.75, 52.09], [120.72, 52.07], [120.69, 52.05], [120.69, 52.03], [120.72, 52.02], [120.7, 51.98], [120.66, 51.96], [120.66, 51.93], [120.55, 51.91], [120.55, 51.88], [120.48, 51.89], [120.48, 51.86], [120.4, 51.83], [120.41, 51.82], [120.36, 51.79], [120.32, 51.79], [120.29, 51.75], [120.23, 51.72], [120.17, 51.68], [120.09, 51.68], [120.1, 51.65], [120.06, 51.63], [120.04, 51.58], [120.05, 51.56], [120.02, 51.52], [119.99, 51.51], [119.98, 51.48], [120, 51.46], [119.98, 51.45], [119.97, 51.4], [119.91, 51.39], [119.91, 51.37], [119.95, 51.36], [119.88, 51.34], [119.89, 51.3], [119.81, 51.28], [119.83, 51.26], [119.8, 51.24], [119.82, 51.21], [119.78, 51.23], [119.76, 51.21], [119.79, 51.17], [119.77, 51.12], [119.75, 51.12], [119.76, 51.09], [119.72, 51.08], [119.73, 51.05], [119.68, 51.02], [119.63, 51.01], [119.6, 50.98], [119.57, 50.93], [119.49, 50.88], [119.5, 50.83], [119.52, 50.81], [119.5, 50.77], [119.51, 50.76], [119.45, 50.7], [119.43, 50.68], [119.39, 50.68], [119.39, 50.67], [119.36, 50.63], [119.3, 50.62], [119.28, 50.6], [119.3, 50.57], [119.26, 50.54], [119.26, 50.49], [119.25, 50.45], [119.22, 50.44], [119.22, 50.41], [119.17, 50.42], [119.13, 50.39], [119.18, 50.38], [119.16, 50.36], [119.19, 50.35], [119.23, 50.37], [119.26, 50.35], [119.28, 50.37], [119.32, 50.35], [119.36, 50.36], [119.38, 50.32], [119.35, 50.3], [119.34, 50.24], [119.32, 50.22], [119.36, 50.2], [119.34, 50.19], [119.35, 50.17], [119.31, 50.16], [119.29, 50.12], [119.24, 50.08], [119.19, 50.09], [119.19, 50.07], [119.16, 50.03], [119.12, 50.02], [119.09, 49.99], [118.98, 49.98], [118.96, 49.99], [118.79, 49.96], [118.76, 49.96], [118.74, 49.95], [118.67, 49.96], [118.61, 49.93], [118.57, 49.93], [118.53, 49.89], [118.49, 49.87], [118.48, 49.83], [118.44, 49.84], [118.39, 49.83], [118.4, 49.8], [118.38, 49.78], [118.32, 49.77], [118.28, 49.74], [118.22, 49.73], [118.21, 49.69], [118.16, 49.66], [118.13, 49.67], [118.08, 49.62], [118.01, 49.61], [118, 49.62], [117.95, 49.6], [117.87, 49.59], [117.85, 49.55], [117.81, 49.52], [117.64, 49.57], [117.49, 49.63], [117.28, 49.64], [117.07, 49.7], [116.74, 49.85], [116.72, 49.85], [116.43, 49.43], [116.05, 48.87], [116.08, 48.82], [116.07, 48.81], [115.83, 48.56], [115.8, 48.51], [115.82, 48.26], [115.81, 48.26], [115.53, 48.16], [115.55, 48.13], [115.54, 48.1], [115.58, 47.92], [115.94, 47.68], [115.97, 47.69], [116.11, 47.81], [116.13, 47.82], [116.27, 47.88], [116.45, 47.84], [116.67, 47.89], [116.79, 47.9], [116.88, 47.89], [117.09, 47.82], [117.38, 47.64], [117.49, 47.76], [117.52, 47.76], [117.53, 47.78], [117.81, 48.02], [117.89, 48.03], [117.96, 48.01], [118.05, 48.01], [118.11, 48.03], [118.12, 48.05], [118.15, 48.04], [118.24, 48.04], [118.24, 48.03], [118.28, 48.01], [118.35, 48.01], [118.37, 48.02], [118.42, 48.01], [118.44, 48], [118.57, 47.99], [118.77, 47.77], [119.13, 47.66], [119.15, 47.54], [119.21, 47.52], [119.37, 47.48], [119.32, 47.43], [119.37, 47.42], [119.39, 47.4], [119.44, 47.38], [119.45, 47.35], [119.56, 47.3], [119.57, 47.25], [119.63, 47.25], [119.72, 47.2], [119.76, 47.13], [119.81, 47.06], [119.79, 47.05], [119.8, 47.01], [119.85, 46.96], [119.86, 46.92], [119.93, 46.9], [119.92, 46.85], [119.94, 46.79], [119.92, 46.76], [119.93, 46.71], [119.91, 46.67], [119.86, 46.67], [119.8, 46.68], [119.81, 46.67], [119.78, 46.63], [119.74, 46.62], [119.68, 46.58], [119.68, 46.61], [119.66, 46.63], [119.6, 46.62], [119.56, 46.63], [119.49, 46.63], [119.43, 46.64], [119.37, 46.6], [119.36, 46.62], [119.33, 46.61], [119.26, 46.65], [119.2, 46.65], [119.15, 46.66], [119.12, 46.64], [119.07, 46.68], [119.01, 46.75], [118.95, 46.72], [118.91, 46.73], [118.91, 46.78], [118.85, 46.77], [118.79, 46.72], [118.79, 46.69], [118.68, 46.7], [118.64, 46.72], [118.59, 46.69], [118.45, 46.7], [118.41, 46.73], [118.32, 46.74], [118.27, 46.72], [118.24, 46.71], [118.19, 46.68], [118.12, 46.68], [118.05, 46.63], [117.99, 46.63], [117.98, 46.61], [117.91, 46.61], [117.87, 46.58], [117.87, 46.55], [117.81, 46.53], [117.77, 46.54], [117.75, 46.52], [117.7, 46.52], [117.64, 46.56], [117.62, 46.6], [117.6, 46.6], [117.5, 46.6], [117.42, 46.58], [117.45, 46.53], [117.39, 46.46], [117.38, 46.42], [117.38, 46.39], [117.37, 46.36], [117.25, 46.37], [117.1, 46.36], [116.88, 46.38], [116.83, 46.38], [116.81, 46.36], [116.75, 46.33], [116.67, 46.33], [116.59, 46.29], [116.57, 46.26], [116.54, 46.23], [116.44, 46.14], [116.41, 46.13], [116.27, 45.97], [116.24, 45.88], [116.29, 45.84], [116.28, 45.83], [116.29, 45.78], [116.26, 45.78], [116.22, 45.75], [116.22, 45.72], [116.17, 45.69], [116.12, 45.68], [116.04, 45.69], [116.03, 45.66], [115.94, 45.63], [115.86, 45.57], [115.7, 45.46], [115.59, 45.44], [115.36, 45.39], [115.18, 45.4], [114.98, 45.38], [114.92, 45.39], [114.75, 45.44], [114.6, 45.4], [114.55, 45.39], [114.54, 45.33], [114.52, 45.28], [114.46, 45.21], [114.41, 45.18], [114.35, 45.12], [114.31, 45.11], [114.19, 45.04], [114.16, 44.99], [114.12, 44.96], [114.07, 44.93], [113.91, 44.92], [113.86, 44.86], [113.8, 44.85], [113.71, 44.79], [113.63, 44.75], [113.54, 44.76], [113.5, 44.78], [113.12, 44.8], [113.04, 44.82], [112.94, 44.84], [112.85, 44.84], [112.71, 44.88], [112.6, 44.93], [112.54, 45], [112.44, 45.07], [112.4, 45.06], [112.11, 45.07], [112.07, 45.1], [112, 45.09], [111.9, 45.05], [111.76, 44.97], [111.69, 44.86], [111.62, 44.78], [111.59, 44.71], [111.56, 44.65], [111.57, 44.58], [111.53, 44.55], [111.51, 44.51], [111.48, 44.49], [111.43, 44.39], [111.42, 44.36], [111.43, 44.32], [111.51, 44.29], [111.53, 44.26], [111.54, 44.21], [111.56, 44.17], [111.66, 44.06], [111.7, 44.03], [111.77, 44.01], [111.87, 43.94], [111.96, 43.82], [111.97, 43.75], [111.95, 43.69], [111.89, 43.67], [111.79, 43.67], [111.61, 43.51], [111.56, 43.49], [111.46, 43.49], [111.4, 43.47], [111.35, 43.44], [111.18, 43.4], [111.15, 43.38], [111.07, 43.36], [111.02, 43.33], [110.82, 43.15], [110.77, 43.1], [110.74, 43.09], [110.69, 43.04], [110.69, 43.02], [110.63, 42.94], [110.47, 42.84], [110.44, 42.78], [110.35, 42.74], [110.14, 42.67], [110.11, 42.64], [109.91, 42.64], [109.73, 42.58], [109.68, 42.56], [109.54, 42.47], [109.49, 42.46], [109.29, 42.44], [109.03, 42.46], [108.98, 42.45], [108.85, 42.4], [108.8, 42.42], [108.71, 42.41], [108.53, 42.44], [108.3, 42.44], [108.24, 42.46], [108.09, 42.44], [108.02, 42.43], [107.99, 42.41], [107.94, 42.4], [107.74, 42.42], [107.57, 42.41], [107.5, 42.46], [107.47, 42.46], [107.3, 42.41], [107.27, 42.36], [107.05, 42.32], [106.79, 42.29], [106.61, 42.24], [106.37, 42.16], [106.34, 42.15], [106.01, 42.03], [105.74, 41.95], [105.59, 41.89], [105.39, 41.8], [105.29, 41.75], [105.23, 41.75], [105.01, 41.58], [104.92, 41.65], [104.8, 41.65], [104.69, 41.65], [104.52, 41.66], [104.53, 41.88], [104.42, 41.86], [104.31, 41.84], [104.08, 41.81], [103.87, 41.8], [103.45, 41.88], [103.42, 41.88], [103.21, 41.96], [103.02, 42.03], [102.71, 42.15], [102.62, 42.15], [102.54, 42.16], [102.45, 42.14], [102.09, 42.22], [102.07, 42.23], [101.88, 42.43], [101.8, 42.5], [101.77, 42.51], [101.56, 42.53], [101.29, 42.59], [100.86, 42.67], [100.83, 42.68], [100.33, 42.69], [100.27, 42.64], [100, 42.65], [99.97, 42.65], [99.51, 42.57], [98.96, 42.61], [98.55, 42.64], [98.2, 42.65], [97.83, 42.71], [97.28, 42.78], [97.17, 42.8]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `辽宁省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[123.53, 39.79], [123.55, 39.76], [123.58, 39.78], [123.61, 39.78], [123.64, 39.8], [123.65, 39.82], [123.67, 39.83], [123.69, 39.81], [123.8, 39.82], [123.81, 39.83], [123.95, 39.82], [124, 39.8], [124.1, 39.82], [124.1, 39.78], [124.15, 39.75], [124.17, 39.84], [124.21, 39.87], [124.22, 39.88], [124.22, 39.89], [124.22, 39.9], [124.22, 39.9], [124.24, 39.93], [124.29, 39.93], [124.29, 39.96], [124.35, 39.99], [124.37, 40.02], [124.34, 40.05], [124.35, 40.08], [124.43, 40.14], [124.46, 40.18], [124.49, 40.18], [124.51, 40.22], [124.52, 40.22], [124.63, 40.29], [124.72, 40.32], [124.74, 40.37], [124.83, 40.42], [124.91, 40.48], [124.95, 40.46], [124.99, 40.48], [125.04, 40.47], [125.04, 40.48], [125, 40.5], [125.02, 40.53], [125.08, 40.56], [125.11, 40.57], [125.18, 40.61], [125.26, 40.62], [125.28, 40.66], [125.31, 40.66], [125.33, 40.64], [125.38, 40.66], [125.42, 40.64], [125.42, 40.67], [125.45, 40.68], [125.46, 40.71], [125.5, 40.73], [125.54, 40.73], [125.55, 40.76], [125.59, 40.79], [125.62, 40.76], [125.69, 40.77], [125.68, 40.79], [125.64, 40.8], [125.65, 40.83], [125.71, 40.87], [125.69, 40.9], [125.65, 40.92], [125.58, 40.89], [125.59, 40.93], [125.64, 40.94], [125.65, 40.97], [125.67, 40.97], [125.68, 41.02], [125.73, 41.06], [125.74, 41.09], [125.71, 41.1], [125.73, 41.13], [125.76, 41.13], [125.79, 41.17], [125.74, 41.18], [125.76, 41.23], [125.75, 41.25], [125.7, 41.24], [125.69, 41.27], [125.65, 41.26], [125.64, 41.3], [125.62, 41.32], [125.64, 41.34], [125.61, 41.37], [125.59, 41.36], [125.58, 41.4], [125.55, 41.4], [125.53, 41.43], [125.53, 41.48], [125.49, 41.51], [125.51, 41.53], [125.48, 41.54], [125.45, 41.6], [125.46, 41.64], [125.45, 41.68], [125.41, 41.69], [125.34, 41.67], [125.32, 41.68], [125.33, 41.71], [125.34, 41.77], [125.34, 41.77], [125.32, 41.77], [125.32, 41.77], [125.32, 41.78], [125.32, 41.78], [125.29, 41.82], [125.31, 41.92], [125.35, 41.93], [125.29, 41.96], [125.3, 41.97], [125.37, 42], [125.36, 42.02], [125.42, 42.06], [125.41, 42.1], [125.45, 42.1], [125.49, 42.14], [125.46, 42.16], [125.46, 42.16], [125.41, 42.16], [125.37, 42.18], [125.36, 42.15], [125.31, 42.15], [125.31, 42.2], [125.28, 42.18], [125.31, 42.22], [125.28, 42.23], [125.28, 42.27], [125.3, 42.29], [125.26, 42.31], [125.22, 42.3], [125.18, 42.31], [125.17, 42.35], [125.2, 42.37], [125.19, 42.38], [125.19, 42.43], [125.14, 42.45], [125.15, 42.46], [125.11, 42.49], [125.07, 42.5], [125.09, 42.52], [125.07, 42.53], [125.09, 42.57], [125.08, 42.59], [125.1, 42.62], [125.04, 42.62], [125.01, 42.63], [125.01, 42.67], [124.99, 42.68], [124.97, 42.72], [125, 42.75], [124.98, 42.8], [124.93, 42.82], [124.9, 42.79], [124.87, 42.79], [124.86, 42.82], [124.85, 42.88], [124.87, 42.96], [124.87, 42.99], [124.84, 43.03], [124.89, 43.07], [124.88, 43.13], [124.79, 43.12], [124.76, 43.07], [124.72, 43.07], [124.69, 43.05], [124.68, 43], [124.66, 42.97], [124.64, 42.97], [124.63, 42.95], [124.61, 42.94], [124.59, 42.91], [124.47, 42.85], [124.44, 42.88], [124.37, 42.88], [124.38, 42.91], [124.43, 42.93], [124.44, 42.96], [124.42, 42.98], [124.37, 42.97], [124.33, 43], [124.43, 43.08], [124.37, 43.12], [124.27, 43.18], [124.29, 43.21], [124.28, 43.23], [124.23, 43.24], [124.22, 43.26], [124.17, 43.24], [124.11, 43.25], [124.12, 43.28], [124.1, 43.29], [124.03, 43.28], [123.96, 43.34], [123.9, 43.36], [123.88, 43.39], [123.88, 43.39], [123.85, 43.41], [123.86, 43.46], [123.86, 43.46], [123.8, 43.49], [123.75, 43.47], [123.75, 43.44], [123.71, 43.42], [123.7, 43.37], [123.7, 43.27], [123.66, 43.26], [123.68, 43.22], [123.65, 43.21], [123.67, 43.18], [123.64, 43.14], [123.63, 43.09], [123.58, 43.04], [123.57, 43], [123.54, 43.01], [123.47, 43.04], [123.43, 43.03], [123.32, 43], [123.26, 42.99], [123.18, 42.93], [123.19, 42.9], [123.17, 42.86], [123.23, 42.83], [123.12, 42.8], [123.06, 42.77], [122.98, 42.78], [122.95, 42.75], [122.93, 42.77], [122.89, 42.77], [122.88, 42.75], [122.88, 42.75], [122.85, 42.71], [122.85, 42.71], [122.79, 42.76], [122.74, 42.77], [122.73, 42.79], [122.65, 42.78], [122.62, 42.77], [122.58, 42.79], [122.58, 42.82], [122.56, 42.83], [122.44, 42.84], [122.35, 42.83], [122.37, 42.78], [122.44, 42.77], [122.46, 42.76], [122.4, 42.71], [122.4, 42.68], [122.34, 42.67], [122.32, 42.68], [122.26, 42.7], [122.2, 42.73], [122.2, 42.69], [122.16, 42.68], [122.07, 42.71], [122.06, 42.72], [122.02, 42.7], [121.94, 42.69], [121.94, 42.67], [121.92, 42.66], [121.92, 42.61], [121.89, 42.56], [121.84, 42.52], [121.83, 42.53], [121.82, 42.5], [121.8, 42.51], [121.75, 42.48], [121.7, 42.44], [121.67, 42.44], [121.6, 42.5], [121.61, 42.52], [121.57, 42.49], [121.51, 42.48], [121.48, 42.5], [121.43, 42.48], [121.39, 42.47], [121.3, 42.44], [121.31, 42.43], [121.29, 42.39], [121.22, 42.37], [121.18, 42.33], [121.13, 42.3], [121.12, 42.28], [121.09, 42.28], [121.07, 42.25], [121.03, 42.24], [120.99, 42.26], [120.93, 42.28], [120.88, 42.27], [120.88, 42.27], [120.88, 42.24], [120.83, 42.25], [120.82, 42.23], [120.79, 42.22], [120.75, 42.22], [120.72, 42.2], [120.62, 42.15], [120.58, 42.17], [120.57, 42.15], [120.47, 42.11], [120.49, 42.07], [120.45, 42.06], [120.46, 42.02], [120.4, 41.98], [120.37, 41.99], [120.31, 41.95], [120.32, 41.94], [120.27, 41.93], [120.26, 41.9], [120.29, 41.9], [120.29, 41.88], [120.25, 41.88], [120.22, 41.85], [120.19, 41.85], [120.18, 41.83], [120.13, 41.77], [120.14, 41.73], [120.1, 41.7], [120.04, 41.71], [120.02, 41.74], [120.05, 41.78], [120.04, 41.82], [120.02, 41.82], [119.99, 41.9], [119.95, 41.92], [119.95, 41.97], [119.92, 41.99], [119.92, 42.01], [119.9, 42.03], [119.88, 42.08], [119.85, 42.1], [119.84, 42.14], [119.85, 42.17], [119.84, 42.22], [119.74, 42.21], [119.68, 42.24], [119.62, 42.25], [119.61, 42.28], [119.56, 42.29], [119.56, 42.29], [119.54, 42.3], [119.57, 42.34], [119.57, 42.36], [119.54, 42.36], [119.5, 42.39], [119.48, 42.35], [119.43, 42.32], [119.35, 42.3], [119.28, 42.26], [119.27, 42.24], [119.24, 42.2], [119.28, 42.19], [119.29, 42.15], [119.31, 42.15], [119.31, 42.12], [119.35, 42.12], [119.38, 42.09], [119.38, 42.02], [119.32, 41.97], [119.32, 41.94], [119.34, 41.93], [119.32, 41.89], [119.33, 41.87], [119.31, 41.81], [119.29, 41.79], [119.32, 41.76], [119.32, 41.73], [119.3, 41.71], [119.31, 41.66], [119.34, 41.62], [119.42, 41.59], [119.42, 41.57], [119.36, 41.57], [119.36, 41.55], [119.41, 41.5], [119.4, 41.47], [119.38, 41.46], [119.38, 41.42], [119.31, 41.41], [119.33, 41.39], [119.3, 41.33], [119.24, 41.31], [119.25, 41.28], [119.21, 41.24], [119.2, 41.22], [119.17, 41.22], [119.19, 41.2], [119.13, 41.14], [119.08, 41.13], [119.08, 41.1], [119.04, 41.07], [118.96, 41.08], [118.94, 41.05], [118.95, 41.02], [119.01, 41.01], [119, 40.97], [118.98, 40.96], [118.98, 40.96], [118.92, 40.97], [118.9, 40.96], [118.87, 40.85], [118.85, 40.82], [118.88, 40.78], [118.91, 40.78], [118.9, 40.75], [118.95, 40.75], [118.96, 40.72], [119.01, 40.69], [119.03, 40.69], [119.05, 40.66], [119.12, 40.67], [119.17, 40.69], [119.18, 40.68], [119.14, 40.63], [119.16, 40.6], [119.18, 40.61], [119.23, 40.6], [119.22, 40.57], [119.26, 40.54], [119.3, 40.53], [119.43, 40.54], [119.48, 40.53], [119.5, 40.55], [119.56, 40.55], [119.57, 40.52], [119.55, 40.5], [119.6, 40.46], [119.59, 40.38], [119.6, 40.33], [119.65, 40.27], [119.64, 40.23], [119.64, 40.23], [119.67, 40.24], [119.72, 40.2], [119.75, 40.21], [119.76, 40.14], [119.74, 40.1], [119.77, 40.08], [119.78, 40.05], [119.78, 40.05], [119.79, 40.04], [119.79, 40.04], [119.82, 40.05], [119.82, 40.05], [119.85, 40.03], [119.85, 40], [119.85, 40], [119.85, 39.99], [119.92, 39.99], [119.94, 40.01], [119.95, 40.04], [120.09, 40.08], [120.13, 40.07], [120.16, 40.1], [120.27, 40.13], [120.37, 40.17], [120.45, 40.18], [120.49, 40.2], [120.52, 40.26], [120.52, 40.3], [120.54, 40.33], [120.6, 40.36], [120.6, 40.4], [120.62, 40.42], [120.62, 40.44], [120.62, 40.46], [120.67, 40.47], [120.69, 40.51], [120.72, 40.52], [120.73, 40.54], [120.82, 40.59], [120.84, 40.64], [120.83, 40.67], [120.86, 40.68], [120.94, 40.69], [120.98, 40.71], [121.03, 40.71], [121.03, 40.75], [120.99, 40.74], [120.98, 40.77], [120.99, 40.79], [120.97, 40.81], [121.01, 40.81], [121.01, 40.78], [121.09, 40.8], [121.08, 40.82], [121.1, 40.84], [121.13, 40.87], [121.18, 40.87], [121.24, 40.85], [121.29, 40.85], [121.44, 40.83], [121.44, 40.88], [121.5, 40.88], [121.53, 40.85], [121.55, 40.85], [121.55, 40.82], [121.58, 40.84], [121.63, 40.84], [121.68, 40.83], [121.73, 40.85], [121.74, 40.86], [121.78, 40.89], [121.82, 40.89], [121.84, 40.83], [121.88, 40.8], [121.93, 40.8], [121.94, 40.71], [121.95, 40.68], [122.03, 40.67], [122.07, 40.65], [122.12, 40.66], [122.15, 40.67], [122.13, 40.61], [122.15, 40.59], [122.25, 40.52], [122.23, 40.51], [122.27, 40.48], [122.22, 40.48], [122.24, 40.46], [122.25, 40.45], [122.23, 40.42], [122.19, 40.42], [122.2, 40.38], [122.15, 40.36], [122.14, 40.37], [122.11, 40.35], [122.14, 40.34], [122.11, 40.32], [122.08, 40.33], [122.04, 40.32], [122.04, 40.26], [122.03, 40.24], [121.94, 40.24], [121.95, 40.2], [121.98, 40.17], [122, 40.17], [122, 40.13], [121.96, 40.13], [121.91, 40.07], [121.82, 40.03], [121.8, 40], [121.78, 39.94], [121.76, 39.93], [121.7, 39.94], [121.63, 39.88], [121.57, 39.87], [121.54, 39.87], [121.53, 39.85], [121.47, 39.8], [121.49, 39.76], [121.46, 39.75], [121.5, 39.7], [121.48, 39.66], [121.45, 39.66], [121.45, 39.62], [121.33, 39.6], [121.3, 39.61], [121.26, 39.59], [121.23, 39.55], [121.22, 39.52], [121.27, 39.48], [121.29, 39.51], [121.3, 39.48], [121.25, 39.46], [121.27, 39.43], [121.25, 39.42], [121.25, 39.39], [121.27, 39.37], [121.31, 39.39], [121.32, 39.37], [121.35, 39.38], [121.43, 39.36], [121.44, 39.33], [121.47, 39.32], [121.47, 39.3], [121.51, 39.29], [121.52, 39.29], [121.56, 39.32], [121.62, 39.33], [121.72, 39.36], [121.71, 39.34], [121.72, 39.32], [121.67, 39.31], [121.67, 39.28], [121.62, 39.29], [121.59, 39.26], [121.63, 39.23], [121.59, 39.23], [121.59, 39.19], [121.6, 39.17], [121.64, 39.17], [121.68, 39.12], [121.63, 39.08], [121.61, 39.08], [121.64, 39.12], [121.59, 39.15], [121.56, 39.13], [121.6, 39.1], [121.58, 39.08], [121.51, 39.03], [121.43, 39.03], [121.37, 39.06], [121.32, 39.01], [121.34, 38.98], [121.28, 38.97], [121.2, 38.94], [121.18, 38.96], [121.13, 38.96], [121.09, 38.92], [121.09, 38.89], [121.13, 38.88], [121.11, 38.86], [121.13, 38.8], [121.11, 38.78], [121.14, 38.72], [121.2, 38.72], [121.26, 38.79], [121.28, 38.79], [121.29, 38.79], [121.32, 38.79], [121.36, 38.82], [121.4, 38.81], [121.51, 38.82], [121.56, 38.87], [121.62, 38.86], [121.68, 38.86], [121.71, 38.87], [121.72, 38.92], [121.66, 38.95], [121.62, 38.95], [121.66, 38.97], [121.67, 39.01], [121.74, 39], [121.76, 39.03], [121.79, 39.02], [121.8, 38.97], [121.86, 38.94], [121.92, 38.97], [121.91, 39], [121.85, 39.04], [121.89, 39.03], [121.93, 39.02], [121.91, 39.06], [121.92, 39.05], [121.96, 39.03], [122.01, 39.07], [122.06, 39.06], [122.07, 39.07], [122.05, 39.1], [122.09, 39.11], [122.13, 39.14], [122.17, 39.16], [122.12, 39.17], [122.12, 39.21], [122.16, 39.24], [122.24, 39.27], [122.27, 39.32], [122.31, 39.35], [122.37, 39.37], [122.41, 39.41], [122.46, 39.41], [122.47, 39.4], [122.51, 39.41], [122.53, 39.42], [122.58, 39.46], [122.64, 39.49], [122.65, 39.52], [122.68, 39.51], [122.81, 39.56], [122.85, 39.58], [122.86, 39.6], [122.94, 39.6], [122.97, 39.59], [122.98, 39.62], [123.02, 39.64], [123.01, 39.66], [123.1, 39.68], [123.15, 39.65], [123.17, 39.67], [123.21, 39.67], [123.22, 39.7], [123.25, 39.69], [123.29, 39.7], [123.27, 39.71], [123.27, 39.75], [123.35, 39.75], [123.39, 39.75], [123.39, 39.72], [123.48, 39.75], [123.52, 39.77], [123.53, 39.79]]], [[[122.64, 39.29], [122.59, 39.28], [122.54, 39.31], [122.51, 39.29], [122.58, 39.27], [122.68, 39.27], [122.67, 39.27], [122.66, 39.27], [122.66, 39.28], [122.64, 39.29], [122.64, 39.29]]], [[[122.32, 39.17], [122.35, 39.14], [122.37, 39.17], [122.4, 39.16], [122.38, 39.19], [122.39, 39.21], [122.34, 39.2], [122.32, 39.18], [122.32, 39.17], [122.32, 39.17], [122.32, 39.17]]], [[[122.69, 39.23], [122.7, 39.21], [122.75, 39.23], [122.74, 39.25], [122.64, 39.24], [122.63, 39.23], [122.69, 39.23], [122.69, 39.23], [122.69, 39.23]]], [[[122.74, 39.03], [122.7, 39.04], [122.73, 39.01], [122.76, 39.01], [122.74, 39.04], [122.74, 39.03]]], [[[123.02, 39.55], [122.96, 39.55], [122.95, 39.52], [123, 39.5], [123.04, 39.53], [123.02, 39.55]]], [[[122.5, 39.24], [122.5, 39.22], [122.55, 39.23], [122.5, 39.24]]], [[[120.79, 40.47], [120.83, 40.49], [120.83, 40.52], [120.81, 40.53], [120.77, 40.48], [120.79, 40.47]]], [[[123.09, 39.43], [123.09, 39.45], [123.05, 39.46], [123.09, 39.43]]], [[[123.16, 39.03], [123.21, 39.06], [123.2, 39.08], [123.15, 39.09], [123.14, 39.04], [123.16, 39.03]]], [[[123.72, 39.75], [123.76, 39.75], [123.72, 39.76], [123.72, 39.75]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `吉林省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[129.6, 42.42], [129.6, 42.42], [129.59, 42.45], [129.63, 42.46], [129.65, 42.43], [129.7, 42.43], [129.75, 42.47], [129.74, 42.5], [129.75, 42.55], [129.75, 42.58], [129.79, 42.62], [129.75, 42.65], [129.8, 42.68], [129.77, 42.71], [129.78, 42.76], [129.81, 42.8], [129.82, 42.85], [129.84, 42.87], [129.85, 42.92], [129.87, 42.92], [129.86, 42.95], [129.87, 42.97], [129.9, 42.97], [129.9, 43], [129.95, 43.01], [129.96, 42.98], [130, 42.98], [130.03, 42.97], [130.07, 42.97], [130.11, 42.99], [130.14, 42.98], [130.12, 42.95], [130.13, 42.93], [130.1, 42.92], [130.14, 42.9], [130.17, 42.91], [130.21, 42.9], [130.26, 42.91], [130.28, 42.89], [130.26, 42.86], [130.25, 42.8], [130.24, 42.74], [130.26, 42.71], [130.29, 42.7], [130.33, 42.65], [130.37, 42.63], [130.39, 42.6], [130.42, 42.62], [130.45, 42.61], [130.42, 42.57], [130.44, 42.55], [130.48, 42.57], [130.46, 42.59], [130.48, 42.63], [130.52, 42.62], [130.52, 42.59], [130.56, 42.5], [130.59, 42.49], [130.58, 42.44], [130.65, 42.43], [130.6, 42.45], [130.6, 42.49], [130.57, 42.51], [130.57, 42.56], [130.62, 42.57], [130.63, 42.6], [130.59, 42.67], [130.52, 42.7], [130.46, 42.69], [130.43, 42.71], [130.41, 42.73], [130.47, 42.77], [130.53, 42.79], [130.56, 42.82], [130.6, 42.82], [130.67, 42.85], [130.71, 42.85], [130.72, 42.83], [130.75, 42.85], [130.78, 42.84], [130.8, 42.88], [130.85, 42.88], [130.89, 42.85], [130.91, 42.87], [130.95, 42.88], [130.98, 42.86], [131.04, 42.86], [131.02, 42.92], [131.03, 42.93], [131.11, 42.92], [131.15, 42.94], [131.15, 42.97], [131.12, 42.98], [131.12, 43.01], [131.1, 43.02], [131.12, 43.07], [131.17, 43.07], [131.17, 43.11], [131.21, 43.13], [131.22, 43.19], [131.2, 43.2], [131.21, 43.24], [131.26, 43.27], [131.27, 43.3], [131.28, 43.37], [131.31, 43.39], [131.3, 43.44], [131.31, 43.46], [131.32, 43.5], [131.3, 43.5], [131.29, 43.47], [131.23, 43.48], [131.2, 43.44], [131.18, 43.44], [131.14, 43.43], [131.03, 43.51], [130.96, 43.49], [130.91, 43.43], [130.86, 43.44], [130.84, 43.45], [130.82, 43.5], [130.78, 43.52], [130.73, 43.56], [130.67, 43.57], [130.67, 43.58], [130.62, 43.59], [130.63, 43.62], [130.57, 43.63], [130.57, 43.63], [130.5, 43.64], [130.49, 43.66], [130.44, 43.65], [130.41, 43.65], [130.39, 43.7], [130.42, 43.75], [130.38, 43.78], [130.38, 43.82], [130.36, 43.84], [130.39, 43.85], [130.37, 43.89], [130.38, 43.91], [130.34, 43.96], [130.36, 43.99], [130.37, 44.04], [130.32, 44.04], [130.31, 44], [130.27, 43.98], [130.26, 43.95], [130.21, 43.95], [130.15, 43.92], [130.14, 43.88], [130.12, 43.88], [130.11, 43.85], [130.08, 43.84], [130.03, 43.85], [130.01, 43.89], [130.02, 43.92], [130.02, 43.96], [129.98, 44.02], [129.95, 44.03], [129.91, 44.02], [129.88, 44], [129.87, 44.01], [129.8, 43.96], [129.78, 43.89], [129.74, 43.9], [129.74, 43.88], [129.7, 43.88], [129.65, 43.87], [129.53, 43.87], [129.47, 43.87], [129.45, 43.85], [129.42, 43.84], [129.41, 43.82], [129.35, 43.8], [129.31, 43.81], [129.29, 43.8], [129.25, 43.82], [129.21, 43.78], [129.23, 43.71], [129.21, 43.7], [129.22, 43.65], [129.23, 43.64], [129.23, 43.59], [129.17, 43.56], [129.15, 43.57], [129.09, 43.55], [129.04, 43.54], [129.01, 43.52], [128.96, 43.54], [128.95, 43.55], [128.88, 43.54], [128.83, 43.59], [128.82, 43.64], [128.79, 43.69], [128.77, 43.73], [128.73, 43.74], [128.76, 43.76], [128.74, 43.81], [128.72, 43.82], [128.76, 43.86], [128.73, 43.89], [128.7, 43.9], [128.64, 43.89], [128.64, 43.95], [128.61, 43.96], [128.58, 43.99], [128.57, 44.05], [128.53, 44.11], [128.47, 44.16], [128.45, 44.2], [128.47, 44.25], [128.45, 44.26], [128.47, 44.32], [128.45, 44.34], [128.48, 44.35], [128.48, 44.38], [128.46, 44.41], [128.46, 44.43], [128.43, 44.47], [128.4, 44.48], [128.37, 44.51], [128.3, 44.48], [128.29, 44.47], [128.23, 44.45], [128.21, 44.43], [128.17, 44.35], [128.14, 44.36], [128.09, 44.35], [128.07, 44.37], [128.05, 44.35], [128.07, 44.31], [128.1, 44.29], [128.06, 44.25], [128.1, 44.23], [128.09, 44.18], [128.06, 44.17], [128.09, 44.16], [128.09, 44.13], [128.04, 44.1], [127.95, 44.09], [127.91, 44.06], [127.86, 44.06], [127.85, 44.08], [127.81, 44.09], [127.78, 44.07], [127.73, 44.1], [127.74, 44.11], [127.71, 44.2], [127.68, 44.17], [127.64, 44.19], [127.63, 44.19], [127.59, 44.23], [127.62, 44.28], [127.58, 44.31], [127.49, 44.41], [127.51, 44.44], [127.46, 44.48], [127.47, 44.52], [127.49, 44.53], [127.54, 44.52], [127.57, 44.55], [127.56, 44.58], [127.39, 44.63], [127.28, 44.64], [127.26, 44.61], [127.21, 44.62], [127.23, 44.64], [127.18, 44.64], [127.14, 44.61], [127.09, 44.62], [127.09, 44.59], [127.05, 44.57], [127.04, 44.59], [127.04, 44.65], [127.03, 44.67], [127.04, 44.71], [127, 44.76], [126.98, 44.82], [127, 44.87], [127.02, 44.9], [127.07, 44.91], [127.09, 44.95], [127.05, 45], [127.02, 45.02], [126.98, 45.07], [126.97, 45.07], [126.96, 45.13], [126.86, 45.15], [126.79, 45.14], [126.79, 45.16], [126.73, 45.19], [126.69, 45.19], [126.64, 45.21], [126.64, 45.23], [126.57, 45.25], [126.54, 45.24], [126.52, 45.25], [126.4, 45.22], [126.36, 45.19], [126.29, 45.18], [126.29, 45.16], [126.24, 45.14], [126.23, 45.15], [126.17, 45.13], [126.14, 45.15], [126.09, 45.15], [126.05, 45.17], [126, 45.16], [125.99, 45.19], [125.96, 45.2], [125.92, 45.2], [125.85, 45.24], [125.82, 45.24], [125.82, 45.26], [125.76, 45.29], [125.73, 45.34], [125.7, 45.35], [125.71, 45.39], [125.71, 45.48], [125.69, 45.51], [125.66, 45.51], [125.62, 45.52], [125.58, 45.49], [125.5, 45.47], [125.48, 45.49], [125.42, 45.49], [125.43, 45.46], [125.4, 45.42], [125.36, 45.39], [125.32, 45.42], [125.3, 45.4], [125.25, 45.42], [125.19, 45.4], [125.14, 45.41], [125.1, 45.38], [125.07, 45.4], [125.09, 45.42], [125.05, 45.43], [125.03, 45.49], [124.96, 45.5], [124.94, 45.53], [124.91, 45.54], [124.88, 45.5], [124.89, 45.44], [124.84, 45.46], [124.79, 45.44], [124.78, 45.47], [124.73, 45.44], [124.69, 45.45], [124.63, 45.44], [124.58, 45.45], [124.58, 45.42], [124.54, 45.41], [124.51, 45.42], [124.48, 45.46], [124.4, 45.44], [124.37, 45.46], [124.35, 45.5], [124.37, 45.51], [124.35, 45.55], [124.29, 45.54], [124.26, 45.56], [124.27, 45.58], [124.24, 45.59], [124.23, 45.63], [124.16, 45.62], [124.13, 45.64], [124.15, 45.67], [124.12, 45.67], [124.14, 45.69], [124.1, 45.7], [124.1, 45.72], [124.05, 45.75], [124.01, 45.75], [124, 45.77], [124.06, 45.8], [124.04, 45.84], [124.07, 45.84], [124.06, 45.89], [124, 45.91], [123.97, 45.94], [123.97, 45.97], [124.01, 45.98], [123.99, 46.01], [124.04, 46.02], [124.03, 46.05], [124.01, 46.06], [124.02, 46.09], [123.99, 46.1], [124.02, 46.12], [123.99, 46.14], [124, 46.17], [123.97, 46.17], [123.96, 46.21], [123.98, 46.23], [123.95, 46.26], [123.96, 46.29], [123.94, 46.29], [123.92, 46.26], [123.9, 46.3], [123.85, 46.3], [123.78, 46.26], [123.73, 46.26], [123.67, 46.26], [123.6, 46.25], [123.57, 46.22], [123.57, 46.22], [123.5, 46.26], [123.45, 46.23], [123.43, 46.24], [123.36, 46.23], [123.36, 46.23], [123.32, 46.25], [123.29, 46.25], [123.25, 46.27], [123.18, 46.25], [123.13, 46.21], [123.13, 46.17], [123.1, 46.17], [123.11, 46.13], [123.07, 46.12], [123.05, 46.1], [122.79, 46.07], [122.83, 45.91], [122.8, 45.86], [122.77, 45.86], [122.75, 45.83], [122.79, 45.77], [122.75, 45.74], [122.74, 45.71], [122.67, 45.7], [122.65, 45.73], [122.64, 45.77], [122.6, 45.78], [122.56, 45.82], [122.52, 45.79], [122.5, 45.79], [122.5, 45.86], [122.45, 45.92], [122.36, 45.92], [122.37, 45.86], [122.34, 45.86], [122.3, 45.81], [122.25, 45.8], [122.24, 45.83], [122.2, 45.86], [122.09, 45.88], [122.09, 45.91], [122.04, 45.96], [121.93, 45.99], [121.92, 46], [121.86, 46], [121.84, 46.02], [121.82, 46.02], [121.76, 46], [121.81, 45.96], [121.82, 45.92], [121.81, 45.9], [121.82, 45.88], [121.77, 45.84], [121.77, 45.83], [121.77, 45.83], [121.75, 45.79], [121.7, 45.76], [121.66, 45.77], [121.64, 45.75], [121.67, 45.73], [121.71, 45.7], [121.81, 45.69], [121.81, 45.7], [121.87, 45.72], [121.93, 45.71], [121.97, 45.69], [122, 45.62], [122, 45.6], [121.97, 45.6], [121.99, 45.55], [122, 45.51], [122.06, 45.47], [122.17, 45.44], [122.18, 45.41], [122.15, 45.37], [122.15, 45.3], [122.24, 45.28], [122.23, 45.21], [122.19, 45.18], [122.14, 45.18], [122.11, 45.14], [122.12, 45.07], [122.1, 45.02], [122.07, 45.01], [122.09, 44.95], [122.08, 44.91], [122.05, 44.91], [122.1, 44.82], [122.1, 44.78], [122.17, 44.77], [122.14, 44.75], [122.11, 44.77], [122.1, 44.74], [122.15, 44.74], [122.16, 44.73], [122.12, 44.7], [122.1, 44.67], [122.11, 44.62], [122.13, 44.58], [122.2, 44.56], [122.22, 44.53], [122.23, 44.48], [122.29, 44.48], [122.29, 44.41], [122.29, 44.31], [122.27, 44.26], [122.32, 44.23], [122.48, 44.24], [122.52, 44.25], [122.64, 44.28], [122.68, 44.29], [122.7, 44.32], [122.76, 44.37], [122.86, 44.4], [123.03, 44.49], [123.07, 44.51], [123.12, 44.51], [123.14, 44.49], [123.13, 44.46], [123.14, 44.43], [123.11, 44.4], [123.13, 44.37], [123.2, 44.34], [123.28, 44.25], [123.29, 44.21], [123.32, 44.18], [123.39, 44.16], [123.36, 44.13], [123.35, 44.09], [123.33, 44.08], [123.33, 44.03], [123.37, 44.01], [123.4, 43.98], [123.37, 43.97], [123.4, 43.95], [123.47, 43.85], [123.46, 43.82], [123.5, 43.77], [123.48, 43.74], [123.52, 43.71], [123.52, 43.68], [123.54, 43.63], [123.51, 43.62], [123.51, 43.59], [123.42, 43.6], [123.43, 43.58], [123.46, 43.57], [123.45, 43.55], [123.45, 43.55], [123.36, 43.57], [123.3, 43.55], [123.33, 43.52], [123.32, 43.49], [123.36, 43.48], [123.38, 43.47], [123.42, 43.41], [123.44, 43.44], [123.49, 43.45], [123.52, 43.4], [123.54, 43.42], [123.61, 43.37], [123.7, 43.37], [123.71, 43.42], [123.75, 43.44], [123.75, 43.47], [123.8, 43.49], [123.86, 43.46], [123.86, 43.46], [123.85, 43.41], [123.88, 43.39], [123.88, 43.39], [123.9, 43.36], [123.96, 43.34], [124.03, 43.28], [124.1, 43.29], [124.12, 43.28], [124.11, 43.25], [124.17, 43.24], [124.22, 43.26], [124.23, 43.24], [124.28, 43.23], [124.29, 43.21], [124.27, 43.18], [124.37, 43.12], [124.43, 43.08], [124.33, 43], [124.37, 42.97], [124.42, 42.98], [124.44, 42.96], [124.43, 42.93], [124.38, 42.91], [124.37, 42.88], [124.44, 42.88], [124.47, 42.85], [124.59, 42.91], [124.61, 42.94], [124.63, 42.95], [124.64, 42.97], [124.66, 42.97], [124.68, 43], [124.69, 43.05], [124.72, 43.07], [124.76, 43.07], [124.79, 43.12], [124.88, 43.13], [124.89, 43.07], [124.84, 43.03], [124.87, 42.99], [124.87, 42.96], [124.85, 42.88], [124.86, 42.82], [124.87, 42.79], [124.9, 42.79], [124.93, 42.82], [124.98, 42.8], [125, 42.75], [124.97, 42.72], [124.99, 42.68], [125.01, 42.67], [125.01, 42.63], [125.04, 42.62], [125.1, 42.62], [125.08, 42.59], [125.09, 42.57], [125.07, 42.53], [125.09, 42.52], [125.07, 42.5], [125.11, 42.49], [125.15, 42.46], [125.14, 42.45], [125.19, 42.43], [125.19, 42.38], [125.2, 42.37], [125.17, 42.35], [125.18, 42.31], [125.22, 42.3], [125.26, 42.31], [125.3, 42.29], [125.28, 42.27], [125.28, 42.23], [125.31, 42.22], [125.28, 42.18], [125.31, 42.2], [125.31, 42.15], [125.36, 42.15], [125.37, 42.18], [125.41, 42.16], [125.46, 42.16], [125.46, 42.16], [125.49, 42.14], [125.45, 42.1], [125.41, 42.1], [125.42, 42.06], [125.36, 42.02], [125.37, 42], [125.3, 41.97], [125.29, 41.96], [125.35, 41.93], [125.31, 41.92], [125.29, 41.82], [125.32, 41.78], [125.32, 41.78], [125.32, 41.77], [125.32, 41.77], [125.34, 41.77], [125.34, 41.77], [125.33, 41.71], [125.32, 41.68], [125.34, 41.67], [125.41, 41.69], [125.45, 41.68], [125.46, 41.64], [125.45, 41.6], [125.48, 41.54], [125.51, 41.53], [125.49, 41.51], [125.53, 41.48], [125.53, 41.43], [125.55, 41.4], [125.58, 41.4], [125.59, 41.36], [125.61, 41.37], [125.64, 41.34], [125.62, 41.32], [125.64, 41.3], [125.65, 41.26], [125.69, 41.27], [125.7, 41.24], [125.75, 41.25], [125.76, 41.23], [125.74, 41.18], [125.79, 41.17], [125.76, 41.13], [125.73, 41.13], [125.71, 41.1], [125.74, 41.09], [125.73, 41.06], [125.68, 41.02], [125.67, 40.97], [125.65, 40.97], [125.64, 40.94], [125.59, 40.93], [125.58, 40.89], [125.65, 40.92], [125.69, 40.9], [125.71, 40.87], [125.78, 40.9], [125.82, 40.87], [125.86, 40.89], [125.88, 40.91], [125.92, 40.88], [125.96, 40.88], [126.01, 40.94], [126.04, 40.93], [126.05, 40.96], [126.08, 40.98], [126.07, 41], [126.11, 41.01], [126.1, 41.04], [126.13, 41.06], [126.12, 41.09], [126.17, 41.09], [126.19, 41.11], [126.19, 41.11], [126.3, 41.17], [126.33, 41.24], [126.35, 41.24], [126.37, 41.29], [126.44, 41.35], [126.5, 41.37], [126.52, 41.35], [126.54, 41.37], [126.5, 41.41], [126.56, 41.55], [126.58, 41.56], [126.56, 41.61], [126.59, 41.62], [126.61, 41.67], [126.64, 41.66], [126.69, 41.67], [126.72, 41.71], [126.69, 41.73], [126.69, 41.75], [126.72, 41.75], [126.8, 41.7], [126.81, 41.75], [126.85, 41.73], [126.86, 41.76], [126.89, 41.79], [126.93, 41.81], [126.95, 41.8], [126.94, 41.77], [126.98, 41.78], [127.01, 41.75], [127.05, 41.74], [127.06, 41.7], [127.04, 41.68], [127.1, 41.65], [127.09, 41.63], [127.13, 41.62], [127.14, 41.6], [127.18, 41.6], [127.13, 41.57], [127.12, 41.54], [127.16, 41.54], [127.19, 41.53], [127.24, 41.52], [127.29, 41.5], [127.25, 41.49], [127.3, 41.49], [127.36, 41.47], [127.36, 41.48], [127.41, 41.48], [127.42, 41.46], [127.46, 41.46], [127.47, 41.48], [127.53, 41.47], [127.55, 41.48], [127.56, 41.43], [127.62, 41.43], [127.64, 41.41], [127.68, 41.42], [127.78, 41.43], [127.85, 41.42], [127.87, 41.4], [127.88, 41.45], [127.91, 41.43], [127.93, 41.44], [127.97, 41.44], [127.99, 41.42], [128, 41.44], [128.04, 41.39], [128.11, 41.39], [128.09, 41.37], [128.11, 41.36], [128.17, 41.4], [128.2, 41.41], [128.24, 41.48], [128.24, 41.5], [128.3, 41.54], [128.32, 41.58], [128.3, 41.63], [128.25, 41.68], [128.21, 41.69], [128.16, 41.72], [128.15, 41.78], [128.11, 41.79], [128.1, 41.84], [128.12, 41.9], [128.11, 41.95], [128.03, 42], [128.09, 42.02], [128.29, 42.03], [128.41, 42.02], [128.47, 42.02], [128.5, 42], [128.6, 42.01], [128.61, 42.03], [128.64, 42.04], [128.66, 42.02], [128.7, 42.02], [128.74, 42.05], [128.78, 42.03], [128.8, 42.04], [128.9, 42.02], [128.95, 42.03], [128.95, 42.08], [128.97, 42.1], [129.01, 42.09], [129.04, 42.11], [129.05, 42.14], [129.11, 42.14], [129.17, 42.19], [129.22, 42.21], [129.21, 42.24], [129.18, 42.24], [129.18, 42.26], [129.22, 42.27], [129.23, 42.28], [129.21, 42.29], [129.26, 42.34], [129.23, 42.36], [129.24, 42.38], [129.33, 42.39], [129.31, 42.4], [129.33, 42.43], [129.36, 42.43], [129.34, 42.44], [129.37, 42.46], [129.37, 42.43], [129.39, 42.43], [129.4, 42.45], [129.45, 42.44], [129.5, 42.41], [129.55, 42.36], [129.58, 42.38], [129.57, 42.4], [129.6, 42.42]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `黑龙江省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[123.57, 46.22], [123.6, 46.25], [123.67, 46.26], [123.73, 46.26], [123.78, 46.26], [123.85, 46.3], [123.9, 46.3], [123.92, 46.26], [123.94, 46.29], [123.96, 46.29], [123.95, 46.26], [123.98, 46.23], [123.96, 46.21], [123.97, 46.17], [124, 46.17], [123.99, 46.14], [124.02, 46.12], [123.99, 46.1], [124.02, 46.09], [124.01, 46.06], [124.03, 46.05], [124.04, 46.02], [123.99, 46.01], [124.01, 45.98], [123.97, 45.97], [123.97, 45.94], [124, 45.91], [124.06, 45.89], [124.07, 45.84], [124.04, 45.84], [124.06, 45.8], [124, 45.77], [124.01, 45.75], [124.05, 45.75], [124.1, 45.72], [124.1, 45.7], [124.14, 45.69], [124.12, 45.67], [124.15, 45.67], [124.13, 45.64], [124.16, 45.62], [124.23, 45.63], [124.24, 45.59], [124.27, 45.58], [124.26, 45.56], [124.29, 45.54], [124.35, 45.55], [124.37, 45.51], [124.35, 45.5], [124.37, 45.46], [124.4, 45.44], [124.48, 45.46], [124.51, 45.42], [124.54, 45.41], [124.58, 45.42], [124.58, 45.45], [124.63, 45.44], [124.69, 45.45], [124.73, 45.44], [124.78, 45.47], [124.79, 45.44], [124.84, 45.46], [124.89, 45.44], [124.88, 45.5], [124.91, 45.54], [124.94, 45.53], [124.96, 45.5], [125.03, 45.49], [125.05, 45.43], [125.09, 45.42], [125.07, 45.4], [125.1, 45.38], [125.14, 45.41], [125.19, 45.4], [125.25, 45.42], [125.3, 45.4], [125.32, 45.42], [125.36, 45.39], [125.4, 45.42], [125.43, 45.46], [125.42, 45.49], [125.48, 45.49], [125.5, 45.47], [125.58, 45.49], [125.62, 45.52], [125.66, 45.51], [125.69, 45.51], [125.71, 45.48], [125.71, 45.39], [125.7, 45.35], [125.73, 45.34], [125.76, 45.29], [125.82, 45.26], [125.82, 45.24], [125.85, 45.24], [125.92, 45.2], [125.96, 45.2], [125.99, 45.19], [126, 45.16], [126.05, 45.17], [126.09, 45.15], [126.14, 45.15], [126.17, 45.13], [126.23, 45.15], [126.24, 45.14], [126.29, 45.16], [126.29, 45.18], [126.36, 45.19], [126.4, 45.22], [126.52, 45.25], [126.54, 45.24], [126.57, 45.25], [126.64, 45.23], [126.64, 45.21], [126.69, 45.19], [126.73, 45.19], [126.79, 45.16], [126.79, 45.14], [126.86, 45.15], [126.96, 45.13], [126.97, 45.07], [126.98, 45.07], [127.02, 45.02], [127.05, 45], [127.09, 44.95], [127.07, 44.91], [127.02, 44.9], [127, 44.87], [126.98, 44.82], [127, 44.76], [127.04, 44.71], [127.03, 44.67], [127.04, 44.65], [127.04, 44.59], [127.05, 44.57], [127.09, 44.59], [127.09, 44.62], [127.14, 44.61], [127.18, 44.64], [127.23, 44.64], [127.21, 44.62], [127.26, 44.61], [127.28, 44.64], [127.39, 44.63], [127.56, 44.58], [127.57, 44.55], [127.54, 44.52], [127.49, 44.53], [127.47, 44.52], [127.46, 44.48], [127.51, 44.44], [127.49, 44.41], [127.58, 44.31], [127.62, 44.28], [127.59, 44.23], [127.63, 44.19], [127.64, 44.19], [127.68, 44.17], [127.71, 44.2], [127.74, 44.11], [127.73, 44.1], [127.78, 44.07], [127.81, 44.09], [127.85, 44.08], [127.86, 44.06], [127.91, 44.06], [127.95, 44.09], [128.04, 44.1], [128.09, 44.13], [128.09, 44.16], [128.06, 44.17], [128.09, 44.18], [128.1, 44.23], [128.06, 44.25], [128.1, 44.29], [128.07, 44.31], [128.05, 44.35], [128.07, 44.37], [128.09, 44.35], [128.14, 44.36], [128.17, 44.35], [128.21, 44.43], [128.23, 44.45], [128.29, 44.47], [128.3, 44.48], [128.37, 44.51], [128.4, 44.48], [128.43, 44.47], [128.46, 44.43], [128.46, 44.41], [128.48, 44.38], [128.48, 44.35], [128.45, 44.34], [128.47, 44.32], [128.45, 44.26], [128.47, 44.25], [128.45, 44.2], [128.47, 44.16], [128.53, 44.11], [128.57, 44.05], [128.58, 43.99], [128.61, 43.96], [128.64, 43.95], [128.64, 43.89], [128.7, 43.9], [128.73, 43.89], [128.76, 43.86], [128.72, 43.82], [128.74, 43.81], [128.76, 43.76], [128.73, 43.74], [128.77, 43.73], [128.79, 43.69], [128.82, 43.64], [128.83, 43.59], [128.88, 43.54], [128.95, 43.55], [128.96, 43.54], [129.01, 43.52], [129.04, 43.54], [129.09, 43.55], [129.15, 43.57], [129.17, 43.56], [129.23, 43.59], [129.23, 43.64], [129.22, 43.65], [129.21, 43.7], [129.23, 43.71], [129.21, 43.78], [129.25, 43.82], [129.29, 43.8], [129.31, 43.81], [129.35, 43.8], [129.41, 43.82], [129.42, 43.84], [129.45, 43.85], [129.47, 43.87], [129.53, 43.87], [129.65, 43.87], [129.7, 43.88], [129.74, 43.88], [129.74, 43.9], [129.78, 43.89], [129.8, 43.96], [129.87, 44.01], [129.88, 44], [129.91, 44.02], [129.95, 44.03], [129.98, 44.02], [130.02, 43.96], [130.02, 43.92], [130.01, 43.89], [130.03, 43.85], [130.08, 43.84], [130.11, 43.85], [130.12, 43.88], [130.14, 43.88], [130.15, 43.92], [130.21, 43.95], [130.26, 43.95], [130.27, 43.98], [130.31, 44], [130.32, 44.04], [130.37, 44.04], [130.36, 43.99], [130.34, 43.96], [130.38, 43.91], [130.37, 43.89], [130.39, 43.85], [130.36, 43.84], [130.38, 43.82], [130.38, 43.78], [130.42, 43.75], [130.39, 43.7], [130.41, 43.65], [130.44, 43.65], [130.49, 43.66], [130.5, 43.64], [130.57, 43.63], [130.57, 43.63], [130.63, 43.62], [130.62, 43.59], [130.67, 43.58], [130.67, 43.57], [130.73, 43.56], [130.78, 43.52], [130.82, 43.5], [130.84, 43.45], [130.86, 43.44], [130.91, 43.43], [130.96, 43.49], [131.03, 43.51], [131.14, 43.43], [131.18, 43.44], [131.2, 43.44], [131.23, 43.48], [131.29, 43.47], [131.3, 43.5], [131.28, 43.5], [131.2, 43.53], [131.22, 43.59], [131.22, 43.61], [131.24, 43.67], [131.22, 43.68], [131.22, 43.73], [131.23, 43.74], [131.21, 43.8], [131.22, 43.84], [131.25, 43.89], [131.26, 43.95], [131.25, 43.96], [131.27, 44.03], [131.28, 44.04], [131.29, 44.04], [131.29, 44.04], [131.31, 44.05], [131.11, 44.71], [131.09, 44.72], [131.09, 44.75], [131.07, 44.76], [131.06, 44.79], [131.02, 44.79], [131.02, 44.81], [130.97, 44.82], [130.97, 44.85], [131.08, 44.88], [131.1, 44.9], [131.09, 44.92], [131.16, 44.95], [131.2, 44.93], [131.21, 44.91], [131.26, 44.93], [131.27, 44.92], [131.31, 44.95], [131.31, 44.97], [131.36, 44.99], [131.38, 44.98], [131.41, 44.99], [131.46, 44.96], [131.5, 44.98], [131.48, 45], [131.53, 45.01], [131.57, 45.05], [131.63, 45.08], [131.7, 45.13], [131.69, 45.15], [131.65, 45.16], [131.68, 45.22], [131.72, 45.23], [131.76, 45.21], [131.79, 45.21], [131.79, 45.25], [131.83, 45.29], [131.83, 45.31], [131.89, 45.34], [131.92, 45.34], [131.93, 45.29], [131.98, 45.28], [132, 45.25], [132.17, 45.22], [132.39, 45.16], [132.76, 45.08], [132.87, 45.06], [132.92, 45.03], [132.95, 45.02], [132.99, 45.04], [133.04, 45.05], [133.07, 45.1], [133.09, 45.1], [133.11, 45.12], [133.14, 45.13], [133.13, 45.21], [133.1, 45.25], [133.11, 45.27], [133.1, 45.28], [133.13, 45.34], [133.12, 45.35], [133.14, 45.37], [133.14, 45.43], [133.16, 45.44], [133.17, 45.47], [133.2, 45.52], [133.25, 45.52], [133.33, 45.56], [133.34, 45.55], [133.39, 45.58], [133.42, 45.58], [133.41, 45.62], [133.47, 45.63], [133.45, 45.65], [133.49, 45.66], [133.48, 45.69], [133.45, 45.71], [133.45, 45.73], [133.49, 45.74], [133.47, 45.78], [133.51, 45.79], [133.47, 45.8], [133.47, 45.83], [133.49, 45.84], [133.49, 45.87], [133.51, 45.89], [133.55, 45.89], [133.58, 45.87], [133.62, 45.9], [133.61, 45.94], [133.68, 45.94], [133.68, 45.99], [133.74, 46.05], [133.75, 46.08], [133.69, 46.13], [133.71, 46.16], [133.76, 46.17], [133.79, 46.19], [133.81, 46.23], [133.85, 46.2], [133.88, 46.23], [133.87, 46.25], [133.91, 46.25], [133.92, 46.28], [133.91, 46.31], [133.92, 46.33], [133.87, 46.34], [133.88, 46.36], [133.94, 46.38], [133.95, 46.4], [133.9, 46.45], [133.85, 46.45], [133.85, 46.48], [133.89, 46.53], [133.92, 46.6], [134.01, 46.64], [134.03, 46.71], [134.03, 46.76], [134.05, 46.78], [134.03, 46.81], [134.04, 46.85], [134.04, 46.89], [134.08, 46.94], [134.06, 46.98], [134.1, 47.01], [134.12, 47.06], [134.14, 47.09], [134.22, 47.11], [134.23, 47.13], [134.23, 47.18], [134.21, 47.21], [134.16, 47.25], [134.18, 47.33], [134.2, 47.35], [134.26, 47.37], [134.27, 47.39], [134.31, 47.43], [134.34, 47.44], [134.49, 47.45], [134.52, 47.47], [134.57, 47.48], [134.58, 47.52], [134.63, 47.55], [134.68, 47.59], [134.69, 47.64], [134.78, 47.72], [134.77, 47.76], [134.68, 47.82], [134.67, 47.86], [134.68, 47.88], [134.66, 47.9], [134.61, 47.91], [134.6, 47.95], [134.55, 47.98], [134.55, 48.03], [134.63, 48.1], [134.67, 48.17], [134.68, 48.26], [134.77, 48.29], [134.86, 48.33], [135.01, 48.37], [135.09, 48.4], [135.1, 48.44], [135.07, 48.46], [135.04, 48.44], [135, 48.44], [134.93, 48.45], [134.89, 48.44], [134.85, 48.39], [134.82, 48.38], [134.76, 48.37], [134.7, 48.41], [134.64, 48.41], [134.58, 48.41], [134.5, 48.42], [134.44, 48.41], [134.37, 48.38], [134.2, 48.38], [134.15, 48.35], [134.12, 48.33], [134.07, 48.34], [134.03, 48.33], [134, 48.3], [133.94, 48.3], [133.88, 48.28], [133.82, 48.28], [133.79, 48.26], [133.74, 48.25], [133.69, 48.19], [133.67, 48.18], [133.6, 48.19], [133.57, 48.18], [133.55, 48.12], [133.45, 48.11], [133.41, 48.12], [133.3, 48.1], [133.24, 48.13], [133.18, 48.14], [133.13, 48.13], [133.05, 48.11], [133.03, 48.09], [133.02, 48.05], [132.99, 48.04], [132.88, 48], [132.82, 47.94], [132.77, 47.94], [132.72, 47.96], [132.69, 47.96], [132.66, 47.94], [132.66, 47.92], [132.69, 47.89], [132.66, 47.85], [132.62, 47.83], [132.6, 47.79], [132.6, 47.74], [132.56, 47.72], [132.47, 47.73], [132.37, 47.77], [132.33, 47.76], [132.29, 47.74], [132.27, 47.72], [132.24, 47.71], [132.2, 47.71], [132.16, 47.71], [132.09, 47.7], [132, 47.71], [131.98, 47.67], [131.9, 47.69], [131.83, 47.68], [131.74, 47.71], [131.69, 47.71], [131.64, 47.66], [131.59, 47.66], [131.57, 47.68], [131.56, 47.72], [131.54, 47.74], [131.46, 47.75], [131.36, 47.73], [131.27, 47.74], [131.24, 47.73], [131.18, 47.7], [131.12, 47.69], [131.03, 47.69], [130.98, 47.71], [130.97, 47.73], [130.96, 47.83], [130.89, 47.93], [130.87, 47.94], [130.77, 48], [130.74, 48.03], [130.7, 48.04], [130.67, 48.11], [130.67, 48.13], [130.77, 48.19], [130.77, 48.23], [130.79, 48.26], [130.82, 48.27], [130.85, 48.3], [130.82, 48.34], [130.79, 48.36], [130.75, 48.4], [130.75, 48.45], [130.78, 48.48], [130.77, 48.51], [130.71, 48.51], [130.65, 48.48], [130.62, 48.5], [130.62, 48.58], [130.61, 48.59], [130.54, 48.61], [130.54, 48.64], [130.58, 48.69], [130.62, 48.78], [130.69, 48.85], [130.68, 48.88], [130.61, 48.88], [130.56, 48.86], [130.5, 48.87], [130.47, 48.91], [130.41, 48.91], [130.28, 48.87], [130.24, 48.87], [130.22, 48.89], [130.11, 48.96], [130.06, 48.98], [130.02, 49.02], [129.94, 49.04], [129.92, 49.06], [129.93, 49.08], [129.91, 49.11], [129.87, 49.11], [129.86, 49.13], [129.86, 49.16], [129.85, 49.18], [129.78, 49.18], [129.75, 49.21], [129.76, 49.26], [129.73, 49.29], [129.7, 49.3], [129.6, 49.28], [129.56, 49.3], [129.55, 49.4], [129.52, 49.42], [129.45, 49.44], [129.39, 49.43], [129.37, 49.41], [129.38, 49.37], [129.36, 49.36], [129.32, 49.36], [129.27, 49.4], [129.22, 49.4], [129.18, 49.39], [129.14, 49.36], [129.08, 49.36], [129.06, 49.37], [129.01, 49.46], [128.93, 49.47], [128.87, 49.49], [128.79, 49.47], [128.76, 49.48], [128.76, 49.52], [128.81, 49.56], [128.8, 49.58], [128.74, 49.6], [128.72, 49.56], [128.66, 49.58], [128.62, 49.59], [128.54, 49.6], [128.5, 49.59], [128.39, 49.59], [128.34, 49.54], [128.29, 49.57], [128.24, 49.56], [128.19, 49.54], [128.12, 49.55], [128.07, 49.56], [128, 49.59], [127.95, 49.6], [127.9, 49.58], [127.82, 49.59], [127.78, 49.63], [127.71, 49.67], [127.68, 49.7], [127.67, 49.76], [127.65, 49.78], [127.58, 49.79], [127.53, 49.83], [127.53, 49.86], [127.55, 49.93], [127.54, 49.94], [127.5, 49.99], [127.5, 50.06], [127.59, 50.14], [127.61, 50.18], [127.6, 50.24], [127.45, 50.27], [127.37, 50.3], [127.33, 50.34], [127.37, 50.4], [127.36, 50.44], [127.31, 50.45], [127.29, 50.47], [127.32, 50.53], [127.36, 50.55], [127.37, 50.58], [127.29, 50.66], [127.29, 50.7], [127.31, 50.73], [127.3, 50.76], [127.24, 50.78], [127.14, 50.91], [127.11, 50.94], [127.05, 50.96], [126.99, 51.03], [126.92, 51.06], [126.92, 51.14], [126.9, 51.2], [126.93, 51.25], [126.98, 51.29], [126.98, 51.32], [126.97, 51.33], [126.89, 51.32], [126.88, 51.3], [126.91, 51.28], [126.92, 51.26], [126.91, 51.25], [126.86, 51.25], [126.82, 51.28], [126.81, 51.31], [126.84, 51.35], [126.9, 51.34], [126.93, 51.36], [126.91, 51.41], [126.84, 51.41], [126.79, 51.43], [126.78, 51.45], [126.81, 51.49], [126.84, 51.52], [126.84, 51.54], [126.7, 51.58], [126.68, 51.6], [126.74, 51.64], [126.72, 51.68], [126.73, 51.71], [126.72, 51.73], [126.67, 51.73], [126.66, 51.76], [126.62, 51.78], [126.58, 51.82], [126.56, 51.87], [126.51, 51.92], [126.46, 51.95], [126.47, 51.98], [126.45, 52.01], [126.45, 52.03], [126.49, 52.04], [126.51, 52.04], [126.56, 52.12], [126.56, 52.14], [126.5, 52.16], [126.46, 52.17], [126.4, 52.19], [126.35, 52.19], [126.31, 52.21], [126.31, 52.24], [126.36, 52.26], [126.4, 52.28], [126.44, 52.28], [126.43, 52.3], [126.33, 52.31], [126.32, 52.34], [126.35, 52.36], [126.35, 52.39], [126.33, 52.42], [126.27, 52.48], [126.21, 52.47], [126.19, 52.49], [126.21, 52.53], [126.15, 52.57], [126.07, 52.6], [126.06, 52.58], [126.03, 52.58], [125.99, 52.6], [125.97, 52.63], [125.97, 52.65], [126, 52.68], [126.06, 52.67], [126.07, 52.69], [126.04, 52.74], [126.11, 52.76], [126.12, 52.77], [126.05, 52.8], [126.02, 52.8], [125.99, 52.76], [125.97, 52.76], [125.94, 52.79], [125.92, 52.82], [125.86, 52.87], [125.85, 52.89], [125.83, 52.9], [125.77, 52.9], [125.75, 52.88], [125.72, 52.88], [125.68, 52.86], [125.67, 52.87], [125.67, 52.91], [125.74, 52.94], [125.74, 52.99], [125.68, 53.01], [125.64, 53.04], [125.64, 53.06], [125.61, 53.08], [125.59, 53.08], [125.53, 53.05], [125.5, 53.06], [125.5, 53.1], [125.45, 53.11], [125.34, 53.14], [125.32, 53.14], [125.25, 53.18], [125.2, 53.2], [125.14, 53.2], [125.04, 53.2], [124.97, 53.19], [124.89, 53.16], [124.91, 53.12], [124.87, 53.1], [124.83, 53.15], [124.79, 53.14], [124.73, 53.15], [124.71, 53.16], [124.72, 53.19], [124.68, 53.21], [124.59, 53.21], [124.56, 53.2], [124.5, 53.21], [124.49, 53.22], [124.44, 53.22], [124.41, 53.25], [124.38, 53.26], [124.33, 53.33], [124.24, 53.38], [124.19, 53.37], [124.13, 53.35], [124.06, 53.4], [124.01, 53.4], [123.99, 53.43], [123.87, 53.49], [123.8, 53.49], [123.75, 53.5], [123.7, 53.5], [123.67, 53.53], [123.62, 53.55], [123.59, 53.55], [123.57, 53.51], [123.53, 53.51], [123.56, 53.53], [123.55, 53.55], [123.52, 53.56], [123.49, 53.54], [123.51, 53.51], [123.5, 53.5], [123.47, 53.51], [123.45, 53.54], [123.39, 53.54], [123.31, 53.56], [123.27, 53.56], [123.23, 53.55], [123.18, 53.51], [123.14, 53.5], [123.09, 53.51], [123.05, 53.51], [122.94, 53.48], [122.89, 53.46], [122.83, 53.46], [122.76, 53.46], [122.67, 53.46], [122.61, 53.47], [122.54, 53.45], [122.5, 53.46], [122.44, 53.44], [122.37, 53.47], [122.35, 53.51], [122.27, 53.47], [122.23, 53.46], [122.16, 53.47], [122.11, 53.43], [122.08, 53.42], [122.03, 53.43], [121.88, 53.43], [121.82, 53.41], [121.75, 53.39], [121.7, 53.39], [121.59, 53.35], [121.5, 53.34], [121.5, 53.32], [121.58, 53.29], [121.62, 53.26], [121.64, 53.26], [121.68, 53.24], [121.68, 53.2], [121.66, 53.2], [121.67, 53.17], [121.72, 53.15], [121.75, 53.15], [121.78, 53.1], [121.78, 53.09], [121.82, 53.06], [121.79, 53.02], [121.72, 53], [121.68, 52.95], [121.66, 52.91], [121.61, 52.89], [121.6, 52.87], [121.62, 52.85], [121.59, 52.82], [121.54, 52.8], [121.51, 52.78], [121.48, 52.77], [121.46, 52.74], [121.37, 52.68], [121.31, 52.68], [121.29, 52.65], [121.24, 52.62], [121.18, 52.6], [121.23, 52.58], [121.28, 52.59], [121.32, 52.57], [121.35, 52.53], [121.41, 52.52], [121.42, 52.5], [121.47, 52.48], [121.5, 52.48], [121.52, 52.46], [121.57, 52.46], [121.59, 52.44], [121.64, 52.44], [121.68, 52.42], [121.66, 52.39], [121.72, 52.34], [121.71, 52.32], [121.77, 52.31], [121.84, 52.28], [121.9, 52.28], [121.95, 52.3], [121.98, 52.34], [122.04, 52.38], [122.04, 52.41], [122.09, 52.43], [122.08, 52.44], [122.11, 52.45], [122.14, 52.5], [122.14, 52.51], [122.17, 52.51], [122.18, 52.49], [122.21, 52.47], [122.31, 52.48], [122.33, 52.46], [122.34, 52.41], [122.37, 52.41], [122.38, 52.4], [122.42, 52.38], [122.45, 52.39], [122.48, 52.34], [122.48, 52.3], [122.56, 52.28], [122.59, 52.27], [122.68, 52.28], [122.71, 52.26], [122.76, 52.27], [122.79, 52.25], [122.77, 52.23], [122.77, 52.18], [122.74, 52.15], [122.69, 52.14], [122.63, 52.14], [122.64, 52.11], [122.63, 52.07], [122.65, 52.06], [122.66, 52], [122.68, 51.97], [122.73, 51.98], [122.73, 51.92], [122.71, 51.89], [122.73, 51.88], [122.73, 51.83], [122.77, 51.78], [122.75, 51.75], [122.78, 51.7], [122.82, 51.66], [122.82, 51.63], [122.86, 51.61], [122.83, 51.58], [122.87, 51.56], [122.88, 51.54], [122.86, 51.52], [122.88, 51.51], [122.85, 51.48], [122.87, 51.46], [122.9, 51.45], [122.9, 51.42], [122.95, 51.41], [122.97, 51.39], [122.97, 51.35], [123, 51.31], [123.07, 51.32], [123.13, 51.3], [123.23, 51.28], [123.23, 51.27], [123.29, 51.25], [123.34, 51.27], [123.38, 51.27], [123.41, 51.28], [123.44, 51.27], [123.46, 51.29], [123.58, 51.29], [123.58, 51.31], [123.66, 51.32], [123.66, 51.34], [123.71, 51.4], [123.79, 51.36], [123.84, 51.37], [123.89, 51.32], [123.93, 51.3], [123.94, 51.31], [123.99, 51.32], [124.07, 51.32], [124.09, 51.34], [124.13, 51.35], [124.19, 51.34], [124.24, 51.34], [124.27, 51.31], [124.3, 51.3], [124.34, 51.29], [124.41, 51.27], [124.43, 51.3], [124.43, 51.33], [124.44, 51.36], [124.48, 51.36], [124.49, 51.38], [124.56, 51.38], [124.59, 51.36], [124.63, 51.33], [124.69, 51.33], [124.75, 51.36], [124.76, 51.39], [124.78, 51.39], [124.86, 51.38], [124.89, 51.41], [124.94, 51.45], [124.92, 51.47], [124.93, 51.5], [124.98, 51.51], [125, 51.53], [125.05, 51.53], [125.07, 51.55], [125.06, 51.6], [125.1, 51.66], [125.13, 51.66], [125.13, 51.64], [125.18, 51.64], [125.21, 51.63], [125.23, 51.64], [125.29, 51.63], [125.32, 51.61], [125.35, 51.62], [125.38, 51.59], [125.42, 51.56], [125.53, 51.49], [125.56, 51.46], [125.56, 51.46], [125.6, 51.42], [125.6, 51.42], [125.6, 51.41], [125.6, 51.41], [125.6, 51.41], [125.6, 51.41], [125.62, 51.4], [125.62, 51.4], [125.62, 51.39], [125.62, 51.39], [125.63, 51.38], [125.63, 51.38], [125.7, 51.33], [125.7, 51.33], [125.74, 51.28], [125.74, 51.28], [125.76, 51.26], [125.76, 51.26], [125.76, 51.23], [125.82, 51.23], [125.85, 51.21], [125.86, 51.15], [125.91, 51.14], [125.95, 51.11], [125.97, 51.12], [125.99, 51.12], [125.98, 51.08], [126.06, 51.04], [126.03, 51.01], [126.04, 50.98], [126.07, 50.97], [126.04, 50.93], [126.02, 50.93], [126, 50.91], [126, 50.87], [125.96, 50.9], [125.94, 50.85], [125.91, 50.83], [125.88, 50.82], [125.89, 50.81], [125.84, 50.79], [125.85, 50.77], [125.83, 50.76], [125.8, 50.77], [125.76, 50.75], [125.8, 50.74], [125.78, 50.73], [125.83, 50.7], [125.79, 50.68], [125.8, 50.66], [125.79, 50.64], [125.81, 50.62], [125.81, 50.6], [125.83, 50.56], [125.79, 50.53], [125.77, 50.53], [125.75, 50.51], [125.74, 50.52], [125.7, 50.49], [125.65, 50.47], [125.63, 50.44], [125.58, 50.45], [125.56, 50.44], [125.58, 50.41], [125.57, 50.4], [125.54, 50.42], [125.52, 50.4], [125.55, 50.36], [125.52, 50.35], [125.53, 50.33], [125.46, 50.3], [125.47, 50.27], [125.44, 50.26], [125.45, 50.22], [125.42, 50.2], [125.39, 50.2], [125.38, 50.17], [125.34, 50.16], [125.38, 50.14], [125.31, 50.14], [125.28, 50.13], [125.26, 50.1], [125.29, 50.09], [125.28, 50.07], [125.33, 50.07], [125.32, 50.05], [125.29, 50.06], [125.25, 50.04], [125.28, 50.04], [125.3, 50.01], [125.28, 50], [125.24, 49.99], [125.23, 49.96], [125.19, 49.96], [125.2, 49.94], [125.23, 49.92], [125.21, 49.91], [125.25, 49.87], [125.23, 49.87], [125.24, 49.84], [125.18, 49.83], [125.22, 49.8], [125.22, 49.75], [125.2, 49.73], [125.23, 49.73], [125.22, 49.67], [125.19, 49.63], [125.19, 49.65], [125.16, 49.67], [125.13, 49.67], [125.13, 49.66], [125.15, 49.62], [125.17, 49.63], [125.21, 49.59], [125.23, 49.6], [125.23, 49.54], [125.21, 49.54], [125.23, 49.49], [125.27, 49.45], [125.26, 49.44], [125.26, 49.4], [125.28, 49.38], [125.26, 49.36], [125.26, 49.32], [125.21, 49.28], [125.23, 49.25], [125.22, 49.19], [125.19, 49.19], [125.16, 49.14], [125.12, 49.13], [125.03, 49.16], [125.04, 49.18], [124.98, 49.16], [124.91, 49.18], [124.86, 49.17], [124.85, 49.13], [124.81, 49.12], [124.83, 49.08], [124.81, 49.02], [124.76, 48.97], [124.74, 48.92], [124.71, 48.92], [124.72, 48.89], [124.7, 48.84], [124.65, 48.83], [124.64, 48.81], [124.66, 48.78], [124.61, 48.75], [124.62, 48.7], [124.6, 48.63], [124.58, 48.6], [124.52, 48.56], [124.55, 48.54], [124.53, 48.52], [124.56, 48.47], [124.51, 48.45], [124.52, 48.43], [124.52, 48.38], [124.55, 48.36], [124.54, 48.34], [124.58, 48.3], [124.56, 48.27], [124.58, 48.26], [124.55, 48.2], [124.51, 48.16], [124.53, 48.15], [124.51, 48.12], [124.48, 48.12], [124.47, 48.1], [124.42, 48.09], [124.43, 48.12], [124.47, 48.13], [124.48, 48.17], [124.42, 48.18], [124.41, 48.22], [124.42, 48.25], [124.37, 48.28], [124.35, 48.32], [124.32, 48.35], [124.33, 48.38], [124.31, 48.41], [124.33, 48.44], [124.3, 48.46], [124.31, 48.5], [124.26, 48.54], [124.26, 48.54], [124.14, 48.46], [124.08, 48.44], [124.02, 48.39], [123.86, 48.27], [123.75, 48.2], [123.71, 48.15], [123.58, 48.05], [123.54, 48.02], [123.3, 47.95], [123.26, 47.88], [123.21, 47.82], [123.16, 47.78], [123.04, 47.75], [122.93, 47.7], [122.85, 47.67], [122.77, 47.61], [122.59, 47.55], [122.54, 47.5], [122.51, 47.4], [122.42, 47.35], [122.44, 47.31], [122.44, 47.31], [122.46, 47.28], [122.5, 47.26], [122.53, 47.2], [122.58, 47.16], [122.58, 47.16], [122.62, 47.12], [122.68, 47.09], [122.71, 47.09], [122.71, 47.09], [122.82, 47.07], [122.85, 47.07], [122.85, 47.05], [122.78, 47], [122.77, 46.97], [122.8, 46.96], [122.79, 46.94], [122.84, 46.94], [122.9, 46.96], [122.89, 46.9], [122.91, 46.81], [123, 46.76], [123, 46.73], [123.03, 46.72], [123.08, 46.75], [123.1, 46.73], [123.16, 46.74], [123.2, 46.8], [123.22, 46.82], [123.22, 46.85], [123.3, 46.87], [123.34, 46.83], [123.37, 46.84], [123.41, 46.91], [123.4, 46.94], [123.36, 46.97], [123.3, 46.96], [123.3, 47], [123.34, 46.99], [123.42, 46.93], [123.49, 46.96], [123.53, 46.94], [123.48, 46.85], [123.51, 46.83], [123.56, 46.83], [123.58, 46.85], [123.58, 46.89], [123.61, 46.89], [123.6, 46.87], [123.63, 46.85], [123.58, 46.83], [123.63, 46.81], [123.63, 46.73], [123.6, 46.69], [123.47, 46.69], [123.37, 46.68], [123.32, 46.66], [123.28, 46.66], [123.28, 46.62], [123.23, 46.59], [123.18, 46.61], [123.1, 46.6], [123.08, 46.62], [123.05, 46.62], [123.05, 46.58], [123, 46.57], [123.01, 46.52], [123.01, 46.43], [123.09, 46.35], [123.14, 46.3], [123.18, 46.25], [123.25, 46.27], [123.29, 46.25], [123.32, 46.25], [123.36, 46.23], [123.36, 46.23], [123.43, 46.24], [123.45, 46.23], [123.5, 46.26], [123.57, 46.22], [123.57, 46.22]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `上海市`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[120.9, 31.02], [120.94, 31.01], [120.95, 31.03], [120.99, 31.01], [121, 30.94], [120.99, 30.89], [121.02, 30.87], [120.99, 30.84], [121.04, 30.81], [121.06, 30.85], [121.1, 30.86], [121.14, 30.83], [121.12, 30.78], [121.17, 30.77], [121.22, 30.79], [121.23, 30.76], [121.27, 30.72], [121.27, 30.68], [121.36, 30.68], [121.43, 30.73], [121.52, 30.78], [121.6, 30.81], [121.68, 30.82], [121.9, 30.81], [121.94, 30.78], [121.97, 30.79], [121.95, 30.83], [121.99, 30.86], [121.99, 30.97], [121.98, 31.02], [121.95, 31.07], [121.81, 31.2], [121.72, 31.3], [121.6, 31.37], [121.52, 31.39], [121.4, 31.48], [121.34, 31.51], [121.3, 31.5], [121.3, 31.5], [121.25, 31.48], [121.24, 31.49], [121.17, 31.45], [121.14, 31.39], [121.11, 31.37], [121.13, 31.34], [121.14, 31.28], [121.09, 31.29], [121.06, 31.25], [121.08, 31.16], [121.02, 31.13], [120.93, 31.14], [120.88, 31.13], [120.86, 31.1], [120.89, 31.09], [120.9, 31.02]]], [[[121.97, 31.62], [121.72, 31.67], [121.64, 31.7], [121.6, 31.7], [121.5, 31.75], [121.43, 31.77], [121.38, 31.83], [121.32, 31.87], [121.27, 31.86], [121.2, 31.83], [121.12, 31.76], [121.15, 31.75], [121.29, 31.62], [121.37, 31.55], [121.4, 31.59], [121.43, 31.59], [121.55, 31.53], [121.63, 31.5], [121.68, 31.49], [121.82, 31.44], [121.89, 31.43], [121.98, 31.46], [122, 31.49], [121.97, 31.62]]], [[[121.8, 31.33], [121.79, 31.36], [121.74, 31.41], [121.59, 31.45], [121.57, 31.48], [121.52, 31.49], [121.51, 31.48], [121.57, 31.44], [121.73, 31.35], [121.76, 31.32], [121.79, 31.31], [121.8, 31.33]]], [[[121.8, 31.36], [121.8, 31.33], [121.84, 31.3], [121.93, 31.28], [122.02, 31.28], [122.1, 31.26], [122.12, 31.31], [122.12, 31.32], [122.04, 31.32], [121.95, 31.34], [121.85, 31.37], [121.79, 31.38], [121.8, 31.36]]], [[[121.63, 31.45], [121.63, 31.46], [121.58, 31.48], [121.63, 31.45]]], [[[121.94, 31.22], [121.96, 31.16], [122, 31.16], [122.01, 31.22], [121.95, 31.23], [121.94, 31.22]]], [[[121.88, 31.24], [121.91, 31.2], [121.92, 31.23], [121.88, 31.24]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `江苏省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[117.31, 34.56], [117.27, 34.56], [117.3, 34.54], [117.27, 34.53], [117.27, 34.5], [117.25, 34.49], [117.25, 34.45], [117.17, 34.43], [117.14, 34.53], [117.15, 34.56], [117.1, 34.65], [117.07, 34.64], [117.06, 34.68], [117.07, 34.71], [117.02, 34.76], [116.97, 34.77], [116.95, 34.81], [116.98, 34.82], [116.97, 34.84], [116.93, 34.84], [116.92, 34.89], [116.86, 34.93], [116.82, 34.93], [116.82, 34.97], [116.79, 34.98], [116.78, 34.92], [116.68, 34.94], [116.62, 34.94], [116.61, 34.92], [116.56, 34.91], [116.45, 34.9], [116.41, 34.85], [116.4, 34.76], [116.37, 34.75], [116.36, 34.72], [116.39, 34.71], [116.37, 34.64], [116.43, 34.65], [116.43, 34.63], [116.48, 34.61], [116.49, 34.57], [116.59, 34.51], [116.59, 34.49], [116.66, 34.47], [116.72, 34.47], [116.77, 34.45], [116.78, 34.43], [116.83, 34.39], [116.91, 34.41], [116.97, 34.39], [116.96, 34.36], [116.98, 34.35], [116.97, 34.28], [117.05, 34.22], [117.03, 34.17], [117.05, 34.15], [117.12, 34.13], [117.13, 34.1], [117.19, 34.07], [117.26, 34.07], [117.28, 34.08], [117.31, 34.07], [117.36, 34.09], [117.4, 34.03], [117.44, 34.03], [117.51, 34.06], [117.54, 34.04], [117.57, 33.99], [117.61, 34], [117.63, 34.03], [117.67, 33.99], [117.67, 33.93], [117.72, 33.88], [117.75, 33.89], [117.76, 33.87], [117.74, 33.76], [117.72, 33.75], [117.75, 33.71], [117.79, 33.73], [117.84, 33.74], [117.9, 33.72], [117.97, 33.75], [118.02, 33.74], [118.07, 33.77], [118.12, 33.77], [118.16, 33.74], [118.17, 33.66], [118.11, 33.62], [118.12, 33.59], [118.11, 33.48], [118.05, 33.49], [118.03, 33.46], [118.02, 33.4], [118.03, 33.37], [117.99, 33.33], [117.97, 33.28], [117.94, 33.26], [117.94, 33.22], [117.98, 33.23], [117.99, 33.18], [118.04, 33.15], [118.04, 33.13], [118.15, 33.17], [118.18, 33.22], [118.22, 33.19], [118.22, 33.11], [118.24, 33.03], [118.24, 33], [118.27, 32.97], [118.3, 32.97], [118.29, 32.95], [118.25, 32.94], [118.23, 32.91], [118.25, 32.85], [118.3, 32.85], [118.3, 32.78], [118.33, 32.76], [118.36, 32.77], [118.38, 32.72], [118.41, 32.72], [118.45, 32.74], [118.48, 32.72], [118.56, 32.73], [118.57, 32.72], [118.64, 32.74], [118.71, 32.72], [118.76, 32.74], [118.74, 32.77], [118.74, 32.85], [118.74, 32.85], [118.81, 32.85], [118.82, 32.92], [118.85, 32.92], [118.85, 32.96], [118.9, 32.96], [118.9, 32.96], [118.89, 32.94], [118.93, 32.94], [118.99, 32.96], [119.02, 32.96], [119.05, 32.87], [119.11, 32.82], [119.18, 32.83], [119.21, 32.71], [119.21, 32.64], [119.23, 32.61], [119.22, 32.58], [119.15, 32.56], [119.17, 32.54], [119.14, 32.5], [119.08, 32.45], [119.04, 32.52], [118.98, 32.51], [118.92, 32.56], [118.92, 32.56], [118.92, 32.56], [118.92, 32.56], [118.89, 32.55], [118.91, 32.59], [118.84, 32.57], [118.82, 32.6], [118.78, 32.58], [118.76, 32.6], [118.74, 32.59], [118.72, 32.61], [118.72, 32.61], [118.69, 32.59], [118.66, 32.59], [118.63, 32.58], [118.6, 32.6], [118.57, 32.59], [118.56, 32.56], [118.61, 32.54], [118.59, 32.48], [118.63, 32.47], [118.69, 32.47], [118.69, 32.4], [118.7, 32.33], [118.66, 32.3], [118.67, 32.25], [118.64, 32.21], [118.51, 32.19], [118.5, 32.17], [118.5, 32.12], [118.43, 32.09], [118.39, 32.08], [118.39, 31.99], [118.36, 31.93], [118.47, 31.88], [118.47, 31.86], [118.5, 31.84], [118.48, 31.78], [118.53, 31.77], [118.52, 31.74], [118.56, 31.73], [118.57, 31.75], [118.64, 31.76], [118.65, 31.73], [118.7, 31.71], [118.64, 31.67], [118.64, 31.65], [118.74, 31.63], [118.75, 31.68], [118.77, 31.68], [118.8, 31.62], [118.86, 31.62], [118.88, 31.56], [118.89, 31.52], [118.88, 31.5], [118.85, 31.39], [118.82, 31.38], [118.77, 31.36], [118.75, 31.37], [118.72, 31.32], [118.73, 31.28], [118.76, 31.28], [118.79, 31.23], [118.87, 31.24], [118.98, 31.24], [119.01, 31.24], [119.11, 31.24], [119.11, 31.25], [119.16, 31.29], [119.2, 31.3], [119.2, 31.27], [119.27, 31.25], [119.29, 31.26], [119.34, 31.26], [119.35, 31.3], [119.37, 31.26], [119.36, 31.21], [119.39, 31.17], [119.44, 31.18], [119.46, 31.16], [119.53, 31.16], [119.6, 31.11], [119.62, 31.13], [119.68, 31.17], [119.71, 31.15], [119.72, 31.17], [119.78, 31.18], [119.81, 31.15], [119.83, 31.17], [119.88, 31.16], [119.92, 31.17], [119.95, 31.11], [119.99, 31.06], [120, 31.03], [120.05, 31.01], [120.11, 30.96], [120.15, 30.94], [120.22, 30.93], [120.32, 30.93], [120.37, 30.95], [120.36, 30.89], [120.42, 30.9], [120.44, 30.92], [120.44, 30.86], [120.46, 30.84], [120.49, 30.76], [120.5, 30.76], [120.56, 30.84], [120.59, 30.85], [120.65, 30.85], [120.68, 30.88], [120.71, 30.88], [120.71, 30.93], [120.68, 30.96], [120.7, 30.97], [120.75, 30.96], [120.77, 31], [120.82, 31.01], [120.87, 30.99], [120.9, 31.02], [120.89, 31.09], [120.86, 31.1], [120.88, 31.13], [120.93, 31.14], [121.02, 31.13], [121.08, 31.16], [121.06, 31.25], [121.09, 31.29], [121.14, 31.28], [121.13, 31.34], [121.11, 31.37], [121.14, 31.39], [121.17, 31.45], [121.24, 31.49], [121.25, 31.48], [121.3, 31.5], [121.3, 31.5], [121.34, 31.51], [121.37, 31.55], [121.29, 31.62], [121.15, 31.75], [121.12, 31.76], [121.2, 31.83], [121.27, 31.86], [121.32, 31.87], [121.38, 31.83], [121.43, 31.77], [121.5, 31.75], [121.6, 31.7], [121.64, 31.7], [121.72, 31.67], [121.97, 31.62], [121.97, 31.72], [121.89, 31.87], [121.86, 31.96], [121.77, 32.03], [121.76, 32.06], [121.53, 32.14], [121.54, 32.15], [121.46, 32.18], [121.5, 32.21], [121.49, 32.26], [121.45, 32.28], [121.43, 32.43], [121.39, 32.46], [121.35, 32.47], [121.27, 32.48], [121.15, 32.53], [121.12, 32.57], [121.08, 32.58], [121.02, 32.61], [120.96, 32.61], [120.98, 32.64], [120.96, 32.68], [120.92, 32.7], [120.95, 32.71], [120.97, 32.76], [120.98, 32.86], [120.96, 32.89], [120.93, 33.01], [120.92, 33.03], [120.87, 33.05], [120.87, 33.09], [120.84, 33.21], [120.82, 33.24], [120.83, 33.27], [120.81, 33.3], [120.77, 33.31], [120.74, 33.34], [120.72, 33.44], [120.68, 33.52], [120.62, 33.62], [120.61, 33.63], [120.58, 33.67], [120.53, 33.78], [120.49, 33.86], [120.37, 34.09], [120.35, 34.18], [120.31, 34.26], [120.31, 34.31], [120.1, 34.39], [119.96, 34.46], [119.81, 34.49], [119.78, 34.52], [119.64, 34.57], [119.61, 34.59], [119.57, 34.62], [119.47, 34.67], [119.53, 34.73], [119.46, 34.75], [119.38, 34.75], [119.49, 34.75], [119.5, 34.75], [119.44, 34.79], [119.44, 34.77], [119.38, 34.76], [119.31, 34.77], [119.27, 34.8], [119.24, 34.8], [119.22, 34.83], [119.2, 34.89], [119.21, 34.93], [119.21, 34.98], [119.24, 35.05], [119.29, 35.07], [119.29, 35.03], [119.31, 35.03], [119.29, 35.07], [119.31, 35.08], [119.29, 35.12], [119.25, 35.12], [119.22, 35.11], [119.14, 35.1], [119.11, 35.06], [119.03, 35.06], [118.94, 35.04], [118.93, 35.05], [118.86, 35.03], [118.86, 34.94], [118.81, 34.87], [118.8, 34.84], [118.77, 34.79], [118.74, 34.79], [118.72, 34.75], [118.76, 34.74], [118.78, 34.72], [118.74, 34.69], [118.69, 34.68], [118.66, 34.69], [118.61, 34.69], [118.6, 34.71], [118.55, 34.71], [118.46, 34.66], [118.47, 34.62], [118.44, 34.63], [118.42, 34.6], [118.44, 34.51], [118.42, 34.47], [118.4, 34.43], [118.38, 34.42], [118.29, 34.42], [118.28, 34.4], [118.22, 34.41], [118.22, 34.38], [118.18, 34.38], [118.18, 34.45], [118.13, 34.48], [118.16, 34.5], [118.19, 34.54], [118.08, 34.57], [118.11, 34.61], [118.08, 34.66], [118.05, 34.65], [117.95, 34.68], [117.91, 34.67], [117.9, 34.64], [117.79, 34.65], [117.79, 34.58], [117.8, 34.52], [117.68, 34.55], [117.66, 34.5], [117.61, 34.49], [117.59, 34.46], [117.54, 34.47], [117.47, 34.48], [117.4, 34.55], [117.4, 34.57], [117.37, 34.58], [117.33, 34.57], [117.33, 34.57], [117.32, 34.57], [117.32, 34.57], [117.31, 34.56], [117.31, 34.56]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `浙江省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[118.43, 28.29], [118.44, 28.25], [118.49, 28.24], [118.49, 28.26], [118.59, 28.28], [118.6, 28.26], [118.65, 28.28], [118.67, 28.27], [118.7, 28.31], [118.72, 28.31], [118.76, 28.25], [118.8, 28.24], [118.8, 28.21], [118.77, 28.19], [118.81, 28.15], [118.8, 28.12], [118.77, 28.11], [118.72, 28.06], [118.73, 28.03], [118.73, 27.97], [118.75, 27.95], [118.82, 27.92], [118.83, 27.85], [118.87, 27.73], [118.88, 27.67], [118.91, 27.62], [118.91, 27.57], [118.87, 27.54], [118.91, 27.46], [118.96, 27.45], [118.99, 27.48], [118.98, 27.5], [119.02, 27.5], [119.04, 27.48], [119.09, 27.47], [119.13, 27.48], [119.12, 27.44], [119.15, 27.42], [119.22, 27.42], [119.27, 27.42], [119.29, 27.46], [119.33, 27.48], [119.36, 27.52], [119.42, 27.54], [119.44, 27.51], [119.47, 27.53], [119.5, 27.61], [119.5, 27.65], [119.54, 27.67], [119.61, 27.67], [119.64, 27.66], [119.63, 27.62], [119.63, 27.58], [119.68, 27.57], [119.66, 27.54], [119.69, 27.54], [119.71, 27.51], [119.7, 27.45], [119.69, 27.44], [119.71, 27.4], [119.75, 27.37], [119.74, 27.36], [119.78, 27.33], [119.77, 27.31], [119.84, 27.3], [119.94, 27.33], [119.96, 27.37], [120.01, 27.38], [120.03, 27.34], [120.05, 27.34], [120.1, 27.39], [120.14, 27.4], [120.13, 27.42], [120.22, 27.42], [120.26, 27.43], [120.27, 27.39], [120.34, 27.4], [120.34, 27.36], [120.43, 27.26], [120.4, 27.25], [120.4, 27.2], [120.46, 27.14], [120.49, 27.14], [120.55, 27.16], [120.57, 27.23], [120.55, 27.25], [120.58, 27.32], [120.67, 27.36], [120.67, 27.42], [120.7, 27.48], [120.64, 27.56], [120.63, 27.58], [120.69, 27.62], [120.71, 27.68], [120.77, 27.73], [120.78, 27.77], [120.81, 27.78], [120.84, 27.76], [120.91, 27.86], [120.94, 27.9], [120.97, 27.89], [121.03, 27.83], [121.07, 27.83], [121.11, 27.81], [121.15, 27.82], [121.13, 27.79], [121.13, 27.79], [121.15, 27.8], [121.15, 27.8], [121.15, 27.81], [121.15, 27.81], [121.19, 27.82], [121.19, 27.87], [121.16, 27.88], [121.16, 27.91], [121.1, 27.9], [121.06, 27.9], [120.99, 27.95], [121.02, 27.98], [121.06, 28.1], [121.11, 28.14], [121.12, 28.13], [121.14, 28.03], [121.18, 28.02], [121.26, 28.03], [121.3, 28.07], [121.33, 28.13], [121.37, 28.13], [121.4, 28.2], [121.46, 28.25], [121.49, 28.3], [121.54, 28.3], [121.57, 28.28], [121.58, 28.24], [121.63, 28.25], [121.67, 28.33], [121.66, 28.36], [121.63, 28.35], [121.66, 28.39], [121.69, 28.41], [121.67, 28.47], [121.65, 28.51], [121.63, 28.56], [121.6, 28.58], [121.56, 28.65], [121.54, 28.66], [121.65, 28.68], [121.69, 28.72], [121.7, 28.8], [121.69, 28.86], [121.77, 28.86], [121.77, 28.9], [121.74, 28.95], [121.71, 28.99], [121.71, 29.03], [121.66, 29.06], [121.66, 29.12], [121.62, 29.14], [121.61, 29.17], [121.72, 29.13], [121.75, 29.14], [121.77, 29.17], [121.78, 29.11], [121.81, 29.11], [121.86, 29.09], [121.88, 29.11], [121.97, 29.05], [121.97, 29.09], [121.99, 29.11], [121.99, 29.15], [121.95, 29.19], [121.97, 29.19], [121.97, 29.25], [122, 29.26], [122, 29.28], [121.94, 29.28], [121.96, 29.33], [121.94, 29.35], [121.94, 29.38], [121.98, 29.41], [121.99, 29.45], [121.97, 29.48], [121.97, 29.52], [122, 29.55], [122, 29.58], [121.97, 29.64], [121.91, 29.65], [121.87, 29.63], [121.83, 29.65], [121.94, 29.75], [122, 29.76], [122.04, 29.82], [122.1, 29.86], [122.14, 29.88], [122.14, 29.9], [122.01, 29.89], [122, 29.92], [121.97, 29.96], [121.92, 29.92], [121.84, 29.96], [121.78, 29.99], [121.72, 29.99], [121.7, 30.01], [121.65, 30.07], [121.64, 30.07], [121.56, 30.18], [121.5, 30.26], [121.4, 30.34], [121.37, 30.37], [121.33, 30.4], [121.23, 30.4], [121.18, 30.43], [121.09, 30.52], [121.06, 30.56], [121.15, 30.6], [121.19, 30.63], [121.24, 30.65], [121.27, 30.68], [121.27, 30.72], [121.23, 30.76], [121.22, 30.79], [121.17, 30.77], [121.12, 30.78], [121.14, 30.83], [121.1, 30.86], [121.06, 30.85], [121.04, 30.81], [120.99, 30.84], [121.02, 30.87], [120.99, 30.89], [121, 30.94], [120.99, 31.01], [120.95, 31.03], [120.94, 31.01], [120.9, 31.02], [120.87, 30.99], [120.82, 31.01], [120.77, 31], [120.75, 30.96], [120.7, 30.97], [120.68, 30.96], [120.71, 30.93], [120.71, 30.88], [120.68, 30.88], [120.65, 30.85], [120.59, 30.85], [120.56, 30.84], [120.5, 30.76], [120.49, 30.76], [120.46, 30.84], [120.44, 30.86], [120.44, 30.92], [120.42, 30.9], [120.36, 30.89], [120.37, 30.95], [120.32, 30.93], [120.22, 30.93], [120.15, 30.94], [120.11, 30.96], [120.05, 31.01], [120, 31.03], [119.99, 31.06], [119.95, 31.11], [119.92, 31.17], [119.88, 31.16], [119.83, 31.17], [119.81, 31.15], [119.78, 31.18], [119.72, 31.17], [119.71, 31.15], [119.68, 31.17], [119.62, 31.13], [119.65, 31.1], [119.63, 31.09], [119.63, 31.02], [119.58, 30.97], [119.58, 30.93], [119.56, 30.92], [119.56, 30.87], [119.58, 30.83], [119.55, 30.83], [119.53, 30.78], [119.48, 30.77], [119.48, 30.7], [119.44, 30.65], [119.41, 30.65], [119.39, 30.69], [119.34, 30.66], [119.32, 30.63], [119.24, 30.61], [119.27, 30.57], [119.24, 30.55], [119.27, 30.51], [119.33, 30.53], [119.34, 30.51], [119.34, 30.45], [119.37, 30.38], [119.4, 30.37], [119.35, 30.35], [119.33, 30.37], [119.28, 30.34], [119.25, 30.34], [119.24, 30.3], [119.2, 30.29], [119.13, 30.3], [119.09, 30.32], [119.06, 30.3], [118.99, 30.33], [118.95, 30.36], [118.88, 30.32], [118.88, 30.28], [118.91, 30.22], [118.93, 30.2], [118.85, 30.17], [118.85, 30.15], [118.9, 30.15], [118.87, 30.12], [118.88, 30.06], [118.9, 30.03], [118.89, 29.94], [118.84, 29.93], [118.84, 29.89], [118.74, 29.81], [118.74, 29.74], [118.7, 29.71], [118.65, 29.64], [118.62, 29.65], [118.57, 29.64], [118.53, 29.59], [118.5, 29.58], [118.5, 29.52], [118.38, 29.5], [118.35, 29.47], [118.33, 29.5], [118.31, 29.48], [118.32, 29.42], [118.25, 29.43], [118.19, 29.4], [118.21, 29.34], [118.17, 29.31], [118.18, 29.3], [118.14, 29.28], [118.08, 29.29], [118.07, 29.22], [118.04, 29.21], [118.03, 29.17], [118.05, 29.15], [118.04, 29.1], [118.08, 29.07], [118.07, 29.05], [118.1, 29], [118.12, 29.01], [118.12, 29.01], [118.13, 28.98], [118.17, 28.99], [118.23, 28.94], [118.2, 28.9], [118.27, 28.92], [118.3, 28.83], [118.36, 28.81], [118.4, 28.7], [118.43, 28.68], [118.43, 28.62], [118.43, 28.62], [118.41, 28.56], [118.43, 28.52], [118.41, 28.5], [118.47, 28.48], [118.46, 28.42], [118.43, 28.4], [118.46, 28.38], [118.48, 28.33], [118.43, 28.29]]], [[[122.16, 29.99], [122.24, 29.96], [122.28, 29.94], [122.32, 29.94], [122.34, 29.98], [122.34, 30.02], [122.31, 30.04], [122.29, 30.07], [122.3, 30.09], [122.29, 30.1], [122.15, 30.11], [122.1, 30.16], [122.05, 30.15], [121.96, 30.18], [121.93, 30.16], [121.98, 30.1], [121.99, 30.08], [121.98, 30.06], [122.03, 29.99], [122.11, 30.01], [122.12, 29.99], [122.16, 29.99]]], [[[122.21, 30.19], [122.18, 30.2], [122.15, 30.19], [122.14, 30.16], [122.17, 30.14], [122.21, 30.19]]], [[[122.23, 29.71], [122.21, 29.7], [122.27, 29.69], [122.23, 29.71], [122.23, 29.71]]], [[[122.43, 30.74], [122.43, 30.7], [122.53, 30.7], [122.53, 30.73], [122.48, 30.71], [122.45, 30.75], [122.43, 30.74]]], [[[122.16, 30.33], [122.06, 30.29], [122.15, 30.24], [122.23, 30.23], [122.25, 30.3], [122.23, 30.33], [122.19, 30.33], [122.18, 30.35], [122.16, 30.33]]], [[[122.32, 30.25], [122.28, 30.24], [122.36, 30.24], [122.37, 30.26], [122.42, 30.24], [122.41, 30.27], [122.33, 30.27], [122.32, 30.25]]], [[[122.03, 29.18], [122.01, 29.15], [122.06, 29.16], [122.08, 29.18], [122.04, 29.21], [122.03, 29.18]]], [[[122.37, 29.89], [122.39, 29.83], [122.42, 29.83], [122.4, 29.87], [122.43, 29.88], [122.43, 29.92], [122.41, 29.95], [122.4, 29.94], [122.35, 29.96], [122.33, 29.94], [122.34, 29.91], [122.35, 29.9], [122.36, 29.89], [122.37, 29.89]]], [[[122.43, 30.41], [122.43, 30.45], [122.37, 30.46], [122.28, 30.47], [122.28, 30.42], [122.32, 30.41], [122.35, 30.42], [122.43, 30.41]]], [[[121.84, 28.77], [121.86, 28.78], [121.86, 28.81], [121.84, 28.77]]], [[[122.27, 29.85], [122.22, 29.83], [122.25, 29.8], [122.31, 29.77], [122.33, 29.78], [122.3, 29.82], [122.32, 29.83], [122.27, 29.85]]], [[[121.79, 29.08], [121.83, 29.05], [121.84, 29.08], [121.82, 29.1], [121.79, 29.08]]], [[[121.2, 27.62], [121.2, 27.62], [121.2, 27.62], [121.2, 27.63], [121.2, 27.62]]], [[[121.94, 30.78], [121.97, 30.69], [122, 30.66], [122.09, 30.6], [122.13, 30.6], [122.08, 30.65], [122.01, 30.67], [121.99, 30.7], [121.99, 30.75], [121.97, 30.79], [121.94, 30.78]]], [[[121.89, 28.47], [121.92, 28.5], [121.88, 28.5], [121.89, 28.47]]], [[[122.18, 29.65], [122.21, 29.69], [122.2, 29.71], [122.15, 29.75], [122.13, 29.79], [122.08, 29.78], [122.05, 29.72], [122.07, 29.7], [122.1, 29.72], [122.14, 29.66], [122.18, 29.65]]], [[[122.46, 29.94], [122.46, 29.94], [122.46, 29.95], [122.45, 29.94], [122.45, 29.94], [122.45, 29.94], [122.45, 29.94], [122.45, 29.94], [122.45, 29.94], [122.46, 29.93], [122.46, 29.93], [122.46, 29.93], [122.47, 29.93], [122.46, 29.94], [122.46, 29.94]]], [[[122.57, 30.64], [122.56, 30.68], [122.55, 30.65], [122.57, 30.64]]], [[[121.87, 28.42], [121.91, 28.44], [121.89, 28.45], [121.87, 28.42]]], [[[122.07, 30.18], [122.06, 30.2], [122.02, 30.19], [122.03, 30.16], [122.07, 30.18]]], [[[122.39, 29.97], [122.41, 30.03], [122.38, 30.02], [122.37, 29.98], [122.39, 29.97]]], [[[121.85, 29.98], [121.87, 29.96], [121.93, 29.99], [121.92, 30.05], [121.89, 30.09], [121.85, 30.1], [121.84, 30.05], [121.84, 29.98], [121.85, 29.98]]], [[[121.07, 27.48], [121.07, 27.46], [121.11, 27.44], [121.07, 27.48], [121.07, 27.48]]], [[[121.95, 29.19], [121.98, 29.16], [121.98, 29.19], [121.95, 29.19]]], [[[122.04, 29.76], [122.01, 29.75], [122.03, 29.72], [122.04, 29.76]]], [[[121.94, 30.11], [121.91, 30.09], [121.95, 30.06], [121.96, 30.11], [121.94, 30.11]]], [[[121.96, 30.29], [122, 30.31], [121.99, 30.34], [121.94, 30.33], [121.92, 30.31], [121.96, 30.29]]], [[[122.19, 29.97], [122.16, 29.99], [122.15, 29.97], [122.15, 29.97], [122.16, 29.97], [122.18, 29.96], [122.19, 29.97]]], [[[122.29, 29.72], [122.3, 29.75], [122.26, 29.75], [122.24, 29.78], [122.21, 29.77], [122.25, 29.73], [122.29, 29.72]]], [[[121.13, 27.79], [121.13, 27.79], [121.13, 27.79], [121.13, 27.79]]], [[[122.76, 30.14], [122.78, 30.13], [122.78, 30.13], [122.78, 30.14], [122.77, 30.14], [122.76, 30.14], [122.76, 30.14], [122.76, 30.14]]], [[[122.26, 30.27], [122.25, 30.24], [122.32, 30.25], [122.3, 30.27], [122.26, 30.27]]], [[[122.28, 29.86], [122.31, 29.85], [122.34, 29.86], [122.34, 29.88], [122.3, 29.88], [122.28, 29.86]]], [[[122.78, 30.69], [122.8, 30.72], [122.78, 30.73], [122.76, 30.71], [122.78, 30.69]]], [[[121.1, 27.94], [121.15, 27.96], [121.12, 27.99], [121.07, 27.98], [121.04, 27.95], [121.1, 27.94]]], [[[121.19, 27.96], [121.24, 27.99], [121.2, 28], [121.17, 27.98], [121.19, 27.96]]], [[[122.45, 29.96], [122.45, 29.96], [122.45, 29.95], [122.45, 29.95], [122.45, 29.95], [122.46, 29.95], [122.46, 29.95], [122.46, 29.96], [122.45, 29.96]]], [[[122.84, 30.7], [122.83, 30.73], [122.81, 30.71], [122.84, 30.7]]], [[[122.2, 29.97], [122.23, 29.95], [122.27, 29.93], [122.24, 29.96], [122.2, 29.97]]], [[[122.03, 29.95], [122.04, 29.93], [122.06, 29.96], [122.03, 29.95]]], [[[121.04, 27.98], [121.09, 28], [121.07, 28.01], [121.04, 27.98]]], [[[122.47, 29.93], [122.47, 29.93], [122.47, 29.93], [122.47, 29.93], [122.47, 29.93]]], [[[122.15, 29.97], [122.16, 29.97], [122.15, 29.97], [122.15, 29.97]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `安徽省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[116.6, 34.01], [116.64, 33.98], [116.64, 33.9], [116.63, 33.89], [116.57, 33.91], [116.56, 33.88], [116.49, 33.87], [116.44, 33.85], [116.44, 33.8], [116.41, 33.81], [116.39, 33.78], [116.32, 33.77], [116.26, 33.73], [116.23, 33.74], [116.16, 33.71], [116.13, 33.75], [116.1, 33.78], [116.07, 33.78], [116.06, 33.8], [116.06, 33.86], [115.98, 33.92], [116, 33.97], [115.96, 34.01], [115.9, 34.01], [115.88, 34.03], [115.88, 34], [115.85, 34], [115.85, 34.03], [115.81, 34.06], [115.77, 34.06], [115.74, 34.08], [115.71, 34.06], [115.66, 34.06], [115.64, 34.03], [115.61, 34.03], [115.58, 33.97], [115.58, 33.95], [115.55, 33.87], [115.63, 33.87], [115.61, 33.78], [115.58, 33.79], [115.56, 33.77], [115.6, 33.72], [115.6, 33.66], [115.64, 33.59], [115.56, 33.58], [115.51, 33.55], [115.46, 33.57], [115.42, 33.56], [115.39, 33.51], [115.37, 33.52], [115.35, 33.5], [115.35, 33.45], [115.32, 33.46], [115.32, 33.43], [115.33, 33.4], [115.31, 33.38], [115.34, 33.37], [115.37, 33.34], [115.36, 33.3], [115.34, 33.3], [115.34, 33.26], [115.3, 33.2], [115.3, 33.15], [115.29, 33.13], [115.25, 33.14], [115.19, 33.12], [115.17, 33.09], [115.04, 33.09], [114.99, 33.1], [114.97, 33.15], [114.93, 33.15], [114.9, 33.13], [114.9, 33.09], [114.91, 33.08], [114.93, 33.02], [114.89, 33.02], [114.88, 32.99], [114.92, 32.97], [114.94, 32.94], [115.01, 32.94], [115.04, 32.93], [115.03, 32.91], [115.14, 32.9], [115.16, 32.86], [115.2, 32.86], [115.19, 32.81], [115.21, 32.79], [115.19, 32.77], [115.18, 32.73], [115.18, 32.67], [115.2, 32.59], [115.24, 32.59], [115.27, 32.58], [115.31, 32.58], [115.3, 32.55], [115.41, 32.58], [115.41, 32.55], [115.5, 32.49], [115.51, 32.47], [115.51, 32.47], [115.51, 32.47], [115.51, 32.47], [115.51, 32.47], [115.52, 32.44], [115.57, 32.42], [115.6, 32.43], [115.63, 32.41], [115.66, 32.43], [115.67, 32.41], [115.7, 32.5], [115.74, 32.48], [115.77, 32.51], [115.79, 32.47], [115.86, 32.54], [115.89, 32.58], [115.91, 32.57], [115.88, 32.54], [115.85, 32.5], [115.88, 32.49], [115.87, 32.46], [115.9, 32.39], [115.91, 32.23], [115.94, 32.17], [115.92, 32.05], [115.93, 32], [115.91, 31.94], [115.92, 31.92], [115.89, 31.86], [115.89, 31.83], [115.91, 31.81], [115.89, 31.78], [115.85, 31.79], [115.81, 31.77], [115.81, 31.77], [115.77, 31.79], [115.73, 31.77], [115.68, 31.78], [115.55, 31.7], [115.53, 31.7], [115.5, 31.67], [115.48, 31.64], [115.49, 31.61], [115.44, 31.59], [115.42, 31.53], [115.37, 31.5], [115.39, 31.45], [115.37, 31.41], [115.39, 31.39], [115.37, 31.35], [115.41, 31.34], [115.44, 31.34], [115.47, 31.27], [115.51, 31.27], [115.54, 31.23], [115.54, 31.19], [115.59, 31.14], [115.6, 31.17], [115.66, 31.21], [115.7, 31.2], [115.78, 31.11], [115.8, 31.13], [115.84, 31.13], [115.87, 31.15], [115.89, 31.11], [115.94, 31.07], [115.94, 31.05], [116.01, 31.03], [116.02, 31.01], [116.06, 31.01], [116.07, 30.96], [116.04, 30.96], [115.98, 30.93], [115.93, 30.89], [115.87, 30.86], [115.85, 30.83], [115.86, 30.82], [115.85, 30.76], [115.78, 30.75], [115.76, 30.69], [115.81, 30.64], [115.82, 30.6], [115.85, 30.6], [115.88, 30.58], [115.89, 30.54], [115.91, 30.52], [115.89, 30.45], [115.92, 30.42], [115.89, 30.38], [115.92, 30.34], [115.9, 30.31], [115.99, 30.29], [116, 30.25], [116.07, 30.2], [116.06, 30.18], [116.09, 30.11], [116.08, 30.06], [116.09, 30.04], [116.07, 29.97], [116.13, 29.9], [116.14, 29.82], [116.17, 29.83], [116.23, 29.82], [116.25, 29.79], [116.28, 29.79], [116.34, 29.84], [116.47, 29.9], [116.53, 29.9], [116.55, 29.91], [116.59, 30.05], [116.62, 30.07], [116.67, 30.08], [116.72, 30.05], [116.75, 30.06], [116.78, 30.03], [116.8, 30], [116.83, 30], [116.83, 29.96], [116.87, 29.98], [116.9, 29.95], [116.88, 29.89], [116.78, 29.79], [116.76, 29.8], [116.67, 29.71], [116.7, 29.71], [116.71, 29.7], [116.71, 29.7], [116.7, 29.69], [116.68, 29.68], [116.65, 29.64], [116.72, 29.59], [116.72, 29.56], [116.76, 29.6], [116.78, 29.57], [116.85, 29.58], [116.87, 29.61], [116.94, 29.65], [116.97, 29.66], [117, 29.68], [117.04, 29.68], [117.11, 29.71], [117.11, 29.75], [117.14, 29.78], [117.12, 29.8], [117.07, 29.83], [117.13, 29.86], [117.13, 29.9], [117.17, 29.92], [117.22, 29.93], [117.25, 29.92], [117.26, 29.88], [117.25, 29.83], [117.29, 29.82], [117.34, 29.85], [117.36, 29.81], [117.38, 29.84], [117.42, 29.85], [117.41, 29.8], [117.46, 29.75], [117.45, 29.69], [117.49, 29.66], [117.53, 29.65], [117.52, 29.63], [117.54, 29.59], [117.61, 29.59], [117.65, 29.61], [117.68, 29.6], [117.69, 29.56], [117.73, 29.55], [117.8, 29.57], [117.87, 29.55], [117.93, 29.55], [118, 29.58], [118.04, 29.57], [118.05, 29.54], [118.1, 29.53], [118.14, 29.49], [118.13, 29.47], [118.14, 29.42], [118.19, 29.4], [118.25, 29.43], [118.32, 29.42], [118.31, 29.48], [118.33, 29.5], [118.35, 29.47], [118.38, 29.5], [118.5, 29.52], [118.5, 29.58], [118.53, 29.59], [118.57, 29.64], [118.62, 29.65], [118.65, 29.64], [118.7, 29.71], [118.74, 29.74], [118.74, 29.81], [118.84, 29.89], [118.84, 29.93], [118.89, 29.94], [118.9, 30.03], [118.88, 30.06], [118.87, 30.12], [118.9, 30.15], [118.85, 30.15], [118.85, 30.17], [118.93, 30.2], [118.91, 30.22], [118.88, 30.28], [118.88, 30.32], [118.95, 30.36], [118.99, 30.33], [119.06, 30.3], [119.09, 30.32], [119.13, 30.3], [119.2, 30.29], [119.24, 30.3], [119.25, 30.34], [119.28, 30.34], [119.33, 30.37], [119.35, 30.35], [119.4, 30.37], [119.37, 30.38], [119.34, 30.45], [119.34, 30.51], [119.33, 30.53], [119.27, 30.51], [119.24, 30.55], [119.27, 30.57], [119.24, 30.61], [119.32, 30.63], [119.34, 30.66], [119.39, 30.69], [119.41, 30.65], [119.44, 30.65], [119.48, 30.7], [119.48, 30.77], [119.53, 30.78], [119.55, 30.83], [119.58, 30.83], [119.56, 30.87], [119.56, 30.92], [119.58, 30.93], [119.58, 30.97], [119.63, 31.02], [119.63, 31.09], [119.65, 31.1], [119.62, 31.13], [119.6, 31.11], [119.53, 31.16], [119.46, 31.16], [119.44, 31.18], [119.39, 31.17], [119.36, 31.21], [119.37, 31.26], [119.35, 31.3], [119.34, 31.26], [119.29, 31.26], [119.27, 31.25], [119.2, 31.27], [119.2, 31.3], [119.16, 31.29], [119.11, 31.25], [119.11, 31.24], [119.01, 31.24], [118.98, 31.24], [118.87, 31.24], [118.79, 31.23], [118.76, 31.28], [118.73, 31.28], [118.72, 31.32], [118.75, 31.37], [118.77, 31.36], [118.82, 31.38], [118.85, 31.39], [118.88, 31.5], [118.86, 31.51], [118.87, 31.52], [118.89, 31.52], [118.88, 31.56], [118.86, 31.62], [118.8, 31.62], [118.77, 31.68], [118.75, 31.68], [118.74, 31.63], [118.64, 31.65], [118.64, 31.67], [118.7, 31.71], [118.65, 31.73], [118.64, 31.76], [118.57, 31.75], [118.56, 31.73], [118.52, 31.74], [118.53, 31.77], [118.48, 31.78], [118.5, 31.84], [118.47, 31.86], [118.47, 31.88], [118.36, 31.93], [118.39, 31.99], [118.39, 32.08], [118.43, 32.09], [118.5, 32.12], [118.5, 32.17], [118.51, 32.19], [118.64, 32.21], [118.67, 32.25], [118.66, 32.3], [118.7, 32.33], [118.69, 32.4], [118.69, 32.47], [118.63, 32.47], [118.59, 32.48], [118.61, 32.54], [118.56, 32.56], [118.57, 32.59], [118.6, 32.6], [118.63, 32.58], [118.66, 32.59], [118.69, 32.59], [118.72, 32.61], [118.72, 32.61], [118.74, 32.59], [118.76, 32.6], [118.78, 32.58], [118.82, 32.6], [118.84, 32.57], [118.91, 32.59], [118.89, 32.55], [118.92, 32.56], [118.92, 32.56], [118.92, 32.56], [118.92, 32.56], [118.98, 32.51], [119.04, 32.52], [119.08, 32.45], [119.14, 32.5], [119.17, 32.54], [119.15, 32.56], [119.22, 32.58], [119.23, 32.61], [119.21, 32.64], [119.21, 32.71], [119.18, 32.83], [119.11, 32.82], [119.05, 32.87], [119.02, 32.96], [118.99, 32.96], [118.93, 32.94], [118.89, 32.94], [118.9, 32.96], [118.9, 32.96], [118.85, 32.96], [118.85, 32.92], [118.82, 32.92], [118.81, 32.85], [118.74, 32.85], [118.74, 32.85], [118.74, 32.77], [118.76, 32.74], [118.71, 32.72], [118.64, 32.74], [118.57, 32.72], [118.56, 32.73], [118.48, 32.72], [118.45, 32.74], [118.41, 32.72], [118.38, 32.72], [118.36, 32.77], [118.33, 32.76], [118.3, 32.78], [118.3, 32.85], [118.25, 32.85], [118.23, 32.91], [118.25, 32.94], [118.29, 32.95], [118.3, 32.97], [118.27, 32.97], [118.24, 33], [118.24, 33.03], [118.22, 33.11], [118.22, 33.19], [118.18, 33.22], [118.15, 33.17], [118.04, 33.13], [118.04, 33.15], [117.99, 33.18], [117.98, 33.23], [117.94, 33.22], [117.94, 33.26], [117.97, 33.28], [117.99, 33.33], [118.03, 33.37], [118.02, 33.4], [118.03, 33.46], [118.05, 33.49], [118.11, 33.48], [118.12, 33.59], [118.11, 33.62], [118.17, 33.66], [118.16, 33.74], [118.12, 33.77], [118.07, 33.77], [118.02, 33.74], [117.97, 33.75], [117.9, 33.72], [117.84, 33.74], [117.79, 33.73], [117.75, 33.71], [117.72, 33.75], [117.74, 33.76], [117.76, 33.87], [117.75, 33.89], [117.72, 33.88], [117.67, 33.93], [117.67, 33.99], [117.63, 34.03], [117.61, 34], [117.57, 33.99], [117.54, 34.04], [117.51, 34.06], [117.44, 34.03], [117.4, 34.03], [117.36, 34.09], [117.31, 34.07], [117.28, 34.08], [117.26, 34.07], [117.19, 34.07], [117.13, 34.1], [117.12, 34.13], [117.05, 34.15], [117.03, 34.17], [117.05, 34.22], [116.97, 34.28], [116.98, 34.35], [116.96, 34.36], [116.97, 34.39], [116.91, 34.41], [116.83, 34.39], [116.78, 34.43], [116.77, 34.45], [116.72, 34.47], [116.66, 34.47], [116.59, 34.49], [116.59, 34.51], [116.49, 34.57], [116.48, 34.61], [116.43, 34.63], [116.43, 34.65], [116.37, 34.64], [116.33, 34.62], [116.32, 34.6], [116.29, 34.61], [116.25, 34.55], [116.2, 34.58], [116.19, 34.54], [116.2, 34.51], [116.18, 34.5], [116.16, 34.46], [116.18, 34.43], [116.22, 34.4], [116.21, 34.38], [116.26, 34.38], [116.3, 34.34], [116.36, 34.32], [116.37, 34.27], [116.41, 34.27], [116.41, 34.27], [116.46, 34.27], [116.52, 34.3], [116.56, 34.29], [116.58, 34.27], [116.55, 34.24], [116.54, 34.2], [116.57, 34.17], [116.54, 34.15], [116.53, 34.12], [116.58, 34.07], [116.58, 34.07], [116.6, 34.01], [116.6, 34.01]]], [[[118.87, 31.52], [118.86, 31.51], [118.88, 31.5], [118.89, 31.52], [118.87, 31.52]]], [[[116.7, 29.71], [116.67, 29.71], [116.65, 29.69], [116.68, 29.68], [116.7, 29.69], [116.71, 29.7], [116.71, 29.7], [116.7, 29.71]]], [[[115.51, 32.47], [115.51, 32.47], [115.51, 32.47], [115.51, 32.47], [115.51, 32.47], [115.51, 32.47]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `福建省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[119, 24.97], [118.99, 24.97], [119.02, 25.04], [119.02, 25.06], [118.97, 25.02], [118.95, 25.03], [118.89, 25.09], [118.97, 25.12], [118.95, 25.15], [118.99, 25.17], [118.99, 25.19], [118.94, 25.21], [118.94, 25.22], [118.94, 25.22], [118.9, 25.24], [118.9, 25.24], [118.92, 25.25], [118.92, 25.26], [118.92, 25.26], [118.96, 25.27], [119, 25.27], [118.98, 25.24], [118.99, 25.2], [119.06, 25.22], [119.07, 25.21], [119.05, 25.17], [119.03, 25.17], [119.03, 25.14], [119.07, 25.1], [119.08, 25.1], [119.13, 25.11], [119.11, 25.08], [119.12, 25.01], [119.15, 25.06], [119.17, 25.15], [119.14, 25.15], [119.11, 25.19], [119.13, 25.22], [119.19, 25.18], [119.23, 25.19], [119.27, 25.16], [119.31, 25.19], [119.29, 25.24], [119.33, 25.23], [119.38, 25.25], [119.33, 25.29], [119.3, 25.33], [119.25, 25.33], [119.24, 25.32], [119.22, 25.37], [119.14, 25.39], [119.15, 25.43], [119.19, 25.42], [119.23, 25.44], [119.22, 25.47], [119.26, 25.49], [119.28, 25.48], [119.26, 25.43], [119.29, 25.41], [119.35, 25.41], [119.34, 25.47], [119.36, 25.52], [119.4, 25.49], [119.45, 25.49], [119.44, 25.41], [119.46, 25.45], [119.49, 25.44], [119.49, 25.42], [119.51, 25.4], [119.49, 25.37], [119.55, 25.37], [119.58, 25.4], [119.56, 25.43], [119.58, 25.45], [119.59, 25.4], [119.58, 25.37], [119.6, 25.33], [119.65, 25.34], [119.67, 25.37], [119.66, 25.4], [119.67, 25.44], [119.62, 25.43], [119.68, 25.47], [119.68, 25.45], [119.69, 25.44], [119.77, 25.4], [119.76, 25.43], [119.8, 25.46], [119.87, 25.46], [119.86, 25.47], [119.86, 25.47], [119.81, 25.51], [119.82, 25.53], [119.86, 25.53], [119.88, 25.55], [119.83, 25.58], [119.84, 25.6], [119.79, 25.61], [119.79, 25.67], [119.7, 25.62], [119.68, 25.59], [119.72, 25.55], [119.72, 25.51], [119.68, 25.5], [119.68, 25.48], [119.63, 25.48], [119.61, 25.52], [119.62, 25.56], [119.59, 25.59], [119.53, 25.59], [119.54, 25.62], [119.48, 25.63], [119.47, 25.66], [119.54, 25.68], [119.6, 25.69], [119.6, 25.71], [119.63, 25.72], [119.63, 25.87], [119.64, 25.89], [119.7, 25.9], [119.72, 26.01], [119.7, 26.03], [119.67, 26.03], [119.65, 26.09], [119.62, 26.12], [119.6, 26.17], [119.66, 26.2], [119.68, 26.26], [119.77, 26.29], [119.8, 26.27], [119.81, 26.31], [119.85, 26.32], [119.86, 26.31], [119.9, 26.31], [119.95, 26.35], [119.95, 26.37], [119.89, 26.36], [119.84, 26.43], [119.84, 26.45], [119.79, 26.58], [119.74, 26.61], [119.67, 26.62], [119.61, 26.6], [119.58, 26.62], [119.62, 26.65], [119.64, 26.7], [119.66, 26.73], [119.71, 26.69], [119.83, 26.69], [119.86, 26.67], [119.87, 26.64], [119.91, 26.66], [119.9, 26.69], [119.94, 26.75], [119.94, 26.78], [120.05, 26.79], [120.06, 26.77], [119.99, 26.72], [119.97, 26.69], [119.97, 26.65], [119.95, 26.62], [119.9, 26.62], [119.85, 26.6], [119.83, 26.52], [119.87, 26.51], [119.95, 26.56], [119.94, 26.58], [119.97, 26.6], [120.01, 26.6], [120.06, 26.63], [120.09, 26.61], [120.14, 26.64], [120.11, 26.69], [120.16, 26.72], [120.15, 26.75], [120.11, 26.75], [120.14, 26.8], [120.1, 26.79], [120.1, 26.83], [120.07, 26.82], [120.05, 26.86], [120.12, 26.88], [120.13, 26.92], [120.13, 26.92], [120.18, 26.92], [120.23, 26.91], [120.26, 26.98], [120.28, 26.99], [120.28, 27.03], [120.3, 27.04], [120.28, 27.09], [120.39, 27.08], [120.4, 27.1], [120.46, 27.14], [120.4, 27.2], [120.4, 27.25], [120.43, 27.26], [120.34, 27.36], [120.34, 27.4], [120.27, 27.39], [120.26, 27.43], [120.22, 27.42], [120.13, 27.42], [120.14, 27.4], [120.1, 27.39], [120.05, 27.34], [120.03, 27.34], [120.01, 27.38], [119.96, 27.37], [119.94, 27.33], [119.84, 27.3], [119.77, 27.31], [119.78, 27.33], [119.74, 27.36], [119.75, 27.37], [119.71, 27.4], [119.69, 27.44], [119.7, 27.45], [119.71, 27.51], [119.69, 27.54], [119.66, 27.54], [119.68, 27.57], [119.63, 27.58], [119.63, 27.62], [119.64, 27.66], [119.61, 27.67], [119.54, 27.67], [119.5, 27.65], [119.5, 27.61], [119.47, 27.53], [119.44, 27.51], [119.42, 27.54], [119.36, 27.52], [119.33, 27.48], [119.29, 27.46], [119.27, 27.42], [119.22, 27.42], [119.15, 27.42], [119.12, 27.44], [119.13, 27.48], [119.09, 27.47], [119.04, 27.48], [119.02, 27.5], [118.98, 27.5], [118.99, 27.48], [118.96, 27.45], [118.91, 27.46], [118.87, 27.54], [118.91, 27.57], [118.91, 27.62], [118.88, 27.67], [118.87, 27.73], [118.83, 27.85], [118.82, 27.92], [118.75, 27.95], [118.73, 27.97], [118.73, 28.03], [118.72, 28.06], [118.77, 28.11], [118.8, 28.12], [118.81, 28.15], [118.77, 28.19], [118.8, 28.21], [118.8, 28.24], [118.76, 28.25], [118.72, 28.31], [118.7, 28.31], [118.67, 28.27], [118.65, 28.28], [118.6, 28.26], [118.59, 28.28], [118.49, 28.26], [118.49, 28.24], [118.44, 28.25], [118.43, 28.29], [118.42, 28.29], [118.31, 28.22], [118.34, 28.19], [118.38, 28.19], [118.36, 28.16], [118.36, 28.09], [118.24, 28.08], [118.2, 28.05], [118.15, 28.06], [118.12, 28.04], [118.13, 28.02], [118.09, 28], [118.1, 27.97], [118, 27.99], [117.97, 27.96], [117.94, 27.97], [117.91, 27.95], [117.86, 27.95], [117.79, 27.9], [117.79, 27.86], [117.74, 27.8], [117.7, 27.83], [117.68, 27.82], [117.65, 27.85], [117.61, 27.86], [117.56, 27.97], [117.52, 27.98], [117.48, 27.93], [117.45, 27.94], [117.41, 27.89], [117.37, 27.88], [117.34, 27.86], [117.33, 27.89], [117.28, 27.87], [117.28, 27.85], [117.3, 27.83], [117.3, 27.76], [117.25, 27.72], [117.21, 27.71], [117.2, 27.68], [117.17, 27.68], [117.11, 27.69], [117.1, 27.67], [117.11, 27.65], [117.09, 27.63], [117.07, 27.67], [117.04, 27.67], [117, 27.63], [117.02, 27.59], [117.02, 27.56], [117.05, 27.54], [117.08, 27.57], [117.1, 27.53], [117.11, 27.46], [117.13, 27.42], [117.11, 27.39], [117.1, 27.33], [117.14, 27.32], [117.14, 27.3], [117.17, 27.29], [117.15, 27.24], [117.04, 27.15], [117.05, 27.1], [116.97, 27.06], [116.94, 27.02], [116.91, 27.03], [116.85, 27.01], [116.82, 27.02], [116.68, 26.98], [116.63, 26.93], [116.6, 26.89], [116.55, 26.84], [116.54, 26.8], [116.56, 26.77], [116.52, 26.72], [116.52, 26.68], [116.57, 26.65], [116.55, 26.58], [116.54, 26.56], [116.6, 26.51], [116.61, 26.48], [116.64, 26.48], [116.61, 26.43], [116.6, 26.37], [116.55, 26.37], [116.55, 26.4], [116.52, 26.41], [116.5, 26.36], [116.46, 26.35], [116.44, 26.31], [116.41, 26.3], [116.39, 26.24], [116.4, 26.2], [116.39, 26.17], [116.44, 26.16], [116.48, 26.17], [116.49, 26.11], [116.38, 26.03], [116.36, 25.99], [116.37, 25.96], [116.33, 25.96], [116.3, 25.92], [116.26, 25.9], [116.23, 25.91], [116.18, 25.89], [116.13, 25.86], [116.13, 25.82], [116.18, 25.78], [116.13, 25.76], [116.11, 25.7], [116.07, 25.7], [116.07, 25.65], [116.04, 25.62], [116.06, 25.56], [116.04, 25.55], [116.04, 25.51], [116.01, 25.49], [116.02, 25.44], [115.99, 25.37], [116.01, 25.32], [115.99, 25.29], [115.95, 25.29], [115.93, 25.24], [115.86, 25.21], [115.86, 25.17], [115.89, 25.13], [115.88, 25.09], [115.91, 25.08], [115.93, 25.05], [115.87, 25.02], [115.93, 24.96], [115.87, 24.96], [115.89, 24.94], [115.91, 24.92], [115.99, 24.9], [116.02, 24.91], [116.07, 24.85], [116.15, 24.85], [116.19, 24.88], [116.22, 24.83], [116.25, 24.83], [116.24, 24.79], [116.3, 24.8], [116.35, 24.83], [116.36, 24.87], [116.4, 24.88], [116.42, 24.84], [116.38, 24.83], [116.38, 24.8], [116.42, 24.77], [116.42, 24.74], [116.45, 24.71], [116.49, 24.72], [116.52, 24.65], [116.51, 24.62], [116.53, 24.6], [116.57, 24.62], [116.6, 24.65], [116.62, 24.64], [116.67, 24.66], [116.78, 24.68], [116.82, 24.65], [116.76, 24.58], [116.76, 24.55], [116.8, 24.5], [116.83, 24.5], [116.86, 24.46], [116.84, 24.44], [116.9, 24.37], [116.9, 24.35], [116.92, 24.32], [116.91, 24.29], [116.94, 24.28], [116.93, 24.22], [116.96, 24.22], [117, 24.18], [116.93, 24.13], [116.93, 24.06], [116.95, 24.01], [116.98, 24], [116.98, 23.93], [116.96, 23.92], [116.98, 23.86], [117.01, 23.86], [117.02, 23.8], [117.05, 23.76], [117.06, 23.69], [117.12, 23.65], [117.15, 23.65], [117.19, 23.63], [117.19, 23.56], [117.29, 23.57], [117.3, 23.55], [117.39, 23.56], [117.46, 23.58], [117.45, 23.63], [117.49, 23.64], [117.5, 23.7], [117.54, 23.72], [117.6, 23.7], [117.66, 23.79], [117.65, 23.82], [117.67, 23.88], [117.69, 23.89], [117.76, 23.89], [117.79, 23.91], [117.81, 23.95], [117.86, 24], [117.91, 24.01], [117.93, 24.04], [117.94, 24.1], [118, 24.15], [118.02, 24.2], [118.07, 24.23], [118.12, 24.23], [118.16, 24.27], [118.11, 24.36], [118.08, 24.36], [118.09, 24.41], [118.05, 24.42], [118.08, 24.53], [118.12, 24.57], [118.15, 24.58], [118.17, 24.56], [118.24, 24.51], [118.38, 24.54], [118.36, 24.57], [118.44, 24.61], [118.51, 24.61], [118.56, 24.57], [118.56, 24.51], [118.61, 24.52], [118.68, 24.58], [118.69, 24.63], [118.66, 24.62], [118.65, 24.65], [118.67, 24.68], [118.7, 24.67], [118.78, 24.74], [118.79, 24.78], [118.65, 24.81], [118.65, 24.84], [118.7, 24.87], [118.7, 24.85], [118.75, 24.84], [118.81, 24.87], [118.83, 24.85], [118.86, 24.89], [118.93, 24.87], [118.99, 24.88], [118.99, 24.9], [118.93, 24.91], [118.92, 24.93], [118.95, 24.95], [119.01, 24.94], [119.03, 24.96], [119.03, 24.96], [119.01, 24.96], [119, 24.97]]], [[[118.41, 24.51], [118.37, 24.46], [118.32, 24.49], [118.3, 24.48], [118.31, 24.42], [118.28, 24.41], [118.33, 24.38], [118.35, 24.42], [118.41, 24.43], [118.46, 24.41], [118.48, 24.44], [118.45, 24.51], [118.41, 24.51]]], [[[119.47, 25.2], [119.51, 25.18], [119.53, 25.16], [119.55, 25.16], [119.57, 25.21], [119.54, 25.2], [119.5, 25.22], [119.47, 25.26], [119.44, 25.24], [119.44, 25.2], [119.47, 25.2]]], [[[119.58, 25.63], [119.61, 25.67], [119.58, 25.65], [119.58, 25.63]]], [[[119.98, 26.19], [120.02, 26.22], [120, 26.24], [119.97, 26.22], [119.98, 26.19]]], [[[118.23, 24.4], [118.27, 24.44], [118.23, 24.45], [118.23, 24.4]]], [[[119.91, 26.69], [119.93, 26.66], [119.95, 26.69], [119.91, 26.69]]], [[[118.2, 24.5], [118.19, 24.54], [118.15, 24.56], [118.09, 24.54], [118.07, 24.46], [118.08, 24.44], [118.14, 24.42], [118.19, 24.46], [118.2, 24.5]]], [[[119.93, 26.13], [119.96, 26.15], [119.92, 26.17], [119.93, 26.13]]], [[[119.64, 26.13], [119.67, 26.16], [119.63, 26.17], [119.61, 26.15], [119.64, 26.13]]], [[[120.03, 26.49], [120.07, 26.5], [120.07, 26.52], [120.04, 26.52], [120.03, 26.49]]], [[[119.66, 25.65], [119.67, 25.63], [119.72, 25.63], [119.72, 25.66], [119.66, 25.65]]], [[[119.76, 26.61], [119.78, 26.6], [119.82, 26.62], [119.8, 26.63], [119.76, 26.61]]], [[[120.14, 26.55], [120.17, 26.57], [120.15, 26.6], [120.12, 26.57], [120.14, 26.55]]], [[[120.36, 26.92], [120.39, 26.93], [120.36, 26.97], [120.33, 26.96], [120.32, 26.94], [120.36, 26.92]]], [[[120.15, 26.8], [120.14, 26.8], [120.16, 26.8], [120.16, 26.8], [120.15, 26.8]]], [[[119.67, 26.63], [119.72, 26.64], [119.76, 26.66], [119.75, 26.68], [119.71, 26.67], [119.67, 26.68], [119.65, 26.66], [119.67, 26.63]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `江西省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[118.19, 29.4], [118.14, 29.42], [118.13, 29.47], [118.14, 29.49], [118.1, 29.53], [118.05, 29.54], [118.04, 29.57], [118, 29.58], [117.93, 29.55], [117.87, 29.55], [117.8, 29.57], [117.73, 29.55], [117.69, 29.56], [117.68, 29.6], [117.65, 29.61], [117.61, 29.59], [117.54, 29.59], [117.52, 29.63], [117.53, 29.65], [117.49, 29.66], [117.45, 29.69], [117.46, 29.75], [117.41, 29.8], [117.42, 29.85], [117.38, 29.84], [117.36, 29.81], [117.34, 29.85], [117.29, 29.82], [117.25, 29.83], [117.26, 29.88], [117.25, 29.92], [117.22, 29.93], [117.17, 29.92], [117.13, 29.9], [117.13, 29.86], [117.07, 29.83], [117.12, 29.8], [117.14, 29.78], [117.11, 29.75], [117.11, 29.71], [117.04, 29.68], [117, 29.68], [116.97, 29.66], [116.94, 29.65], [116.87, 29.61], [116.85, 29.58], [116.78, 29.57], [116.76, 29.6], [116.72, 29.56], [116.72, 29.59], [116.65, 29.64], [116.68, 29.68], [116.65, 29.69], [116.67, 29.71], [116.76, 29.8], [116.78, 29.79], [116.88, 29.89], [116.9, 29.95], [116.87, 29.98], [116.83, 29.96], [116.83, 30], [116.8, 30], [116.78, 30.03], [116.75, 30.06], [116.72, 30.05], [116.67, 30.08], [116.62, 30.07], [116.59, 30.05], [116.55, 29.91], [116.53, 29.9], [116.47, 29.9], [116.34, 29.84], [116.28, 29.79], [116.25, 29.79], [116.23, 29.82], [116.17, 29.83], [116.14, 29.82], [116.09, 29.8], [116.05, 29.76], [115.97, 29.72], [115.91, 29.72], [115.84, 29.75], [115.76, 29.79], [115.71, 29.84], [115.67, 29.85], [115.61, 29.84], [115.51, 29.84], [115.48, 29.81], [115.47, 29.74], [115.41, 29.69], [115.36, 29.65], [115.3, 29.64], [115.29, 29.62], [115.25, 29.66], [115.18, 29.65], [115.11, 29.68], [115.12, 29.66], [115.14, 29.65], [115.12, 29.6], [115.16, 29.58], [115.15, 29.51], [115.09, 29.53], [115.09, 29.56], [115.03, 29.55], [115, 29.57], [114.95, 29.54], [114.97, 29.52], [114.94, 29.49], [114.9, 29.51], [114.86, 29.48], [114.89, 29.44], [114.92, 29.45], [114.91, 29.47], [114.94, 29.49], [114.95, 29.47], [114.93, 29.42], [114.9, 29.4], [114.87, 29.4], [114.81, 29.38], [114.78, 29.39], [114.76, 29.36], [114.74, 29.39], [114.67, 29.4], [114.62, 29.38], [114.59, 29.35], [114.52, 29.33], [114.47, 29.32], [114.44, 29.34], [114.38, 29.32], [114.34, 29.33], [114.31, 29.37], [114.26, 29.34], [114.25, 29.23], [114.17, 29.22], [114.06, 29.2], [114.03, 29.15], [113.99, 29.13], [113.95, 29.09], [113.94, 29.05], [113.96, 29], [113.96, 28.98], [113.97, 28.94], [114.01, 28.96], [114.01, 28.92], [114.03, 28.89], [114.06, 28.9], [114.06, 28.87], [114.08, 28.83], [114.12, 28.84], [114.15, 28.83], [114.14, 28.78], [114.16, 28.76], [114.12, 28.62], [114.13, 28.61], [114.09, 28.56], [114.14, 28.53], [114.15, 28.51], [114.22, 28.48], [114.22, 28.47], [114.17, 28.43], [114.21, 28.4], [114.25, 28.4], [114.25, 28.32], [114.2, 28.29], [114.18, 28.25], [114.14, 28.25], [114.11, 28.21], [114.11, 28.18], [114.07, 28.17], [114.01, 28.17], [113.99, 28.16], [114.03, 28.08], [114.05, 28.06], [114.03, 28.03], [113.97, 28.04], [113.97, 28.02], [113.94, 28.02], [113.91, 27.99], [113.86, 28], [113.85, 27.97], [113.82, 27.98], [113.75, 27.93], [113.73, 27.87], [113.76, 27.86], [113.76, 27.8], [113.7, 27.74], [113.7, 27.72], [113.65, 27.66], [113.61, 27.63], [113.61, 27.59], [113.58, 27.55], [113.58, 27.52], [113.63, 27.5], [113.59, 27.47], [113.6, 27.43], [113.63, 27.41], [113.61, 27.39], [113.62, 27.35], [113.66, 27.35], [113.7, 27.33], [113.73, 27.35], [113.87, 27.38], [113.87, 27.35], [113.85, 27.31], [113.87, 27.29], [113.85, 27.22], [113.78, 27.14], [113.77, 27.1], [113.8, 27.1], [113.82, 27.04], [113.86, 27.02], [113.89, 26.96], [113.93, 26.95], [113.89, 26.9], [113.88, 26.86], [113.84, 26.81], [113.85, 26.77], [113.86, 26.66], [113.91, 26.61], [114, 26.62], [114.02, 26.59], [114.11, 26.57], [114.07, 26.48], [114.11, 26.48], [114.09, 26.46], [114.09, 26.41], [114.06, 26.41], [114.03, 26.38], [114.05, 26.34], [114.02, 26.29], [114.03, 26.27], [113.98, 26.24], [113.97, 26.21], [113.95, 26.19], [113.96, 26.15], [114.01, 26.18], [114.09, 26.17], [114.1, 26.19], [114.18, 26.21], [114.22, 26.2], [114.24, 26.15], [114.19, 26.12], [114.11, 26.1], [114.12, 26.09], [114.09, 26.07], [114.04, 26.08], [114.01, 26.02], [114.03, 25.98], [114.03, 25.89], [113.97, 25.84], [113.96, 25.78], [113.92, 25.74], [113.91, 25.7], [113.96, 25.61], [113.98, 25.6], [113.99, 25.53], [113.96, 25.53], [113.94, 25.44], [114, 25.44], [113.98, 25.42], [114.05, 25.36], [114.03, 25.33], [114.02, 25.27], [114.04, 25.25], [114.06, 25.28], [114.08, 25.28], [114.12, 25.3], [114.19, 25.32], [114.2, 25.3], [114.26, 25.29], [114.3, 25.3], [114.32, 25.34], [114.38, 25.32], [114.43, 25.34], [114.44, 25.38], [114.48, 25.37], [114.54, 25.42], [114.6, 25.39], [114.64, 25.32], [114.71, 25.32], [114.74, 25.27], [114.74, 25.23], [114.69, 25.21], [114.69, 25.17], [114.74, 25.16], [114.74, 25.12], [114.66, 25.1], [114.64, 25.07], [114.6, 25.08], [114.56, 25.08], [114.53, 25.02], [114.51, 25], [114.46, 25], [114.45, 24.98], [114.4, 24.95], [114.4, 24.88], [114.38, 24.86], [114.34, 24.81], [114.34, 24.75], [114.28, 24.72], [114.27, 24.7], [114.17, 24.69], [114.19, 24.66], [114.26, 24.64], [114.29, 24.62], [114.3, 24.58], [114.36, 24.58], [114.39, 24.56], [114.4, 24.5], [114.43, 24.49], [114.53, 24.56], [114.59, 24.54], [114.63, 24.58], [114.66, 24.58], [114.7, 24.53], [114.74, 24.57], [114.73, 24.61], [114.78, 24.61], [114.83, 24.59], [114.85, 24.6], [114.87, 24.56], [114.89, 24.58], [114.91, 24.66], [114.94, 24.65], [115, 24.68], [115.02, 24.67], [115.06, 24.7], [115.08, 24.7], [115.1, 24.67], [115.18, 24.71], [115.26, 24.73], [115.27, 24.75], [115.31, 24.76], [115.36, 24.74], [115.37, 24.77], [115.41, 24.79], [115.48, 24.76], [115.52, 24.7], [115.56, 24.68], [115.57, 24.62], [115.61, 24.63], [115.67, 24.6], [115.69, 24.55], [115.75, 24.55], [115.79, 24.57], [115.84, 24.56], [115.84, 24.58], [115.8, 24.63], [115.78, 24.66], [115.8, 24.71], [115.77, 24.71], [115.76, 24.75], [115.78, 24.77], [115.76, 24.79], [115.79, 24.86], [115.81, 24.86], [115.82, 24.91], [115.86, 24.89], [115.86, 24.86], [115.91, 24.88], [115.89, 24.9], [115.89, 24.94], [115.87, 24.96], [115.93, 24.96], [115.87, 25.02], [115.93, 25.05], [115.91, 25.08], [115.88, 25.09], [115.89, 25.13], [115.86, 25.17], [115.86, 25.21], [115.93, 25.24], [115.95, 25.29], [115.99, 25.29], [116.01, 25.32], [115.99, 25.37], [116.02, 25.44], [116.01, 25.49], [116.04, 25.51], [116.04, 25.55], [116.06, 25.56], [116.04, 25.62], [116.07, 25.65], [116.07, 25.7], [116.11, 25.7], [116.13, 25.76], [116.18, 25.78], [116.13, 25.82], [116.13, 25.86], [116.18, 25.89], [116.23, 25.91], [116.26, 25.9], [116.3, 25.92], [116.33, 25.96], [116.37, 25.96], [116.36, 25.99], [116.38, 26.03], [116.49, 26.11], [116.48, 26.17], [116.44, 26.16], [116.39, 26.17], [116.4, 26.2], [116.39, 26.24], [116.41, 26.3], [116.44, 26.31], [116.46, 26.35], [116.5, 26.36], [116.52, 26.41], [116.55, 26.4], [116.55, 26.37], [116.6, 26.37], [116.61, 26.43], [116.64, 26.48], [116.61, 26.48], [116.6, 26.51], [116.54, 26.56], [116.55, 26.58], [116.57, 26.65], [116.52, 26.68], [116.52, 26.72], [116.56, 26.77], [116.54, 26.8], [116.55, 26.84], [116.6, 26.89], [116.63, 26.93], [116.68, 26.98], [116.82, 27.02], [116.85, 27.01], [116.91, 27.03], [116.94, 27.02], [116.97, 27.06], [117.05, 27.1], [117.04, 27.15], [117.15, 27.24], [117.17, 27.29], [117.14, 27.3], [117.14, 27.32], [117.1, 27.33], [117.11, 27.39], [117.13, 27.42], [117.11, 27.46], [117.1, 27.53], [117.08, 27.57], [117.05, 27.54], [117.02, 27.56], [117.02, 27.59], [117, 27.63], [117.04, 27.67], [117.07, 27.67], [117.09, 27.63], [117.11, 27.65], [117.1, 27.67], [117.11, 27.69], [117.17, 27.68], [117.2, 27.68], [117.21, 27.71], [117.25, 27.72], [117.3, 27.76], [117.3, 27.83], [117.28, 27.85], [117.28, 27.87], [117.33, 27.89], [117.34, 27.86], [117.37, 27.88], [117.41, 27.89], [117.45, 27.94], [117.48, 27.93], [117.52, 27.98], [117.56, 27.97], [117.61, 27.86], [117.65, 27.85], [117.68, 27.82], [117.7, 27.83], [117.74, 27.8], [117.79, 27.86], [117.79, 27.9], [117.86, 27.95], [117.91, 27.95], [117.94, 27.97], [117.97, 27.96], [118, 27.99], [118.1, 27.97], [118.09, 28], [118.13, 28.02], [118.12, 28.04], [118.15, 28.06], [118.2, 28.05], [118.24, 28.08], [118.36, 28.09], [118.36, 28.16], [118.38, 28.19], [118.34, 28.19], [118.31, 28.22], [118.42, 28.29], [118.43, 28.29], [118.48, 28.33], [118.46, 28.38], [118.43, 28.4], [118.46, 28.42], [118.47, 28.48], [118.41, 28.5], [118.43, 28.52], [118.41, 28.56], [118.43, 28.62], [118.43, 28.62], [118.43, 28.68], [118.4, 28.7], [118.36, 28.81], [118.3, 28.83], [118.27, 28.92], [118.2, 28.9], [118.23, 28.94], [118.17, 28.99], [118.13, 28.98], [118.12, 29.01], [118.12, 29.01], [118.1, 29], [118.07, 29.05], [118.08, 29.07], [118.04, 29.1], [118.05, 29.15], [118.03, 29.17], [118.04, 29.21], [118.07, 29.22], [118.08, 29.29], [118.14, 29.28], [118.18, 29.3], [118.17, 29.31], [118.21, 29.34], [118.19, 29.4]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `山东省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[116.37, 34.64], [116.39, 34.71], [116.36, 34.72], [116.37, 34.75], [116.4, 34.76], [116.41, 34.85], [116.45, 34.9], [116.56, 34.91], [116.61, 34.92], [116.62, 34.94], [116.68, 34.94], [116.78, 34.92], [116.79, 34.98], [116.82, 34.97], [116.82, 34.93], [116.86, 34.93], [116.92, 34.89], [116.93, 34.84], [116.97, 34.84], [116.98, 34.82], [116.95, 34.81], [116.97, 34.77], [117.02, 34.76], [117.07, 34.71], [117.06, 34.68], [117.07, 34.64], [117.1, 34.65], [117.15, 34.56], [117.14, 34.53], [117.17, 34.43], [117.25, 34.45], [117.25, 34.49], [117.27, 34.5], [117.27, 34.53], [117.3, 34.54], [117.27, 34.56], [117.31, 34.56], [117.31, 34.56], [117.32, 34.57], [117.32, 34.57], [117.33, 34.57], [117.33, 34.57], [117.37, 34.58], [117.4, 34.57], [117.4, 34.55], [117.47, 34.48], [117.54, 34.47], [117.59, 34.46], [117.61, 34.49], [117.66, 34.5], [117.68, 34.55], [117.8, 34.52], [117.79, 34.58], [117.79, 34.65], [117.9, 34.64], [117.91, 34.67], [117.95, 34.68], [118.05, 34.65], [118.08, 34.66], [118.11, 34.61], [118.08, 34.57], [118.19, 34.54], [118.16, 34.5], [118.13, 34.48], [118.18, 34.45], [118.18, 34.38], [118.22, 34.38], [118.22, 34.41], [118.28, 34.4], [118.29, 34.42], [118.38, 34.42], [118.4, 34.43], [118.42, 34.47], [118.44, 34.51], [118.42, 34.6], [118.44, 34.63], [118.47, 34.62], [118.46, 34.66], [118.55, 34.71], [118.6, 34.71], [118.61, 34.69], [118.66, 34.69], [118.69, 34.68], [118.74, 34.69], [118.78, 34.72], [118.76, 34.74], [118.72, 34.75], [118.74, 34.79], [118.77, 34.79], [118.8, 34.84], [118.81, 34.87], [118.86, 34.94], [118.86, 35.03], [118.93, 35.05], [118.94, 35.04], [119.03, 35.06], [119.11, 35.06], [119.14, 35.1], [119.22, 35.11], [119.25, 35.12], [119.29, 35.12], [119.31, 35.08], [119.35, 35.08], [119.37, 35.08], [119.43, 35.12], [119.4, 35.14], [119.41, 35.23], [119.45, 35.29], [119.49, 35.32], [119.54, 35.3], [119.54, 35.35], [119.59, 35.37], [119.58, 35.41], [119.62, 35.46], [119.66, 35.56], [119.66, 35.59], [119.72, 35.62], [119.75, 35.62], [119.77, 35.58], [119.78, 35.58], [119.79, 35.62], [119.82, 35.65], [119.83, 35.62], [119.87, 35.61], [119.93, 35.64], [119.91, 35.66], [119.95, 35.73], [119.92, 35.74], [119.93, 35.76], [119.96, 35.76], [120.01, 35.71], [120.05, 35.79], [120.03, 35.81], [120.06, 35.87], [120.11, 35.89], [120.13, 35.91], [120.15, 35.91], [120.21, 35.95], [120.17, 35.89], [120.2, 35.89], [120.21, 35.92], [120.27, 35.97], [120.31, 35.97], [120.32, 36], [120.29, 36.02], [120.29, 36.01], [120.25, 35.99], [120.26, 36.03], [120.2, 36], [120.23, 36.03], [120.24, 36.06], [120.18, 36.07], [120.15, 36.1], [120.12, 36.1], [120.11, 36.13], [120.14, 36.14], [120.14, 36.17], [120.18, 36.2], [120.22, 36.21], [120.22, 36.19], [120.26, 36.2], [120.26, 36.18], [120.31, 36.19], [120.3, 36.23], [120.32, 36.23], [120.36, 36.2], [120.36, 36.17], [120.29, 36.05], [120.34, 36.06], [120.43, 36.06], [120.47, 36.09], [120.55, 36.09], [120.55, 36.11], [120.59, 36.1], [120.62, 36.12], [120.64, 36.11], [120.67, 36.13], [120.71, 36.13], [120.7, 36.16], [120.7, 36.2], [120.68, 36.24], [120.69, 36.28], [120.66, 36.28], [120.66, 36.33], [120.74, 36.33], [120.69, 36.39], [120.76, 36.46], [120.83, 36.47], [120.84, 36.46], [120.86, 36.42], [120.85, 36.4], [120.87, 36.37], [120.91, 36.41], [120.92, 36.42], [120.91, 36.45], [120.94, 36.45], [120.97, 36.47], [120.95, 36.51], [120.98, 36.55], [120.96, 36.56], [120.91, 36.57], [120.88, 36.6], [120.85, 36.62], [120.88, 36.63], [120.93, 36.61], [120.96, 36.58], [121.03, 36.57], [121.08, 36.61], [121.16, 36.65], [121.25, 36.67], [121.3, 36.7], [121.31, 36.7], [121.36, 36.71], [121.4, 36.7], [121.39, 36.74], [121.45, 36.75], [121.5, 36.8], [121.51, 36.8], [121.57, 36.83], [121.55, 36.81], [121.49, 36.79], [121.53, 36.74], [121.58, 36.74], [121.56, 36.76], [121.65, 36.72], [121.63, 36.8], [121.68, 36.82], [121.73, 36.83], [121.76, 36.85], [121.77, 36.87], [121.93, 36.93], [121.97, 36.94], [122.01, 36.96], [122.04, 36.87], [122.05, 36.9], [122.09, 36.91], [122.12, 36.94], [122.12, 36.94], [122.14, 36.94], [122.12, 36.89], [122.18, 36.89], [122.19, 36.87], [122.17, 36.84], [122.22, 36.85], [122.28, 36.84], [122.28, 36.84], [122.34, 36.83], [122.38, 36.84], [122.38, 36.87], [122.42, 36.86], [122.45, 36.88], [122.45, 36.89], [122.43, 36.91], [122.48, 36.91], [122.49, 36.89], [122.53, 36.9], [122.56, 36.97], [122.54, 37], [122.58, 37.04], [122.58, 37.05], [122.49, 37.03], [122.47, 37.04], [122.48, 37.06], [122.48, 37.13], [122.53, 37.15], [122.58, 37.15], [122.57, 37.18], [122.62, 37.19], [122.59, 37.26], [122.57, 37.26], [122.57, 37.3], [122.61, 37.34], [122.61, 37.36], [122.65, 37.39], [122.69, 37.37], [122.71, 37.39], [122.7, 37.42], [122.68, 37.41], [122.64, 37.43], [122.55, 37.41], [122.5, 37.41], [122.49, 37.43], [122.42, 37.41], [122.34, 37.41], [122.28, 37.43], [122.29, 37.45], [122.25, 37.47], [122.19, 37.46], [122.17, 37.44], [122.13, 37.5], [122.16, 37.52], [122.15, 37.56], [122.09, 37.55], [122.08, 37.54], [122.02, 37.53], [122, 37.49], [121.92, 37.47], [121.77, 37.47], [121.67, 37.47], [121.64, 37.49], [121.58, 37.46], [121.57, 37.44], [121.48, 37.48], [121.46, 37.52], [121.4, 37.56], [121.4, 37.59], [121.44, 37.59], [121.39, 37.63], [121.35, 37.64], [121.36, 37.6], [121.3, 37.58], [121.22, 37.58], [121.17, 37.6], [121.15, 37.63], [121.16, 37.65], [121.14, 37.66], [121.16, 37.7], [121.14, 37.72], [121.04, 37.72], [120.99, 37.76], [120.94, 37.79], [120.94, 37.82], [120.87, 37.83], [120.85, 37.83], [120.84, 37.82], [120.73, 37.83], [120.66, 37.79], [120.63, 37.8], [120.59, 37.76], [120.52, 37.75], [120.45, 37.76], [120.37, 37.7], [120.23, 37.69], [120.22, 37.67], [120.27, 37.66], [120.27, 37.64], [120.22, 37.62], [120.21, 37.59], [120.25, 37.56], [120.22, 37.53], [120.14, 37.48], [120.09, 37.47], [120.06, 37.45], [120.01, 37.44], [119.95, 37.42], [119.93, 37.39], [119.84, 37.38], [119.84, 37.35], [119.88, 37.31], [119.89, 37.26], [119.87, 37.23], [119.83, 37.23], [119.81, 37.2], [119.74, 37.13], [119.69, 37.14], [119.68, 37.16], [119.58, 37.13], [119.49, 37.13], [119.43, 37.13], [119.36, 37.13], [119.33, 37.12], [119.3, 37.14], [119.3, 37.2], [119.21, 37.22], [119.19, 37.26], [119.2, 37.28], [119.14, 37.23], [119.13, 37.25], [119.09, 37.26], [119.08, 37.24], [119.05, 37.25], [119.04, 37.3], [119, 37.32], [118.94, 37.5], [118.94, 37.53], [118.99, 37.62], [119.02, 37.64], [119.15, 37.66], [119.24, 37.65], [119.26, 37.66], [119.28, 37.69], [119.31, 37.81], [119.29, 37.87], [119.24, 37.88], [119.21, 37.84], [119.16, 37.82], [119.13, 37.85], [119.11, 37.92], [119, 38], [118.97, 38.09], [118.91, 38.14], [118.81, 38.16], [118.7, 38.15], [118.63, 38.14], [118.61, 38.13], [118.6, 38.08], [118.55, 38.06], [118.53, 38.06], [118.52, 38.09], [118.5, 38.11], [118.45, 38.12], [118.43, 38.11], [118.4, 38.12], [118.33, 38.13], [118.22, 38.15], [118.18, 38.19], [118.11, 38.21], [118.05, 38.21], [118.02, 38.2], [117.9, 38.28], [117.9, 38.3], [117.85, 38.26], [117.81, 38.23], [117.79, 38.18], [117.77, 38.16], [117.77, 38.13], [117.75, 38.13], [117.7, 38.08], [117.59, 38.07], [117.56, 38.05], [117.56, 38.05], [117.52, 37.99], [117.51, 37.94], [117.48, 37.91], [117.44, 37.85], [117.4, 37.84], [117.32, 37.86], [117.27, 37.84], [117.19, 37.85], [117.15, 37.84], [117.07, 37.85], [117.03, 37.83], [116.92, 37.85], [116.84, 37.84], [116.8, 37.85], [116.75, 37.79], [116.75, 37.77], [116.72, 37.74], [116.68, 37.73], [116.66, 37.69], [116.6, 37.62], [116.58, 37.61], [116.48, 37.52], [116.45, 37.5], [116.43, 37.47], [116.38, 37.52], [116.38, 37.52], [116.38, 37.52], [116.38, 37.52], [116.37, 37.57], [116.34, 37.58], [116.3, 37.55], [116.28, 37.52], [116.29, 37.48], [116.28, 37.47], [116.24, 37.49], [116.24, 37.49], [116.22, 37.48], [116.24, 37.45], [116.23, 37.43], [116.29, 37.4], [116.24, 37.36], [116.19, 37.37], [116.17, 37.38], [116.11, 37.37], [116.09, 37.37], [116.02, 37.36], [115.98, 37.34], [115.97, 37.24], [115.91, 37.21], [115.91, 37.18], [115.88, 37.15], [115.89, 37.11], [115.86, 37.06], [115.78, 36.99], [115.8, 36.97], [115.76, 36.9], [115.71, 36.88], [115.68, 36.81], [115.52, 36.76], [115.48, 36.76], [115.45, 36.7], [115.42, 36.69], [115.37, 36.62], [115.36, 36.63], [115.33, 36.55], [115.27, 36.5], [115.29, 36.46], [115.32, 36.45], [115.3, 36.41], [115.34, 36.4], [115.37, 36.34], [115.37, 36.31], [115.42, 36.32], [115.42, 36.29], [115.46, 36.28], [115.47, 36.26], [115.47, 36.26], [115.47, 36.25], [115.48, 36.15], [115.48, 36.13], [115.45, 36.05], [115.45, 36.01], [115.36, 35.97], [115.35, 35.94], [115.36, 35.89], [115.34, 35.8], [115.36, 35.78], [115.41, 35.81], [115.46, 35.87], [115.49, 35.88], [115.5, 35.9], [115.51, 35.9], [115.51, 35.89], [115.58, 35.92], [115.65, 35.92], [115.7, 35.97], [115.77, 35.97], [115.78, 35.99], [115.82, 36.01], [115.86, 36], [115.9, 36.03], [115.99, 36.05], [116.06, 36.1], [116.1, 36.11], [116.06, 36.03], [116.05, 35.97], [115.98, 35.97], [115.91, 35.96], [115.91, 35.93], [115.87, 35.92], [115.88, 35.88], [115.86, 35.86], [115.82, 35.84], [115.77, 35.85], [115.73, 35.83], [115.7, 35.79], [115.69, 35.75], [115.62, 35.74], [115.53, 35.73], [115.49, 35.71], [115.38, 35.57], [115.34, 35.55], [115.36, 35.49], [115.31, 35.48], [115.24, 35.42], [115.17, 35.43], [115.13, 35.42], [115.12, 35.4], [115.09, 35.42], [115.07, 35.37], [115.04, 35.38], [114.96, 35.26], [114.93, 35.24], [114.93, 35.2], [114.86, 35.18], [114.84, 35.15], [114.88, 35.1], [114.84, 35.08], [114.82, 35.05], [114.85, 35.04], [114.82, 35.01], [114.88, 35], [114.92, 34.97], [114.95, 34.99], [115.01, 34.99], [115.03, 34.97], [115.08, 35], [115.13, 35], [115.16, 34.96], [115.22, 34.96], [115.21, 34.91], [115.25, 34.91], [115.24, 34.88], [115.26, 34.85], [115.32, 34.86], [115.43, 34.81], [115.45, 34.74], [115.43, 34.73], [115.46, 34.64], [115.52, 34.58], [115.55, 34.57], [115.62, 34.57], [115.69, 34.56], [115.7, 34.59], [115.79, 34.58], [115.83, 34.56], [115.84, 34.57], [115.98, 34.59], [115.99, 34.62], [116.04, 34.59], [116.1, 34.61], [116.13, 34.56], [116.16, 34.55], [116.2, 34.58], [116.25, 34.55], [116.29, 34.61], [116.32, 34.6], [116.33, 34.62], [116.37, 34.64]]], [[[120.73, 37.95], [120.72, 37.92], [120.76, 37.9], [120.76, 37.92], [120.73, 37.95]]], [[[120.69, 37.98], [120.73, 37.96], [120.72, 37.99], [120.69, 37.98]]], [[[120.99, 36.41], [120.98, 36.43], [120.95, 36.41], [120.99, 36.41]]], [[[120.75, 38.15], [120.79, 38.16], [120.74, 38.2], [120.75, 38.15]]], [[[120.92, 38.35], [120.91, 38.37], [120.9, 38.36], [120.92, 38.35]]], [[[120.16, 35.77], [120.17, 35.74], [120.19, 35.76], [120.17, 35.79], [120.16, 35.77]]], [[[120.63, 37.95], [120.63, 37.98], [120.6, 37.98], [120.63, 37.95]]], [[[120.8, 38.28], [120.85, 38.31], [120.82, 38.32], [120.8, 38.28]]], [[[121.49, 37.58], [121.49, 37.58], [121.49, 37.58], [121.49, 37.58], [121.49, 37.58]]], [[[121.49, 37.58], [121.49, 37.58], [121.49, 37.58], [121.49, 37.58]]], [[[121.49, 37.58], [121.49, 37.58], [121.49, 37.58], [121.49, 37.58], [121.49, 37.58], [121.49, 37.58]]], [[[115.5, 35.9], [115.49, 35.88], [115.51, 35.89], [115.51, 35.9], [115.5, 35.9]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `河南省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[112.72, 32.36], [112.74, 32.36], [112.78, 32.36], [112.86, 32.4], [112.89, 32.38], [112.91, 32.39], [112.99, 32.38], [113, 32.42], [113.03, 32.43], [113.08, 32.39], [113.11, 32.4], [113.12, 32.38], [113.16, 32.38], [113.16, 32.41], [113.21, 32.43], [113.24, 32.41], [113.33, 32.34], [113.32, 32.33], [113.35, 32.29], [113.38, 32.3], [113.43, 32.27], [113.51, 32.32], [113.62, 32.36], [113.65, 32.41], [113.7, 32.42], [113.74, 32.41], [113.77, 32.37], [113.75, 32.33], [113.77, 32.3], [113.77, 32.28], [113.76, 32.28], [113.75, 32.27], [113.74, 32.26], [113.75, 32.22], [113.78, 32.18], [113.75, 32.12], [113.72, 32.12], [113.73, 32.08], [113.79, 32.04], [113.76, 31.99], [113.82, 31.96], [113.81, 31.93], [113.83, 31.92], [113.83, 31.88], [113.85, 31.84], [113.89, 31.85], [113.91, 31.88], [113.96, 31.85], [113.95, 31.79], [113.99, 31.75], [114.02, 31.77], [114.09, 31.78], [114.12, 31.81], [114.13, 31.84], [114.19, 31.85], [114.24, 31.83], [114.29, 31.75], [114.35, 31.76], [114.4, 31.75], [114.44, 31.73], [114.53, 31.74], [114.55, 31.77], [114.59, 31.76], [114.57, 31.66], [114.55, 31.62], [114.56, 31.56], [114.57, 31.55], [114.62, 31.59], [114.64, 31.58], [114.7, 31.53], [114.78, 31.52], [114.79, 31.48], [114.83, 31.46], [114.87, 31.48], [114.88, 31.47], [114.96, 31.49], [115, 31.47], [115.02, 31.53], [115.1, 31.51], [115.11, 31.53], [115.11, 31.57], [115.13, 31.6], [115.16, 31.6], [115.21, 31.56], [115.24, 31.56], [115.22, 31.52], [115.21, 31.44], [115.25, 31.42], [115.25, 31.39], [115.3, 31.38], [115.34, 31.4], [115.37, 31.41], [115.39, 31.45], [115.37, 31.5], [115.42, 31.53], [115.44, 31.59], [115.49, 31.61], [115.48, 31.64], [115.5, 31.67], [115.53, 31.7], [115.55, 31.7], [115.68, 31.78], [115.73, 31.77], [115.77, 31.79], [115.81, 31.77], [115.81, 31.77], [115.85, 31.79], [115.89, 31.78], [115.91, 31.81], [115.89, 31.83], [115.89, 31.86], [115.92, 31.92], [115.91, 31.94], [115.93, 32], [115.92, 32.05], [115.94, 32.17], [115.91, 32.23], [115.9, 32.39], [115.87, 32.46], [115.88, 32.49], [115.85, 32.5], [115.88, 32.54], [115.91, 32.57], [115.89, 32.58], [115.86, 32.54], [115.79, 32.47], [115.77, 32.51], [115.74, 32.48], [115.7, 32.5], [115.67, 32.41], [115.66, 32.43], [115.63, 32.41], [115.6, 32.43], [115.57, 32.42], [115.52, 32.44], [115.51, 32.47], [115.51, 32.47], [115.5, 32.49], [115.41, 32.55], [115.41, 32.58], [115.3, 32.55], [115.31, 32.58], [115.27, 32.58], [115.24, 32.59], [115.2, 32.59], [115.18, 32.67], [115.18, 32.73], [115.19, 32.77], [115.21, 32.79], [115.19, 32.81], [115.2, 32.86], [115.16, 32.86], [115.14, 32.9], [115.03, 32.91], [115.04, 32.93], [115.01, 32.94], [114.94, 32.94], [114.92, 32.97], [114.88, 32.99], [114.89, 33.02], [114.93, 33.02], [114.91, 33.08], [114.9, 33.09], [114.9, 33.13], [114.93, 33.15], [114.97, 33.15], [114.99, 33.1], [115.04, 33.09], [115.17, 33.09], [115.19, 33.12], [115.25, 33.14], [115.29, 33.13], [115.3, 33.15], [115.3, 33.2], [115.34, 33.26], [115.34, 33.3], [115.36, 33.3], [115.37, 33.34], [115.34, 33.37], [115.31, 33.38], [115.33, 33.4], [115.32, 33.43], [115.32, 33.46], [115.35, 33.45], [115.35, 33.5], [115.37, 33.52], [115.39, 33.51], [115.42, 33.56], [115.46, 33.57], [115.51, 33.55], [115.56, 33.58], [115.64, 33.59], [115.6, 33.66], [115.6, 33.72], [115.56, 33.77], [115.58, 33.79], [115.61, 33.78], [115.63, 33.87], [115.55, 33.87], [115.58, 33.95], [115.58, 33.97], [115.61, 34.03], [115.64, 34.03], [115.66, 34.06], [115.71, 34.06], [115.74, 34.08], [115.77, 34.06], [115.81, 34.06], [115.85, 34.03], [115.85, 34], [115.88, 34], [115.88, 34.03], [115.9, 34.01], [115.96, 34.01], [116, 33.97], [115.98, 33.92], [116.06, 33.86], [116.06, 33.8], [116.07, 33.78], [116.1, 33.78], [116.13, 33.75], [116.16, 33.71], [116.23, 33.74], [116.26, 33.73], [116.32, 33.77], [116.39, 33.78], [116.41, 33.81], [116.44, 33.8], [116.44, 33.85], [116.49, 33.87], [116.56, 33.88], [116.57, 33.91], [116.63, 33.89], [116.64, 33.9], [116.64, 33.98], [116.6, 34.01], [116.6, 34.01], [116.58, 34.07], [116.58, 34.07], [116.53, 34.12], [116.54, 34.15], [116.57, 34.17], [116.54, 34.2], [116.55, 34.24], [116.58, 34.27], [116.56, 34.29], [116.52, 34.3], [116.46, 34.27], [116.41, 34.27], [116.41, 34.27], [116.37, 34.27], [116.36, 34.32], [116.3, 34.34], [116.26, 34.38], [116.21, 34.38], [116.22, 34.4], [116.18, 34.43], [116.16, 34.46], [116.18, 34.5], [116.2, 34.51], [116.19, 34.54], [116.2, 34.58], [116.16, 34.55], [116.13, 34.56], [116.1, 34.61], [116.04, 34.59], [115.99, 34.62], [115.98, 34.59], [115.84, 34.57], [115.83, 34.56], [115.79, 34.58], [115.7, 34.59], [115.69, 34.56], [115.62, 34.57], [115.55, 34.57], [115.52, 34.58], [115.46, 34.64], [115.43, 34.73], [115.45, 34.74], [115.43, 34.81], [115.32, 34.86], [115.26, 34.85], [115.24, 34.88], [115.25, 34.91], [115.21, 34.91], [115.22, 34.96], [115.16, 34.96], [115.13, 35], [115.08, 35], [115.03, 34.97], [115.01, 34.99], [114.95, 34.99], [114.92, 34.97], [114.88, 35], [114.82, 35.01], [114.85, 35.04], [114.82, 35.05], [114.84, 35.08], [114.88, 35.1], [114.84, 35.15], [114.86, 35.18], [114.93, 35.2], [114.93, 35.24], [114.96, 35.26], [115.04, 35.38], [115.07, 35.37], [115.09, 35.42], [115.12, 35.4], [115.13, 35.42], [115.17, 35.43], [115.24, 35.42], [115.31, 35.48], [115.36, 35.49], [115.34, 35.55], [115.38, 35.57], [115.49, 35.71], [115.53, 35.73], [115.62, 35.74], [115.69, 35.75], [115.7, 35.79], [115.73, 35.83], [115.77, 35.85], [115.82, 35.84], [115.86, 35.86], [115.88, 35.88], [115.87, 35.92], [115.91, 35.93], [115.91, 35.96], [115.98, 35.97], [116.05, 35.97], [116.06, 36.03], [116.1, 36.11], [116.06, 36.1], [115.99, 36.05], [115.9, 36.03], [115.86, 36], [115.82, 36.01], [115.78, 35.99], [115.77, 35.97], [115.7, 35.97], [115.65, 35.92], [115.58, 35.92], [115.51, 35.89], [115.49, 35.88], [115.46, 35.87], [115.41, 35.81], [115.36, 35.78], [115.34, 35.8], [115.36, 35.89], [115.35, 35.94], [115.36, 35.97], [115.45, 36.01], [115.45, 36.05], [115.48, 36.13], [115.48, 36.15], [115.47, 36.17], [115.45, 36.15], [115.38, 36.13], [115.37, 36.1], [115.31, 36.09], [115.3, 36.13], [115.28, 36.14], [115.24, 36.19], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.2, 36.21], [115.18, 36.19], [115.13, 36.21], [115.1, 36.17], [115.06, 36.18], [115.05, 36.16], [115.05, 36.11], [115, 36.07], [114.91, 36.05], [114.93, 36.09], [114.91, 36.14], [114.86, 36.14], [114.86, 36.13], [114.77, 36.12], [114.73, 36.16], [114.72, 36.14], [114.64, 36.14], [114.59, 36.12], [114.59, 36.14], [114.53, 36.17], [114.48, 36.18], [114.47, 36.2], [114.42, 36.21], [114.41, 36.22], [114.36, 36.23], [114.35, 36.26], [114.3, 36.25], [114.26, 36.26], [114.24, 36.25], [114.21, 36.27], [114.2, 36.25], [114.17, 36.25], [114.17, 36.25], [114.18, 36.26], [114.13, 36.28], [114.08, 36.27], [114.04, 36.3], [114.06, 36.33], [114, 36.33], [113.98, 36.32], [113.96, 36.35], [113.91, 36.31], [113.88, 36.35], [113.85, 36.35], [113.86, 36.33], [113.81, 36.33], [113.76, 36.37], [113.73, 36.36], [113.74, 36.32], [113.71, 36.3], [113.72, 36.26], [113.68, 36.22], [113.7, 36.18], [113.65, 36.17], [113.71, 36.15], [113.71, 36.13], [113.66, 36.13], [113.67, 36.12], [113.69, 36.06], [113.66, 36.03], [113.69, 36.03], [113.68, 35.99], [113.65, 35.99], [113.65, 35.93], [113.64, 35.87], [113.66, 35.84], [113.58, 35.82], [113.6, 35.8], [113.59, 35.74], [113.59, 35.69], [113.62, 35.67], [113.63, 35.63], [113.58, 35.63], [113.55, 35.66], [113.56, 35.62], [113.51, 35.57], [113.5, 35.53], [113.44, 35.51], [113.39, 35.51], [113.35, 35.47], [113.31, 35.48], [113.3, 35.43], [113.24, 35.45], [113.19, 35.45], [113.19, 35.41], [113.17, 35.41], [113.15, 35.35], [113.13, 35.33], [113.07, 35.35], [113, 35.36], [112.99, 35.34], [112.99, 35.3], [112.94, 35.28], [112.93, 35.26], [112.88, 35.24], [112.82, 35.26], [112.77, 35.21], [112.72, 35.21], [112.63, 35.26], [112.64, 35.23], [112.51, 35.22], [112.39, 35.24], [112.37, 35.22], [112.29, 35.22], [112.3, 35.25], [112.24, 35.23], [112.22, 35.25], [112.14, 35.27], [112.06, 35.28], [112.08, 35.22], [112.04, 35.19], [112.07, 35.15], [112.06, 35.1], [112.06, 35.06], [112.04, 35.05], [112.02, 35.07], [111.98, 35.07], [111.93, 35.08], [111.81, 35.06], [111.81, 35.03], [111.74, 35], [111.66, 34.98], [111.68, 34.95], [111.65, 34.94], [111.62, 34.89], [111.59, 34.88], [111.57, 34.84], [111.54, 34.85], [111.5, 34.83], [111.44, 34.84], [111.39, 34.82], [111.35, 34.83], [111.29, 34.81], [111.26, 34.82], [111.23, 34.79], [111.15, 34.81], [111.12, 34.76], [111.04, 34.74], [110.98, 34.71], [110.92, 34.73], [110.9, 34.67], [110.88, 34.64], [110.82, 34.62], [110.79, 34.65], [110.75, 34.65], [110.71, 34.61], [110.61, 34.61], [110.53, 34.58], [110.49, 34.61], [110.42, 34.59], [110.38, 34.6], [110.37, 34.57], [110.4, 34.56], [110.37, 34.54], [110.36, 34.52], [110.4, 34.43], [110.4, 34.43], [110.47, 34.39], [110.5, 34.34], [110.45, 34.29], [110.43, 34.29], [110.44, 34.24], [110.51, 34.22], [110.55, 34.21], [110.56, 34.19], [110.62, 34.18], [110.64, 34.16], [110.61, 34.11], [110.59, 34.1], [110.59, 34.02], [110.62, 34.04], [110.67, 33.97], [110.67, 33.94], [110.63, 33.93], [110.63, 33.91], [110.59, 33.89], [110.61, 33.85], [110.66, 33.85], [110.71, 33.83], [110.74, 33.8], [110.78, 33.8], [110.82, 33.75], [110.83, 33.71], [110.82, 33.69], [110.88, 33.63], [110.97, 33.61], [111, 33.58], [111, 33.54], [111.03, 33.48], [111.03, 33.47], [111, 33.44], [111.03, 33.38], [111.03, 33.33], [110.98, 33.26], [111.05, 33.2], [111.05, 33.17], [111.09, 33.18], [111.13, 33.16], [111.15, 33.12], [111.18, 33.12], [111.19, 33.07], [111.15, 33.04], [111.22, 33.04], [111.26, 33.01], [111.27, 32.97], [111.24, 32.93], [111.26, 32.88], [111.28, 32.9], [111.29, 32.86], [111.38, 32.83], [111.41, 32.76], [111.48, 32.76], [111.46, 32.73], [111.51, 32.67], [111.53, 32.63], [111.58, 32.59], [111.64, 32.63], [111.65, 32.61], [111.71, 32.61], [111.81, 32.54], [111.86, 32.53], [111.89, 32.5], [111.95, 32.52], [111.98, 32.47], [112.01, 32.45], [112.06, 32.47], [112.08, 32.43], [112.16, 32.38], [112.15, 32.41], [112.17, 32.39], [112.21, 32.39], [112.33, 32.32], [112.36, 32.37], [112.39, 32.37], [112.45, 32.34], [112.48, 32.38], [112.53, 32.38], [112.55, 32.4], [112.59, 32.38], [112.61, 32.39], [112.65, 32.37], [112.72, 32.36]]], [[[113.77, 32.28], [113.77, 32.3], [113.75, 32.27], [113.76, 32.28], [113.77, 32.28]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `湖北省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[111.05, 33.17], [111.03, 33.18], [111.04, 33.19], [111.05, 33.2], [110.98, 33.26], [110.96, 33.25], [110.92, 33.2], [110.87, 33.21], [110.83, 33.2], [110.82, 33.16], [110.75, 33.15], [110.7, 33.1], [110.65, 33.16], [110.62, 33.14], [110.59, 33.17], [110.58, 33.25], [110.54, 33.26], [110.47, 33.17], [110.4, 33.18], [110.4, 33.18], [110.37, 33.19], [110.34, 33.16], [110.29, 33.17], [110.22, 33.16], [110.16, 33.21], [110.03, 33.19], [110, 33.21], [109.97, 33.2], [109.92, 33.23], [109.85, 33.25], [109.81, 33.24], [109.73, 33.23], [109.69, 33.25], [109.65, 33.25], [109.62, 33.28], [109.61, 33.24], [109.51, 33.24], [109.5, 33.21], [109.44, 33.15], [109.47, 33.14], [109.52, 33.14], [109.58, 33.11], [109.69, 33.12], [109.7, 33.1], [109.79, 33.07], [109.79, 32.99], [109.76, 32.91], [109.79, 32.88], [109.85, 32.89], [109.86, 32.91], [109.91, 32.9], [109.93, 32.89], [109.99, 32.89], [110.05, 32.85], [110.11, 32.83], [110.14, 32.8], [110.13, 32.78], [110.16, 32.77], [110.16, 32.68], [110.21, 32.63], [110.15, 32.59], [110.12, 32.62], [110.09, 32.62], [110.08, 32.58], [110.02, 32.55], [109.97, 32.58], [109.91, 32.59], [109.82, 32.58], [109.75, 32.59], [109.73, 32.61], [109.63, 32.6], [109.62, 32.57], [109.64, 32.54], [109.58, 32.51], [109.53, 32.43], [109.53, 32.41], [109.5, 32.39], [109.51, 32.34], [109.5, 32.3], [109.53, 32.27], [109.55, 32.23], [109.59, 32.22], [109.6, 32.2], [109.59, 32.16], [109.62, 32.11], [109.59, 32.05], [109.59, 32.01], [109.63, 31.96], [109.62, 31.93], [109.58, 31.9], [109.6, 31.89], [109.63, 31.82], [109.63, 31.8], [109.59, 31.79], [109.59, 31.73], [109.62, 31.71], [109.68, 31.72], [109.73, 31.7], [109.74, 31.63], [109.76, 31.6], [109.75, 31.6], [109.73, 31.55], [109.84, 31.56], [109.89, 31.52], [109.97, 31.51], [109.95, 31.47], [109.99, 31.47], [110.04, 31.44], [110.05, 31.41], [110.12, 31.41], [110.16, 31.31], [110.16, 31.28], [110.18, 31.18], [110.2, 31.16], [110.18, 31.12], [110.15, 31.12], [110.12, 31.09], [110.12, 31.03], [110.14, 31.03], [110.14, 30.99], [110.17, 30.98], [110.15, 30.95], [110.15, 30.91], [110.08, 30.8], [110.05, 30.8], [110.02, 30.83], [110.01, 30.88], [109.94, 30.88], [109.89, 30.9], [109.83, 30.86], [109.78, 30.85], [109.7, 30.78], [109.66, 30.76], [109.66, 30.74], [109.63, 30.7], [109.59, 30.69], [109.57, 30.65], [109.54, 30.64], [109.54, 30.66], [109.44, 30.6], [109.42, 30.56], [109.35, 30.49], [109.34, 30.52], [109.36, 30.55], [109.31, 30.6], [109.3, 30.63], [109.25, 30.58], [109.19, 30.55], [109.19, 30.55], [109.14, 30.52], [109.1, 30.57], [109.09, 30.58], [109.11, 30.61], [109.11, 30.65], [109.07, 30.64], [109.04, 30.66], [109.01, 30.63], [108.97, 30.63], [108.89, 30.57], [108.84, 30.5], [108.81, 30.49], [108.79, 30.51], [108.74, 30.49], [108.7, 30.54], [108.69, 30.59], [108.64, 30.58], [108.65, 30.54], [108.57, 30.47], [108.56, 30.49], [108.51, 30.5], [108.47, 30.49], [108.43, 30.49], [108.41, 30.44], [108.43, 30.42], [108.4, 30.38], [108.43, 30.35], [108.46, 30.36], [108.5, 30.31], [108.52, 30.31], [108.54, 30.27], [108.58, 30.26], [108.55, 30.16], [108.57, 30.16], [108.55, 30.1], [108.51, 30.06], [108.53, 30.05], [108.54, 29.98], [108.52, 29.94], [108.52, 29.89], [108.47, 29.86], [108.43, 29.88], [108.37, 29.84], [108.42, 29.82], [108.42, 29.77], [108.44, 29.78], [108.44, 29.74], [108.46, 29.74], [108.5, 29.71], [108.5, 29.73], [108.55, 29.75], [108.53, 29.77], [108.56, 29.82], [108.6, 29.86], [108.66, 29.85], [108.68, 29.8], [108.68, 29.75], [108.69, 29.69], [108.75, 29.65], [108.79, 29.69], [108.8, 29.66], [108.78, 29.64], [108.84, 29.66], [108.89, 29.63], [108.87, 29.6], [108.9, 29.6], [108.91, 29.57], [108.88, 29.54], [108.89, 29.5], [108.87, 29.47], [108.88, 29.44], [108.93, 29.44], [108.93, 29.4], [108.92, 29.33], [108.98, 29.33], [109, 29.36], [109.03, 29.36], [109.06, 29.4], [109.11, 29.36], [109.11, 29.29], [109.14, 29.27], [109.11, 29.22], [109.14, 29.17], [109.16, 29.18], [109.22, 29.15], [109.23, 29.12], [109.27, 29.12], [109.26, 29.16], [109.28, 29.2], [109.26, 29.22], [109.31, 29.25], [109.35, 29.28], [109.34, 29.37], [109.39, 29.37], [109.37, 29.41], [109.42, 29.45], [109.42, 29.5], [109.44, 29.49], [109.43, 29.53], [109.46, 29.51], [109.47, 29.56], [109.49, 29.55], [109.52, 29.63], [109.56, 29.61], [109.58, 29.63], [109.65, 29.63], [109.66, 29.6], [109.72, 29.62], [109.7, 29.64], [109.71, 29.67], [109.76, 29.69], [109.76, 29.73], [109.78, 29.76], [109.87, 29.77], [109.91, 29.76], [109.94, 29.77], [110.02, 29.77], [110.11, 29.79], [110.16, 29.75], [110.22, 29.75], [110.29, 29.7], [110.3, 29.66], [110.34, 29.67], [110.37, 29.63], [110.45, 29.66], [110.47, 29.71], [110.51, 29.69], [110.56, 29.71], [110.64, 29.78], [110.6, 29.84], [110.55, 29.85], [110.54, 29.9], [110.5, 29.91], [110.52, 29.96], [110.56, 29.99], [110.49, 30.02], [110.5, 30.06], [110.53, 30.06], [110.6, 30.05], [110.65, 30.08], [110.71, 30.03], [110.76, 30.05], [110.75, 30.11], [110.85, 30.13], [110.92, 30.11], [110.93, 30.06], [111.03, 30.05], [111.24, 30.04], [111.27, 30.01], [111.33, 29.97], [111.34, 29.94], [111.38, 29.95], [111.39, 29.91], [111.44, 29.93], [111.48, 29.92], [111.53, 29.93], [111.55, 29.89], [111.67, 29.89], [111.67, 29.89], [111.71, 29.89], [111.72, 29.91], [111.72, 29.91], [111.76, 29.92], [111.81, 29.9], [111.86, 29.86], [111.9, 29.86], [111.9, 29.86], [111.93, 29.84], [111.97, 29.83], [111.95, 29.8], [112.01, 29.78], [112.08, 29.74], [112.07, 29.68], [112.09, 29.69], [112.11, 29.66], [112.18, 29.66], [112.2, 29.63], [112.24, 29.66], [112.23, 29.62], [112.3, 29.59], [112.28, 29.54], [112.29, 29.52], [112.33, 29.55], [112.37, 29.54], [112.42, 29.6], [112.44, 29.63], [112.5, 29.63], [112.54, 29.6], [112.57, 29.62], [112.64, 29.61], [112.65, 29.59], [112.69, 29.6], [112.71, 29.65], [112.73, 29.65], [112.79, 29.68], [112.79, 29.74], [112.86, 29.78], [112.89, 29.78], [112.9, 29.79], [112.93, 29.77], [112.92, 29.77], [112.93, 29.69], [112.94, 29.68], [112.97, 29.73], [113.03, 29.77], [113.01, 29.69], [112.92, 29.62], [112.91, 29.61], [112.95, 29.47], [113.03, 29.52], [113.06, 29.52], [113.08, 29.44], [113.1, 29.46], [113.15, 29.45], [113.18, 29.49], [113.22, 29.54], [113.28, 29.59], [113.38, 29.7], [113.57, 29.85], [113.58, 29.81], [113.55, 29.77], [113.56, 29.73], [113.54, 29.7], [113.55, 29.68], [113.61, 29.67], [113.66, 29.68], [113.68, 29.64], [113.7, 29.63], [113.74, 29.58], [113.71, 29.56], [113.63, 29.52], [113.68, 29.51], [113.76, 29.45], [113.73, 29.39], [113.67, 29.39], [113.66, 29.33], [113.63, 29.32], [113.61, 29.25], [113.65, 29.23], [113.69, 29.23], [113.69, 29.2], [113.66, 29.17], [113.69, 29.11], [113.7, 29.08], [113.72, 29.1], [113.75, 29.06], [113.78, 29.1], [113.82, 29.11], [113.85, 29.06], [113.88, 29.07], [113.88, 29.04], [113.9, 29.03], [113.94, 29.05], [113.95, 29.09], [113.99, 29.13], [114.03, 29.15], [114.06, 29.2], [114.17, 29.22], [114.25, 29.23], [114.26, 29.34], [114.31, 29.37], [114.34, 29.33], [114.38, 29.32], [114.44, 29.34], [114.47, 29.32], [114.52, 29.33], [114.59, 29.35], [114.62, 29.38], [114.67, 29.4], [114.74, 29.39], [114.76, 29.36], [114.78, 29.39], [114.81, 29.38], [114.87, 29.4], [114.9, 29.4], [114.93, 29.42], [114.95, 29.47], [114.94, 29.49], [114.91, 29.47], [114.92, 29.45], [114.89, 29.44], [114.86, 29.48], [114.9, 29.51], [114.94, 29.49], [114.97, 29.52], [114.95, 29.54], [115, 29.57], [115.03, 29.55], [115.09, 29.56], [115.09, 29.53], [115.15, 29.51], [115.16, 29.58], [115.12, 29.6], [115.14, 29.65], [115.12, 29.66], [115.11, 29.68], [115.18, 29.65], [115.25, 29.66], [115.29, 29.62], [115.3, 29.64], [115.36, 29.65], [115.41, 29.69], [115.47, 29.74], [115.48, 29.81], [115.51, 29.84], [115.61, 29.84], [115.67, 29.85], [115.71, 29.84], [115.76, 29.79], [115.84, 29.75], [115.91, 29.72], [115.97, 29.72], [116.05, 29.76], [116.09, 29.8], [116.14, 29.82], [116.13, 29.9], [116.07, 29.97], [116.09, 30.04], [116.08, 30.06], [116.09, 30.11], [116.06, 30.18], [116.07, 30.2], [116, 30.25], [115.99, 30.29], [115.9, 30.31], [115.92, 30.34], [115.89, 30.38], [115.92, 30.42], [115.89, 30.45], [115.91, 30.52], [115.89, 30.54], [115.88, 30.58], [115.85, 30.6], [115.82, 30.6], [115.81, 30.64], [115.76, 30.69], [115.78, 30.75], [115.85, 30.76], [115.86, 30.82], [115.85, 30.83], [115.87, 30.86], [115.93, 30.89], [115.98, 30.93], [116.04, 30.96], [116.07, 30.96], [116.06, 31.01], [116.02, 31.01], [116.01, 31.03], [115.94, 31.05], [115.94, 31.07], [115.89, 31.11], [115.87, 31.15], [115.84, 31.13], [115.8, 31.13], [115.78, 31.11], [115.7, 31.2], [115.66, 31.21], [115.6, 31.17], [115.59, 31.14], [115.54, 31.19], [115.54, 31.23], [115.51, 31.27], [115.47, 31.27], [115.44, 31.34], [115.41, 31.34], [115.37, 31.35], [115.39, 31.39], [115.37, 31.41], [115.34, 31.4], [115.3, 31.38], [115.25, 31.39], [115.25, 31.42], [115.21, 31.44], [115.22, 31.52], [115.24, 31.56], [115.21, 31.56], [115.16, 31.6], [115.13, 31.6], [115.11, 31.57], [115.11, 31.53], [115.1, 31.51], [115.02, 31.53], [115, 31.47], [114.96, 31.49], [114.88, 31.47], [114.87, 31.48], [114.83, 31.46], [114.79, 31.48], [114.78, 31.52], [114.7, 31.53], [114.64, 31.58], [114.62, 31.59], [114.57, 31.55], [114.56, 31.56], [114.55, 31.62], [114.57, 31.66], [114.59, 31.76], [114.55, 31.77], [114.53, 31.74], [114.44, 31.73], [114.4, 31.75], [114.35, 31.76], [114.29, 31.75], [114.24, 31.83], [114.19, 31.85], [114.13, 31.84], [114.12, 31.81], [114.09, 31.78], [114.02, 31.77], [113.99, 31.75], [113.95, 31.79], [113.96, 31.85], [113.91, 31.88], [113.89, 31.85], [113.85, 31.84], [113.83, 31.88], [113.83, 31.92], [113.81, 31.93], [113.82, 31.96], [113.76, 31.99], [113.79, 32.04], [113.73, 32.08], [113.72, 32.12], [113.75, 32.12], [113.78, 32.18], [113.75, 32.22], [113.74, 32.26], [113.75, 32.27], [113.77, 32.3], [113.75, 32.33], [113.77, 32.37], [113.74, 32.41], [113.7, 32.42], [113.65, 32.41], [113.62, 32.36], [113.51, 32.32], [113.43, 32.27], [113.38, 32.3], [113.35, 32.29], [113.32, 32.33], [113.33, 32.34], [113.24, 32.41], [113.21, 32.43], [113.16, 32.41], [113.16, 32.38], [113.12, 32.38], [113.11, 32.4], [113.08, 32.39], [113.03, 32.43], [113, 32.42], [112.99, 32.38], [112.91, 32.39], [112.89, 32.38], [112.86, 32.4], [112.78, 32.36], [112.74, 32.36], [112.73, 32.36], [112.72, 32.36], [112.72, 32.36], [112.65, 32.37], [112.61, 32.39], [112.59, 32.38], [112.55, 32.4], [112.53, 32.38], [112.48, 32.38], [112.45, 32.34], [112.39, 32.37], [112.36, 32.37], [112.33, 32.32], [112.21, 32.39], [112.17, 32.39], [112.15, 32.41], [112.16, 32.38], [112.08, 32.43], [112.06, 32.47], [112.01, 32.45], [111.98, 32.47], [111.95, 32.52], [111.89, 32.5], [111.86, 32.53], [111.81, 32.54], [111.71, 32.61], [111.65, 32.61], [111.64, 32.63], [111.58, 32.59], [111.53, 32.63], [111.51, 32.67], [111.46, 32.73], [111.48, 32.76], [111.41, 32.76], [111.38, 32.83], [111.29, 32.86], [111.28, 32.9], [111.26, 32.88], [111.24, 32.93], [111.27, 32.97], [111.26, 33.01], [111.22, 33.04], [111.15, 33.04], [111.19, 33.07], [111.18, 33.12], [111.15, 33.12], [111.13, 33.16], [111.09, 33.18], [111.05, 33.17]]], [[[109.11, 30.57], [109.1, 30.58], [109.1, 30.58], [109.11, 30.57]]], [[[111.05, 33.2], [111.04, 33.19], [111.03, 33.18], [111.05, 33.17], [111.05, 33.2]]], [[[112.72, 32.36], [112.74, 32.36], [112.73, 32.36], [112.72, 32.36], [112.72, 32.36]]], [[[112.9, 29.79], [112.89, 29.78], [112.92, 29.77], [112.93, 29.77], [112.9, 29.79]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `湖南省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[112.02, 24.74], [112.03, 24.77], [112.12, 24.84], [112.15, 24.84], [112.17, 24.86], [112.18, 24.93], [112.12, 24.96], [112.12, 24.99], [112.16, 25.03], [112.15, 25.06], [112.18, 25.11], [112.19, 25.18], [112.25, 25.19], [112.26, 25.16], [112.3, 25.16], [112.32, 25.18], [112.37, 25.19], [112.41, 25.14], [112.44, 25.19], [112.46, 25.15], [112.56, 25.12], [112.63, 25.14], [112.66, 25.13], [112.71, 25.08], [112.71, 25.03], [112.74, 25], [112.74, 24.96], [112.78, 24.95], [112.78, 24.9], [112.87, 24.9], [112.9, 24.92], [112.94, 24.92], [112.99, 24.93], [113.01, 24.98], [112.98, 25.03], [113, 25.09], [112.97, 25.14], [112.97, 25.17], [113.03, 25.2], [112.99, 25.25], [112.96, 25.25], [112.9, 25.24], [112.87, 25.25], [112.85, 25.34], [112.89, 25.34], [112.92, 25.3], [112.93, 25.33], [112.97, 25.35], [113.01, 25.35], [113.08, 25.38], [113.1, 25.41], [113.13, 25.41], [113.12, 25.45], [113.18, 25.47], [113.23, 25.51], [113.25, 25.51], [113.31, 25.49], [113.31, 25.44], [113.34, 25.45], [113.37, 25.4], [113.41, 25.4], [113.45, 25.36], [113.48, 25.38], [113.54, 25.37], [113.58, 25.34], [113.58, 25.31], [113.61, 25.33], [113.68, 25.33], [113.69, 25.35], [113.75, 25.36], [113.76, 25.33], [113.81, 25.33], [113.84, 25.36], [113.88, 25.38], [113.89, 25.44], [113.94, 25.44], [113.96, 25.53], [113.99, 25.53], [113.98, 25.6], [113.96, 25.61], [113.91, 25.7], [113.92, 25.74], [113.96, 25.78], [113.97, 25.84], [114.03, 25.89], [114.03, 25.98], [114.01, 26.02], [114.04, 26.08], [114.09, 26.07], [114.12, 26.09], [114.11, 26.1], [114.19, 26.12], [114.24, 26.15], [114.22, 26.2], [114.18, 26.21], [114.1, 26.19], [114.09, 26.17], [114.01, 26.18], [113.96, 26.15], [113.95, 26.19], [113.97, 26.21], [113.98, 26.24], [114.03, 26.27], [114.02, 26.29], [114.05, 26.34], [114.03, 26.38], [114.06, 26.41], [114.09, 26.41], [114.09, 26.46], [114.11, 26.48], [114.07, 26.48], [114.11, 26.57], [114.02, 26.59], [114, 26.62], [113.91, 26.61], [113.86, 26.66], [113.85, 26.77], [113.84, 26.81], [113.88, 26.86], [113.89, 26.9], [113.93, 26.95], [113.89, 26.96], [113.86, 27.02], [113.82, 27.04], [113.8, 27.1], [113.77, 27.1], [113.78, 27.14], [113.85, 27.22], [113.87, 27.29], [113.85, 27.31], [113.87, 27.35], [113.87, 27.38], [113.73, 27.35], [113.7, 27.33], [113.66, 27.35], [113.62, 27.35], [113.61, 27.39], [113.63, 27.41], [113.6, 27.43], [113.59, 27.47], [113.63, 27.5], [113.58, 27.52], [113.58, 27.55], [113.61, 27.59], [113.61, 27.63], [113.65, 27.66], [113.7, 27.72], [113.7, 27.74], [113.76, 27.8], [113.76, 27.86], [113.73, 27.87], [113.75, 27.93], [113.82, 27.98], [113.85, 27.97], [113.86, 28], [113.91, 27.99], [113.94, 28.02], [113.97, 28.02], [113.97, 28.04], [114.03, 28.03], [114.05, 28.06], [114.03, 28.08], [113.99, 28.16], [114.01, 28.17], [114.07, 28.17], [114.11, 28.18], [114.11, 28.21], [114.14, 28.25], [114.18, 28.25], [114.2, 28.29], [114.25, 28.32], [114.25, 28.4], [114.21, 28.4], [114.17, 28.43], [114.22, 28.47], [114.22, 28.48], [114.15, 28.51], [114.14, 28.53], [114.09, 28.56], [114.13, 28.61], [114.12, 28.62], [114.16, 28.76], [114.14, 28.78], [114.15, 28.83], [114.12, 28.84], [114.08, 28.83], [114.06, 28.87], [114.06, 28.9], [114.03, 28.89], [114.01, 28.92], [114.01, 28.96], [113.97, 28.94], [113.96, 28.98], [113.96, 29], [113.94, 29.05], [113.9, 29.03], [113.88, 29.04], [113.88, 29.07], [113.85, 29.06], [113.82, 29.11], [113.78, 29.1], [113.75, 29.06], [113.72, 29.1], [113.7, 29.08], [113.69, 29.11], [113.66, 29.17], [113.69, 29.2], [113.69, 29.23], [113.65, 29.23], [113.61, 29.25], [113.63, 29.32], [113.66, 29.33], [113.67, 29.39], [113.73, 29.39], [113.76, 29.45], [113.68, 29.51], [113.63, 29.52], [113.71, 29.56], [113.74, 29.58], [113.7, 29.63], [113.68, 29.64], [113.66, 29.68], [113.61, 29.67], [113.55, 29.68], [113.54, 29.7], [113.56, 29.73], [113.55, 29.77], [113.58, 29.81], [113.57, 29.85], [113.38, 29.7], [113.28, 29.59], [113.22, 29.54], [113.18, 29.49], [113.15, 29.45], [113.1, 29.46], [113.08, 29.44], [113.06, 29.52], [113.03, 29.52], [112.95, 29.47], [112.91, 29.61], [112.92, 29.62], [113.01, 29.69], [113.03, 29.77], [112.97, 29.73], [112.94, 29.68], [112.93, 29.69], [112.92, 29.77], [112.89, 29.78], [112.86, 29.78], [112.79, 29.74], [112.79, 29.68], [112.73, 29.65], [112.71, 29.65], [112.69, 29.6], [112.65, 29.59], [112.64, 29.61], [112.57, 29.62], [112.54, 29.6], [112.5, 29.63], [112.44, 29.63], [112.42, 29.6], [112.37, 29.54], [112.33, 29.55], [112.29, 29.52], [112.28, 29.54], [112.3, 29.59], [112.23, 29.62], [112.24, 29.66], [112.2, 29.63], [112.18, 29.66], [112.11, 29.66], [112.09, 29.69], [112.07, 29.68], [112.08, 29.74], [112.01, 29.78], [111.95, 29.8], [111.97, 29.83], [111.93, 29.84], [111.9, 29.86], [111.9, 29.86], [111.86, 29.86], [111.81, 29.9], [111.76, 29.92], [111.72, 29.91], [111.72, 29.91], [111.71, 29.89], [111.67, 29.89], [111.67, 29.89], [111.55, 29.89], [111.53, 29.93], [111.48, 29.92], [111.44, 29.93], [111.39, 29.91], [111.38, 29.95], [111.34, 29.94], [111.33, 29.97], [111.27, 30.01], [111.24, 30.04], [111.03, 30.05], [110.93, 30.06], [110.92, 30.11], [110.85, 30.13], [110.75, 30.11], [110.76, 30.05], [110.71, 30.03], [110.65, 30.08], [110.6, 30.05], [110.53, 30.06], [110.5, 30.06], [110.49, 30.02], [110.56, 29.99], [110.52, 29.96], [110.5, 29.91], [110.54, 29.9], [110.55, 29.85], [110.6, 29.84], [110.64, 29.78], [110.56, 29.71], [110.51, 29.69], [110.47, 29.71], [110.45, 29.66], [110.37, 29.63], [110.34, 29.67], [110.3, 29.66], [110.29, 29.7], [110.22, 29.75], [110.16, 29.75], [110.11, 29.79], [110.02, 29.77], [109.94, 29.77], [109.91, 29.76], [109.87, 29.77], [109.78, 29.76], [109.76, 29.73], [109.76, 29.69], [109.71, 29.67], [109.7, 29.64], [109.72, 29.62], [109.66, 29.6], [109.65, 29.63], [109.58, 29.63], [109.56, 29.61], [109.52, 29.63], [109.49, 29.55], [109.47, 29.56], [109.46, 29.51], [109.43, 29.53], [109.44, 29.49], [109.42, 29.5], [109.42, 29.45], [109.37, 29.41], [109.39, 29.37], [109.34, 29.37], [109.35, 29.28], [109.31, 29.25], [109.26, 29.22], [109.28, 29.2], [109.26, 29.16], [109.27, 29.12], [109.23, 29.12], [109.24, 29.09], [109.31, 29.07], [109.32, 29.04], [109.29, 29.02], [109.29, 28.99], [109.26, 28.95], [109.24, 28.88], [109.25, 28.8], [109.24, 28.78], [109.3, 28.75], [109.29, 28.72], [109.25, 28.69], [109.27, 28.67], [109.19, 28.64], [109.2, 28.6], [109.24, 28.62], [109.25, 28.61], [109.31, 28.62], [109.32, 28.58], [109.27, 28.54], [109.27, 28.49], [109.26, 28.46], [109.26, 28.39], [109.29, 28.37], [109.27, 28.34], [109.28, 28.31], [109.32, 28.28], [109.34, 28.29], [109.39, 28.27], [109.37, 28.25], [109.34, 28.19], [109.34, 28.14], [109.31, 28.1], [109.3, 28.04], [109.34, 28.06], [109.38, 28.03], [109.36, 28.01], [109.32, 27.99], [109.3, 27.96], [109.32, 27.87], [109.35, 27.84], [109.33, 27.78], [109.38, 27.74], [109.37, 27.72], [109.41, 27.73], [109.47, 27.68], [109.46, 27.67], [109.47, 27.63], [109.45, 27.59], [109.46, 27.57], [109.4, 27.55], [109.3, 27.48], [109.3, 27.42], [109.25, 27.42], [109.2, 27.45], [109.17, 27.42], [109.14, 27.45], [109.14, 27.42], [109.1, 27.34], [109.04, 27.33], [109.05, 27.29], [108.98, 27.27], [108.96, 27.24], [108.91, 27.2], [108.93, 27.16], [108.88, 27.11], [108.79, 27.08], [108.88, 27.02], [108.94, 27.02], [108.94, 27.02], [108.94, 27.04], [109.01, 27.08], [109.03, 27.1], [109.13, 27.12], [109.1, 27.07], [109.17, 27.07], [109.22, 27.11], [109.24, 27.15], [109.26, 27.13], [109.34, 27.14], [109.36, 27.15], [109.42, 27.15], [109.44, 27.12], [109.47, 27.13], [109.45, 27.07], [109.49, 27.05], [109.5, 27.08], [109.52, 27.06], [109.56, 26.95], [109.44, 26.89], [109.45, 26.86], [109.49, 26.9], [109.51, 26.88], [109.51, 26.84], [109.5, 26.82], [109.52, 26.75], [109.53, 26.74], [109.55, 26.74], [109.6, 26.76], [109.57, 26.73], [109.53, 26.74], [109.52, 26.75], [109.49, 26.76], [109.45, 26.76], [109.41, 26.72], [109.35, 26.69], [109.28, 26.7], [109.31, 26.66], [109.33, 26.65], [109.35, 26.66], [109.39, 26.6], [109.41, 26.53], [109.38, 26.52], [109.39, 26.49], [109.36, 26.47], [109.38, 26.45], [109.32, 26.42], [109.3, 26.35], [109.27, 26.33], [109.29, 26.3], [109.33, 26.29], [109.35, 26.26], [109.37, 26.28], [109.44, 26.29], [109.47, 26.31], [109.44, 26.24], [109.48, 26.15], [109.51, 26.13], [109.5, 26.1], [109.45, 26.1], [109.45, 26.06], [109.48, 26.03], [109.51, 26], [109.56, 26.02], [109.59, 26.02], [109.64, 26.05], [109.65, 26.02], [109.73, 25.99], [109.71, 25.95], [109.69, 25.96], [109.68, 25.92], [109.69, 25.88], [109.77, 25.89], [109.78, 25.87], [109.81, 25.88], [109.83, 25.91], [109.81, 25.97], [109.78, 26], [109.81, 26.04], [109.86, 26.03], [109.9, 26.1], [109.9, 26.14], [109.97, 26.2], [110.03, 26.17], [110.1, 26.17], [110.1, 26.13], [110.07, 26.05], [110.1, 26.02], [110.17, 26.03], [110.18, 26.06], [110.25, 26.01], [110.26, 25.96], [110.33, 25.98], [110.37, 26.09], [110.44, 26.15], [110.48, 26.18], [110.5, 26.17], [110.55, 26.23], [110.55, 26.28], [110.58, 26.3], [110.61, 26.33], [110.64, 26.31], [110.67, 26.32], [110.72, 26.29], [110.74, 26.31], [110.74, 26.27], [110.76, 26.25], [110.84, 26.26], [110.94, 26.29], [110.93, 26.32], [110.94, 26.33], [110.94, 26.37], [110.97, 26.39], [111.01, 26.36], [111.01, 26.34], [111.09, 26.31], [111.21, 26.3], [111.2, 26.28], [111.23, 26.26], [111.28, 26.27], [111.29, 26.22], [111.27, 26.22], [111.27, 26.18], [111.26, 26.15], [111.27, 26.1], [111.24, 26.08], [111.27, 26.06], [111.24, 26.05], [111.19, 25.95], [111.23, 25.92], [111.25, 25.86], [111.29, 25.85], [111.3, 25.87], [111.35, 25.91], [111.38, 25.91], [111.38, 25.88], [111.46, 25.89], [111.49, 25.86], [111.43, 25.85], [111.44, 25.77], [111.4, 25.74], [111.31, 25.72], [111.31, 25.65], [111.34, 25.6], [111.32, 25.56], [111.33, 25.52], [111.28, 25.42], [111.21, 25.36], [111.18, 25.37], [111.14, 25.3], [111.1, 25.29], [111.11, 25.22], [111, 25.16], [110.98, 25.1], [110.95, 25.04], [110.97, 24.98], [111.01, 24.92], [111.1, 24.95], [111.1, 25.04], [111.14, 25.04], [111.2, 25.07], [111.22, 25.11], [111.27, 25.15], [111.32, 25.11], [111.37, 25.11], [111.38, 25.13], [111.44, 25.09], [111.42, 25.05], [111.47, 25.02], [111.46, 24.99], [111.43, 24.98], [111.43, 24.95], [111.47, 24.93], [111.45, 24.89], [111.45, 24.86], [111.48, 24.8], [111.46, 24.73], [111.43, 24.69], [111.45, 24.67], [111.5, 24.67], [111.53, 24.64], [111.57, 24.64], [111.59, 24.69], [111.64, 24.68], [111.64, 24.72], [111.67, 24.76], [111.71, 24.79], [111.78, 24.79], [111.81, 24.77], [111.87, 24.77], [111.88, 24.76], [111.93, 24.76], [111.95, 24.77], [112.02, 24.74]]], [[[109.53, 26.74], [109.52, 26.75], [109.52, 26.75], [109.53, 26.74]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `广东省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[113.56, 22.21], [113.59, 22.23], [113.6, 22.3], [113.62, 22.32], [113.6, 22.34], [113.63, 22.35], [113.67, 22.42], [113.67, 22.44], [113.62, 22.44], [113.61, 22.41], [113.57, 22.41], [113.63, 22.48], [113.67, 22.48], [113.69, 22.51], [113.74, 22.53], [113.72, 22.65], [113.68, 22.73], [113.73, 22.74], [113.76, 22.68], [113.77, 22.67], [113.8, 22.59], [113.86, 22.54], [113.87, 22.46], [113.89, 22.44], [113.95, 22.49], [113.95, 22.49], [113.98, 22.51], [114.03, 22.5], [114.08, 22.51], [114.1, 22.53], [114.16, 22.54], [114.17, 22.56], [114.22, 22.55], [114.23, 22.54], [114.29, 22.56], [114.32, 22.59], [114.38, 22.6], [114.43, 22.59], [114.47, 22.52], [114.48, 22.46], [114.51, 22.44], [114.55, 22.47], [114.61, 22.48], [114.63, 22.51], [114.61, 22.55], [114.57, 22.56], [114.56, 22.58], [114.6, 22.64], [114.58, 22.66], [114.52, 22.66], [114.57, 22.69], [114.59, 22.69], [114.6, 22.73], [114.69, 22.77], [114.71, 22.79], [114.75, 22.76], [114.74, 22.72], [114.73, 22.65], [114.74, 22.63], [114.75, 22.58], [114.87, 22.59], [114.89, 22.54], [114.92, 22.55], [114.93, 22.62], [114.95, 22.65], [115.04, 22.71], [115.02, 22.73], [115.05, 22.75], [115.08, 22.79], [115.15, 22.8], [115.19, 22.77], [115.19, 22.82], [115.24, 22.83], [115.23, 22.78], [115.32, 22.78], [115.34, 22.78], [115.35, 22.71], [115.38, 22.68], [115.43, 22.68], [115.47, 22.7], [115.58, 22.65], [115.57, 22.68], [115.61, 22.75], [115.54, 22.76], [115.57, 22.79], [115.58, 22.83], [115.65, 22.87], [115.7, 22.84], [115.76, 22.83], [115.79, 22.81], [115.8, 22.74], [115.83, 22.73], [115.88, 22.79], [115.93, 22.8], [115.97, 22.8], [116, 22.83], [116.06, 22.84], [116.1, 22.82], [116.14, 22.84], [116.24, 22.92], [116.26, 22.93], [116.3, 22.95], [116.38, 22.92], [116.45, 22.94], [116.51, 22.93], [116.54, 23], [116.58, 23.01], [116.56, 23.06], [116.57, 23.09], [116.55, 23.11], [116.57, 23.13], [116.67, 23.16], [116.7, 23.2], [116.74, 23.22], [116.81, 23.2], [116.82, 23.24], [116.8, 23.24], [116.78, 23.31], [116.87, 23.42], [116.87, 23.42], [116.87, 23.45], [116.87, 23.45], [116.9, 23.48], [116.89, 23.5], [116.93, 23.53], [116.96, 23.51], [117.01, 23.5], [117.04, 23.54], [117.09, 23.54], [117.19, 23.56], [117.19, 23.63], [117.15, 23.65], [117.12, 23.65], [117.06, 23.69], [117.05, 23.76], [117.02, 23.8], [117.01, 23.86], [116.98, 23.86], [116.96, 23.92], [116.98, 23.93], [116.98, 24], [116.95, 24.01], [116.93, 24.06], [116.93, 24.13], [117, 24.18], [116.96, 24.22], [116.93, 24.22], [116.94, 24.28], [116.91, 24.29], [116.92, 24.32], [116.9, 24.35], [116.9, 24.37], [116.84, 24.44], [116.86, 24.46], [116.83, 24.5], [116.8, 24.5], [116.76, 24.55], [116.76, 24.58], [116.82, 24.65], [116.78, 24.68], [116.67, 24.66], [116.62, 24.64], [116.6, 24.65], [116.57, 24.62], [116.53, 24.6], [116.51, 24.62], [116.52, 24.65], [116.49, 24.72], [116.45, 24.71], [116.42, 24.74], [116.42, 24.77], [116.38, 24.8], [116.38, 24.83], [116.42, 24.84], [116.4, 24.88], [116.36, 24.87], [116.35, 24.83], [116.3, 24.8], [116.24, 24.79], [116.25, 24.83], [116.22, 24.83], [116.19, 24.88], [116.15, 24.85], [116.07, 24.85], [116.02, 24.91], [115.99, 24.9], [115.91, 24.92], [115.89, 24.94], [115.89, 24.9], [115.91, 24.88], [115.86, 24.86], [115.86, 24.89], [115.82, 24.91], [115.81, 24.86], [115.79, 24.86], [115.76, 24.79], [115.78, 24.77], [115.76, 24.75], [115.77, 24.71], [115.8, 24.71], [115.78, 24.66], [115.8, 24.63], [115.84, 24.58], [115.84, 24.56], [115.79, 24.57], [115.75, 24.55], [115.69, 24.55], [115.67, 24.6], [115.61, 24.63], [115.57, 24.62], [115.56, 24.68], [115.52, 24.7], [115.48, 24.76], [115.41, 24.79], [115.37, 24.77], [115.36, 24.74], [115.31, 24.76], [115.27, 24.75], [115.26, 24.73], [115.18, 24.71], [115.1, 24.67], [115.08, 24.7], [115.06, 24.7], [115.02, 24.67], [115, 24.68], [114.94, 24.65], [114.91, 24.66], [114.89, 24.58], [114.87, 24.56], [114.85, 24.6], [114.83, 24.59], [114.78, 24.61], [114.73, 24.61], [114.74, 24.57], [114.7, 24.53], [114.66, 24.58], [114.63, 24.58], [114.59, 24.54], [114.53, 24.56], [114.43, 24.49], [114.4, 24.5], [114.39, 24.56], [114.36, 24.58], [114.3, 24.58], [114.29, 24.62], [114.26, 24.64], [114.19, 24.66], [114.17, 24.69], [114.27, 24.7], [114.28, 24.72], [114.34, 24.75], [114.34, 24.81], [114.38, 24.86], [114.4, 24.88], [114.4, 24.95], [114.45, 24.98], [114.46, 25], [114.51, 25], [114.53, 25.02], [114.56, 25.08], [114.6, 25.08], [114.64, 25.07], [114.66, 25.1], [114.74, 25.12], [114.74, 25.16], [114.69, 25.17], [114.69, 25.21], [114.74, 25.23], [114.74, 25.27], [114.71, 25.32], [114.64, 25.32], [114.6, 25.39], [114.54, 25.42], [114.48, 25.37], [114.44, 25.38], [114.43, 25.34], [114.38, 25.32], [114.32, 25.34], [114.3, 25.3], [114.26, 25.29], [114.2, 25.3], [114.19, 25.32], [114.12, 25.3], [114.08, 25.28], [114.06, 25.28], [114.04, 25.25], [114.02, 25.27], [114.03, 25.33], [114.05, 25.36], [113.98, 25.42], [114, 25.44], [113.94, 25.44], [113.89, 25.44], [113.88, 25.38], [113.84, 25.36], [113.81, 25.33], [113.76, 25.33], [113.75, 25.36], [113.69, 25.35], [113.68, 25.33], [113.61, 25.33], [113.58, 25.31], [113.58, 25.34], [113.54, 25.37], [113.48, 25.38], [113.45, 25.36], [113.41, 25.4], [113.37, 25.4], [113.34, 25.45], [113.31, 25.44], [113.31, 25.49], [113.25, 25.51], [113.23, 25.51], [113.18, 25.47], [113.12, 25.45], [113.13, 25.41], [113.1, 25.41], [113.08, 25.38], [113.01, 25.35], [112.97, 25.35], [112.93, 25.33], [112.92, 25.3], [112.89, 25.34], [112.85, 25.34], [112.87, 25.25], [112.9, 25.24], [112.96, 25.25], [112.99, 25.25], [113.03, 25.2], [112.97, 25.17], [112.97, 25.14], [113, 25.09], [112.98, 25.03], [113.01, 24.98], [112.99, 24.93], [112.94, 24.92], [112.9, 24.92], [112.87, 24.9], [112.78, 24.9], [112.78, 24.95], [112.74, 24.96], [112.74, 25], [112.71, 25.03], [112.71, 25.08], [112.66, 25.13], [112.63, 25.14], [112.56, 25.12], [112.46, 25.15], [112.44, 25.19], [112.41, 25.14], [112.37, 25.19], [112.32, 25.18], [112.3, 25.16], [112.26, 25.16], [112.25, 25.19], [112.19, 25.18], [112.18, 25.11], [112.15, 25.06], [112.16, 25.03], [112.12, 24.99], [112.12, 24.96], [112.18, 24.93], [112.17, 24.86], [112.15, 24.84], [112.12, 24.84], [112.03, 24.77], [112.02, 24.74], [111.96, 24.72], [111.94, 24.69], [111.95, 24.65], [111.93, 24.63], [111.94, 24.6], [111.97, 24.58], [112.01, 24.53], [112.01, 24.5], [111.99, 24.47], [112.03, 24.44], [112.06, 24.39], [112.06, 24.34], [112.03, 24.29], [111.99, 24.28], [111.99, 24.26], [111.96, 24.26], [111.91, 24.22], [111.88, 24.23], [111.87, 24.18], [111.89, 24.16], [111.88, 24.11], [111.92, 24.01], [111.94, 23.99], [111.91, 23.94], [111.85, 23.95], [111.85, 23.9], [111.81, 23.89], [111.82, 23.83], [111.81, 23.81], [111.72, 23.82], [111.68, 23.82], [111.68, 23.82], [111.65, 23.83], [111.63, 23.79], [111.62, 23.73], [111.67, 23.72], [111.61, 23.66], [111.62, 23.64], [111.56, 23.64], [111.49, 23.63], [111.48, 23.53], [111.43, 23.47], [111.4, 23.47], [111.38, 23.4], [111.39, 23.38], [111.36, 23.34], [111.38, 23.3], [111.35, 23.28], [111.36, 23.24], [111.39, 23.21], [111.38, 23.17], [111.37, 23.14], [111.38, 23.08], [111.4, 23.07], [111.43, 23.07], [111.43, 23.04], [111.39, 23.01], [111.4, 22.99], [111.36, 22.97], [111.37, 22.94], [111.36, 22.89], [111.22, 22.75], [111.19, 22.74], [111.12, 22.74], [111.06, 22.73], [111.09, 22.7], [111.06, 22.65], [111, 22.63], [110.96, 22.64], [110.95, 22.61], [110.9, 22.61], [110.9, 22.59], [110.81, 22.58], [110.78, 22.59], [110.75, 22.56], [110.76, 22.52], [110.74, 22.5], [110.74, 22.46], [110.69, 22.48], [110.71, 22.44], [110.71, 22.37], [110.74, 22.36], [110.75, 22.33], [110.79, 22.28], [110.76, 22.27], [110.73, 22.3], [110.69, 22.25], [110.65, 22.22], [110.68, 22.17], [110.63, 22.15], [110.6, 22.16], [110.6, 22.18], [110.56, 22.2], [110.51, 22.14], [110.46, 22.19], [110.41, 22.21], [110.38, 22.16], [110.35, 22.2], [110.33, 22.15], [110.36, 22.13], [110.35, 22.1], [110.36, 22.02], [110.35, 21.98], [110.37, 21.97], [110.37, 21.97], [110.38, 21.94], [110.38, 21.94], [110.39, 21.89], [110.34, 21.89], [110.29, 21.92], [110.28, 21.89], [110.22, 21.88], [110.22, 21.88], [110.21, 21.89], [110.21, 21.89], [110.2, 21.9], [110.13, 21.9], [110.1, 21.87], [110.05, 21.86], [110, 21.88], [109.95, 21.84], [109.94, 21.77], [109.92, 21.67], [109.89, 21.65], [109.89, 21.65], [109.84, 21.64], [109.79, 21.64], [109.78, 21.67], [109.74, 21.62], [109.75, 21.56], [109.79, 21.49], [109.79, 21.46], [109.82, 21.45], [109.89, 21.44], [109.9, 21.43], [109.87, 21.37], [109.77, 21.36], [109.76, 21.35], [109.76, 21.23], [109.67, 21.14], [109.67, 21.07], [109.66, 20.93], [109.66, 20.86], [109.71, 20.77], [109.73, 20.72], [109.74, 20.62], [109.79, 20.62], [109.81, 20.57], [109.81, 20.54], [109.84, 20.49], [109.89, 20.48], [109.9, 20.43], [109.86, 20.4], [109.86, 20.38], [109.92, 20.32], [109.91, 20.24], [109.93, 20.21], [109.99, 20.25], [110.08, 20.26], [110.12, 20.22], [110.17, 20.22], [110.22, 20.25], [110.3, 20.25], [110.35, 20.26], [110.38, 20.29], [110.43, 20.29], [110.45, 20.31], [110.49, 20.37], [110.54, 20.42], [110.55, 20.47], [110.5, 20.57], [110.49, 20.64], [110.47, 20.68], [110.41, 20.67], [110.39, 20.68], [110.41, 20.73], [110.39, 20.82], [110.35, 20.84], [110.33, 20.85], [110.27, 20.84], [110.21, 20.86], [110.18, 20.89], [110.18, 20.98], [110.2, 21], [110.21, 21.05], [110.24, 21.02], [110.25, 21.05], [110.3, 21.09], [110.39, 21.12], [110.42, 21.19], [110.45, 21.19], [110.5, 21.22], [110.53, 21.2], [110.63, 21.22], [110.66, 21.24], [110.71, 21.31], [110.77, 21.36], [110.8, 21.37], [110.89, 21.37], [110.93, 21.38], [111.03, 21.44], [111.1, 21.46], [111.17, 21.46], [111.28, 21.49], [111.28, 21.44], [111.25, 21.45], [111.26, 21.41], [111.29, 21.42], [111.35, 21.46], [111.38, 21.5], [111.44, 21.51], [111.49, 21.5], [111.52, 21.52], [111.56, 21.51], [111.61, 21.53], [111.65, 21.51], [111.68, 21.53], [111.69, 21.59], [111.74, 21.61], [111.79, 21.61], [111.83, 21.58], [111.81, 21.56], [111.89, 21.58], [111.94, 21.61], [111.97, 21.6], [112.03, 21.63], [112, 21.66], [111.95, 21.67], [111.96, 21.71], [112.04, 21.76], [112.14, 21.79], [112.19, 21.79], [112.2, 21.74], [112.24, 21.73], [112.24, 21.7], [112.35, 21.71], [112.42, 21.73], [112.43, 21.79], [112.45, 21.8], [112.5, 21.79], [112.54, 21.75], [112.65, 21.76], [112.69, 21.81], [112.79, 21.92], [112.84, 21.92], [112.89, 21.84], [112.93, 21.84], [112.99, 21.87], [113.05, 21.96], [113.05, 22.01], [113.03, 22.05], [113.05, 22.09], [113.09, 22.13], [113.09, 22.07], [113.14, 22.01], [113.15, 21.98], [113.24, 21.89], [113.27, 21.87], [113.32, 21.91], [113.33, 21.96], [113.44, 22.01], [113.46, 22.04], [113.53, 22.07], [113.57, 22.08], [113.55, 22.11], [113.55, 22.14], [113.53, 22.17], [113.54, 22.21], [113.56, 22.21]]], [[[117.02, 23.44], [116.98, 23.46], [116.94, 23.44], [116.95, 23.42], [117.03, 23.42], [117.05, 23.4], [117.08, 23.41], [117.12, 23.39], [117.14, 23.4], [117.14, 23.46], [117.13, 23.48], [117.09, 23.46], [117.06, 23.47], [117.03, 23.44], [117.02, 23.44]]], [[[112.85, 21.74], [112.88, 21.77], [112.84, 21.78], [112.78, 21.74], [112.72, 21.72], [112.71, 21.68], [112.73, 21.67], [112.78, 21.67], [112.73, 21.61], [112.78, 21.56], [112.82, 21.59], [112.8, 21.61], [112.82, 21.66], [112.8, 21.69], [112.83, 21.74], [112.85, 21.74]]], [[[112.53, 21.58], [112.56, 21.59], [112.57, 21.62], [112.62, 21.61], [112.67, 21.64], [112.64, 21.67], [112.67, 21.68], [112.66, 21.71], [112.59, 21.69], [112.56, 21.67], [112.57, 21.65], [112.54, 21.63], [112.53, 21.58]]], [[[114.23, 22.02], [114.31, 22.04], [114.3, 22.05], [114.24, 22.04], [114.23, 22.02]]], [[[110.43, 21.17], [110.49, 21.14], [110.51, 21.14], [110.54, 21.08], [110.58, 21.09], [110.63, 21.21], [110.59, 21.19], [110.53, 21.19], [110.5, 21.21], [110.45, 21.18], [110.43, 21.18], [110.43, 21.17]]], [[[112.44, 21.66], [112.46, 21.65], [112.46, 21.69], [112.44, 21.66]]], [[[110.52, 21.08], [110.46, 21.06], [110.4, 21.1], [110.35, 21.08], [110.31, 21.09], [110.28, 21.03], [110.21, 20.99], [110.2, 20.94], [110.31, 20.96], [110.35, 20.98], [110.41, 20.99], [110.47, 20.98], [110.51, 20.92], [110.54, 20.92], [110.54, 20.99], [110.56, 21.06], [110.52, 21.08]]], [[[113.77, 21.96], [113.77, 22], [113.74, 21.99], [113.77, 21.96]]], [[[113.72, 21.92], [113.74, 21.95], [113.72, 21.95], [113.72, 21.92]]], [[[113.14, 21.83], [113.16, 21.85], [113.2, 21.86], [113.17, 21.88], [113.14, 21.87], [113.14, 21.83]]], [[[113.82, 22.4], [113.81, 22.42], [113.79, 22.41], [113.82, 22.4]]], [[[114.19, 21.99], [114.23, 22], [114.18, 22.01], [114.19, 21.99]]], [[[114.15, 21.97], [114.17, 22], [114.12, 21.99], [114.15, 21.97]]], [[[116.77, 20.77], [116.76, 20.75], [116.87, 20.74], [116.89, 20.68], [116.85, 20.63], [116.75, 20.6], [116.8, 20.58], [116.86, 20.59], [116.91, 20.62], [116.93, 20.68], [116.93, 20.73], [116.89, 20.78], [116.82, 20.78], [116.77, 20.77]]], [[[113.03, 21.85], [113.05, 21.88], [113.01, 21.87], [113.03, 21.85]]], [[[110.41, 20.68], [110.44, 20.68], [110.41, 20.71], [110.41, 20.68]]], [[[110.64, 20.94], [110.58, 20.95], [110.55, 20.91], [110.56, 20.86], [110.61, 20.86], [110.65, 20.92], [110.64, 20.94]]], [[[110.56, 20.33], [110.59, 20.36], [110.59, 20.38], [110.56, 20.33]]], [[[115.94, 21.1], [115.95, 21.06], [115.99, 21.04], [116.04, 21.02], [116.07, 21.04], [116.04, 21.11], [116.02, 21.12], [115.97, 21.12], [115.94, 21.1]]], [[[115.93, 20.98], [115.94, 20.95], [115.97, 20.92], [116, 20.92], [116, 20.95], [115.95, 21], [115.93, 20.98]]], [[[115.83, 22.72], [115.83, 22.72], [115.84, 22.72], [115.83, 22.72]]], [[[115.83, 22.72], [115.83, 22.72], [115.84, 22.72], [115.83, 22.72]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `广西壮族自治区`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[109.48, 26.03], [109.47, 26.01], [109.41, 25.97], [109.44, 25.93], [109.4, 25.9], [109.36, 25.84], [109.34, 25.83], [109.33, 25.76], [109.34, 25.73], [109.3, 25.71], [109.21, 25.74], [109.21, 25.79], [109.15, 25.74], [109.13, 25.76], [109.14, 25.8], [109.1, 25.81], [109.08, 25.78], [109.05, 25.79], [108.99, 25.78], [109, 25.77], [108.96, 25.73], [108.94, 25.74], [108.9, 25.71], [108.9, 25.68], [108.95, 25.69], [108.95, 25.69], [109.01, 25.73], [109.04, 25.74], [109.08, 25.72], [109.08, 25.69], [109.03, 25.63], [109.05, 25.57], [109.09, 25.55], [109.02, 25.51], [108.95, 25.56], [108.89, 25.54], [108.89, 25.56], [108.83, 25.55], [108.81, 25.53], [108.78, 25.55], [108.8, 25.58], [108.78, 25.63], [108.72, 25.63], [108.69, 25.62], [108.69, 25.59], [108.66, 25.58], [108.66, 25.55], [108.69, 25.53], [108.63, 25.52], [108.61, 25.49], [108.6, 25.43], [108.63, 25.34], [108.63, 25.31], [108.59, 25.34], [108.59, 25.37], [108.47, 25.46], [108.42, 25.44], [108.4, 25.49], [108.36, 25.51], [108.35, 25.54], [108.31, 25.53], [108.28, 25.48], [108.24, 25.46], [108.25, 25.43], [108.19, 25.46], [108.16, 25.44], [108.19, 25.41], [108.14, 25.39], [108.15, 25.32], [108.14, 25.27], [108.12, 25.21], [108.08, 25.19], [108, 25.2], [107.93, 25.16], [107.87, 25.14], [107.84, 25.12], [107.76, 25.13], [107.79, 25.15], [107.76, 25.19], [107.76, 25.23], [107.74, 25.24], [107.7, 25.19], [107.7, 25.22], [107.66, 25.26], [107.66, 25.32], [107.63, 25.31], [107.6, 25.25], [107.58, 25.26], [107.51, 25.21], [107.47, 25.21], [107.49, 25.28], [107.48, 25.3], [107.43, 25.29], [107.41, 25.35], [107.42, 25.39], [107.38, 25.41], [107.36, 25.39], [107.32, 25.4], [107.31, 25.43], [107.34, 25.46], [107.26, 25.54], [107.23, 25.56], [107.23, 25.6], [107.21, 25.61], [107.19, 25.58], [107.06, 25.56], [107.07, 25.51], [107.02, 25.5], [107, 25.44], [106.96, 25.44], [106.99, 25.36], [107.01, 25.35], [107.01, 25.28], [106.98, 25.23], [106.93, 25.25], [106.9, 25.23], [106.89, 25.18], [106.85, 25.19], [106.79, 25.17], [106.76, 25.18], [106.73, 25.16], [106.69, 25.18], [106.64, 25.16], [106.64, 25.13], [106.59, 25.09], [106.55, 25.08], [106.52, 25.05], [106.45, 25.03], [106.44, 25.02], [106.33, 24.99], [106.3, 24.97], [106.25, 24.97], [106.22, 24.98], [106.19, 24.95], [106.15, 24.95], [106.2, 24.89], [106.21, 24.85], [106.17, 24.76], [106.15, 24.76], [106.11, 24.71], [106.05, 24.68], [106.02, 24.63], [105.96, 24.68], [105.94, 24.73], [105.86, 24.73], [105.83, 24.7], [105.77, 24.72], [105.71, 24.77], [105.62, 24.78], [105.61, 24.8], [105.57, 24.8], [105.5, 24.81], [105.49, 24.83], [105.46, 24.87], [105.43, 24.93], [105.37, 24.94], [105.33, 24.93], [105.27, 24.93], [105.25, 24.97], [105.21, 25], [105.18, 24.99], [105.16, 24.96], [105.13, 24.96], [105.1, 24.93], [105.1, 24.93], [105.08, 24.92], [105.08, 24.92], [105.04, 24.87], [105.03, 24.82], [105.03, 24.79], [104.9, 24.75], [104.87, 24.73], [104.84, 24.68], [104.77, 24.66], [104.73, 24.62], [104.7, 24.65], [104.63, 24.66], [104.6, 24.71], [104.53, 24.73], [104.49, 24.65], [104.52, 24.54], [104.55, 24.52], [104.58, 24.42], [104.62, 24.42], [104.63, 24.4], [104.61, 24.38], [104.64, 24.37], [104.71, 24.32], [104.72, 24.34], [104.7, 24.42], [104.72, 24.44], [104.75, 24.44], [104.77, 24.46], [104.78, 24.44], [104.84, 24.45], [104.91, 24.43], [104.93, 24.41], [104.98, 24.41], [105.04, 24.44], [105.11, 24.41], [105.11, 24.37], [105.14, 24.38], [105.19, 24.35], [105.2, 24.33], [105.16, 24.29], [105.22, 24.21], [105.24, 24.21], [105.23, 24.17], [105.18, 24.17], [105.2, 24.11], [105.26, 24.06], [105.29, 24.07], [105.27, 24.09], [105.32, 24.12], [105.33, 24.09], [105.4, 24.07], [105.41, 24.04], [105.49, 24.02], [105.53, 24.13], [105.59, 24.14], [105.63, 24.13], [105.65, 24.03], [105.7, 24.07], [105.74, 24.06], [105.77, 24.07], [105.8, 24.05], [105.8, 24.02], [105.84, 24.03], [105.86, 24.06], [105.89, 24.04], [105.91, 24.07], [105.9, 24.1], [105.92, 24.12], [105.96, 24.11], [106, 24.12], [106.01, 24.1], [106.05, 24.09], [106.05, 24.05], [106.1, 24.02], [106.09, 24], [106.13, 23.96], [106.16, 23.89], [106.19, 23.88], [106.17, 23.86], [106.19, 23.82], [106.14, 23.8], [106.16, 23.72], [106.15, 23.67], [106.12, 23.61], [106.14, 23.57], [106.09, 23.52], [106.07, 23.5], [106.04, 23.48], [106, 23.45], [105.99, 23.49], [105.94, 23.51], [105.91, 23.5], [105.89, 23.53], [105.85, 23.53], [105.82, 23.51], [105.81, 23.47], [105.76, 23.46], [105.7, 23.4], [105.64, 23.4], [105.69, 23.36], [105.7, 23.33], [105.65, 23.35], [105.59, 23.31], [105.56, 23.26], [105.53, 23.23], [105.54, 23.18], [105.56, 23.18], [105.57, 23.07], [105.63, 23.06], [105.65, 23.08], [105.72, 23.06], [105.74, 23.03], [105.78, 23.02], [105.81, 22.99], [105.84, 22.99], [105.88, 22.92], [105.89, 22.94], [105.96, 22.95], [105.99, 22.94], [106.02, 22.99], [106.09, 23], [106.11, 22.98], [106.15, 22.99], [106.21, 22.98], [106.27, 22.91], [106.26, 22.89], [106.29, 22.87], [106.37, 22.86], [106.37, 22.88], [106.41, 22.88], [106.5, 22.91], [106.53, 22.95], [106.56, 22.92], [106.61, 22.93], [106.63, 22.88], [106.66, 22.86], [106.67, 22.89], [106.72, 22.88], [106.71, 22.87], [106.77, 22.81], [106.78, 22.81], [106.78, 22.81], [106.78, 22.81], [106.78, 22.81], [106.78, 22.81], [106.78, 22.81], [106.8, 22.81], [106.8, 22.82], [106.8, 22.82], [106.81, 22.82], [106.81, 22.82], [106.84, 22.8], [106.82, 22.77], [106.77, 22.74], [106.78, 22.71], [106.76, 22.69], [106.71, 22.58], [106.65, 22.58], [106.61, 22.6], [106.59, 22.52], [106.59, 22.47], [106.56, 22.46], [106.59, 22.37], [106.56, 22.35], [106.66, 22.33], [106.67, 22.28], [106.69, 22.26], [106.7, 22.21], [106.67, 22.18], [106.71, 22.16], [106.69, 22.14], [106.72, 22.09], [106.71, 22.02], [106.68, 22], [106.7, 21.96], [106.74, 22.01], [106.79, 22], [106.8, 21.98], [106.86, 21.99], [106.93, 21.97], [106.94, 21.93], [106.97, 21.92], [107, 21.95], [107.06, 21.91], [107.06, 21.89], [107.02, 21.86], [107.02, 21.82], [107.09, 21.8], [107.15, 21.76], [107.19, 21.74], [107.2, 21.72], [107.24, 21.7], [107.27, 21.73], [107.31, 21.73], [107.36, 21.67], [107.36, 21.6], [107.39, 21.59], [107.43, 21.64], [107.48, 21.66], [107.5, 21.61], [107.49, 21.6], [107.55, 21.59], [107.58, 21.61], [107.6, 21.6], [107.71, 21.62], [107.81, 21.66], [107.84, 21.64], [107.86, 21.65], [107.89, 21.62], [107.89, 21.6], [107.93, 21.59], [107.96, 21.53], [108.03, 21.55], [108.11, 21.51], [108.19, 21.52], [108.16, 21.55], [108.21, 21.6], [108.24, 21.6], [108.25, 21.56], [108.21, 21.51], [108.23, 21.49], [108.33, 21.54], [108.4, 21.53], [108.49, 21.55], [108.59, 21.68], [108.63, 21.68], [108.66, 21.64], [108.68, 21.66], [108.74, 21.63], [108.73, 21.63], [108.75, 21.6], [108.8, 21.63], [108.83, 21.61], [108.88, 21.63], [108.94, 21.59], [109.09, 21.58], [109.1, 21.57], [109.11, 21.57], [109.14, 21.57], [109.14, 21.51], [109.07, 21.49], [109.04, 21.46], [109.05, 21.42], [109.1, 21.42], [109.14, 21.39], [109.19, 21.39], [109.25, 21.43], [109.42, 21.44], [109.48, 21.45], [109.53, 21.44], [109.54, 21.47], [109.58, 21.49], [109.6, 21.52], [109.61, 21.56], [109.65, 21.49], [109.7, 21.46], [109.79, 21.46], [109.79, 21.49], [109.75, 21.56], [109.74, 21.62], [109.78, 21.67], [109.79, 21.64], [109.84, 21.64], [109.89, 21.65], [109.89, 21.65], [109.92, 21.67], [109.94, 21.77], [109.95, 21.84], [110, 21.88], [110.05, 21.86], [110.1, 21.87], [110.13, 21.9], [110.2, 21.9], [110.21, 21.89], [110.21, 21.89], [110.22, 21.88], [110.22, 21.88], [110.28, 21.89], [110.29, 21.92], [110.34, 21.89], [110.39, 21.89], [110.38, 21.94], [110.38, 21.94], [110.37, 21.97], [110.37, 21.97], [110.35, 21.98], [110.36, 22.02], [110.35, 22.1], [110.36, 22.13], [110.33, 22.15], [110.35, 22.2], [110.38, 22.16], [110.41, 22.21], [110.46, 22.19], [110.51, 22.14], [110.56, 22.2], [110.6, 22.18], [110.6, 22.16], [110.63, 22.15], [110.68, 22.17], [110.65, 22.22], [110.69, 22.25], [110.73, 22.3], [110.76, 22.27], [110.79, 22.28], [110.75, 22.33], [110.74, 22.36], [110.71, 22.37], [110.71, 22.44], [110.69, 22.48], [110.74, 22.46], [110.74, 22.5], [110.76, 22.52], [110.75, 22.56], [110.78, 22.59], [110.81, 22.58], [110.9, 22.59], [110.9, 22.61], [110.95, 22.61], [110.96, 22.64], [111, 22.63], [111.06, 22.65], [111.09, 22.7], [111.06, 22.73], [111.12, 22.74], [111.19, 22.74], [111.22, 22.75], [111.36, 22.89], [111.37, 22.94], [111.36, 22.97], [111.4, 22.99], [111.39, 23.01], [111.43, 23.04], [111.43, 23.07], [111.4, 23.07], [111.38, 23.08], [111.37, 23.14], [111.38, 23.17], [111.39, 23.21], [111.36, 23.24], [111.35, 23.28], [111.38, 23.3], [111.36, 23.34], [111.39, 23.38], [111.38, 23.4], [111.4, 23.47], [111.43, 23.47], [111.48, 23.53], [111.49, 23.63], [111.56, 23.64], [111.62, 23.64], [111.61, 23.66], [111.67, 23.72], [111.62, 23.73], [111.63, 23.79], [111.65, 23.83], [111.68, 23.82], [111.68, 23.82], [111.72, 23.82], [111.81, 23.81], [111.82, 23.83], [111.81, 23.89], [111.85, 23.9], [111.85, 23.95], [111.91, 23.94], [111.94, 23.99], [111.92, 24.01], [111.88, 24.11], [111.89, 24.16], [111.87, 24.18], [111.88, 24.23], [111.91, 24.22], [111.96, 24.26], [111.99, 24.26], [111.99, 24.28], [112.03, 24.29], [112.06, 24.34], [112.06, 24.39], [112.03, 24.44], [111.99, 24.47], [112.01, 24.5], [112.01, 24.53], [111.97, 24.58], [111.94, 24.6], [111.93, 24.63], [111.95, 24.65], [111.94, 24.69], [111.96, 24.72], [112.02, 24.74], [111.95, 24.77], [111.93, 24.76], [111.88, 24.76], [111.87, 24.77], [111.81, 24.77], [111.78, 24.79], [111.71, 24.79], [111.67, 24.76], [111.64, 24.72], [111.64, 24.68], [111.59, 24.69], [111.57, 24.64], [111.53, 24.64], [111.5, 24.67], [111.45, 24.67], [111.43, 24.69], [111.46, 24.73], [111.48, 24.8], [111.45, 24.86], [111.45, 24.89], [111.47, 24.93], [111.43, 24.95], [111.43, 24.98], [111.46, 24.99], [111.47, 25.02], [111.42, 25.05], [111.44, 25.09], [111.38, 25.13], [111.37, 25.11], [111.32, 25.11], [111.27, 25.15], [111.22, 25.11], [111.2, 25.07], [111.14, 25.04], [111.1, 25.04], [111.1, 24.95], [111.01, 24.92], [110.97, 24.98], [110.95, 25.04], [110.98, 25.1], [111, 25.16], [111.11, 25.22], [111.1, 25.29], [111.14, 25.3], [111.18, 25.37], [111.21, 25.36], [111.28, 25.42], [111.33, 25.52], [111.32, 25.56], [111.34, 25.6], [111.31, 25.65], [111.31, 25.72], [111.4, 25.74], [111.44, 25.77], [111.43, 25.85], [111.49, 25.86], [111.46, 25.89], [111.38, 25.88], [111.38, 25.91], [111.35, 25.91], [111.3, 25.87], [111.29, 25.85], [111.25, 25.86], [111.23, 25.92], [111.19, 25.95], [111.24, 26.05], [111.27, 26.06], [111.24, 26.08], [111.27, 26.1], [111.26, 26.15], [111.27, 26.18], [111.27, 26.22], [111.29, 26.22], [111.28, 26.27], [111.23, 26.26], [111.2, 26.28], [111.21, 26.3], [111.09, 26.31], [111.01, 26.34], [111.01, 26.36], [110.97, 26.39], [110.94, 26.37], [110.94, 26.33], [110.93, 26.32], [110.94, 26.29], [110.84, 26.26], [110.76, 26.25], [110.74, 26.27], [110.74, 26.31], [110.72, 26.29], [110.67, 26.32], [110.64, 26.31], [110.61, 26.33], [110.58, 26.3], [110.55, 26.28], [110.55, 26.23], [110.5, 26.17], [110.48, 26.18], [110.44, 26.15], [110.37, 26.09], [110.33, 25.98], [110.26, 25.96], [110.25, 26.01], [110.18, 26.06], [110.17, 26.03], [110.1, 26.02], [110.07, 26.05], [110.1, 26.13], [110.1, 26.17], [110.03, 26.17], [109.97, 26.2], [109.9, 26.14], [109.9, 26.1], [109.86, 26.03], [109.81, 26.04], [109.78, 26], [109.81, 25.97], [109.83, 25.91], [109.81, 25.88], [109.78, 25.87], [109.77, 25.89], [109.69, 25.88], [109.68, 25.92], [109.69, 25.96], [109.71, 25.95], [109.73, 25.99], [109.65, 26.02], [109.64, 26.05], [109.59, 26.02], [109.56, 26.02], [109.51, 26], [109.48, 26.03]]], [[[105.1, 24.93], [105.1, 24.93], [105.08, 24.92], [105.08, 24.92], [105.1, 24.93]]], [[[109.09, 21.01], [109.11, 21.02], [109.12, 21.02], [109.14, 21.04], [109.14, 21.07], [109.09, 21.06], [109.09, 21.03], [109.09, 21.01]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `海南省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[110.11, 20.03], [110.04, 19.99], [110, 19.98], [109.97, 19.99], [109.9, 19.99], [109.86, 19.98], [109.81, 19.99], [109.76, 19.98], [109.71, 20.02], [109.66, 20.01], [109.59, 19.99], [109.53, 19.94], [109.5, 19.87], [109.41, 19.9], [109.35, 19.9], [109.3, 19.92], [109.26, 19.9], [109.26, 19.87], [109.23, 19.86], [109.16, 19.79], [109.17, 19.74], [109.15, 19.7], [109.09, 19.69], [109.05, 19.62], [108.99, 19.59], [108.93, 19.52], [108.86, 19.47], [108.81, 19.45], [108.77, 19.4], [108.69, 19.39], [108.64, 19.35], [108.61, 19.28], [108.59, 19.14], [108.6, 19.06], [108.63, 19], [108.64, 18.92], [108.6, 18.87], [108.59, 18.81], [108.65, 18.74], [108.66, 18.67], [108.64, 18.57], [108.64, 18.49], [108.69, 18.45], [108.78, 18.44], [108.88, 18.42], [108.91, 18.39], [108.94, 18.31], [109.01, 18.32], [109.11, 18.32], [109.14, 18.27], [109.17, 18.26], [109.29, 18.26], [109.36, 18.22], [109.44, 18.2], [109.47, 18.17], [109.53, 18.17], [109.58, 18.14], [109.66, 18.18], [109.73, 18.18], [109.75, 18.19], [109.79, 18.34], [109.92, 18.38], [110.02, 18.36], [110.07, 18.38], [110.09, 18.4], [110.12, 18.51], [110.21, 18.58], [110.25, 18.61], [110.33, 18.64], [110.37, 18.63], [110.5, 18.65], [110.5, 18.75], [110.58, 18.78], [110.59, 18.84], [110.59, 18.88], [110.62, 19.15], [110.68, 19.29], [110.71, 19.32], [110.73, 19.38], [110.79, 19.4], [110.84, 19.45], [110.89, 19.52], [110.92, 19.55], [111.01, 19.6], [111.06, 19.61], [111.07, 19.63], [111.04, 19.76], [111.01, 19.85], [110.97, 20.02], [110.94, 20.03], [110.87, 20.01], [110.81, 20.04], [110.78, 20.07], [110.74, 20.07], [110.72, 20.15], [110.69, 20.16], [110.66, 20.13], [110.56, 20.11], [110.53, 20.08], [110.5, 20.08], [110.39, 20.11], [110.32, 20.11], [110.29, 20.06], [110.24, 20.08], [110.14, 20.07], [110.11, 20.03]]], [[[112.21, 3.88], [112.24, 3.85], [112.28, 3.87], [112.26, 3.92], [112.22, 3.91], [112.21, 3.88]]], [[[113.27, 8.13], [113.31, 8.18], [113.34, 8.19], [113.29, 8.12], [113.35, 8.17], [113.39, 8.24], [113.39, 8.29], [113.35, 8.3], [113.35, 8.24], [113.29, 8.18], [113.27, 8.13]]], [[[112, 3.85], [112.02, 3.82], [112.06, 3.83], [112.07, 3.87], [112.03, 3.89], [112, 3.85]]], [[[111.46, 17.08], [111.54, 17.1], [111.49, 17.06], [111.56, 17.09], [111.54, 17.12], [111.45, 17.09], [111.46, 17.08]]], [[[117.71, 15.18], [117.71, 15.12], [117.73, 15.11], [117.83, 15.11], [117.72, 15.13], [117.72, 15.2], [117.74, 15.22], [117.78, 15.17], [117.84, 15.16], [117.78, 15.19], [117.75, 15.23], [117.72, 15.22], [117.71, 15.18]]], [[[112.24, 3.94], [112.29, 3.95], [112.29, 3.97], [112.25, 3.98], [112.24, 3.94]]], [[[111.73, 16.2], [111.78, 16.2], [111.82, 16.22], [111.81, 16.26], [111.78, 16.27], [111.72, 16.25], [111.79, 16.25], [111.79, 16.22], [111.73, 16.2]]], [[[111.65, 16.26], [111.58, 16.21], [111.57, 16.16], [111.61, 16.16], [111.69, 16.21], [111.61, 16.18], [111.6, 16.2], [111.68, 16.26], [111.65, 16.26]]], [[[113.9, 7.61], [113.92, 7.57], [113.99, 7.54], [114.06, 7.54], [114.16, 7.56], [114.29, 7.62], [114.37, 7.64], [114.41, 7.68], [114.42, 7.77], [114.46, 7.81], [114.54, 7.86], [114.56, 7.89], [114.54, 7.95], [114.51, 7.97], [114.47, 7.97], [114.41, 7.95], [114.27, 7.87], [114.21, 7.79], [114.1, 7.72], [114.03, 7.67], [113.92, 7.64], [113.9, 7.61]]], [[[113.98, 8.87], [114.01, 8.84], [114.04, 8.78], [114.06, 8.82], [114.04, 8.84], [113.99, 8.88], [113.98, 8.87]]], [[[113.96, 8.84], [113.98, 8.79], [114.01, 8.8], [113.98, 8.84], [113.96, 8.84]]], [[[111.97, 16.32], [112, 16.31], [112.08, 16.32], [112.07, 16.35], [112.05, 16.36], [112, 16.35], [111.97, 16.32]]], [[[111.74, 16.45], [111.77, 16.47], [111.79, 16.52], [111.76, 16.55], [111.77, 16.5], [111.74, 16.45]]], [[[112.22, 8.87], [112.21, 8.89], [112.18, 8.86], [112.22, 8.87]]], [[[113.79, 7.37], [113.83, 7.36], [113.83, 7.38], [113.79, 7.37]]], [[[114.19, 8.76], [114.2, 8.73], [114.25, 8.72], [114.22, 8.78], [114.19, 8.76]]], [[[112.23, 17], [112.21, 16.99], [112.22, 16.96], [112.29, 16.97], [112.27, 16.99], [112.23, 17]]], [[[114.69, 10.35], [114.7, 10.31], [114.73, 10.32], [114.75, 10.37], [114.72, 10.38], [114.69, 10.35]]], [[[115.84, 9.71], [115.86, 9.69], [115.87, 9.65], [115.9, 9.67], [115.93, 9.78], [115.9, 9.8], [115.87, 9.78], [115.84, 9.71]]], [[[114.62, 9.97], [114.64, 9.92], [114.67, 9.93], [114.69, 9.98], [114.62, 9.97]]], [[[113.77, 7.64], [113.77, 7.6], [113.81, 7.6], [113.83, 7.64], [113.77, 7.64]]], [[[109.46, 7.34], [109.46, 7.32], [109.51, 7.32], [109.57, 7.37], [109.65, 7.48], [109.71, 7.51], [109.79, 7.52], [109.94, 7.5], [109.95, 7.52], [109.9, 7.55], [109.82, 7.57], [109.72, 7.58], [109.65, 7.56], [109.54, 7.45], [109.46, 7.34]]], [[[116.27, 8.88], [116.29, 8.86], [116.33, 8.9], [116.31, 8.92], [116.27, 8.88]]], [[[112.48, 16], [112.57, 16.01], [112.61, 16.04], [112.59, 16.07], [112.46, 16.04], [112.45, 16.01], [112.48, 16]]], [[[112.54, 8.85], [112.57, 8.82], [112.64, 8.82], [112.6, 8.86], [112.54, 8.85]]], [[[114.47, 10.84], [114.48, 10.81], [114.51, 10.85], [114.57, 10.84], [114.59, 10.86], [114.59, 10.91], [114.55, 10.9], [114.47, 10.84]]], [[[112.41, 16.29], [112.38, 16.27], [112.41, 16.26], [112.48, 16.29], [112.53, 16.29], [112.54, 16.31], [112.51, 16.32], [112.41, 16.29]]], [[[116.49, 10.4], [116.46, 10.35], [116.47, 10.31], [116.51, 10.3], [116.57, 10.3], [116.64, 10.34], [116.64, 10.37], [116.51, 10.35], [116.54, 10.42], [116.53, 10.43], [116.49, 10.4]]], [[[112.35, 16.91], [112.36, 16.93], [112.33, 16.96], [112.3, 16.96], [112.35, 16.91]]], [[[111.5, 16.45], [111.5, 16.44], [111.55, 16.43], [111.54, 16.46], [111.5, 16.45]]], [[[115.5, 9.9], [115.55, 9.87], [115.59, 9.9], [115.58, 9.92], [115.52, 9.93], [115.5, 9.9]]], [[[114.67, 8.21], [114.69, 8.19], [114.74, 8.19], [114.73, 8.21], [114.67, 8.21]]], [[[114.51, 8.12], [114.53, 8.1], [114.6, 8.12], [114.62, 8.15], [114.6, 8.16], [114.51, 8.12]]], [[[115.17, 8.39], [115.18, 8.35], [115.24, 8.32], [115.29, 8.31], [115.32, 8.36], [115.3, 8.37], [115.2, 8.4], [115.17, 8.39]]], [[[113.9, 8.01], [113.9, 7.96], [113.97, 7.94], [113.97, 7.97], [113.94, 8.02], [113.9, 8.01]]], [[[115.44, 9.39], [115.45, 9.35], [115.47, 9.36], [115.46, 9.42], [115.44, 9.39]]], [[[116.46, 9.17], [116.48, 9.14], [116.5, 9.16], [116.46, 9.17]]], [[[113.64, 8.98], [113.65, 8.96], [113.73, 9], [113.72, 9.02], [113.64, 8.99], [113.64, 8.98]]], [[[114.7, 11], [114.71, 11], [114.79, 11.08], [114.8, 11.1], [114.77, 11.11], [114.71, 11.04], [114.7, 11]]], [[[114.62, 11.43], [114.65, 11.44], [114.66, 11.52], [114.62, 11.52], [114.62, 11.43]]], [[[114.91, 10.86], [114.93, 10.84], [114.96, 10.9], [114.93, 10.9], [114.91, 10.86]]], [[[111.57, 16.47], [111.58, 16.45], [111.61, 16.44], [111.59, 16.49], [111.57, 16.47]]], [[[113.94, 8.88], [113.91, 8.89], [113.89, 8.86], [113.92, 8.84], [113.94, 8.88]]], [[[109.94, 7.85], [109.94, 7.82], [109.99, 7.81], [110.05, 7.85], [110.08, 7.9], [110.08, 7.95], [110.03, 7.94], [109.95, 7.89], [109.94, 7.85]]], [[[116.73, 11.5], [116.77, 11.43], [116.77, 11.45], [116.74, 11.51], [116.73, 11.5]]], [[[111.69, 16.59], [111.72, 16.56], [111.72, 16.59], [111.69, 16.59]]], [[[112.51, 16.47], [112.59, 16.53], [112.58, 16.54], [112.5, 16.49], [112.51, 16.47]]], [[[111.76, 16.06], [111.79, 16.03], [111.83, 16.05], [111.83, 16.07], [111.76, 16.06]]], [[[113.85, 10.02], [113.87, 10], [113.87, 10.12], [113.86, 10.12], [113.85, 10.02]]], [[[114.79, 8.16], [114.78, 8.11], [114.81, 8.11], [114.82, 8.14], [114.79, 8.16]]], [[[116.56, 9.75], [116.57, 9.72], [116.59, 9.72], [116.56, 9.75]]], [[[115.28, 10.19], [115.29, 10.17], [115.33, 10.2], [115.29, 10.21], [115.28, 10.19]]], [[[116.83, 10.48], [116.86, 10.47], [116.87, 10.5], [116.83, 10.48]]], [[[114.7, 16.17], [114.82, 16.2], [114.8, 16.22], [114.7, 16.2], [114.7, 16.17]]], [[[115.98, 9.32], [115.93, 9.31], [115.94, 9.27], [115.98, 9.27], [116, 9.29], [115.98, 9.32]]], [[[113.66, 9.23], [113.68, 9.2], [113.7, 9.23], [113.66, 9.23]]], [[[114.67, 7.59], [114.67, 7.56], [114.72, 7.59], [114.7, 7.61], [114.67, 7.59]]], [[[114.49, 10.72], [114.51, 10.72], [114.56, 10.78], [114.54, 10.79], [114.49, 10.72]]], [[[117.77, 10.77], [117.8, 10.75], [117.84, 10.8], [117.83, 10.84], [117.8, 10.84], [117.78, 10.81], [117.77, 10.77]]], [[[114.24, 10.24], [114.26, 10.24], [114.33, 10.28], [114.31, 10.3], [114.27, 10.28], [114.24, 10.24]]], [[[114.69, 11.47], [114.72, 11.43], [114.74, 11.46], [114.72, 11.49], [114.69, 11.47]]], [[[116.64, 10.5], [116.65, 10.49], [116.71, 10.49], [116.7, 10.52], [116.64, 10.5]]], [[[110.46, 8.12], [110.47, 8.07], [110.55, 8.09], [110.6, 8.16], [110.57, 8.17], [110.46, 8.13], [110.46, 8.12]]], [[[111.46, 8.53], [111.5, 8.52], [111.51, 8.55], [111.46, 8.53]]], [[[115.26, 8.51], [115.27, 8.48], [115.3, 8.51], [115.26, 8.51]]], [[[113.22, 8.07], [113.24, 8.07], [113.28, 8.11], [113.27, 8.12], [113.22, 8.07]]], [[[114.07, 10.93], [114.06, 10.9], [114.11, 10.92], [114.1, 10.95], [114.07, 10.93]]], [[[117.26, 10.32], [117.3, 10.31], [117.3, 10.34], [117.27, 10.36], [117.26, 10.32]]], [[[114.21, 16.04], [114.31, 16.03], [114.31, 16.06], [114.27, 16.06], [114.21, 16.04]]], [[[110.61, 8.01], [110.64, 7.99], [110.64, 8.03], [110.62, 8.04], [110.61, 8.01]]], [[[115.51, 8.49], [115.52, 8.46], [115.55, 8.46], [115.57, 8.49], [115.56, 8.52], [115.51, 8.52], [115.51, 8.49]]], [[[111.54, 7.54], [111.54, 7.52], [111.58, 7.54], [111.61, 7.59], [111.57, 7.61], [111.54, 7.54]]], [[[111.66, 8.67], [111.67, 8.62], [111.72, 8.65], [111.7, 8.68], [111.66, 8.67]]], [[[110.46, 7.8], [110.49, 7.78], [110.51, 7.81], [110.49, 7.83], [110.46, 7.8]]], [[[112.35, 8.93], [112.39, 8.92], [112.38, 8.95], [112.35, 8.93]]], [[[116.47, 9.81], [116.48, 9.79], [116.51, 9.79], [116.49, 9.82], [116.47, 9.81]]], [[[111.93, 8.07], [111.95, 8.05], [111.99, 8.05], [112.02, 8.07], [112.01, 8.09], [111.95, 8.11], [111.93, 8.07]]], [[[114.46, 15.6], [114.47, 15.58], [114.49, 15.59], [114.46, 15.6]]], [[[114.99, 11.08], [115.01, 11.06], [115.02, 11.09], [114.99, 11.08]]], [[[114.11, 16], [114.11, 15.98], [114.13, 16.01], [114.11, 16]]], [[[116.05, 10.1], [116.07, 10.07], [116.1, 10.09], [116.07, 10.13], [116.05, 10.1]]], [[[117.27, 10.69], [117.35, 10.67], [117.4, 10.67], [117.42, 10.7], [117.37, 10.74], [117.29, 10.74], [117.27, 10.69]]], [[[114.85, 7.24], [114.82, 7.19], [114.87, 7.2], [114.85, 7.24]]], [[[112.82, 8.91], [112.86, 8.89], [112.87, 8.91], [112.82, 8.91]]], [[[111.67, 7.65], [111.71, 7.65], [111.75, 7.7], [111.73, 7.73], [111.69, 7.71], [111.67, 7.65]]], [[[112.21, 8.84], [112.24, 8.83], [112.24, 8.85], [112.21, 8.84]]], [[[112.53, 5.79], [112.53, 5.77], [112.56, 5.76], [112.56, 5.82], [112.53, 5.79]]], [[[114.6, 8.85], [114.65, 8.84], [114.68, 8.88], [114.67, 8.9], [114.62, 8.88], [114.6, 8.85]]], [[[114.87, 7.98], [114.91, 7.95], [114.91, 8.01], [114.88, 8.01], [114.87, 7.98]]], [[[112.95, 8.41], [112.99, 8.43], [112.95, 8.43], [112.95, 8.41]]], [[[113.6, 6.96], [113.58, 6.92], [113.62, 6.94], [113.6, 6.96]]], [[[116.7, 16.35], [116.71, 16.3], [116.74, 16.3], [116.75, 16.36], [116.72, 16.37], [116.7, 16.35]]], [[[117.35, 10.09], [117.35, 10.06], [117.39, 10.06], [117.37, 10.11], [117.35, 10.09]]], [[[112.99, 19.47], [113.04, 19.48], [113.05, 19.51], [113.03, 19.53], [112.99, 19.53], [112.98, 19.5], [112.99, 19.47]]], [[[114.45, 16.03], [114.49, 16.03], [114.52, 16.06], [114.47, 16.07], [114.45, 16.03]]], [[[113.83, 19.16], [113.87, 19.15], [113.91, 19.17], [113.92, 19.22], [113.88, 19.24], [113.81, 19.22], [113.8, 19.2], [113.83, 19.16]]], [[[112.65, 5.11], [112.66, 5.06], [112.68, 5.05], [112.72, 5.08], [112.68, 5.12], [112.65, 5.11]]], [[[111.64, 7.91], [111.67, 7.89], [111.71, 7.89], [111.71, 7.93], [111.65, 7.93], [111.64, 7.91]]], [[[112.24, 8.87], [112.28, 8.86], [112.29, 8.89], [112.24, 8.87]]], [[[112.89, 7.84], [112.93, 7.83], [112.93, 7.87], [112.89, 7.84]]], [[[112.58, 5.56], [112.61, 5.52], [112.61, 5.47], [112.64, 5.49], [112.62, 5.57], [112.58, 5.56]]], [[[112.52, 5.66], [112.54, 5.62], [112.57, 5.63], [112.56, 5.68], [112.53, 5.69], [112.52, 5.66]]], [[[115.36, 13.95], [115.4, 13.93], [115.44, 13.94], [115.42, 13.98], [115.38, 13.97], [115.36, 13.95]]], [[[113.6, 10.24], [113.62, 10.22], [113.64, 10.24], [113.6, 10.24]]], [[[113.86, 15.48], [113.89, 15.46], [113.89, 15.49], [113.86, 15.48]]], [[[112.91, 4.99], [112.94, 4.99], [112.95, 5.05], [112.91, 5.04], [112.91, 4.99]]], [[[112.56, 5.11], [112.57, 5.07], [112.61, 5.09], [112.6, 5.12], [112.56, 5.11]]], [[[112.35, 5.62], [112.39, 5.62], [112.39, 5.64], [112.35, 5.62]]], [[[112.23, 16.76], [112.25, 16.75], [112.26, 16.78], [112.21, 16.8], [112.23, 16.76]]], [[[112.23, 15.7], [112.26, 15.73], [112.24, 15.74], [112.2, 15.71], [112.23, 15.7]]], [[[112.61, 5.37], [112.64, 5.35], [112.69, 5.37], [112.69, 5.41], [112.62, 5.4], [112.61, 5.37]]], [[[112.47, 5.74], [112.5, 5.74], [112.5, 5.78], [112.47, 5.74]]], [[[113.22, 6.31], [113.23, 6.29], [113.24, 6.33], [113.22, 6.31]]], [[[116.15, 9.58], [116.19, 9.57], [116.19, 9.6], [116.15, 9.58]]], [[[114.95, 7.51], [114.96, 7.48], [115.01, 7.48], [115.01, 7.53], [114.95, 7.51]]], [[[111.55, 7.81], [111.59, 7.77], [111.62, 7.84], [111.6, 7.86], [111.55, 7.81]]], [[[113.94, 15.84], [113.97, 15.81], [113.97, 15.84], [113.94, 15.84]]], [[[114.93, 16.04], [114.9, 16.04], [114.91, 16], [114.93, 16.04]]], [[[116.75, 9.06], [116.7, 9.05], [116.71, 9.02], [116.74, 9.03], [116.75, 9.06]]], [[[112.65, 16.39], [112.68, 16.4], [112.66, 16.43], [112.65, 16.39]]], [[[111.2, 19.93], [111.2, 19.93], [111.2, 19.93], [111.2, 19.93], [111.2, 19.93]]], [[[115.76, 10.46], [115.78, 10.43], [115.8, 10.46], [115.76, 10.46]]], [[[117.21, 10.74], [117.19, 10.74], [117.21, 10.71], [117.21, 10.74]]], [[[112.67, 16.33], [112.7, 16.33], [112.68, 16.36], [112.67, 16.33]]], [[[115.78, 10.54], [115.8, 10.5], [115.81, 10.52], [115.78, 10.54]]], [[[112.51, 9.54], [112.51, 9.53], [112.57, 9.52], [112.57, 9.55], [112.51, 9.54]]], [[[114.61, 15.65], [114.58, 15.63], [114.61, 15.62], [114.61, 15.65]]], [[[117.3, 11.08], [117.26, 11.06], [117.28, 11.03], [117.3, 11.03], [117.3, 11.08]]], [[[117.69, 11.05], [117.65, 11.05], [117.66, 11.02], [117.69, 11.02], [117.69, 11.05]]], [[[114.17, 9.38], [114.18, 9.34], [114.2, 9.35], [114.19, 9.39], [114.17, 9.38]]], [[[114.71, 9.74], [114.69, 9.74], [114.68, 9.71], [114.7, 9.7], [114.71, 9.74]]], [[[112.55, 5.98], [112.55, 5.94], [112.58, 5.97], [112.55, 5.98]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `重庆市`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[106.37, 28.53], [106.4, 28.57], [106.48, 28.53], [106.5, 28.54], [106.47, 28.59], [106.49, 28.59], [106.5, 28.66], [106.53, 28.68], [106.49, 28.74], [106.46, 28.76], [106.45, 28.82], [106.47, 28.83], [106.56, 28.76], [106.56, 28.72], [106.59, 28.69], [106.62, 28.69], [106.62, 28.67], [106.65, 28.65], [106.62, 28.65], [106.64, 28.62], [106.61, 28.59], [106.62, 28.55], [106.57, 28.52], [106.56, 28.49], [106.63, 28.5], [106.7, 28.48], [106.71, 28.45], [106.75, 28.47], [106.73, 28.52], [106.74, 28.55], [106.78, 28.56], [106.76, 28.61], [106.78, 28.63], [106.81, 28.59], [106.83, 28.62], [106.87, 28.62], [106.89, 28.7], [106.87, 28.69], [106.82, 28.76], [106.85, 28.78], [106.87, 28.78], [106.92, 28.81], [106.95, 28.77], [106.99, 28.78], [106.98, 28.85], [107.02, 28.86], [107.02, 28.88], [107.14, 28.89], [107.21, 28.87], [107.19, 28.84], [107.23, 28.84], [107.21, 28.82], [107.22, 28.77], [107.25, 28.76], [107.26, 28.79], [107.33, 28.81], [107.34, 28.85], [107.38, 28.85], [107.41, 28.91], [107.44, 28.94], [107.41, 28.96], [107.4, 28.99], [107.36, 29.01], [107.4, 29.04], [107.37, 29.09], [107.41, 29.09], [107.43, 29.13], [107.41, 29.14], [107.4, 29.18], [107.44, 29.2], [107.49, 29.17], [107.57, 29.22], [107.59, 29.15], [107.61, 29.16], [107.66, 29.16], [107.7, 29.14], [107.75, 29.2], [107.81, 29.14], [107.78, 29.05], [107.82, 29.03], [107.81, 28.98], [107.87, 28.96], [107.88, 29.01], [107.91, 29.01], [107.93, 29.03], [108.03, 29.04], [108.07, 29.09], [108.15, 29.05], [108.19, 29.07], [108.26, 29.04], [108.28, 29.09], [108.31, 29.08], [108.3, 29.05], [108.32, 28.96], [108.35, 28.94], [108.36, 28.89], [108.35, 28.86], [108.35, 28.82], [108.39, 28.8], [108.39, 28.77], [108.35, 28.74], [108.33, 28.68], [108.44, 28.63], [108.5, 28.63], [108.5, 28.64], [108.58, 28.66], [108.64, 28.62], [108.6, 28.59], [108.61, 28.54], [108.57, 28.53], [108.59, 28.46], [108.61, 28.44], [108.61, 28.41], [108.58, 28.39], [108.58, 28.34], [108.61, 28.32], [108.67, 28.33], [108.66, 28.36], [108.7, 28.4], [108.69, 28.42], [108.64, 28.46], [108.66, 28.48], [108.7, 28.48], [108.71, 28.5], [108.75, 28.45], [108.78, 28.43], [108.76, 28.39], [108.78, 28.38], [108.76, 28.3], [108.73, 28.28], [108.74, 28.23], [108.77, 28.21], [108.82, 28.25], [108.86, 28.2], [108.9, 28.22], [108.92, 28.22], [108.93, 28.19], [109.01, 28.16], [109.03, 28.22], [109.09, 28.18], [109.1, 28.2], [109.08, 28.25], [109.12, 28.28], [109.15, 28.35], [109.15, 28.42], [109.19, 28.47], [109.23, 28.47], [109.27, 28.49], [109.27, 28.54], [109.32, 28.58], [109.31, 28.62], [109.25, 28.61], [109.24, 28.62], [109.2, 28.6], [109.19, 28.64], [109.27, 28.67], [109.25, 28.69], [109.29, 28.72], [109.3, 28.75], [109.24, 28.78], [109.25, 28.8], [109.24, 28.88], [109.26, 28.95], [109.29, 28.99], [109.29, 29.02], [109.32, 29.04], [109.31, 29.07], [109.24, 29.09], [109.23, 29.12], [109.22, 29.15], [109.16, 29.18], [109.14, 29.17], [109.11, 29.22], [109.14, 29.27], [109.11, 29.29], [109.11, 29.36], [109.06, 29.4], [109.03, 29.36], [109, 29.36], [108.98, 29.33], [108.92, 29.33], [108.93, 29.4], [108.93, 29.44], [108.88, 29.44], [108.87, 29.47], [108.89, 29.5], [108.88, 29.54], [108.91, 29.57], [108.9, 29.6], [108.87, 29.6], [108.89, 29.63], [108.84, 29.66], [108.78, 29.64], [108.8, 29.66], [108.79, 29.69], [108.75, 29.65], [108.69, 29.69], [108.68, 29.75], [108.68, 29.8], [108.66, 29.85], [108.6, 29.86], [108.56, 29.82], [108.53, 29.77], [108.55, 29.75], [108.5, 29.73], [108.5, 29.71], [108.46, 29.74], [108.44, 29.74], [108.44, 29.78], [108.42, 29.77], [108.42, 29.82], [108.37, 29.84], [108.43, 29.88], [108.47, 29.86], [108.52, 29.89], [108.52, 29.94], [108.54, 29.98], [108.53, 30.05], [108.51, 30.06], [108.55, 30.1], [108.57, 30.16], [108.55, 30.16], [108.58, 30.26], [108.54, 30.27], [108.52, 30.31], [108.5, 30.31], [108.46, 30.36], [108.43, 30.35], [108.4, 30.38], [108.43, 30.42], [108.41, 30.44], [108.43, 30.49], [108.47, 30.49], [108.51, 30.5], [108.56, 30.49], [108.57, 30.47], [108.65, 30.54], [108.64, 30.58], [108.69, 30.59], [108.7, 30.54], [108.74, 30.49], [108.79, 30.51], [108.81, 30.49], [108.84, 30.5], [108.89, 30.57], [108.97, 30.63], [109.01, 30.63], [109.04, 30.66], [109.07, 30.64], [109.11, 30.65], [109.11, 30.61], [109.11, 30.59], [109.1, 30.58], [109.1, 30.58], [109.11, 30.57], [109.1, 30.57], [109.14, 30.52], [109.19, 30.55], [109.19, 30.55], [109.25, 30.58], [109.3, 30.63], [109.31, 30.6], [109.36, 30.55], [109.34, 30.52], [109.35, 30.49], [109.42, 30.56], [109.44, 30.6], [109.54, 30.66], [109.54, 30.64], [109.57, 30.65], [109.59, 30.69], [109.63, 30.7], [109.66, 30.74], [109.66, 30.76], [109.7, 30.78], [109.78, 30.85], [109.83, 30.86], [109.89, 30.9], [109.94, 30.88], [110.01, 30.88], [110.02, 30.83], [110.05, 30.8], [110.08, 30.8], [110.15, 30.91], [110.15, 30.95], [110.17, 30.98], [110.14, 30.99], [110.14, 31.03], [110.12, 31.03], [110.12, 31.09], [110.15, 31.12], [110.18, 31.12], [110.2, 31.16], [110.18, 31.18], [110.16, 31.28], [110.16, 31.31], [110.12, 31.41], [110.05, 31.41], [110.04, 31.44], [109.99, 31.47], [109.95, 31.47], [109.97, 31.51], [109.89, 31.52], [109.84, 31.56], [109.73, 31.55], [109.75, 31.6], [109.76, 31.6], [109.74, 31.63], [109.73, 31.7], [109.68, 31.72], [109.62, 31.71], [109.59, 31.73], [109.55, 31.73], [109.5, 31.72], [109.45, 31.72], [109.38, 31.71], [109.28, 31.72], [109.28, 31.74], [109.25, 31.76], [109.28, 31.78], [109.28, 31.8], [109.2, 31.82], [109.19, 31.86], [109.12, 31.89], [109.09, 31.93], [108.99, 31.98], [108.9, 31.98], [108.84, 32.04], [108.79, 32.05], [108.75, 32.08], [108.73, 32.11], [108.68, 32.1], [108.59, 32.17], [108.54, 32.18], [108.51, 32.2], [108.48, 32.18], [108.4, 32.19], [108.37, 32.17], [108.38, 32.15], [108.38, 32.15], [108.38, 32.15], [108.38, 32.15], [108.4, 32.15], [108.45, 32.09], [108.43, 32.06], [108.37, 32.08], [108.34, 32.07], [108.36, 32.04], [108.33, 32.02], [108.37, 31.99], [108.35, 31.97], [108.31, 32], [108.26, 31.97], [108.34, 31.86], [108.39, 31.85], [108.39, 31.83], [108.43, 31.81], [108.46, 31.81], [108.46, 31.78], [108.54, 31.76], [108.51, 31.73], [108.51, 31.69], [108.55, 31.67], [108.52, 31.67], [108.47, 31.64], [108.44, 31.63], [108.39, 31.59], [108.39, 31.54], [108.34, 31.54], [108.34, 31.51], [108.25, 31.5], [108.23, 31.51], [108.19, 31.49], [108.19, 31.47], [108.22, 31.46], [108.22, 31.41], [108.15, 31.37], [108.19, 31.34], [108.1, 31.27], [108.04, 31.25], [108.03, 31.22], [108.08, 31.23], [108.09, 31.2], [108.03, 31.12], [108.01, 31.11], [108.03, 31.06], [108.06, 31.05], [108, 31.03], [107.98, 30.98], [107.94, 30.99], [107.95, 30.92], [107.99, 30.91], [107.96, 30.88], [107.85, 30.79], [107.79, 30.82], [107.76, 30.82], [107.76, 30.86], [107.74, 30.88], [107.69, 30.88], [107.65, 30.82], [107.58, 30.85], [107.52, 30.85], [107.48, 30.84], [107.5, 30.81], [107.45, 30.77], [107.45, 30.77], [107.42, 30.74], [107.46, 30.7], [107.48, 30.66], [107.52, 30.64], [107.49, 30.6], [107.43, 30.55], [107.44, 30.53], [107.41, 30.52], [107.37, 30.47], [107.34, 30.39], [107.29, 30.34], [107.26, 30.27], [107.22, 30.21], [107.1, 30.09], [107.08, 30.09], [107.08, 30.06], [107.06, 30.04], [107.06, 30.04], [107.05, 30.04], [107.05, 30.04], [107.02, 30.04], [106.98, 30.09], [106.98, 30.08], [106.94, 30.04], [106.91, 30.03], [106.86, 30.03], [106.84, 30.05], [106.83, 30.03], [106.83, 30.03], [106.79, 30.02], [106.73, 30.03], [106.72, 30.06], [106.7, 30.07], [106.7, 30.11], [106.67, 30.12], [106.68, 30.16], [106.63, 30.19], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.64, 30.25], [106.61, 30.29], [106.56, 30.32], [106.55, 30.3], [106.5, 30.3], [106.44, 30.31], [106.43, 30.25], [106.4, 30.24], [106.35, 30.25], [106.33, 30.23], [106.31, 30.24], [106.3, 30.21], [106.26, 30.21], [106.26, 30.2], [106.23, 30.19], [106.18, 30.23], [106.17, 30.3], [106.13, 30.32], [106.13, 30.3], [106.07, 30.33], [106.03, 30.37], [105.94, 30.37], [105.9, 30.41], [105.85, 30.41], [105.83, 30.44], [105.79, 30.43], [105.76, 30.38], [105.75, 30.34], [105.71, 30.32], [105.72, 30.25], [105.72, 30.25], [105.67, 30.25], [105.62, 30.28], [105.62, 30.23], [105.66, 30.21], [105.64, 30.19], [105.56, 30.18], [105.55, 30.18], [105.54, 30.15], [105.6, 30.16], [105.57, 30.13], [105.58, 30.13], [105.58, 30.13], [105.58, 30.12], [105.64, 30.1], [105.64, 30.08], [105.68, 30.07], [105.69, 30.04], [105.72, 30.04], [105.75, 30.02], [105.72, 29.98], [105.73, 29.96], [105.7, 29.92], [105.72, 29.89], [105.74, 29.89], [105.71, 29.84], [105.61, 29.84], [105.58, 29.82], [105.57, 29.74], [105.53, 29.71], [105.48, 29.72], [105.48, 29.67], [105.42, 29.69], [105.38, 29.63], [105.35, 29.62], [105.33, 29.59], [105.3, 29.57], [105.31, 29.53], [105.34, 29.46], [105.33, 29.44], [105.39, 29.46], [105.39, 29.46], [105.4, 29.44], [105.37, 29.42], [105.43, 29.42], [105.44, 29.4], [105.42, 29.35], [105.42, 29.31], [105.47, 29.32], [105.46, 29.29], [105.51, 29.28], [105.52, 29.26], [105.56, 29.28], [105.63, 29.28], [105.65, 29.25], [105.7, 29.29], [105.71, 29.22], [105.7, 29.18], [105.73, 29.13], [105.75, 29.13], [105.73, 29.11], [105.76, 29.07], [105.74, 29.04], [105.77, 29.01], [105.76, 28.99], [105.8, 28.96], [105.8, 28.94], [105.83, 28.94], [105.85, 28.93], [105.91, 28.92], [105.97, 28.97], [106, 28.97], [106.04, 28.96], [106.05, 28.91], [106.07, 28.92], [106.1, 28.9], [106.15, 28.9], [106.17, 28.92], [106.21, 28.9], [106.26, 28.85], [106.25, 28.82], [106.27, 28.78], [106.27, 28.74], [106.31, 28.7], [106.3, 28.65], [106.35, 28.58], [106.33, 28.55], [106.37, 28.53]]], [[[109.11, 30.59], [109.11, 30.61], [109.09, 30.58], [109.1, 30.58], [109.1, 30.58], [109.1, 30.58], [109.11, 30.59]]], [[[105.58, 30.12], [105.58, 30.13], [105.58, 30.13], [105.57, 30.13], [105.58, 30.12]]], [[[109.1, 30.58], [109.09, 30.58], [109.1, 30.57], [109.11, 30.57], [109.1, 30.58]]], [[[107.06, 30.04], [107.05, 30.04], [107.05, 30.04], [107.06, 30.04], [107.06, 30.04]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `四川省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[101.17, 27.2], [101.17, 27.18], [101.15, 27.1], [101.16, 27.09], [101.14, 27.02], [101.23, 26.98], [101.23, 26.96], [101.26, 26.96], [101.27, 26.9], [101.31, 26.9], [101.37, 26.88], [101.4, 26.84], [101.36, 26.77], [101.39, 26.75], [101.39, 26.72], [101.44, 26.74], [101.46, 26.73], [101.45, 26.77], [101.47, 26.79], [101.51, 26.77], [101.45, 26.69], [101.48, 26.67], [101.46, 26.64], [101.46, 26.61], [101.4, 26.6], [101.4, 26.59], [101.42, 26.53], [101.46, 26.5], [101.51, 26.5], [101.53, 26.47], [101.57, 26.45], [101.64, 26.39], [101.64, 26.36], [101.66, 26.35], [101.64, 26.32], [101.6, 26.3], [101.59, 26.28], [101.63, 26.22], [101.69, 26.24], [101.74, 26.22], [101.77, 26.17], [101.81, 26.16], [101.8, 26.11], [101.84, 26.08], [101.84, 26.05], [101.86, 26.05], [101.9, 26.1], [101.93, 26.11], [101.95, 26.08], [102.02, 26.1], [102.08, 26.07], [102.11, 26.07], [102.15, 26.11], [102.17, 26.15], [102.24, 26.19], [102.25, 26.21], [102.35, 26.24], [102.39, 26.3], [102.44, 26.3], [102.54, 26.34], [102.57, 26.36], [102.63, 26.34], [102.64, 26.31], [102.6, 26.25], [102.66, 26.22], [102.71, 26.21], [102.74, 26.27], [102.79, 26.3], [102.83, 26.31], [102.88, 26.36], [102.89, 26.34], [102.98, 26.34], [103, 26.37], [102.99, 26.41], [102.99, 26.48], [103.03, 26.49], [103.05, 26.51], [103.05, 26.56], [103.04, 26.56], [103.03, 26.66], [103.01, 26.68], [103.01, 26.71], [102.98, 26.77], [102.99, 26.78], [102.97, 26.84], [102.95, 26.84], [102.9, 26.91], [102.89, 27], [102.87, 27.03], [102.91, 27.13], [102.9, 27.23], [102.88, 27.26], [102.88, 27.3], [102.9, 27.32], [102.94, 27.41], [102.99, 27.37], [103.06, 27.41], [103.08, 27.4], [103.14, 27.42], [103.14, 27.45], [103.19, 27.52], [103.23, 27.57], [103.29, 27.56], [103.29, 27.63], [103.35, 27.68], [103.37, 27.71], [103.39, 27.71], [103.46, 27.78], [103.49, 27.79], [103.51, 27.84], [103.5, 27.91], [103.55, 27.98], [103.52, 27.97], [103.49, 28.03], [103.46, 28.02], [103.43, 28.04], [103.47, 28.12], [103.53, 28.17], [103.57, 28.23], [103.64, 28.26], [103.69, 28.23], [103.7, 28.2], [103.74, 28.24], [103.77, 28.23], [103.83, 28.29], [103.88, 28.32], [103.85, 28.36], [103.86, 28.38], [103.83, 28.44], [103.83, 28.46], [103.78, 28.53], [103.8, 28.56], [103.84, 28.59], [103.83, 28.61], [103.85, 28.67], [103.89, 28.62], [103.91, 28.63], [103.95, 28.6], [104.06, 28.63], [104.1, 28.6], [104.12, 28.63], [104.17, 28.64], [104.23, 28.64], [104.25, 28.66], [104.28, 28.63], [104.31, 28.62], [104.37, 28.65], [104.43, 28.63], [104.42, 28.6], [104.38, 28.59], [104.36, 28.56], [104.32, 28.54], [104.26, 28.54], [104.27, 28.5], [104.25, 28.4], [104.28, 28.34], [104.31, 28.31], [104.34, 28.33], [104.38, 28.33], [104.39, 28.29], [104.42, 28.27], [104.45, 28.27], [104.46, 28.24], [104.44, 28.21], [104.4, 28.2], [104.41, 28.17], [104.44, 28.16], [104.45, 28.11], [104.4, 28.09], [104.37, 28.05], [104.3, 28.05], [104.31, 28.04], [104.36, 28.01], [104.4, 27.95], [104.45, 27.93], [104.51, 27.88], [104.53, 27.89], [104.57, 27.84], [104.61, 27.86], [104.63, 27.85], [104.68, 27.88], [104.74, 27.9], [104.76, 27.88], [104.8, 27.9], [104.84, 27.9], [104.89, 27.91], [104.92, 27.94], [104.9, 27.96], [104.98, 28.02], [104.98, 28.06], [105, 28.06], [105.06, 28.1], [105.12, 28.07], [105.17, 28.07], [105.19, 28.05], [105.17, 28.02], [105.19, 28], [105.22, 27.99], [105.25, 28.01], [105.27, 28], [105.28, 27.94], [105.23, 27.9], [105.26, 27.83], [105.31, 27.81], [105.27, 27.79], [105.29, 27.77], [105.29, 27.71], [105.31, 27.7], [105.35, 27.75], [105.44, 27.78], [105.51, 27.77], [105.56, 27.72], [105.61, 27.72], [105.62, 27.67], [105.66, 27.68], [105.72, 27.68], [105.72, 27.71], [105.77, 27.72], [105.85, 27.71], [105.87, 27.73], [105.92, 27.75], [105.93, 27.73], [105.99, 27.75], [106.02, 27.75], [106.06, 27.78], [106.12, 27.78], [106.19, 27.75], [106.24, 27.77], [106.31, 27.81], [106.34, 27.86], [106.33, 27.9], [106.3, 27.9], [106.31, 27.94], [106.33, 27.95], [106.29, 28.01], [106.25, 28.01], [106.27, 28.07], [106.21, 28.13], [106.15, 28.16], [106.09, 28.16], [105.98, 28.11], [105.94, 28.14], [105.9, 28.12], [105.86, 28.16], [105.89, 28.24], [105.85, 28.26], [105.82, 28.31], [105.79, 28.34], [105.76, 28.31], [105.76, 28.31], [105.74, 28.3], [105.73, 28.27], [105.69, 28.28], [105.64, 28.32], [105.66, 28.36], [105.64, 28.43], [105.61, 28.44], [105.62, 28.52], [105.68, 28.53], [105.69, 28.59], [105.71, 28.59], [105.74, 28.62], [105.76, 28.59], [105.78, 28.61], [105.81, 28.6], [105.88, 28.6], [105.89, 28.67], [105.94, 28.69], [105.97, 28.76], [106, 28.74], [106.03, 28.69], [106.09, 28.68], [106.1, 28.64], [106.15, 28.64], [106.17, 28.63], [106.18, 28.59], [106.25, 28.54], [106.29, 28.54], [106.3, 28.51], [106.35, 28.47], [106.38, 28.48], [106.37, 28.53], [106.33, 28.55], [106.35, 28.58], [106.3, 28.65], [106.31, 28.7], [106.27, 28.74], [106.27, 28.78], [106.25, 28.82], [106.26, 28.85], [106.21, 28.9], [106.17, 28.92], [106.15, 28.9], [106.1, 28.9], [106.07, 28.92], [106.05, 28.91], [106.04, 28.96], [106, 28.97], [105.97, 28.97], [105.91, 28.92], [105.85, 28.93], [105.83, 28.94], [105.8, 28.94], [105.8, 28.96], [105.76, 28.99], [105.77, 29.01], [105.74, 29.04], [105.76, 29.07], [105.73, 29.11], [105.75, 29.13], [105.73, 29.13], [105.7, 29.18], [105.71, 29.22], [105.7, 29.29], [105.65, 29.25], [105.63, 29.28], [105.56, 29.28], [105.52, 29.26], [105.51, 29.28], [105.46, 29.29], [105.47, 29.32], [105.42, 29.31], [105.42, 29.35], [105.44, 29.4], [105.43, 29.42], [105.37, 29.42], [105.4, 29.44], [105.39, 29.46], [105.39, 29.46], [105.33, 29.44], [105.34, 29.46], [105.31, 29.53], [105.3, 29.57], [105.33, 29.59], [105.35, 29.62], [105.38, 29.63], [105.42, 29.69], [105.48, 29.67], [105.48, 29.72], [105.53, 29.71], [105.57, 29.74], [105.58, 29.82], [105.61, 29.84], [105.71, 29.84], [105.74, 29.89], [105.72, 29.89], [105.7, 29.92], [105.73, 29.96], [105.72, 29.98], [105.75, 30.02], [105.72, 30.04], [105.69, 30.04], [105.68, 30.07], [105.64, 30.08], [105.64, 30.1], [105.58, 30.12], [105.57, 30.13], [105.6, 30.16], [105.54, 30.15], [105.55, 30.18], [105.56, 30.19], [105.56, 30.19], [105.56, 30.18], [105.64, 30.19], [105.66, 30.21], [105.62, 30.23], [105.62, 30.28], [105.67, 30.25], [105.72, 30.25], [105.72, 30.25], [105.71, 30.32], [105.75, 30.34], [105.76, 30.38], [105.79, 30.43], [105.83, 30.44], [105.85, 30.41], [105.9, 30.41], [105.94, 30.37], [106.03, 30.37], [106.07, 30.33], [106.13, 30.3], [106.13, 30.32], [106.17, 30.3], [106.18, 30.23], [106.23, 30.19], [106.26, 30.2], [106.26, 30.2], [106.26, 30.21], [106.26, 30.21], [106.3, 30.21], [106.31, 30.24], [106.33, 30.23], [106.35, 30.25], [106.4, 30.24], [106.43, 30.25], [106.44, 30.31], [106.5, 30.3], [106.55, 30.3], [106.56, 30.32], [106.61, 30.29], [106.64, 30.25], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.61, 30.24], [106.63, 30.19], [106.68, 30.16], [106.67, 30.12], [106.7, 30.11], [106.7, 30.07], [106.72, 30.06], [106.73, 30.03], [106.79, 30.02], [106.83, 30.03], [106.83, 30.03], [106.84, 30.05], [106.86, 30.03], [106.91, 30.03], [106.94, 30.04], [106.98, 30.08], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [107.02, 30.04], [107.05, 30.04], [107.06, 30.04], [107.08, 30.06], [107.08, 30.09], [107.1, 30.09], [107.22, 30.21], [107.26, 30.27], [107.29, 30.34], [107.34, 30.39], [107.37, 30.47], [107.41, 30.52], [107.44, 30.53], [107.43, 30.55], [107.49, 30.6], [107.52, 30.64], [107.48, 30.66], [107.46, 30.7], [107.42, 30.74], [107.45, 30.77], [107.45, 30.77], [107.5, 30.81], [107.48, 30.84], [107.52, 30.85], [107.58, 30.85], [107.65, 30.82], [107.69, 30.88], [107.74, 30.88], [107.76, 30.86], [107.76, 30.82], [107.79, 30.82], [107.85, 30.79], [107.96, 30.88], [107.99, 30.91], [107.95, 30.92], [107.94, 30.99], [107.98, 30.98], [108, 31.03], [108.06, 31.05], [108.03, 31.06], [108.01, 31.11], [108.03, 31.12], [108.09, 31.2], [108.08, 31.23], [108.03, 31.22], [108.04, 31.25], [108.1, 31.27], [108.19, 31.34], [108.15, 31.37], [108.22, 31.41], [108.22, 31.46], [108.19, 31.47], [108.19, 31.49], [108.23, 31.51], [108.25, 31.5], [108.34, 31.51], [108.34, 31.54], [108.39, 31.54], [108.39, 31.59], [108.44, 31.63], [108.47, 31.64], [108.52, 31.67], [108.55, 31.67], [108.51, 31.69], [108.51, 31.73], [108.54, 31.76], [108.46, 31.78], [108.46, 31.81], [108.43, 31.81], [108.39, 31.83], [108.39, 31.85], [108.34, 31.86], [108.26, 31.97], [108.31, 32], [108.35, 31.97], [108.37, 31.99], [108.33, 32.02], [108.36, 32.04], [108.34, 32.07], [108.37, 32.08], [108.43, 32.06], [108.45, 32.09], [108.4, 32.15], [108.38, 32.15], [108.38, 32.15], [108.38, 32.15], [108.38, 32.15], [108.37, 32.17], [108.4, 32.19], [108.48, 32.18], [108.51, 32.2], [108.51, 32.25], [108.47, 32.27], [108.41, 32.25], [108.39, 32.26], [108.31, 32.23], [108.24, 32.27], [108.18, 32.22], [108.16, 32.24], [108.14, 32.22], [108.09, 32.23], [108.02, 32.21], [108.02, 32.18], [107.98, 32.15], [107.92, 32.2], [107.89, 32.21], [107.86, 32.2], [107.81, 32.25], [107.75, 32.34], [107.71, 32.33], [107.68, 32.4], [107.65, 32.41], [107.6, 32.41], [107.53, 32.38], [107.49, 32.43], [107.46, 32.42], [107.46, 32.45], [107.44, 32.47], [107.44, 32.53], [107.38, 32.54], [107.36, 32.51], [107.31, 32.49], [107.29, 32.46], [107.26, 32.4], [107.21, 32.43], [107.19, 32.47], [107.13, 32.48], [107.08, 32.54], [107.11, 32.6], [107.1, 32.65], [107.06, 32.69], [107.07, 32.71], [107.01, 32.72], [106.91, 32.7], [106.9, 32.72], [106.85, 32.72], [106.82, 32.71], [106.79, 32.71], [106.78, 32.74], [106.73, 32.74], [106.67, 32.69], [106.63, 32.68], [106.59, 32.69], [106.52, 32.67], [106.5, 32.65], [106.45, 32.66], [106.42, 32.62], [106.39, 32.63], [106.35, 32.67], [106.3, 32.68], [106.27, 32.67], [106.25, 32.69], [106.17, 32.7], [106.12, 32.72], [106.07, 32.76], [106.07, 32.76], [106.09, 32.82], [106.07, 32.83], [106.04, 32.86], [106.01, 32.83], [105.97, 32.85], [105.93, 32.83], [105.89, 32.84], [105.85, 32.82], [105.83, 32.82], [105.82, 32.77], [105.78, 32.75], [105.77, 32.77], [105.72, 32.76], [105.68, 32.73], [105.6, 32.7], [105.59, 32.73], [105.56, 32.72], [105.56, 32.79], [105.53, 32.79], [105.52, 32.85], [105.5, 32.87], [105.5, 32.91], [105.47, 32.93], [105.41, 32.92], [105.41, 32.89], [105.38, 32.88], [105.4, 32.85], [105.4, 32.85], [105.43, 32.78], [105.45, 32.77], [105.45, 32.73], [105.37, 32.71], [105.35, 32.68], [105.3, 32.66], [105.26, 32.65], [105.22, 32.67], [105.22, 32.64], [105.19, 32.62], [105.11, 32.59], [105.08, 32.64], [105.03, 32.65], [104.93, 32.61], [104.88, 32.6], [104.85, 32.65], [104.82, 32.66], [104.8, 32.64], [104.74, 32.64], [104.7, 32.67], [104.64, 32.66], [104.59, 32.7], [104.58, 32.72], [104.53, 32.73], [104.51, 32.75], [104.46, 32.75], [104.36, 32.82], [104.29, 32.84], [104.28, 32.9], [104.29, 32.94], [104.35, 32.94], [104.38, 32.95], [104.38, 32.99], [104.43, 33.01], [104.39, 33.04], [104.34, 33.04], [104.38, 33.11], [104.35, 33.16], [104.33, 33.22], [104.32, 33.27], [104.3, 33.3], [104.33, 33.32], [104.39, 33.3], [104.42, 33.33], [104.37, 33.35], [104.29, 33.34], [104.27, 33.39], [104.22, 33.4], [104.21, 33.45], [104.18, 33.47], [104.16, 33.54], [104.18, 33.6], [104.1, 33.66], [104.05, 33.69], [103.98, 33.67], [103.86, 33.68], [103.78, 33.66], [103.69, 33.69], [103.67, 33.69], [103.65, 33.71], [103.59, 33.72], [103.56, 33.7], [103.55, 33.67], [103.52, 33.68], [103.55, 33.72], [103.52, 33.81], [103.46, 33.8], [103.43, 33.75], [103.35, 33.74], [103.28, 33.77], [103.28, 33.8], [103.25, 33.81], [103.23, 33.79], [103.17, 33.81], [103.15, 33.82], [103.18, 33.9], [103.16, 33.93], [103.13, 33.93], [103.12, 33.95], [103.16, 34], [103.15, 34.04], [103.12, 34.03], [103.13, 34.07], [103.18, 34.08], [103.12, 34.11], [103.12, 34.16], [103.1, 34.18], [103.05, 34.2], [103.01, 34.18], [102.97, 34.21], [102.98, 34.25], [102.95, 34.29], [102.91, 34.31], [102.86, 34.3], [102.86, 34.27], [102.8, 34.27], [102.78, 34.24], [102.73, 34.24], [102.69, 34.2], [102.66, 34.19], [102.65, 34.17], [102.6, 34.15], [102.66, 34.11], [102.65, 34.08], [102.62, 34.1], [102.51, 34.09], [102.47, 34.07], [102.44, 34.09], [102.41, 34.03], [102.39, 33.97], [102.35, 33.97], [102.32, 33.99], [102.29, 33.98], [102.25, 33.99], [102.23, 33.96], [102.17, 33.98], [102.14, 33.97], [102.25, 33.86], [102.26, 33.82], [102.24, 33.79], [102.3, 33.78], [102.32, 33.75], [102.28, 33.72], [102.34, 33.73], [102.32, 33.67], [102.35, 33.61], [102.44, 33.57], [102.48, 33.54], [102.45, 33.53], [102.46, 33.5], [102.46, 33.45], [102.45, 33.45], [102.39, 33.4], [102.37, 33.41], [102.31, 33.4], [102.3, 33.41], [102.26, 33.41], [102.22, 33.35], [102.19, 33.34], [102.22, 33.25], [102.2, 33.22], [102.16, 33.24], [102.14, 33.27], [102.12, 33.29], [102.09, 33.23], [102.09, 33.2], [102.05, 33.19], [101.99, 33.2], [101.94, 33.19], [101.92, 33.15], [101.89, 33.14], [101.87, 33.1], [101.83, 33.12], [101.84, 33.18], [101.83, 33.21], [101.77, 33.25], [101.77, 33.27], [101.88, 33.31], [101.89, 33.38], [101.92, 33.43], [101.95, 33.44], [101.91, 33.48], [101.91, 33.54], [101.88, 33.58], [101.84, 33.6], [101.83, 33.55], [101.78, 33.56], [101.77, 33.54], [101.78, 33.53], [101.77, 33.46], [101.7, 33.43], [101.66, 33.38], [101.65, 33.32], [101.68, 33.3], [101.74, 33.28], [101.71, 33.21], [101.65, 33.16], [101.66, 33.14], [101.63, 33.1], [101.56, 33.17], [101.52, 33.19], [101.49, 33.23], [101.4, 33.23], [101.39, 33.21], [101.39, 33.16], [101.38, 33.15], [101.3, 33.26], [101.22, 33.26], [101.18, 33.27], [101.16, 33.24], [101.12, 33.22], [101.12, 33.19], [101.17, 33.1], [101.14, 33.09], [101.15, 33.06], [101.18, 33.04], [101.17, 33.01], [101.18, 32.98], [101.13, 32.99], [101.13, 32.95], [101.12, 32.91], [101.18, 32.89], [101.22, 32.86], [101.24, 32.83], [101.22, 32.73], [101.16, 32.66], [101.12, 32.66], [101.08, 32.68], [101.03, 32.66], [101, 32.63], [100.96, 32.62], [100.93, 32.6], [100.89, 32.63], [100.83, 32.65], [100.77, 32.64], [100.69, 32.68], [100.71, 32.65], [100.71, 32.61], [100.67, 32.63], [100.66, 32.62], [100.66, 32.55], [100.65, 32.53], [100.6, 32.55], [100.55, 32.57], [100.52, 32.63], [100.47, 32.69], [100.45, 32.69], [100.42, 32.73], [100.38, 32.7], [100.4, 32.76], [100.34, 32.72], [100.26, 32.74], [100.23, 32.7], [100.23, 32.65], [100.21, 32.61], [100.19, 32.63], [100.11, 32.64], [100.09, 32.67], [100.14, 32.72], [100.12, 32.8], [100.12, 32.84], [100.06, 32.9], [100.03, 32.9], [100.04, 32.93], [99.96, 32.95], [99.95, 32.99], [99.88, 33.05], [99.88, 32.99], [99.85, 32.94], [99.81, 32.94], [99.79, 32.96], [99.76, 32.92], [99.79, 32.88], [99.77, 32.83], [99.76, 32.77], [99.72, 32.73], [99.7, 32.77], [99.65, 32.77], [99.64, 32.79], [99.59, 32.79], [99.56, 32.84], [99.45, 32.86], [99.38, 32.9], [99.35, 32.89], [99.27, 32.88], [99.25, 32.92], [99.24, 32.98], [99.21, 32.99], [99.2, 33.04], [99.12, 33.05], [99.09, 33.08], [99.02, 33.09], [99.01, 33.08], [98.97, 33.1], [98.97, 33.12], [98.92, 33.12], [98.86, 33.15], [98.8, 33.22], [98.8, 33.27], [98.76, 33.28], [98.78, 33.37], [98.74, 33.41], [98.74, 33.48], [98.73, 33.5], [98.68, 33.52], [98.65, 33.55], [98.65, 33.6], [98.62, 33.61], [98.62, 33.64], [98.66, 33.65], [98.61, 33.68], [98.58, 33.73], [98.54, 33.75], [98.52, 33.77], [98.49, 33.77], [98.49, 33.8], [98.46, 33.85], [98.43, 33.84], [98.41, 33.87], [98.43, 33.91], [98.42, 33.96], [98.44, 33.98], [98.43, 34.03], [98.4, 34.05], [98.4, 34.09], [98.34, 34.09], [98.26, 34.08], [98.21, 34.08], [98.16, 34.11], [98.1, 34.12], [98.03, 34.12], [97.95, 34.19], [97.9, 34.21], [97.81, 34.21], [97.8, 34.2], [97.8, 34.2], [97.79, 34.18], [97.79, 34.18], [97.77, 34.16], [97.67, 34.13], [97.7, 34.04], [97.65, 34], [97.66, 33.96], [97.63, 33.92], [97.6, 33.93], [97.52, 33.9], [97.5, 33.91], [97.46, 33.89], [97.4, 33.89], [97.4, 33.85], [97.37, 33.84], [97.37, 33.82], [97.41, 33.8], [97.42, 33.75], [97.42, 33.73], [97.44, 33.68], [97.42, 33.61], [97.45, 33.58], [97.52, 33.58], [97.51, 33.52], [97.55, 33.47], [97.63, 33.46], [97.67, 33.43], [97.75, 33.41], [97.68, 33.34], [97.62, 33.34], [97.61, 33.26], [97.55, 33.2], [97.49, 33.17], [97.5, 33.14], [97.49, 33.11], [97.52, 33.1], [97.54, 33.04], [97.5, 33.01], [97.52, 32.99], [97.44, 32.98], [97.38, 32.96], [97.35, 32.9], [97.38, 32.89], [97.39, 32.83], [97.39, 32.78], [97.43, 32.71], [97.42, 32.7], [97.48, 32.65], [97.54, 32.64], [97.54, 32.62], [97.61, 32.61], [97.62, 32.59], [97.7, 32.53], [97.73, 32.53], [97.8, 32.52], [97.81, 32.5], [97.86, 32.5], [97.88, 32.49], [97.94, 32.48], [98.08, 32.42], [98.11, 32.39], [98.13, 32.4], [98.22, 32.34], [98.21, 32.32], [98.23, 32.26], [98.22, 32.23], [98.26, 32.21], [98.3, 32.12], [98.36, 32.09], [98.4, 32.05], [98.4, 32.03], [98.43, 32.01], [98.43, 31.92], [98.4, 31.9], [98.43, 31.86], [98.41, 31.83], [98.46, 31.8], [98.51, 31.75], [98.52, 31.72], [98.55, 31.72], [98.55, 31.66], [98.62, 31.59], [98.65, 31.58], [98.7, 31.54], [98.71, 31.51], [98.84, 31.43], [98.84, 31.42], [98.89, 31.37], [98.81, 31.31], [98.81, 31.28], [98.77, 31.25], [98.69, 31.33], [98.64, 31.34], [98.62, 31.3], [98.6, 31.26], [98.62, 31.22], [98.6, 31.19], [98.68, 31.15], [98.71, 31.12], [98.71, 31.08], [98.74, 31.05], [98.77, 31.03], [98.81, 31], [98.8, 30.95], [98.77, 30.91], [98.8, 30.88], [98.85, 30.85], [98.9, 30.78], [98.96, 30.77], [98.96, 30.73], [98.91, 30.7], [98.92, 30.61], [98.94, 30.6], [98.93, 30.57], [98.93, 30.52], [98.97, 30.45], [98.97, 30.33], [98.99, 30.28], [98.97, 30.26], [98.99, 30.22], [98.98, 30.18], [98.99, 30.15], [99.04, 30.08], [99.04, 30.05], [99.06, 29.96], [99.07, 29.93], [99.02, 29.85], [99.02, 29.79], [98.99, 29.68], [99.01, 29.61], [99.05, 29.56], [99.04, 29.52], [99.07, 29.42], [99.06, 29.42], [99.08, 29.32], [99.11, 29.24], [99.11, 29.22], [99.11, 29.16], [99.12, 29.1], [99.11, 29.07], [99.13, 28.95], [99.12, 28.89], [99.1, 28.84], [99.11, 28.77], [99.13, 28.73], [99.13, 28.7], [99.15, 28.64], [99.18, 28.59], [99.17, 28.57], [99.19, 28.49], [99.19, 28.44], [99.16, 28.43], [99.2, 28.37], [99.23, 28.35], [99.24, 28.32], [99.29, 28.29], [99.31, 28.23], [99.37, 28.18], [99.41, 28.3], [99.39, 28.32], [99.44, 28.4], [99.4, 28.44], [99.43, 28.45], [99.4, 28.49], [99.4, 28.55], [99.46, 28.55], [99.47, 28.58], [99.5, 28.62], [99.54, 28.62], [99.53, 28.68], [99.55, 28.71], [99.61, 28.74], [99.61, 28.78], [99.63, 28.81], [99.68, 28.81], [99.72, 28.85], [99.72, 28.76], [99.76, 28.7], [99.79, 28.7], [99.83, 28.66], [99.83, 28.63], [99.87, 28.63], [99.88, 28.61], [99.92, 28.6], [99.99, 28.53], [99.99, 28.48], [100.07, 28.43], [100.06, 28.37], [100.14, 28.35], [100.18, 28.33], [100.15, 28.29], [100.19, 28.25], [100.15, 28.21], [100.1, 28.2], [100.09, 28.18], [100.06, 28.19], [100.03, 28.18], [100.02, 28.15], [100.06, 28.1], [100.09, 28.03], [100.12, 28.02], [100.2, 27.94], [100.17, 27.91], [100.21, 27.88], [100.31, 27.86], [100.31, 27.83], [100.29, 27.81], [100.3, 27.79], [100.31, 27.72], [100.33, 27.72], [100.35, 27.76], [100.41, 27.82], [100.44, 27.87], [100.5, 27.85], [100.51, 27.83], [100.55, 27.81], [100.61, 27.86], [100.63, 27.92], [100.68, 27.92], [100.72, 27.86], [100.71, 27.8], [100.76, 27.77], [100.78, 27.74], [100.78, 27.69], [100.85, 27.67], [100.83, 27.62], [100.85, 27.62], [100.91, 27.52], [100.9, 27.45], [100.94, 27.47], [100.95, 27.43], [101.02, 27.33], [101.03, 27.27], [101.04, 27.22], [101.07, 27.19], [101.12, 27.21], [101.17, 27.2], [101.17, 27.2]]], [[[106.26, 30.21], [106.26, 30.21], [106.26, 30.2], [106.26, 30.2], [106.26, 30.21]]], [[[106.98, 30.09], [106.98, 30.09], [106.98, 30.08], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09], [106.98, 30.09]]], [[[105.56, 30.19], [105.56, 30.19], [105.55, 30.18], [105.56, 30.18], [105.56, 30.19]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `贵州省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[109.27, 28.49], [109.23, 28.47], [109.19, 28.47], [109.15, 28.42], [109.15, 28.35], [109.12, 28.28], [109.08, 28.25], [109.1, 28.2], [109.09, 28.18], [109.03, 28.22], [109.01, 28.16], [108.93, 28.19], [108.92, 28.22], [108.9, 28.22], [108.86, 28.2], [108.82, 28.25], [108.77, 28.21], [108.74, 28.23], [108.73, 28.28], [108.76, 28.3], [108.78, 28.38], [108.76, 28.39], [108.78, 28.43], [108.75, 28.45], [108.71, 28.5], [108.7, 28.48], [108.66, 28.48], [108.64, 28.46], [108.69, 28.42], [108.7, 28.4], [108.66, 28.36], [108.67, 28.33], [108.61, 28.32], [108.58, 28.34], [108.58, 28.39], [108.61, 28.41], [108.61, 28.44], [108.59, 28.46], [108.57, 28.53], [108.61, 28.54], [108.6, 28.59], [108.64, 28.62], [108.58, 28.66], [108.5, 28.64], [108.5, 28.63], [108.44, 28.63], [108.33, 28.68], [108.35, 28.74], [108.39, 28.77], [108.39, 28.8], [108.35, 28.82], [108.35, 28.86], [108.36, 28.89], [108.35, 28.94], [108.32, 28.96], [108.3, 29.05], [108.31, 29.08], [108.28, 29.09], [108.26, 29.04], [108.19, 29.07], [108.15, 29.05], [108.07, 29.09], [108.03, 29.04], [107.93, 29.03], [107.91, 29.01], [107.88, 29.01], [107.87, 28.96], [107.81, 28.98], [107.82, 29.03], [107.78, 29.05], [107.81, 29.14], [107.75, 29.2], [107.7, 29.14], [107.66, 29.16], [107.61, 29.16], [107.59, 29.15], [107.57, 29.22], [107.49, 29.17], [107.44, 29.2], [107.4, 29.18], [107.41, 29.14], [107.43, 29.13], [107.41, 29.09], [107.37, 29.09], [107.4, 29.04], [107.36, 29.01], [107.4, 28.99], [107.41, 28.96], [107.44, 28.94], [107.41, 28.91], [107.38, 28.85], [107.34, 28.85], [107.33, 28.81], [107.26, 28.79], [107.25, 28.76], [107.22, 28.77], [107.21, 28.82], [107.23, 28.84], [107.19, 28.84], [107.21, 28.87], [107.14, 28.89], [107.02, 28.88], [107.02, 28.86], [106.98, 28.85], [106.99, 28.78], [106.95, 28.77], [106.92, 28.81], [106.87, 28.78], [106.85, 28.78], [106.82, 28.76], [106.87, 28.69], [106.89, 28.7], [106.87, 28.62], [106.83, 28.62], [106.81, 28.59], [106.78, 28.63], [106.76, 28.61], [106.78, 28.56], [106.74, 28.55], [106.73, 28.52], [106.75, 28.47], [106.71, 28.45], [106.7, 28.48], [106.63, 28.5], [106.56, 28.49], [106.57, 28.52], [106.62, 28.55], [106.61, 28.59], [106.64, 28.62], [106.62, 28.65], [106.65, 28.65], [106.62, 28.67], [106.62, 28.69], [106.59, 28.69], [106.56, 28.72], [106.56, 28.76], [106.47, 28.83], [106.45, 28.82], [106.46, 28.76], [106.49, 28.74], [106.53, 28.68], [106.5, 28.66], [106.49, 28.59], [106.47, 28.59], [106.5, 28.54], [106.48, 28.53], [106.4, 28.57], [106.37, 28.53], [106.38, 28.48], [106.35, 28.47], [106.3, 28.51], [106.29, 28.54], [106.25, 28.54], [106.18, 28.59], [106.17, 28.63], [106.15, 28.64], [106.1, 28.64], [106.09, 28.68], [106.03, 28.69], [106, 28.74], [105.97, 28.76], [105.94, 28.69], [105.89, 28.67], [105.88, 28.6], [105.81, 28.6], [105.78, 28.61], [105.76, 28.59], [105.74, 28.62], [105.71, 28.59], [105.69, 28.59], [105.68, 28.53], [105.62, 28.52], [105.61, 28.44], [105.64, 28.43], [105.66, 28.36], [105.64, 28.32], [105.69, 28.28], [105.73, 28.27], [105.74, 28.3], [105.76, 28.31], [105.76, 28.31], [105.79, 28.34], [105.82, 28.31], [105.85, 28.26], [105.89, 28.24], [105.86, 28.16], [105.9, 28.12], [105.94, 28.14], [105.98, 28.11], [106.09, 28.16], [106.15, 28.16], [106.21, 28.13], [106.27, 28.07], [106.25, 28.01], [106.29, 28.01], [106.33, 27.95], [106.31, 27.94], [106.3, 27.9], [106.33, 27.9], [106.34, 27.86], [106.31, 27.81], [106.24, 27.77], [106.19, 27.75], [106.12, 27.78], [106.06, 27.78], [106.02, 27.75], [105.99, 27.75], [105.93, 27.73], [105.92, 27.75], [105.87, 27.73], [105.85, 27.71], [105.77, 27.72], [105.72, 27.71], [105.72, 27.68], [105.66, 27.68], [105.62, 27.67], [105.61, 27.72], [105.56, 27.72], [105.51, 27.77], [105.44, 27.78], [105.35, 27.75], [105.31, 27.7], [105.3, 27.63], [105.3, 27.61], [105.26, 27.58], [105.23, 27.55], [105.26, 27.51], [105.23, 27.49], [105.23, 27.44], [105.18, 27.37], [105.18, 27.39], [105.12, 27.42], [105.07, 27.42], [105.01, 27.38], [104.91, 27.33], [104.87, 27.29], [104.85, 27.3], [104.86, 27.33], [104.82, 27.35], [104.77, 27.32], [104.75, 27.35], [104.61, 27.31], [104.57, 27.33], [104.54, 27.33], [104.5, 27.41], [104.47, 27.41], [104.36, 27.47], [104.31, 27.41], [104.3, 27.37], [104.25, 27.34], [104.25, 27.29], [104.21, 27.3], [104.17, 27.26], [104.11, 27.34], [104.08, 27.33], [104.02, 27.38], [104.02, 27.43], [103.96, 27.43], [103.93, 27.44], [103.91, 27.39], [103.9, 27.35], [103.87, 27.33], [103.87, 27.28], [103.8, 27.27], [103.8, 27.25], [103.75, 27.21], [103.7, 27.13], [103.63, 27.12], [103.62, 27.1], [103.65, 27.09], [103.66, 27.07], [103.61, 27.08], [103.6, 27.06], [103.62, 27.04], [103.62, 27.01], [103.68, 27.05], [103.7, 27.05], [103.73, 27.02], [103.75, 26.96], [103.78, 26.95], [103.76, 26.91], [103.78, 26.87], [103.72, 26.85], [103.71, 26.79], [103.73, 26.74], [103.77, 26.72], [103.76, 26.69], [103.75, 26.62], [103.76, 26.59], [103.82, 26.55], [103.82, 26.53], [103.87, 26.51], [103.95, 26.52], [104.01, 26.51], [104.07, 26.51], [104.07, 26.57], [104.12, 26.64], [104.16, 26.65], [104.22, 26.62], [104.27, 26.62], [104.27, 26.63], [104.31, 26.61], [104.35, 26.62], [104.4, 26.69], [104.42, 26.71], [104.47, 26.64], [104.46, 26.6], [104.49, 26.58], [104.56, 26.59], [104.58, 26.57], [104.57, 26.52], [104.6, 26.52], [104.64, 26.48], [104.63, 26.45], [104.67, 26.43], [104.66, 26.4], [104.68, 26.38], [104.66, 26.34], [104.59, 26.32], [104.54, 26.25], [104.55, 26.23], [104.52, 26.17], [104.53, 26.11], [104.5, 26.07], [104.46, 26.09], [104.47, 26.01], [104.44, 25.93], [104.41, 25.91], [104.44, 25.87], [104.42, 25.84], [104.4, 25.76], [104.37, 25.73], [104.33, 25.76], [104.31, 25.65], [104.33, 25.6], [104.39, 25.6], [104.43, 25.58], [104.44, 25.52], [104.42, 25.5], [104.43, 25.47], [104.45, 25.5], [104.48, 25.49], [104.52, 25.53], [104.56, 25.52], [104.54, 25.4], [104.57, 25.4], [104.62, 25.36], [104.65, 25.36], [104.64, 25.3], [104.69, 25.3], [104.74, 25.27], [104.82, 25.26], [104.83, 25.24], [104.81, 25.22], [104.82, 25.17], [104.8, 25.16], [104.75, 25.21], [104.72, 25.2], [104.73, 25.17], [104.7, 25.12], [104.69, 25.08], [104.62, 25.06], [104.68, 25.05], [104.71, 25], [104.66, 24.96], [104.64, 24.9], [104.59, 24.87], [104.54, 24.81], [104.54, 24.76], [104.53, 24.73], [104.6, 24.71], [104.63, 24.66], [104.7, 24.65], [104.73, 24.62], [104.77, 24.66], [104.84, 24.68], [104.87, 24.73], [104.9, 24.75], [105.03, 24.79], [105.03, 24.82], [105.04, 24.87], [105.08, 24.92], [105.1, 24.93], [105.13, 24.96], [105.16, 24.96], [105.18, 24.99], [105.21, 25], [105.25, 24.97], [105.27, 24.93], [105.33, 24.93], [105.37, 24.94], [105.43, 24.93], [105.46, 24.87], [105.49, 24.83], [105.5, 24.81], [105.57, 24.8], [105.61, 24.8], [105.62, 24.78], [105.71, 24.77], [105.77, 24.72], [105.83, 24.7], [105.86, 24.73], [105.94, 24.73], [105.96, 24.68], [106.02, 24.63], [106.05, 24.68], [106.11, 24.71], [106.15, 24.76], [106.17, 24.76], [106.21, 24.85], [106.2, 24.89], [106.15, 24.95], [106.19, 24.95], [106.22, 24.98], [106.25, 24.97], [106.3, 24.97], [106.33, 24.99], [106.44, 25.02], [106.45, 25.03], [106.52, 25.05], [106.55, 25.08], [106.59, 25.09], [106.64, 25.13], [106.64, 25.16], [106.69, 25.18], [106.73, 25.16], [106.76, 25.18], [106.79, 25.17], [106.85, 25.19], [106.89, 25.18], [106.9, 25.23], [106.93, 25.25], [106.98, 25.23], [107.01, 25.28], [107.01, 25.35], [106.99, 25.36], [106.96, 25.44], [107, 25.44], [107.02, 25.5], [107.07, 25.51], [107.06, 25.56], [107.19, 25.58], [107.21, 25.61], [107.23, 25.6], [107.23, 25.56], [107.26, 25.54], [107.34, 25.46], [107.31, 25.43], [107.32, 25.4], [107.36, 25.39], [107.38, 25.41], [107.42, 25.39], [107.41, 25.35], [107.43, 25.29], [107.48, 25.3], [107.49, 25.28], [107.47, 25.21], [107.51, 25.21], [107.58, 25.26], [107.6, 25.25], [107.63, 25.31], [107.66, 25.32], [107.66, 25.26], [107.7, 25.22], [107.7, 25.19], [107.74, 25.24], [107.76, 25.23], [107.76, 25.19], [107.79, 25.15], [107.76, 25.13], [107.84, 25.12], [107.87, 25.14], [107.93, 25.16], [108, 25.2], [108.08, 25.19], [108.12, 25.21], [108.14, 25.27], [108.15, 25.32], [108.14, 25.39], [108.19, 25.41], [108.16, 25.44], [108.19, 25.46], [108.25, 25.43], [108.24, 25.46], [108.28, 25.48], [108.31, 25.53], [108.35, 25.54], [108.36, 25.51], [108.4, 25.49], [108.42, 25.44], [108.47, 25.46], [108.59, 25.37], [108.59, 25.34], [108.63, 25.31], [108.63, 25.34], [108.6, 25.43], [108.61, 25.49], [108.63, 25.52], [108.69, 25.53], [108.66, 25.55], [108.66, 25.58], [108.69, 25.59], [108.69, 25.62], [108.72, 25.63], [108.78, 25.63], [108.8, 25.58], [108.78, 25.55], [108.81, 25.53], [108.83, 25.55], [108.89, 25.56], [108.89, 25.54], [108.95, 25.56], [109.02, 25.51], [109.09, 25.55], [109.05, 25.57], [109.03, 25.63], [109.08, 25.69], [109.08, 25.72], [109.04, 25.74], [109.01, 25.73], [108.95, 25.69], [108.95, 25.69], [108.9, 25.68], [108.9, 25.71], [108.94, 25.74], [108.96, 25.73], [109, 25.77], [108.99, 25.78], [109.05, 25.79], [109.08, 25.78], [109.1, 25.81], [109.14, 25.8], [109.13, 25.76], [109.15, 25.74], [109.21, 25.79], [109.21, 25.74], [109.3, 25.71], [109.34, 25.73], [109.33, 25.76], [109.34, 25.83], [109.36, 25.84], [109.4, 25.9], [109.44, 25.93], [109.41, 25.97], [109.47, 26.01], [109.48, 26.03], [109.45, 26.06], [109.45, 26.1], [109.5, 26.1], [109.51, 26.13], [109.48, 26.15], [109.44, 26.24], [109.47, 26.31], [109.44, 26.29], [109.37, 26.28], [109.35, 26.26], [109.33, 26.29], [109.29, 26.3], [109.27, 26.33], [109.3, 26.35], [109.32, 26.42], [109.38, 26.45], [109.36, 26.47], [109.39, 26.49], [109.38, 26.52], [109.41, 26.53], [109.39, 26.6], [109.35, 26.66], [109.33, 26.65], [109.31, 26.66], [109.28, 26.7], [109.35, 26.69], [109.41, 26.72], [109.45, 26.76], [109.49, 26.76], [109.48, 26.83], [109.47, 26.83], [109.45, 26.86], [109.44, 26.89], [109.56, 26.95], [109.52, 27.06], [109.5, 27.08], [109.49, 27.05], [109.45, 27.07], [109.47, 27.13], [109.44, 27.12], [109.42, 27.15], [109.36, 27.15], [109.34, 27.14], [109.26, 27.13], [109.24, 27.15], [109.22, 27.11], [109.17, 27.07], [109.1, 27.07], [109.13, 27.12], [109.03, 27.1], [109.01, 27.08], [108.94, 27.04], [108.94, 27.02], [108.94, 27.02], [108.88, 27.02], [108.79, 27.08], [108.88, 27.11], [108.93, 27.16], [108.91, 27.2], [108.96, 27.24], [108.98, 27.27], [109.05, 27.29], [109.04, 27.33], [109.1, 27.34], [109.14, 27.42], [109.14, 27.45], [109.17, 27.42], [109.2, 27.45], [109.25, 27.42], [109.3, 27.42], [109.3, 27.48], [109.4, 27.55], [109.46, 27.57], [109.45, 27.59], [109.47, 27.63], [109.46, 27.67], [109.47, 27.68], [109.41, 27.73], [109.37, 27.72], [109.38, 27.74], [109.33, 27.78], [109.35, 27.84], [109.32, 27.87], [109.3, 27.96], [109.32, 27.99], [109.36, 28.01], [109.38, 28.03], [109.34, 28.06], [109.3, 28.04], [109.31, 28.1], [109.34, 28.14], [109.34, 28.19], [109.37, 28.25], [109.39, 28.27], [109.34, 28.29], [109.32, 28.28], [109.28, 28.31], [109.27, 28.34], [109.29, 28.37], [109.26, 28.39], [109.26, 28.46], [109.27, 28.49]]], [[[109.48, 26.83], [109.49, 26.76], [109.52, 26.75], [109.52, 26.75], [109.5, 26.82], [109.51, 26.84], [109.51, 26.88], [109.49, 26.9], [109.45, 26.86], [109.47, 26.83], [109.48, 26.83]]], [[[109.53, 26.74], [109.57, 26.73], [109.6, 26.76], [109.55, 26.74], [109.53, 26.74]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `云南省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[105.31, 27.7], [105.29, 27.71], [105.29, 27.77], [105.27, 27.79], [105.31, 27.81], [105.26, 27.83], [105.23, 27.9], [105.28, 27.94], [105.27, 28], [105.25, 28.01], [105.22, 27.99], [105.19, 28], [105.17, 28.02], [105.19, 28.05], [105.17, 28.07], [105.12, 28.07], [105.06, 28.1], [105, 28.06], [104.98, 28.06], [104.98, 28.02], [104.9, 27.96], [104.92, 27.94], [104.89, 27.91], [104.84, 27.9], [104.8, 27.9], [104.76, 27.88], [104.74, 27.9], [104.68, 27.88], [104.63, 27.85], [104.61, 27.86], [104.57, 27.84], [104.53, 27.89], [104.51, 27.88], [104.45, 27.93], [104.4, 27.95], [104.36, 28.01], [104.31, 28.04], [104.3, 28.05], [104.37, 28.05], [104.4, 28.09], [104.45, 28.11], [104.44, 28.16], [104.41, 28.17], [104.4, 28.2], [104.44, 28.21], [104.46, 28.24], [104.45, 28.27], [104.42, 28.27], [104.39, 28.29], [104.38, 28.33], [104.34, 28.33], [104.31, 28.31], [104.28, 28.34], [104.25, 28.4], [104.27, 28.5], [104.26, 28.54], [104.32, 28.54], [104.36, 28.56], [104.38, 28.59], [104.42, 28.6], [104.43, 28.63], [104.37, 28.65], [104.31, 28.62], [104.28, 28.63], [104.25, 28.66], [104.23, 28.64], [104.17, 28.64], [104.12, 28.63], [104.1, 28.6], [104.06, 28.63], [103.95, 28.6], [103.91, 28.63], [103.89, 28.62], [103.85, 28.67], [103.83, 28.61], [103.84, 28.59], [103.8, 28.56], [103.78, 28.53], [103.83, 28.46], [103.83, 28.44], [103.86, 28.38], [103.85, 28.36], [103.88, 28.32], [103.83, 28.29], [103.77, 28.23], [103.74, 28.24], [103.7, 28.2], [103.69, 28.23], [103.64, 28.26], [103.57, 28.23], [103.53, 28.17], [103.47, 28.12], [103.43, 28.04], [103.46, 28.02], [103.49, 28.03], [103.52, 27.97], [103.55, 27.98], [103.5, 27.91], [103.51, 27.84], [103.49, 27.79], [103.46, 27.78], [103.39, 27.71], [103.37, 27.71], [103.35, 27.68], [103.29, 27.63], [103.29, 27.56], [103.23, 27.57], [103.19, 27.52], [103.14, 27.45], [103.14, 27.42], [103.08, 27.4], [103.06, 27.41], [102.99, 27.37], [102.94, 27.41], [102.9, 27.32], [102.88, 27.3], [102.88, 27.26], [102.9, 27.23], [102.91, 27.13], [102.87, 27.03], [102.89, 27], [102.9, 26.91], [102.95, 26.84], [102.97, 26.84], [102.99, 26.78], [102.98, 26.77], [103.01, 26.71], [103.01, 26.68], [103.03, 26.66], [103.04, 26.56], [103.05, 26.56], [103.05, 26.51], [103.03, 26.49], [102.99, 26.48], [102.99, 26.41], [103, 26.37], [102.98, 26.34], [102.89, 26.34], [102.88, 26.36], [102.83, 26.31], [102.79, 26.3], [102.74, 26.27], [102.71, 26.21], [102.66, 26.22], [102.6, 26.25], [102.64, 26.31], [102.63, 26.34], [102.57, 26.36], [102.54, 26.34], [102.44, 26.3], [102.39, 26.3], [102.35, 26.24], [102.25, 26.21], [102.24, 26.19], [102.17, 26.15], [102.15, 26.11], [102.11, 26.07], [102.08, 26.07], [102.02, 26.1], [101.95, 26.08], [101.93, 26.11], [101.9, 26.1], [101.86, 26.05], [101.84, 26.05], [101.84, 26.08], [101.8, 26.11], [101.81, 26.16], [101.77, 26.17], [101.74, 26.22], [101.69, 26.24], [101.63, 26.22], [101.59, 26.28], [101.6, 26.3], [101.64, 26.32], [101.66, 26.35], [101.64, 26.36], [101.64, 26.39], [101.57, 26.45], [101.53, 26.47], [101.51, 26.5], [101.46, 26.5], [101.42, 26.53], [101.4, 26.59], [101.4, 26.6], [101.46, 26.61], [101.46, 26.64], [101.48, 26.67], [101.45, 26.69], [101.51, 26.77], [101.47, 26.79], [101.45, 26.77], [101.46, 26.73], [101.44, 26.74], [101.39, 26.72], [101.39, 26.75], [101.36, 26.77], [101.4, 26.84], [101.37, 26.88], [101.31, 26.9], [101.27, 26.9], [101.26, 26.96], [101.23, 26.96], [101.23, 26.98], [101.14, 27.02], [101.16, 27.09], [101.15, 27.1], [101.17, 27.18], [101.17, 27.2], [101.17, 27.2], [101.12, 27.21], [101.07, 27.19], [101.04, 27.22], [101.03, 27.27], [101.02, 27.33], [100.95, 27.43], [100.94, 27.47], [100.9, 27.45], [100.91, 27.52], [100.85, 27.62], [100.83, 27.62], [100.85, 27.67], [100.78, 27.69], [100.78, 27.74], [100.76, 27.77], [100.71, 27.8], [100.72, 27.86], [100.68, 27.92], [100.63, 27.92], [100.61, 27.86], [100.55, 27.81], [100.51, 27.83], [100.5, 27.85], [100.44, 27.87], [100.41, 27.82], [100.35, 27.76], [100.33, 27.72], [100.31, 27.72], [100.3, 27.79], [100.29, 27.81], [100.31, 27.83], [100.31, 27.86], [100.21, 27.88], [100.17, 27.91], [100.2, 27.94], [100.12, 28.02], [100.09, 28.03], [100.06, 28.1], [100.02, 28.15], [100.03, 28.18], [100.06, 28.19], [100.09, 28.18], [100.1, 28.2], [100.15, 28.21], [100.19, 28.25], [100.15, 28.29], [100.18, 28.33], [100.14, 28.35], [100.06, 28.37], [100.07, 28.43], [99.99, 28.48], [99.99, 28.53], [99.92, 28.6], [99.88, 28.61], [99.87, 28.63], [99.83, 28.63], [99.83, 28.66], [99.79, 28.7], [99.76, 28.7], [99.72, 28.76], [99.72, 28.85], [99.68, 28.81], [99.63, 28.81], [99.61, 28.78], [99.61, 28.74], [99.55, 28.71], [99.53, 28.68], [99.54, 28.62], [99.5, 28.62], [99.47, 28.58], [99.46, 28.55], [99.4, 28.55], [99.4, 28.49], [99.43, 28.45], [99.4, 28.44], [99.44, 28.4], [99.39, 28.32], [99.41, 28.3], [99.37, 28.18], [99.31, 28.23], [99.29, 28.29], [99.24, 28.32], [99.23, 28.35], [99.2, 28.37], [99.16, 28.43], [99.19, 28.44], [99.19, 28.49], [99.17, 28.57], [99.18, 28.59], [99.15, 28.64], [99.13, 28.7], [99.13, 28.73], [99.11, 28.77], [99.1, 28.84], [99.12, 28.89], [99.13, 28.95], [99.11, 29.07], [99.12, 29.1], [99.11, 29.16], [99.11, 29.22], [99.04, 29.21], [99.02, 29.19], [98.98, 29.2], [98.96, 29.17], [98.97, 29.13], [98.99, 29.11], [99.01, 29.04], [98.93, 28.98], [98.92, 28.89], [98.97, 28.86], [98.97, 28.83], [98.92, 28.82], [98.91, 28.8], [98.85, 28.8], [98.83, 28.82], [98.82, 28.92], [98.79, 29], [98.76, 29], [98.7, 28.96], [98.66, 28.98], [98.62, 28.96], [98.66, 28.91], [98.64, 28.9], [98.67, 28.84], [98.65, 28.82], [98.68, 28.74], [98.67, 28.71], [98.59, 28.67], [98.64, 28.55], [98.62, 28.51], [98.63, 28.49], [98.67, 28.48], [98.69, 28.43], [98.74, 28.35], [98.75, 28.32], [98.71, 28.29], [98.71, 28.23], [98.65, 28.2], [98.63, 28.17], [98.56, 28.18], [98.49, 28.14], [98.46, 28.15], [98.43, 28.1], [98.39, 28.11], [98.39, 28.16], [98.37, 28.18], [98.38, 28.25], [98.35, 28.29], [98.32, 28.32], [98.3, 28.38], [98.21, 28.36], [98.21, 28.33], [98.23, 28.31], [98.27, 28.24], [98.22, 28.21], [98.17, 28.21], [98.17, 28.16], [98.14, 28.14], [98.16, 28.1], [98.13, 27.99], [98.14, 27.95], [98.19, 27.94], [98.21, 27.89], [98.17, 27.85], [98.22, 27.81], [98.23, 27.69], [98.28, 27.65], [98.31, 27.58], [98.32, 27.52], [98.34, 27.51], [98.39, 27.52], [98.43, 27.55], [98.43, 27.65], [98.44, 27.67], [98.47, 27.63], [98.54, 27.62], [98.55, 27.65], [98.59, 27.59], [98.58, 27.57], [98.65, 27.57], [98.66, 27.59], [98.71, 27.55], [98.69, 27.48], [98.7, 27.46], [98.69, 27.43], [98.7, 27.41], [98.71, 27.36], [98.74, 27.33], [98.73, 27.29], [98.72, 27.27], [98.72, 27.22], [98.7, 27.21], [98.71, 27.14], [98.71, 27.08], [98.77, 27.05], [98.76, 27.02], [98.73, 27], [98.76, 26.88], [98.73, 26.85], [98.76, 26.8], [98.75, 26.7], [98.77, 26.69], [98.76, 26.66], [98.78, 26.62], [98.77, 26.58], [98.75, 26.56], [98.76, 26.49], [98.74, 26.43], [98.75, 26.42], [98.73, 26.35], [98.68, 26.31], [98.67, 26.24], [98.71, 26.23], [98.74, 26.19], [98.71, 26.16], [98.72, 26.13], [98.66, 26.09], [98.66, 26.14], [98.63, 26.15], [98.58, 26.12], [98.6, 26.05], [98.61, 25.97], [98.64, 25.97], [98.69, 25.93], [98.71, 25.86], [98.68, 25.82], [98.64, 25.8], [98.55, 25.85], [98.53, 25.84], [98.48, 25.78], [98.46, 25.74], [98.46, 25.68], [98.41, 25.66], [98.4, 25.59], [98.33, 25.57], [98.31, 25.54], [98.25, 25.61], [98.17, 25.62], [98.19, 25.57], [98.16, 25.52], [98.13, 25.51], [98.16, 25.46], [98.14, 25.38], [98.1, 25.39], [98.1, 25.35], [98.07, 25.31], [98.01, 25.3], [98.01, 25.28], [97.94, 25.21], [97.9, 25.22], [97.88, 25.26], [97.84, 25.27], [97.8, 25.16], [97.74, 25.08], [97.72, 25.08], [97.73, 25.04], [97.72, 24.98], [97.73, 24.91], [97.79, 24.88], [97.8, 24.85], [97.77, 24.82], [97.68, 24.83], [97.65, 24.79], [97.57, 24.77], [97.55, 24.74], [97.57, 24.71], [97.57, 24.6], [97.55, 24.49], [97.53, 24.44], [97.59, 24.44], [97.67, 24.45], [97.68, 24.4], [97.72, 24.36], [97.66, 24.34], [97.67, 24.3], [97.72, 24.3], [97.77, 24.26], [97.73, 24.23], [97.73, 24.18], [97.75, 24.16], [97.75, 24.16], [97.74, 24.16], [97.73, 24.11], [97.7, 24.09], [97.7, 24.09], [97.64, 24.05], [97.63, 24], [97.57, 23.98], [97.53, 23.94], [97.53, 23.93], [97.62, 23.89], [97.64, 23.87], [97.65, 23.84], [97.68, 23.88], [97.72, 23.87], [97.73, 23.9], [97.76, 23.91], [97.8, 23.95], [97.81, 23.94], [97.86, 23.98], [97.9, 23.97], [97.9, 24.01], [97.98, 24.03], [98, 24.05], [98.09, 24.09], [98.1, 24.09], [98.12, 24.09], [98.13, 24.09], [98.13, 24.09], [98.2, 24.1], [98.22, 24.11], [98.34, 24.1], [98.38, 24.11], [98.48, 24.12], [98.49, 24.12], [98.55, 24.13], [98.59, 24.08], [98.65, 24.11], [98.68, 24.1], [98.72, 24.13], [98.82, 24.13], [98.84, 24.13], [98.88, 24.15], [98.9, 24.1], [98.81, 24.03], [98.77, 24.02], [98.73, 23.97], [98.7, 23.98], [98.67, 23.96], [98.7, 23.95], [98.69, 23.9], [98.7, 23.83], [98.67, 23.8], [98.7, 23.78], [98.78, 23.78], [98.82, 23.73], [98.81, 23.7], [98.84, 23.68], [98.85, 23.63], [98.88, 23.62], [98.88, 23.6], [98.84, 23.58], [98.8, 23.54], [98.83, 23.47], [98.87, 23.48], [98.91, 23.43], [98.92, 23.36], [98.87, 23.33], [98.91, 23.33], [98.94, 23.31], [98.93, 23.27], [98.89, 23.21], [98.91, 23.19], [99, 23.16], [99.06, 23.16], [99.05, 23.11], [99.11, 23.09], [99.19, 23.1], [99.26, 23.08], [99.28, 23.1], [99.35, 23.13], [99.38, 23.1], [99.44, 23.08], [99.48, 23.08], [99.53, 23.07], [99.52, 23.01], [99.53, 22.96], [99.56, 22.93], [99.53, 22.9], [99.45, 22.93], [99.44, 22.91], [99.46, 22.84], [99.4, 22.83], [99.39, 22.76], [99.33, 22.75], [99.32, 22.74], [99.34, 22.71], [99.39, 22.57], [99.36, 22.54], [99.38, 22.49], [99.3, 22.41], [99.25, 22.39], [99.28, 22.35], [99.23, 22.3], [99.24, 22.25], [99.21, 22.23], [99.18, 22.19], [99.19, 22.16], [99.16, 22.16], [99.22, 22.11], [99.29, 22.11], [99.35, 22.1], [99.4, 22.1], [99.49, 22.13], [99.52, 22.1], [99.56, 22.11], [99.58, 22.1], [99.58, 22.1], [99.65, 22.1], [99.7, 22.07], [99.76, 22.07], [99.87, 22.03], [99.87, 22.07], [99.97, 22.05], [99.97, 22.01], [100, 21.97], [99.98, 21.92], [99.96, 21.91], [99.94, 21.82], [99.99, 21.7], [100.05, 21.67], [100.09, 21.7], [100.13, 21.7], [100.17, 21.66], [100.11, 21.59], [100.12, 21.57], [100.13, 21.5], [100.17, 21.48], [100.18, 21.52], [100.21, 21.51], [100.24, 21.47], [100.3, 21.48], [100.35, 21.53], [100.44, 21.53], [100.48, 21.46], [100.53, 21.47], [100.58, 21.45], [100.69, 21.51], [100.73, 21.52], [100.75, 21.56], [100.79, 21.57], [100.8, 21.61], [100.85, 21.63], [100.87, 21.67], [100.9, 21.68], [100.9, 21.68], [100.94, 21.69], [100.94, 21.69], [101.02, 21.71], [101.09, 21.77], [101.12, 21.77], [101.11, 21.75], [101.12, 21.69], [101.15, 21.67], [101.17, 21.59], [101.15, 21.56], [101.21, 21.56], [101.21, 21.51], [101.23, 21.5], [101.19, 21.47], [101.19, 21.42], [101.14, 21.41], [101.18, 21.33], [101.24, 21.3], [101.25, 21.28], [101.22, 21.23], [101.29, 21.18], [101.39, 21.23], [101.44, 21.23], [101.53, 21.25], [101.6, 21.23], [101.59, 21.19], [101.61, 21.17], [101.67, 21.19], [101.7, 21.15], [101.76, 21.15], [101.79, 21.21], [101.83, 21.2], [101.83, 21.25], [101.79, 21.29], [101.75, 21.3], [101.73, 21.34], [101.75, 21.41], [101.74, 21.48], [101.77, 21.51], [101.76, 21.54], [101.75, 21.58], [101.8, 21.58], [101.83, 21.62], [101.81, 21.64], [101.78, 21.64], [101.77, 21.72], [101.75, 21.73], [101.77, 21.83], [101.74, 21.85], [101.74, 21.88], [101.7, 21.9], [101.7, 21.94], [101.67, 21.93], [101.61, 21.97], [101.63, 22.01], [101.57, 22.12], [101.6, 22.13], [101.6, 22.16], [101.55, 22.24], [101.56, 22.27], [101.63, 22.28], [101.67, 22.37], [101.65, 22.4], [101.67, 22.48], [101.72, 22.48], [101.77, 22.51], [101.82, 22.46], [101.82, 22.43], [101.86, 22.39], [101.9, 22.38], [101.91, 22.44], [101.98, 22.43], [102.05, 22.46], [102.13, 22.43], [102.15, 22.4], [102.18, 22.43], [102.27, 22.42], [102.26, 22.46], [102.32, 22.55], [102.36, 22.56], [102.4, 22.63], [102.38, 22.68], [102.44, 22.7], [102.46, 22.76], [102.51, 22.77], [102.55, 22.74], [102.57, 22.7], [102.61, 22.73], [102.66, 22.69], [102.69, 22.7], [102.8, 22.62], [102.82, 22.62], [102.88, 22.59], [102.89, 22.53], [102.93, 22.48], [102.99, 22.48], [103.03, 22.44], [103.08, 22.45], [103.07, 22.49], [103.18, 22.56], [103.16, 22.59], [103.2, 22.65], [103.22, 22.64], [103.28, 22.68], [103.29, 22.73], [103.32, 22.78], [103.32, 22.81], [103.38, 22.79], [103.44, 22.75], [103.44, 22.7], [103.46, 22.66], [103.51, 22.6], [103.53, 22.59], [103.58, 22.67], [103.57, 22.7], [103.64, 22.79], [103.74, 22.71], [103.74, 22.7], [103.77, 22.69], [103.83, 22.62], [103.86, 22.58], [103.88, 22.57], [103.89, 22.56], [103.96, 22.5], [104.01, 22.52], [104.01, 22.58], [104.02, 22.59], [104.04, 22.68], [104.05, 22.73], [104.09, 22.77], [104.12, 22.81], [104.22, 22.83], [104.26, 22.84], [104.27, 22.83], [104.26, 22.77], [104.27, 22.74], [104.32, 22.73], [104.38, 22.69], [104.42, 22.73], [104.5, 22.77], [104.53, 22.81], [104.6, 22.85], [104.67, 22.82], [104.74, 22.83], [104.73, 22.85], [104.76, 22.86], [104.77, 22.89], [104.85, 22.93], [104.86, 22.97], [104.82, 23.03], [104.8, 23.11], [104.87, 23.12], [104.88, 23.16], [104.91, 23.18], [104.95, 23.15], [104.96, 23.19], [105.09, 23.26], [105.12, 23.25], [105.18, 23.28], [105.24, 23.26], [105.26, 23.32], [105.33, 23.39], [105.35, 23.36], [105.37, 23.32], [105.42, 23.28], [105.45, 23.29], [105.5, 23.2], [105.54, 23.18], [105.53, 23.23], [105.56, 23.26], [105.59, 23.31], [105.65, 23.35], [105.7, 23.33], [105.69, 23.36], [105.64, 23.4], [105.7, 23.4], [105.76, 23.46], [105.81, 23.47], [105.82, 23.51], [105.85, 23.53], [105.89, 23.53], [105.91, 23.5], [105.94, 23.51], [105.99, 23.49], [106, 23.45], [106.04, 23.48], [106.07, 23.5], [106.09, 23.52], [106.14, 23.57], [106.12, 23.61], [106.15, 23.67], [106.16, 23.72], [106.14, 23.8], [106.19, 23.82], [106.17, 23.86], [106.19, 23.88], [106.16, 23.89], [106.13, 23.96], [106.09, 24], [106.1, 24.02], [106.05, 24.05], [106.05, 24.09], [106.01, 24.1], [106, 24.12], [105.96, 24.11], [105.92, 24.12], [105.9, 24.1], [105.91, 24.07], [105.89, 24.04], [105.86, 24.06], [105.84, 24.03], [105.8, 24.02], [105.8, 24.05], [105.77, 24.07], [105.74, 24.06], [105.7, 24.07], [105.65, 24.03], [105.63, 24.13], [105.59, 24.14], [105.53, 24.13], [105.49, 24.02], [105.41, 24.04], [105.4, 24.07], [105.33, 24.09], [105.32, 24.12], [105.27, 24.09], [105.29, 24.07], [105.26, 24.06], [105.2, 24.11], [105.18, 24.17], [105.23, 24.17], [105.24, 24.21], [105.22, 24.21], [105.16, 24.29], [105.2, 24.33], [105.19, 24.35], [105.14, 24.38], [105.11, 24.37], [105.11, 24.41], [105.04, 24.44], [104.98, 24.41], [104.93, 24.41], [104.91, 24.43], [104.84, 24.45], [104.78, 24.44], [104.77, 24.46], [104.75, 24.44], [104.72, 24.44], [104.7, 24.42], [104.72, 24.34], [104.71, 24.32], [104.64, 24.37], [104.61, 24.38], [104.63, 24.4], [104.62, 24.42], [104.58, 24.42], [104.55, 24.52], [104.52, 24.54], [104.49, 24.65], [104.53, 24.73], [104.54, 24.76], [104.54, 24.81], [104.59, 24.87], [104.64, 24.9], [104.66, 24.96], [104.71, 25], [104.68, 25.05], [104.62, 25.06], [104.69, 25.08], [104.7, 25.12], [104.73, 25.17], [104.72, 25.2], [104.75, 25.21], [104.8, 25.16], [104.82, 25.17], [104.81, 25.22], [104.83, 25.24], [104.82, 25.26], [104.74, 25.27], [104.69, 25.3], [104.64, 25.3], [104.65, 25.36], [104.62, 25.36], [104.57, 25.4], [104.54, 25.4], [104.56, 25.52], [104.52, 25.53], [104.48, 25.49], [104.45, 25.5], [104.43, 25.47], [104.42, 25.5], [104.44, 25.52], [104.43, 25.58], [104.39, 25.6], [104.33, 25.6], [104.31, 25.65], [104.33, 25.76], [104.37, 25.73], [104.4, 25.76], [104.42, 25.84], [104.44, 25.87], [104.41, 25.91], [104.44, 25.93], [104.47, 26.01], [104.46, 26.09], [104.5, 26.07], [104.53, 26.11], [104.52, 26.17], [104.55, 26.23], [104.54, 26.25], [104.59, 26.32], [104.66, 26.34], [104.68, 26.38], [104.66, 26.4], [104.67, 26.43], [104.63, 26.45], [104.64, 26.48], [104.6, 26.52], [104.57, 26.52], [104.58, 26.57], [104.56, 26.59], [104.49, 26.58], [104.46, 26.6], [104.47, 26.64], [104.42, 26.71], [104.4, 26.69], [104.35, 26.62], [104.31, 26.61], [104.27, 26.63], [104.27, 26.62], [104.22, 26.62], [104.16, 26.65], [104.12, 26.64], [104.07, 26.57], [104.07, 26.51], [104.01, 26.51], [103.95, 26.52], [103.87, 26.51], [103.82, 26.53], [103.82, 26.55], [103.76, 26.59], [103.75, 26.62], [103.76, 26.69], [103.77, 26.72], [103.73, 26.74], [103.71, 26.79], [103.72, 26.85], [103.78, 26.87], [103.76, 26.91], [103.78, 26.95], [103.75, 26.96], [103.73, 27.02], [103.7, 27.05], [103.68, 27.05], [103.62, 27.01], [103.62, 27.04], [103.6, 27.06], [103.61, 27.08], [103.66, 27.07], [103.65, 27.09], [103.62, 27.1], [103.63, 27.12], [103.7, 27.13], [103.75, 27.21], [103.8, 27.25], [103.8, 27.27], [103.87, 27.28], [103.87, 27.33], [103.9, 27.35], [103.91, 27.39], [103.93, 27.44], [103.96, 27.43], [104.02, 27.43], [104.02, 27.38], [104.08, 27.33], [104.11, 27.34], [104.17, 27.26], [104.21, 27.3], [104.25, 27.29], [104.25, 27.34], [104.3, 27.37], [104.31, 27.41], [104.36, 27.47], [104.47, 27.41], [104.5, 27.41], [104.54, 27.33], [104.57, 27.33], [104.61, 27.31], [104.75, 27.35], [104.77, 27.32], [104.82, 27.35], [104.86, 27.33], [104.85, 27.3], [104.87, 27.29], [104.91, 27.33], [105.01, 27.38], [105.07, 27.42], [105.12, 27.42], [105.18, 27.39], [105.18, 27.37], [105.23, 27.44], [105.23, 27.49], [105.26, 27.51], [105.23, 27.55], [105.26, 27.58], [105.3, 27.61], [105.3, 27.63], [105.31, 27.7]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `西藏自治区`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[89.71, 36.09], [89.61, 36.11], [89.59, 36.13], [89.49, 36.15], [89.38, 36.23], [89.34, 36.24], [89.29, 36.23], [89.23, 36.3], [89.2, 36.26], [89.13, 36.25], [89.1, 36.28], [89.05, 36.29], [89.01, 36.32], [88.96, 36.32], [88.93, 36.36], [88.87, 36.35], [88.84, 36.35], [88.8, 36.34], [88.78, 36.29], [88.77, 36.29], [88.69, 36.37], [88.62, 36.39], [88.62, 36.43], [88.57, 36.46], [88.5, 36.45], [88.47, 36.48], [88.41, 36.47], [88.36, 36.48], [88.37, 36.46], [88.28, 36.47], [88.24, 36.47], [88.22, 36.45], [88.18, 36.45], [88.13, 36.43], [88.09, 36.44], [88.01, 36.43], [87.98, 36.44], [87.96, 36.41], [87.92, 36.39], [87.84, 36.38], [87.83, 36.39], [87.77, 36.37], [87.73, 36.38], [87.62, 36.36], [87.57, 36.34], [87.47, 36.35], [87.46, 36.41], [87.43, 36.43], [87.39, 36.41], [87.36, 36.42], [87.35, 36.39], [87.29, 36.36], [87.19, 36.35], [87.16, 36.33], [87.15, 36.3], [87.09, 36.31], [87.05, 36.3], [87, 36.31], [86.94, 36.28], [86.93, 36.27], [86.89, 36.26], [86.86, 36.3], [86.84, 36.29], [86.75, 36.29], [86.7, 36.24], [86.6, 36.22], [86.53, 36.23], [86.52, 36.21], [86.45, 36.22], [86.39, 36.21], [86.36, 36.17], [86.28, 36.17], [86.25, 36.14], [86.19, 36.13], [86.18, 36.06], [86.2, 36.05], [86.17, 36.01], [86.15, 36], [86.13, 35.94], [86.09, 35.91], [86.09, 35.88], [86.05, 35.84], [86.04, 35.85], [85.95, 35.78], [85.9, 35.78], [85.84, 35.77], [85.81, 35.78], [85.69, 35.75], [85.65, 35.73], [85.61, 35.65], [85.57, 35.64], [85.52, 35.68], [85.37, 35.7], [85.34, 35.75], [85.27, 35.79], [85.15, 35.74], [85.05, 35.75], [84.99, 35.74], [84.97, 35.71], [84.92, 35.7], [84.8, 35.65], [84.73, 35.61], [84.7, 35.62], [84.63, 35.6], [84.57, 35.59], [84.51, 35.56], [84.45, 35.55], [84.48, 35.52], [84.45, 35.47], [84.42, 35.47], [84.33, 35.41], [84.27, 35.4], [84.2, 35.38], [84.16, 35.36], [84.14, 35.38], [84.1, 35.36], [84.08, 35.4], [84.01, 35.42], [83.91, 35.4], [83.89, 35.37], [83.8, 35.35], [83.79, 35.36], [83.68, 35.36], [83.62, 35.34], [83.6, 35.35], [83.54, 35.34], [83.54, 35.36], [83.5, 35.36], [83.45, 35.38], [83.41, 35.38], [83.33, 35.4], [83.28, 35.4], [83.25, 35.42], [83.18, 35.39], [83.13, 35.4], [83.09, 35.43], [83.07, 35.46], [83, 35.48], [82.97, 35.55], [82.98, 35.6], [82.96, 35.64], [82.97, 35.67], [82.89, 35.67], [82.87, 35.69], [82.8, 35.69], [82.78, 35.67], [82.73, 35.64], [82.65, 35.67], [82.63, 35.69], [82.55, 35.71], [82.5, 35.7], [82.47, 35.72], [82.42, 35.71], [82.39, 35.66], [82.34, 35.65], [82.35, 35.61], [82.33, 35.56], [82.3, 35.54], [82.26, 35.55], [82.23, 35.52], [82.19, 35.51], [82.16, 35.5], [82.09, 35.47], [82.07, 35.45], [82.03, 35.45], [82.03, 35.43], [82.05, 35.35], [82.03, 35.32], [81.99, 35.31], [81.96, 35.31], [81.93, 35.27], [81.85, 35.26], [81.8, 35.27], [81.74, 35.26], [81.69, 35.24], [81.51, 35.24], [81.5, 35.28], [81.45, 35.32], [81.44, 35.33], [81.39, 35.34], [81.36, 35.35], [81.31, 35.34], [81.29, 35.35], [81.27, 35.32], [81.22, 35.32], [81.19, 35.37], [81.14, 35.37], [81.1, 35.39], [81.1, 35.41], [81.05, 35.4], [81.03, 35.38], [81.03, 35.34], [81, 35.33], [81.03, 35.31], [80.96, 35.31], [80.92, 35.33], [80.89, 35.32], [80.84, 35.35], [80.76, 35.33], [80.69, 35.34], [80.69, 35.36], [80.66, 35.39], [80.6, 35.41], [80.57, 35.39], [80.53, 35.4], [80.51, 35.39], [80.44, 35.42], [80.43, 35.45], [80.38, 35.39], [80.32, 35.39], [80.29, 35.35], [80.27, 35.3], [80.36, 35.21], [80.26, 35.2], [80.22, 35.18], [80.23, 35.15], [80.12, 35.07], [80.08, 35.08], [80.03, 35.03], [80.04, 35.02], [80.02, 34.97], [80.04, 34.94], [80.03, 34.9], [80, 34.9], [80, 34.86], [79.96, 34.86], [79.93, 34.85], [79.95, 34.82], [79.9, 34.73], [79.91, 34.68], [79.87, 34.67], [79.89, 34.64], [79.84, 34.56], [79.86, 34.53], [79.8, 34.48], [79.74, 34.47], [79.7, 34.48], [79.68, 34.45], [79.58, 34.46], [79.55, 34.48], [79.5, 34.45], [79.44, 34.45], [79.36, 34.43], [79.33, 34.44], [79.27, 34.44], [79.24, 34.42], [79.18, 34.42], [79.16, 34.44], [79.07, 34.41], [79.04, 34.42], [79.01, 34.4], [79.05, 34.35], [79.04, 34.33], [79.02, 34.31], [78.98, 34.32], [78.96, 34.23], [78.94, 34.21], [78.93, 34.16], [78.91, 34.14], [78.88, 34.16], [78.83, 34.13], [78.8, 34.14], [78.74, 34.09], [78.66, 34.09], [78.66, 34.03], [78.74, 34], [78.74, 33.98], [78.73, 33.92], [78.76, 33.91], [78.76, 33.88], [78.77, 33.82], [78.76, 33.79], [78.78, 33.73], [78.69, 33.68], [78.68, 33.65], [78.71, 33.62], [78.76, 33.62], [78.74, 33.55], [78.82, 33.48], [78.85, 33.42], [78.9, 33.41], [78.95, 33.38], [78.97, 33.33], [79.02, 33.32], [79.04, 33.27], [79.08, 33.25], [79.07, 33.23], [79.11, 33.2], [79.15, 33.18], [79.16, 33.17], [79.14, 33.12], [79.16, 33.01], [79.2, 32.96], [79.26, 32.94], [79.23, 32.89], [79.24, 32.85], [79.23, 32.78], [79.28, 32.78], [79.3, 32.73], [79.27, 32.68], [79.3, 32.64], [79.31, 32.6], [79.27, 32.56], [79.25, 32.52], [79.19, 32.51], [79.18, 32.49], [79.14, 32.47], [79.12, 32.42], [79.1, 32.37], [79.07, 32.38], [79.01, 32.38], [78.97, 32.33], [78.9, 32.37], [78.87, 32.41], [78.81, 32.44], [78.78, 32.48], [78.76, 32.56], [78.78, 32.61], [78.74, 32.65], [78.74, 32.7], [78.69, 32.68], [78.68, 32.66], [78.63, 32.63], [78.59, 32.64], [78.58, 32.62], [78.52, 32.61], [78.5, 32.58], [78.42, 32.57], [78.4, 32.53], [78.43, 32.5], [78.47, 32.44], [78.46, 32.38], [78.48, 32.36], [78.48, 32.33], [78.51, 32.3], [78.48, 32.24], [78.43, 32.21], [78.43, 32.19], [78.47, 32.13], [78.51, 32.15], [78.53, 32.11], [78.61, 32.05], [78.61, 32.02], [78.71, 31.99], [78.76, 31.95], [78.77, 31.93], [78.74, 31.89], [78.67, 31.85], [78.65, 31.82], [78.71, 31.78], [78.76, 31.67], [78.8, 31.68], [78.81, 31.64], [78.85, 31.61], [78.83, 31.58], [78.78, 31.55], [78.74, 31.53], [78.73, 31.48], [78.76, 31.48], [78.79, 31.44], [78.76, 31.39], [78.76, 31.36], [78.8, 31.3], [78.86, 31.29], [78.87, 31.31], [78.88, 31.28], [78.92, 31.25], [78.93, 31.22], [79, 31.16], [78.97, 31.12], [79.01, 31.04], [79.06, 31.03], [79.1, 30.99], [79.18, 31.02], [79.21, 31], [79.23, 30.95], [79.33, 30.97], [79.32, 31.02], [79.36, 31.03], [79.4, 31.07], [79.42, 31.06], [79.43, 31.02], [79.51, 31.03], [79.55, 30.96], [79.6, 30.93], [79.66, 30.96], [79.67, 30.98], [79.73, 30.94], [79.76, 30.94], [79.84, 30.85], [79.89, 30.86], [79.91, 30.83], [79.9, 30.8], [79.96, 30.77], [79.96, 30.74], [79.97, 30.69], [80.01, 30.66], [80.04, 30.6], [80.14, 30.56], [80.21, 30.59], [80.26, 30.57], [80.32, 30.56], [80.36, 30.52], [80.43, 30.52], [80.45, 30.5], [80.5, 30.48], [80.55, 30.45], [80.59, 30.46], [80.63, 30.46], [80.69, 30.42], [80.72, 30.41], [80.82, 30.32], [80.91, 30.3], [80.93, 30.27], [81, 30.27], [81.03, 30.25], [81.04, 30.21], [81.08, 30.15], [81.09, 30.1], [81.11, 30.09], [81.1, 30.05], [81.13, 30.02], [81.23, 30.01], [81.26, 30.01], [81.25, 30.03], [81.28, 30.06], [81.29, 30.09], [81.27, 30.15], [81.34, 30.15], [81.39, 30.2], [81.4, 30.24], [81.42, 30.27], [81.41, 30.29], [81.43, 30.31], [81.4, 30.32], [81.41, 30.37], [81.43, 30.38], [81.41, 30.4], [81.42, 30.42], [81.45, 30.41], [81.49, 30.38], [81.56, 30.37], [81.57, 30.43], [81.61, 30.41], [81.63, 30.45], [81.72, 30.41], [81.76, 30.39], [81.87, 30.37], [81.94, 30.34], [81.95, 30.36], [81.99, 30.32], [82.02, 30.34], [82.06, 30.33], [82.1, 30.35], [82.13, 30.3], [82.12, 30.28], [82.11, 30.23], [82.14, 30.2], [82.19, 30.19], [82.21, 30.14], [82.18, 30.12], [82.18, 30.07], [82.25, 30.07], [82.31, 30.04], [82.33, 30.05], [82.37, 30.01], [82.41, 30.01], [82.43, 29.99], [82.47, 29.97], [82.5, 29.95], [82.56, 29.96], [82.61, 29.89], [82.64, 29.87], [82.62, 29.83], [82.7, 29.85], [82.74, 29.81], [82.69, 29.77], [82.76, 29.76], [82.77, 29.73], [82.82, 29.72], [82.83, 29.69], [82.89, 29.69], [82.95, 29.7], [82.97, 29.66], [83.01, 29.67], [83.09, 29.6], [83.13, 29.62], [83.16, 29.62], [83.16, 29.6], [83.22, 29.6], [83.27, 29.57], [83.28, 29.51], [83.33, 29.5], [83.38, 29.42], [83.42, 29.42], [83.42, 29.36], [83.45, 29.33], [83.46, 29.29], [83.49, 29.28], [83.55, 29.2], [83.58, 29.2], [83.6, 29.17], [83.66, 29.17], [83.67, 29.2], [83.73, 29.24], [83.8, 29.25], [83.82, 29.29], [83.85, 29.29], [83.91, 29.32], [83.95, 29.31], [83.99, 29.33], [84, 29.29], [84.05, 29.3], [84.12, 29.29], [84.13, 29.24], [84.2, 29.24], [84.2, 29.21], [84.17, 29.19], [84.18, 29.13], [84.21, 29.12], [84.19, 29.08], [84.19, 29.05], [84.22, 29.05], [84.25, 29.03], [84.23, 28.95], [84.23, 28.89], [84.27, 28.9], [84.33, 28.86], [84.34, 28.87], [84.41, 28.85], [84.4, 28.83], [84.43, 28.82], [84.45, 28.76], [84.48, 28.74], [84.56, 28.75], [84.62, 28.73], [84.65, 28.71], [84.67, 28.68], [84.7, 28.67], [84.7, 28.63], [84.77, 28.61], [84.86, 28.57], [84.9, 28.59], [84.98, 28.59], [85, 28.61], [85.06, 28.67], [85.13, 28.68], [85.16, 28.64], [85.2, 28.62], [85.18, 28.59], [85.19, 28.54], [85.16, 28.49], [85.11, 28.46], [85.13, 28.38], [85.11, 28.34], [85.18, 28.32], [85.21, 28.34], [85.27, 28.28], [85.35, 28.3], [85.38, 28.27], [85.42, 28.32], [85.46, 28.33], [85.52, 28.33], [85.6, 28.3], [85.6, 28.25], [85.65, 28.28], [85.68, 28.38], [85.72, 28.37], [85.75, 28.23], [85.79, 28.2], [85.85, 28.17], [85.87, 28.12], [85.9, 28.1], [85.9, 28.05], [85.98, 27.98], [85.95, 27.94], [86, 27.91], [86.05, 27.9], [86.13, 27.92], [86.08, 28.02], [86.09, 28.09], [86.13, 28.09], [86.14, 28.11], [86.19, 28.17], [86.22, 28.09], [86.21, 28.08], [86.23, 27.97], [86.27, 27.98], [86.31, 27.95], [86.39, 27.93], [86.41, 27.9], [86.45, 27.91], [86.48, 27.94], [86.51, 27.95], [86.51, 28], [86.54, 28.04], [86.56, 28.05], [86.57, 28.1], [86.6, 28.1], [86.61, 28.07], [86.65, 28.07], [86.66, 28.09], [86.7, 28.1], [86.75, 28.09], [86.77, 28.07], [86.76, 28.03], [86.83, 28.01], [86.86, 28.02], [86.89, 28], [86.93, 27.99], [86.94, 27.96], [87.04, 27.95], [87.08, 27.91], [87.12, 27.84], [87.17, 27.82], [87.23, 27.81], [87.25, 27.84], [87.28, 27.85], [87.32, 27.83], [87.36, 27.82], [87.42, 27.86], [87.42, 27.83], [87.46, 27.82], [87.58, 27.86], [87.6, 27.81], [87.67, 27.83], [87.67, 27.81], [87.73, 27.8], [87.78, 27.86], [87.78, 27.89], [87.83, 27.93], [87.93, 27.91], [87.98, 27.88], [88.04, 27.9], [88.09, 27.89], [88.11, 27.86], [88.14, 27.88], [88.12, 27.92], [88.16, 27.96], [88.2, 27.94], [88.24, 27.97], [88.25, 27.94], [88.36, 27.99], [88.4, 27.98], [88.43, 28], [88.47, 28.01], [88.5, 28.04], [88.55, 28.03], [88.57, 28.08], [88.62, 28.09], [88.65, 28.11], [88.68, 28.07], [88.76, 28.07], [88.81, 28.02], [88.84, 28.01], [88.85, 27.92], [88.86, 27.92], [88.89, 27.85], [88.86, 27.81], [88.87, 27.74], [88.85, 27.71], [88.85, 27.67], [88.82, 27.64], [88.81, 27.61], [88.77, 27.56], [88.8, 27.52], [88.78, 27.47], [88.81, 27.41], [88.84, 27.38], [88.87, 27.38], [88.9, 27.33], [88.92, 27.33], [88.91, 27.27], [88.94, 27.26], [88.98, 27.21], [89.07, 27.24], [89.08, 27.29], [89.15, 27.32], [89.18, 27.37], [89.13, 27.44], [89.1, 27.47], [89.11, 27.54], [89.16, 27.57], [89.13, 27.61], [89.13, 27.63], [89.18, 27.67], [89.24, 27.8], [89.3, 27.85], [89.38, 27.88], [89.44, 27.97], [89.46, 28.03], [89.51, 28.09], [89.54, 28.09], [89.61, 28.16], [89.72, 28.17], [89.78, 28.2], [89.79, 28.24], [89.87, 28.22], [89.9, 28.18], [89.98, 28.19], [90.02, 28.16], [90.03, 28.14], [90.07, 28.16], [90.1, 28.14], [90.12, 28.19], [90.17, 28.19], [90.19, 28.16], [90.23, 28.14], [90.3, 28.15], [90.37, 28.09], [90.38, 28.06], [90.44, 28.06], [90.48, 28.04], [90.51, 28.06], [90.57, 28.04], [90.59, 28.02], [90.7, 28.08], [90.74, 28.05], [90.8, 28.04], [90.81, 28.02], [90.85, 27.97], [90.9, 27.95], [90.96, 27.95], [90.98, 27.94], [90.96, 27.9], [91.03, 27.86], [91.11, 27.85], [91.16, 27.89], [91.15, 27.93], [91.16, 27.97], [91.22, 27.99], [91.25, 27.97], [91.31, 28.06], [91.46, 28], [91.49, 27.97], [91.49, 27.94], [91.55, 27.91], [91.61, 27.89], [91.62, 27.86], [91.56, 27.86], [91.54, 27.82], [91.61, 27.82], [91.64, 27.77], [91.62, 27.69], [91.57, 27.65], [91.56, 27.63], [91.58, 27.6], [91.56, 27.58], [91.59, 27.54], [91.63, 27.51], [91.66, 27.51], [91.72, 27.47], [91.75, 27.46], [91.84, 27.49], [91.95, 27.46], [92.01, 27.47], [92.02, 27.44], [92.06, 27.39], [92.13, 27.27], [92.09, 27.26], [92.07, 27.24], [92.06, 27.19], [92.03, 27.17], [92.03, 27.11], [92.04, 27.05], [92.08, 27.04], [92.12, 26.96], [92.11, 26.85], [92.2, 26.87], [92.29, 26.89], [92.4, 26.9], [92.5, 26.92], [92.55, 26.94], [92.65, 26.95], [92.68, 26.95], [92.8, 26.9], [92.91, 26.91], [93.05, 26.88], [93.11, 26.88], [93.23, 26.91], [93.57, 26.94], [93.63, 26.96], [93.75, 27.02], [93.82, 27.03], [93.84, 27.05], [93.85, 27.17], [93.97, 27.31], [94.06, 27.38], [94.15, 27.46], [94.22, 27.54], [94.28, 27.58], [94.35, 27.58], [94.4, 27.59], [94.44, 27.59], [94.48, 27.6], [94.52, 27.6], [94.66, 27.65], [94.72, 27.68], [94.78, 27.7], [94.84, 27.73], [94.89, 27.74], [94.95, 27.79], [95.02, 27.83], [95.07, 27.84], [95.29, 27.94], [95.33, 28.02], [95.35, 28.04], [95.37, 28.11], [95.4, 28.14], [95.44, 28.16], [95.53, 28.18], [95.67, 28.25], [95.74, 28.28], [95.79, 28.27], [95.83, 28.3], [95.87, 28.3], [95.9, 28.28], [95.91, 28.24], [95.94, 28.24], [95.99, 28.2], [96.07, 28.19], [96.1, 28.21], [96.19, 28.21], [96.28, 28.23], [96.3, 28.14], [96.37, 28.12], [96.4, 28.12], [96.4, 28.14], [96.43, 28.16], [96.46, 28.14], [96.5, 28.07], [96.54, 28.08], [96.62, 28.02], [96.64, 27.99], [96.69, 27.95], [96.71, 27.96], [96.78, 27.93], [96.81, 27.89], [96.85, 27.87], [96.91, 27.88], [96.97, 27.86], [97.01, 27.81], [97.05, 27.81], [97.06, 27.74], [97.1, 27.74], [97.1, 27.78], [97.17, 27.81], [97.25, 27.89], [97.3, 27.91], [97.32, 27.88], [97.39, 27.88], [97.37, 27.91], [97.38, 27.97], [97.41, 28.01], [97.38, 28.03], [97.38, 28.06], [97.32, 28.05], [97.31, 28.07], [97.34, 28.1], [97.33, 28.13], [97.35, 28.15], [97.36, 28.2], [97.35, 28.24], [97.4, 28.24], [97.4, 28.28], [97.42, 28.3], [97.46, 28.27], [97.47, 28.3], [97.52, 28.33], [97.49, 28.35], [97.49, 28.39], [97.5, 28.43], [97.52, 28.44], [97.51, 28.46], [97.52, 28.5], [97.57, 28.54], [97.6, 28.52], [97.63, 28.53], [97.69, 28.52], [97.74, 28.47], [97.74, 28.4], [97.77, 28.37], [97.8, 28.33], [97.84, 28.33], [97.87, 28.36], [97.91, 28.36], [98.02, 28.25], [98.01, 28.21], [98.03, 28.19], [98.06, 28.2], [98.09, 28.2], [98.1, 28.17], [98.14, 28.14], [98.17, 28.16], [98.17, 28.21], [98.22, 28.21], [98.27, 28.24], [98.23, 28.31], [98.21, 28.33], [98.21, 28.36], [98.3, 28.38], [98.32, 28.32], [98.35, 28.29], [98.38, 28.25], [98.37, 28.18], [98.39, 28.16], [98.39, 28.11], [98.43, 28.1], [98.46, 28.15], [98.49, 28.14], [98.56, 28.18], [98.63, 28.17], [98.65, 28.2], [98.71, 28.23], [98.71, 28.29], [98.75, 28.32], [98.74, 28.35], [98.69, 28.43], [98.67, 28.48], [98.63, 28.49], [98.62, 28.51], [98.64, 28.55], [98.59, 28.67], [98.67, 28.71], [98.68, 28.74], [98.65, 28.82], [98.67, 28.84], [98.64, 28.9], [98.66, 28.91], [98.62, 28.96], [98.66, 28.98], [98.7, 28.96], [98.76, 29], [98.79, 29], [98.82, 28.92], [98.83, 28.82], [98.85, 28.8], [98.91, 28.8], [98.92, 28.82], [98.97, 28.83], [98.97, 28.86], [98.92, 28.89], [98.93, 28.98], [99.01, 29.04], [98.99, 29.11], [98.97, 29.13], [98.96, 29.17], [98.98, 29.2], [99.02, 29.19], [99.04, 29.21], [99.11, 29.22], [99.11, 29.24], [99.08, 29.32], [99.06, 29.42], [99.07, 29.42], [99.04, 29.52], [99.05, 29.56], [99.01, 29.61], [98.99, 29.68], [99.02, 29.79], [99.02, 29.85], [99.07, 29.93], [99.06, 29.96], [99.04, 30.05], [99.04, 30.08], [98.99, 30.15], [98.98, 30.18], [98.99, 30.22], [98.97, 30.26], [98.99, 30.28], [98.97, 30.33], [98.97, 30.45], [98.93, 30.52], [98.93, 30.57], [98.94, 30.6], [98.92, 30.61], [98.91, 30.7], [98.96, 30.73], [98.96, 30.77], [98.9, 30.78], [98.85, 30.85], [98.8, 30.88], [98.77, 30.91], [98.8, 30.95], [98.81, 31], [98.77, 31.03], [98.74, 31.05], [98.71, 31.08], [98.71, 31.12], [98.68, 31.15], [98.6, 31.19], [98.62, 31.22], [98.6, 31.26], [98.62, 31.3], [98.64, 31.34], [98.69, 31.33], [98.77, 31.25], [98.81, 31.28], [98.81, 31.31], [98.89, 31.37], [98.84, 31.42], [98.84, 31.43], [98.71, 31.51], [98.7, 31.54], [98.65, 31.58], [98.62, 31.59], [98.55, 31.66], [98.55, 31.72], [98.52, 31.72], [98.51, 31.75], [98.46, 31.8], [98.41, 31.83], [98.43, 31.86], [98.4, 31.9], [98.43, 31.92], [98.43, 32.01], [98.4, 32.03], [98.4, 32.05], [98.36, 32.09], [98.3, 32.12], [98.26, 32.21], [98.22, 32.23], [98.23, 32.26], [98.21, 32.32], [98.22, 32.34], [98.13, 32.4], [98.11, 32.39], [98.08, 32.42], [97.94, 32.48], [97.88, 32.49], [97.86, 32.5], [97.81, 32.5], [97.8, 32.52], [97.73, 32.53], [97.68, 32.53], [97.67, 32.52], [97.54, 32.54], [97.5, 32.53], [97.46, 32.56], [97.45, 32.59], [97.41, 32.58], [97.37, 32.55], [97.36, 32.56], [97.33, 32.54], [97.33, 32.51], [97.39, 32.5], [97.34, 32.44], [97.39, 32.43], [97.42, 32.32], [97.42, 32.3], [97.37, 32.27], [97.32, 32.3], [97.3, 32.29], [97.26, 32.18], [97.27, 32.14], [97.31, 32.13], [97.29, 32.1], [97.31, 32.08], [97.26, 32.07], [97.22, 32.11], [97.2, 32.09], [97.23, 32.06], [97.21, 32.04], [97.19, 32.06], [97.17, 32.03], [97.13, 32.04], [97.03, 32.05], [97.01, 32.07], [96.94, 32.05], [96.97, 32.01], [96.94, 31.99], [96.89, 32.01], [96.86, 32], [96.87, 31.96], [96.82, 32.01], [96.72, 32.01], [96.74, 32], [96.75, 31.94], [96.78, 31.94], [96.81, 31.89], [96.79, 31.87], [96.76, 31.86], [96.77, 31.82], [96.8, 31.79], [96.84, 31.72], [96.79, 31.7], [96.78, 31.68], [96.72, 31.69], [96.69, 31.72], [96.66, 31.71], [96.62, 31.74], [96.57, 31.71], [96.52, 31.75], [96.47, 31.77], [96.44, 31.8], [96.41, 31.85], [96.39, 31.92], [96.29, 31.92], [96.25, 31.93], [96.22, 31.91], [96.19, 31.9], [96.21, 31.88], [96.2, 31.84], [96.18, 31.84], [96.18, 31.78], [96.23, 31.75], [96.22, 31.73], [96.25, 31.7], [96.25, 31.66], [96.22, 31.65], [96.21, 31.6], [96.16, 31.6], [96.15, 31.69], [96.14, 31.7], [96.06, 31.72], [95.99, 31.79], [95.98, 31.82], [95.9, 31.82], [95.85, 31.74], [95.85, 31.71], [95.82, 31.68], [95.78, 31.75], [95.63, 31.78], [95.58, 31.77], [95.55, 31.74], [95.51, 31.75], [95.48, 31.8], [95.46, 31.8], [95.41, 31.9], [95.41, 31.92], [95.37, 31.93], [95.36, 31.96], [95.4, 32], [95.45, 32.01], [95.42, 32.03], [95.45, 32.06], [95.44, 32.16], [95.41, 32.18], [95.37, 32.18], [95.37, 32.15], [95.32, 32.15], [95.27, 32.19], [95.27, 32.19], [95.24, 32.29], [95.24, 32.32], [95.21, 32.32], [95.21, 32.3], [95.11, 32.26], [95.08, 32.28], [95.1, 32.32], [95.19, 32.33], [95.26, 32.35], [95.23, 32.36], [95.22, 32.4], [95.15, 32.39], [95.08, 32.38], [95.08, 32.38], [95.08, 32.38], [95.06, 32.4], [94.99, 32.42], [94.94, 32.4], [94.91, 32.42], [94.89, 32.47], [94.85, 32.46], [94.81, 32.49], [94.79, 32.52], [94.76, 32.53], [94.74, 32.59], [94.64, 32.65], [94.61, 32.67], [94.59, 32.64], [94.52, 32.6], [94.46, 32.6], [94.46, 32.57], [94.44, 32.56], [94.4, 32.59], [94.37, 32.52], [94.35, 32.53], [94.29, 32.52], [94.29, 32.5], [94.25, 32.52], [94.2, 32.52], [94.18, 32.45], [94.14, 32.43], [94.09, 32.46], [94.05, 32.47], [94.03, 32.45], [93.98, 32.46], [93.96, 32.48], [93.91, 32.46], [93.86, 32.47], [93.85, 32.51], [93.82, 32.55], [93.75, 32.56], [93.72, 32.58], [93.65, 32.57], [93.62, 32.52], [93.52, 32.48], [93.5, 32.5], [93.48, 32.5], [93.46, 32.56], [93.41, 32.56], [93.39, 32.53], [93.34, 32.57], [93.31, 32.58], [93.3, 32.62], [93.26, 32.63], [93.24, 32.66], [93.21, 32.66], [93.18, 32.67], [93.16, 32.64], [93.09, 32.64], [93.07, 32.63], [93.02, 32.7], [93.02, 32.74], [93, 32.74], [92.96, 32.71], [92.93, 32.72], [92.87, 32.7], [92.82, 32.73], [92.79, 32.72], [92.76, 32.74], [92.69, 32.77], [92.67, 32.73], [92.63, 32.72], [92.57, 32.74], [92.57, 32.73], [92.48, 32.75], [92.46, 32.76], [92.41, 32.75], [92.36, 32.76], [92.34, 32.74], [92.31, 32.75], [92.26, 32.72], [92.2, 32.75], [92.21, 32.79], [92.19, 32.8], [92.23, 32.82], [92.21, 32.87], [92.15, 32.89], [92.1, 32.86], [92.04, 32.86], [92.02, 32.83], [91.96, 32.82], [91.9, 32.91], [91.86, 32.9], [91.84, 32.95], [91.8, 32.94], [91.75, 32.97], [91.69, 32.99], [91.66, 33.01], [91.58, 33.04], [91.55, 33.06], [91.54, 33.1], [91.5, 33.11], [91.44, 33.07], [91.37, 33.1], [91.31, 33.11], [91.26, 33.14], [91.23, 33.14], [91.19, 33.11], [91.16, 33.11], [91.15, 33.07], [91.07, 33.11], [91.04, 33.1], [91, 33.12], [90.93, 33.12], [90.9, 33.08], [90.88, 33.12], [90.8, 33.11], [90.74, 33.14], [90.7, 33.14], [90.63, 33.18], [90.56, 33.23], [90.49, 33.26], [90.41, 33.26], [90.36, 33.28], [90.33, 33.31], [90.25, 33.42], [90.22, 33.44], [90.11, 33.46], [90.09, 33.48], [90.08, 33.53], [90.01, 33.55], [89.98, 33.61], [90.01, 33.69], [89.98, 33.7], [89.98, 33.73], [89.91, 33.74], [89.9, 33.76], [89.94, 33.8], [89.9, 33.81], [89.84, 33.87], [89.8, 33.87], [89.73, 33.92], [89.72, 33.95], [89.69, 33.96], [89.68, 33.99], [89.64, 34.05], [89.66, 34.06], [89.66, 34.1], [89.71, 34.13], [89.76, 34.12], [89.76, 34.15], [89.79, 34.15], [89.82, 34.17], [89.84, 34.26], [89.83, 34.29], [89.87, 34.32], [89.86, 34.36], [89.82, 34.37], [89.8, 34.4], [89.82, 34.42], [89.82, 34.46], [89.81, 34.55], [89.78, 34.57], [89.8, 34.63], [89.75, 34.64], [89.73, 34.66], [89.73, 34.73], [89.8, 34.74], [89.83, 34.8], [89.87, 34.81], [89.84, 34.87], [89.81, 34.87], [89.82, 34.9], [89.79, 34.92], [89.75, 34.9], [89.71, 34.92], [89.67, 34.89], [89.58, 34.9], [89.56, 34.94], [89.59, 35.06], [89.59, 35.1], [89.58, 35.12], [89.52, 35.13], [89.47, 35.21], [89.45, 35.22], [89.49, 35.26], [89.53, 35.28], [89.49, 35.3], [89.52, 35.33], [89.5, 35.36], [89.59, 35.38], [89.62, 35.41], [89.66, 35.43], [89.69, 35.42], [89.74, 35.47], [89.77, 35.48], [89.74, 35.51], [89.72, 35.5], [89.7, 35.54], [89.71, 35.58], [89.75, 35.58], [89.77, 35.6], [89.73, 35.65], [89.75, 35.66], [89.75, 35.75], [89.78, 35.77], [89.77, 35.8], [89.8, 35.85], [89.78, 35.86], [89.71, 35.85], [89.65, 35.85], [89.62, 35.86], [89.55, 35.86], [89.55, 35.87], [89.49, 35.9], [89.43, 35.92], [89.43, 35.99], [89.4, 36.02], [89.42, 36.04], [89.47, 36.02], [89.61, 36.04], [89.69, 36.09], [89.71, 36.09]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `陕西省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[110.38, 34.6], [110.3, 34.61], [110.27, 34.63], [110.23, 34.69], [110.24, 34.73], [110.25, 34.79], [110.23, 34.88], [110.26, 34.94], [110.32, 35.01], [110.37, 35.13], [110.36, 35.2], [110.38, 35.21], [110.37, 35.25], [110.45, 35.33], [110.48, 35.41], [110.53, 35.51], [110.57, 35.54], [110.59, 35.6], [110.61, 35.63], [110.58, 35.7], [110.57, 35.8], [110.55, 35.84], [110.55, 35.88], [110.51, 35.88], [110.52, 35.92], [110.5, 35.95], [110.52, 35.97], [110.49, 35.99], [110.49, 36.03], [110.47, 36.07], [110.45, 36.16], [110.46, 36.23], [110.47, 36.25], [110.47, 36.31], [110.46, 36.33], [110.49, 36.39], [110.49, 36.43], [110.47, 36.45], [110.5, 36.49], [110.49, 36.56], [110.5, 36.58], [110.45, 36.62], [110.43, 36.66], [110.39, 36.68], [110.4, 36.7], [110.44, 36.69], [110.45, 36.74], [110.41, 36.78], [110.42, 36.82], [110.41, 36.82], [110.42, 36.86], [110.38, 36.88], [110.41, 36.89], [110.42, 36.96], [110.38, 37], [110.38, 37.02], [110.43, 37.01], [110.42, 37.03], [110.46, 37.04], [110.5, 37.09], [110.54, 37.12], [110.54, 37.14], [110.59, 37.19], [110.65, 37.26], [110.66, 37.28], [110.69, 37.29], [110.68, 37.32], [110.7, 37.35], [110.64, 37.36], [110.63, 37.37], [110.64, 37.44], [110.74, 37.45], [110.76, 37.47], [110.77, 37.54], [110.8, 37.56], [110.77, 37.59], [110.76, 37.64], [110.79, 37.65], [110.78, 37.68], [110.71, 37.71], [110.72, 37.73], [110.75, 37.74], [110.74, 37.77], [110.68, 37.79], [110.59, 37.92], [110.52, 37.96], [110.53, 37.99], [110.51, 38.01], [110.5, 38.1], [110.52, 38.13], [110.51, 38.19], [110.53, 38.21], [110.57, 38.22], [110.58, 38.3], [110.6, 38.31], [110.66, 38.31], [110.7, 38.35], [110.75, 38.37], [110.78, 38.44], [110.8, 38.45], [110.84, 38.44], [110.87, 38.45], [110.87, 38.51], [110.91, 38.52], [110.92, 38.58], [110.9, 38.59], [110.88, 38.63], [110.92, 38.67], [110.92, 38.7], [110.97, 38.76], [111.01, 38.85], [111, 38.87], [111.02, 38.89], [111.01, 38.93], [110.98, 38.97], [111, 39], [111.04, 39.02], [111.09, 39.03], [111.14, 39.06], [111.15, 39.1], [111.17, 39.14], [111.16, 39.15], [111.22, 39.24], [111.21, 39.26], [111.25, 39.3], [111.2, 39.31], [111.18, 39.33], [111.19, 39.35], [111.16, 39.34], [111.16, 39.36], [111.13, 39.37], [111.09, 39.38], [111.1, 39.4], [111.06, 39.4], [111.06, 39.45], [111.11, 39.47], [111.11, 39.5], [111.15, 39.53], [111.15, 39.57], [111.14, 39.59], [111.1, 39.56], [111.02, 39.55], [110.96, 39.52], [110.89, 39.51], [110.87, 39.49], [110.78, 39.39], [110.74, 39.35], [110.73, 39.31], [110.7, 39.27], [110.63, 39.27], [110.6, 39.28], [110.57, 39.32], [110.56, 39.35], [110.52, 39.38], [110.48, 39.36], [110.43, 39.38], [110.43, 39.34], [110.39, 39.31], [110.26, 39.41], [110.24, 39.42], [110.15, 39.45], [110.13, 39.43], [110.14, 39.39], [110.16, 39.39], [110.18, 39.36], [110.22, 39.28], [110.11, 39.25], [110.04, 39.22], [109.96, 39.21], [109.9, 39.27], [109.87, 39.24], [109.96, 39.19], [109.89, 39.14], [109.92, 39.11], [109.89, 39.1], [109.85, 39.12], [109.79, 39.07], [109.76, 39.06], [109.73, 39.02], [109.67, 38.98], [109.69, 38.97], [109.67, 38.93], [109.62, 38.85], [109.55, 38.81], [109.51, 38.83], [109.44, 38.78], [109.4, 38.72], [109.34, 38.7], [109.33, 38.66], [109.37, 38.63], [109.33, 38.6], [109.28, 38.62], [109.2, 38.55], [109.18, 38.52], [109.13, 38.48], [109.05, 38.43], [109.05, 38.39], [109.01, 38.36], [108.96, 38.26], [108.98, 38.25], [108.94, 38.21], [108.96, 38.15], [109.07, 38.09], [109.05, 38.06], [109.07, 38.02], [109.04, 38.02], [109.02, 37.97], [108.98, 37.96], [108.97, 37.93], [108.93, 37.92], [108.89, 37.98], [108.88, 38.01], [108.83, 38.05], [108.8, 38.05], [108.83, 37.99], [108.8, 37.93], [108.79, 37.87], [108.8, 37.78], [108.78, 37.76], [108.79, 37.7], [108.78, 37.68], [108.72, 37.68], [108.7, 37.67], [108.63, 37.65], [108.53, 37.69], [108.49, 37.68], [108.42, 37.65], [108.3, 37.64], [108.29, 37.66], [108.25, 37.67], [108.21, 37.66], [108.19, 37.64], [108.13, 37.62], [108.06, 37.65], [108.03, 37.65], [108.01, 37.67], [108.03, 37.7], [107.99, 37.74], [107.98, 37.79], [107.88, 37.81], [107.84, 37.83], [107.73, 37.85], [107.68, 37.89], [107.65, 37.86], [107.66, 37.84], [107.65, 37.81], [107.62, 37.78], [107.6, 37.79], [107.57, 37.78], [107.5, 37.77], [107.48, 37.71], [107.43, 37.68], [107.39, 37.69], [107.39, 37.67], [107.42, 37.67], [107.36, 37.61], [107.31, 37.61], [107.33, 37.58], [107.37, 37.59], [107.35, 37.52], [107.28, 37.48], [107.28, 37.44], [107.26, 37.34], [107.27, 37.29], [107.31, 37.24], [107.27, 37.23], [107.32, 37.2], [107.34, 37.17], [107.33, 37.14], [107.31, 37.1], [107.28, 37.13], [107.27, 37.1], [107.29, 37.05], [107.29, 37.01], [107.29, 37.01], [107.29, 36.98], [107.29, 36.98], [107.31, 36.91], [107.34, 36.93], [107.37, 36.91], [107.48, 36.91], [107.53, 36.87], [107.54, 36.83], [107.59, 36.84], [107.64, 36.82], [107.67, 36.83], [107.72, 36.8], [107.74, 36.81], [107.77, 36.79], [107.87, 36.77], [107.91, 36.75], [107.91, 36.72], [107.94, 36.69], [107.94, 36.66], [108.01, 36.68], [108.02, 36.65], [108, 36.64], [108.06, 36.59], [108.08, 36.61], [108.09, 36.59], [108.16, 36.56], [108.2, 36.63], [108.22, 36.63], [108.2, 36.61], [108.2, 36.61], [108.21, 36.58], [108.25, 36.57], [108.26, 36.55], [108.34, 36.56], [108.37, 36.52], [108.39, 36.51], [108.41, 36.46], [108.46, 36.42], [108.5, 36.42], [108.51, 36.45], [108.51, 36.47], [108.56, 36.44], [108.62, 36.43], [108.65, 36.38], [108.64, 36.36], [108.65, 36.25], [108.71, 36.14], [108.68, 36.06], [108.69, 36.02], [108.66, 35.99], [108.65, 35.95], [108.59, 35.95], [108.56, 35.92], [108.52, 35.91], [108.5, 35.87], [108.53, 35.82], [108.53, 35.75], [108.52, 35.7], [108.54, 35.61], [108.62, 35.56], [108.63, 35.54], [108.61, 35.5], [108.63, 35.42], [108.61, 35.36], [108.61, 35.33], [108.58, 35.29], [108.55, 35.3], [108.49, 35.28], [108.36, 35.28], [108.35, 35.3], [108.3, 35.27], [108.24, 35.26], [108.22, 35.3], [108.17, 35.3], [108.09, 35.28], [108.05, 35.25], [107.95, 35.25], [107.96, 35.26], [107.87, 35.26], [107.84, 35.28], [107.75, 35.31], [107.74, 35.27], [107.67, 35.26], [107.65, 35.24], [107.69, 35.22], [107.72, 35.17], [107.73, 35.12], [107.77, 35.06], [107.77, 35.06], [107.77, 35.06], [107.77, 35.06], [107.81, 35.02], [107.85, 35.02], [107.86, 35], [107.84, 34.98], [107.74, 34.95], [107.68, 34.95], [107.64, 34.94], [107.62, 34.96], [107.56, 34.97], [107.52, 34.91], [107.46, 34.92], [107.4, 34.93], [107.37, 34.92], [107.35, 34.93], [107.29, 34.93], [107.25, 34.88], [107.19, 34.89], [107.16, 34.94], [107.12, 34.95], [107.09, 34.98], [107.08, 35.02], [107.01, 35.03], [106.99, 35.07], [106.95, 35.07], [106.9, 35.09], [106.84, 35.08], [106.71, 35.1], [106.71, 35.08], [106.62, 35.07], [106.58, 35.09], [106.54, 35.08], [106.52, 35.03], [106.49, 35.01], [106.49, 35.01], [106.48, 34.98], [106.49, 34.94], [106.53, 34.88], [106.56, 34.86], [106.55, 34.83], [106.58, 34.77], [106.54, 34.75], [106.51, 34.75], [106.49, 34.72], [106.46, 34.7], [106.44, 34.68], [106.47, 34.63], [106.42, 34.64], [106.31, 34.58], [106.34, 34.57], [106.33, 34.52], [106.46, 34.53], [106.51, 34.51], [106.51, 34.5], [106.56, 34.49], [106.61, 34.45], [106.64, 34.39], [106.72, 34.37], [106.69, 34.34], [106.71, 34.3], [106.68, 34.26], [106.65, 34.24], [106.63, 34.26], [106.59, 34.25], [106.58, 34.28], [106.53, 34.29], [106.5, 34.24], [106.53, 34.25], [106.56, 34.23], [106.59, 34.15], [106.56, 34.11], [106.5, 34.11], [106.51, 34.06], [106.47, 34.02], [106.47, 33.97], [106.41, 33.91], [106.43, 33.87], [106.48, 33.88], [106.49, 33.83], [106.46, 33.79], [106.49, 33.76], [106.48, 33.71], [106.53, 33.7], [106.58, 33.63], [106.58, 33.58], [106.54, 33.51], [106.46, 33.53], [106.45, 33.61], [106.38, 33.61], [106.35, 33.59], [106.3, 33.6], [106.24, 33.56], [106.19, 33.55], [106.11, 33.57], [106.12, 33.6], [106.09, 33.62], [106.05, 33.61], [105.97, 33.61], [105.94, 33.57], [105.9, 33.56], [105.87, 33.51], [105.84, 33.49], [105.83, 33.45], [105.84, 33.41], [105.83, 33.38], [105.71, 33.38], [105.76, 33.33], [105.75, 33.29], [105.79, 33.28], [105.8, 33.26], [105.86, 33.23], [105.92, 33.24], [105.97, 33.2], [105.97, 33.15], [105.93, 33.18], [105.9, 33.15], [105.92, 33.15], [105.93, 33.11], [105.91, 33.07], [105.93, 33.04], [105.92, 32.99], [105.86, 32.94], [105.83, 32.95], [105.74, 32.91], [105.66, 32.9], [105.64, 32.88], [105.59, 32.88], [105.57, 32.91], [105.53, 32.92], [105.5, 32.91], [105.5, 32.87], [105.52, 32.85], [105.53, 32.79], [105.56, 32.79], [105.56, 32.72], [105.59, 32.73], [105.6, 32.7], [105.68, 32.73], [105.72, 32.76], [105.77, 32.77], [105.78, 32.75], [105.82, 32.77], [105.83, 32.82], [105.85, 32.82], [105.89, 32.84], [105.93, 32.83], [105.97, 32.85], [106.01, 32.83], [106.04, 32.86], [106.07, 32.83], [106.09, 32.82], [106.07, 32.76], [106.08, 32.76], [106.08, 32.76], [106.07, 32.76], [106.12, 32.72], [106.17, 32.7], [106.25, 32.69], [106.27, 32.67], [106.3, 32.68], [106.35, 32.67], [106.39, 32.63], [106.42, 32.62], [106.45, 32.66], [106.5, 32.65], [106.52, 32.67], [106.59, 32.69], [106.63, 32.68], [106.67, 32.69], [106.73, 32.74], [106.78, 32.74], [106.79, 32.71], [106.82, 32.71], [106.85, 32.72], [106.9, 32.72], [106.91, 32.7], [107.01, 32.72], [107.07, 32.71], [107.06, 32.69], [107.1, 32.65], [107.11, 32.6], [107.08, 32.54], [107.13, 32.48], [107.19, 32.47], [107.21, 32.43], [107.26, 32.4], [107.29, 32.46], [107.31, 32.49], [107.36, 32.51], [107.38, 32.54], [107.44, 32.53], [107.44, 32.47], [107.46, 32.45], [107.46, 32.42], [107.49, 32.43], [107.53, 32.38], [107.6, 32.41], [107.65, 32.41], [107.68, 32.4], [107.71, 32.33], [107.75, 32.34], [107.81, 32.25], [107.86, 32.2], [107.89, 32.21], [107.92, 32.2], [107.98, 32.15], [108.02, 32.18], [108.02, 32.21], [108.09, 32.23], [108.14, 32.22], [108.16, 32.24], [108.18, 32.22], [108.24, 32.27], [108.31, 32.23], [108.39, 32.26], [108.41, 32.25], [108.47, 32.27], [108.51, 32.25], [108.51, 32.2], [108.54, 32.18], [108.59, 32.17], [108.68, 32.1], [108.73, 32.11], [108.75, 32.08], [108.79, 32.05], [108.84, 32.04], [108.9, 31.98], [108.99, 31.98], [109.09, 31.93], [109.12, 31.89], [109.19, 31.86], [109.2, 31.82], [109.28, 31.8], [109.28, 31.78], [109.25, 31.76], [109.28, 31.74], [109.28, 31.72], [109.38, 31.71], [109.45, 31.72], [109.5, 31.72], [109.55, 31.73], [109.59, 31.73], [109.59, 31.79], [109.63, 31.8], [109.63, 31.82], [109.6, 31.89], [109.58, 31.9], [109.62, 31.93], [109.63, 31.96], [109.59, 32.01], [109.59, 32.05], [109.62, 32.11], [109.59, 32.16], [109.6, 32.2], [109.59, 32.22], [109.55, 32.23], [109.53, 32.27], [109.5, 32.3], [109.51, 32.34], [109.5, 32.39], [109.53, 32.41], [109.53, 32.43], [109.58, 32.51], [109.64, 32.54], [109.62, 32.57], [109.63, 32.6], [109.73, 32.61], [109.75, 32.59], [109.82, 32.58], [109.91, 32.59], [109.97, 32.58], [110.02, 32.55], [110.08, 32.58], [110.09, 32.62], [110.12, 32.62], [110.15, 32.59], [110.21, 32.63], [110.16, 32.68], [110.16, 32.77], [110.13, 32.78], [110.14, 32.8], [110.11, 32.83], [110.05, 32.85], [109.99, 32.89], [109.93, 32.89], [109.91, 32.9], [109.86, 32.91], [109.85, 32.89], [109.79, 32.88], [109.76, 32.91], [109.79, 32.99], [109.79, 33.07], [109.7, 33.1], [109.69, 33.12], [109.58, 33.11], [109.52, 33.14], [109.47, 33.14], [109.44, 33.15], [109.5, 33.21], [109.51, 33.24], [109.61, 33.24], [109.62, 33.28], [109.65, 33.25], [109.69, 33.25], [109.73, 33.23], [109.81, 33.24], [109.85, 33.25], [109.92, 33.23], [109.97, 33.2], [110, 33.21], [110.03, 33.19], [110.16, 33.21], [110.22, 33.16], [110.29, 33.17], [110.34, 33.16], [110.37, 33.19], [110.4, 33.18], [110.4, 33.18], [110.47, 33.17], [110.54, 33.26], [110.58, 33.25], [110.59, 33.17], [110.62, 33.14], [110.65, 33.16], [110.7, 33.1], [110.75, 33.15], [110.82, 33.16], [110.83, 33.2], [110.87, 33.21], [110.92, 33.2], [110.96, 33.25], [110.98, 33.26], [111.03, 33.33], [111.03, 33.38], [111, 33.44], [111.03, 33.47], [111.02, 33.47], [111.02, 33.48], [111.03, 33.48], [111, 33.54], [111, 33.58], [110.97, 33.61], [110.88, 33.63], [110.82, 33.69], [110.83, 33.71], [110.82, 33.75], [110.78, 33.8], [110.74, 33.8], [110.71, 33.83], [110.66, 33.85], [110.61, 33.85], [110.59, 33.89], [110.63, 33.91], [110.63, 33.93], [110.67, 33.94], [110.67, 33.97], [110.62, 34.04], [110.59, 34.02], [110.59, 34.1], [110.61, 34.11], [110.64, 34.16], [110.62, 34.18], [110.56, 34.19], [110.55, 34.21], [110.51, 34.22], [110.44, 34.24], [110.43, 34.29], [110.45, 34.29], [110.5, 34.34], [110.47, 34.39], [110.4, 34.43], [110.4, 34.43], [110.36, 34.52], [110.37, 34.54], [110.4, 34.56], [110.37, 34.57], [110.38, 34.6]]], [[[111.03, 33.48], [111.02, 33.48], [111.02, 33.47], [111.03, 33.47], [111.03, 33.48]]], [[[106.08, 32.76], [106.07, 32.76], [106.07, 32.76], [106.08, 32.76], [106.08, 32.76]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `甘肃省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[106.51, 35.74], [106.5, 35.74], [106.5, 35.73], [106.49, 35.73], [106.43, 35.69], [106.46, 35.64], [106.48, 35.58], [106.46, 35.58], [106.44, 35.53], [106.47, 35.48], [106.49, 35.48], [106.48, 35.45], [106.5, 35.42], [106.5, 35.36], [106.47, 35.31], [106.42, 35.28], [106.37, 35.27], [106.36, 35.24], [106.32, 35.27], [106.24, 35.36], [106.24, 35.41], [106.2, 35.41], [106.17, 35.44], [106.13, 35.39], [106.11, 35.36], [106.08, 35.42], [106.07, 35.42], [106.07, 35.44], [106.07, 35.45], [106.07, 35.45], [106.07, 35.46], [106.07, 35.46], [106.05, 35.45], [106.03, 35.47], [106, 35.44], [105.89, 35.41], [105.9, 35.45], [106.05, 35.49], [106.05, 35.5], [106.02, 35.49], [106.02, 35.52], [105.9, 35.55], [105.87, 35.54], [105.85, 35.49], [105.82, 35.58], [105.8, 35.56], [105.76, 35.6], [105.76, 35.63], [105.71, 35.65], [105.72, 35.67], [105.69, 35.7], [105.72, 35.73], [105.74, 35.7], [105.76, 35.72], [105.7, 35.73], [105.67, 35.75], [105.6, 35.72], [105.48, 35.73], [105.46, 35.77], [105.43, 35.79], [105.43, 35.82], [105.41, 35.82], [105.38, 35.79], [105.37, 35.84], [105.4, 35.86], [105.35, 35.88], [105.32, 35.94], [105.34, 36.03], [105.41, 36.07], [105.43, 36.1], [105.49, 36.1], [105.52, 36.15], [105.48, 36.21], [105.46, 36.22], [105.46, 36.27], [105.48, 36.29], [105.46, 36.32], [105.43, 36.33], [105.4, 36.37], [105.4, 36.43], [105.36, 36.44], [105.36, 36.5], [105.32, 36.54], [105.28, 36.52], [105.25, 36.55], [105.28, 36.56], [105.26, 36.6], [105.22, 36.63], [105.23, 36.66], [105.2, 36.7], [105.22, 36.73], [105.27, 36.74], [105.28, 36.75], [105.32, 36.74], [105.34, 36.76], [105.33, 36.8], [105.3, 36.82], [105.28, 36.87], [105.24, 36.89], [105.18, 36.89], [105.19, 36.94], [105.17, 36.99], [105.13, 37], [105.06, 37.02], [105.04, 37.01], [105, 37.04], [104.95, 37.04], [104.95, 37.08], [104.91, 37.1], [104.89, 37.16], [104.86, 37.17], [104.86, 37.21], [104.78, 37.25], [104.72, 37.21], [104.64, 37.2], [104.6, 37.24], [104.62, 37.3], [104.65, 37.29], [104.67, 37.32], [104.71, 37.33], [104.66, 37.37], [104.68, 37.41], [104.52, 37.43], [104.5, 37.42], [104.45, 37.42], [104.44, 37.45], [104.37, 37.42], [104.3, 37.41], [104.29, 37.43], [104.24, 37.41], [104.18, 37.41], [104.09, 37.47], [103.94, 37.57], [103.87, 37.6], [103.84, 37.65], [103.68, 37.78], [103.63, 37.8], [103.41, 37.86], [103.36, 38.04], [103.37, 38.09], [103.53, 38.16], [103.51, 38.28], [103.47, 38.35], [103.42, 38.4], [103.86, 38.64], [104.01, 38.86], [104.04, 38.9], [104.17, 38.94], [104.2, 38.99], [104.19, 39.04], [104.21, 39.08], [104.17, 39.16], [104.05, 39.3], [104.07, 39.35], [104.09, 39.42], [103.96, 39.46], [103.85, 39.46], [103.73, 39.43], [103.6, 39.39], [103.43, 39.35], [103.34, 39.33], [103.26, 39.26], [103.19, 39.22], [103.13, 39.19], [103.01, 39.1], [102.88, 39.12], [102.62, 39.17], [102.58, 39.18], [102.45, 39.26], [102.35, 39.23], [102.28, 39.19], [102.05, 39.14], [102.01, 39.13], [101.9, 39.11], [101.83, 39.09], [101.93, 39], [101.96, 38.99], [102.05, 38.9], [102.08, 38.89], [101.94, 38.81], [101.87, 38.73], [101.78, 38.66], [101.67, 38.69], [101.6, 38.66], [101.56, 38.71], [101.41, 38.76], [101.33, 38.78], [101.31, 38.8], [101.34, 38.82], [101.34, 38.85], [101.24, 38.86], [101.24, 38.91], [101.2, 38.94], [101.23, 39.02], [101.12, 38.98], [100.97, 38.95], [100.96, 39.01], [100.9, 39.03], [100.88, 39], [100.84, 39.03], [100.83, 39.08], [100.86, 39.11], [100.84, 39.2], [100.84, 39.41], [100.71, 39.4], [100.61, 39.39], [100.5, 39.4], [100.5, 39.48], [100.44, 39.49], [100.33, 39.51], [100.3, 39.57], [100.31, 39.61], [100.25, 39.69], [100.13, 39.7], [100.04, 39.76], [99.96, 39.77], [99.9, 39.79], [99.82, 39.86], [99.67, 39.89], [99.47, 39.88], [99.44, 39.89], [99.46, 39.9], [99.49, 39.88], [99.53, 39.89], [99.71, 39.97], [99.75, 40.01], [99.84, 40.01], [99.93, 40.06], [99.96, 40.15], [100.01, 40.2], [100.17, 40.28], [100.17, 40.54], [100.24, 40.62], [100.24, 40.72], [100.22, 40.73], [100.11, 40.88], [100.06, 40.91], [99.99, 40.91], [99.67, 40.93], [99.57, 40.85], [99.17, 40.86], [99.17, 40.75], [99.13, 40.72], [99.1, 40.68], [99.04, 40.69], [98.98, 40.78], [98.79, 40.71], [98.81, 40.66], [98.8, 40.61], [98.76, 40.64], [98.72, 40.66], [98.69, 40.69], [98.67, 40.77], [98.57, 40.75], [98.63, 40.68], [98.34, 40.57], [98.33, 40.92], [98.25, 40.94], [98.18, 40.99], [98.14, 41], [97.97, 41.1], [97.9, 41.17], [97.63, 41.44], [97.61, 41.48], [97.85, 41.66], [97.65, 41.99], [97.5, 42.24], [97.37, 42.46], [97.17, 42.8], [96.97, 42.76], [96.74, 42.76], [96.39, 42.73], [96.17, 42.62], [96.1, 42.6], [96.07, 42.57], [96.02, 42.54], [96.02, 42.48], [95.98, 42.44], [96.07, 42.41], [96.04, 42.35], [96.04, 42.33], [96.18, 42.22], [96.08, 42.15], [96.14, 42.05], [96.14, 42.02], [96.12, 41.99], [96.05, 41.94], [96, 41.91], [95.86, 41.85], [95.8, 41.85], [95.76, 41.84], [95.66, 41.83], [95.57, 41.8], [95.45, 41.72], [95.39, 41.69], [95.34, 41.64], [95.3, 41.57], [95.25, 41.61], [95.19, 41.69], [95.2, 41.72], [95.16, 41.74], [95.14, 41.77], [95.11, 41.77], [95.01, 41.73], [94.97, 41.72], [94.86, 41.67], [94.81, 41.62], [94.75, 41.54], [94.53, 41.51], [94.18, 41.27], [94.01, 41.11], [93.91, 40.98], [93.81, 40.88], [93.82, 40.79], [93.76, 40.66], [93.51, 40.65], [92.93, 40.57], [92.92, 40.39], [92.91, 40.31], [92.8, 40.15], [92.75, 39.87], [92.69, 39.66], [92.64, 39.51], [92.53, 39.37], [92.38, 39.26], [92.34, 39.24], [92.34, 39.15], [92.37, 39.1], [92.37, 39.06], [92.41, 39.04], [92.46, 39.04], [92.46, 39.06], [92.49, 39.1], [92.55, 39.11], [92.66, 39.11], [92.77, 39.14], [92.87, 39.14], [92.89, 39.16], [92.94, 39.17], [92.98, 39.14], [93.04, 39.15], [93.12, 39.18], [93.14, 39.16], [93.13, 39.11], [93.17, 39.09], [93.2, 39.05], [93.18, 38.92], [93.24, 38.92], [93.27, 38.9], [93.45, 38.92], [93.73, 38.92], [93.83, 38.87], [93.88, 38.87], [93.88, 38.83], [93.77, 38.82], [93.76, 38.81], [93.77, 38.77], [93.8, 38.75], [93.89, 38.72], [93.95, 38.72], [93.97, 38.72], [94.28, 38.76], [94.37, 38.76], [94.51, 38.45], [94.53, 38.43], [94.53, 38.37], [94.56, 38.35], [94.58, 38.37], [94.67, 38.39], [94.81, 38.39], [94.86, 38.39], [94.88, 38.41], [94.97, 38.43], [95.05, 38.42], [95.07, 38.4], [95.12, 38.42], [95.14, 38.39], [95.19, 38.38], [95.21, 38.33], [95.23, 38.33], [95.26, 38.3], [95.32, 38.32], [95.41, 38.3], [95.44, 38.31], [95.46, 38.29], [95.49, 38.31], [95.52, 38.29], [95.59, 38.34], [95.61, 38.34], [95.67, 38.39], [95.7, 38.4], [95.72, 38.38], [95.78, 38.36], [95.84, 38.34], [95.85, 38.29], [95.9, 38.29], [95.93, 38.26], [95.94, 38.24], [96.01, 38.21], [96.07, 38.17], [96.11, 38.19], [96.22, 38.15], [96.25, 38.17], [96.26, 38.15], [96.31, 38.16], [96.3, 38.18], [96.34, 38.25], [96.38, 38.28], [96.46, 38.28], [96.67, 38.23], [96.66, 38.3], [96.64, 38.31], [96.63, 38.36], [96.7, 38.42], [96.71, 38.46], [96.67, 38.48], [96.71, 38.51], [96.78, 38.5], [96.8, 38.53], [96.77, 38.55], [96.81, 38.58], [96.79, 38.61], [96.85, 38.6], [96.88, 38.58], [96.96, 38.56], [97.06, 38.59], [97.05, 38.65], [97.06, 38.67], [97.01, 38.7], [97.02, 38.76], [97, 38.76], [96.99, 38.79], [96.99, 38.83], [96.98, 38.87], [96.94, 38.91], [96.94, 38.96], [96.97, 39.02], [96.96, 39.04], [96.97, 39.1], [97.01, 39.14], [96.96, 39.2], [97.02, 39.21], [97.06, 39.2], [97.14, 39.2], [97.22, 39.19], [97.32, 39.16], [97.35, 39.17], [97.37, 39.14], [97.4, 39.15], [97.46, 39.12], [97.5, 39.08], [97.58, 39.05], [97.68, 39.01], [97.7, 38.96], [97.83, 38.93], [97.88, 38.9], [98.01, 38.86], [98.03, 38.83], [98.07, 38.82], [98.09, 38.79], [98.17, 38.84], [98.24, 38.88], [98.24, 38.92], [98.28, 38.96], [98.29, 38.99], [98.28, 39.03], [98.32, 39.04], [98.38, 39.03], [98.4, 39], [98.43, 39], [98.43, 38.98], [98.46, 38.95], [98.53, 38.96], [98.58, 38.93], [98.62, 38.96], [98.61, 38.98], [98.66, 38.99], [98.71, 39.04], [98.73, 39.06], [98.74, 39.09], [98.82, 39.09], [98.82, 39.06], [98.89, 39.04], [98.9, 39.01], [98.95, 38.99], [99.05, 38.98], [99.11, 38.95], [99.07, 38.92], [99.07, 38.9], [99.14, 38.85], [99.22, 38.79], [99.29, 38.77], [99.36, 38.72], [99.38, 38.68], [99.41, 38.67], [99.45, 38.6], [99.5, 38.61], [99.53, 38.55], [99.59, 38.5], [99.64, 38.47], [99.66, 38.45], [99.73, 38.42], [99.76, 38.41], [99.83, 38.37], [99.96, 38.32], [100, 38.32], [100.05, 38.28], [100.07, 38.28], [100.12, 38.25], [100.13, 38.23], [100.18, 38.22], [100.16, 38.29], [100.16, 38.33], [100.14, 38.33], [100.09, 38.41], [100.02, 38.43], [100, 38.47], [100.03, 38.51], [100.06, 38.52], [100.09, 38.49], [100.11, 38.5], [100.16, 38.46], [100.24, 38.44], [100.26, 38.37], [100.3, 38.39], [100.33, 38.34], [100.32, 38.33], [100.4, 38.29], [100.42, 38.31], [100.43, 38.28], [100.46, 38.27], [100.47, 38.29], [100.52, 38.27], [100.55, 38.25], [100.6, 38.24], [100.62, 38.27], [100.72, 38.25], [100.75, 38.24], [100.83, 38.16], [100.86, 38.15], [100.91, 38.18], [100.94, 38.16], [100.92, 38.13], [100.92, 38.08], [100.89, 38.06], [100.9, 38.01], [100.92, 38], [100.96, 38.01], [101.08, 37.94], [101.1, 37.95], [101.11, 37.92], [101.15, 37.89], [101.16, 37.87], [101.2, 37.85], [101.28, 37.84], [101.36, 37.79], [101.38, 37.82], [101.46, 37.87], [101.55, 37.84], [101.6, 37.83], [101.67, 37.75], [101.66, 37.73], [101.79, 37.7], [101.82, 37.65], [101.85, 37.66], [101.87, 37.69], [101.95, 37.73], [102, 37.72], [102.04, 37.69], [102.05, 37.65], [102.04, 37.63], [102.1, 37.58], [102.13, 37.55], [102.1, 37.48], [102.13, 37.49], [102.18, 37.46], [102.2, 37.42], [102.3, 37.39], [102.3, 37.37], [102.37, 37.33], [102.43, 37.31], [102.42, 37.29], [102.45, 37.27], [102.46, 37.25], [102.49, 37.22], [102.53, 37.22], [102.58, 37.17], [102.6, 37.17], [102.64, 37.1], [102.58, 37.1], [102.49, 37.08], [102.51, 37.02], [102.45, 36.97], [102.5, 36.95], [102.53, 36.93], [102.56, 36.92], [102.59, 36.87], [102.64, 36.85], [102.72, 36.77], [102.69, 36.78], [102.64, 36.73], [102.61, 36.74], [102.6, 36.71], [102.63, 36.65], [102.68, 36.62], [102.72, 36.61], [102.71, 36.6], [102.76, 36.57], [102.73, 36.56], [102.75, 36.53], [102.79, 36.5], [102.77, 36.47], [102.83, 36.37], [102.83, 36.37], [102.84, 36.35], [102.84, 36.34], [102.85, 36.33], [102.9, 36.33], [102.92, 36.3], [103.02, 36.26], [103.02, 36.23], [103.07, 36.22], [103.05, 36.2], [102.99, 36.19], [102.97, 36.15], [102.95, 36.15], [102.94, 36.1], [102.88, 36.08], [102.93, 36.05], [102.97, 36.04], [102.95, 36.02], [102.97, 36], [102.94, 35.93], [102.95, 35.86], [102.94, 35.83], [102.91, 35.85], [102.82, 35.85], [102.79, 35.86], [102.74, 35.82], [102.72, 35.82], [102.69, 35.77], [102.71, 35.7], [102.74, 35.66], [102.76, 35.65], [102.76, 35.61], [102.81, 35.56], [102.75, 35.55], [102.73, 35.52], [102.78, 35.53], [102.74, 35.49], [102.7, 35.53], [102.57, 35.55], [102.53, 35.58], [102.5, 35.59], [102.5, 35.55], [102.44, 35.46], [102.45, 35.44], [102.41, 35.41], [102.31, 35.43], [102.29, 35.42], [102.29, 35.37], [102.32, 35.34], [102.31, 35.31], [102.28, 35.3], [102.31, 35.28], [102.37, 35.26], [102.37, 35.24], [102.4, 35.18], [102.35, 35.16], [102.31, 35.13], [102.3, 35.07], [102.25, 35.05], [102.22, 35.06], [102.21, 35.03], [102.18, 35.03], [102.16, 35.01], [102.13, 35.01], [102.09, 34.99], [102.05, 34.91], [102.07, 34.89], [101.99, 34.9], [101.92, 34.87], [101.92, 34.84], [101.92, 34.71], [101.92, 34.62], [101.93, 34.59], [101.96, 34.58], [101.97, 34.55], [102, 34.54], [102.09, 34.54], [102.14, 34.5], [102.16, 34.51], [102.17, 34.46], [102.21, 34.41], [102.26, 34.36], [102.24, 34.34], [102.24, 34.34], [102.19, 34.35], [102.15, 34.27], [102.07, 34.29], [102.06, 34.23], [102.01, 34.22], [102.03, 34.19], [102, 34.16], [101.97, 34.17], [101.96, 34.11], [101.9, 34.13], [101.87, 34.13], [101.85, 34.15], [101.84, 34.12], [101.79, 34.13], [101.76, 34.12], [101.74, 34.08], [101.72, 34.08], [101.7, 34.12], [101.67, 34.11], [101.62, 34.18], [101.54, 34.21], [101.49, 34.2], [101.48, 34.22], [101.42, 34.23], [101.37, 34.25], [101.33, 34.24], [101.33, 34.27], [101.27, 34.28], [101.23, 34.3], [101.24, 34.33], [101.19, 34.34], [101.18, 34.32], [101.1, 34.33], [101.05, 34.32], [100.99, 34.37], [100.95, 34.38], [100.9, 34.38], [100.87, 34.33], [100.82, 34.32], [100.8, 34.26], [100.81, 34.25], [100.76, 34.18], [100.81, 34.16], [100.85, 34.09], [100.87, 34.08], [100.88, 34.04], [100.94, 33.99], [100.93, 33.98], [100.97, 33.95], [100.99, 33.89], [101.02, 33.9], [101.05, 33.86], [101.15, 33.84], [101.15, 33.82], [101.19, 33.79], [101.19, 33.74], [101.16, 33.72], [101.18, 33.69], [101.17, 33.66], [101.22, 33.67], [101.24, 33.69], [101.3, 33.66], [101.39, 33.64], [101.42, 33.66], [101.43, 33.68], [101.5, 33.7], [101.58, 33.67], [101.59, 33.65], [101.62, 33.6], [101.61, 33.57], [101.62, 33.5], [101.72, 33.49], [101.75, 33.51], [101.77, 33.54], [101.78, 33.56], [101.83, 33.55], [101.84, 33.6], [101.88, 33.58], [101.91, 33.54], [101.91, 33.48], [101.95, 33.44], [101.92, 33.43], [101.89, 33.38], [101.88, 33.31], [101.77, 33.27], [101.77, 33.25], [101.83, 33.21], [101.84, 33.18], [101.83, 33.12], [101.87, 33.1], [101.89, 33.14], [101.92, 33.15], [101.94, 33.19], [101.99, 33.2], [102.05, 33.19], [102.09, 33.2], [102.09, 33.23], [102.12, 33.29], [102.14, 33.27], [102.16, 33.24], [102.2, 33.22], [102.22, 33.25], [102.19, 33.34], [102.22, 33.35], [102.26, 33.41], [102.3, 33.41], [102.31, 33.4], [102.37, 33.41], [102.39, 33.4], [102.45, 33.45], [102.46, 33.45], [102.46, 33.5], [102.45, 33.53], [102.48, 33.54], [102.44, 33.57], [102.35, 33.61], [102.32, 33.67], [102.34, 33.73], [102.28, 33.72], [102.32, 33.75], [102.3, 33.78], [102.24, 33.79], [102.26, 33.82], [102.25, 33.86], [102.14, 33.97], [102.17, 33.98], [102.23, 33.96], [102.25, 33.99], [102.29, 33.98], [102.32, 33.99], [102.35, 33.97], [102.39, 33.97], [102.41, 34.03], [102.44, 34.09], [102.47, 34.07], [102.51, 34.09], [102.62, 34.1], [102.65, 34.08], [102.66, 34.11], [102.6, 34.15], [102.65, 34.17], [102.66, 34.19], [102.69, 34.2], [102.73, 34.24], [102.78, 34.24], [102.8, 34.27], [102.86, 34.27], [102.86, 34.3], [102.91, 34.31], [102.95, 34.29], [102.98, 34.25], [102.97, 34.21], [103.01, 34.18], [103.05, 34.2], [103.1, 34.18], [103.12, 34.16], [103.12, 34.11], [103.18, 34.08], [103.13, 34.07], [103.12, 34.03], [103.15, 34.04], [103.16, 34], [103.12, 33.95], [103.13, 33.93], [103.16, 33.93], [103.18, 33.9], [103.15, 33.82], [103.17, 33.81], [103.23, 33.79], [103.25, 33.81], [103.28, 33.8], [103.28, 33.77], [103.35, 33.74], [103.43, 33.75], [103.46, 33.8], [103.52, 33.81], [103.55, 33.72], [103.52, 33.68], [103.55, 33.67], [103.56, 33.7], [103.59, 33.72], [103.65, 33.71], [103.67, 33.69], [103.69, 33.69], [103.78, 33.66], [103.86, 33.68], [103.98, 33.67], [104.05, 33.69], [104.1, 33.66], [104.18, 33.6], [104.16, 33.54], [104.18, 33.47], [104.21, 33.45], [104.22, 33.4], [104.27, 33.39], [104.29, 33.34], [104.37, 33.35], [104.42, 33.33], [104.39, 33.3], [104.33, 33.32], [104.3, 33.3], [104.32, 33.27], [104.33, 33.22], [104.35, 33.16], [104.38, 33.11], [104.34, 33.04], [104.39, 33.04], [104.43, 33.01], [104.38, 32.99], [104.38, 32.95], [104.35, 32.94], [104.29, 32.94], [104.28, 32.9], [104.29, 32.84], [104.36, 32.82], [104.46, 32.75], [104.51, 32.75], [104.53, 32.73], [104.58, 32.72], [104.59, 32.7], [104.64, 32.66], [104.7, 32.67], [104.74, 32.64], [104.8, 32.64], [104.82, 32.66], [104.85, 32.65], [104.88, 32.6], [104.93, 32.61], [105.03, 32.65], [105.08, 32.64], [105.11, 32.59], [105.19, 32.62], [105.22, 32.64], [105.22, 32.67], [105.26, 32.65], [105.3, 32.66], [105.35, 32.68], [105.37, 32.71], [105.45, 32.73], [105.45, 32.77], [105.43, 32.78], [105.4, 32.85], [105.4, 32.85], [105.38, 32.88], [105.41, 32.89], [105.41, 32.92], [105.47, 32.93], [105.5, 32.91], [105.53, 32.92], [105.57, 32.91], [105.59, 32.88], [105.64, 32.88], [105.66, 32.9], [105.74, 32.91], [105.83, 32.95], [105.86, 32.94], [105.92, 32.99], [105.93, 33.04], [105.91, 33.07], [105.93, 33.11], [105.92, 33.15], [105.9, 33.15], [105.93, 33.18], [105.97, 33.15], [105.97, 33.2], [105.92, 33.24], [105.86, 33.23], [105.8, 33.26], [105.79, 33.28], [105.75, 33.29], [105.76, 33.33], [105.71, 33.38], [105.83, 33.38], [105.84, 33.41], [105.83, 33.45], [105.84, 33.49], [105.87, 33.51], [105.9, 33.56], [105.94, 33.57], [105.97, 33.61], [106.05, 33.61], [106.09, 33.62], [106.12, 33.6], [106.11, 33.57], [106.19, 33.55], [106.24, 33.56], [106.3, 33.6], [106.35, 33.59], [106.38, 33.61], [106.45, 33.61], [106.46, 33.53], [106.54, 33.51], [106.58, 33.58], [106.58, 33.63], [106.53, 33.7], [106.48, 33.71], [106.49, 33.76], [106.46, 33.79], [106.49, 33.83], [106.48, 33.88], [106.43, 33.87], [106.41, 33.91], [106.47, 33.97], [106.47, 34.02], [106.51, 34.06], [106.5, 34.11], [106.56, 34.11], [106.59, 34.15], [106.56, 34.23], [106.53, 34.25], [106.5, 34.24], [106.53, 34.29], [106.58, 34.28], [106.59, 34.25], [106.63, 34.26], [106.65, 34.24], [106.68, 34.26], [106.71, 34.3], [106.69, 34.34], [106.72, 34.37], [106.64, 34.39], [106.61, 34.45], [106.56, 34.49], [106.51, 34.5], [106.51, 34.51], [106.46, 34.53], [106.33, 34.52], [106.34, 34.57], [106.31, 34.58], [106.42, 34.64], [106.47, 34.63], [106.44, 34.68], [106.46, 34.7], [106.49, 34.72], [106.51, 34.75], [106.54, 34.75], [106.58, 34.77], [106.55, 34.83], [106.56, 34.86], [106.53, 34.88], [106.49, 34.94], [106.48, 34.98], [106.49, 35.01], [106.49, 35.01], [106.52, 35.03], [106.54, 35.08], [106.58, 35.09], [106.62, 35.07], [106.71, 35.08], [106.71, 35.1], [106.84, 35.08], [106.9, 35.09], [106.95, 35.07], [106.99, 35.07], [107.01, 35.03], [107.08, 35.02], [107.09, 34.98], [107.12, 34.95], [107.16, 34.94], [107.19, 34.89], [107.25, 34.88], [107.29, 34.93], [107.35, 34.93], [107.37, 34.92], [107.4, 34.93], [107.46, 34.92], [107.52, 34.91], [107.56, 34.97], [107.62, 34.96], [107.64, 34.94], [107.68, 34.95], [107.74, 34.95], [107.84, 34.98], [107.86, 35], [107.85, 35.02], [107.81, 35.02], [107.77, 35.06], [107.77, 35.06], [107.77, 35.06], [107.77, 35.06], [107.73, 35.12], [107.72, 35.17], [107.69, 35.22], [107.65, 35.24], [107.67, 35.26], [107.74, 35.27], [107.75, 35.31], [107.84, 35.28], [107.87, 35.26], [107.96, 35.26], [107.95, 35.25], [108.05, 35.25], [108.09, 35.28], [108.17, 35.3], [108.22, 35.3], [108.24, 35.26], [108.3, 35.27], [108.35, 35.3], [108.36, 35.28], [108.49, 35.28], [108.55, 35.3], [108.58, 35.29], [108.61, 35.33], [108.61, 35.36], [108.63, 35.42], [108.61, 35.5], [108.63, 35.54], [108.62, 35.56], [108.54, 35.61], [108.52, 35.7], [108.53, 35.75], [108.53, 35.82], [108.5, 35.87], [108.52, 35.91], [108.56, 35.92], [108.59, 35.95], [108.65, 35.95], [108.66, 35.99], [108.69, 36.02], [108.68, 36.06], [108.71, 36.14], [108.65, 36.25], [108.64, 36.36], [108.65, 36.38], [108.62, 36.43], [108.56, 36.44], [108.51, 36.47], [108.51, 36.45], [108.5, 36.42], [108.46, 36.42], [108.41, 36.46], [108.39, 36.51], [108.37, 36.52], [108.34, 36.56], [108.26, 36.55], [108.25, 36.57], [108.21, 36.58], [108.2, 36.61], [108.2, 36.61], [108.22, 36.63], [108.2, 36.63], [108.16, 36.56], [108.09, 36.59], [108.08, 36.61], [108.06, 36.59], [108, 36.64], [108.02, 36.65], [108.01, 36.68], [107.94, 36.66], [107.94, 36.69], [107.91, 36.72], [107.91, 36.75], [107.87, 36.77], [107.77, 36.79], [107.74, 36.81], [107.72, 36.8], [107.67, 36.83], [107.64, 36.82], [107.59, 36.84], [107.54, 36.83], [107.53, 36.87], [107.48, 36.91], [107.37, 36.91], [107.34, 36.93], [107.31, 36.91], [107.29, 36.98], [107.29, 36.98], [107.29, 37.01], [107.29, 37.01], [107.29, 37.05], [107.27, 37.1], [107.23, 37.1], [107.18, 37.14], [107.13, 37.13], [107.1, 37.12], [107.03, 37.14], [107.03, 37.11], [107, 37.11], [106.91, 37.15], [106.91, 37.11], [106.89, 37.1], [106.82, 37.14], [106.78, 37.16], [106.77, 37.12], [106.75, 37.1], [106.73, 37.12], [106.69, 37.13], [106.67, 37.11], [106.62, 37.14], [106.61, 37.13], [106.65, 37.06], [106.67, 37.02], [106.65, 37], [106.64, 36.96], [106.59, 36.97], [106.6, 36.94], [106.54, 36.98], [106.55, 36.94], [106.6, 36.92], [106.61, 36.88], [106.61, 36.88], [106.63, 36.89], [106.64, 36.87], [106.64, 36.87], [106.66, 36.82], [106.63, 36.75], [106.64, 36.72], [106.59, 36.75], [106.51, 36.72], [106.52, 36.71], [106.52, 36.71], [106.53, 36.69], [106.49, 36.69], [106.49, 36.63], [106.44, 36.62], [106.47, 36.58], [106.44, 36.56], [106.4, 36.58], [106.39, 36.56], [106.36, 36.58], [106.37, 36.55], [106.4, 36.55], [106.46, 36.5], [106.49, 36.49], [106.52, 36.47], [106.49, 36.42], [106.51, 36.38], [106.5, 36.31], [106.47, 36.31], [106.5, 36.27], [106.54, 36.25], [106.56, 36.29], [106.65, 36.26], [106.69, 36.27], [106.7, 36.24], [106.74, 36.24], [106.77, 36.21], [106.81, 36.21], [106.83, 36.23], [106.86, 36.21], [106.86, 36.21], [106.87, 36.18], [106.87, 36.18], [106.93, 36.14], [106.93, 36.12], [106.96, 36.09], [106.94, 36.06], [106.93, 36.01], [106.95, 35.99], [106.9, 35.94], [106.94, 35.95], [106.94, 35.93], [106.91, 35.93], [106.85, 35.89], [106.93, 35.81], [106.9, 35.76], [106.87, 35.77], [106.87, 35.74], [106.82, 35.74], [106.81, 35.71], [106.75, 35.73], [106.75, 35.69], [106.67, 35.73], [106.66, 35.71], [106.63, 35.71], [106.62, 35.74], [106.6, 35.73], [106.57, 35.74], [106.51, 35.74]]], [[[106.05, 35.5], [106.05, 35.49], [106.05, 35.45], [106.07, 35.46], [106.08, 35.51], [106.05, 35.5]]], [[[102.83, 36.37], [102.83, 36.37], [102.84, 36.34], [102.84, 36.35], [102.83, 36.37]]], [[[106.07, 35.45], [106.07, 35.44], [106.07, 35.42], [106.08, 35.42], [106.07, 35.45]]], [[[106.5, 35.74], [106.51, 35.74], [106.49, 35.73], [106.5, 35.73], [106.5, 35.74]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `青海省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[102.83, 36.37], [102.77, 36.47], [102.79, 36.5], [102.75, 36.53], [102.73, 36.56], [102.76, 36.57], [102.71, 36.6], [102.72, 36.61], [102.68, 36.62], [102.63, 36.65], [102.6, 36.71], [102.61, 36.74], [102.64, 36.73], [102.69, 36.78], [102.72, 36.77], [102.64, 36.85], [102.59, 36.87], [102.56, 36.92], [102.53, 36.93], [102.5, 36.95], [102.45, 36.97], [102.51, 37.02], [102.49, 37.08], [102.58, 37.1], [102.64, 37.1], [102.6, 37.17], [102.58, 37.17], [102.53, 37.22], [102.49, 37.22], [102.46, 37.25], [102.45, 37.27], [102.42, 37.29], [102.43, 37.31], [102.37, 37.33], [102.3, 37.37], [102.3, 37.39], [102.2, 37.42], [102.18, 37.46], [102.13, 37.49], [102.1, 37.48], [102.13, 37.55], [102.1, 37.58], [102.04, 37.63], [102.05, 37.65], [102.04, 37.69], [102, 37.72], [101.95, 37.73], [101.87, 37.69], [101.85, 37.66], [101.82, 37.65], [101.79, 37.7], [101.66, 37.73], [101.67, 37.75], [101.6, 37.83], [101.55, 37.84], [101.46, 37.87], [101.38, 37.82], [101.36, 37.79], [101.28, 37.84], [101.2, 37.85], [101.16, 37.87], [101.15, 37.89], [101.11, 37.92], [101.1, 37.95], [101.08, 37.94], [100.96, 38.01], [100.92, 38], [100.9, 38.01], [100.89, 38.06], [100.92, 38.08], [100.92, 38.13], [100.94, 38.16], [100.91, 38.18], [100.86, 38.15], [100.83, 38.16], [100.75, 38.24], [100.72, 38.25], [100.62, 38.27], [100.6, 38.24], [100.55, 38.25], [100.52, 38.27], [100.47, 38.29], [100.46, 38.27], [100.43, 38.28], [100.42, 38.31], [100.4, 38.29], [100.32, 38.33], [100.33, 38.34], [100.3, 38.39], [100.26, 38.37], [100.24, 38.44], [100.16, 38.46], [100.11, 38.5], [100.09, 38.49], [100.06, 38.52], [100.03, 38.51], [100, 38.47], [100.02, 38.43], [100.09, 38.41], [100.14, 38.33], [100.16, 38.33], [100.16, 38.29], [100.18, 38.22], [100.13, 38.23], [100.12, 38.25], [100.07, 38.28], [100.05, 38.28], [100, 38.32], [99.96, 38.32], [99.83, 38.37], [99.76, 38.41], [99.73, 38.42], [99.66, 38.45], [99.64, 38.47], [99.59, 38.5], [99.53, 38.55], [99.5, 38.61], [99.45, 38.6], [99.41, 38.67], [99.38, 38.68], [99.36, 38.72], [99.29, 38.77], [99.22, 38.79], [99.14, 38.85], [99.07, 38.9], [99.07, 38.92], [99.11, 38.95], [99.05, 38.98], [98.95, 38.99], [98.9, 39.01], [98.89, 39.04], [98.82, 39.06], [98.82, 39.09], [98.74, 39.09], [98.73, 39.06], [98.71, 39.04], [98.66, 38.99], [98.61, 38.98], [98.62, 38.96], [98.58, 38.93], [98.53, 38.96], [98.46, 38.95], [98.43, 38.98], [98.43, 39], [98.4, 39], [98.38, 39.03], [98.32, 39.04], [98.28, 39.03], [98.29, 38.99], [98.28, 38.96], [98.24, 38.92], [98.24, 38.88], [98.17, 38.84], [98.09, 38.79], [98.07, 38.82], [98.03, 38.83], [98.01, 38.86], [97.88, 38.9], [97.83, 38.93], [97.7, 38.96], [97.68, 39.01], [97.58, 39.05], [97.5, 39.08], [97.46, 39.12], [97.4, 39.15], [97.37, 39.14], [97.35, 39.17], [97.32, 39.16], [97.22, 39.19], [97.14, 39.2], [97.06, 39.2], [97.02, 39.21], [96.96, 39.2], [97.01, 39.14], [96.97, 39.1], [96.96, 39.04], [96.97, 39.02], [96.94, 38.96], [96.94, 38.91], [96.98, 38.87], [96.99, 38.83], [96.99, 38.79], [97, 38.76], [97.02, 38.76], [97.01, 38.7], [97.06, 38.67], [97.05, 38.65], [97.06, 38.59], [96.96, 38.56], [96.88, 38.58], [96.85, 38.6], [96.79, 38.61], [96.81, 38.58], [96.77, 38.55], [96.8, 38.53], [96.78, 38.5], [96.71, 38.51], [96.67, 38.48], [96.71, 38.46], [96.7, 38.42], [96.63, 38.36], [96.64, 38.31], [96.66, 38.3], [96.67, 38.23], [96.46, 38.28], [96.38, 38.28], [96.34, 38.25], [96.3, 38.18], [96.31, 38.16], [96.26, 38.15], [96.25, 38.17], [96.22, 38.15], [96.11, 38.19], [96.07, 38.17], [96.01, 38.21], [95.94, 38.24], [95.93, 38.26], [95.9, 38.29], [95.85, 38.29], [95.84, 38.34], [95.78, 38.36], [95.72, 38.38], [95.7, 38.4], [95.67, 38.39], [95.61, 38.34], [95.59, 38.34], [95.52, 38.29], [95.49, 38.31], [95.46, 38.29], [95.44, 38.31], [95.41, 38.3], [95.32, 38.32], [95.26, 38.3], [95.23, 38.33], [95.21, 38.33], [95.19, 38.38], [95.14, 38.39], [95.12, 38.42], [95.07, 38.4], [95.05, 38.42], [94.97, 38.43], [94.88, 38.41], [94.86, 38.39], [94.81, 38.39], [94.67, 38.39], [94.58, 38.37], [94.56, 38.35], [94.53, 38.37], [94.53, 38.43], [94.51, 38.45], [94.37, 38.76], [94.28, 38.76], [93.97, 38.72], [93.95, 38.72], [93.89, 38.72], [93.8, 38.75], [93.77, 38.77], [93.76, 38.81], [93.77, 38.82], [93.88, 38.83], [93.88, 38.87], [93.83, 38.87], [93.73, 38.92], [93.45, 38.92], [93.27, 38.9], [93.24, 38.92], [93.18, 38.92], [93.2, 39.05], [93.17, 39.09], [93.13, 39.11], [93.14, 39.16], [93.12, 39.18], [93.04, 39.15], [92.98, 39.14], [92.94, 39.17], [92.89, 39.16], [92.87, 39.14], [92.77, 39.14], [92.66, 39.11], [92.55, 39.11], [92.49, 39.1], [92.46, 39.06], [92.46, 39.04], [92.41, 39.04], [92.42, 39.01], [92.38, 39], [92.26, 39], [92.2, 38.98], [92.17, 38.96], [92.11, 38.96], [91.97, 38.93], [91.88, 38.9], [91.88, 38.88], [91.81, 38.87], [91.69, 38.87], [91.68, 38.85], [91.5, 38.82], [91.45, 38.81], [91.3, 38.75], [91.24, 38.75], [91.19, 38.73], [90.99, 38.7], [90.97, 38.7], [90.9, 38.68], [90.72, 38.66], [90.66, 38.67], [90.62, 38.66], [90.65, 38.64], [90.61, 38.61], [90.61, 38.59], [90.56, 38.59], [90.53, 38.56], [90.46, 38.56], [90.47, 38.52], [90.43, 38.49], [90.35, 38.48], [90.32, 38.5], [90.25, 38.49], [90.13, 38.49], [90.11, 38.48], [90.11, 38.42], [90.13, 38.4], [90.18, 38.4], [90.14, 38.34], [90.28, 38.24], [90.35, 38.23], [90.36, 38.3], [90.4, 38.31], [90.53, 38.32], [90.52, 38.21], [90.52, 37.73], [90.58, 37.72], [90.59, 37.7], [90.64, 37.7], [90.78, 37.65], [90.82, 37.61], [90.85, 37.6], [90.88, 37.58], [90.87, 37.53], [90.91, 37.52], [90.96, 37.48], [91.02, 37.49], [91.07, 37.48], [91.1, 37.45], [91.11, 37.39], [91.14, 37.36], [91.13, 37.32], [91.19, 37.27], [91.19, 37.21], [91.28, 37.16], [91.29, 37.11], [91.3, 37.08], [91.29, 37.04], [91.3, 37.01], [91.22, 37.01], [91.18, 37.03], [91.13, 37.01], [91.13, 36.98], [91.05, 36.97], [91.04, 36.93], [90.98, 36.91], [90.92, 36.92], [90.85, 36.92], [90.76, 36.83], [90.73, 36.83], [90.73, 36.76], [90.75, 36.72], [90.72, 36.71], [90.71, 36.66], [90.73, 36.66], [90.72, 36.62], [90.74, 36.59], [90.81, 36.59], [90.83, 36.56], [90.91, 36.56], [91.01, 36.54], [91.04, 36.53], [91.04, 36.47], [91.03, 36.44], [91.05, 36.43], [91.03, 36.32], [91.07, 36.3], [91.05, 36.24], [91.1, 36.22], [91.09, 36.16], [91.12, 36.12], [91.08, 36.09], [90.98, 36.11], [90.92, 36.03], [90.85, 36.02], [90.82, 36.04], [90.78, 36.09], [90.66, 36.13], [90.61, 36.13], [90.53, 36.15], [90.48, 36.13], [90.42, 36.13], [90.33, 36.16], [90.24, 36.16], [90.2, 36.19], [90.13, 36.21], [90.15, 36.24], [90.06, 36.26], [90.04, 36.28], [90, 36.28], [90.03, 36.26], [90.02, 36.21], [90, 36.17], [89.94, 36.14], [89.94, 36.07], [89.91, 36.08], [89.82, 36.08], [89.77, 36.07], [89.71, 36.09], [89.69, 36.09], [89.61, 36.04], [89.47, 36.02], [89.42, 36.04], [89.4, 36.02], [89.43, 35.99], [89.43, 35.92], [89.49, 35.9], [89.55, 35.87], [89.55, 35.86], [89.62, 35.86], [89.65, 35.85], [89.71, 35.85], [89.78, 35.86], [89.8, 35.85], [89.77, 35.8], [89.78, 35.77], [89.75, 35.75], [89.75, 35.66], [89.73, 35.65], [89.77, 35.6], [89.75, 35.58], [89.71, 35.58], [89.7, 35.54], [89.72, 35.5], [89.74, 35.51], [89.77, 35.48], [89.74, 35.47], [89.69, 35.42], [89.66, 35.43], [89.62, 35.41], [89.59, 35.38], [89.5, 35.36], [89.52, 35.33], [89.49, 35.3], [89.53, 35.28], [89.49, 35.26], [89.45, 35.22], [89.47, 35.21], [89.52, 35.13], [89.58, 35.12], [89.59, 35.1], [89.59, 35.06], [89.56, 34.94], [89.58, 34.9], [89.67, 34.89], [89.71, 34.92], [89.75, 34.9], [89.79, 34.92], [89.82, 34.9], [89.81, 34.87], [89.84, 34.87], [89.87, 34.81], [89.83, 34.8], [89.8, 34.74], [89.73, 34.73], [89.73, 34.66], [89.75, 34.64], [89.8, 34.63], [89.78, 34.57], [89.81, 34.55], [89.82, 34.46], [89.82, 34.42], [89.8, 34.4], [89.82, 34.37], [89.86, 34.36], [89.87, 34.32], [89.83, 34.29], [89.84, 34.26], [89.82, 34.17], [89.79, 34.15], [89.76, 34.15], [89.76, 34.12], [89.71, 34.13], [89.66, 34.1], [89.66, 34.06], [89.64, 34.05], [89.68, 33.99], [89.69, 33.96], [89.72, 33.95], [89.73, 33.92], [89.8, 33.87], [89.84, 33.87], [89.9, 33.81], [89.94, 33.8], [89.9, 33.76], [89.91, 33.74], [89.98, 33.73], [89.98, 33.7], [90.01, 33.69], [89.98, 33.61], [90.01, 33.55], [90.08, 33.53], [90.09, 33.48], [90.11, 33.46], [90.22, 33.44], [90.25, 33.42], [90.33, 33.31], [90.36, 33.28], [90.41, 33.26], [90.49, 33.26], [90.56, 33.23], [90.63, 33.18], [90.7, 33.14], [90.74, 33.14], [90.8, 33.11], [90.88, 33.12], [90.9, 33.08], [90.93, 33.12], [91, 33.12], [91.04, 33.1], [91.07, 33.11], [91.15, 33.07], [91.16, 33.11], [91.19, 33.11], [91.23, 33.14], [91.26, 33.14], [91.31, 33.11], [91.37, 33.1], [91.44, 33.07], [91.5, 33.11], [91.54, 33.1], [91.55, 33.06], [91.58, 33.04], [91.66, 33.01], [91.69, 32.99], [91.75, 32.97], [91.8, 32.94], [91.84, 32.95], [91.86, 32.9], [91.9, 32.91], [91.96, 32.82], [92.02, 32.83], [92.04, 32.86], [92.1, 32.86], [92.15, 32.89], [92.21, 32.87], [92.23, 32.82], [92.19, 32.8], [92.21, 32.79], [92.2, 32.75], [92.26, 32.72], [92.31, 32.75], [92.34, 32.74], [92.36, 32.76], [92.41, 32.75], [92.46, 32.76], [92.48, 32.75], [92.57, 32.73], [92.57, 32.74], [92.63, 32.72], [92.67, 32.73], [92.69, 32.77], [92.76, 32.74], [92.79, 32.72], [92.82, 32.73], [92.87, 32.7], [92.93, 32.72], [92.96, 32.71], [93, 32.74], [93.02, 32.74], [93.02, 32.7], [93.07, 32.63], [93.09, 32.64], [93.16, 32.64], [93.18, 32.67], [93.21, 32.66], [93.24, 32.66], [93.26, 32.63], [93.3, 32.62], [93.31, 32.58], [93.34, 32.57], [93.39, 32.53], [93.41, 32.56], [93.46, 32.56], [93.48, 32.5], [93.5, 32.5], [93.52, 32.48], [93.62, 32.52], [93.65, 32.57], [93.72, 32.58], [93.75, 32.56], [93.82, 32.55], [93.85, 32.51], [93.86, 32.47], [93.91, 32.46], [93.96, 32.48], [93.98, 32.46], [94.03, 32.45], [94.05, 32.47], [94.09, 32.46], [94.14, 32.43], [94.18, 32.45], [94.2, 32.52], [94.25, 32.52], [94.29, 32.5], [94.29, 32.52], [94.35, 32.53], [94.37, 32.52], [94.4, 32.59], [94.44, 32.56], [94.46, 32.57], [94.46, 32.6], [94.52, 32.6], [94.59, 32.64], [94.61, 32.67], [94.64, 32.65], [94.74, 32.59], [94.76, 32.53], [94.79, 32.52], [94.81, 32.49], [94.85, 32.46], [94.89, 32.47], [94.91, 32.42], [94.94, 32.4], [94.99, 32.42], [95.06, 32.4], [95.08, 32.38], [95.08, 32.38], [95.08, 32.38], [95.15, 32.39], [95.22, 32.4], [95.23, 32.36], [95.26, 32.35], [95.19, 32.33], [95.1, 32.32], [95.08, 32.28], [95.11, 32.26], [95.21, 32.3], [95.21, 32.32], [95.24, 32.32], [95.24, 32.29], [95.27, 32.19], [95.27, 32.19], [95.32, 32.15], [95.37, 32.15], [95.37, 32.18], [95.41, 32.18], [95.44, 32.16], [95.45, 32.06], [95.42, 32.03], [95.45, 32.01], [95.4, 32], [95.36, 31.96], [95.37, 31.93], [95.41, 31.92], [95.41, 31.9], [95.46, 31.8], [95.48, 31.8], [95.51, 31.75], [95.55, 31.74], [95.58, 31.77], [95.63, 31.78], [95.78, 31.75], [95.82, 31.68], [95.85, 31.71], [95.85, 31.74], [95.9, 31.82], [95.98, 31.82], [95.99, 31.79], [96.06, 31.72], [96.14, 31.7], [96.15, 31.69], [96.16, 31.6], [96.21, 31.6], [96.22, 31.65], [96.25, 31.66], [96.25, 31.7], [96.22, 31.73], [96.23, 31.75], [96.18, 31.78], [96.18, 31.84], [96.2, 31.84], [96.21, 31.88], [96.19, 31.9], [96.22, 31.91], [96.25, 31.93], [96.29, 31.92], [96.39, 31.92], [96.41, 31.85], [96.44, 31.8], [96.47, 31.77], [96.52, 31.75], [96.57, 31.71], [96.62, 31.74], [96.66, 31.71], [96.69, 31.72], [96.72, 31.69], [96.78, 31.68], [96.79, 31.7], [96.84, 31.72], [96.8, 31.79], [96.77, 31.82], [96.76, 31.86], [96.79, 31.87], [96.81, 31.89], [96.78, 31.94], [96.75, 31.94], [96.74, 32], [96.72, 32.01], [96.82, 32.01], [96.87, 31.96], [96.86, 32], [96.89, 32.01], [96.94, 31.99], [96.97, 32.01], [96.94, 32.05], [97.01, 32.07], [97.03, 32.05], [97.13, 32.04], [97.17, 32.03], [97.19, 32.06], [97.21, 32.04], [97.23, 32.06], [97.2, 32.09], [97.22, 32.11], [97.26, 32.07], [97.31, 32.08], [97.29, 32.1], [97.31, 32.13], [97.27, 32.14], [97.26, 32.18], [97.3, 32.29], [97.32, 32.3], [97.37, 32.27], [97.42, 32.3], [97.42, 32.32], [97.39, 32.43], [97.34, 32.44], [97.39, 32.5], [97.33, 32.51], [97.33, 32.54], [97.36, 32.56], [97.37, 32.55], [97.41, 32.58], [97.45, 32.59], [97.46, 32.56], [97.5, 32.53], [97.54, 32.54], [97.67, 32.52], [97.68, 32.53], [97.73, 32.53], [97.7, 32.53], [97.62, 32.59], [97.61, 32.61], [97.54, 32.62], [97.54, 32.64], [97.48, 32.65], [97.42, 32.7], [97.43, 32.71], [97.39, 32.78], [97.39, 32.83], [97.38, 32.89], [97.35, 32.9], [97.38, 32.96], [97.44, 32.98], [97.52, 32.99], [97.5, 33.01], [97.54, 33.04], [97.52, 33.1], [97.49, 33.11], [97.5, 33.14], [97.49, 33.17], [97.55, 33.2], [97.61, 33.26], [97.62, 33.34], [97.68, 33.34], [97.75, 33.41], [97.67, 33.43], [97.63, 33.46], [97.55, 33.47], [97.51, 33.52], [97.52, 33.58], [97.45, 33.58], [97.42, 33.61], [97.44, 33.68], [97.42, 33.73], [97.42, 33.75], [97.41, 33.8], [97.37, 33.82], [97.37, 33.84], [97.4, 33.85], [97.4, 33.89], [97.46, 33.89], [97.5, 33.91], [97.52, 33.9], [97.6, 33.93], [97.63, 33.92], [97.66, 33.96], [97.65, 34], [97.7, 34.04], [97.67, 34.13], [97.77, 34.16], [97.79, 34.18], [97.79, 34.18], [97.8, 34.2], [97.8, 34.2], [97.81, 34.21], [97.9, 34.21], [97.95, 34.19], [98.03, 34.12], [98.1, 34.12], [98.16, 34.11], [98.21, 34.08], [98.26, 34.08], [98.34, 34.09], [98.4, 34.09], [98.4, 34.05], [98.43, 34.03], [98.44, 33.98], [98.42, 33.96], [98.43, 33.91], [98.41, 33.87], [98.43, 33.84], [98.46, 33.85], [98.49, 33.8], [98.49, 33.77], [98.52, 33.77], [98.54, 33.75], [98.58, 33.73], [98.61, 33.68], [98.66, 33.65], [98.62, 33.64], [98.62, 33.61], [98.65, 33.6], [98.65, 33.55], [98.68, 33.52], [98.73, 33.5], [98.74, 33.48], [98.74, 33.41], [98.78, 33.37], [98.76, 33.28], [98.8, 33.27], [98.8, 33.22], [98.86, 33.15], [98.92, 33.12], [98.97, 33.12], [98.97, 33.1], [99.01, 33.08], [99.02, 33.09], [99.09, 33.08], [99.12, 33.05], [99.2, 33.04], [99.21, 32.99], [99.24, 32.98], [99.25, 32.92], [99.27, 32.88], [99.35, 32.89], [99.38, 32.9], [99.45, 32.86], [99.56, 32.84], [99.59, 32.79], [99.64, 32.79], [99.65, 32.77], [99.7, 32.77], [99.72, 32.73], [99.76, 32.77], [99.77, 32.83], [99.79, 32.88], [99.76, 32.92], [99.79, 32.96], [99.81, 32.94], [99.85, 32.94], [99.88, 32.99], [99.88, 33.05], [99.95, 32.99], [99.96, 32.95], [100.04, 32.93], [100.03, 32.9], [100.06, 32.9], [100.12, 32.84], [100.12, 32.8], [100.14, 32.72], [100.09, 32.67], [100.11, 32.64], [100.19, 32.63], [100.21, 32.61], [100.23, 32.65], [100.23, 32.7], [100.26, 32.74], [100.34, 32.72], [100.4, 32.76], [100.38, 32.7], [100.42, 32.73], [100.45, 32.69], [100.47, 32.69], [100.52, 32.63], [100.55, 32.57], [100.6, 32.55], [100.65, 32.53], [100.66, 32.55], [100.66, 32.62], [100.67, 32.63], [100.71, 32.61], [100.71, 32.65], [100.69, 32.68], [100.77, 32.64], [100.83, 32.65], [100.89, 32.63], [100.93, 32.6], [100.96, 32.62], [101, 32.63], [101.03, 32.66], [101.08, 32.68], [101.12, 32.66], [101.16, 32.66], [101.22, 32.73], [101.24, 32.83], [101.22, 32.86], [101.18, 32.89], [101.12, 32.91], [101.13, 32.95], [101.13, 32.99], [101.18, 32.98], [101.17, 33.01], [101.18, 33.04], [101.15, 33.06], [101.14, 33.09], [101.17, 33.1], [101.12, 33.19], [101.12, 33.22], [101.16, 33.24], [101.18, 33.27], [101.22, 33.26], [101.3, 33.26], [101.38, 33.15], [101.39, 33.16], [101.39, 33.21], [101.4, 33.23], [101.49, 33.23], [101.52, 33.19], [101.56, 33.17], [101.63, 33.1], [101.66, 33.14], [101.65, 33.16], [101.71, 33.21], [101.74, 33.28], [101.68, 33.3], [101.65, 33.32], [101.66, 33.38], [101.7, 33.43], [101.77, 33.46], [101.78, 33.53], [101.77, 33.54], [101.75, 33.51], [101.72, 33.49], [101.62, 33.5], [101.61, 33.57], [101.62, 33.6], [101.59, 33.65], [101.58, 33.67], [101.5, 33.7], [101.43, 33.68], [101.42, 33.66], [101.39, 33.64], [101.3, 33.66], [101.24, 33.69], [101.22, 33.67], [101.17, 33.66], [101.18, 33.69], [101.16, 33.72], [101.19, 33.74], [101.19, 33.79], [101.15, 33.82], [101.15, 33.84], [101.05, 33.86], [101.02, 33.9], [100.99, 33.89], [100.97, 33.95], [100.93, 33.98], [100.94, 33.99], [100.88, 34.04], [100.87, 34.08], [100.85, 34.09], [100.81, 34.16], [100.76, 34.18], [100.81, 34.25], [100.8, 34.26], [100.82, 34.32], [100.87, 34.33], [100.9, 34.38], [100.95, 34.38], [100.99, 34.37], [101.05, 34.32], [101.1, 34.33], [101.18, 34.32], [101.19, 34.34], [101.24, 34.33], [101.23, 34.3], [101.27, 34.28], [101.33, 34.27], [101.33, 34.24], [101.37, 34.25], [101.42, 34.23], [101.48, 34.22], [101.49, 34.2], [101.54, 34.21], [101.62, 34.18], [101.67, 34.11], [101.7, 34.12], [101.72, 34.08], [101.74, 34.08], [101.76, 34.12], [101.79, 34.13], [101.84, 34.12], [101.85, 34.15], [101.87, 34.13], [101.9, 34.13], [101.96, 34.11], [101.97, 34.17], [102, 34.16], [102.03, 34.19], [102.01, 34.22], [102.06, 34.23], [102.07, 34.29], [102.15, 34.27], [102.19, 34.35], [102.24, 34.34], [102.24, 34.34], [102.26, 34.36], [102.21, 34.41], [102.17, 34.46], [102.16, 34.51], [102.14, 34.5], [102.09, 34.54], [102, 34.54], [101.97, 34.55], [101.96, 34.58], [101.93, 34.59], [101.92, 34.62], [101.92, 34.71], [101.92, 34.84], [101.92, 34.87], [101.99, 34.9], [102.07, 34.89], [102.05, 34.91], [102.09, 34.99], [102.13, 35.01], [102.16, 35.01], [102.18, 35.03], [102.21, 35.03], [102.22, 35.06], [102.25, 35.05], [102.3, 35.07], [102.31, 35.13], [102.35, 35.16], [102.4, 35.18], [102.37, 35.24], [102.37, 35.26], [102.31, 35.28], [102.28, 35.3], [102.31, 35.31], [102.32, 35.34], [102.29, 35.37], [102.29, 35.42], [102.31, 35.43], [102.41, 35.41], [102.45, 35.44], [102.44, 35.46], [102.5, 35.55], [102.5, 35.59], [102.53, 35.58], [102.57, 35.55], [102.7, 35.53], [102.74, 35.49], [102.78, 35.53], [102.73, 35.52], [102.75, 35.55], [102.81, 35.56], [102.76, 35.61], [102.76, 35.65], [102.74, 35.66], [102.71, 35.7], [102.69, 35.77], [102.72, 35.82], [102.74, 35.82], [102.79, 35.86], [102.82, 35.85], [102.91, 35.85], [102.94, 35.83], [102.95, 35.86], [102.94, 35.93], [102.97, 36], [102.95, 36.02], [102.97, 36.04], [102.93, 36.05], [102.88, 36.08], [102.94, 36.1], [102.95, 36.15], [102.97, 36.15], [102.99, 36.19], [103.05, 36.2], [103.07, 36.22], [103.02, 36.23], [103.02, 36.26], [102.92, 36.3], [102.9, 36.33], [102.85, 36.33], [102.84, 36.34], [102.83, 36.37]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `宁夏回族自治区`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[107.27, 37.1], [107.28, 37.13], [107.31, 37.1], [107.33, 37.14], [107.34, 37.17], [107.32, 37.2], [107.27, 37.23], [107.31, 37.24], [107.27, 37.29], [107.26, 37.34], [107.28, 37.44], [107.28, 37.48], [107.35, 37.52], [107.37, 37.59], [107.33, 37.58], [107.31, 37.61], [107.36, 37.61], [107.42, 37.67], [107.39, 37.67], [107.39, 37.69], [107.43, 37.68], [107.48, 37.71], [107.5, 37.77], [107.57, 37.78], [107.6, 37.79], [107.62, 37.78], [107.65, 37.81], [107.66, 37.84], [107.65, 37.86], [107.56, 37.89], [107.49, 37.94], [107.45, 37.93], [107.41, 37.95], [107.44, 38], [107.39, 38.01], [107.33, 38.09], [107.24, 38.11], [107.19, 38.15], [107.14, 38.16], [107.12, 38.13], [107.07, 38.14], [107.05, 38.12], [107.01, 38.12], [106.94, 38.13], [106.86, 38.16], [106.78, 38.17], [106.74, 38.2], [106.65, 38.23], [106.63, 38.23], [106.56, 38.26], [106.48, 38.32], [106.6, 38.39], [106.65, 38.47], [106.66, 38.6], [106.71, 38.72], [106.76, 38.75], [106.84, 38.85], [106.95, 38.94], [106.97, 39.03], [106.97, 39.05], [106.93, 39.08], [106.88, 39.09], [106.86, 39.11], [106.83, 39.19], [106.8, 39.21], [106.79, 39.24], [106.81, 39.28], [106.81, 39.32], [106.78, 39.37], [106.75, 39.38], [106.68, 39.36], [106.64, 39.36], [106.6, 39.38], [106.56, 39.32], [106.53, 39.31], [106.51, 39.27], [106.4, 39.29], [106.28, 39.26], [106.3, 39.17], [106.29, 39.15], [106.25, 39.13], [106.19, 39.14], [106.17, 39.16], [106.15, 39.15], [106.1, 39.08], [106.08, 39.03], [106.09, 39.01], [106.06, 38.97], [106.02, 38.95], [105.97, 38.91], [105.99, 38.86], [105.91, 38.79], [105.91, 38.74], [105.89, 38.72], [105.89, 38.7], [105.85, 38.64], [105.87, 38.59], [105.86, 38.57], [105.86, 38.54], [105.84, 38.48], [105.85, 38.44], [105.83, 38.43], [105.84, 38.39], [105.82, 38.37], [105.87, 38.3], [105.84, 38.24], [105.8, 38.22], [105.78, 38.19], [105.77, 38.12], [105.78, 38.08], [105.84, 38], [105.8, 37.94], [105.8, 37.86], [105.76, 37.8], [105.68, 37.77], [105.62, 37.78], [105.62, 37.72], [105.6, 37.7], [105.47, 37.7], [105.4, 37.71], [105.32, 37.7], [105.22, 37.68], [105.19, 37.66], [105.11, 37.63], [105.03, 37.58], [104.87, 37.57], [104.81, 37.54], [104.62, 37.52], [104.43, 37.52], [104.42, 37.51], [104.41, 37.46], [104.32, 37.45], [104.29, 37.43], [104.3, 37.41], [104.37, 37.42], [104.44, 37.45], [104.45, 37.42], [104.5, 37.42], [104.52, 37.43], [104.68, 37.41], [104.66, 37.37], [104.71, 37.33], [104.67, 37.32], [104.65, 37.29], [104.62, 37.3], [104.6, 37.24], [104.64, 37.2], [104.72, 37.21], [104.78, 37.25], [104.86, 37.21], [104.86, 37.17], [104.89, 37.16], [104.91, 37.1], [104.95, 37.08], [104.95, 37.04], [105, 37.04], [105.04, 37.01], [105.06, 37.02], [105.13, 37], [105.17, 36.99], [105.19, 36.94], [105.18, 36.89], [105.24, 36.89], [105.28, 36.87], [105.3, 36.82], [105.33, 36.8], [105.34, 36.76], [105.32, 36.74], [105.28, 36.75], [105.27, 36.74], [105.22, 36.73], [105.2, 36.7], [105.23, 36.66], [105.22, 36.63], [105.26, 36.6], [105.28, 36.56], [105.25, 36.55], [105.28, 36.52], [105.32, 36.54], [105.36, 36.5], [105.36, 36.44], [105.4, 36.43], [105.4, 36.37], [105.43, 36.33], [105.46, 36.32], [105.48, 36.29], [105.46, 36.27], [105.46, 36.22], [105.48, 36.21], [105.52, 36.15], [105.49, 36.1], [105.43, 36.1], [105.41, 36.07], [105.34, 36.03], [105.32, 35.94], [105.35, 35.88], [105.4, 35.86], [105.37, 35.84], [105.38, 35.79], [105.41, 35.82], [105.43, 35.82], [105.43, 35.79], [105.46, 35.77], [105.48, 35.73], [105.6, 35.72], [105.67, 35.75], [105.7, 35.73], [105.76, 35.72], [105.74, 35.7], [105.72, 35.73], [105.69, 35.7], [105.72, 35.67], [105.71, 35.65], [105.76, 35.63], [105.76, 35.6], [105.8, 35.56], [105.82, 35.58], [105.85, 35.49], [105.87, 35.54], [105.9, 35.55], [106.02, 35.52], [106.02, 35.49], [106.05, 35.5], [106.08, 35.51], [106.07, 35.46], [106.07, 35.46], [106.07, 35.45], [106.07, 35.45], [106.07, 35.45], [106.07, 35.45], [106.08, 35.42], [106.11, 35.36], [106.13, 35.39], [106.17, 35.44], [106.2, 35.41], [106.24, 35.41], [106.24, 35.36], [106.32, 35.27], [106.36, 35.24], [106.37, 35.27], [106.42, 35.28], [106.47, 35.31], [106.5, 35.36], [106.5, 35.42], [106.48, 35.45], [106.49, 35.48], [106.47, 35.48], [106.44, 35.53], [106.46, 35.58], [106.48, 35.58], [106.46, 35.64], [106.43, 35.69], [106.49, 35.73], [106.51, 35.74], [106.57, 35.74], [106.6, 35.73], [106.62, 35.74], [106.63, 35.71], [106.66, 35.71], [106.67, 35.73], [106.75, 35.69], [106.75, 35.73], [106.81, 35.71], [106.82, 35.74], [106.87, 35.74], [106.87, 35.77], [106.9, 35.76], [106.93, 35.81], [106.85, 35.89], [106.91, 35.93], [106.94, 35.93], [106.94, 35.95], [106.9, 35.94], [106.95, 35.99], [106.93, 36.01], [106.94, 36.06], [106.96, 36.09], [106.93, 36.12], [106.93, 36.14], [106.87, 36.18], [106.87, 36.18], [106.86, 36.21], [106.86, 36.21], [106.83, 36.23], [106.81, 36.21], [106.77, 36.21], [106.74, 36.24], [106.7, 36.24], [106.69, 36.27], [106.65, 36.26], [106.56, 36.29], [106.54, 36.25], [106.5, 36.27], [106.47, 36.31], [106.5, 36.31], [106.51, 36.38], [106.49, 36.42], [106.52, 36.47], [106.49, 36.49], [106.46, 36.5], [106.4, 36.55], [106.37, 36.55], [106.36, 36.58], [106.39, 36.56], [106.4, 36.58], [106.44, 36.56], [106.47, 36.58], [106.44, 36.62], [106.49, 36.63], [106.49, 36.69], [106.53, 36.69], [106.52, 36.71], [106.52, 36.71], [106.51, 36.72], [106.59, 36.75], [106.64, 36.72], [106.63, 36.75], [106.66, 36.82], [106.64, 36.87], [106.64, 36.87], [106.63, 36.89], [106.61, 36.88], [106.61, 36.88], [106.6, 36.92], [106.55, 36.94], [106.54, 36.98], [106.6, 36.94], [106.59, 36.97], [106.64, 36.96], [106.65, 37], [106.67, 37.02], [106.65, 37.06], [106.61, 37.13], [106.62, 37.14], [106.67, 37.11], [106.69, 37.13], [106.73, 37.12], [106.75, 37.1], [106.77, 37.12], [106.78, 37.16], [106.82, 37.14], [106.89, 37.1], [106.91, 37.11], [106.91, 37.15], [107, 37.11], [107.03, 37.11], [107.03, 37.14], [107.1, 37.12], [107.13, 37.13], [107.18, 37.14], [107.23, 37.1], [107.27, 37.1]]], [[[106.05, 35.49], [105.9, 35.45], [105.89, 35.41], [106, 35.44], [106.03, 35.47], [106.05, 35.45], [106.05, 35.49]]], [[[106.07, 35.45], [106.07, 35.46], [106.07, 35.45], [106.07, 35.45], [106.07, 35.45]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `新疆维吾尔自治区`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[96.39, 42.73], [96.36, 42.9], [95.92, 43.23], [95.88, 43.28], [95.86, 43.42], [95.74, 43.6], [95.71, 43.67], [95.65, 43.79], [95.62, 43.86], [95.53, 44.01], [95.43, 44.01], [95.38, 44.03], [95.33, 44.03], [95.35, 44.09], [95.36, 44.17], [95.38, 44.23], [95.41, 44.25], [95.43, 44.28], [95.41, 44.3], [95.24, 44.28], [95.13, 44.27], [95, 44.25], [94.95, 44.29], [94.83, 44.32], [94.77, 44.34], [94.72, 44.34], [94.67, 44.4], [94.61, 44.45], [94.56, 44.46], [94.47, 44.51], [94.39, 44.52], [94.36, 44.52], [94.33, 44.58], [94.28, 44.6], [94.23, 44.65], [94.22, 44.67], [94.15, 44.68], [94.07, 44.73], [93.72, 44.87], [93.72, 44.89], [93.61, 44.93], [93.51, 44.97], [93.43, 44.96], [93.38, 44.99], [93.31, 45], [93.31, 44.98], [93.25, 44.99], [93.17, 45.02], [93.1, 45.01], [93.06, 45.02], [93, 45.01], [92.93, 45.02], [92.92, 45.04], [92.88, 45.05], [92.85, 45.04], [92.78, 45.05], [92.68, 45.03], [92.55, 45.02], [92.5, 45], [92.41, 45.02], [92.35, 45.01], [92.32, 45.03], [92.24, 45.02], [92.1, 45.08], [92.06, 45.09], [91.89, 45.08], [91.8, 45.08], [91.69, 45.07], [91.56, 45.08], [91.5, 45.1], [91.45, 45.16], [91.43, 45.16], [91.38, 45.11], [91.34, 45.13], [91.24, 45.14], [91.23, 45.15], [91.2, 45.16], [91.17, 45.2], [91.13, 45.22], [91.05, 45.21], [91.01, 45.22], [90.96, 45.2], [90.88, 45.19], [90.87, 45.21], [90.9, 45.25], [90.88, 45.28], [90.83, 45.3], [90.8, 45.29], [90.81, 45.33], [90.77, 45.41], [90.77, 45.43], [90.72, 45.46], [90.67, 45.49], [90.68, 45.58], [90.71, 45.73], [90.8, 45.83], [90.89, 45.92], [91.03, 46.02], [91.01, 46.07], [91.02, 46.12], [90.98, 46.16], [90.95, 46.22], [90.96, 46.23], [90.9, 46.31], [90.98, 46.37], [91, 46.42], [91.03, 46.44], [91.04, 46.5], [91.06, 46.52], [91.08, 46.56], [91.07, 46.58], [91.02, 46.58], [91.04, 46.67], [91.05, 46.72], [91.02, 46.77], [90.99, 46.77], [90.99, 46.79], [90.94, 46.83], [90.96, 46.88], [90.93, 46.89], [90.92, 46.94], [90.9, 46.96], [90.83, 47], [90.77, 46.99], [90.69, 47.08], [90.65, 47.11], [90.58, 47.2], [90.56, 47.21], [90.52, 47.28], [90.49, 47.32], [90.53, 47.38], [90.51, 47.4], [90.47, 47.4], [90.46, 47.44], [90.47, 47.46], [90.47, 47.5], [90.4, 47.55], [90.38, 47.6], [90.35, 47.64], [90.38, 47.64], [90.33, 47.68], [90.22, 47.71], [90.18, 47.73], [90.14, 47.72], [90.08, 47.78], [90.07, 47.82], [90.09, 47.87], [90.07, 47.88], [90.04, 47.87], [89.96, 47.89], [89.96, 47.84], [89.87, 47.83], [89.76, 47.84], [89.74, 47.9], [89.65, 47.91], [89.65, 47.95], [89.6, 47.97], [89.6, 48.02], [89.57, 48.04], [89.5, 48.03], [89.38, 48.05], [89.36, 48.03], [89.31, 48.02], [89.28, 47.99], [89.23, 47.98], [89.16, 48], [89.08, 47.99], [89.04, 48.01], [89.03, 48.05], [88.95, 48.09], [88.94, 48.12], [88.82, 48.11], [88.8, 48.13], [88.72, 48.16], [88.7, 48.18], [88.67, 48.17], [88.64, 48.18], [88.6, 48.22], [88.59, 48.26], [88.58, 48.28], [88.61, 48.34], [88.57, 48.35], [88.57, 48.37], [88.54, 48.37], [88.52, 48.4], [88.5, 48.41], [88.46, 48.39], [88.44, 48.39], [88.36, 48.43], [88.36, 48.46], [88.32, 48.48], [88.23, 48.5], [88.2, 48.49], [88.15, 48.53], [88.13, 48.52], [88.11, 48.55], [88.04, 48.55], [87.97, 48.58], [87.96, 48.6], [88.01, 48.62], [88.03, 48.65], [88.09, 48.7], [88.09, 48.72], [88.06, 48.71], [88.03, 48.75], [87.96, 48.77], [87.94, 48.76], [87.87, 48.8], [87.83, 48.8], [87.8, 48.82], [87.83, 48.83], [87.79, 48.85], [87.78, 48.87], [87.74, 48.88], [87.76, 48.93], [87.79, 48.93], [87.81, 48.95], [87.88, 48.95], [87.87, 48.96], [87.91, 48.98], [87.88, 48.99], [87.88, 49.02], [87.84, 49.05], [87.86, 49.07], [87.84, 49.09], [87.87, 49.11], [87.85, 49.15], [87.82, 49.15], [87.82, 49.17], [87.79, 49.18], [87.76, 49.17], [87.7, 49.18], [87.68, 49.16], [87.6, 49.15], [87.56, 49.14], [87.52, 49.15], [87.5, 49.13], [87.51, 49.1], [87.44, 49.08], [87.39, 49.1], [87.3, 49.11], [87.24, 49.11], [87.21, 49.14], [87.11, 49.16], [87.09, 49.13], [87, 49.14], [86.95, 49.13], [86.89, 49.13], [86.85, 49.11], [86.85, 49.07], [86.84, 49.05], [86.77, 49.03], [86.73, 48.99], [86.73, 48.96], [86.76, 48.89], [86.78, 48.89], [86.82, 48.85], [86.82, 48.83], [86.77, 48.81], [86.75, 48.78], [86.78, 48.73], [86.77, 48.72], [86.7, 48.67], [86.69, 48.64], [86.64, 48.63], [86.64, 48.61], [86.59, 48.58], [86.58, 48.54], [86.42, 48.48], [86.38, 48.49], [86.31, 48.49], [86.27, 48.45], [86.23, 48.43], [86.05, 48.44], [85.92, 48.44], [85.79, 48.42], [85.76, 48.4], [85.7, 48.34], [85.7, 48.3], [85.68, 48.27], [85.63, 48.23], [85.62, 48.2], [85.59, 48.19], [85.58, 48.16], [85.55, 48.13], [85.55, 48.08], [85.53, 48.05], [85.55, 48.01], [85.62, 47.55], [85.61, 47.5], [85.69, 47.43], [85.7, 47.38], [85.68, 47.32], [85.7, 47.29], [85.68, 47.25], [85.68, 47.22], [85.64, 47.18], [85.58, 47.14], [85.55, 47.1], [85.55, 47.06], [85.44, 47.06], [85.36, 47.05], [85.33, 47.04], [85.28, 47.07], [85.21, 47.04], [85.18, 47], [85.1, 46.97], [85.08, 46.94], [84.99, 46.92], [84.98, 46.88], [84.96, 46.86], [84.93, 46.86], [84.87, 46.93], [84.85, 46.96], [84.78, 46.98], [84.75, 47.01], [84.7, 47.01], [84.67, 47], [84.56, 46.99], [84.51, 46.97], [84.43, 47.01], [84.37, 46.99], [84.34, 47.01], [84.29, 46.99], [84.2, 47], [84.15, 46.98], [84.09, 46.97], [84.04, 46.97], [84, 46.99], [83.95, 46.99], [83.93, 46.97], [83.89, 46.98], [83.77, 47.03], [83.7, 47.02], [83.7, 47.03], [83.58, 47.06], [83.57, 47.08], [83.54, 47.08], [83.46, 47.13], [83.42, 47.12], [83.37, 47.18], [83.32, 47.17], [83.31, 47.18], [83.26, 47.17], [83.22, 47.19], [83.21, 47.21], [83.17, 47.22], [83.15, 47.24], [83.11, 47.22], [83.03, 47.22], [83.03, 47.17], [82.99, 47.07], [82.94, 47.01], [82.92, 46.93], [82.88, 46.82], [82.88, 46.8], [82.83, 46.77], [82.79, 46.68], [82.77, 46.6], [82.73, 46.49], [82.61, 46.29], [82.52, 46.15], [82.46, 45.98], [82.4, 45.97], [82.34, 45.94], [82.34, 45.88], [82.35, 45.82], [82.34, 45.77], [82.29, 45.72], [82.29, 45.66], [82.27, 45.62], [82.28, 45.54], [82.45, 45.46], [82.55, 45.43], [82.6, 45.35], [82.59, 45.22], [82.56, 45.2], [82.49, 45.18], [82.34, 45.22], [82.29, 45.25], [82.21, 45.24], [82.11, 45.21], [82.09, 45.22], [82.1, 45.25], [82.05, 45.26], [81.99, 45.24], [81.92, 45.23], [81.88, 45.28], [81.83, 45.32], [81.79, 45.38], [81.68, 45.35], [81.65, 45.36], [81.58, 45.34], [81.58, 45.31], [81.54, 45.3], [81.53, 45.29], [81.46, 45.26], [81.44, 45.28], [81.4, 45.28], [81.38, 45.26], [81.33, 45.26], [81.28, 45.24], [81.24, 45.25], [81.18, 45.23], [81.17, 45.21], [81.11, 45.22], [81.08, 45.18], [81.02, 45.16], [80.97, 45.17], [80.94, 45.16], [80.9, 45.13], [80.86, 45.13], [80.82, 45.15], [80.73, 45.16], [80.69, 45.13], [80.6, 45.11], [80.52, 45.11], [80.49, 45.13], [80.45, 45.1], [80.44, 45.08], [80.4, 45.05], [80.36, 45.04], [80.33, 45.07], [80.29, 45.07], [80.24, 45.03], [80.2, 45.03], [80.14, 45.06], [80.14, 45.04], [80.11, 45.05], [80.06, 45.03], [80.06, 45.01], [79.98, 44.96], [79.95, 44.96], [79.94, 44.94], [79.89, 44.91], [79.97, 44.88], [79.95, 44.85], [79.99, 44.83], [80, 44.79], [80.09, 44.82], [80.12, 44.82], [80.17, 44.84], [80.19, 44.83], [80.18, 44.8], [80.2, 44.76], [80.24, 44.72], [80.31, 44.7], [80.4, 44.63], [80.41, 44.61], [80.35, 44.48], [80.38, 44.4], [80.4, 44.31], [80.41, 44.26], [80.4, 44.2], [80.41, 44.15], [80.39, 44.13], [80.45, 44.08], [80.46, 44.05], [80.46, 43.98], [80.49, 43.96], [80.48, 43.94], [80.51, 43.91], [80.52, 43.82], [80.76, 43.49], [80.76, 43.45], [80.75, 43.44], [80.74, 43.39], [80.69, 43.33], [80.69, 43.32], [80.78, 43.31], [80.77, 43.27], [80.79, 43.24], [80.79, 43.2], [80.8, 43.18], [80.79, 43.14], [80.75, 43.15], [80.73, 43.13], [80.71, 43.14], [80.65, 43.15], [80.59, 43.13], [80.56, 43.1], [80.48, 43.07], [80.42, 43.06], [80.38, 43.03], [80.4, 43], [80.49, 42.95], [80.59, 42.92], [80.6, 42.89], [80.5, 42.88], [80.45, 42.86], [80.41, 42.83], [80.34, 42.83], [80.28, 42.84], [80.26, 42.83], [80.26, 42.79], [80.23, 42.71], [80.23, 42.69], [80.18, 42.67], [80.16, 42.63], [80.18, 42.59], [80.22, 42.53], [80.27, 42.5], [80.23, 42.49], [80.21, 42.43], [80.24, 42.39], [80.23, 42.36], [80.28, 42.32], [80.27, 42.28], [80.29, 42.26], [80.29, 42.23], [80.23, 42.21], [80.17, 42.2], [80.16, 42.15], [80.14, 42.15], [80.17, 42.1], [80.19, 42.08], [80.14, 42.03], [80.09, 42.05], [79.92, 42.04], [79.85, 42.02], [79.85, 41.98], [79.82, 41.96], [79.78, 41.89], [79.72, 41.9], [79.64, 41.88], [79.62, 41.86], [79.55, 41.83], [79.5, 41.84], [79.46, 41.85], [79.42, 41.84], [79.36, 41.8], [79.33, 41.81], [79.28, 41.78], [79.27, 41.77], [79.22, 41.73], [79.14, 41.72], [79.11, 41.7], [79.04, 41.68], [79.02, 41.66], [78.99, 41.66], [78.96, 41.65], [78.89, 41.6], [78.87, 41.59], [78.83, 41.56], [78.74, 41.56], [78.7, 41.54], [78.71, 41.52], [78.68, 41.5], [78.65, 41.47], [78.58, 41.48], [78.53, 41.44], [78.45, 41.41], [78.39, 41.41], [78.39, 41.39], [78.34, 41.4], [78.32, 41.38], [78.24, 41.4], [78.16, 41.38], [78.15, 41.37], [78.17, 41.34], [78.14, 41.28], [78.13, 41.23], [78.09, 41.22], [77.97, 41.17], [77.91, 41.19], [77.84, 41.15], [77.81, 41.13], [77.81, 41.09], [77.83, 41.06], [77.8, 41.05], [77.78, 41.02], [77.74, 41.03], [77.68, 41.01], [77.65, 41.02], [77.6, 41.01], [77.59, 40.99], [77.54, 41.01], [77.48, 41], [77.47, 41.02], [77.42, 41.04], [77.36, 41.04], [77.3, 41], [77.24, 41.03], [77.17, 41.01], [77.11, 41.04], [77.09, 41.06], [77.02, 41.06], [77, 41.07], [76.94, 41.03], [76.89, 41.03], [76.85, 40.98], [76.82, 40.98], [76.76, 40.95], [76.74, 40.91], [76.73, 40.82], [76.69, 40.78], [76.65, 40.76], [76.65, 40.74], [76.68, 40.7], [76.65, 40.65], [76.66, 40.62], [76.61, 40.6], [76.6, 40.58], [76.56, 40.54], [76.54, 40.51], [76.54, 40.46], [76.51, 40.43], [76.47, 40.42], [76.44, 40.39], [76.39, 40.38], [76.38, 40.39], [76.33, 40.34], [76.33, 40.39], [76.28, 40.42], [76.28, 40.44], [76.22, 40.4], [76.18, 40.38], [76.14, 40.39], [76.08, 40.4], [76.05, 40.39], [76.05, 40.36], [76.03, 40.36], [75.99, 40.38], [75.93, 40.34], [75.92, 40.29], [75.89, 40.31], [75.84, 40.31], [75.83, 40.33], [75.79, 40.3], [75.74, 40.3], [75.71, 40.28], [75.69, 40.34], [75.67, 40.36], [75.69, 40.42], [75.72, 40.44], [75.73, 40.47], [75.65, 40.52], [75.63, 40.55], [75.63, 40.61], [75.64, 40.62], [75.6, 40.66], [75.55, 40.65], [75.47, 40.6], [75.43, 40.56], [75.36, 40.54], [75.29, 40.48], [75.27, 40.48], [75.24, 40.45], [75.21, 40.45], [75.14, 40.46], [75.1, 40.44], [75.05, 40.45], [75.02, 40.47], [75, 40.46], [74.96, 40.46], [74.89, 40.51], [74.84, 40.52], [74.82, 40.51], [74.81, 40.46], [74.8, 40.44], [74.91, 40.34], [74.86, 40.33], [74.82, 40.34], [74.7, 40.35], [74.7, 40.31], [74.67, 40.28], [74.62, 40.28], [74.58, 40.26], [74.53, 40.21], [74.49, 40.18], [74.43, 40.13], [74.36, 40.09], [74.32, 40.11], [74.28, 40.1], [74.26, 40.13], [74.13, 40.1], [74.11, 40.09], [74.02, 40.09], [74.01, 40.05], [73.94, 40.02], [73.98, 40], [73.91, 39.93], [73.91, 39.87], [73.85, 39.83], [73.84, 39.76], [73.91, 39.74], [73.92, 39.72], [73.95, 39.6], [73.92, 39.59], [73.91, 39.56], [73.88, 39.54], [73.89, 39.53], [73.87, 39.48], [73.84, 39.47], [73.75, 39.46], [73.65, 39.47], [73.61, 39.47], [73.59, 39.41], [73.5, 39.38], [73.55, 39.35], [73.55, 39.3], [73.54, 39.27], [73.56, 39.27], [73.58, 39.24], [73.62, 39.24], [73.64, 39.22], [73.66, 39.17], [73.69, 39.15], [73.72, 39.11], [73.72, 39.07], [73.74, 39.03], [73.78, 39.03], [73.82, 39.04], [73.84, 39.01], [73.85, 38.96], [73.83, 38.92], [73.77, 38.94], [73.74, 38.93], [73.71, 38.89], [73.7, 38.86], [73.73, 38.84], [73.77, 38.78], [73.76, 38.72], [73.81, 38.63], [73.8, 38.61], [73.85, 38.58], [73.9, 38.58], [73.93, 38.54], [74.01, 38.52], [74.03, 38.54], [74.09, 38.54], [74.07, 38.59], [74.09, 38.61], [74.11, 38.61], [74.15, 38.68], [74.23, 38.66], [74.35, 38.66], [74.42, 38.65], [74.46, 38.63], [74.51, 38.64], [74.55, 38.61], [74.61, 38.59], [74.64, 38.6], [74.72, 38.54], [74.78, 38.54], [74.82, 38.49], [74.86, 38.48], [74.87, 38.4], [74.83, 38.36], [74.79, 38.32], [74.81, 38.29], [74.79, 38.27], [74.82, 38.22], [74.8, 38.17], [74.82, 38.1], [74.88, 38.02], [74.93, 38.02], [74.91, 37.97], [74.92, 37.91], [74.94, 37.88], [74.92, 37.85], [74.99, 37.8], [75.01, 37.77], [74.95, 37.73], [74.92, 37.72], [74.92, 37.68], [74.89, 37.67], [74.94, 37.56], [75, 37.53], [75, 37.51], [75.04, 37.5], [75.08, 37.51], [75.09, 37.49], [75.13, 37.46], [75.15, 37.41], [75.13, 37.39], [75.14, 37.36], [75.13, 37.32], [75.08, 37.32], [75.02, 37.29], [74.93, 37.28], [74.91, 37.23], [74.82, 37.22], [74.8, 37.25], [74.75, 37.28], [74.73, 37.28], [74.67, 37.24], [74.64, 37.26], [74.6, 37.26], [74.58, 37.23], [74.55, 37.25], [74.51, 37.24], [74.48, 37.2], [74.49, 37.16], [74.47, 37.15], [74.5, 37.12], [74.5, 37.07], [74.53, 37.08], [74.57, 37.03], [74.62, 37.04], [74.63, 37.07], [74.71, 37.08], [74.74, 37.03], [74.79, 37.03], [74.81, 37.05], [74.85, 37.06], [74.84, 37.01], [74.87, 36.99], [74.89, 36.94], [74.94, 36.94], [74.93, 36.98], [75.01, 36.99], [75.03, 37.02], [75.06, 37.01], [75.17, 37.01], [75.17, 36.99], [75.24, 36.96], [75.29, 36.97], [75.35, 36.96], [75.41, 36.95], [75.4, 36.9], [75.43, 36.87], [75.43, 36.83], [75.43, 36.78], [75.46, 36.72], [75.5, 36.74], [75.54, 36.73], [75.54, 36.77], [75.59, 36.76], [75.63, 36.77], [75.72, 36.75], [75.81, 36.71], [75.87, 36.67], [75.95, 36.59], [75.92, 36.57], [75.99, 36.51], [76.04, 36.41], [75.99, 36.35], [76, 36.31], [76.06, 36.25], [76.06, 36.23], [76.01, 36.23], [76.02, 36.17], [75.97, 36.16], [75.94, 36.13], [75.95, 36.07], [75.98, 36.03], [76.03, 36.02], [76.04, 36.03], [76.1, 36.02], [76.12, 35.98], [76.17, 35.91], [76.15, 35.84], [76.16, 35.82], [76.22, 35.82], [76.23, 35.84], [76.3, 35.84], [76.37, 35.82], [76.37, 35.86], [76.43, 35.85], [76.47, 35.89], [76.52, 35.88], [76.56, 35.92], [76.6, 35.9], [76.58, 35.87], [76.59, 35.84], [76.57, 35.82], [76.59, 35.77], [76.69, 35.75], [76.77, 35.65], [76.85, 35.67], [76.91, 35.62], [76.97, 35.59], [77, 35.61], [77.07, 35.59], [77.09, 35.57], [77.2, 35.52], [77.31, 35.54], [77.33, 35.53], [77.36, 35.49], [77.4, 35.47], [77.45, 35.46], [77.52, 35.48], [77.58, 35.48], [77.59, 35.46], [77.64, 35.45], [77.66, 35.48], [77.69, 35.45], [77.74, 35.46], [77.76, 35.5], [77.8, 35.49], [77.82, 35.52], [77.86, 35.49], [77.87, 35.5], [77.91, 35.47], [77.92, 35.49], [77.95, 35.48], [78.01, 35.49], [78.03, 35.47], [78.05, 35.49], [78.14, 35.49], [78.11, 35.47], [78.11, 35.44], [78.05, 35.38], [78.01, 35.37], [78.02, 35.32], [78.02, 35.23], [78.06, 35.18], [78.06, 35.11], [78.08, 35.1], [78.12, 35.11], [78.15, 35.07], [78.12, 35.04], [78.16, 34.99], [78.2, 34.97], [78.18, 34.94], [78.21, 34.89], [78.24, 34.88], [78.23, 34.78], [78.21, 34.76], [78.21, 34.72], [78.27, 34.71], [78.27, 34.65], [78.28, 34.62], [78.35, 34.6], [78.4, 34.61], [78.43, 34.59], [78.44, 34.54], [78.49, 34.58], [78.54, 34.57], [78.56, 34.56], [78.56, 34.51], [78.58, 34.51], [78.63, 34.54], [78.71, 34.52], [78.72, 34.5], [78.76, 34.48], [78.74, 34.45], [78.81, 34.43], [78.88, 34.39], [78.9, 34.35], [78.96, 34.39], [78.97, 34.36], [79.04, 34.33], [79.05, 34.35], [79.01, 34.4], [79.04, 34.42], [79.07, 34.41], [79.16, 34.44], [79.18, 34.42], [79.24, 34.42], [79.27, 34.44], [79.33, 34.44], [79.36, 34.43], [79.44, 34.45], [79.5, 34.45], [79.55, 34.48], [79.58, 34.46], [79.68, 34.45], [79.7, 34.48], [79.74, 34.47], [79.8, 34.48], [79.86, 34.53], [79.84, 34.56], [79.89, 34.64], [79.87, 34.67], [79.91, 34.68], [79.9, 34.73], [79.95, 34.82], [79.93, 34.85], [79.96, 34.86], [80, 34.86], [80, 34.9], [80.03, 34.9], [80.04, 34.94], [80.02, 34.97], [80.04, 35.02], [80.03, 35.03], [80.08, 35.08], [80.12, 35.07], [80.23, 35.15], [80.22, 35.18], [80.26, 35.2], [80.36, 35.21], [80.27, 35.3], [80.29, 35.35], [80.32, 35.39], [80.38, 35.39], [80.43, 35.45], [80.44, 35.42], [80.51, 35.39], [80.53, 35.4], [80.57, 35.39], [80.6, 35.41], [80.66, 35.39], [80.69, 35.36], [80.69, 35.34], [80.76, 35.33], [80.84, 35.35], [80.89, 35.32], [80.92, 35.33], [80.96, 35.31], [81.03, 35.31], [81, 35.33], [81.03, 35.34], [81.03, 35.38], [81.05, 35.4], [81.1, 35.41], [81.1, 35.39], [81.14, 35.37], [81.19, 35.37], [81.22, 35.32], [81.27, 35.32], [81.29, 35.35], [81.31, 35.34], [81.36, 35.35], [81.39, 35.34], [81.44, 35.33], [81.45, 35.32], [81.5, 35.28], [81.51, 35.24], [81.69, 35.24], [81.74, 35.26], [81.8, 35.27], [81.85, 35.26], [81.93, 35.27], [81.96, 35.31], [81.99, 35.31], [82.03, 35.32], [82.05, 35.35], [82.03, 35.43], [82.03, 35.45], [82.07, 35.45], [82.09, 35.47], [82.16, 35.5], [82.19, 35.51], [82.23, 35.52], [82.26, 35.55], [82.3, 35.54], [82.33, 35.56], [82.35, 35.61], [82.34, 35.65], [82.39, 35.66], [82.42, 35.71], [82.47, 35.72], [82.5, 35.7], [82.55, 35.71], [82.63, 35.69], [82.65, 35.67], [82.73, 35.64], [82.78, 35.67], [82.8, 35.69], [82.87, 35.69], [82.89, 35.67], [82.97, 35.67], [82.96, 35.64], [82.98, 35.6], [82.97, 35.55], [83, 35.48], [83.07, 35.46], [83.09, 35.43], [83.13, 35.4], [83.18, 35.39], [83.25, 35.42], [83.28, 35.4], [83.33, 35.4], [83.41, 35.38], [83.45, 35.38], [83.5, 35.36], [83.54, 35.36], [83.54, 35.34], [83.6, 35.35], [83.62, 35.34], [83.68, 35.36], [83.79, 35.36], [83.8, 35.35], [83.89, 35.37], [83.91, 35.4], [84.01, 35.42], [84.08, 35.4], [84.1, 35.36], [84.14, 35.38], [84.16, 35.36], [84.2, 35.38], [84.27, 35.4], [84.33, 35.41], [84.42, 35.47], [84.45, 35.47], [84.48, 35.52], [84.45, 35.55], [84.51, 35.56], [84.57, 35.59], [84.63, 35.6], [84.7, 35.62], [84.73, 35.61], [84.8, 35.65], [84.92, 35.7], [84.97, 35.71], [84.99, 35.74], [85.05, 35.75], [85.15, 35.74], [85.27, 35.79], [85.34, 35.75], [85.37, 35.7], [85.52, 35.68], [85.57, 35.64], [85.61, 35.65], [85.65, 35.73], [85.69, 35.75], [85.81, 35.78], [85.84, 35.77], [85.9, 35.78], [85.95, 35.78], [86.04, 35.85], [86.05, 35.84], [86.09, 35.88], [86.09, 35.91], [86.13, 35.94], [86.15, 36], [86.17, 36.01], [86.2, 36.05], [86.18, 36.06], [86.19, 36.13], [86.25, 36.14], [86.28, 36.17], [86.36, 36.17], [86.39, 36.21], [86.45, 36.22], [86.52, 36.21], [86.53, 36.23], [86.6, 36.22], [86.7, 36.24], [86.75, 36.29], [86.84, 36.29], [86.86, 36.3], [86.89, 36.26], [86.93, 36.27], [86.94, 36.28], [87, 36.31], [87.05, 36.3], [87.09, 36.31], [87.15, 36.3], [87.16, 36.33], [87.19, 36.35], [87.29, 36.36], [87.35, 36.39], [87.36, 36.42], [87.39, 36.41], [87.43, 36.43], [87.46, 36.41], [87.47, 36.35], [87.57, 36.34], [87.62, 36.36], [87.73, 36.38], [87.77, 36.37], [87.83, 36.39], [87.84, 36.38], [87.92, 36.39], [87.96, 36.41], [87.98, 36.44], [88.01, 36.43], [88.09, 36.44], [88.13, 36.43], [88.18, 36.45], [88.22, 36.45], [88.24, 36.47], [88.28, 36.47], [88.37, 36.46], [88.36, 36.48], [88.41, 36.47], [88.47, 36.48], [88.5, 36.45], [88.57, 36.46], [88.62, 36.43], [88.62, 36.39], [88.69, 36.37], [88.77, 36.29], [88.78, 36.29], [88.8, 36.34], [88.84, 36.35], [88.87, 36.35], [88.93, 36.36], [88.96, 36.32], [89.01, 36.32], [89.05, 36.29], [89.1, 36.28], [89.13, 36.25], [89.2, 36.26], [89.23, 36.3], [89.29, 36.23], [89.34, 36.24], [89.38, 36.23], [89.49, 36.15], [89.59, 36.13], [89.61, 36.11], [89.71, 36.09], [89.77, 36.07], [89.82, 36.08], [89.91, 36.08], [89.94, 36.07], [89.94, 36.14], [90, 36.17], [90.02, 36.21], [90.03, 36.26], [90, 36.28], [90.04, 36.28], [90.06, 36.26], [90.15, 36.24], [90.13, 36.21], [90.2, 36.19], [90.24, 36.16], [90.33, 36.16], [90.42, 36.13], [90.48, 36.13], [90.53, 36.15], [90.61, 36.13], [90.66, 36.13], [90.78, 36.09], [90.82, 36.04], [90.85, 36.02], [90.92, 36.03], [90.98, 36.11], [91.08, 36.09], [91.12, 36.12], [91.09, 36.16], [91.1, 36.22], [91.05, 36.24], [91.07, 36.3], [91.03, 36.32], [91.05, 36.43], [91.03, 36.44], [91.04, 36.47], [91.04, 36.53], [91.01, 36.54], [90.91, 36.56], [90.83, 36.56], [90.81, 36.59], [90.74, 36.59], [90.72, 36.62], [90.73, 36.66], [90.71, 36.66], [90.72, 36.71], [90.75, 36.72], [90.73, 36.76], [90.73, 36.83], [90.76, 36.83], [90.85, 36.92], [90.92, 36.92], [90.98, 36.91], [91.04, 36.93], [91.05, 36.97], [91.13, 36.98], [91.13, 37.01], [91.18, 37.03], [91.22, 37.01], [91.3, 37.01], [91.29, 37.04], [91.3, 37.08], [91.29, 37.11], [91.28, 37.16], [91.19, 37.21], [91.19, 37.27], [91.13, 37.32], [91.14, 37.36], [91.11, 37.39], [91.1, 37.45], [91.07, 37.48], [91.02, 37.49], [90.96, 37.48], [90.91, 37.52], [90.87, 37.53], [90.88, 37.58], [90.85, 37.6], [90.82, 37.61], [90.78, 37.65], [90.64, 37.7], [90.59, 37.7], [90.58, 37.72], [90.52, 37.73], [90.52, 38.21], [90.53, 38.32], [90.4, 38.31], [90.36, 38.3], [90.35, 38.23], [90.28, 38.24], [90.14, 38.34], [90.18, 38.4], [90.13, 38.4], [90.11, 38.42], [90.11, 38.48], [90.13, 38.49], [90.25, 38.49], [90.32, 38.5], [90.35, 38.48], [90.43, 38.49], [90.47, 38.52], [90.46, 38.56], [90.53, 38.56], [90.56, 38.59], [90.61, 38.59], [90.61, 38.61], [90.65, 38.64], [90.62, 38.66], [90.66, 38.67], [90.72, 38.66], [90.9, 38.68], [90.97, 38.7], [90.99, 38.7], [91.19, 38.73], [91.24, 38.75], [91.3, 38.75], [91.45, 38.81], [91.5, 38.82], [91.68, 38.85], [91.69, 38.87], [91.81, 38.87], [91.88, 38.88], [91.88, 38.9], [91.97, 38.93], [92.11, 38.96], [92.17, 38.96], [92.2, 38.98], [92.26, 39], [92.38, 39], [92.42, 39.01], [92.41, 39.04], [92.37, 39.06], [92.37, 39.1], [92.34, 39.15], [92.34, 39.24], [92.38, 39.26], [92.53, 39.37], [92.64, 39.51], [92.69, 39.66], [92.75, 39.87], [92.8, 40.15], [92.91, 40.31], [92.92, 40.39], [92.93, 40.57], [93.51, 40.65], [93.76, 40.66], [93.82, 40.79], [93.81, 40.88], [93.91, 40.98], [94.01, 41.11], [94.18, 41.27], [94.53, 41.51], [94.75, 41.54], [94.81, 41.62], [94.86, 41.67], [94.97, 41.72], [95.01, 41.73], [95.11, 41.77], [95.14, 41.77], [95.16, 41.74], [95.2, 41.72], [95.19, 41.69], [95.25, 41.61], [95.3, 41.57], [95.34, 41.64], [95.39, 41.69], [95.45, 41.72], [95.57, 41.8], [95.66, 41.83], [95.76, 41.84], [95.8, 41.85], [95.86, 41.85], [96, 41.91], [96.05, 41.94], [96.12, 41.99], [96.14, 42.02], [96.14, 42.05], [96.08, 42.15], [96.18, 42.22], [96.04, 42.33], [96.04, 42.35], [96.07, 42.41], [95.98, 42.44], [96.02, 42.48], [96.02, 42.54], [96.07, 42.57], [96.1, 42.6], [96.17, 42.62], [96.39, 42.73]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `台湾省`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[120.44, 22.44], [120.52, 22.41], [120.57, 22.36], [120.64, 22.24], [120.66, 22.15], [120.66, 22.07], [120.65, 22.03], [120.67, 21.98], [120.7, 21.93], [120.74, 21.92], [120.78, 21.92], [120.85, 21.88], [120.87, 21.9], [120.87, 21.98], [120.91, 22.03], [120.91, 22.09], [120.9, 22.13], [120.91, 22.3], [120.98, 22.53], [121.01, 22.58], [121.03, 22.65], [121.08, 22.67], [121.17, 22.72], [121.21, 22.77], [121.24, 22.84], [121.28, 22.88], [121.32, 22.95], [121.35, 23.01], [121.37, 23.08], [121.41, 23.1], [121.43, 23.14], [121.42, 23.2], [121.44, 23.27], [121.48, 23.32], [121.5, 23.42], [121.52, 23.48], [121.52, 23.54], [121.59, 23.76], [121.62, 23.92], [121.66, 24.01], [121.64, 24.06], [121.64, 24.1], [121.68, 24.13], [121.69, 24.17], [121.81, 24.34], [121.83, 24.42], [121.87, 24.48], [121.89, 24.53], [121.89, 24.62], [121.86, 24.67], [121.84, 24.73], [121.84, 24.84], [121.93, 24.94], [122.01, 25], [121.98, 25.03], [121.95, 25.03], [121.92, 25.14], [121.84, 25.14], [121.78, 25.16], [121.75, 25.16], [121.71, 25.19], [121.7, 25.23], [121.66, 25.24], [121.62, 25.29], [121.59, 25.31], [121.54, 25.31], [121.44, 25.27], [121.41, 25.24], [121.37, 25.16], [121.32, 25.14], [121.21, 25.13], [121.13, 25.08], [121.1, 25.08], [121.02, 25.04], [121.01, 24.99], [120.96, 24.94], [120.91, 24.86], [120.89, 24.77], [120.82, 24.69], [120.76, 24.66], [120.69, 24.6], [120.64, 24.49], [120.59, 24.43], [120.55, 24.37], [120.52, 24.31], [120.47, 24.24], [120.45, 24.18], [120.39, 24.12], [120.32, 23.98], [120.28, 23.93], [120.25, 23.84], [120.18, 23.81], [120.1, 23.7], [120.1, 23.59], [120.12, 23.5], [120.11, 23.34], [120.08, 23.29], [120.02, 23.07], [120.03, 23.05], [120.13, 23], [120.15, 22.9], [120.2, 22.72], [120.27, 22.56], [120.3, 22.53], [120.44, 22.44]]], [[[124.54, 25.9], [124.58, 25.91], [124.57, 25.94], [124.54, 25.9]]], [[[123.45, 25.73], [123.47, 25.71], [123.51, 25.72], [123.51, 25.76], [123.48, 25.77], [123.45, 25.75], [123.45, 25.73]]], [[[119.65, 23.55], [119.69, 23.55], [119.68, 23.6], [119.61, 23.6], [119.6, 23.58], [119.57, 23.58], [119.56, 23.53], [119.58, 23.5], [119.61, 23.5], [119.65, 23.55]]], [[[123.67, 25.91], [123.71, 25.92], [123.69, 25.94], [123.67, 25.91]]], [[[119.51, 23.63], [119.51, 23.58], [119.47, 23.56], [119.52, 23.56], [119.53, 23.62], [119.51, 23.63]]], [[[119.5, 23.39], [119.5, 23.35], [119.52, 23.35], [119.5, 23.39]]], [[[119.56, 23.67], [119.61, 23.62], [119.62, 23.66], [119.59, 23.68], [119.56, 23.67]]], [[[122.07, 25.62], [122.09, 25.61], [122.09, 25.64], [122.07, 25.62]]], [[[121.47, 22.68], [121.47, 22.64], [121.51, 22.63], [121.51, 22.68], [121.47, 22.68]]], [[[121.51, 22.09], [121.51, 22.05], [121.53, 22.02], [121.59, 22], [121.6, 22.02], [121.58, 22.04], [121.58, 22.08], [121.51, 22.09]]], [[[122.1, 25.5], [122.11, 25.47], [122.12, 25.5], [122.1, 25.5]]], [[[119.42, 23.22], [119.44, 23.19], [119.45, 23.22], [119.42, 23.22]]], [[[120.36, 22.33], [120.4, 22.34], [120.38, 22.36], [120.36, 22.33]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `香港特别行政区`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[114.03, 22.5], [114, 22.49], [113.98, 22.46], [113.92, 22.42], [113.92, 22.37], [113.95, 22.36], [113.96, 22.36], [113.98, 22.37], [114.03, 22.35], [113.96, 22.3], [113.97, 22.32], [113.9, 22.31], [113.89, 22.27], [113.84, 22.23], [113.85, 22.19], [113.9, 22.22], [113.94, 22.21], [113.98, 22.23], [114, 22.21], [114.03, 22.23], [114, 22.24], [114.03, 22.26], [114.03, 22.3], [114.07, 22.33], [114.12, 22.32], [114.15, 22.3], [114.12, 22.27], [114.16, 22.23], [114.2, 22.23], [114.2, 22.21], [114.27, 22.2], [114.25, 22.27], [114.26, 22.29], [114.28, 22.26], [114.31, 22.26], [114.32, 22.3], [114.32, 22.3], [114.28, 22.33], [114.28, 22.39], [114.32, 22.39], [114.32, 22.39], [114.32, 22.39], [114.32, 22.38], [114.36, 22.34], [114.39, 22.36], [114.39, 22.41], [114.41, 22.43], [114.41, 22.43], [114.38, 22.44], [114.33, 22.48], [114.28, 22.44], [114.22, 22.43], [114.21, 22.45], [114.23, 22.47], [114.25, 22.45], [114.34, 22.5], [114.31, 22.5], [114.29, 22.52], [114.26, 22.54], [114.26, 22.54], [114.26, 22.55], [114.23, 22.53], [114.23, 22.54], [114.22, 22.55], [114.17, 22.56], [114.16, 22.54], [114.1, 22.53], [114.08, 22.51], [114.03, 22.5]]], [[[114.14, 22.21], [114.12, 22.24], [114.12, 22.18], [114.15, 22.18], [114.17, 22.21], [114.14, 22.21]]], [[[114.31, 22.37], [114.31, 22.34], [114.33, 22.35], [114.31, 22.37], [114.31, 22.37]]], [[[114.32, 22.38], [114.32, 22.38], [114.32, 22.39], [114.32, 22.39], [114.32, 22.39], [114.32, 22.38], [114.32, 22.38], [114.32, 22.38]]], [[[114.31, 22.37], [114.31, 22.37], [114.31, 22.37], [114.31, 22.37]]], [[[114.32, 22.3], [114.32, 22.3], [114.32, 22.3], [114.32, 22.3], [114.32, 22.3]]], [[[114.32, 22.38], [114.32, 22.38], [114.32, 22.38], [114.32, 22.38]]], [[[114.37, 22.32], [114.37, 22.32], [114.37, 22.32], [114.37, 22.32]]], [[[114.32, 22.3], [114.32, 22.3], [114.32, 22.3], [114.32, 22.3]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `澳门特别行政区`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[113.55, 22.11], [113.6, 22.13], [113.58, 22.19], [113.56, 22.21], [113.54, 22.21], [113.53, 22.17], [113.55, 22.14], [113.55, 22.11]]], [[[113.59, 22.2], [113.58, 22.2], [113.58, 22.19], [113.59, 22.2]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: ``
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[122.52, 23.46], [122.8, 24.57], [122.8, 24.58], [122.8, 24.58], [122.8, 24.58], [122.79, 24.58], [122.79, 24.59], [122.79, 24.59], [122.79, 24.59], [122.78, 24.58], [122.78, 24.58], [122.78, 24.58], [122.5, 23.47], [122.5, 23.46], [122.5, 23.46], [122.5, 23.46], [122.5, 23.45], [122.51, 23.45], [122.51, 23.45], [122.51, 23.45], [122.52, 23.46], [122.52, 23.46], [122.52, 23.46]]], [[[121.17, 20.81], [121.91, 21.69], [121.91, 21.69], [121.91, 21.69], [121.91, 21.7], [121.91, 21.7], [121.91, 21.7], [121.91, 21.7], [121.9, 21.7], [121.9, 21.7], [121.9, 21.7], [121.89, 21.7], [121.16, 20.82], [121.16, 20.82], [121.15, 20.81], [121.15, 20.81], [121.16, 20.81], [121.16, 20.8], [121.16, 20.8], [121.16, 20.8], [121.17, 20.8], [121.17, 20.8], [121.17, 20.81]]], [[[119.47, 18.01], [120.03, 19.02], [120.03, 19.03], [120.03, 19.03], [120.03, 19.03], [120.02, 19.04], [120.02, 19.04], [120.02, 19.04], [120.02, 19.04], [120.01, 19.04], [120.01, 19.04], [120.01, 19.03], [119.46, 18.02], [119.46, 18.01], [119.45, 18.01], [119.46, 18.01], [119.46, 18], [119.46, 18], [119.46, 18], [119.47, 18], [119.47, 18], [119.47, 18], [119.47, 18.01]]], [[[119.07, 15.04], [119.07, 16.04], [119.07, 16.05], [119.07, 16.05], [119.07, 16.05], [119.07, 16.05], [119.06, 16.05], [119.06, 16.05], [119.06, 16.05], [119.05, 16.05], [119.05, 16.05], [119.05, 16.04], [119.05, 15.04], [119.05, 15.01], [119.05, 15], [119.05, 15], [119.06, 15], [119.06, 15], [119.06, 15], [119.07, 15], [119.07, 15], [119.07, 15], [119.07, 15], [119.07, 15.01], [119.07, 15.04], [119.07, 15.04]]], [[[118.69, 11.19], [118.53, 10.92], [118.52, 10.91], [118.52, 10.91], [118.52, 10.91], [118.53, 10.9], [118.53, 10.9], [118.53, 10.9], [118.53, 10.9], [118.54, 10.9], [118.54, 10.9], [118.54, 10.91], [118.7, 11.18], [118.7, 11.18], [118.87, 11.61], [118.87, 11.61], [118.99, 11.99], [118.99, 11.99], [118.99, 11.99], [118.99, 11.99], [118.99, 12], [118.98, 12], [118.98, 12], [118.98, 12], [118.97, 12], [118.97, 11.99], [118.97, 11.99], [118.86, 11.61], [118.69, 11.19]]], [[[115.54, 7.15], [116.25, 7.98], [116.25, 7.98], [116.25, 7.98], [116.25, 7.99], [116.25, 7.99], [116.25, 7.99], [116.25, 7.99], [116.24, 8], [116.24, 8], [116.24, 7.99], [116.24, 7.99], [115.53, 7.16], [115.53, 7.16], [115.53, 7.15], [115.53, 7.15], [115.53, 7.15], [115.53, 7.15], [115.53, 7.14], [115.54, 7.14], [115.54, 7.14], [115.54, 7.14], [115.54, 7.15]]], [[[112.31, 3.53], [111.79, 3.42], [111.78, 3.42], [111.78, 3.41], [111.78, 3.41], [111.78, 3.41], [111.78, 3.4], [111.78, 3.4], [111.78, 3.4], [111.79, 3.4], [111.79, 3.4], [111.79, 3.4], [112.31, 3.52], [112.31, 3.52], [112.52, 3.58], [112.52, 3.58], [112.85, 3.73], [112.85, 3.73], [112.86, 3.74], [112.86, 3.74], [112.86, 3.74], [112.86, 3.75], [112.86, 3.75], [112.85, 3.75], [112.85, 3.75], [112.85, 3.75], [112.84, 3.75], [112.52, 3.6], [112.31, 3.53]]], [[[108.26, 6.09], [108.29, 6.01], [108.29, 6.01], [108.29, 6.01], [108.3, 6.01], [108.3, 6.01], [108.3, 6.01], [108.31, 6.01], [108.31, 6.01], [108.31, 6.01], [108.31, 6.02], [108.31, 6.02], [108.28, 6.1], [108.26, 6.23], [108.22, 6.54], [108.22, 6.95], [108.24, 7.07], [108.24, 7.08], [108.24, 7.08], [108.24, 7.08], [108.24, 7.08], [108.24, 7.09], [108.23, 7.09], [108.23, 7.09], [108.23, 7.08], [108.23, 7.08], [108.22, 7.08], [108.2, 6.95], [108.2, 6.95], [108.2, 6.54], [108.2, 6.54], [108.24, 6.22], [108.24, 6.22], [108.26, 6.09], [108.26, 6.09]]], [[[110.13, 11.37], [110.06, 11.25], [110.05, 11.25], [110.05, 11.25], [110.05, 11.24], [110.06, 11.24], [110.06, 11.24], [110.06, 11.24], [110.06, 11.24], [110.07, 11.24], [110.07, 11.24], [110.07, 11.24], [110.15, 11.36], [110.15, 11.36], [110.21, 11.48], [110.21, 11.48], [110.26, 11.6], [110.26, 11.6], [110.3, 11.78], [110.3, 11.78], [110.33, 11.95], [110.33, 11.95], [110.33, 12.14], [110.33, 12.14], [110.33, 12.24], [110.33, 12.24], [110.33, 12.25], [110.33, 12.25], [110.33, 12.25], [110.32, 12.25], [110.32, 12.25], [110.32, 12.25], [110.31, 12.25], [110.31, 12.24], [110.31, 12.24], [110.31, 12.14], [110.31, 11.95], [110.28, 11.79], [110.24, 11.61], [110.19, 11.49], [110.13, 11.37]]], [[[109.83, 15.23], [109.85, 15.15], [109.85, 15.15], [109.85, 15.15], [109.85, 15.15], [109.85, 15.15], [109.86, 15.15], [109.86, 15.15], [109.86, 15.15], [109.86, 15.15], [109.86, 15.15], [109.86, 15.16], [109.85, 15.23], [109.85, 15.23], [109.79, 15.45], [109.79, 15.45], [109.69, 15.67], [109.69, 15.68], [109.59, 15.84], [109.59, 15.84], [109.53, 15.92], [109.53, 15.92], [109.31, 16.21], [109.31, 16.21], [109.3, 16.21], [109.3, 16.21], [109.3, 16.21], [109.29, 16.21], [109.29, 16.21], [109.29, 16.2], [109.29, 16.2], [109.29, 16.2], [109.29, 16.19], [109.52, 15.91], [109.57, 15.83], [109.67, 15.67], [109.77, 15.44], [109.83, 15.23]]]]
      }
    }]
  };
  var EW = {
    type: `FeatureCollection`,
    features: [{
      type: `Feature`,
      properties: {
        name: `Afghanistan`,
        originalName: `Afghanistan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[61.211, 35.65], [62.231, 35.271], [62.985, 35.404], [63.194, 35.857], [63.983, 36.008], [64.546, 36.312], [64.746, 37.112], [65.589, 37.305], [65.746, 37.661], [66.217, 37.394], [66.519, 37.363], [67.076, 37.356], [67.83, 37.145], [68.136, 37.023], [68.859, 37.344], [69.196, 37.151], [69.519, 37.609], [70.117, 37.588], [70.271, 37.735], [70.376, 38.138], [70.807, 38.486], [71.348, 38.259], [71.239, 37.953], [71.542, 37.906], [71.449, 37.066], [71.845, 36.738], [72.193, 36.948], [72.637, 37.048], [73.26, 37.495], [73.949, 37.422], [74.98, 37.42], [75.158, 37.133], [74.576, 37.021], [74.068, 36.836], [72.92, 36.72], [71.846, 36.51], [71.262, 36.074], [71.499, 35.651], [71.613, 35.153], [71.115, 34.733], [71.157, 34.349], [70.882, 33.989], [69.931, 34.02], [70.324, 33.359], [69.687, 33.105], [69.263, 32.502], [69.318, 31.901], [68.927, 31.62], [68.557, 31.713], [67.793, 31.583], [67.683, 31.303], [66.939, 31.305], [66.381, 30.739], [66.346, 29.888], [65.047, 29.472], [64.35, 29.56], [64.148, 29.341], [63.55, 29.468], [62.55, 29.319], [60.874, 29.829], [61.781, 30.736], [61.699, 31.38], [60.942, 31.548], [60.864, 32.183], [60.536, 32.981], [60.964, 33.529], [60.528, 33.676], [60.803, 34.404], [61.211, 35.65]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Angola`,
        originalName: `Angola`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[16.327, -5.877], [16.573, -6.623], [16.86, -7.222], [17.09, -7.546], [17.473, -8.069], [18.134, -7.988], [18.464, -7.847], [19.017, -7.988], [19.167, -7.738], [19.418, -7.155], [20.038, -7.116], [20.092, -6.943], [20.602, -6.939], [20.515, -7.3], [21.728, -7.291], [21.746, -7.92], [21.949, -8.306], [21.802, -8.909], [21.875, -9.524], [22.209, -9.895], [22.155, -11.085], [22.403, -10.993], [22.837, -11.018], [23.457, -10.868], [23.912, -10.927], [24.018, -11.237], [23.904, -11.722], [24.08, -12.191], [23.931, -12.566], [24.016, -12.911], [21.934, -12.898], [21.888, -16.08], [22.562, -16.898], [23.215, -17.523], [21.377, -17.931], [18.956, -17.789], [18.263, -17.31], [14.21, -17.353], [14.059, -17.423], [13.462, -16.971], [12.814, -16.941], [12.215, -17.112], [11.734, -17.302], [11.64, -16.673], [11.779, -15.794], [12.124, -14.878], [12.176, -14.449], [12.5, -13.548], [12.738, -13.138], [13.313, -12.484], [13.634, -12.039], [13.739, -11.298], [13.686, -10.731], [13.387, -10.374], [13.121, -9.767], [12.875, -9.167], [12.929, -8.959], [13.236, -8.563], [12.933, -7.597], [12.728, -6.927], [12.227, -6.294], [12.322, -6.1], [12.735, -5.966], [13.025, -5.984], [13.376, -5.864], [16.327, -5.877]]], [[[12.437, -5.684], [12.182, -5.79], [11.915, -5.038], [12.319, -4.606], [12.621, -4.438], [12.996, -4.781], [12.632, -4.991], [12.468, -5.248], [12.437, -5.684]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Albania`,
        originalName: `Albania`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[20.59, 41.855], [20.463, 41.515], [20.605, 41.086], [21.02, 40.843], [21, 40.58], [20.675, 40.435], [20.615, 40.11], [20.15, 39.625], [19.98, 39.695], [19.96, 39.915], [19.406, 40.251], [19.319, 40.727], [19.404, 41.41], [19.54, 41.72], [19.372, 41.878], [19.304, 42.196], [19.738, 42.688], [19.802, 42.5], [20.071, 42.589], [20.284, 42.32], [20.523, 42.218], [20.59, 41.855]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `United Arab Emirates`,
        originalName: `United Arab Emirates`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[51.58, 24.245], [51.757, 24.294], [51.794, 24.02], [52.577, 24.177], [53.404, 24.151], [54.008, 24.122], [54.693, 24.798], [55.439, 25.439], [56.071, 26.055], [56.261, 25.715], [56.397, 24.925], [55.886, 24.921], [55.804, 24.27], [55.981, 24.131], [55.529, 23.934], [55.526, 23.525], [55.234, 23.111], [55.208, 22.708], [55.007, 22.497], [52.001, 23.001], [51.618, 24.014], [51.58, 24.245]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Argentina`,
        originalName: `Argentina`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[-65.5, -55.2], [-66.45, -55.25], [-66.96, -54.897], [-67.562, -54.87], [-68.633, -54.87], [-68.634, -52.636], [-68.25, -53.1], [-67.75, -53.85], [-66.45, -54.45], [-65.05, -54.7], [-65.5, -55.2]]], [[[-64.965, -22.076], [-64.377, -22.798], [-63.987, -21.994], [-62.846, -22.035], [-62.685, -22.249], [-60.847, -23.881], [-60.029, -24.033], [-58.807, -24.771], [-57.777, -25.162], [-57.634, -25.604], [-58.618, -27.124], [-57.61, -27.396], [-56.487, -27.548], [-55.696, -27.388], [-54.789, -26.622], [-54.625, -25.739], [-54.13, -25.548], [-53.628, -26.125], [-53.649, -26.923], [-54.491, -27.475], [-55.162, -27.882], [-56.291, -28.853], [-57.625, -30.216], [-57.875, -31.017], [-58.142, -32.045], [-58.133, -33.041], [-58.35, -33.263], [-58.427, -33.909], [-58.495, -34.431], [-57.226, -35.288], [-57.362, -35.977], [-56.737, -36.413], [-56.788, -36.902], [-57.749, -38.184], [-59.232, -38.72], [-61.237, -38.928], [-62.336, -38.828], [-62.126, -39.424], [-62.331, -40.173], [-62.146, -40.677], [-62.746, -41.029], [-63.77, -41.167], [-64.732, -40.803], [-65.118, -41.064], [-64.979, -42.058], [-64.303, -42.359], [-63.756, -42.044], [-63.458, -42.563], [-64.379, -42.874], [-65.182, -43.495], [-65.329, -44.501], [-65.565, -45.037], [-66.51, -45.04], [-67.294, -45.552], [-67.581, -46.302], [-66.597, -47.034], [-65.641, -47.236], [-65.985, -48.133], [-67.166, -48.697], [-67.816, -49.87], [-68.729, -50.264], [-69.139, -50.733], [-68.816, -51.771], [-68.15, -52.35], [-68.572, -52.299], [-69.498, -52.143], [-71.915, -52.009], [-72.329, -51.426], [-72.31, -50.677], [-72.976, -50.741], [-73.328, -50.379], [-73.415, -49.318], [-72.648, -48.879], [-72.331, -48.244], [-72.447, -47.739], [-71.917, -46.885], [-71.552, -45.561], [-71.659, -44.974], [-71.223, -44.784], [-71.33, -44.408], [-71.794, -44.207], [-71.464, -43.788], [-71.915, -43.409], [-72.149, -42.255], [-71.747, -42.051], [-71.916, -40.832], [-71.681, -39.808], [-71.414, -38.916], [-70.815, -38.553], [-71.119, -37.577], [-71.122, -36.658], [-70.365, -36.005], [-70.388, -35.17], [-69.817, -34.194], [-69.815, -33.274], [-70.074, -33.091], [-70.535, -31.365], [-69.919, -30.336], [-70.014, -29.368], [-69.656, -28.459], [-69.001, -27.521], [-68.296, -26.899], [-68.595, -26.507], [-68.386, -26.185], [-68.418, -24.519], [-67.328, -24.025], [-66.985, -22.986], [-67.107, -22.736], [-66.273, -21.832], [-64.965, -22.076]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Armenia`,
        originalName: `Armenia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[43.583, 41.092], [44.972, 41.248], [45.179, 40.985], [45.56, 40.812], [45.359, 40.562], [45.892, 40.218], [45.61, 39.9], [46.035, 39.628], [46.483, 39.464], [46.506, 38.771], [46.144, 38.741], [45.735, 39.32], [45.74, 39.474], [45.298, 39.472], [45.002, 39.74], [44.794, 39.713], [44.4, 40.005], [43.656, 40.254], [43.753, 40.74], [43.583, 41.092]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Australia`,
        originalName: `Australia`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[145.398, -40.793], [146.364, -41.138], [146.909, -41.001], [147.689, -40.808], [148.289, -40.875], [148.36, -42.062], [148.017, -42.407], [147.914, -43.212], [147.565, -42.938], [146.87, -43.635], [146.663, -43.581], [146.048, -43.55], [145.432, -42.694], [145.295, -42.034], [144.718, -41.163], [144.744, -40.704], [145.398, -40.793]]], [[[143.562, -13.764], [143.922, -14.548], [144.564, -14.171], [144.895, -14.594], [145.375, -14.985], [145.272, -15.428], [145.485, -16.286], [145.637, -16.785], [145.889, -16.907], [146.16, -17.762], [146.064, -18.28], [146.387, -18.958], [147.471, -19.481], [148.178, -19.956], [148.848, -20.391], [148.717, -20.633], [149.289, -21.261], [149.678, -22.343], [150.077, -22.123], [150.483, -22.556], [150.727, -22.402], [150.9, -23.462], [151.609, -24.076], [152.074, -24.458], [152.855, -25.268], [153.136, -26.071], [153.162, -26.641], [153.093, -27.26], [153.569, -28.11], [153.512, -28.995], [153.339, -29.458], [153.069, -30.35], [153.09, -30.924], [152.892, -31.64], [152.45, -32.55], [151.709, -33.041], [151.344, -33.816], [151.011, -34.31], [150.714, -35.173], [150.328, -35.672], [150.075, -36.42], [149.946, -37.109], [149.997, -37.425], [149.424, -37.773], [148.305, -37.809], [147.382, -38.219], [146.922, -38.607], [146.318, -39.036], [145.49, -38.594], [144.877, -38.417], [145.032, -37.896], [144.486, -38.085], [143.61, -38.809], [142.745, -38.538], [142.178, -38.38], [141.607, -38.309], [140.639, -38.019], [139.992, -37.403], [139.807, -36.644], [139.574, -36.138], [139.083, -35.733], [138.121, -35.612], [138.449, -35.127], [138.208, -34.385], [137.719, -35.077], [136.829, -35.261], [137.352, -34.707], [137.504, -34.13], [137.89, -33.64], [137.81, -32.9], [136.997, -33.753], [136.372, -34.095], [135.989, -34.89], [135.208, -34.479], [135.239, -33.948], [134.613, -33.223], [134.086, -32.848], [134.274, -32.617], [132.991, -32.011], [132.288, -31.983], [131.326, -31.496], [129.536, -31.59], [128.241, -31.948], [127.103, -32.282], [126.149, -32.216], [125.089, -32.729], [124.222, -32.959], [124.029, -33.484], [123.66, -33.89], [122.811, -33.914], [122.183, -34.003], [121.299, -33.821], [120.58, -33.93], [119.894, -33.976], [119.299, -34.509], [119.007, -34.464], [118.506, -34.747], [118.025, -35.065], [117.296, -35.025], [116.625, -35.025], [115.564, -34.386], [115.027, -34.197], [115.049, -33.623], [115.545, -33.487], [115.715, -33.26], [115.679, -32.9], [115.802, -32.205], [115.69, -31.612], [115.161, -30.602], [114.997, -30.031], [115.04, -29.461], [114.642, -28.81], [114.616, -28.516], [114.174, -28.118], [114.049, -27.335], [113.477, -26.543], [113.339, -26.117], [113.778, -26.549], [113.441, -25.621], [113.937, -25.911], [114.233, -26.298], [114.216, -25.786], [113.721, -24.999], [113.625, -24.684], [113.394, -24.385], [113.502, -23.806], [113.707, -23.56], [113.843, -23.06], [113.737, -22.475], [114.15, -21.756], [114.225, -22.517], [114.648, -21.83], [115.46, -21.495], [115.947, -21.069], [116.712, -20.702], [117.166, -20.624], [117.442, -20.747], [118.23, -20.374], [118.836, -20.263], [118.988, -20.044], [119.252, -19.953], [119.805, -19.977], [120.856, -19.684], [121.4, -19.24], [121.655, -18.705], [122.242, -18.198], [122.287, -17.799], [122.313, -17.255], [123.013, -16.405], [123.434, -17.269], [123.859, -17.069], [123.503, -16.597], [123.817, -16.111], [124.258, -16.328], [124.38, -15.567], [124.926, -15.075], [125.167, -14.68], [125.67, -14.51], [125.686, -14.231], [126.125, -14.347], [126.143, -14.096], [126.583, -13.953], [127.066, -13.818], [127.805, -14.277], [128.36, -14.869], [128.986, -14.876], [129.621, -14.97], [129.41, -14.421], [129.889, -13.619], [130.339, -13.357], [130.184, -13.108], [130.618, -12.536], [131.223, -12.184], [131.735, -12.302], [132.575, -12.114], [132.557, -11.603], [131.825, -11.274], [132.357, -11.129], [133.02, -11.376], [133.551, -11.787], [134.393, -12.042], [134.679, -11.941], [135.298, -12.249], [135.883, -11.962], [136.258, -12.049], [136.492, -11.857], [136.952, -12.352], [136.685, -12.887], [136.305, -13.291], [135.962, -13.325], [136.078, -13.724], [135.784, -14.224], [135.429, -14.715], [135.5, -14.998], [136.295, -15.55], [137.065, -15.871], [137.58, -16.215], [138.303, -16.808], [138.585, -16.807], [139.109, -17.063], [139.261, -17.372], [140.215, -17.711], [140.875, -17.369], [141.071, -16.832], [141.274, -16.389], [141.398, -15.841], [141.702, -15.045], [141.563, -14.561], [141.636, -14.27], [141.52, -13.698], [141.651, -12.945], [141.843, -12.742], [141.687, -12.408], [141.929, -11.877], [142.118, -11.328], [142.144, -11.043], [142.515, -10.668], [142.797, -11.157], [142.867, -11.785], [143.116, -11.906], [143.159, -12.326], [143.522, -12.834], [143.597, -13.4], [143.562, -13.764]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Austria`,
        originalName: `Austria`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[16.98, 48.123], [16.904, 47.715], [16.341, 47.713], [16.534, 47.496], [16.202, 46.852], [16.012, 46.684], [15.137, 46.659], [14.632, 46.432], [13.806, 46.509], [12.376, 46.768], [12.153, 47.115], [11.165, 46.942], [11.049, 46.751], [10.443, 46.894], [9.932, 46.921], [9.48, 47.103], [9.633, 47.348], [9.594, 47.525], [9.896, 47.58], [10.402, 47.302], [10.545, 47.566], [11.426, 47.524], [12.141, 47.703], [12.621, 47.672], [12.933, 47.468], [13.026, 47.638], [12.884, 48.289], [13.243, 48.416], [13.596, 48.877], [14.339, 48.555], [14.901, 48.964], [15.253, 49.039], [16.03, 48.734], [16.499, 48.786], [16.96, 48.597], [16.88, 48.47], [16.98, 48.123]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Azerbaijan`,
        originalName: `Azerbaijan`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[45.002, 39.74], [45.298, 39.472], [45.74, 39.474], [45.735, 39.32], [46.144, 38.741], [45.458, 38.874], [44.953, 39.336], [44.794, 39.713], [45.002, 39.74]]], [[[47.373, 41.22], [47.816, 41.151], [47.987, 41.406], [48.584, 41.809], [49.11, 41.282], [49.619, 40.573], [50.085, 40.526], [50.393, 40.257], [49.569, 40.176], [49.395, 39.399], [49.223, 39.049], [48.857, 38.815], [48.883, 38.32], [48.634, 38.27], [48.011, 38.794], [48.356, 39.289], [48.06, 39.582], [47.685, 39.508], [46.506, 38.771], [46.483, 39.464], [46.035, 39.628], [45.61, 39.9], [45.892, 40.218], [45.359, 40.562], [45.56, 40.812], [45.179, 40.985], [44.972, 41.248], [45.217, 41.411], [45.963, 41.124], [46.502, 41.064], [46.638, 41.182], [46.145, 41.723], [46.405, 41.861], [46.686, 41.827], [47.373, 41.22]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Burundi`,
        originalName: `Burundi`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[29.34, -4.5], [29.276, -3.294], [29.025, -2.839], [29.632, -2.918], [29.938, -2.348], [30.47, -2.414], [30.528, -2.808], [30.743, -3.034], [30.752, -3.359], [30.506, -3.569], [30.116, -4.09], [29.754, -4.452], [29.34, -4.5]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Belgium`,
        originalName: `Belgium`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[3.315, 51.346], [4.047, 51.267], [4.974, 51.475], [5.607, 51.037], [6.157, 50.804], [6.043, 50.128], [5.782, 50.09], [5.674, 49.529], [4.799, 49.985], [4.286, 49.907], [3.588, 50.379], [3.123, 50.78], [2.658, 50.797], [2.514, 51.149], [3.315, 51.346]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Benin`,
        originalName: `Benin`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[2.692, 6.259], [1.865, 6.142], [1.619, 6.832], [1.664, 9.129], [1.463, 9.335], [1.425, 9.825], [1.078, 10.176], [0.772, 10.471], [0.9, 10.997], [1.243, 11.111], [1.447, 11.548], [1.936, 11.641], [2.154, 11.94], [2.49, 12.233], [2.849, 12.236], [3.611, 11.66], [3.572, 11.328], [3.797, 10.735], [3.6, 10.332], [3.705, 10.063], [3.22, 9.444], [2.912, 9.138], [2.724, 8.507], [2.749, 7.871], [2.692, 6.259]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Burkina Faso`,
        originalName: `Burkina Faso`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-2.827, 9.642], [-3.512, 9.9], [-3.98, 9.862], [-4.33, 9.611], [-4.78, 9.822], [-4.955, 10.153], [-5.404, 10.371], [-5.471, 10.951], [-5.198, 11.375], [-5.221, 11.714], [-4.427, 12.543], [-4.28, 13.228], [-4.006, 13.472], [-3.523, 13.338], [-3.104, 13.541], [-2.968, 13.798], [-2.192, 14.246], [-2.001, 14.559], [-1.066, 14.974], [-0.516, 15.116], [-0.266, 14.924], [0.375, 14.929], [0.296, 14.444], [0.43, 13.989], [0.993, 13.336], [1.024, 12.852], [2.177, 12.625], [2.154, 11.94], [1.936, 11.641], [1.447, 11.548], [1.243, 11.111], [0.9, 10.997], [0.024, 11.019], [-0.439, 11.098], [-0.762, 10.937], [-1.203, 11.01], [-2.94, 10.963], [-2.964, 10.395], [-2.827, 9.642]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Bangladesh`,
        originalName: `Bangladesh`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[92.673, 22.041], [92.652, 21.324], [92.303, 21.475], [92.369, 20.671], [92.083, 21.192], [92.025, 21.702], [91.835, 22.183], [91.417, 22.765], [90.496, 22.805], [90.587, 22.393], [90.273, 21.836], [89.847, 22.039], [89.702, 21.857], [89.419, 21.966], [89.032, 22.056], [88.876, 22.879], [88.53, 23.631], [88.7, 24.234], [88.084, 24.502], [88.306, 24.866], [88.932, 25.239], [88.21, 25.768], [88.563, 26.447], [89.355, 26.014], [89.832, 25.965], [89.921, 25.27], [90.872, 25.133], [91.8, 25.147], [92.376, 24.977], [91.915, 24.13], [91.468, 24.073], [91.159, 23.504], [91.706, 22.985], [91.87, 23.624], [92.146, 23.627], [92.673, 22.041]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Bulgaria`,
        originalName: `Bulgaria`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[22.657, 44.235], [22.945, 43.824], [23.332, 43.897], [24.101, 43.741], [25.569, 43.688], [26.065, 43.943], [27.242, 44.176], [27.97, 43.812], [28.558, 43.707], [28.039, 43.293], [27.674, 42.578], [27.997, 42.007], [27.136, 42.141], [26.117, 41.827], [26.106, 41.329], [25.197, 41.234], [24.493, 41.584], [23.692, 41.309], [22.952, 41.338], [22.881, 41.999], [22.381, 42.32], [22.545, 42.461], [22.437, 42.58], [22.605, 42.899], [22.986, 43.211], [22.5, 43.643], [22.41, 44.008], [22.657, 44.235]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `The Bahamas`,
        originalName: `The Bahamas`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[-77.535, 23.76], [-77.78, 23.71], [-78.034, 24.286], [-78.408, 24.576], [-78.191, 25.21], [-77.89, 25.17], [-77.54, 24.34], [-77.535, 23.76]]], [[[-77.82, 26.58], [-78.91, 26.42], [-78.98, 26.79], [-78.51, 26.87], [-77.85, 26.84], [-77.82, 26.58]]], [[[-77, 26.59], [-77.173, 25.879], [-77.356, 26.007], [-77.34, 26.53], [-77.788, 26.925], [-77.79, 27.04], [-77, 26.59]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Bosnia and Herzegovina`,
        originalName: `Bosnia and Herzegovina`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[19.005, 44.86], [19.368, 44.863], [19.118, 44.423], [19.6, 44.038], [19.454, 43.568], [19.219, 43.524], [19.032, 43.433], [18.706, 43.2], [18.56, 42.65], [17.675, 43.029], [17.297, 43.446], [16.916, 43.668], [16.456, 44.041], [16.24, 44.351], [15.75, 44.819], [15.959, 45.234], [16.318, 45.004], [16.535, 45.212], [17.002, 45.234], [17.862, 45.068], [18.553, 45.082], [19.005, 44.86]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Belarus`,
        originalName: `Belarus`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[23.484, 53.912], [24.451, 53.906], [25.536, 54.282], [25.768, 54.847], [26.588, 55.167], [26.494, 55.615], [27.102, 55.783], [28.177, 56.169], [29.23, 55.918], [29.372, 55.67], [29.896, 55.789], [30.874, 55.551], [30.972, 55.082], [30.758, 54.812], [31.384, 54.157], [31.791, 53.975], [31.731, 53.794], [32.406, 53.618], [32.694, 53.351], [32.305, 53.133], [31.498, 53.167], [31.305, 53.074], [31.54, 52.742], [31.786, 52.102], [30.928, 52.042], [30.619, 51.823], [30.555, 51.32], [30.157, 51.416], [29.255, 51.368], [28.993, 51.602], [28.618, 51.428], [28.242, 51.572], [27.454, 51.592], [26.338, 51.832], [25.328, 51.911], [24.553, 51.888], [24.005, 51.617], [23.527, 51.578], [23.508, 52.024], [23.199, 52.487], [23.799, 52.691], [23.805, 53.09], [23.528, 53.47], [23.484, 53.912]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Belize`,
        originalName: `Belize`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-89.143, 17.808], [-89.151, 17.955], [-89.03, 18.002], [-88.848, 17.883], [-88.49, 18.487], [-88.3, 18.5], [-88.296, 18.353], [-88.107, 18.349], [-88.123, 18.077], [-88.285, 17.644], [-88.198, 17.489], [-88.303, 17.132], [-88.24, 17.036], [-88.355, 16.531], [-88.552, 16.265], [-88.732, 16.234], [-88.931, 15.887], [-89.229, 15.887], [-89.151, 17.016], [-89.143, 17.808]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Bermuda`,
        originalName: `Bermuda`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-64.78, 32.307], [-64.787, 32.304], [-64.795, 32.303], [-64.809, 32.31], [-64.817, 32.306], [-64.81, 32.302], [-64.796, 32.293], [-64.782, 32.287], [-64.8, 32.28], [-64.807, 32.275], [-64.823, 32.267], [-64.829, 32.267], [-64.831, 32.258], [-64.84, 32.255], [-64.857, 32.255], [-64.868, 32.262], [-64.863, 32.272], [-64.875, 32.276], [-64.872, 32.282], [-64.867, 32.293], [-64.856, 32.296], [-64.86, 32.302], [-64.844, 32.314], [-64.835, 32.324], [-64.834, 32.329], [-64.852, 32.311], [-64.864, 32.305], [-64.869, 32.309], [-64.872, 32.304], [-64.878, 32.304], [-64.878, 32.291], [-64.885, 32.282], [-64.878, 32.261], [-64.863, 32.247], [-64.852, 32.249], [-64.842, 32.249], [-64.839, 32.248], [-64.833, 32.246], [-64.826, 32.247], [-64.821, 32.253], [-64.811, 32.256], [-64.79, 32.266], [-64.775, 32.272], [-64.764, 32.286], [-64.755, 32.291], [-64.742, 32.3], [-64.721, 32.314], [-64.712, 32.318], [-64.696, 32.328], [-64.677, 32.332], [-64.657, 32.345], [-64.653, 32.349], [-64.661, 32.359], [-64.651, 32.362], [-64.646, 32.37], [-64.661, 32.376], [-64.669, 32.388], [-64.683, 32.385], [-64.695, 32.376], [-64.704, 32.37], [-64.712, 32.368], [-64.706, 32.36], [-64.701, 32.359], [-64.694, 32.364], [-64.69, 32.363], [-64.686, 32.355], [-64.682, 32.354], [-64.684, 32.363], [-64.68, 32.363], [-64.667, 32.36], [-64.66, 32.35], [-64.674, 32.339], [-64.689, 32.334], [-64.707, 32.343], [-64.715, 32.355], [-64.719, 32.355], [-64.721, 32.352], [-64.727, 32.347], [-64.735, 32.344], [-64.738, 32.341], [-64.741, 32.331], [-64.742, 32.323], [-64.746, 32.319], [-64.757, 32.313], [-64.769, 32.309], [-64.78, 32.307]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Bolivia`,
        originalName: `Bolivia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-62.846, -22.035], [-63.987, -21.994], [-64.377, -22.798], [-64.965, -22.076], [-66.273, -21.832], [-67.107, -22.736], [-67.828, -22.873], [-68.22, -21.494], [-68.757, -20.373], [-68.442, -19.405], [-68.967, -18.982], [-69.1, -18.26], [-69.59, -17.58], [-68.96, -16.501], [-69.39, -15.66], [-69.16, -15.324], [-69.34, -14.953], [-68.949, -14.454], [-68.929, -13.603], [-68.88, -12.9], [-68.665, -12.561], [-69.53, -10.952], [-68.786, -11.036], [-68.271, -11.015], [-68.048, -10.712], [-67.174, -10.307], [-66.647, -9.931], [-65.338, -9.762], [-65.445, -10.511], [-65.322, -10.896], [-65.402, -11.566], [-64.316, -12.462], [-63.196, -12.627], [-62.803, -13.001], [-62.127, -13.199], [-61.713, -13.489], [-61.084, -13.479], [-60.503, -13.776], [-60.459, -14.354], [-60.264, -14.646], [-60.251, -15.077], [-60.543, -15.094], [-60.158, -16.258], [-58.241, -16.3], [-58.388, -16.877], [-58.281, -17.272], [-57.735, -17.552], [-57.498, -18.174], [-57.676, -18.962], [-57.95, -19.4], [-57.854, -19.97], [-58.166, -20.177], [-58.183, -19.868], [-59.115, -19.357], [-60.044, -19.343], [-61.786, -19.634], [-62.266, -20.514], [-62.291, -21.052], [-62.685, -22.249], [-62.846, -22.035]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Brazil`,
        originalName: `Brazil`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-57.625, -30.216], [-56.291, -28.853], [-55.162, -27.882], [-54.491, -27.475], [-53.649, -26.923], [-53.628, -26.125], [-54.13, -25.548], [-54.625, -25.739], [-54.429, -25.162], [-54.293, -24.571], [-54.293, -24.021], [-54.653, -23.84], [-55.028, -24.001], [-55.401, -23.957], [-55.518, -23.572], [-55.611, -22.656], [-55.798, -22.357], [-56.473, -22.086], [-56.882, -22.282], [-57.937, -22.09], [-57.871, -20.733], [-58.166, -20.177], [-57.854, -19.97], [-57.95, -19.4], [-57.676, -18.962], [-57.498, -18.174], [-57.735, -17.552], [-58.281, -17.272], [-58.388, -16.877], [-58.241, -16.3], [-60.158, -16.258], [-60.543, -15.094], [-60.251, -15.077], [-60.264, -14.646], [-60.459, -14.354], [-60.503, -13.776], [-61.084, -13.479], [-61.713, -13.489], [-62.127, -13.199], [-62.803, -13.001], [-63.196, -12.627], [-64.316, -12.462], [-65.402, -11.566], [-65.322, -10.896], [-65.445, -10.511], [-65.338, -9.762], [-66.647, -9.931], [-67.174, -10.307], [-68.048, -10.712], [-68.271, -11.015], [-68.786, -11.036], [-69.53, -10.952], [-70.094, -11.124], [-70.549, -11.009], [-70.482, -9.49], [-71.302, -10.079], [-72.185, -10.054], [-72.563, -9.52], [-73.227, -9.462], [-73.015, -9.033], [-73.571, -8.424], [-73.987, -7.524], [-73.723, -7.341], [-73.724, -6.919], [-73.12, -6.63], [-73.22, -6.089], [-72.965, -5.741], [-72.892, -5.275], [-71.748, -4.594], [-70.929, -4.402], [-70.795, -4.251], [-69.894, -4.298], [-69.444, -1.556], [-69.42, -1.123], [-69.577, -0.55], [-70.021, -0.185], [-70.016, 0.541], [-69.452, 0.706], [-69.252, 0.603], [-69.219, 0.986], [-69.805, 1.089], [-69.817, 1.715], [-67.869, 1.692], [-67.538, 2.037], [-67.26, 1.72], [-67.065, 1.13], [-66.876, 1.253], [-66.326, 0.724], [-65.548, 0.789], [-65.355, 1.095], [-64.611, 1.329], [-64.199, 1.493], [-64.083, 1.916], [-63.369, 2.201], [-63.423, 2.411], [-64.27, 2.497], [-64.409, 3.127], [-64.368, 3.797], [-64.816, 4.056], [-64.629, 4.148], [-63.888, 4.021], [-63.093, 3.771], [-62.805, 4.007], [-62.085, 4.162], [-60.967, 4.536], [-60.601, 4.918], [-60.734, 5.2], [-60.214, 5.244], [-59.981, 5.014], [-60.111, 4.575], [-59.767, 4.424], [-59.538, 3.959], [-59.815, 3.606], [-59.975, 2.755], [-59.719, 2.25], [-59.646, 1.787], [-59.031, 1.318], [-58.54, 1.268], [-58.429, 1.464], [-58.113, 1.507], [-57.661, 1.683], [-57.336, 1.949], [-56.783, 1.864], [-56.539, 1.9], [-55.996, 1.818], [-55.906, 2.022], [-56.073, 2.221], [-55.973, 2.51], [-55.57, 2.422], [-55.098, 2.524], [-54.525, 2.312], [-54.088, 2.106], [-53.779, 2.377], [-53.555, 2.335], [-53.418, 2.053], [-52.94, 2.125], [-52.556, 2.505], [-52.249, 3.241], [-51.658, 4.156], [-51.317, 4.203], [-51.07, 3.65], [-50.509, 1.902], [-49.974, 1.736], [-49.947, 1.046], [-50.699, 0.223], [-50.388, -0.078], [-48.621, -0.235], [-48.584, -1.238], [-47.825, -0.582], [-46.567, -0.941], [-44.906, -1.552], [-44.418, -2.138], [-44.582, -2.691], [-43.419, -2.383], [-41.473, -2.912], [-39.979, -2.873], [-38.5, -3.701], [-37.223, -4.821], [-36.453, -5.109], [-35.598, -5.15], [-35.235, -5.465], [-34.896, -6.738], [-34.73, -7.343], [-35.128, -8.996], [-35.637, -9.649], [-37.047, -11.041], [-37.684, -12.171], [-38.424, -13.038], [-38.674, -13.058], [-38.953, -13.793], [-38.882, -15.667], [-39.161, -17.208], [-39.267, -17.868], [-39.584, -18.262], [-39.761, -19.599], [-40.775, -20.905], [-40.945, -21.937], [-41.754, -22.371], [-41.988, -22.97], [-43.075, -22.968], [-44.648, -23.352], [-45.352, -23.797], [-46.472, -24.089], [-47.649, -24.885], [-48.495, -25.877], [-48.641, -26.624], [-48.475, -27.176], [-48.662, -28.186], [-48.888, -28.674], [-49.587, -29.224], [-50.697, -30.984], [-51.576, -31.778], [-52.256, -32.245], [-52.712, -33.197], [-53.374, -33.768], [-53.651, -33.202], [-53.21, -32.728], [-53.788, -32.047], [-54.572, -31.495], [-55.602, -30.854], [-55.973, -30.883], [-56.976, -30.11], [-57.625, -30.216]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Brunei`,
        originalName: `Brunei`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[114.204, 4.526], [114.6, 4.9], [115.451, 5.448], [115.406, 4.955], [115.347, 4.317], [114.87, 4.348], [114.66, 4.008], [114.204, 4.526]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Bhutan`,
        originalName: `Bhutan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[91.697, 27.772], [92.104, 27.453], [92.033, 26.838], [91.218, 26.809], [90.373, 26.876], [89.745, 26.719], [88.836, 27.099], [88.814, 27.299], [89.476, 28.043], [90.016, 28.296], [90.731, 28.065], [91.259, 28.041], [91.697, 27.772]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Botswana`,
        originalName: `Botswana`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[25.649, -18.536], [25.85, -18.714], [26.165, -19.293], [27.297, -20.392], [27.725, -20.499], [27.727, -20.852], [28.021, -21.486], [28.795, -21.639], [29.432, -22.091], [28.017, -22.828], [27.119, -23.574], [26.786, -24.241], [26.486, -24.616], [25.942, -24.696], [25.766, -25.175], [25.665, -25.487], [25.025, -25.72], [24.211, -25.67], [23.734, -25.39], [23.312, -25.269], [22.824, -25.5], [22.58, -25.979], [22.106, -26.28], [21.606, -26.727], [20.89, -26.829], [20.666, -26.477], [20.759, -25.868], [20.166, -24.918], [19.896, -24.768], [19.895, -21.849], [20.881, -21.814], [20.911, -18.252], [21.655, -18.219], [23.197, -17.869], [23.579, -18.281], [24.217, -17.889], [24.521, -17.887], [25.084, -17.662], [25.264, -17.737], [25.649, -18.536]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Central African Republic`,
        originalName: `Central African Republic`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[15.279, 7.422], [16.106, 7.497], [16.291, 7.754], [16.456, 7.735], [16.706, 7.508], [17.965, 7.891], [18.39, 8.281], [18.911, 8.631], [18.812, 8.983], [19.094, 9.075], [20.06, 9.013], [21.001, 9.476], [21.724, 10.567], [22.231, 10.972], [22.864, 11.142], [22.978, 10.714], [23.554, 10.089], [23.557, 9.681], [23.395, 9.265], [23.459, 8.954], [23.806, 8.666], [24.567, 8.229], [25.115, 7.825], [25.124, 7.5], [25.797, 6.979], [26.213, 6.547], [26.466, 5.947], [27.213, 5.551], [27.374, 5.234], [27.044, 5.128], [26.403, 5.151], [25.65, 5.256], [25.279, 5.17], [25.129, 4.927], [24.805, 4.897], [24.411, 5.109], [23.297, 4.61], [22.841, 4.71], [22.704, 4.633], [22.405, 4.029], [21.659, 4.224], [20.928, 4.323], [20.291, 4.692], [19.468, 5.032], [18.932, 4.71], [18.543, 4.202], [18.453, 3.504], [17.81, 3.56], [17.133, 3.728], [16.537, 3.198], [16.013, 2.268], [15.907, 2.557], [15.863, 3.014], [15.405, 3.335], [15.036, 3.851], [14.951, 4.21], [14.478, 4.733], [14.559, 5.031], [14.459, 5.452], [14.537, 6.227], [14.777, 6.408], [15.279, 7.422]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Canada`,
        originalName: `Canada`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[-63.664, 46.55], [-62.939, 46.416], [-62.012, 46.443], [-62.504, 46.033], [-62.874, 45.968], [-64.143, 46.393], [-64.393, 46.727], [-64.015, 47.036], [-63.664, 46.55]]], [[[-61.806, 49.105], [-62.293, 49.087], [-63.589, 49.401], [-64.519, 49.873], [-64.173, 49.957], [-62.858, 49.706], [-61.836, 49.289], [-61.806, 49.105]]], [[[-123.51, 48.51], [-124.013, 48.371], [-125.655, 48.825], [-125.955, 49.18], [-126.85, 49.53], [-127.03, 49.815], [-128.059, 49.995], [-128.445, 50.539], [-128.358, 50.771], [-127.309, 50.553], [-126.695, 50.401], [-125.755, 50.295], [-125.415, 49.95], [-124.921, 49.475], [-123.923, 49.062], [-123.51, 48.51]]], [[[-56.134, 50.687], [-56.796, 49.812], [-56.143, 50.15], [-55.471, 49.936], [-55.822, 49.587], [-54.935, 49.313], [-54.474, 49.557], [-53.477, 49.249], [-53.786, 48.517], [-53.086, 48.688], [-52.959, 48.157], [-52.648, 47.536], [-53.069, 46.655], [-53.521, 46.618], [-54.179, 46.807], [-53.962, 47.625], [-54.24, 47.752], [-55.401, 46.885], [-55.997, 46.92], [-55.291, 47.39], [-56.251, 47.633], [-57.325, 47.573], [-59.266, 47.603], [-59.419, 47.899], [-58.797, 48.252], [-59.232, 48.523], [-58.392, 49.126], [-57.359, 50.718], [-56.739, 51.287], [-55.871, 51.632], [-55.407, 51.588], [-55.6, 51.317], [-56.134, 50.687]]], [[[-132.71, 54.04], [-131.75, 54.12], [-132.049, 52.985], [-131.179, 52.18], [-131.578, 52.182], [-132.18, 52.64], [-132.55, 53.1], [-133.055, 53.411], [-133.24, 53.851], [-133.18, 54.17], [-132.71, 54.04]]], [[[-79.266, 62.159], [-79.658, 61.633], [-80.1, 61.718], [-80.362, 62.016], [-80.315, 62.086], [-79.929, 62.386], [-79.52, 62.364], [-79.266, 62.159]]], [[[-81.898, 62.711], [-83.069, 62.159], [-83.775, 62.182], [-83.994, 62.453], [-83.25, 62.914], [-81.877, 62.905], [-81.898, 62.711]]], [[[-85.161, 65.657], [-84.976, 65.218], [-84.464, 65.372], [-83.883, 65.11], [-82.788, 64.767], [-81.642, 64.455], [-81.553, 63.98], [-80.817, 64.057], [-80.103, 63.726], [-80.991, 63.411], [-82.547, 63.652], [-83.109, 64.102], [-84.1, 63.57], [-85.523, 63.052], [-85.867, 63.637], [-87.222, 63.541], [-86.353, 64.036], [-86.225, 64.823], [-85.884, 65.739], [-85.161, 65.657]]], [[[-75.866, 67.149], [-76.987, 67.099], [-77.236, 67.588], [-76.812, 68.149], [-75.895, 68.287], [-75.115, 68.01], [-75.103, 67.582], [-75.216, 67.444], [-75.866, 67.149]]], [[[-95.648, 69.108], [-96.27, 68.757], [-97.617, 69.06], [-98.432, 68.951], [-99.797, 69.4], [-98.917, 69.71], [-98.218, 70.144], [-97.157, 69.86], [-96.557, 69.68], [-96.257, 69.49], [-95.648, 69.108]]], [[[-90.547, 69.498], [-90.552, 68.475], [-89.215, 69.259], [-88.02, 68.615], [-88.317, 67.873], [-87.35, 67.199], [-86.306, 67.921], [-85.577, 68.785], [-85.522, 69.882], [-84.101, 69.805], [-82.623, 69.658], [-81.28, 69.162], [-81.22, 68.666], [-81.964, 68.133], [-81.259, 67.597], [-81.387, 67.111], [-83.345, 66.412], [-84.735, 66.257], [-85.769, 66.558], [-86.068, 66.056], [-87.031, 65.213], [-87.323, 64.776], [-88.483, 64.099], [-89.914, 64.033], [-90.704, 63.61], [-90.77, 62.96], [-91.933, 62.835], [-93.157, 62.025], [-94.242, 60.899], [-94.629, 60.11], [-94.685, 58.949], [-93.215, 58.782], [-92.765, 57.846], [-92.297, 57.087], [-90.898, 57.285], [-89.04, 56.852], [-88.04, 56.472], [-87.324, 55.999], [-86.071, 55.724], [-85.012, 55.303], [-83.361, 55.245], [-82.273, 55.148], [-82.436, 54.282], [-82.125, 53.277], [-81.401, 52.158], [-79.913, 51.208], [-79.143, 51.534], [-78.602, 52.562], [-79.124, 54.141], [-79.83, 54.668], [-78.229, 55.136], [-77.096, 55.837], [-76.541, 56.534], [-76.623, 57.203], [-77.302, 58.052], [-78.517, 58.805], [-77.337, 59.853], [-77.773, 60.758], [-78.107, 62.32], [-77.411, 62.551], [-75.696, 62.278], [-74.668, 62.181], [-73.84, 62.444], [-72.909, 62.105], [-71.677, 61.525], [-71.374, 61.137], [-69.59, 61.061], [-69.62, 60.221], [-69.288, 58.957], [-68.375, 58.801], [-67.65, 58.212], [-66.202, 58.767], [-65.245, 59.871], [-64.584, 60.336], [-63.805, 59.443], [-62.502, 58.167], [-61.397, 56.967], [-61.799, 56.339], [-60.469, 55.775], [-59.57, 55.204], [-57.975, 54.945], [-57.333, 54.627], [-56.937, 53.78], [-56.158, 53.647], [-55.756, 53.27], [-55.683, 52.147], [-56.409, 51.771], [-57.127, 51.42], [-58.775, 51.064], [-60.033, 50.243], [-61.724, 50.08], [-63.863, 50.291], [-65.363, 50.298], [-66.399, 50.229], [-67.236, 49.512], [-68.511, 49.068], [-69.954, 47.745], [-71.105, 46.822], [-70.255, 46.986], [-68.65, 48.3], [-66.552, 49.133], [-65.056, 49.233], [-64.171, 48.742], [-65.115, 48.071], [-64.799, 46.993], [-64.472, 46.238], [-63.173, 45.739], [-61.521, 45.884], [-60.518, 47.008], [-60.449, 46.283], [-59.803, 45.92], [-61.04, 45.265], [-63.255, 44.67], [-64.247, 44.266], [-65.364, 43.545], [-66.123, 43.619], [-66.162, 44.465], [-64.425, 45.292], [-66.026, 45.259], [-67.137, 45.138], [-67.791, 45.703], [-67.79, 47.066], [-68.234, 47.355], [-68.905, 47.185], [-69.237, 47.448], [-70, 46.693], [-70.305, 45.915], [-70.66, 45.46], [-71.085, 45.305], [-71.405, 45.255], [-71.505, 45.008], [-73.348, 45.007], [-74.867, 45], [-75.318, 44.816], [-76.375, 44.096], [-76.5, 44.018], [-76.82, 43.629], [-77.738, 43.629], [-78.72, 43.625], [-79.172, 43.466], [-79.01, 43.27], [-78.92, 42.965], [-78.939, 42.864], [-80.247, 42.366], [-81.278, 42.209], [-82.439, 41.675], [-82.69, 41.675], [-83.03, 41.833], [-83.142, 41.976], [-83.12, 42.08], [-82.9, 42.43], [-82.43, 42.98], [-82.138, 43.571], [-82.338, 44.44], [-82.551, 45.348], [-83.593, 45.817], [-83.47, 45.995], [-83.616, 46.117], [-83.891, 46.117], [-84.092, 46.275], [-84.142, 46.512], [-84.337, 46.409], [-84.605, 46.44], [-84.544, 46.539], [-84.779, 46.637], [-84.876, 46.9], [-85.652, 47.22], [-86.462, 47.553], [-87.44, 47.94], [-88.378, 48.303], [-89.273, 48.02], [-89.6, 48.01], [-90.83, 48.27], [-91.64, 48.14], [-92.61, 48.45], [-93.631, 48.609], [-94.329, 48.671], [-94.64, 48.84], [-94.818, 49.389], [-95.156, 49.384], [-95.159, 49], [-97.229, 49.001], [-100.65, 49], [-104.048, 49], [-107.05, 49], [-110.05, 49], [-113, 49], [-116.048, 49], [-117.031, 49], [-120, 49], [-122.84, 49], [-122.974, 49.003], [-124.91, 49.985], [-125.625, 50.417], [-127.436, 50.831], [-127.993, 51.716], [-127.85, 52.33], [-129.13, 52.755], [-129.305, 53.562], [-130.515, 54.288], [-130.536, 54.803], [-129.98, 55.285], [-130.008, 55.916], [-131.708, 56.552], [-132.73, 57.693], [-133.356, 58.41], [-134.271, 58.861], [-134.945, 59.271], [-135.476, 59.788], [-136.48, 59.464], [-137.452, 58.905], [-138.341, 59.562], [-139.039, 60], [-140.013, 60.277], [-140.998, 60.306], [-140.993, 66], [-140.986, 69.712], [-139.121, 69.471], [-137.546, 68.99], [-136.504, 68.898], [-135.626, 69.315], [-134.415, 69.627], [-132.929, 69.505], [-131.431, 69.945], [-129.795, 70.194], [-129.108, 69.779], [-128.362, 70.013], [-128.138, 70.484], [-127.447, 70.377], [-125.756, 69.481], [-124.425, 70.158], [-124.29, 69.4], [-123.061, 69.564], [-122.683, 69.856], [-121.472, 69.798], [-119.943, 69.378], [-117.603, 69.011], [-116.226, 68.842], [-115.247, 68.906], [-113.898, 68.399], [-115.305, 67.903], [-113.497, 67.688], [-110.798, 67.806], [-109.946, 67.981], [-108.88, 67.381], [-107.792, 67.887], [-108.813, 68.312], [-108.167, 68.654], [-106.95, 68.7], [-106.15, 68.8], [-105.343, 68.561], [-104.338, 68.018], [-103.221, 68.098], [-101.454, 67.647], [-99.902, 67.806], [-98.443, 67.782], [-98.559, 68.404], [-97.669, 68.579], [-96.12, 68.239], [-96.126, 67.293], [-95.489, 68.091], [-94.685, 68.064], [-94.233, 69.069], [-95.304, 69.686], [-96.471, 70.09], [-96.391, 71.195], [-95.209, 71.921], [-93.89, 71.76], [-92.878, 71.319], [-91.52, 70.191], [-92.407, 69.7], [-90.547, 69.498]]], [[[-114.167, 73.121], [-114.666, 72.653], [-112.441, 72.955], [-111.05, 72.45], [-109.92, 72.961], [-109.007, 72.633], [-108.188, 71.651], [-107.686, 72.065], [-108.396, 73.09], [-107.516, 73.236], [-106.523, 73.076], [-105.402, 72.673], [-104.775, 71.698], [-104.465, 70.993], [-102.785, 70.498], [-100.981, 70.024], [-101.089, 69.584], [-102.731, 69.504], [-102.093, 69.12], [-102.43, 68.753], [-104.24, 68.91], [-105.96, 69.18], [-107.123, 69.119], [-109, 68.78], [-111.534, 68.63], [-113.313, 68.536], [-113.855, 69.007], [-115.22, 69.28], [-116.108, 69.168], [-117.34, 69.96], [-116.675, 70.067], [-115.131, 70.237], [-113.721, 70.192], [-112.416, 70.366], [-114.35, 70.6], [-116.487, 70.52], [-117.905, 70.541], [-118.432, 70.909], [-116.113, 71.309], [-117.656, 71.295], [-119.402, 71.559], [-118.563, 72.308], [-117.866, 72.706], [-115.189, 73.315], [-114.167, 73.121]]], [[[-104.5, 73.42], [-105.38, 72.76], [-106.94, 73.46], [-106.6, 73.6], [-105.26, 73.64], [-104.5, 73.42]]], [[[-76.34, 73.103], [-76.251, 72.826], [-77.314, 72.856], [-78.392, 72.877], [-79.486, 72.742], [-79.776, 72.803], [-80.876, 73.333], [-80.834, 73.693], [-80.353, 73.76], [-78.064, 73.652], [-76.34, 73.103]]], [[[-86.562, 73.157], [-85.774, 72.534], [-84.85, 73.34], [-82.316, 73.751], [-80.6, 72.717], [-80.749, 72.062], [-78.771, 72.352], [-77.825, 72.75], [-75.606, 72.244], [-74.229, 71.767], [-74.099, 71.331], [-72.242, 71.557], [-71.2, 70.92], [-68.786, 70.525], [-67.915, 70.122], [-66.969, 69.186], [-68.805, 68.72], [-66.45, 68.067], [-64.862, 67.848], [-63.425, 66.928], [-61.852, 66.862], [-62.163, 66.16], [-63.918, 64.999], [-65.149, 65.426], [-66.721, 66.388], [-68.015, 66.263], [-68.141, 65.69], [-67.09, 65.108], [-65.732, 64.648], [-65.32, 64.383], [-64.669, 63.393], [-65.014, 62.674], [-66.275, 62.945], [-68.783, 63.746], [-67.37, 62.884], [-66.328, 62.28], [-66.166, 61.931], [-68.877, 62.33], [-71.023, 62.911], [-72.235, 63.398], [-71.886, 63.68], [-73.378, 64.194], [-74.834, 64.679], [-74.819, 64.389], [-77.71, 64.23], [-78.556, 64.573], [-77.897, 65.309], [-76.018, 65.327], [-73.96, 65.455], [-74.294, 65.812], [-73.945, 66.311], [-72.651, 67.285], [-72.926, 67.727], [-73.312, 68.069], [-74.843, 68.555], [-76.869, 68.895], [-76.229, 69.148], [-77.287, 69.77], [-78.169, 69.826], [-78.957, 70.167], [-79.492, 69.872], [-81.305, 69.743], [-84.945, 69.967], [-87.06, 70.26], [-88.682, 70.411], [-89.513, 70.762], [-88.468, 71.218], [-89.888, 71.223], [-90.205, 72.235], [-89.437, 73.129], [-88.408, 73.538], [-85.826, 73.804], [-86.562, 73.157]]], [[[-100.356, 73.844], [-99.164, 73.633], [-97.38, 73.76], [-97.12, 73.47], [-98.054, 72.991], [-96.54, 72.56], [-96.72, 71.66], [-98.36, 71.273], [-99.323, 71.356], [-100.015, 71.738], [-102.5, 72.51], [-102.48, 72.83], [-100.438, 72.706], [-101.54, 73.36], [-100.356, 73.844]]], [[[-93.196, 72.772], [-94.269, 72.025], [-95.41, 72.062], [-96.034, 72.94], [-96.018, 73.437], [-95.496, 73.862], [-94.504, 74.135], [-92.42, 74.1], [-90.51, 73.857], [-92.004, 72.966], [-93.196, 72.772]]], [[[-120.46, 71.384], [-123.092, 70.902], [-123.62, 71.34], [-125.929, 71.869], [-125.5, 72.292], [-124.807, 73.023], [-123.94, 73.68], [-124.918, 74.293], [-121.538, 74.449], [-120.11, 74.241], [-117.556, 74.186], [-116.584, 73.896], [-115.511, 73.475], [-116.768, 73.223], [-119.22, 72.52], [-120.46, 71.82], [-120.46, 71.384]]], [[[-93.613, 74.98], [-94.157, 74.592], [-95.609, 74.667], [-96.821, 74.928], [-96.289, 75.378], [-94.851, 75.647], [-93.978, 75.296], [-93.613, 74.98]]], [[[-98.5, 76.72], [-97.736, 76.257], [-97.704, 75.743], [-98.16, 75], [-99.809, 74.897], [-100.884, 75.057], [-100.863, 75.641], [-102.502, 75.564], [-102.566, 76.337], [-101.49, 76.305], [-99.983, 76.646], [-98.577, 76.589], [-98.5, 76.72]]], [[[-108.211, 76.202], [-107.819, 75.846], [-106.929, 76.013], [-105.881, 75.969], [-105.705, 75.48], [-106.313, 75.005], [-109.7, 74.85], [-112.223, 74.417], [-113.744, 74.394], [-113.871, 74.72], [-111.794, 75.162], [-116.312, 75.043], [-117.71, 75.222], [-116.346, 76.199], [-115.405, 76.479], [-112.591, 76.141], [-110.814, 75.549], [-109.067, 75.473], [-110.497, 76.43], [-109.581, 76.794], [-108.549, 76.678], [-108.211, 76.202]]], [[[-94.684, 77.098], [-93.574, 76.776], [-91.605, 76.779], [-90.742, 76.45], [-90.97, 76.074], [-89.822, 75.848], [-89.187, 75.61], [-87.838, 75.566], [-86.379, 75.482], [-84.79, 75.699], [-82.753, 75.784], [-81.129, 75.714], [-80.058, 75.337], [-79.834, 74.923], [-80.458, 74.657], [-81.949, 74.442], [-83.229, 74.564], [-86.097, 74.41], [-88.15, 74.392], [-89.765, 74.516], [-92.422, 74.838], [-92.768, 75.387], [-92.89, 75.883], [-93.894, 76.319], [-95.962, 76.441], [-97.121, 76.751], [-96.745, 77.161], [-94.684, 77.098]]], [[[-116.199, 77.645], [-116.336, 76.877], [-117.106, 76.53], [-118.04, 76.481], [-119.899, 76.053], [-121.5, 75.9], [-122.855, 76.117], [-122.855, 76.117], [-121.158, 76.865], [-119.104, 77.512], [-117.57, 77.498], [-116.199, 77.645]]], [[[-93.84, 77.52], [-94.296, 77.491], [-96.17, 77.555], [-96.436, 77.835], [-94.423, 77.82], [-93.721, 77.634], [-93.84, 77.52]]], [[[-110.187, 77.697], [-112.051, 77.409], [-113.534, 77.732], [-112.725, 78.051], [-111.264, 78.153], [-109.854, 77.996], [-110.187, 77.697]]], [[[-109.663, 78.602], [-110.881, 78.407], [-112.542, 78.408], [-112.526, 78.551], [-111.5, 78.85], [-110.964, 78.804], [-109.663, 78.602]]], [[[-95.83, 78.057], [-97.31, 77.851], [-98.124, 78.083], [-98.553, 78.458], [-98.632, 78.872], [-97.337, 78.832], [-96.754, 78.766], [-95.559, 78.418], [-95.83, 78.057]]], [[[-100.06, 78.325], [-99.671, 77.908], [-101.304, 78.019], [-102.95, 78.343], [-105.176, 78.38], [-104.21, 78.677], [-105.42, 78.918], [-105.492, 79.302], [-103.529, 79.165], [-100.825, 78.8], [-100.06, 78.325]]], [[[-87.02, 79.66], [-85.814, 79.337], [-87.188, 79.039], [-89.035, 78.287], [-90.804, 78.215], [-92.877, 78.343], [-93.951, 78.751], [-93.936, 79.114], [-93.145, 79.38], [-94.974, 79.372], [-96.076, 79.705], [-96.71, 80.158], [-96.016, 80.602], [-95.323, 80.907], [-94.298, 80.977], [-94.735, 81.206], [-92.41, 81.257], [-91.133, 80.723], [-89.45, 80.509], [-87.81, 80.32], [-87.02, 79.66]]], [[[-68.5, 83.106], [-65.827, 83.028], [-63.68, 82.9], [-61.85, 82.629], [-61.894, 82.362], [-64.334, 81.928], [-66.753, 81.725], [-67.658, 81.501], [-65.48, 81.507], [-67.84, 80.9], [-69.47, 80.617], [-71.18, 79.8], [-73.243, 79.634], [-73.88, 79.43], [-76.908, 79.323], [-75.529, 79.198], [-76.22, 79.019], [-75.393, 78.526], [-76.344, 78.183], [-77.889, 77.9], [-78.363, 77.509], [-79.76, 77.21], [-79.62, 76.983], [-77.911, 77.022], [-77.889, 76.778], [-80.561, 76.178], [-83.174, 76.454], [-86.112, 76.299], [-87.6, 76.42], [-89.491, 76.472], [-89.616, 76.952], [-87.767, 77.178], [-88.26, 77.9], [-87.65, 77.97], [-84.976, 77.539], [-86.34, 78.18], [-87.962, 78.372], [-87.152, 78.759], [-85.379, 78.997], [-85.095, 79.345], [-86.507, 79.736], [-86.932, 80.251], [-84.198, 80.208], [-83.409, 80.1], [-81.848, 80.464], [-84.1, 80.58], [-87.599, 80.516], [-89.367, 80.856], [-90.2, 81.26], [-91.368, 81.553], [-91.587, 81.894], [-90.1, 82.085], [-88.932, 82.118], [-86.97, 82.28], [-85.5, 82.652], [-84.26, 82.6], [-83.18, 82.32], [-82.42, 82.86], [-81.1, 83.02], [-79.307, 83.131], [-76.25, 83.172], [-75.719, 83.064], [-72.832, 83.233], [-70.666, 83.17], [-68.5, 83.106]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Switzerland`,
        originalName: `Switzerland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[9.594, 47.525], [9.633, 47.348], [9.48, 47.103], [9.932, 46.921], [10.443, 46.894], [10.363, 46.484], [9.923, 46.315], [9.183, 46.44], [8.966, 46.037], [8.49, 46.005], [8.317, 46.164], [7.756, 45.824], [7.274, 45.777], [6.844, 45.991], [6.5, 46.43], [6.023, 46.273], [6.037, 46.726], [6.769, 47.288], [6.737, 47.542], [7.192, 47.45], [7.467, 47.621], [8.317, 47.614], [8.523, 47.831], [9.594, 47.525]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Chile`,
        originalName: `Chile`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[-68.634, -52.636], [-68.633, -54.87], [-67.562, -54.87], [-66.96, -54.897], [-67.291, -55.301], [-68.149, -55.612], [-68.64, -55.58], [-69.232, -55.499], [-69.958, -55.198], [-71.006, -55.054], [-72.264, -54.495], [-73.285, -53.958], [-74.663, -52.837], [-73.838, -53.047], [-72.434, -53.715], [-71.108, -54.074], [-70.592, -53.616], [-70.267, -52.931], [-69.346, -52.518], [-68.634, -52.636]]], [[[-68.22, -21.494], [-67.828, -22.873], [-67.107, -22.736], [-66.985, -22.986], [-67.328, -24.025], [-68.418, -24.519], [-68.386, -26.185], [-68.595, -26.507], [-68.296, -26.899], [-69.001, -27.521], [-69.656, -28.459], [-70.014, -29.368], [-69.919, -30.336], [-70.535, -31.365], [-70.074, -33.091], [-69.815, -33.274], [-69.817, -34.194], [-70.388, -35.17], [-70.365, -36.005], [-71.122, -36.658], [-71.119, -37.577], [-70.815, -38.553], [-71.414, -38.916], [-71.681, -39.808], [-71.916, -40.832], [-71.747, -42.051], [-72.149, -42.255], [-71.915, -43.409], [-71.464, -43.788], [-71.794, -44.207], [-71.33, -44.408], [-71.223, -44.784], [-71.659, -44.974], [-71.552, -45.561], [-71.917, -46.885], [-72.447, -47.739], [-72.331, -48.244], [-72.648, -48.879], [-73.415, -49.318], [-73.328, -50.379], [-72.976, -50.741], [-72.31, -50.677], [-72.329, -51.426], [-71.915, -52.009], [-69.498, -52.143], [-68.572, -52.299], [-69.461, -52.292], [-69.943, -52.538], [-70.845, -52.899], [-71.006, -53.833], [-71.43, -53.856], [-72.558, -53.531], [-73.703, -52.835], [-73.703, -52.835], [-74.947, -52.263], [-75.26, -51.629], [-74.977, -51.043], [-75.48, -50.378], [-75.608, -48.674], [-75.183, -47.712], [-74.127, -46.939], [-75.644, -46.648], [-74.692, -45.764], [-74.352, -44.103], [-73.24, -44.455], [-72.718, -42.383], [-73.389, -42.118], [-73.701, -43.366], [-74.332, -43.225], [-74.018, -41.795], [-73.677, -39.942], [-73.218, -39.259], [-73.506, -38.283], [-73.588, -37.156], [-73.167, -37.124], [-72.553, -35.509], [-71.862, -33.909], [-71.438, -32.419], [-71.669, -30.921], [-71.37, -30.096], [-71.49, -28.861], [-70.905, -27.64], [-70.725, -25.706], [-70.404, -23.629], [-70.091, -21.393], [-70.164, -19.756], [-70.373, -18.348], [-69.858, -18.093], [-69.59, -17.58], [-69.1, -18.26], [-68.967, -18.982], [-68.442, -19.405], [-68.757, -20.373], [-68.22, -21.494]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `中国`,
        originalName: `China`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[110.339, 18.678], [109.475, 18.198], [108.655, 18.508], [108.626, 19.368], [109.119, 19.821], [110.212, 20.101], [110.787, 20.078], [111.01, 19.696], [110.571, 19.256], [110.339, 18.678]]], [[[127.657, 49.76], [129.398, 49.441], [130.582, 48.73], [130.987, 47.79], [132.507, 47.789], [133.374, 48.183], [135.026, 48.478], [134.501, 47.578], [134.112, 47.212], [133.77, 46.117], [133.097, 45.144], [131.883, 45.321], [131.025, 44.968], [131.289, 44.112], [131.145, 42.93], [130.634, 42.903], [130.64, 42.395], [129.994, 42.985], [129.597, 42.425], [128.052, 41.994], [128.208, 41.467], [127.344, 41.503], [126.869, 41.817], [126.182, 41.107], [125.08, 40.57], [124.266, 39.928], [122.868, 39.638], [122.131, 39.17], [121.055, 38.897], [121.586, 39.361], [121.377, 39.75], [122.169, 40.422], [121.64, 40.946], [120.769, 40.593], [119.64, 39.898], [119.023, 39.252], [118.043, 39.204], [117.533, 38.738], [118.06, 38.061], [118.878, 37.897], [118.912, 37.448], [119.703, 37.156], [120.823, 37.87], [121.711, 37.481], [122.358, 37.454], [122.52, 36.931], [121.104, 36.651], [120.637, 36.111], [119.665, 35.61], [119.151, 34.91], [120.228, 34.36], [120.62, 33.377], [121.229, 32.46], [121.908, 31.692], [121.892, 30.949], [121.264, 30.676], [121.504, 30.143], [122.092, 29.833], [121.938, 29.018], [121.684, 28.226], [121.126, 28.136], [120.395, 27.053], [119.585, 25.741], [118.657, 24.547], [117.282, 23.625], [115.891, 22.783], [114.764, 22.668], [114.153, 22.224], [113.807, 22.548], [113.241, 22.051], [111.844, 21.55], [110.785, 21.397], [110.444, 20.341], [109.89, 20.282], [109.628, 21.008], [109.864, 21.395], [108.523, 21.715], [108.05, 21.552], [107.043, 21.812], [106.567, 22.218], [106.725, 22.794], [105.811, 22.977], [105.329, 23.352], [104.477, 22.819], [103.505, 22.704], [102.707, 22.709], [102.17, 22.465], [101.652, 22.318], [101.803, 21.174], [101.27, 21.202], [101.18, 21.437], [101.15, 21.85], [100.417, 21.559], [99.983, 21.743], [99.241, 22.118], [99.532, 22.949], [98.899, 23.143], [98.66, 24.063], [97.605, 23.897], [97.725, 25.084], [98.672, 25.919], [98.712, 26.744], [98.683, 27.509], [98.246, 27.747], [97.912, 28.336], [97.327, 28.262], [96.249, 28.411], [96.587, 28.831], [96.118, 29.453], [95.405, 29.032], [94.566, 29.277], [93.413, 28.641], [92.503, 27.897], [91.697, 27.772], [91.259, 28.041], [90.731, 28.065], [90.016, 28.296], [89.476, 28.043], [88.814, 27.299], [88.73, 28.087], [88.12, 27.877], [86.955, 27.974], [85.823, 28.204], [85.012, 28.643], [84.235, 28.84], [83.899, 29.32], [83.337, 29.464], [82.328, 30.115], [81.526, 30.423], [81.111, 30.183], [79.721, 30.883], [78.739, 31.516], [78.458, 32.618], [79.176, 32.484], [79.209, 32.994], [78.811, 33.506], [78.912, 34.322], [77.837, 35.494], [76.193, 35.898], [75.897, 36.667], [75.158, 37.133], [74.98, 37.42], [74.83, 37.99], [74.865, 38.379], [74.258, 38.607], [73.929, 38.506], [73.675, 39.431], [73.96, 39.66], [73.822, 39.894], [74.777, 40.366], [75.468, 40.562], [76.526, 40.428], [76.904, 41.066], [78.187, 41.185], [78.544, 41.582], [80.119, 42.124], [80.26, 42.35], [80.18, 42.92], [80.866, 43.18], [79.966, 44.918], [81.947, 45.317], [82.459, 45.54], [83.18, 47.33], [85.164, 47.001], [85.72, 47.453], [85.768, 48.456], [86.599, 48.549], [87.36, 49.215], [87.751, 49.297], [88.014, 48.599], [88.854, 48.069], [90.281, 47.694], [90.971, 46.888], [90.586, 45.72], [90.946, 45.286], [92.134, 45.115], [93.481, 44.975], [94.689, 44.352], [95.307, 44.241], [95.762, 43.319], [96.349, 42.726], [97.452, 42.749], [99.516, 42.525], [100.846, 42.664], [101.833, 42.515], [103.312, 41.907], [104.522, 41.908], [104.965, 41.597], [106.129, 42.134], [107.745, 42.482], [109.244, 42.519], [110.412, 42.871], [111.13, 43.407], [111.83, 43.743], [111.668, 44.073], [111.348, 44.457], [111.873, 45.102], [112.436, 45.012], [113.464, 44.809], [114.46, 45.34], [115.985, 45.727], [116.718, 46.388], [117.422, 46.673], [118.874, 46.805], [119.663, 46.693], [119.773, 47.048], [118.867, 47.747], [118.064, 48.067], [117.296, 47.698], [116.309, 47.853], [115.743, 47.727], [115.485, 48.135], [116.192, 49.135], [116.679, 49.889], [117.879, 49.511], [119.288, 50.143], [119.279, 50.583], [120.182, 51.644], [120.738, 51.964], [120.726, 52.516], [120.177, 52.754], [121.003, 53.251], [122.246, 53.432], [123.572, 53.459], [125.068, 53.161], [125.946, 52.793], [126.564, 51.784], [126.939, 51.354], [127.287, 50.74], [127.657, 49.76]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Ivory Coast`,
        originalName: `Ivory Coast`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-2.856, 4.994], [-3.311, 4.984], [-4.009, 5.18], [-4.65, 5.168], [-5.834, 4.994], [-6.529, 4.705], [-7.519, 4.338], [-7.712, 4.365], [-7.635, 5.188], [-7.54, 5.313], [-7.57, 5.707], [-7.994, 6.126], [-8.311, 6.193], [-8.603, 6.468], [-8.385, 6.912], [-8.485, 7.395], [-8.439, 7.686], [-8.281, 7.687], [-8.222, 8.123], [-8.299, 8.316], [-8.203, 8.455], [-7.832, 8.576], [-8.079, 9.376], [-8.31, 9.79], [-8.229, 10.129], [-8.03, 10.207], [-7.9, 10.297], [-7.623, 10.147], [-6.851, 10.139], [-6.666, 10.431], [-6.494, 10.411], [-6.205, 10.524], [-6.05, 10.096], [-5.817, 10.223], [-5.404, 10.371], [-4.955, 10.153], [-4.78, 9.822], [-4.33, 9.611], [-3.98, 9.862], [-3.512, 9.9], [-2.827, 9.642], [-2.562, 8.22], [-2.984, 7.38], [-3.244, 6.25], [-2.811, 5.389], [-2.856, 4.994]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Cameroon`,
        originalName: `Cameroon`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[13.076, 2.267], [12.951, 2.322], [12.359, 2.193], [11.752, 2.327], [11.276, 2.261], [9.649, 2.284], [9.795, 3.073], [9.404, 3.735], [8.948, 3.904], [8.745, 4.352], [8.489, 4.496], [8.5, 4.772], [8.758, 5.48], [9.233, 6.444], [9.523, 6.453], [10.118, 7.039], [10.497, 7.055], [11.059, 6.644], [11.746, 6.981], [11.839, 7.397], [12.064, 7.8], [12.219, 8.306], [12.754, 8.718], [12.955, 9.418], [13.168, 9.641], [13.309, 10.16], [13.573, 10.799], [14.415, 11.572], [14.468, 11.905], [14.577, 12.085], [14.181, 12.484], [14.214, 12.802], [14.496, 12.859], [14.893, 12.219], [14.96, 11.556], [14.924, 10.891], [15.468, 9.982], [14.909, 9.992], [14.627, 9.921], [14.171, 10.021], [13.954, 9.549], [14.544, 8.966], [14.98, 8.796], [15.121, 8.382], [15.436, 7.693], [15.279, 7.422], [14.777, 6.408], [14.537, 6.227], [14.459, 5.452], [14.559, 5.031], [14.478, 4.733], [14.951, 4.21], [15.036, 3.851], [15.405, 3.335], [15.863, 3.014], [15.907, 2.557], [16.013, 2.268], [15.941, 1.728], [15.146, 1.964], [14.338, 2.228], [13.076, 2.267]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Democratic Republic of the Congo`,
        originalName: `Democratic Republic of the Congo`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[30.834, 3.509], [30.773, 2.34], [31.174, 2.204], [30.853, 1.849], [30.469, 1.584], [30.086, 1.062], [29.876, 0.597], [29.82, -0.205], [29.588, -0.587], [29.579, -1.341], [29.292, -1.62], [29.255, -2.215], [29.117, -2.292], [29.025, -2.839], [29.276, -3.294], [29.34, -4.5], [29.52, -5.42], [29.42, -5.94], [29.62, -6.52], [30.2, -7.08], [30.74, -8.34], [30.346, -8.238], [29.003, -8.407], [28.735, -8.527], [28.45, -9.165], [28.674, -9.606], [28.496, -10.79], [28.372, -11.794], [28.642, -11.972], [29.342, -12.361], [29.616, -12.179], [29.7, -13.257], [28.934, -13.249], [28.524, -12.699], [28.155, -12.272], [27.389, -12.133], [27.164, -11.609], [26.553, -11.924], [25.752, -11.785], [25.418, -11.331], [24.783, -11.239], [24.315, -11.263], [24.257, -10.952], [23.912, -10.927], [23.457, -10.868], [22.837, -11.018], [22.403, -10.993], [22.155, -11.085], [22.209, -9.895], [21.875, -9.524], [21.802, -8.909], [21.949, -8.306], [21.746, -7.92], [21.728, -7.291], [20.515, -7.3], [20.602, -6.939], [20.092, -6.943], [20.038, -7.116], [19.418, -7.155], [19.167, -7.738], [19.017, -7.988], [18.464, -7.847], [18.134, -7.988], [17.473, -8.069], [17.09, -7.546], [16.86, -7.222], [16.573, -6.623], [16.327, -5.877], [13.376, -5.864], [13.025, -5.984], [12.735, -5.966], [12.322, -6.1], [12.182, -5.79], [12.437, -5.684], [12.468, -5.248], [12.632, -4.991], [12.996, -4.781], [13.258, -4.883], [13.6, -4.5], [14.145, -4.51], [14.209, -4.793], [14.583, -4.97], [15.171, -4.344], [15.754, -3.855], [16.006, -3.535], [15.973, -2.712], [16.407, -1.741], [16.865, -1.226], [17.524, -0.744], [17.639, -0.425], [17.664, -0.058], [17.827, 0.289], [17.774, 0.856], [17.899, 1.742], [18.094, 2.366], [18.394, 2.9], [18.453, 3.504], [18.543, 4.202], [18.932, 4.71], [19.468, 5.032], [20.291, 4.692], [20.928, 4.323], [21.659, 4.224], [22.405, 4.029], [22.704, 4.633], [22.841, 4.71], [23.297, 4.61], [24.411, 5.109], [24.805, 4.897], [25.129, 4.927], [25.279, 5.17], [25.65, 5.256], [26.403, 5.151], [27.044, 5.128], [27.374, 5.234], [27.98, 4.408], [28.429, 4.287], [28.697, 4.455], [29.159, 4.389], [29.716, 4.601], [29.953, 4.174], [30.834, 3.509]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Republic of the Congo`,
        originalName: `Republic of the Congo`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[12.996, -4.781], [12.621, -4.438], [12.319, -4.606], [11.915, -5.038], [11.094, -3.979], [11.855, -3.427], [11.478, -2.766], [11.821, -2.514], [12.496, -2.392], [12.575, -1.949], [13.11, -2.429], [13.992, -2.471], [14.299, -1.998], [14.425, -1.333], [14.316, -0.553], [13.843, 0.039], [14.276, 1.197], [14.027, 1.396], [13.283, 1.314], [13.003, 1.831], [13.076, 2.267], [14.338, 2.228], [15.146, 1.964], [15.941, 1.728], [16.013, 2.268], [16.537, 3.198], [17.133, 3.728], [17.81, 3.56], [18.453, 3.504], [18.394, 2.9], [18.094, 2.366], [17.899, 1.742], [17.774, 0.856], [17.827, 0.289], [17.664, -0.058], [17.639, -0.425], [17.524, -0.744], [16.865, -1.226], [16.407, -1.741], [15.973, -2.712], [16.006, -3.535], [15.754, -3.855], [15.171, -4.344], [14.583, -4.97], [14.209, -4.793], [14.145, -4.51], [13.6, -4.5], [13.258, -4.883], [12.996, -4.781]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Colombia`,
        originalName: `Colombia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-75.373, -0.152], [-75.801, 0.085], [-76.292, 0.416], [-76.576, 0.257], [-77.425, 0.396], [-77.669, 0.826], [-77.855, 0.81], [-78.855, 1.381], [-78.991, 1.691], [-78.618, 1.766], [-78.662, 2.267], [-78.428, 2.63], [-77.932, 2.697], [-77.51, 3.325], [-77.128, 3.85], [-77.496, 4.088], [-77.308, 4.668], [-77.533, 5.583], [-77.319, 5.845], [-77.477, 6.691], [-77.882, 7.224], [-77.753, 7.71], [-77.431, 7.638], [-77.243, 7.935], [-77.475, 8.524], [-77.353, 8.671], [-76.837, 8.639], [-76.086, 9.337], [-75.675, 9.443], [-75.665, 9.774], [-75.48, 10.619], [-74.907, 11.083], [-74.277, 11.102], [-74.197, 11.31], [-73.415, 11.227], [-72.628, 11.732], [-72.238, 11.956], [-71.754, 12.437], [-71.4, 12.376], [-71.137, 12.113], [-71.332, 11.776], [-71.974, 11.609], [-72.228, 11.109], [-72.615, 10.822], [-72.905, 10.45], [-73.028, 9.737], [-73.305, 9.152], [-72.789, 9.085], [-72.66, 8.625], [-72.44, 8.405], [-72.361, 8.003], [-72.48, 7.633], [-72.444, 7.424], [-72.198, 7.34], [-71.96, 6.992], [-70.674, 7.088], [-70.093, 6.96], [-69.389, 6.1], [-68.985, 6.207], [-68.265, 6.153], [-67.695, 6.267], [-67.341, 6.095], [-67.522, 5.557], [-67.745, 5.221], [-67.823, 4.504], [-67.622, 3.839], [-67.338, 3.542], [-67.303, 3.318], [-67.81, 2.821], [-67.447, 2.6], [-67.181, 2.251], [-66.876, 1.253], [-67.065, 1.13], [-67.26, 1.72], [-67.538, 2.037], [-67.869, 1.692], [-69.817, 1.715], [-69.805, 1.089], [-69.219, 0.986], [-69.252, 0.603], [-69.452, 0.706], [-70.016, 0.541], [-70.021, -0.185], [-69.577, -0.55], [-69.42, -1.123], [-69.444, -1.556], [-69.894, -4.298], [-70.394, -3.767], [-70.693, -3.743], [-70.048, -2.725], [-70.813, -2.257], [-71.414, -2.343], [-71.775, -2.17], [-72.326, -2.434], [-73.07, -2.309], [-73.66, -1.26], [-74.122, -1.003], [-74.442, -0.531], [-75.107, -0.057], [-75.373, -0.152]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Costa Rica`,
        originalName: `Costa Rica`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-82.966, 8.225], [-83.508, 8.447], [-83.711, 8.657], [-83.596, 8.83], [-83.633, 9.051], [-83.91, 9.291], [-84.303, 9.487], [-84.648, 9.616], [-84.713, 9.908], [-84.976, 10.087], [-84.911, 9.796], [-85.111, 9.557], [-85.339, 9.835], [-85.661, 9.933], [-85.797, 10.135], [-85.792, 10.439], [-85.659, 10.754], [-85.942, 10.895], [-85.713, 11.088], [-85.562, 11.217], [-84.903, 10.952], [-84.673, 11.083], [-84.356, 10.999], [-84.19, 10.793], [-83.895, 10.727], [-83.656, 10.939], [-83.402, 10.395], [-83.016, 9.993], [-82.546, 9.566], [-82.933, 9.477], [-82.927, 9.074], [-82.719, 8.926], [-82.869, 8.807], [-82.83, 8.626], [-82.913, 8.424], [-82.966, 8.225]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Cuba`,
        originalName: `Cuba`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-82.268, 23.189], [-81.404, 23.117], [-80.619, 23.106], [-79.68, 22.765], [-79.281, 22.399], [-78.347, 22.512], [-77.993, 22.277], [-77.146, 21.658], [-76.524, 21.207], [-76.195, 21.221], [-75.598, 21.017], [-75.671, 20.735], [-74.934, 20.694], [-74.178, 20.285], [-74.297, 20.05], [-74.962, 19.923], [-75.635, 19.874], [-76.324, 19.953], [-77.755, 19.855], [-77.085, 20.413], [-77.493, 20.673], [-78.137, 20.74], [-78.483, 21.029], [-78.72, 21.598], [-79.285, 21.559], [-80.217, 21.827], [-80.518, 22.037], [-81.821, 22.192], [-82.17, 22.387], [-81.795, 22.637], [-82.776, 22.688], [-83.494, 22.169], [-83.909, 22.155], [-84.052, 21.911], [-84.547, 21.801], [-84.975, 21.896], [-84.447, 22.205], [-84.23, 22.566], [-83.778, 22.788], [-83.268, 22.983], [-82.51, 23.079], [-82.268, 23.189]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Northern Cyprus`,
        originalName: `Northern Cyprus`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[32.732, 35.14], [32.802, 35.146], [32.947, 35.387], [33.667, 35.373], [34.576, 35.672], [33.901, 35.246], [33.974, 35.059], [33.866, 35.094], [33.675, 35.018], [33.526, 35.039], [33.476, 35], [33.456, 35.101], [33.384, 35.163], [33.191, 35.173], [32.92, 35.088], [32.732, 35.14]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Cyprus`,
        originalName: `Cyprus`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[33.974, 35.059], [34.005, 34.978], [32.98, 34.572], [32.49, 34.702], [32.257, 35.103], [32.732, 35.14], [32.92, 35.088], [33.191, 35.173], [33.384, 35.163], [33.456, 35.101], [33.476, 35], [33.526, 35.039], [33.675, 35.018], [33.866, 35.094], [33.974, 35.059]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Czech Republic`,
        originalName: `Czech Republic`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[16.96, 48.597], [16.499, 48.786], [16.03, 48.734], [15.253, 49.039], [14.901, 48.964], [14.339, 48.555], [13.596, 48.877], [13.031, 49.307], [12.521, 49.547], [12.415, 49.969], [12.24, 50.266], [12.967, 50.484], [13.338, 50.733], [14.056, 50.927], [14.307, 51.117], [14.571, 51.002], [15.017, 51.107], [15.491, 50.785], [16.239, 50.698], [16.176, 50.423], [16.719, 50.216], [16.869, 50.474], [17.555, 50.362], [17.649, 50.049], [18.393, 49.989], [18.853, 49.496], [18.555, 49.495], [18.4, 49.315], [18.17, 49.272], [18.105, 49.044], [17.914, 48.996], [17.886, 48.903], [17.545, 48.8], [17.102, 48.817], [16.96, 48.597]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Germany`,
        originalName: `Germany`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[9.922, 54.983], [9.94, 54.597], [10.95, 54.364], [10.939, 54.009], [11.956, 54.196], [12.518, 54.47], [13.647, 54.076], [14.12, 53.757], [14.353, 53.248], [14.075, 52.981], [14.438, 52.625], [14.685, 52.09], [14.607, 51.745], [15.017, 51.107], [14.571, 51.002], [14.307, 51.117], [14.056, 50.927], [13.338, 50.733], [12.967, 50.484], [12.24, 50.266], [12.415, 49.969], [12.521, 49.547], [13.031, 49.307], [13.596, 48.877], [13.243, 48.416], [12.884, 48.289], [13.026, 47.638], [12.933, 47.468], [12.621, 47.672], [12.141, 47.703], [11.426, 47.524], [10.545, 47.566], [10.402, 47.302], [9.896, 47.58], [9.594, 47.525], [8.523, 47.831], [8.317, 47.614], [7.467, 47.621], [7.594, 48.333], [8.099, 49.018], [6.658, 49.202], [6.186, 49.464], [6.243, 49.902], [6.043, 50.128], [6.157, 50.804], [5.989, 51.852], [6.589, 51.852], [6.843, 52.228], [7.092, 53.144], [6.905, 53.482], [7.1, 53.694], [7.936, 53.748], [8.122, 53.528], [8.801, 54.021], [8.572, 54.396], [8.526, 54.963], [9.282, 54.831], [9.922, 54.983]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Djibouti`,
        originalName: `Djibouti`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[43.081, 12.7], [43.318, 12.39], [43.286, 11.975], [42.716, 11.736], [43.145, 11.462], [42.777, 10.927], [42.555, 11.105], [42.314, 11.034], [41.756, 11.051], [41.74, 11.355], [41.662, 11.631], [42, 12.1], [42.352, 12.542], [42.78, 12.455], [43.081, 12.7]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Denmark`,
        originalName: `Denmark`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[12.69, 55.61], [12.09, 54.8], [11.044, 55.365], [10.904, 55.78], [12.371, 56.111], [12.69, 55.61]]], [[[10.912, 56.459], [10.668, 56.081], [10.37, 56.19], [9.65, 55.47], [9.922, 54.983], [9.282, 54.831], [8.526, 54.963], [8.12, 55.518], [8.09, 56.54], [8.257, 56.81], [8.543, 57.11], [9.424, 57.172], [9.776, 57.448], [10.58, 57.73], [10.546, 57.216], [10.25, 56.89], [10.37, 56.61], [10.912, 56.459]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Dominican Republic`,
        originalName: `Dominican Republic`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-71.712, 19.714], [-71.587, 19.885], [-70.807, 19.88], [-70.214, 19.623], [-69.951, 19.648], [-69.769, 19.293], [-69.222, 19.313], [-69.254, 19.015], [-68.809, 18.979], [-68.318, 18.612], [-68.689, 18.205], [-69.165, 18.423], [-69.624, 18.381], [-69.953, 18.428], [-70.133, 18.246], [-70.517, 18.184], [-70.669, 18.427], [-71, 18.283], [-71.4, 17.599], [-71.658, 17.758], [-71.708, 18.045], [-71.688, 18.317], [-71.945, 18.617], [-71.701, 18.785], [-71.625, 19.17], [-71.712, 19.714]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Algeria`,
        originalName: `Algeria`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[12, 23.472], [8.573, 21.566], [5.678, 19.601], [4.267, 19.155], [3.158, 19.057], [3.147, 19.694], [2.684, 19.856], [2.061, 20.142], [1.823, 20.611], [-1.55, 22.793], [-4.923, 24.975], [-8.684, 27.396], [-8.665, 27.589], [-8.666, 27.656], [-8.674, 28.841], [-7.059, 29.579], [-6.061, 29.732], [-5.242, 30], [-4.86, 30.501], [-3.69, 30.897], [-3.647, 31.637], [-3.069, 31.724], [-2.617, 32.094], [-1.308, 32.263], [-1.125, 32.652], [-1.388, 32.864], [-1.733, 33.92], [-1.793, 34.528], [-2.17, 35.168], [-1.209, 35.715], [-0.127, 35.889], [0.504, 36.301], [1.467, 36.606], [3.162, 36.784], [4.816, 36.865], [5.32, 36.717], [6.262, 37.111], [7.33, 37.118], [7.737, 36.886], [8.421, 36.946], [8.218, 36.433], [8.376, 35.48], [8.141, 34.655], [7.524, 34.097], [7.613, 33.344], [8.43, 32.748], [8.439, 32.506], [9.056, 32.103], [9.482, 30.308], [9.806, 29.425], [9.86, 28.96], [9.684, 28.144], [9.756, 27.688], [9.629, 27.141], [9.716, 26.512], [9.319, 26.094], [9.911, 25.365], [9.948, 24.937], [10.304, 24.379], [10.771, 24.563], [11.561, 24.098], [12, 23.472]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Ecuador`,
        originalName: `Ecuador`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-80.303, -3.405], [-79.77, -2.658], [-79.987, -2.221], [-80.369, -2.685], [-80.968, -2.247], [-80.765, -1.965], [-80.934, -1.057], [-80.583, -0.907], [-80.399, -0.284], [-80.021, 0.36], [-80.091, 0.768], [-79.543, 0.983], [-78.855, 1.381], [-77.855, 0.81], [-77.669, 0.826], [-77.425, 0.396], [-76.576, 0.257], [-76.292, 0.416], [-75.801, 0.085], [-75.373, -0.152], [-75.234, -0.911], [-75.545, -1.562], [-76.635, -2.609], [-77.838, -3.003], [-78.451, -3.873], [-78.64, -4.548], [-79.205, -4.959], [-79.625, -4.454], [-80.029, -4.346], [-80.442, -4.426], [-80.469, -4.059], [-80.184, -3.821], [-80.303, -3.405]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Egypt`,
        originalName: `Egypt`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[34.923, 29.501], [34.642, 29.099], [34.427, 28.344], [34.155, 27.823], [33.921, 27.649], [33.588, 27.971], [33.137, 28.418], [32.423, 29.851], [32.32, 29.76], [32.735, 28.705], [33.349, 27.7], [34.105, 26.142], [34.474, 25.599], [34.795, 25.034], [35.692, 23.927], [35.494, 23.752], [35.526, 23.102], [36.691, 22.205], [36.866, 22], [32.9, 22], [29.02, 22], [25, 22], [25, 25.683], [25, 29.239], [24.7, 30.044], [24.958, 30.662], [24.803, 31.089], [25.165, 31.569], [26.495, 31.586], [27.458, 31.321], [28.45, 31.026], [28.914, 30.87], [29.683, 31.187], [30.095, 31.473], [30.977, 31.556], [31.688, 31.43], [31.96, 30.934], [32.192, 31.26], [32.994, 31.024], [33.773, 30.967], [34.265, 31.219], [34.923, 29.501]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Eritrea`,
        originalName: `Eritrea`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[42.352, 12.542], [42.01, 12.866], [41.599, 13.452], [41.155, 13.773], [40.897, 14.119], [40.026, 14.52], [39.341, 14.532], [39.099, 14.741], [38.513, 14.505], [37.906, 14.959], [37.594, 14.213], [36.43, 14.422], [36.323, 14.822], [36.754, 16.292], [36.853, 16.957], [37.167, 17.263], [37.904, 17.428], [38.41, 17.998], [38.991, 16.841], [39.266, 15.923], [39.814, 15.436], [41.179, 14.491], [41.735, 13.921], [42.277, 13.344], [42.59, 13], [43.081, 12.7], [42.78, 12.455], [42.352, 12.542]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Spain`,
        originalName: `Spain`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-9.035, 41.881], [-8.984, 42.593], [-9.393, 43.027], [-7.978, 43.748], [-6.754, 43.568], [-5.412, 43.574], [-4.348, 43.403], [-3.518, 43.456], [-1.901, 43.423], [-1.503, 43.034], [0.338, 42.58], [0.702, 42.796], [1.827, 42.343], [2.986, 42.473], [3.039, 41.892], [2.092, 41.226], [0.811, 41.015], [0.721, 40.678], [0.107, 40.124], [-0.279, 39.31], [0.111, 38.739], [-0.467, 38.292], [-0.683, 37.642], [-1.438, 37.443], [-2.146, 36.674], [-3.416, 36.659], [-4.369, 36.678], [-4.995, 36.325], [-5.377, 35.947], [-5.866, 36.03], [-6.237, 36.368], [-6.52, 36.943], [-7.454, 37.098], [-7.537, 37.429], [-7.167, 37.804], [-7.029, 38.076], [-7.374, 38.373], [-7.098, 39.03], [-7.499, 39.63], [-7.067, 39.712], [-7.026, 40.185], [-6.864, 40.331], [-6.851, 41.111], [-6.389, 41.382], [-6.669, 41.883], [-7.251, 41.918], [-7.423, 41.792], [-8.013, 41.791], [-8.264, 42.28], [-8.672, 42.135], [-9.035, 41.881]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Estonia`,
        originalName: `Estonia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[24.313, 57.793], [24.429, 58.383], [24.061, 58.257], [23.427, 58.613], [23.34, 59.187], [24.604, 59.466], [25.864, 59.611], [26.949, 59.446], [27.981, 59.475], [28.132, 59.301], [27.42, 58.725], [27.717, 57.792], [27.288, 57.475], [26.464, 57.476], [25.603, 57.848], [25.165, 57.97], [24.313, 57.793]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Ethiopia`,
        originalName: `Ethiopia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[37.906, 14.959], [38.513, 14.505], [39.099, 14.741], [39.341, 14.532], [40.026, 14.52], [40.897, 14.119], [41.155, 13.773], [41.599, 13.452], [42.01, 12.866], [42.352, 12.542], [42, 12.1], [41.662, 11.631], [41.74, 11.355], [41.756, 11.051], [42.314, 11.034], [42.555, 11.105], [42.777, 10.927], [42.559, 10.573], [42.928, 10.022], [43.297, 9.54], [43.679, 9.184], [46.948, 7.997], [47.789, 8.003], [44.964, 5.002], [43.661, 4.958], [42.77, 4.253], [42.129, 4.234], [41.855, 3.919], [41.172, 3.919], [40.768, 4.257], [39.855, 3.839], [39.559, 3.422], [38.893, 3.501], [38.671, 3.616], [38.437, 3.589], [38.121, 3.599], [36.855, 4.448], [36.159, 4.448], [35.817, 4.777], [35.817, 5.338], [35.298, 5.506], [34.707, 6.594], [34.25, 6.826], [34.075, 7.226], [33.568, 7.713], [32.954, 7.785], [33.295, 8.355], [33.825, 8.379], [33.975, 8.685], [33.962, 9.584], [34.257, 10.63], [34.731, 10.91], [34.832, 11.319], [35.26, 12.083], [35.864, 12.578], [36.27, 13.563], [36.43, 14.422], [37.594, 14.213], [37.906, 14.959]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Finland`,
        originalName: `Finland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[28.592, 69.065], [28.446, 68.365], [29.977, 67.698], [29.055, 66.944], [30.218, 65.806], [29.544, 64.949], [30.445, 64.204], [30.036, 63.553], [31.516, 62.868], [31.14, 62.358], [30.211, 61.78], [28.07, 60.504], [26.255, 60.424], [24.497, 60.057], [22.87, 59.846], [22.291, 60.392], [21.322, 60.72], [21.545, 61.705], [21.059, 62.607], [21.536, 63.19], [22.443, 63.818], [24.731, 64.902], [25.398, 65.111], [25.294, 65.534], [23.903, 66.007], [23.566, 66.396], [23.539, 67.936], [21.979, 68.617], [20.646, 69.106], [21.245, 69.37], [22.356, 68.842], [23.662, 68.891], [24.736, 68.65], [25.689, 69.092], [26.18, 69.825], [27.732, 70.164], [29.016, 69.766], [28.592, 69.065]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Fiji`,
        originalName: `Fiji`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[178.374, -17.34], [178.718, -17.628], [178.553, -18.151], [177.933, -18.288], [177.381, -18.164], [177.285, -17.725], [177.671, -17.381], [178.126, -17.505], [178.374, -17.34]]], [[[179.364, -16.801], [178.725, -17.012], [178.597, -16.639], [179.097, -16.434], [179.414, -16.379], [180, -16.067], [180, -16.555], [179.364, -16.801]]], [[[-179.917, -16.502], [-180, -16.555], [-180, -16.067], [-179.793, -16.021], [-179.917, -16.502]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Falkland Islands`,
        originalName: `Falkland Islands`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-61.2, -51.85], [-60, -51.25], [-59.15, -51.5], [-58.55, -51.1], [-57.75, -51.55], [-58.05, -51.9], [-59.4, -52.2], [-59.85, -51.85], [-60.7, -52.3], [-61.2, -51.85]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `法国`,
        originalName: `France`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[9.56, 42.152], [9.23, 41.38], [8.776, 41.584], [8.544, 42.257], [8.746, 42.628], [9.39, 43.01], [9.56, 42.152]]], [[[3.588, 50.379], [4.286, 49.907], [4.799, 49.985], [5.674, 49.529], [5.898, 49.443], [6.186, 49.464], [6.658, 49.202], [8.099, 49.018], [7.594, 48.333], [7.467, 47.621], [7.192, 47.45], [6.737, 47.542], [6.769, 47.288], [6.037, 46.726], [6.023, 46.273], [6.5, 46.43], [6.844, 45.991], [6.802, 45.709], [7.097, 45.333], [6.75, 45.029], [7.008, 44.255], [7.55, 44.128], [7.435, 43.694], [6.529, 43.129], [4.557, 43.4], [3.1, 43.075], [2.986, 42.473], [1.827, 42.343], [0.702, 42.796], [0.338, 42.58], [-1.503, 43.034], [-1.901, 43.423], [-1.384, 44.023], [-1.194, 46.015], [-2.226, 47.064], [-2.963, 47.57], [-4.492, 47.955], [-4.592, 48.684], [-3.296, 48.902], [-1.617, 48.644], [-1.933, 49.776], [-0.989, 49.347], [1.339, 50.127], [1.639, 50.947], [2.514, 51.149], [2.658, 50.797], [3.123, 50.78], [3.588, 50.379]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Gabon`,
        originalName: `Gabon`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[11.094, -3.979], [10.066, -2.969], [9.405, -2.144], [8.798, -1.111], [8.83, -0.779], [9.048, -0.459], [9.291, 0.269], [9.493, 1.01], [9.83, 1.068], [11.285, 1.058], [11.276, 2.261], [11.752, 2.327], [12.359, 2.193], [12.951, 2.322], [13.076, 2.267], [13.003, 1.831], [13.283, 1.314], [14.027, 1.396], [14.276, 1.197], [13.843, 0.039], [14.316, -0.553], [14.425, -1.333], [14.299, -1.998], [13.992, -2.471], [13.11, -2.429], [12.575, -1.949], [12.496, -2.392], [11.821, -2.514], [11.478, -2.766], [11.855, -3.427], [11.094, -3.979]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `United Kingdom`,
        originalName: `United Kingdom`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[-5.662, 54.555], [-6.198, 53.868], [-6.954, 54.074], [-7.572, 54.06], [-7.366, 54.596], [-7.572, 55.132], [-6.734, 55.173], [-5.662, 54.555]]], [[[-3.005, 58.635], [-4.074, 57.553], [-3.055, 57.69], [-1.959, 57.685], [-2.22, 56.87], [-3.119, 55.974], [-2.085, 55.91], [-2.006, 55.805], [-1.115, 54.625], [-0.43, 54.464], [0.185, 53.325], [0.47, 52.93], [1.682, 52.74], [1.56, 52.1], [1.051, 51.807], [1.45, 51.289], [0.55, 50.766], [-0.788, 50.775], [-2.49, 50.5], [-2.956, 50.697], [-3.617, 50.228], [-4.543, 50.342], [-5.245, 49.96], [-5.777, 50.16], [-4.31, 51.21], [-3.415, 51.426], [-3.423, 51.427], [-4.984, 51.593], [-5.267, 51.991], [-4.222, 52.301], [-4.77, 52.84], [-4.58, 53.495], [-3.094, 53.405], [-3.092, 53.404], [-2.945, 53.985], [-3.615, 54.601], [-3.63, 54.615], [-4.844, 54.791], [-5.083, 55.062], [-4.719, 55.508], [-5.048, 55.784], [-5.586, 55.311], [-5.645, 56.275], [-6.15, 56.785], [-5.787, 57.819], [-5.01, 58.63], [-4.211, 58.551], [-3.005, 58.635]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Georgia`,
        originalName: `Georgia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[41.554, 41.536], [41.703, 41.963], [41.453, 42.645], [40.875, 43.014], [40.321, 43.129], [39.955, 43.435], [40.077, 43.553], [40.922, 43.382], [42.394, 43.22], [43.756, 42.741], [43.931, 42.555], [44.538, 42.712], [45.47, 42.503], [45.776, 42.092], [46.405, 41.861], [46.145, 41.723], [46.638, 41.182], [46.502, 41.064], [45.963, 41.124], [45.217, 41.411], [44.972, 41.248], [43.583, 41.092], [42.62, 41.583], [41.554, 41.536]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Ghana`,
        originalName: `Ghana`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[1.06, 5.929], [-0.508, 5.343], [-1.064, 5.001], [-1.965, 4.71], [-2.856, 4.994], [-2.811, 5.389], [-3.244, 6.25], [-2.984, 7.38], [-2.562, 8.22], [-2.827, 9.642], [-2.964, 10.395], [-2.94, 10.963], [-1.203, 11.01], [-0.762, 10.937], [-0.439, 11.098], [0.024, 11.019], [-0.05, 10.707], [0.368, 10.191], [0.366, 9.465], [0.461, 8.677], [0.712, 8.312], [0.491, 7.412], [0.57, 6.914], [0.837, 6.28], [1.06, 5.929]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Guinea`,
        originalName: `Guinea`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-8.439, 7.686], [-8.722, 7.712], [-8.926, 7.309], [-9.209, 7.314], [-9.403, 7.527], [-9.337, 7.929], [-9.755, 8.541], [-10.017, 8.429], [-10.23, 8.406], [-10.505, 8.349], [-10.494, 8.716], [-10.655, 8.977], [-10.622, 9.268], [-10.839, 9.688], [-11.117, 10.046], [-11.917, 10.047], [-12.15, 9.859], [-12.426, 9.836], [-12.597, 9.62], [-12.712, 9.343], [-13.247, 8.903], [-13.685, 9.495], [-14.074, 9.886], [-14.33, 10.016], [-14.58, 10.214], [-14.693, 10.656], [-14.84, 10.877], [-15.13, 11.04], [-14.686, 11.528], [-14.382, 11.509], [-14.121, 11.677], [-13.901, 11.679], [-13.743, 11.811], [-13.828, 12.143], [-13.719, 12.247], [-13.7, 12.586], [-13.218, 12.576], [-12.499, 12.332], [-12.279, 12.354], [-12.204, 12.466], [-11.658, 12.387], [-11.514, 12.443], [-11.456, 12.077], [-11.298, 12.078], [-11.037, 12.211], [-10.871, 12.178], [-10.593, 11.924], [-10.165, 11.844], [-9.891, 12.06], [-9.568, 12.194], [-9.328, 12.334], [-9.127, 12.308], [-8.905, 12.088], [-8.786, 11.813], [-8.376, 11.394], [-8.581, 11.136], [-8.62, 10.811], [-8.407, 10.909], [-8.282, 10.793], [-8.335, 10.495], [-8.03, 10.207], [-8.229, 10.129], [-8.31, 9.79], [-8.079, 9.376], [-7.832, 8.576], [-8.203, 8.455], [-8.299, 8.316], [-8.222, 8.123], [-8.281, 7.687], [-8.439, 7.686]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Gambia`,
        originalName: `Gambia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-16.842, 13.151], [-16.714, 13.595], [-15.625, 13.624], [-15.399, 13.86], [-15.082, 13.876], [-14.687, 13.63], [-14.377, 13.626], [-14.047, 13.794], [-13.845, 13.505], [-14.278, 13.281], [-14.712, 13.298], [-15.141, 13.51], [-15.512, 13.279], [-15.691, 13.27], [-15.931, 13.13], [-16.842, 13.151]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Guinea Bissau`,
        originalName: `Guinea Bissau`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-15.13, 11.04], [-15.664, 11.458], [-16.085, 11.525], [-16.315, 11.807], [-16.309, 11.959], [-16.614, 12.171], [-16.677, 12.385], [-16.148, 12.548], [-15.817, 12.516], [-15.548, 12.628], [-13.7, 12.586], [-13.719, 12.247], [-13.828, 12.143], [-13.743, 11.811], [-13.901, 11.679], [-14.121, 11.677], [-14.382, 11.509], [-14.686, 11.528], [-15.13, 11.04]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Equatorial Guinea`,
        originalName: `Equatorial Guinea`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[9.493, 1.01], [9.306, 1.161], [9.649, 2.284], [11.276, 2.261], [11.285, 1.058], [9.83, 1.068], [9.493, 1.01]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Greece`,
        originalName: `Greece`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[23.7, 35.705], [24.247, 35.368], [25.025, 35.425], [25.769, 35.354], [25.745, 35.18], [26.29, 35.3], [26.165, 35.005], [24.725, 34.92], [24.735, 35.085], [23.515, 35.28], [23.7, 35.705]]], [[[26.604, 41.562], [26.295, 40.936], [26.057, 40.824], [25.448, 40.853], [24.926, 40.947], [23.715, 40.687], [24.408, 40.125], [23.9, 39.962], [23.343, 39.961], [22.814, 40.476], [22.626, 40.257], [22.85, 39.659], [23.35, 39.19], [22.973, 38.971], [23.53, 38.51], [24.025, 38.22], [24.04, 37.655], [23.115, 37.92], [23.41, 37.41], [22.775, 37.305], [23.154, 36.423], [22.49, 36.41], [21.67, 36.845], [21.295, 37.645], [21.12, 38.31], [20.73, 38.77], [20.218, 39.34], [20.15, 39.625], [20.615, 40.11], [20.675, 40.435], [21, 40.58], [21.02, 40.843], [21.674, 40.931], [22.055, 41.15], [22.597, 41.13], [22.762, 41.305], [22.952, 41.338], [23.692, 41.309], [24.493, 41.584], [25.197, 41.234], [26.106, 41.329], [26.117, 41.827], [26.604, 41.562]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Greenland`,
        originalName: `Greenland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-46.764, 82.628], [-43.406, 83.225], [-39.898, 83.18], [-38.622, 83.549], [-35.088, 83.645], [-27.1, 83.52], [-20.845, 82.727], [-22.692, 82.342], [-26.518, 82.298], [-31.9, 82.2], [-31.396, 82.022], [-27.857, 82.132], [-24.844, 81.787], [-22.903, 82.093], [-22.072, 81.734], [-23.17, 81.153], [-20.624, 81.525], [-15.768, 81.912], [-12.77, 81.719], [-12.209, 81.292], [-16.285, 80.58], [-16.85, 80.35], [-20.046, 80.177], [-17.73, 80.129], [-18.9, 79.4], [-19.705, 78.751], [-19.674, 77.639], [-18.473, 76.986], [-20.035, 76.944], [-21.679, 76.628], [-19.834, 76.098], [-19.599, 75.248], [-20.668, 75.156], [-19.373, 74.296], [-21.594, 74.224], [-20.435, 73.817], [-20.762, 73.464], [-22.172, 73.31], [-23.566, 73.307], [-22.313, 72.629], [-22.3, 72.184], [-24.278, 72.598], [-24.793, 72.33], [-23.443, 72.08], [-22.133, 71.469], [-21.754, 70.664], [-23.536, 70.471], [-24.307, 70.856], [-25.543, 71.431], [-25.201, 70.752], [-26.363, 70.226], [-23.727, 70.184], [-22.349, 70.129], [-25.029, 69.259], [-27.747, 68.47], [-30.674, 68.125], [-31.777, 68.121], [-32.811, 67.735], [-34.202, 66.68], [-36.353, 65.979], [-37.044, 65.938], [-38.375, 65.692], [-39.812, 65.458], [-40.669, 64.84], [-40.683, 64.139], [-41.189, 63.482], [-42.819, 62.682], [-42.417, 61.901], [-42.866, 61.074], [-43.378, 60.098], [-44.788, 60.037], [-46.264, 60.853], [-48.263, 60.858], [-49.233, 61.407], [-49.9, 62.383], [-51.633, 63.627], [-52.14, 64.278], [-52.277, 65.177], [-53.662, 66.1], [-53.302, 66.837], [-53.969, 67.189], [-52.98, 68.358], [-51.475, 68.73], [-51.08, 69.148], [-50.871, 69.929], [-52.014, 69.575], [-52.558, 69.426], [-53.456, 69.284], [-54.683, 69.61], [-54.75, 70.289], [-54.359, 70.821], [-53.431, 70.836], [-51.39, 70.57], [-53.109, 71.205], [-54.004, 71.547], [-55, 71.407], [-55.835, 71.654], [-54.718, 72.586], [-55.326, 72.959], [-56.12, 73.65], [-57.324, 74.71], [-58.597, 75.099], [-58.585, 75.517], [-61.269, 76.102], [-63.392, 76.175], [-66.064, 76.135], [-68.504, 76.061], [-69.665, 76.38], [-71.403, 77.009], [-68.777, 77.323], [-66.764, 77.376], [-71.043, 77.636], [-73.297, 78.044], [-73.159, 78.433], [-69.373, 78.914], [-65.711, 79.394], [-65.324, 79.758], [-68.023, 80.117], [-67.151, 80.516], [-63.689, 81.214], [-62.234, 81.321], [-62.651, 81.77], [-60.282, 82.034], [-57.207, 82.191], [-54.134, 82.2], [-53.043, 81.888], [-50.391, 82.439], [-48.004, 82.065], [-46.6, 81.986], [-44.523, 81.661], [-46.901, 82.2], [-46.764, 82.628]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Guatemala`,
        originalName: `Guatemala`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-90.096, 13.735], [-90.609, 13.91], [-91.232, 13.928], [-91.69, 14.126], [-92.228, 14.539], [-92.203, 14.83], [-92.087, 15.065], [-92.229, 15.251], [-91.748, 16.067], [-90.464, 16.07], [-90.439, 16.41], [-90.601, 16.471], [-90.712, 16.687], [-91.082, 16.918], [-91.454, 17.252], [-91.002, 17.255], [-91.002, 17.818], [-90.068, 17.819], [-89.143, 17.808], [-89.151, 17.016], [-89.229, 15.887], [-88.931, 15.887], [-88.605, 15.706], [-88.518, 15.855], [-88.225, 15.728], [-88.681, 15.346], [-89.155, 15.066], [-89.225, 14.874], [-89.146, 14.678], [-89.353, 14.424], [-89.587, 14.363], [-89.534, 14.245], [-89.722, 14.134], [-90.065, 13.882], [-90.096, 13.735]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `French Guiana`,
        originalName: `French Guiana`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-52.556, 2.505], [-52.94, 2.125], [-53.418, 2.053], [-53.555, 2.335], [-53.779, 2.377], [-54.088, 2.106], [-54.525, 2.312], [-54.271, 2.739], [-54.184, 3.194], [-54.012, 3.623], [-54.4, 4.213], [-54.479, 4.897], [-53.958, 5.757], [-53.618, 5.647], [-52.882, 5.41], [-51.823, 4.566], [-51.658, 4.156], [-52.249, 3.241], [-52.556, 2.505]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Guyana`,
        originalName: `Guyana`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-59.758, 8.367], [-59.102, 7.999], [-58.483, 7.348], [-58.455, 6.833], [-58.078, 6.809], [-57.542, 6.321], [-57.147, 5.973], [-57.307, 5.074], [-57.914, 4.813], [-57.86, 4.577], [-58.045, 4.061], [-57.602, 3.335], [-57.281, 3.333], [-57.15, 2.769], [-56.539, 1.9], [-56.783, 1.864], [-57.336, 1.949], [-57.661, 1.683], [-58.113, 1.507], [-58.429, 1.464], [-58.54, 1.268], [-59.031, 1.318], [-59.646, 1.787], [-59.719, 2.25], [-59.975, 2.755], [-59.815, 3.606], [-59.538, 3.959], [-59.767, 4.424], [-60.111, 4.575], [-59.981, 5.014], [-60.214, 5.244], [-60.734, 5.2], [-61.41, 5.959], [-61.139, 6.234], [-61.159, 6.696], [-60.544, 6.857], [-60.296, 7.044], [-60.638, 7.415], [-60.551, 7.78], [-59.758, 8.367]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Honduras`,
        originalName: `Honduras`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-87.317, 12.985], [-87.489, 13.298], [-87.793, 13.384], [-87.724, 13.785], [-87.86, 13.893], [-88.065, 13.965], [-88.504, 13.845], [-88.541, 13.98], [-88.843, 14.141], [-89.059, 14.34], [-89.353, 14.424], [-89.146, 14.678], [-89.225, 14.874], [-89.155, 15.066], [-88.681, 15.346], [-88.225, 15.728], [-88.121, 15.689], [-87.902, 15.864], [-87.616, 15.879], [-87.523, 15.797], [-87.368, 15.847], [-86.903, 15.757], [-86.441, 15.783], [-86.119, 15.893], [-86.002, 16.005], [-85.683, 15.954], [-85.444, 15.886], [-85.182, 15.909], [-84.984, 15.996], [-84.527, 15.857], [-84.368, 15.835], [-84.063, 15.648], [-83.774, 15.424], [-83.41, 15.271], [-83.147, 14.996], [-83.49, 15.016], [-83.629, 14.88], [-83.976, 14.749], [-84.228, 14.749], [-84.449, 14.622], [-84.65, 14.667], [-84.82, 14.82], [-84.925, 14.79], [-85.053, 14.552], [-85.149, 14.56], [-85.165, 14.354], [-85.514, 14.079], [-85.699, 13.96], [-85.801, 13.836], [-86.096, 14.038], [-86.312, 13.771], [-86.521, 13.778], [-86.755, 13.755], [-86.734, 13.263], [-86.881, 13.254], [-87.006, 13.026], [-87.317, 12.985]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Croatia`,
        originalName: `Croatia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[18.83, 45.909], [19.073, 45.522], [19.39, 45.237], [19.005, 44.86], [18.553, 45.082], [17.862, 45.068], [17.002, 45.234], [16.535, 45.212], [16.318, 45.004], [15.959, 45.234], [15.75, 44.819], [16.24, 44.351], [16.456, 44.041], [16.916, 43.668], [17.297, 43.446], [17.675, 43.029], [18.56, 42.65], [18.45, 42.48], [17.51, 42.85], [16.93, 43.21], [16.015, 43.507], [15.174, 44.243], [15.376, 44.318], [14.92, 44.738], [14.902, 45.076], [14.259, 45.234], [13.952, 44.802], [13.657, 45.137], [13.679, 45.484], [13.715, 45.5], [14.412, 45.466], [14.595, 45.635], [14.935, 45.472], [15.328, 45.452], [15.324, 45.732], [15.672, 45.834], [15.769, 46.238], [16.565, 46.504], [16.883, 46.381], [17.63, 45.952], [18.456, 45.759], [18.83, 45.909]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Haiti`,
        originalName: `Haiti`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-73.19, 19.916], [-72.58, 19.872], [-71.712, 19.714], [-71.625, 19.17], [-71.701, 18.785], [-71.945, 18.617], [-71.688, 18.317], [-71.708, 18.045], [-72.372, 18.215], [-72.844, 18.146], [-73.455, 18.218], [-73.922, 18.031], [-74.458, 18.343], [-74.37, 18.665], [-73.45, 18.526], [-72.695, 18.446], [-72.335, 18.668], [-72.792, 19.102], [-72.784, 19.484], [-73.415, 19.64], [-73.19, 19.916]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Hungary`,
        originalName: `Hungary`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[16.202, 46.852], [16.534, 47.496], [16.341, 47.713], [16.904, 47.715], [16.98, 48.123], [17.488, 47.867], [17.857, 47.758], [18.697, 47.881], [18.777, 48.082], [19.174, 48.111], [19.661, 48.267], [19.769, 48.203], [20.239, 48.328], [20.474, 48.563], [20.801, 48.624], [21.872, 48.32], [22.086, 48.422], [22.641, 48.15], [22.711, 47.882], [22.1, 47.672], [21.627, 46.994], [21.022, 46.316], [20.22, 46.127], [19.596, 46.172], [18.83, 45.909], [18.456, 45.759], [17.63, 45.952], [16.883, 46.381], [16.565, 46.504], [16.371, 46.841], [16.202, 46.852]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Indonesia`,
        originalName: `Indonesia`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[120.716, -10.24], [120.295, -10.259], [118.968, -9.558], [119.9, -9.361], [120.426, -9.666], [120.776, -9.97], [120.716, -10.24]]], [[[124.436, -10.14], [123.58, -10.36], [123.46, -10.24], [123.55, -9.9], [123.98, -9.29], [124.969, -8.893], [125.07, -9.09], [125.089, -9.393], [124.436, -10.14]]], [[[117.9, -8.096], [118.261, -8.362], [118.878, -8.281], [119.127, -8.706], [117.97, -8.907], [117.278, -9.041], [116.74, -9.033], [117.084, -8.457], [117.632, -8.449], [117.9, -8.096]]], [[[122.904, -8.094], [122.757, -8.65], [121.254, -8.934], [119.924, -8.81], [119.921, -8.445], [120.715, -8.237], [121.342, -8.537], [122.007, -8.461], [122.904, -8.094]]], [[[108.623, -6.778], [110.539, -6.877], [110.76, -6.465], [112.615, -6.946], [112.979, -7.594], [114.479, -7.777], [115.706, -8.371], [114.565, -8.752], [113.465, -8.349], [112.56, -8.376], [111.522, -8.302], [110.586, -8.123], [109.428, -7.741], [108.694, -7.642], [108.278, -7.767], [106.454, -7.355], [106.281, -6.925], [105.365, -6.851], [106.052, -5.896], [107.265, -5.955], [108.072, -6.346], [108.487, -6.422], [108.623, -6.778]]], [[[134.725, -6.214], [134.21, -6.895], [134.113, -6.142], [134.29, -5.783], [134.5, -5.445], [134.727, -5.738], [134.725, -6.214]]], [[[127.249, -3.459], [126.875, -3.791], [126.184, -3.607], [125.989, -3.177], [127.001, -3.129], [127.249, -3.459]]], [[[130.471, -3.094], [130.835, -3.858], [129.991, -3.446], [129.155, -3.363], [128.591, -3.429], [127.899, -3.393], [128.136, -2.844], [129.371, -2.802], [130.471, -3.094]]], [[[134.143, -1.152], [134.423, -2.769], [135.458, -3.368], [136.293, -2.307], [137.441, -1.704], [138.33, -1.703], [139.185, -2.051], [139.927, -2.409], [141, -2.6], [141.017, -5.859], [141.034, -9.118], [140.143, -8.297], [139.128, -8.096], [138.881, -8.381], [137.614, -8.412], [138.039, -7.598], [138.669, -7.32], [138.408, -6.233], [137.928, -5.393], [135.989, -4.547], [135.165, -4.463], [133.663, -3.539], [133.368, -4.025], [132.984, -4.113], [132.757, -3.746], [132.754, -3.312], [131.99, -2.821], [133.067, -2.46], [133.78, -2.48], [133.696, -2.215], [132.232, -2.213], [131.836, -1.617], [130.943, -1.433], [130.52, -0.938], [131.868, -0.695], [132.38, -0.37], [133.986, -0.78], [134.143, -1.152]]], [[[125.241, 1.42], [124.437, 0.428], [123.686, 0.236], [122.723, 0.431], [121.057, 0.381], [120.183, 0.237], [120.041, -0.52], [120.936, -1.409], [121.476, -0.956], [123.341, -0.616], [123.258, -1.076], [122.823, -0.931], [122.389, -1.517], [121.508, -1.904], [122.455, -3.186], [122.272, -3.53], [123.171, -4.684], [123.162, -5.341], [122.629, -5.635], [122.236, -5.283], [122.72, -4.464], [121.738, -4.851], [121.489, -4.575], [121.619, -4.188], [120.898, -3.602], [120.972, -2.628], [120.305, -2.932], [120.39, -4.098], [120.431, -5.528], [119.797, -5.673], [119.367, -5.38], [119.654, -4.459], [119.499, -3.494], [119.078, -3.487], [118.768, -2.802], [119.181, -2.147], [119.323, -1.353], [119.826, 0.154], [120.036, 0.566], [120.886, 1.309], [121.667, 1.014], [122.928, 0.875], [124.078, 0.917], [125.066, 1.643], [125.241, 1.42]]], [[[128.688, 1.132], [128.636, 0.258], [128.12, 0.356], [127.968, -0.252], [128.38, -0.78], [128.1, -0.9], [127.696, -0.267], [127.399, 1.012], [127.601, 1.811], [127.932, 2.175], [128.004, 1.629], [128.595, 1.541], [128.688, 1.132]]], [[[117.876, 1.828], [118.997, 0.902], [117.812, 0.784], [117.478, 0.102], [117.522, -0.804], [116.56, -1.488], [116.534, -2.484], [116.148, -4.013], [116.001, -3.657], [114.865, -4.107], [114.469, -3.496], [113.756, -3.439], [113.257, -3.119], [112.068, -3.478], [111.703, -2.994], [111.048, -3.049], [110.224, -2.934], [110.071, -1.593], [109.572, -1.315], [109.092, -0.46], [108.953, 0.415], [109.069, 1.342], [109.663, 2.006], [109.83, 1.338], [110.514, 0.773], [111.159, 0.976], [111.798, 0.904], [112.38, 1.41], [112.86, 1.498], [113.806, 1.218], [114.621, 1.431], [115.134, 2.821], [115.519, 3.169], [115.866, 4.307], [117.015, 4.306], [117.882, 4.138], [117.313, 3.234], [118.048, 2.288], [117.876, 1.828]]], [[[105.818, -5.852], [104.71, -5.873], [103.868, -5.037], [102.584, -4.22], [102.156, -3.614], [101.399, -2.8], [100.903, -2.05], [100.142, -0.65], [99.264, 0.183], [98.97, 1.043], [98.601, 1.824], [97.7, 2.453], [97.177, 3.309], [96.424, 3.869], [95.381, 4.971], [95.293, 5.48], [95.937, 5.44], [97.485, 5.246], [98.369, 4.268], [99.143, 3.59], [99.694, 3.174], [100.641, 2.099], [101.658, 2.084], [102.498, 1.399], [103.077, 0.561], [103.838, 0.105], [103.438, -0.712], [104.011, -1.059], [104.37, -1.085], [104.539, -1.782], [104.888, -2.34], [105.622, -2.429], [106.109, -3.062], [105.857, -4.306], [105.818, -5.852]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `India`,
        originalName: `India`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[77.837, 35.494], [78.912, 34.322], [78.811, 33.506], [79.209, 32.994], [79.176, 32.484], [78.458, 32.618], [78.739, 31.516], [79.721, 30.883], [81.111, 30.183], [80.477, 29.73], [80.088, 28.794], [81.057, 28.416], [82, 27.925], [83.304, 27.365], [84.675, 27.235], [85.252, 26.726], [86.024, 26.631], [87.227, 26.398], [88.06, 26.415], [88.175, 26.81], [88.043, 27.446], [88.12, 27.877], [88.73, 28.087], [88.814, 27.299], [88.836, 27.099], [89.745, 26.719], [90.373, 26.876], [91.218, 26.809], [92.033, 26.838], [92.104, 27.453], [91.697, 27.772], [92.503, 27.897], [93.413, 28.641], [94.566, 29.277], [95.405, 29.032], [96.118, 29.453], [96.587, 28.831], [96.249, 28.411], [97.327, 28.262], [97.403, 27.883], [97.052, 27.699], [97.134, 27.084], [96.419, 27.265], [95.125, 26.574], [95.155, 26.001], [94.603, 25.162], [94.553, 24.675], [94.107, 23.851], [93.325, 24.079], [93.286, 23.044], [93.06, 22.703], [93.166, 22.278], [92.673, 22.041], [92.146, 23.627], [91.87, 23.624], [91.706, 22.985], [91.159, 23.504], [91.468, 24.073], [91.915, 24.13], [92.376, 24.977], [91.8, 25.147], [90.872, 25.133], [89.921, 25.27], [89.832, 25.965], [89.355, 26.014], [88.563, 26.447], [88.21, 25.768], [88.932, 25.239], [88.306, 24.866], [88.084, 24.502], [88.7, 24.234], [88.53, 23.631], [88.876, 22.879], [89.032, 22.056], [88.889, 21.691], [88.208, 21.703], [86.976, 21.496], [87.033, 20.743], [86.499, 20.152], [85.06, 19.479], [83.941, 18.302], [83.189, 17.671], [82.193, 17.017], [82.191, 16.557], [81.693, 16.31], [80.792, 15.952], [80.325, 15.899], [80.025, 15.136], [80.233, 13.836], [80.286, 13.006], [79.863, 12.056], [79.858, 10.357], [79.341, 10.309], [78.885, 9.546], [79.19, 9.217], [78.278, 8.933], [77.941, 8.253], [77.54, 7.966], [76.593, 8.899], [76.13, 10.3], [75.746, 11.308], [75.396, 11.781], [74.865, 12.742], [74.617, 13.993], [74.444, 14.617], [73.534, 15.991], [73.12, 17.929], [72.821, 19.208], [72.824, 20.42], [72.631, 21.356], [71.175, 20.757], [70.47, 20.877], [69.164, 22.089], [69.645, 22.451], [69.35, 22.843], [68.177, 23.692], [68.843, 24.359], [71.043, 24.357], [70.845, 25.215], [70.283, 25.722], [70.169, 26.492], [69.514, 26.941], [70.616, 27.989], [71.778, 27.913], [72.824, 28.962], [73.451, 29.976], [74.421, 30.98], [74.406, 31.693], [75.259, 32.271], [74.452, 32.765], [74.104, 33.441], [73.75, 34.318], [74.24, 34.749], [75.757, 34.505], [76.872, 34.654], [77.837, 35.494]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Ireland`,
        originalName: `Ireland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-6.198, 53.868], [-6.033, 53.153], [-6.789, 52.26], [-8.562, 51.669], [-9.977, 51.82], [-9.166, 52.865], [-9.689, 53.881], [-8.328, 54.665], [-7.572, 55.132], [-7.366, 54.596], [-7.572, 54.06], [-6.954, 54.074], [-6.198, 53.868]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Iran`,
        originalName: `Iran`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[53.922, 37.199], [54.8, 37.392], [55.512, 37.964], [56.18, 37.935], [56.619, 38.121], [57.33, 38.029], [58.436, 37.522], [59.235, 37.413], [60.378, 36.527], [61.123, 36.492], [61.211, 35.65], [60.803, 34.404], [60.528, 33.676], [60.964, 33.529], [60.536, 32.981], [60.864, 32.183], [60.942, 31.548], [61.699, 31.38], [61.781, 30.736], [60.874, 29.829], [61.369, 29.303], [61.772, 28.699], [62.728, 28.26], [62.755, 27.379], [63.234, 27.217], [63.317, 26.757], [61.874, 26.24], [61.497, 25.078], [59.616, 25.38], [58.526, 25.61], [57.397, 25.74], [56.971, 26.966], [56.492, 27.143], [55.724, 26.965], [54.715, 26.481], [53.493, 26.812], [52.484, 27.581], [51.521, 27.866], [50.853, 28.815], [50.115, 30.148], [49.577, 29.986], [48.941, 30.317], [48.568, 29.927], [48.015, 30.452], [48.005, 30.985], [47.685, 30.985], [47.849, 31.709], [47.335, 32.469], [46.109, 33.017], [45.417, 33.968], [45.648, 34.748], [46.152, 35.093], [46.076, 35.677], [45.421, 35.978], [44.773, 37.17], [44.226, 37.972], [44.421, 38.281], [44.109, 39.428], [44.794, 39.713], [44.953, 39.336], [45.458, 38.874], [46.144, 38.741], [46.506, 38.771], [47.685, 39.508], [48.06, 39.582], [48.356, 39.289], [48.011, 38.794], [48.634, 38.27], [48.883, 38.32], [49.2, 37.583], [50.148, 37.375], [50.842, 36.873], [52.264, 36.7], [53.826, 36.965], [53.922, 37.199]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Iraq`,
        originalName: `Iraq`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[45.421, 35.978], [46.076, 35.677], [46.152, 35.093], [45.648, 34.748], [45.417, 33.968], [46.109, 33.017], [47.335, 32.469], [47.849, 31.709], [47.685, 30.985], [48.005, 30.985], [48.015, 30.452], [48.568, 29.927], [47.975, 29.976], [47.303, 30.059], [46.569, 29.099], [44.709, 29.179], [41.89, 31.19], [40.4, 31.89], [39.195, 32.161], [38.792, 33.379], [41.006, 34.419], [41.384, 35.628], [41.29, 36.359], [41.837, 36.606], [42.35, 37.23], [42.779, 37.385], [43.942, 37.256], [44.293, 37.002], [44.773, 37.17], [45.421, 35.978]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Iceland`,
        originalName: `Iceland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-14.509, 66.456], [-14.74, 65.809], [-13.61, 65.127], [-14.91, 64.364], [-17.794, 63.679], [-18.656, 63.496], [-19.973, 63.644], [-22.763, 63.96], [-21.778, 64.402], [-23.955, 64.891], [-22.184, 65.085], [-22.227, 65.379], [-24.326, 65.611], [-23.651, 66.263], [-22.135, 66.41], [-20.576, 65.732], [-19.057, 66.277], [-17.799, 65.994], [-16.168, 66.527], [-14.509, 66.456]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Israel`,
        originalName: `Israel`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[35.72, 32.709], [35.546, 32.394], [35.184, 32.533], [34.975, 31.867], [35.226, 31.754], [34.971, 31.617], [34.927, 31.353], [35.398, 31.489], [35.421, 31.1], [34.923, 29.501], [34.265, 31.219], [34.556, 31.549], [34.488, 31.606], [34.753, 32.073], [34.955, 32.827], [35.098, 33.081], [35.126, 33.091], [35.461, 33.089], [35.553, 33.264], [35.821, 33.277], [35.836, 32.868], [35.701, 32.716], [35.72, 32.709]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Italy`,
        originalName: `Italy`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[15.52, 38.231], [15.16, 37.444], [15.31, 37.134], [15.1, 36.62], [14.335, 36.997], [13.827, 37.105], [12.431, 37.613], [12.571, 38.126], [13.741, 38.035], [14.761, 38.144], [15.52, 38.231]]], [[[9.21, 41.21], [9.81, 40.5], [9.67, 39.177], [9.215, 39.24], [8.807, 38.907], [8.428, 39.172], [8.388, 40.378], [8.16, 40.95], [8.71, 40.9], [9.21, 41.21]]], [[[12.376, 46.768], [13.806, 46.509], [13.698, 46.017], [13.938, 45.591], [13.142, 45.737], [12.329, 45.382], [12.384, 44.885], [12.261, 44.6], [12.589, 44.091], [13.527, 43.588], [14.03, 42.761], [15.143, 41.955], [15.926, 41.961], [16.17, 41.74], [15.889, 41.541], [16.785, 41.18], [17.519, 40.877], [18.377, 40.356], [18.48, 40.169], [18.293, 39.811], [17.738, 40.278], [16.87, 40.442], [16.449, 39.795], [17.171, 39.425], [17.053, 38.903], [16.635, 38.844], [16.101, 37.986], [15.684, 37.909], [15.688, 38.215], [15.892, 38.751], [16.109, 38.965], [15.719, 39.544], [15.414, 40.048], [14.998, 40.173], [14.703, 40.605], [14.061, 40.786], [13.628, 41.188], [12.888, 41.253], [12.107, 41.705], [11.192, 42.355], [10.512, 42.931], [10.2, 43.92], [9.702, 44.036], [8.889, 44.366], [8.429, 44.231], [7.851, 43.767], [7.435, 43.694], [7.55, 44.128], [7.008, 44.255], [6.75, 45.029], [7.097, 45.333], [6.802, 45.709], [6.844, 45.991], [7.274, 45.777], [7.756, 45.824], [8.317, 46.164], [8.49, 46.005], [8.966, 46.037], [9.183, 46.44], [9.923, 46.315], [10.363, 46.484], [10.443, 46.894], [11.049, 46.751], [11.165, 46.942], [12.153, 47.115], [12.376, 46.768]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Jamaica`,
        originalName: `Jamaica`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-77.57, 18.491], [-76.897, 18.401], [-76.365, 18.161], [-76.2, 17.887], [-76.903, 17.868], [-77.206, 17.701], [-77.766, 17.862], [-78.338, 18.226], [-78.218, 18.455], [-77.797, 18.524], [-77.57, 18.491]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Jordan`,
        originalName: `Jordan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[35.546, 32.394], [35.72, 32.709], [36.834, 32.313], [38.792, 33.379], [39.195, 32.161], [39.005, 32.01], [37.002, 31.508], [37.999, 30.509], [37.668, 30.339], [37.504, 30.004], [36.741, 29.865], [36.501, 29.505], [36.069, 29.197], [34.956, 29.357], [34.923, 29.501], [35.421, 31.1], [35.398, 31.489], [35.545, 31.783], [35.546, 32.394]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `日本`,
        originalName: `Japan`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[134.638, 34.149], [134.766, 33.806], [134.203, 33.201], [133.793, 33.522], [133.28, 33.29], [133.015, 32.705], [132.363, 32.989], [132.371, 33.464], [132.924, 34.06], [133.493, 33.945], [133.904, 34.365], [134.638, 34.149]]], [[[140.976, 37.142], [140.6, 36.344], [140.774, 35.843], [140.253, 35.138], [138.976, 34.668], [137.218, 34.606], [135.793, 33.465], [135.121, 33.849], [135.079, 34.597], [133.34, 34.376], [132.157, 33.905], [130.986, 33.886], [132, 33.15], [131.333, 31.45], [130.686, 31.03], [130.202, 31.418], [130.448, 32.319], [129.815, 32.61], [129.408, 33.296], [130.354, 33.604], [130.878, 34.233], [131.884, 34.75], [132.618, 35.433], [134.608, 35.732], [135.678, 35.527], [136.724, 37.305], [137.391, 36.827], [138.858, 37.827], [139.426, 38.216], [140.055, 39.439], [139.883, 40.563], [140.306, 41.195], [141.369, 41.379], [141.914, 39.992], [141.885, 39.181], [140.959, 38.174], [140.976, 37.142]]], [[[143.91, 44.174], [144.613, 43.961], [145.321, 44.385], [145.543, 43.262], [144.06, 42.988], [143.184, 41.995], [141.611, 42.679], [141.067, 41.585], [139.955, 41.57], [139.818, 42.564], [140.312, 43.333], [141.381, 43.389], [141.672, 44.772], [141.968, 45.551], [143.143, 44.51], [143.91, 44.174]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Kazakhstan`,
        originalName: `Kazakhstan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[70.962, 42.266], [70.389, 42.081], [69.07, 41.384], [68.632, 40.669], [68.26, 40.662], [67.986, 41.136], [66.714, 41.168], [66.511, 41.988], [66.023, 41.995], [66.098, 42.998], [64.901, 43.728], [63.186, 43.65], [62.013, 43.504], [61.058, 44.406], [60.24, 44.784], [58.69, 45.5], [58.503, 45.587], [55.929, 44.996], [55.968, 41.309], [55.455, 41.26], [54.755, 42.044], [54.079, 42.324], [52.944, 42.116], [52.502, 41.783], [52.446, 42.027], [52.692, 42.444], [52.501, 42.792], [51.342, 43.133], [50.891, 44.031], [50.339, 44.284], [50.306, 44.61], [51.279, 44.515], [51.317, 45.246], [52.167, 45.408], [53.041, 45.259], [53.221, 46.235], [53.043, 46.853], [52.042, 46.805], [51.192, 47.049], [50.034, 46.609], [49.101, 46.399], [48.593, 46.561], [48.695, 47.076], [48.057, 47.744], [47.315, 47.716], [46.466, 48.394], [47.044, 49.152], [46.752, 49.356], [47.549, 50.455], [48.578, 49.875], [48.702, 50.605], [50.767, 51.693], [52.329, 51.719], [54.533, 51.026], [55.717, 50.622], [56.778, 51.044], [58.363, 51.064], [59.642, 50.545], [59.933, 50.842], [61.337, 50.799], [61.588, 51.273], [59.968, 51.96], [60.927, 52.448], [60.74, 52.72], [61.7, 52.98], [60.978, 53.665], [61.437, 54.006], [65.179, 54.354], [65.667, 54.601], [68.169, 54.97], [69.068, 55.385], [70.865, 55.17], [71.18, 54.133], [72.224, 54.377], [73.509, 54.036], [73.426, 53.49], [74.385, 53.547], [76.891, 54.491], [76.525, 54.177], [77.801, 53.404], [80.036, 50.865], [80.568, 51.388], [81.946, 50.812], [83.383, 51.069], [83.935, 50.889], [84.416, 50.311], [85.116, 50.117], [85.541, 49.693], [86.829, 49.827], [87.36, 49.215], [86.599, 48.549], [85.768, 48.456], [85.72, 47.453], [85.164, 47.001], [83.18, 47.33], [82.459, 45.54], [81.947, 45.317], [79.966, 44.918], [80.866, 43.18], [80.18, 42.92], [80.26, 42.35], [79.644, 42.497], [79.142, 42.856], [77.658, 42.961], [76, 42.988], [75.637, 42.878], [74.213, 43.298], [73.645, 43.091], [73.49, 42.501], [71.845, 42.845], [71.186, 42.704], [70.962, 42.266]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Kenya`,
        originalName: `Kenya`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[40.993, -0.858], [41.585, -1.683], [40.885, -2.083], [40.638, -2.5], [40.263, -2.573], [40.121, -3.278], [39.8, -3.681], [39.605, -4.347], [39.202, -4.677], [37.767, -3.677], [37.699, -3.097], [34.073, -1.06], [33.904, -0.95], [33.894, 0.11], [34.18, 0.515], [34.672, 1.177], [35.036, 1.906], [34.596, 3.054], [34.479, 3.556], [34.005, 4.25], [34.62, 4.847], [35.298, 5.506], [35.817, 5.338], [35.817, 4.777], [36.159, 4.448], [36.855, 4.448], [38.121, 3.599], [38.437, 3.589], [38.671, 3.616], [38.893, 3.501], [39.559, 3.422], [39.855, 3.839], [40.768, 4.257], [41.172, 3.919], [41.855, 3.919], [40.981, 2.785], [40.993, -0.858]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Kyrgyzstan`,
        originalName: `Kyrgyzstan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[70.962, 42.266], [71.186, 42.704], [71.845, 42.845], [73.49, 42.501], [73.645, 43.091], [74.213, 43.298], [75.637, 42.878], [76, 42.988], [77.658, 42.961], [79.142, 42.856], [79.644, 42.497], [80.26, 42.35], [80.119, 42.124], [78.544, 41.582], [78.187, 41.185], [76.904, 41.066], [76.526, 40.428], [75.468, 40.562], [74.777, 40.366], [73.822, 39.894], [73.96, 39.66], [73.675, 39.431], [71.785, 39.279], [70.549, 39.604], [69.465, 39.527], [69.56, 40.103], [70.648, 39.936], [71.014, 40.244], [71.775, 40.146], [73.055, 40.866], [71.87, 41.393], [71.158, 41.144], [70.42, 41.52], [71.259, 42.168], [70.962, 42.266]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Cambodia`,
        originalName: `Cambodia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[103.497, 10.633], [103.091, 11.154], [102.585, 12.187], [102.348, 13.394], [102.988, 14.226], [104.281, 14.417], [105.219, 14.273], [106.044, 13.881], [106.496, 14.571], [107.383, 14.202], [107.615, 13.536], [107.491, 12.337], [105.811, 11.568], [106.25, 10.962], [105.2, 10.889], [104.334, 10.487], [103.497, 10.633]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `South Korea`,
        originalName: `South Korea`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[128.35, 38.612], [129.213, 37.432], [129.46, 36.784], [129.468, 35.632], [129.091, 35.082], [128.186, 34.89], [127.387, 34.476], [126.486, 34.39], [126.374, 34.935], [126.559, 35.685], [126.117, 36.725], [126.86, 36.894], [126.175, 37.75], [126.237, 37.84], [126.684, 37.805], [127.073, 38.256], [127.78, 38.305], [128.206, 38.37], [128.35, 38.612]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Kosovo`,
        originalName: `Kosovo`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[20.762, 42.052], [20.717, 41.847], [20.59, 41.855], [20.523, 42.218], [20.284, 42.32], [20.071, 42.589], [20.258, 42.813], [20.497, 42.885], [20.635, 43.217], [20.814, 43.272], [20.957, 43.131], [21.143, 43.069], [21.274, 42.91], [21.439, 42.863], [21.633, 42.677], [21.775, 42.683], [21.663, 42.439], [21.543, 42.32], [21.577, 42.245], [21.353, 42.207], [20.762, 42.052]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Kuwait`,
        originalName: `Kuwait`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[47.975, 29.976], [48.183, 29.534], [48.094, 29.306], [48.416, 28.552], [47.709, 28.526], [47.46, 29.003], [46.569, 29.099], [47.303, 30.059], [47.975, 29.976]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Laos`,
        originalName: `Laos`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[105.219, 14.273], [105.544, 14.724], [105.589, 15.57], [104.779, 16.442], [104.717, 17.429], [103.956, 18.241], [103.2, 18.31], [102.999, 17.962], [102.413, 17.933], [102.114, 18.109], [101.06, 17.512], [101.036, 18.409], [101.282, 19.463], [100.606, 19.508], [100.549, 20.109], [100.116, 20.418], [100.329, 20.786], [101.18, 21.437], [101.27, 21.202], [101.803, 21.174], [101.652, 22.318], [102.17, 22.465], [102.755, 21.675], [103.204, 20.767], [104.435, 20.759], [104.823, 19.887], [104.183, 19.625], [103.897, 19.265], [105.095, 18.667], [105.926, 17.485], [106.556, 16.604], [107.313, 15.909], [107.565, 15.202], [107.383, 14.202], [106.496, 14.571], [106.044, 13.881], [105.219, 14.273]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Lebanon`,
        originalName: `Lebanon`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[35.821, 33.277], [35.553, 33.264], [35.461, 33.089], [35.126, 33.091], [35.482, 33.905], [35.98, 34.61], [35.998, 34.645], [36.448, 34.594], [36.612, 34.202], [36.066, 33.825], [35.821, 33.277]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Liberia`,
        originalName: `Liberia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-7.712, 4.365], [-7.974, 4.356], [-9.005, 4.832], [-9.913, 5.594], [-10.765, 6.141], [-11.439, 6.786], [-11.2, 7.106], [-11.147, 7.397], [-10.696, 7.939], [-10.23, 8.406], [-10.017, 8.429], [-9.755, 8.541], [-9.337, 7.929], [-9.403, 7.527], [-9.209, 7.314], [-8.926, 7.309], [-8.722, 7.712], [-8.439, 7.686], [-8.485, 7.395], [-8.385, 6.912], [-8.603, 6.468], [-8.311, 6.193], [-7.994, 6.126], [-7.57, 5.707], [-7.54, 5.313], [-7.635, 5.188], [-7.712, 4.365]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Libya`,
        originalName: `Libya`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[14.851, 22.863], [14.144, 22.491], [13.581, 23.041], [12, 23.472], [11.561, 24.098], [10.771, 24.563], [10.304, 24.379], [9.948, 24.937], [9.911, 25.365], [9.319, 26.094], [9.716, 26.512], [9.629, 27.141], [9.756, 27.688], [9.684, 28.144], [9.86, 28.96], [9.806, 29.425], [9.482, 30.308], [9.97, 30.539], [10.057, 30.962], [9.95, 31.376], [10.637, 31.761], [10.945, 32.082], [11.432, 32.369], [11.489, 33.137], [12.663, 32.793], [13.083, 32.879], [13.919, 32.712], [15.246, 32.265], [15.714, 31.376], [16.612, 31.182], [18.021, 30.764], [19.086, 30.266], [19.574, 30.526], [20.053, 30.986], [19.82, 31.752], [20.134, 32.238], [20.855, 32.707], [21.543, 32.843], [22.896, 32.639], [23.237, 32.191], [23.609, 32.187], [23.927, 32.017], [24.921, 31.899], [25.165, 31.569], [24.803, 31.089], [24.958, 30.662], [24.7, 30.044], [25, 29.239], [25, 25.683], [25, 22], [25, 20.003], [23.85, 20], [23.838, 19.58], [19.849, 21.495], [15.861, 23.41], [14.851, 22.863]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Sri Lanka`,
        originalName: `Sri Lanka`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[81.788, 7.523], [81.637, 6.482], [81.218, 6.197], [80.348, 5.968], [79.872, 6.763], [79.695, 8.201], [80.148, 9.824], [80.839, 9.268], [81.304, 8.564], [81.788, 7.523]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Lesotho`,
        originalName: `Lesotho`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[28.978, -28.956], [29.325, -29.257], [29.018, -29.744], [28.848, -30.07], [28.291, -30.226], [28.107, -30.546], [27.749, -30.645], [26.999, -29.876], [27.533, -29.243], [28.074, -28.851], [28.542, -28.648], [28.978, -28.956]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Lithuania`,
        originalName: `Lithuania`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[22.731, 54.328], [22.651, 54.583], [22.758, 54.857], [22.316, 55.015], [21.268, 55.19], [21.056, 56.031], [22.201, 56.338], [23.878, 56.274], [24.861, 56.373], [25.001, 56.165], [25.533, 56.1], [26.494, 55.615], [26.588, 55.167], [25.768, 54.847], [25.536, 54.282], [24.451, 53.906], [23.484, 53.912], [23.244, 54.221], [22.731, 54.328]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Luxembourg`,
        originalName: `Luxembourg`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[6.043, 50.128], [6.243, 49.902], [6.186, 49.464], [5.898, 49.443], [5.674, 49.529], [5.782, 50.09], [6.043, 50.128]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Latvia`,
        originalName: `Latvia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[21.056, 56.031], [21.09, 56.784], [21.582, 57.412], [22.524, 57.753], [23.318, 57.006], [24.121, 57.026], [24.313, 57.793], [25.165, 57.97], [25.603, 57.848], [26.464, 57.476], [27.288, 57.475], [27.77, 57.244], [27.855, 56.759], [28.177, 56.169], [27.102, 55.783], [26.494, 55.615], [25.533, 56.1], [25.001, 56.165], [24.861, 56.373], [23.878, 56.274], [22.201, 56.338], [21.056, 56.031]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Morocco`,
        originalName: `Morocco`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-5.194, 35.755], [-4.591, 35.331], [-3.64, 35.4], [-2.604, 35.179], [-2.17, 35.168], [-1.793, 34.528], [-1.733, 33.92], [-1.388, 32.864], [-1.125, 32.652], [-1.308, 32.263], [-2.617, 32.094], [-3.069, 31.724], [-3.647, 31.637], [-3.69, 30.897], [-4.86, 30.501], [-5.242, 30], [-6.061, 29.732], [-7.059, 29.579], [-8.674, 28.841], [-8.666, 27.656], [-8.818, 27.656], [-8.818, 27.656], [-8.795, 27.121], [-9.413, 27.088], [-9.735, 26.861], [-10.189, 26.861], [-10.551, 26.991], [-11.393, 26.883], [-11.718, 26.104], [-12.031, 26.031], [-12.501, 24.77], [-13.891, 23.691], [-14.221, 22.31], [-14.631, 21.861], [-14.751, 21.501], [-17.003, 21.421], [-17.02, 21.422], [-16.973, 21.886], [-16.589, 22.158], [-16.262, 22.679], [-16.326, 23.018], [-15.983, 23.723], [-15.426, 24.359], [-15.089, 24.52], [-14.825, 25.104], [-14.801, 25.636], [-14.44, 26.254], [-13.774, 26.619], [-13.14, 27.64], [-13.122, 27.654], [-12.619, 28.038], [-11.689, 28.149], [-10.901, 28.832], [-10.4, 29.099], [-9.565, 29.934], [-9.815, 31.178], [-9.435, 32.038], [-9.301, 32.565], [-8.657, 33.24], [-7.654, 33.697], [-6.913, 34.11], [-6.244, 35.146], [-5.93, 35.76], [-5.194, 35.755]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Moldova`,
        originalName: `Moldova`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[26.619, 48.221], [26.858, 48.368], [27.523, 48.467], [28.26, 48.156], [28.671, 48.118], [29.123, 47.849], [29.051, 47.51], [29.415, 47.347], [29.56, 46.929], [29.909, 46.674], [29.838, 46.525], [30.025, 46.424], [29.76, 46.35], [29.171, 46.379], [29.072, 46.518], [28.863, 46.438], [28.934, 46.259], [28.66, 45.94], [28.485, 45.597], [28.234, 45.488], [28.054, 45.945], [28.16, 46.372], [28.128, 46.81], [27.551, 47.405], [27.234, 47.827], [26.924, 48.123], [26.619, 48.221]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Madagascar`,
        originalName: `Madagascar`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[49.544, -12.47], [49.809, -12.895], [50.057, -13.556], [50.217, -14.759], [50.477, -15.227], [50.377, -15.706], [50.2, -16], [49.861, -15.414], [49.673, -15.71], [49.863, -16.451], [49.775, -16.875], [49.499, -17.106], [49.436, -17.953], [49.042, -19.119], [48.549, -20.497], [47.931, -22.392], [47.548, -23.782], [47.096, -24.942], [46.282, -25.178], [45.41, -25.601], [44.834, -25.346], [44.04, -24.988], [43.764, -24.461], [43.698, -23.574], [43.346, -22.777], [43.254, -22.057], [43.433, -21.336], [43.894, -21.163], [43.896, -20.83], [44.374, -20.072], [44.464, -19.435], [44.232, -18.962], [44.043, -18.331], [43.963, -17.41], [44.312, -16.85], [44.447, -16.216], [44.945, -16.179], [45.503, -15.974], [45.873, -15.793], [46.312, -15.78], [46.882, -15.21], [47.705, -14.594], [48.005, -14.091], [47.869, -13.664], [48.294, -13.784], [48.845, -13.089], [48.864, -12.488], [49.195, -12.041], [49.544, -12.47]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Mexico`,
        originalName: `Mexico`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-97.14, 25.87], [-97.528, 24.992], [-97.703, 24.272], [-97.776, 22.933], [-97.872, 22.444], [-97.699, 21.899], [-97.389, 21.411], [-97.189, 20.635], [-96.526, 19.891], [-96.292, 19.32], [-95.901, 18.828], [-94.839, 18.563], [-94.426, 18.144], [-93.549, 18.424], [-92.786, 18.525], [-92.037, 18.705], [-91.408, 18.876], [-90.772, 19.284], [-90.534, 19.867], [-90.451, 20.708], [-90.279, 21], [-89.601, 21.262], [-88.544, 21.494], [-87.658, 21.459], [-87.052, 21.544], [-86.812, 21.332], [-86.846, 20.85], [-87.383, 20.255], [-87.621, 19.647], [-87.437, 19.472], [-87.587, 19.04], [-87.837, 18.26], [-88.091, 18.517], [-88.3, 18.5], [-88.49, 18.487], [-88.848, 17.883], [-89.03, 18.002], [-89.151, 17.955], [-89.143, 17.808], [-90.068, 17.819], [-91.002, 17.818], [-91.002, 17.255], [-91.454, 17.252], [-91.082, 16.918], [-90.712, 16.687], [-90.601, 16.471], [-90.439, 16.41], [-90.464, 16.07], [-91.748, 16.067], [-92.229, 15.251], [-92.087, 15.065], [-92.203, 14.83], [-92.228, 14.539], [-93.359, 15.615], [-93.875, 15.94], [-94.692, 16.201], [-95.25, 16.128], [-96.053, 15.752], [-96.557, 15.654], [-97.264, 15.917], [-98.013, 16.107], [-98.948, 16.566], [-99.697, 16.706], [-100.829, 17.171], [-101.666, 17.649], [-101.919, 17.916], [-102.478, 17.976], [-103.501, 18.292], [-103.918, 18.749], [-104.992, 19.316], [-105.493, 19.947], [-105.731, 20.434], [-105.398, 20.532], [-105.501, 20.817], [-105.271, 21.076], [-105.266, 21.422], [-105.603, 21.871], [-105.693, 22.269], [-106.029, 22.774], [-106.91, 23.768], [-107.915, 24.549], [-108.402, 25.172], [-109.26, 25.581], [-109.444, 25.825], [-109.292, 26.443], [-109.801, 26.676], [-110.392, 27.162], [-110.641, 27.86], [-111.179, 27.941], [-111.76, 28.468], [-112.228, 28.954], [-112.272, 29.267], [-112.81, 30.021], [-113.164, 30.787], [-113.149, 31.171], [-113.872, 31.568], [-114.206, 31.524], [-114.776, 31.8], [-114.937, 31.393], [-114.771, 30.914], [-114.674, 30.163], [-114.331, 29.75], [-113.589, 29.062], [-113.424, 28.826], [-113.272, 28.755], [-113.14, 28.411], [-112.962, 28.425], [-112.762, 27.78], [-112.458, 27.526], [-112.245, 27.172], [-111.616, 26.663], [-111.285, 25.733], [-110.988, 25.295], [-110.71, 24.826], [-110.655, 24.299], [-110.173, 24.266], [-109.772, 23.811], [-109.409, 23.365], [-109.433, 23.186], [-109.854, 22.818], [-110.031, 22.823], [-110.295, 23.431], [-110.95, 24.001], [-111.671, 24.484], [-112.182, 24.738], [-112.149, 25.47], [-112.301, 26.012], [-112.777, 26.322], [-113.465, 26.768], [-113.597, 26.639], [-113.849, 26.9], [-114.466, 27.142], [-115.055, 27.723], [-114.982, 27.798], [-114.57, 27.741], [-114.199, 28.115], [-114.162, 28.566], [-114.932, 29.279], [-115.519, 29.556], [-115.887, 30.181], [-116.258, 30.836], [-116.722, 31.636], [-117.128, 32.535], [-115.991, 32.612], [-114.721, 32.721], [-114.815, 32.525], [-113.305, 32.039], [-111.024, 31.335], [-109.035, 31.342], [-108.242, 31.342], [-108.24, 31.755], [-106.508, 31.755], [-106.143, 31.4], [-105.632, 31.084], [-105.037, 30.644], [-104.706, 30.122], [-104.457, 29.572], [-103.94, 29.27], [-103.11, 28.97], [-102.48, 29.76], [-101.662, 29.779], [-100.958, 29.381], [-100.456, 28.696], [-100.11, 28.11], [-99.52, 27.54], [-99.3, 26.84], [-99.02, 26.37], [-98.24, 26.06], [-97.53, 25.84], [-97.14, 25.87]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Macedonia`,
        originalName: `Macedonia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[20.59, 41.855], [20.717, 41.847], [20.762, 42.052], [21.353, 42.207], [21.577, 42.245], [21.917, 42.304], [22.381, 42.32], [22.881, 41.999], [22.952, 41.338], [22.762, 41.305], [22.597, 41.13], [22.055, 41.15], [21.674, 40.931], [21.02, 40.843], [20.605, 41.086], [20.463, 41.515], [20.59, 41.855]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Mali`,
        originalName: `Mali`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-12.171, 14.617], [-11.834, 14.799], [-11.666, 15.388], [-11.349, 15.411], [-10.651, 15.133], [-10.087, 15.33], [-9.7, 15.264], [-9.55, 15.486], [-5.538, 15.502], [-5.315, 16.202], [-5.489, 16.325], [-5.971, 20.641], [-6.454, 24.957], [-4.923, 24.975], [-1.55, 22.793], [1.823, 20.611], [2.061, 20.142], [2.684, 19.856], [3.147, 19.694], [3.158, 19.057], [4.267, 19.155], [4.27, 16.852], [3.723, 16.184], [3.638, 15.568], [2.75, 15.41], [1.386, 15.324], [1.016, 14.968], [0.375, 14.929], [-0.266, 14.924], [-0.516, 15.116], [-1.066, 14.974], [-2.001, 14.559], [-2.192, 14.246], [-2.968, 13.798], [-3.104, 13.541], [-3.523, 13.338], [-4.006, 13.472], [-4.28, 13.228], [-4.427, 12.543], [-5.221, 11.714], [-5.198, 11.375], [-5.471, 10.951], [-5.404, 10.371], [-5.817, 10.223], [-6.05, 10.096], [-6.205, 10.524], [-6.494, 10.411], [-6.666, 10.431], [-6.851, 10.139], [-7.623, 10.147], [-7.9, 10.297], [-8.03, 10.207], [-8.335, 10.495], [-8.282, 10.793], [-8.407, 10.909], [-8.62, 10.811], [-8.581, 11.136], [-8.376, 11.394], [-8.786, 11.813], [-8.905, 12.088], [-9.127, 12.308], [-9.328, 12.334], [-9.568, 12.194], [-9.891, 12.06], [-10.165, 11.844], [-10.593, 11.924], [-10.871, 12.178], [-11.037, 12.211], [-11.298, 12.078], [-11.456, 12.077], [-11.514, 12.443], [-11.468, 12.755], [-11.553, 13.141], [-11.928, 13.422], [-12.125, 13.995], [-12.171, 14.617]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Malta`,
        originalName: `Malta`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[14.566, 35.853], [14.533, 35.82], [14.436, 35.822], [14.352, 35.872], [14.351, 35.978], [14.448, 35.957], [14.537, 35.886], [14.566, 35.853]]], [[[14.313, 36.028], [14.254, 36.012], [14.194, 36.042], [14.18, 36.06], [14.263, 36.076], [14.304, 36.062], [14.321, 36.036], [14.313, 36.028]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Myanmar`,
        originalName: `Myanmar`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[99.543, 20.187], [98.96, 19.753], [98.254, 19.708], [97.798, 18.627], [97.376, 18.445], [97.859, 17.568], [98.494, 16.838], [98.903, 16.178], [98.537, 15.308], [98.192, 15.124], [98.431, 14.622], [99.098, 13.828], [99.212, 13.269], [99.196, 12.805], [99.587, 11.893], [99.038, 10.961], [98.554, 9.933], [98.457, 10.675], [98.765, 11.441], [98.428, 12.033], [98.51, 13.122], [98.104, 13.64], [97.778, 14.837], [97.597, 16.101], [97.165, 16.929], [96.506, 16.427], [95.369, 15.714], [94.808, 15.803], [94.189, 16.038], [94.533, 17.277], [94.325, 18.214], [93.541, 19.366], [93.663, 19.727], [93.078, 19.855], [92.369, 20.671], [92.303, 21.475], [92.652, 21.324], [92.673, 22.041], [93.166, 22.278], [93.06, 22.703], [93.286, 23.044], [93.325, 24.079], [94.107, 23.851], [94.553, 24.675], [94.603, 25.162], [95.155, 26.001], [95.125, 26.574], [96.419, 27.265], [97.134, 27.084], [97.052, 27.699], [97.403, 27.883], [97.327, 28.262], [97.912, 28.336], [98.246, 27.747], [98.683, 27.509], [98.712, 26.744], [98.672, 25.919], [97.725, 25.084], [97.605, 23.897], [98.66, 24.063], [98.899, 23.143], [99.532, 22.949], [99.241, 22.118], [99.983, 21.743], [100.417, 21.559], [101.15, 21.85], [101.18, 21.437], [100.329, 20.786], [100.116, 20.418], [99.543, 20.187]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Montenegro`,
        originalName: `Montenegro`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[19.802, 42.5], [19.738, 42.688], [19.304, 42.196], [19.372, 41.878], [19.162, 41.955], [18.882, 42.282], [18.45, 42.48], [18.56, 42.65], [18.706, 43.2], [19.032, 43.433], [19.219, 43.524], [19.484, 43.352], [19.63, 43.214], [19.959, 43.106], [20.34, 42.899], [20.258, 42.813], [20.071, 42.589], [19.802, 42.5]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Mongolia`,
        originalName: `Mongolia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[87.751, 49.297], [88.806, 49.471], [90.714, 50.332], [92.235, 50.802], [93.104, 50.495], [94.148, 50.481], [94.816, 50.013], [95.814, 49.977], [97.26, 49.726], [98.232, 50.422], [97.826, 51.011], [98.861, 52.047], [99.982, 51.634], [100.889, 51.517], [102.065, 51.26], [102.256, 50.511], [103.677, 50.09], [104.622, 50.275], [105.887, 50.406], [106.889, 50.274], [107.868, 49.794], [108.475, 49.283], [109.402, 49.293], [110.662, 49.13], [111.581, 49.378], [112.898, 49.544], [114.362, 50.248], [114.962, 50.14], [115.486, 49.805], [116.679, 49.889], [116.192, 49.135], [115.485, 48.135], [115.743, 47.727], [116.309, 47.853], [117.296, 47.698], [118.064, 48.067], [118.867, 47.747], [119.773, 47.048], [119.663, 46.693], [118.874, 46.805], [117.422, 46.673], [116.718, 46.388], [115.985, 45.727], [114.46, 45.34], [113.464, 44.809], [112.436, 45.012], [111.873, 45.102], [111.348, 44.457], [111.668, 44.073], [111.83, 43.743], [111.13, 43.407], [110.412, 42.871], [109.244, 42.519], [107.745, 42.482], [106.129, 42.134], [104.965, 41.597], [104.522, 41.908], [103.312, 41.907], [101.833, 42.515], [100.846, 42.664], [99.516, 42.525], [97.452, 42.749], [96.349, 42.726], [95.762, 43.319], [95.307, 44.241], [94.689, 44.352], [93.481, 44.975], [92.134, 45.115], [90.946, 45.286], [90.586, 45.72], [90.971, 46.888], [90.281, 47.694], [88.854, 48.069], [88.014, 48.599], [87.751, 49.297]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Mozambique`,
        originalName: `Mozambique`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[34.56, -11.52], [35.312, -11.439], [36.514, -11.721], [36.775, -11.595], [37.471, -11.569], [37.828, -11.269], [38.428, -11.285], [39.521, -10.897], [40.317, -10.317], [40.478, -10.765], [40.437, -11.762], [40.561, -12.639], [40.6, -14.202], [40.775, -14.692], [40.477, -15.406], [40.089, -16.101], [39.453, -16.721], [38.538, -17.101], [37.411, -17.586], [36.281, -18.66], [35.896, -18.842], [35.198, -19.553], [34.786, -19.784], [34.702, -20.497], [35.176, -21.254], [35.373, -21.841], [35.386, -22.14], [35.563, -22.09], [35.534, -23.071], [35.372, -23.535], [35.607, -23.707], [35.459, -24.123], [35.041, -24.478], [34.216, -24.816], [33.013, -25.358], [32.575, -25.727], [32.66, -26.149], [32.916, -26.216], [32.83, -26.742], [32.072, -26.734], [31.986, -26.292], [31.838, -25.843], [31.752, -25.484], [31.931, -24.369], [31.67, -23.659], [31.191, -22.252], [32.245, -21.116], [32.509, -20.395], [32.66, -20.304], [32.773, -19.716], [32.612, -19.419], [32.655, -18.672], [32.85, -17.979], [32.848, -16.713], [32.328, -16.392], [31.852, -16.319], [31.636, -16.072], [31.173, -15.861], [30.339, -15.881], [30.274, -15.508], [30.179, -14.796], [33.214, -13.972], [33.79, -14.452], [34.065, -14.36], [34.46, -14.613], [34.518, -15.014], [34.307, -15.479], [34.381, -16.184], [35.034, -16.801], [35.339, -16.107], [35.772, -15.897], [35.687, -14.611], [35.268, -13.888], [34.907, -13.565], [34.56, -13.58], [34.28, -12.28], [34.56, -11.52]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Mauritania`,
        originalName: `Mauritania`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-12.171, 14.617], [-12.831, 15.304], [-13.436, 16.039], [-14.1, 16.304], [-14.577, 16.598], [-15.136, 16.587], [-15.624, 16.369], [-16.121, 16.456], [-16.463, 16.135], [-16.55, 16.674], [-16.271, 17.167], [-16.146, 18.108], [-16.257, 19.097], [-16.378, 19.594], [-16.278, 20.093], [-16.536, 20.568], [-17.063, 21], [-16.845, 21.333], [-12.929, 21.327], [-13.119, 22.771], [-12.874, 23.285], [-11.937, 23.375], [-11.969, 25.933], [-8.687, 25.881], [-8.684, 27.396], [-4.923, 24.975], [-6.454, 24.957], [-5.971, 20.641], [-5.489, 16.325], [-5.315, 16.202], [-5.538, 15.502], [-9.55, 15.486], [-9.7, 15.264], [-10.087, 15.33], [-10.651, 15.133], [-11.349, 15.411], [-11.666, 15.388], [-11.834, 14.799], [-12.171, 14.617]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Malawi`,
        originalName: `Malawi`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[34.56, -11.52], [34.28, -12.28], [34.56, -13.58], [34.907, -13.565], [35.268, -13.888], [35.687, -14.611], [35.772, -15.897], [35.339, -16.107], [35.034, -16.801], [34.381, -16.184], [34.307, -15.479], [34.518, -15.014], [34.46, -14.613], [34.065, -14.36], [33.79, -14.452], [33.214, -13.972], [32.688, -13.713], [32.992, -12.784], [33.306, -12.436], [33.114, -11.607], [33.315, -10.797], [33.486, -10.526], [33.231, -9.677], [32.759, -9.231], [33.74, -9.417], [33.941, -9.694], [34.28, -10.16], [34.56, -11.52]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Malaysia`,
        originalName: `Malaysia`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[101.076, 6.205], [101.154, 5.691], [101.814, 5.811], [102.141, 6.222], [102.371, 6.128], [102.962, 5.524], [103.381, 4.855], [103.439, 4.182], [103.332, 3.727], [103.429, 3.383], [103.502, 2.791], [103.855, 2.515], [104.248, 1.631], [104.229, 1.293], [103.52, 1.226], [102.574, 1.967], [101.391, 2.761], [101.274, 3.27], [100.695, 3.939], [100.557, 4.767], [100.197, 5.312], [100.306, 6.041], [100.086, 6.464], [100.26, 6.643], [101.076, 6.205]]], [[[118.618, 4.478], [117.882, 4.138], [117.015, 4.306], [115.866, 4.307], [115.519, 3.169], [115.134, 2.821], [114.621, 1.431], [113.806, 1.218], [112.86, 1.498], [112.38, 1.41], [111.798, 0.904], [111.159, 0.976], [110.514, 0.773], [109.83, 1.338], [109.663, 2.006], [110.396, 1.664], [111.169, 1.851], [111.37, 2.697], [111.797, 2.886], [112.996, 3.102], [113.713, 3.894], [114.204, 4.526], [114.66, 4.008], [114.87, 4.348], [115.347, 4.317], [115.406, 4.955], [115.451, 5.448], [116.221, 6.143], [116.725, 6.925], [117.13, 6.928], [117.643, 6.422], [117.689, 5.987], [118.348, 5.709], [119.182, 5.408], [119.111, 5.016], [118.44, 4.967], [118.618, 4.478]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Namibia`,
        originalName: `Namibia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[16.345, -28.577], [15.602, -27.821], [15.21, -27.091], [14.99, -26.117], [14.743, -25.393], [14.408, -23.853], [14.386, -22.657], [14.258, -22.111], [13.869, -21.699], [13.352, -20.873], [12.827, -19.673], [12.609, -19.045], [11.795, -18.069], [11.734, -17.302], [12.215, -17.112], [12.814, -16.941], [13.462, -16.971], [14.059, -17.423], [14.21, -17.353], [18.263, -17.31], [18.956, -17.789], [21.377, -17.931], [23.215, -17.523], [24.034, -17.296], [24.682, -17.353], [25.077, -17.579], [25.084, -17.662], [24.521, -17.887], [24.217, -17.889], [23.579, -18.281], [23.197, -17.869], [21.655, -18.219], [20.911, -18.252], [20.881, -21.814], [19.895, -21.849], [19.896, -24.768], [19.895, -28.461], [19.002, -28.972], [18.465, -29.045], [17.836, -28.856], [17.387, -28.784], [17.219, -28.356], [16.824, -28.082], [16.345, -28.577]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `New Caledonia`,
        originalName: `New Caledonia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[165.78, -21.08], [166.6, -21.7], [167.12, -22.16], [166.74, -22.4], [166.19, -22.13], [165.474, -21.68], [164.83, -21.15], [164.168, -20.445], [164.03, -20.106], [164.46, -20.12], [165.02, -20.46], [165.46, -20.8], [165.78, -21.08]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Niger`,
        originalName: `Niger`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[2.154, 11.94], [2.177, 12.625], [1.024, 12.852], [0.993, 13.336], [0.43, 13.989], [0.296, 14.444], [0.375, 14.929], [1.016, 14.968], [1.386, 15.324], [2.75, 15.41], [3.638, 15.568], [3.723, 16.184], [4.27, 16.852], [4.267, 19.155], [5.678, 19.601], [8.573, 21.566], [12, 23.472], [13.581, 23.041], [14.144, 22.491], [14.851, 22.863], [15.097, 21.309], [15.471, 21.048], [15.487, 20.73], [15.903, 20.388], [15.686, 19.957], [15.3, 17.928], [15.248, 16.627], [13.972, 15.684], [13.54, 14.367], [13.957, 13.997], [13.954, 13.353], [14.596, 13.33], [14.496, 12.859], [14.214, 12.802], [14.181, 12.484], [13.995, 12.462], [13.319, 13.556], [13.084, 13.596], [12.302, 13.037], [11.528, 13.329], [10.99, 13.387], [10.701, 13.247], [10.115, 13.277], [9.525, 12.851], [9.015, 12.827], [7.805, 13.344], [7.331, 13.098], [6.82, 13.115], [6.445, 13.493], [5.443, 13.866], [4.368, 13.747], [4.108, 13.531], [3.967, 12.956], [3.681, 12.553], [3.611, 11.66], [2.849, 12.236], [2.49, 12.233], [2.154, 11.94]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Nigeria`,
        originalName: `Nigeria`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[8.5, 4.772], [7.462, 4.412], [7.083, 4.465], [6.698, 4.241], [5.898, 4.262], [5.363, 4.888], [5.034, 5.612], [4.326, 6.271], [3.574, 6.258], [2.692, 6.259], [2.749, 7.871], [2.724, 8.507], [2.912, 9.138], [3.22, 9.444], [3.705, 10.063], [3.6, 10.332], [3.797, 10.735], [3.572, 11.328], [3.611, 11.66], [3.681, 12.553], [3.967, 12.956], [4.108, 13.531], [4.368, 13.747], [5.443, 13.866], [6.445, 13.493], [6.82, 13.115], [7.331, 13.098], [7.805, 13.344], [9.015, 12.827], [9.525, 12.851], [10.115, 13.277], [10.701, 13.247], [10.99, 13.387], [11.528, 13.329], [12.302, 13.037], [13.084, 13.596], [13.319, 13.556], [13.995, 12.462], [14.181, 12.484], [14.577, 12.085], [14.468, 11.905], [14.415, 11.572], [13.573, 10.799], [13.309, 10.16], [13.168, 9.641], [12.955, 9.418], [12.754, 8.718], [12.219, 8.306], [12.064, 7.8], [11.839, 7.397], [11.746, 6.981], [11.059, 6.644], [10.497, 7.055], [10.118, 7.039], [9.523, 6.453], [9.233, 6.444], [8.758, 5.48], [8.5, 4.772]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Nicaragua`,
        originalName: `Nicaragua`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-85.713, 11.088], [-86.058, 11.403], [-86.526, 11.807], [-86.746, 12.144], [-87.168, 12.458], [-87.668, 12.91], [-87.557, 13.065], [-87.392, 12.914], [-87.317, 12.985], [-87.006, 13.026], [-86.881, 13.254], [-86.734, 13.263], [-86.755, 13.755], [-86.521, 13.778], [-86.312, 13.771], [-86.096, 14.038], [-85.801, 13.836], [-85.699, 13.96], [-85.514, 14.079], [-85.165, 14.354], [-85.149, 14.56], [-85.053, 14.552], [-84.925, 14.79], [-84.82, 14.82], [-84.65, 14.667], [-84.449, 14.622], [-84.228, 14.749], [-83.976, 14.749], [-83.629, 14.88], [-83.49, 15.016], [-83.147, 14.996], [-83.233, 14.9], [-83.284, 14.677], [-83.182, 14.311], [-83.412, 13.97], [-83.52, 13.568], [-83.552, 13.127], [-83.499, 12.869], [-83.473, 12.419], [-83.626, 12.321], [-83.72, 11.893], [-83.651, 11.629], [-83.855, 11.373], [-83.809, 11.103], [-83.656, 10.939], [-83.895, 10.727], [-84.19, 10.793], [-84.356, 10.999], [-84.673, 11.083], [-84.903, 10.952], [-85.562, 11.217], [-85.713, 11.088]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Netherlands`,
        originalName: `Netherlands`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[6.074, 53.51], [6.905, 53.482], [7.092, 53.144], [6.843, 52.228], [6.589, 51.852], [5.989, 51.852], [6.157, 50.804], [5.607, 51.037], [4.974, 51.475], [4.047, 51.267], [3.315, 51.346], [3.83, 51.621], [4.706, 53.092], [6.074, 53.51]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Norway`,
        originalName: `Norway`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[28.166, 71.185], [31.293, 70.454], [30.005, 70.186], [31.101, 69.558], [29.4, 69.157], [28.592, 69.065], [29.016, 69.766], [27.732, 70.164], [26.18, 69.825], [25.689, 69.092], [24.736, 68.65], [23.662, 68.891], [22.356, 68.842], [21.245, 69.37], [20.646, 69.106], [20.025, 69.065], [19.879, 68.407], [17.994, 68.567], [17.729, 68.011], [16.769, 68.014], [16.109, 67.302], [15.108, 66.194], [13.556, 64.787], [13.92, 64.445], [13.572, 64.049], [12.58, 64.066], [11.931, 63.128], [11.992, 61.8], [12.631, 61.294], [12.3, 60.118], [11.468, 59.432], [11.027, 58.856], [10.357, 59.47], [8.382, 58.313], [7.049, 58.079], [5.666, 58.588], [5.308, 59.663], [4.992, 61.971], [5.913, 62.614], [8.553, 63.454], [10.528, 64.486], [12.358, 65.88], [14.761, 67.811], [16.436, 68.563], [19.184, 69.817], [21.378, 70.255], [23.024, 70.202], [24.547, 71.03], [26.37, 70.986], [28.166, 71.185]]], [[[24.724, 77.854], [22.49, 77.445], [20.726, 77.677], [21.416, 77.935], [20.812, 78.255], [22.884, 78.455], [23.281, 78.08], [24.724, 77.854]]], [[[18.252, 79.702], [21.544, 78.956], [19.027, 78.563], [18.472, 77.827], [17.594, 77.638], [17.118, 76.809], [15.913, 76.77], [13.763, 77.38], [14.67, 77.736], [13.171, 78.025], [11.222, 78.869], [10.445, 79.652], [13.171, 80.01], [13.719, 79.66], [15.143, 79.674], [15.523, 80.016], [16.991, 80.051], [18.252, 79.702]]], [[[25.448, 80.407], [27.408, 80.056], [25.925, 79.518], [23.024, 79.4], [20.075, 79.567], [19.897, 79.842], [18.462, 79.86], [17.368, 80.319], [20.456, 80.598], [21.908, 80.358], [22.919, 80.657], [25.448, 80.407]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Nepal`,
        originalName: `Nepal`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[88.12, 27.877], [88.043, 27.446], [88.175, 26.81], [88.06, 26.415], [87.227, 26.398], [86.024, 26.631], [85.252, 26.726], [84.675, 27.235], [83.304, 27.365], [82, 27.925], [81.057, 28.416], [80.088, 28.794], [80.477, 29.73], [81.111, 30.183], [81.526, 30.423], [82.328, 30.115], [83.337, 29.464], [83.899, 29.32], [84.235, 28.84], [85.012, 28.643], [85.823, 28.204], [86.955, 27.974], [88.12, 27.877]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `New Zealand`,
        originalName: `New Zealand`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[173.02, -40.919], [173.247, -41.332], [173.958, -40.927], [174.248, -41.349], [174.249, -41.77], [173.876, -42.233], [173.223, -42.97], [172.711, -43.372], [173.08, -43.853], [172.309, -43.866], [171.453, -44.243], [171.185, -44.897], [170.617, -45.909], [169.831, -46.356], [169.332, -46.641], [168.411, -46.62], [167.764, -46.29], [166.677, -46.22], [166.509, -45.853], [167.046, -45.111], [168.304, -44.124], [168.949, -43.936], [169.668, -43.555], [170.525, -43.032], [171.125, -42.513], [171.57, -41.767], [171.949, -41.514], [172.097, -40.956], [172.799, -40.494], [173.02, -40.919]]], [[[174.612, -36.156], [175.337, -37.209], [175.358, -36.526], [175.809, -36.799], [175.958, -37.555], [176.763, -37.881], [177.439, -37.961], [178.01, -37.58], [178.517, -37.695], [178.275, -38.583], [177.97, -39.166], [177.207, -39.146], [176.94, -39.45], [177.033, -39.88], [176.886, -40.066], [176.508, -40.605], [176.012, -41.29], [175.24, -41.688], [175.068, -41.426], [174.651, -41.282], [175.228, -40.459], [174.9, -39.909], [173.824, -39.509], [173.852, -39.147], [174.575, -38.798], [174.743, -38.028], [174.697, -37.381], [174.292, -36.711], [174.319, -36.535], [173.841, -36.122], [173.054, -35.237], [172.636, -34.529], [173.007, -34.451], [173.551, -35.006], [174.329, -35.265], [174.612, -36.156]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Oman`,
        originalName: `Oman`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[58.861, 21.114], [58.488, 20.429], [58.034, 20.481], [57.826, 20.243], [57.666, 19.736], [57.789, 19.068], [57.694, 18.945], [57.234, 18.948], [56.61, 18.574], [56.512, 18.087], [56.284, 17.876], [55.661, 17.884], [55.27, 17.632], [55.275, 17.228], [54.791, 16.951], [54.239, 17.045], [53.571, 16.708], [53.109, 16.651], [52.782, 17.35], [52, 19], [55, 20], [55.667, 22], [55.208, 22.708], [55.234, 23.111], [55.526, 23.525], [55.529, 23.934], [55.981, 24.131], [55.804, 24.27], [55.886, 24.921], [56.397, 24.925], [56.845, 24.242], [57.403, 23.879], [58.137, 23.748], [58.729, 23.566], [59.181, 22.992], [59.45, 22.66], [59.808, 22.534], [59.806, 22.311], [59.442, 21.715], [59.282, 21.434], [58.861, 21.114]]], [[[56.391, 25.896], [56.261, 25.715], [56.071, 26.055], [56.362, 26.396], [56.486, 26.309], [56.391, 25.896]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Pakistan`,
        originalName: `Pakistan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[75.158, 37.133], [75.897, 36.667], [76.193, 35.898], [77.837, 35.494], [76.872, 34.654], [75.757, 34.505], [74.24, 34.749], [73.75, 34.318], [74.104, 33.441], [74.452, 32.765], [75.259, 32.271], [74.406, 31.693], [74.421, 30.98], [73.451, 29.976], [72.824, 28.962], [71.778, 27.913], [70.616, 27.989], [69.514, 26.941], [70.169, 26.492], [70.283, 25.722], [70.845, 25.215], [71.043, 24.357], [68.843, 24.359], [68.177, 23.692], [67.444, 23.945], [67.145, 24.664], [66.373, 25.425], [64.53, 25.237], [62.906, 25.218], [61.497, 25.078], [61.874, 26.24], [63.317, 26.757], [63.234, 27.217], [62.755, 27.379], [62.728, 28.26], [61.772, 28.699], [61.369, 29.303], [60.874, 29.829], [62.55, 29.319], [63.55, 29.468], [64.148, 29.341], [64.35, 29.56], [65.047, 29.472], [66.346, 29.888], [66.381, 30.739], [66.939, 31.305], [67.683, 31.303], [67.793, 31.583], [68.557, 31.713], [68.927, 31.62], [69.318, 31.901], [69.263, 32.502], [69.687, 33.105], [70.324, 33.359], [69.931, 34.02], [70.882, 33.989], [71.157, 34.349], [71.115, 34.733], [71.613, 35.153], [71.499, 35.651], [71.262, 36.074], [71.846, 36.51], [72.92, 36.72], [74.068, 36.836], [74.576, 37.021], [75.158, 37.133]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Panama`,
        originalName: `Panama`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-77.882, 7.224], [-78.215, 7.512], [-78.429, 8.052], [-78.182, 8.319], [-78.435, 8.388], [-78.622, 8.718], [-79.12, 8.996], [-79.558, 8.932], [-79.761, 8.585], [-80.164, 8.333], [-80.383, 8.298], [-80.481, 8.09], [-80.004, 7.548], [-80.277, 7.42], [-80.421, 7.272], [-80.886, 7.221], [-81.06, 7.818], [-81.19, 7.648], [-81.52, 7.707], [-81.721, 8.109], [-82.131, 8.175], [-82.391, 8.292], [-82.82, 8.291], [-82.851, 8.074], [-82.966, 8.225], [-82.913, 8.424], [-82.83, 8.626], [-82.869, 8.807], [-82.719, 8.926], [-82.927, 9.074], [-82.933, 9.477], [-82.546, 9.566], [-82.187, 9.207], [-82.208, 8.996], [-81.809, 8.951], [-81.714, 9.032], [-81.439, 8.786], [-80.947, 8.859], [-80.522, 9.111], [-79.915, 9.313], [-79.573, 9.612], [-79.021, 9.553], [-79.058, 9.455], [-78.501, 9.42], [-78.056, 9.248], [-77.73, 8.947], [-77.353, 8.671], [-77.475, 8.524], [-77.243, 7.935], [-77.431, 7.638], [-77.753, 7.71], [-77.882, 7.224]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Peru`,
        originalName: `Peru`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-69.59, -17.58], [-69.858, -18.093], [-70.373, -18.348], [-71.375, -17.774], [-71.462, -17.363], [-73.445, -16.359], [-75.238, -15.266], [-76.009, -14.649], [-76.423, -13.823], [-76.259, -13.535], [-77.106, -12.223], [-78.092, -10.378], [-79.037, -8.387], [-79.446, -7.931], [-79.761, -7.194], [-80.537, -6.542], [-81.25, -6.137], [-80.926, -5.691], [-81.411, -4.737], [-81.1, -4.036], [-80.303, -3.405], [-80.184, -3.821], [-80.469, -4.059], [-80.442, -4.426], [-80.029, -4.346], [-79.625, -4.454], [-79.205, -4.959], [-78.64, -4.548], [-78.451, -3.873], [-77.838, -3.003], [-76.635, -2.609], [-75.545, -1.562], [-75.234, -0.911], [-75.373, -0.152], [-75.107, -0.057], [-74.442, -0.531], [-74.122, -1.003], [-73.66, -1.26], [-73.07, -2.309], [-72.326, -2.434], [-71.775, -2.17], [-71.414, -2.343], [-70.813, -2.257], [-70.048, -2.725], [-70.693, -3.743], [-70.394, -3.767], [-69.894, -4.298], [-70.795, -4.251], [-70.929, -4.402], [-71.748, -4.594], [-72.892, -5.275], [-72.965, -5.741], [-73.22, -6.089], [-73.12, -6.63], [-73.724, -6.919], [-73.723, -7.341], [-73.987, -7.524], [-73.571, -8.424], [-73.015, -9.033], [-73.227, -9.462], [-72.563, -9.52], [-72.185, -10.054], [-71.302, -10.079], [-70.482, -9.49], [-70.549, -11.009], [-70.094, -11.124], [-69.53, -10.952], [-68.665, -12.561], [-68.88, -12.9], [-68.929, -13.603], [-68.949, -14.454], [-69.34, -14.953], [-69.16, -15.324], [-69.39, -15.66], [-68.96, -16.501], [-69.59, -17.58]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Philippines`,
        originalName: `Philippines`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[126.377, 8.415], [126.479, 7.75], [126.537, 7.189], [126.197, 6.274], [125.831, 7.294], [125.364, 6.786], [125.683, 6.05], [125.397, 5.581], [124.22, 6.161], [123.939, 6.885], [124.244, 7.361], [123.61, 7.834], [123.296, 7.419], [122.826, 7.457], [122.085, 6.899], [121.92, 7.192], [122.312, 8.035], [122.942, 8.316], [123.488, 8.693], [123.841, 8.24], [124.601, 8.514], [124.765, 8.96], [125.471, 8.987], [125.412, 9.76], [126.223, 9.286], [126.307, 8.782], [126.377, 8.415]]], [[[123.982, 10.279], [123.623, 9.95], [123.31, 9.318], [122.996, 9.022], [122.38, 9.713], [122.586, 9.981], [122.837, 10.261], [122.947, 10.882], [123.499, 10.941], [123.338, 10.267], [124.078, 11.233], [123.982, 10.279]]], [[[118.505, 9.316], [117.174, 8.367], [117.664, 9.067], [118.387, 9.684], [118.987, 10.376], [119.511, 11.37], [119.69, 10.554], [119.029, 10.004], [118.505, 9.316]]], [[[121.884, 11.892], [122.484, 11.582], [123.12, 11.584], [123.101, 11.166], [122.638, 10.741], [122.003, 10.441], [121.967, 10.906], [122.038, 11.416], [121.884, 11.892]]], [[[125.503, 12.163], [125.783, 11.046], [125.012, 11.311], [125.033, 10.976], [125.277, 10.359], [124.802, 10.135], [124.76, 10.838], [124.459, 10.89], [124.303, 11.495], [124.891, 11.416], [124.878, 11.794], [124.267, 12.558], [125.227, 12.536], [125.503, 12.163]]], [[[121.527, 13.07], [121.262, 12.206], [120.834, 12.704], [120.323, 13.466], [121.18, 13.43], [121.527, 13.07]]], [[[121.321, 18.504], [121.938, 18.219], [122.246, 18.479], [122.337, 18.225], [122.174, 17.81], [122.516, 17.094], [122.252, 16.262], [121.663, 15.931], [121.505, 15.125], [121.729, 14.328], [122.259, 14.218], [122.701, 14.337], [123.95, 13.782], [123.855, 13.238], [124.181, 12.998], [124.077, 12.537], [123.298, 13.028], [122.929, 13.553], [122.671, 13.186], [122.035, 13.784], [121.126, 13.637], [120.629, 13.858], [120.679, 14.271], [120.992, 14.525], [120.693, 14.757], [120.564, 14.396], [120.07, 14.971], [119.921, 15.406], [119.884, 16.364], [120.286, 16.035], [120.39, 17.599], [120.716, 18.505], [121.321, 18.504]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Papua New Guinea`,
        originalName: `Papua New Guinea`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[155.88, -6.82], [155.6, -6.92], [155.167, -6.536], [154.729, -5.901], [154.514, -5.139], [154.653, -5.042], [154.76, -5.34], [155.063, -5.567], [155.548, -6.201], [156.02, -6.54], [155.88, -6.82]]], [[[151.983, -5.478], [151.459, -5.56], [151.301, -5.841], [150.754, -6.084], [150.241, -6.318], [149.71, -6.317], [148.89, -6.026], [148.319, -5.747], [148.402, -5.438], [149.298, -5.584], [149.846, -5.506], [149.996, -5.026], [150.14, -5.001], [150.237, -5.532], [150.807, -5.456], [151.09, -5.114], [151.648, -4.757], [151.538, -4.168], [152.137, -4.149], [152.339, -4.313], [152.319, -4.868], [151.983, -5.478]]], [[[147.192, -7.388], [148.085, -8.044], [148.734, -9.105], [149.307, -9.071], [149.267, -9.514], [150.039, -9.684], [149.739, -9.873], [150.802, -10.294], [150.691, -10.583], [150.028, -10.652], [149.782, -10.393], [148.923, -10.281], [147.913, -10.13], [147.135, -9.492], [146.568, -8.943], [146.048, -8.067], [144.744, -7.63], [143.897, -7.915], [143.286, -8.245], [143.414, -8.983], [142.628, -9.327], [142.068, -9.16], [141.034, -9.118], [141.017, -5.859], [141, -2.6], [142.735, -3.289], [144.584, -3.861], [145.273, -4.374], [145.83, -4.876], [145.982, -5.466], [147.648, -6.084], [147.891, -6.614], [146.971, -6.722], [147.192, -7.388]]], [[[153.14, -4.5], [152.827, -4.766], [152.639, -4.176], [152.406, -3.79], [151.953, -3.462], [151.384, -3.035], [150.662, -2.741], [150.94, -2.5], [151.48, -2.78], [151.82, -3], [152.24, -3.24], [152.64, -3.66], [153.02, -3.98], [153.14, -4.5]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Poland`,
        originalName: `Poland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[15.017, 51.107], [14.607, 51.745], [14.685, 52.09], [14.438, 52.625], [14.075, 52.981], [14.353, 53.248], [14.12, 53.757], [14.803, 54.051], [16.363, 54.513], [17.623, 54.852], [18.621, 54.683], [18.696, 54.439], [19.661, 54.426], [20.892, 54.313], [22.731, 54.328], [23.244, 54.221], [23.484, 53.912], [23.528, 53.47], [23.805, 53.09], [23.799, 52.691], [23.199, 52.487], [23.508, 52.024], [23.527, 51.578], [24.03, 50.705], [23.923, 50.425], [23.427, 50.309], [22.518, 49.477], [22.776, 49.027], [22.558, 49.086], [21.608, 49.47], [20.888, 49.329], [20.416, 49.431], [19.825, 49.217], [19.321, 49.572], [18.91, 49.436], [18.853, 49.496], [18.393, 49.989], [17.649, 50.049], [17.555, 50.362], [16.869, 50.474], [16.719, 50.216], [16.176, 50.423], [16.239, 50.698], [15.491, 50.785], [15.017, 51.107]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Puerto Rico`,
        originalName: `Puerto Rico`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-66.282, 18.515], [-65.771, 18.427], [-65.591, 18.228], [-65.847, 17.976], [-66.6, 17.982], [-67.184, 17.947], [-67.242, 18.374], [-67.101, 18.521], [-66.282, 18.515]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `North Korea`,
        originalName: `North Korea`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[130.64, 42.395], [130.78, 42.22], [130.4, 42.28], [129.966, 41.941], [129.667, 41.601], [129.705, 40.883], [129.188, 40.662], [129.01, 40.485], [128.633, 40.19], [127.967, 40.025], [127.533, 39.757], [127.502, 39.324], [127.385, 39.213], [127.783, 39.051], [128.35, 38.612], [128.206, 38.37], [127.78, 38.305], [127.073, 38.256], [126.684, 37.805], [126.237, 37.84], [126.175, 37.75], [125.689, 37.94], [125.568, 37.752], [125.275, 37.669], [125.24, 37.857], [124.981, 37.949], [124.712, 38.108], [124.986, 38.548], [125.222, 38.666], [125.133, 38.849], [125.387, 39.388], [125.321, 39.551], [124.737, 39.66], [124.266, 39.928], [125.08, 40.57], [126.182, 41.107], [126.869, 41.817], [127.344, 41.503], [128.208, 41.467], [128.052, 41.994], [129.597, 42.425], [129.994, 42.985], [130.64, 42.395]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Portugal`,
        originalName: `Portugal`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-9.035, 41.881], [-8.672, 42.135], [-8.264, 42.28], [-8.013, 41.791], [-7.423, 41.792], [-7.251, 41.918], [-6.669, 41.883], [-6.389, 41.382], [-6.851, 41.111], [-6.864, 40.331], [-7.026, 40.185], [-7.067, 39.712], [-7.499, 39.63], [-7.098, 39.03], [-7.374, 38.373], [-7.029, 38.076], [-7.167, 37.804], [-7.537, 37.429], [-7.454, 37.098], [-7.856, 36.838], [-8.383, 36.979], [-8.899, 36.869], [-8.746, 37.651], [-8.84, 38.266], [-9.287, 38.358], [-9.527, 38.737], [-9.447, 39.392], [-9.048, 39.755], [-8.977, 40.159], [-8.769, 40.761], [-8.791, 41.184], [-8.991, 41.543], [-9.035, 41.881]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Paraguay`,
        originalName: `Paraguay`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-62.685, -22.249], [-62.291, -21.052], [-62.266, -20.514], [-61.786, -19.634], [-60.044, -19.343], [-59.115, -19.357], [-58.183, -19.868], [-58.166, -20.177], [-57.871, -20.733], [-57.937, -22.09], [-56.882, -22.282], [-56.473, -22.086], [-55.798, -22.357], [-55.611, -22.656], [-55.518, -23.572], [-55.401, -23.957], [-55.028, -24.001], [-54.653, -23.84], [-54.293, -24.021], [-54.293, -24.571], [-54.429, -25.162], [-54.625, -25.739], [-54.789, -26.622], [-55.696, -27.388], [-56.487, -27.548], [-57.61, -27.396], [-58.618, -27.124], [-57.634, -25.604], [-57.777, -25.162], [-58.807, -24.771], [-60.029, -24.033], [-60.847, -23.881], [-62.685, -22.249]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Qatar`,
        originalName: `Qatar`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[50.81, 24.755], [50.744, 25.482], [51.013, 26.007], [51.286, 26.115], [51.589, 25.801], [51.607, 25.216], [51.39, 24.627], [51.112, 24.556], [50.81, 24.755]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Romania`,
        originalName: `Romania`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[22.711, 47.882], [23.142, 48.096], [23.761, 47.986], [24.402, 47.982], [24.866, 47.738], [25.208, 47.891], [25.946, 47.987], [26.197, 48.221], [26.619, 48.221], [26.924, 48.123], [27.234, 47.827], [27.551, 47.405], [28.128, 46.81], [28.16, 46.372], [28.054, 45.945], [28.234, 45.488], [28.68, 45.304], [29.15, 45.465], [29.603, 45.293], [29.627, 45.035], [29.142, 44.82], [28.838, 44.914], [28.558, 43.707], [27.97, 43.812], [27.242, 44.176], [26.065, 43.943], [25.569, 43.688], [24.101, 43.741], [23.332, 43.897], [22.945, 43.824], [22.657, 44.235], [22.474, 44.409], [22.706, 44.578], [22.459, 44.703], [22.145, 44.478], [21.562, 44.769], [21.484, 45.181], [20.874, 45.416], [20.762, 45.735], [20.22, 46.127], [21.022, 46.316], [21.627, 46.994], [22.1, 47.672], [22.711, 47.882]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Russia`,
        originalName: `Russia`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[143.648, 50.748], [144.654, 48.976], [143.174, 49.307], [142.559, 47.862], [143.533, 46.837], [143.505, 46.138], [142.748, 46.741], [142.092, 45.967], [141.907, 46.806], [142.018, 47.78], [141.904, 48.859], [142.136, 49.615], [142.18, 50.952], [141.594, 51.935], [141.683, 53.302], [142.607, 53.762], [142.21, 54.225], [142.655, 54.366], [142.915, 53.705], [143.261, 52.741], [143.235, 51.757], [143.648, 50.748]]], [[[22.731, 54.328], [20.892, 54.313], [19.661, 54.426], [19.888, 54.866], [21.268, 55.19], [22.316, 55.015], [22.758, 54.857], [22.651, 54.583], [22.731, 54.328]]], [[[-175.014, 66.584], [-174.34, 66.336], [-174.572, 67.062], [-171.857, 66.913], [-169.9, 65.977], [-170.891, 65.541], [-172.53, 65.438], [-172.555, 64.461], [-172.955, 64.253], [-173.892, 64.283], [-174.654, 64.631], [-175.984, 64.923], [-176.207, 65.357], [-177.223, 65.52], [-178.36, 65.391], [-178.903, 65.74], [-178.686, 66.112], [-179.884, 65.875], [-179.433, 65.404], [-180, 64.98], [-180, 68.964], [-177.55, 68.2], [-174.928, 67.206], [-175.014, 66.584]]], [[[180, 70.832], [178.903, 70.781], [178.725, 71.099], [180, 71.516], [180, 70.832]]], [[[-178.694, 70.893], [-180, 70.832], [-180, 71.516], [-179.872, 71.558], [-179.024, 71.556], [-177.578, 71.269], [-177.664, 71.133], [-178.694, 70.893]]], [[[143.604, 73.212], [142.088, 73.205], [140.038, 73.317], [139.863, 73.37], [140.812, 73.765], [142.062, 73.858], [143.483, 73.475], [143.604, 73.212]]], [[[150.732, 75.084], [149.576, 74.689], [147.977, 74.778], [146.119, 75.173], [146.358, 75.497], [148.222, 75.346], [150.732, 75.084]]], [[[145.086, 75.563], [144.3, 74.82], [140.614, 74.848], [138.955, 74.611], [136.974, 75.262], [137.512, 75.949], [138.831, 76.137], [141.472, 76.093], [145.086, 75.563]]], [[[57.536, 70.72], [56.945, 70.633], [53.677, 70.763], [53.412, 71.207], [51.602, 71.475], [51.456, 72.015], [52.478, 72.229], [52.444, 72.775], [54.428, 73.628], [53.508, 73.75], [55.902, 74.627], [55.632, 75.081], [57.869, 75.609], [61.17, 76.252], [64.498, 76.439], [66.211, 76.81], [68.157, 76.94], [68.852, 76.545], [68.181, 76.234], [64.637, 75.738], [61.584, 75.261], [58.477, 74.309], [56.987, 73.333], [55.419, 72.371], [55.623, 71.541], [57.536, 70.72]]], [[[106.97, 76.974], [107.24, 76.48], [108.154, 76.723], [111.077, 76.71], [113.332, 76.222], [114.134, 75.848], [113.885, 75.328], [112.779, 75.032], [110.151, 74.477], [109.4, 74.18], [110.64, 74.04], [112.119, 73.788], [113.02, 73.977], [113.53, 73.335], [113.969, 73.595], [115.568, 73.753], [118.776, 73.588], [119.02, 73.12], [123.201, 72.971], [123.258, 73.735], [125.38, 73.56], [126.976, 73.565], [128.591, 73.039], [129.052, 72.399], [128.46, 71.98], [129.716, 71.193], [131.289, 70.787], [132.254, 71.836], [133.858, 71.386], [135.562, 71.655], [137.498, 71.348], [138.234, 71.628], [139.87, 71.488], [139.148, 72.416], [140.468, 72.849], [149.5, 72.2], [150.351, 71.606], [152.969, 70.842], [157.007, 71.031], [158.998, 70.867], [159.83, 70.453], [159.709, 69.722], [160.941, 69.437], [162.279, 69.642], [164.052, 69.668], [165.94, 69.472], [167.836, 69.583], [169.578, 68.694], [170.817, 69.014], [170.008, 69.653], [170.453, 70.097], [173.644, 69.817], [175.724, 69.877], [178.6, 69.4], [180, 68.964], [180, 64.98], [179.993, 64.974], [178.707, 64.535], [177.411, 64.608], [178.313, 64.076], [178.908, 63.252], [179.37, 62.983], [179.486, 62.569], [179.228, 62.304], [177.364, 62.522], [174.569, 61.769], [173.68, 61.653], [172.15, 60.95], [170.698, 60.336], [170.331, 59.882], [168.9, 60.574], [166.295, 59.789], [165.84, 60.16], [164.877, 59.732], [163.539, 59.869], [163.217, 59.211], [162.017, 58.243], [162.053, 57.839], [163.192, 57.615], [163.058, 56.159], [162.13, 56.122], [161.701, 55.286], [162.117, 54.855], [160.369, 54.344], [160.022, 53.203], [158.531, 52.959], [158.231, 51.943], [156.79, 51.011], [156.42, 51.7], [155.992, 53.159], [155.434, 55.381], [155.914, 56.768], [156.758, 57.365], [156.81, 57.832], [158.364, 58.056], [160.151, 59.315], [161.872, 60.343], [163.67, 61.141], [164.474, 62.551], [163.258, 62.466], [162.658, 61.642], [160.121, 60.544], [159.302, 61.774], [156.721, 61.434], [154.218, 59.758], [155.044, 59.145], [152.812, 58.884], [151.266, 58.781], [151.338, 59.504], [149.784, 59.656], [148.545, 59.164], [145.487, 59.336], [142.198, 59.04], [138.958, 57.088], [135.126, 54.73], [136.702, 54.604], [137.193, 53.977], [138.165, 53.755], [138.805, 54.255], [139.902, 54.19], [141.345, 53.09], [141.379, 52.239], [140.597, 51.24], [140.513, 50.046], [140.062, 48.447], [138.555, 47], [138.22, 46.308], [136.862, 45.144], [135.515, 43.989], [134.869, 43.398], [133.537, 42.811], [132.906, 42.798], [132.278, 43.285], [130.936, 42.553], [130.78, 42.22], [130.64, 42.395], [130.634, 42.903], [131.145, 42.93], [131.289, 44.112], [131.025, 44.968], [131.883, 45.321], [133.097, 45.144], [133.77, 46.117], [134.112, 47.212], [134.501, 47.578], [135.026, 48.478], [133.374, 48.183], [132.507, 47.789], [130.987, 47.79], [130.582, 48.73], [129.398, 49.441], [127.657, 49.76], [127.287, 50.74], [126.939, 51.354], [126.564, 51.784], [125.946, 52.793], [125.068, 53.161], [123.571, 53.459], [122.246, 53.432], [121.003, 53.251], [120.177, 52.754], [120.726, 52.516], [120.738, 51.964], [120.182, 51.644], [119.279, 50.583], [119.288, 50.143], [117.879, 49.511], [116.679, 49.889], [115.486, 49.805], [114.962, 50.14], [114.362, 50.248], [112.898, 49.544], [111.581, 49.378], [110.662, 49.13], [109.402, 49.293], [108.475, 49.283], [107.868, 49.794], [106.889, 50.274], [105.887, 50.406], [104.622, 50.275], [103.677, 50.09], [102.256, 50.511], [102.065, 51.26], [100.889, 51.517], [99.982, 51.634], [98.861, 52.047], [97.826, 51.011], [98.232, 50.422], [97.26, 49.726], [95.814, 49.977], [94.816, 50.013], [94.148, 50.481], [93.104, 50.495], [92.235, 50.802], [90.714, 50.332], [88.806, 49.471], [87.751, 49.297], [87.36, 49.215], [86.829, 49.827], [85.541, 49.693], [85.116, 50.117], [84.416, 50.311], [83.935, 50.889], [83.383, 51.069], [81.946, 50.812], [80.568, 51.388], [80.036, 50.865], [77.801, 53.404], [76.525, 54.177], [76.891, 54.491], [74.385, 53.547], [73.426, 53.49], [73.509, 54.036], [72.224, 54.377], [71.18, 54.133], [70.865, 55.17], [69.068, 55.385], [68.169, 54.97], [65.667, 54.601], [65.179, 54.354], [61.437, 54.006], [60.978, 53.665], [61.7, 52.98], [60.74, 52.72], [60.927, 52.448], [59.968, 51.96], [61.588, 51.273], [61.337, 50.799], [59.933, 50.842], [59.642, 50.545], [58.363, 51.064], [56.778, 51.044], [55.717, 50.622], [54.533, 51.026], [52.329, 51.719], [50.767, 51.693], [48.702, 50.605], [48.578, 49.875], [47.549, 50.455], [46.752, 49.356], [47.044, 49.152], [46.466, 48.394], [47.315, 47.716], [48.057, 47.744], [48.695, 47.076], [48.593, 46.561], [49.101, 46.399], [48.645, 45.806], [47.676, 45.641], [46.682, 44.609], [47.591, 43.66], [47.493, 42.987], [48.584, 41.809], [47.987, 41.406], [47.816, 41.151], [47.373, 41.22], [46.686, 41.827], [46.405, 41.861], [45.776, 42.092], [45.47, 42.503], [44.538, 42.712], [43.931, 42.555], [43.756, 42.741], [42.394, 43.22], [40.922, 43.382], [40.077, 43.553], [39.955, 43.435], [38.68, 44.28], [37.539, 44.657], [36.675, 45.245], [37.403, 45.405], [38.233, 46.241], [37.674, 46.637], [39.148, 47.045], [39.121, 47.263], [38.224, 47.102], [38.255, 47.546], [38.771, 47.826], [39.738, 47.899], [39.896, 48.232], [39.675, 48.784], [40.081, 49.307], [40.069, 49.601], [38.595, 49.926], [38.011, 49.916], [37.393, 50.384], [36.626, 50.226], [35.356, 50.577], [35.378, 50.774], [35.022, 51.208], [34.225, 51.256], [34.142, 51.566], [34.392, 51.769], [33.753, 52.335], [32.716, 52.238], [32.412, 52.289], [32.159, 52.061], [31.786, 52.102], [31.54, 52.742], [31.305, 53.074], [31.498, 53.167], [32.305, 53.133], [32.694, 53.351], [32.406, 53.618], [31.731, 53.794], [31.791, 53.975], [31.384, 54.157], [30.758, 54.812], [30.972, 55.082], [30.874, 55.551], [29.896, 55.789], [29.372, 55.67], [29.23, 55.918], [28.177, 56.169], [27.855, 56.759], [27.77, 57.244], [27.288, 57.475], [27.717, 57.792], [27.42, 58.725], [28.132, 59.301], [27.981, 59.475], [29.118, 60.028], [28.07, 60.504], [30.211, 61.78], [31.14, 62.358], [31.516, 62.868], [30.036, 63.553], [30.445, 64.204], [29.544, 64.949], [30.218, 65.806], [29.055, 66.944], [29.977, 67.698], [28.446, 68.365], [28.592, 69.065], [29.4, 69.157], [31.101, 69.558], [32.133, 69.906], [33.775, 69.301], [36.514, 69.063], [40.292, 67.932], [41.06, 67.457], [41.126, 66.792], [40.016, 66.266], [38.383, 66], [33.919, 66.76], [33.184, 66.633], [34.815, 65.9], [34.879, 65.436], [34.944, 64.414], [36.231, 64.109], [37.013, 63.85], [37.142, 64.335], [36.54, 64.764], [37.176, 65.143], [39.593, 64.521], [40.436, 64.764], [39.763, 65.497], [42.093, 66.476], [43.016, 66.419], [43.95, 66.069], [44.532, 66.756], [43.698, 67.352], [44.188, 67.951], [43.453, 68.571], [46.25, 68.25], [46.821, 67.69], [45.555, 67.567], [45.562, 67.01], [46.349, 66.668], [47.894, 66.885], [48.139, 67.522], [50.228, 67.999], [53.717, 68.857], [54.472, 68.808], [53.486, 68.201], [54.726, 68.097], [55.443, 68.439], [57.317, 68.466], [58.802, 68.881], [59.941, 68.278], [61.078, 68.941], [60.03, 69.52], [60.55, 69.85], [63.504, 69.547], [64.888, 69.235], [68.512, 68.092], [69.181, 68.616], [68.164, 69.144], [68.135, 69.356], [66.93, 69.455], [67.26, 69.929], [66.725, 70.709], [66.695, 71.029], [68.54, 71.934], [69.196, 72.843], [69.94, 73.04], [72.588, 72.776], [72.796, 72.22], [71.848, 71.409], [72.47, 71.09], [72.792, 70.391], [72.565, 69.021], [73.668, 68.408], [73.239, 67.74], [71.28, 66.32], [72.423, 66.173], [72.821, 66.533], [73.921, 66.789], [74.187, 67.284], [75.052, 67.76], [74.469, 68.329], [74.936, 68.989], [73.842, 69.071], [73.602, 69.628], [74.4, 70.632], [73.101, 71.447], [74.891, 72.121], [74.659, 72.832], [75.158, 72.855], [75.684, 72.301], [75.289, 71.336], [76.359, 71.153], [75.903, 71.874], [77.577, 72.267], [79.652, 72.32], [81.5, 71.75], [80.611, 72.583], [80.511, 73.648], [82.25, 73.85], [84.655, 73.806], [86.822, 73.937], [86.01, 74.46], [87.167, 75.116], [88.316, 75.144], [90.26, 75.64], [92.901, 75.773], [93.234, 76.047], [95.86, 76.14], [96.678, 75.915], [98.923, 76.447], [100.76, 76.43], [101.035, 76.862], [101.991, 77.288], [104.352, 77.698], [106.067, 77.374], [104.705, 77.127], [106.97, 76.974]]], [[[105.075, 78.307], [99.438, 77.921], [101.265, 79.234], [102.086, 79.346], [102.838, 79.281], [105.372, 78.713], [105.075, 78.307]]], [[[51.136, 80.547], [49.794, 80.415], [48.894, 80.34], [48.755, 80.175], [47.586, 80.01], [46.503, 80.247], [47.072, 80.559], [44.847, 80.59], [46.799, 80.772], [48.318, 80.784], [48.523, 80.515], [49.097, 80.754], [50.04, 80.919], [51.523, 80.7], [51.136, 80.547]]], [[[99.94, 78.881], [97.758, 78.756], [94.973, 79.045], [93.313, 79.427], [92.545, 80.144], [91.181, 80.341], [93.778, 81.025], [95.941, 81.25], [97.884, 80.747], [100.187, 79.78], [99.94, 78.881]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Rwanda`,
        originalName: `Rwanda`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[30.419, -1.135], [30.816, -1.699], [30.758, -2.287], [30.47, -2.414], [29.938, -2.348], [29.632, -2.918], [29.025, -2.839], [29.117, -2.292], [29.255, -2.215], [29.292, -1.62], [29.579, -1.341], [29.822, -1.443], [30.419, -1.135]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Western Sahara`,
        originalName: `Western Sahara`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-8.795, 27.121], [-8.818, 27.656], [-8.666, 27.656], [-8.665, 27.589], [-8.684, 27.396], [-8.687, 25.881], [-11.969, 25.933], [-11.937, 23.375], [-12.874, 23.285], [-13.119, 22.771], [-12.929, 21.327], [-16.845, 21.333], [-17.063, 21], [-17.02, 21.422], [-17.003, 21.421], [-14.751, 21.501], [-14.631, 21.861], [-14.221, 22.31], [-13.891, 23.691], [-12.501, 24.77], [-12.031, 26.031], [-11.718, 26.104], [-11.393, 26.883], [-10.551, 26.991], [-10.189, 26.861], [-9.735, 26.861], [-9.413, 27.088], [-8.795, 27.121]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Saudi Arabia`,
        originalName: `Saudi Arabia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[42.779, 16.348], [42.65, 16.775], [42.348, 17.076], [42.271, 17.475], [41.754, 17.833], [41.221, 18.672], [40.939, 19.486], [40.248, 20.175], [39.802, 20.339], [39.139, 21.292], [39.024, 21.987], [39.066, 22.58], [38.493, 23.688], [38.024, 24.079], [37.484, 24.285], [37.155, 24.858], [37.209, 25.085], [36.932, 25.603], [36.64, 25.826], [36.249, 26.57], [35.64, 27.377], [35.13, 28.063], [34.632, 28.059], [34.788, 28.607], [34.832, 28.957], [34.956, 29.357], [36.069, 29.197], [36.501, 29.505], [36.741, 29.865], [37.504, 30.004], [37.668, 30.339], [37.999, 30.509], [37.002, 31.508], [39.005, 32.01], [39.195, 32.161], [40.4, 31.89], [41.89, 31.19], [44.709, 29.179], [46.569, 29.099], [47.46, 29.003], [47.709, 28.526], [48.416, 28.552], [48.808, 27.69], [49.3, 27.461], [49.471, 27.11], [50.152, 26.69], [50.213, 26.277], [50.113, 25.944], [50.24, 25.608], [50.527, 25.328], [50.661, 25], [50.81, 24.755], [51.112, 24.556], [51.39, 24.627], [51.58, 24.245], [51.618, 24.014], [52.001, 23.001], [55.007, 22.497], [55.208, 22.708], [55.667, 22], [55, 20], [52, 19], [49.117, 18.617], [48.183, 18.167], [47.467, 17.117], [47, 16.95], [46.75, 17.283], [46.367, 17.233], [45.4, 17.333], [45.217, 17.433], [44.063, 17.41], [43.792, 17.32], [43.381, 17.58], [43.116, 17.088], [43.218, 16.667], [42.779, 16.348]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Sudan`,
        originalName: `Sudan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[33.963, 9.464], [33.825, 9.484], [33.842, 9.982], [33.722, 10.325], [33.207, 10.72], [33.087, 11.441], [33.207, 12.179], [32.743, 12.248], [32.675, 12.025], [32.074, 11.973], [32.314, 11.681], [32.4, 11.081], [31.851, 10.531], [31.353, 9.81], [30.838, 9.707], [29.997, 10.291], [29.619, 10.085], [29.516, 9.793], [29.001, 9.604], [28.967, 9.398], [27.971, 9.398], [27.834, 9.604], [27.113, 9.639], [26.752, 9.467], [26.477, 9.553], [25.962, 10.136], [25.791, 10.411], [25.07, 10.274], [24.795, 9.81], [24.537, 8.918], [24.194, 8.729], [23.887, 8.62], [23.806, 8.666], [23.459, 8.954], [23.395, 9.265], [23.557, 9.681], [23.554, 10.089], [22.978, 10.714], [22.864, 11.142], [22.876, 11.385], [22.509, 11.679], [22.498, 12.26], [22.288, 12.646], [21.937, 12.588], [22.038, 12.955], [22.297, 13.372], [22.183, 13.786], [22.512, 14.093], [22.304, 14.327], [22.568, 14.944], [23.025, 15.681], [23.887, 15.611], [23.838, 19.58], [23.85, 20], [25, 20.003], [25, 22], [29.02, 22], [32.9, 22], [36.866, 22], [37.189, 21.019], [36.969, 20.837], [37.115, 19.808], [37.482, 18.614], [37.863, 18.368], [38.41, 17.998], [37.904, 17.428], [37.167, 17.263], [36.853, 16.957], [36.754, 16.292], [36.323, 14.822], [36.43, 14.422], [36.27, 13.563], [35.864, 12.578], [35.26, 12.083], [34.832, 11.319], [34.731, 10.91], [34.257, 10.63], [33.962, 9.584], [33.963, 9.464]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `South Sudan`,
        originalName: `South Sudan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[33.963, 9.464], [33.975, 8.685], [33.825, 8.379], [33.295, 8.355], [32.954, 7.785], [33.568, 7.713], [34.075, 7.226], [34.25, 6.826], [34.707, 6.594], [35.298, 5.506], [34.62, 4.847], [34.005, 4.25], [33.39, 3.79], [32.686, 3.792], [31.881, 3.558], [31.246, 3.782], [30.834, 3.509], [29.953, 4.174], [29.716, 4.601], [29.159, 4.389], [28.697, 4.455], [28.429, 4.287], [27.98, 4.408], [27.374, 5.234], [27.213, 5.551], [26.466, 5.947], [26.213, 6.547], [25.797, 6.979], [25.124, 7.5], [25.115, 7.825], [24.567, 8.229], [23.887, 8.62], [24.194, 8.729], [24.537, 8.918], [24.795, 9.81], [25.07, 10.274], [25.791, 10.411], [25.962, 10.136], [26.477, 9.553], [26.752, 9.467], [27.113, 9.639], [27.834, 9.604], [27.971, 9.398], [28.967, 9.398], [29.001, 9.604], [29.516, 9.793], [29.619, 10.085], [29.997, 10.291], [30.838, 9.707], [31.353, 9.81], [31.851, 10.531], [32.4, 11.081], [32.314, 11.681], [32.074, 11.973], [32.675, 12.025], [32.743, 12.248], [33.207, 12.179], [33.087, 11.441], [33.207, 10.72], [33.722, 10.325], [33.842, 9.982], [33.825, 9.484], [33.963, 9.464]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Senegal`,
        originalName: `Senegal`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-16.714, 13.595], [-17.126, 14.374], [-17.625, 14.73], [-17.185, 14.919], [-16.701, 15.622], [-16.463, 16.135], [-16.121, 16.456], [-15.624, 16.369], [-15.136, 16.587], [-14.577, 16.598], [-14.1, 16.304], [-13.436, 16.039], [-12.831, 15.304], [-12.171, 14.617], [-12.125, 13.995], [-11.928, 13.422], [-11.553, 13.141], [-11.468, 12.755], [-11.514, 12.443], [-11.658, 12.387], [-12.204, 12.466], [-12.279, 12.354], [-12.499, 12.332], [-13.218, 12.576], [-13.7, 12.586], [-15.548, 12.628], [-15.817, 12.516], [-16.148, 12.548], [-16.677, 12.385], [-16.842, 13.151], [-15.931, 13.13], [-15.691, 13.27], [-15.512, 13.279], [-15.141, 13.51], [-14.712, 13.298], [-14.278, 13.281], [-13.845, 13.505], [-14.047, 13.794], [-14.377, 13.626], [-14.687, 13.63], [-15.082, 13.876], [-15.399, 13.86], [-15.625, 13.624], [-16.714, 13.595]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Solomon Islands`,
        originalName: `Solomon Islands`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[162.119, -10.483], [162.399, -10.826], [161.7, -10.82], [161.32, -10.205], [161.917, -10.447], [162.119, -10.483]]], [[[160.852, -9.873], [160.463, -9.895], [159.849, -9.794], [159.64, -9.64], [159.703, -9.243], [160.363, -9.4], [160.689, -9.61], [160.852, -9.873]]], [[[161.68, -9.6], [161.529, -9.784], [160.788, -8.918], [160.58, -8.32], [160.92, -8.32], [161.28, -9.12], [161.68, -9.6]]], [[[159.875, -8.337], [159.917, -8.538], [159.134, -8.114], [158.586, -7.755], [158.211, -7.422], [158.36, -7.32], [158.82, -7.56], [159.64, -8.02], [159.875, -8.337]]], [[[157.538, -7.348], [157.339, -7.405], [156.902, -7.177], [156.491, -6.766], [156.543, -6.599], [157.14, -7.022], [157.538, -7.348]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Sierra Leone`,
        originalName: `Sierra Leone`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-11.439, 6.786], [-11.708, 6.86], [-12.428, 7.263], [-12.949, 7.799], [-13.124, 8.164], [-13.247, 8.903], [-12.712, 9.343], [-12.597, 9.62], [-12.426, 9.836], [-12.15, 9.859], [-11.917, 10.047], [-11.117, 10.046], [-10.839, 9.688], [-10.622, 9.268], [-10.655, 8.977], [-10.494, 8.716], [-10.505, 8.349], [-10.23, 8.406], [-10.696, 7.939], [-11.147, 7.397], [-11.2, 7.106], [-11.439, 6.786]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `El Salvador`,
        originalName: `El Salvador`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-87.793, 13.384], [-87.904, 13.149], [-88.483, 13.164], [-88.843, 13.26], [-89.257, 13.459], [-89.812, 13.521], [-90.096, 13.735], [-90.065, 13.882], [-89.722, 14.134], [-89.534, 14.245], [-89.587, 14.363], [-89.353, 14.424], [-89.059, 14.34], [-88.843, 14.141], [-88.541, 13.98], [-88.504, 13.845], [-88.065, 13.965], [-87.86, 13.893], [-87.724, 13.785], [-87.793, 13.384]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Somaliland`,
        originalName: `Somaliland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[48.938, 9.452], [48.487, 8.838], [47.789, 8.003], [46.948, 7.997], [43.679, 9.184], [43.297, 9.54], [42.928, 10.022], [42.559, 10.573], [42.777, 10.927], [43.145, 11.462], [43.471, 11.278], [43.667, 10.864], [44.118, 10.446], [44.614, 10.442], [45.557, 10.698], [46.645, 10.817], [47.526, 11.127], [48.022, 11.193], [48.379, 11.375], [48.948, 11.411], [48.942, 11.394], [48.938, 10.982], [48.938, 9.973], [48.938, 9.452]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Somalia`,
        originalName: `Somalia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[49.729, 11.579], [50.259, 11.68], [50.732, 12.022], [51.111, 12.025], [51.134, 11.748], [51.042, 11.167], [51.045, 10.641], [50.834, 10.28], [50.552, 9.199], [50.071, 8.082], [49.453, 6.805], [48.595, 5.339], [47.741, 4.219], [46.565, 2.855], [45.564, 2.046], [44.068, 1.053], [43.136, 0.292], [42.042, -0.919], [41.811, -1.446], [41.585, -1.683], [40.993, -0.858], [40.981, 2.785], [41.855, 3.919], [42.129, 4.234], [42.77, 4.253], [43.661, 4.958], [44.964, 5.002], [47.789, 8.003], [48.487, 8.838], [48.938, 9.452], [48.938, 9.973], [48.938, 10.982], [48.942, 11.394], [48.948, 11.411], [49.268, 11.43], [49.729, 11.579]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Republic of Serbia`,
        originalName: `Republic of Serbia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[20.874, 45.416], [21.484, 45.181], [21.562, 44.769], [22.145, 44.478], [22.459, 44.703], [22.706, 44.578], [22.474, 44.409], [22.657, 44.235], [22.41, 44.008], [22.5, 43.643], [22.986, 43.211], [22.605, 42.899], [22.437, 42.58], [22.545, 42.461], [22.381, 42.32], [21.917, 42.304], [21.577, 42.245], [21.543, 42.32], [21.663, 42.439], [21.775, 42.683], [21.633, 42.677], [21.439, 42.863], [21.274, 42.91], [21.143, 43.069], [20.957, 43.131], [20.814, 43.272], [20.635, 43.217], [20.497, 42.885], [20.258, 42.813], [20.34, 42.899], [19.959, 43.106], [19.63, 43.214], [19.484, 43.352], [19.219, 43.524], [19.454, 43.568], [19.6, 44.038], [19.118, 44.423], [19.368, 44.863], [19.005, 44.86], [19.39, 45.237], [19.073, 45.522], [18.83, 45.909], [19.596, 46.172], [20.22, 46.127], [20.762, 45.735], [20.874, 45.416]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Suriname`,
        originalName: `Suriname`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-57.147, 5.973], [-55.949, 5.773], [-55.842, 5.953], [-55.033, 6.025], [-53.958, 5.757], [-54.479, 4.897], [-54.4, 4.213], [-54.007, 3.62], [-54.182, 3.19], [-54.27, 2.732], [-54.525, 2.312], [-55.098, 2.524], [-55.57, 2.422], [-55.973, 2.51], [-56.073, 2.221], [-55.906, 2.022], [-55.996, 1.818], [-56.539, 1.9], [-57.15, 2.769], [-57.281, 3.333], [-57.602, 3.335], [-58.045, 4.061], [-57.86, 4.577], [-57.914, 4.813], [-57.307, 5.074], [-57.147, 5.973]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Slovakia`,
        originalName: `Slovakia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[18.853, 49.496], [18.91, 49.436], [19.321, 49.572], [19.825, 49.217], [20.416, 49.431], [20.888, 49.329], [21.608, 49.47], [22.558, 49.086], [22.281, 48.825], [22.086, 48.422], [21.872, 48.32], [20.801, 48.624], [20.474, 48.563], [20.239, 48.328], [19.769, 48.203], [19.661, 48.267], [19.174, 48.111], [18.777, 48.082], [18.697, 47.881], [17.857, 47.758], [17.488, 47.867], [16.98, 48.123], [16.88, 48.47], [16.96, 48.597], [17.102, 48.817], [17.545, 48.8], [17.886, 48.903], [17.914, 48.996], [18.105, 49.044], [18.17, 49.272], [18.4, 49.315], [18.555, 49.495], [18.853, 49.496]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Slovenia`,
        originalName: `Slovenia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[13.806, 46.509], [14.632, 46.432], [15.137, 46.659], [16.012, 46.684], [16.202, 46.852], [16.371, 46.841], [16.565, 46.504], [15.769, 46.238], [15.672, 45.834], [15.324, 45.732], [15.328, 45.452], [14.935, 45.472], [14.595, 45.635], [14.412, 45.466], [13.715, 45.5], [13.938, 45.591], [13.698, 46.017], [13.806, 46.509]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Sweden`,
        originalName: `Sweden`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[22.183, 65.724], [21.214, 65.026], [21.37, 64.414], [19.779, 63.61], [17.848, 62.749], [17.12, 61.341], [17.831, 60.637], [18.788, 60.082], [17.869, 58.954], [16.829, 58.72], [16.448, 57.041], [15.88, 56.104], [14.667, 56.201], [14.101, 55.408], [12.943, 55.362], [12.625, 56.307], [11.788, 57.442], [11.027, 58.856], [11.468, 59.432], [12.3, 60.118], [12.631, 61.294], [11.992, 61.8], [11.931, 63.128], [12.58, 64.066], [13.572, 64.049], [13.92, 64.445], [13.556, 64.787], [15.108, 66.194], [16.109, 67.302], [16.769, 68.014], [17.729, 68.011], [17.994, 68.567], [19.879, 68.407], [20.025, 69.065], [20.646, 69.106], [21.979, 68.617], [23.539, 67.936], [23.566, 66.396], [23.903, 66.007], [22.183, 65.724]]], [[[17.062, 57.386], [17.21, 57.327], [16.43, 56.179], [16.364, 56.556], [17.062, 57.386]]], [[[19.358, 57.959], [18.803, 57.651], [18.825, 57.445], [18.995, 57.442], [18.951, 57.371], [18.693, 57.306], [18.71, 57.205], [18.463, 57.127], [18.32, 56.927], [18.105, 56.891], [18.188, 57.109], [18.073, 57.267], [18.155, 57.395], [18.094, 57.545], [18.66, 57.929], [19.039, 57.941], [19.105, 57.994], [19.374, 57.996], [19.358, 57.959]]], [[[20.847, 63.824], [21.066, 63.83], [20.973, 63.716], [20.825, 63.579], [20.695, 63.591], [20.819, 63.714], [20.8, 63.78], [20.847, 63.824]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Swaziland`,
        originalName: `Swaziland`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[32.072, -26.734], [31.868, -27.178], [31.283, -27.286], [30.686, -26.744], [30.677, -26.398], [30.95, -26.023], [31.044, -25.731], [31.333, -25.66], [31.838, -25.843], [31.986, -26.292], [32.072, -26.734]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Syria`,
        originalName: `Syria`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[38.792, 33.379], [36.834, 32.313], [35.72, 32.709], [35.701, 32.716], [35.836, 32.868], [35.821, 33.277], [36.066, 33.825], [36.612, 34.202], [36.448, 34.594], [35.998, 34.645], [35.905, 35.41], [36.15, 35.822], [36.418, 36.041], [36.685, 36.26], [36.739, 36.818], [37.067, 36.623], [38.168, 36.901], [38.7, 36.713], [39.523, 36.716], [40.673, 37.091], [41.212, 37.074], [42.35, 37.23], [41.837, 36.606], [41.29, 36.359], [41.384, 35.628], [41.006, 34.419], [38.792, 33.379]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Chad`,
        originalName: `Chad`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[14.496, 12.859], [14.596, 13.33], [13.954, 13.353], [13.957, 13.997], [13.54, 14.367], [13.972, 15.684], [15.248, 16.627], [15.3, 17.928], [15.686, 19.957], [15.903, 20.388], [15.487, 20.73], [15.471, 21.048], [15.097, 21.309], [14.851, 22.863], [15.861, 23.41], [19.849, 21.495], [23.838, 19.58], [23.887, 15.611], [23.025, 15.681], [22.568, 14.944], [22.304, 14.327], [22.512, 14.093], [22.183, 13.786], [22.297, 13.372], [22.038, 12.955], [21.937, 12.588], [22.288, 12.646], [22.498, 12.26], [22.509, 11.679], [22.876, 11.385], [22.864, 11.142], [22.231, 10.972], [21.724, 10.567], [21.001, 9.476], [20.06, 9.013], [19.094, 9.075], [18.812, 8.983], [18.911, 8.631], [18.39, 8.281], [17.965, 7.891], [16.706, 7.508], [16.456, 7.735], [16.291, 7.754], [16.106, 7.497], [15.279, 7.422], [15.436, 7.693], [15.121, 8.382], [14.98, 8.796], [14.544, 8.966], [13.954, 9.549], [14.171, 10.021], [14.627, 9.921], [14.909, 9.992], [15.468, 9.982], [14.924, 10.891], [14.96, 11.556], [14.893, 12.219], [14.496, 12.859]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Togo`,
        originalName: `Togo`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[1.865, 6.142], [1.06, 5.929], [0.837, 6.28], [0.57, 6.914], [0.491, 7.412], [0.712, 8.312], [0.461, 8.677], [0.366, 9.465], [0.368, 10.191], [-0.05, 10.707], [0.024, 11.019], [0.9, 10.997], [0.772, 10.471], [1.078, 10.176], [1.425, 9.825], [1.463, 9.335], [1.664, 9.129], [1.619, 6.832], [1.865, 6.142]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `泰国`,
        originalName: `Thailand`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[102.585, 12.187], [101.687, 12.646], [100.832, 12.627], [100.978, 13.413], [100.098, 13.407], [100.019, 12.307], [99.479, 10.846], [99.154, 9.963], [99.222, 9.239], [99.874, 9.208], [100.28, 8.295], [100.459, 7.43], [101.017, 6.857], [101.623, 6.741], [102.141, 6.222], [101.814, 5.811], [101.154, 5.691], [101.076, 6.205], [100.26, 6.643], [100.086, 6.464], [99.691, 6.848], [99.52, 7.343], [98.988, 7.908], [98.504, 8.382], [98.34, 7.795], [98.15, 8.35], [98.259, 8.974], [98.554, 9.933], [99.038, 10.961], [99.587, 11.893], [99.196, 12.805], [99.212, 13.269], [99.098, 13.828], [98.431, 14.622], [98.192, 15.124], [98.537, 15.308], [98.903, 16.178], [98.494, 16.838], [97.859, 17.568], [97.376, 18.445], [97.798, 18.627], [98.254, 19.708], [98.96, 19.753], [99.543, 20.187], [100.116, 20.418], [100.549, 20.109], [100.606, 19.508], [101.282, 19.463], [101.036, 18.409], [101.06, 17.512], [102.114, 18.109], [102.413, 17.933], [102.999, 17.962], [103.2, 18.31], [103.956, 18.241], [104.717, 17.429], [104.779, 16.442], [105.589, 15.57], [105.544, 14.724], [105.219, 14.273], [104.281, 14.417], [102.988, 14.226], [102.348, 13.394], [102.585, 12.187]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Tajikistan`,
        originalName: `Tajikistan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[71.014, 40.244], [70.648, 39.936], [69.56, 40.103], [69.465, 39.527], [70.549, 39.604], [71.785, 39.279], [73.675, 39.431], [73.929, 38.506], [74.258, 38.607], [74.865, 38.379], [74.83, 37.99], [74.98, 37.42], [73.949, 37.422], [73.26, 37.495], [72.637, 37.048], [72.193, 36.948], [71.845, 36.738], [71.449, 37.066], [71.542, 37.906], [71.239, 37.953], [71.348, 38.259], [70.807, 38.486], [70.376, 38.138], [70.271, 37.735], [70.117, 37.588], [69.519, 37.609], [69.196, 37.151], [68.859, 37.344], [68.136, 37.023], [67.83, 37.145], [68.392, 38.157], [68.176, 38.902], [67.442, 39.14], [67.701, 39.58], [68.536, 39.533], [69.012, 40.086], [69.329, 40.728], [70.667, 40.96], [70.458, 40.496], [70.601, 40.219], [71.014, 40.244]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Turkmenistan`,
        originalName: `Turkmenistan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[61.211, 35.65], [61.123, 36.492], [60.378, 36.527], [59.235, 37.413], [58.436, 37.522], [57.33, 38.029], [56.619, 38.121], [56.18, 37.935], [55.512, 37.964], [54.8, 37.392], [53.922, 37.199], [53.736, 37.906], [53.881, 38.952], [53.101, 39.291], [53.358, 39.975], [52.694, 40.034], [52.915, 40.877], [53.858, 40.631], [54.737, 40.951], [54.008, 41.551], [53.722, 42.123], [52.917, 41.868], [52.815, 41.135], [52.502, 41.783], [52.944, 42.116], [54.079, 42.324], [54.755, 42.044], [55.455, 41.26], [55.968, 41.309], [57.096, 41.322], [56.932, 41.826], [57.787, 42.171], [58.629, 42.752], [59.976, 42.223], [60.083, 41.425], [60.466, 41.22], [61.547, 41.266], [61.883, 41.085], [62.374, 40.054], [63.518, 39.363], [64.17, 38.892], [65.216, 38.403], [66.546, 37.975], [66.519, 37.363], [66.217, 37.394], [65.746, 37.661], [65.589, 37.305], [64.746, 37.112], [64.546, 36.312], [63.983, 36.008], [63.194, 35.857], [62.985, 35.404], [62.231, 35.271], [61.211, 35.65]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `East Timor`,
        originalName: `East Timor`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[124.969, -8.893], [125.086, -8.657], [125.947, -8.432], [126.645, -8.398], [126.957, -8.273], [127.336, -8.397], [126.968, -8.668], [125.926, -9.106], [125.089, -9.393], [125.07, -9.09], [124.969, -8.893]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Trinidad and Tobago`,
        originalName: `Trinidad and Tobago`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-61.68, 10.76], [-61.105, 10.89], [-60.895, 10.855], [-60.935, 10.11], [-61.77, 10], [-61.95, 10.09], [-61.66, 10.365], [-61.68, 10.76]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Tunisia`,
        originalName: `Tunisia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[9.482, 30.308], [9.056, 32.103], [8.439, 32.506], [8.43, 32.748], [7.613, 33.344], [7.524, 34.097], [8.141, 34.655], [8.376, 35.48], [8.218, 36.433], [8.421, 36.946], [9.51, 37.35], [10.21, 37.23], [10.181, 36.724], [11.029, 37.092], [11.1, 36.9], [10.6, 36.41], [10.593, 35.947], [10.94, 35.699], [10.808, 34.834], [10.15, 34.331], [10.34, 33.786], [10.857, 33.769], [11.109, 33.293], [11.489, 33.137], [11.432, 32.369], [10.945, 32.082], [10.637, 31.761], [9.95, 31.376], [10.057, 30.962], [9.97, 30.539], [9.482, 30.308]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Turkey`,
        originalName: `Turkey`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[36.913, 41.335], [38.348, 40.949], [39.513, 41.103], [40.373, 41.014], [41.554, 41.536], [42.62, 41.583], [43.583, 41.092], [43.753, 40.74], [43.656, 40.254], [44.4, 40.005], [44.794, 39.713], [44.109, 39.428], [44.421, 38.281], [44.226, 37.972], [44.773, 37.17], [44.293, 37.002], [43.942, 37.256], [42.779, 37.385], [42.35, 37.23], [41.212, 37.074], [40.673, 37.091], [39.523, 36.716], [38.7, 36.713], [38.168, 36.901], [37.067, 36.623], [36.739, 36.818], [36.685, 36.26], [36.418, 36.041], [36.15, 35.822], [35.782, 36.275], [36.161, 36.651], [35.551, 36.565], [34.715, 36.796], [34.027, 36.22], [32.509, 36.108], [31.7, 36.644], [30.622, 36.678], [30.391, 36.263], [29.7, 36.144], [28.733, 36.677], [27.641, 36.659], [27.049, 37.653], [26.318, 38.208], [26.805, 38.986], [26.171, 39.464], [27.28, 40.42], [28.82, 40.46], [29.24, 41.22], [31.146, 41.088], [32.348, 41.736], [33.513, 42.019], [35.168, 42.04], [36.913, 41.335]]], [[[27.192, 40.691], [26.358, 40.152], [26.043, 40.618], [26.057, 40.824], [26.295, 40.936], [26.604, 41.562], [26.117, 41.827], [27.136, 42.141], [27.997, 42.007], [28.116, 41.623], [28.988, 41.3], [28.806, 41.055], [27.619, 41], [27.192, 40.691]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `中国`,
        originalName: `Taiwan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[121.778, 24.394], [121.176, 22.791], [120.747, 21.971], [120.22, 22.815], [120.106, 23.556], [120.695, 24.538], [121.495, 25.295], [121.951, 24.998], [121.778, 24.394]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `United Republic of Tanzania`,
        originalName: `United Republic of Tanzania`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[33.904, -0.95], [34.073, -1.06], [37.699, -3.097], [37.767, -3.677], [39.202, -4.677], [38.741, -5.909], [38.8, -6.476], [39.44, -6.84], [39.47, -7.1], [39.195, -7.704], [39.252, -8.008], [39.187, -8.486], [39.536, -9.112], [39.95, -10.098], [40.317, -10.317], [39.521, -10.897], [38.428, -11.285], [37.828, -11.269], [37.471, -11.569], [36.775, -11.595], [36.514, -11.721], [35.312, -11.439], [34.56, -11.52], [34.28, -10.16], [33.941, -9.694], [33.74, -9.417], [32.759, -9.231], [32.192, -8.93], [31.556, -8.762], [31.158, -8.595], [30.74, -8.34], [30.2, -7.08], [29.62, -6.52], [29.42, -5.94], [29.52, -5.42], [29.34, -4.5], [29.754, -4.452], [30.116, -4.09], [30.506, -3.569], [30.752, -3.359], [30.743, -3.034], [30.528, -2.808], [30.47, -2.414], [30.758, -2.287], [30.816, -1.699], [30.419, -1.135], [30.77, -1.015], [31.866, -1.027], [33.904, -0.95]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Uganda`,
        originalName: `Uganda`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[31.866, -1.027], [30.77, -1.015], [30.419, -1.135], [29.822, -1.443], [29.579, -1.341], [29.588, -0.587], [29.82, -0.205], [29.876, 0.597], [30.086, 1.062], [30.469, 1.584], [30.853, 1.849], [31.174, 2.204], [30.773, 2.34], [30.834, 3.509], [31.246, 3.782], [31.881, 3.558], [32.686, 3.792], [33.39, 3.79], [34.005, 4.25], [34.479, 3.556], [34.596, 3.054], [35.036, 1.906], [34.672, 1.177], [34.18, 0.515], [33.894, 0.11], [33.904, -0.95], [31.866, -1.027]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Ukraine`,
        originalName: `Ukraine`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[31.786, 52.102], [32.159, 52.061], [32.412, 52.289], [32.716, 52.238], [33.753, 52.335], [34.392, 51.769], [34.142, 51.566], [34.225, 51.256], [35.022, 51.208], [35.378, 50.774], [35.356, 50.577], [36.626, 50.226], [37.393, 50.384], [38.011, 49.916], [38.595, 49.926], [40.069, 49.601], [40.081, 49.307], [39.675, 48.784], [39.896, 48.232], [39.738, 47.899], [38.771, 47.826], [38.255, 47.546], [38.224, 47.102], [37.425, 47.022], [36.76, 46.699], [35.824, 46.646], [34.962, 46.273], [35.021, 45.651], [35.51, 45.41], [36.53, 45.47], [36.335, 45.113], [35.24, 44.94], [33.883, 44.361], [33.326, 44.565], [33.547, 45.035], [32.454, 45.327], [32.631, 45.519], [33.588, 45.852], [33.299, 46.081], [31.744, 46.333], [31.675, 46.706], [30.749, 46.583], [30.378, 46.032], [29.603, 45.293], [29.15, 45.465], [28.68, 45.304], [28.234, 45.488], [28.485, 45.597], [28.66, 45.94], [28.934, 46.259], [28.863, 46.438], [29.072, 46.518], [29.171, 46.379], [29.76, 46.35], [30.025, 46.424], [29.838, 46.525], [29.909, 46.674], [29.56, 46.929], [29.415, 47.347], [29.051, 47.51], [29.123, 47.849], [28.671, 48.118], [28.26, 48.156], [27.523, 48.467], [26.858, 48.368], [26.619, 48.221], [26.197, 48.221], [25.946, 47.987], [25.208, 47.891], [24.866, 47.738], [24.402, 47.982], [23.761, 47.986], [23.142, 48.096], [22.711, 47.882], [22.641, 48.15], [22.086, 48.422], [22.281, 48.825], [22.558, 49.086], [22.776, 49.027], [22.518, 49.477], [23.427, 50.309], [23.923, 50.425], [24.03, 50.705], [23.527, 51.578], [24.005, 51.617], [24.553, 51.888], [25.328, 51.911], [26.338, 51.832], [27.454, 51.592], [28.242, 51.572], [28.618, 51.428], [28.993, 51.602], [29.255, 51.368], [30.157, 51.416], [30.555, 51.32], [30.619, 51.823], [30.928, 52.042], [31.786, 52.102]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Uruguay`,
        originalName: `Uruguay`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-57.625, -30.216], [-56.976, -30.11], [-55.973, -30.883], [-55.602, -30.854], [-54.572, -31.495], [-53.788, -32.047], [-53.21, -32.728], [-53.651, -33.202], [-53.374, -33.768], [-53.806, -34.397], [-54.936, -34.953], [-55.674, -34.753], [-56.215, -34.86], [-57.14, -34.43], [-57.818, -34.463], [-58.427, -33.909], [-58.35, -33.263], [-58.133, -33.041], [-58.142, -32.045], [-57.875, -31.017], [-57.625, -30.216]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `美国`,
        originalName: `United States of America`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[-155.542, 19.083], [-155.688, 18.916], [-155.937, 19.059], [-155.908, 19.339], [-156.073, 19.703], [-156.024, 19.814], [-155.85, 19.977], [-155.919, 20.174], [-155.861, 20.267], [-155.785, 20.249], [-155.402, 20.08], [-155.225, 19.993], [-155.062, 19.859], [-154.807, 19.509], [-154.831, 19.453], [-155.222, 19.24], [-155.542, 19.083]]], [[[-156.079, 20.644], [-156.414, 20.572], [-156.587, 20.783], [-156.702, 20.864], [-156.711, 20.927], [-156.613, 21.012], [-156.257, 20.917], [-155.996, 20.764], [-156.079, 20.644]]], [[[-156.758, 21.177], [-156.789, 21.069], [-157.325, 21.098], [-157.25, 21.22], [-156.758, 21.177]]], [[[-157.653, 21.322], [-157.707, 21.264], [-157.779, 21.277], [-158.127, 21.312], [-158.254, 21.539], [-158.293, 21.579], [-158.025, 21.717], [-157.942, 21.653], [-157.653, 21.322]]], [[[-159.345, 21.982], [-159.464, 21.883], [-159.801, 22.065], [-159.749, 22.138], [-159.596, 22.236], [-159.366, 22.215], [-159.345, 21.982]]], [[[-94.818, 49.389], [-94.64, 48.84], [-94.329, 48.671], [-93.631, 48.609], [-92.61, 48.45], [-91.64, 48.14], [-90.83, 48.27], [-89.6, 48.01], [-89.273, 48.02], [-88.378, 48.303], [-87.44, 47.94], [-86.462, 47.553], [-85.652, 47.22], [-84.876, 46.9], [-84.779, 46.637], [-84.544, 46.539], [-84.605, 46.44], [-84.337, 46.409], [-84.142, 46.512], [-84.092, 46.275], [-83.891, 46.117], [-83.616, 46.117], [-83.47, 45.995], [-83.593, 45.817], [-82.551, 45.348], [-82.338, 44.44], [-82.138, 43.571], [-82.43, 42.98], [-82.9, 42.43], [-83.12, 42.08], [-83.142, 41.976], [-83.03, 41.833], [-82.69, 41.675], [-82.439, 41.675], [-81.278, 42.209], [-80.247, 42.366], [-78.939, 42.864], [-78.92, 42.965], [-79.01, 43.27], [-79.172, 43.466], [-78.72, 43.625], [-77.738, 43.629], [-76.82, 43.629], [-76.5, 44.018], [-76.375, 44.096], [-75.318, 44.816], [-74.867, 45], [-73.348, 45.007], [-71.505, 45.008], [-71.405, 45.255], [-71.085, 45.305], [-70.66, 45.46], [-70.305, 45.915], [-70, 46.693], [-69.237, 47.448], [-68.905, 47.185], [-68.234, 47.355], [-67.79, 47.066], [-67.791, 45.703], [-67.137, 45.138], [-66.965, 44.81], [-68.033, 44.325], [-69.06, 43.98], [-70.116, 43.684], [-70.645, 43.09], [-70.815, 42.865], [-70.825, 42.335], [-70.495, 41.805], [-70.08, 41.78], [-70.185, 42.145], [-69.885, 41.923], [-69.965, 41.637], [-70.64, 41.475], [-71.12, 41.494], [-71.86, 41.32], [-72.295, 41.27], [-72.876, 41.221], [-73.71, 40.931], [-72.241, 41.119], [-71.945, 40.93], [-73.345, 40.63], [-73.982, 40.628], [-73.952, 40.751], [-74.257, 40.474], [-73.962, 40.428], [-74.178, 39.709], [-74.906, 38.94], [-74.98, 39.196], [-75.2, 39.248], [-75.528, 39.498], [-75.32, 38.96], [-75.072, 38.782], [-75.057, 38.404], [-75.377, 38.016], [-75.94, 37.217], [-76.031, 37.257], [-75.722, 37.937], [-76.233, 38.319], [-76.35, 39.15], [-76.543, 38.718], [-76.329, 38.083], [-76.99, 38.24], [-76.302, 37.918], [-76.259, 36.966], [-75.972, 36.897], [-75.868, 36.551], [-75.727, 35.551], [-76.363, 34.809], [-77.398, 34.512], [-78.055, 33.925], [-78.554, 33.861], [-79.061, 33.494], [-79.204, 33.158], [-80.301, 32.509], [-80.865, 32.033], [-81.336, 31.44], [-81.49, 30.73], [-81.314, 30.036], [-80.98, 29.18], [-80.536, 28.472], [-80.53, 28.04], [-80.057, 26.88], [-80.088, 26.206], [-80.132, 25.817], [-80.381, 25.206], [-80.68, 25.08], [-81.172, 25.201], [-81.33, 25.64], [-81.71, 25.87], [-82.24, 26.73], [-82.705, 27.495], [-82.855, 27.886], [-82.65, 28.55], [-82.93, 29.1], [-83.71, 29.937], [-84.1, 30.09], [-85.109, 29.636], [-85.288, 29.686], [-85.773, 30.153], [-86.4, 30.4], [-87.53, 30.274], [-88.418, 30.385], [-89.18, 30.316], [-89.594, 30.16], [-89.414, 29.894], [-89.43, 29.489], [-89.218, 29.291], [-89.408, 29.16], [-89.779, 29.307], [-90.155, 29.117], [-90.88, 29.149], [-91.627, 29.677], [-92.499, 29.552], [-93.226, 29.784], [-93.848, 29.714], [-94.69, 29.48], [-95.6, 28.739], [-96.594, 28.307], [-97.14, 27.83], [-97.37, 27.38], [-97.38, 26.69], [-97.33, 26.21], [-97.14, 25.87], [-97.53, 25.84], [-98.24, 26.06], [-99.02, 26.37], [-99.3, 26.84], [-99.52, 27.54], [-100.11, 28.11], [-100.456, 28.696], [-100.958, 29.381], [-101.662, 29.779], [-102.48, 29.76], [-103.11, 28.97], [-103.94, 29.27], [-104.457, 29.572], [-104.706, 30.122], [-105.037, 30.644], [-105.632, 31.084], [-106.143, 31.4], [-106.508, 31.755], [-108.24, 31.755], [-108.242, 31.342], [-109.035, 31.342], [-111.024, 31.335], [-113.305, 32.039], [-114.815, 32.525], [-114.721, 32.721], [-115.991, 32.612], [-117.128, 32.535], [-117.296, 33.046], [-117.944, 33.621], [-118.411, 33.741], [-118.52, 34.028], [-119.081, 34.078], [-119.439, 34.348], [-120.368, 34.447], [-120.623, 34.609], [-120.744, 35.157], [-121.715, 36.162], [-122.547, 37.552], [-122.512, 37.783], [-122.953, 38.114], [-123.727, 38.952], [-123.865, 39.767], [-124.398, 40.313], [-124.179, 41.142], [-124.214, 42], [-124.533, 42.766], [-124.142, 43.708], [-124.021, 44.616], [-123.899, 45.523], [-124.08, 46.865], [-124.396, 47.72], [-124.687, 48.184], [-124.566, 48.38], [-123.12, 48.04], [-122.587, 47.096], [-122.34, 47.36], [-122.5, 48.18], [-122.84, 49], [-120, 49], [-117.031, 49], [-116.048, 49], [-113, 49], [-110.05, 49], [-107.05, 49], [-104.048, 49], [-100.65, 49], [-97.229, 49.001], [-95.159, 49], [-95.156, 49.384], [-94.818, 49.389]]], [[[-153.006, 57.116], [-154.005, 56.735], [-154.516, 56.993], [-154.671, 57.461], [-153.763, 57.817], [-153.229, 57.969], [-152.565, 57.901], [-152.141, 57.591], [-153.006, 57.116]]], [[[-165.579, 59.91], [-166.193, 59.754], [-166.848, 59.941], [-167.455, 60.213], [-166.468, 60.384], [-165.674, 60.294], [-165.579, 59.91]]], [[[-171.732, 63.783], [-171.114, 63.592], [-170.491, 63.695], [-169.683, 63.431], [-168.689, 63.298], [-168.772, 63.189], [-169.529, 62.977], [-170.291, 63.194], [-170.671, 63.376], [-171.553, 63.318], [-171.791, 63.406], [-171.732, 63.783]]], [[[-155.068, 71.148], [-154.344, 70.696], [-153.9, 70.89], [-152.21, 70.83], [-152.27, 70.6], [-150.74, 70.43], [-149.72, 70.53], [-147.613, 70.214], [-145.69, 70.12], [-144.92, 69.99], [-143.589, 70.153], [-142.073, 69.852], [-140.986, 69.712], [-140.992, 66], [-140.998, 60.306], [-140.013, 60.277], [-139.039, 60], [-138.341, 59.562], [-137.452, 58.905], [-136.48, 59.464], [-135.476, 59.788], [-134.945, 59.271], [-134.271, 58.861], [-133.356, 58.41], [-132.73, 57.693], [-131.708, 56.552], [-130.008, 55.916], [-129.98, 55.285], [-130.536, 54.803], [-131.086, 55.179], [-131.967, 55.498], [-132.25, 56.37], [-133.539, 57.179], [-134.078, 58.123], [-135.038, 58.188], [-136.628, 58.212], [-137.8, 58.5], [-139.868, 59.538], [-140.825, 59.728], [-142.574, 60.084], [-143.959, 59.999], [-145.926, 60.459], [-147.114, 60.885], [-148.224, 60.673], [-148.018, 59.978], [-148.571, 59.914], [-149.728, 59.706], [-150.608, 59.368], [-151.716, 59.156], [-151.859, 59.745], [-151.41, 60.726], [-150.347, 61.034], [-150.621, 61.284], [-151.896, 60.727], [-152.578, 60.062], [-154.019, 59.35], [-153.288, 58.865], [-154.232, 58.146], [-155.307, 57.728], [-156.308, 57.423], [-156.556, 56.98], [-158.117, 56.464], [-158.433, 55.994], [-159.603, 55.567], [-160.29, 55.644], [-161.223, 55.365], [-162.238, 55.024], [-163.069, 54.69], [-164.786, 54.404], [-164.942, 54.572], [-163.848, 55.039], [-162.87, 55.348], [-161.804, 55.895], [-160.564, 56.008], [-160.071, 56.418], [-158.684, 57.017], [-158.461, 57.217], [-157.723, 57.57], [-157.55, 58.328], [-157.042, 58.919], [-158.195, 58.616], [-158.517, 58.788], [-159.059, 58.424], [-159.712, 58.931], [-159.981, 58.573], [-160.355, 59.071], [-161.355, 58.671], [-161.969, 58.672], [-162.055, 59.267], [-161.874, 59.634], [-162.518, 59.99], [-163.818, 59.798], [-164.662, 60.267], [-165.346, 60.507], [-165.351, 61.074], [-166.121, 61.5], [-165.734, 62.075], [-164.919, 62.633], [-164.563, 63.146], [-163.753, 63.219], [-163.067, 63.059], [-162.261, 63.542], [-161.534, 63.456], [-160.773, 63.766], [-160.958, 64.223], [-161.518, 64.403], [-160.778, 64.789], [-161.392, 64.777], [-162.453, 64.559], [-162.758, 64.339], [-163.546, 64.559], [-164.961, 64.447], [-166.425, 64.687], [-166.845, 65.089], [-168.111, 65.67], [-166.705, 66.088], [-164.475, 66.577], [-163.653, 66.577], [-163.789, 66.077], [-161.678, 66.116], [-162.49, 66.736], [-163.72, 67.116], [-164.431, 67.616], [-165.39, 68.043], [-166.764, 68.359], [-166.205, 68.883], [-164.431, 68.916], [-163.169, 69.371], [-162.931, 69.858], [-161.909, 70.333], [-160.935, 70.448], [-159.039, 70.892], [-158.12, 70.825], [-156.581, 71.358], [-155.068, 71.148]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Uzbekistan`,
        originalName: `Uzbekistan`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[66.519, 37.363], [66.546, 37.975], [65.216, 38.403], [64.17, 38.892], [63.518, 39.363], [62.374, 40.054], [61.883, 41.085], [61.547, 41.266], [60.466, 41.22], [60.083, 41.425], [59.976, 42.223], [58.629, 42.752], [57.787, 42.171], [56.932, 41.826], [57.096, 41.322], [55.968, 41.309], [55.929, 44.996], [58.503, 45.587], [58.69, 45.5], [60.24, 44.784], [61.058, 44.406], [62.013, 43.504], [63.186, 43.65], [64.901, 43.728], [66.098, 42.998], [66.023, 41.995], [66.511, 41.988], [66.714, 41.168], [67.986, 41.136], [68.26, 40.662], [68.632, 40.669], [69.07, 41.384], [70.389, 42.081], [70.962, 42.266], [71.259, 42.168], [70.42, 41.52], [71.158, 41.144], [71.87, 41.393], [73.055, 40.866], [71.775, 40.146], [71.014, 40.244], [70.601, 40.219], [70.458, 40.496], [70.667, 40.96], [69.329, 40.728], [69.012, 40.086], [68.536, 39.533], [67.701, 39.58], [67.442, 39.14], [68.176, 38.902], [68.392, 38.157], [67.83, 37.145], [67.076, 37.356], [66.519, 37.363]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Venezuela`,
        originalName: `Venezuela`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[-71.332, 11.776], [-71.36, 11.54], [-71.947, 11.423], [-71.621, 10.969], [-71.633, 10.446], [-72.074, 9.866], [-71.696, 9.072], [-71.265, 9.137], [-71.04, 9.86], [-71.35, 10.212], [-71.401, 10.969], [-70.155, 11.375], [-70.294, 11.847], [-69.943, 12.162], [-69.584, 11.46], [-68.883, 11.443], [-68.233, 10.886], [-68.194, 10.555], [-67.296, 10.546], [-66.228, 10.649], [-65.655, 10.201], [-64.89, 10.077], [-64.329, 10.39], [-64.318, 10.641], [-63.079, 10.702], [-61.881, 10.716], [-62.73, 10.42], [-62.389, 9.948], [-61.589, 9.873], [-60.831, 9.381], [-60.671, 8.58], [-60.15, 8.603], [-59.758, 8.367], [-60.551, 7.78], [-60.638, 7.415], [-60.296, 7.044], [-60.544, 6.857], [-61.159, 6.696], [-61.139, 6.234], [-61.41, 5.959], [-60.734, 5.2], [-60.601, 4.918], [-60.967, 4.536], [-62.085, 4.162], [-62.805, 4.007], [-63.093, 3.771], [-63.888, 4.021], [-64.629, 4.148], [-64.816, 4.056], [-64.368, 3.797], [-64.409, 3.127], [-64.27, 2.497], [-63.423, 2.411], [-63.369, 2.201], [-64.083, 1.916], [-64.199, 1.493], [-64.611, 1.329], [-65.355, 1.095], [-65.548, 0.789], [-66.326, 0.724], [-66.876, 1.253], [-67.181, 2.251], [-67.447, 2.6], [-67.81, 2.821], [-67.303, 3.318], [-67.338, 3.542], [-67.622, 3.839], [-67.823, 4.504], [-67.745, 5.221], [-67.522, 5.557], [-67.341, 6.095], [-67.695, 6.267], [-68.265, 6.153], [-68.985, 6.207], [-69.389, 6.1], [-70.093, 6.96], [-70.674, 7.088], [-71.96, 6.992], [-72.198, 7.34], [-72.444, 7.424], [-72.48, 7.633], [-72.361, 8.003], [-72.44, 8.405], [-72.66, 8.625], [-72.789, 9.085], [-73.305, 9.152], [-73.028, 9.737], [-72.905, 10.45], [-72.615, 10.822], [-72.228, 11.109], [-71.974, 11.609], [-71.332, 11.776]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Vietnam`,
        originalName: `Vietnam`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[108.05, 21.552], [106.715, 20.697], [105.882, 19.752], [105.662, 19.058], [106.427, 18.004], [107.362, 16.697], [108.269, 16.08], [108.877, 15.277], [109.335, 13.426], [109.2, 11.667], [108.366, 11.008], [107.221, 10.364], [106.405, 9.531], [105.158, 8.6], [104.795, 9.241], [105.076, 9.918], [104.334, 10.487], [105.2, 10.889], [106.25, 10.962], [105.811, 11.568], [107.491, 12.337], [107.615, 13.536], [107.383, 14.202], [107.565, 15.202], [107.313, 15.909], [106.556, 16.604], [105.926, 17.485], [105.095, 18.667], [103.897, 19.265], [104.183, 19.625], [104.823, 19.887], [104.435, 20.759], [103.204, 20.767], [102.755, 21.675], [102.17, 22.465], [102.707, 22.709], [103.505, 22.704], [104.477, 22.819], [105.329, 23.352], [105.811, 22.977], [106.725, 22.794], [106.567, 22.218], [107.043, 21.812], [108.05, 21.552]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Vanuatu`,
        originalName: `Vanuatu`
      },
      geometry: {
        type: `MultiPolygon`,
        coordinates: [[[[167.845, -16.466], [167.515, -16.598], [167.18, -16.16], [167.217, -15.892], [167.845, -16.466]]], [[[167.108, -14.934], [167.27, -15.74], [167.001, -15.615], [166.793, -15.669], [166.65, -15.393], [166.629, -14.626], [167.108, -14.934]]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `West Bank`,
        originalName: `West Bank`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[35.546, 32.394], [35.545, 31.783], [35.398, 31.489], [34.927, 31.353], [34.971, 31.617], [35.226, 31.754], [34.975, 31.867], [35.184, 32.533], [35.546, 32.394]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Yemen`,
        originalName: `Yemen`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[53.109, 16.651], [52.385, 16.382], [52.192, 15.938], [52.168, 15.597], [51.173, 15.175], [49.575, 14.709], [48.679, 14.003], [48.239, 13.948], [47.939, 14.007], [47.354, 13.592], [46.717, 13.4], [45.878, 13.348], [45.625, 13.291], [45.406, 13.027], [45.144, 12.954], [44.99, 12.7], [44.495, 12.722], [44.175, 12.586], [43.483, 12.637], [43.223, 13.221], [43.251, 13.768], [43.088, 14.063], [42.892, 14.802], [42.605, 15.213], [42.805, 15.262], [42.702, 15.719], [42.824, 15.912], [42.779, 16.348], [43.218, 16.667], [43.116, 17.088], [43.381, 17.58], [43.792, 17.32], [44.063, 17.41], [45.217, 17.433], [45.4, 17.333], [46.367, 17.233], [46.75, 17.283], [47, 16.95], [47.467, 17.117], [48.183, 18.167], [49.117, 18.617], [52, 19], [52.782, 17.35], [53.109, 16.651]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `South Africa`,
        originalName: `South Africa`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[31.521, -29.257], [31.326, -29.402], [30.902, -29.91], [30.623, -30.424], [30.056, -31.14], [28.926, -32.172], [28.22, -32.772], [27.465, -33.227], [26.419, -33.615], [25.91, -33.667], [25.781, -33.945], [25.173, -33.797], [24.678, -33.987], [23.594, -33.794], [22.988, -33.916], [22.574, -33.864], [21.543, -34.259], [20.689, -34.417], [20.071, -34.795], [19.616, -34.819], [19.193, -34.463], [18.855, -34.444], [18.425, -33.998], [18.377, -34.137], [18.244, -33.868], [18.25, -33.281], [17.925, -32.611], [18.248, -32.429], [18.222, -31.662], [17.567, -30.726], [17.064, -29.879], [17.063, -29.876], [16.345, -28.577], [16.824, -28.082], [17.219, -28.356], [17.387, -28.784], [17.836, -28.856], [18.465, -29.045], [19.002, -28.972], [19.895, -28.461], [19.896, -24.768], [20.166, -24.918], [20.759, -25.868], [20.666, -26.477], [20.89, -26.829], [21.606, -26.727], [22.106, -26.28], [22.58, -25.979], [22.824, -25.5], [23.312, -25.269], [23.734, -25.39], [24.211, -25.67], [25.025, -25.72], [25.665, -25.487], [25.766, -25.175], [25.942, -24.696], [26.486, -24.616], [26.786, -24.241], [27.119, -23.574], [28.017, -22.828], [29.432, -22.091], [29.839, -22.102], [30.323, -22.272], [30.66, -22.152], [31.191, -22.252], [31.67, -23.659], [31.931, -24.369], [31.752, -25.484], [31.838, -25.843], [31.333, -25.66], [31.044, -25.731], [30.95, -26.023], [30.677, -26.398], [30.686, -26.744], [31.283, -27.286], [31.868, -27.178], [32.072, -26.734], [32.83, -26.742], [32.58, -27.47], [32.462, -28.301], [32.203, -28.752], [31.521, -29.257]], [[28.978, -28.956], [28.542, -28.648], [28.074, -28.851], [27.533, -29.243], [26.999, -29.876], [27.749, -30.645], [28.107, -30.546], [28.291, -30.226], [28.848, -30.07], [29.018, -29.744], [29.325, -29.257], [28.978, -28.956]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Zambia`,
        originalName: `Zambia`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[32.759, -9.231], [33.231, -9.677], [33.486, -10.526], [33.315, -10.797], [33.114, -11.607], [33.306, -12.436], [32.992, -12.784], [32.688, -13.713], [33.214, -13.972], [30.179, -14.796], [30.274, -15.508], [29.517, -15.645], [28.947, -16.043], [28.826, -16.39], [28.468, -16.468], [27.598, -17.291], [27.044, -17.938], [26.707, -17.961], [26.382, -17.846], [25.264, -17.737], [25.084, -17.662], [25.077, -17.579], [24.682, -17.353], [24.034, -17.296], [23.215, -17.523], [22.562, -16.898], [21.888, -16.08], [21.934, -12.898], [24.016, -12.911], [23.931, -12.566], [24.08, -12.191], [23.904, -11.722], [24.018, -11.237], [23.912, -10.927], [24.257, -10.952], [24.315, -11.263], [24.783, -11.239], [25.418, -11.331], [25.752, -11.785], [26.553, -11.924], [27.164, -11.609], [27.389, -12.133], [28.155, -12.272], [28.524, -12.699], [28.934, -13.249], [29.7, -13.257], [29.616, -12.179], [29.342, -12.361], [28.642, -11.972], [28.372, -11.794], [28.496, -10.79], [28.674, -9.606], [28.45, -9.165], [28.735, -8.527], [29.003, -8.407], [30.346, -8.238], [30.74, -8.34], [31.158, -8.595], [31.556, -8.762], [32.192, -8.93], [32.759, -9.231]]]
      }
    }, {
      type: `Feature`,
      properties: {
        name: `Zimbabwe`,
        originalName: `Zimbabwe`
      },
      geometry: {
        type: `Polygon`,
        coordinates: [[[31.191, -22.252], [30.66, -22.152], [30.323, -22.272], [29.839, -22.102], [29.432, -22.091], [28.795, -21.639], [28.021, -21.486], [27.727, -20.852], [27.725, -20.499], [27.297, -20.392], [26.165, -19.293], [25.85, -18.714], [25.649, -18.536], [25.264, -17.737], [26.382, -17.846], [26.707, -17.961], [27.044, -17.938], [27.598, -17.291], [28.468, -16.468], [28.826, -16.39], [28.947, -16.043], [29.517, -15.645], [30.274, -15.508], [30.339, -15.881], [31.173, -15.861], [31.636, -16.072], [31.852, -16.319], [32.328, -16.392], [32.848, -16.713], [32.85, -17.979], [32.655, -18.672], [32.612, -19.419], [32.773, -19.716], [32.66, -20.304], [32.509, -20.395], [32.245, -21.116], [31.191, -22.252]]]
      }
    }]
  };
  XR([mW, sH, wW]);
  var DW = `checkin-city-glow-map`;
  var OW = `checkin-world-glow-map`;
  var kW = 17;
  var AW = YW(TW);
  GR(DW, AW);
  GR(OW, EW);
  var jW = [{
    name: `上海`,
    province: `上海`,
    count: 163,
    days: 42,
    energy: 98,
    tag: `夜景 / 咖啡 / 美食`,
    color: `#ff6b16`,
    image: `https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `杭州`,
    province: `浙江`,
    count: 47,
    days: 16,
    energy: 72,
    tag: `茶馆 / 湖边 / 散步`,
    color: `#20c997`,
    image: `https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `广州`,
    province: `广东`,
    count: 32,
    days: 12,
    energy: 64,
    tag: `早茶 / 老街 / 甜品`,
    color: `#ffb000`,
    image: `https://images.unsplash.com/photo-1546412414-8035e1776c9a?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `成都`,
    province: `四川`,
    count: 28,
    days: 10,
    energy: 58,
    tag: `火锅 / 小酒馆 / 公园`,
    color: `#8b5cf6`,
    image: `https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `深圳`,
    province: `广东`,
    count: 16,
    days: 7,
    energy: 46,
    tag: `海边 / 展览 / 商场`,
    color: `#24a8ff`,
    image: `https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `北京`,
    province: `北京`,
    count: 13,
    days: 6,
    energy: 41,
    tag: `胡同 / 展馆 / 夜宵`,
    color: `#ff4d6d`,
    image: `https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `厦门`,
    province: `福建`,
    count: 9,
    days: 4,
    energy: 33,
    tag: `海风 / 咖啡 / 岛路`,
    color: `#3ddbd9`,
    image: `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `西安`,
    province: `陕西`,
    count: 8,
    days: 3,
    energy: 28,
    tag: `城墙 / 面食 / 博物馆`,
    color: `#f97316`,
    image: `https://images.unsplash.com/photo-1530103043960-ef38714abb15?w=160&h=160&fit=crop&auto=format`
  }];
  var MW = [{
    name: `苏州`,
    province: `江苏`,
    count: 7,
    days: 3,
    energy: 26,
    tag: `园林 / 河边`,
    color: `#2dd4bf`
  }, {
    name: `南京`,
    province: `江苏`,
    count: 6,
    days: 3,
    energy: 24,
    tag: `梧桐 / 鸭血粉丝`,
    color: `#f59e0b`
  }, {
    name: `重庆`,
    province: `重庆`,
    count: 6,
    days: 2,
    energy: 23,
    tag: `山城 / 火锅`,
    color: `#ef4444`
  }, {
    name: `武汉`,
    province: `湖北`,
    count: 5,
    days: 2,
    energy: 21,
    tag: `江滩 / 热干面`,
    color: `#06b6d4`
  }, {
    name: `长沙`,
    province: `湖南`,
    count: 5,
    days: 2,
    energy: 20,
    tag: `夜市 / 茶颜`,
    color: `#fb7185`
  }, {
    name: `青岛`,
    province: `山东`,
    count: 4,
    days: 2,
    energy: 18,
    tag: `海边 / 啤酒`,
    color: `#38bdf8`
  }, {
    name: `天津`,
    province: `天津`,
    count: 4,
    days: 1,
    energy: 17,
    tag: `海河 / 西餐`,
    color: `#818cf8`
  }, {
    name: `宁波`,
    province: `浙江`,
    count: 4,
    days: 1,
    energy: 16,
    tag: `海鲜 / 老街`,
    color: `#34d399`
  }, {
    name: `福州`,
    province: `福建`,
    count: 3,
    days: 1,
    energy: 14,
    tag: `鱼丸 / 三坊七巷`,
    color: `#22c55e`
  }, {
    name: `昆明`,
    province: `云南`,
    count: 3,
    days: 1,
    energy: 13,
    tag: `花市 / 咖啡`,
    color: `#a3e635`
  }];
  var NW = [...jW, ...MW].map((e, t) => ({
    ...e,
    image: e.image || `https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=160&h=160&fit=crop&auto=format`,
    rank: t + 1
  }));
  var PW = [{
    name: `中国`,
    region: `亚洲`,
    count: 316,
    days: 100,
    energy: 98,
    tag: `上海 / 杭州 / 广州`,
    color: `#ff6b16`,
    image: `https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `日本`,
    region: `东亚`,
    count: 22,
    days: 8,
    energy: 66,
    tag: `东京 / 京都 / 镰仓`,
    color: `#8b5cf6`,
    image: `https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `泰国`,
    region: `东南亚`,
    count: 13,
    days: 5,
    energy: 48,
    tag: `曼谷 / 清迈`,
    color: `#20c997`,
    image: `https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `法国`,
    region: `欧洲`,
    count: 9,
    days: 4,
    energy: 42,
    tag: `巴黎 / 里昂`,
    color: `#24a8ff`,
    image: `https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=160&h=160&fit=crop&auto=format`
  }, {
    name: `美国`,
    region: `北美洲`,
    count: 6,
    days: 3,
    energy: 36,
    tag: `纽约 / 旧金山`,
    color: `#ff4d6d`,
    image: `https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=160&h=160&fit=crop&auto=format`
  }];
  var FW = [{
    name: `韩国`,
    region: `东亚`,
    count: 5,
    days: 2,
    energy: 30,
    tag: `首尔 / 釜山`,
    color: `#f97316`
  }, {
    name: `新加坡`,
    region: `东南亚`,
    count: 5,
    days: 2,
    energy: 29,
    tag: `滨海湾 / 咖啡`,
    color: `#22c55e`
  }, {
    name: `意大利`,
    region: `欧洲`,
    count: 4,
    days: 2,
    energy: 27,
    tag: `罗马 / 佛罗伦萨`,
    color: `#14b8a6`
  }, {
    name: `英国`,
    region: `欧洲`,
    count: 4,
    days: 2,
    energy: 26,
    tag: `伦敦 / 剧院`,
    color: `#6366f1`
  }, {
    name: `德国`,
    region: `欧洲`,
    count: 3,
    days: 1,
    energy: 22,
    tag: `柏林 / 慕尼黑`,
    color: `#eab308`
  }, {
    name: `西班牙`,
    region: `欧洲`,
    count: 3,
    days: 1,
    energy: 21,
    tag: `巴塞罗那 / 海边`,
    color: `#f43f5e`
  }, {
    name: `澳大利亚`,
    region: `大洋洲`,
    count: 3,
    days: 1,
    energy: 20,
    tag: `悉尼 / 墨尔本`,
    color: `#06b6d4`
  }, {
    name: `加拿大`,
    region: `北美洲`,
    count: 2,
    days: 1,
    energy: 17,
    tag: `温哥华 / 多伦多`,
    color: `#ef4444`
  }, {
    name: `越南`,
    region: `东南亚`,
    count: 2,
    days: 1,
    energy: 16,
    tag: `河内 / 岘港`,
    color: `#84cc16`
  }, {
    name: `瑞士`,
    region: `欧洲`,
    count: 2,
    days: 1,
    energy: 15,
    tag: `苏黎世 / 雪山`,
    color: `#38bdf8`
  }, {
    name: `土耳其`,
    region: `亚洲`,
    count: 1,
    days: 1,
    energy: 12,
    tag: `伊斯坦布尔`,
    color: `#fb923c`
  }, {
    name: `埃及`,
    region: `非洲`,
    count: 1,
    days: 1,
    energy: 10,
    tag: `开罗`,
    color: `#facc15`
  }, {
    name: `巴西`,
    region: `南美洲`,
    count: 1,
    days: 1,
    energy: 9,
    tag: `里约`,
    color: `#4ade80`
  }];
  var IW = [...PW, ...FW].map((e, t) => ({
    ...e,
    image: e.image || `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&h=160&fit=crop&auto=format`,
    rank: t + 1
  }));
  var LW = new Map(NW.map(e => [e.name, e.image]));
  var RW = {
    中国: `🇨🇳`,
    日本: `🇯🇵`,
    泰国: `🇹🇭`,
    韩国: `🇰🇷`,
    新加坡: `🇸🇬`,
    越南: `🇻🇳`,
    土耳其: `🇹🇷`,
    印度尼西亚: `🇮🇩`,
    马来西亚: `🇲🇾`,
    阿联酋: `🇦🇪`,
    印度: `🇮🇳`,
    尼泊尔: `🇳🇵`,
    法国: `🇫🇷`,
    意大利: `🇮🇹`,
    英国: `🇬🇧`,
    德国: `🇩🇪`,
    西班牙: `🇪🇸`,
    瑞士: `🇨🇭`,
    荷兰: `🇳🇱`,
    葡萄牙: `🇵🇹`,
    奥地利: `🇦🇹`,
    希腊: `🇬🇷`,
    捷克: `🇨🇿`,
    冰岛: `🇮🇸`,
    美国: `🇺🇸`,
    加拿大: `🇨🇦`,
    墨西哥: `🇲🇽`,
    古巴: `🇨🇺`,
    巴拿马: `🇵🇦`,
    哥斯达黎加: `🇨🇷`,
    澳大利亚: `🇦🇺`,
    新西兰: `🇳🇿`,
    斐济: `🇫🇯`,
    帕劳: `🇵🇼`,
    萨摩亚: `🇼🇸`,
    埃及: `🇪🇬`,
    摩洛哥: `🇲🇦`,
    南非: `🇿🇦`,
    肯尼亚: `🇰🇪`,
    坦桑尼亚: `🇹🇿`,
    突尼斯: `🇹🇳`,
    巴西: `🇧🇷`,
    阿根廷: `🇦🇷`,
    智利: `🇨🇱`,
    秘鲁: `🇵🇪`,
    哥伦比亚: `🇨🇴`,
    玻利维亚: `🇧🇴`,
    南极目的地: `🇦🇶`
  };
  var zW = {
    黄浦区: LW.get(`上海`),
    静安区: LW.get(`上海`),
    杨浦区: LW.get(`上海`),
    徐汇区: LW.get(`上海`),
    浦东新区: LW.get(`上海`),
    长宁区: LW.get(`上海`),
    虹口区: LW.get(`上海`),
    普陀区: LW.get(`上海`),
    闵行区: LW.get(`上海`),
    宝山区: LW.get(`上海`),
    松江区: LW.get(`上海`),
    嘉定区: LW.get(`上海`),
    青浦区: LW.get(`上海`),
    奉贤区: LW.get(`上海`),
    金山区: LW.get(`上海`),
    崇明区: LW.get(`上海`),
    朝阳区: LW.get(`北京`),
    东城区: LW.get(`北京`),
    海淀区: LW.get(`北京`),
    西城区: LW.get(`北京`),
    丰台区: LW.get(`北京`),
    通州区: LW.get(`北京`),
    和平区: LW.get(`天津`),
    河西区: LW.get(`天津`),
    滨海新区: LW.get(`天津`),
    南开区: LW.get(`天津`),
    河东区: LW.get(`天津`),
    河北区: LW.get(`天津`),
    渝中区: LW.get(`重庆`),
    江北区: LW.get(`重庆`),
    南岸区: LW.get(`重庆`),
    河南: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&h=160&fit=crop&auto=format`,
    河北: `https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=160&h=160&fit=crop&auto=format`,
    安徽: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&h=160&fit=crop&auto=format`,
    江西: `https://images.unsplash.com/photo-1480714378408-67cf0d13bc1f?w=160&h=160&fit=crop&auto=format`,
    广西: `https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=160&h=160&fit=crop&auto=format`
  };
  var BW = [KW(`亚洲`, 8, 48, `#ff6b16`, [[`中国`, 316, true], [`日本`, 22, true], [`泰国`, 13, true], [`韩国`, 5, true], [`新加坡`, 5, true], [`越南`, 2, true], [`土耳其`, 1, true], [`印度尼西亚`, 0], [`马来西亚`, 0], [`阿联酋`, 0], [`印度`, 0], [`尼泊尔`, 0]]), KW(`欧洲`, 6, 44, `#8b5cf6`, [[`法国`, 9, true], [`意大利`, 4, true], [`英国`, 4, true], [`德国`, 3, true], [`西班牙`, 3, true], [`瑞士`, 2, true], [`荷兰`, 0], [`葡萄牙`, 0], [`奥地利`, 0], [`希腊`, 0], [`捷克`, 0], [`冰岛`, 0]]), KW(`北美洲`, 2, 23, `#24a8ff`, [[`美国`, 6, true], [`加拿大`, 2, true], [`墨西哥`, 0], [`古巴`, 0], [`巴拿马`, 0], [`哥斯达黎加`, 0]]), KW(`大洋洲`, 1, 14, `#20c997`, [[`澳大利亚`, 3, true], [`新西兰`, 0], [`斐济`, 0], [`帕劳`, 0], [`萨摩亚`, 0]]), KW(`非洲`, 1, 54, `#f59e0b`, [[`埃及`, 1, true], [`摩洛哥`, 0], [`南非`, 0], [`肯尼亚`, 0], [`坦桑尼亚`, 0], [`突尼斯`, 0]]), KW(`南美洲`, 1, 12, `#34c759`, [[`巴西`, 1, true], [`阿根廷`, 0], [`智利`, 0], [`秘鲁`, 0], [`哥伦比亚`, 0], [`玻利维亚`, 0]]), KW(`南极洲`, 0, 1, `#9aa4b2`, [[`南极目的地`, 0]])];
  var VW = [KW(`上海`, 11, 16, `#ff6b16`, [[`黄浦区`, 42, true], [`静安区`, 35, true], [`杨浦区`, 22, true], [`徐汇区`, 18, true], [`浦东新区`, 16, true], [`长宁区`, 9, true], [`虹口区`, 7, true], [`普陀区`, 5, true], [`闵行区`, 4, true], [`宝山区`, 3, true], [`松江区`, 2, true], [`嘉定区`, 0], [`青浦区`, 0], [`奉贤区`, 0], [`金山区`, 0], [`崇明区`, 0]]), KW(`浙江`, 4, 11, `#20c997`, [[`杭州`, 47, true], [`宁波`, 4, true], [`绍兴`, 2, true], [`温岭`, 2, true], [`湖州`, 0], [`嘉兴`, 0]]), KW(`广东`, 3, 21, `#ffb000`, [[`广州`, 32, true], [`深圳`, 16, true], [`佛山`, 2, true], [`珠海`, 0], [`汕头`, 0], [`东莞`, 0]]), KW(`江苏`, 2, 13, `#2dd4bf`, [[`苏州`, 7, true], [`南京`, 6, true], [`无锡`, 0], [`扬州`, 0], [`常州`, 0]]), KW(`四川`, 1, 21, `#8b5cf6`, [[`成都`, 28, true], [`乐山`, 0], [`绵阳`, 0], [`阿坝`, 0]]), KW(`北京`, 3, 16, `#ff4d6d`, [[`朝阳区`, 6, true], [`东城区`, 4, true], [`海淀区`, 3, true], [`西城区`, 0], [`丰台区`, 0], [`通州区`, 0]]), KW(`福建`, 2, 9, `#3ddbd9`, [[`厦门`, 9, true], [`福州`, 3, true], [`泉州`, 0], [`漳州`, 0]]), KW(`陕西`, 1, 10, `#f97316`, [[`西安`, 8, true], [`咸阳`, 0], [`延安`, 0]]), KW(`重庆`, 1, 38, `#ef4444`, [[`渝中区`, 3, true], [`江北区`, 2, true], [`南岸区`, 1, true]]), KW(`湖北`, 1, 17, `#06b6d4`, [[`武汉`, 5, true], [`宜昌`, 0], [`襄阳`, 0]]), KW(`湖南`, 1, 14, `#fb7185`, [[`长沙`, 5, true], [`张家界`, 0], [`岳阳`, 0]]), KW(`山东`, 1, 16, `#38bdf8`, [[`青岛`, 4, true], [`济南`, 0], [`烟台`, 0]]), KW(`天津`, 3, 16, `#818cf8`, [[`和平区`, 2, true], [`河西区`, 1, true], [`滨海新区`, 1, true], [`南开区`, 0], [`河东区`, 0], [`河北区`, 0]]), KW(`云南`, 1, 16, `#a3e635`, [[`昆明`, 3, true], [`大理`, 0], [`丽江`, 0]]), KW(`其他省份`, 0, 20, `#9aa4b2`, [[`河南`, 0], [`河北`, 0], [`安徽`, 0], [`江西`, 0], [`广西`, 0]])];
  var HW = {
    上海: `上海市`,
    浙江: `浙江省`,
    广东: `广东省`,
    四川: `四川省`,
    北京: `北京市`,
    福建: `福建省`,
    陕西: `陕西省`
  };
  var UW = JW();
  var WW = new Map(UW.map(e => [e.name, e]));
  var GW = new Map(IW.map(e => [e.name, e]));
  function KW(e, t, n, r, i) {
    return {
      name: e,
      unlocked: t,
      total: n,
      color: r,
      percent: n ? Math.round(t / n * 100) : 0,
      items: i.map(([e, t, n = false]) => ({
        name: e,
        count: t,
        done: !!n || !!(t > 0)
      }))
    };
  }
  // forward hoists (原 bundle 函数提升)
  function YW(e) {
    return {
      ...e,
      features: e.features.map(e => {
        let t = XW(e.geometry);
        if (t) {
          return {
            ...e,
            geometry: t
          };
        } else {
          return null;
        }
      }).filter(Boolean)
    };
  }
  
  function XW(e) {
    if (!e) {
      return null;
    }
    if (e.type === `Polygon`) {
      let t = e.coordinates.filter(ZW);
      if (t.length) {
        return {
          ...e,
          coordinates: t
        };
      } else {
        return null;
      }
    }
    if (e.type === `MultiPolygon`) {
      let t = e.coordinates.map(e => e.filter(ZW)).filter(e => e.length);
      if (t.length) {
        return {
          ...e,
          coordinates: t
        };
      } else {
        return null;
      }
    }
    return e;
  }
  
  function ZW(e) {
    return e.reduce((e, t) => ({
      minLat: Math.min(e.minLat, t[1]),
      maxLat: Math.max(e.maxLat, t[1])
    }), {
      minLat: Infinity,
      maxLat: -Infinity
    }).maxLat >= kW;
  }
  
  function JW() {
    return Object.values(NW.reduce((e, t) => {
      let n = HW[t.province] || t.province;
      let r = e[n] || {
        name: n,
        cities: [],
        count: 0,
        days: 0,
        energy: 0,
        color: t.color
      };
      r.cities.push(t.name);
      r.count += t.count;
      r.days += t.days;
      r.energy = Math.max(r.energy, t.energy);
      r.color = r.energy === t.energy ? t.color : r.color;
      e[n] = r;
      return e;
    }, {}));
  }

  APP.$B = $B;
  APP.$H = $H;
  APP.$R = $R;
  APP.$U = $U;
  APP.$V = $V;
  APP.$z = $z;
  APP.AB = AB;
  APP.AH = AH;
  APP.AU = AU;
  APP.AV = AV;
  APP.AW = AW;
  APP.Az = Az;
  APP.BB = BB;
  APP.BH = BH;
  APP.BR = BR;
  APP.BU = BU;
  APP.BV = BV;
  APP.BW = BW;
  APP.Bz = Bz;
  APP.CB = CB;
  APP.CH = CH;
  APP.CU = CU;
  APP.CV = CV;
  APP.CW = CW;
  APP.Cz = Cz;
  APP.DB = DB;
  APP.DH = DH;
  APP.DU = DU;
  APP.DV = DV;
  APP.DW = DW;
  APP.Dz = Dz;
  APP.EB = EB;
  APP.EH = EH;
  APP.EU = EU;
  APP.EV = EV;
  APP.EW = EW;
  APP.Ez = Ez;
  APP.FB = FB;
  APP.FH = FH;
  APP.FR = FR;
  APP.FU = FU;
  APP.FV = FV;
  APP.FW = FW;
  APP.Fz = Fz;
  APP.GB = GB;
  APP.GH = GH;
  APP.GR = GR;
  APP.GU = GU;
  APP.GV = GV;
  APP.GW = GW;
  APP.Gz = Gz;
  APP.HB = HB;
  APP.HH = HH;
  APP.HR = HR;
  APP.HU = HU;
  APP.HV = HV;
  APP.HW = HW;
  APP.Hz = Hz;
  APP.IB = IB;
  APP.IH = IH;
  APP.IR = IR;
  APP.IU = IU;
  APP.IV = IV;
  APP.IW = IW;
  APP.Iz = Iz;
  APP.JB = JB;
  APP.JH = JH;
  APP.JR = JR;
  APP.JU = JU;
  APP.JV = JV;
  APP.JW = JW;
  APP.Jz = Jz;
  APP.KB = KB;
  APP.KH = KH;
  APP.KR = KR;
  APP.KU = KU;
  APP.KV = KV;
  APP.KW = KW;
  APP.Kz = Kz;
  APP.LB = LB;
  APP.LH = LH;
  APP.LR = LR;
  APP.LU = LU;
  APP.LV = LV;
  APP.LW = LW;
  APP.Lz = Lz;
  APP.MB = MB;
  APP.MH = MH;
  APP.MR = MR;
  APP.MU = MU;
  APP.MV = MV;
  APP.MW = MW;
  APP.Mz = Mz;
  APP.NB = NB;
  APP.NH = NH;
  APP.NR = NR;
  APP.NU = NU;
  APP.NV = NV;
  APP.NW = NW;
  APP.Nz = Nz;
  APP.OB = OB;
  APP.OH = OH;
  APP.OU = OU;
  APP.OV = OV;
  APP.OW = OW;
  APP.Oz = Oz;
  APP.PB = PB;
  APP.PH = PH;
  APP.PR = PR;
  APP.PU = PU;
  APP.PV = PV;
  APP.PW = PW;
  APP.Pz = Pz;
  APP.QB = QB;
  APP.QH = QH;
  APP.QR = QR;
  APP.QU = QU;
  APP.QV = QV;
  APP.Qz = Qz;
  APP.RB = RB;
  APP.RH = RH;
  APP.RR = RR;
  APP.RU = RU;
  APP.RV = RV;
  APP.RW = RW;
  APP.Rz = Rz;
  APP.SB = SB;
  APP.SH = SH;
  APP.SU = SU;
  APP.SV = SV;
  APP.SW = SW;
  APP.Sz = Sz;
  APP.TB = TB;
  APP.TH = TH;
  APP.TU = TU;
  APP.TV = TV;
  APP.TW = TW;
  APP.Tz = Tz;
  APP.UB = UB;
  APP.UH = UH;
  APP.UR = UR;
  APP.UU = UU;
  APP.UV = UV;
  APP.UW = UW;
  APP.Uz = Uz;
  APP.VB = VB;
  APP.VH = VH;
  APP.VR = VR;
  APP.VU = VU;
  APP.VV = VV;
  APP.VW = VW;
  APP.Vz = Vz;
  APP.WB = WB;
  APP.WH = WH;
  APP.WR = WR;
  APP.WU = WU;
  APP.WV = WV;
  APP.WW = WW;
  APP.Wz = Wz;
  APP.XB = XB;
  APP.XH = XH;
  APP.XR = XR;
  APP.XU = XU;
  APP.XV = XV;
  APP.XW = XW;
  APP.Xz = Xz;
  APP.YB = YB;
  APP.YH = YH;
  APP.YR = YR;
  APP.YU = YU;
  APP.YV = YV;
  APP.YW = YW;
  APP.Yz = Yz;
  APP.ZB = ZB;
  APP.ZH = ZH;
  APP.ZR = ZR;
  APP.ZU = ZU;
  APP.ZV = ZV;
  APP.ZW = ZW;
  APP.Zz = Zz;
  APP._B = _B;
  APP._H = _H;
  APP._U = _U;
  APP._V = _V;
  APP._W = _W;
  APP._z = _z;
  APP.aB = aB;
  APP.aH = aH;
  APP.aU = aU;
  APP.aV = aV;
  APP.aW = aW;
  APP.az = az;
  APP.bH = bH;
  APP.bU = bU;
  APP.bV = bV;
  APP.bW = bW;
  APP.bz = bz;
  APP.cB = cB;
  APP.cH = cH;
  APP.cU = cU;
  APP.cV = cV;
  APP.cW = cW;
  APP.cz = cz;
  APP.dB = dB;
  APP.dH = dH;
  APP.dU = dU;
  APP.dV = dV;
  APP.dW = dW;
  APP.dz = dz;
  APP.eB = eB;
  APP.eH = eH;
  APP.eU = eU;
  APP.eV = eV;
  APP.eW = eW;
  APP.ez = ez;
  APP.fB = fB;
  APP.fH = fH;
  APP.fU = fU;
  APP.fV = fV;
  APP.fW = fW;
  APP.fz = fz;
  APP.gB = gB;
  APP.gH = gH;
  APP.gU = gU;
  APP.gW = gW;
  APP.gz = gz;
  APP.hB = hB;
  APP.hH = hH;
  APP.hU = hU;
  APP.hW = hW;
  APP.hz = hz;
  APP.iB = iB;
  APP.iH = iH;
  APP.iU = iU;
  APP.iV = iV;
  APP.iW = iW;
  APP.iz = iz;
  APP.jB = jB;
  APP.jH = jH;
  APP.jR = jR;
  APP.jU = jU;
  APP.jV = jV;
  APP.jW = jW;
  APP.jz = jz;
  APP.kB = kB;
  APP.kH = kH;
  APP.kU = kU;
  APP.kV = kV;
  APP.kW = kW;
  APP.kz = kz;
  APP.lB = lB;
  APP.lH = lH;
  APP.lU = lU;
  APP.lV = lV;
  APP.lW = lW;
  APP.lz = lz;
  APP.mB = mB;
  APP.mH = mH;
  APP.mU = mU;
  APP.mW = mW;
  APP.mz = mz;
  APP.nB = nB;
  APP.nH = nH;
  APP.nU = nU;
  APP.nV = nV;
  APP.nW = nW;
  APP.nz = nz;
  APP.oB = oB;
  APP.oH = oH;
  APP.oU = oU;
  APP.oV = oV;
  APP.oW = oW;
  APP.oz = oz;
  APP.pB = pB;
  APP.pH = pH;
  APP.pU = pU;
  APP.pV = pV;
  APP.pW = pW;
  APP.pz = pz;
  APP.qB = qB;
  APP.qH = qH;
  APP.qR = qR;
  APP.qU = qU;
  APP.qV = qV;
  APP.qz = qz;
  APP.rB = rB;
  APP.rH = rH;
  APP.rU = rU;
  APP.rV = rV;
  APP.rW = rW;
  APP.rz = rz;
  APP.sB = sB;
  APP.sH = sH;
  APP.sU = sU;
  APP.sV = sV;
  APP.sW = sW;
  APP.sz = sz;
  APP.tB = tB;
  APP.tH = tH;
  APP.tU = tU;
  APP.tV = tV;
  APP.tW = tW;
  APP.tz = tz;
  APP.uB = uB;
  APP.uH = uH;
  APP.uU = uU;
  APP.uV = uV;
  APP.uW = uW;
  APP.uz = uz;
  APP.vB = vB;
  APP.vH = vH;
  APP.vU = vU;
  APP.vV = vV;
  APP.vW = vW;
  APP.vz = vz;
  APP.wB = wB;
  APP.wH = wH;
  APP.wU = wU;
  APP.wV = wV;
  APP.wW = wW;
  APP.wz = wz;
  APP.xB = xB;
  APP.xH = xH;
  APP.xU = xU;
  APP.xV = xV;
  APP.xW = xW;
  APP.xz = xz;
  APP.yB = yB;
  APP.yH = yH;
  APP.yU = yU;
  APP.yV = yV;
  APP.yW = yW;
  APP.yz = yz;
  APP.zB = zB;
  APP.zH = zH;
  APP.zR = zR;
  APP.zU = zU;
  APP.zV = zV;
  APP.zW = zW;
  APP.zz = zz;
}
