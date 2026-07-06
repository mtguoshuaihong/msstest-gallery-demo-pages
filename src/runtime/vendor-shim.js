/**
 * React / React Router + 原 bundle 顶层 helper，映射到 legacy 全局命名空间。
 */
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import * as ReactDOMLegacy from 'react-dom';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
  useLocation,
  useParams,
  useSearchParams,
  Link,
  NavLink,
  Outlet,
} from 'react-router-dom';

const APP = (globalThis.__APP__ = globalThis.__APP__ || {});

// --- 原 bundle 顶层 helper（runtime.jsx L1-L52）---
const e = Object.create;
const t = Object.defineProperty;
const n = Object.getOwnPropertyDescriptor;
const r = Object.getOwnPropertyNames;
const i = Object.getPrototypeOf;
const a = Object.prototype.hasOwnProperty;

APP.o = (factory, module) => () => {
  if (!module) {
    factory((module = { exports: {} }).exports, module);
    factory = null;
  }
  return module.exports;
};

APP.s = (exports, all) => {
  const out = {};
  for (const key in exports) {
    t(out, key, { get: exports[key], enumerable: true });
  }
  if (!all) {
    t(out, Symbol.toStringTag, { value: 'Module' });
  }
  return out;
};

APP.c = (target, source, name, desc) => {
  if (source && (typeof source === 'object' || typeof source === 'function')) {
    const keys = r(source);
    for (let idx = 0, len = keys.length, key; idx < len; idx++) {
      key = keys[idx];
      if (!a.call(target, key) && key !== name) {
        t(target, key, {
          get: ((k) => source[k]).bind(null, key),
          enumerable: !(desc = n(source, key)) || desc.enumerable,
        });
      }
    }
  }
  return target;
};

APP.l = (mod, def, interop) => {
  interop = mod == null ? {} : e(i(mod));
  return APP.c(!mod || !mod.__esModule ? t(interop, 'default', { value: mod, enumerable: true }) : interop, mod);
};

APP.e = e;
APP.t = t;
APP.n = n;
APP.r = r;
APP.i = i;
APP.a = a;

// --- React / Router ---
APP.v = React;
APP.y = ReactDOMLegacy;
APP.b = ReactDOM;
APP.V = React;
APP.Fragment = React.Fragment;

APP.Sn = BrowserRouter;
APP.Cn = BrowserRouter;
APP.Mt = Routes;
APP.At = Route;
APP.jt = Routes;

APP.it = useNavigate;
APP.tt = useLocation;
APP.ot = useParams;
APP.st = useSearchParams;

APP.Link = Link;
APP.NavLink = NavLink;
APP.Outlet = Outlet;

export { APP };
